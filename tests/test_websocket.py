"""Websocket commands used by the cards."""

from __future__ import annotations

from typing import Any
from unittest.mock import MagicMock

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator


async def test_subscribe_and_change(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/subscribe"})
    assert (await client.receive_json())["success"]
    first = (await client.receive_json())["event"]
    assert first["country"] == "de"
    assert first["locations"][0]["name"] == "Kühlschrank"

    await client.send_json_auto_id({"type": "picnic_market/search", "term": "Milch"})
    msg = await client.receive_json()
    assert msg["result"]["products"][0]["id"] == "s100001"

    await client.send_json_auto_id({"type": "picnic_market/cart/add", "product_id": "s100001"})
    events = []
    while True:
        msg = await client.receive_json()
        if msg["type"] == "result":
            break
        events.append(msg["event"])
    assert msg["result"]["cart"]["count"] == 1
    assert events[-1]["cart"]["count"] == 1

    await client.send_json_auto_id({"type": "picnic_market/pantry/add", "name": "Joghurt", "compartment": "Tür"})
    while (msg := await client.receive_json())["type"] != "result":
        pass
    uid = msg["result"]["item"]["uid"]
    await client.send_json_auto_id({"type": "picnic_market/pantry/remove", "uid": uid})
    while (msg := await client.receive_json())["type"] != "result":
        pass
    removed = msg["result"]["item"]
    await client.send_json_auto_id({"type": "picnic_market/pantry/restore", "item": removed})
    while (msg := await client.receive_json())["type"] != "result":
        pass
    assert msg["result"]["item"]["uid"] == uid


async def test_errors_are_reported(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/pantry/remove", "uid": "gibtsnicht"})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "picnic_market_error"


async def _next_event(client: Any) -> dict[str, Any]:
    while (msg := await client.receive_json())["type"] != "event":
        pass
    return msg["event"]


async def _until_result(client: Any) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    events = []
    while (msg := await client.receive_json())["type"] != "result":
        events.append(msg["event"])
    return msg, events


async def test_delta_sends_only_changes(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True})
    assert (await client.receive_json())["success"]
    first = await _next_event(client)
    assert set(first["hashes"]) >= {"cart", "pantry", "locations"}
    assert first["country"] == "de" and "pantry" in first

    # A new pantry item: only the pantry part, item by item.
    await client.send_json_auto_id({"type": "picnic_market/pantry/add", "name": "Joghurt"})
    msg, events = await _until_result(client)
    uid = msg["result"]["item"]["uid"]
    update = events[-1]
    assert "pantry" not in update and "locations" not in update and "cart" not in update
    assert [i["uid"] for i in update["pantry_patch"]["upsert"]] == [uid]
    assert update["pantry_patch"]["remove"] == []
    assert "order" not in update["pantry_patch"]

    await client.send_json_auto_id({"type": "picnic_market/pantry/update", "uid": uid, "qty": 3})
    msg, events = await _until_result(client)
    assert events[-1]["pantry_patch"]["upsert"][0]["qty"] == 3

    await client.send_json_auto_id({"type": "picnic_market/pantry/remove", "uid": uid})
    msg, events = await _until_result(client)
    assert events[-1]["pantry_patch"] == {"upsert": [], "remove": [uid]}

    # The same state again: nothing is sent.
    market_entry.runtime_data.async_changed(save=False)
    await client.send_json_auto_id({"type": "ping"})
    assert (await client.receive_json())["type"] == "pong"


async def test_delta_skips_known_parts(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True})
    await client.receive_json()
    hashes = (await _next_event(client))["hashes"]

    # Next visit: the browser still has everything but the cart.
    known = {k: v for k, v in hashes.items() if k != "cart"}
    client2 = await hass_ws_client(hass)
    await client2.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True, "known": known})
    await client2.receive_json()
    update = await _next_event(client2)
    assert set(update) == {"hashes", "cart"}

    # A pantry change afterwards is already sent item by item.
    await client2.send_json_auto_id({"type": "picnic_market/pantry/add", "name": "Butter"})
    _, events = await _until_result(client2)
    assert "pantry_patch" in events[-1]

    # Nothing changed at all: no message, the card keeps its stored state.
    client3 = await hass_ws_client(hass)
    await client3.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True, "known": events[-1]["hashes"]})
    await client3.receive_json()
    await client3.send_json_auto_id({"type": "ping"})
    assert (await client3.receive_json())["type"] == "pong"


async def test_pantry_date_and_swipe(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    client = await hass_ws_client(hass)
    market = market_entry.runtime_data
    picnic_client.get_cart.side_effect = lambda: market.picnic_entry.runtime_data.data["cart_data"]

    async def command(action: str, **fields: Any) -> Any:
        await client.send_json_auto_id({"type": f"picnic_market/pantry/{action}", **fields})
        response = await client.receive_json()
        assert response["success"], response
        return response["result"]

    item = (await command("add", name="Milch", product_id="s100001", qty=2, best_before="2028-02-29"))["item"]
    assert item["best_before"] == "2028-02-29"
    uid = item["uid"]
    result = await command("reorder", uid=uid, consume=True)
    assert market._pantry_item(uid)["qty"] == 0
    assert result["cart"]["count"] == 1
    undo = await command("undo_reorder", token=result["undo_token"])
    assert undo["cart"]["count"] == 0
    assert undo["item"]["qty"] == 2 and undo["item"]["status"] == "ok"
    assert undo["item"]["best_before"] == "2028-02-29"
    assert not (await command("update", uid=uid, best_before=None))["item"].get("best_before")
