"""Household stock targets share the pantry's storage, not its quantities."""

from __future__ import annotations

import asyncio
from copy import deepcopy
from typing import Any
from unittest.mock import MagicMock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator
from python_picnic_api2.models import Cart

from custom_components.picnic_market.const import STORAGE_KEY

from .conftest import cart

PID = "s100001"


async def test_targets_survive_reload_without_affecting_stock(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock, hass_storage: dict[str, Any]
) -> None:
    """Open a pre-target store, then check additions and removals across restarts."""
    market = market_entry.runtime_data
    market.pantry_add({"name": "Milch", "product_id": "s100001", "qty": 1, "status": "low"})
    market.pantry_add({"name": "Butter", "qty": 0, "status": "ordered"})
    before = deepcopy(market.data)
    before.pop("stock_targets")
    entry_id = market_entry.entry_id
    assert await hass.config_entries.async_unload(entry_id)
    hass_storage[f"{STORAGE_KEY}_{entry_id}"]["data"].pop("stock_targets")
    assert await hass.config_entries.async_setup(entry_id)
    market = market_entry.runtime_data
    assert market.data == {**before, "stock_targets": []}

    milk = market.set_stock_target(2, name="Milch", product_id="s100001", expected=0)
    butter = market.set_stock_target(3, name="Butter")
    assert await hass.config_entries.async_reload(entry_id)
    market = market_entry.runtime_data
    assert market.data == {**before, "stock_targets": [milk, butter]}
    assert market.set_stock_target(0, uid=milk["uid"], expected=2) is None
    changed = market.set_stock_target(7, uid=butter["uid"], expected=3)
    assert changed == {**butter, "minimum": 7}
    assert await hass.config_entries.async_reload(entry_id)
    await hass.async_block_till_done()
    assert market_entry.runtime_data.data == {**before, "stock_targets": [changed]}
    picnic_client.search.assert_not_called()
    picnic_client.add_product.assert_not_called()
    picnic_client.remove_product.assert_not_called()


