# Changelog

## 0.12.0

- Add optional household stock minimums and a shopping list with explicit
  confirmation for extras. Recheck shortages against the current cart before
  adding them. Keep uncertain matches and manual low-stock reports separate.

- Show live home quantities on shelves, in search and in the cart. Open the
  location breakdown and jump to a highlighted item from a product tile.
  Group shopping stops by Picnic ID, respecting spares and pending orders.
- Search all storage locations from the market. The 3D picker includes a second
  fridge, pantry shelves, a spice rack and fruit. The editable pantry picker
  respects the locations selected for its card.

- The pantry opens with a short door animation, lit cabinets, glass shelves, drawers
  and a wooden cupboard. Viewport-height cards leave room for the mobile dashboard.
- Choose a phone, gallery or an optional Home Assistant camera. Review the frame
  before sending it for recognition. Confirm the selected quantities once within
  five minutes. Replacement lists the items that would be marked empty.
- Discard stale suggestions if the shelf changed. Reject unsupported media storage
  and hide recognition when the selected AI cannot process attachments.
- The optional door blueprint saves a single local picture. Separate examples cover
  an ESP32-S3 camera and a short OLED and WS2812 status indication. No firmware or
  automation is installed automatically. The direct pantry_scan service is unchanged.

## 0.11.0

- Enter through sliding doors and browse three illustrated aisles. Swipe or use the arrows.
  The map keeps all departments, offers, wishes, recipes and the shopping route together.
  Set `start_in_3d: false` to open the map first. Both views respect reduced motion.
- Glass counters, produce stands, shelves and the cart use local artwork. No new dependencies.
- Viewport-sized panels account for the dashboard header and bottom safe area. Offer labels
  stay inside the counters and the route stays accessible after rotating the phone.

## 0.10.0

- New illuminated fridge, door shelves, separate drawers and 19 local product illustrations.
  Real product photos take priority. Stock and best-before filters follow the selected place.
- Optional best-before dates are tracked per batch. Dates are highlighted from three days
  before the date, without changing quantities or placing orders.
- A tap opens the details exactly once. Quantity and status stay in sync, the last low-stock
  item can be restocked without hiding the rest, and rejected saves retain the draft.
- Swipe left now waits for Picnic to confirm the cart change before changing stock. Undo checks
  both the item and cart before restoring the previous state. Wish mode only sends wishes.
- Photo scans reject unusable or ambiguous replies. The shared runner checks pantry interaction
  and layout offline alongside the shop, Python and browser suites.

## 0.9.0

- All 17 departments now have local vector illustrations. Shelf signs adapt to the card width,
  with shorter labels on phones and full department names for assistive technology.
- The checkout opens by keyboard. Cart updates refresh the budget meter even when only the
  basket changes. On small screens the quantity controls sit below the product name.
- The shared Forgejo test image runs 28 offline layout and keyboard scenarios in addition to
  the browser suite, covering both languages, narrow dashboard columns and both themes.

## 0.8.0

- Wish mode shows a read-only cart and hides recipe purchases. A wish can only be accepted once,
  even when two people tap at the same time or the first screen disconnects during the request.
- Switching dashboards quickly keeps one shared subscription. Leaving closes it after five seconds.
- Failed catalogue builds retain previous prices with a warning. A failed first load can retry on
  reopening after five minutes. Empty results stop polling. Failed personal offer checks preserve
  matching offers and the last full update time.
- The delivery deadline has a separate line on phones and tablets. Shelf labels adapt to narrow cards.
- Test the integration and all three cards with simulated data on the shared Forgejo runner.
  A push no longer starts a public release.

## 0.7.1

- Fix: the check whether the browser keeps the scroll position by itself always said no, because the
  card's style sheet constant hid `window.CSS`. Chrome and Android therefore corrected the position twice
  when a shelf above you filled, which could make the department jump. Safari is unchanged.
- The market card is split into three files (floor plan and navigation, whole assortment with device copy,
  rows drawn on demand). No change in behaviour.

## 0.7.0

- New license from this version on: all rights reserved. Free to install and use in your own home and to
  change for your own use; commercial use, selling, redistribution and reuse of the design need written
  permission (see LICENSE). Versions up to 0.6.1 stay under MIT.

## 0.6.1

- Pantry card in the look of the market: fridge, freezer and cupboards are built like the shelves and
  counters there – signs on top, boards under every compartment, glass boards and a door column in the
  fridge, frosted drawers in the freezer. The filters are shelf signs.
