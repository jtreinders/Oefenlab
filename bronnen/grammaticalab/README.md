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
0,5 seconde. De handmatig vastgelegde voorbeelden toetsen grammaticale inhoud;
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

## Uitgebreide engine (ontwikkelronde 2)

De openbare ingang blijft `engine.mjs`: `generate`, `series`, `answer`, `check`,
`words`, `topics`, `patterns` en `random`. Bestaande opgeslagen reeksen bewaren
hun eigen tokens en antwoorden en worden niet opnieuw gegenereerd.

- `lexicon/`: zelfstandige naamwoorden, werkwoorden, bijvoeglijke naamwoorden,
  voornaamwoorden, bijwoorden, voorzetsels, determinatoren, semantiek en valentie.
- `constructions.mjs`: declaratieve constructieconfiguraties; woordkeus, getal
  en adjectieven tellen niet als afzonderlijke constructie.
- `rules.mjs`: congruentie, adjectiefverbuiging, meetbaar moeilijkheidsmodel.
- `engine.mjs`: semantische selectie, tokenisering, generatie en reeksplanning.
- `answers.mjs`: antwoordmodellen en exacte tokencontrole.
- `theory.mjs` / `session.mjs` / `app.mjs`: vakdidactiek, sessie en interface.

De schema-/verwijzingsvalidator draait bij het laden van de bank en gooit bij
ongeldige data een fout. Dat is geen algemene Nederlandse spellingchecker.
`pluralSpellingChange` betekent dat de meervoudsvorm afwijkt van het ongewijzigde
lemma plus `en` of `s` (ook verdubbeling, apostrof en klinkerwisseling); het is
geen uitspraak dat elk zo gemarkeerd woord taalkundig onregelmatig is.
Genus onderscheidt hier de-woorden en onzijdige het-woorden, geen volledige
mannelijk/vrouwelijk-classificatie. Voornaamwoorden hebben afzonderlijke
functiegegevens; `hun` als ontvanger en als bezit zijn afzonderlijke records.

Controleer een uitbreiding eerst met de snelle suite:

```sh
node --test bronnen/grammaticalab/tests/model.test.mjs
```

Volledige generatietest (expliciet aangevraagd in deze ontwikkelronde; apart van
de snelle suite, doorgaans enkele seconden):

```sh
node bronnen/grammaticalab/tests/volume.mjs bronnen/grammaticalab/variatierapport.json
```

Deze test maakt 3.375 reeksen van 30: 101.250 geaccepteerde gevallen, evenredig
verdeeld over negen onderwerpen en drie niveaus. De seeds staan vast in het
script. Het JSON-rapport bevat volledige verdelingen, gebruikte/onbenutte
woorden, afwijzingsredenen, moeilijkheid en herhalingsmaten. De controle faalt
als een actieve lexicale categorie onbenutte lemma's heeft. Alleen de
voorzetselreserve is hiervan uitgezonderd: momenteel wordt uitsluitend `in`
in een ondubbelzinnige plaatsbepaling gebruikt. De andere 29 zijn **geen**
bewijs van ondersteunde voorzetselconstructies.

`fingerprint` vervangt zelfstandige naamwoorden door hun semantische categorieën
en adjectieven door een woordsoortmarker. Gelijke fingerprints zijn hier de
operationele definitie van bijna-identieke zinnen; dit is geen algemene
semantische gelijkheidsmeting. Binnen een reeks van 30 wordt iedere fingerprint
hoogstens eenmaal toegelaten. Constructies worden uit de minst gebruikte
mogelijkheden gekozen; identieke opeenvolgende hoofdwerkwoorden worden geweigerd.
De verdeling over werkwoorden en domeinen is daarmee nog niet uniform.

`reference-cases.mjs` legt analyses apart van de generator vast; de lexicale
referentie bevat alle 66 hoofdwerkwoorden, met een apart regelmatig vormmodel en
expliciete risicovormen. Een kleine losse naamwoordreferentie controleert
lidwoorden en lastige meervouden. Deze interne referenties zijn niet uit de
gegenereerde annotaties geëxporteerd, maar evenmin een externe docentbeoordeling.
De volumetest bewijst automatische consistentie, geen onafhankelijke validatie
van 101.250 Nederlandse zinnen. Zie de actuele overdracht voor aantallen,
beperkingen en de nog benodigde inhoudelijke/browserbeoordeling.
