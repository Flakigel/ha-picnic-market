"""Websocket commands used by the cards."""

from __future__ import annotations

from typing import Any
from unittest.mock import MagicMock

from homeassistant.auth.const import GROUP_ID_USER
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.picnic_market.const import CONF_AI_TASK_ENTITY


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


async def test_stock_targets_sync_across_cards(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """A household member sets targets and a second card receives only the changed list."""
    member = await hass.auth.async_create_user("Family", group_ids=[GROUP_ID_USER])
    assert not member.is_admin
    token = await hass.auth.async_create_refresh_token(member, client_id="https://example.invalid/")
    access_token = hass.auth.async_create_access_token(token)
    writer = await hass_ws_client(hass, access_token=access_token)
    viewer = await hass_ws_client(hass, access_token=access_token)
    await viewer.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True})
    initial = await _next_event(viewer)
    assert initial["stock_targets"] == []
    assert initial["stock_targets_read_only"] is False
    initial_hash = initial["hashes"]["stock_targets"]
    request = {"type": "picnic_market/stock_target/set", "entry_id": market_entry.entry_id}

    async def change(**fields: Any) -> tuple[Any, dict[str, Any]]:
        await writer.send_json_auto_id({**request, **fields})
        msg = await writer.receive_json()
        assert msg["success"], msg
        # A ping also makes the test fail promptly if a notification is missing.
        await viewer.send_json_auto_id({"type": "ping"})
        update = (await viewer.receive_json())["event"]
        assert (await viewer.receive_json())["type"] == "pong"
        assert set(update) == {"hashes", "stock_targets"}
        target = msg["result"]["target"]
        assert update["stock_targets"] == ([] if target is None else [target])
        return target, update["hashes"]

    target, created = await change(name="Milch", product_id="s100001", minimum=2, expected=0)
    uid = target["uid"]
    assert isinstance(uid, str) and uid
    assert target == {"uid": uid, "name": "Milch", "product_id": "s100001", "minimum": 2}
    assert created["stock_targets"] != initial_hash
    updated, changed = await change(uid=uid, minimum=999, expected=2)
    assert updated == {**target, "minimum": 999}
    assert changed["stock_targets"] != created["stock_targets"]

    # A card with cached data from before the update must refresh only the rules.
    returning = await hass_ws_client(hass)
    await returning.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True, "known": created})
    assert (await returning.receive_json())["success"]
    await returning.send_json_auto_id({"type": "ping"})
    assert (await returning.receive_json())["event"] == {"hashes": changed, "stock_targets": [updated]}

    removed, cleared = await change(uid=uid, minimum=0, expected=999)
    assert removed is None and cleared["stock_targets"] == initial_hash


async def test_stock_targets_read_only_access(
    hass: HomeAssistant,
    market_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    picnic_client: MagicMock,
) -> None:
    """Readers see targets and live changes but cannot edit or order missing stock."""
    admin = await hass_ws_client(hass)
    request = {"type": "picnic_market/stock_target/set"}
    await admin.send_json_auto_id({**request, "name": "Milch", "product_id": "s100001", "minimum": 2})
    target = (await admin.receive_json())["result"]["target"]
    reader = await hass_ws_client(hass, access_token=hass_read_only_access_token)
    subscribe = {"type": "picnic_market/subscribe", "delta": True}
    await reader.send_json_auto_id(subscribe)
    state = await _next_event(reader)
    assert state["stock_targets_read_only"] is True
    assert state["stock_targets"] == [target]

    for command in (
        {**request, "uid": target["uid"], "minimum": 0, "expected": 2},
        {"type": "picnic_market/cart/add", "stock_target_uid": target["uid"], "product_id": "s100001", "count": 2},
    ):
        await reader.send_json_auto_id(command)
        response, events = await _until_result(reader)
        assert not response["success"] and response["error"]["code"] == "unauthorized"
        assert not events
    picnic_client.add_product.assert_not_called()

    # A cached reader snapshot must not hide edit controls when an admin signs in.
    await admin.send_json_auto_id({**subscribe, "known": state["hashes"]})
    assert (await admin.receive_json())["success"]
    await admin.send_json_auto_id({"type": "ping"})
    change = (await admin.receive_json())["event"]
    assert (await admin.receive_json())["type"] == "pong"
    assert set(change) == {"stock_targets_read_only", "hashes"}
    assert change["stock_targets_read_only"] is False
    assert change["hashes"]["stock_targets_read_only"] != state["hashes"]["stock_targets_read_only"]

    await admin.send_json_auto_id({**request, "uid": target["uid"], "minimum": 4, "expected": 2})
    response, _ = await _until_result(admin)
    assert response["success"]
    await reader.send_json_auto_id({"type": "ping"})
    update = (await reader.receive_json())["event"]
    assert update["stock_targets"] == [{**target, "minimum": 4}]
    assert "stock_targets_read_only" not in update


