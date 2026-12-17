# 🛒 Picnic Market for Home Assistant

**Shop at [Picnic](https://picnic.app) like in a real supermarket – right on your Home Assistant dashboard.**
Walk through the aisles, tap a product or drag it into the cart, see the offers that match what you
always buy, and keep track of your fridge, freezer and cupboard with a pantry you can rearrange
with your finger.

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)

🇩🇪 [Deutsche Anleitung](README.de.md)

## About this project

Picnic Market grew out of a real family home: a busy household, a tablet on the kitchen wall –
and a weekly grocery order that nobody wanted to type on a phone. So René ([@Flakigel](https://github.com/Flakigel))
and **Claude**, Anthropic's AI, sat down together and built what we actually wanted to use: a supermarket you walk
through with your finger, offers that match what *we* buy, and a fridge you can tidy up without typing a single word.

It is developed as a **human + AI team**: René brings the house, the ideas and the everyday testing at home;
Claude writes most of the code, the tests and the documentation, and checks every change in a real browser
before it ships. Everything here runs in our own Home Assistant every day – if something annoys us at breakfast,
it gets fixed.

Our goal is simple: **make everyday shopping at home easier with Home Assistant** – for us, and hopefully for you too.
Ideas, issues and pull requests are very welcome.

<p align="center"><img src="docs/images/market.png" width="820" alt="The market seen from above"></p>

> Typing shopping lists on a phone is no fun – so nobody does it. Picnic Market turns ordering into
> what everyone already knows: a supermarket. Fruit at the entrance, chilled goods along the wall,
> drinks at the back. Find it, tap it, done.

## Features

| | |
|---|---|
| 🏪 **Market card** | The 3D tour opens at the fresh food counter. Swipe sideways or use the arrows to switch aisles. Tap **Map** for all 17 departments, offers, wishes and recipes. A yellow mark shows where your pantry is running low. Tap a department to stand in front of its shelves – filled with real Picnic products, prices and offers. Tap a product or **hold and drag it into the cart**. |
| 📦 **Whole assortment** | Every department shows everything Picnic sells there, sorted by category. Home Assistant collects it in the background and rebuilds it every night, so the card never waits for Picnic. |
| ❤️ **Favourites & all offers** | A heart on every product puts it on your favourites shelf, also on top of its department; "For you" also lists every current offer, department by department. |
| 🔍 **Search card** | Search, **offers that match your staples** and your staples in one compact card. ✕ hides what you never buy (with undo). |
| 🏠 **Stock while shopping** | Tap **Pantry** in the market for a read-only 3D view of all locations. Search by item, place or compartment. Tap “3 at home” on a shelf, in search or in the cart for quantities and best-before dates by location. From shelves and search, tap a compartment to highlight the product inside it. |
| 🛒 **Pantry → Shopping list** | Search your pantry, cart or staples to set a household minimum. The list subtracts stock across all locations and units already in the cart. For a minimum of 8 with 6 at home and 1 in the cart, tap to add just 1 (up to 50 per step). Review uncertain matches and unavailable cart data manually. When the target is covered, the market asks before adding more. Minimums start empty. Items marked low or empty without a minimum appear separately. The list never places an order. |
| **How counts work** | Quantities are summed by Picnic ID across batches and locations. Empty rows count as zero. The cart stays separate. “≈” signals a name-only match. Check variety and pack size. No label means no matching record. A stocked batch or outstanding order with the same Picnic ID avoids an extra shopping stop while keeping the local warning. |
| 🧊 **Pantry card** | Fridge with lit shelves, door bins and a vegetable drawer, plus a second fridge, freezer, cupboard, open racks, spices and fruit. The cube opens the location picker respecting the card’s `locations` setting. Tap an item to edit its quantity, status, compartment or optional best-before date. |
| 📷 **Photo inventory** | Choose the exact location and compartment. Your configured AI can miss products, so leave replacement off for partial photos. Empty, invalid or ambiguous results leave stock unchanged. |
| ★ **Staples** | Worked out from your past deliveries and what you add – or pinned by hand. |
| % **Matching offers** | Checks your staples against Picnic's current promotions, e.g. every Saturday morning by automation. |
| 🗣️ **Pantry as todo list** | Works with voice assistants and the todo panel: “add milk to the pantry”. |
| 🌍 **DE / NL / FR** | Shelves search with the words of your Picnic country; the interface speaks German and English. |

<p align="center">
  <img src="docs/images/market-aisle.png" width="540" alt="An aisle with shelves">
  <img src="docs/images/pantry-phone.png" width="250" alt="The pantry on a phone">
</p>

## See it in action

<p align="center">
  <img src="docs/images/demo-market.gif" width="300" alt="Drag a product from the shelf into the cart">
  &nbsp;&nbsp;
  <img src="docs/images/demo-pantry.gif" width="300" alt="Move, sort out and reorder in the pantry">
</p>
<p align="center"><sub>Left: grab milk from the dairy shelf and drop it into the cart. Right: move cheese to another shelf,
throw the salami into the bin (with undo), drag the butter onto the cart to reorder.</sub></p>

<table>
  <tr>
    <td><img src="docs/images/search.png" alt="Search card with matching offers"></td>
    <td><img src="docs/images/pantry.png" alt="Pantry with fridge, freezer and cupboard"></td>
  </tr>
  <tr>
    <td align="center"><sub>Search card – offers that match your staples</sub></td>
    <td align="center"><sub>Pantry – fridge with door, freezer, cupboard</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/market-dark-en.png" alt="Market in dark mode, English"></td>
    <td><img src="docs/images/market-phone.png" alt="Market on a phone" width="260"></td>
  </tr>
  <tr>
    <td align="center"><sub>Dark mode, English interface</sub></td>
    <td align="center"><sub>On the phone</sub></td>
  </tr>
</table>

<sub>All screenshots use the demo page with drawn emoji – no real product photos.</sub>

## Installation

1. Set up the official **Picnic** integration first (*Settings → Devices & services → Add integration → Picnic*).
   Picnic Market uses its login – **you never enter a password here**.
2. Add this repository to HACS as a custom repository (category *Integration*):
   [![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Flakigel&repository=ha-picnic-market&category=integration)
3. Install **Picnic Market**, restart Home Assistant.
4. *Settings → Devices & services → Add integration → **Picnic Market***. Enter your places and compartments
   (one per line, e.g. `Fridge: Top shelf, Middle shelf, Door`) and optionally the AI for photo scans.

The three cards are registered automatically – no resource to add, no extra download.

## Cards

```yaml
type: custom:picnic-market-card    # the supermarket
title: Our market                  # optional
height: calc(100vh - 120px)        # optional, CSS
hidden: [pets, household]          # optional: departments you never need
per_shelf: 6                       # optional: products per shelf
start_in_3d: false                 # optional: start on the map instead of the 3D tour
animations: false                  # optional: calm market for slow wall displays
history_back: false                # optional: the phone's back key leaves the card alone
budget: input_number.grocery_budget # optional: weekly budget, a number or a helper
wish_mode: true                    # optional: a tap is a wish instead of a purchase (children's dashboards)
persons: 4                         # optional: people the recipes are planned for
```

```yaml
type: custom:picnic-search-card
tabs: [search, offers, staples]    # optional
```

```yaml
type: custom:picnic-pantry-card
locations: [Fridge, Freezer]       # optional: show only these places
camera_entity: camera.fridge       # optional: choose an existing HA camera
animations: true                   # false disables opening the doors
```

**Using the pantry**

- Swipe right to use one. Swipe left to add one to the Picnic cart and mark the remaining stock as used up after confirmation. Undo restores both when the item and relevant cart state are unchanged.
- Hold and drag to move items. Drop on the bin to remove an item, or on the cart to add one without consuming any stock. Checkout stays in Picnic.
- With `wish_mode: true`, reorders send wishes and leave the cart and stock unchanged.
- The date filter shows items in the selected location from three days before their best-before date (amber) and after that date (red). Different dates are kept in separate batches. Dates never trigger orders.

**Photo inventory**

Tap a shelf label to select that compartment or use the camera button to choose a place. All shelves matches across that location. A configured camera can show a single still even without an AI provider. Phone, gallery and camera photos are previewed locally. Check the picture and shelf before tapping **Analyse photo**. This stores a JPEG in Home Assistant's local media directory and sends it to your configured image-capable AI provider, which may be external. Discarding the review does not remove that file. Uploads clean up scans older than 14 days.

Check absolute counts and deselect uncertain items. Confirm once within five minutes. If stock changed, repeat the scan. Replacement requires an exact compartment and confirmation of the entire result, including a list of items to mark empty. Leave it off for partial views. The existing `picnic_market.pantry_scan` action still writes directly.

Optional examples in German cover a [door-triggered local snapshot](docs/kamera-automation.md) and [ESP32, OLED and WS2812 setup](docs/kamera-hardware.md). The blueprint does not invoke AI or change inventory. These examples require separate installation.

All options can also be set in the visual card editor. Shelves can be customised in YAML:

```yaml
type: custom:picnic-market-card
departments:
  pets:
    label: Our cat
    shelves:
      - label: Wet food
        terms: [Katzenfutter Sheba, Katzenfutter Felix]
```

<details><summary>Department ids</summary>

`fruit` `veg` `bread` `dairy` `cheese` `meat` `fish` `frozen` `pasta` `cans` `breakfast` `baking` `sweets` `snacks` `drinks` `household` `pets`
</details>

## Actions

| Action | What it does |
|---|---|
| `picnic_market.search` | Search products (returns name, price, unit, image, offer info) |
| `picnic_market.add_to_cart` | Add by product id, **barcode** or name – e.g. from a barcode scanner in the kitchen |
| `picnic_market.remove_from_cart` | Take pieces out of the cart |
| `picnic_market.refresh_staples` | Work out the staples from deliveries and purchases |
| `picnic_market.pin_staple` | Pin something as staple (also without product id) |
| `picnic_market.check_offers` | Check all staples for offers (≈1 min) |
| `picnic_market.exclude` | Hide a product from staples and offers |
| `picnic_market.pantry_add` / `pantry_update` / `pantry_remove` | Manage the pantry |
| `picnic_market.pantry_reorder` | Put a pantry item into the cart again |
| `picnic_market.pantry_import` | Move an existing todo list into the pantry (understands `2× · Fridge · Door · low`) |
| `picnic_market.pantry_scan` | Let the AI look at a photo and update a place |

<details><summary>Example: offers every Saturday</summary>

```yaml
alias: Picnic offers on Saturday
triggers:
  - trigger: time
    at: "07:30:00"
conditions:
  - condition: time
    weekday: [sat]
actions:
  - action: picnic_market.refresh_staples
  - action: picnic_market.check_offers
  - condition: numeric_state
    entity_id: sensor.picnic_market_matching_offers
    above: 0
  - action: notify.mobile_app_my_phone
    data:
      title: "% {{ states('sensor.picnic_market_matching_offers') }} of your staples are on offer"
      message: >
        {{ state_attr('sensor.picnic_market_matching_offers', 'offers')
           | map(attribute='name') | list | join(', ') }}
```
</details>

## Entities

| Entity | |
|---|---|
| `sensor.picnic_market_staples` | Number of staples, list as attribute |
| `sensor.picnic_market_matching_offers` | Number of matching offers, list and total saving as attributes |
| `sensor.picnic_market_running_low` | Pantry items that are low or empty |
| `todo.picnic_market_pantry` | The pantry as todo list (ticking off = used up) |

Entity ids follow your Home Assistant language (e.g. `sensor.picnic_market_stammartikel` in German).
The cart, delivery slot and next delivery come from the official Picnic integration.

## How it works

```
 Dashboard cards ──websocket──▶ picnic_market ──uses──▶ official Picnic integration ──▶ Picnic
   (market, search, pantry)      (search, staples,       (login, cart, deliveries)
                                  offers, pantry)
```

* The cards share **one subscription** and get cart, staples, offers and pantry pushed on every change –
  also when you change the cart in the Picnic app.
* Searches are queued (max. 2 at a time) and cached for 6 hours in the browser, so shelves you visited fill instantly.
* Picnic's responses differ per country and A/B test. The parser walks the whole response and recognises
  products by their id, which makes it robust against layout changes.
* The integration sends product requests to Picnic. Photo scans and recipes use your configured AI provider,
  which may be external. Scans are stored in the local media folder. On each upload the integration removes
  scans older than 14 days.

Wish mode is a display option for the market card. Its cart is read-only and recipes are hidden.
It does not change permissions for Home Assistant services, other cards or other applications.

## Development

[Forgejo runner setup and local tests (German)](docs/runner.md). A push runs tests with demo data.
Public releases require a separate manual action.

```bash
npm install && npm run build                 # bundle the cards (frontend/src → custom_components/…/frontend)
node tests/frontend/e2e.mjs --shots          # browser tests against frontend/demo/index.html (+ screenshots)
pip install pytest-homeassistant-custom-component python-picnic-api2
pytest                                       # integration tests with a fake Picnic account
python scripts/translations.py               # regenerate strings.json, en.json, de.json
```

Open `frontend/demo/index.html` in a browser to play with the cards without Home Assistant
(`?lang=en`, `?dark=1`, `?cards=pantry`).

## Disclaimer

This is a community project. It is **not affiliated with, endorsed or supported by Picnic**.
“Picnic” is a trademark of its owner. The project uses the unofficial API through the official Home Assistant
integration; Picnic may change it at any time.

## License

© 2026 Flakigel – all rights reserved, made with ❤️ at home.

Free to install and use in your own home (also via the Marketplace/HACS) and to change for your own use.
Commercial use, selling, redistributing copies and reusing the design need written permission – see [LICENSE](LICENSE).
Versions up to 0.6.1 were published under [MIT](LICENSE-MIT-bis-0.6.1) and stay so.
