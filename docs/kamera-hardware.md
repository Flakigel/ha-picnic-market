# Ein Fach im Blick

Die Kamera fotografiert den Inhalt, wenn die Hände aus dem Bild sind. Das macht das Vorzeigen einzelner Artikel überflüssig. Die Aufnahme sagt nichts Sicheres über verdeckte Packungen, Füllstände oder andere Fächer aus.

## Einbau und Aufnahme

- Mit einem gut einsehbaren Fach anfangen. Die Kamera vorne mittig unter der festen Vorderkante des darüberliegenden Bodens auf das Fach darunter richten. Mit etwa 22° Neigung nach hinten unten beginnen und den Winkel bei geschlossener Tür mit einer Probeaufnahme prüfen. Vorderste Reihe, Ecken und Rückwand mit Testpackungen kontrollieren. Weder Türfächer noch Schubladen verdecken. Eine Kamera in der Tür ändert beim Öffnen den Blickwinkel.
- Nur feuchtigkeitsgeschützte und für den Einsatz geeignete Elektronik im Innenraum verwenden. Die Halterung allein schützt nicht vor Kondenswasser. Keine Gehäusewand anbohren, keine Leitung durch die Türdichtung klemmen. Nur einen vom Gerätehersteller vorgesehenen Leitungsweg nutzen. Andernfalls den Aufbau zunächst außerhalb des Geräts testen.
- Die äußere WS2812 ist eine Statusanzeige. Bei geschlossener Tür ist für die Aufnahme eine eigene, indirekte weiße Beleuchtung nötig, wenn das Kühlschranklicht ausgeht. Seitlich versetztes, weiches Licht reduziert Reflexe auf Verpackungen. Den Einbau erst nach einem erfolgreichen Test auf dem Tisch planen.
- Die genaue Platinenrevision, die Belegung der Kamera, freie GPIOs und die Flash- und PSRAM-Variante am Aufdruck oder Schaltplan prüfen. Der Sensortyp OV5640 legt die Pins des Boards nicht fest. Keine unbestätigten Pins für Kamera, Speicher, Display oder Licht verwenden.

Für eine bereits funktionierende ESPHome-Kamera mit OV5640 und PSRAM sind dies Startwerte für den vorhandenen Abschnitt `esp32_camera`. Die vorhandenen Board- und Kamerapins bleiben erhalten. `fachlicht` steht für einen passend angesteuerten, separat eingerichteten Schaltausgang mit sicherem Aus-Zustand. Eine Leuchte mit eigenem Treiber verwenden und das Licht separat absichern. Ohne geeigneten Ausgang die beiden Aktionen weglassen und die Beleuchtung anderweitig sicherstellen.

```yaml
# Ergänzungen zu esp32_camera
resolution: 1600x1200
jpeg_quality: 12
idle_framerate: 0 fps
capture_delay: 800ms
on_capture_start:
  - output.turn_on: fachlicht
on_capture_end:
  - output.turn_off: fachlicht
```

Die Verzögerung ist ein Testwert. Bei Reflexen, Farbstich oder einem dunklen ersten Bild Lichtposition und Verzögerung prüfen. Die Aufnahmeaktionen sind für Einzelbilder vorgesehen. Ein paralleler Live-Stream kann sie umgehen. Die ESP32-Kamera daher nicht als laufenden Stream auf dem Dashboard öffnen. Die Karte kann stattdessen die letzte Datei der [Tür-Automation](kamera-automation.md) verwenden. Die Kamera muss bei geschlossener Tür stabil mit Home Assistant verbunden bleiben.

## OLED und Statuspunkt außen

Beispiel für ein SSD1306-I²C-Display mit 128 × 64 Pixeln und einem WS2812-Pixel. Das [ESPHome-Paket](kamera-status.yaml) importiert den Status des Texthelfers der Tür-Automation über die native API. Es kann auf demselben ESP32-S3 mit genügend freien Anschlüssen und einem geeigneten Leitungsweg laufen oder auf einem eigenen ESP32 außerhalb. Für die Statusanzeige ist kein Kamerazugriff erforderlich.

