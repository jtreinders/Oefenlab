# Geografische bronnen en bewerkingen — A4a

Download en controle: 29 oktober 2026. De browser gebruikt uitsluitend meegeleverde bestanden. Er zijn geen externe runtimebibliotheken, kaarttegels, API's of live weergegevens. Deze drie lagen zijn verschillende soorten informatie; ze vormen samen geen mondiaal rekenmodel.

## Kustlijnen: Natural Earth

- Dataset: **Natural Earth 1:110m Land**, versie van `natural-earth-vector`, bestand `geojson/ne_110m_land.geojson`.
- Vastgelegde broncommit: `693f11422f4e08d2da4566b854dda53eb7c39fb3`.
- Download: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/693f11422f4e08d2da4566b854dda53eb7c39fb3/geojson/ne_110m_land.geojson
- Bron en rechten: https://www.naturalearthdata.com/about/terms-of-use/ — **publiek domein**. Naamsvermelding opgenomen, ook al is zij niet verplicht.
- Bewerking: alle 127 landpolygonen, inclusief eilanden en Antarctica, naar SVG-paden. Coördinaten afgerond op 0,01 SVG-eenheid (0,0025°); geen extra geometrische vereenvoudiging. Niet alle kleine eilanden passen in deze bronschaal. Geen landsgrenzen of territoriale claims.
- Projectie: Plate Carrée, `x = (lengte + 180) × 4`, `y = (90 − breedte) × 4`, wereldvlak 1440 × 720. Breedte- en lengtegraden vormen rechte lijnen. Oppervlakken zijn niet getrouw: de poolgebieden worden relatief groot. Geen Mercatorclaim of afstandsschaal buiten de evenaar.
- Rasterlagen worden op dezelfde geografische extent gelegd. Klimaatkleuren worden aan de kustlijn geknipt; neerslag omvat ook oceanen.

## Köppen: Beck et al. (2018)

- Beck, H.E., Zimmermann, N.E., McVicar, T.R., Vergopolan, N., Berg, A. & Wood, E.F. (2018). *Present and future Köppen-Geiger climate classification maps at 1-km resolution*. Scientific Data 5, 180214. https://doi.org/10.1038/sdata.2018.214
- Dataset en licentie: https://doi.org/10.6084/m9.figshare.6396959 — **Creative Commons Attribution 4.0 International**, https://creativecommons.org/licenses/by/4.0/ . De dataset-API bevestigt deze licentie: https://api.figshare.com/v2/articles/6396959 . Geen afgeleide licentie of toestemming aangenomen van een andere Köppenkaart.
- Download archief `Beck_KG_V1.zip`: https://ndownloader.figshare.com/files/12407516 . Gebruikt: **`Beck_KG_V1_present_0p5.tif`**, niet de toekomstige kaart en niet de confidencekaart. Het gebruikte 0,5°-product is door de auteurs geleverd naast hun fijnere producten. We hebben het 1-km-raster niet zelf naar 0,5° geaggregeerd.
- Referentieperiode: **1980–2016**. 720 × 360 cellen, noord naar zuid, west naar oost; geen data = code 0. Het is een classificatie van klimaatgemiddelden, geen voorspelling of weerbeeld.
- Bewerking: oorspronkelijke codes 1–30 blijven integraal en verliesvrij run-length-gecodeerd in `beeld/werelddata.mjs`. Hoofdletter levert A–E. `wereld-klimaat.png` vertaalt alleen die hoofdgroepen naar het Oefenlab-palet; typegrenzen binnen een hoofdgroep worden daardoor niet getoond. Geen synthetische breedtebanden of handgetekende klimaatvlakken.
- Bronnenlegenda blijft beschikbaar in het gedownloade archief. Voorbeeldcodes gecontroleerd via het werkelijke raster:

| Locatie | Lengte | Breedte | Rastercode | Type |
| --- | ---: | ---: | ---: | --- |
| Amazonegebied | −64,75° | −3,25° | 1 | Af |
| Sahara | 13,25° | 24,75° | 4 | BWh |
| Griekenland | 22,75° | 37,75° | 8 | Csa |
| Binnenland Canada | −105,25° | 58,75° | 27 | Dfc |
| Groenlandse ijskap | −42,25° | 75,25° | 30 | EF |

Dit zijn rastercelcentra binnen de genoemde gebieden, geen claims dat het hele land dit type heeft. De ijskap is EF; Groenlandse kusten kunnen ET zijn. Dfc is een subarctisch voorbeeld binnen D; Csa is mediterraan en vertegenwoordigt niet de hele groep C. Het raster zelf geeft geen gemeentelijke precisie.

## Neerslag: GPCP v2.3 / NOAA PSL

