"""Pantry stock, dated batches and all-or-nothing photo recognition."""

from __future__ import annotations

from copy import deepcopy
from unittest.mock import AsyncMock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
import voluptuous as vol

from custom_components.picnic_market.const import CONF_AI_TASK_ENTITY, DOMAIN
from custom_components.picnic_market.manager import PicnicMarket, _items_from_ai
from custom_components.picnic_market.services import PANTRY_ADD_SCHEMA, PANTRY_UPDATE_SCHEMA

PHOTO = "media-source://pantry-test"
MILK = {"name": "Milch", "qty": 2, "low": False}
TASK = "homeassistant.core.ServiceRegistry.async_call"


def test_pantry_actions_reject_fractional_and_boolean_quantities() -> None:
    for schema, fields in ((PANTRY_ADD_SCHEMA, {"name": "Milch"}), (PANTRY_UPDATE_SCHEMA, {"uid": "x"})):
        for value in (True, False, 2.5, "1.5", -1, 1000, None):
            with pytest.raises(vol.Invalid):
                schema({**fields, "qty": value})
        for value in (0, 2.0, "999"):
            qty = schema({**fields, "qty": value})["qty"]
            assert isinstance(qty, int) and qty == int(value)


@pytest.fixture
async def market(hass: HomeAssistant, market_entry: MockConfigEntry) -> PicnicMarket:
    hass.config_entries.async_update_entry(
        market_entry, options={**market_entry.options, CONF_AI_TASK_ENTITY: "ai_task.test"}
    )
    await hass.async_block_till_done()
    return market_entry.runtime_data


async def test_best_before_service_and_explicit_clear(hass: HomeAssistant, market: PicnicMarket) -> None:
    result = await hass.services.async_call(
        DOMAIN,
        "pantry_add",
        {"name": "Milch", "best_before": "2028-02-29", "compartment": "Tür", "status": "low"},
        blocking=True,
        return_response=True,
    )
    uid = result["item"]["uid"]
    await hass.services.async_call(DOMAIN, "pantry_update", {"uid": uid, "compartment": None}, blocking=True)
    item = market._pantry_item(uid)
    assert item["best_before"] == "2028-02-29" and item["status"] == "low"
    assert item.get("compartment") is None
    market.pantry_update(uid, {"compartment": "Fach 1"})
    await hass.services.async_call(DOMAIN, "pantry_update", {"uid": uid, "best_before": None}, blocking=True)
    assert item.get("best_before") is None and item["compartment"] == "Fach 1"
    market.pantry_update(uid, {"location": "Vorrat"})
    assert item["location"] == "Vorrat" and item.get("compartment") is None
    market.pantry_update(uid, {"location": "Kühlschrank", "compartment": "Tür"})
    assert item["compartment"] == "Tür" and item["status"] == "low"


async def test_date_validation_and_restore_do_not_overwrite_stock(market: PicnicMarket) -> None:
    item = market.pantry_add({"name": "Milch", "best_before": "2028-02-29", "qty": 2})
    before = dict(item)
    for value in ("2027-02-29", "20280229", "2028-W03-1", "2028-2-29", "2028-02-29T00:00:00", 1, False, {}):
        with pytest.raises(ServiceValidationError) as err:
            market.pantry_update(item["uid"], {"name": "Käse", "best_before": value})
        assert err.value.translation_key == "invalid_best_before" and item == before
        with pytest.raises(ServiceValidationError):
            market.pantry_add({"name": "Käse", "best_before": value})
        with pytest.raises(ServiceValidationError):
            market.pantry_restore({**before, "uid": "removed", "best_before": value})
    assert market.data["pantry"] == [before]
    market.pantry_remove(item["uid"])
    assert market.pantry_restore(before) == before
    market.pantry_update(item["uid"], {"qty": 7})
    with pytest.raises(ServiceValidationError):
        market.pantry_restore(before)
    assert market._pantry_item(item["uid"])["qty"] == 7


