---
# Vorlage für einen Abend in der CAMALEO ArtLounge.
# Dateien mit Unterstrich am Anfang werden nicht veröffentlicht.
#
# So legst du einen Termin an:
#   1. Diese Datei kopieren, z. B. nach 2027-01-15-wunschdieb-lesung.md (ohne Unterstrich)
#   2. Felder ausfüllen, draft auf false lassen
#   3. Committen – der Termin erscheint auf /artlounge und auf der Startseite.
#      Nach dem Datum wandert er automatisch in den Rückblick (beim nächsten Build).
#
# Felder:
#   title        Titel des Abends
#   datum        Datum im Format JJJJ-MM-TT
#   uhrzeit      optional, z. B. "19:30"
#   art          Konzert | Lesung | Ausstellung | Gespräch | Abend
#   description  ein bis zwei Sätze für die Programmliste
#   mitwirkende  optional, z. B. "Thomas Peter Küper (Flügel)"
#   bild         optional, Bild nur für diesen Abend, z. B. "../../assets/artlounge/2027-01-15.jpg"
#   bildAlt      kurze Bildbeschreibung, wenn ein Bild gesetzt ist
#   anmeldung    true = Hinweis „Anmeldung per Mail“ wird angezeigt
#   draft        true = noch nicht veröffentlichen
title: "Titel des Abends"
datum: 2027-01-15
uhrzeit: "19:30"
art: Lesung
description: "Ein bis zwei Sätze, worum es an diesem Abend geht."
mitwirkende: "Thomas Peter Küper"
anmeldung: true
draft: true
---

Optionaler längerer Text zum Abend (wird derzeit nicht angezeigt, bleibt aber als Notiz erhalten).
