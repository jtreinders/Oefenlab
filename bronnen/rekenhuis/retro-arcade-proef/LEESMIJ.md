# Rekenhuis — uitgebreide Retro Arcade-proef

Start vanuit de repository-root: `python3 -m http.server 8000`. Open `http://localhost:8000/bronnen/rekenhuis/retro-arcade-proef/`. De proef staat buiten de publicatie en slaat niets op.

## Bronnen en inrichting
De oude proef #407 gebruikte drie artikelen. De oorspronkelijke warme kamer en arcade-herziening uit #402 en #529 tonen daarnaast een staande arcadekast met kruk, een open stelling, wandplanken met boeken en kleine apparaten, een schermset en de tulpenvoet links naast de bank. De oorspronkelijke beelden zijn bewaard in het stijlregister; er is geen nieuwe beeldgeneratie als stijlreferentie gebruikt.
- Vijf nieuwe zelf plaatsbare objecten: arcade, kruk, stelling, dubbele wandplank en tulpenvoet met plant. De plank werkt aan de twee zichtbare wanden.
- Het scherm, toetsenbord, de muis en messing lamp vormen samen één uitschakelbare set op het bestaande tafeltje. De set draait en verhuist met het tafeltje. De beelden van het oorspronkelijke tafeltje zijn bit voor bit onveranderd.
- De kamer telt elf plaatsbare proefobjecten in totaal. De vijf nieuwe ID’s bestaan alleen in dit proefdocument. Geen wijzigingen aan de bestaande renderer, plaatsingsregels, winkel, prijzen, opslag of rekenroutes.

## Controle en productie
Draai vanuit deze map `node controleer-proef.mjs`: 11 plaatsbare objecten, 42 toegestane standen, vier standen van de tafelset en vier vloerhoeken. De vier vrijstaande nieuwkomers zijn in Chrome gedraaid, de plank is naar de andere muur verplaatst en de tafelset is uitgezet en teruggezet. De Blender-bronnen voor de uitbreiding staan onder `productie/uitbreiding` (start daar `blender -b --python render-uitbreiding.py`). Niets gemergd of gepubliceerd.
