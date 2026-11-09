# Fase-8-audit — bewijs en reproductie

Hoofdrapport: [GRAMMATICALAB-FASE8-KWALITEITSAUDIT.md](../../../overdracht/GRAMMATICALAB-FASE8-KWALITEITSAUDIT.md).
Basis: PR #420, `717086946842fedbbd868703aac5762acf603819`, 9 november 2026.

Alle beelden zijn rechtstreeks gemaakt door echte Chromium via Playwright. Full-pagebeelden zijn waar vermeld langer dan het browservenster; viewportbeelden laten de werkelijke scroll-/focuspositie zien. Er zijn geen gesimuleerde screenshots. Geen leerlingcode of bank aangepast; alle scripts staan buiten `site/`.

## Bewijsbestanden

| Bestand | Betekenis |
| --- | --- |
| [inhoud.json](inhoud.json) | 27 volledige uitlegcellen, capaciteit per kwaliteit en drie oefenmodellen per cel; 81 onderwerpinspecties, 80 unieke teksten. Alle originele token-ID’s en antwoordsets aanwezig. |
| [browserresultaten.json](browserresultaten.json) | 27×2 complete begeleide rondes: 540 opgaven, 972 controles op bereikte stappen. Ook alle 27 uitlegcontroles, bewaren na herladen, eerste vrije oefening en 162 uitleg/vrij-layoutmetingen. |
| [begeleid-layout.json](begeleid-layout.json) | Aanvullend alle 27 begeleide cellen vóór en na controle op 390/768/1280: 162 metingen. |
| [scenarios.json](scenarios.json) | Echte opslagblokkering, beschadigde sessie, dubbele acties, selectiewijziging na hint, tab-/tokentoetsen, mobiele focus, stoppen/hervatten, onderwerp/niveaukeuze, zes axe-scans en mislukte WebKit-start. |
| [extra.json](extra.json) | Volledige gemengde leerlingronde MV-2F, langste toegelaten 3F-zin als lokale sessie-fixture op drie breedtes en werkelijk berekende stijlen. |
| [aanvullend.json](aanvullend.json) | Drie opeenvolgende BN-1F-starts met uitputting; gelijke OG-markering. |
| [automatische-controles.json](automatische-controles.json) | Samenvatting 190 tests, sitecontrole, drie DOM-simulaties, reproductie, 405 capaciteitscontroles, falende volumetest en vijf expliciete contrastberekeningen. |
| [volume-fout.txt](volume-fout.txt) | Onverkorte foutmelding van de bestaande volumetest. |

De browser gebruikt bankantwoorden als bedieningsorakel. Dit bewijst werking van selectie en nakijken; het bewijst geen onafhankelijke grammaticale correctheid. De inhoudelijke beoordeling en haar beperkingen staan in het hoofdrapport.

## Screenshots

| Beeld | Afmeting/toestand en bevinding |
| --- | --- |
| [Uitleg OG 2F mobiel](screenshots/og-2f-uitleg-390.png) | 390×900-browser, full page; representatieve uitleg. |
| [Uitleg OG 2F tablet](screenshots/og-2f-uitleg-768.png) | 768×900-browser, full page. |
| [Uitleg OG 2F desktop](screenshots/og-2f-uitleg-1280.png) | 1280×900-browser, full page. |
| [OG-markeringen](screenshots/og-2f-gelijke-markering.png) | 1280×900-viewport, onderwerp en gezegde identiek gemarkeerd; F8-05. |
| [Vrij OG 3F mobiel](screenshots/og-3f-vrij-390.png) | 390×900-browser, full page, gecontroleerd antwoord. |
| [Vrij OG 3F tablet](screenshots/og-3f-vrij-768.png) | 768×900-browser, full page. |
| [Vrij OG 3F desktop](screenshots/og-3f-vrij-1280.png) | 1280×900-browser, full page. |
| [Start mobiel](screenshots/mobiel-start-viewport.png) | 390×844-viewport na Start; oefening onder de vouw; F8-07. |
| [Feedback mobiel](screenshots/mobiel-feedback-buiten-beeld.png) | 390×844-viewport na Controleer, feedback gedeeltelijk buiten beeld, focus Volgende; F8-07. |
| [Na volgende stap](screenshots/mobiel-na-volgende-stap.png) | 390×844-viewport, focus terug bij instellingen. Instelling BN-1F tegenover actieve MV-3F is bewust in het scenario getest; F8-06/07. |
| [Fout begeleid MV 3F](screenshots/mv-3f-fout-1280.png) | 1280×900-browser, full page, oplossing en geblokkeerde tokens na lege poging; F8-01/02. |
| [Toetsenbordfocus](screenshots/toetsenbordfocus-390.png) | 390×844-viewport, echt gefocuste token na spatie/Enter; positieve focuscontrole. |
| [Opslag geblokkeerd](screenshots/opslag-geblokkeerd.png) | 390×844-viewport; app werkt in geheugen maar toont geen opslagwaarschuwing; F8-08. |
| [Ongeldige sessie](screenshots/ongeldige-sessie-leeg.png) | 1280×900-viewport na doelbewust ongeldige lokale sessie: lege panelen; F8-09. |
| [Langste zin](screenshots/lange-zin-390.png) | 390×844-viewport, echte toegelaten bankzin in lokale sessie-fixture; geen overloop. |
| [BN 3F](screenshots/bn-3f-uitzonderingen-1280.png) | 1280×844-viewport; predicatief BN in uitleg, terwijl gewone oefenscope attributief is; F8-04. |
| [Docentkeuze](screenshots/docentkeuze-geen-dekking.png) | 1280×900-viewport, nul dekking na kwaliteitswisseling; F8-15. |
| [Bankuitputting](screenshots/bank-uitputting-bn-1f.png) | 1280×900-browser, full page, weigering derde start; F8-14. |

