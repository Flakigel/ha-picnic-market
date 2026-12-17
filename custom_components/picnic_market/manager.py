"""Core logic of Picnic Market: search, cart, staples, offers and the pantry."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import json
import logging
import re
import time
from typing import Any
import uuid

from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .catalog import Catalog
from .const import (
    CONF_AI_TASK_ENTITY,
    CONF_DELIVERIES,
    CONF_LOCATIONS,
    CONF_MIN_PURCHASES,
    CONF_PICNIC_ENTRY,
    DEFAULT_DELIVERIES,
    DEFAULT_LOCATIONS,
    DEFAULT_MIN_PURCHASES,
    DOMAIN,
    MAX_INGREDIENTS,
    MAX_RECIPES,
    MAX_STAPLES,
    MAX_WISHES,
    PANTRY_STATUS_EMPTY,
    PANTRY_STATUS_OK,
    PANTRY_STATUS_ORDERED,
    PANTRY_STATUSES,
    PICNIC_DOMAIN,
    SIGNAL_UPDATED,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .parsing import cart_summary, debug_tiles, is_medicine, parse_products, short_name, similar

_LOGGER = logging.getLogger(__name__)

CART_DATA = "cart_data"  # key used by the official Picnic coordinator
PANTRY_FIELDS = ("name", "product_id", "image", "qty", "location", "compartment", "status", "category", "note")


def parse_locations(text: str | None) -> list[dict[str, Any]]:
    """Parse ``"Fridge: Top, Door"`` lines into ``[{name, compartments}]``."""
    locations: list[dict[str, Any]] = []
    for line in (text or DEFAULT_LOCATIONS).splitlines():
        if not line.strip():
            continue
        name, _, rest = line.partition(":")
        compartments = [c.strip() for c in rest.split(",") if c.strip()]
        locations.append({"name": name.strip(), "compartments": compartments})
    return locations


class PicnicMarket:
    """Everything the integration knows and does, for one Picnic account."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{STORAGE_KEY}_{entry.entry_id}")
        self.data: dict[str, Any] = {}
        self._lock = asyncio.Lock()
        self._accepting_wishes: set[str] = set()
        self.last_search_raw: Any = None
        self._listeners: set[Callable[[], None]] = set()
        self.catalog = Catalog(hass, entry.entry_id, self._client, lambda: self.country)

    # ------------------------------------------------------------------ setup
    async def async_load(self) -> None:
        await self.catalog.async_load()
        stored = await self._store.async_load() or {}
        self.data = {
            "staples": stored.get("staples", []),
            "staples_updated": stored.get("staples_updated"),
            "offers": stored.get("offers", []),
            "offers_updated": stored.get("offers_updated"),
            "offers_failed": stored.get("offers_failed", 0),
            "excluded": stored.get("excluded", []),
            "pinned": stored.get("pinned", []),
            "purchases": stored.get("purchases", {}),
            "pantry": stored.get("pantry", []),
            "wishes": stored.get("wishes", []),
            "recipes": stored.get("recipes", []),
        }

    @property
    def options(self) -> dict[str, Any]:
        return {**self.entry.data, **self.entry.options}

    @property
    def locations(self) -> list[dict[str, Any]]:
        return parse_locations(self.options.get(CONF_LOCATIONS))

    @property
    def picnic_entry(self) -> ConfigEntry | None:
        entry_id = self.options.get(CONF_PICNIC_ENTRY)
        entry = self.hass.config_entries.async_get_entry(entry_id) if entry_id else None
        if entry is None:
            entries = self.hass.config_entries.async_entries(PICNIC_DOMAIN)
            entry = entries[0] if entries else None
        return entry

    @property
    def country(self) -> str:
        entry = self.picnic_entry
        return str((entry.data.get("country_code") if entry else None) or "DE").lower()

    def _coordinator(self) -> Any:
        entry = self.picnic_entry
        if entry is None or entry.state is not ConfigEntryState.LOADED:
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="picnic_not_ready")
        return entry.runtime_data

    def _client(self) -> Any:
        return self._coordinator().picnic_api_client

    # --------------------------------------------------------------- updates
    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> Callable[[], None]:
        self._listeners.add(listener)
        return lambda: self._listeners.discard(listener)

    @callback
    def async_changed(self, save: bool = True) -> None:
        """Persist (debounced) and tell entities and open cards."""
        if save:
            self._store.async_delay_save(lambda: self.data, 2)
        async_dispatcher_send(self.hass, f"{SIGNAL_UPDATED}_{self.entry.entry_id}")
        for listener in list(self._listeners):
            listener()

    async def async_flush(self) -> None:
        self.catalog.async_stop()
        await self._store.async_save(self.data)

    async def _run(self, func: Callable[..., Any], *args: Any) -> Any:
        try:
            return await self.hass.async_add_executor_job(func, *args)
        except HomeAssistantError:
            raise
        except Exception as err:
            raise HomeAssistantError(
                translation_domain=DOMAIN,
                translation_key="picnic_request_failed",
                translation_placeholders={"error": str(err) or type(err).__name__},
            ) from err

    # ---------------------------------------------------------------- search
    async def async_search(self, term: str, limit: int = 12) -> list[dict[str, Any]]:
        term = term.strip()
        if not term:
            return []
        raw = await self._run(self._client().search, term)
        self.last_search_raw = raw
        products = parse_products(raw, self.country)[:limit]
        excluded = set(self.data["excluded"])
        staple_ids = {s.get("product_id") or s["id"] for s in self.data["staples"]}
        for product in products:
            product["excluded"] = product["id"] in excluded
            product["staple"] = product["id"] in staple_ids
        return products

    # --------------------------------------------------------------- catalog
    def _flag(self, products: list[dict[str, Any]]) -> list[dict[str, Any]]:
        excluded = set(self.data["excluded"])
        staple_ids = {s.get("product_id") or s["id"] for s in self.data["staples"]}
        for product in products:
            product["excluded"] = product["id"] in excluded
            product["staple"] = product["id"] in staple_ids
        return products

    def catalog_status(self, key: str, shelves: list[dict[str, Any]] | None, prepare: bool = False) -> dict[str, Any]:
        """Overview of a department's catalogue; starts or refreshes it when the card sends its shelves."""
        if shelves and self.catalog.stale(key, shelves):
            self._client()  # raises a readable error while Picnic is not ready
            self.catalog.async_request(key, shelves, first=not prepare)
        status = self.catalog.status(key)
        # Favourites that stand in this department, so the card can put them on top there.
        pinned = {s.get("product_id") for s in self.data["staples"] if s.get("pinned")} - {None}
        status["favourites"] = sorted(pinned & self.catalog.ids(key)) if pinned else []
        return status

    def catalog_all(self, key: str) -> dict[str, Any]:
        """The whole department at once; the card stores it on the device and asks again only after a rebuild."""
        return self.catalog.bundle(key) or {"updated": None, "sections": []}

    def client_log(self, info: dict[str, Any]) -> None:
        """A card reports a problem (script error, lost connection, a page the phone killed).

        The report is kept for a look afterwards, written to the log and sent as the event
        ``picnic_market_report``, so a central log service can collect it.
        """
        text = json.dumps(info, ensure_ascii=False, default=str)[:8000]
        self.client_logs = [*getattr(self, "client_logs", []), {"t": time.time(), "info": text}][-30:]
        level = {"fehler": logging.ERROR, "kritisch": logging.ERROR, "info": logging.INFO}.get(
            str(info.get("stufe")), logging.WARNING
        )
        _LOGGER.log(level, "Card report: %s", text)
        fields = ("vertrag", "kennung", "art", "stufe", "quelle", "text", "version", "zeit", "geraet")
        self.hass.bus.async_fire(
            f"{DOMAIN}_report",
            {
                "entry_id": self.entry.entry_id,
                **{k: str(info[k])[:300] for k in fields if k in info},
                "details": json.dumps(info.get("details", {}), ensure_ascii=False, default=str)[:8000],
            },
        )

    def catalog_page(self, key: str, section: int, offset: int, limit: int, promo: bool = False) -> dict[str, Any]:
        return {"products": self._flag(self.catalog.page(key, section, offset, limit, promo))}

    # ------------------------------------------------------------------ cart
    def cart(self) -> dict[str, Any]:
        """Cart as cached by the official integration (refreshed after every change)."""
        try:
            coordinator = self._coordinator()
        except HomeAssistantError:
            return {"count": None, "total": None, "lines": [], "available": False}
        cart = (coordinator.data or {}).get(CART_DATA)
        summary = cart_summary(cart, self.country) if cart is not None else {"count": None, "total": None, "lines": []}
        summary["available"] = True
        return summary

    async def _after_cart_change(self, new_cart: Any) -> None:
        coordinator = self._coordinator()
        if new_cart is not None and isinstance(coordinator.data, dict):
            # Show the new cart immediately, then let the official integration refresh.
            coordinator.async_set_updated_data({**coordinator.data, CART_DATA: new_cart})
        await coordinator.async_request_refresh()
        self.async_changed(save=False)

    async def async_resolve(
        self, product_id: str | None = None, name: str | None = None, gtin: str | None = None
    ) -> dict[str, Any]:
        """Find the product to order from an id, a barcode or a name."""
        if product_id:
            return {"id": product_id, "name": name}
        client = self._client()
        if gtin:
            digits = re.sub(r"\D", "", gtin)
            article = await self._run(client.get_article_by_gtin, digits)
            if article is None:
                raise ServiceValidationError(
                    translation_domain=DOMAIN,
                    translation_key="gtin_not_found",
                    translation_placeholders={"gtin": digits},
                )
            return {
                "id": getattr(article, "id", None) or article.get("id"),
                "name": getattr(article, "name", None) or name,
            }
        if name:
            hits = await self.async_search(name, limit=1)
            if not hits:
                raise ServiceValidationError(
                    translation_domain=DOMAIN,
                    translation_key="product_not_found",
                    translation_placeholders={"name": name},
                )
            return hits[0]
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="product_missing")

    async def async_add_to_cart(
        self,
        product_id: str | None = None,
        name: str | None = None,
        gtin: str | None = None,
        count: int = 1,
        remember_as: str | None = None,
        image: str | None = None,
        *,
        wish_uid: str | None = None,
    ) -> dict[str, Any]:
        """Put a product into the Picnic cart and remember the purchase."""
        product = await self.async_resolve(product_id, name, gtin)
        new_cart = await self._run(self._client().add_product, product["id"], count)
        if wish_uid is not None:
            # Picnic has accepted the write. A subsequent refresh failure must not
            # leave the wish available for a second addition.
            self.data["wishes"] = [w for w in self.data["wishes"] if w["uid"] != wish_uid]
        # Remember what the household buys; this feeds the staples.
        purchase = self.data["purchases"].setdefault(product["id"], {"count": 0})
        purchase["count"] += count
        purchase["last"] = dt_util.now().isoformat()
        purchase["name"] = remember_as or product.get("name") or purchase.get("name") or product["id"]
        if image or product.get("image"):
            purchase["image"] = image or product.get("image")
        # Pantry items for this product are now on their way.
        for item in self.data["pantry"]:
            if item.get("product_id") == product["id"] and item.get("status") in ("low", PANTRY_STATUS_EMPTY):
                item["status"] = PANTRY_STATUS_ORDERED
        self.async_changed()
        await self._after_cart_change(new_cart)
        cart = self.cart()
        line = next((x for x in cart["lines"] if x["id"] == product["id"]), None)
        return {"product_id": product["id"], "name": (line or {}).get("name") or purchase["name"], "cart": cart}

    async def async_remove_from_cart(self, product_id: str, count: int = 1) -> dict[str, Any]:
        new_cart = await self._run(self._client().remove_product, product_id, count)
        await self._after_cart_change(new_cart)
        return {"cart": self.cart()}

    # ---------------------------------------------------------------- staples
    async def async_refresh_staples(
        self, deliveries: int | None = None, min_purchases: int | None = None
    ) -> dict[str, Any]:
        """Work out what the household buys regularly."""
        deliveries = deliveries or self.options.get(CONF_DELIVERIES, DEFAULT_DELIVERIES)
        min_purchases = min_purchases or self.options.get(CONF_MIN_PURCHASES, DEFAULT_MIN_PURCHASES)
        client = self._client()
        async with self._lock:
            counts: dict[str, dict[str, Any]] = {}
            read = 0
            complete = True
            try:
                summaries = await self._run(client.get_deliveries)
                ids = [
                    getattr(d, "delivery_id", None) or (d.get("delivery_id") if isinstance(d, dict) else None)
                    for d in summaries or []
                    if str(getattr(d, "status", None) or (d.get("status") if isinstance(d, dict) else "") or "").upper()
                    in ("COMPLETED", "DELIVERED")
                ]
                for delivery_id in [i for i in ids if i][:deliveries]:
                    detail = await self._run(client.get_delivery, delivery_id)
                    read += 1
                    for product in parse_products(detail, self.country):
                        entry = counts.setdefault(
                            product["id"],
                            {
                                **{k: product.get(k) for k in ("name", "image", "unit", "price")},
                                "id": product["id"],
                                "count": 0,
                                "source": "delivery",
                            },
                        )
                        entry["count"] += 1
                    await asyncio.sleep(0.3)
            except HomeAssistantError as err:
                _LOGGER.warning("Picnic delivery history not readable: %s", err)
                # The next action typically checks offers for this list. Never
                # replace a saved list with just the deliveries we managed to read.
                complete = False
                if self.data["staples"]:
                    staples = self.data["staples"]
                    return {"deliveries": read, "complete": False, "count": len(staples), "staples": staples}

            for pid, purchase in self.data["purchases"].items():
                entry = counts.setdefault(
                    pid,
                    {
                        "id": pid,
                        "name": purchase.get("name"),
                        "image": purchase.get("image"),
                        "count": 0,
                        "source": "cart",
                    },
                )
                entry["count"] = max(entry["count"], purchase.get("count", 0))
            for pinned in self.data["pinned"]:
                entry = counts.setdefault(pinned["id"], {**pinned, "count": 0})
                entry["pinned"] = True
                entry["source"] = "pinned"

            previous = {s["id"]: s for s in self.data["staples"]}
            staples = []
            for entry in counts.values():
                if not entry.get("name") or is_medicine(entry["name"]):
                    continue
                if entry["count"] < min_purchases and not entry.get("pinned"):
                    continue
                for key in ("product_id", "image", "unit", "price"):
                    if not entry.get(key) and previous.get(entry["id"], {}).get(key):
                        entry[key] = previous[entry["id"]][key]
                staples.append(entry)
            staples.sort(key=lambda s: (not s.get("pinned"), -s["count"], s["name"].lower()))
            self.data["staples"] = staples[:MAX_STAPLES]
            if complete:
                self.data["staples_updated"] = dt_util.now().isoformat()
            self.async_changed()
        return {
            "deliveries": read,
            "complete": complete,
            "count": len(self.data["staples"]),
            "staples": self.data["staples"],
        }

    def pin_staple(
        self,
        product_id: str | None,
        name: str,
        image: str | None = None,
        pinned: bool = True,
        price: float | None = None,
        unit: str | None = None,
    ) -> None:
        """Mark something as a staple even without purchase history.

        Pinned staples are generic ("name:Milch"): offers on similar products count too,
        the optional product id is the preferred product for reordering.
        """
        key = f"name:{name}"
        drop = {key, product_id}
        self.data["pinned"] = [p for p in self.data["pinned"] if p["id"] not in drop]
        self.data["staples"] = [s for s in self.data["staples"] if s["id"] not in drop]
        if pinned:
            item = {"id": key, "name": name, "image": image, "pinned": True, "source": "pinned", "count": 0}
            if product_id:
                item["product_id"] = product_id
            if price is not None:
                item["price"] = price
            if unit:
                item["unit"] = unit
            self.data["pinned"].append(item)
            self.data["staples"].insert(0, dict(item))
        self.async_changed()

    def set_excluded(self, product_id: str, excluded: bool = True) -> list[str]:
        excluded_ids = [x for x in self.data["excluded"] if x != product_id]
        if excluded:
            excluded_ids.append(product_id)
        self.data["excluded"] = excluded_ids
        blocked = set(excluded_ids)
        self.data["offers"] = [
            o for o in self.data["offers"] if o["id"] not in blocked and f"name:{o.get('matches')}" not in blocked
        ]
        self.async_changed()
        return excluded_ids

    def debug_search(self, limit: int = 3) -> list[dict[str, Any]]:
        """Raw tiles of the last search that count as promoted (for bug reports)."""
        return debug_tiles(self.last_search_raw, limit)

    # ----------------------------------------------------------------- offers
    async def async_check_offers(self, maximum: int = 60) -> dict[str, Any]:
        """Look up every staple and keep the ones Picnic currently promotes."""
        client = self._client()
        async with self._lock:
            excluded = set(self.data["excluded"])
            found: list[dict[str, Any]] = []
            failed: dict[str, str] = {}
            checked = 0
            for staple in [s for s in self.data["staples"] if s["id"] not in excluded][:maximum]:
                try:
                    raw = await self._run(client.search, short_name(staple["name"]))
                except HomeAssistantError as err:
                    _LOGGER.debug("Search for %s failed: %s", staple["name"], err)
                    failed[staple["id"]] = staple["name"]
                    continue
                checked += 1
                products = [p for p in parse_products(raw, self.country) if not is_medicine(p["name"])]
                if staple["id"].startswith("name:"):
                    # Generic staple ("Bananas"): take the best hit as product, offers among the top 6 count.
                    if products:
                        best = next((p for p in products if p["id"] == staple.get("product_id")), products[0])
                        staple.setdefault("product_id", best["id"])
                        for key in ("image", "unit", "price"):
                            if not staple.get(key) and best.get(key):
                                staple[key] = best[key]
                    candidates = [
                        p
                        for p in products[:6]
                        if p.get("promo")
                        and p["id"] not in excluded
                        and (p["id"] == staple.get("product_id") or similar(staple["name"], p["name"]))
                    ]
                else:
                    hit = next((p for p in products if p["id"] == staple["id"]), None)
                    if hit:
                        for key in ("image", "unit", "price"):
                            if not staple.get(key) and hit.get(key):
                                staple[key] = hit[key]
                    candidates = [hit] if hit and hit.get("promo") else []
                for product in candidates[:2]:
                    if any(f["id"] == product["id"] for f in found):
                        continue
                    offer = {
                        k: product.get(k)
                        for k in ("id", "name", "image", "unit", "price", "promo_label", "promo_price", "regular_price")
                    }
                    offer["matches"] = staple["name"]
                    offer["staple_id"] = staple["id"]
                    offer["bought"] = staple.get("count", 0)
                    offer["exact"] = product["id"] in (staple["id"], staple.get("product_id"))
                    if offer.get("regular_price") and offer.get("promo_price"):
                        offer["saving"] = round(offer["regular_price"] - offer["promo_price"], 2)
                    found.append(offer)
                await asyncio.sleep(0.5)
            self.data["offers_failed"] = len(failed)
            if failed:
                # Keep the last complete snapshot on an outage. On partial failure
                # retain only missing matches, never replacing a fresh result.
                previous = self.data["offers"]
                if not checked:
                    self.async_changed()
                    return {"checked": 0, "failed": len(failed), "count": len(previous), "offers": previous}
                seen = {o["id"] for o in found}
                for offer in previous:
                    if offer["id"] in seen:
                        continue
                    # Offers saved before staple_id was introduced only have a name.
                    if "staple_id" in offer:
                        keep = offer["staple_id"] in failed
                    else:
                        keep = offer.get("matches") in failed.values()
                    if keep:
                        found.append(offer)
            # Exclusions may have changed while waiting for Picnic.
            excluded = set(self.data["excluded"])
            found = [o for o in found if o["id"] not in excluded and f"name:{o.get('matches')}" not in excluded]
            found.sort(key=lambda o: (not o["exact"], -(o.get("saving") or 0), -o["bought"]))
            self.data["offers"] = found
            if not failed:
                self.data["offers_updated"] = dt_util.now().isoformat()
            self.async_changed()
        return {"checked": checked, "failed": len(failed), "count": len(found), "offers": found}

    # ----------------------------------------------------------------- pantry
    def _pantry_item(self, uid: str) -> dict[str, Any]:
        item = next((i for i in self.data["pantry"] if i["uid"] == uid), None)
        if item is None:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_item_not_found")
        return item

    def _clean_pantry_values(self, values: dict[str, Any]) -> dict[str, Any]:
        clean = {k: v for k, v in values.items() if k in PANTRY_FIELDS and v is not None}
        if "qty" in clean:
            clean["qty"] = max(0, int(clean["qty"]))
        if "status" in clean and clean["status"] not in PANTRY_STATUSES:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_status")
        if "name" in clean:
            clean["name"] = str(clean["name"]).strip()
        return clean

    def pantry_add(self, values: dict[str, Any]) -> dict[str, Any]:
        clean = self._clean_pantry_values(values)
        if not clean.get("name"):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="name_missing")
        if not clean.get("location") and self.locations:
            clean["location"] = self.locations[0]["name"]
        # Same product in the same place: just count up.
        for item in self.data["pantry"]:
            same = (clean.get("product_id") and item.get("product_id") == clean.get("product_id")) or (
                item["name"].lower() == clean["name"].lower()
            )
            if (
                same
                and item.get("location") == clean.get("location")
                and item.get("compartment") == clean.get("compartment")
            ):
                item["qty"] = item.get("qty", 1) + clean.get("qty", 1)
                item["status"] = PANTRY_STATUS_OK
                item["updated"] = dt_util.now().isoformat()
                self.async_changed()
                return item
        now = dt_util.now().isoformat()
        item = {
            "uid": uuid.uuid4().hex[:12],
            "qty": 1,
            "status": PANTRY_STATUS_OK,
            **clean,
            "added": now,
            "updated": now,
        }
        self.data["pantry"].append(item)
        self.async_changed()
        return item

    def pantry_update(self, uid: str, values: dict[str, Any]) -> dict[str, Any]:
        item = self._pantry_item(uid)
        item.update(self._clean_pantry_values(values))
        if item.get("qty") == 0 and "status" not in values:
            item["status"] = PANTRY_STATUS_EMPTY
        item["updated"] = dt_util.now().isoformat()
        self.async_changed()
        return item

    def pantry_remove(self, uid: str) -> dict[str, Any]:
        item = self._pantry_item(uid)
        self.data["pantry"] = [i for i in self.data["pantry"] if i["uid"] != uid]
        self.async_changed()
        return item

    def pantry_restore(self, item: dict[str, Any]) -> dict[str, Any]:
        """Undo for the bin: put a removed item back exactly as it was."""
        if not item.get("uid") or not item.get("name"):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="name_missing")
        restored = {k: v for k, v in item.items() if k in (*PANTRY_FIELDS, "uid", "added", "updated")}
        self.data["pantry"] = [i for i in self.data["pantry"] if i["uid"] != restored["uid"]] + [restored]
        self.async_changed()
        return restored

    async def async_pantry_reorder(self, uid: str, count: int = 1) -> dict[str, Any]:
        """Order a pantry item again (by its product id, else by its name)."""
        item = self._pantry_item(uid)
        result = await self.async_add_to_cart(
            product_id=item.get("product_id"),
            name=None if item.get("product_id") else item["name"],
            count=count,
            remember_as=item["name"],
            image=item.get("image"),
        )
        item["product_id"] = item.get("product_id") or result["product_id"]
        item["status"] = PANTRY_STATUS_ORDERED
        self.async_changed()
        return result

    async def async_import_todo(self, entity_id: str, location: str | None = None) -> int:
        """Import a todo list into the pantry.

        Understands the compact description format ``2× · Fridge · Shelf 1 · Cheese · low · img:/local/x.jpg``
        (all parts optional) so existing lists can be moved over.
        """
        response = await self.hass.services.async_call(
            "todo", "get_items", {"entity_id": entity_id}, blocking=True, return_response=True
        )
        items = (response or {}).get(entity_id, {}).get("items", [])
        locations = self.locations
        imported = 0
        for todo in items:
            name = (todo.get("summary") or "").strip()
            if not name or todo.get("status") == "completed":
                continue
            values: dict[str, Any] = {"name": name, "location": location}
            notes: list[str] = []
            for part in [p.strip() for p in (todo.get("description") or "").split("·")]:
                low = part.lower()
                if not part:
                    continue
                if match := re.fullmatch(r"(?:ca\.?\s*)?(\d+)\s*[×x]", part, re.IGNORECASE):
                    values["qty"] = int(match.group(1))
                elif part.startswith("img:"):
                    values["image"] = part[4:]
                elif part.startswith("picnic:"):
                    values["product_id"] = part[7:]
                elif low in ("knapp", "low", "bijna op"):
                    values["status"] = "low"
                elif low in ("leer", "empty", "op"):
                    values["status"] = PANTRY_STATUS_EMPTY
                elif "bestellt" in low or "ordered" in low:
                    values["status"] = PANTRY_STATUS_ORDERED
                elif place := _match_place(part, locations, values.get("location")):
                    loc, comp = place
                    if not location:
                        values["location"] = loc
                    if comp and not values.get("compartment"):
                        values["compartment"] = comp
                elif re.search(r"\d|mehrere|einige|several", low):
                    notes.append(part)
                else:
                    # The last free text is the category ("… · Schubladen · Käse & Wurst").
                    if values.get("category"):
                        notes.append(values["category"])
                    values["category"] = part
            if notes:
                values["note"] = " · ".join(notes)
            self.pantry_add(values)
            imported += 1
        return imported

    async def async_scan_photo(
        self,
        media_content_id: str,
        location: str | None = None,
        compartment: str | None = None,
        replace: bool = False,
        media_content_type: str = "image/jpeg",
    ) -> dict[str, Any]:
        """Let an AI task look at a photo and update the pantry for that place."""
        ai_entity = self.options.get(CONF_AI_TASK_ENTITY)
        if not ai_entity:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="ai_task_missing")
        place = " / ".join(x for x in (location, compartment) if x) or "the fridge"
        known = [
            i["name"]
            for i in self.data["pantry"]
            if i.get("location") == location and (not compartment or i.get("compartment") == compartment)
        ]
        instructions = (
            f"Photo of {place}. List every food or household product you can identify. "
            "Use the shortest common product name in the language of the user (e.g. 'Milch', 'Gouda', 'Butter'), "
            "count identical packs, and estimate if a pack is nearly empty. "
            f"Products we already know at this place: {', '.join(known) or 'none'} – reuse these names when they match. "
            'Answer only with JSON: {"items": [{"name": str, "qty": int, "low": bool}]}'
        )
        response = await self.hass.services.async_call(
            "ai_task",
            "generate_data",
            {
                "task_name": "picnic_market_pantry_scan",
                "entity_id": ai_entity,
                "instructions": instructions,
                "attachments": [{"media_content_id": media_content_id, "media_content_type": media_content_type}],
            },
            blocking=True,
            return_response=True,
        )
        found = _items_from_ai(response)
        seen_uids = set()
        for entry in found:
            match = next(
                (
                    i
                    for i in self.data["pantry"]
                    if i["name"].lower() == entry["name"].lower()
                    and i.get("location") == location
                    and (not compartment or i.get("compartment") == compartment)
                ),
                None,
            )
            if match:
                match["qty"] = entry["qty"]
                match["status"] = "low" if entry["low"] else PANTRY_STATUS_OK
                match["updated"] = dt_util.now().isoformat()
                seen_uids.add(match["uid"])
            else:
                item = self.pantry_add(
                    {
                        "name": entry["name"],
                        "qty": entry["qty"],
                        "location": location,
                        "compartment": compartment,
                        "status": "low" if entry["low"] else PANTRY_STATUS_OK,
                    }
                )
                seen_uids.add(item["uid"])
        gone = []
        if replace:
            for item in self.data["pantry"]:
                if (
                    item.get("location") == location
                    and (not compartment or item.get("compartment") == compartment)
                    and item["uid"] not in seen_uids
                ):
                    item["status"] = PANTRY_STATUS_EMPTY
                    item["qty"] = 0
                    gone.append(item["name"])
        self.async_changed()
        return {"found": found, "marked_empty": gone}

    # ------------------------------------------------------------------ wishes
    def wish_add(self, values: dict[str, Any], by: str | None = None) -> dict[str, Any]:
        """Somebody in the household wishes for a product; whoever does the shopping accepts or declines."""
        name = str(values.get("name") or "").strip()
        if not name:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="name_missing")
        wish = {
            "uid": uuid.uuid4().hex[:12],
            "name": name[:80],
            "product_id": values.get("product_id") or None,
            "image": values.get("image") or None,
            "price": values.get("price"),
            "by": (by or "").strip()[:40] or None,
            "created": dt_util.now().isoformat(),
        }
        self.data["wishes"] = [*self.data["wishes"], wish][-MAX_WISHES:]
        self.async_changed()
        # For automations, e.g. a notification to whoever does the shopping.
        self.hass.bus.async_fire(
            f"{DOMAIN}_wish",
            {"entry_id": self.entry.entry_id, "uid": wish["uid"], "name": wish["name"], "by": wish["by"]},
        )
        return wish

    def _wish(self, uid: str) -> dict[str, Any]:
        if uid in self._accepting_wishes:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="wish_in_progress")
        wish = next((w for w in self.data["wishes"] if w["uid"] == uid), None)
        if wish is None:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="wish_not_found")
        return wish

    def wish_remove(self, uid: str) -> dict[str, Any]:
        wish = self._wish(uid)
        self.data["wishes"] = [w for w in self.data["wishes"] if w["uid"] != uid]
        self.async_changed()
        return wish

    async def async_wish_accept(self, uid: str) -> dict[str, Any]:
        """Put a wish into the cart; it leaves the wish list only when that worked."""
        wish = self._wish(uid)
        # Reserve before yielding. Disconnecting a card cannot cancel a write
        # already running in the executor, so keep the reservation until it ends.
        self._accepting_wishes.add(uid)
        return await asyncio.shield(self.hass.async_create_task(self._async_accept_wish(wish)))

    async def _async_accept_wish(self, wish: dict[str, Any]) -> dict[str, Any]:
        try:
            result = await self.async_add_to_cart(
                product_id=wish.get("product_id"),
                name=None if wish.get("product_id") else wish["name"],
                remember_as=wish["name"],
                image=wish.get("image"),
                wish_uid=wish["uid"],
            )
            return {**result, "wish": wish}
        finally:
            self._accepting_wishes.discard(wish["uid"])

    # ----------------------------------------------------------------- recipes
    def _ingredient(self, name: str) -> dict[str, Any]:
        """Is an ingredient in the pantry? Used-up items count as missing."""
        match = next(
            (
                i
                for i in self.data["pantry"]
                if i.get("status") != PANTRY_STATUS_EMPTY and (similar(name, i["name"]) or similar(i["name"], name))
            ),
            None,
        )
        return {"name": name, "have": match is not None, "pantry": match["name"] if match else None}

    async def async_plan_recipe(self, dish: str, persons: int = 4, fresh: bool = False) -> dict[str, Any]:
        """Ask the AI for the ingredients of a dish and compare them with the pantry."""
        dish = dish.strip()[:80]
        if not dish:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="name_missing")
        known = next(
            (r for r in self.data["recipes"] if r["dish"].lower() == dish.lower() and r.get("persons") == persons), None
        )
        if known and not fresh:
            names = known["items"]
        else:
            ai_entity = self.options.get(CONF_AI_TASK_ENTITY)
            if not ai_entity:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="ai_task_missing")
            instructions = (
                f'We want to cook "{dish}" for {persons} people. List the ingredients the way they are bought in a '
                "supermarket: the shortest common product name in the language of the dish name "
                "(e.g. 'Spaghetti', 'Hackfleisch', 'Zwiebeln'), no amounts in the name, at most 14 ingredients, "
                "without water, salt and pepper. "
                'Answer only with JSON: {"items": [{"name": str, "qty": int}]}'
            )
            response = await self.hass.services.async_call(
                "ai_task",
                "generate_data",
                {"task_name": "picnic_market_recipe", "entity_id": ai_entity, "instructions": instructions},
                blocking=True,
                return_response=True,
            )
            names = list(dict.fromkeys(entry["name"] for entry in _items_from_ai(response)))[:MAX_INGREDIENTS]
            if not names:
                raise HomeAssistantError(translation_domain=DOMAIN, translation_key="recipe_empty")
            # Remembered dishes need no AI the next time.
            others = [r for r in self.data["recipes"] if r["dish"].lower() != dish.lower()]
            self.data["recipes"] = [{"dish": dish, "persons": persons, "items": names}, *others][:MAX_RECIPES]
            self.async_changed()
        return {"dish": dish, "persons": persons, "ingredients": [self._ingredient(name) for name in names]}

    async def async_add_many(self, names: list[str]) -> dict[str, Any]:
        """Put several products into the cart by name; what Picnic does not know is reported, not fatal."""
        added: list[str] = []
        failed: list[str] = []
        for name in names[:MAX_INGREDIENTS]:
            try:
                result = await self.async_add_to_cart(name=name, remember_as=name)
                added.append(result["name"])
            except HomeAssistantError:
                failed.append(name)
        return {"added": added, "failed": failed, "cart": self.cart()}

    # ---------------------------------------------------------------- snapshot
    def snapshot(self) -> dict[str, Any]:
        """Everything a card needs, in one message."""
        return {
            "country": self.country,
            "cart": self.cart(),
            "staples": [s for s in self.data["staples"] if s["id"] not in set(self.data["excluded"])],
            "offers": self.data["offers"],
            "excluded": self.data["excluded"],
            "pantry": self.data["pantry"],
            "locations": self.locations,
            "staples_updated": self.data["staples_updated"],
            "offers_updated": self.data["offers_updated"],
            "offers_failed": self.data["offers_failed"],
            "can_scan": bool(self.options.get(CONF_AI_TASK_ENTITY)),
            "wishes": self.data["wishes"],
            "recipes": self.data["recipes"],
        }


