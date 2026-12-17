"""Generate strings.json, translations/en.json and translations/de.json from one table.

Run: python scripts/translations.py
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "custom_components" / "picnic_market"

# (english, german)
ENTRY = ("Picnic Market entry", "Picnic-Markt-Eintrag")
ENTRY_D = ("Only needed with more than one Picnic account.", "Nur nötig bei mehr als einem Picnic-Konto.")
LOC = ("Location", "Ort")
COMP = ("Compartment", "Fach")

SERVICES = {
    "search": (
        ("Search products", "Produkte suchen"),
        (
            "Searches the Picnic range and returns products with price, unit, image and offer information.",
            "Sucht im Picnic-Sortiment und liefert Produkte mit Preis, Menge, Bild und Angebots-Infos.",
        ),
        {
            "term": (("Search term", "Suchbegriff"), ("What to look for.", "Wonach gesucht wird.")),
            "limit": (
                ("Maximum results", "Höchstens Treffer"),
                ("How many products to return.", "Wie viele Produkte zurückkommen."),
            ),
            "debug": (
                ("Raw offer data", "Rohdaten zu Angeboten"),
                (
                    "Also returns the raw Picnic data of the hits that count as offers. For bug reports.",
                    "Liefert zusätzlich die Picnic-Rohdaten der Treffer, die als Angebot zählen. Für Fehlerberichte.",
                ),
            ),
        },
    ),
    "add_to_cart": (
        ("Add to cart", "In den Warenkorb"),
        (
            "Puts a product into the Picnic cart – by product id, barcode or name – and remembers the purchase for your staples.",
            "Legt ein Produkt in den Picnic-Warenkorb – per Artikelnummer, Barcode oder Name – und merkt sich den Kauf für die Stammartikel.",
        ),
        {
            "product_id": (
                ("Product id", "Artikelnummer"),
                (
                    "Picnic product id like s1018774 – orders exactly this product.",
                    "Picnic-Artikelnummer wie s1018774 – bestellt genau dieses Produkt.",
                ),
            ),
            "name": (
                ("Product name", "Produktname"),
                (
                    "Without a product id, the best search hit is used.",
                    "Ohne Artikelnummer wird der beste Suchtreffer genommen.",
                ),
            ),
            "gtin": (
                ("Barcode (EAN/GTIN)", "Barcode (EAN/GTIN)"),
                ("8 to 14 digits from the package.", "8 bis 14 Ziffern von der Verpackung."),
            ),
            "count": (("Amount", "Anzahl"), ("How many pieces.", "Wie viele Stück.")),
            "remember_as": (
                ("Remember as", "Merken als"),
                (
                    "Name under which the purchase counts for the staples.",
                    "Name, unter dem der Kauf für die Stammartikel zählt.",
                ),
            ),
        },
    ),
    "remove_from_cart": (
        ("Remove from cart", "Aus dem Warenkorb"),
        ("Takes pieces of a product out of the Picnic cart.", "Nimmt Stück eines Produkts aus dem Picnic-Warenkorb."),
        {
            "product_id": (("Product id", "Artikelnummer"), ("Picnic product id.", "Picnic-Artikelnummer.")),
            "count": (("Amount", "Anzahl"), ("How many pieces.", "Wie viele Stück.")),
        },
    ),
    "refresh_staples": (
        ("Refresh staples", "Stammartikel aktualisieren"),
        (
            "Works out what you buy regularly from past deliveries, your purchases and pinned items.",
            "Ermittelt aus Lieferungen, euren Käufen und angehefteten Artikeln, was ihr regelmäßig kauft.",
        ),
        {
            "deliveries": (
                ("Deliveries", "Lieferungen"),
                ("How many past deliveries to read.", "Wie viele vergangene Lieferungen gelesen werden."),
            ),
            "min_purchases": (
                ("Minimum purchases", "Mindestens gekauft"),
                ("How often something must have been bought.", "Wie oft etwas gekauft sein muss."),
            ),
        },
    ),
    "pin_staple": (
        ("Pin staple", "Stammartikel anheften"),
        (
            "Marks something as a staple even without purchase history – or removes the pin.",
            "Macht etwas auch ohne Kaufhistorie zum Stammartikel – oder nimmt es wieder heraus.",
        ),
        {
            "name": (("Name", "Name"), ("Product name, e.g. Bananas.", "Produktname, z. B. Bananen.")),
            "product_id": (
                ("Product id", "Artikelnummer"),
                ("Optional exact product.", "Optional das genaue Produkt."),
            ),
            "pinned": (("Pinned", "Angeheftet"), ("Off removes the pin.", "Aus nimmt ihn wieder heraus.")),
        },
    ),
    "check_offers": (
        ("Check offers", "Angebote prüfen"),
        (
            "Looks up every staple and keeps the ones Picnic currently has on offer (takes about a minute).",
            "Sieht bei jedem Stammartikel nach, ob Picnic ihn gerade im Angebot hat (dauert etwa eine Minute).",
        ),
        {
            "maximum": (
                ("Maximum staples", "Höchstens Stammartikel"),
                ("How many staples to check.", "Wie viele Stammartikel geprüft werden."),
            ),
        },
    ),
    "exclude": (
        ("Hide product", "Produkt ausblenden"),
        (
            "Hides a product from staples and offers – or shows it again.",
            "Blendet ein Produkt bei Stammartikeln und Angeboten aus – oder wieder ein.",
        ),
        {
            "product_id": (
                ("Product id", "Artikelnummer"),
                ("Picnic product id or name:… of a staple.", "Picnic-Artikelnummer oder name:… eines Stammartikels."),
            ),
            "excluded": (("Hidden", "Ausgeblendet"), ("Off shows it again.", "Aus blendet es wieder ein.")),
        },
    ),
    "pantry_add": (
        ("Add to pantry", "In den Vorrat"),
        (
            "Adds stock. The same product in the same place is counted together if its best-before date matches.",
            "Erhöht den Bestand desselben Produkts am selben Platz, wenn das Mindesthaltbarkeitsdatum übereinstimmt.",
        ),
        {},
    ),
    "pantry_update": (
        ("Change pantry item", "Vorrat ändern"),
        (
            "Changes the amount, place, status or best-before date of a pantry item.",
            "Ändert Anzahl, Platz, Zustand oder Mindesthaltbarkeitsdatum eines Vorratseintrags.",
        ),
        {},
    ),
    "pantry_remove": (
        ("Remove from pantry", "Aus dem Vorrat"),
        ("Removes a pantry item.", "Entfernt einen Vorrat-Eintrag."),
        {
            "uid": (("Item id", "Eintrag-ID"), ("uid of the pantry item.", "uid des Vorrat-Eintrags.")),
        },
    ),
    "pantry_reorder": (
        ("Reorder", "Nachbestellen"),
        ("Puts a pantry item into the Picnic cart again.", "Legt einen Vorrat-Eintrag wieder in den Picnic-Warenkorb."),
        {
            "uid": (("Item id", "Eintrag-ID"), ("uid of the pantry item.", "uid des Vorrat-Eintrags.")),
            "count": (("Amount", "Anzahl"), ("How many pieces.", "Wie viele Stück.")),
        },
    ),
    "pantry_import": (
        ("Import todo list", "Todo-Liste übernehmen"),
        (
            "Moves an existing todo list into the pantry. Understands descriptions like “2× · Fridge · Door · low”.",
            "Übernimmt eine vorhandene Todo-Liste in den Vorrat. Versteht Beschreibungen wie „2× · Kühlschrank · Tür · knapp“.",
        ),
        {
            "entity_id": (("Todo list", "Todo-Liste"), ("The list to import.", "Die Liste, die übernommen wird.")),
            "location": (
                LOC,
                (
                    "Put everything here (else read from the description).",
                    "Alles hierhin (sonst aus der Beschreibung).",
                ),
            ),
        },
    ),
    "pantry_scan": (
        ("Scan photo", "Foto auswerten"),
        (
            "Lets the AI from the settings look at a photo and updates the pantry for that place.",
            "Lässt die KI aus den Einstellungen ein Foto ansehen und gleicht den Vorrat für diesen Platz ab.",
        ),
        {
            "photo": (
                ("Photo", "Foto"),
                ("Photo of the fridge or a compartment.", "Foto vom Kühlschrank oder einem Fach."),
            ),
            "location": (
                LOC,
                (
                    "Choose a location when marking missing items as empty.",
                    "Wähle einen Ort, wenn fehlende Artikel als leer markiert werden sollen.",
                ),
            ),
            "compartment": (COMP, ("Optional compartment.", "Optional das Fach.")),
            "replace": (
                ("Mark missing as empty", "Fehlendes als leer"),
                (
                    "Sets missing stock to zero. Include the entire selected location or compartment in the photo.",
                    "Setzt fehlende Bestände auf null. Fotografiere den gesamten gewählten Ort oder das ganze Fach.",
                ),
            ),
        },
    ),
}
PANTRY_FIELDS = {
    "name": (("Name", "Name"), ("Product name.", "Produktname.")),
    "uid": (("Item id", "Eintrag-ID"), ("uid of the pantry item.", "uid des Vorrat-Eintrags.")),
    "qty": (("Amount", "Anzahl"), ("How many pieces.", "Wie viele Stück.")),
    "location": (LOC, ("e.g. Fridge.", "z. B. Kühlschrank.")),
    "compartment": (
        COMP,
        ("For example, Door. Use null to clear the field.", "Zum Beispiel Tür. Mit null entfernst du die Zuordnung."),
    ),
    "best_before": (
        ("Best before", "Mindestens haltbar bis"),
        (
            "Optional date in YYYY-MM-DD format. Use null to clear it.",
            "Optionales Datum im Format JJJJ-MM-TT. Mit null entfernst du es.",
        ),
    ),
    "category": (("Category", "Kategorie"), ("Free text, e.g. Dairy.", "Freitext, z. B. Milchprodukte.")),
    "status": (("Status", "Zustand"), ("ok, low, empty or ordered.", "ok, knapp, leer oder bestellt.")),
    "product_id": (
        ("Product id", "Artikelnummer"),
        ("Picnic product id for reordering.", "Picnic-Artikelnummer zum Nachbestellen."),
    ),
    "image": (("Image", "Bild"), ("Image url.", "Bild-Adresse.")),
    "note": (("Note", "Notiz"), ("Free text.", "Freitext.")),
}
for key in ("pantry_add", "pantry_update"):
    fields = dict(PANTRY_FIELDS)
    if key == "pantry_add":
        fields.pop("uid")
    SERVICES[key][2].update(fields)

TEXT = {
    "config": {
        "step": {
            "user": {
                "title": ("Set up Picnic Market", "Picnic Markt einrichten"),
                "description": (
                    "Uses the login of your Picnic integration – there is nothing secret to enter here. One place per line: `Name: compartment, compartment`.",
                    "Nutzt die Anmeldung eurer Picnic-Integration – hier wird nichts Geheimes eingegeben. Ein Ort pro Zeile: `Name: Fach, Fach`.",
                ),
                "data": {
                    "picnic_entry_id": ("Picnic account", "Picnic-Konto"),
                    "locations": ("Places and compartments", "Orte und Fächer"),
                    "min_purchases": ("Staple after … purchases", "Stammartikel ab … Käufen"),
                    "deliveries": ("Read last … deliveries", "Letzte … Lieferungen lesen"),
                    "ai_task_entity": ("AI for photo scans (optional)", "KI für Foto-Auswertung (optional)"),
                },
            }
        },
        "abort": {
            "picnic_missing": (
                "Please set up the official Picnic integration first (Settings → Devices & services → Add integration → Picnic).",
                "Bitte zuerst die offizielle Picnic-Integration einrichten (Einstellungen → Geräte & Dienste → Integration hinzufügen → Picnic).",
            ),
            "already_configured": (
                "This Picnic account is already linked.",
                "Dieses Picnic-Konto ist schon verbunden.",
            ),
        },
        "error": {
            "invalid_locations": (
                "Please enter at least one place, one per line: `Name: compartment, compartment`.",
                "Bitte mindestens einen Ort eintragen, einen pro Zeile: `Name: Fach, Fach`.",
            )
        },
    },
    "options": {
        "step": {
            "init": {
                "title": ("Picnic Market settings", "Picnic-Markt-Einstellungen"),
                "description": (
                    "One place per line: `Name: compartment, compartment`. Renaming a place keeps existing items at the old name.",
                    "Ein Ort pro Zeile: `Name: Fach, Fach`. Beim Umbenennen behalten vorhandene Einträge den alten Namen.",
                ),
                "data": {
                    "locations": ("Places and compartments", "Orte und Fächer"),
                    "min_purchases": ("Staple after … purchases", "Stammartikel ab … Käufen"),
                    "deliveries": ("Read last … deliveries", "Letzte … Lieferungen lesen"),
                    "ai_task_entity": ("AI for photo scans (optional)", "KI für Foto-Auswertung (optional)"),
                },
            }
        },
        "error": {
            "invalid_locations": (
                "Please enter at least one place, one per line: `Name: compartment, compartment`.",
                "Bitte mindestens einen Ort eintragen, einen pro Zeile: `Name: Fach, Fach`.",
            )
        },
    },
    "entity": {
        "sensor": {
            "staples": {"name": ("Staples", "Stammartikel"), "unit_of_measurement": ("items", "Artikel")},
            "offers": {"name": ("Matching offers", "Passende Angebote"), "unit_of_measurement": ("offers", "Angebote")},
            "pantry_low": {"name": ("Running low", "Geht zur Neige"), "unit_of_measurement": ("items", "Artikel")},
        },
        "todo": {"pantry": {"name": ("Pantry", "Vorrat")}},
    },
    "selector": {
        "pantry_status": {
            "options": {
                "ok": ("OK", "Da"),
                "low": ("Running low", "Knapp"),
                "empty": ("Empty", "Leer"),
                "ordered": ("Ordered", "Bestellt"),
            }
        }
    },
    "exceptions": {
        "picnic_not_ready": {
            "message": (
                "The Picnic integration is not loaded or not logged in.",
                "Die Picnic-Integration ist nicht geladen oder nicht angemeldet.",
            )
        },
        "picnic_request_failed": {
            "message": ("Picnic did not answer: {error}", "Picnic hat nicht geantwortet: {error}")
        },
        "gtin_not_found": {
            "message": ("Picnic does not know the barcode {gtin}.", "Picnic kennt den Barcode {gtin} nicht.")
        },
        "product_not_found": {
            "message": ("Nothing found at Picnic for “{name}”.", "Bei Picnic nichts gefunden für „{name}“.")
        },
        "product_missing": {
            "message": (
                "Please give a product id, a name or a barcode.",
                "Bitte Artikelnummer, Name oder Barcode angeben.",
            )
        },
        "pantry_item_not_found": {
            "message": ("This pantry item does not exist (anymore).", "Diesen Vorrat-Eintrag gibt es nicht (mehr).")
        },
        "invalid_best_before": {
            "message": (
                "Enter a valid best-before date in YYYY-MM-DD format.",
                "Gib ein gültiges Mindesthaltbarkeitsdatum im Format JJJJ-MM-TT ein.",
            )
        },
        "invalid_pantry_qty": {
            "message": (
                "The total quantity must be a whole number from 0 to 999.",
                "Die Gesamtmenge muss eine ganze Zahl zwischen 0 und 999 sein.",
            )
        },
        "invalid_pantry_item": {
            "message": ("This pantry item contains invalid data.", "Dieser Vorratseintrag enthält ungültige Daten.")
        },
        "invalid_stock_target": {
            "message": (
                "Check the product and enter a whole number from 1 to 999. Use 0 to remove an existing minimum.",
                "Prüfe den Artikel und gib eine ganze Zahl von 1 bis 999 ein. Mit 0 entfernst du einen vorhandenen Mindestbestand.",
            )
        },
        "stock_target_conflict": {
            "message": (
                "This minimum already exists, has changed or was removed. Check the current value and try again.",
                "Dieser Mindestbestand existiert bereits, wurde geändert oder entfernt. Prüfe den aktuellen Wert und versuche es erneut.",
            )
        },
        "stock_target_cart_conflict": {
            "message": (
                "The missing quantity could not be confirmed. Check the stock, minimum and cart before trying again.",
                "Die Fehlmenge ließ sich nicht bestätigen. Prüfe Vorrat, Mindestbestand und Warenkorb vor dem nächsten Versuch.",
            )
        },
        "pantry_restore_conflict": {
            "message": (
                "This pantry item already exists. The current stock was kept.",
                "Diesen Vorratseintrag gibt es bereits. Der aktuelle Bestand bleibt erhalten.",
            )
        },
        "pantry_scan_photo": {
            "message": (
                "Choose a photo uploaded with this pantry card.",
                "Wähle ein Foto, das über diese Vorratskarte hochgeladen wurde.",
            )
        },
        "pantry_scan_expired": {
            "message": (
                "This preview is no longer available. Scan the photo again.",
                "Die Vorschau ist nicht mehr verfügbar. Werte das Foto erneut aus.",
            )
        },
        "pantry_scan_selection": {
            "message": (
                "Choose at least one product. Marking missing products empty requires the entire list.",
                "Wähle mindestens einen Artikel. Zum Leermarkieren fehlender Artikel ist die vollständige Liste nötig.",
            )
        },
        "pantry_scan_invalid": {
            "message": (
                "The photo yielded no complete, valid product list. Stock is unchanged. Try a clearer photo.",
                "Die Fotoauswertung ergab keine vollständige, gültige Artikelliste. Der Bestand bleibt unverändert. Versuche ein deutlicheres Foto.",
            )
        },
        "pantry_scan_ambiguous": {
            "message": (
                "A product name is ambiguous. Stock is unchanged. Scan one compartment or edit the batches separately.",
                "Ein Artikelname ist mehrdeutig. Der Bestand bleibt unverändert. Scanne ein einzelnes Fach oder bearbeite die Chargen getrennt.",
            )
        },
        "pantry_scan_batch": {
            "message": (
                "A photo cannot assign quantities to best-before dates. Stock is unchanged. Edit the dated batch by hand.",
                "Das Foto ordnet Mengen keinem Haltbarkeitsdatum zu. Der Bestand bleibt unverändert. Ändere die datierte Charge von Hand.",
            )
        },
        "pantry_scan_place": {
            "message": (
                "Choose a valid location and, if needed, one of its compartments.",
                "Wähle einen gültigen Ort und bei Bedarf eines seiner Fächer.",
            )
        },
        "pantry_scan_changed": {
            "message": (
                "Stock or locations changed during the scan. The result was discarded. Please scan again.",
                "Bestand oder Lagerorte haben sich während der Auswertung geändert. Das Ergebnis wurde verworfen. Bitte erneut scannen.",
            )
        },
        "pantry_reorder_busy": {
            "message": (
                "This item is being reordered or is already in the cart.",
                "Dieser Artikel wird gerade nachbestellt oder ist bereits im Wagen.",
            )
        },
        "pantry_undo_expired": {
            "message": (
                "This undo has expired or has already been used.",
                "Das Rückgängigmachen ist abgelaufen oder wurde bereits benutzt.",
            )
        },
        "pantry_reorder_conflict": {
            "message": (
                "The pantry or cart has changed. Check both before continuing.",
                "Vorrat oder Warenkorb hat sich geändert. Bitte prüfe beide vor dem nächsten Schritt.",
            )
        },
        "pantry_reorder_unconfirmed": {
            "message": (
                "Picnic did not confirm the change. Please check the cart.",
                "Picnic hat die Änderung nicht bestätigt. Bitte prüfe den Warenkorb.",
            )
        },
        "pantry_consume_count": {
            "message": (
                "You can reorder one unit per swipe.",
                "Pro Wischgeste kann nur ein Stück nachbestellt werden.",
            )
        },
        "invalid_status": {"message": ("Unknown status.", "Unbekannter Zustand.")},
        "name_missing": {"message": ("Please give a name.", "Bitte einen Namen angeben.")},
        "wish_not_found": {"message": ("This wish does not exist (anymore).", "Diesen Wunsch gibt es nicht (mehr).")},
        "wish_in_progress": {
            "message": (
                "This wish is already being added to the cart.",
                "Dieser Wunsch wird gerade in den Warenkorb gelegt.",
            )
        },
        "recipe_empty": {
            "message": (
                "The AI did not return any ingredients – try another name for the dish.",
                "Die KI hat keine Zutaten geliefert – versuch einen anderen Namen für das Gericht.",
            )
        },
        "ai_task_missing": {
            "message": (
                "Choose an AI in the Picnic Market settings first.",
                "Bitte zuerst in den Picnic-Markt-Einstellungen eine KI auswählen.",
            )
        },
        "not_loaded": {
            "message": (
                "Picnic Market is not set up or not loaded.",
                "Picnic Markt ist nicht eingerichtet oder nicht geladen.",
            )
        },
    },
}


def pick(node, index):
    if isinstance(node, tuple):
        return node[index]
    return {k: pick(v, index) for k, v in node.items()}


def build(index):
    out = pick(TEXT, index)
    out["config"]["step"]["user"]["data_description"] = {"picnic_entry_id": ENTRY_D[index]}
    out["services"] = {}
    for key, (name, desc, fields) in SERVICES.items():
        f = {fk: {"name": fn[index], "description": fd[index]} for fk, (fn, fd) in fields.items()}
        f["config_entry_id"] = {"name": ENTRY[index], "description": ENTRY_D[index]}
        out["services"][key] = {"name": name[index], "description": desc[index], "fields": f}
    return out


en, de = build(0), build(1)
(ROOT / "translations").mkdir(exist_ok=True)
for path, data in (
    (ROOT / "strings.json", en),
    (ROOT / "translations" / "en.json", en),
    (ROOT / "translations" / "de.json", de),
):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("ok", len(SERVICES), "services")
