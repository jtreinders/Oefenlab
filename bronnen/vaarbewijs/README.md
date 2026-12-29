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

Actualiteit: de geconsolideerde BPR-publicatie op wetten.overheid.nl is via de gebruikte webzoekdienst niet direct uitleesbaar. Voor basislichtsectoren (art. 3.01a), dagteken zeil+motor (3.13), ontmoeten (6.04), bruglichten (6.26 en bijlage 7) en stoten (1.01, bijlage 6) is de wettelijke tekst zoals gespiegeld door Varen doe je Samen geraadpleegd: https://varendoejesamen.nl/storage/app/media/downloads/regeling-binnenvaartpolitiereglement-bpr-wetten-varendoejesamen.pdf . De latere officiële wijzigingsbesluiten Stb. 2024, 443; Stb. 2025, 98; Stb. 2025, 140 en Stb. 2026, 143 zijn gecontroleerd op wijzigingen in de gebruikte regels. In de eerste pilot zijn juist geen verouderingsgevoelige precieze documentenvereisten, alcoholgrenzen, gevaarlijke-stoffenregels of speciale vaarregels uit het boek overgenomen. Controle tegen de volledige actuele geconsolideerde tekst en actuele CBR-matrijs blijft vóór vrijgave nodig.

Bronnen:
- https://zoek.officielebekendmakingen.nl/stb-2024-443.html
- https://zoek.officielebekendmakingen.nl/stb-2025-98.html
- https://zoek.officielebekendmakingen.nl/stb-2025-140.html
- https://zoek.officielebekendmakingen.nl/stb-2026-143.html

De negen uitlegstappen gebruiken negen sets originele voorbeelden; deel A is opgesplitst in vier onderdelen. De labels en filters zijn alleen voor Volwassenonderwijs, niet vmbo/havo/vwo/mbo/hbo.