## Reproduceren

Benodigd: Node 20+, Python met Playwright, Chromium (`/usr/bin/chromium`). Tijdelijke testdependencies: `linkedom@0.18.12`, `axe-core@4.11.0`; zij worden niet door de leerlingapp geladen. De omgeving had Python Playwright en Chromium al beschikbaar. Geen packagebestanden of lockfiles aan de site toegevoegd.

Vanuit repositoryroot, op de vastgelegde broncommit plus deze auditbestanden:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

In een tweede shell:

```sh
npm install --prefix /tmp/grammaticalab-fase8 --no-audit --no-fund linkedom@0.18.12 axe-core@4.11.0
node bronnen/grammaticalab/audit-fase8/inventaris.mjs
python3 bronnen/grammaticalab/audit-fase8/browseraudit.py
python3 bronnen/grammaticalab/audit-fase8/scenarios.py
python3 bronnen/grammaticalab/audit-fase8/extra.py
python3 bronnen/grammaticalab/audit-fase8/aanvullend.py
python3 bronnen/grammaticalab/audit-fase8/begeleid-layout.py
```

Deze scripts schrijven uitsluitend bewijsbestanden in deze map en gebruiken geïsoleerde browsercontexten. Browserreeksen kiezen hun seed bij Start via de bestaande app; concrete zinnen kunnen bij herhaling verschillen. De oorspronkelijke zins-ID’s/teksten staan in de bewaarde traces. Gedrag, aantallen en invarianten zijn reproduceerbaar; PNG’s en tijdstempels worden niet byte-identiek beloofd. `extra.py` zet één werkelijk toegelaten bankrecord in een lokale sessie om de langste zin gericht te tonen; `scenarios.py` en `begeleid-layout.py` testen doelbewust ongeldige lokale opslag. Geen van deze fixtures verandert productiebestanden.

Bestaande controles:

```sh
python3 tools/controleer.py
node --test bronnen/grammaticalab/tests/*.test.mjs
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-fase8/node_modules/linkedom/esm/index.js node bronnen/grammaticalab/tests/bediening-dom.mjs
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-fase8/node_modules/linkedom/esm/index.js node bronnen/grammaticalab/tests/beoordelen-dom.mjs
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-fase8/node_modules/linkedom/esm/index.js node bronnen/grammaticalab/tests/partial-dom.mjs
node bronnen/grammaticalab/bank/phase6-source/generate.mjs --check
node bronnen/grammaticalab/bank/phase6-source/audit.mjs --check
node bronnen/grammaticalab/bank/phase6-source/review.mjs --check
node bronnen/grammaticalab/bank/phase6/generate.mjs --check
node bronnen/grammaticalab/bank/phase6/review.mjs --check
node bronnen/grammaticalab/bank/answer-review-v5/audit.mjs --check
node bronnen/grammaticalab/tests/production-capacity.mjs /tmp/fase8-capaciteit.json
node bronnen/grammaticalab/tests/volume.mjs /tmp/fase8-volume.json
```

**Laatste commando faalt op deze basiscommit**, na alle 101.250 gevallen, op de lexiconbereikassert. Dit is bevinding F8-17, geen geslaagde volledige suite. Browsermatrix en reguliere 190 tests zijn geslaagd binnen hun eigen technische contract; de geregistreerde didactische/UX-gebreken blijven bestaan.

Geen Safari-/schermlezer-/leerlingonderzoekclaim. Geen tests of publicatieworkflows op GitHub gestart. Voor een herhaling na corpusintegratie eerst broncommit en inventarisactualiteit aanpassen en oorspronkelijke bewijsbestanden als historisch bewaren.
