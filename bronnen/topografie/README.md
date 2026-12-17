# Topografie: herkomst en bouw van de kaartgegevens

De app staat in `site/aardrijkskunde/topografie/`. De kaartgegevens (`data-nederland.js`, `data-europa.js`,
`data-wereld.js`) worden gemaakt met `bouw.py`. Pas ze niet met de hand aan.

## Opnieuw bouwen

```sh
python3 bronnen/topografie/haal.py --map /pad/buiten/de/repo/topobron   # eenmalig ophalen (±210 MB)
python3 bronnen/topografie/bouw.py --data /pad/buiten/de/repo/topobron
python3 bronnen/topografie/bouw.py --data /pad/buiten/de/repo/topobron --check   # controle: klopt site/ nog?
node --test bronnen/topografie/tests/model.test.mjs
```

Nodig: Python 3 met `shapely` 2.1 of nieuwer, `numpy`, `pyproj` en (alleen voor `haal.py`) `rasterio`, en node 22. De downloads komen in een eigen map buiten de repository.

## Bronnen en licenties

| Gegevens | Bron | Licentie |
|---|---|---|
| Landen (1:110m, 1:50m, 1:10m), hoofdsteden, zeeën en oceanen, rivieren, gebergten, werelddelen, meren | [Natural Earth](https://www.naturalearthdata.com/), GeoJSON van `github.com/nvkelso/natural-earth-vector` | publiek domein |
| Provincies | PDOK, Kadaster Bestuurlijke Gebieden (`api.pdok.nl/kadaster/bestuurlijkegebieden`) | CC BY 4.0 |
| Gemeenten (inwoners, land en water), buurten (inwoners, adressendichtheid) | PDOK, CBS Wijken en Buurten 2024 (`api.pdok.nl/cbs/wijken-en-buurten-2024`) | CC BY 4.0 |
| Plaatsen, meren en plassen, Schiphol, Afsluitdijk (A7) | PDOK, Kadaster TOP500NL | CC BY 4.0 |
| Kleine plaatsen die TOP500NL niet heeft | PDOK, CBS Bevolkingskernen 2021 | CC BY 4.0 |
| Ligging van Zaandam | PDOK Locatieserver (BAG) | CC0 |
| Twente, Zeeuws-Vlaanderen, Rijnmond | PDOK, CBS Gebiedsindelingen 2024 (COROP) | CC BY 4.0 |
| De Biesbosch en de Veluwe | PDOK, RVO Nationale Parken en Natura 2000 | publiek domein |
| Rivieren en kanalen in Nederland | PDOK, Rijkswaterstaat Nationaal Wegenbestand Vaarwegen | CC0 |
| Aruba, Bonaire, Curaçao: kust | geoBoundaries (Sentinel-2) | CC BY 4.0 |
| Sint Maarten | ministerie VROMI via HDX (`cod-ab-sxm`) | CC BY-IGO |
| Saint-Martin (Frans) | geo.api.gouv.fr | Licence Ouverte |
| Saba en Sint Eustatius: kust | ESA WorldCover 10 m, 2021 | CC BY 4.0 |
| Plaatsen op de eilanden | GeoNames, overgenomen in `EILANDEN` in `namen.py` | CC BY 4.0 |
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
- **Rivieren en kanalen (Nederland)**: hartlijnen van Rijkswaterstaat op naam (`vwg_naam`). De Maas loopt door via de Bergsche Maas;
  de Nieuwe Waterweg is met Het Scheur en de Maasmond erbij. De Schelde en het Duitse deel van de Rijn komen uit Natural Earth.
- **Basislijst**: de Nederlandse plekken uit de basislijst topografie van Cito en KNAG (2008), `BASIS_PLAATSEN` in `namen.py`.
  **Extra plaatsen** per provincie (`EXTRA_PLAATSEN`) zijn een eigen keuze op grootte en spreiding, samen 10 tot 13 per provincie.
  Een nieuwe plaats ligt op het midden van het grootste vlak van de woonkern. Bestaande ids zijn niet veranderd: gedeelde links blijven werken.
- **Provincie of eiland**: één menu onder *Kies een gebied*, voor Vrij proberen en Oefenen. De eilanden zijn een eigen gebied (`data-caribisch.js`,
  `?gebied=caribisch`) dat in de app onder Nederland valt. Het zijn geen provincies; dat staat bij het menu. In de gegevens staan ze wel in de laag `provincies`,
  omdat de app ze hetzelfde behandelt. `bouw.py` controleert dat elke plek op het goede eiland ligt. Kralendijk en Willemstad zijn met de hand op het centrum gezet.
- **Randstad**: geen officiële grens. Het vlak is een schets om elf steden heen (`RANDSTAD`).
- **Vaalserberg**: punt met de hand ingevoerd; `bouw.py` controleert dat het op de landsgrens ligt.
- **Feitjes** alleen uit de brondata: inwoners (CBS 2024 of Natural Earth, schatting 2019) en de hoofdstad.
- **Vereenvoudiging**: Nederland op ongeveer 200 m, Europa 0,03°, wereld 0,15°. Landen en provincies worden samen
  vereenvoudigd (`coverage_simplify`), zodat gedeelde grenzen gelijk blijven. Alles samen ongeveer 545 KB; per gebied wordt alleen het eigen bestand geladen.
