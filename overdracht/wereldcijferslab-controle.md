# Wereldcijferslab 1.0 — controlerapport

## Uitgevoerde controles

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | Geen fouten. De bestaande waarschuwing over de pauzeknop van Stereolab staat los van deze wijziging. |
| Wereldcijferslab, Node | 31 tests geslaagd. Alle 22 indicatoren, eenheden, bronmetadata, grote waarden, ontbrekende waarden, vergelijkbaarheid, grafiekselecties, UTC-interpolatie, schrikkeljaren en jaargrenzen. |
| Updater, Python | 5 tests geslaagd. Verwerpt ongeldige reeksen en grote revisies. Behoudt het vorige bestand bij een mislukte import of schrijfactie. |
| Live broncontrole met `bijwerken.py --check` | Alle geautomatiseerde bronnen bereikbaar. De gecontroleerde bronwaarden kwamen overeen met de momentopname. |
| Bevolkingslab, bestaande Node-suite | 13 regressietests geslaagd. |
| Beeldcatalogus | Geen fouten. Catalogustegel is 480 × 240 px en verwijst naar dezelfde route als de sitemap en canonical. |
| Chromium 156 en WebKit 27.2 | Geslaagd op 390, 768, 1024, 1280 en 1920 px. Geen horizontale overloop, consolefouten, ontbrekende normale requests of externe appverzoeken. |
| Toegankelijkheid en bediening | Axe vond in beide browsers geen overtredingen in Vrij proberen, Oefenen en Uitleg. Tests controleren toetsenbord, aanraakbediening, focus, bronlinks, tabbladen, grafieken en tabellen. |
| Gebruiksroutes | Alle 22 panelen openen. De vergelijking toont gedeelde jaren. De oefeningen bewaren invoer en voortgang. De app werkt bij geweigerde opslag en herstelt na opnieuw laden bij een ontbrekende bronmomentopname. |
| Klok en simulatie | Pauzeren, hervatten, minder beweging, terugkeer na een verborgen tabblad en jaarovergang slagen in beide browsers. De Bevolkingslab-link opent Vrij proberen met een fictief scenario. |

De browsercontrole gebruikt Playwright en axe. Start lokaal `python3 -m http.server 8765 --bind 127.0.0.1 --directory site`. Draai daarna `node bronnen/wereldcijferslab/tests/browser.cjs` met Playwright en `@axe-core/playwright` beschikbaar voor Node, en met Chromium en WebKit geïnstalleerd. Een andere server kan via `WERELDCIJFERS_BASE`. Gebruik `WERELDCIJFERS_BEELDEN` voor uitvoer van schermafbeeldingen.

## Vakinhoudelijke controle

- Voorraad, stroom, percentage en uitgavenaandeel staan met hun eenheid en meetperiode bij de teller. Uitgaven zijn vergelijkbaar als percentage van het bbp. Bedragen in verschillende valuta of prijsjaren behoren niet tot de vergelijking.
- De CO₂-reeks gaat over uitstoot. De NASA-berekening zet vermogen en verstreken tijd om in energie. Hernieuwbaar aandeel heeft finaal verbruik als noemer. De verbruiksreeks gebruikt primaire energie. Er worden geen voorspelde uitputtingsdata voor fossiele voorraden getoond.
- EU-27 gebruikt de 27 lidstaten. Cijfers voor geografisch Europa en een EU-plus-VK-serie zijn uitgesloten van EU-27. Tellingen worden alleen opgeteld bij gelijke definities en volledige landendekking. Ondervoedingspercentages onder de publicatiegrens worden niet omgerekend naar een exact aantal.
- De teller meldt een rekenmodel. Gegevens in de grafiek komen uit gedateerde bronnen. De fictieve jaarbalans en het Bevolkingslab-scenario staan duidelijk in de onderwijswerkvorm.
- Er is geen praktijktest met een klas, schermlezer of fysiek digibord uitgevoerd. De screenshots gebruiken de momentopname van 20 november 2026 en een vaste rekenklok.

## Desktop

![Wereldcijferslab op 1280 px met gebiedskeuze, Nederlandse bevolkingsstand, historische grafiek en tellers](../bronnen/wereldcijferslab/controlebeelden/desktop.jpg)

## Mobiel

![Wereldcijferslab op 390 px met EU-27 geselecteerd, bevolkingsgrafiek en categorieknoppen](../bronnen/wereldcijferslab/controlebeelden/mobiel.jpg)
