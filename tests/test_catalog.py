"""The whole assortment of a department: search results plus Picnic's category pages."""

from __future__ import annotations

from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_capture_events
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.picnic_market.const import CATALOG_RETRY
from custom_components.picnic_market.parsing import parse_category

from .conftest import search_page, tile

SHELVES = [{"label": "Milch & Drinks", "terms": ["Milch", "Hafermilch"]}]


def category_page() -> dict[str, Any]:
    return {
        "body": {
            "children": [
                {
                    "id": "vertical-article-tiles-sub-header-30",
                    "pml": {"component": {"accessibilityLabel": "Frische Milch"}},
                },
                {"children": [tile("s100001", "Gut&Günstig Milch 3,5%", 109), tile("s100003", "Weidemilch", 139)]},
                {"id": "vertical-article-tiles-sub-header-31", "pml": {"component": {"accessibilityLabel": "H-Milch"}}},
                {"children": [tile("s100004", "H-Milch 1,5%", 99)]},
            ]
        }
    }


def pages(path: str, add_picnic_headers: bool = False) -> dict[str, Any]:
    if "product-details-page-root" in path:
        return {"action": {"deeplink": "app.picnic://categories/1/l2/20/l3/30"}}
    if "L2-category-page-root?category_id=20&l3_category_id=30" in path:
        return category_page()
    raise ValueError(path)


async def _result(client) -> dict:
    while (msg := await client.receive_json())["type"] != "result":
        pass
    return msg["result"]


def test_category_page_is_grouped_by_its_headers() -> None:
    groups = parse_category(category_page())
    assert [g["label"] for g in groups] == ["Frische Milch", "H-Milch"]
    assert [p["id"] for p in groups[0]["products"]] == ["s100001", "s100003"]
    assert groups[1]["products"][0]["price"] == 0.99


