"""Turn Picnic API responses into plain product dictionaries.

Picnic's storefront responses are deeply nested UI trees ("PML pages") whose shape
differs per country and A/B test. Instead of relying on one exact layout, this module
walks the whole tree and collects every node that carries a Picnic product id
(``s1234567``). Everything here is pure Python without Home Assistant imports so it can
be unit-tested in isolation.
"""

from __future__ import annotations

from collections.abc import Iterable
import enum
import re
from typing import Any

from .const import IMAGE_URL

RE_PRODUCT_ID = re.compile(r"^s\d{4,}$")
RE_IMAGE_ID = re.compile(r"^[0-9a-f]{64}$")
RE_IMAGE_IN_URL = re.compile(r"/static/images/([0-9a-f]{64})")
RE_ID_IN_TEXT = re.compile(r"s\d{5,}")
# Labels that mark a promotion on a tile, in the languages Picnic operates in.
RE_PROMO = re.compile(
    r"(\d+\s*\+\s*\d+(?:\s*(?:gratis|free|offert))?"
    r"|\d+\s*(?:für|voor|pour|for)\s*\d+[.,]?\d*\s*€?"
    r"|[-–]\s?\d{1,2}\s?%"
    r"|\d{1,2}\s?%\s*(?:rabatt|günstiger|sparen|reduziert|korting|off|de réduction|remise)"
    r"|\b(?:gratis|angebot|aktion|aanbieding|actie|promo|sparpreis|reduziert|deal|bonus)\b|statt\s*\d)",
    re.IGNORECASE,
)
# Picnic marks promoted products in the search facets, e.g. ``promotion.promoted: [s1, s2]``.
RE_PROMO_FACET = re.compile(
    r"""['"]?(angebote|promotions?(?:\.\w+)?|deals?|aktionen|aanbiedingen)['"]?\s*:\s*\[([^\]]*)\]""",
    re.IGNORECASE,
)
# Never keep medicines in staples or offers (pharmacy products in DE).
RE_MEDICINE = re.compile(
    r"(tablette|ibuprofen|paracetamol|aspirin|medikament|arznei|schmerzmittel|nasenspray|hustensaft"
    r"|lutschtablette|apotheke|geneesmiddel|médicament)",
    re.IGNORECASE,
)
RE_QUANTITY = re.compile(r"\b\d+[.,]?\d*\s*(g|kg|ml|l|cl|stück|st|stuks|pcs|x)\b", re.IGNORECASE)

MAX_DEPTH = 48
# Keys that hold text a customer reads on a tile.
LABEL_KEYS = ("text", "markdown", "label", "title")


def to_plain(obj: Any, depth: int = 0) -> Any:
    """Convert library objects (pydantic models with ``.raw``) into dicts and lists."""
    if depth > MAX_DEPTH:
        return None
    if obj is None or isinstance(obj, (str, int, float, bool)):
        return obj
    if isinstance(obj, dict):
        return {str(k): to_plain(v, depth + 1) for k, v in obj.items()}
    if isinstance(obj, (list, tuple, set)):
        return [to_plain(v, depth + 1) for v in obj]
    if isinstance(obj, enum.Enum):
        return to_plain(obj.value, depth + 1)
    if hasattr(obj, "isoformat"):
        return obj.isoformat()
    result: dict[str, Any] = {}
    raw = getattr(obj, "raw", None)
    if isinstance(raw, dict):
        result.update(to_plain(raw, depth + 1))
    fields = getattr(type(obj), "model_fields", None)
    if isinstance(fields, dict):
        # Walk the fields themselves, not model_dump(): nested models keep their ``raw``
        # payload that way (the full tile with its promotion label, for search results).
        for key in fields:
            if key != "raw":
                result.setdefault(key, to_plain(getattr(obj, key, None), depth + 1))
    elif hasattr(obj, "__dict__"):
        for key, value in vars(obj).items():
            if not key.startswith("_") and not callable(value):
                result.setdefault(key, to_plain(value, depth + 1))
    return result


