# Hinweise für Claude

## KI-Kosten: Prompt-Caching ist Pflicht (Maßnahme des Inhabers, 15.12.2026)
Gilt für jeden Aufruf einer bezahlten KI (Claude, ChatGPT, Gemini), in jedem Repo und jedem Thread:
- **Erst lokal, dann bezahlt.** Was die lokale KI kann, geht an die lokale KI. Ziel: künftig alle KI-Aufrufe über die
  zentrale KI-Weiche (eine Schnittstelle mit Caching, Kostenzählung und Anbieterwahl), keine eigenen Direktaufrufe mehr.
- **Fester Teil zuerst, unverändert.** Werkzeuge, System-Anweisung, Beispiele und Antwortschema stehen vorne und ändern
  sich zwischen Aufrufen nicht um ein Zeichen. Keine Uhrzeit, keine Zufallswerte, kein unsortiertes JSON darin.
  Wechselndes (Daten, Schlagzeilen, Frage) kommt danach.
- **Merkpunkt setzen.** Claude: `cache_control: {"type": "ephemeral"}` an den letzten festen Block (meist den
  System-Block). Kein automatisches Caching am Ende einer Anfrage, deren Schluss sich jedes Mal ändert (kostet nur
  Aufschlag). OpenAI/Gemini: festen Teil vorne halten (OpenAI cached das selbst), bei Gemini Kontext-Cache nutzen.
- **Ein Modell je Aufgabe.** Gemerktes gilt nur für genau dieses Modell; wechselnde Modelle verlieren den Cache.
- **Kosten richtig zählen.** `cache_read_input_tokens` (Claude: 0,1-fach, Opus/Sonnet 5.5: 0,05-fach Eingabepreis) und
  `cache_creation_input_tokens` (1,25-fach) mitrechnen, sonst stimmen Kostenbremsen und Anzeigen nicht.
- **Prüfen.** Bei wiederholten Aufrufen muss `usage.cache_read_input_tokens` über 0 liegen. Merkdauer 5 Minuten
  (1 Stunde kostet doppeltes Schreiben und lohnt erst ab 3 Treffern pro Stunde), Mindestlänge 512 Token (5.5-Modelle).
