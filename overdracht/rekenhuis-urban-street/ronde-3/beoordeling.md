# Urban & Street — beoordeling ronde 3

Werkbranch: `feature/rekenhuis-urban-ronde3-20261105`, vanaf de gemergede ronde 2 (#347, `a73059c`). Main `0df19ab` opnieuw gecontroleerd en opgenomen: alleen Weerlab, geen Rekenhuis-overlap. Uitsluitend via `?urbanproef=1`. De complete voorbeeldkamer opent met `?urbanproef=1&urbanvoorbeeld=1` en heeft aparte opslag. Geen productiepublicatie.

Ontwerp, prijzen, lagen, plaatsingskeuzes en opslagafscherming: [ontwerp.md](ontwerp.md). Drie nieuwe artikelen: `urban-skateboard`, `urban-sport-poster`, `urban-floor-lamp`. De zes eerdere Urban-artikelen behouden ID, prijs, voetafdruk en laag. Geen extra decoraties toegevoegd; de negen artikelen vormen samen de gevraagde basisinrichting.

## Beelden en vergelijking

Alle beelden zijn directe Chromium 129-screenshots via Playwright, DPR 1, touch ingeschakeld, viewporthoogte 1000. Geen beeldbewerking. Geen leerlinggegevens; de tests gebruiken nieuwe lokale testspellen en reguliere modelbeloningen. De proefkamer bevat negen afzonderlijk gekochte/plaatsbare objecten, geen samengevoegd kamerbeeld.

| Breedte | Ronde 2 | Ronde 3: volledige voorbeeldkamer | Ronde 3: pagina en bediening |
|---|---|---|---|
| 390 | [kamer](../ronde-2/390-materialen.png) | [kamer](390-voorbeeld-materialen.png) | [pagina](390-voorbeeld.png) |
| 768 | [kamer](../ronde-2/768-materialen.png) | [kamer](768-voorbeeld-materialen.png) | [pagina](768-voorbeeld.png) |
| 1280 | [kamer](../ronde-2/1280-materialen.png) | [kamer](1280-voorbeeld-materialen.png) | [pagina](1280-voorbeeld.png) |

De 73 PNG's bevatten daarnaast winkel, eigen gekochte inrichting, vergelijking zonder proefschil, alle nieuwe objecten in hun toegestane rotaties op drie breedtes, en alle negen objecten in hun toegestane rotaties op 1280 px. Naamgeving: `{breedte}-urban-{skateboard,sport-poster,floor-lamp}-{rotatie}.png`. Wanddecoratie ondersteunt rotatie 0 en 3; de twee achteraanzichten zijn alleen als SVG beschikbaar, conform het bestaande systeem. [Assetkaart met vier SVG-aanzichten](assetkaart.png), [bijbehorende HTML](aanzichten.html). Het skateboard is voor inspectie in zijn kaart vergroot; de spelasset en voetafdruk zijn gelijk gebleven.

Referenties: de [goedgekeurde concept-JPG](../../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg), de [Urban-referentiekaart](../../../bronnen/rekenhuis/visueel/urban-street-referentiekaart.svg) en de eerdere Urban-beelden in `../screenshots/`.

| Criterium | Beoordeling |
|---|---|
| Isometrie | Dezelfde 80×40-projectie en ankers. Bed, stoel, kleed en skateboard draaien mee. De ronde lamp is grotendeels rotatiesymmetrisch. Poster volgt uitsluitend de twee ondersteunde achterwanden. |
| Materialen | Vijf baksteentinten/slijtage, rustig betonpatroon/gietnaden, dieper raam, houtnerf/knopen, stofnaden en stalen randlicht. Meer onderscheid dan ronde 2. |
| Kleur | Warm baksteen/hout, neutraal beton/staal en petrol; oker/koraal beperkt tot poster/skateprint. Geen RGB- of neonregie. |
| Licht | Subtiel raamlicht onder meubels; alleen als er werkelijk een raam is. De lamp gebruikt de bestaande aan/uit-, warm-up-, pauze- en reduced-motiontechniek. |
| Meubels en plaatsing | Alle negen afzonderlijk herkenbaar. Bed tegen de wand, werkplek links, kast rechtsachter, bank vooraan. Kleed onder meubels; skateboard blokkeert een eigen tegel. De poster is na review verschoven om de bal vrij van de kast te houden. Alle plaatsingen passen volgens de modelregels. |
| Mobiel | Geen horizontale paginaoverloop. Aankopen en inrichten werken met echte klikken/touch; de inventaris biedt ruime alternatieve selectieknoppen voor kleine decoraties. Lange bedieningspagina blijft scrollbaar. |
| Samenhang | Negen onderscheiden producten vormen een industriële jongerenkamer; het is geen kopie van de Gaming-collectie. |

**Kritisch oordeel:** deze ronde is merkbaar rijker en vollediger dan ronde 2, maar blijft eenvoudige vectorillustratie. Het schilderachtige materiaalgevoel, zachte volumeschaduwen en de detaillering van het goedgekeurde concept zijn niet volledig bereikt. De belangrijkste vlakheid is aangepakt zonder een zware render- of animatiearchitectuur. Meer vormvariatie en verfijnde contactschaduwen blijven werk voor een volgende ronde; geen claim van gelijkwaardige conceptkwaliteit.

## Rendermeting

Dezelfde zes meubels en dezelfde scène-instellingen, eerst uit de officiële ronde-2-merge `a73059c`, daarna uit ronde 3, op dezelfde lokale Chromium-installatie. Per breedte drie series van dertig renders, na drie opwarmrenders; onderstaande tijden zijn medianen in milliseconden. De tijdelijke baseline bevatte aanvankelijk niet de gedeelde navigatiebestanden; die incomplete poging is verworpen en het archief is aangevuld vóór de definitieve meting.

| Breedte | Ronde 2, 6 meubels | Ronde 3, 6 meubels | Ronde 3, voorbeeld met 9 |
|---|---:|---:|---:|
| 390 | 181 | 182 | 161 |
| 768 | 150 | 167 | 241 |
| 1280 | 166 | 147 | 177 |

Geen aanwijzing voor een relevante rendervertraging in deze gecontroleerde proef. De meting gaat over DOM/scene-opbouw, niet over echte mobiele hardware, batterijgebruik of een gegarandeerde framesnelheid. De aanvullende console-/bronnenaudit is op drie breedtes schoon.

## Technische acceptatie

- Elf gerichte Urban-tests geslaagd: generatorreproductie, catalogus, prijzen, lagen, vier SVG's, plaatsing/rotaties, oude saves, saldo, export/import, aparte voorbeeldopslag en daglicht uitsluitend bij een echt raam.
- Interactieve proef: 390 en 768 px geslaagd; 1280 px na correctie van de opstart-wachtvoorwaarde opnieuw volledig geslaagd. Negen aankopen, 34 toegestane rotaties per breedte, plaatsen/verplaatsen/opbergen, aan/uit met herladen, echte bestandsdownload/import, afscherming zonder parameter en Cozy/Gaming-voorbeelden.
- Voorbeeldspel: op alle breedtes aanraken/draaien/opbergen, extra kopen en plaatsen, herladen en terugkeer; gewone save vóór/na **bytegelijk**. De modeltest laat beschadigde proefopslag en de gewone opslag intact.
- Alle 36 SVG's plus manifest komen exact uit `generate-urban.mjs --check`. Geen ontbrekende assets, externe bronverwijzingen of scripts in de SVG's.
- Browserbouw: 43 Rekenhuis- en 75 Rekenlab-modules in orde. Websitecontrole: geen fouten, bestaande Meetlab-leerhulpwaarschuwing buiten scope.

De eerste posterproef probeerde van wand te wisselen buiten de hoek; het testscript is aangepast aan de bestaande plaatsingsregels. Een latere eerste demo-opslag veroorzaakte een timingfout in de browserproef; die wacht nu op de werkelijke opgeslagen state én gerenderde kamer. Geen time-outs verhoogd. Tijdens de codecontrole is het raamlicht alsnog gekoppeld aan de werkelijk aanwezige raamopening; daarvoor is een extra regressietest toegevoegd.

De volledige modelsuite en algemene/koppelingsbrowsers worden nog afgerond. GitHub Actions en mergecontrole volgen; dit document verklaart nog geen merge. Safari/Firefox, schermlezer en echte telefoons zijn niet getest.