async def test_dates_and_distinct_product_ids_keep_separate_batches(market: PicnicMarket) -> None:
    values = {"name": "Milch", "product_id": "s100001", "best_before": "2028-03-01"}
    batch = market.pantry_add(values)
    assert market.pantry_add(values)["uid"] == batch["uid"]
    second = market.pantry_add({**values, "best_before": "2028-03-02"})
    undated = market.pantry_add({**values, "best_before": None})
    other = market.pantry_add({**values, "product_id": "s100002"})
    assert len({item["uid"] for item in (batch, second, undated, other)}) == 4
    assert [item["qty"] for item in market.data["pantry"]] == [2, 1, 1, 1]
    market.pantry_update(second["uid"], {"note": "Geöffnet"})
    assert second["best_before"] == "2028-03-02"


async def test_stock_empty_ordered_and_replenished(market: PicnicMarket) -> None:
    item = market.pantry_add({"name": "Milch", "qty": 0})
    uid = item["uid"]
    assert item["status"] == "empty"
    market.pantry_update(uid, {"qty": 1})
    assert item["status"] == "ok"
    market.pantry_update(uid, {"status": "empty"})
    assert item["qty"] == 0
    market.pantry_update(uid, {"status": "ordered"})
    market.pantry_update(uid, {"compartment": None})
    assert item["status"] == "ordered" and item["qty"] == 0
    market.pantry_update(uid, {"qty": 3})
    assert item["status"] == "ok"
    market.pantry_update(uid, {"qty": 0, "status": "low"})
    assert item["status"] == "empty"
    market.pantry_add({"name": "Milch", "qty": 2})
    assert item["status"] == "ok" and item["qty"] == 2
    market.pantry_add({"name": "Milch", "qty": 0})
    assert item["status"] == "ok" and item["qty"] == 2
    with pytest.raises(ServiceValidationError):
        market.pantry_add({"name": "Milch", "qty": 999})
    assert item["qty"] == 2


def test_photo_parser_rejects_malformed_or_ambiguous_values() -> None:
    invalid = [
        None,
        "I cannot see anything",
        '{"items": [',
        {},
        {"items": []},
        {"items": [MILK], "partial": True},
        {"items": [MILK, None]},
        {"items": [MILK, {"name": "Butter", "qty": 1}]},
        {"items": [MILK, {**MILK, "name": " milch "}]},
        '{"items":[], "items":[{"name":"Milch","qty":2,"low":false}]}',
    ]
    for key, values in {
        "qty": [0, -3, 1000, True, 2.5, "2", None],
        "name": [None, False, 7, " ", "a" * 61],
        "low": [0, "false", None],
    }.items():
        invalid.extend({"items": [{**MILK, key: value}]} for value in values)
    for data in invalid:
        with pytest.raises(HomeAssistantError):
            _items_from_ai({"data": data}, scan=True)
    assert _items_from_ai({"data": {"items": [MILK]}}, scan=True) == [MILK]
    assert _items_from_ai({"data": {"items": [{"name": "Milch"}]}})[0]["name"] == "Milch"


async def test_invalid_scan_never_clears_or_partially_updates(market: PicnicMarket) -> None:
    market.pantry_add({"name": "Milch", "qty": 4})
    market.pantry_add({"name": "Butter", "qty": 3})
    before = deepcopy(market.data["pantry"])
    for data in ("invalid", {"items": []}, {"items": [MILK, {"name": "Käse"}]}):
        with (
            patch(TASK, AsyncMock(return_value={"data": data})),
            pytest.raises(HomeAssistantError) as err,
        ):
            await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
        assert err.value.translation_key == "pantry_scan_invalid"
        assert market.data["pantry"] == before


async def test_scan_respects_compartments_and_refuses_ambiguous_items(market: PicnicMarket) -> None:
    door = market.pantry_add({"name": "Milch", "qty": 4, "compartment": "Tür"})
    shelf = market.pantry_add({"name": "Milch", "qty": 3, "compartment": "Fach 1"})
    another = market.pantry_add({"name": "Butter", "location": "Vorrat"})
    with patch(TASK, AsyncMock(return_value={"data": {"items": [MILK]}})):
        with pytest.raises(ServiceValidationError) as err:
            await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
        assert err.value.translation_key == "pantry_scan_ambiguous"
        assert (door["qty"], shelf["qty"]) == (4, 3)
        await market.async_scan_photo(PHOTO, "Kühlschrank", "Tür", replace=True)
    assert (door["qty"], shelf["qty"], another["qty"]) == (2, 3, 1)


