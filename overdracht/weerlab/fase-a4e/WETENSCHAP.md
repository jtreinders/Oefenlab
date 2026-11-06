# A4e — wetenschappelijke validatie

6 november 2026. **NO-GO voor promotie naar een reguliere regionale onderzoeksroute.**
De processen en massabalansen zijn controleerbaar, maar de acht dagprofielen zijn
geen gevalideerde plaatselijke waterhuishouding. Geen numerieke parameters gewijzigd
om brongegevens passend te maken. De hieronder vastgestelde verschillen zijn
verschillen met een klimaatgemiddelde, geen bewijs dat een afzonderlijke warme of
natte onderwijsperiode onmogelijk is.

## Methode en gegevenssoorten

1. Gepubliceerde gegevens: atlas GPCP 1991–2020 (satelliet/regenmeterproduct,
2,5°, mm/jaar), Beck 1980–2016 (0,5° classificatie), stationsnormalen waar passend.
2. Afgeleid: NASA POWER/MERRA-2 maandwaarden 1991–2020 op exact de vijf
kaartcoördinaten; gemiddelde van 30 geldige waarden per kalendermaand. T2M in °C;
PRECTOTCORR in mm/dag. Dit is **reanalyse**, geen directe lokale meting. De bron
levert een grof atmosferisch rooster, circa 0,5° × 0,625°; topografie en lokale
buien zijn niet opgelost. Geen onzekerheidsinterval afgeleid uit de spreiding
van klimaatjaren: die spreiding is geen schatting van de productbias.
3. Modelaannames: één homogeen reservoir per voorraad, vaste dagstap en
procesvolgorde, lineaire sneeuwfractie −2 tot +4 °C, graaddagfactor 3,
geen bodemvorst, sublimatie, interceptie, herbevriezing of energiegestuurde ET.
4. Didactische keuzes: alle waarden in `regionale-profielen.mjs`, capaciteit
150 mm, stressdrempel 40%, kale-bodemfactor 0,35, percolatiedrempel 60%,
percolatiefractie 0,2, oppervlakteafvoer 0,8 en grondwaterafvoer 0,03 per dag.
Deze hebben geen meetperiode of gekalibreerde onzekerheidsmarge.

De vijf ruwe NASA-responsen, URL's, downloadtijd, metadata, eenheden en SHA-256
staan in [bronnen](bronnen/nasa-samenvatting.json). Alle 360 maandwaarden per
variabele per regio zijn aanwezig, zonder invullen van ontbrekende waarden.
Reproduceren: `python3 bronnen/weerlab/tests/a4e-bronnen.py`; schrijft in `/tmp`.
Bronnen veranderen soms: vergelijk checksums en periode vóór hergebruik.

## Temperatuur en neerslag per regio

Onderstaande NASA-getallen zijn afgeleide klimatologische maandgemiddelden.
De onderwijsproef duurt 30 identieke dagen en representeert geen kalendermaand.
Daarom worden alleen orde, richting en seizoensverschillen beoordeeld.

| Regio / coördinaat lon,lat | NASA 1991–2020: temperatuur en P | Onderwijsvoorbeeld | Oordeel en onzekerheid |
| --- | --- | --- | --- |
| Amazone −64,75; −3,25 | Maanden 25,6–26,7 °C; P 4,0–10,6 mm/dag | 27 °C; 8 mm/dag | Warm en nat, orde verdedigbaar; één natte periode verbergt seizoensvariatie. Geen heel-Amazonegemiddelde. |
| Sahara 13,25; 24,75 | Januari 9,3 °C, juli 29,9 °C; maand-P 0,001–0,194 mm/dag | 32 °C; 0 mm/dag | Droge warme periode verdedigbaar; 32 °C is geen jaargemiddelde. Nul is een droogteproef, geen uitspraak dat regen ontbreekt. |
| Griekenland 22,75; 37,75 | Januari 5,3 °C/2,54 mm/dag; juli 25,4 °C/0,57 mm/dag | Winter 10 °C/4; zomer 27 °C/0,5 | Seizoensrichting goed; winter warmer/natter dan roosterlocatie. Hoogteverschillen en kustligging maken stationsvergelijking gevoelig. Geen automatische correctie naar Athene. |
| Canada −105,25; 58,75 | Januari −27,5 °C/0,77; juli 15,6 °C/2,94 | Winter −18 °C/1; zomer 15 °C/3 | Zomer vergelijkbaar; winter duidelijk milder. Voorbeeld mag geen lokaal wintergemiddelde heten. Stations van Yellowknife zijn geografisch geen vervanging voor dit punt. |
| Groenland −42,25; 75,25 | Januari −39,7 °C/0,28; juli −12,0 °C/0,51 | Winter −25 °C/1; zomer −5 °C/0,5 | Richting koud/accumulatie verdedigbaar; winter-P circa 3,6× en winter-T circa 15 °C warmer. Niet lokaal gekalibreerd. Poolneerslag en roosterhoogte kennen grote productonzekerheid. |

