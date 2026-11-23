# Bloedsomlooplab: zo bouw je de bestanden opnieuw

Het lab zelf (`site/biologie/bloedsomloop/`) is gewone html/css/js zonder bouwstap. Drie onderdelen worden gemaakt met een script:

1. **3D-torso** (`site/biologie/bloedsomloop/bloedsomloop-torso.js`). Gemaakt uit `bronnen/spijsverteringslab/assets/spijsvertering-torso.glb` (vanaf de repositoryroot, met numpy):
   ```sh
   python3 bronnen/bloedsomlooplab/maak-torso.py
   ```
2. **Schema's met nummers in de Toetslab-bank** (`bronnen/toetslab/src/banken/hart-en-bloedvaten.vragen.js`). Verander je het schema in `bloedsomloop-plaat.js`, maak de figuren dan opnieuw:
   ```sh
   node bronnen/bloedsomlooplab/maak-toetsfiguren.cjs
   ```
   Plak de drie regels `const SCHEMA_…` in de bank, in plaats van de oude. Bouw daarna het Toetslab (`bronnen/toetslab/BOUWEN.md`).
3. **Hartdoorsnede** (`hart-v3.jpg`, `hart-v3-kleppen.png` en `bloedsomloop-hart-data.js` in `site/biologie/bloedsomloop/`). Gemaakt uit `bronnen/bloedsomlooplab/hart-v3/referentie.png` (nodig: numpy en opencv-python-headless):
   ```sh
   python3 bronnen/bloedsomlooplab/maak-hart.py
   ```
   Het script haalt de ingebakken labels, de kleppen en de spiertjes onder de kleppen uit het beeld, snijdt de halvemaanvormige kleppen los en rekent het raster uit waarmee de browser boezems en kamers laat samentrekken. Met `--proef <map>` schrijft het ook de tussenbeelden weg. De tekencode zelf staat in `site/biologie/bloedsomloop/bloedsomloop-hart.js` (klikgebieden, namen, route, stroompijlen en hartkleppen); die coördinaten zijn pixels van `referentie.png`.

4. **Hart van buiten** (`site/biologie/bloedsomloop/hart-buitenaanzicht.webp`).
   Bron: het door JT aangeleverde, reeds gegenereerde bestand, ongewijzigd in
   `bronnen/bloedsomlooplab/hart-buitenaanzicht/referentie.png`.
   Geen onderdeel van hart V3. Met Pillow:
   ```sh
   python3 bronnen/bloedsomlooplab/maak-hart-buitenaanzicht.py
   ```
   Lossless WebP, 1330 × 1182; geen herschaling, uitsnede, retouche of nieuwe
   beeldgeneratie. De RGB-pixels zijn gelijk aan de bron. `TK.fig.krans()`
   combineert het beeld met een transparante SVG-vaatwanduitsnede. Alle
   coördinaten zijn bronpixels; het detail gebruikt exact dezelfde uitsnede.
   De bestaande `root._zetVerkalk(aan)`-interface blijft behouden.
   Controles en vier screenshots opnieuw maken (HTTP + Chromium + Pillow):
   ```sh
   python3 bronnen/bloedsomlooplab/tests/hart-buitenaanzicht.py
   ```
   Aanwijslijnen/anatomische aandachtspunten: `overdracht/bloedsomlooplab.md`.