async def test_target_identity_prioritises_product_id_and_normalises_names(market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    first = market.set_stock_target(1, name="  Gru\u0308ner\u00a0  Tee  ", product_id="s100001")
    assert first["name"] == "Grüner Tee"
    second = market.set_stock_target(3, name="Grüner Tee", product_id="s100002")
    assert first["uid"] != second["uid"]
    other = market.set_stock_target(1, name="Grüner Tee Bio")
    for name, product_id in (
        ("Anderer Markenname", "s100001"),
        ("GRÜNER\tTEE", None),
        ("Gru\u0308ner Tee\nBio", "s100003"),
        ("GRÜNER  TEE BIO", None),
    ):
        with pytest.raises(ServiceValidationError) as err:
            market.set_stock_target(4, name=name, product_id=product_id)
        assert err.value.translation_key == "stock_target_conflict"
    assert market.set_stock_target(0, uid=second["uid"]) is None
    assert market.snapshot()["stock_targets"] == [first, other]


async def test_target_conflicts_never_recreate_or_overwrite_a_rule(market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    notify = MagicMock()
    market.async_add_listener(notify)
    target = market.set_stock_target(1, name="Birnen")
    uid = target["uid"]
    assert market.set_stock_target(1, uid=uid, expected=1) == target
    assert notify.call_count == 1
    assert market.set_stock_target(0, uid=uid, expected=1) is None
    replacement = market.set_stock_target(1, name="Birnen", expected=0)
    assert uid != replacement["uid"]
    for fields in (
        {"uid": uid, "expected": 1},
        {"uid": replacement["uid"], "expected": 0},
        {"name": "Äpfel", "expected": 1},
    ):
        with pytest.raises(ServiceValidationError) as err:
            market.set_stock_target(4, **fields)
        assert err.value.translation_key == "stock_target_conflict"
    assert notify.call_count == 3
    assert market.snapshot()["stock_targets"] == [replacement]


async def test_invalid_targets_do_not_change_storage(market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    for value in (True, False, 2.0, "2", -1, 1000):
        with pytest.raises(ServiceValidationError):
            market.set_stock_target(value, name="Wasser")
        with pytest.raises(ServiceValidationError):
            market.set_stock_target(2, name="Wasser", expected=value)
    for product_id in ("", "name:Wasser", "s123", "s1234\n", "s１２３４", "sku-1234"):
        with pytest.raises(ServiceValidationError):
            market.set_stock_target(3, name="Wasser", product_id=product_id)
    with pytest.raises(ServiceValidationError):
        market.set_stock_target(0, name="Wasser")
    assert market.data["stock_targets"] == []


async def test_manual_shortage_click_counts_all_batches_and_cart_lines(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock, hass_ws_client: WebSocketGenerator
) -> None:
    market = market_entry.runtime_data
    target = market.set_stock_target(9, name="Milch", product_id=PID)
    a = market.pantry_add({"name": "Milch", "product_id": PID, "qty": 2, "status": "low"})
    b = market.pantry_add({"name": "Vollmilch", "product_id": PID, "location": "Vorrat", "qty": 1, "status": "ordered"})
    market.pantry_add({"name": "Milch", "product_id": "s100002", "qty": 20})
    market.pantry_add({"name": "Milch", "product_id": PID, "status": "empty", "best_before": "2029-01-02"})
    # The coordinator still claims the cart is empty. The live cart already contains three.
    before = Cart.from_api(cart((PID, "Milch", 109, 1), ("s100002", "Milch", 99, 2), (PID, "Milch", 109, 2)))
    after = Cart.from_api(cart((PID, "Milch", 109, 6), ("s100002", "Milch", 99, 2)))
    picnic_client.get_cart.side_effect = [before, before, after]
    picnic_client.add_product.side_effect = [after]
    client = await hass_ws_client(hass)
    request = {"type": "picnic_market/cart/add", "stock_target_uid": target["uid"], "product_id": PID}
    await client.send_json_auto_id({**request, "count": 6})
    assert not (await client.receive_json())["success"]
    picnic_client.add_product.assert_not_called()
    await client.send_json_auto_id({**request, "count": 3})
    assert (await client.receive_json())["result"]["cart"]["count"] == 8
    assert a["status"] == "ordered" and (a["qty"], b["qty"]) == (2, 1)
    assert market.data["purchases"][PID]["count"] == 3
    await client.send_json_auto_id({**request, "count": 3})
    assert not (await client.receive_json())["success"]
    picnic_client.add_product.assert_called_once_with(PID, 3)


async def test_shortage_request_must_have_exact_identity_and_count(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock, hass_ws_client: WebSocketGenerator
) -> None:
    market = market_entry.runtime_data
    target = market.set_stock_target(1, name="Milch", product_id=PID)
    loose = market.set_stock_target(1, name="Butter")
    client = await hass_ws_client(hass)
    request = {"type": "picnic_market/cart/add", "stock_target_uid": target["uid"]}
    picnic_client.get_cart.return_value = cart()
    for fields in (
        {"product_id": PID},
        {"count": 1},
        {"product_id": PID, "count": 1, "stock_target_uid": loose["uid"]},
        {"product_id": "s100002", "count": 1},
        {"product_id": PID, "count": 1, "name": "Butter"},
        *({"product_id": PID, "count": value} for value in (True, "1", 1.5, 0, 51)),
    ):
        await client.send_json_auto_id({**request, **fields})
        assert not (await client.receive_json())["success"], fields
    picnic_client.get_cart.assert_not_called()
    picnic_client.search.assert_not_called()
    picnic_client.add_product.assert_not_called()


@pytest.mark.parametrize("reason", ["anonymous", "mixed", "ordered", "incomplete", "unknown", "bad_quantity"])
async def test_shortage_requires_known_quantities(
    market_entry: MockConfigEntry, picnic_client: MagicMock, reason: str
) -> None:
    market = market_entry.runtime_data
    target = market.set_stock_target(2, name="Milch", product_id=PID)
    current = cart()
    if reason in ("anonymous", "mixed"):
        market.pantry_add({"name": "  MILCH ", "location": "Vorrat"})
        if reason == "mixed":
            market.pantry_add({"name": "Milch", "product_id": PID, "status": "empty"})
    elif reason == "ordered":
        market.pantry_add({"name": "Milch", "product_id": PID, "qty": 0, "status": "ordered"})
    elif reason == "incomplete":
        current["total_count"] = 1
    elif reason == "unknown":
        del current["total_count"]
    else:
        current = cart(("s100002", "Butter", 199, 1))
        current["items"][0]["items"][0]["decorators"][0]["quantity"] = 1.9
    picnic_client.get_cart.return_value = current
    with pytest.raises(ServiceValidationError):
        await market.async_add_stock_shortage(target["uid"], PID, 2)
    picnic_client.add_product.assert_not_called()


@pytest.mark.parametrize("change", ["stock", "rule", "simultaneous"])
async def test_shortage_rechecked_after_cart_read_under_lock(
    market_entry: MockConfigEntry, picnic_client: MagicMock, change: str
) -> None:
    market = market_entry.runtime_data
    minimum = 150 if change == "simultaneous" else 3
    uid = market.set_stock_target(minimum, name="Milch", product_id=PID)["uid"]
    started, release = asyncio.Event(), asyncio.Event()
    run = market._run

    async def pause_read(operation, *args):
        assert market._cart_lock.locked()
        if operation is picnic_client.get_cart:
            started.set()
            await release.wait()
            return cart()
        return await run(operation, *args)

    with patch.object(market, "_run", side_effect=pause_read):
        task = asyncio.create_task(market.async_add_stock_shortage(uid, PID, min(50, minimum)))
        try:
            await asyncio.wait_for(started.wait(), timeout=3)
            if change == "stock":
                market.pantry_add({"name": "Milch", "product_id": PID, "qty": 2})
            elif change == "rule":
                market.set_stock_target(0, uid=uid)
            else:
                # Even a 50-unit cap must not permit two overlapping writes.
                with pytest.raises(ServiceValidationError):
                    await asyncio.wait_for(market.async_add_stock_shortage(uid, PID, 50), timeout=3)
        finally:
            release.set()
        if change == "simultaneous":
            assert (await task)["cart"]["count"] == 50
            picnic_client.add_product.assert_called_once_with(PID, 50)
        else:
            with pytest.raises(ServiceValidationError):
                await task
            picnic_client.add_product.assert_not_called()


async def test_unconfirmed_shortage_is_not_recorded_or_repeated(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    uid = market.set_stock_target(2, name="Milch", product_id=PID)["uid"]
    picnic_client.get_cart.side_effect = [cart(), cart((PID, "Milch", 109, 2))]
    picnic_client.add_product.side_effect = TimeoutError("lost confirmation")
    with pytest.raises(HomeAssistantError) as error:
        await market.async_add_stock_shortage(uid, PID, 2)
    assert error.value.translation_key == "pantry_reorder_unconfirmed"
    with pytest.raises(ServiceValidationError):
        await market.async_add_stock_shortage(uid, PID, 2)
    picnic_client.add_product.assert_called_once_with(PID, 2)
    assert market.data["purchases"] == {}


async def test_shortage_disconnect_does_not_release_a_running_cart_write(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    uid = market.set_stock_target(2, name="Milch", product_id=PID)["uid"]
    started, release = asyncio.Event(), asyncio.Event()
    run = market._run
    picnic_client.get_cart.return_value = cart()

    async def pause_write(operation, *args):
        if operation is picnic_client.add_product:
            started.set()
            await release.wait()
        return await run(operation, *args)

    with patch.object(market, "_run", side_effect=pause_write):
        click = asyncio.create_task(market.async_add_stock_shortage(uid, PID, 2))
        try:
            await asyncio.wait_for(started.wait(), timeout=3)
            click.cancel()
            with pytest.raises(asyncio.CancelledError):
                await click
            with pytest.raises(ServiceValidationError):
                await asyncio.wait_for(market.async_add_stock_shortage(uid, PID, 2), timeout=3)
        finally:
            release.set()
            await hass.async_block_till_done()
    picnic_client.add_product.assert_called_once_with(PID, 2)
    assert market.cart()["count"] == 2
    assert market.data["purchases"][PID]["count"] == 2
