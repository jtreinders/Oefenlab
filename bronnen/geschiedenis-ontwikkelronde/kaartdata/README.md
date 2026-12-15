# Kaartgegevens voor Grenzen door de tijd

Deze map bouwt de kaartbestanden voor `site/geschiedenis/tijdreislab/` (issue #1432). Er is geen bouwstap op de server:
de uitkomst staat als gewone JavaScript-bestanden in `site/`.

| Bestand in `site/` | Inhoud | Grootte |
|---|---|---|
| `geschiedenis/land-europa.js` | Natural Earth 1:50m land, meren en rivieren, uitsnede −34…68° OL, 20…74° NB | ± 43 KB |
| `geschiedenis/land-lage-landen.js` | Natural Earth 1:10m land, meren en rivieren, uitsnede −4,5…14,5° OL, 46,5…57,2° NB | ± 57 KB |
| `geschiedenis/tijdreislab/grenzen.js` | gebieden per peiljaar en de historische kust | ± 70 KB |

`geschiedenis/land.js` (1:110m, hele wereld) blijft ongewijzigd. Handelsroutes gebruikt sinds ronde 3 dezelfde drie
detailniveaus, historische kust en zoom als Grenzen door de tijd (`tijdreislab/ondergrond.js` en `tijdreislab/zoom.js`).
De punten staan compact opgeslagen (eerste punt, daarna verschillen in 1/1000 of 1/100 graad);
het bestand pakt ze zelf uit bij het laden.

## Brongegevens ophalen

Alles is **publiek domein** (Natural Earth). Haal de bestanden op in een eigen, lege map buiten de repository:

```sh
mkdir kaartbron && cd kaartbron
npm pack world-atlas@2.0.2 && tar xzf world-atlas-2.0.2.tgz && mv package world-atlas
NE=https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson
for f in ne_10m_lakes ne_10m_lakes_europe ne_10m_rivers_lake_centerlines ne_10m_rivers_europe \
         ne_50m_lakes ne_50m_rivers_lake_centerlines ne_10m_admin_1_states_provinces; do curl -sSO $NE/$f.geojson; done
```

- `world-atlas` 2.0.2 (npm, code ISC, gegevens Natural Earth 4.1.0): land en landsgrenzen 1:10m en 1:50m.
- Natural Earth-GeoJSON (commit `ca96624` van 13-12-2026): meren en rivieren. Die staan niet in een npm-pakket.

## Bouwen en controleren

Nodig: Python 3 met `shapely` 2.1 of nieuwer (GEOS 3.12+ voor `coverage_simplify`).

```sh
python3 bouw.py --data /pad/naar/kaartbron           # schrijft de drie bestanden (± 1–2 minuten)
python3 bouw.py --data /pad/naar/kaartbron --check   # meldt verouderde bestanden
python3 bouw.py --data /pad/naar/kaartbron --alleen grenzen
```

Daarna: `node --test bronnen/geschiedenis-ontwikkelronde/model.test.mjs` (punt-in-polygoon, geen overlap,
historische kust, detail en rivieren).

## Reliëf (schaduw in de bergen)

`relief.py` maakt drie beelden in `site/geschiedenis/`, één per detailniveau van de ondergrond. Elk beeld heeft precies
het bereik van het bijbehorende landbestand. De app (`tijdreislab/ondergrond.js`, `tekenRelief`) tekent het beeld op het land,
onder de gebiedskleuren, met `multiply`: wit verandert niets, alleen de schaduwkant kleurt mee. Het beeld laadt pas na de
eerste tekening; laadt het niet, dan werkt de kaart gewoon zonder reliëf.

| Bestand in `site/geschiedenis/` | Bereik | Grootte |
|---|---|---|
| `relief-lage-landen.webp` | −4,5…14,5° OL, 46,5…57,2° NB | 1140 × 642, ± 21 KB |
| `relief-europa.webp` | −34…68° OL, 20…74° NB | 2040 × 1080, ± 73 KB |
| `relief-wereld.webp` | hele wereld | 2160 × 1080, ± 38 KB |

**Bron:** Natural Earth *Shaded Relief Basic*, `SR_LR` (1:10m, versie 2.0.0, 16200 × 8100, grijswaarden, WGS84),
**publiek domein**, uit de GitHub-repository `nvkelso/natural-earth-raster` (commit `f04832c`, sha256 van `SR_LR.tif`:
`a1eff0fa…bfce54711`). naturalearthdata.com zelf was vanuit de bouwomgeving niet bereikbaar.

```sh
mkdir reliefbron && cd reliefbron
git clone --filter=blob:none --no-checkout --depth 1 https://github.com/nvkelso/natural-earth-raster repo
cd repo && git checkout HEAD -- 10m_rasters/SR_LR      # ± 130 MB
cd ../..   # terug naar deze map
python3 relief.py --bron /pad/naar/reliefbron/repo/10m_rasters/SR_LR/SR_LR.tif           # schrijft de drie beelden (enkele seconden)
python3 relief.py --bron /pad/naar/reliefbron/repo/10m_rasters/SR_LR/SR_LR.tif --check   # meldt verouderde beelden
```

Nodig: Python 3 met Pillow (met WebP) en numpy. Bewerking: de schaduw wordt op de volle resolutie van de bron berekend
(alleen grijswaarden onder het vlakke niveau 206, kleine verschillen tot 8 weggelaten), daarna verkleind (Lanczos) en
gekleurd als warm grijsbruin `#786854` met hoogstens 55 % dekking. WebP kwaliteit 80. De projectie van de app is een gewone
lengte-breedteprojectie (zie `kaart.js`), net als de bron; een uitsnede is dus alleen knippen en verkleinen.
`--check` vergelijkt de beeldinhoud (gemiddeld verschil onder 1 grijswaarde), niet de bytes: een andere libwebp-versie geeft
andere bytes.

## Hoe de gebieden ontstaan

- `handwerk.py` beschrijft per peiljaar een **vorm op het land**:
  - **1993**: Nederland, België en Duitsland uit Natural Earth admin-0.
  - **1815**: Nederland + België + Luxemburg zonder Eupen-Malmedy-Sankt Vith (Pruisisch tot 1920);
    Frankrijk zonder Savoye en Nice (Sardijns 1815–1860).
  - **1923**: Duitsland = huidige grenzen in west en zuid (Eupen-Malmedy, Noord-Sleeswijk, Elzas-Lotharingen
    waren al overgedragen) plus een eigen intekening van het oosten; Polen en Oost-Pruisen eigen intekening.
    Danzig valt in geen enkel gebied (Vrije Stad).
  - **1648**: Republiek = Nederland zonder het huidige Limburg (Opper-Gelre en Overmaas bleven Spaans) en zonder
    Maastricht (tweeherig bestuur). Maastricht is een eigen vlak `Maastricht (gedeeld bestuur)` met de schaduw
    `'gedeeld'` (cirkel van 0,035° rond de stad); de app tekent het gearceerd in de kleuren van de Republiek en Luik. Prinsbisdom Luik in twee delen. Spaanse Nederlanden = rest van België,
    Luxemburg, Limburg en Spaanse delen in het huidige Frankrijk en Duitsland (grof).
  - **1000**: grens West-Francië/rijk langs de Schelde (rivierlijn Natural Earth), Antwerpen en Kamerijk bij het rijk;
    West-Francië tot Saône en Rhône, behalve Lyon en het Lyonnais (bij Bourgondië); het koninkrijk Bourgondië, Moravië en de Slavische gebieden ten oosten van
    de Elbe vallen erbuiten.
  - **125**: limes langs de Oude Rijn (Katwijk–Utrecht–Wijk bij Duurstede), de Nederrijn en de Rijn
    (rivierlijnen Natural Earth) tot Rheinbrohl, dan Taunus/Wetterau, Main, Odenwald, Neckar, Alb en de Donau;
    Dacia met de Olt; Brittannië tot de Muur van Hadrianus.
- `bouw.py` neemt van elke vorm het land, voegt een strook zee toe (zodat eilanden meekleuren), haalt overlap weg
  en vereenvoudigt alle gebieden van één peiljaar **samen** (`coverage_simplify`, 0,003°). Daardoor zijn gedeelde
  grenzen in beide gebieden precies gelijk. Eilanden en gaten worden met een heen-en-terugbrug aan één ring gekoppeld;
  het formaat in `atlas.js` blijft `[naam, [[lon,lat],…], kleur?]`.
- De app knipt de kleur af op het land van de ondergrond. De zeestrook is dus niet zichtbaar.

## Historische kust

Water dat er in een peiljaar was maar nu land is (`kust()` in `handwerk.py`), met de jaren waarin het water was:
Zuiderzee 1170–1932 (de omtrek van het huidige IJsselmeer en Markermeer uit Natural Earth, plus de Noordoostpolder
en de plek van de Afsluitdijk; Urk en Schokland blijven eiland), Wieringermeer tot 1930, Amsteldiep tot 1924,
het open IJ tot 1872, de Haarlemmermeer 1500–1852, Noordoostpolder tot 1942, Oostelijk Flevoland tot 1957,
Zuidelijk Flevoland tot 1968. Voor 1170: een grove schets van het Flevomeer/Almere met het Vlie.
Het IJsselmeer uit Natural Earth verschijnt pas vanaf 1932.
Niet historisch getekend: Waddenkust, Zeeland, Dollard, Lauwerszee, Biesbosch.

## Eerlijk over de nauwkeurigheid

De eigen lijnen zijn **getekend uit historische kennis met plaatsen als ijkpunt**, niet overgetrokken van een
gescande kaart: de scans van Shepherd (Perry-Castañeda Library, Wikimedia) waren vanuit de bouwomgeving toen niet
bereikbaar. Sinds 14-12-2026 kan dat wel; zie *Lijnen controleren tegen Shepherd* hieronder. Shepherd, *Historical Atlas* (1911/1923, publiek domein) is de bedoelde controlebron. Afwijkingen van
enkele kilometers zijn normaal; de grenzen van 1000 en 1648 buiten de Lage Landen zijn grof.

**Controle 14-12-2026.** De lijnen van 125, 1000 en 1648 zijn vergeleken met Shepherd (Perry-Castañeda Library):
*Reference Map of the European Provinces of the Roman Empire* (p. 38-39), *Europe and the Byzantine Empire about 1000*
(p. 58-59) en *Central Europe about 1648* (p. 122-123). Ze kloppen in hoofdlijnen. Aangepast: Lyon en het Lyonnais
hoorden in 1000 bij Bourgondië, niet bij West-Francië. Bewust zo gelaten: West-Artois in 1648 (door Frankrijk bezet,
pas in 1659 afgestaan).
Er is geen gegevens uit beschermde atlassen of datasets (Euratlas, historical-basemaps, CShapes) gebruikt.

## Lijnen controleren tegen Shepherd (`shepherd.py`)

Sinds 14-12-2026 zijn de scans van de Perry-Castañeda Library wél bereikbaar vanuit de bouwomgeving. `shepherd.py` legt
onze gebieden over een scan, zodat je per peiljaar met één beeld ziet of de lijnen kloppen. De scans en de beelden komen
**niet** in de repository; zet ze in een eigen map.

```sh
python3 shepherd.py haal --scans /pad/naar/scans                    # downloadt de platen
python3 shepherd.py over --scans /pad/naar/scans --uit /pad/naar/uit  # vergelijk-<jaar>.jpg per peiljaar
python3 shepherd.py over --scans … --uit … --jaar 1648               # één peiljaar
```

- **Georeferentie.** Per plaat staan in `shepherd.py` ijkpunten: plaatsen waarvan het stadsteken met de hand op de volle
  scan is afgelezen, met hun echte lengte en breedte. Een tweedegraads functie zet lengte en breedte om naar pixels.
- **Controle.** Het script meldt per ijkpunt de afwijking en stopt als het gemiddelde boven 5 pixels komt (dan is een
  ijkpunt verkeerd afgelezen). Een ijkpunt met meer dan 10 pixels afwijking krijgt de melding *controleer*.
- **Het beeld.** De scan iets lichter, met daarover de randen van onze gebieden (de strook zee die `bouw.py` toevoegt,
  is ook zichtbaar), de afgelezen ijkpunten (+) en waar de functie ze neerlegt (o).

| Peiljaar | Plaat | Ijkpunten | Gemiddelde afwijking |
|---|---|---|---|
| 1000 | *Europe and the Byzantine Empire about 1000* | 18 (Oxford tot Praag en Barcelona) | 3,6 px |
| 1648 | *Central Europe about 1648* | 11 (Norwich tot Hamburg en Frankfurt) | 2,1 px |
| 1579 | *The Netherlands 1559–1609* (p. 117, uitgave 1923; 1 : 3 000 000, grens 7 px) | 12 (Den Haag tot Metz en Rijsel) | 5,2 px |

**1579.** De Unie van Utrecht volgt de moderne provinciegrenzen (`ne_10m_admin_1_states_provinces`, via `bron.provincies`);
de Unie van Atrecht is eigen intekening en ligt bij de vergelijking binnen enkele kilometers van Shepherd. Zes steden die
in 1579 kort bij Utrecht hoorden, zijn cirkels van 0,035° met arcering `kort` (zie `STEDEN_1579` in `handwerk.py`).

125 heeft nog geen ijkpunten: in het kaartje van het Rijngebied zijn de stadstekens moeilijk af te lezen. Nieuwe
peiljaren (1477, 1579, 1795, 1839) krijgen hun plaat en ijkpunten op dezelfde manier.

## Oude kaarten in de app (Shepherd)

Bij 125, 1000 en 1648 opent de knop *Bekijk de oude kaart* een scan uit Shepherd (uitgave 1926, publiek domein) in een venster
met zoomen en schuiven (`tijdreislab/kaartvenster.js`, teksten in `tijdreislab/oude-kaarten.js`).

| Bestand in `site/geschiedenis/tijdreislab/` | Scan (Perry-Castañeda Library) | Pagina's | Grootte |
|---|---|---|---|
| `oude-kaarten/shepherd-125.jpg` | `european_provinces_rome.jpg` (2301 × 1798) | p. 38-39 | 2000 × 1563, ± 727 KB |
| `oude-kaarten/shepherd-1000.jpg` | `europe_byzantine_empires.jpg` (2332 × 1788) | p. 58-59 | 2000 × 1533, ± 559 KB |
| `oude-kaarten/shepherd-1648.jpg` | `central_europe_1648.jpg` (2314 × 1880) | p. 122-123 | 2000 × 1625, ± 761 KB |

Bron: <https://maps.lib.utexas.edu/maps/historical/history_shepherd_1923.html>. De hele kaart blijft staan, met legenda en
bijkaartjes (het kaartje van het Rijngebied bij 125 is juist handig voor de Lage Landen). Bewerking met Pillow:
Gaussiaanse vervaging 0,45 px (minder papierkorrel, kleiner bestand), verkleinen tot 2000 px breed (Lanczos),
JPEG kwaliteit 74, progressief. Twee bestanden zijn groter dan 600 KB; scherper comprimeren maakte de kleine letters
onleesbaar. De app laadt een scan pas als de leerling op de knop drukt.

```python
from PIL import Image, ImageFilter
src = Image.open('central_europe_1648.jpg').convert('RGB')
im = src.filter(ImageFilter.GaussianBlur(0.45)).resize((2000, round(src.height * 2000 / src.width)), Image.LANCZOS)
im.save('shepherd-1648.jpg', 'JPEG', quality=74, optimize=True, progressive=True)
```
