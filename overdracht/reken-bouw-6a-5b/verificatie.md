# Verificatie uitgangssituatie 6A-5B

26 oktober 2026, main `b026cf6d71738ee76ebddfa9e31cfbdc243b5634`.
Dit is onderzoek van bestaande apps; het [ontwerp](ontwerp.md) is nog niet
geïmplementeerd. Alle onderstaande browserproeven gebruiken synthetische lokale
profielen, echte Chromium en de bestaande productie-browsermodules op localhost.

## Uitgevoerd

| Controle | Resultaat |
| --- | --- |
| Merge #223 | Git-ancestry bevestigd voor `302d71b`; de 14 mergebestanden aanwezig; start-/homepage-/catalogus-/homepagetestbestanden bytegelijk aan merge |
| GitHub-CI #223 | Run 40375650732 op `a4132a2`: success; aanvullende na-mergecommit `452463a` zit volgens PR-overdracht niet in main en is ook niet in lokale objecten aanwezig |
| `python3 tools/controleer.py` | 113 HTML-bestanden, 44 onderdelen, alles in orde |
| `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check` | 32 bestanden in orde |
| `python3 bronnen/rekenlab/bouw-browser.py --check` | 50 modules in orde |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | 39 modules in orde |
| `node --test bronnen/rekenlab/tests/model.test.mjs` | Exit 0, één geslaagde testmodule, geen failures/skips; Node rapporteert hier geen intern casusaantal |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | Exit 0, één geslaagde testmodule, geen failures/skips |
| Bestaande `overdracht/reken-bouw-6a-5a/browsertest.py` | 390/768/1280: homepage, introductie/herbezoek, toetsenbord, uitleg, directe links, sessiehervatting, behoud huisopslag; ook geblokkeerde opslag werkt voor startlinks |
| Bestaande `bronnen/rekenhuis/tests/browser-phase5b.cjs` | Drie breedtes + touch, twee echte reeksen per breedte, hervatten, kopen/plaatsen en herladen; blocked/silent/readback-fouten met retry en precies één betaling geslaagd |
| Bestaande `site/ontwerp/tests/homepage-b.cjs` | Volledige homepagecontrole geslaagd, inclusief gewijzigde Rekenen-tegel met muis/Enter/touch, filters, geschiedenis, zoom, teruglinks en submap |
| Aanvullende `sessieproef.py` | Normale opslag: dezelfde actieve session-ID en vraag na Start → Rekenen, maar het niet-ingediende getal is weg. Geblokkeerde rekenopslag: na vertrek geen reeks hersteld |

Ruwe uitvoer staat in [resultaten](resultaten). De sessieproef onderbouwt de
noodzaak van de vertrekcontrole; de startproef alleen controleerde nog niet
het behoud van alle losse invoervormen. Rest-/verhoudingconcepten en grafiekwerk
zijn daarnaast in de UI-bron onderzocht; niet als volledige nieuwe browsermatrix
geclaimd. De uitgebreide toekomstige matrix staat in het ontwerp.

## Herhalen

Start vanaf de repositoryroot een lokale server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Gebruik Python met Playwright en Chromium op `/usr/bin/chromium` voor
`sessieproef.py`. De 6A-5A-proef is vanuit een tijdelijke kopie uitgevoerd,
om zijn screenshotuitvoer buiten de repository te houden. Geen eerdere
screenshots/fixtures vernieuwd. Node-browserproeven gebruiken Playwright 1.62.1
uit `/tmp/6a5b-deps`, zonder repositorydependencies toe te voegen:

```sh
NODE_PATH=/tmp/6a5b-deps/node_modules BROWSER_EXECUTABLE=/usr/bin/chromium OUTPUT_DIR=/tmp/6a5b-homepage node site/ontwerp/tests/homepage-b.cjs
NODE_PATH=/tmp/6a5b-deps/node_modules REKENHUIS_BROWSER=/usr/bin/chromium REKENHUIS_BASE=http://127.0.0.1:8000 node bronnen/rekenhuis/tests/browser-phase5b.cjs
```

Netwerk-/localhost-commando's vereisten de ondersteunde extra netwerktoegang
van deze sandbox. Eerste pogingen zonder die toegang konden proxy/socket niet
bereiken; dat waren omgevingsfouten, geen testuitslagen. De tijdelijke npm-cache
is expliciet onder `/tmp` geplaatst. Geen systeem- of workflowwijziging.

## Grenzen

Geen nieuwe WebKit-, fysieke apparaat-, schermlezer-, axe- of leerlingproef in
deze ontwerpronde. De brede algemene `tools/browsertest.py` en alle brede
app-browseringangen zijn niet opnieuw uitgevoerd: er verandert geen productiecode;
de specifieke voorganger-/homepage-/koppelingsproeven en modelsuites zijn wel
op deze main uitgevoerd. Oudere brede resultaten blijven afzonderlijk bewijs
in `integrale-herstelronde-20261026/` en `reken-bouw-6a-5a/`, geen nieuw resultaat.
Geen livecontrole, handmatige publicatie, merge of implementatievrijgave.

Eindcontrole vóór oplevering: `origin/main` opnieuw opgehaald en nog steeds
`b026cf6`; #225 nog open op dezelfde head `f962e76`, enige gevonden open PR.
`git diff --check` geslaagd. De documentatiediff bevat uitsluitend deze map.
