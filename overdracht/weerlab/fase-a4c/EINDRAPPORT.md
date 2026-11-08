# Weerlab A4c — eindrapport 6 november 2026

Werkende eerste onderzoekslabversie voor **alle vijf regio's**, in een expliciete
proefmodus. Geen handmatige productiepublicatie of hosting-/workflowwijziging.
Uitgangspunt: actuele GitHub-main `31f3ae3`, inclusief publicatiecontrole #346.
De oorspronkelijke atlas, oefeningen, regenschaduw- en waterkringlooproutes blijven werken.

## Bekijken

Bouw: `python3 bronnen/weerlab/build.py`. Start lokaal:
`python3 -m http.server 8000 --directory site`.
Open `http://localhost:8000/aardrijkskunde/weerlab/wereld.html?proef=waterbalans#regio=amazone`.
Ook `sahara`, `griekenland`, `canada` en `groenland` werken. De gewone regiopagina's
hebben een expliciete proeflink. Alleen de prestatieoptimalisatie werkt direct
in de bestaande landschappen; nieuwe onderzoeksfuncties blijven in de proef.

## Fasering en PR's

| Onderdeel | Resultaat | PR / merge |
| --- | --- | --- |
| A — prestaties | Verliesvrije plantenatlas, één tijdelijk groot canvas, gedeelde lopende aanvragen, LRU-cache | [#353](https://github.com/jtreinders/Oefenlab/pull/353), `63bca73` |
| B — architectuur/model | Vooraf technisch ontwerp; afzonderlijke dagkern, vier voorraden, expliciete onderwijsprofielen | [#354](https://github.com/jtreinders/Oefenlab/pull/354), `538ad7f` |
| C/D — visualisatie/onderzoek | Amazone/Sahara, procespijlen, filters, pauze, één variabele, standaard/gewijzigd, opslag | [#355](https://github.com/jtreinders/Oefenlab/pull/355), `6f13aa5` |
| E — opdrachten | Voorspellen, zelf veranderen, vergelijken en verklaren; drie niveaus en inhoudelijke feedback | [#356](https://github.com/jtreinders/Oefenlab/pull/356), `e7fb5d3` |
| Uitbreiding B–E | Griekenland zomer/winter, Canada sneeuw/dooi, Groenland seizoenssneeuw; zes passende sneeuwopdrachten | [#357](https://github.com/jtreinders/Oefenlab/pull/357), `c61b138` |
| F — vergelijken/eindcontrole | Twee bedienbare regiomodellen, mobiele vergelijking, feedbackbehoud en eindregressie | [#358](https://github.com/jtreinders/Oefenlab/pull/358), definitieve merge-SHA via PR |

Elke stap heeft een eigen branch/PR. #353–#357 zijn na lokale controles, groene
lichte CI en controle van actuele main/open PR's gemergd; mergebestanden zijn
op main opnieuw gecontroleerd. Voor #358 geldt dezelfde voorwaarde. Concepten
#308–#310 zijn geen voorgangers en blijven ongemoeid. Andere labs zijn niet gewijzigd.

## Wat is gebouwd

- Deterministische dagbalans: neerslag = actuele verdamping + externe afvoer +
  verandering van oppervlaktewater, bodemwater, grondwater en sneeuwvoorraad.
- Interne stromen: infiltratie, percolatie en smelt. Alle hoeveelheden in mm
  water over hetzelfde gebied; 1 mm = 1 liter/m². Vraag/doorlatendheid in mm/dag.
- Openwater- en bodemverdamping, transpiratie, regen/sneeuwverdeling, smelt,
  oppervlakkige afvoer en grondwaterafvoer. Nulfluxen krijgen geen procespijl.
- Afzonderlijke schematische proceslaag, categorieën én losse processen,
  dagkiezer, pauze/hervatten en reduced motion. Schuiven tekenen het landschap
  niet opnieuw. Canada koppelt zijn sneeuwbeeld aan de dagvoorraad.
- Eén gewijzigde variabele per regio: neerslag, vegetatie of doorlatendheid.
  Canada heeft ook temperatuur voor sneeuw; Groenland alleen temperatuur en
  neerslag. Bij wisselen van variabele vervalt de eerdere afwijking expliciet.
- Dezelfde beginvoorraad voor standaard en gewijzigde 30-daagse reeks.
  Seizoenen zijn afzonderlijke scenario's. Herstelknoppen en inzichtelijke tabellen.
- Zes algemene opdrachten en zes sneeuwopdrachten, telkens twee per niveau.
  Voorspelling, hint, verklaring en feedback blijven behouden. Een gewijzigd
  model maakt een eerder oordeel ongeldig, ook vanuit de vergelijking.
- Twee onafhankelijke modellen vergelijken, met rechts eigen seizoen/schuif.
  Instellingen van de rechterregio blijven behouden als die hoofdonderzoek wordt.
  Klimaatgemiddelden en berekende onderwijsuitkomsten staan apart.

Bestanden: nieuwe modules `kern/regionaal-water.mjs`, `regionale-profielen.mjs`,
`regionaal-onderzoek.mjs`, `regionaal-vergelijken.mjs`,
`didactiek/regionaal-onderzoek.mjs`; gewijzigde atlas-/tekenmodules en CSS;
verliesvrije spriteatlas met herbouwscript; bijbehorende tests en gebouwde
`.js`-kopieën. De volledige lijst staat in [BESTANDEN.txt](BESTANDEN.txt).
De bestaande regenschaduwkern is niet veranderd.

## Wetenschappelijke controles

De oorspronkelijke kern slaagt met **1241 controles**, inclusief zijn bestaande
216 rastergevallen. Daarnaast slagen **70 tests in twaalf Node-suites**:
illustratie 8, oorspronkelijke waterkringloop 8, landschap 4, scène 8, regio 11,
sneeuw 5, fase 4, wereld 5, regionale balans 8, onderzoek 3, opdrachten 4,
vergelijking 2. Deze verschillende controle-eenheden worden niet opgeteld.

De nieuwe balanssuite controleert alle acht regio/seizoensprofielen en 48
extreme parametercombinaties van elk 60 dagen, per dag en over de hele reeks.
Balansresidu <10⁻⁸ mm; geen negatieve voorraden of overschreden bodemcapaciteit.
Droogte, verzadiging, ondoorlatende bodem, sneeuwopslag/dooi, beperkt wateraanbod,
ongeldige/eindige invoer, eenheden, reproduceerbaarheid en invoerbehoud slagen.
Alle 25 paren zijn modelmatig gecontroleerd; een rechterwijziging laat links intact.
Bouw, bron/site-pariteit en algemene websitecontrole slagen. Eén bestaande
Meetlab-leerhulpwaarschuwing buiten Weerlab blijft aanwezig.

## Browserresultaten

Chromium, 390/768/1280 px; de gewone historische route gebruikt haar bestaande
twee breedtes. Geen onverwachte script-, console-, asset- of externe-netwerkfouten
in de controlerende matrices. De bestaande favicon wordt waar nodig door de
bestaande testfixtures met 204 beantwoord.

| Proef | Geslaagd |
| --- | ---: |
| Gewone route | 20 controlegroepen |
| Landschapsproef | 16 controlegroepen |
| Oorspronkelijke waterkringloop | 9 controlegroepen |
| A3.1-landschap | 4 controlegroepen |
| Wereldkaart | 4 controlegroepen |
| Bestaande regio/seizoenen/vergelijking | 18 combinaties |
| Nieuw onderzoek Amazone/Sahara | 6 combinaties + 2 opslagfoutpaden |
| Algemene onderzoeksopdrachten | 36 uitvoeringen |
| Nieuwe seizoenen/sneeuw | 18 combinaties + dooi/uitputting/beeldkoppeling |
| Nieuwe vergelijking | 30 combinaties, inclusief alle 20 gerichte paren op 390 px |
| Feedbackherstel en opnieuw beoordelen | 3 breedtes |
| Pixels/cache/fallback | 70 bytegelijke lagen + 7 bytegelijke fallbacklagen |

Ook getest: echte toetsenbordpijlen, werkvormwissels, herladen, beschadigde en
geblokkeerde opslag, procesfilters, pauze/herladen/hervatten, veranderende
reduced-motionvoorkeur, behoud van landschaps-DOM, LRU-begrenzing tot vier,
gedeelde opbouw en opnieuw proberen na een renderfout. Firefox en WebKit ontbreken:
twee overgeslagen browsers, geen geslaagde Safari- of fysieke-telefoontest.
Compacte resultaten: [eindregressie.json](eindregressie.json).

## Prestaties — definitieve vergelijkbare meting

Zelfde container, AMD EPYC 9V74 (3 toegewezen CPU's), Chromium 156.0.8078.79,
390×1000, schaal 1, reduced motion. Oude/nieuwe modules afgewisseld, drie koude
contexten per versie, geen andere eigen browserproeven tegelijk. Oude versie:
`31f3ae3`. Meetcode en instrumentatie zijn voor beide gelijk.

| Meting | Voor | Na |
| --- | ---: | ---: |
| Koude generator, drie runs | 1606 / 1576 / 1559 ms | 1089 / 1077 / 1179 ms |
| Gemiddeld | 1580 ms | **1115 ms; 29,4% korter** |
| Vegetatielaag, gemiddeld | 789 ms | 299 ms |
| Reliëf incl. hoogteveld | 429 ms | 458 ms |
| Waterlaag | 171 ms | 160 ms |
| PNG-export | 177 ms | 180 ms |
| Beelddecodering | 110 ms | 80 ms |
| Cacheherhaling | 0–0,1 ms | 0,1 ms |
| JS-heap vóór GC, gemiddeld | 18,8 MiB | 34,6 MiB |
| JS-heap ná expliciete GC | 14,71 MiB | 14,67 MiB |
| Chromium-RSS ná GC | 554,8 MiB | 566,1 MiB |

Alle zeven Amazone-PNG's zijn bytegelijk. De winst komt hoofdzakelijk uit
hergebruik van de complete basisplanten; geen boom, detail of wetenschappelijke
berekening is geschrapt. De atlas kost 824 KiB extra download. Het tijdelijke
heapgebruik stijgt; na GC is het vrijwel gelijk. RSS stijgt circa 2%: **geen
geheugenbesparing claimen**. RSS omvat browser/hulpprocessen, geen losse GPU-meting
of bewijs van lekvrijheid. Absolute tijden zijn geen telefoonbenchmark.
De eerdere tweerunsmeting gaf 34%; bovenstaande drierunsmeting is leidend.
Ruwe gegevens: [prestaties-eind.json](prestaties-eind.json).

Gefaseerde weergave is onderzocht, niet ingevoerd: eerst winst zonder tijdelijk
onvolledig bosbeeld. Reliëfopbouw en PNG-export blijven verdere optimalisatiepunten.

## Screenshots

Visueel bekeken, met maximaal acht landschapbeelden per blad:
[390 px](screenshots/landschappen-390.jpg),
[768 px](screenshots/landschappen-768.jpg),
[1280 px](screenshots/landschappen-1280.jpg).
Daarnaast [onderzoek mobiel](screenshots/onderzoek-390.jpg),
[opdracht](screenshots/opdrachten-390.jpg),
[vergelijking mobiel](screenshots/vergelijking-390.jpg),
[twee landschappen mobiel](screenshots/vergelijking-landschappen-390.jpg) en
[twee landschappen desktop](screenshots/vergelijking-landschappen-1280.jpg).
Geen honderden historische screenshots opnieuw gecommit.

## Grenzen en volgende ronde

Dit is een **vereenvoudigd onderwijsmodel**, niet een gekalibreerde regionale
fysische voorspelling. Alle regionale daggetallen, voorraden en afvoerfracties
zijn expliciete onderwijskeuzes; atlas-jaargemiddelden zijn geen daginvoer.

Condensatie/wolken en stroomroutes blijven schematisch. Het landschap en de
zichtbare vegetatie zijn decoratief, geen berekende waterstand/bedekking.
Potentiële verdamping is opgelegd. Vegetatie verdeelt bodemverdamping en
transpiratie, zonder hun som te veranderen. Atmosferisch vochttransport,
convectie, bos-regenfeedback, straling/wind, interceptie, bevroren bodem,
sublimatie, capillaire opstijging, externe rivieraanvoer en diepe aquifers ontbreken.
Groenland rekent alleen met voorbeeldseizoenssneeuw, niet met oud landijsverlies.
Temperatuur verandert sneeuw/regen en smelt; geen energiebalans. Seizoenswissels
zijn scenariovergelijkingen met andere beginvoorraden, geen doorlopend jaar.

Advies voor de volgende ronde: eerst vakinhoudelijke en didactische beoordeling
van deze proef met leerlingen; daarna brononderbouwde regionale waterparameters
en geschikte tijdreeksen selecteren. Onderzoek vervolgens bevroren bodem en een
onderbouwde verdampingsvraag vóór luchtvochtigheid/temperatuur als extra
verdampingsknoppen worden aangeboden. Bos-regenfeedback vraagt een afzonderlijk
atmosferisch model. Test fysieke mobiele hardware en Safari; meet daarna of
hoogteveldhergebruik, PNG-export of gefaseerde rendering nog nodig is. Houd de
proef expliciet totdat deze inhoudelijke beoordeling is afgerond. Publicatie
blijft een afzonderlijke handeling; geen handmatige publicatie gestart.
