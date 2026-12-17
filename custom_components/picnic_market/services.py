"""Actions (services) of Picnic Market."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
import voluptuous as vol

from .const import DOMAIN, MAX_PANTRY_QTY, MAX_SEARCH_RESULTS, PANTRY_STATUSES

if TYPE_CHECKING:
    from .manager import PicnicMarket

ATTR_ENTRY = "config_entry_id"

_ENTRY = {vol.Optional(ATTR_ENTRY): cv.string}

SEARCH_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Required("term"): cv.string,
        vol.Optional("limit", default=12): vol.All(vol.Coerce(int), vol.Range(min=1, max=MAX_SEARCH_RESULTS)),
        vol.Optional("debug", default=False): cv.boolean,
    }
)
ADD_SCHEMA = vol.All(
    vol.Schema(
        {
            **_ENTRY,
            vol.Optional("product_id"): cv.string,
            vol.Optional("name"): cv.string,
            vol.Optional("gtin"): cv.string,
            vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
            vol.Optional("remember_as"): cv.string,
        }
    ),
    cv.has_at_least_one_key("product_id", "name", "gtin"),
)
REMOVE_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Required("product_id"): cv.string,
        vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
    }
)
STAPLES_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Optional("deliveries"): vol.All(vol.Coerce(int), vol.Range(min=1, max=30)),
        vol.Optional("min_purchases"): vol.All(vol.Coerce(int), vol.Range(min=1, max=20)),
    }
)
PIN_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Required("name"): cv.string,
        vol.Optional("product_id"): cv.string,
        vol.Optional("pinned", default=True): cv.boolean,
    }
)
OFFERS_SCHEMA = vol.Schema(
    {**_ENTRY, vol.Optional("maximum", default=60): vol.All(vol.Coerce(int), vol.Range(min=1, max=120))}
)
EXCLUDE_SCHEMA = vol.Schema(
    {**_ENTRY, vol.Required("product_id"): cv.string, vol.Optional("excluded", default=True): cv.boolean}
)


def pantry_quantity(value: Any) -> int:
    """Keep integer-valued selector inputs without silently truncating fractions."""
    if isinstance(value, str) and value.strip().isdecimal() and len(value.strip()) <= 3:
        value = int(value.strip())
    elif isinstance(value, float) and value.is_integer():
        value = int(value)
    if isinstance(value, bool) or not isinstance(value, int) or not 0 <= value <= MAX_PANTRY_QTY:
        raise vol.Invalid(f"Expected a whole number from 0 to {MAX_PANTRY_QTY}")
    return value


_PANTRY_VALUES = {
    vol.Optional("product_id"): cv.string,
    vol.Optional("image"): cv.string,
    vol.Optional("qty"): pantry_quantity,
    vol.Optional("location"): cv.string,
    vol.Optional("compartment"): vol.Any(None, cv.string),
    vol.Optional("best_before"): vol.Any(None, str),
    vol.Optional("category"): cv.string,
    vol.Optional("status"): vol.In(PANTRY_STATUSES),
    vol.Optional("note"): cv.string,
}
PANTRY_ADD_SCHEMA = vol.Schema({**_ENTRY, vol.Required("name"): cv.string, **_PANTRY_VALUES})
PANTRY_UPDATE_SCHEMA = vol.Schema(
    {**_ENTRY, vol.Required("uid"): cv.string, vol.Optional("name"): cv.string, **_PANTRY_VALUES}
)
PANTRY_UID_SCHEMA = vol.Schema({**_ENTRY, vol.Required("uid"): cv.string})
PANTRY_REORDER_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Required("uid"): cv.string,
        vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
    }
)
IMPORT_SCHEMA = vol.Schema({**_ENTRY, vol.Required("entity_id"): cv.entity_id, vol.Optional("location"): cv.string})
SCAN_SCHEMA = vol.Schema(
    {
        **_ENTRY,
        vol.Required("photo"): vol.Any(
            cv.string, vol.Schema({vol.Required("media_content_id"): cv.string}, extra=vol.ALLOW_EXTRA)
        ),
        vol.Optional("location"): cv.string,
        vol.Optional("compartment"): cv.string,
        vol.Optional("replace", default=False): cv.boolean,
    }
)


def get_market(hass: HomeAssistant, entry_id: str | None = None) -> PicnicMarket:
    """The loaded Picnic Market entry (the given one, else the first)."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED and (entry_id is None or entry.entry_id == entry_id):
            return entry.runtime_data
    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register all actions once."""

    def market(call: ServiceCall) -> PicnicMarket:
        return get_market(hass, call.data.get(ATTR_ENTRY))

    async def search(call: ServiceCall) -> ServiceResponse:
        products = await market(call).async_search(call.data["term"], call.data["limit"])
        result: dict[str, Any] = {"term": call.data["term"], "count": len(products), "products": products}
        if call.data["debug"]:
            result["raw_promotion_tiles"] = market(call).debug_search()
        return result

    async def add_to_cart(call: ServiceCall) -> ServiceResponse:
        return await market(call).async_add_to_cart(
            product_id=call.data.get("product_id"),
            name=call.data.get("name"),
            gtin=call.data.get("gtin"),
            count=call.data["count"],
            remember_as=call.data.get("remember_as"),
        )

    async def remove_from_cart(call: ServiceCall) -> ServiceResponse:
        return await market(call).async_remove_from_cart(call.data["product_id"], call.data["count"])

    async def refresh_staples(call: ServiceCall) -> ServiceResponse:
        return await market(call).async_refresh_staples(call.data.get("deliveries"), call.data.get("min_purchases"))

    async def pin_staple(call: ServiceCall) -> None:
        market(call).pin_staple(call.data.get("product_id"), call.data["name"], pinned=call.data["pinned"])

    async def check_offers(call: ServiceCall) -> ServiceResponse:
        return await market(call).async_check_offers(call.data["maximum"])

    async def exclude(call: ServiceCall) -> ServiceResponse:
        return {"excluded": market(call).set_excluded(call.data["product_id"], call.data["excluded"])}

    def _values(call: ServiceCall) -> dict[str, Any]:
        return {k: v for k, v in call.data.items() if k not in (ATTR_ENTRY, "uid")}

    async def pantry_add(call: ServiceCall) -> ServiceResponse:
        return {"item": market(call).pantry_add(_values(call))}

    async def pantry_update(call: ServiceCall) -> ServiceResponse:
        return {"item": market(call).pantry_update(call.data["uid"], _values(call))}

    async def pantry_remove(call: ServiceCall) -> ServiceResponse:
        return {"item": market(call).pantry_remove(call.data["uid"])}

    async def pantry_reorder(call: ServiceCall) -> ServiceResponse:
        return await market(call).async_pantry_reorder(call.data["uid"], call.data["count"])

    async def pantry_import(call: ServiceCall) -> ServiceResponse:
        return {"imported": await market(call).async_import_todo(call.data["entity_id"], call.data.get("location"))}

    async def pantry_scan(call: ServiceCall) -> ServiceResponse:
        photo = call.data["photo"]
        media_id = photo if isinstance(photo, str) else photo["media_content_id"]
        media_type = "image/jpeg" if isinstance(photo, str) else photo.get("media_content_type") or "image/jpeg"
        return await market(call).async_scan_photo(
            media_id, call.data.get("location"), call.data.get("compartment"), call.data["replace"], media_type
        )

    for name, handler, schema, response in (
        ("search", search, SEARCH_SCHEMA, SupportsResponse.ONLY),
        ("add_to_cart", add_to_cart, ADD_SCHEMA, SupportsResponse.OPTIONAL),
        ("remove_from_cart", remove_from_cart, REMOVE_SCHEMA, SupportsResponse.OPTIONAL),
        ("refresh_staples", refresh_staples, STAPLES_SCHEMA, SupportsResponse.OPTIONAL),
        ("pin_staple", pin_staple, PIN_SCHEMA, SupportsResponse.NONE),
        ("check_offers", check_offers, OFFERS_SCHEMA, SupportsResponse.OPTIONAL),
        ("exclude", exclude, EXCLUDE_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_add", pantry_add, PANTRY_ADD_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_update", pantry_update, PANTRY_UPDATE_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_remove", pantry_remove, PANTRY_UID_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_reorder", pantry_reorder, PANTRY_REORDER_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_import", pantry_import, IMPORT_SCHEMA, SupportsResponse.OPTIONAL),
        ("pantry_scan", pantry_scan, SCAN_SCHEMA, SupportsResponse.OPTIONAL),
    ):
        hass.services.async_register(DOMAIN, name, handler, schema=schema, supports_response=response)