De atlas-GPCP-jaarlaag en de 30-daagse proeven hebben verschillende tijdschaal en
herkomst. Vermenigvuldig 8 mm/dag niet met 365 om een Amazoneklimaat te claimen.
Hetzelfde geldt voor constante winter- of zomerinstellingen.

## ET, vegetatie, bodem, afvoer en sneeuw

| Regio | Potentiële/werkelijke ET | Vegetatie en bodemvocht | Afstroming | Sneeuw en smelt |
| --- | --- | --- | --- | --- |
| Amazone | Vraag 4 mm/dag blijft een onderwijskeuze; werkelijke ET is modelafgeleid. Baker et al. vergelijken stroomgebiedbalans met satellieten/reanalyse en vinden substantiële productverschillen; geen lokale ET-ijking. | 90% bedekking, 110 mm beginbodemwater en 25 mm/dag doorlatendheid zijn keuzes, geen LAI of gemeten wortelvoorraad. | Afvoer wordt vooral door vaste reservoircoëfficiënten bepaald; geen gevalideerde rivierafvoer of externe aanvoer. | Geen sneeuw in warm standaardvoorbeeld; geen claim over Andes. |
| Sahara | Vraag 7 mm/dag is een hoge onderwijskeuze en is niet afzonderlijk uit straling/wind gevalideerd. Werkelijke ET blijft gering door beperkt aanbod; geen oase-/aquifermodel. | 3%, 2 mm en 8 mm/dag zijn keuzes; geen uniforme woestijnbodem. | Droogte geeft geen regenafvoer; zware herhaalde dagregen kan infiltratie overschrijden. Geen subdagelijkse wolkbreuk. | Geen sneeuw in warme proef; niet alle Sahara-/bergwinters uitgesloten. |
| Griekenland | 5 zomer/1,5 winter volgt seizoensrichting; geen gevalideerde FAO ETo of gewascoëfficiënt. | 45/55%, 25/90 mm zijn voorbeeldverschillen. Geen gewas-, irrigatie- of wortelmodel. | Winteraanvulling en zomeruitputting zijn richtingmatig uitlegbaar; geen lokaal debiet. | Geen standaard-sneeuw; gebergtesneeuw is niet onderzocht. |
| Canada | 2,5/0,1 is opgelegde vraag. Vloeibaar winterbodemwater laat ET toe: nadrukkelijke beperking bij −18 °C. | 75%, 85/60 mm; geen bevroren actieve laag/permafrost of wortelprofiel. | Vertraging door grondwater is modelgedrag, geen voorspelde voorjaarsafvoerpiek. | 100 mm begin-SWE is keuze. Graaddagen zijn empirisch; dooi +5 °C is opgelegd, geen echt voorjaar. |
| Groenland | 0,3/0,1 is vraag, geen berekende sublimatie; zonder vloeibaar water is werkelijke ET nul. Nul ET bewijst geen nul dampverlies in werkelijkheid. | Nul vegetatie/bodem past bij ijskapbinnenland; 5% wateraandeel verdeelt de modelvraag en is een onderwijskeuze, geen gemeten meeroppervlak. | Alleen sneeuwsmeltwater; geen firnretentie, herbevriezing of ijsdynamiek. | 200/300 mm begin-SWE en 3 mm/(°C·dag) zijn keuzes; oud landijs blijft buiten de balans. Geen zeespiegelberekening. |

Bodemwater in mm kan niet rechtstreeks met volumetrisch bodemvocht (m³/m³)
worden vergeleken zonder laagdikte en definitie van beschikbaar water.
Vegetatiebedekking is evenmin LAI. WorldCover-landklassen leveren geen directe
transpiratiecoëfficiënt. Neerslag minus ET is op 30 dagen geen afvoer zonder ΔS.
Een sluitende balans bewijst consistentie, geen juistheid van elke flux.

## Geraadpleegde primaire bronnen

