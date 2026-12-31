# Kaart van Europa in 1914 en 1923

`bouw.py` maakt `site/geschiedenis/europa-1914-1923.js`. Dat bestand bevat per staat één SVG-pad in een vak van 480 × 330. De labs *Eerste Wereldoorlog* en *Interbellum en nazi-Duitsland* gebruiken het via `site/geschiedenis/labbouw.js`.

## Opnieuw bouwen

1. Haal `ne_10m_admin_1_states_provinces.geojson` op bij [Natural Earth](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson) (publiek domein) en zet het in een eigen map buiten de repository.
2. `pip install shapely`
3. `python3 bronnen/geschiedenis-kaart-1914/bouw.py --data /pad/naar/map` (met `--check` vergelijkt het script alleen).

## Hoe de grenzen gemaakt zijn

- Elke moderne provincie hoort bij een staat van toen. Waar de oude grens dwars door een provincie liep, staat in het script een eigen lijn met een paar vaste punten.
- 1914 is de toestand van juli 1914. 1923 is de toestand na het Verdrag van Lausanne (juli 1923).
- Projectie: hoekgetrouwe kegel (Lambert) met 40° en 58° noorderbreedte.

## Vereenvoudigingen

- Zelf getekende grenzen kunnen tientallen kilometers afwijken. De kaart is bedoeld om landen te herkennen, niet om grenzen te meten.
- Kleine eilanden en gebieden vallen weg of horen bij de staat die ze bestuurde. De Dodekanesos en Cyprus zijn niet apart aangegeven.
- Het Saargebied hoort op de kaart van 1923 bij Duitsland. Danzig heeft een eigen vlak zonder naam.