def image_url(image_id: str | None, country: str = "de", size: str = "medium") -> str | None:
    """Public CDN url for a Picnic image id."""
    if not image_id:
        return None
    return IMAGE_URL.format(country=country.lower(), image_id=image_id, size=size)


def _walk(node: Any, depth: int = 0) -> Iterable[Any]:
    if depth > MAX_DEPTH:
        return
    yield node
    if isinstance(node, dict):
        for value in node.values():
            yield from _walk(value, depth + 1)
    elif isinstance(node, list):
        for value in node:
            yield from _walk(value, depth + 1)


def _strings(node: Any, keys: tuple[str, ...] | None = None, limit: int = 40) -> list[str]:
    """Short strings below a node, optionally only from the given keys."""
    out: list[str] = []
    for sub in _walk(node):
        if len(out) >= limit:
            break
        if not isinstance(sub, dict):
            continue
        for key, value in sub.items():
            if not isinstance(value, str) or not 0 < len(value) < 120:
                continue
            if keys is not None and key not in keys:
                continue
            if value.startswith("http") or RE_IMAGE_ID.match(value):
                continue
            out.append(value)
    return out


def _prices(node: Any) -> set[int]:
    """All cent amounts found in keys that mention ``price``."""
    found: set[int] = set()
    for sub in _walk(node):
        if isinstance(sub, dict):
            for key, value in sub.items():
                low = key.lower()
                if any(word in low for word in ("unit", "per", "deposit", "pfand", "range")):
                    continue  # price per kg, deposit: not a second price of the product
                if "price" in low and isinstance(value, (int, float)) and not isinstance(value, bool):
                    cents = int(value)
                    if 0 < cents < 100_000:
                        found.add(cents)
    return found


def _image_ids(node: dict[str, Any]) -> list[str]:
    ids: list[str] = []
    if isinstance(node.get("image_id"), str) and RE_IMAGE_ID.match(node["image_id"]):
        ids.append(node["image_id"])
    if isinstance(node.get("image_ids"), list):
        ids.extend(x for x in node["image_ids"] if isinstance(x, str) and RE_IMAGE_ID.match(x))
    if ids:
        return ids
    for sub in _walk(node):
        if not isinstance(sub, dict):
            continue
        for key, value in sub.items():
            if isinstance(value, str):
                if "image" in key.lower() and RE_IMAGE_ID.match(value):
                    ids.append(value)
                elif match := RE_IMAGE_IN_URL.search(value):
                    ids.append(match.group(1))
        if ids:
            break
    return ids


def promoted_ids(data: Any) -> set[str]:
    """Product ids Picnic lists in its promotion search facet."""
    ids: set[str] = set()
    for match in RE_PROMO_FACET.finditer(str(data)):
        ids.update(RE_ID_IN_TEXT.findall(match.group(2)))
    return ids


def promotion_from_tile(tile: dict[str, Any]) -> dict[str, Any]:
    """Promotion hints of one product tile: label, offer price and regular price."""
    label = next((t.strip() for t in _strings(tile, LABEL_KEYS, limit=80) if RE_PROMO.search(t)), None)
    prices = _prices(tile)
    info: dict[str, Any] = {"promo": bool(label) or len(prices) > 1, "promo_label": label}
    if tile.get("price_ranges"):
        info["promo"] = True
    if len(prices) > 1:
        info["promo_price"] = round(min(prices) / 100, 2)
        info["regular_price"] = round(max(prices) / 100, 2)
    return info


RE_MARKUP = re.compile(r"#\(#?[0-9A-Fa-f]{3,8}\)|[#*_~]+")
RE_MONEY = re.compile(r"(?<![\d.,])(\d{1,3})[.,](\d{2})(?!\d)")
RE_PER_UNIT = re.compile(r"/|\bpro\b|\bje\b|\bper\b", re.IGNORECASE)


