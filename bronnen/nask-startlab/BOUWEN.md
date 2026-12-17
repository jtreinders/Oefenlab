# Starten met NaSk bouwen

De korte startpagina van NaSk: drie onderdelen, een route naar drie andere labs en een oefentoets. Gewone HTML, CSS en JavaScriptmodules, zonder externe bestanden.

| Bestand in `src/` | Inhoud |
|---|---|
| `index.html` | Werkvormen Vrij proberen, Uitleg en Oefenen, en de route |
| `kern.js` | Leerstof, eigenschappen van materialen, veranderingen, vragen en uitleg (geen DOM) |
| `beeld.js` | Tekeningen en deeltjesmodel (geen DOM) |

```sh
python3 bronnen/nask-startlab/build.py          # controleert de leerstof en kopieert src/ naar site/natuurkunde/nask-startlab/
python3 bronnen/nask-startlab/build.py --check  # vergelijkt bron en site
python3 tools/controleer.py
```

Pas alleen `src/` aan, niet de kopie in `site/`. Verwijder je een bestand uit `src/`, verwijder het dan ook in `site/`.

## Browsertests

```sh
python3 -m http.server 8770 --bind 127.0.0.1 --directory site
python3 bronnen/nask-startlab/tests/browser.py [--browser /pad/naar/chrome]
python3 bronnen/nask-startlab/tests/uitlegcontroles.py --url http://127.0.0.1:8770
```

De workflows `nask-startlab.yml` en `kwaliteitscontrole.yml` roepen `build.py`, `browser.py` en `uitlegcontroles.py` aan. Houd die namen gelijk.

## Samenhang

- De route leest de voortgang die de andere labs zelf op het apparaat bewaren. De sleutels staan in `ROUTE` in `kern.js`; `dekking.mjs` controleert ze.
- De oefentoets staat in `bronnen/toetslab/src/banken/nask-start.vragen.js`.
- De foto's komen uit de afbeeldingencatalogus. Het veld `gebruikt_in` noemt dit lab `nask-startlab`.
- De mapnaam blijft `nask-startlab`, omdat links al gedeeld zijn.
