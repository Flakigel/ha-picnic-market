# Ein Kühlschrankfoto nach dem Schließen

Das optionale [Blueprint](kuehlschrank-kamera.yaml) fordert genau ein Foto an, wenn der Türkontakt von offen (`on`) auf geschlossen (`off`) wechselt und zwei Sekunden geschlossen bleibt. Die Automation überschreibt nur `/media/kuehlschrank_letztes.jpg`. Sie schaltet kein Licht, sendet kein Foto an eine KI und ändert keinen Bestand.

## Einrichtung in Home Assistant

1. Prüfe, ob die ESP32-Kamera ein JPEG liefert und der Türkontakt beim Öffnen auf `on` wechselt. Das Verzeichnis `/media` muss aus Sicht von Home Assistant existieren, beschreibbar und als Medienverzeichnis oder über `homeassistant.allowlist_external_dirs` zugelassen sein. Bei einem Container muss der Pfad im Container verfügbar sein. Halte die Datei außerhalb von `/config/www` und öffentlichen Freigaben. Benutzer mit Zugriff auf die Medien oder die Kamera können das Foto sehen.
2. Erzeuge für die Einrichtung ein erstes Foto unter **Entwicklerwerkzeuge → Aktionen**. Ersetze die Kamera-ID im Beispiel durch die ESP32-Kamera und prüfe das Bild.

   ```yaml
   action: camera.snapshot
   target:
     entity_id: camera.kuehlschrank_esp32
   data:
     filename: /media/kuehlschrank_letztes.jpg
   ```

3. Füge unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** die Integration **Lokale Datei** (Local file) mit diesem Dateipfad hinzu. Wähle die daraus erzeugte Kamera in der Kühlschrankkarte als `camera_entity`. So liest die Karte bei Bedarf das gespeicherte Bild. Die ESP32-Kamera selbst kommt im nächsten Schritt als Aufnahmequelle der Automation zum Einsatz.
4. Füge die Integration **Dateigröße** (File size) für dieselbe Datei hinzu. Aktiviere auf der Geräteseite die beiden standardmäßig deaktivierten Diagnose-Entitäten **Zuletzt aktualisiert** (Last updated) und **Größe in Bytes** (Size in bytes). Warte, bis beide einen Wert anzeigen. Verwende den Änderungszeitpunkt der Datei und die exakte Bytezahl.
5. Lege unter **Geräte & Dienste → Helfer** einen Texthelfer (`input_text`) namens „Kühlschrankfoto“ mit Mindestlänge 0 und Höchstlänge mindestens 11 an. Du kannst ihn zur Statusanzeige ins Dashboard aufnehmen.
6. Kopiere [kuehlschrank-kamera.yaml](kuehlschrank-kamera.yaml) nach `/config/blueprints/automation/picnic_market/kuehlschrank-kamera.yaml`. Lege den Unterordner bei Bedarf an. Lade die Automationen neu und erstelle unter **Einstellungen → Automationen & Szenen → Blaupausen** eine Automation aus „Kühlschrank – ein Foto nach dem Schließen“. Wähle den Kontakt, die ESP32-Kamera, den Texthelfer und beide Dateisensoren. Nur diese Automation sollte die Datei beschreiben.

## Funktion prüfen

Öffne die Tür und schließe sie wieder. Nach zwei Sekunden zeigt der Helfer **Foto läuft** an. **Foto bereit** erscheint erst, wenn die Datei seit Beginn der Aufnahme einen neuen Änderungszeitpunkt und eine positive Größe hat. Die Prüfung wartet bis zu zwölf Sekunden auf die Sensoren. Bei einem behandelten Kamerafehler, unverändertem Zeitstempel oder leerer Datei erscheint **Foto prüfen**. Nach fünf Sekunden leert die Automation die Meldung.

Bei einem Fehler kann die Kamera der lokalen Datei weiterhin das vorherige Bild zeigen. Prüfe den Zeitstempel und bei Bedarf den Ablauf der Automation. Auch eine neu geschriebene Datei kann ein von der Kamera zwischengespeichertes Bild enthalten. Kontrolliere das Foto vor einer manuellen Inventur. Ein Neustart oder das Neuladen der Automation während einer Aufnahme kann die Statusanzeige unterbrechen. In diesem Fall kannst du den Texthelfer leeren und die Tür erneut öffnen und schließen.