def _texts(node: Any, limit: int = 300) -> list[str]:
    """Every text a tile shows (markdown, text, label), with Picnic's colour markup removed."""
    out: list[str] = []
    for sub in _walk(node):
        if len(out) >= limit:
            break
        if isinstance(sub, dict):
            for key, value in sub.items():
                if key in LABEL_KEYS and isinstance(value, str) and 0 < len(value) < 600:
                    cleaned = " ".join(RE_MARKUP.sub(" ", value).split())
                    if cleaned:
                        out.append(cleaned)
    return out


def promotion_from_wrapper(wrapper: dict[str, Any], price_cents: int | None) -> dict[str, Any]:
    """Promotion hints from the drawn tile (``pml``) that Picnic puts around a product.

    The product data itself carries one price only. A label ("2 für 3 €", "-20%") and the
    crossed-out regular price exist only as text in the drawing.
    """
    texts = _texts(wrapper.get("pml"))
    label = next((t for t in texts if RE_PROMO.search(t) and len(t) <= 40), None)
    info: dict[str, Any] = {"promo": bool(label), "promo_label": label}
    if price_cents:
        higher = sorted(
            cents
            for text in texts
            if not RE_PER_UNIT.search(text)
            for euros, rest in RE_MONEY.findall(text)
            if price_cents < (cents := int(euros) * 100 + int(rest)) <= price_cents * 4
        )
        if higher:
            info["promo_price"] = round(price_cents / 100, 2)
            info["regular_price"] = round(higher[0] / 100, 2)
            if not label:
                # Picnic only crosses out the old price; say how much that is.
                info["promo_label"] = f"-{round((1 - price_cents / higher[0]) * 100)}%"
    return info


def parse_products(data: Any, country: str = "de") -> list[dict[str, Any]]:
    """Collect all product tiles of a search, delivery or cart response, in order."""
    plain = to_plain(data)
    found: dict[str, dict[str, Any]] = {}
    order: list[str] = []
    # Promotion labels usually sit next to the product data in the surrounding tile.
    tile_promos: dict[str, dict[str, Any]] = {}
    # What the drawn tile says about a product (label, crossed-out price).
    drawn: dict[str, dict[str, Any]] = {}

    for node in _walk(plain):
        if not isinstance(node, dict):
            continue
        unit = node.get("sellingUnit")
        if isinstance(unit, dict) and isinstance(unit.get("id"), str) and RE_PRODUCT_ID.match(unit["id"]):
            info = promotion_from_tile(node)
            if info["promo"]:
                tile_promos[unit["id"]] = info
        content = node.get("content")
        inner = content.get("sellingUnit") if isinstance(content, dict) else None
        if isinstance(inner, dict) and isinstance(inner.get("id"), str) and isinstance(node.get("pml"), dict):
            price_cents = inner.get("display_price") if isinstance(inner.get("display_price"), int) else None
            drawn.setdefault(inner["id"], promotion_from_wrapper(node, price_cents))
        pid = node.get("id") or node.get("selling_unit_id") or node.get("sellingUnitId") or node.get("product_id")
        if not isinstance(pid, str) or not RE_PRODUCT_ID.match(pid):
            continue
        name = node.get("name") if isinstance(node.get("name"), str) else None
        real_name = bool(name)
        if not name:
            texts = _strings(node, ("text", "markdown", "title", "name"), limit=3)
            name = texts[0] if texts else None
        if not name:
            continue
        price = node.get("display_price", node.get("price"))
        images = _image_ids(node)
        product = {
            "id": pid,
            "name": str(name).strip(),
            "price": round(price / 100, 2) if isinstance(price, (int, float)) and price > 0 else None,
            "unit": node.get("unit_quantity") if isinstance(node.get("unit_quantity"), str) else None,
            "image": image_url(images[0], country) if images else None,
            "image_large": image_url(images[0], country, "large") if images else None,
            **promotion_from_tile(node),
        }
        existing = found.get(pid)
        if existing is None:
            product["_real_name"] = real_name
            found[pid] = product
            order.append(pid)
            continue
        # Complete an earlier hit; a real "name" field beats guessed text.
        if real_name and not existing["_real_name"]:
            existing["name"], existing["_real_name"] = product["name"], True
        for key in ("price", "unit", "image", "image_large", "promo_label", "promo_price", "regular_price"):
            if existing.get(key) is None and product.get(key) is not None:
                existing[key] = product[key]
        existing["promo"] = bool(existing.get("promo") or product.get("promo"))

    facet = promoted_ids(plain)
    result = []
    for pid in order:
        product = dict(found[pid])
        product.pop("_real_name", None)
        if pid in tile_promos and not product.get("promo"):
            product.update(tile_promos[pid])
        if pid in facet:
            product["promo"] = True
        info = drawn.get(pid)
        if info and (product.get("promo") or (not facet and info["promo"])):
            # The facet is Picnic's own list of offers; where it exists, the drawing only adds
            # label and regular price to those products and never creates an offer by itself.
            product["promo"] = True
            for key in ("promo_label", "promo_price", "regular_price"):
                if product.get(key) is None and info.get(key) is not None:
                    product[key] = info[key]
        result.append(product)
    return result


