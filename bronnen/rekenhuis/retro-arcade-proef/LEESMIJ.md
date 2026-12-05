# Rekenhuis — ingerichte Retro Arcade-proef

Start vanuit de repository-root: `python3 -m http.server 8000`. Open `http://localhost:8000/bronnen/rekenhuis/retro-arcade-proef/`. De proef staat buiten de publicatie en slaat niets op.

- Het tafeltje gebruikt de originele aangeleverde Blender-renders, niet een vervangend model. Alleen achtergrond, formaat en projectieregistratie zijn aangepast.
- De bank, asymmetrische pc, plant, salontafel en het kleed hebben elk vier renderstanden. Het kleed, de plant en de salontafel gebruiken bestaande algemene catalogus-ID’s; de proef maakt geen nieuwe catalogusartikelen.
- De geïllustreerde kamervloer is op vier gemarkeerde hoekpunten geregistreerd op het 6×6-spelraster. Die controle valideert de hoekpunten, niet elke afgebeelde houtnaad.
- De gewone renderer, plaatsingsregels, catalogus, prijzen, opslag en rekenroutes zijn niet aangepast. In de proef worden transparante WebP’s geladen; er draait geen 3D-engine in de browser.
- De Blender-bron voor de drie decorstukken staat onder `productie/decor/`. Bouw daar het patroon met `python maak-kleed.py`, daarna renderen met `blender -b --python render-decor.py`.

## Controle
Draai vanuit deze map `node controleer-proef.mjs`: 24 rotaties en vier kamervloerpunten. De vier draaistanden per item zijn ook in Chrome nagekeken en het tafeltje is daar verplaatst. De afbeelding voor Jan Tiemen is een PNG uit de daadwerkelijk ingerichte speelkamer, geen los conceptbeeld. Geen publicatie of merge.
