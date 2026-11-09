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

## Fase 3: gecontroleerde zinnenbank

De generator is behouden, maar levert geen live oefeningen meer. De controller
importeert uitsluitend `production.mjs`. Momenteel bevat die **nul zinnen**:
er heeft nog geen menselijke goedkeuring plaatsgevonden. Oefenen en Vrij proberen
geven daarom een duidelijke dekkingsmelding; Uitleg blijft beschikbaar. Het
vaste uitlegvoorbeeld is lesmateriaal, geen gegenereerde oefening of bewijs
van beoordeling. Oude generatorreeksen blijven als lokale snapshot bewaard;
de instellingen en behaalde voortgang blijven behouden. Hervatten mag uitsluitend
met zinnen die nog in de actuele toegelaten bank staan.

Alle onderstaande commando's draaien vanuit de repositoryroot met Node 20+.
Geen installatie voor de CLI of website, geen externe API. De datum is een
expliciete batchdatum; gebruik voor nieuwe batches de werkelijke datum.

```sh
# Reproduceer de opgeleverde batch in een NIEUW tijdelijk bestand:
node bronnen/grammaticalab/bank/cli.mjs generate --count 10000 --seed 420 --at 2026-11-08T00:00:00.000Z --bank /tmp/grammaticalab-reproductie.json.gz

# Aanvullen bewaart bestaande oordelen en meldingen:
node bronnen/grammaticalab/bank/cli.mjs generate --append yes --count 270 --seed 1000420 --at 2026-11-09T12:00:00.000Z
node bronnen/grammaticalab/bank/cli.mjs validate
node bronnen/grammaticalab/bank/cli.mjs review --count 270
node bronnen/grammaticalab/bank/cli.mjs report

# Lokale beoordeling en dashboard (alleen localhost):
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000/bronnen/grammaticalab/bank/beoordelen.html
# Kies beoordelingsset.json; laad kwaliteit.json in het dashboard.

# Besluiten na afzonderlijke inhoudelijke beoordeling importeren:
node bronnen/grammaticalab/bank/cli.mjs review --decisions /pad/grammaticalab-beoordelingen.json

# Door een leerling vrijwillig overgedragen meldbestand verwerken:
node bronnen/grammaticalab/bank/cli.mjs reports --input /pad/grammaticalab-meldingen.json
# Optioneel: --hold no, of --max-holds 5 (standaard maximaal 10).
node bronnen/grammaticalab/bank/cli.mjs report
node bronnen/grammaticalab/bank/cli.mjs export

# Volledige onderhoudscyclus; optioneel --input /pad/meldingen.json:
node bronnen/grammaticalab/bank/cli.mjs maintain --count 270 --seed 2000420 --at 2026-11-10T12:00:00.000Z

# Snelle model- en bankcontroles:
node --test bronnen/grammaticalab/tests/model.test.mjs bronnen/grammaticalab/tests/bank.test.mjs
python3 tools/controleer.py
```

`generate` weigert een bestaande bank te overschrijven zonder `--append yes`
of expliciet `--replace yes`. Gebruik replace uitsluitend voor bewuste
reproductie, nooit op een bank met beoordelingen. `--bank` kiest een ander
bankbestand. `--out` kiest uitvoer bij review/report/export/reports. `maintain`
schrijft de vaste review-, risico-, rapport- en productieartefacten; inspecteer
de diff vóór commit. Geen van deze opdrachten keurt inhoud goed of publiceert.

De kandidaatbank staat als gzip-gecomprimeerde JSON buiten `site/` (~4 MB).
Uitpakken voor handmatige inspectie: `gzip -dc bronnen/grammaticalab/bank/kandidaten.json.gz > /tmp/kandidaten.json`.
De beoordelingsomgeving leest gewone JSON, standaard de kleinere set van 270.
Banken gebruiken schema v1 (`bank.schema.json`) met generator- en lexiconversie.
De import controleert daarnaast statushistorie, unieke zinnen en ID's, token-ID's
en metadata. Versiewijzigingen vragen expliciete migratie en herbeoordeling.

