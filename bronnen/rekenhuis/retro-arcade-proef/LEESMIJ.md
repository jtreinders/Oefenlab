# Rekenhuis — Retro Arcade-kamerproef

Start vanuit de repository-root: `python3 -m http.server 8000`. Open `http://localhost:8000/bronnen/rekenhuis/retro-arcade-proef/`. De proef staat alleen in bronnen, buiten de publicatie. Er wordt niets opgeslagen.

## Beeldherkomst
- **Tafeltje:** de originele aangeleverde Blender-renders. Alleen de achtergrond en projectieregistratie zijn aangepast; geen vervangend ontwerp. Het bronpakket (in de Bibliotheek) bevat ook de zes ongewijzigde JPEG's. De WebP’s hier zijn bytegelijk aan de vorige tafeltjeproef.
- **Bank:** apart volumemodel voor rug, kussens, armleuningen en ribstof. De vier WebP's zijn bytegelijk aan de vorige bankproef.
- **Pc:** eigen Blender-model op hetzelfde raster, met vier echte renders, asymmetrisch zijraam en apart aansluitpaneel.
- **Vloer:** de bestaande kamerillustratie, geometrisch geregistreerd op vier handmatig gemarkeerde vloerhoeken. De twee assen van de 6×6-spelvloer blijven 40:20. Dit valideert de hoekpunten, niet elke afgebeelde houtnaad.

De bestaande renderer, tegelmaat, plaatsingsregels, catalogus en opslagcode zijn niet aangepast. In de proef laad je twaalf lichte WebP-sprites; er draait geen 3D-engine in de browser.

## Controle
Draai vanuit deze map `node controleer-proef.mjs`: 12 rotaties en vier kamervloerpunten. Geen merge of publicatie vóór visuele beoordeling. Geen openbaar logboek nodig: er wijzigt niets in `site/`.
