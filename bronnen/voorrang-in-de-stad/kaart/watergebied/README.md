# Watergebied — brongebonden ontwikkelproef

**Niet live plaatsen.** Deze module levert bewust `water-proef.bin`, niet `water.bin`. De game-huidige Varen-ingang ondersteunt de sloep. Een conservatieve proeflijn staat alleen technisch als kano toe; dit is geen verklaring dat er ter plaatse gevaren mag worden. Geen toets, navigatieadvies, publicatieworkflow of wijziging aan bestaande stadskaarten.

## Waarom apart?
De oorspronkelijke `kaart/steden/*/water.py` bevat het originele schema (`wegen` met type VW, knopen, veld van 64×64 m blokjes en gzip-index). Die scripts zijn stadsgebonden: vaste paden, naam-allowlists en aangenomen peilen. Deze afzonderlijke module maakt kleine begrensde proefnetwerken zonder die aannames te kopiëren en zonder een nieuwe runtime-specificatie te bedenken.

- Open BGT-watergeometrie in RD + echte NWB-Vaarwegvakken in WGS84. Geometrieën worden strikt geografisch geknipt, historische waterobjecten geweigerd. Echte NWB-lijnen worden behouden, niet kunstmatig versleept naar andere geulen.
- Kies bewust NWB-vak-ID's. Sluit BGT-brugvlakken met marge uit, gebruik alleen water dat daadwerkelijk overlapt en een conservatieve geometrische marge heeft. Dit is geen definitieve lijst van bruggen, sluizen, natuur- of recreatiebeperkingen.
- `veld` betekent afstand tot de grens van de proefcorridor **in het horizontale vlak**, niet diepte. De begrenzing is voor simulatiecontrole, geen vaargeulbreedte of juridisch toegangsgebied.
- `zz` gebruikt een officieel streefpeil, geen actuele meetstand. Alleen met `--basis h_B.npy --gebied gebied.json` van exact hetzelfde gebied wordt het oriënteerbare relatieve terreinreferentieformaat van de korte kaartbouwer gebruikt. Zonder basis zijn de hoogtes absolute NAP en nadrukkelijk **niet** op de runtime aangesloten.
- `sn=0` betekent onbekend in deze ontwikkelproef; geen aangenomen snelheidslimiet. Voorwaarden voor diepgang, snelvaren, vaarverboden, natuurgebieden, sluizen en brugdoorvaart worden niet uit afwezigheid van bronrecords afgeleid.
- FIS/VNDS-query per gebied is reproduceerbaar en gepagineerd; exact route-ID en afstand van alle bronpunten tot de officiële routegeometrie worden gecontroleerd. Metadata blijven metadata; geregistreerde minimale diepteband t.o.v. MP/KP/NAP is niet automatisch een puntgewijze, actuele waterdieptekaart.

## Proeven met echte brondata (29-12-2026)
| Proef | Streefpeil | NWB vak | Resultaat |
|---|---:|---|---|
| Lauwersmeer, Nieuwe Robbengat | -0,93 m NAP | 3503 | 414,51 m lijn, 3 delen, 29.882 m² begrensd oppervlak, relatieve hoogte uit originele Lauwersoog-bouwer |
| Sneekermeer (open meer) | -0,52 m NAP | 8214, 8215 | 669,68 m lijn, 5 delen, 49.276 m², absolute NAP (nog geen passende basiskaart) |

De echte Net-runtime leest beide water-proefbestanden: 16 toegestane kano-richtingen, 16 bochten, 1.438 rijlijnpunten en 400 bochtpunten; geen punten buiten het geometrische proefmasker. Er is geen vaarrit in de publieksingang (sloep) gedaan: voertuigkeuze, definitieve waterbodem en navigatiegegevens zijn niet gereed.

FIS/VNDS route 5938 (Nieuwe Robbengat): alle 145 bronpunten matchen streefpeil-, diepteband- en navigatiesnelheidsrecords op maximaal 0,066 m; streefpeil -0,93 komt overeen met beheerplan. Diepteband -6/-2,1 (referentie MP), snelheidsrecords 5/5 worden alleen als ruwe brongegevens behouden. Gepeilde minimumdiepte: nul records in de query. Geen actuele diepte of lokale vrij-vaarclaim.
FIS route 54703 (Sneekermeer): slechts 56 bronpunten binnen 15 m, maximale afwijking 37,619 m. Daarom geen automatische toewijzing van diepte- of snelheidsrecord; peil -0,52 ook onafhankelijk bevestigd. Nul records in minst-gepeilde-diepte. Niet elke FIS bbox-hit ligt geometrisch in het gebied; de routevergelijking voorkomt verwarring.