- [NASA POWER-methodologie](https://power.larc.nasa.gov/docs/methodology/),
[meteorologische bronnen](https://power.larc.nasa.gov/docs/methodology/data/sources_meteorology/)
en de vijf vastgelegde API-responsen: 1991–2020, grof rooster, °C en mm/dag.
- [FAO 56, hoofdstuk 8](https://www.fao.org/4/X0490E/x0490e0e.htm) en
[hoofdstuk 5](https://www.fao.org/4/X0490E/x0490e0a.htm), Allen et al. 1998:
referentie-ET, gewasfactoren en vochtstress. Processtructuur, geen regionale
meetwaarden of legitimatie van onze factoren 0,35/0,4.
- [Baker et al. 2021](https://hess.copernicus.org/articles/25/2279/2021/),
Amazone en tien deelstroomgebieden; jaarlijkse/maandelijkse waterbalans-ET,
remote sensing, reanalyse en fluxmetingen; datasets met verschillende perioden.
Niet gebruikt als stationkalibratie of exact lokaal onzekerheidsinterval.
- [ERA5-Land](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-monthly-means?tab=overview),
1950–heden, 9 km native/0,1° product: bodemlagen 0–7, 7–28, 28–100 en
100–289 cm, volumetrisch vocht; fluxen in m waterequivalent. Reanalyse is geen
onafhankelijke directe meting. Geen CDS-meetreeks gedownload of validatie geclaimd.
- [ECCC-normalen](https://climate.weather.gc.ca/climate_normals/), 1991–2020,
stations/composieten met minimaal 15 jaar: mogelijke onafhankelijke controle,
geen nabijheidsveronderstelling op basis van de naam Canada.
- [HNMS](https://www.emy.gr/en/climatic-data): stations-/periodekeuze vereist.
De webpagina bevat onduidelijke neerslagaggregaties; niet gebruikt als numerieke
kalibratie zonder eenduidige eenheid en geselecteerde periode.
- [PROMICE/GEUS](https://promice.org/greenland-ice-sheet/): sneeuw, sublimatie,
herbevriezing, oppervlaktesmelt en ijsdynamiek. Procesbron op ijskapschaal,
geen vaste periode/eenheid voor een lokale voorbeeldvoorraad.
- [ESA WorldCover](https://esa-worldcover.org/en/data-access), 2020/2021, 10 m
landbedekkingsklassen; 2021 v200 mondiale nauwkeurigheid 76,7%, geen lokale
bedekkingsfractie met diezelfde nauwkeurigheid. Niet gelijkstellen aan LAI.
- Atlasbronnen/licenties en schaalconversies: [A4a BRONNEN](../fase-a4a/BRONNEN.md).

## Besluit

Geen aangetoonde massafout of voldoende bronbasis voor een veilige numerieke
herkalibratie gevonden. Wel een duidelijke noodzaak om warme/natte perioden en
niet-gemeten beginvoorraden beter aan leerlingen te duiden. Behoud parameters en
proefroute. Voor latere promotie: definieer per punt een periode/hoogte en doelbereik,
vergelijk ET/afvoer/SWE met onafhankelijke passende producten, leg gevoeligheid en
onzekerheid vast, en toets de interpretatie met echte leerlingen. Een operationeel
klimaatmodel of volledige regionale procesuitbreiding is hiervoor niet vereist.

## Onafgerond model, afgerond weergegeven

Onderstaande waarden zijn **berekend**, geen meetwaarden. Alles in mm over 30 dagen,
behalve begin/eind bodem en sneeuw (mm voorraad). De variatie tussen seizoenen
is een verschil in gekozen beginsituatie. De ET-vraag wordt niet uit T afgeleid.

| Profiel | P | potentiële bovengrens | werkelijke ET | Q | ΔS | bodem begin → eind | sneeuw begin → eind |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| amazone/standaard | 240.00 | 120.00 | 113.14 | 77.93 | 48.93 | 110.00 → 106.93 | 0.00 → 0.00 |
| sahara/standaard | 0.00 | 210.00 | 1.47 | 0.00 | -1.47 | 2.00 → 0.53 | 0.00 → 0.00 |
| griekenland/zomer | 15.00 | 150.00 | 30.65 | 11.98 | -27.63 | 25.00 → 10.35 | 0.00 → 0.00 |
| griekenland/winter | 120.00 | 45.00 | 32.23 | 47.35 | 40.42 | 90.00 → 101.69 | 0.00 → 0.00 |
| canada/zomer | 90.00 | 75.00 | 64.64 | 29.75 | -4.39 | 85.00 → 93.38 | 0.00 → 0.00 |
| canada/winter | 30.00 | 3.00 | 2.10 | 11.98 | 15.92 | 60.00 → 57.90 | 100.00 → 130.00 |
| groenland/zomer | 15.00 | 9.00 | 0.00 | 0.00 | 15.00 | 0.00 → 0.00 | 200.00 → 215.00 |
| groenland/winter | 30.00 | 3.00 | 0.00 | 0.00 | 30.00 | 0.00 → 0.00 | 300.00 → 330.00 |

Baker et al. noemen een oudere stroomgebiedschatting van circa 1058 mm ET per jaar;
afgeleid is dat circa 2,90 mm/dag. De berekende natte Amazoneproef geeft circa
3,77 mm/dag werkelijke ET. Dit ondersteunt hooguit de orde enkele mm per dag;
verschillende periode, gebied en tijdschaal laten geen lokale kalibratie toe.
