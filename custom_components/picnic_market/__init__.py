"""Picnic Market – shop at Picnic like in a real supermarket, right from Home Assistant.

Builds on the official Picnic integration (it uses its login) and adds:
product search with offers, staples, a pantry/fridge inventory and three dashboard cards
(market, search and pantry) that are registered automatically.
"""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN, FRONTEND_SCRIPT, FRONTEND_URL_BASE
from .http import async_register_upload_view
from .manager import PicnicMarket
from .services import async_setup_services
from .websocket import async_setup_websocket

PLATFORMS = [Platform.SENSOR, Platform.TODO]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type PicnicMarketConfigEntry = ConfigEntry[PicnicMarket]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register services, websocket commands, the upload endpoint and the cards."""
    async_setup_services(hass)
    async_setup_websocket(hass)
    async_register_upload_view(hass)
    await _async_register_frontend(hass)
    return True


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the cards and load them on every dashboard – no manual resource needed.

    Served without long-term cache headers: browsers revalidate the file, so a card update
    arrives with the next page load instead of waiting for a restart or a cache clear.
    """
    folder = Path(__file__).parent / "frontend"
    script = folder / FRONTEND_SCRIPT
    version = await hass.async_add_executor_job(lambda: int(script.stat().st_mtime))
    await hass.http.async_register_static_paths([StaticPathConfig(FRONTEND_URL_BASE, str(folder), cache_headers=False)])
    if "frontend" in hass.config.components:
        add_extra_js_url(hass, f"{FRONTEND_URL_BASE}/{FRONTEND_SCRIPT}?v={version}")


async def async_setup_entry(hass: HomeAssistant, entry: PicnicMarketConfigEntry) -> bool:
    market = PicnicMarket(hass, entry)
    await market.async_load()
    market.catalog.async_start()
    entry.runtime_data = market
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


async def _async_options_updated(hass: HomeAssistant, entry: PicnicMarketConfigEntry) -> None:
    """New locations or settings: tell open cards right away."""
    entry.runtime_data.async_changed(save=False)


async def async_unload_entry(hass: HomeAssistant, entry: PicnicMarketConfigEntry) -> bool:
    await entry.runtime_data.async_flush()
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
