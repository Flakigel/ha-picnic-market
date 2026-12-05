# Changelog

## 0.1.2 – 2026-12-06

- Pinned staples are generic (`name:…`) with an optional preferred product: offers on similar products count too, like for staples from the purchase history.

## 0.1.1 – 2026-12-05

- Pantry: swipe right = one less, swipe left = empty and into the cart (both with undo).
- Pantry card option `locations` shows only some places (e.g. fridge in the kitchen, cupboard in the cellar).
- Places with door or vegetable compartments are drawn as fridges.
- Import understands free descriptions („ca. 8×“, „mehrere“, place and compartment in one part).
- Cards are served without long-term caching, so updates arrive without a restart.

## 0.1.0 – 2026-12-05

First public version.

- Market card: the supermarket from above, shelves with real Picnic products, tap or drag into the cart, cart sheet with −/+.
- Search card: search, matching offers and staples; hide with undo.
- Pantry card: places with compartments and door column, drag to move, bin with undo, drag to reorder, details sheet, add with Picnic suggestions, photo inventory.
- Integration: search, add by id/barcode/name, staples from deliveries and purchases, offer check, pantry with todo entity, import of existing todo lists, AI photo scan, diagnostics.
- German and English; shelves for Picnic DE, NL and FR.
