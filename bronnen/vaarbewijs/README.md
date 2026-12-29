# Vaarbewijs — eerste oefenversie
29 december 2026. **In ontwikkeling**, alleen concept-PR; niet publiceren vóór afstemming van het hoofdstuk 1 en de nog aan te leveren vervolgdocumenten van JT. Het is geen officieel CBR-examen, volledige theorieopleiding, praktische vaarinstructie of navigatiemiddel.

## Bronverantwoording
Wettelijke ordening A–F volgens Staatscourant 2019, 71361, onderdeel KVB1/KVB2. https://zoek.officielebekendmakingen.nl/stcrt-2019-71361.html
Voor inhoudelijke regels en veiligheidsadviezen:
- A: Rijkswaterstaat snelvaren en toepassingsgebieden reglementen. https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/snelvaren en https://www.rijkswaterstaat.nl/water/wetten-regels-en-vergunningen/scheepvaart/scheepvaartverkeerswet
- B: Rijkswaterstaat veilig varen, snelvaren. https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/veilig-varen
- C: Rijkswaterstaat voorbereid varen. https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/voorbereid-varen ; rekenvoorbeelden zijn idealisaties met actuele afmetingen op één referentievlak, geen minimale veilige marge.
- D: Rijkswaterstaat schutten en veilig varen. https://www.rijkswaterstaat.nl/nieuws/archief/2024/05/tips-voor-veilig-varen-tijdens-drukte-rond-hemelvaart ; geen berekende stopafstand.
- E: Staatscourant 2022, 13269 (ruime binnenwateren). https://zoek.officielebekendmakingen.nl/stcrt-2022-13269.html
- F: wettelijke examendoelen; rekenkundig vectorvoorbeeld en ware koers, geen kompasafwijking of echte kaart.

Broncontrole 29-12-2026. Zelfgeschreven lesinhoud en oefenvragen; geen overgenomen CBR- of uitgeversvragen.

## Dekking
| Domein | Eerste proef | Nog te ontwikkelen vóór een complete theorieopleiding |
|---|---|---|
| A | type motorboot, reglement kiezen, basislichtsectoren, ontmoeten en enkele tekens | concordantie met actuele BPR/RPR en bijzondere gebieden; overige lichten, dagtekens, seinen, uitwijkregels, verplichtingen |
| B | reddingsvesten, dodemanskoord | motortechniek, brand/gas, milieu, uitrusting, overige maatregelen |
| C | waterdiepte/doorvaarthoogte | betonning, verkeerstekens, NAP, nautische bronnen, Beaufort, weer |
| D | schutten, tijdig vaart minderen | roer-/schroefwerking, manoeuvreren bij wind en stroom, ankeren, MOB, slepen, zuiging |
| E | toepassingsgebied | Westerschelde, Eemsmonding, ruimwaterreglement en betonning |
| F | ware koers, eenvoudige stroomvector | variatie/deviatie, peilingen, positiebepaling, nautische kaart, meteorologie, getij |

De wettelijke examendoelen zijn geen vervanging voor de actuele CBR-toetsmatrijs. Verifieer die voor uitbreiding (aantallen, punten en vraagvormen niet in deze proef verwerkt). Nog geen Zo leer je dit-koppeling of Toetslab-bank; die worden bij volledige leerdoeldekking toegevoegd. Hoofdstuk 1 ontvangen en gebruikt als leerlijn; geen uitgeversmateriaal overgenomen.

De app staat in site/overig/vaarbewijs/. Draai vanuit repo-root:
- `node --test bronnen/vaarbewijs/model.test.mjs`
- `python3 bronnen/vaarbewijs/browser.py` (Playwright)
- `python3 tools/controleer.py` (volledige checkout)

