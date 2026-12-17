"""The whole assortment of a department, collected in the background and kept on disk.

A shelf in the market only shows a handful of products. To browse everything, the card
asks for a department's catalogue: all results of the shelf searches plus, where Picnic
tells us the category of those products, the complete category pages. Building takes
many slow, polite requests, so Home Assistant does it by itself every night;
the card reads pages from the stored copy and never waits for Picnic.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import json
import logging
import math
import re
import time
from typing import Any

from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store

from .const import (
    CATALOG_MAX_AGE,
    CATALOG_MAX_CATEGORIES,
    CATALOG_NIGHTLY,
    CATALOG_NIGHTLY_AGE,
    CATALOG_PAUSE,
    CATALOG_PROBES_PER_SHELF,
    CATALOG_RETRY,
    DOMAIN,
    STORAGE_VERSION,
)
from .parsing import parse_category, parse_products, to_plain

_LOGGER = logging.getLogger(__name__)

# app.picnic://categories/1000/l2/2000/l3/3000
RE_CATEGORY_LINK = re.compile(r"categories/(\d+)/l2/(\d+)/l3/(\d+)")
RE_KEY = re.compile(r"^[a-z0-9_-]{1,40}$")


class Catalog:
    """Stored catalogue per department key, with a serial background builder."""

    def __init__(
        self, hass: HomeAssistant, entry_id: str, client: Callable[[], Any], country: Callable[[], str]
    ) -> None:
        self.hass = hass
        self._client = client
        self._country = country
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}_catalog_{entry_id}")
        self.depts: dict[str, dict[str, Any]] = {}
        self._first_failures: dict[str, float] = {}  # no successful copy to record the attempt on yet
        self._progress: dict[str, dict[str, int]] = {}
        self._queue: list[tuple[str, list[dict[str, Any]]]] = []
        self._task: asyncio.Task[None] | None = None
        self.pause = CATALOG_PAUSE
        self._running: str | None = None
        self._unsub: list[Callable[[], None]] = []

    async def async_load(self) -> None:
        stored = await self._store.async_load() or {}
        self.depts = stored.get("depts", {}) if isinstance(stored.get("depts"), dict) else {}
        # Older versions cached failed first builds as fresh, empty departments.
        for key, dept in list(self.depts.items()):
            if not dept.get("sections") and dept.get("info", {}).get("errors"):
                del self.depts[key]

    @callback
    def async_start(self) -> None:
        """Rebuild every known department each night, without any card being open."""
        hour, minute = CATALOG_NIGHTLY
        self._unsub = [
            async_track_time_change(self.hass, self._nightly, hour=hour, minute=minute, second=0),
            self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, self._stopping),
        ]

    @callback
    def _nightly(self, _now: Any = None) -> None:
        # Everything not built in the last hours, so the morning starts with today's prices.
        self.async_refresh_all(CATALOG_NIGHTLY_AGE)

    @callback
    def _stopping(self, _event: Event) -> None:
        self._unsub = self._unsub[:1]  # the stop listener removes itself
        self.async_stop()

    @callback
    def async_refresh_all(self, max_age: float = CATALOG_MAX_AGE) -> int:
        """Queue every department whose copy is older than ``max_age``; returns how many."""
        queued = 0
        for key, dept in list(self.depts.items()):
            shelves = dept.get("shelves")
            if isinstance(shelves, list) and time.time() - dept["t"] > max_age and not self._retry_after(key):
                self.async_request(key, shelves)
                queued += 1
        return queued

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsub:
            unsub()
        self._unsub = []
        if self._task:
            self._task.cancel()
            self._task = None
        self._queue.clear()

    # ------------------------------------------------------------------ read
    def _retry_after(self, key: str) -> int | None:
        """Seconds left in the cooldown, or None if the last attempt succeeded."""
        tried = self.depts.get(key, {}).get("tried", self._first_failures.get(key))
        if tried is None:
            return None
        return max(0, min(CATALOG_RETRY, math.ceil(tried + CATALOG_RETRY - time.time())))

    def status(self, key: str) -> dict[str, Any]:
        """What the card needs to draw the overview of a department."""
        dept = self.depts.get(key)
        progress = self._progress.get(key)
        out: dict[str, Any] = {"state": "ready" if dept else ("building" if progress else "missing")}
        retry_after = self._retry_after(key)
        if retry_after is not None:
            if dept:
                out["stale"] = True
            elif not progress:
                out["state"] = "error"
            if not progress:
                out["retry_after"] = retry_after
        if progress:
            out["building"] = True
            out["progress"] = progress
        if dept:
            out.update(
                updated=dept["t"],
                source=dept["source"],
                total=sum(len(s["products"]) for s in dept["sections"]),
                sections=[{"label": s["label"], "count": len(s["products"])} for s in dept["sections"]],
                info=dept.get("info", {}),
            )
        return out

    def bundle(self, key: str) -> dict[str, Any] | None:
        """A whole department in one piece, for cards that keep their own copy on the device."""
        dept = self.depts.get(key)
        if not dept:
            return None
        return {
            "updated": dept["t"],
            "sections": [{"label": s["label"], "products": s["products"]} for s in dept["sections"]],
        }

    def ids(self, key: str) -> set[str]:
        """Every product of a department."""
        dept = self.depts.get(key) or {"sections": []}
        return {p["id"] for s in dept["sections"] for p in s["products"]}

    def page(self, key: str, section: int, offset: int, limit: int, promo: bool = False) -> list[dict[str, Any]]:
        dept = self.depts.get(key)
        if not dept:
            return []
        if promo:
            return [dict(p) for p in self._promos(dept)[offset : offset + limit]]
        if not 0 <= section < len(dept["sections"]):
            return []
        return [dict(p) for p in dept["sections"][section]["products"][offset : offset + limit]]

    @staticmethod
    def _promos(dept: dict[str, Any]) -> list[dict[str, Any]]:
        return [p for s in dept["sections"] for p in s["products"] if p.get("promo")]

    def offers(self) -> dict[str, Any]:
        """How many products are on offer in every department collected so far."""
        depts = [{"dept": key, "count": len(self._promos(dept))} for key, dept in self.depts.items()]
        depts = [d for d in depts if d["count"]]
        return {
            "depts": depts,
            "total": sum(d["count"] for d in depts),
            "built": len(self.depts),
            "building": bool(self._progress),
            "failed": len(self._first_failures) + sum("tried" in dept for dept in self.depts.values()),
        }

    def stale(self, key: str, shelves: list[dict[str, Any]]) -> bool:
        retry_after = self._retry_after(key)
        if retry_after is not None:
            return retry_after == 0
        dept = self.depts.get(key)
        if not dept or time.time() - dept["t"] > CATALOG_MAX_AGE:
            return True
        known = dept.get("shelves")
        if isinstance(known, str) and known == _signature(shelves):
            dept["shelves"] = shelves  # stored by 0.4: keep the shelves themselves for the nightly rebuild
            return False
        return not isinstance(known, list) or _signature(known) != _signature(shelves)

    # ----------------------------------------------------------------- build
    @callback
    def async_request(self, key: str, shelves: list[dict[str, Any]], first: bool = False) -> None:
        """Queue a department; the one a person is looking at goes first."""
        if not RE_KEY.match(key) or not shelves or self._retry_after(key):
            return
        if key == self._running:
            return
        if any(job[0] == key for job in self._queue) and not first:
            return
        self._queue = [job for job in self._queue if job[0] != key]
        self._progress.setdefault(key, {"done": 0, "total": 1})
        if first:
            self._queue.insert(0, (key, shelves))
        else:
            self._queue.append((key, shelves))
        if self._task is None or self._task.done():
            self._task = self.hass.async_create_background_task(self._work(), f"{DOMAIN}_catalog")

    def _mark_failed(self, key: str) -> None:
        """Keep the last good copy, without ever fabricating one for a failed first build."""
        if key in self.depts:
            self.depts[key]["tried"] = time.time()
        else:
            self._first_failures[key] = time.time()

    async def _work(self) -> None:
        while self._queue:
            key, shelves = self._queue.pop(0)
            self._running = key
            try:
                built = await self._build(key, shelves)
                if not built["sections"] and built["info"]["errors"]:
                    self._mark_failed(key)
                    _LOGGER.warning("Catalogue of %s not refreshed: %s", key, built["info"]["errors"][:2])
                    continue
                self._first_failures.pop(key, None)
                self.depts[key] = built
                self._store.async_delay_save(lambda: {"depts": self.depts}, 5)
            except asyncio.CancelledError:
                raise
            except Exception:
                self._mark_failed(key)
                _LOGGER.exception("Catalogue of %s failed", key)
            finally:
                self._progress.pop(key, None)
                self._running = None

    async def _get(self, func: Callable[..., Any], *args: Any, **kwargs: Any) -> Any:
        await asyncio.sleep(self.pause)
        return to_plain(await self.hass.async_add_executor_job(lambda: func(*args, **kwargs)))

    async def _build(self, key: str, shelves: list[dict[str, Any]]) -> dict[str, Any]:
        client = self._client()
        country = self._country()
        info: dict[str, Any] = {"searches": 0, "probes": 0, "categories_found": 0, "categories_ok": 0, "errors": []}
        terms_total = sum(len(s["terms"]) for s in shelves)
        progress = self._progress[key] = {"done": 0, "total": terms_total * 2 + 2}

        def failed(what: str, err: Exception) -> None:
            if len(info["errors"]) < 5:
                info["errors"].append(f"{what}: {type(err).__name__}: {str(err)[:120]}")

        # 1. Everything the shelf searches return, per shelf.
        by_shelf: list[dict[str, Any]] = []
        links: dict[str, tuple[str, int]] = {}  # l2 -> (l3, votes)
        probes: list[str] = []
        for shelf in shelves:
            products: dict[str, dict[str, Any]] = {}
            for term in shelf["terms"]:
                try:
                    raw = await self._get(client.search, term)
                    if not isinstance(raw, (dict, list)):
                        raise ValueError("Invalid Picnic search response")
                    info["searches"] += 1
                    found = parse_products(raw, country)
                    _collect_links(raw, links)
                    for product in found:
                        products.setdefault(product["id"], product)
                    probes.extend(p["id"] for p in found[:CATALOG_PROBES_PER_SHELF])
                except Exception as err:
                    failed(f"search {term}", err)
                progress["done"] += 1
            by_shelf.append({"label": shelf["label"], "products": list(products.values())})

        # 2. Which categories do those products live in? Ask the product pages.
        getter = getattr(client, "_get", None)
        if callable(getter):
            for pid in dict.fromkeys(probes):
                try:
                    raw = await self._get(
                        getter,
                        f"/pages/product-details-page-root?id={pid}&show_category_action=true",
                        add_picnic_headers=True,
                    )
                    info["probes"] += 1
                    _collect_links(raw, links)
                except Exception as err:
                    failed(f"product {pid}", err)
                progress["done"] = min(progress["done"] + 1, progress["total"] - 2)

        # 3. The complete pages of the most common categories.
        sections: list[dict[str, Any]] = []
        seen: set[str] = set()
        labels: set[str] = set()
        ranked = sorted(links.items(), key=lambda item: -item[1][1])[:CATALOG_MAX_CATEGORIES]
        info["categories_found"] = len(links)
        progress["total"] = progress["done"] + len(ranked) + 1
        for l2, (l3, _votes) in ranked if callable(getter) else []:
            try:
                raw = await self._get(
                    getter,
                    f"/pages/L2-category-page-root?category_id={l2}&l3_category_id={l3}",
                    add_picnic_headers=True,
                )
                groups = parse_category(raw, country)
                if any(g["products"] for g in groups):
                    info["categories_ok"] += 1
                for group in groups:
                    fresh = [p for p in group["products"] if p["id"] not in seen]
                    seen.update(p["id"] for p in fresh)
                    label = group["label"] or ""
                    if fresh and label and label not in labels:
                        labels.add(label)
                        sections.append({"label": label, "products": fresh})
                    elif fresh and sections:
                        sections[-1]["products"].extend(fresh)
                    elif fresh:
                        sections.append({"label": label, "products": fresh})
            except Exception as err:
                failed(f"category {l2}", err)
            progress["done"] += 1

        # 4. Search results the categories did not cover stay on their shelf.
        source = "category" if sections else "search"
        for shelf in by_shelf:
            rest = [p for p in shelf["products"] if p["id"] not in seen]
            seen.update(p["id"] for p in rest)
            if rest:
                sections.append({"label": shelf["label"], "products": rest, "shelf": True})
        if source == "category":
            # Named categories first, leftovers of the shelves after them.
            sections.sort(key=lambda s: bool(s.get("shelf")))
        return {"t": time.time(), "source": source, "shelves": shelves, "sections": sections, "info": info}


def _signature(shelves: list[dict[str, Any]]) -> str:
    return json.dumps([s["terms"] for s in shelves], ensure_ascii=False)


def _collect_links(raw: Any, links: dict[str, tuple[str, int]]) -> None:
    """Count the category links (``categories/<l1>/l2/<l2>/l3/<l3>``) of a response."""
    try:
        text = json.dumps(raw, ensure_ascii=False, default=str)
    except (TypeError, ValueError):
        return
    for _l1, l2, l3 in set(RE_CATEGORY_LINK.findall(text)):
        first, votes = links.get(l2, (l3, 0))
        links[l2] = (first, votes + 1)