- Dataset: *GPCP Version 2.3 Combined Precipitation Dataset (Final)*, maandgemiddelde neerslagsnelheid. Combinatie van satellietgegevens en regenmeters; boven land heeft GPCC een belangrijke bijdrage.
- Productinformatie: https://psl.noaa.gov/data/gridded/data.gpcp.html
- Bronbestand: https://downloads.psl.noaa.gov/Datasets/gpcp/precip.mon.mean.nc . Het bestand groeit door; de checksum in `werelddata.mjs` identificeert de werkelijk gebruikte download. Datums na 2020, waaronder latere interimdata, zijn niet gebruikt.
- Referentie: Adler et al. (2003), *The Version-2 Global Precipitation Climatology Project (GPCP) Monthly Precipitation Analysis (1979–Present)*, Journal of Hydrometeorology 4, 1147–1167. Versie-update: Adler et al. (2018), *The Global Precipitation Climatology Project (GPCP) Monthly Analysis (New Version 2.3) and a Review of 2017 Global Precipitation*, Atmosphere 9, 138, https://doi.org/10.3390/atmos9040138 .
- Naamsvermelding: **GPCP precipitation data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov**.
- Gebruik: NOAA PSL biedt deze gegevens vrij beschikbaar aan met bronvermelding volgens de gebruiksinformatie van de productpagina. NOAA-disclaimer: https://www.noaa.gov/disclaimer . Dit is geen claim dat een aparte CC-licentie geldt; NOAA-logo's zijn niet overgenomen. Geen garantie over juistheid of geschiktheid.
- Resolutie: **2,5°**, 144 × 72, circa 280 km noord-zuid; cellen worden richting de polen oost-west smaller. Deze wereldschaal beschrijft geen lokale buien, regenschaduw in kleine gebergten of neerslag op een schoolplein. Poolneerslag kent grote onzekerheid.
- Bewerking: exact **360 maanden, januari 1991 t/m december 2020**. Per cel `som(mm/dag × werkelijke dagen van de maand) / 30`. Eenheid daarna **mm/jaar**, dus geen ongewogen gemiddelde van maanden en geen mm/dag met een mm/jaar-label. Alle geselecteerde cellen zijn aanwezig; ontbrekende waarden zijn niet als nul ingevuld.
- Bron loopt zuid → noord en 0 → 360°. Rijvolgorde omgekeerd en kolommen 72 plaatsen geroteerd naar −180 → 180°. Getallen afgerond op 0,01 mm/jaar in de lokale module. Profielpaneel rondt af op 10 mm/jaar en vermeldt de grove broncel.
- Weergave: zes klassen `<250`, `[250,500)`, `[500,1000)`, `[1000,2000)`, `[2000,3000)`, `≥3000` mm/jaar. Geen geografische interpolatie of lokale details toegevoegd. Rastercellen blijven zichtbaar. Klimaat en neerslag hebben verschillende referentieperioden en resoluties: geen directe validatie van de ene met de andere.
- Als beide datalagen aanstaan, staat Köppen met 55% dekking boven de neerslag. De interface waarschuwt dat kleuren mengen en adviseert één laag voor het aflezen van een legenda.

## Mondiale circulatie: eigen onderwijsdiagram

Geen meetdata, gemiddelde windsnelheid of actuele ITCZ-positie. Eigen pijlen voor noordoost-/zuidoostpassaat, westenwinden en polaire oostenwinden. Richting is waarheen lucht beweegt; windnamen noemen de herkomst. Referentieband ITCZ rond 0°, met zichtbare waarschuwing dat de werkelijke ligging seizoensafhankelijk en niet overal gelijk is. Dit schema beschrijft niet de lokale wind op elk punt, de volledige moesson of plaatselijke Groenlandse valwinden.

Inhoudelijke referentie: UCAR Center for Science Education, *Global Atmospheric Circulation*, https://scied.ucar.edu/learning-zone/how-weather-works/global-air-atmospheric-circulation . Geen UCAR-afbeelding of tekst gekopieerd; pijlen zijn zelf opgebouwd. Dit schema mag in A4c pas vervangen worden door een dynamisch model na expliciete aannames en validatie.

## Reproduceren en integriteit

1. Download Natural Earth als `land.json`, het genoemde Beck-archief en GPCP als `precip.nc` in een werkmap buiten de publicatiekopie.
2. Pak `Beck_KG_V1_present_0p5.tif` uit het Beck-archief uit.
3. Ontwikkelomgeving: Python met `numpy`, `Pillow`, `rasterio`, `netCDF4`. Dit zijn uitsluitend ontwikkelgereedschappen; geen nieuwe dependency voor browser of server.
4. `python3 bronnen/weerlab/tests/maak-werelddata.py /pad/naar/werkmap` genereert de module en twee PNG's.
5. `python3 bronnen/weerlab/build.py` bouwt de sitekopie. Daarna `node bronnen/weerlab/tests/wereld.mjs` en `python3 bronnen/weerlab/tests/structure.py`.

De SHA-256's van de drie werkelijk gebruikte bronbestanden staan in de gegenereerde module en in `bronmanifest.json`. Alle 30 Köppencodes en alle 10.368 berekende GPCP-celwaarden blijven in die module reproduceerbaar beschikbaar. De grote maandelijkse bronfile wordt niet nogmaals in de repository opgeslagen. Een gewijzigde upstream-download moet op checksum, periode en inhoud worden beoordeeld; geen automatische actualisering van de klimaatperiode.
