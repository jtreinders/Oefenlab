# Boerenlab opnieuw bouwen

Beide spellen zijn gebouwd uit losse bronbestanden. De html-bestanden in `site/aardrijkskunde/` zijn daar het resultaat van.

| Bestand | Inhoud |
|---|---|
| `engine.js` | Sahel: rekenhart, zonder schermcode. Draait ook in node. |
| `ui.js` | Sahel: SVG-tekeningen, panelen, vensters en bediening. |
| `shell.html` | Sahel: HTML en CSS, met de plekken `/*__ENGINE__*/` en `/*__UI__*/`. |
| `engine_gr.js` | Groningen: rekenhart. |
| `ui_gr.js` | Groningen: scherm. |
| `shell_gr.html` | Groningen: HTML en CSS, met de plekken `/*__ENGINE_GR__*/` en `/*__UI_GR__*/`. |
| `build.py` | Plakt alles samen. |

## Bouwen

```
cd bronnen/boerenlab
python3 build.py
```

Dit maakt `boerenlab-sahel.html` en `boerenlab-groningen.html` in dezelfde map.

## Klaarmaken voor de site

Voor de site komt er vlak boven `</body>` nog één regel bij:

```
<script src="../terug.js" defer></script>
```

Bijvoorbeeld zo:

```
sed 's#</body>#<script src="../terug.js" defer></script>\n</body>#' boerenlab-sahel.html > ../../site/aardrijkskunde/boerenlab-sahel.html
sed 's#</body>#<script src="../terug.js" defer></script>\n</body>#' boerenlab-groningen.html > ../../site/aardrijkskunde/boerenlab-groningen.html
```

Gecontroleerd op 16-10-2026:
- `build.py` geeft precies dezelfde html als in deze zip, op die ene `terug.js`-regel na.
- De terug-knop komt linksboven. De kopbalk laat daarvoor 48 px ruimte.

## Tests (map `tests/`)

- **`sim.js` en `sim_gr.js`:** simuleren honderden spellen per speelstijl, voor de balans. Starten met `node tests/sim.js` vanuit deze map. Pas eerst het pad `./engine.js` aan naar `../engine.js`, of zet het script naast de engine.
- **`play.js` en `play_gr.js`:** spelen een heel spel van 25 jaar in Chromium via Playwright.
  - Ze verwachten de gebouwde html in de huidige map.
  - Het pad naar Playwright (`/opt/npm-tools/node_modules/playwright`) is dat van de bouwomgeving. Pas het aan naar je eigen installatie.
  - Ze bewaren schermafbeeldingen in een map `shots/`. Maak die eerst aan.
