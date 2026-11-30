# Overdracht Chemisch Rekenlab

## Doelgroep en werkwijze

NaSk2, vmbo-TL/GL, klas 3–4. De leerling leert eerst vaststellen welke stof, grootheid en eenheid worden gevraagd. Bij reactiemassa's en percentages gebruikt het lab de tabel van JT met de gegeven verhouding, de kolom via 1 en de kolom voor de werkelijke hoeveelheid. Deel in elke rij door hetzelfde getal en vermenigvuldig daarna in elke rij met hetzelfde getal. De vraag blijft boven de uitwerking en tijdens Oefenen staat de oorspronkelijke tekst in een plakkende balk op het werkblad. Op smalle schermen loopt het volledige beeld mee met de pagina om ruimte voor invoer te houden.

| Onderdeel | Wat de leerling doet |
| --- | --- |
| Molecuulmassa en formulemassa | Atomen tellen, atoommassa's vinden en de massa in u optellen. Een enkel elementsymbool in een reactievergelijking gebruikt de atoommassa. |
| Massaverhouding | De massa per deeltje vermenigvuldigen met de coëfficiënt uit de vergelijking. De verhouding geeft aan in welke verhouding de massa's reageren. |
| Verhoudingstabel | Vanuit één bekende massa een beginstof of product berekenen via de kolom met 1. |
| Overmaat en ondermaat | Nodig vergelijken met aanwezig. Met de beperkende beginstof verder rekenen naar een product of een restmassa. Bij precies passende hoeveelheden reageren beide beginstoffen helemaal. |
| Massapercentage | Massa van deel of geheel, of het percentage berekenen. |
| Volumepercentage | Volume van deel of geheel, of het percentage berekenen. |
| Welke aanpak? | Zonder rekenen de vraag herkennen, nodige en overbodige gegevens onderscheiden, methode kiezen en eerste stap bepalen. |
| Alles door elkaar | De zes onderdelen met berekeningen door elkaar oefenen. |

**Vrij proberen** opent standaard. De leerling kan direct een reactie, massa of mengsel kiezen, de waarden veranderen en de stappen afspelen. **Uitleg** heeft uitgewerkte voorbeelden met handmatig bladeren, afspelen, pauzeren en herstarten. **Oefenen** heeft zes vragen per ronde, waarvan vijf foutloos voor beheersing. Twee foutloze vragen geven Minder hulp. Drie volgende foutloze vragen geven Zelfstandig. Een vraag met fout of voorgedane oplossing geeft bij de volgende vraag meer hulp als dat mogelijk is. Een gevraagde hint telt afzonderlijk en wijzigt de hulpstand niet. Het lab bewaart afgeronde voortgang en vrije instellingen lokaal. Tijdens het wisselen van werkvorm blijven de actieve vraag, invoer, geopende hints en feedback in de sessie staan.

## Bestanden en gegevens

