# Verificatie fase 5D

Onderzoeksbasis: main `5956f1498b06d20491337522319618f42c05beba`.
23 oktober 2026. Node en Python zijn uitsluitend onderzoeksgereedschap.

| Controle | Resultaat |
| --- | --- |
| Simulatie met actuele `reward()` | 5120 patronen (5 × 1024), verwachtingsformule voor elk profiel bevestigd |
| Opnieuw genereren en `--check` | Alle tien afgeleide bestanden byte voor byte gelijk |
| Pakketten en uitkomsten | Interieur 90, tuin 195; 120 doel/profiel/scenariocombinaties |
| SVG-bestanden | Beide geldige XML; in Chromium gerenderd en visueel op leesbaarheid bekeken |
| `python3 tools/controleer.py` | 85 HTML-bestanden, 37 onderdelen in 9 vakken; alles in orde |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | 33 browsermodules in orde |
| `node bronnen/rekenhuis/tests/model.test.mjs` | 60/60 geslaagd, geen skips of failures |
| `REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5c.cjs` | Geslaagd op 390, 768 en 1280 px: hulp, onvoldoende saldo, plaatsing/draaien/opbergen met toetsenbord, herladen, docentconcept en export; export ook zonder opslag |
| Productie en beschermde bestanden | Geen diff in `site/`, `bronnen/rekenlab/`, `tools/` of `.github/` |
| `git diff --check` | Geslaagd |

De algemene sitebrowsercontrole is geslaagd: **69 pagina’s in orde**, geen
JavaScript-/netwerkfouten. Alleen de twee bekende waarschuwingen uit AGENTS.md:
Schakelingenlab-practicum 567 px en Schakelingenlab 615 px op 390 px schermbreedte.
Geen Rekenhuis-waarschuwingen. Chromium 154.0.8037.57, Node 24.19.0,
Python 3.12.14.
Voor die bestaande Python-proef wordt alleen in het proces `BrowserType.launch`
van het argument `executable_path='/usr/bin/chromium'` voorzien; de repositorytool
blijft ongewijzigd. De lokale sandbox blokkeerde localhost-sockets, daarom zijn
de browserproeven met toegestane ruimere uitvoering gestart. Een eerste
SVG-renderpoging via `file://` werd door browserbeleid geweigerd; renderen van
de ingelezen SVG-inhoud is geslaagd. Geen externe afbeeldingen of scripts nodig.

De modelproef test de bestaande regels, niet de uitvoering van B/C in het spel.
B/C bestaan alleen als onderzoekswaarden. Geen nieuwe test die exacte aantallen
sitekaarten afdwingt, geen workflow of afhankelijkheid toegevoegd. De algemene
siteproef is een regressiecontrole van ongewijzigde productiepagina's.
Geen Rekenlab-generatormatrix opnieuw uitgevoerd: er verandert geen generator.
Geen echte leerlingen, fysieke apparaten of nieuw motivatieonderzoek betrokken.
