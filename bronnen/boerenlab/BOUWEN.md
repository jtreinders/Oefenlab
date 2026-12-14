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

De shells bevatten de lokale lettertypen, canonical en terugknop van de site. Na het bouwen kun je de twee HTML-bestanden rechtstreeks kopiëren:

```
cp boerenlab-sahel.html boerenlab-groningen.html ../../site/aardrijkskunde/
python3 tests/beeldlagen.py
```

De nieuwe spelbeelden (14 december 2026) zijn als lokale WebP-bestanden opgebouwd uit eigen AI-illustraties in de door JT goedgekeurde stijl. Ze bevinden zich in `site/aardrijkskunde/boerenlab-sahel-beeld/` en `site/aardrijkskunde/boerenlab-beeld/groningen/`. Ze hebben geen effect op het rekenhart of op opgeslagen spellen. De SVG-interactie, perceelvormen, labels en aan het model gekoppelde objecten blijven afzonderlijke lagen. Een gekocht object verschijnt alleen in de bijbehorende speltoestand. De afbeeldingen zijn ook lokaal beschikbaar voor de winkel en groeifasen; er wordt geen externe bron aangeroepen. Test via de uiteindelijke bestanden in `site/aardrijkskunde/` zodat relatieve afbeeldings- en lettertypepaden kloppen.

## Tests (map `tests/`)

- **`sim.js` en `sim_gr.js`:** simuleren honderden spellen per speelstijl, voor de balans. Starten met `node tests/sim.js` vanuit deze map. Pas eerst het pad `./engine.js` aan naar `../engine.js`, of zet het script naast de engine.
- **`play.js` en `play_gr.js`:** spelen een heel spel van 25 jaar in Chromium via Playwright.
  - Ze verwachten de gebouwde html in de huidige map.
  - Het pad naar Playwright (`/opt/npm-tools/node_modules/playwright`) is dat van de bouwomgeving. Pas het aan naar je eigen installatie.
  - Ze bewaren schermafbeeldingen in een map `shots/`. Maak die eerst aan.
