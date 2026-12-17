# 🛒 Picnic Markt für Home Assistant

**Bei [Picnic](https://picnic.app) einkaufen wie im Supermarkt – direkt im Home-Assistant-Dashboard.**
Durch die Gänge laufen, Produkte antippen oder in den Wagen ziehen, die Angebote sehen, die zu dem passen,
was ihr sowieso kauft – und Kühlschrank, Gefrierschrank und Vorratsschrank mit dem Finger umräumen.

🇬🇧 [English README](README.md)

## Über das Projekt

Picnic Markt ist in einem ganz normalen Familienhaushalt entstanden: viel los im Haus, ein Tablet an der Küchenwand –
und eine Wocheneinkauf-Bestellung, die keiner auf dem Handy eintippen wollte. Also haben René
([@Flakigel](https://github.com/Flakigel)) und **Claude**, die KI von Anthropic, sich zusammengesetzt und das gebaut,
was wir selbst benutzen wollen: einen Supermarkt, durch den man mit dem Finger läuft, Angebote, die zu *unserem*
Einkauf passen, und einen Kühlschrank, den man aufräumen kann, ohne ein einziges Wort zu tippen.

Entwickelt wird es als **Team aus Mensch und KI**: René bringt das Haus, die Ideen und den Alltagstest mit;
Claude schreibt den Großteil von Code, Tests und Dokumentation und prüft jede Änderung im echten Browser, bevor sie
rausgeht. Alles hier läuft jeden Tag in unserem eigenen Home Assistant – was uns beim Frühstück nervt, wird verbessert.

Unser Ziel ist einfach: **Das Einkaufen zu Hause mit Home Assistant leichter machen** – für uns und hoffentlich auch für dich.
Ideen, Fehlermeldungen und Pull Requests sind herzlich willkommen.

<p align="center"><img src="docs/images/market.png" width="820" alt="Der Markt von oben"></p>

> Einkaufslisten auf dem Handy tippt keiner gern. Picnic Markt macht aus dem Bestellen etwas, das alle
> kennen: einen Supermarkt. Obst am Eingang, Kühlregal an der Wand, Getränke hinten. Finden, antippen, fertig.

## Was es kann

- 🏪 **Markt-Karte** – Der 3D-Rundgang beginnt an der Frischetheke. Wische seitwärts oder tippe auf die Pfeile, um den Gang zu wechseln. Über **Marktplan** erreichst du alle 17 Abteilungen, Angebote, Wünsche und Rezepte. Im Karteneditor kannst du „Direkt im 3D-Rundgang starten“ ausschalten (YAML `start_in_3d: false`). Eine gelbe Marke zeigt, wo im Vorrat etwas zur Neige geht. Abteilung antippen,
  vor den Regalen stehen (echte Picnic-Produkte mit Preis und Angebot), Produkt **antippen oder festhalten und in den Wagen ziehen**.
- 📦 **Ganzes Sortiment** – Der Markt lädt Abteilungen im Hintergrund, speichert sie auf dem Gerät und aktualisiert sie nachts. Bei einem Ausfall bleiben vorhandene Preise mit einem Hinweis sichtbar. Schlägt das erste Laden fehl, öffne die Abteilung nach fünf Minuten erneut.
- 🔍 **Such-Karte** – Suche, **Angebote passend zu euren Stammartikeln** und Stammartikel in einer Karte. ✕ blendet aus (mit „Rückgängig“).
- 🧊 **Vorratskarte** – Kühlschrank mit beleuchteten Glasböden, Tür und Gemüsefach, dazu Gefrierschrank und Vorratsschrank. Tippe auf einen Artikel, um Menge, Status, Fach oder Mindesthaltbarkeitsdatum zu ändern.
- 📷 **Foto-Inventur** – Wähle den Ort und möglichst das genaue Fach. Die eingestellte KI kann Produkte übersehen. Lass das Leermarkieren bei Teilaufnahmen ausgeschaltet. Bei leeren, ungültigen oder mehrdeutigen Ergebnissen bleibt der Bestand unverändert.
- ★ **Stammartikel** aus euren Lieferungen und Käufen – oder von Hand angeheftet.
- % **Passende Angebote** – z. B. jeden Samstagmorgen per Automation prüfen und aufs Handy schicken.
- 🗣️ **Vorrat als Todo-Liste** – funktioniert mit Sprachassistenten: „Milch auf den Vorrat“.

<p align="center">
  <img src="docs/images/pantry.png" width="560" alt="Der Vorrat">
  <img src="docs/images/market-phone.png" width="230" alt="Der Markt auf dem Handy">
</p>

## So sieht's aus

<p align="center">
  <img src="docs/images/demo-market.gif" width="300" alt="Produkt aus dem Regal in den Wagen ziehen">
  &nbsp;&nbsp;
  <img src="docs/images/demo-pantry.gif" width="300" alt="Im Vorrat umräumen, aussortieren, nachbestellen">
</p>
<p align="center"><sub>Links: Milch aus dem Kühlregal in den Wagen ziehen. Rechts: Käse ins andere Fach, Salami in den Mülleimer
(mit „Rückgängig“), Butter auf den Wagen zum Nachbestellen.</sub></p>

<p align="center">
  <img src="docs/images/market-aisle.png" width="520" alt="Ein Gang mit Regalen">
  <img src="docs/images/search.png" width="300" alt="Such-Karte mit Angeboten">
</p>

## Einrichtung

1. Zuerst die offizielle **Picnic**-Integration einrichten (*Einstellungen → Geräte & Dienste → Integration hinzufügen → Picnic*).
   Picnic Markt nutzt deren Anmeldung – **hier wird nie ein Passwort eingegeben**.
2. Dieses Repository in HACS als benutzerdefiniertes Repository hinzufügen (Kategorie *Integration*), **Picnic Market** installieren, Home Assistant neu starten.
3. *Einstellungen → Geräte & Dienste → Integration hinzufügen → **Picnic Market***. Orte und Fächer eintragen, einen pro Zeile:
   ```
   Kühlschrank: Fach oben, Fach Mitte, Gemüsefach, Tür oben, Tür unten
   Gefrierschrank: Schublade 1, Schublade 2
   Vorratsschrank: Regal 1, Regal 2
   ```
   Fächer mit „Tür“ im Namen erscheinen in der Karte als Türspalte.
4. Karten ins Dashboard: `custom:picnic-market-card`, `custom:picnic-search-card`, `custom:picnic-pantry-card` –
   alles Weitere geht im Karten-Editor (Stift → Karte bearbeiten).

### Kühlschrank bedienen

- **Nach rechts wischen** zieht ein Stück ab. **Nach links wischen** legt ein Stück in den Picnic-Wagen und setzt den Bestand nach Bestätigung auf null. „Rückgängig“ stellt beides wieder her, sofern sich der Artikel und der zugehörige Warenkorbstand nicht inzwischen geändert haben.
- **Gedrückt halten und ziehen** verschiebt einen Artikel in ein Fach. Auf dem Papierkorb sortierst du ihn aus. Auf dem Wagen legst du ein Stück hinein und behältst den bisherigen Bestand. Den Einkauf schließt du selbst bei Picnic ab.
- **Wunschmodus** (`wish_mode: true`) leitet Nachbestellungen auf die Wunschliste um. Bestand und Wagen bleiben bei dieser Aktion unverändert.
- **MHD prüfen** zeigt Artikel ab drei Tagen vor dem eingetragenen Datum in Gelb und nach dem Datum in Rot. Unterschiedliche Daten desselben Produkts werden getrennt geführt. Das Datum löst keine Bestellung aus.
- **Knapp oder leer** und **MHD prüfen** beziehen sich auf den gewählten Ort. Tippe erneut auf den Filter, um wieder alle Artikel zu sehen.

### Vorhandenen Vorrat übernehmen

Eine vorhandene Kühlschrank-Todo-Liste lässt sich übernehmen:

```yaml
action: picnic_market.pantry_import
data:
  entity_id: todo.kuhlschrank
```

Aktionen, Sensoren, Beispiele und Technik: siehe [englisches README](README.md#actions).

## Gemeinsam einkaufen

Mit `wish_mode: true` zeigt die Marktkarte die Mengen im Wagen nur zum Lesen. Ein Tipp auf einen
Artikel legt einen Wunsch an. Rezepte und die Übernahme von Wünschen bleiben auf der regulären
Marktkarte. Die Option gilt nur für die Bedienung dieser Karte. Andere Karten, Konten und
Home-Assistant-Aktionen behalten ihre eigenen Zugriffsrechte.

Unter „Für euch“ und in der Suche weist die Karte auf eine unvollständige Angebotsprüfung hin.
Für Automationen liefert `check_offers` die Anzahl fehlgeschlagener Suchen in `failed`. Der
Angebotssensor enthält dieselbe Information. `updated` bezeichnet den letzten vollständigen Abruf.
Bei einer unvollständigen Lieferhistorie liefert `refresh_staples` den Wert `complete: false`.

[Tests und gemeinsamer Forgejo Runner](docs/runner.md)

## Hinweis

Ein Gemeinschaftsprojekt – **keine offizielle Software von Picnic** und nicht von Picnic unterstützt.
„Picnic“ ist eine Marke ihres Inhabers.

© Flakigel. Seit Version 0.7.0 gilt die [Projektlizenz](LICENSE). Bis einschließlich 0.6.1 gilt die [MIT-Lizenz](LICENSE-MIT-bis-0.6.1).
