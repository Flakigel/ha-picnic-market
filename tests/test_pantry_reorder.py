"""Reordering by swipe against a local, simulated Picnic cart."""

from __future__ import annotations

import asyncio
from unittest.mock import MagicMock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from python_picnic_api2.models import Cart

from custom_components.picnic_market.manager import PicnicMarket

from .conftest import cart

PID = "s100001"


@pytest.fixture
def market(market_entry: MockConfigEntry, picnic_client: MagicMock) -> PicnicMarket:
    manager = market_entry.runtime_data
    picnic_client.get_cart.side_effect = lambda: manager.picnic_entry.runtime_data.data["cart_data"]
    return manager


def _milk(market: PicnicMarket) -> dict:
    return market.pantry_add({"name": "Milch", "product_id": PID, "qty": 2, "status": "low"})


async def test_swipe_undo_one_unit_and_exact_saved_state(market: PicnicMarket, picnic_client: MagicMock) -> None:
    # There are already two units in the actual cart. The coordinator is stale.
    before_cart = Cart.from_api(cart((PID, "Milch", 109, 2)))
    added_cart = Cart.from_api(cart((PID, "Milch", 109, 3)))
    picnic_client.get_cart.side_effect = [before_cart, added_cart]
    picnic_client.add_product.side_effect = [added_cart]
    picnic_client.remove_product.return_value = before_cart
    old_purchase = {"count": 7, "name": "Vollmilch", "last": "2026-03-04"}
    market.data["purchases"][PID] = old_purchase.copy()
    item = market.pantry_add({"name": "Milch", "qty": 2, "status": "low"})
    before = item.copy()
    other = market.pantry_add({"name": "Milch", "product_id": PID, "location": "Vorrat", "status": "low"})
    result = await market.async_pantry_reorder(item["uid"], consume=True)
    picnic_client.add_product.assert_called_once_with(PID, 1)
    assert result["cart"]["count"] == 3
    assert (item["qty"], item["status"], item["product_id"]) == (0, "ordered", PID)
    assert market.data["purchases"][PID]["count"] == 8
    assert other["status"] == "low"
    assert "undo_token" not in market.snapshot()
    restored = await market.async_undo_pantry_reorder(result["undo_token"])
    assert restored["cart"]["count"] == market.cart()["count"] == 2
    assert restored["item"] == item == before
    assert market.data["purchases"][PID] == old_purchase
    with pytest.raises(ServiceValidationError):
        await market.async_undo_pantry_reorder(result["undo_token"])
    picnic_client.remove_product.assert_called_once_with(PID, 1)


@pytest.mark.parametrize("failure", ["read", "post", "rejected", "malformed"])
async def test_unconfirmed_swipe_preserves_stock(market: PicnicMarket, picnic_client: MagicMock, failure: str) -> None:
    item = _milk(market)
    before = item.copy()
    if failure == "read":
        picnic_client.get_cart.side_effect = OSError("offline")
    elif failure == "post":
        picnic_client.add_product.side_effect = TimeoutError("timed out")
    else:
        picnic_client.add_product.side_effect = [cart() if failure == "rejected" else None]
    with pytest.raises(HomeAssistantError):
        await market.async_pantry_reorder(item["uid"], consume=True)
    assert item == before
    assert market.data["purchases"] == {}
    assert picnic_client.add_product.call_count == (0 if failure == "read" else 1)
    assert not market._pantry_undos
    market.pantry_update(item["uid"], {"qty": 3})  # reservation was released


async def test_lost_confirmation_does_not_duplicate_remote_addition(
    market: PicnicMarket, picnic_client: MagicMock
) -> None:
    item = _milk(market)
    picnic_client.get_cart.side_effect = [cart(), cart((PID, "Milch", 109, 1))]
    picnic_client.add_product.side_effect = TimeoutError("lost confirmation")
    with pytest.raises(HomeAssistantError):
        await market.async_pantry_reorder(item["uid"], consume=True)
    with pytest.raises(ServiceValidationError) as duplicate:
        await market.async_pantry_reorder(item["uid"], consume=True)
    assert duplicate.value.translation_key == "pantry_reorder_conflict"
    picnic_client.add_product.assert_called_once_with(PID, 1)
    assert (item["qty"], item["status"]) == (2, "low")


