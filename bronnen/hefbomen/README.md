# Hefbomen en katrollen — bouwbronnen en controles

De bestaande statische leerlingpagina is `site/natuurkunde/hefbomen-katrollen.html`.
Alleen deze app, haar eigen 3D-adapter en overdracht zijn gewijzigd.

## Bouwen

Vanaf de repositoryroot, met Python 3:

```sh
python3 bronnen/hefbomen/hefbomen-work/build.py
python3 bronnen/hefbomen/hefbomen-work/build.py --check
```

De build voegt `shell.html`, `style.css`, `model.js` en `app.js` samen op de
bestaande site-locatie. Er is geen bouwstap op de webserver. `--check` controleert
bytegelijkheid en schrijft niets. De historische bestanden `*-syntax.js`,
`update-old.py`, `render.cjs` en `krachten-review/` zijn geen actuele bouwinvoer;
voer de oude patchscripts niet opnieuw uit.

## Geautomatiseerde controles

```sh
node bronnen/hefbomen/tests/audit.cjs
node bronnen/hefbomen/tests/assessment.cjs
node bronnen/hefbomen/tests/model.cjs
node bronnen/hefbomen/hefbomen-work/test.cjs
node bronnen/hefbomen/tests/workshop.cjs
node bronnen/hefbomen/tests/pulley.cjs
node bronnen/hefbomen/tests/learning.cjs
python3 bronnen/hefbomen/tests/browser.py
python3 bronnen/hefbomen/tests/input-browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

De DOM-tests gebruiken de bestaande jsdom-testafhankelijkheid (30.1.2), geen
runtimeafhankelijkheid van de site. Installeer die desgewenst buiten de repository
en zet `NODE_PATH` naar die `node_modules`. In de gebruikte omgeving:
`NODE_PATH=/workspace/oefenlab-test-deps/node_modules`.

De browsertests gebruiken de bestaande Python/Playwright-infrastructuur en een
lokale Chromium. `browser.py --browser /pad/naar/chromium` kiest een andere
uitvoerbare browser; `--url http://127.0.0.1:8000` gebruikt een bestaande server.
Zonder URL start de gerichte test zelf een tijdelijke lokale server. De aanvullende
invoertest gebruikt `/usr/bin/chromium`. Hiervoor moet de omgeving lokale
netwerkverbindingen en browserprocessen toestaan.

Zie `NATUURKUNDIGE-CONTROLE.md` voor de audit en `AFBEELDINGEN-GEWENST.md` voor
ontbrekende praktijkfoto’s. Uitkomsten en beperkingen staan in
`overdracht/hefbomen.md`. Browseremulatie vervangt geen fysieke touch- of pentest.

Opdracht 2 (20 oktober 2026): 48 oefenvarianten, afzonderlijke hulp-/foutregistratie,
opgavespecifieke toleranties en numerieke invoeralternatieven. `audit.cjs`
controleert 10.020 opgaven uit de actuele bankvoorbereiding zonder DOM, met
onafhankelijk afgeleide antwoorden; `assessment.cjs` doorloopt alle 48 varianten
in de echte leerlingpagina en controleert registratie, invoer en animatietekens.