- Error reports from all three cards: script errors, failed connections and pages a phone ended are handed
  to Home Assistant (log, the last 30 via `picnic_market/client/logs`, and the event
  `picnic_market_report`). Each kind of problem is reported once per page, at most twelve a page.

## 0.6.0

- **Phones:** a department with many categories no longer stands there as dozens of animated placeholder
  shelves (each animated tile cost a phone a graphics layer of its own), and rows that fit the width are
  no sideways scrollers any more. Empty shelves are plain boards of the right height, so nothing jumps
  when they are filled – also on Safari, which does not keep the scroll position by itself.
- **Downloaded once, then read from the device:** a whole department comes in one call
  (`catalog/all`) and is stored on the device (IndexedDB). It is fetched again only after Home Assistant
  has rebuilt it. While you browse nothing is loaded; once a day the copies of all departments are brought
  up to date in the background (not on a data-saving connection).
- **When a page dies in a department** (a phone that runs out of memory closes it without a word), the
  card tells Home Assistant at its next start where it was, with version and device – as a warning in the
  log and via `picnic_market/client/logs`.
- The market shows its version below the floor plan.
- Marks of origin: copyright header in the bundle, an origin id on every card. Nothing is sent anywhere.

## 0.5.5

- **A fixed upper limit, everywhere:** of a long shelf only the rows around what you see hold products;
  the others are empty boards that are filled when you scroll there and emptied again behind you. That
  applies to every department, the offers, "For you" and the search, so the card stays light however
  large Picnic's assortment gets. On a phone, scrolling through a department with 1000 products keeps
  about 45 of them (and their pictures) on the page; before, a single category could put 130 there.
- A single scrolling row holds at most 14 products; longer ones wrap into rows.

## 0.5.4

- **Large departments no longer overwhelm small devices:** only the shelves around what you see are
  drawn; a shelf that is far behind you is put aside again. Scrolling through a department with 900
  products now keeps a few hundred tiles at most instead of all of them with their pictures.
- **Better preloading:** while you look at the first shelves, the lists of all other shelves are fetched
  from Home Assistant quietly (lists only), so each shelf is there the moment you reach it. A list is
  asked once per visit.
- Shelf pictures are requested in Picnic's small size (falls back to the usual size if there is none).
- A sign above the shelves jumps to its shelf instead of riding past everything in between.

## 0.5.3

- **The cart stays in sight:** when the card is taller than the screen and the page scrolls, the cart,
  the round back button, messages and the cart/recipe/wish sheets now follow the visible lower edge
  instead of slipping below it. The default height uses the visible screen height (`dvh`).

## 0.5.2

- **Shelves and counters look like the store:** every department has its own furniture when you stand in
  front of it – wooden shelf units with uprights and a price rail, white cooling shelves with a light
  strip, a glass counter for meat, fish (on ice) and cheese, a freezer behind frosted glass, crates for
  fruit and vegetables, baskets in the bakery, racks for drinks. Rows of one shelf stand on each other.

## 0.5.1

- **The old look is back in the departments:** the whole assortment stands shelf below shelf again, one
  shelf per category with its yellow sign, instead of one category at a time behind a white bar. The signs
  above the shelves lead straight to their shelf. Shelves further down are filled when you get there, so
  big departments stay fast. "All offers" looks the same way, one shelf per department.

## 0.5.0

- **Favourites:** every product has a heart. Tap it and the product waits on the "Favourites" shelf in
  "For you" – one tap from there puts it into the cart. Favourites are pinned staples, so matching offers
  are found for them too. No hearts in wish mode.
- **All offers at Picnic:** "For you" has a button that lists every product on offer, department by
  department, read from the stored catalogues.
- **Always everything:** a department now opens with all of its products, sorted by Picnic's categories
  (chips at the top). The "Browse the whole department" button and the 60-per-step paging are gone; rows
  are drawn as you scroll, so wall displays stay fast. While a catalogue is built for the first time you
  see the usual selection.
- **Home Assistant fetches the assortment by itself:** every night at 03:30 all known departments are
  rebuilt, so prices and offers are from today without any card being open. If Picnic does not answer,
  yesterday's copy stays.
- **Our favourites in every department:** favourites stand on their own shelf at the top of the department
  they belong to (Home Assistant knows that from the catalogue), the whole assortment follows below.
- **Back works everywhere:** the back button leads to where you came from (search → department → market)
  and says so, it is bigger, and a round one appears at the bottom left once you have scrolled down. The
  back key of the phone or browser and Esc do the same and close the cart, recipes and wishes instead of
  leaving the dashboard (`history_back: false` turns that off). The ✕ of those sheets is a proper button now.
