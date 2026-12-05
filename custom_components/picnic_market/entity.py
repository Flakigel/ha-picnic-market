"""Base entity: one service device per Picnic Market entry, refreshed on every change."""

from __future__ import annotations

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity

from .const import DOMAIN, SIGNAL_UPDATED
from .manager import PicnicMarket


class PicnicMarketEntity(Entity):
    """Push-updated entity of Picnic Market."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, market: PicnicMarket, key: str) -> None:
        self.market = market
        self._attr_translation_key = key
        self._attr_unique_id = f"{market.entry.entry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, market.entry.entry_id)},
            name="Picnic Market",
            manufacturer="Picnic Market (community)",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(self.hass, f"{SIGNAL_UPDATED}_{self.market.entry.entry_id}", self._handle_update)
        )

    @callback
    def _handle_update(self) -> None:
        self.async_write_ha_state()
