"""Core logic of Picnic Market: search, cart, staples, offers and the pantry."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import date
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
    MAX_PANTRY_QTY,
    MAX_RECIPES,
    MAX_STAPLES,
    MAX_WISHES,
    PANTRY_STATUS_EMPTY,
    PANTRY_STATUS_LOW,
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
SWIPE_UNDO_SECONDS = 30
PANTRY_FIELDS = (
    "name",
    "product_id",
    "image",
    "qty",
    "location",
    "compartment",
    "best_before",
    "status",
    "category",
    "note",
)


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
        self._cart_lock = asyncio.Lock()
        self._pending_reorders: set[str] = set()
        self._pantry_undos: dict[str, dict[str, Any]] = {}
        self._uncertain_swipes: dict[str, tuple[float, str, int]] = {}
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
        # Older cards let quantity and status drift apart. A reordered item can
        # legitimately have no stock left until the delivery arrives.
        for item in self.data["pantry"]:
            if item.get("status") == PANTRY_STATUS_EMPTY:
                item["qty"] = 0
            elif item.get("qty") == 0 and item.get("status") != PANTRY_STATUS_ORDERED:
                item["status"] = PANTRY_STATUS_EMPTY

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

    async def _after_cart_change(self, new_cart: Any, *, verified: bool = False) -> None:
        coordinator = self._coordinator()
        if new_cart is not None and isinstance(coordinator.data, dict):
            coordinator.async_set_updated_data({**coordinator.data, CART_DATA: new_cart})
        # A swipe already checked the authoritative cart returned by Picnic.
        # A slow or failed second fetch must not turn a confirmed write into a retry.
        if not verified:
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
        async with self._cart_lock:
            new_cart = await self._run(self._client().add_product, product["id"], count)
            if wish_uid is not None:
                # Picnic accepted the write. Even if refresh fails, don't reopen the wish.
                self.data["wishes"] = [w for w in self.data["wishes"] if w["uid"] != wish_uid]
            purchase = self._remember_purchase(product, count, remember_as, image)
            for item in self.data["pantry"]:
                if item.get("product_id") == product["id"] and item.get("status") in ("low", PANTRY_STATUS_EMPTY):
                    item["status"] = PANTRY_STATUS_ORDERED
            self.async_changed()
            await self._after_cart_change(new_cart)
            cart = self.cart()
            line = next((x for x in cart["lines"] if x["id"] == product["id"]), None)
            return {"product_id": product["id"], "name": (line or {}).get("name") or purchase["name"], "cart": cart}

    def _remember_purchase(
        self, product: dict[str, Any], count: int, remember_as: str | None, image: str | None
    ) -> dict[str, Any]:
        """Record a confirmed addition for the household's staples."""
        purchase = self.data["purchases"].setdefault(product["id"], {"count": 0})
        purchase["count"] += count
        purchase["last"] = dt_util.now().isoformat()
        purchase["name"] = remember_as or product.get("name") or purchase.get("name") or product["id"]
        if image or product.get("image"):
            purchase["image"] = image or product.get("image")
        return purchase

    async def async_remove_from_cart(self, product_id: str, count: int = 1) -> dict[str, Any]:
        async with self._cart_lock:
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

    def _clean_pantry_values(self, values: dict[str, Any], previous: dict[str, Any] | None = None) -> dict[str, Any]:
        """Validate all fields before changing an item. Omitted fields survive a partial update."""
        clean = {k: v for k, v in values.items() if k in PANTRY_FIELDS and v is not None}
        if "name" in values or previous is None:
            if not isinstance(clean.get("name"), str) or not clean["name"].strip():
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="name_missing")
            clean["name"] = clean["name"].strip()
        if "best_before" in values:
            day = values["best_before"]
            try:
                # Reject compact dates and ISO week dates accepted by date.fromisoformat.
                if day not in (None, "") and date.fromisoformat(day).isoformat() != day:
                    raise ValueError
            except (TypeError, ValueError) as err:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_best_before") from err
            clean["best_before"] = day or None
        if any(not isinstance(v, str) for k, v in clean.items() if k not in ("qty", "best_before")):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_pantry_item")
        if "location" in clean:
            clean["location"] = clean["location"].strip()
        if (previous is None or "location" in clean) and not clean.get("location") and self.locations:
            clean["location"] = self.locations[0]["name"]
        if "compartment" in values:
            clean["compartment"] = (clean.get("compartment") or "").strip() or None
        elif previous and "location" in clean and clean["location"] != previous.get("location"):
            clean["compartment"] = None

        if previous is None or "qty" in values or "status" in values:
            old = previous or {}
            qty = values.get("qty", old.get("qty", 1))
            status = values.get("status", old.get("status", PANTRY_STATUS_OK))
            if isinstance(qty, bool) or not isinstance(qty, int) or not 0 <= qty <= MAX_PANTRY_QTY:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_pantry_qty")
            if status not in PANTRY_STATUSES:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_status")
            if values.get("status") == PANTRY_STATUS_EMPTY:
                qty = 0
            elif not qty and status != PANTRY_STATUS_ORDERED:
                if "qty" not in values and status in (PANTRY_STATUS_OK, PANTRY_STATUS_LOW):
                    qty = 1
                else:
                    status = PANTRY_STATUS_EMPTY
            elif (
                qty
                and "status" not in values
                and (status == PANTRY_STATUS_EMPTY or (status == PANTRY_STATUS_ORDERED and qty > old.get("qty", 0)))
            ):
                status = PANTRY_STATUS_OK
            clean.update(qty=qty, status=status)
        return clean

    @staticmethod
    def _new_pantry_item(values: dict[str, Any]) -> dict[str, Any]:
        now = dt_util.now().isoformat()
        return {**values, "uid": uuid.uuid4().hex[:12], "added": now, "updated": now}

    def pantry_add(self, values: dict[str, Any]) -> dict[str, Any]:
        clean = self._clean_pantry_values(values)
        # A name alone is a fallback, never a reason to combine different products or batches.
        for item in self.data["pantry"]:
            if any(item.get(k) != clean.get(k) for k in ("location", "compartment", "best_before")):
                continue
            if clean.get("product_id") and item.get("product_id"):
                if item["product_id"] != clean["product_id"]:
                    continue
            elif item["name"].casefold() != clean["name"].casefold():
                continue
            self._check_pantry_not_busy(item["uid"])
            if not clean["qty"]:
                return item
            qty = 0 if item.get("status") == PANTRY_STATUS_EMPTY else item.get("qty", 1)
            if qty + clean["qty"] > MAX_PANTRY_QTY:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_pantry_qty")
            item.update(qty=qty + clean["qty"], status=clean["status"], updated=dt_util.now().isoformat())
            if clean.get("product_id") and not item.get("product_id"):
                item["product_id"] = clean["product_id"]
            self.async_changed()
            return item
        item = self._new_pantry_item(clean)
        self.data["pantry"].append(item)
        self.async_changed()
        return item

    def pantry_update(self, uid: str, values: dict[str, Any]) -> dict[str, Any]:
        item = self._pantry_item(uid)
        self._check_pantry_not_busy(uid)
        item.update(self._clean_pantry_values(values, item))
        item["updated"] = dt_util.now().isoformat()
        self.async_changed()
        return item

    def pantry_remove(self, uid: str) -> dict[str, Any]:
        item = self._pantry_item(uid)
        self._check_pantry_not_busy(uid)
        self.data["pantry"] = [i for i in self.data["pantry"] if i["uid"] != uid]
        self.async_changed()
        return item

    def pantry_restore(self, item: dict[str, Any]) -> dict[str, Any]:
        """Undo one removal without replacing a newer item with the same uid."""
        uid = item.get("uid")
        if not isinstance(uid, str) or not uid.strip():
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="invalid_pantry_item")
        self._check_pantry_not_busy(uid)
        if any(i["uid"] == uid for i in self.data["pantry"]):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_restore_conflict")
        restored = {"uid": uid, **self._clean_pantry_values(item)}
        for key in ("added", "updated"):
            if isinstance(item.get(key), str):
                restored[key] = item[key]
        self.data["pantry"].append(restored)
        self.async_changed()
        return restored

    def _check_pantry_not_busy(self, uid: str) -> None:
        if uid in self._pending_reorders:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_busy")

    async def async_pantry_reorder(self, uid: str, count: int = 1, *, consume: bool = False) -> dict[str, Any]:
        """Reorder normally, or consume the remaining stock and add exactly one unit."""
        if consume and count != 1:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_consume_count")
        return await self._reserve_reorder(uid, count, consume)

    async def async_undo_pantry_reorder(self, token: str) -> dict[str, Any]:
        """Use a short-lived, account-local receipt once, even if the request times out."""
        undo = self._pantry_undos.pop(token, None)
        if undo is None or time.monotonic() >= undo["expires"]:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_undo_expired")
        return await self._reserve_reorder(undo["after"]["uid"], 1, True, undo)

    async def _reserve_reorder(
        self, uid: str, count: int, consume: bool, undo: dict[str, Any] | None = None
    ) -> dict[str, Any]:
        self._check_pantry_not_busy(uid)
        item = self._pantry_item(uid)
        if consume and undo is None and item.get("status") == PANTRY_STATUS_ORDERED:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_busy")
        # A dashboard disconnect cannot cancel a POST already running in the executor.
        self._pending_reorders.add(uid)
        task = self.hass.async_create_task(self._async_reorder(item, count, consume, undo))
        return await asyncio.shield(task)

    async def _async_reorder(
        self, item: dict[str, Any], count: int, consume: bool, undo: dict[str, Any] | None
    ) -> dict[str, Any]:
        try:
            if consume:
                async with self._cart_lock:
                    return await self._async_pantry_swipe(item, undo)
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
        finally:
            self._pending_reorders.discard(item["uid"])

    def _cart_position(self, raw: Any, pid: str) -> tuple[int, str | None, str | None]:
        """Check the target quantity and Picnic's cart identity/revision where available."""
        fields = raw if isinstance(raw, dict) else getattr(raw, "__dict__", {})
        if not isinstance(fields.get("items"), list):
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="pantry_reorder_unconfirmed")
        try:
            lines = cart_summary(raw, self.country)["lines"]
            qty = sum(line["count"] for line in lines if line["id"] == pid)
        except (AttributeError, TypeError, ValueError, OverflowError) as err:
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="pantry_reorder_unconfirmed") from err
        return qty, fields.get("id"), fields.get("state_token")

    async def _async_pantry_swipe(self, item: dict[str, Any], undo: dict[str, Any] | None) -> dict[str, Any]:
        """Apply local changes only when Picnic returns the expected one-unit delta."""
        purchases = self.data["purchases"]
        if undo is not None:
            pid = undo["after"]["product_id"]
            if item != undo["after"] or purchases.get(pid) != undo["purchase_after"]:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_conflict")
        else:
            if item.get("status") == PANTRY_STATUS_ORDERED:
                raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_busy")
            product = await self.async_resolve(item.get("product_id"), item["name"])
            pid = product["id"]

        # The cached cart can be stale. Read from Picnic before mutating, even for undo.
        client = self._client()
        position = self._cart_position(await self._run(client.get_cart), pid)
        if undo is not None and position != undo["position"]:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_conflict")
        # A previous swipe may have reached Picnic despite a lost response. If
        # the quantity then changed, a second swipe must not add another unit.
        uid = item["uid"]
        now = time.monotonic()
        self._uncertain_swipes = {k: v for k, v in self._uncertain_swipes.items() if v[0] > now}
        prior = self._uncertain_swipes.get(uid)
        if undo is None and prior and prior[1:] != (pid, position[0]):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_reorder_conflict")
        operation = client.remove_product if undo is not None else client.add_product
        try:
            new_cart = await self._run(operation, pid, 1)
            after = self._cart_position(new_cart, pid)
            if after[0] != position[0] + (-1 if undo is not None else 1):
                raise HomeAssistantError("Unexpected quantity in the cart returned by Picnic")
        except HomeAssistantError as err:
            if undo is None:
                self._uncertain_swipes[uid] = (time.monotonic() + SWIPE_UNDO_SECONDS, pid, position[0])
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="pantry_reorder_unconfirmed") from err
        self._uncertain_swipes.pop(uid, None)

        result = {"product_id": pid, "name": item["name"]}
        if undo is None:
            before = item.copy()
            old_purchase = purchases[pid].copy() if pid in purchases else None
            purchase = self._remember_purchase(product, 1, item["name"], item.get("image"))
            item.update(product_id=pid, qty=0, status=PANTRY_STATUS_ORDERED, updated=dt_util.now().isoformat())
            token = uuid.uuid4().hex
            now = time.monotonic()
            self._pantry_undos = {k: v for k, v in self._pantry_undos.items() if v["expires"] > now}
            self._pantry_undos[token] = {
                "before": before,
                "after": item.copy(),
                "purchase_before": old_purchase,
                "purchase_after": purchase.copy(),
                "position": after,
                "expires": now + SWIPE_UNDO_SECONDS,
            }
            result["undo_token"] = token
        else:
            item.clear()
            item.update(undo["before"])
            if undo["purchase_before"] is None:
                purchases.pop(pid)
            else:
                purchases[pid] = undo["purchase_before"]
            result["item"] = item.copy()
        try:
            await self._after_cart_change(new_cart, verified=True)
        except (HomeAssistantError, OSError) as err:
            _LOGGER.warning("Picnic confirmed the cart change, but the coordinator update failed: %s", err)
        self.async_changed()
        result["cart"] = {**cart_summary(new_cart, self.country), "available": True}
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
        locations = self.locations
        if not location and not replace and locations:
            location = locations[0]["name"]
        compartment = compartment or None
        places = [loc for loc in locations if loc["name"] == location]
        if len(places) != 1 or (compartment and places[0]["compartments"].count(compartment) != 1):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_scan_place")

        def at_place() -> list[dict[str, Any]]:
            return [
                item
                for item in self.data["pantry"]
                if item.get("location") == location and (not compartment or item.get("compartment") == compartment)
            ]

        before = [dict(item) for item in at_place()]
        place = " / ".join(x for x in (location, compartment) if x)
        known = [item["name"] for item in before]
        instructions = (
            f"Photo of {place}. List every food or household product you can identify. "
            "Use the shortest common product name in the language of the user (e.g. 'Milch', 'Gouda', 'Butter'), "
            "count identical packs, and estimate if a pack is nearly empty. "
            f"Products we already know at this place: {', '.join(known) or 'none'} – reuse these names when they match. "
            "Use one entry per name, a positive integer quantity and a boolean for low. "
            'If uncertain or the view is incomplete, return {"items": []}. '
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
        found = _items_from_ai(response, scan=True)
        current = at_place()
        if current != before or self.locations != locations:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_scan_changed")

        # Validate the entire result first. A late ambiguous row must not leave earlier edits behind.
        unmatched = {_scan_key(entry["name"]): entry for entry in found}
        updates: list[tuple[dict[str, Any], dict[str, Any]]] = []
        gone: list[str] = []
        affected = [item for item in current if replace or _scan_key(item["name"]) in unmatched]
        if len({_scan_key(item["name"]) for item in affected}) != len(affected):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_scan_ambiguous")
        for item in affected:
            entry = unmatched.pop(_scan_key(item["name"]), None)
            qty = entry["qty"] if entry else 0
            # A photo gives a total, not a count for a particular dated batch.
            if item.get("best_before"):
                if qty != item.get("qty"):
                    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="pantry_scan_batch")
                continue
            self._check_pantry_not_busy(item["uid"])
            if not entry:
                if item.get("qty") == 0:
                    continue
                gone.append(item["name"])
                status = PANTRY_STATUS_EMPTY
            else:
                status = PANTRY_STATUS_LOW if entry["low"] else PANTRY_STATUS_OK
            # A count cannot cancel an outstanding order. Only an increase indicates replenishment.
            if item.get("status") == PANTRY_STATUS_ORDERED and qty <= item.get("qty", 0):
                status = PANTRY_STATUS_ORDERED
            updates.append((item, {"qty": qty, "status": status}))

        additions = [
            self._new_pantry_item(
                {
                    "name": entry["name"],
                    "qty": entry["qty"],
                    "location": location,
                    "compartment": compartment,
                    "status": PANTRY_STATUS_LOW if entry["low"] else PANTRY_STATUS_OK,
                }
            )
            for entry in unmatched.values()
        ]
        now = dt_util.now().isoformat()
        for item, change in updates:
            item.update(change, updated=now)
        self.data["pantry"].extend(additions)
        if updates or additions:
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
                if i.get("status") != PANTRY_STATUS_EMPTY
                and i.get("qty", 1) > 0
                and (similar(name, i["name"]) or similar(i["name"], name))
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


