"""Setup and options of Picnic Market.

There is nothing secret to enter here: the Picnic login stays with the official
Picnic integration. The options hold the pantry layout and the staples settings.
"""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers import selector
import voluptuous as vol

from .const import (
    CONF_AI_TASK_ENTITY,
    CONF_DELIVERIES,
    CONF_LOCATIONS,
    CONF_MIN_PURCHASES,
    CONF_PICNIC_ENTRY,
    DEFAULT_DELIVERIES,
    DEFAULT_LOCATIONS,
    DEFAULT_LOCATIONS_DE,
    DEFAULT_MIN_PURCHASES,
    DOMAIN,
    PICNIC_DOMAIN,
)
from .manager import parse_locations


def _options_schema(values: dict[str, Any], default_locations: str) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_LOCATIONS, default=values.get(CONF_LOCATIONS, default_locations)): selector.TextSelector(
                selector.TextSelectorConfig(multiline=True)
            ),
            vol.Required(
                CONF_MIN_PURCHASES, default=values.get(CONF_MIN_PURCHASES, DEFAULT_MIN_PURCHASES)
            ): selector.NumberSelector(
                selector.NumberSelectorConfig(min=1, max=20, mode=selector.NumberSelectorMode.BOX)
            ),
            vol.Required(
                CONF_DELIVERIES, default=values.get(CONF_DELIVERIES, DEFAULT_DELIVERIES)
            ): selector.NumberSelector(
                selector.NumberSelectorConfig(min=1, max=30, mode=selector.NumberSelectorMode.BOX)
            ),
            vol.Optional(
                CONF_AI_TASK_ENTITY, description={"suggested_value": values.get(CONF_AI_TASK_ENTITY)}
            ): selector.EntitySelector(selector.EntitySelectorConfig(domain="ai_task")),
        }
    )


def _validate(user_input: dict[str, Any]) -> dict[str, str]:
    errors: dict[str, str] = {}
    locations = parse_locations(user_input.get(CONF_LOCATIONS))
    if not locations or any(not loc["name"] for loc in locations):
        errors[CONF_LOCATIONS] = "invalid_locations"
    return errors


def _clean(user_input: dict[str, Any]) -> dict[str, Any]:
    data = dict(user_input)
    data[CONF_MIN_PURCHASES] = int(data[CONF_MIN_PURCHASES])
    data[CONF_DELIVERIES] = int(data[CONF_DELIVERIES])
    return data


class PicnicMarketConfigFlow(ConfigFlow, domain=DOMAIN):
    """Link Picnic Market to a Picnic account that is already set up."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        picnic_entries = self.hass.config_entries.async_entries(PICNIC_DOMAIN)
        if not picnic_entries:
            return self.async_abort(reason="picnic_missing")
        default_locations = DEFAULT_LOCATIONS_DE if self.hass.config.language.startswith("de") else DEFAULT_LOCATIONS
        errors: dict[str, str] = {}
        if user_input is not None:
            entry_id = user_input.get(CONF_PICNIC_ENTRY) or picnic_entries[0].entry_id
            await self.async_set_unique_id(entry_id)
            self._abort_if_unique_id_configured()
            errors = _validate(user_input)
            if not errors:
                picnic = self.hass.config_entries.async_get_entry(entry_id)
                return self.async_create_entry(
                    title=f"Picnic Market ({picnic.title if picnic else 'Picnic'})",
                    data={CONF_PICNIC_ENTRY: entry_id},
                    options=_clean({k: v for k, v in user_input.items() if k != CONF_PICNIC_ENTRY}),
                )
        schema = _options_schema(user_input or {}, default_locations)
        if len(picnic_entries) > 1:
            schema = schema.extend(
                {
                    vol.Required(CONF_PICNIC_ENTRY): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=[selector.SelectOptionDict(value=e.entry_id, label=e.title) for e in picnic_entries]
                        )
                    )
                }
            )
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return PicnicMarketOptionsFlow()


class PicnicMarketOptionsFlow(OptionsFlow):
    """Change pantry layout, staples settings and the AI used for photo scans."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            errors = _validate(user_input)
            if not errors:
                return self.async_create_entry(data=_clean(user_input))
        values = {**self.config_entry.options, **(user_input or {})}
        return self.async_show_form(
            step_id="init", data_schema=_options_schema(values, DEFAULT_LOCATIONS), errors=errors
        )