def _match_place(part: str, locations: list[dict[str, Any]], current: str | None) -> tuple[str, str | None] | None:
    """Find a configured place in a description part.

    Understands "Fridge", "Fridge Shelf 2", "Shelf 2" (a compartment of the current or any place)
    and descriptive suffixes like "Fruit bowl (lid)".
    """
    low = part.lower().split("(")[0].strip()
    for loc in locations:
        name = loc["name"].lower()
        if low == name or low.startswith(name + " ") or low.startswith(name + "+"):
            rest = low[len(name) :].strip()
            comp = next((c for c in loc["compartments"] if rest.startswith(c.lower())), None)
            return loc["name"], comp
    ordered = sorted(locations, key=lambda loc: loc["name"] != current)
    for loc in ordered:
        for comp in loc["compartments"]:
            if low == comp.lower():
                return loc["name"], comp
    return None


def _items_from_ai(response: Any) -> list[dict[str, Any]]:
    """Read ``{"items": [...]}`` from an AI task answer (structured or plain text)."""
    data = (response or {}).get("data") if isinstance(response, dict) else None
    if isinstance(data, str):
        match = re.search(r"\{.*\}", data, re.DOTALL)
        try:
            data = json.loads(match.group(0)) if match else {}
        except ValueError:
            data = {}
    items = data.get("items", []) if isinstance(data, dict) else []
    result = []
    for entry in items if isinstance(items, list) else []:
        if not isinstance(entry, dict) or not str(entry.get("name", "")).strip():
            continue
        try:
            qty = max(1, int(entry.get("qty") or 1))
        except (TypeError, ValueError):
            qty = 1
        result.append({"name": str(entry["name"]).strip()[:60], "qty": qty, "low": bool(entry.get("low"))})
    return result
