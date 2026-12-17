"""Wishes of the household and recipes into the cart."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_capture_events
from pytest_homeassistant_custom_component.typing import WebSocketGenerator


async def _result(client) -> dict:
    while (msg := await client.receive_json())["type"] != "result":
        pass
    return msg


async def test_wish_is_accepted_into_the_cart(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    events = async_capture_events(hass, "picnic_market_wish")
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/wish/add", "name": "Milch", "product_id": "s100001"})
    wish = (await _result(client))["result"]["wish"]
    await hass.async_block_till_done()
    assert wish["by"]  # the logged-in user
    assert market.snapshot()["wishes"] == [wish]
    assert events[0].data["name"] == "Milch" and events[0].data["uid"] == wish["uid"]

    await client.send_json_auto_id({"type": "picnic_market/wish/accept", "uid": wish["uid"]})
    msg = await _result(client)
    assert msg["result"]["product_id"] == "s100001"
    assert msg["result"]["cart"]["count"] == 1
    assert market.data["wishes"] == []


@pytest.mark.parametrize("disconnect", [False, True])
async def test_pending_wish_cannot_be_accepted_twice_or_declined(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock, disconnect: bool
) -> None:
    market = market_entry.runtime_data
    wish = market.wish_add({"name": "Milch", "product_id": "s100001"})
    other = market.wish_add({"name": "Butter"})
    started, release = asyncio.Event(), asyncio.Event()
    resolve = market.async_resolve

    async def delayed_resolve(*args):
        if not started.is_set():
            started.set()
            await release.wait()
        return await resolve(*args)

    with patch.object(market, "async_resolve", side_effect=delayed_resolve):
        first = hass.async_create_task(market.async_wish_accept(wish["uid"]))
        try:
            await asyncio.wait_for(started.wait(), timeout=5)
            if disconnect:
                first.cancel()
                with pytest.raises(asyncio.CancelledError):
                    await first
            with pytest.raises(ServiceValidationError) as duplicate:
                await market.async_wish_accept(wish["uid"])
            assert duplicate.value.translation_key == "wish_in_progress"
            with pytest.raises(ServiceValidationError) as decline:
                market.wish_remove(wish["uid"])
            assert decline.value.translation_key == "wish_in_progress"
            assert market.wish_remove(other["uid"]) == other
            assert market.data["wishes"] == [wish]
        finally:
            release.set()
            await hass.async_block_till_done()
        if not disconnect:
            assert (await first)["wish"] == wish
    picnic_client.add_product.assert_called_once_with("s100001", 1)
    assert market.data["wishes"] == []


async def test_failed_cart_write_keeps_wish_for_retry(market_entry: MockConfigEntry, picnic_client: MagicMock) -> None:
    market = market_entry.runtime_data
    wish = market.wish_add({"name": "Milch", "product_id": "s100001"})
    with patch.object(picnic_client, "add_product", side_effect=OSError("offline")), pytest.raises(HomeAssistantError):
        await market.async_wish_accept(wish["uid"])
    assert market.data["wishes"] == [wish]
    assert (await market.async_wish_accept(wish["uid"]))["wish"] == wish
    assert market.data["wishes"] == []
    picnic_client.add_product.assert_called_once_with("s100001", 1)


async def test_cart_refresh_error_does_not_reopen_accepted_wish(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    wish = market.wish_add({"name": "Milch", "product_id": "s100001"})
    market.picnic_entry.runtime_data.async_request_refresh.side_effect = HomeAssistantError("refresh failed")
    with pytest.raises(HomeAssistantError, match="refresh failed"):
        await market.async_wish_accept(wish["uid"])
    assert market.data["wishes"] == []
    with pytest.raises(ServiceValidationError) as retry:
        await market.async_wish_accept(wish["uid"])
    assert retry.value.translation_key == "wish_not_found"
    picnic_client.add_product.assert_called_once_with("s100001", 1)


async def test_wish_can_be_declined_and_needs_a_name(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    with pytest.raises(ServiceValidationError):
        market.wish_add({"name": "  "})
    wish = market.wish_add({"name": "Gummibärchen"}, "Maya")
    assert wish["by"] == "Maya" and wish["product_id"] is None
    assert market.wish_remove(wish["uid"])["name"] == "Gummibärchen"
    assert market.data["wishes"] == []
    with pytest.raises(ServiceValidationError):
        market.wish_remove(wish["uid"])


async def test_recipe_compares_with_the_pantry(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    with pytest.raises(ServiceValidationError):
        await market.async_plan_recipe("Spaghetti Bolognese")  # no AI chosen
    hass.config_entries.async_update_entry(
        market_entry, options={**market_entry.options, "ai_task_entity": "ai_task.test"}
    )
    market.pantry_add({"name": "Spaghetti"})
    market.pantry_add({"name": "Zwiebeln", "status": "empty"})
    answer = {"data": {"items": [{"name": "Spaghetti"}, {"name": "Hackfleisch"}, {"name": "Zwiebeln"}]}}
    with patch("homeassistant.core.ServiceRegistry.async_call", AsyncMock(return_value=answer)) as call:
        plan = await market.async_plan_recipe("Spaghetti Bolognese", 4)
        again = await market.async_plan_recipe("spaghetti bolognese", 4)
    assert call.call_count == 1  # the second time comes from memory
    assert call.call_args.args[:2] == ("ai_task", "generate_data")
    assert [(i["name"], i["have"]) for i in plan["ingredients"]] == [
        ("Spaghetti", True),
        ("Hackfleisch", False),
        ("Zwiebeln", False),
    ]
    assert again["ingredients"] == plan["ingredients"]
    assert market.snapshot()["recipes"][0]["dish"] == "Spaghetti Bolognese"

    with (
        patch("homeassistant.core.ServiceRegistry.async_call", AsyncMock(return_value={"data": "sorry"})),
        pytest.raises(HomeAssistantError),
    ):
        await market.async_plan_recipe("Luftsuppe")


async def test_recipe_ingredients_into_the_cart(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/recipe/add", "names": ["Milch"]})
    msg = await _result(client)
    assert len(msg["result"]["added"]) == 1 and msg["result"]["failed"] == []
    assert msg["result"]["cart"]["count"] == 1