| Anzeige | Bedeutung |
| --- | --- |
| Blau · Foto läuft | Home Assistant hat den Aufnahmevorgang begonnen. |
| Grün · Foto bereit | Nach Beginn wurde eine neue, nicht leere Datei registriert. Die Erkennung und die Bildqualität sind damit noch offen. |
| Rot · Foto prüfen | Aufnahme fehlgeschlagen oder neue Datei nicht verifiziert. |
| Dunkel | Keine aktuelle Meldung. Das ist kein Verbindungsnachweis. |

Die Anzeige erlischt nach fünf Sekunden. Bleibt „Foto läuft“ wegen einer unterbrochenen Verbindung stehen, schaltet sich die Anzeige nach 25 Sekunden ab. Grün setzt eine vorausgegangene blaue Anzeige voraus. Manuell in der Karte abgerufene Live-Bilder durchlaufen diese Tür-Automation nicht.

Das Beispiel ist eine Vorlage und keine vollständige Firmware. Neben die vorhandene ESPHome-Konfiguration kopieren und die Platzhalter ersetzen. Die vorhandenen Abschnitte `packages` und `substitutions` gegebenenfalls erweitern.

```yaml
substitutions:
  foto_sda: GPIO_SDA_PRUEFEN
  foto_scl: GPIO_SCL_PRUEFEN
  foto_din: GPIO_LED_PRUEFEN
  foto_helfer: input_text.kuehlschrankfoto
packages:
  statusanzeige: !include kamera-status.yaml
```

1. Freien I²C-Bus mit den zwei bestätigten Pins bereitstellen. Bei einem vorhandenen geeigneten Bus dessen ID beim Display eintragen und die zusätzliche Busdefinition entfernen. I²C-Pegel und Adresse des Displays prüfen, im Beispiel 3,3 V Logik und 0x3C. Für Roboto ist beim ersten Kompilieren ein Font-Download nötig. Alternativ lokal vorhandene Schriftdatei angeben.
2. Versorgung und Datenrichtung des Pixelmoduls prüfen. Bei einer 5-V-WS2812 mit 3,3-V-ESP32 einen geeigneten Pegelwandler wie 74AHCT125 am Dateneingang und eine gemeinsame Masse vorsehen. Keine 5 V an ESP32-GPIOs anlegen. Den Eingang DIN des Pixels verwenden. Die Reihenfolge GRB nach einem Farbtest gegebenenfalls anpassen.
3. Das Beispiel verwendet die aktuelle ESPHome-Syntax `channel_colors`. Vor dem Flashen mit der installierten ESPHome-Version die gesamte Konfiguration validieren und kompilieren. Auf dem Tisch die Helferwerte „Foto läuft“, „Foto bereit“, leer sowie „Foto läuft“, „Foto prüfen“, leer durchspielen. Danach mit abgeschalteter Kamera eine Aufnahme testen. Es darf keine neue grüne Anzeige erscheinen.

## Bestand

Den Namen des sichtbaren Fachs antippen, das letzte Bild prüfen und die Analyse bei Bedarf anfordern. Die Vorschläge nennen absolute Mengen. Übernimm nur die Artikel, bei denen alle Packungen sichtbar sind. Den Ersetzen-Schalter bei diesem Aufbau ausgeschaltet lassen. Für einzelne Entnahmen ist auch ein Wisch nach rechts auf dem Artikel möglich. Eine spätere Erweiterung könnte Veränderungen zwischen zwei vergleichbaren Aufnahmen sammeln und einmal täglich zur Prüfung vorlegen. Ein verdeckter Artikel ist kein Nachweis für eine Entnahme.

## Technische Referenzen

- [Espressif – Kameratreiber und Sensoren](https://github.com/espressif/esp32-camera)
- [ESPHome – Kamera und Einzelbildaktionen](https://esphome.io/components/esp32_camera/)
- [ESPHome – SSD1306](https://esphome.io/components/display/ssd1306/) und [Textsensor für Home Assistant](https://esphome.io/components/text_sensor/homeassistant/)
- [ESPHome – WS2812 mit RMT](https://esphome.io/components/light/esp32_rmt_led_strip/)
- [Adafruit – NeoPixel-Anschluss](https://learn.adafruit.com/adafruit-neopixel-uberguide/best-practices)
