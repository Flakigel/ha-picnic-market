"""Config and options flow."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.picnic_market.const import DOMAIN

USER_INPUT = {"locations": "Kühlschrank: Fach 1, Tür", "min_purchases": 2, "deliveries": 8}


async def test_requires_picnic(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": config_entries.SOURCE_USER})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "picnic_missing"


async def test_user_flow(hass: HomeAssistant, picnic_entry: ConfigEntry) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": config_entries.SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {**USER_INPUT, "locations": "  "})
    assert result["errors"] == {"locations": "invalid_locations"}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], USER_INPUT)
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"] == {"picnic_entry_id": picnic_entry.entry_id}
    assert result["options"]["locations"] == USER_INPUT["locations"]


async def test_options_flow(hass: HomeAssistant, market_entry: MockConfigEntry) -> None:
    result = await hass.config_entries.options.async_init(market_entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {**USER_INPUT, "locations": "Keller: Regal A"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert market_entry.runtime_data.locations == [{"name": "Keller", "compartments": ["Regal A"]}]
