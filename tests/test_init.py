"""Setup, actions, staples, offers and pantry."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.picnic_market.const import DOMAIN

from .conftest import search_page, tile


async def test_setup_creates_entities(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    assert hass.states.get("sensor.picnic_market_staples") is not None
    assert hass.states.get("sensor.picnic_market_matching_offers") is not None
    assert hass.states.get("todo.picnic_market_pantry") is not None


async def test_search_action(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    result = await hass.services.async_call(DOMAIN, "search", {"term": "Milch"}, blocking=True, return_response=True)
    assert result["count"] == 2
    assert result["products"][1]["promo"] is True


async def test_add_to_cart_remembers_purchase(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    result = await hass.services.async_call(
        DOMAIN, "add_to_cart", {"product_id": "s100001", "count": 2}, blocking=True, return_response=True
    )
    picnic_client.add_product.assert_called_once_with("s100001", 2)
    assert result["cart"]["count"] == 2
    market = market_entry.runtime_data
    assert market.data["purchases"]["s100001"]["count"] == 2


async def test_add_by_name_and_barcode(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    await hass.services.async_call(DOMAIN, "add_to_cart", {"name": "Milch"}, blocking=True)
    picnic_client.add_product.assert_called_with("s100001", 1)
    await hass.services.async_call(DOMAIN, "add_to_cart", {"gtin": "4006040000112"}, blocking=True)
    picnic_client.get_article_by_gtin.assert_called_with("4006040000112")


async def test_add_without_product_fails(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    picnic_client.search.return_value = search_page()
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "add_to_cart", {"name": "Einhornmilch"}, blocking=True)


async def test_staples_and_offers(hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock) -> None:
    result = await hass.services.async_call(DOMAIN, "refresh_staples", {}, blocking=True, return_response=True)
    assert result["deliveries"] == 2
    assert [s["id"] for s in result["staples"]] == ["s100001"]  # medicine filtered, bought twice
    await hass.services.async_call(DOMAIN, "pin_staple", {"name": "Bananen"}, blocking=True)

    picnic_client.search.return_value = search_page(
        tile("s100001", "Gut&Günstig Milch 3,5%", 99, promo="-10%"), tile("s3000", "Bananen", 199)
    )
    result = await hass.services.async_call(DOMAIN, "check_offers", {}, blocking=True, return_response=True)
    assert [o["id"] for o in result["offers"]] == ["s100001"]
    await hass.async_block_till_done()
    assert hass.states.get("sensor.picnic_market_matching_offers").state == "1"

    # A pinned staple with a preferred product also finds offers on similar products.
    await hass.services.async_call(DOMAIN, "pin_staple", {"name": "Bananen", "product_id": "s3000"}, blocking=True)
    staple = next(s for s in market_entry.runtime_data.data["staples"] if s["name"] == "Bananen")
    assert (staple["id"], staple["product_id"]) == ("name:Bananen", "s3000")
    picnic_client.search.return_value = search_page(
        tile("s3000", "Bananen", 199), tile("s3001", "Bio Bananen", 249, promo="-30%")
    )
    result = await hass.services.async_call(DOMAIN, "check_offers", {}, blocking=True, return_response=True)
    assert "s3001" in [o["id"] for o in result["offers"]]

    # Other fruit that Picnic lists next to the bananas is not an offer for bananas.
    picnic_client.search.return_value = search_page(
        tile("s3000", "Bananen", 199),
        tile("s3002", "Mango", 169, promo="-30%"),
        tile("s3003", "Bananenchips", 188, promo="-10%"),
    )
    result = await hass.services.async_call(DOMAIN, "check_offers", {}, blocking=True, return_response=True)
    assert not {"s3002", "s3003"} & {o["id"] for o in result["offers"]}
    result = await hass.services.async_call(
        DOMAIN, "search", {"term": "Bananen", "debug": True}, blocking=True, return_response=True
    )
    assert [t["product"] for t in result["raw_promotion_tiles"] if "tile" in t] == ["s3002", "s3003"]
    assert "-30%" in str(result["raw_promotion_tiles"][0]["tile"])

    await hass.services.async_call(DOMAIN, "exclude", {"product_id": "s100001"}, blocking=True)
    await hass.async_block_till_done()
    assert "s100001" not in [o["id"] for o in market_entry.runtime_data.data["offers"]]


async def test_partial_delivery_history_keeps_saved_staples(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    old = [{"id": "s100001", "name": "Milch", "count": 3}]
    updated = "2026-11-02T09:00:00+01:00"
    market.data.update(staples=old, staples_updated=updated)
    picnic_client.get_delivery.side_effect = [picnic_client.get_delivery.return_value, OSError("offline")]
    result = await market.async_refresh_staples()
    assert result == {"deliveries": 1, "complete": False, "count": 1, "staples": old}
    assert market.data["staples"] == old
    assert market.data["staples_updated"] == updated


async def test_failed_offer_search_keeps_snapshot_and_timestamp(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.pin_staple("s100001", "Milch")
    old = [{"id": "s100001", "name": "Milch", "matches": "Milch", "exact": True, "bought": 1}]
    updated = "2026-11-02T09:00:00+01:00"
    market.data.update(offers=old, offers_updated=updated)
    picnic_client.search.side_effect = OSError("offline")
    result = await hass.services.async_call(DOMAIN, "check_offers", {}, blocking=True, return_response=True)
    assert result == {"checked": 0, "failed": 1, "count": 1, "offers": old}
    assert market.snapshot()["offers"] == old
    assert market.snapshot()["offers_updated"] == updated
    assert market.snapshot()["offers_failed"] == 1

    # A successful search with no promotions really does clear the old offer.
    picnic_client.search.side_effect = None
    picnic_client.search.return_value = search_page(tile("s100001", "Milch", 109))
    result = await market.async_check_offers()
    assert result == {"checked": 1, "failed": 0, "count": 0, "offers": []}
    assert market.data["offers"] == []
    assert market.data["offers_updated"] != updated
    assert market.snapshot()["offers_failed"] == 0


async def test_partial_offer_search_merges_only_missing_matches(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.pin_staple("s100001", "Milch")
    market.pin_staple("s3000", "Bananen")
    updated = "2026-11-02T09:00:00+01:00"
    # Old versions only stored the name of the matching staple.
    milk = {"id": "s100001", "matches": "Milch", "exact": True, "bought": 1}
    previous = [
        milk,
        {"id": "s100002", "matches": "Milch", "staple_id": "name:Milch", "exact": False, "bought": 1},
        {"id": "s3000", "matches": "Bananen", "exact": True, "bought": 1},
    ]
    market.data.update(offers=previous, offers_updated=updated)
    picnic_client.search.side_effect = [
        search_page(tile("s3001", "Bio Bananen", 149, promo="-20%")),
        OSError("offline"),
    ]
    result = await market.async_check_offers()
    assert (result["checked"], result["failed"], result["count"]) == (1, 1, 3)
    by_id = {o["id"]: o for o in result["offers"]}
    assert set(by_id) == {"s100001", "s100002", "s3001"}
    assert by_id["s100001"] == milk
    assert by_id["s3001"]["staple_id"] == "name:Bananen"
    assert market.data["offers"] == result["offers"]
    assert market.data["offers_updated"] == updated


async def test_pantry_flow(hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock) -> None:
    market = market_entry.runtime_data
    first = market.pantry_add({"name": "Milch", "product_id": "s100001", "compartment": "Tür"})
    assert first["location"] == "Kühlschrank"
    again = market.pantry_add({"name": "milch", "compartment": "Tür", "location": "Kühlschrank"})
    assert again["uid"] == first["uid"] and again["qty"] == 2

    market.pantry_update(first["uid"], {"compartment": "Fach 1", "status": "low"})
    await hass.async_block_till_done()
    assert hass.states.get("sensor.picnic_market_running_low").state == "1"

    await hass.services.async_call(DOMAIN, "pantry_reorder", {"uid": first["uid"]}, blocking=True)
    picnic_client.add_product.assert_called_with("s100001", 1)
    assert market.data["pantry"][0]["status"] == "ordered"

    removed = market.pantry_remove(first["uid"])
    assert market.data["pantry"] == []
    market.pantry_restore(removed)
    assert market.data["pantry"][0]["uid"] == first["uid"]


async def test_todo_entity(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    await hass.services.async_call(
        "todo", "add_item", {"item": "Gouda"}, target={"entity_id": "todo.picnic_market_pantry"}, blocking=True
    )
    market = market_entry.runtime_data
    item = market.data["pantry"][0]
    assert (item["name"], item["location"]) == ("Gouda", "Kühlschrank")
    await hass.services.async_call(
        "todo",
        "update_item",
        {"item": item["uid"], "status": "completed"},
        target={"entity_id": "todo.picnic_market_pantry"},
        blocking=True,
    )
    assert market.data["pantry"] == []


async def test_import_todo_list(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    answer = {
        "todo.alt": {
            "items": [
                {
                    "summary": "Gouda",
                    "description": "2× · Kühlschrank · Tür · Käse & Wurst · knapp · img:/local/g.jpg",
                    "status": "needs_action",
                },
                {"summary": "Reis", "description": "1× · Vorrat · Regal", "status": "needs_action"},
                {"summary": "Weg", "description": "", "status": "completed"},
            ]
        }
    }
    with patch("homeassistant.core.ServiceRegistry.async_call", AsyncMock(return_value=answer)):
        assert await market.async_import_todo("todo.alt") == 2
    gouda, reis = market.data["pantry"]
    assert (
        gouda["qty"],
        gouda["location"],
        gouda["compartment"],
        gouda["status"],
        gouda["category"],
        gouda["image"],
    ) == (2, "Kühlschrank", "Tür", "low", "Käse & Wurst", "/local/g.jpg")
    assert (reis["location"], reis["compartment"]) == ("Vorrat", "Regal")


async def test_import_understands_free_descriptions(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    hass.config_entries.async_update_entry(
        market_entry,
        options={
            **market_entry.options,
            "locations": "Siemens: Fach 1, Fach 4, Tür\nObst & Co: Obstschale, Arbeitsplatte",
        },
    )
    answer = {
        "todo.alt": {
            "items": [
                {
                    "summary": "Joghurt",
                    "description": "2× · Siemens Fach 4 + Kühlschrank 2 · Milch & Butter",
                    "status": "needs_action",
                },
                {"summary": "Bananen", "description": "ca. 8× · Obstschale · Obst & Gemüse", "status": "needs_action"},
                {
                    "summary": "Äpfel",
                    "description": "mehrere · Obstschale (Haube) · Obst & Gemüse",
                    "status": "needs_action",
                },
                {
                    "summary": "Aufschnitt",
                    "description": "mehrere · Siemens · Schubladen · Käse & Wurst · 🛒 bestellt",
                    "status": "needs_action",
                },
            ]
        }
    }
    with patch("homeassistant.core.ServiceRegistry.async_call", AsyncMock(return_value=answer)):
        assert await market.async_import_todo("todo.alt") == 4
    by_name = {i["name"]: i for i in market.data["pantry"]}
    assert (by_name["Joghurt"]["location"], by_name["Joghurt"]["compartment"], by_name["Joghurt"]["qty"]) == (
        "Siemens",
        "Fach 4",
        2,
    )
    assert (by_name["Bananen"]["location"], by_name["Bananen"]["compartment"], by_name["Bananen"]["qty"]) == (
        "Obst & Co",
        "Obstschale",
        8,
    )
    assert by_name["Äpfel"]["compartment"] == "Obstschale" and by_name["Äpfel"]["note"] == "mehrere"
    aufschnitt = by_name["Aufschnitt"]
    assert (aufschnitt["category"], aufschnitt["status"], aufschnitt["note"]) == (
        "Käse & Wurst",
        "ordered",
        "mehrere · Schubladen",
    )


async def test_scan_photo(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    market = market_entry.runtime_data
    hass.config_entries.async_update_entry(
        market_entry, options={**market_entry.options, "ai_task_entity": "ai_task.test"}
    )
    old = market.pantry_add({"name": "Butter", "location": "Kühlschrank", "compartment": "Tür"})
    answer = {"data": '```json\n{"items": [{"name": "Milch", "qty": 2, "low": false}]}\n```'}
    with patch("homeassistant.core.ServiceRegistry.async_call", AsyncMock(return_value=answer)) as call:
        result = await market.async_scan_photo("media-source://x", "Kühlschrank", "Tür", replace=True)
    assert call.call_args.args[:2] == ("ai_task", "generate_data")
    assert result["marked_empty"] == ["Butter"]
    assert market._pantry_item(old["uid"])["status"] == "empty"
    assert any(i["name"] == "Milch" and i["qty"] == 2 for i in market.data["pantry"])


async def test_unload(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    assert await hass.config_entries.async_unload(market_entry.entry_id)
