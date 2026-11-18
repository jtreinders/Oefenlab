# Privacycontrole — eerste broncodebevindingen

Datum: 18 november 2026. Bron: actuele `main` van `jtreinders/Oefenlab`.

## Onderzochte bestanden

Voor deze **gerichte steekproef** zijn vijf bestanden rechtstreeks uit GitHub gelezen:

| Bestand | Statische treffers | Betekenis |
| --- | --- | --- |
| `site/index.html` | 2 absolute URL's | Dit zijn URL-teksten in de bron; de scan bewijst niet dat ze als netwerkverzoek worden geladen. |
| `site/homepage.js` | 1 `fetch(` | Haalt op het live domein `versie.json` op; verzoek is relatief en gericht op dezelfde website. |
| `site/disclaimer.html` | Geen van de onderzochte API-patronen | Bewijst niets over via andere bestanden geladen scripts of hostinglogs. |
| `site/wiskunde/rekenhuis/browser/app.js` | 1 `localStorage` | Probeert browseropslag te openen; inhoud en levensduur moeten afzonderlijk worden beoordeeld. |
| `site/wiskunde/rekenhuis/browser/ontvangst.js` | 1 `localStorage` | Verwerkt een rekenresultaat via browseropslag. |

**Reikwijdte:** alleen deze vijf bestanden, met trefwoorden voor localStorage, sessionStorage, IndexedDB, document.cookie, fetch, XMLHttpRequest en absolute URL's. Dit is geen volledige site-audit en geen uitspraak over cookies of externe diensten tijdens gebruik.

## Voorlopige conclusie

De huidige privacytekst in `site/disclaimer.html` is terecht voorzichtig: browseropslag komt aantoonbaar voor in Rekenhuis. Er is geen basis om te claimen dat de site niets opslaat of dat er geen externe gegevensverwerking plaatsvindt.

## Nog vereist voor issue #99

1. Draai `python3 controles/privacy/inventariseer.py > privacy-inventaris.json` op een volledige actuele checkout van `main`; beoordeel per treffer of het uitvoerbare code, documentatie of een commentaarregel is.
2. Test in een browser met een schoon profiel: homepage, Rekenlab, Rekenhuis, Toetslab en representatieve andere labs. Leg cookies, localStorage, sessionStorage, IndexedDB, serviceworkers en netwerkverzoeken vast vóór en na interacties.
3. Controleer de werkelijke hostingconfiguratie en retentie van access- en errorlogs; dit is niet vanuit repositorycode vast te stellen.
4. Pas pas daarna de privacyverklaring aan en voer de mobiele footercontrole uit.
5. Geen live publicatie of wijzigingen aan toegangsbeveiliging zonder expliciete opdracht.