RE_SECTION_ID = re.compile(r"sub-header|section-header|category-header", re.IGNORECASE)


def parse_category(data: Any, country: str = "de") -> list[dict[str, Any]]:
    """Products of a category page, grouped by the sub-headers Picnic draws between them."""
    plain = to_plain(data)
    section_of: dict[str, int] = {}
    labels: list[str] = [""]
    for node in _walk(plain):
        if not isinstance(node, dict):
            continue
        node_id = node.get("id")
        if isinstance(node_id, str) and RE_SECTION_ID.search(node_id):
            texts = _strings(node, ("accessibilityLabel", "text", "markdown", "title", "label"), limit=1)
            label = re.sub(r"[#*_]+", "", texts[0]).strip() if texts else ""
            if label and label != labels[-1]:
                labels.append(label)
            continue
        for key in ("id", "selling_unit_id", "sellingUnitId", "product_id"):
            pid = node.get(key)
            if isinstance(pid, str) and RE_PRODUCT_ID.match(pid):
                section_of.setdefault(pid, len(labels) - 1)
    groups: list[dict[str, Any]] = [{"label": label, "products": []} for label in labels]
    for product in parse_products(plain, country):
        groups[section_of.get(product["id"], 0)]["products"].append(product)
    return [group for group in groups if group["products"]]


def is_product_id(value: Any) -> bool:
    """Only real Picnic selling-unit IDs can identify a target or confirm a cart line."""
    return isinstance(value, str) and value.isascii() and RE_PRODUCT_ID.fullmatch(value) is not None


def cart_summary(cart: Any, country: str = "de", *, require_complete: bool = False) -> dict[str, Any]:
    """Compact cart view. Quantity-sensitive writes must verify an explicit total."""
    raw = getattr(cart, "raw", None)
    plain = to_plain(raw if require_complete and isinstance(raw, dict) else cart) or {}
    if require_complete and (not isinstance(plain, dict) or not isinstance(plain.get("items"), list)):
        raise ValueError("Missing cart lines")
    lines = []
    for line in plain.get("items", []) or []:
        if require_complete and (not isinstance(line.get("items"), list) or not line["items"]):
            raise ValueError("Missing products in cart line")
        for article in line.get("items", []) or []:
            if require_complete and not is_product_id(article.get("id")):
                raise ValueError("Unknown cart product")
            count = 1
            seen_quantity = False
            for deco in article.get("decorators", []) or []:
                if isinstance(deco, dict) and deco.get("type") == "QUANTITY":
                    quantity = deco.get("quantity")
                    if require_complete and (
                        seen_quantity or isinstance(quantity, bool) or not isinstance(quantity, int) or quantity <= 0
                    ):
                        raise ValueError("Invalid cart quantity")
                    seen_quantity = True
                    if quantity:
                        count = int(quantity)
            images = [i for i in article.get("image_ids", []) or [] if isinstance(i, str)]
            lines.append(
                {
                    "id": article.get("id"),
                    "name": article.get("name"),
                    "unit": article.get("unit_quantity"),
                    "count": count,
                    "price": round((line.get("display_price") or line.get("price") or 0) / 100, 2),
                    "image": image_url(images[0], country) if images else None,
                }
            )
    if require_complete:
        count = plain.get("total_count")
        if isinstance(count, bool) or not isinstance(count, int) or count != sum(line["count"] for line in lines):
            raise ValueError("Missing or inconsistent cart total")
    total = plain.get("total_price")
    return {
        "count": plain.get("total_count") if plain.get("total_count") is not None else sum(x["count"] for x in lines),
        "total": round(total / 100, 2) if isinstance(total, (int, float)) else None,
        "lines": lines,
    }


