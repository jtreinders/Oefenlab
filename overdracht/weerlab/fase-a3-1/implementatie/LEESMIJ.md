# Weerlab A3.1 — natuurlijk landschap in de proefmodus

**Oplevering 2, 28 oktober 2026.** JT gaf na de conceptoplevering akkoord op het voorstel: A als basis, met bergdetail van B en dieptewerking van C. Geïntegreerd in `?proef=landschap`, uitsluitend op de eigen branch van draft-PR #287. Geen merge of publicatie.

## Bekijken

`python3 -m http.server 8000 --directory site`

- Proef: `http://localhost:8000/aardrijkskunde/weerlab/?proef=landschap`
- Bestaande route: `http://localhost:8000/aardrijkskunde/weerlab/`

![Hoog en vochtig, 1280 px](browser/a31-hoog-vochtig-1280.png)

| Beeld | 1280 px | 768 px | 390 px |
| --- | --- | --- | --- |
| Hoog, vochtig | [scène](browser/a31-hoog-vochtig-1280.png) | [scène](browser/a31-hoog-vochtig-768.png) | [scène](browser/a31-hoog-vochtig-390.png) |
| Laag, droog | [scène](browser/a31-laag-droog-1280.png) | [scène](browser/a31-laag-droog-768.png) | [scène](browser/a31-laag-droog-390.png) |
| Tussenhoogte 1500 m | [scène](browser/a31-hoogte-1500-1280.png) | [scène](browser/a31-hoogte-1500-768.png) | [scène](browser/a31-hoogte-1500-390.png) |
| Zonder berghoogte | [scène](browser/a31-hoogte-0-1280.png) | [scène](browser/a31-hoogte-0-768.png) | [scène](browser/a31-hoogte-0-390.png) |

Ook volledige pagina's op drie breedtes en de mobiele [kust](browser/a31-focus-kust-390.png), [dal](browser/a31-focus-dal-390.png), [berg](browser/a31-focus-berg-390.png) en [bodem](browser/a31-focus-bodem-390.png) zijn vastgelegd. Het mobiele totaalbeeld is een overzicht; de focusstanden maken begroeiing en neerslag leesbaar.

## Wat is veranderd

Het geïsoleerde stenen bergobject is vervangen door een geschilderd massief met meerdere toppen, ruggen, grashellingen, rotsribben, uitlopers en een dal. Een aparte kustvlakte, begroeide kuststrook en meanderende benedenloop verbinden het massief met zee. De bodemdoorsnede neemt minder ruimte in. Schaduw, rotskleur, boomgrootte en afstandsdemping geven diepte. De eerste volledig procedurele proef oogde te hoekig; die is niet als eindrenderer behouden.

Vegetatie gebruikt losse loofboom-, beuk-, spar-, den-, struik-, gras- en rotsbeelden uit een nieuwe transparante atlas. Plaatsing is deterministisch, met onregelmatige bosgroepen, variatie in grootte en een vrije oeverstrook. Het gematigde zomerprofiel mengt loofbos, gemengd bos, naaldbos, subalpiene struiken/weiden en alpiene lage begroeiing/rots. Overgangsbanden zijn configureerbaar, geen universele horizontale hoogtegrenzen. Het actuele weer laat geen bos verdwijnen of ontstaan. Geen vaste sneeuwkap, ijsvoorraad of zichtbare waterdamp toegevoegd.

Alle 0–3000m-instellingen hebben nu een beeld, inclusief tussenhoogtes. De exacte modeldoorsnede blijft opvraagbaar. De zeven bestaande processen, Uitleg, Oefenen, Vrij proberen, vier informatieniveaus, leerstrategie, opdrachten, hints, feedback, mobiele focus en gewone opslag zijn behouden. Een extra kustschakelaar maakt kustvegetatie onafhankelijk van zee/reliëf. De normale route laadt deze nieuwe renderer niet.

## Hoogte, perspectief en fysische afbakening

