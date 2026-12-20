# Datierung der Texte

Redaktionelle Vorgabe von Thomas Peter Küper, 20.12.2026: Jeder Text trägt im Kopf Entstehungsdatum und letzte inhaltliche Überarbeitung, optional Fassung. Erstfassung bleibt unverändert. Keine Datumsänderung bei Layout, Navigation oder Typografie.

## Neue Texte / echte Überarbeitungen

Markdown-Frontmatter: `createdDate: "YYYY-MM-DD"`, `revisedDate: "YYYY-MM-DD"`, optional `version: "0.1"`. Bei Erstdokumentation dürfen beide Daten identisch sein; bei inhaltlicher Änderung nur revisedDate und ggf. version aktualisieren. Falls nur Jahr/Monat nachgewiesen sind, diese Genauigkeit beibehalten. Bei eigenständigen Astro-Seiten können dieselben Props am TextDates-Element gesetzt werden.

## Historische Daten (Bestandsaufnahme 20.12.2026)

src/data/text-dates.json basiert auf der Git-Commit-Historie je Dateipfad (Autorzeit in Europe/Berlin; main beim Audit bcdf2aec99b53f4b9ce25302a05ac16cfc20ef05). Das erste Auftreten im Repository ist kein Nachweis des exakten Entstehungsdatums. Bisherige date-Angaben werden ausdrücklich als vorhandene Datierung wiedergegeben. Der letzte nicht offenkundig rein typografische/navigationsbezogene Commit ist ein dokumentierter Dateistand, keine automatisch bewiesene Überarbeitung. revisionVerified bedeutet, dass der Commit-Betreff eine konkrete textliche Änderung nennt; bei unspezifischen Betreffs bleibt die letzte Überarbeitung unbestätigt. Quellen sind verlinkt; ältere Manuskripte, umbenannte Dateien und Originalfassungen außerhalb dieses Repos können ältere Daten ergeben.

Buchseiten: Datierung des Webtexts, nicht des Manuskripts. Archivierte Fassungen unter philosophie/versionen bleiben unverändert. Entwürfe behalten ihren Status. Sonstige Projekt-/Landingpages und eingebettete Texte außerhalb dieser Routen sind gesondert zu prüfen.

Die historischen Daten werden nicht beim Build aus Git berechnet. Das verhindert neue Datumsangaben durch Deployments, Layoutänderungen oder flache Klone. Bei bestätigten historischen Angaben explizite Felder/Props ergänzen. Keine Daten erfinden.
