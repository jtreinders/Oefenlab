# Rekenlab 4U · bronpakket B

Dit pakket werkt verder aan [#703](https://github.com/jtreinders/Oefenlab/issues/703).
De bronproef registreert nog geen leerlingvaardigheid.

| Ontwerp | Vorm 1 | Vorm 2 | Bronbeoordeling |
| --- | --- | --- | --- |
| `rk.m.032` Uitslagen en ruimtelijk bouwen | Herken precies één vouwbaar kubusnet tussen verbonden afleiders, ook na rotatie en spiegeling. | Bouw stapels van nul tot vier blokjes op volgens het grondplan. De 3D-weergave volgt de ingestelde hoogtes. | GO voor bronreview. De maker controleert vlaknormalen. Het onafhankelijke orakel controleert de acht fysieke kubushoeken. Blokkenbouw beoordeelt alle posities afzonderlijk. |
| `rk.b.032` Verwachte aantallen en opbrengst | Bereken het gemiddelde aantal bij herhaalde kansen, ook als het een breuk is. | Bereken kansgewogen bijdragen en opbrengst bij een variërend aantal uitkomsten. Tier 5 trekt kosten per draai af. | GO voor bronreview. Het orakel telt afzonderlijke uitkomsten, ook als twee uitbetalingen hetzelfde zijn. Een verwachte waarde wordt nooit als garantie beoordeeld. |
| `rk.b.039` Dataverzameling en conclusiebereik | Identificeer de bevraagde groep en tel alleen ontvangen antwoorden. | Kies een conclusie die zowel de gemeten groep als de juiste keuze bevat. | GO voor bronreview. Een bijpassende groep alleen is onvoldoende. Onbeantwoorde formulieren krijgen geen verzonnen waarde. |
| `rk.m.001` Grootheid en eenheid kiezen | Hergebruik de bestaande 4G/4I-bron. | Het open meetplan op tier 5 heeft een rubric met een afzonderlijke controleberekening. | **NO-GO voor volledige activering.** Er is nog geen vrijgegeven leerlingroute die de docentbeoordeling van het plan en het bewijs per antwoordversie afhandelt. Zie het [4I-contract](../bouwronde4i/LEESMIJ.md). |

De drie nieuwe makers leveren elk vijf tiers met twee vormen. De 30 modeltests
toetsen 870 deterministische opgaven tegen de afzonderlijke orakels.
De proefpagina controleert toetsenbord, touch, maatvoering en axe in Chromium
en WebKit. De drie kandidaten kunnen afzonderlijk door naar integratie wanneer
4T is vrijgegeven.

```sh
node --test bronnen/rekenlab/bouwronde4u-b/tests/model.test.mjs
python3 -m http.server 8771 --bind 127.0.0.1
```

Met Playwright en axe beschikbaar draait de browserproef via
`node --test bronnen/rekenlab/bouwronde4u-b/tests/browser.cjs`.
