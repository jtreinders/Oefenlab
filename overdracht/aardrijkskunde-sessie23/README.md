# Aardrijkskunde · sessie 23

Werkplan [#1290](https://github.com/jtreinders/Oefenlab/issues/1290). De proeven delen één werkplaats, met een deeplink per onderwerp. Kies een voorbeeld in **Vrij proberen**, doorloop drie beeldgestuurde stappen in **Uitleg** of oefen zes vragen met hints en feedback. Vijf eerste juiste antwoorden zonder hint gelden als beheerst. Vrije instellingen en beste score blijven lokaal bewaard. De ronde en oefenantwoorden blijven behouden terwijl je binnen de pagina van werkvorm wisselt.

| Werkpakket | Leerlingroute | Werking en modelgrens |
| --- | --- | --- |
| 1 Bevolking · [#610](https://github.com/jtreinders/Oefenlab/issues/610) | [Gemeten bevolking](../../site/aardrijkskunde/bevolkingslab/gemeten.html) | Definitieve CBS-piramides, één schaal, jaarvergelijking, aantallen/aandelen, leeftijdsgroepen en jaarbalans. |
| 2 Demografische transitie | [Transitie](../../site/aardrijkskunde/verdieping/index.html?proef=transitie) | Bestaand cohortmodel met afnemende sterfte, apart instelbare daling van het kindertal, leeftijdspiramide en 80 modeljaren. |
| 3 Migratie en verstedelijking | [Migratie](../../site/aardrijkskunde/verdieping/index.html?proef=migratie) | Push en pull veranderen interne stromen. Woningcapaciteit verdeelt bewoners over kern en rand. Dichtheid verandert het extra oppervlak. Pendel en verhuizing hebben eigen pijlen. Wereldbankcijfers staan apart. |
| 4 Waterkringloop · [#789](https://github.com/jtreinders/Oefenlab/issues/789) | [Waterkringloop](../../site/aardrijkskunde/weerlab/index.html?proef=landschap) | Zeven uitlichtbare processen met kleur per omgeving en meerdere neerslagpijlen waar het model neerslag berekent. De goedgekeurde hoofdscène en afzonderlijke pijlen en labels blijven beschikbaar. |
| 5 Weersystemen | [Weersystemen](../../site/aardrijkskunde/verdieping/index.html?proef=weer) | Koufront, warmtefront en hogedruk. Stel drukverschil, vocht en passage in. Condensatiehoogte volgt een dauwpuntvuistregel. Het neerslagtype is schematisch. |
| 6 Klimaatzones | [Wereldkaart](../../site/aardrijkskunde/weerlab/wereld.html) en [klimaatdiagram](../../site/aardrijkskunde/weerlab/wereld.html#regio=amazone) | Vijf regionale NASA POWER-diagrammen, vergelijk twee regio’s op gelijke assen, kies een maand en vergelijk breedteligging en modelhoogte. Afzonderlijke hoogtetoets met de vrije-atmosfeervuistregel. |
| 7 Klimaatverandering | [Klimaatverandering](../../site/aardrijkskunde/verdieping/index.html?proef=klimaat) | Zet CO₂, weerkaatsing en terugkoppeling uiteen in stralingsbalans, temperatuurtraject en twee bijdragen aan zeeniveau. |
| 8 Rivierenlandschappen | [Rivieren](../../site/aardrijkskunde/verdieping/index.html?proef=rivier) | Bovenloop, meander en delta. Transport en afzetting volgen een index op basis van stroomvermogen en aangevoerd sediment. Uiterwaarden volgen een expliciete demonstratiedrempel. |
| 9 Kustvorming | [Kust](../../site/aardrijkskunde/verdieping/index.html?proef=kust) | Twee zandvakken en duinvoorraad. Draai golfhoek, vergelijk strandhoofd met suppletie en controleer de zandbalans. |
| 10 Gletsjers en ijstijden | [Gletsjers](../../site/aardrijkskunde/verdieping/index.html?proef=gletsjer) | Accumulatie, ablatie, vertraagde tonglengte, evenwichtslijn, stromingsrichting, erosie en achtergebleven morene. De ijsvoorraad is een onderwijsindex. |
| 11 Bodem en landbouw | [Bodem](../../site/aardrijkskunde/verdieping/index.html?proef=bodem) | Doorsnede, drie texturen, bodemgebruik en een bui van één uur. Infiltratie, afstroming, opslag en drainage sluiten op elkaar aan. |
| 12 Grondstoffen en wereldhandel | [Grondstoffen](../../site/aardrijkskunde/verdieping/index.html?proef=handel) | Koper, kobalt en lithium op de bestaande Natural Earth-basis. Kies ketenstap, leveranciersterugval, recycling en zeeroute. De voorbeeldvolumes spreken in eenheden per 100 vraag. |

## Gegevens en herhaalbaarheid

- **CBS StatLine**. Momentopname uit de OData v1-API van 12 december 2026. Tabel [7461bev](https://www.cbs.nl/nl-nl/cijfers/detail/7461bev), versie 202607210000, meetcode M000352, burgerlijke staat totaal (T001019), mannen en vrouwen (3000 en 4000), leeftijdsvakken 70100–72000 en open 100+ (22200). Peildatum 1 januari 1996, 2005, 2015, 2020 en 2023–2026. De geografie is Nederland volgens de gemeentelijke bevolkingsregisters. Tabel [83474NED](https://www.cbs.nl/nl-nl/cijfers/detail/83474NED), versie 202611300000, levert de definitieve kalenderjaarstromen direct vóór elke gekozen peildatum. Emigratie omvat administratieve correcties, overige correcties staan los. De import controleert beide tabellen op sluitende balansen. CC BY 4.0. De vaste snapshot wordt handmatig bijgewerkt om revisies te kunnen vergelijken.
- **NASA POWER/MERRA-2**. [Climatology API](https://power.larc.nasa.gov/docs/services/api/temporal/climatology/), T2M en PRECTOTCORR, januari 2001–december 2025, raster circa 0,5° × 0,625°. Maandwaarden zijn onbewerkt en opgeslagen bij de vijf bestaande locatiecoördinaten. Neerslag in mm/dag behoudt de oorspronkelijke eenheid. GPCP, Köppen en Canadese stationsnormalen in de bestaande atlas hebben hun eigen afbakening en periode.
- **Wereldbank**. [SP.URB.TOTL.IN.ZS](https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS), bronrevisie 11 november 2026, Nederland, Brazilië en Ethiopië in 1990, 2005, 2020 en 2024. De nationale definitie van stedelijk gebied bepaalt het percentage per land. De cijfers doen geen uitspraak over de omvang van migratie.
- **Procesbronnen**. KNMI, Met Office, IPCC AR6, Rijkswaterstaat, USGS, WGMS, NSIDC, FAO, WUR en IEA staan per proef onder **Voor de docent**. De kaart gebruikt de publieke-domein kustlijnen van Natural Earth uit de bestaande atlas. Zes gegenereerde landschapillustraties zitten in één lokale WebP. Ze tonen voorbeelden van landschapsvormen en zijn geen terreinmetingen.

```sh
python3 bronnen/aardrijkskunde-verdieping/haal-cbs.py site/aardrijkskunde/bevolkingslab/cbs.json
python3 bronnen/aardrijkskunde-verdieping/haal-klimaat.py bronnen/weerlab/klimaatstations.mjs
python3 bronnen/aardrijkskunde-verdieping/haal-steden.py site/aardrijkskunde/verdieping/stedelijke-aandelen.js
python3 bronnen/weerlab/build.py
```

Controleer bij een herimport tabelversie, bronperiode en diff. De huidige onderwijslabels zijn gebaseerd op de vastgelegde bronperioden. De browser leest lokale bestanden.

## Controles

```sh
node --test bronnen/aardrijkskunde-verdieping/tests/model.test.mjs bronnen/bevolkingslab/tests/{model,questions}.test.mjs bronnen/wereldcijferslab/tests/core.test.mjs bronnen/weerlab/tests/{waterkringloop,wereld,regio}.mjs
python3 bronnen/weerlab/build.py --check
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
python3 bronnen/aardrijkskunde-verdieping/tests/browser.py
```

De 83 model- en regressietests zijn geslaagd. De bron-outputcontrole vergelijkt 70 bestanden byte voor byte. De basiscontrole meldt één bestaande waarschuwing voor de pauzeknop van Stereolab. De bestaande A3-browserregressie is op 1280 en 390 px geslaagd, inclusief onafhankelijke pijlen en labels, tabbehoud en geblokkeerde opslag.

De Chromium-proef gebruikt 1280 × 940 en 390 × 844. Naast de negen nieuwe proeven controleert deze de CBS-jaarvergelijking, 2D/3D-kaartnavigatie, de bestaande Amazonescène, de nieuwe klimaatdiagrammen, procesfocus, toetsenbordbediening, scorebeheer, verminderde beweging en horizontale overloop. De screenshots bij de PR staan in [controles](../../controles/aardrijkskunde-sessie23/).

## Grenzen en integratie

- CBS bestrijkt de landelijke stand in acht geselecteerde jaren. De werkstand bevat geen regionale standen of prognose vanuit CBS. Het demografische scenario start vanuit het bestaande fictieve cohortmodel.
- De werkplaats gebruikt schaalbare onderwijsdoorsneden, voorbeeldbeelden en verklaarbare procesmodellen. De weer-, rivier-, kust-, ijs- en bodemproeven zijn geen operationele modellen. De routelijnen voor handelsvolumes zijn voorbeeldverbindingen, geen vaarkaarten.
- #789 en verwante #304/#306 beschrijven een afzonderlijke premium beeldronde voor vervangende regionale assets. Deze PR werkt aan de bestaande waterkringloop en atlasdiagrammen. Geen regionale landschapasset, kaartlaag, kaartgeometrie of sneeuwvoorraadmodel is vervangen.
- Werkpakket 8–11 verwijst door naar Waterbouwlab, Platentektonieklab en Boerenlab. Werkpakket 12 verwijst naar Handelslab en Duurzame-energielab. I-012 en I-017 zijn al gerealiseerd. Er zijn geen bestaande idee-ID’s voor de twaalf verdiepingspakketten.
- Zie het [registratievoorstel](integratie.md) voor de aansluitende catalogusstap en het register. Publicatie en de daaropvolgende controle volgen het integratiebesluit in #1290.
