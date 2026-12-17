"""Constants for Picnic Market."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "picnic_market"
PICNIC_DOMAIN: Final = "picnic"

CONF_PICNIC_ENTRY: Final = "picnic_entry_id"
CONF_LOCATIONS: Final = "locations"
CONF_MIN_PURCHASES: Final = "min_purchases"
CONF_DELIVERIES: Final = "deliveries"
CONF_AI_TASK_ENTITY: Final = "ai_task_entity"
CONF_AUTO_REFRESH: Final = "auto_refresh"

DEFAULT_MIN_PURCHASES: Final = 2
DEFAULT_DELIVERIES: Final = 8
# One location per line: "Name: compartment, compartment, …"
DEFAULT_LOCATIONS: Final = (
    "Fridge: Top shelf, Middle shelf, Bottom shelf, Vegetable drawer, Door\n"
    "Freezer: Drawer 1, Drawer 2, Drawer 3\n"
    "Pantry: Shelf 1, Shelf 2, Shelf 3"
)
DEFAULT_LOCATIONS_DE: Final = (
    "Kühlschrank: Fach oben, Fach Mitte, Fach unten, Gemüsefach, Tür\n"
    "Gefrierschrank: Schublade 1, Schublade 2, Schublade 3\n"
    "Vorratsschrank: Regal 1, Regal 2, Regal 3"
)

STORAGE_KEY: Final = f"{DOMAIN}_data"
STORAGE_VERSION: Final = 1

SIGNAL_UPDATED: Final = f"{DOMAIN}_updated"

# Picnic product ids look like "s1018774"
PRODUCT_ID_PATTERN: Final = r"^s\d{4,}$"
IMAGE_URL: Final = "https://storefront-prod.{country}.picnicinternational.com/static/images/{image_id}/{size}.png"

FRONTEND_URL_BASE: Final = f"/{DOMAIN}_static"
FRONTEND_SCRIPT: Final = "picnic-market.js"

MAX_STAPLES: Final = 80
MAX_WISHES = 60
MAX_RECIPES = 8
MAX_INGREDIENTS = 14
MAX_SEARCH_RESULTS: Final = 40
MAX_PANTRY_QTY: Final = 999

PANTRY_STATUS_OK: Final = "ok"
PANTRY_STATUS_LOW: Final = "low"
PANTRY_STATUS_EMPTY: Final = "empty"
PANTRY_STATUS_ORDERED: Final = "ordered"
PANTRY_STATUSES: Final = (PANTRY_STATUS_OK, PANTRY_STATUS_LOW, PANTRY_STATUS_EMPTY, PANTRY_STATUS_ORDERED)

# Catalogue of a whole department (see catalog.py)
CATALOG_MAX_AGE: Final = 20 * 3600  # rebuilt every night, so prices and offers are from today
CATALOG_NIGHTLY: Final = (3, 30)  # local time of the nightly rebuild
CATALOG_NIGHTLY_AGE: Final = 3 * 3600  # spare departments rebuilt in the last few hours
CATALOG_RETRY: Final = 5 * 60  # seconds before the next request can retry a failed build
CATALOG_PAUSE: Final = 0.6  # seconds between two requests to Picnic
CATALOG_PROBES_PER_SHELF: Final = 2
CATALOG_MAX_CATEGORIES: Final = 12
CATALOG_PAGE: Final = 60
