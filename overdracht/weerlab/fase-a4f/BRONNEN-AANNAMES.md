# A4f — bronnen en aannamen

7 november 2026. Bronnen zijn geen uitwisselbare lokale meetreeksen. Hieronder
staat expliciet wat wel en niet wordt vergeleken. Geen parameter is passend
gemaakt; er zijn geen nieuwe gekalibreerde onzekerheidsintervallen.

| Bron | Soort, periode, schaal, eenheid | Gebruik en beperking |
| --- | --- | --- |
| [NASA POWER/MERRA-2](https://power.larc.nasa.gov/docs/methodology/data/sources_meteorology/) | Reanalyse, 1991–2020; circa 0,5°×0,625°; maandgemiddelde T2M °C en PRECTOTCORR mm/dag op vijf kaartpunten | Bestaande A4e-responsen hergebruikt, niet opnieuw gedownload. URL, coördinaten, metadata en oorspronkelijke hashes: [A4e register](../fase-a4e/bronnen/nasa-samenvatting.json). DJF/JJA-banden en verschillen staan in [invoer/uitkomsten](INVOER-UITKOMSTEN.md). Geen observatie of dagelijkse onzekerheidsband. |
| [FAO 56, hoofdstuk 1, tabel 2](https://www.fao.org/4/X0490E/x0490e04.htm), Allen et al. 1998 | Algemene agroklimatische ordebanden referentiegras-ET, mm/dag; geen locatie of vaste meetperiode | Opnieuw opgehaald. Tropisch vochtig: 3–5 bij circa 20 °C en 5–7 bij >30 °C; tropisch droog 6–8 bij >30 °C; gematigd vochtig 1–2 bij circa 10 °C en 2–4 bij circa 20 °C; gematigd droog 4–7 bij circa 20 °C. FAO zegt expliciet: niet bedoeld voor directe toepassing. Modelvraag is bovendien geen berekende FAO ETo. |
| [FAO 56, hoofdstuk 8](https://www.fao.org/4/X0490E/x0490e0e.htm) | Proceskader bodemwaterstress en gewas-ET | Uit A4e overgenomen procesreferentie, geen nieuwe download of kalibratie. Ondersteunt onderscheid vraag/aanbod, niet onze vaste stressdrempel of factoren. |
| [Baker et al. 2021](https://hess.copernicus.org/articles/25/2279/2021/) | Peer-reviewed Amazone- en deelstroomgebiedvergelijking, jaar/maand, mm/jaar; datasets met verschillende perioden | Artikel-XML opnieuw gelezen. Introductie citeert Swann & Koven 2017: 1058 mm/jaar; Maeda et al. 2017: 986–1497 mm/jaar tussen vijf deelstroomgebieden. Dit is een ruimtelijk/literatuurbereik, geen lokaal betrouwbaarheidsinterval. Omgerekend circa 2,70–4,10 mm/dag; model 3,77 mm/dag valt in dezelfde orde, maar een natte 30-daagse proef is niet gevalideerd door een jaargemiddelde. |
| [Hock 2003](https://doi.org/10.1016/S0022-1694(03)00257-9) | Empirisch temperatuurindexmodel sneeuw/ijs, graaddagfactor mm/(°C·dag) | Bestaande bron van de sneeuwkern. Geen nieuw lokaal factorbereik geclaimd. Factorproeven 0/2/3/6 zijn exploraties van de bestaande maandkern, geen geverifieerde onzekerheidsmarge. Dagkern heeft vaste factor 3. |
| [ERA5-Land](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-monthly-means?tab=overview) | Reanalyse; lagen 0–7/7–28/28–100/100–289 cm; volumetrisch bodemvocht en fluxen | Kandidaat uit A4e, geen lokale reeks hier opgehaald. Zonder laagdefinitie is vergelijking met modelvoorraad in mm ongeldig. Niet als geslaagde validatie opgevoerd. |
| [PROMICE/GEUS](https://promice.org/greenland-ice-sheet/) | Meet-/procesinformatie over Groenlandse ijskap; plaats en periode afhankelijk van product | Overgenomen procesbron; geen punt-SWE-reeks gebruikt. Sublimatie, firnretentie, herbevriezing en oud landijs ontbreken in de kern. |
| [ECCC-normalen](https://climate.weather.gc.ca/climate_normals/), [HNMS](https://www.emy.gr/en/climatic-data) | Stationsnormalen; exacte station/hoogte/eenheid en periode nodig | Vervolgbronnen, geen nieuwe cijfers overgenomen. Yellowknife is geen vervangende meting voor het Canadese kaartpunt; Athene evenmin voor de Griekse roosterhoogte. |

De twee nieuwe HTTP-downloads en hashes staan in [broncontrole.json](broncontrole.json).
De bronpagina's blijven extern; model en tests laden geen netwerk. Eerder
gecontroleerde bronnen zijn herkenbaar als hergebruik, niet als nieuwe verificatie.

## Vergelijking per regio

| Regio | T/P | Verdampingsvraag/ET | Bodem en afvoer | Sneeuw |
| --- | --- | --- | --- | --- |
| Amazone | 27 °C iets boven maandnormalen 25,62–26,72; 8 mm/dag binnen 4,03–10,58 | Vraag 4 past in globale FAO-orde, zonder interpolatie naar lokaal ETo. Werkelijke 3,77 mm/dag vergelijkbaar met literatuurorde | 110 mm beginbodem, 45 mm grondwater en afvoercoëfficiënten niet gemeten; Q=77,93 mm/30 dagen niet toetsen als rivierdebiet | Warm voorbeeld geeft geen sneeuw; geen Andesclaim |
| Sahara | 32 °C boven maandnormalen, warme droge periode mogelijk; 0 P is experimentele droogte | Vraag 7 in FAO warme droge orde 6–8; ET slechts 1,47 mm per 30 dagen uit beginwater | 2 mm beginbodem doorslaggevend; geen oase, aquifer of betrouwbare stormafvoer | Geen sneeuw in warme proef; geen uitspraak over bergwinter |
| Griekenland | Zomerrichting plausibel; winter 10 °C/4 mm per dag boven DJF 5,29–6,74 °C/2,39–2,84 mm per dag | Vraag 5/1,5 heeft seizoensrichting en globale FAO-orde; geen lokaal ETo of gewasmodel | 25/90 mm beginwater en Q niet geijkt; winter is een warme/natte keuze, geen normaal | Gebergtesneeuw niet gevalideerd |
| Canada | Zomer vergelijkbaar; winter −18 °C warmer dan DJF −27,48 tot −23,68 | Zomervraag 2,5 in globale gematigde orde. Geen FAO-band gebruikt voor winter; vloeibare winter-ET niet gevalideerd | Geen bodemvorst/permafrost; winter-Q uit 20 mm gekozen grondwater, geen regionale afvoervoorspelling | Accumulatierichting klopt; begin-SWE 100 mm en dooidagen niet lokaal geijkt |
| Groenland | Winter −25 °C versus DJF −40,16 tot −38,94; P 1 versus 0,26–0,29. Zomer −5 °C warmer dan JJA −16,24 tot −12,02 | Geen passende FAO-grasband voor ijskap. ET=0 door ontbrekend vloeibaar aanbod is geen schatting van sublimatie | Geen minerale bodem past bij binnenland; Q/firn/landijs niet gevalideerd | Sneeuwaccumulatie kwalitatief; begin-SWE 200/300 mm onderwijskeuze. Geen ijsmassa/zeespiegelclaim |

## Volledig aannamenregister

Alle acht invoerprofielen, defaults en begin/eindvoorraden staan in
[INVOER-UITKOMSTEN.md](INVOER-UITKOMSTEN.md) en de ongeronde JSON. Hun periode
is 30 modeldagen; ruimtelijke schaal homogeen reservoir, zonder vastgelegde
laagdikte of oppervlak. Geen profielgetal is een lokale waarneming.

De kern veronderstelt daggemiddelden, één voorraad per compartiment, voorgeschreven
P en ET-vraag, gelijke aanbodfactor voor plant/bodem, infiltratie vóór land-ET,
percolatie na ET en daarna beide afvoerroutes. Geen interceptie, atmosferische
terugkoppeling, stralingsbalans, wortelprofiel, capillaire aanvoer, irrigatie,
externe rivier, bevroren bodem, sublimatie, herbevriezing of oud landijs.
Vaste numerieke factoren en eenheden zijn opgenomen in de invoertabel.
De kaartlagen zijn afzonderlijke bronnen, niet de afleiding van deze profielen.

Er ontbreekt voor **alle vijf regio's** een passende onafhankelijke reeks voor
bodemvoorraad, lokale ET, Q en SWE (waar relevant). Dat is een gerapporteerde
validatiegrens, geen met een gezaghebbende procesbron gesloten datagat.
