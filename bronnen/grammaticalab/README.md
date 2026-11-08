# Grammaticlab: snelle ontwikkelcontroles

De applicatie heeft geen packages of bouwstap nodig. Alles onder
`site/nederlands/grammaticalab/` is gewone HTML, CSS en JavaScript (ES-modules).

Vanuit de repository:

```sh
node --test bronnen/grammaticalab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 8000 --directory site
```

Open daarna `http://localhost:8000/nederlands/grammaticalab/`.
Open niet via `file://`: browsers blokkeren daar ES-module-imports.
De pagina werkt zonder internet zodra de sitebestanden via een lokale webserver
worden aangeboden. Er is geen serviceworker of offline downloadfunctie.

`model.test.mjs` gebruikt alleen ingebouwde Node-modules. De test duurt circa
0,3 seconde. De handmatig vastgelegde voorbeelden toetsen grammaticale inhoud;
volumetests toetsen onder meer annotatie-invarianten. Dit zijn verschillende
soorten bewijs: een geslaagde volumetest bewijst niet dat elke Nederlandse
constructie juist wordt geanalyseerd.

## Optionele DOM-simulatie (geen browser)

`tests/bediening-dom.mjs` voert de echte controller met een DOM-simulatie uit.
Alleen deze ontwikkeltest gebruikt LinkeDOM. Dit pakket komt **niet** in de
applicatie, de repository of de sitezip en wordt nooit door leerlingen geladen.
Installatie kan in een tijdelijke map buiten de repository:

```sh
npm install --prefix /tmp/grammaticalab-dom --no-audit --no-fund linkedom@0.18.12
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-dom/node_modules/linkedom/esm/index.js node bronnen/grammaticalab/tests/bediening-dom.mjs
```

De test controleert 27 onderwerp/niveaucombinaties, twee antwoordvakken,
selectie/deselectie, tussenstappen, hulpaanpassing, een volledige oefenronde,
resultaten, tabwisseling, stoppen/hervatten, herladen en geweigerde opslag.
Deze simulatie controleert **geen** layout, browserfocus, Safari of schermlezers.

## Nog uit te voeren browsercontroles

Volgens AGENTS.md zijn geen browsers gestart. Na afzonderlijke opdracht:

- iPhone/Safari en Chromium: 390, 768, 1280 en 1920 pixels; geen overloop.
- Toetsenbord: tabbladen met pijlen/Home/End; tokens met Tab/Enter/spatie;
  focus na feedback en na de volgende stap.
- Schermlezer: opdracht, geselecteerde tokens, twee antwoordvakken en livefeedback.
- Wisselen/herladen met gedeeltelijke antwoorden, hint en gecontroleerde stap;
  dezelfde controle met geblokkeerde localStorage.
- Geen consolefouten, 404's of externe netwerkverzoeken; teruglink en catalogusfilter.

Start geen browserworkflow of publicatie als onderdeel van de snelle tests.
De bestaande nachtpublicatie is momenteel uitgeschakeld; deze controles gebeuren
niet vanzelf. De workflowbestanden zijn ongewijzigd.