def short_name(name: str) -> str:
    """Search term from a product name: no brackets or amounts, at most six words."""
    cleaned = re.sub(r"\(.*?\)", " ", name)
    cleaned = RE_QUANTITY.sub(" ", cleaned)
    return " ".join(cleaned.split()[:6]) or name


RE_WORD = re.compile(r"[a-zäöüßàâçéèêëîïôûùœ]{4,}", re.IGNORECASE)
# Words that describe a product but do not say what it is.
FILLER_WORDS = frozenset(
    [
        "frische",
        "frischer",
        "frisch",
        "original",
        "natur",
        "extra",
        "classic",
        "klassik",
        "festkochend",
        "mehligkochend",
        "scheiben",
        "freiland",
        "bodenhaltung",
        "stuck",
        "ungesalzen",
        "gesalzen",
        "mini",
        "kleine",
        "große",
        "fresh",
        "verse",
        "frais",
    ]
)


_UMLAUTS = str.maketrans("äöü", "aou")


def _words(name: str) -> list[str]:
    words = RE_WORD.findall(RE_QUANTITY.sub(" ", name or ""))
    # Fold umlauts so that "Äpfel" and "Apfel" are the same word.
    return [w.lower().translate(_UMLAUTS) for w in words]


def _same_word(a: str, b: str) -> bool:
    """Same thing in two spellings: plural forms and compounds that end in the word."""
    short, long = sorted((a, b), key=len)
    stem = short[:-1] if len(short) > 4 and short[-1] in "elns" else short
    if long.endswith(short) or long.endswith(stem):
        return True  # "Paprika" – "Spitzpaprika"
    return long.startswith(stem) and len(long) - len(stem) <= 2  # "Tomate" – "Tomaten", not "Bananenchips"


def similar(wanted: str, product_name: str) -> bool:
    """True if a product is the same kind of thing as a generic staple name.

    "Bananen" matches "Bio Bananen", but not "Mango" or "Bananenchips", which Picnic also
    lists when you search for bananas.
    """
    wanted_words = _words(wanted)
    kinds = [w for w in wanted_words if w not in FILLER_WORDS] or wanted_words
    product_words = _words(product_name)
    return any(_same_word(kind, word) for kind in kinds for word in product_words)


