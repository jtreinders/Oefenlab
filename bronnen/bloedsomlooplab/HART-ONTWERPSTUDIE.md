# Hartmodel – ontwerpstudie 1 (niet publiceren)

Bestand: `concept-hartdoorsnede.svg`.

## Status
Dit is een **schematische vectorstudie**, geen gevalideerd anatomisch model en geen vervanging van `F.hart`. De bestaande live-site en `site/` blijven ongemoeid.

## Gelaagdheid
SVG-groepen: `bloedvaten`, `hartwand`, `holtes`, `kleppen`, `peesdraden`, `papillairspieren`, `stromingspijlen`, `labels`. Belangrijke onderdelen hebben stabiele ids.

## Kritische anatomische punten voor revisie
- Controleer de precieze ruimtelijke ligging en verbindingen van beide holle aders, longslagader, aorta en longaders. Deze versie geeft hun aansluitingen slechts schematisch weer.
- Zorg voor ondubbelzinnig zichtbare uitmondingen in de correcte boezem/kamer, inclusief echte dieptewerking.
- Vervang de vereenvoudigde klepvlakken door herkenbare tricuspidalis-, mitralis-, pulmonalis- en aortaklep. Peesdraden horen uitsluitend bij de atrioventriculaire kleppen.
- Controleer de doorsnede van het tussenschot en de veel dikkere wand van de linkerkamer.
- Maak onderscheid tussen bloedkleur als didactische codering en de werkelijke kleur van het weefsel.
- Stromingspijlen zijn momenteel nog zonder SVG-marker en moeten in de animatiefase pijlpunten krijgen.
- Het concept bevat nog geen ECG en geen bewegende animatie.

## Integratiecontract
Bestaande `F.hart(opt)`, `opt.hl`, `opt.klik`, `opt.cyclus`, `opt.route`, `data-id`-groepen en reduced-motion gedrag behouden. Pas productiecode pas aan na anatomische review. Bouw daarna tests voor alle aansluitingen en kleptoestanden, toegankelijkheid en animatie.

## Volgende stap
Anatomische beoordeling, correctie van deze vectorbasis en daarna pas een losstaande animatieprototype met één gemeenschappelijke tijdlijn voor ECG en mechanische hartslag.

## Voortgang concept-PR #483
- Een afzonderlijke `hart-preview.html` kan het SVG-model laden en lagen tonen/verbergen.
- `hart-cyclus.js` is de enige bron voor fasen en klepstanden (schematische cyclus van 800 ms).
- De kleppen bestaan uit afzonderlijke bladen die in de preview roteren; dit is uitsluitend een visueel prototype.
- De ECG-cursor en fase-indicator gebruiken dezelfde tijdpositie.
- `test-hartconcept.cjs` bevat structurele controles, 800 tijdstappen en expliciete fasegrenzen.
- `.github/workflows/hartconcept-tests.yml` is toegevoegd; de CI-uitslag moet nog worden vastgesteld.

## Anatomische acceptatiecriteria voor integratie
1. Beide holle aders monden aantoonbaar uit in de rechterboezem, zonder schijnbare aansluiting op de longslagader.
2. De longslagader ontspringt uit de rechterkamer; de aorta uit de linkerkamer; de longaders monden uit in de linkerboezem.
3. Kruisingen van grote vaten hebben een ondubbelzinnige voor-/achtergrondweergave.
4. De linker ventrikelwand is aantoonbaar dikker dan de rechter ventrikelwand; het tussenschot is anatomisch plausibel.
5. Tricuspidalis en mitralis hebben peesdraden en papillaire spieren; de halvemaanvormige kleppen hebben die niet.
6. Klepbladen bewegen zichtbaar in de juiste richting zonder de anatomische aansluiting te verbreken.
7. Bloedstroom en pijlpunten volgen de vier hartkamers, kleppen en vaten in de juiste richting.
8. De ECG-fasen blijven elektrisch correct benoemd en worden niet gelijkgesteld aan de mechanische contractie.
9. Interactieve delen behouden de bestaande `data-id`-contracten, routeoefening en toetsen.
10. Controle in browser op desktop en mobiel, met toetsenbordbediening en `prefers-reduced-motion`.

**Blokkerend:** punten 1–7 zijn nog niet aangetoond; concept niet mergen of publiceren als lesmateriaal.

