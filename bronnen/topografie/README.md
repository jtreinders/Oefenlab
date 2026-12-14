# Topografie: herkomst en bouw van de kaartgegevens

De app staat in `site/aardrijkskunde/topografie/`. De kaartgegevens (`data-nederland.js`, `data-europa.js`,
`data-wereld.js`) worden gemaakt met `bouw.py`. Pas ze niet met de hand aan.

## Opnieuw bouwen

```sh
python3 bronnen/topografie/haal.py --map /pad/buiten/de/repo/topobron   # eenmalig ophalen (±170 MB)
python3 bronnen/topografie/bouw.py --data /pad/buiten/de/repo/topobron
python3 bronnen/topografie/bouw.py --data /pad/buiten/de/repo/topobron --check   # controle: klopt site/ nog?
node --test bronnen/topografie/tests/model.test.mjs
```

Nodig: Python 3 met `shapely` 2.1 of nieuwer, en node 22. De downloads komen in een eigen map buiten de repository.

## Bronnen en licenties

| Gegevens | Bron | Licentie |
|---|---|---|
| Landen (1:110m, 1:50m, 1:10m), hoofdsteden, zeeën en oceanen, rivieren, gebergten, werelddelen, meren | [Natural Earth](https://www.naturalearthdata.com/), GeoJSON van `github.com/nvkelso/natural-earth-vector` | publiek domein |
| Provincies | PDOK, Kadaster Bestuurlijke Gebieden (`api.pdok.nl/kadaster/bestuurlijkegebieden`) | CC BY 4.0 |
| Gemeenten (inwoners, land en water), buurten (inwoners, adressendichtheid) | PDOK, CBS Wijken en Buurten 2024 (`api.pdok.nl/cbs/wijken-en-buurten-2024`) | CC BY 4.0 |
| Reliëf | kopie van `site/geschiedenis/relief-*.webp` (Natural Earth Shaded Relief) | publiek domein |

Geen OpenStreetMap, Geofabrik, lesmethode of atlas.

## Keuzes

- **Lijsten** staan in `namen.py`, met de reden erbij. Grote steden: de 25 grootste gemeenten (CBS, 1 januari 2024) zonder
  Haarlemmermeer, Zaanstad en Westland. Wereld: de 20 grootste landen naar oppervlakte plus de 15 grootste naar inwoners.
- **Namen**: `NAME_NL` uit Natural Earth alleen voor landen; die is bij gebergten en gebieden onbetrouwbaar
  (Tatra → "Krzemionki Zakrzowskie", Apennijnen → "Ligurischer Apennin", IJsland → "Islandia"). Hoofdsteden, zeeën, rivieren,
  gebergten, werelddelen en oceanen hebben daarom een eigen, met de hand gecontroleerde tabel.
- **Bewust weggelaten**: de dwergstaten van Europa (te klein om aan te wijzen); de hoofdstad van Indonesië (verhuizing
  naar Nusantara is nog niet afgerond); Zuid-Afrika (drie hoofdsteden) en Tanzania (Natural Earth geeft Dar es Salaam,
  het is Dodoma) zouden bij koppelen weggelaten worden, maar staan nu niet in de lijst met grote landen.
  Kazachstan: Natural Earth zegt Nur-Sultan, de app zegt Astana.
- **Ligging van een stad**: gewogen midden van de buurten van de gemeente, gewicht inwoners × adressendichtheid².
  Zo telt het drukke centrum en niet de dorpen in dezelfde gemeente.
- **Nederland**: de provincies zijn PDOK-provincies, afgeknipt op het land van de CBS-gemeenten. Het water van de
  CBS-gemeenten (water = JA) levert IJsselmeer, Markermeer, Ooster- en Westerschelde, Grevelingen en Haringvliet;
  welk vlak welk water is, staat in `namen.py` als een punt dat er zeker in ligt. Waddenzee en Noordzee komen uit Natural Earth.
- **Rijn en Waal**: Natural Earth noemt de Waal tot Gorinchem "Rhine". `bouw.py` knipt die lijn bij de Pannerdensche Kop.
- **Feitjes** alleen uit de brondata: inwoners (CBS 2024 of Natural Earth, schatting 2019) en de hoofdstad.
- **Vereenvoudiging**: Nederland op ongeveer 200 m, Europa 0,03°, wereld 0,15°. Landen en provincies worden samen
  vereenvoudigd (`coverage_simplify`), zodat gedeelde grenzen gelijk blijven. Alles samen ongeveer 420 KB.
