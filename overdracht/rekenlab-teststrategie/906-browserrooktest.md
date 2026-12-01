# Rekenlab – lichte browsersuites (issue #906)

**Status:** voorstel in afzonderlijke test-PR, nog **geen gemeten browser-GO**. Besluit JT 1 december 2026 in `AGENTS.md` en `overdracht/rekenlab-teststrategie/README.md`.

## Standaard en volledig

De bestaande instapbestanden blijven gelijk. Zonder omgevingsvariabele lopen zij via `browser-rooktest.cjs`:

| Instapbestand | Standaard | Bewijs |
| --- | --- | --- |
| `browser.cjs` | `bediening` | 15 nieuwe 4X/4Y-vaardigheden: telkens één variërende tier/variant per ID, Chromium op 390 en 1280 px; één WebKit-rondgang |
| `browser-mobile.cjs` | `mobiel` | Start, tabs, hint, invoer, controleren, herladen, Volgende en overloop op 390 en 1280 px; één WebKit-rondgang |
| `browser-language.cjs` | `antwoordvormen` | Getal, rest, keuze/gestructureerde invoer, toetsenbord, hints, feedback en overloop op 390 en 1280 px; één WebKit-rondgang |

Het voorbeeldcohort telt in de huidige catalogus **15** nieuwe vaardigheden. De test faalt wanneer dat aantal zonder aanpassing van de steekproef verandert. Tier/variant wisselen deterministisch met `REKENLAB_ROOKTEST_SEED`; geen willekeurige UI-claims uit een onduidelijke steekproef.

**Volledige oude suite handmatig** (met alle breedtes, meer browserengines en matrices): `REKENLAB_BROWSER_VOLLEDIG=1 node bronnen/rekenlab/tests/browser.cjs`, analoog voor `browser-mobile.cjs` en `browser-language.cjs`. De oorspronkelijke tests zijn niet verwijderd of inhoudelijk versoepeld. De breedtes 375, 430 en 768 px blijven dus in die handmatige controles beschikbaar. Modeltests blijven de volledige numerieke/antwoordvariatie verzorgen.

Alle UI-wachttijden in de nieuwe rooktest gebruiken `locator.waitFor()` in plaats van vaste Playwright-pauzes. De enige periodieke `setTimeout(...,100)` wacht op het starten van de **lokale HTTP-testserver**, niet op een UI-element. De 8 seconden rond `.round4v` uit `integratie4v/browser.cjs` zijn `page.setDefaultTimeout(8000)`: een **maximale locatorwachttijd**, geen verplichte vertraging. Niet inkorten zonder faalbewijs.

## Tijdsmetingen

**Voor wijziging:** 4V had een geslaagde volledige Actions-run met 10m49 (bediening), 10m52 (mobiel) en 11m36 (antwoordvormen), run 46302019835. Bij groei van de app bereikten de suites in runs 46719144705 en 46717913516 opnieuw de limiet van 15 minuten.

**Na wijziging:** **nog niet gemeten in een echte Chromium/WebKit-run**. De streefwaarde is onder vijf minuten per suite; dit document claimt dat niet als behaalde uitslag. Meet per suite de regel `PASS browserrooktest ...: ... s`, noteer de run-ID en controleer bediening en historische sessies voor vrijgave. Bij een runtimefout: gerichte reparatie, geen stilzwijgende skip of groen label.

## Controle en veiligheidsgrenzen

- `browser-rooktest-config.test.mjs` wordt ingeladen door de bestaande snelle modeltest; het valideert syntaxis, instappunten, schermbreedtes, de 4V-time-outbetekenis en het voortbestaan van de handmatige route.
- Een geslaagde **syntaxis- of modeltest is geen echte browserproef**. Vereiste rooktests moeten daadwerkelijk met Chromium en WebKit worden bevestigd vóór dit als geteste testarchitectuur mag worden aangemerkt.
- Geen wijziging in `.github/`, generatorcode, leerlingfunctionaliteit, dekkingsmatrix of live publicatie.

Relates to #906.