async def test_scan_never_merges_batches_or_loses_dates(market: PicnicMarket) -> None:
    market.pantry_add({"name": "Butter"})
    batch = market.pantry_add({"name": "Milch", "best_before": "2028-02-29", "qty": 3})
    before = deepcopy(market.data["pantry"])
    with patch(TASK, AsyncMock(return_value={"data": {"items": [MILK]}})):
        with pytest.raises(ServiceValidationError) as err:
            await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
        assert err.value.translation_key == "pantry_scan_batch"
        assert market.data["pantry"] == before
        market.pantry_add({"name": "Milch", "best_before": "2028-03-02", "qty": 2})
        market.pantry_update(batch["uid"], {"qty": 2})
        before = deepcopy(market.data["pantry"])
        with pytest.raises(ServiceValidationError) as err:
            await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
        assert err.value.translation_key == "pantry_scan_ambiguous"
        assert market.data["pantry"] == before


async def test_scan_checks_location_and_protects_concurrent_changes(market: PicnicMarket) -> None:
    item = market.pantry_add({"name": "Milch", "qty": 1})

    async def delayed_answer(*args, **kwargs):
        market.pantry_update(item["uid"], {"qty": 5})
        return {"data": {"items": [MILK]}}

    with patch(TASK, AsyncMock(side_effect=delayed_answer)) as call:
        with pytest.raises(ServiceValidationError):
            await market.async_scan_photo(PHOTO, "Vorrat", "Tür")
        with pytest.raises(ServiceValidationError):
            await market.async_scan_photo(PHOTO, replace=True)
        assert call.call_count == 0
        with pytest.raises(ServiceValidationError) as err:
            await market.async_scan_photo(PHOTO)
        assert err.value.translation_key == "pantry_scan_changed"
        assert item["qty"] == 5
    with patch(TASK, AsyncMock(return_value={"data": {"items": [MILK]}})):
        await market.async_scan_photo(PHOTO)
    assert item["qty"] == 2 and len(market.data["pantry"]) == 1


async def test_scan_keeps_an_outstanding_order_and_rejects_busy_items(market: PicnicMarket) -> None:
    milk = market.pantry_add({"name": "Milch", "qty": 1})
    butter = market.pantry_add({"name": "Butter", "qty": 0, "status": "ordered"})
    before = deepcopy(market.data["pantry"])
    with patch(TASK, AsyncMock(return_value={"data": {"items": [MILK]}})):
        market._pending_reorders.add(butter["uid"])
        with pytest.raises(ServiceValidationError) as err:
            await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
        assert err.value.translation_key == "pantry_reorder_busy"
        assert market.data["pantry"] == before
        market._pending_reorders.remove(butter["uid"])
        result = await market.async_scan_photo(PHOTO, "Kühlschrank", replace=True)
    assert milk["qty"] == 2
    assert butter["status"] == "ordered" and butter["qty"] == 0
    assert not result["marked_empty"]


async def test_legacy_stock_and_recipe_availability(market: PicnicMarket) -> None:
    items = [
        {"uid": "a", "name": "Eier", "qty": 3, "status": "empty"},
        {"uid": "b", "name": "Gouda", "qty": 0, "status": "ok"},
        {"uid": "c", "name": "Milch", "qty": 0, "status": "ordered"},
        {"uid": "d", "name": "Butter", "qty": 1, "status": "ordered"},
    ]
    with patch.object(market._store, "async_load", AsyncMock(return_value={"pantry": items})):
        await market.async_load()
    assert items[0]["qty"] == 0
    assert items[1]["status"] == "empty"
    assert items[2]["status"] == "ordered"
    assert not market._ingredient("Milch")["have"]
    assert market._ingredient("Butter")["have"]