- Phones: the delivery slot label wraps instead of being cut off.

## 0.4.0

- **The whole assortment:** every department has a button "Browse the whole department". The integration
  collects everything Picnic sells there – all results of the shelf searches and the complete category pages
  of those products – once in the background, keeps it on disk and refreshes it weekly. The card shows one
  category at a time (chips at the top) and loads 60 products per step, so slow wall displays stay fast.
- **Drinks** got six shelves: water, juice & spritzers, cola & lemonade, iced tea & energy, beer, wine & sparkling.
- Search shows up to 40 results instead of 24.

## 0.3.0 – 2026-12-11

- Recipes: tap the recipe stand, name a dish, and the AI lists the ingredients. They are compared with the pantry; what is missing goes into the cart with one tap. Dishes are remembered, so the next time needs no AI. The stand appears when an AI is chosen in the settings.
- Wishes: everybody in the household can wish for a product at the wish box, typed in or, with `wish_mode: true` on a dashboard, by tapping products in the market. Whoever does the shopping accepts a wish into the cart or removes it. The stand shows the number of open wishes and who wished.
- Every new wish fires the event `picnic_market_wish` (`name`, `by`, `uid`) for notifications.

## 0.2.0 – 2026-12-11

- The market is a real floor plan now: walls with entrance and exit, cooling counters along the back wall, dairy and drinks along the side, rows of shelves with numbered aisles, freezers in front of three checkouts with running belts.
- Shelves, counters and crates have depth and shadows. A small cart drives to the department you tap and the floor zooms into it.
- Life in the market: customers stroll through the aisles, the doors slide, the bakery steams, the freezers sparkle. `animations: false` (or the system setting "reduce motion") gives a calm market for slow displays.
- "Sweets & snacks" is split into "Sweets" and "Crisps & snacks" (new department id `snacks`).
- A yellow mark shows where something from your pantry is running low or used up. The department lists these items first; a tap reorders them.
- Shopping route: one tap and the cart drives to every department where something is missing, in walking order, and ends at the checkout.
- Budget bar at the checkout (`budget:` a number or a helper such as `input_number.grocery_budget`); it turns orange at the budget.
- The checkout shows the chosen delivery slot with a countdown to the order deadline (red in the last three hours) and what is left to the minimum order. The slot comes from the sensors of the Picnic integration.
- Products from the cart ride the checkout belt; in the evening the light in the market turns warm.
- A shelf with an offer for you gets a red head.
- The search names the aisle ("Aisle 3, at Pasta"); back in the market that department lights up.

## 0.1.10 – 2026-12-06

- Product badges such as "Fettreduziert" no longer count as an offer.
- Offers with only a crossed-out price get a label with the saving, e.g. "-25%".

## 0.1.9 – 2026-12-06

- Offers show their label and the crossed-out regular price when Picnic draws them on the tile. Picnic's own list of promoted products decides what counts as an offer.

## 0.1.8 – 2026-12-06

- The `debug` option of `picnic_market.search` also shows where a promoted product is mentioned in the page and what surrounds its tile.

## 0.1.7 – 2026-12-06

- Offer labels and regular prices are read from the full Picnic tile again. The Picnic library hands out flattened results, and the tile with its label was lost on the way.

## 0.1.6 – 2026-12-06

- Fixed the description of the `search` action (`services.yaml`), which failed the hassfest check since 0.1.4.

## 0.1.5 – 2026-12-06

- The `debug` option of `picnic_market.search` returns the tile around each promoted product, whatever shape Picnic sends.

## 0.1.4 – 2026-12-06

- Offers for generic staples must be the same kind of product: bananas no longer show an offer on mango or banana chips.
- `picnic_market.search` has a `debug` option that also returns the raw Picnic data of the hits counted as offers.

## 0.1.3 – 2026-12-06

Faster and lighter on mobile data:

- Cards remember the last state in the browser and show it at once, also on a slow connection; the integration then sends only the parts that changed since (`delta` subscription, older cards still get full snapshots).
- Pantry changes are sent item by item instead of the whole list; nothing is sent when nothing changed.
- Unchanged lists keep their identity in the cards, so the market does not rebuild its shelves on every cart update.
- Own photos in the pantry keep the same signed address for several days and are shared by all cards, so they come from the browser cache; a new photo has a new file name and loads fresh.
- Scan photos are shrunk to 1600 px before the upload (a few hundred KB instead of several MB).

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
