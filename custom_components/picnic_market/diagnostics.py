"""Diagnostics: counts and settings only – no product lists, no account data."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from . import PicnicMarketConfigEntry


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: PicnicMarketConfigEntry) -> dict[str, Any]:
    market = entry.runtime_data
    picnic = market.picnic_entry
    return {
        "options": dict(entry.options),
        "picnic_entry_state": picnic.state.value if picnic else None,
        "country": market.country,
        "counts": {
            "staples": len(market.data["staples"]),
            "offers": len(market.data["offers"]),
            "excluded": len(market.data["excluded"]),
            "pinned": len(market.data["pinned"]),
            "purchases": len(market.data["purchases"]),
            "pantry": len(market.data["pantry"]),
        },
        "staples_updated": market.data["staples_updated"],
        "offers_updated": market.data["offers_updated"],
        "cart_available": market.cart().get("available"),
    }
