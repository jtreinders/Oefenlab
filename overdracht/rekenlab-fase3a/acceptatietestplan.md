# Rekenlab fase 3A — acceptatietestplan

24 oktober 2026. Basis: main `afdab62ad38952c2e5b7464efe6a610e73f26eae`, inclusief gemergde PR #121. Generator 2.3.0, 36 actieve vaardigheden, waaronder rk.g.036–043. Branch `codex/rekenlab-fase3a-leerlingproef`. Geen merge of publicatie. Geen nieuwe generatoren, accounts, opslagvelden of gegevensverzameling.

## Leesroute

- [Bevindingen en besluit](bevindingen.md): bewijs, beperkingen en GO/NO-GO.
- [Docentprotocol](docentprotocol.md) en [kopieerbaar observatieformulier](observatieformulier.md).
- [Opgavensteekproef](opgavensteekproef.md): alle 36 vaardigheden × vijf tiers × alle varianten, seed 17. Bevat antwoorden; alleen voor de docent.
- `opgavensteekproef.json`: dezelfde 455 gevallen met figuurdata, hints, antwoordvorm en feedback.
- [Adaptieve samenvatting](adaptieve-samenvatting.md) en `adaptieve-scenarios.json`: 180 synthetische routes met 3.960 beslissingen; geen leerlingdata.
- `productiecontrole.json`: tijdstip, HTTP-status, MIME en SHA-256 per geleverd uitvoerbaar bestand.
- `testresultaten.txt`: werkelijk uitgevoerde opdrachten en uitkomsten.

## Acceptatiematrix

| Onderdeel | Werkwijze | Verwachting / bewijs |
|---|---|---|
| Actuele situatie | Lees AGENTS.md, prototype/herbouw, G1/G2/G3 in LEESMIJ, fase 38, 1a/1b, 2a/2b en 2c incl. PR121-herstel; vergelijk actuele main | Alleen actieve registry bepaalt scope; geen 162-doelenbank activeren |
| Bereikbaarheid | Registry, generator, corrector en bestaande browsermatrix; modulekeuze A/B/C/G/D/all | Alle 36 selecteerbaar; opgaven in vijf tiers; geen lege module, JS-fout of 404 |
| Productie | Read-only hashvergelijking HTML/CSS/JS van beide apps; distributiechecks | 85/85 identiek; datum vastleggen. Dit bewijst geen gelijkheid van niet-gecontroleerde afbeeldingen/gedeelde bestanden |
| Adaptief | Vijf profielen per vaardigheid, standaarddrempels, vaste seeds/tijden | Drie zelfstandige successen promoveren één tier, drie fouten geven ondersteuning; plafond vijf; hulp bewijst geen zelfstandigheid |
| Voorkennis | Achterstandprofielen + expliciete b.add→b.equivalent-route + bestaande G1-suite | Alleen passende voorvaardigheid; eigen tier; twee zelfstandige successen, terug naar doel op actuele tier; geen oneindige keten |
| Nieuwe decimalen | Geen externe automatische voorkennisroute als die ontbreekt | Eigen hints/niveauverlaging blijven werken; afwezigheid van een route is geen bewezen diagnose |
| Correctheid | Onafhankelijke bestaande orakels op 2.275 gevallen, vijf seeds incl. 0 en maximale uint32 | Verwacht antwoord geaccepteerd; ongeldige tekst afgewezen; feedback en hint aanwezig |
| Didactiek | Inhoudelijk lezen van één variant op alle 180 skill/tier-combinaties; aanvullende varianten en figuren gericht beoordelen | Rekenuitkomst, B1-taal, eenheid, exacte/afgeronde vorm, hint en feedback passend; technische uitslag apart van didactisch oordeel |
| Eerste antwoord | Fout→verbetering; hint→reload→goed; dubbel indienen | Eerste antwoord onveranderd; hulp blijft bewaard; geen dubbel bewijs of dubbele beloning |
| Historie | Bestaande model-/compatibiliteitsfixtures en hersteltests | Versies 1.0–2.2 reproduceerbaar, actieve opgave/seed/hint blijven; geen herschreven historie |
| Keten | Echte browserroutes Rekenlab→resultaat→Rekenhuis, retry/reload/import | Juiste munten, één ontvangstbon; geen succesmelding zonder bevestigde opslag |
| Mobiel | Chromium/WebKit waar beschikbaar, 375/390/430 en desktop; touch en toetsenbord | Komma-invoer, breuken, zichtbare labels, plaatsing op lijn en grafiek; geen horizontale overflow |
| Leerlingproef | Vijf anonieme observaties volgens protocol | Begrip, invoer, hints, niveau, vastlopen, duur en beloningsbegrip afzonderlijk gemeten |

## Herhalen

Vanuit repositoryroot (Node en Playwright plus browser(s) geïnstalleerd):

```sh
node bronnen/rekenlab/fase3a/acceptatie.mjs
python3 bronnen/rekenlab/fase3a/productiecontrole.py
node bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenhuis/tests/model.test.mjs
REKENLAB_BROWSER=/usr/bin/chromium REKENLAB_ENGINE=chromium node bronnen/rekenlab/tests/browser-decimals.cjs
REKENLAB_BROWSER=/usr/bin/chromium node bronnen/rekenlab/tests/browser.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5b.cjs
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 tools/controleer.py
python3 tools/browsertest.py
git diff --check
```

Pas browserpad aan de machine aan. `REKENLAB_WIDTHS=430` beperkt de decimalenproef voor diagnose; de volledige standaardmatrix blijft verplicht voor acceptatie. Een modelprofiel gebruikt onafhankelijke orakels om antwoorden te kiezen; het simuleert geen echt denkproces of werkelijk leestempo. Een foutieve invoer is hier bewust `onjuist`, dus G1/G2-regressies blijven nodig voor specifieke misvattingen. De snelle vmbo-route begint met een synthetische tier-3-toestand; dit is geen nieuwe schooltypekeuze of plaatsingstoets.

Verander geen fixtures om een fout te laten verdwijnen. Noteer bij een falende test de concrete skill/tier/variant/seed, eerste foutmelding en oorzaak. Een niet-uitgevoerde of onbesliste controle krijgt de status OPEN, nooit PASS.
