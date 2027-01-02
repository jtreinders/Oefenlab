# Automodellen voor de proefstraten

`bouw.py` maakt van vrije automodellen de lichte versies in `site/voorrang-in-de-stad/autos/`.

- **Bronnen:** `bronnen.csv` noemt per model de maker, de licentie (CC BY 4.0) en de bronpagina. Dezelfde lijst staat bij de modellen in `site/`, en de makers staan zichtbaar in het menu van de proefstraat.
- **Bouwen:** download de glb-bestanden, noem ze naar de eerste acht tekens van de `uid` en draai `python bouw.py <map met glb's> <uitvoermap> [naam…]` met Python en het pakket `bpy` (Blender 5.3).
- **Uitvoer per model:** een `.bin` met een versie voor dichtbij (ongeveer 1.100 tot 8.500 driehoeken) en een voor ver weg (560), met twee plaatjes. `autos.json` bevat de maten en de plek van lampen en kentekenplaten.
- **Lak:** de doorzichtigheid van het plaatje geeft aan wat lak is. Het spel kiest de kleur zelf (`autos.js`).
- **Kentekens:** teksten op de platen worden afgedekt met lege gele platen.
- De oorspronkelijke glb-bestanden staan niet in de repository.
