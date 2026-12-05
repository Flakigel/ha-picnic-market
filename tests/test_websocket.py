"""Websocket commands used by the cards."""

from __future__ import annotations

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