async def test_admin_can_set_targets_with_disabled_pantry(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    registry = er.async_get(hass)
    entity_id = "todo.picnic_market_pantry"
    registry.async_update_entity(entity_id, disabled_by=er.RegistryEntryDisabler.USER)
    await hass.async_block_till_done()
    assert registry.async_get(entity_id).disabled
    admin = await hass_ws_client(hass)
    await admin.send_json_auto_id({"type": "picnic_market/subscribe"})
    assert (await _next_event(admin))["stock_targets_read_only"] is False
    await admin.send_json_auto_id({"type": "picnic_market/stock_target/set", "name": "Brot", "minimum": 1})
    response, _ = await _until_result(admin)
    assert response["success"]
    assert response["result"]["target"]["name"] == "Brot"


async def test_stock_targets_reject_invalid_or_stale_writes(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    request = {"type": "picnic_market/stock_target/set"}
    await client.send_json_auto_id({**request, "name": "Butter", "minimum": 1, "expected": 0})
    target = (await client.receive_json())["result"]["target"]
    uid = target["uid"]
    assert target == {"uid": uid, "name": "Butter", "product_id": None, "minimum": 1}
    await client.send_json_auto_id({"type": "picnic_market/subscribe"})
    assert (await _next_event(client))["stock_targets"] == [target]

    for fields in (
        {"uid": uid},
        {"minimum": 2},
        {"name": "  ", "minimum": 2},
        {"uid": "missing", "minimum": 2},
        {"uid": uid, "entry_id": "other", "minimum": 2},
        {"uid": uid, "name": "Käse", "minimum": 2},
        {"uid": uid, "product_id": "s100001", "minimum": 2},
        {"name": "Butter", "minimum": 2, "expected": 0},
        {"uid": uid, "minimum": 3, "expected": 2},
        {"uid": uid, "minimum": 0, "expected": 2},
        {"uid": uid, "minimum": 2, "expected": True},
        *({"uid": uid, "minimum": value} for value in (True, False, -1, 1.5, 1000, None)),
    ):
        await client.send_json_auto_id({**request, **fields})
        result, events = await _until_result(client)
        assert not result["success"] and not events, fields

    # A rejected deletion must leave the target available to a newly connected card.
    viewer = await hass_ws_client(hass)
    await viewer.send_json_auto_id({"type": "picnic_market/subscribe", "entry_id": market_entry.entry_id})
    assert (await _next_event(viewer))["stock_targets"] == [target]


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


async def test_scan_availability_follows_ai_capabilities(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True})
    assert (await _next_event(client))["can_scan"] is False
    hass.config_entries.async_update_entry(
        market_entry, options={**market_entry.options, CONF_AI_TASK_ENTITY: "ai_task.test"}
    )
    await hass.async_block_till_done()
    market = market_entry.runtime_data
    assert not market.can_scan
    for features in (None, 1, 2, 4):
        hass.states.async_set("ai_task.test", "unknown", {"supported_features": features})
        assert not market.can_scan

    # "unknown" is a valid task state before its first use.
    for status, features, expected in (("unknown", 3, True), ("unavailable", 3, False), ("unknown", 7, True)):
        hass.states.async_set("ai_task.test", status, {"supported_features": features})
        await hass.async_block_till_done()
        await client.send_json_auto_id({"type": "ping"})
        update = (await client.receive_json())["event"]
        assert set(update) == {"hashes", "can_scan"} and update["can_scan"] is expected
        assert (await client.receive_json())["type"] == "pong"


async def test_photo_preview_and_selective_apply(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """Only explicit confirmation publishes the selected count to other cards."""
    hass.config_entries.async_update_entry(
        market_entry, options={**market_entry.options, CONF_AI_TASK_ENTITY: "ai_task.test"}
    )
    await hass.async_block_till_done()
    market = market_entry.runtime_data
    milk = market.pantry_add({"name": "Milch", "qty": 1, "compartment": "Tür"})
    items = [{"name": "Senf", "qty": 1, "low": True}, {"name": "Milch", "qty": 3, "low": False}]
    calls = async_mock_service(hass, "ai_task", "generate_data", response={"data": {"items": items}})
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/subscribe", "delta": True})
    before = (await _next_event(client))["pantry"]
    photo = {
        "media_content_id": "media-source://media_source/local/picnic_market/scan_20261217-152222_0123456789abcdef0123456789abcdef.jpg",
        "media_content_type": "image/jpeg",
    }
    request = {
        "type": "picnic_market/pantry/scan_preview",
        "entry_id": market_entry.entry_id,
        "location": "Kühlschrank",
        "compartment": "Tür",
        **photo,
    }
    for bad_media in (
        {"media_content_id": "https://example.invalid/photo.jpg"},
        {"media_content_id": photo["media_content_id"].replace("picnic_market/", "picnic_market/../")},
        {"media_content_id": photo["media_content_id"] + "?extra=1"},
        {"media_content_type": "image/png"},
    ):
        await client.send_json_auto_id({**request, **bad_media})
        response, events = await _until_result(client)
        assert not response["success"] and not events
    assert not calls

    await client.send_json_auto_id(request)
    response, events = await _until_result(client)
    assert response["success"] and not events
    preview = response["result"]
    assert preview["found"] == items and preview["marked_empty"] == []
    assert market.data["pantry"] == before
    assert len(calls) == 1 and calls[0].data["attachments"] == [photo]

    apply = {
        "type": "picnic_market/pantry/scan_apply",
        "entry_id": market_entry.entry_id,
        "token": preview["token"],
        "selected": [1],
    }
    await client.send_json_auto_id(apply)
    response, events = await _until_result(client)
    assert response["result"] == {"found": [items[1]], "marked_empty": []}
    assert len(events) == 1 and events[0]["pantry_patch"]["upsert"] == [milk]
    assert market.data["pantry"] == [milk] and milk["qty"] == 3

    await client.send_json_auto_id(apply)
    response, events = await _until_result(client)
    assert not response["success"] and not events
    assert len(calls) == 1