async def test_ordinary_reorder_still_accepts_multiple_units(market: PicnicMarket, picnic_client: MagicMock) -> None:
    item = _milk(market)
    with pytest.raises(ServiceValidationError):
        await market.async_pantry_reorder(item["uid"], 3, consume=True)
    result = await market.async_pantry_reorder(item["uid"], 3)
    assert "undo_token" not in result
    assert (item["qty"], item["status"]) == (2, "ordered")
    picnic_client.add_product.assert_called_once_with(PID, 3)


async def test_confirmed_swipe_does_not_depend_on_another_refresh(
    market: PicnicMarket, picnic_client: MagicMock
) -> None:
    item = _milk(market)
    coordinator = market.picnic_entry.runtime_data
    coordinator.async_request_refresh.side_effect = HomeAssistantError("offline")
    result = await market.async_pantry_reorder(item["uid"], consume=True)
    assert market.cart()["count"] == 1
    with pytest.raises(ServiceValidationError):
        await market.async_pantry_reorder(item["uid"], consume=True)
    picnic_client.add_product.assert_called_once_with(PID, 1)
    await market.async_undo_pantry_reorder(result["undo_token"])
    assert market.cart()["count"] == 0
    assert market.data["purchases"] == {}
    coordinator.async_request_refresh.assert_not_awaited()


@pytest.mark.parametrize("change", ["stock", "quantity", "revision", "expired"])
async def test_invalid_undo_never_deletes_another_unit(
    market: PicnicMarket, picnic_client: MagicMock, change: str
) -> None:
    item = _milk(market)
    token = (await market.async_pantry_reorder(item["uid"], consume=True))["undo_token"]
    if change == "stock":
        market.pantry_update(item["uid"], {"qty": 3, "status": "ok"})
    elif change == "quantity":
        picnic_client.get_cart.side_effect = [cart((PID, "Milch", 109, 2))]
    elif change == "revision":
        picnic_client.get_cart.side_effect = [{**cart((PID, "Milch", 109, 1)), "state_token": "changed"}]
    else:
        market._pantry_undos[token]["expires"] = 0
    before = item.copy()
    with pytest.raises(ServiceValidationError):
        await market.async_undo_pantry_reorder(token)
    assert item == before
    picnic_client.remove_product.assert_not_called()


@pytest.mark.parametrize("failure", ["timeout", "rejected"])
async def test_failed_undo_neither_restores_stock_nor_retries(
    market: PicnicMarket, picnic_client: MagicMock, failure: str
) -> None:
    item = _milk(market)
    token = (await market.async_pantry_reorder(item["uid"], consume=True))["undo_token"]
    if failure == "timeout":
        picnic_client.remove_product.side_effect = TimeoutError("offline")
    else:
        picnic_client.remove_product.return_value = cart((PID, "Milch", 109, 1))
    with pytest.raises(HomeAssistantError):
        await market.async_undo_pantry_reorder(token)
    assert (item["qty"], item["status"]) == (0, "ordered")
    with pytest.raises(ServiceValidationError):
        await market.async_undo_pantry_reorder(token)
    picnic_client.remove_product.assert_called_once_with(PID, 1)


async def test_swipe_reservation_survives_disconnect(
    hass: HomeAssistant, market: PicnicMarket, picnic_client: MagicMock
) -> None:
    item = _milk(market)
    uid = item["uid"]
    started, release = asyncio.Event(), asyncio.Event()
    run = market._run

    async def hold_write(operation, *args):
        if operation is picnic_client.add_product and not started.is_set():
            started.set()
            await release.wait()
        return await run(operation, *args)

    with patch.object(market, "_run", side_effect=hold_write):
        first = hass.async_create_task(market.async_pantry_reorder(uid, consume=True))
        try:
            await asyncio.wait_for(started.wait(), timeout=5)
            first.cancel()
            with pytest.raises(asyncio.CancelledError):
                await first
            with pytest.raises(ServiceValidationError):
                await market.async_pantry_reorder(uid, consume=True)
            with pytest.raises(ServiceValidationError):
                market.pantry_update(uid, {"qty": 4})
            with pytest.raises(ServiceValidationError):
                market.pantry_remove(uid)
            assert (item["qty"], item["status"]) == (2, "low")
        finally:
            release.set()
            await hass.async_block_till_done()
    assert (item["qty"], item["status"]) == (0, "ordered")
    picnic_client.add_product.assert_called_once_with(PID, 1)
