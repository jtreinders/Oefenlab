# Waterlab — zo zit het in elkaar

Het Waterlab (`site/natuurkunde/waterlab/`) hoort bij hoofdstuk 3 *Water* van Nova NaSk 1-2 vmbo-KGT
(§3.1–3.4, met de PLUS-doelen). Herbouwd in november 2026 in de labstijl (LABSTIJL.md).

Er is **geen bouwstap**: de bestanden in `site/natuurkunde/waterlab/` zijn de bron.

| Bestand | Inhoud |
|---|---|
| `index.html` | De pagina: kop, tabs, beeldkaart, *Voor de docent*. Laadt `oefenlab.css` en `lab.css`. |
| `warmte.js` | Het warmtemodel: ijs, water en damp, brander, warmteverlies, zout (smeltpunt −10 °C), ijken. Geen DOM. |
| `waterlab.js` | Alles op het scherm: vijf beelden (bekerglas op de brander, thermometer, faseovergangen, neerslag, fasebalk), het diagram, het vergrootglas, en Oefenen, Vrij proberen en Uitleg. |

| `beeldstijl.js` | Visuele lagen van glaswerk, gaas/driepoot, ijs, belletjes, condensnevel en thermometer; geen warmtemodel of meetwaarden. |

## Waar je wat aanpast

- **Onderdelen van het leerpad**: `ONDERDELEN` bovenin `waterlab.js`.
- **Opgaven**: `GEN.<onderdeel>()` in `waterlab.js`. Een opgave heeft `ask`, `big`, `tag`, `beeld()` (zet het beeld klaar),
  `stappen` (met `kies(...)` of `getal(...)`) en eventueel `na()` (het beeld na een goed antwoord).
- **Uitleg**: `WALKS.<onderdeel>`, een lijst stappen met titel `t`, tekst `p` en `zet()` voor het beeld.
- **Vrij proberen**: `vrijPan`, `vrijNeerslag`, `vrijThermo`, `vrijSchaal`, `vrijOvergang`, `vrijPunten`.
- **Gegevens**: `OVERGANGEN`, `NEERSLAG`, `STOFFEN` (smelt- en kookpunten), `DELEN` (onderdelen van de thermometer).

Links: `index.html?tab=uitleg&onderdeel=koken` opent direct een tab en een onderdeel.
Voortgang: `localStorage` met sleutels `waterlab-…`. De oude sleutel `waterlab_v1` wordt niet meer gebruikt.

## Testen

```sh
node --test bronnen/waterlab/tests/*.test.mjs           # warmtemodel, deeltjes en visuele regressies
node bronnen/waterlab/tests/browser.cjs                # alleen op verzoek van JT of vóór een merge
python3 bronnen/waterlab/tests/card.py                  # kandidaat; vervang de gekozen fototegel niet zonder akkoord
```
De browsertest doet per onderdeel een ronde van 6 vragen foutloos, opent Vrij proberen en alle uitlegstappen,
op 1280 en 390 px. Zet `CHROME=/pad/naar/chrome` als Playwright geen eigen Chromium heeft.

## 3D-moleculen

`site/natuurkunde/waterlab/ruimte3d.js` laat de moleculen uit het vergrootglas in 3D zien, met de gedeelde
`gedeeld/ruimte-viewer.js` (three.js 0.160 uit `gedeeld/three/`). Het wordt pas na het eerste beeld geladen.
De knoppen 2D · 3D verschijnen alleen bij het bekerglas met het vergrootglas aan. Bij een ander beeld gaat het terug naar 2D.
De browsertest (`tests/browser.cjs`) controleert ijs, water, lucht en de terugval naar 2D. Zonder WebGL slaat hij dat deel over.