- `site/scheikunde/chemisch-rekenlab/index.html` is de bron van de pagina. `kern.js` bevat generatie, afleiding, tabelfasen en antwoordcontrole zonder DOM. Er is voor dit lab geen bouwstap.
- `site/gedeeld/chemiegegevens.js` bevat de feitelijke gegevens. Het elementsymbool en de formule zijn ID's voor element en stof. Elke basisreactie heeft een vast ID en een lijst met coëfficiënten en formules per kant. Massalab gebruikt atoommassa's, atoomnummers, namen en vergelijkingen. Reactielab gebruikt namen en vergelijkingen. Beide gebruiken de bestaande selectie en volgorde uit de gedeelde bron. Werkbladregels behouden nummering en fasecodes. Waar de vergelijking en volgorde overeenkomen, verwijst een werkblad naar het basis-ID.
- De 26 Massalab-atoommassa's en alle 106 vergelijkingen van Massalab en Reactielab zijn vergeleken met main vóór de migratie. Twee contexten zijn verduidelijkt. De vorming van ijzer(III)oxide heet geen roesten en bij natrium met zuurstof is het bedoelde product in het model benoemd. De labs bepalen zelf welke opgaven, weergave en beoordeling passen. Meetlab heeft een veel grotere eigen elementenset voor stofeigenschappen en periodieke trends. Daar is de bronuitvoer ongemoeid gelaten.
- Canoniek rekent het vmbo-model met de bestaande waarden op één decimaal uit Binas vmbo-KGT tabel 33. Tabel 34 helpt het element vinden. Het lab tekent zelf het periodiek systeem met symbolen. Bij de opzoekstap kan de leerling de atoommassa per element zichtbaar maken. In Uitleg komt het bijbehorende kaartje uit het systeem.
- Eindantwoorden behouden tijdens de berekening hun precisie en worden getoond met één decimaal vanaf 10, twee decimalen onder 10 en drie onder 1. Vrij proberen toont een positief resultaat onder 0,001 met vier decimalen. De nakijkmarge is een halve eenheid in de laatste getoonde decimaal. Bij massa's uit reactieverhoudingen accepteert de kern ook het resultaat uit de opgenomen waarden op twee decimalen. De leerling kan komma of punt typen, met of zonder de gevraagde eenheid. Een andere eenheid geeft eigen feedback.
- Vragen variëren in reactie, stofpaar, rekenrichting, eenheid, mengsel en getallen. Bij overmaat liggen gegenereerde hoeveelheden bewust ruim van de verhouding waarbij beide stoffen opgaan. Een feedbackpatroon geeft een mogelijke oorzaak, zoals een vergeten coëfficiënt of rekenen met de stof in overmaat, en verwijst waar mogelijk naar de bijbehorende stap.
- De gegevens en precisieregels zijn geschikt voor deze vmbo-route. Een toekomstige havo/vwo-route kan stofhoeveelheid en molmassa toevoegen met eigen opgaven, referentiewaarden en afronding. Die route zit buiten deze versie.

## Oefentoetsen en leerstrategieën

`site/leren/labs.js` verwijst naar de zeven leerdoelen uit de Toetslab-bank **Chemisch rekenen**. De bank bevat 28 vragen. Het achtste onderdeel is een mix en heeft geen afzonderlijk leerdoel. De links openen het bijpassende onderdeel in Oefenen of het bijpassende voorbeeld in Uitleg. De bron staat in `bronnen/toetslab/src/banken/chemisch-rekenen.vragen.js`. Bouw met `python3 bronnen/toetslab/build.py` en neem de gewijzigde uitvoer uit `bronnen/toetslab/out/site/toetslab/` over in de site.

## Controles

- `node --test bronnen/tests/chemisch-rekenlab.test.mjs bronnen/toetslab/tests/{chemisch-rekenen,massalab,reactielab}.cjs`
- `python3 bronnen/toetslab/build.py --check`
- `python3 tools/controleer.py`
- Start `python3 -m http.server 8766 --directory site` en draai `node bronnen/tests/chemisch-rekenlab-browser.cjs` met Playwright geïnstalleerd. Opties zijn `WEBKIT=1`, `CHROMIUM_PATH` en `SCHERMAFBEELDINGEN`.
- De browserproef doorloopt de drie werkvormen, acht onderdelen, de overgangen tussen hulpstanden, opgeslagen voortgang, de oefentoets en Zo leer je dit. De datamigratie is in Massalab en Reactielab getoetst met bestaande massa-uitkomsten, balansen en bediening. De aansluiting van het periodiek systeem, toetsenbordfocus, zichtbare vraagtekst en tabelcellen zijn op desktop en mobiel gecontroleerd.

De browserproeven gebruiken gesimuleerde schermmaten en touchinvoer. Het native schermtoetsenbord en een schermlezer op echte apparaten zijn niet beproefd. Er is nog geen praktijktest met leerlingen vastgelegd. Daarmee past het label Bèta.

| Browser | Venster | Resultaat |
| --- | --- | --- |
| Chromium | 1440 × 900, 768 × 1024, 390 × 844, 360 × 800 | Alle werkvormen en onderdelen doorlopen. Geen horizontale overflow in pagina of tabelcellen, JavaScript-fouten of mislukte netwerkverzoeken. |
| WebKit | 390 × 844 | Dezelfde gebruikersroutes, inclusief hulpstanden, opgeslagen voortgang en gerichte controles voor Massalab en Reactielab. |
| Chromium, aanvullende controle | 720 × 450 | Reflow bij 200% CSS-zoom. Een axe-steekproef in Vrij proberen, Uitleg met tabel en Oefenen gaf geen overtredingen op de geselecteerde WCAG A/AA-regels. |
