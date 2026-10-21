# Bloedsomlooplab: zo bouw je de bestanden opnieuw

Het lab zelf (`site/biologie/bloedsomloop/`) is gewone html/css/js zonder bouwstap. Twee onderdelen worden gemaakt met een script:

1. **3D-torso** (`site/biologie/bloedsomloop/bloedsomloop-torso.js`). Gemaakt uit `bronnen/spijsverteringslab/assets/spijsvertering-torso.glb` (vanaf de repositoryroot, met numpy):
   ```sh
   python3 bronnen/bloedsomlooplab/maak-torso.py
   ```
2. **Schema's met nummers in de Toetslab-bank** (`bronnen/toetslab/src/banken/hart-en-bloedvaten.vragen.js`). Verander je het schema in `bloedsomloop-plaat.js`, maak de figuren dan opnieuw:
   ```sh
   node bronnen/bloedsomlooplab/maak-toetsfiguren.cjs
   ```
   Plak de drie regels `const SCHEMA_…` in de bank, in plaats van de oude. Bouw daarna het Toetslab (`bronnen/toetslab/BOUWEN.md`).