## Hoofdstuk 1 (referentiedocument JT, 54 pagina's)
Het document is inhoudelijk gelezen (uitgelezen tekst pp. 3–54; eerste twee pagina's hebben geen geëxtraheerde tekst). Alleen de leerlijn is gebruikt; geen bron-PDF, scan, afbeelding, uitgeversvraag of overgenomen tekst in de repository.

| Onderdeel hoofdstuk 1 | Proefdekking | Resterend |
|---|---|---|
| Scheepvaartverkeerswet, Binnenvaartwet, Wetboek van Koophandel | vaarreglement kiezen, snel motorvaartuig, nuchter varen | exacte uitzonderingen, vaarbewijzen per scheepstype, bevoegdheden, hulpverlening |
| BPR begrippen en algemene regels | bakboord/stuurboord, bootsoorten, basis veiligheidsbewustzijn | volledige definities, documenten, goed zeemanschap, schipper/bemanning |
| Identificatie en kentekens | niet behandeld | alle identificatie- en herkenningsregels |
| Optische tekens | basislichtsectoren, zeil + motor dagteken | type-specifieke navigatieverlichting, ankeren/meerlichten, sleep/duw, gevaarlijke stoffen, onmanoeuvreerbaar, veerponten enz. |
| Nood- en andere tekens | niet behandeld | alle noodseinen en overige tekens |
| Geluidsseinen en verkeerstekens | lengte van stoten, enkele bruglichten en snelheidsgeboden | volledige betekenis van combinaties en markeringen |
| Ontmoeten, voorrangs- en uitwijkregels | BPR-hoofdregel tegengestelde koersen bij expliciete voorwaarden | stuurboordswal, voorrangsvoorwaarden en afwijkingen, kruisende koers, inhalen/engten, veerponten, ruime vaarwateren |
| Bruggen, sluizen, overige vaarregels | eenvoudige bruglichten, schutten | alle seincombinaties, bediening, verkeersaanwijzingen, bijzondere voorwaarden, stilliggen/afmeren |
| RPR en overige reglementen | bewustzijn dat reglement verschilt | exacte toepassingsgebieden en regelverschillen |

Actualiteit: de webzoekdienst kon de geconsolideerde BPR-publicatie aanvankelijk niet direct uitlezen. Nader onderzoek via de officiële BWB-open-data-API is wel gelukt (zie hieronder). Voor basislichtsectoren (art. 3.01a), dagteken zeil+motor (3.13), ontmoeten (6.04), bruglichten (6.26 en bijlage 7) en stoten (1.01, bijlage 6) is de wettelijke tekst zoals gespiegeld door Varen doe je Samen geraadpleegd: https://varendoejesamen.nl/storage/app/media/downloads/regeling-binnenvaartpolitiereglement-bpr-wetten-varendoejesamen.pdf . De latere officiële wijzigingsbesluiten Stb. 2024, 443; Stb. 2025, 98; Stb. 2025, 140 en Stb. 2026, 143 zijn gecontroleerd op wijzigingen in de gebruikte regels. In de eerste pilot zijn juist geen verouderingsgevoelige precieze documentenvereisten, alcoholgrenzen, gevaarlijke-stoffenregels of speciale vaarregels uit het boek overgenomen. De actuele CBR-afbakening/matrijs blijft vóór een claim van volledige examendekking nodig.

Bronnen:
- https://zoek.officielebekendmakingen.nl/stb-2024-443.html
- https://zoek.officielebekendmakingen.nl/stb-2025-98.html
- https://zoek.officielebekendmakingen.nl/stb-2025-140.html
- https://zoek.officielebekendmakingen.nl/stb-2026-143.html

De negen uitlegstappen gebruiken negen sets originele voorbeelden; deel A is opgesplitst in vier onderdelen. De labels en filters zijn alleen voor Volwassenonderwijs, niet vmbo/havo/vwo/mbo/hbo.

## Aanvullende juridische broncontrole 29-12-2026

De officiële BWB-SRU-zoekdienst leverde exact één geldige BPR-toestand voor de peildatum: BWBR0003628, geldig vanaf 17-06-2026, zonder einddatum. De officiële XML uit de overheidsrepository is opgehaald (HTTP 200, 1.482.540 bytes) en op artikelnummer gelezen.

- [BPR versie 17-06-2026](https://wetten.overheid.nl/BWBR0003628/2026-06-17) en [officiële toestand-XML](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0003628/2026-06-17_0/xml/BWBR0003628_2026-06-17_0.xml): art. 1.01 A.15 en 17, C.7 en 8 (zeil/motor, snelle motorboot en stootduur), 1.04–1.05 (voorzorg), 3.01a a–d (lichtsectoren), 3.13 lid 7 (dagteken zeil+motor), 6.04 lid 1, 3, 7 en 8 (ontmoeten), 6.26 lid 1 en 4b/d (één rood/groen bruglicht), 6.28 lid 9b en 19 (meerlijnen, aanwijzingen), 8.03 d/e (stopvoorziening en reddingsvesten) en Bijlage 7 B.6 (snelheid in km/u) vergeleken. De gebruikte basisregels sluiten aan. Uitzondering gesloten binnenbesturing toegevoegd, ontmoetingssituatie exact afgebakend, bruglicht op stuurboord geplaatst.
- [Binnenvaartbesluit versie 01-06-2025](https://wetten.overheid.nl/BWBR0025631/2025-06-01), actuele doorverwijzing wetten.overheid.nl, art. 16: eigen mechanische voortstuwing, meer dan 20 km/u t.o.v. het water bij korter dan 15 m; de vraag beperkt tot gewone recreatieboot zonder bijzonder geval.
- [Binnenvaartregeling versie 23-09-2026](https://wetten.overheid.nl/BWBR0025958/2026-09-23), actuele doorverwijzing wetten.overheid.nl: lijst aangewezen wateren maritieme aard, Markermeer met uitzondering van de Gouwzee. De vraag expliciet beperkt tot Markermeer buiten Gouwzee.
- [Scheepvaartverkeerswet versie 04-06-2026](https://wetten.overheid.nl/BWBR0004364/2026-06-04), officiële BWB-toestand-XML, art. 27. Veiligheidsadvies 'vaar nuchter' blijft een advies; geen vereenvoudigde wettelijke alcoholgrenzen opgenomen.

De vereenvoudigde waterdiepte/brughoogte- en stroomvectormodellen zijn wiskundige modellen, geen wettelijke veiligheidsmarges. De actuele specifieke regels voor grotere of bijzondere vaargebieden, CBR-matrijs en verdere leerlijn blijven vervolgissue #2754. De huidige proef pretendeert uitdrukkelijk geen examenvolledigheid.

## Tweede ronde: uitbreiding Hoofdstuk 1 (29 december 2026)

14 stappen, 106 oorspronkelijke vragen (59 + 47), 6 vrije modellen (waaronder een verkenner met 47 selecteerbare situaties). De tekeningen zijn zelf getekende vereenvoudigingen en tonen alleen relevante tekens; geen officiële schipperskaart of toelating tot doorvaart. Alle nieuwe vragen hebben directe feedback en verwijzen in de uitleg naar de officiële bron. Vijf thema's hebben alternatieve uitleg.

| Deel hoofdstuk 1 | Toegevoegd | Nog niet volledig |
|---|---|---|
| Optische tekens | 12: zwart dagteken zeil+motor/anker, rode wimpel, gevaarlijke lading 1/2/3 dag/nacht, werktuigmarkering, kleine motorboot en veerpont | identificatie, volledige lichten/sleep/duw, alle uitzonderingen, ligplaatsregels |
| Kruisen en oplopen | 10: stuurboordzijde, klein/groot, motor/zeil/spierkracht, stuurboordsboeg/bakboordsboeg, haven, veilige passage, bakboord/stuurboord/loef | engten, overige uitzonderingen, volledige vaarwegmarkering, veerponten, gelijke boeg uitgebreide casuïstiek |
| Brug/sluis | 12: vijf vaste rood/groencombinaties per kunstwerk, volgorde klein/groot, motor uit bij meren | geel en flikkerlichten (alleen genoemd in uitleg, geen beslismodel), andere borden, uitvaren en uitzonderingen, gevaarlijke-ladingafstanden |
| Geluids-/noodseinen | 7: stootduur, brug/sluisverzoek, medische hulp, noodstoten, zeer korte reeks, noodteken | overige seinen/manoeuvreseinen, radar/mist, andere noodtekens; tijdlijn is stil |
| RPR en bijzondere BPR | 6: RPR 6.02, 6.04 grote opvaart/afvaart, blauw bord, bijzondere BPR 6.04a/6.05 | exacte toepassingsgebieden in routekaart, volledige RPR, Westerschelde en andere reglementen |

Gecontroleerd in officiële XML:
- [BPR BWBR0003628, geldig vanaf 17-06-2026](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0003628/2026-06-17_0/xml/BWBR0003628_2026-06-17_0.xml), art. 3.13 lid 2/7, 3.14 lid 1–3, 3.16, 3.17, 3.20 lid 4–5, 3.25 lid 1, 3.30 lid 1/3, 4.01 lid 4, bijlage 6 (duur), 6.04a lid 2–4, 6.05 lid 1–8, 6.09, 6.10 lid 1–2, 6.16 lid 1/3, 6.17 lid 1–3/6–9, 6.26 lid 4/6, 6.28 lid 4/5/9e/19 en 6.28a lid 1.
- [RPR 01-12-2026](https://puc.overheid.nl/nsi/doc/PUC_804225_14/20261201/) en [officiële toestand-XML](https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0006923/2026-12-01_0/xml/BWBR0006923_2026-12-01_0.xml), art. 6.02 en 6.04; kleine schepen hebben eigen algemene ruimteverplichting, grote opvaart/afvaart is afzonderlijk afgebakend.
- Geen juridische bron of inhoud verondersteld bij ontbrekende regels. Actualiteit 29-12-2026. Volledige CBR-matrijs en verdere leerlijn blijven #2754, geen examenvolledigheidsclaim.

De eerdere hoofdstuk-1-matrix is historisch (eerste proef); deze tabel geeft de tweede ronde weer. Tests: bankintegriteit, gelote rondes, lichtcombinaties, blauwe tekens; browserproef 320/390/1280 met alle voorbeelden en extra oefenrondes via de echte catalogusroute.