De reviewer toont ieder antwoord met markering en automatische risicosignalen.
Voor goedkeuring moet ieder ondersteund onderwerp worden aangevinkt. Er is geen
bulkgoedkeuring. Download besluiten vóór sluiten: ze staan tot die tijd alleen
in het geheugen. De CLI controleert de inhoudshash; gewijzigde of dubbele
besluiten worden geweigerd. Bij een ongeldige import wordt de bank niet deels
opgeslagen. Opmerkingen staan los van statusovergangen. Rol/initialen zijn alleen
lokale beoordelingsherkomst, geen accounts of bewezen digitale identiteit.
Vertrouw alleen eigen, nagekeken beoordelingsbestanden.

Productiebeleid is `individual-only`. Een beoordeelde constructie en automatische
validatie zijn afzonderlijke lagen en geven geen exportrecht. Export bevat tokens,
antwoordsets en noodzakelijke selectiemetadata, geen meldingen, beoordelaars,
opmerkingen, seed, controledetails of ander ontwikkellogboek. De eerste export
is minimaal. Bij een latere grote goedgekeurde bank kan splitsing per niveau
worden toegevoegd; 10.000 kandidaten worden nu nergens door de leerling geladen.
De controller importeert ook de engine en woordenbank niet meer.

Leerlingmeldingen staan onder `grammaticalab-meldingen-v1`; maximaal 2.000,
300 tekens toelichting. Een willekeurige lokale installatiecode voorkomt dubbel
tellen na herhaalde export. Geen naam, e-mail, IP, URL of apparaatkenmerken worden
vastgelegd. Vrije tekst kan alsnog persoonsgegevens bevatten: de interface vraagt
expliciet die niet in te vullen. Meldingen worden niet verzonden. Zonder opslag
blijven ze in geheugen en kunnen ze vóór sluiten worden geëxporteerd. Wissen van
browserdata kan de installatiecode veranderen; onafhankelijke personen zijn
zonder accounts niet vast te stellen. Eén melding bepaalt geen taalkundige waarheid.

Ernstige meldingen zetten `needsReview`, voeren modelcontrole opnieuw uit en
rapporteren verwante constructies. Standaard worden maximaal 10 zinnen door
meldingen vastgehouden; voor goedgekeurde zinnen tevens maximaal 10% van de
beoordeelde populatie. De kleinste banken worden zo niet volledig uitgeschakeld.
Boven het plafond blijven meldingen zichtbaar als pending, zonder collectieve
uitsluiting. Een ontwikkelaar moet die wachtrij beoordelen. Het beleid kan worden
uitgeschakeld. Wijzigingen worden pas zichtbaar op de website na een handmatig
gecontroleerde export en aparte publicatie.

Selectie spreidt constructie, hoofdwerkwoord en domein, weigert gelijke
fingerprints binnen een reeks en bewaart maximaal 150 recente zinnen lokaal.
Die historie wordt niet stilzwijgend genegeerd bij uitputting. Een melding
vervangt alleen de huidige opgave; resultaten, index, hulpstand, streak en
beheersingslabels veranderen niet. Fouten en hints van de vervallen opgave tellen
niet mee. Maximaal 30 vervangingen per reeks; daarna kan de leerling stoppen.
Als vervanging ontbreekt blijft de voortgang bewaard met een duidelijke melding.

De DOM-test gebruikt uitsluitend in het testproces synthetisch goedgekeurde
zinnen. Geen testbesluit wordt in kandidaten- of productiegegevens opgeslagen.
Deze simulatie is geen browsercontrole. De volledige volumetest en browsergrenzen
staan hierboven. [Fase-3-rapport en beperkingen](../../overdracht/GRAMMATICALAB-FASE3.md).

Reviewer/dashboard ook zonder browser simuleren (dezelfde tijdelijke dependency):

```sh
GRAMMATICALAB_DOM_MODULE=/tmp/grammaticalab-dom/node_modules/linkedom/esm/index.js node bronnen/grammaticalab/tests/beoordelen-dom.mjs
```
