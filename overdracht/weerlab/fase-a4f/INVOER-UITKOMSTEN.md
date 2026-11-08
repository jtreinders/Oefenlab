# A4f — traceerbare invoer en uitkomsten

Alle acht profielen van de vijf regio’s. Eenheid voorraad en cumulatieve flux: mm water over hetzelfde modelgebied (1 mm = 1 liter/m²). Temperatuur °C; dagvraag, P en doorlatendheid mm/dag; fracties dimensieloos. Periode: 30 identieke modeldagen, geen kalendermaand. Ruimtelijke schaal: homogeen onderwijsreservoir zonder vastgelegde oppervlakte of bodemlaagdikte; het kaartpunt is context, geen stroomgebied.

Bron: `bronnen/weerlab/regionale-profielen.mjs`, aangevuld met defaults uit `kern/regionaal-water.mjs`. Alle invoer hieronder is een **onderwijsparameter**. De uitkomsten zijn **berekend**. Geen rij is een observatie.

| Profiel | T | P/dag | ET-bovengrens/dag | vegetatie | wateraandeel | doorlatendheid |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| amazone/standaard | 27.00 | 8.00 | 4.00 | 0.90 | 0.12 | 25.00 |
| sahara/standaard | 32.00 | 0.00 | 7.00 | 0.03 | 0.00 | 8.00 |
| griekenland/zomer | 27.00 | 0.50 | 5.00 | 0.45 | 0.03 | 12.00 |
| griekenland/winter | 10.00 | 4.00 | 1.50 | 0.55 | 0.03 | 12.00 |
| canada/zomer | 15.00 | 3.00 | 2.50 | 0.75 | 0.15 | 12.00 |
| canada/winter | -18.00 | 1.00 | 0.10 | 0.75 | 0.15 | 12.00 |
| groenland/zomer | -5.00 | 0.50 | 0.30 | 0.00 | 0.05 | 0.00 |
| groenland/winter | -25.00 | 1.00 | 0.10 | 0.00 | 0.05 | 0.00 |

Alle profielen delen capaciteit 150 mm, oppervlakteafvoerfractie 0,8/dag en grondwaterafvoerfractie 0,03/dag. Intern vast: bodemvraagfactor 0,35, vochtstress onder 0,4×capaciteit, percolatie boven 0,6×capaciteit met factor 0,2/dag; smeltfactor 3 mm/(°C·dag), sneeuwfractie lineair tussen −2 en +4 °C. Geen regionale kalibratie of gemeten parameteronzekerheid.

| Profiel | P | ET-vraag bij bedekking | werkelijke ET | Q | ΔS | oppervlak begin→eind | bodem begin→eind | grondwater begin→eind | sneeuw begin→eind (SWE) |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| amazone/standaard | 240.00 | 113.14 | 113.14 | 77.93 | 48.93 | 8.00→0.00 | 110.00→106.93 | 45.00→105.00 | 0.00→0.00 |
| sahara/standaard | 0.00 | 77.60 | 1.47 | 0.00 | -1.47 | 0.00→0.00 | 2.00→0.53 | 0.00→0.00 | 0.00→0.00 |
| griekenland/zomer | 15.00 | 97.98 | 30.65 | 11.98 | -27.63 | 1.00→0.00 | 25.00→10.35 | 20.00→8.02 | 0.00→0.00 |
| griekenland/winter | 120.00 | 32.23 | 32.23 | 47.35 | 40.42 | 3.00→0.00 | 90.00→101.69 | 35.00→66.73 | 0.00→0.00 |
| canada/zomer | 90.00 | 64.64 | 64.64 | 29.75 | -4.39 | 8.00→0.00 | 85.00→93.38 | 35.00→30.23 | 0.00→0.00 |
| canada/winter | 30.00 | 2.59 | 2.10 | 11.98 | 15.92 | 0.00→0.00 | 60.00→57.90 | 20.00→8.02 | 100.00→130.00 |
| groenland/zomer | 15.00 | 3.44 | 0.00 | 0.00 | 15.00 | 0.00→0.00 | 0.00→0.00 | 0.00→0.00 | 200.00→215.00 |
| groenland/winter | 30.00 | 1.15 | 0.00 | 0.00 | 30.00 | 0.00→0.00 | 0.00→0.00 | 0.00→0.00 | 300.00→330.00 |

Q = oppervlakkige afstroming + grondwateruitvoer. ΔS telt alle vier voorraden. Smelt, infiltratie en percolatie zijn interne overdrachten. ET telt waterverdamping + bodemverdamping + transpiratie. Sneeuw is waterequivalent, geen sneeuwhoogte of oud landijs.

## Klimaatvergelijking

Bron: vastgelegde NASA POWER/MERRA-2 maandnormalen 1991–2020 uit A4e. DJF/JJA zijn hier expliciete vergelijkvensters, geen achteraf gekozen passend klimaat. Voor de twee standaardprofielen worden alle twaalf maanden getoond. Band = minimum/maximum van kalendermaandnormalen, **geen interval voor dagelijks weer of onzekerheid**. Reanalyse op grof rooster (circa 0,5°×0,625°), geen lokale waarneming.

| Profiel | lon, lat | maanden | bron T-bereik | model T | bron P-bereik mm/dag | model P/dag |
| --- | --- | --- | --- | ---: | --- | ---: |
| amazone/standaard | [-64.75, -3.25] | 1,2,3,4,5,6,7,8,9,10,11,12 | 25.62–26.72 | 27.00 | 4.03–10.58 | 8.00 |
| sahara/standaard | [13.25, 24.75] | 1,2,3,4,5,6,7,8,9,10,11,12 | 9.32–29.92 | 32.00 | 0.00–0.19 | 0.00 |
| griekenland/zomer | [22.75, 37.75] | 6,7,8 | 22.56–25.39 | 27.00 | 0.57–0.76 | 0.50 |
| griekenland/winter | [22.75, 37.75] | 12,1,2 | 5.29–6.74 | 10.00 | 2.39–2.84 | 4.00 |
| canada/zomer | [-105.25, 58.75] | 6,7,8 | 12.96–15.55 | 15.00 | 2.50–2.94 | 3.00 |
| canada/winter | [-105.25, 58.75] | 12,1,2 | -27.48–-23.68 | -18.00 | 0.68–0.77 | 1.00 |
| groenland/zomer | [-42.25, 75.25] | 6,7,8 | -16.24–-12.02 | -5.00 | 0.51–0.68 | 0.50 |
| groenland/winter | [-42.25, 75.25] | 12,1,2 | -40.16–-38.94 | -25.00 | 0.26–0.29 | 1.00 |

Een afwijking van deze band bewijst geen onmogelijke afzonderlijke periode. Wel verbiedt ze de claim dat het profiel zonder verdere onderbouwing een plaatselijk seizoensgemiddelde is. Beginbodemwater, grondwater en SWE hebben geen passende lokale meetreeks; geen numerieke validatie daarvan geclaimd. Volledige parameters, componentfluxen en voorraden staan onafgerond in [resultaten.json](resultaten.json).