## Visuele correctieronde — uitstroomkanalen
- `rechterkamer-uitstroom`: blauw kanaal vanuit de rechterkamer richting pulmonalisklep.
- `linkerkamer-uitstroom`: rood kanaal vanuit de linkerkamer richting aortaklep.
- Beide liggen in een afzonderlijke schakelbare laag `uitstroombanen`.
- **Nog niet gevalideerd:** de ruimtelijke projectie van de aortawortel, de kruising van de grote vaten en de exacte oorsprong van beide uitstroomkanalen. Dit is een schematische verbetering, geen medisch geverifieerde anatomische tekening.
- De geautomatiseerde test controleert aanwezigheid en structuur, niet of getekende paden anatomisch aansluiten. Visuele review blijft verplicht.

## Visuele correctieronde — instroomkanalen
- Een afzonderlijke laag `instroombanen` verbindt de getekende bovenste en onderste holle ader zichtbaar met de rechterboezem en de longaders met de linkerboezem.
- Deze laag ligt vóór de hartwand en holtes, zodat de overgangen niet verdwijnen achter het myocard.
- Dit corrigeert de **visuele continuïteit**, maar bewijst nog niet dat de voor-/achterligging en anatomische richting kloppen.
- Bij medische review extra controleren: instroom onderste holle ader aan caudale zijde rechterboezem; aansluiting longaders aan achterzijde linkerboezem; juiste perspectiefwerking.
- Geometrische, browser- en anatomische acceptatie blijven open; geen productie-integratie.

## Controle van route-kanaalkoppelingen
Het anatomiemodel benoemt per bloedstroomroute nu ook het eventuele verbindingskanaal in de SVG. De preview markeert bij een routekeuze zowel begin- en eindonderdeel, de hartklep als het kanaal. Regressietests controleren de vijf koppelingen en de aanwezigheid van de SVG-elementen.

**Beperking:** deze checks bewijzen de semantische koppeling, niet dat de getekende lijnen elkaar werkelijk raken of anatomisch plausibel over elkaar heen liggen. Visuele review blijft noodzakelijk.

## Visuele beoordelingspoort — diepte van vaataansluitingen
De concept-SVG bevat nu vier instroomopeningen (beide holle aders en twee zichtbare longaderopeningen) en twee uitstroomopeningen (longslagader en aorta). Elke opening gebruikt een radiaal kleurverloop met donkere kern en lichte rand. De instroomopeningen en slagaderopeningen zijn onafhankelijk schakelbare lagen in de preview.

**Review vereist voordat de geometrie verder wordt uitgewerkt:**
1. Zijn de openingen zichtbaar als echte holle aansluitingen, of als losse ellipsen die bovenop de tekening liggen?
2. Sluiten beide holle aders overtuigend aan op de rechterboezem, en de longaders op de linkerboezem?
3. Is bij beide uitstroomopeningen duidelijk dat de slagader uit de kamer komt, en zijn de kleppen niet door de opening bedekt?
4. Is de ruimtelijke voor-/achterligging van aorta en longslagader overtuigend?
5. Is de gekozen stijl met lichte schaduw en diepte een geschikte basis, of moet eerst de volledige anatomische vormgeving opnieuw worden opgebouwd?

**Geen anatomische goedkeuring op basis van regressietests.** De huidige SVG is een experimenteel concept en blijft buiten `site/`.

## Feedback op referentiebeelden — revisie vaatopeningen en kleppen
De gebruiker heeft een verfijnd hartmodel en een geannoteerde concepttekening aangeleverd. De eerste ronde met ellipsvormige openingen was te kunstmatig en de atrioventriculaire kleppen waren te groot.

In deze revisie zijn zes uniforme ellipsen vervangen door onregelmatige, afgeronde lumencontouren met een lichte asymmetrische binnenrand en donkere kern. De twee AV-kleppen zijn aanzienlijk kleiner getekend, de peesdraden zijn daarop aangepast en de draaipunten in de preview zijn bijgewerkt. De semilunaire kleppen zijn nog niet inhoudelijk herontworpen.

**Visuele review vereist:** beoordelen of openingen echt als holle vaatmondingen worden gelezen, of de kleppen anatomisch herkenbaar en voldoende klein zijn, en of de achterliggende vaatloop plausibel blijft. Geen automatische anatomische goedkeuring.