def _scan_key(name: str) -> str:
    return " ".join(name.casefold().split())


def _unique_json_fields(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    """Duplicate JSON keys otherwise silently replace earlier values."""
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("Duplicate JSON field")
    return obj


def _items_from_ai(response: Any, *, scan: bool = False) -> list[dict[str, Any]]:
    """Photo scans must be complete and unambiguous. Recipes only need names."""
    data = response.get("data") if isinstance(response, dict) else None
    if isinstance(data, str):
        if scan:
            fenced = re.fullmatch(r"\s*`{3}(?:json)?\s*(.*?)\s*`{3}\s*", data, re.DOTALL | re.IGNORECASE)
            raw = fenced.group(1) if fenced else data
        else:
            match = re.search(r"\{.*\}", data, re.DOTALL)
            raw = match.group(0) if match else "{}"
        try:
            data = json.loads(raw, object_pairs_hook=_unique_json_fields if scan else None)
        except (ValueError, RecursionError):
            data = None
    items = data.get("items") if isinstance(data, dict) else None
    if scan:
        invalid = HomeAssistantError(translation_domain=DOMAIN, translation_key="pantry_scan_invalid")
        if not isinstance(items, list) or not items or set(data) != {"items"}:
            raise invalid
        seen: set[str] = set()
        result = []
        for entry in items:
            if not isinstance(entry, dict) or set(entry) != {"name", "qty", "low"}:
                raise invalid
            name, qty, low = entry["name"], entry["qty"], entry["low"]
            if (
                not isinstance(name, str)
                or not name.strip()
                or len(name.strip()) > 60
                or not name.strip().isprintable()
                or not isinstance(qty, int)
                or isinstance(qty, bool)
                or not 1 <= qty <= MAX_PANTRY_QTY
                or not isinstance(low, bool)
            ):
                raise invalid
            key = _scan_key(name)
            if key in seen:
                raise HomeAssistantError(translation_domain=DOMAIN, translation_key="pantry_scan_ambiguous")
            seen.add(key)
            result.append({"name": name.strip(), "qty": qty, "low": low})
        return result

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