**De panoramische vorm en afstanden zijn schematisch.** Alleen de hoogste terreinelevatie volgt precies de gekozen berghoogte. De afbeelding is geen schaalvaste weergave van de berekende Gaussdoorsnede. Deze beperking staat zichtbaar bij de scène; exacte hoogtes en modelafstand staan in de bestaande modeldoorsnede.

De geschilderde reliëflaag wordt geregistreerd met een alpha-contour. Per kolom wordt een dieptevlak tussen de verre horizon en de voorgrond afgeleid. De relatieve terreinelevatie boven dat vlak schaalt met de invoerhoogte; het dieptevlak en de kustvlakte blijven staan. Dit is een illustratieve projectie, geen geologisch hoogtebestand. De hele 3000m-scène inclusief bomen/water wordt dus niet als één plaatje uitgerekt: bomen hebben eigen plaatsing op de nieuwe elevaties, rivier en kust zijn aparte geometrie, weer blijft apart berekend. Invoerhoogte 0 geeft vlak terrein en geen afstromingspijl.

`modelPunt` projecteert de bestaande modelpunten naar het panorama: de kust, hoofdtop en verre landzijde zijn de registratieankers. Wolken/neerslag behouden hun oorspronkelijke model-x en model-z; hoeveelheid, condensatievoorwaarde en regen/sneeuwindicatie zijn ongewijzigd. De omliggende ruggen veroorzaken geen extra berekende stuwingsregen. De exacte rekenkern en modeladapter zijn bytegelijk aan A3.

De rivier volgt een geregistreerde dalroute, verbreedt stroomafwaarts en mondt in zee uit. De toegewezen schematische elevatie is over de hele route niet-stijgend, op alle hoogtes getest. Perspectiefmeanders mogen in beeld omhoog buigen; dat betekent geen opwaartse fysische stroming. Bij nulhoogte wordt geen afstroming voorgesteld. Er is nog geen debiet, waterbalans, stijghoogte of bodemmodel. De bestaande afbakening van infiltratie, grondwater, verdamping en transpiratie blijft gelden.

## Lagen en voorbereiding op A4

| Laag/contract | Bestand | Regionale vervanging |
| --- | --- | --- |
| Reliëf en projectie | `beeld/relief.mjs`, `relief-data.mjs`, `relief-gematigd.webp` | Geregistreerde reliëfasset, contour, dalroute en projectieankers samen vervangen en toetsen |
| Vegetatie/klimaatprofiel | `beeld/klimaatprofielen.mjs`, `begroeiing-atlas.webp` | Eigen zones, mengbreedtes, dichtheden en soorten; geen nieuwe renderer per regio |
| Bodem | Eigen Canvas-laag, bestaande bodemasset | Andere materiaalasset; parameters pas fysisch noemen na modelvalidatie |
| Oppervlaktewater | `rivierRoute`, eigen Canvas-laag | Andere geregistreerde talweg/meer; geen automatische claim over hydrologie |
| Kust | Eigen Canvas-laag en schakelaar | Strand/duinvegetatie los van zee en reliëf; binnenlandregio vraagt een kustloze geometrieconfiguratie |
| Atmosfeer | Modelgestuurde bestaande weerassets plus losse luchtlaag | Palet/beeldmateriaal veranderen; modelvoorwaarden niet vervangen door decor |
| Klimaatprofiel | `GEMATIGD` met assetnamen en zoneparameters | Tropisch, droog, mediterraan, continentaal en polair later; nu niet gebouwd |
| Processen | Bestaande `beeld/waterkringloop.mjs` | Ankers wijzigen met landschap; bediening en didactiek blijven gedeeld |

De generieke compositie staat in `beeld/panorama.mjs`. `illustratie.mjs` beheert de SVG-laagkeuzes, mobiele uitsneden, weerregistratie en foutafhandeling. Cache: maximaal twee hoogte/profielcomposities. Temperatuur/RV/wind/tab/labelwijzigingen hergebruiken de statische lagen. A4 hoeft geen vijf kopieën van de scène te maken. De huidige contour en talweg zijn specifiek gematigd: voor een andere regio moeten geometrie en projectie als geheel worden geconfigureerd, niet alleen boomkleuren vervangen.

## Vloeiende veranderingen

