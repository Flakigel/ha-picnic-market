# Gemeinsamer Forgejo Runner

Der Testauftrag ist in [tests.yml](../.forgejo/workflows/tests.yml) definiert. Er läuft bei einem
Push auf einen Zweig im eigenen Repository und lässt sich über Actions manuell starten.
Der Auftrag nutzt das gemeinsame Testabbild mit dem Label `ubuntu-24.04`. Er holt den Commit
direkt von der Serveradresse, die Forgejo dem Auftrag mitgibt. Es sind weder eine feste Hostadresse
noch ein zweiter Runner oder eigene Zugangsdaten für den Git-Server nötig.
Ein eigener Pull-Request-Trigger fehlt bewusst, damit ein Push mit offenem Pull Request nur einen Lauf auslöst.
Der Auftrag verwendet keine Zugangsdaten für Home Assistant, Picnic oder den Produktivbetrieb.

## Ein weiteres Projekt anbinden

1. Prüfen, ob das Repository ausschließlich vertrauenswürdige Änderungen auf den eigenen Zweigen zulässt.
   Für fremden Code ist ein isolierter, kurzlebiger Runner vorzusehen. Ein Python-Virtualenv trennt
   Bibliotheken, bietet aber keine Abschottung gegenüber anderen Aufgaben unter demselben Betriebssystemkonto.
2. [tests.yml](../.forgejo/workflows/tests.yml) nach `.forgejo/workflows/tests.yml` des Projekts
   übernehmen. Bestehende Arbeitsabläufe des Projekts vorher abgleichen. Der Auftrag liest den
   Projektnamen und die Commit-ID aus Forgejo und prüft nach dem Abruf die ID.
3. Im jeweiligen Repository ein eigenes `scripts/ci.sh` hinterlegen. Darin nur die notwendigen
   Werkzeuge installieren und mit Fehlerstatus abbrechen, sobald eine Prüfung fehlschlägt.
   Beispiel für ein Python-Projekt, das eine Datei mit seinen Testabhängigkeiten pflegt und
   einen Runner mit Python und dem Modul venv verwendet.

   ```bash
   set -euo pipefail
   unset GITHUB_TOKEN FORGEJO_TOKEN ACTIONS_RUNTIME_TOKEN ACTIONS_ID_TOKEN_REQUEST_TOKEN
   python3 -m venv .venv
   .venv/bin/python -m pip install -r requirements-test.txt
   .venv/bin/python -m pytest -q
   ```

4. Den ersten Lauf auf einem eigenen Zweig starten. Unter Actions die Commit-ID, das Ergebnis und
   die Dauer kontrollieren. Für bereits eingerichtete Projekte wie HOMAS ist kein Umbau erforderlich.

## Markt testen

[Das Testskript](../scripts/ci.sh) führt die Tests in einer sauberen Git-Arbeitskopie aus.
Im gemeinsamen Testabbild verwendet es Python 3.14 und Node.js 24 aus dem Werkzeugverzeichnis.
Es legt für die Python-Pakete pro Auftrag eine neue Umgebung an. Fehlt eine der Laufzeiten, holt
das Skript die benötigte Version für diesen Lauf.

Auf Debian für x86-64 genügen Git, Bash, Python 3, CA-Zertifikate und die Laufzeitbibliotheken
von Chromium (unter anderem NSS und NSPR). Beim ersten Lauf braucht der Runner Internetzugriff
auf die Paketquellen. Fehlt uv, wird ein mit SHA-256 geprüftes Paket im temporären Verzeichnis
entpackt. Python 3.14, Node.js 24 und die Testpakete stehen ohne globale Installation zur Verfügung.
Die npm-Sperrdatei legt die Versionen von Playwright und Chromium fest.

```bash
bash scripts/ci.sh
```

Das Skript verwendet `npm ci`, ersetzt also das Verzeichnis `node_modules` der Arbeitskopie.
Es prüft die Übersetzungen und die Versionen, führt Ruff und die Tests mit einem simulierten
Picnic-Konto aus, baut die Karten neu und vergleicht das Ergebnis mit der eingecheckten Datei.
Chromium öffnet die lokale Demo. Vor dem Einkaufstest prüft es [28 Ansichten](../tests/frontend/visual.mjs)
auf überlappende oder abgeschnittene Schilder, fehlende Illustrationen und Tastaturbedienung.
Der Test umfasst Deutsch und Englisch, helle und dunkle Farben, sechs Fensterbreiten und eine
schmale Karte im breiten Dashboard. Das lässt sich mit einem vorhandenen Chromium einzeln prüfen.

```bash
CHROME=/usr/bin/chromium node tests/frontend/visual.mjs
```

Eigene Browser lassen sich über die Variable `CHROME` angeben.
Der Lauf räumt das temporäre Verzeichnis nach Abschluss auf. Die Paket-Caches können für weitere
Läufe dieses Projekts bestehen bleiben.

## Freigabe

Ein grüner Testlauf aktualisiert keinen Haushalt. Für eine interne Version erst den geprüften
Stand auf dem Hauptzweig abgleichen. In Forgejo unter Releases den Tag zur Version in
`manifest.json` auswählen oder neu anlegen und die zugehörigen Notizen aus
[CHANGELOG.md](../CHANGELOG.md) übernehmen. Vor dem Veröffentlichen als Entwurf prüfen.
Eine öffentliche Kopie für HACS bleibt eine getrennte Entscheidung.
