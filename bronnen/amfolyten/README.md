# Amfolyten (6 vwo, verdieping)

Bron van `site/scheikunde/amfolyten/`. Bewerk hier en bouw opnieuw; `--check` schrijft niets. Sinds 23-12-2026 (#982) in labstijl.

| Bestand | Inhoud |
|---|---|
| `stelsels.mjs` | pKz-waarden, amfolyten en het rekenmodel (massa- en ladingsbalans). Wordt ook gebruikt door `scheikunde/verdieping/`. |
| `getallen.mjs` | komma, machten van tien |
| `structuren.mjs`, `beeld.mjs` | molecuultekeningen en alle beelden als SVG-tekst, met beschrijving voor schermlezers |
| `leerpad.mjs` | zes stappen met gemaakte vragen, tussenstap, beeld vóór en na het antwoord |
| `opgaven.mjs` | stap 7 en 8: bundelt `rekenen.mjs`, `fosfaat-model.mjs` en `casussen.mjs`; neemt oude voortgang over |
| `uitleg.mjs` | zeven stappen per amfolyt, met getallen uit het model |
| `app.mjs`, `index.html` | scherm |

**Nieuw stelsel toevoegen:** een regel in `STELSELS` en `AMFOLYTEN`, een tekening in `structuren.mjs` en een zin in `BIJZONDER` (`uitleg.mjs`). Uitleg, Vrij proberen en leerpad volgen vanzelf. Zet `binas` pas op `true` als JT de waarde in de Binas heeft gecontroleerd.

```sh
python3 bronnen/amfolyten/build.py            # bouwen (met --check: alleen vergelijken)
python3 bronnen/amfolyten/controleer.py
node --test bronnen/amfolyten/*.test.mjs
python3 bronnen/amfolyten/browser-regressie.py  # Playwright en Chromium nodig
```

De browsersuite biedt `.mjs` bewust met een verkeerd MIME-type aan; de app moet via `.js` blijven werken.
De beelden en logs in `controle/` zijn van vóór 23-12-2026 en tonen het oude scherm.