def _context(plain: Any, pid: str) -> dict[str, Any]:
    """Where a product id shows up in a page: the dicts around its tile and every mention."""
    around: list[dict[str, Any]] = []
    mentions: list[str] = []

    def scalars(node: dict[str, Any]) -> dict[str, Any]:
        out: dict[str, Any] = {}
        for key, value in node.items():
            if isinstance(value, (str, int, float, bool)):
                out[key] = value[:200] if isinstance(value, str) else value
            elif value:
                out[key] = f"<{type(value).__name__} {len(value)}>"
        return out

    def visit(node: Any, path: str, parents: tuple[dict[str, Any], ...], depth: int = 0) -> None:
        if depth > MAX_DEPTH:
            return
        if isinstance(node, dict):
            unit = node.get("sellingUnit")
            if isinstance(unit, dict) and unit.get("id") == pid and not around:
                for level, parent in enumerate(reversed(parents[-6:]), start=1):
                    around.append({"level_up": level, **scalars(parent)})
            for key, value in node.items():
                visit(value, f"{path}.{key}", (*parents, node), depth + 1)
        elif isinstance(node, list):
            for index, value in enumerate(node):
                visit(value, f"{path}[{index}]", parents, depth + 1)
        elif isinstance(node, str) and pid in node and len(mentions) < 25:
            mentions.append(f"{path[-90:]} = {node[:400]}")

    visit(plain.get("raw", plain) if isinstance(plain, dict) else plain, "", ())
    return {"product": pid, "around_tile": around, "mentions": mentions}


def debug_tiles(data: Any, limit: int = 3, promo_only: bool = True) -> list[dict[str, Any]]:
    """Raw product tiles of a response, for finding out how Picnic marks a promotion.

    Long strings and image ids are cut so the result stays small enough to read.
    """

    def trim(node: Any, depth: int = 0) -> Any:
        if depth > 30:
            return "…"
        if isinstance(node, dict):
            return {k: trim(v, depth + 1) for k, v in node.items() if v not in (None, "", [], {})}
        if isinstance(node, list):
            return [trim(v, depth + 1) for v in node[:12]]
        if isinstance(node, str) and len(node) > 160:
            return node[:160] + "…"
        return node

    plain = to_plain(data)
    promo = [p["id"] for p in parse_products(plain) if p.get("promo") or not promo_only]
    wanted = set(promo[:limit])
    tiles: list[dict[str, Any]] = []
    seen: set[str] = set()

    def visit(node: Any, parents: tuple[Any, ...], depth: int = 0) -> None:
        if depth > MAX_DEPTH or len(seen) >= len(wanted):
            return
        if isinstance(node, dict):
            content = node.get("content")
            inner = content.get("sellingUnit") if isinstance(content, dict) else None
            if isinstance(inner, dict) and inner.get("id") in wanted and inner["id"] not in seen and "pml" in node:
                seen.add(inner["id"])
                shown = {k: v for k, v in node.items() if k != "analytics"}
                tiles.append({"product": inner["id"], "texts": _texts(node.get("pml"))[:40], "tile": trim(shown)})
                return
            unit = node.get("sellingUnit")
            if isinstance(unit, dict) and unit.get("id") in wanted and unit["id"] not in seen:
                seen.add(unit["id"])
                tiles.append({"product": unit["id"], "tile": trim(node)})
                return
            pid = node.get("id") or node.get("selling_unit_id") or node.get("sellingUnitId") or node.get("product_id")
            if isinstance(pid, str) and pid in wanted and pid not in seen and not has_units:
                seen.add(pid)
                # The tile around the product: the widest of the three dicts above it that stays small.
                dicts = [x for x in parents if isinstance(x, dict)][-3:]
                tile = trim(node)
                for candidate in reversed(dicts):
                    trimmed = trim(candidate)
                    if len(str(trimmed)) > 5000:
                        break
                    tile = trimmed
                tiles.append({"product": pid, "tile": tile})
            for value in node.values():
                visit(value, (*parents, node), depth + 1)
        elif isinstance(node, list):
            for value in node:
                visit(value, (*parents, node), depth + 1)

    has_units = '"sellingUnit"' in str(plain).replace("'", '"')
    visit(plain, ())
    if tiles:
        tiles.append({"context": _context(plain, tiles[0]["product"])})
    facets = [m.group(0)[:300] for m in RE_PROMO_FACET.finditer(str(plain))][:5]
    return [*tiles, {"promotion_facets": facets}] if facets else tiles


def is_medicine(name: str | None) -> bool:
    """True for pharmacy products that never belong in staples or offers."""
    return bool(name) and bool(RE_MEDICINE.search(name or ""))
