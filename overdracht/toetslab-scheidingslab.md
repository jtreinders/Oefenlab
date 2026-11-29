# Toetslab · Scheidingsmethoden

Fase 4 van [issue #646](https://github.com/jtreinders/Oefenlab/issues/646).
De oefentoets staat onder **Scheikunde**, leerjaar 2–3, en is ook vanuit
Scheidingslab bereikbaar. De bank bevat **105 unieke families**, elk met één vaste
vraag. Daarvan zijn 56 beschikbaar voor BB, 85 voor KB en 102 voor TL.
Vragen kunnen op meer dan één niveau beschikbaar zijn.

## Dekking

| Leerdoel | Uniek | BB | KB | TL | Didactische opbouw |
| --- | ---: | ---: | ---: | ---: | --- |
| Filtreren · `sf` | 12 | 8 | 10 | 12 | BB leest een filteropstelling en herkent filtraat en residu. KB onderzoekt welke deeltjes door het filter komen. TL wijzigt een opstelling en toetst een verklaring voor vervuiling. |
| Bezinken, afschenken en centrifugeren · `sf` | 13 | 8 | 10 | 12 | BB voorspelt wat zakt en schenkt de bovenlaag af. KB koppelt dichtheid aan de verkregen fracties. TL vergelijkt meetgegevens en ontwerpt een eerlijke proef. |
| Indampen en kristalliseren · `sk` | 12 | 7 | 10 | 12 | BB volgt het water en de opgeloste stof. KB gebruikt afkoeling bij kristallisatie. TL voorspelt opbrengst en kiest een route bij een hittegevoelig product. |
| Destilleren · `sk` | 13 | 8 | 10 | 13 | BB volgt damp, koelwater en destillaat op een schema. KB verklaart meegesleepte druppels. TL vergelijkt fracties, beoordeelt zuiverheid en plaatst een thermometer. |
| Extraheren · `se` | 11 | 6 | 9 | 10 | BB verklaart wat het water en een filter doen. KB kiest het oplosmiddel en beredeneert het effect van contactoppervlak. TL weegt opbrengst tegen selectiviteit af en ontwerpt een controle. |
| Adsorberen · `se` | 11 | 6 | 10 | 11 | BB verklaart aanhechting en het vervangen van kool. KB vergelijkt contacttijd, oppervlak en hoeveelheid kool. TL ontwerpt een vergelijkingsproef. |
| Kiezen en onderbouwen · `sch` | 12 | 7 | 10 | 11 | BB kiest op basis van een concreet productdoel. KB koppelt kennis van vijf stofeigenschappen aan de methode. TL beoordeelt een proces en een kwaliteitseis. |
| Meerdere stappen · `sch` | 11 | 6 | 9 | 11 | BB zet stappen in volgorde en volgt het product. KB koppelt meerdere productstromen. TL beredeneert hoe een extra stap het verlies verkleint of hergebruik mogelijk maakt. |
| Papierchromatografie · voorkennis `se` | 10 | 0 | 7 | 10 | KB leest opstelling en gescheiden vlekken. TL vergelijkt een referentie en weegt alternatieve verklaringen af. |
| **Totaal** | **105** | **56** | **85** | **102** | |

BB combineert herkenbare handelingen met korte redeneringen en aflezingen.
KB past dezelfde begrippen toe op bewerking, meetgegevens en productstromen.
TL beoordeelt onder meer proceskeuzes, proefontwerp en de bewijskracht van een
waarneming. Het Scheidingslab bevat zeven kernmethoden. De toetsvragen over
kristalliseren en papierchromatografie geven de noodzakelijke gegevens in de
opgave. Hun links openen de passende voorkennis in het lab.

| RTTI | Uniek | BB | KB | TL |
| --- | ---: | ---: | ---: | ---: |
| R | 6 | 5 | 6 | 6 |
| T1 | 22 | 22 | 22 | 21 |
| T2 | 52 | 26 | 48 | 50 |
| I | 25 | 3 | 9 | 25 |

| Vraagtype | Uniek | BB | KB | TL |
| --- | ---: | ---: | ---: | ---: |
| Meerkeuze | 28 | 13 | 21 | 26 |
| Meervoudig kiezen | 9 | 4 | 9 | 9 |
| Koppelen | 7 | 5 | 7 | 7 |
| Volgorde | 6 | 4 | 6 | 5 |
| Woord | 1 | 1 | 1 | 1 |
| Getal | 11 | 4 | 9 | 11 |
| Open met zelfbeoordeling | 43 | 25 | 32 | 43 |

## Herkomst en overlap

- **Stoffen onderbouw.** `o1` (droog zand en zout) en `o3` (filtraat) zijn als
  bronvragen ingeladen. Het informatieblok dat de volgorde en het antwoord
  op de deelvragen verklapte is losgekoppeld. `o2` stelt in hetzelfde verhaal
  een vraag over het residu. Die is in deze bank niet nogmaals gebruikt.
- **Stoffen en mengsels.** Van de oude havo-scheidingsvragen zijn `s1` (koppelen),
  `s3` (vluchtige stoffen), `s4` (water winnen) en `zz4` (zoutpannen)
  aangepast. Bij `s3` gaat het om een hoger aandeel van de makkelijkst
  verdampende stof in het destillaat. `s5` zit te dicht bij `o1`. De methanol-,
  mengselclassificatie- en procentvragen zijn buiten deze bank gehouden.
- De overige 99 families zijn voor deze toets geschreven. Bekende voorbeelden
  uit het lab keren terug wanneer de vraag een ander denkwerk vraagt, zoals
  deeltjes volgen, een proces verbeteren of een meting beoordelen. Stoffenlab
  behandelt de voorkennis. Deze bank vraagt wat een verschil in stofeigenschap
  mogelijk maakt bij het scheiden.
- `vmbo-scheidingslab.vragen.js` staat door de alfabetische bouwvolgorde na de
  twee bronbanken. De oude bronvragen en de URL's blijven beschikbaar.

## Beoordeling en controle

- Juistheid van de antwoorden en afleiders, puntencriteria, vijf
  stofeigenschappen, scheidingsstappen en niveau zijn in een afzonderlijke
  leesronde gecontroleerd. Bij filtreren gaan opgeloste stoffen door het
  gewone filter. Bij destilleren kunnen stoffen mee verdampen. De uitleg in het
  Scheidingslab benoemt hetzelfde onderscheid. De bestaande animatie die een
  temperatuur tussen de kookpunten van zuivere stoffen laat kiezen, blijft een
  vereenvoudigd model. De feedback vermeldt dat expliciet.
- De drie SVG's hebben tekstalternatieven. In het chromatogram staan de
  meetwaarden ook zichtbaar. De bezinkproef gebruikt een tabel met titel en
  kolomkoppen. Volgordevragen houden na verplaatsen de toetsenbordfocus bij
  de verplaatste stap.
- `node --test bronnen/toetslab/tests/*.cjs` toetst de bestaande banken en
  modelregressies. De nieuwe suite controleert 540 trekkingen over alle
  niveaus, vraagfilters en lengtes en de volledige, lege en kleine selecties.
  De 11 getalvragen hebben apart nagerekende uitkomsten. De suite toetst ook
  deelpunten, eenheden, 100% en een 10 bij volledig juiste antwoorden,
  zelfbeoordeling, foutfeedback en oefenadvies.
- Chromium doorliep de kaarten, niveau- en vraagfilters, toetsstart en
  score van Massalab, Reactielab, Stoffenlab en Scheidingslab op 390 en
  1280 px. Voor Scheidingslab zijn ook de wederzijdse links, lege en korte
  selecties, toetsenbordbediening, figuren, directe feedback en
  zelfbeoordeling gecontroleerd. Er waren geen consolefouten, 404-meldingen
  of externe verzoeken op deze routes.
- De bytevergelijking en bouwregressies van Toetslab en Stoffenlab zijn
  geslaagd. De basiscontrole geeft de bestaande waarschuwing voor de
  animatiebediening van Stereolab. Het Stoffenlab-vangnet bevestigt dat alle
  bestaande opgaven en sleutels in de zes gegenereerde labs gelijk zijn.
- De toetsen zijn bedoeld om te oefenen. De leerling beoordeelt open
  antwoorden met criteria per punt. Een praktijktest met leerlingen of
  docenten is nog niet uitgevoerd.
