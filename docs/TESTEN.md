# Testen

Deze pagina verwijst naar bestaande testcommando's; ze introduceert geen
testframework. Gebruik de meest specifieke `README.md` of `BOUWEN.md` als
leidend voorschrift.

## Visuele acceptatie voor simulaties

Voor nieuwe of gewijzigde simulaties is de [visuele acceptatie uit de simulatiestandaard](SIMULATIESTANDAARD.md#10-acceptatiechecklist) verplicht vóór oplevering. De onderstaande afspraak over wanneer je de algemene Playwright-suite draait, geldt voor die suite.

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
| Toetslab | Zie de afzonderlijke `node .../tests/*.cjs`-tests en de tests die per onderwerp in [`BOUWEN.md`](../bronnen/toetslab/BOUWEN.md) staan | `python3 bronnen/toetslab/build.py --check` (niet-schrijvend; vergelijkt bytegewijs met `site/toetslab/`, `index.html` is handmatig en uitgesloten) en `python3 bronnen/toetslab/tests/build-check.py`. | Dezelfde BOUWEN.md noemt Playwright/Chromium-browsertests per bank. |
| Grammaticalab | `node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs` | `python3 bronnen/grammaticalab/bouw/bouw_bank.py --check` controleert gegenereerde zinnenbanken; `python3 bronnen/grammaticalab/bouw/bouw_deellabs.py --check` de deellabs | Browsercontrole: Onbekend in de huidige `bronnen/grammaticalab/README.md`. |
| Amfolyten | `node --test bronnen/amfolyten/*.test.mjs`; aanvullend `python3 bronnen/amfolyten/controleer.py` en `python3 bronnen/amfolyten/test_build.py` | `python3 bronnen/amfolyten/build.py --check` | Browserregressie en visuele controle staan in [`README.md`](../bronnen/amfolyten/README.md). |
| Buffers | `node --test --test-isolation=none bronnen/buffers/*.test.mjs` (README: Node 24; met Node 20 kan standaard `node --test`) | `python3 bronnen/buffers/build.py --check` | `python3 bronnen/buffers/browser.py` met lokale HTTP-server; zie [`README.md`](../bronnen/buffers/README.md). |
| Enzymlab | `node --test bronnen/enzymen/*.test.mjs` | Geen appbuilder of `--check` vastgesteld; vijf modelmodules staan ook in `site/` | Playwright-suite niet vastgesteld. |
| Elektrochemielab | `node --test bronnen/elektrochemielab/*.test.mjs` | Zeven bronmodules zijn gelijk aan de siteversies; geen complete builder/`--check` vastgesteld | Browsercontroles en prototypes staan in de bronmap; niet lokaal uitgevoerd. |
| NaSk-startlab | `node bronnen/nask-startlab/tests/dekking.mjs` | `python3 bronnen/nask-startlab/build.py --check` | `python3 bronnen/nask-startlab/tests/browser.py` met Playwright; zie [`BOUWEN.md`](../bronnen/nask-startlab/BOUWEN.md). |
| Schaal van het universum | Geen modeltest aangetroffen | Generatoren maken JSON-datasets uit externe bronbestanden; geen `--check` | Invoerbestanden en optionele Python-dependency staan in de scripts. |
| Stoffenonderzoekslab | De modelcommando's staan in [`BOUWEN.md`](../bronnen/stoffenonderzoekslab/BOUWEN.md) | `python3 bronnen/stoffenonderzoekslab/build.py`; geen `--check` aangetroffen | Playwright-browsercommando's staan in BOUWEN.md. |
| Ecosysteemlab | `node bronnen/ecosysteemlab/bron/test-meadow.cjs` | `python3 bronnen/bouw-overdracht.py ecosysteemlab --uit /tmp/oefenlab-bouw`; er is geen builder-`--check` beschreven | Oude aanvullende DOM-tests hebben historische paden; zie [`README.md`](../bronnen/ecosysteemlab/README.md). |
| Waterlab | `node --test bronnen/waterlab/tests/warmte.test.mjs` | Geen bouwstap; de sitebestanden zijn de bron | `node bronnen/waterlab/tests/browser.cjs` is volgens BOUWEN.md alleen op verzoek van JT of vóór een merge. |
| Weerlab | Modeltests `node bronnen/weerlab/tests/model.mjs` en andere tests staan in [`BOUWEN.md`](../bronnen/weerlab/BOUWEN.md) | `python3 bronnen/weerlab/build.py`; geen `--check` aangetroffen | Meerdere browser- en proefbrowser-tests zijn gedocumenteerd; uitvoerlocaties en beperkingen staan in BOUWEN.md. |
| Taallabs | `node bronnen/taallab/controleer-zinnen.mjs` | `python3 bronnen/taallab/bouw.py --check` | Zie [`README.md`](../bronnen/taallab/README.md). |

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

## Praktijkvalidatie en vrijgave

Een ontbrekende praktijktest houdt een merge of publicatie niet tegen. Zie [`AGENTS.md`](../AGENTS.md), *Praktijkvalidatie is geen vrijgavevoorwaarde*.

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

De workflowbestanden staan in [`.github/workflows/`](../.github/workflows/).
De herbruikbare controles omvatten `tools/controleer.py`, app-specifieke builds
en tests, en optionele browserjobs. Appworkflows starten op pull requests en/of
handmatig. Een merge naar `main` zet de site vanzelf online via SFTP; elke nacht
volgt een grondige controle. Zie [`AGENTS.md`](../AGENTS.md#3-werkwijze-en-opleveren),
ook voor een run die op `action_required` blijft staan.
Een workflow die wordt overgeslagen is geen testresultaat voor die app.

## Bijwerken

Pas dit overzicht aan wanneer een testscript, workflowtrigger, buildcontrole of
de lokale/CI-afspraak verandert. Controleer dan eerst de betreffende README,
BOUWEN.md en workflow. De index beschrijft commando's, maar vervangt die
brondocumentatie niet.
