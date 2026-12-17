"""Websocket commands used by the cards.

The cards never need entity ids: they subscribe once and receive cart, staples,
offers and pantry whenever something changes – also when the official Picnic
integration refreshes the cart on its own.
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
import hashlib
import json
from typing import Any

from homeassistant.auth.models import User
from homeassistant.auth.permissions.const import POLICY_CONTROL
from homeassistant.components import websocket_api
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError, Unauthorized
from homeassistant.helpers import config_validation as cv, entity_registry as er
from homeassistant.helpers.event import TrackStates, async_track_state_change_filtered
import voluptuous as vol

from .const import CATALOG_PAGE, CONF_AI_TASK_ENTITY, DOMAIN, MAX_SEARCH_RESULTS, PANTRY_STATUSES
from .services import get_market, pantry_quantity

_ENTRY = {vol.Optional("entry_id"): str}
_PANTRY_VALUES = {
    vol.Optional("name"): cv.string,
    vol.Optional("product_id"): vol.Any(None, cv.string),
    vol.Optional("image"): vol.Any(None, cv.string),
    vol.Optional("qty"): pantry_quantity,
    vol.Optional("location"): vol.Any(None, cv.string),
    vol.Optional("compartment"): vol.Any(None, cv.string),
    vol.Optional("best_before"): vol.Any(None, str),
    vol.Optional("category"): vol.Any(None, cv.string),
    vol.Optional("status"): vol.In(PANTRY_STATUSES),
    vol.Optional("note"): vol.Any(None, cv.string),
}

Handler = Callable[[HomeAssistant, websocket_api.ActiveConnection, dict[str, Any]], Awaitable[Any]]


def _command(schema: dict[Any, Any]) -> Callable[[Handler], Callable[..., Any]]:
    """Websocket command that returns the handler's result and turns errors into messages."""

    def decorator(func: Handler) -> Callable[..., Any]:
        @websocket_api.websocket_command(schema)
        @websocket_api.async_response
        @wraps(func)
        async def wrapper(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
            try:
                result = await func(hass, connection, msg)
            except Unauthorized:
                raise  # Let Home Assistant return its standard unauthorized response.
            except HomeAssistantError as err:
                connection.send_error(msg["id"], "picnic_market_error", str(err))
                return
            connection.send_result(msg["id"], result)

        return wrapper

    return decorator


def _can_edit_targets(hass: HomeAssistant, user: User, entry_id: str) -> bool:
    """Use control permission on this account's pantry, including renamed entities."""
    if user.is_admin:
        return True
    pantry = er.async_get(hass).async_get_entity_id("todo", DOMAIN, f"{entry_id}_pantry")
    return pantry is not None and user.permissions.check_entity(pantry, POLICY_CONTROL)


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    for command in (
        ws_subscribe,
        ws_search,
        ws_catalog_status,
        ws_catalog_page,
        ws_catalog_offers,
        ws_catalog_all,
        ws_client_log,
        ws_client_logs,
        ws_cart_add,
        ws_cart_remove,
        ws_exclude,
        ws_pin,
        ws_stock_target_set,
        ws_pantry_add,
        ws_pantry_update,
        ws_pantry_remove,
        ws_pantry_restore,
        ws_pantry_reorder,
        ws_pantry_undo_reorder,
        ws_pantry_scan_preview,
        ws_pantry_scan_apply,
        ws_wish_add,
        ws_wish_remove,
        ws_wish_accept,
        ws_recipe_plan,
        ws_recipe_add,
    ):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/subscribe",
        **_ENTRY,
        # Cards that understand updates with only the changed parts ask for them with ``delta``.
        vol.Optional("delta", default=False): bool,
        # Hashes of the parts the card still has from its last visit (kept in the browser).
        vol.Optional("known"): {str: str},
    }
)
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Send the state now and after every change.

    Without ``delta`` every message is the full snapshot (older cards). With ``delta`` the
    messages carry ``hashes`` (all parts) plus only the parts that changed; the pantry is sent
    item by item (``pantry_patch``) once the card has it. Nothing is sent when nothing changed.
    """
    try:
        market = get_market(hass, msg.get("entry_id"))
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "not_loaded", str(err))
        return

    tracker = DeltaTracker(msg.get("known") or {}) if msg["delta"] else None
    can_scan = False

    @callback
    def scan_changed(_event: Event) -> None:
        # Ignore normal changes to the task's last-used timestamp.
        if market.can_scan != can_scan:
            send()

    ai = async_track_state_change_filtered(hass, TrackStates(False, set(), set()), scan_changed)

    @callback
    def send() -> None:
        nonlocal can_scan
        entity_id = market.options.get(CONF_AI_TASK_ENTITY)
        ai.async_update_listeners(TrackStates(False, {entity_id} if entity_id else set(), set()))
        snapshot = market.snapshot()
        snapshot["stock_targets_read_only"] = not _can_edit_targets(hass, connection.user, market.entry.entry_id)
        can_scan = snapshot["can_scan"]
        if tracker is None:
            connection.send_message(websocket_api.event_message(msg["id"], snapshot))
            return
        update = tracker.update(snapshot)
        if update is not None:
            connection.send_message(websocket_api.event_message(msg["id"], update))

    unsubscribers = [market.async_add_listener(send), ai.async_remove]
    picnic = market.picnic_entry
    coordinator = getattr(picnic, "runtime_data", None) if picnic else None
    if coordinator is not None and hasattr(coordinator, "async_add_listener"):
        unsubscribers.append(coordinator.async_add_listener(send))

    @callback
    def unsubscribe() -> None:
        for unsub in unsubscribers:
            unsub()

    connection.subscriptions[msg["id"]] = unsubscribe
    connection.send_result(msg["id"])
    send()


def _hash(value: Any) -> str:
    raw = json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, default=str)
    return hashlib.blake2b(raw.encode(), digest_size=8).hexdigest()


class DeltaTracker:
    """Remembers what one card connection already has and builds the next small update."""

    def __init__(self, known: dict[str, str]) -> None:
        self._hashes: dict[str, str] = dict(known)
        # Pantry items the card has, uid -> hash, and their order (only after we sent them).
        self._items: dict[str, str] | None = None
        self._order: list[str] = []

    def update(self, snapshot: dict[str, Any]) -> dict[str, Any] | None:
        hashes = {key: _hash(value) for key, value in snapshot.items()}
        changed = {key: value for key, value in snapshot.items() if self._hashes.get(key) != hashes[key]}
        if not changed:
            return None
        out: dict[str, Any] = {"hashes": hashes}
        pantry = changed.pop("pantry", None)
        if pantry is not None:
            patch = self._pantry_patch(pantry)
            if patch is None:
                out["pantry"] = pantry
            else:
                out["pantry_patch"] = patch
        elif self._items is None:
            # The card already had this pantry from its last visit: remember it for item patches.
            self._remember(snapshot.get("pantry") or [])
        out.update(changed)
        self._hashes = hashes
        return out

    def _remember(self, pantry: list[dict[str, Any]]) -> None:
        self._items = {item["uid"]: _hash(item) for item in pantry}
        self._order = [item["uid"] for item in pantry]

    def _pantry_patch(self, pantry: list[dict[str, Any]]) -> dict[str, Any] | None:
        previous, previous_order = self._items, self._order
        self._remember(pantry)
        if previous is None:
            return None
        upsert = [item for item in pantry if previous.get(item["uid"]) != self._items[item["uid"]]]
        remove = [uid for uid in previous if uid not in self._items]
        patch: dict[str, Any] = {"upsert": upsert, "remove": remove}
        # The card keeps its order, drops removed items and appends new ones; send the order only
        # when the result would differ.
        new_uids = [item["uid"] for item in upsert if item["uid"] not in previous]
        expected = [uid for uid in previous_order if uid in self._items] + new_uids
        if expected != self._order:
            patch["order"] = self._order
        return patch


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/search",
        **_ENTRY,
        vol.Required("term"): cv.string,
        vol.Optional("limit", default=12): vol.All(vol.Coerce(int), vol.Range(min=1, max=MAX_SEARCH_RESULTS)),
    }
)
async def ws_search(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return {"products": await get_market(hass, msg.get("entry_id")).async_search(msg["term"], msg["limit"])}


_SHELVES = [
    {
        vol.Required("label"): vol.All(cv.string, vol.Length(max=80)),
        vol.Required("terms"): vol.All([vol.All(cv.string, vol.Length(min=1, max=60))], vol.Length(min=1, max=8)),
    }
]


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/catalog/status",
        **_ENTRY,
        vol.Required("dept"): vol.Match(r"^[a-z0-9_-]{1,40}$"),
        vol.Optional("shelves"): vol.All(_SHELVES, vol.Length(max=12)),
        vol.Optional("prepare", default=False): bool,
    }
)
async def ws_catalog_status(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return get_market(hass, msg.get("entry_id")).catalog_status(msg["dept"], msg.get("shelves"), msg["prepare"])


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/catalog/page",
        **_ENTRY,
        vol.Required("dept"): vol.Match(r"^[a-z0-9_-]{1,40}$"),
        vol.Optional("section", default=0): vol.All(vol.Coerce(int), vol.Range(min=0, max=500)),
        vol.Optional("promo", default=False): bool,
        vol.Optional("offset", default=0): vol.All(vol.Coerce(int), vol.Range(min=0)),
        vol.Optional("limit", default=CATALOG_PAGE): vol.All(vol.Coerce(int), vol.Range(min=1, max=2000)),
    }
)
async def ws_catalog_page(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return get_market(hass, msg.get("entry_id")).catalog_page(
        msg["dept"], msg["section"], msg["offset"], msg["limit"], msg["promo"]
    )


@_command(
    {vol.Required("type"): f"{DOMAIN}/catalog/all", **_ENTRY, vol.Required("dept"): vol.Match(r"^[a-z0-9_-]{1,40}$")}
)
async def ws_catalog_all(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return get_market(hass, msg.get("entry_id")).catalog_all(msg["dept"])


@_command({vol.Required("type"): f"{DOMAIN}/client/log", **_ENTRY, vol.Required("info"): dict})
async def ws_client_log(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    get_market(hass, msg.get("entry_id")).client_log(msg["info"])
    return {}


@_command({vol.Required("type"): f"{DOMAIN}/client/logs", **_ENTRY})
async def ws_client_logs(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return {"logs": getattr(get_market(hass, msg.get("entry_id")), "client_logs", [])}


@_command({vol.Required("type"): f"{DOMAIN}/catalog/offers", **_ENTRY})
async def ws_catalog_offers(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return get_market(hass, msg.get("entry_id")).catalog.offers()


def _cart_count(value: Any) -> Any:
    """Keep the original type for stricter stock target requests."""
    vol.All(vol.Coerce(int), vol.Range(min=1, max=50))(value)
    return value


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/cart/add",
        **_ENTRY,
        vol.Optional("product_id"): cv.string,
        vol.Optional("name"): cv.string,
        vol.Optional("image"): vol.Any(None, cv.string),
        vol.Optional("count"): _cart_count,
        vol.Optional("remember_as"): cv.string,
        vol.Optional("stock_target_uid"): str,
    }
)
async def ws_cart_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    market = get_market(hass, msg.get("entry_id"))
    if "stock_target_uid" in msg:
        if not _can_edit_targets(hass, connection.user, market.entry.entry_id):
            raise Unauthorized
        if "count" not in msg or any(key in msg for key in ("name", "remember_as", "image")):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="stock_target_cart_conflict")
        return await market.async_add_stock_shortage(msg["stock_target_uid"], msg.get("product_id"), msg["count"])
    return await market.async_add_to_cart(
        product_id=msg.get("product_id"),
        name=msg.get("name"),
        count=int(msg.get("count", 1)),
        remember_as=msg.get("remember_as"),
        image=msg.get("image"),
    )


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/cart/remove",
        **_ENTRY,
        vol.Required("product_id"): cv.string,
        vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
    }
)
async def ws_cart_remove(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_remove_from_cart(msg["product_id"], msg["count"])


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/exclude",
        **_ENTRY,
        vol.Required("product_id"): cv.string,
        vol.Optional("excluded", default=True): bool,
    }
)
async def ws_exclude(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return {"excluded": get_market(hass, msg.get("entry_id")).set_excluded(msg["product_id"], msg["excluded"])}


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/pin",
        **_ENTRY,
        vol.Required("name"): cv.string,
        vol.Optional("product_id"): vol.Any(None, cv.string),
        vol.Optional("image"): vol.Any(None, cv.string),
        vol.Optional("pinned", default=True): bool,
        vol.Optional("price"): vol.Any(None, vol.Coerce(float)),
        vol.Optional("unit"): vol.Any(None, cv.string),
    }
)
async def ws_pin(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    get_market(hass, msg.get("entry_id")).pin_staple(
        msg.get("product_id"), msg["name"], msg.get("image"), msg["pinned"], msg.get("price"), msg.get("unit")
    )
    return None


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/wish/add",
        **_ENTRY,
        vol.Required("name"): cv.string,
        vol.Optional("product_id"): vol.Any(None, cv.string),
        vol.Optional("image"): vol.Any(None, cv.string),
        vol.Optional("price"): vol.Any(None, vol.Coerce(float)),
    }
)
async def ws_wish_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    user = getattr(connection, "user", None)
    return {"wish": get_market(hass, msg.get("entry_id")).wish_add(msg, getattr(user, "name", None))}


@_command({vol.Required("type"): f"{DOMAIN}/wish/remove", **_ENTRY, vol.Required("uid"): str})
async def ws_wish_remove(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return {"wish": get_market(hass, msg.get("entry_id")).wish_remove(msg["uid"])}


@_command({vol.Required("type"): f"{DOMAIN}/wish/accept", **_ENTRY, vol.Required("uid"): str})
async def ws_wish_accept(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_wish_accept(msg["uid"])


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/recipe/plan",
        **_ENTRY,
        vol.Required("dish"): cv.string,
        vol.Optional("persons", default=4): vol.All(vol.Coerce(int), vol.Range(min=1, max=20)),
        vol.Optional("fresh", default=False): bool,
    }
)
async def ws_recipe_plan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_plan_recipe(msg["dish"], msg["persons"], msg["fresh"])


@_command({vol.Required("type"): f"{DOMAIN}/recipe/add", **_ENTRY, vol.Required("names"): [cv.string]})
async def ws_recipe_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_add_many(msg["names"])


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/stock_target/set",
        **_ENTRY,
        vol.Required("minimum"): int,
        vol.Optional("expected"): int,
        vol.Optional("uid"): str,
        vol.Optional("name"): str,
        vol.Optional("product_id"): str,
    }
)
async def ws_stock_target_set(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    market = get_market(hass, msg.get("entry_id"))
    if not _can_edit_targets(hass, connection.user, market.entry.entry_id):
        raise Unauthorized
    target = market.set_stock_target(
        msg["minimum"],
        uid=msg.get("uid"),
        name=msg.get("name"),
        product_id=msg.get("product_id"),
        expected=msg.get("expected"),
    )
    return {"target": target}


@_command({vol.Required("type"): f"{DOMAIN}/pantry/add", **_ENTRY, **_PANTRY_VALUES})
async def ws_pantry_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    values = {k: v for k, v in msg.items() if k not in ("id", "type", "entry_id")}
    return {"item": get_market(hass, msg.get("entry_id")).pantry_add(values)}


@_command({vol.Required("type"): f"{DOMAIN}/pantry/update", **_ENTRY, vol.Required("uid"): str, **_PANTRY_VALUES})
async def ws_pantry_update(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    values = {k: v for k, v in msg.items() if k not in ("id", "type", "entry_id", "uid")}
    return {"item": get_market(hass, msg.get("entry_id")).pantry_update(msg["uid"], values)}


@_command({vol.Required("type"): f"{DOMAIN}/pantry/remove", **_ENTRY, vol.Required("uid"): str})
async def ws_pantry_remove(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> Any:
    return {"item": get_market(hass, msg.get("entry_id")).pantry_remove(msg["uid"])}


@_command({vol.Required("type"): f"{DOMAIN}/pantry/restore", **_ENTRY, vol.Required("item"): dict})
async def ws_pantry_restore(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return {"item": get_market(hass, msg.get("entry_id")).pantry_restore(msg["item"])}


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/pantry/reorder",
        **_ENTRY,
        vol.Required("uid"): str,
        vol.Optional("consume", default=False): bool,
        vol.Optional("count", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
    }
)
async def ws_pantry_reorder(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_pantry_reorder(
        msg["uid"], msg["count"], consume=msg["consume"]
    )


@_command({vol.Required("type"): f"{DOMAIN}/pantry/undo_reorder", **_ENTRY, vol.Required("token"): str})
async def ws_pantry_undo_reorder(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_undo_pantry_reorder(msg["token"])


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/pantry/scan_preview",
        **_ENTRY,
        vol.Required("media_content_id"): str,
        vol.Required("media_content_type"): str,
        vol.Required("location"): str,
        vol.Optional("compartment"): vol.Any(None, str),
        vol.Optional("replace", default=False): bool,
    }
)
async def ws_pantry_scan_preview(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return await get_market(hass, msg.get("entry_id")).async_scan_preview(
        connection.user.id,
        msg["media_content_id"],
        msg["media_content_type"],
        msg["location"],
        msg.get("compartment"),
        msg["replace"],
    )


@_command(
    {
        vol.Required("type"): f"{DOMAIN}/pantry/scan_apply",
        **_ENTRY,
        vol.Required("token"): str,
        vol.Optional("selected"): vol.All([int], vol.Length(min=1)),
    }
)
async def ws_pantry_scan_apply(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> Any:
    return get_market(hass, msg.get("entry_id")).pantry_scan_apply(
        connection.user.id, msg["token"], msg.get("selected")
    )
