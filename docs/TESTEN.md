# Testen

Deze pagina verwijst naar bestaande testcommando's; ze introduceert geen
testframework. Gebruik de meest specifieke `README.md` of `BOUWEN.md` als
leidend voorschrift. De commando's hieronder zijn gecontroleerd tegen de
bestanden op `main` op 13 november 2026.

## Altijd en op verzoek

| Soort | Commando | Gebruik |
|---|---|---|
| Algemene repositorycontrole | `python3 tools/controleer.py` | Altijd lokaal vóór oplevering, volgens [AGENTS.md](../AGENTS.md#9-testen-voor-je-oplevert). |
| Algemene browsercontrole | `python3 tools/browsertest.py` | Playwright-browsercontrole. Voer die lokaal alleen uit als JT er expliciet om vraagt; relevante Actions-workflows doen de browsercontroles. |
| Homepage- en appbrowsercontroles | De per-app browsercommando's hieronder | Vaak Chromium/Playwright nodig; sommige tests starten zelf een HTTP-server. |

## Applicaties

| App | Snelle of modeltests | Build en bron-outputcontrole | Browser / volledig |
|---|---|---|---|
| Rekenlab | `sh bronnen/rekenlab/tests/snel.sh` (PR/lokaal snel); `node --test bronnen/rekenlab/tests/model.test.mjs` is de volledige modelset | `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check`; `python3 bronnen/rekenlab/bouw-browser.py --check` | `browser.cjs`, `browser-mobile.cjs` en `browser-language.cjs` in de Rekenlab-workflow. De volledige modelset draait volgens AGENTS.md niet standaard lokaal. |
| Rekenhuis | `node --test bronnen/rekenhuis/tests/model.test.mjs` | `python3 bronnen/rekenhuis/bouw-browser.py --check` | Browsermatrix is een workflowoptie; lokaal alleen volgens de expliciete browserafspraak. |
| Toetslab | Zie de afzonderlijke `node .../tests/*.cjs`-tests en de tests die per onderwerp in [`BOUWEN.md`](../bronnen/toetslab/BOUWEN.md) staan | `python3 bronnen/toetslab/build.py`; **geen `--check`**. Vergelijk geproduceerde bestanden bytegewijs met `site/toetslab/` volgens BOUWEN.md. | Dezelfde BOUWEN.md noemt Playwright/Chromium-browsertests per bank. |
| Grammaticalab | `node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs` | `python3 bronnen/grammaticalab/bouw/bouw_bank.py --check` controleert gegenereerde zinnenbanken | Browsercontrole: Onbekend in de huidige `bronnen/grammaticalab/README.md`. |
| Amfolyten | `node --test bronnen/amfolyten/*.test.mjs`; aanvullend `python3 bronnen/amfolyten/controleer.py` en `python3 bronnen/amfolyten/test_build.py` | `python3 bronnen/amfolyten/build.py --check` | Browserregressie en visuele controle staan in [`README.md`](../bronnen/amfolyten/README.md). |
| Buffers | `node --test --test-isolation=none bronnen/buffers/*.test.mjs` (README: Node 24; met Node 20 kan standaard `node --test`) | `python3 bronnen/buffers/build.py --check` | `python3 bronnen/buffers/browser.py` met lokale HTTP-server; zie [`README.md`](../bronnen/buffers/README.md). |
| NaSk-startlab | `node bronnen/nask-startlab/tests/dekking.mjs` | `python3 bronnen/nask-startlab/build.py --check` | `python3 bronnen/nask-startlab/tests/browser.py` met Playwright; zie [`BOUWEN.md`](../bronnen/nask-startlab/BOUWEN.md). |
| Stoffenonderzoekslab | De modelcommando's staan in [`BOUWEN.md`](../bronnen/stoffenonderzoekslab/BOUWEN.md) | `python3 bronnen/stoffenonderzoekslab/build.py`; geen `--check` aangetroffen | Playwright-browsercommando's staan in BOUWEN.md. |
| Ecosysteemlab | `node bronnen/ecosysteemlab/bron/test-meadow.cjs` | `python3 bronnen/bouw-overdracht.py ecosysteemlab --uit /tmp/oefenlab-bouw`; er is geen builder-`--check` beschreven | Oude aanvullende DOM-tests hebben historische paden; zie [`README.md`](../bronnen/ecosysteemlab/README.md). |
| Waterlab | `node --test bronnen/waterlab/tests/warmte.test.mjs` | Geen bouwstap; de sitebestanden zijn de bron | `node bronnen/waterlab/tests/browser.cjs` is volgens BOUWEN.md alleen op verzoek van JT of vóór een merge. |
| Weerlab | Modeltests `node bronnen/weerlab/tests/model.mjs` en andere tests staan in [`BOUWEN.md`](../bronnen/weerlab/BOUWEN.md) | `python3 bronnen/weerlab/build.py`; geen `--check` aangetroffen | Meerdere browser- en proefbrowser-tests zijn gedocumenteerd; uitvoerlocaties en beperkingen staan in BOUWEN.md. |
| Taallab | Niet aanwezig in actuele `main` | De open [PR #454](https://github.com/jtreinders/Oefenlab/pull/454) voegt `bronnen/taallab/bouw.py --check` toe; dit is niet uitvoerbaar op deze branch | Commando's pas opnemen als de implementatie in main staat en opnieuw is gecontroleerd. |

De `bouw_deellabs.py --check`-builder voor de negen Grammaticalab-deellabs
staat in open [PR #450](https://github.com/jtreinders/Oefenlab/pull/450), niet
in de actuele `main`. Voer dit commando pas uit nadat de builder in main staat.

## Snelle en volledige controles

- **Rekenlab:** lokaal en op pull requests alleen `snel.sh`; die sluit zware
  volumetests uit. Voer daarnaast beide hierboven genoemde `--check`-bouwers
  uit. De volledige modelset en browsermatrices horen bij de
  relevante workflow of een expliciet gekozen browsercontrole. Zie
  [`AGENTS.md`](../AGENTS.md#3-werkwijze-en-opleveren).
- **Rekenhuis:** de modeltest en browserbuildcontrole zijn de lokaal genoemde
  controles. De browsermatrix kan afzonderlijk worden aangezet.
- **Overige apps:** gebruik alleen de bestaande, gerichte commando's uit hun
  bouwinstructies. “Volledig” betekent hier niet automatisch dat een test
  geschikt is om lokaal of op iedere PR te draaien.

## Python, Node en Playwright

- De repositorybrede controles gebruiken Python (`tools/controleer.py`).
- Node's ingebouwde `--test`-runner wordt door onder meer Rekenlab, Rekenhuis,
  Buffers en Grammaticalab gebruikt. Sommige historische `.cjs`-tests worden
  rechtstreeks met `node` gestart.
- Browsercontroles gebruiken Playwright en Chromium. Sommige zijn Python-tests,
  andere Node-scripts. Controleer per BOUWEN.md welke browserinstallatie en
  HTTP-server nodig zijn; een Chromium-emulatie is geen fysieke apparaattest.
- Er is geen algemene root-`npm test` of sitebrede build.

## CI

De 11 workflowbestanden staan in [`.github/workflows/`](../.github/workflows/).
De herbruikbare controles omvatten `tools/controleer.py`, app-specifieke builds
en tests, en optionele browserjobs. Appworkflows kunnen op pull requests en/of
handmatig worden gestart; de publicatieworkflow is sinds 11-11-2026 alleen
handmatig. Raadpleeg de actuele workflow om triggers en paden te verifiëren.
Een workflow die wordt overgeslagen is geen testresultaat voor die app.

## Bijwerken

Pas dit overzicht aan wanneer een testscript, workflowtrigger, buildcontrole of
de lokale/CI-afspraak verandert. Controleer dan eerst de betreffende README,
BOUWEN.md en workflow. De index beschrijft commando's, maar vervangt die
brondocumentatie niet.