## Gebruik
Installeer dezelfde dependencies als de korte kaartbouwer (numpy, shapely, opencv-python-headless, pyproj, scipy) en gebruik de linkeronderhoek en omvang in de voorbeeldconfigs.

1. Uit de geverifieerde bron-GPKG: 
```sh
ogr2ogr -f GeoJSON water.geojson kaartinput.gpkg bgt_waterdeel -t_srs EPSG:28992
ogr2ogr -f GeoJSON bruggen.geojson kaartinput.gpkg bgt_overbruggingsdeel -t_srs EPSG:28992
```
   Voor NWB gebruik de originele FeatureCollection WGS84 met `vwk_id` en `vwg_naam`; gzip-GeoJSON is toegestaan.
2. Bouw in een werkmap buiten de repository:
```sh
python3 bouw_waterproef.py lauwersmeer.json water.geojson nwb-vaarwegen.geojson.gz bruggen.geojson /tmp/waterproef/lauwersmeer \
  --basis /tmp/lauwersoog/h_B.npy --gebied /tmp/lauwersoog/gebied.json
python3 haal_fis.py lauwersmeer.json /tmp/waterproef/fis-lauwersmeer
python3 koppel_fis.py /tmp/waterproef/lauwersmeer/water-proef.bin /tmp/waterproef/fis-lauwersmeer 5938 /tmp/waterproef/lauwersmeer/fis-match.json
python3 -m unittest -v test_waterproef.py
```
   Voor Sneekermeer zonder de exact gelijk begrensde landbasis laat je de twee basisopties weg; routeid 54703.
3. De resultaten `water-proef.bin`, `water-oppervlak-rd.geojson`, `validatie.json`, optionele FIS-bestanden zijn ontwikkelartefacten. **Niet** in GitHub zetten of omnoemen naar water.bin. Raadpleeg eerst de officiële bronnen voor volledige nautische gegevens.
4. Met actuele runtime `verkeer.js` naast de JavaScript test en diens importdependencies: `node controleer-waterproef.mjs /tmp/waterproef/lauwersmeer/water-proef.bin`. In deze bronmap levert het script geen runtime op; neem de gecontroleerde runtimebronbestanden uit de officiële projectversie.

## Open bronnen
- BGT Kadaster/PDOK, CC0 1.0: https://api.pdok.nl/kadaster/bgt/ogc/v1/
- NWB Rijkswaterstaat/PDOK, CC0 1.0: https://api.pdok.nl/rws/nationaal-wegenbestand-vaarwegen/ogc/v1?f=html&lang=en
- RWS FIS/VNDS, openbare bronlagen: https://geo.rijkswaterstaat.nl/services/ogc/gdr/fis_vnds/ogc/features/v1/collections?f=json ; herkomstquery en SHA-256 per laag. Verifieer toepasselijke licentie/bronvermelding vóór distributie.
- Noorderzijlvest KRW 2022–2027, streefpeil Electraboezem en Lauwersmeer: https://www.noorderzijlvest.nl/_flysystem/media/krw-achtergronddocument_planperiode_2022_2027.pdf#page=181
- Wetterskip Fryslân, streefpeil Friese boezem: https://www.wetterskipfryslan.nl/documenten/watergebiedsplannen/18-02-20_definitief-wgp-greidhoeke.pdf#page=42
- Provincie Fryslân officiële vaarwegbeheerders/kaart en BRTN-verwijzing: https://www.fryslan.frl/kaart-vaarwegbeheer ; https://www.fryslan.frl/vaarwegenkaart

## Nog nodig voor echte vaarkaart
Officiële actuele referentiepeilen en dieptemeetgegevens (na bronmatch), nautische betonning en beperkingsvlakken (incl. natuur), doorvaart- en openingseigenschappen van waterwerken, lokale regels, passende terreinbasis én echte wateroppervlakken in de 3D-tegels (originele `waterz.pkl`-bouwstap lokaal opbouwen, geen externe pickle aannemen). Integratie in de publieksingang moet aantoonbaar een passende voertuigkeuze en foutveilige kaartselectie ondersteunen. Tot die tijd blijft Varen voor deze regio’s uitgeschakeld. De bestaande land-vlieg-/fietsproeven zijn geen vaarkaarten.
