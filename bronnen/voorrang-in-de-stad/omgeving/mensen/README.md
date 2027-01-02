# Mensen voor de proefstraten

`bouw.py` stelt tien mensen samen uit vrije onderdelen van MakeHuman en maakt er lichte spelmodellen van in `site/voorrang-in-de-stad/mensen/`.

- **Bronnen:** alle onderdelen zijn CC0. Zie `bronnen.csv`. Het hulpprogramma MPFB (GPL) wordt alleen bij het bouwen gebruikt en staat niet op de site.
- **Nodig:** Python met `bpy` (Blender 5.3), `numpy` en `Pillow`. Installeer MPFB met `bpy.ops.extensions.package_install_files` in de opslag `user_default`. Pak daarna `makehuman_system_assets_cc0.zip` uit in de gegevensmap van MPFB.
- **Bouwen:** `python bouw.py <uitvoermap> [naam...]`. Kopieer daarna de bestanden `.bin`, `.webp` en `mensen.json`.
- **Uitvoer per mens:** een versie voor dichtbij (ongeveer 3.900 driehoeken) en een voor verderop (620), met zestien botten en één plaatje.
- **Kleuren:** trui, broek en haar zijn grijs in het plaatje. Het spel kiest de kleur (`mensen.js`).
- **Beweging:** lopen, trappen en hand uitsteken rekent `mensen.js` per beeld uit. De fiets wordt daar ook getekend.