Aanwezige weerbeelden behouden hun DOM-identiteit en pijlpaden behouden hun animatiefase bij nieuwe invoer. Nieuwe weer- en vegetatiebeelden verschijnen in 220 ms. Verdwijnende regen verdwijnt direct; er blijft geen oude regen bij een inmiddels droge modeltoestand staan. Pauze en reduced motion schakelen deze overgang uit. Het reliëf en berekende waarden gaan direct naar de nieuwe invoer; er wordt geen fictieve tussenhoogte of tussenberekening geanimeerd. Tijdens het opbouwen van een nieuwe hoogte worden oude hoogtelagen gewist en geldt alleen het laatste resultaat. Er is dus bewust geen vloeiende beweging van fysieke bergmassa toegevoegd.

## Controles

| Controle | Resultaat |
| --- | --- |
| Bestaande rekenkern | 1241 controles / 216 rastergevallen geslaagd |
| Bestaande adapter | 8 tests geslaagd |
| Bestaande A3-processen/didactiek | 8 tests geslaagd |
| A3.1-geometrie/vegetatie | 4 tests; alle 31 invoerhoogtes, top, vast dieptevlak, dalende rivier, ecotonen, configureerbaarheid en modelprojectie |
| Structuur/syntax/bron-site/repository | Geslaagd |
| Proefmatrix | 1280/768/390, vier scenario's, modelankers, lagen, wind, tussenhoogte, opslag en ontbrekende sneeuwasset geslaagd |
| A3-browserregressie | Invoer/weer, zeven onafhankelijke pijlen/labels, tabbehoud, opdrachten/hints/feedback, toetsenbord/touch, pauze en geblokkeerde opslag geslaagd |
| A3.1-browsermatrix | 1280/768/390, nul/laag/tussen/hoog, snelle hoogtewissels, laaghergebruik, kustschakelaar, droogte, pauze/reduced motion en ontbrekende reliëfasset geslaagd |
| Gewone route | Bestaande browserregressie geslaagd; pixelgelijk aan A3-basis op 1280 en 390 px |

Logs: `controles/`. Machineleesbare uitkomsten en screenshots: `browser/`. De standaardserver mist nog steeds de bestaande `/favicon.ico`; alleen de testfixtures antwoorden daarop met 204. Geen productie-uitzondering toegevoegd. Geen externe verzoeken, onverwachte 404 of script-/consolefouten in de gecontroleerde normale browsermatrices.

Niet getest: fysieke apparaten/digibord met daglicht, Safari, echte schermlezer en de browserronde van andere apps. De historische losse A1/stijlproefdemo's zijn niet opnieuw gewijzigd of doorlopen; hun bron/assets zijn behouden. Voor definitieve didactische en visuele acceptatie blijft docentbeoordeling nodig. De brede panorama's zijn illustraties met modelgestuurde processen; zij zijn geen nieuwe 3D-rekenkern.

## Afhankelijkheid en GO/NO-GO

Actuele main bij de laatste controle: `19ce85e` (Rekenlab 4E). AGENTS.md is ongewijzigd; geen nieuw parallel Weerlab-werk overgenomen. PR #283 stond bij de hercontrole nog open op `f7cdb58fe8c99946756f7e3229814e9738e0df90`. Draft-PR #287 blijft daarom daarop gebaseerd; niet zelfstandig mergen, retargeten of over die afhankelijkheid heen publiceren. Na afhandeling van #283 de actuele basis opnieuw controleren. Geen gedeelde labstijl, workflows of andere ontwikkelaarsbestanden aangepast.

**GO voor beoordeling van A3.1 in proefmodus en voor A4a/verdere uitwerking van verwisselbare regio-profielen.** De lokale rekenkern, laagcompositie en didactiek blijven gedeeld. **NO-GO voor publicatie, vervanging van de gewone route of wetenschappelijke claims over regionale waterbalansen zonder afzonderlijke validatie.** Tropische, droge, mediterrane, continentale en polaire landschappen zijn niet gebouwd; klimaatgemiddelden, mondiale circulatie en sneeuwopslag vragen de in A4 beschreven modellen en aannames.
