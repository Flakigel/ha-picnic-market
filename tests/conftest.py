"""Shared fixtures: a fake Picnic account so no test talks to Picnic."""

from __future__ import annotations

from collections.abc import Generator
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.setup import async_setup_component
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.picnic_market.const import CONF_LOCATIONS, CONF_PICNIC_ENTRY, DOMAIN

IMG = "a" * 64


def tile(pid: str, name: str, price: int, promo: str | None = None) -> dict[str, Any]:
    """A search tile shaped like Picnic's PML response."""
    node: dict[str, Any] = {
        "type": "SELLING_UNIT_TILE",
        "sellingUnit": {"id": pid, "name": name, "display_price": price, "image_id": IMG, "unit_quantity": "1 Stück"},
    }
    if promo:
        node["decorators"] = [{"text": promo}]
    return node


def search_page(*tiles: dict[str, Any]) -> dict[str, Any]:
    return {"body": {"child": {"children": list(tiles)}}}


def cart(*lines: tuple[str, str, int, int]) -> dict[str, Any]:
    return {
        "type": "ORDER",
        "items": [
            {
                "id": f"line-{pid}",
                "display_price": price * count,
                "items": [
                    {
                        "id": pid,
                        "name": name,
                        "unit_quantity": "1 Stück",
                        "image_ids": [IMG],
                        "decorators": [{"type": "QUANTITY", "quantity": count}],
                    }
                ],
            }
            for pid, name, price, count in lines
        ],
        "total_count": sum(line[3] for line in lines),
        "total_price": sum(line[2] * line[3] for line in lines),
    }


class FakeCoordinator:
    """Stands in for the official integration's update coordinator."""

    def __init__(self, client: MagicMock) -> None:
        self.picnic_api_client = client
        self.data: dict[str, Any] = {"cart_data": cart()}
        self.async_request_refresh = AsyncMock()
        self._listeners: list[Any] = []

    @callback
    def async_set_updated_data(self, data: dict[str, Any]) -> None:
        self.data = data
        for listener in list(self._listeners):
            listener()

    @callback
    def async_add_listener(self, listener: Any) -> Any:
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Allow loading custom_components in every test."""


@pytest.fixture
def picnic_client() -> MagicMock:
    client = MagicMock()
    client.search.return_value = search_page(
        tile("s100001", "Gut&Günstig Milch 3,5%", 109),
        tile("s100002", "Bio Vollmilch", 159, promo="-20%"),
    )
    client.add_product.side_effect = lambda pid, count=1: cart((pid, "Gut&Günstig Milch 3,5%", 109, count))
    client.remove_product.return_value = cart()
    client.get_deliveries.return_value = [
        {"delivery_id": "d1", "status": "COMPLETED"},
        {"delivery_id": "d2", "status": "COMPLETED"},
        {"delivery_id": "d3", "status": "CANCELLED"},
    ]
    client.get_delivery.return_value = {
        "orders": [
            {
                "items": [
                    {"items": [{"id": "s100001", "name": "Gut&Günstig Milch 3,5%", "price": 109, "image_ids": [IMG]}]},
                    {"items": [{"id": "s200000", "name": "Ibuprofen 400 Tabletten", "price": 299}]},
                ]
            }
        ]
    }
    client.get_article_by_gtin.return_value = {"id": "s100001", "name": "Gut&Günstig Milch 3,5%"}
    return client


@pytest.fixture
async def picnic_entry(hass: HomeAssistant, picnic_client: MagicMock) -> Generator[ConfigEntry]:
    """A loaded official Picnic entry whose runtime data is the fake coordinator."""
    entry = MockConfigEntry(
        domain="picnic", title="Familie", unique_id="picnic-user", data={"access_token": "x", "country_code": "DE"}
    )
    entry.add_to_hass(hass)
    coordinator = FakeCoordinator(picnic_client)

    async def fake_setup(hass: HomeAssistant, config_entry: ConfigEntry) -> bool:
        config_entry.runtime_data = coordinator
        return True

    with (
        patch("homeassistant.components.picnic.async_setup_entry", side_effect=fake_setup),
        patch("homeassistant.components.picnic.async_unload_entry", return_value=True),
    ):
        assert await async_setup_component(hass, "picnic", {})
        await hass.async_block_till_done()
        yield entry


@pytest.fixture
async def market_entry(hass: HomeAssistant, picnic_entry: ConfigEntry) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Picnic Market",
        unique_id=picnic_entry.entry_id,
        data={CONF_PICNIC_ENTRY: picnic_entry.entry_id},
        options={CONF_LOCATIONS: "Kühlschrank: Fach 1, Tür\nVorrat: Regal", "min_purchases": 2, "deliveries": 8},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