async def test_catalog_is_built_from_category_pages(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.catalog.pause = 0
    picnic_client._get.side_effect = pages
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/catalog/status", "dept": "dairy", "shelves": SHELVES})
    first = await _result(client)
    assert first["state"] == "missing" or first["building"]
    await market.catalog._task

    await client.send_json_auto_id({"type": "picnic_market/catalog/status", "dept": "dairy", "shelves": SHELVES})
    status = await _result(client)
    assert status["state"] == "ready" and status["source"] == "category"
    assert status["total"] == 4  # three from the category, one more only the search knows
    assert [s["label"] for s in status["sections"]] == ["Frische Milch", "H-Milch", "Milch & Drinks"]
    assert status["info"]["categories_ok"] == 1 and not status["info"]["errors"]
    assert "building" not in status  # fresh: nothing is fetched again

    market.data["excluded"].append("s100003")
    await client.send_json_auto_id({"type": "picnic_market/catalog/page", "dept": "dairy", "section": 0})
    products = (await _result(client))["products"]
    assert [p["id"] for p in products] == ["s100001", "s100003"]
    assert products[1]["excluded"] is True


async def test_catalog_falls_back_to_the_searches(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.catalog.pause = 0
    picnic_client._get.side_effect = ValueError("gone")
    picnic_client.search.return_value = search_page(*(tile(f"s2000{i:02d}", f"Saft {i}", 100 + i) for i in range(30)))
    assert market.catalog_status("drinks", [{"label": "Saft", "terms": ["Saft"]}])["building"]
    await market.catalog._task
    status = market.catalog_status("drinks", [{"label": "Saft", "terms": ["Saft"]}])
    assert status["source"] == "search" and status["total"] == 30
    assert status["info"]["errors"]
    assert len(market.catalog_page("drinks", 0, 24, 24)["products"]) == 6
    # Other shelves: the catalogue is rebuilt, the old one stays readable meanwhile.
    again = market.catalog_status("drinks", [{"label": "Wasser", "terms": ["Wasser"]}])
    assert again["state"] == "ready" and again["building"]
    await market.catalog._task


async def test_offers_of_all_departments_and_favourites(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.catalog.pause = 0
    picnic_client._get.side_effect = ValueError("gone")
    market.catalog_status("dairy", SHELVES)
    await market.catalog._task
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/catalog/offers"})
    offers = await _result(client)
    assert offers["depts"] == [{"dept": "dairy", "count": 1}] and offers["total"] == 1 and offers["built"] == 1
    await client.send_json_auto_id({"type": "picnic_market/catalog/page", "dept": "dairy", "promo": True})
    products = (await _result(client))["products"]
    assert [p["id"] for p in products] == ["s100002"] and products[0]["promo"] is True

    await client.send_json_auto_id(
        {"type": "picnic_market/pin", "name": "Bio Vollmilch", "product_id": "s100002", "price": 1.27, "unit": "1 l"}
    )
    await _result(client)
    favourite = market.data["staples"][0]
    # The department knows its favourites, so the card shows them on top there.
    assert market.catalog_status("dairy", None)["favourites"] == ["s100002"]
    assert market.catalog_status("drinks", None)["favourites"] == []
    assert favourite["pinned"] and favourite["product_id"] == "s100002"
    assert favourite["price"] == 1.27 and favourite["unit"] == "1 l"
    await client.send_json_auto_id(
        {"type": "picnic_market/pin", "name": "Bio Vollmilch", "product_id": "s100002", "pinned": False}
    )
    await _result(client)
    assert not [s for s in market.data["staples"] if s.get("pinned")]


async def test_nightly_rebuild_keeps_the_old_copy_when_picnic_is_silent(
    hass: HomeAssistant, market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    catalog = market.catalog
    catalog.pause = 0
    picnic_client._get.side_effect = ValueError("gone")
    market.catalog_status("dairy", SHELVES)
    await catalog._task
    total = catalog.status("dairy")["total"]
    assert total and catalog.depts["dairy"]["shelves"] == SHELVES
    assert catalog.async_refresh_all() == 0  # fresh: nothing to do

    catalog.depts["dairy"]["t"] -= 24 * 3600
    picnic_client.search.side_effect = ValueError("offline")
    assert catalog.async_refresh_all() == 1
    await catalog._task
    assert catalog.status("dairy")["total"] == total  # yesterday's shelves stay
    assert catalog.status("dairy")["stale"] is True
    assert catalog.offers()["failed"] == 1
    assert catalog.async_refresh_all() == 0
    assert not catalog.stale("dairy", SHELVES)  # and Picnic is not asked again right away

    picnic_client.search.side_effect = None
    catalog.depts["dairy"]["tried"] = 0
    assert catalog.async_refresh_all() == 1
    await catalog._task
    assert not catalog.stale("dairy", SHELVES) and "tried" not in catalog.depts["dairy"]
    assert "stale" not in catalog.status("dairy") and catalog.offers()["failed"] == 0


async def test_failed_first_build_is_not_cached_and_retries_after_cooldown(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    catalog = market.catalog
    catalog.pause = 0
    picnic_client.search.side_effect = ValueError("offline")
    with patch("custom_components.picnic_market.catalog.time") as clock:
        clock.time.return_value = 1_800_000_000
        assert market.catalog_status("dairy", SHELVES)["building"]
        await catalog._task
        assert catalog.status("dairy") == {"state": "error", "retry_after": CATALOG_RETRY}
        assert catalog.bundle("dairy") is None
        assert catalog.offers()["built"] == 0 and catalog.offers()["failed"] == 1
        clock.time.return_value += CATALOG_RETRY - 1
        assert market.catalog_status("dairy", SHELVES)["retry_after"] == 1
        assert catalog._task.done() and picnic_client.search.call_count == 2
        clock.time.return_value += 1
        picnic_client.search.side_effect = None
        picnic_client._get.side_effect = pages
        assert market.catalog_status("dairy", SHELVES)["state"] == "building"
        await catalog._task
        status = market.catalog_status("dairy", SHELVES)
        assert status["state"] == "ready" and status["total"] == 4
        assert "retry_after" not in status and catalog.offers()["failed"] == 0


async def test_successful_empty_search_is_a_finished_catalog(
    market_entry: MockConfigEntry, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    catalog = market.catalog
    catalog.pause = 0
    picnic_client.search.return_value = search_page()
    market.catalog_status("dairy", SHELVES)
    await catalog._task
    status = market.catalog_status("dairy", SHELVES)
    assert status["state"] == "ready" and status["total"] == 0 and status["sections"] == []
    assert "building" not in status and "retry_after" not in status
    assert catalog.offers()["built"] == 1 and catalog.offers()["failed"] == 0
    assert not catalog.stale("dairy", SHELVES)


async def test_load_discards_only_legacy_failed_empty_catalogs(market_entry: MockConfigEntry) -> None:
    catalog = market_entry.runtime_data.catalog
    empty = {"t": 1, "source": "search", "sections": [], "shelves": SHELVES}
    stored = {"depts": {"dairy": {**empty, "info": {"errors": ["offline"]}}, "drinks": empty}}
    with patch.object(catalog._store, "async_load", new=AsyncMock(return_value=stored)):
        await catalog.async_load()
    assert catalog.status("dairy")["state"] == "missing" and catalog.stale("dairy", SHELVES)
    assert catalog.status("drinks")["state"] == "ready"


async def test_whole_department_in_one_call_and_card_reports(
    hass: HomeAssistant, market_entry: MockConfigEntry, hass_ws_client: WebSocketGenerator, picnic_client: MagicMock
) -> None:
    market = market_entry.runtime_data
    market.catalog.pause = 0
    picnic_client._get.side_effect = pages
    market.catalog_status("dairy", SHELVES)
    await market.catalog._task
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "picnic_market/catalog/all", "dept": "dairy"})
    bundle = await _result(client)
    assert bundle["updated"] == market.catalog.status("dairy")["updated"]
    assert [s["label"] for s in bundle["sections"]] == ["Frische Milch", "H-Milch", "Milch & Drinks"]
    assert sum(len(s["products"]) for s in bundle["sections"]) == 4
    await client.send_json_auto_id({"type": "picnic_market/catalog/all", "dept": "drinks"})
    assert await _result(client) == {"updated": None, "sections": []}

    events = async_capture_events(hass, "picnic_market_report")
    await client.send_json_auto_id(
        {
            "type": "picnic_market/client/log",
            "info": {"quelle": "picnic_market/market", "stufe": "fehler", "text": "x", "details": {"dept": "drinks"}},
        }
    )
    await _result(client)
    await hass.async_block_till_done()
    assert events[0].data["stufe"] == "fehler" and "drinks" in events[0].data["details"]
    await client.send_json_auto_id({"type": "picnic_market/client/logs"})
    logs = (await _result(client))["logs"]
    assert len(logs) == 1 and "drinks" in logs[0]["info"]
