# Actueel: koppeling met het docentgoedgekeurde corpus

De CSV-goedkeuring van JT en de reproduceerbare leerlingexport staan beschreven
in [corpus/LEESMIJ.md](corpus/LEESMIJ.md). De leerlingbank krijgt 839 aanvullende
corpuszinnen; alle 27 onderwerp/niveaucombinaties leveren daarmee een reeks van tien
op de keuze ‘Alleen door docent gecontroleerd’. De bestaande generatorbank blijft
behouden. Alleen geschikte onderwerpen worden aangeboden; lesmateriaal wordt
uitgesloten, ook bij duplicaten in de verzamel-CSV.

De onderstaande fasebeschrijvingen zijn de geschiedenis vóór deze koppeling.

---

# Actueel: brongeïnformeerde fase 6

Zie [de actuele overdracht](../../overdracht/GRAMMATICALAB-FASE6.md),
[inhoudsmatrix en rapport](bank/phase6-source/RAPPORT.md) en
[50 blinde docentbeoordelingszinnen](bank/phase6-source/BLIND-50.md).
De negen uitlegonderwerpen hebben 1F/2F/3F-uitwerkingen. Het expliciete
`source-v1`-generatorprofiel en de nieuwe uitbreidingseditie leveren uitsluitend
kandidaten; de leerlingexport en veiligheidswoordenbank blijven ongewijzigd.
Alle oudere secties hieronder beschrijven eerdere fasen en blijven als geschiedenis.

---

# Actueel: semantische generator

De nieuwe generator gebruikt scenario's, gekoppelde verhaalschema's en afzonderlijke
semantische kwaliteitscontrole. De eindset bevat 100 zinnen over alle negen onderwerpen,
drie niveaus en 60 constructies. Twee onafhankelijke beoordelaars vinden 88–91 zinnen
natuurlijk; 12 hebben bij minstens één beoordelaar nog twijfel. Er zijn geen formele
docent- of nieuwe antwoordgoedkeuringen toegekend. Oude bank en leerlingexport blijven
bytegelijk behouden.

Begin bij [de semantiekoverdracht](../../overdracht/GRAMMATICALAB-SEMANTIEK.md),
[de eerste 25 beoordelingszinnen](bank/semantic-review-v3/EERSTE-25.md) en
[het onafhankelijke rapport](bank/semantic-review-v3/RAPPORT.md).
De oorspronkelijke 25 docentbesluiten met volledige IDs ontbreken nog; de 17 echte
negatieve docentvoorbeelden kunnen pas met die bron worden geregistreerd.

```sh
node bronnen/grammaticalab/bank/semantic-set.mjs
node bronnen/grammaticalab/bank/semantic-report.mjs
node --test bronnen/grammaticalab/tests/semantics.test.mjs
```

De oudere secties hieronder blijven behouden als geschiedenis en documentatie van
de bestaande bank. Voor nieuwe generatie geldt versie `grammaticalab-4.0-scenario-nl-2`.

---

# Aanvullende annotatiearchitectuur (actueel)

De fase-4-basissectie hieronder bewaart de voorafgaande v1-werkwijze. Gebruik voor
nieuwe beoordelingen de v2-pakketopdracht en annotatiecommando’s in deze sectie.

Alle 10.000 kandidaten hebben `grammar-inventory-1`: acht woordsoorten,
werkwoordsvormen/voornaamwoordsubtypen, alle deelzinnen en zes zinsdeelrollen,
exacte token- en tekenposities, grenzen, nevenschikking en niet-aaneengesloten delen.
De vier aanwezigheidsstaten zijn `present`, `absent`, `not-applicable`, `uncertain`.
Deze inventaris komt uit het bestaande generatorgegevensmodel en is **geen nieuwe
onafhankelijke grammaticale goedkeuring**. De 370 echte oude beoordelingen blijven
bewaard; uitsluitend hun werkelijk beoordeelde negen antwoordsets zijn naar losse
onderwerpbesluiten vertaald. Volledige onafhankelijke v2-inventarisbeoordelingen: 0.

Zinsoordelen (`sentenceReviews`), antwoordbesluiten (`topicReviews`), gedetailleerde
inventarisoordelen (`componentReviews`) en veiligheid blijven gescheiden.
`annotation-review.mjs` biedt `annotationIndex`: één ID kan in meerdere onderwerpindexen
voorkomen zonder zinsduplicatie. Selectie ondersteunt onderwerp, niveau, aanwezige
woordsoorten (`features`), constructie, kwaliteit en veiligheidsstatus; de verplichte
veiligheidscontrole blijft vóór alle filters gelden.

Een zinsoordeel is aan de teksthash gebonden. Ieder onderwerp heeft een eigen hash
over tekst/tokens, doeldeelzin, niveau, antwoord en relevante woordsoortmetadata.
`topicOverrides` bewaart een correctie naast de oorspronkelijke generatoranalyse.
De correctie invalideert alleen eerdere goedkeuringen voor dat onderwerp, ook bij
terugzetten naar een oud antwoord. Tot expliciete herbeoordeling wordt het aangepaste
antwoord ook experimenteel niet gebruikt. Andere goedgekeurde onderwerpen blijven
bruikbaar. Oefenen toont geen onbeoordeelde tussenstap bij een gedeeltelijk toegelaten zin.
De productie-export bevat het effectieve antwoordmodel; de volledige inventaris en
beoordelingsgeschiedenis blijven buiten de website. Gelijke goedkeuringen voor alle
ondersteunde onderwerpen worden compact opgeslagen als `uniform-supported-topics`;
gedeeltelijke beoordelingen krijgen `per-topic`-metadata.

```sh
node bronnen/grammaticalab/bank/cli.mjs migrate-annotations
# Reviewerdownload bevat afzonderlijk annotationDecisions; oude besluiten staan in decisions.
node bronnen/grammaticalab/bank/cli.mjs annotation-review --input /pad/beoordelingen.json
node bronnen/grammaticalab/bank/cli.mjs export
node bronnen/grammaticalab/bank/cli.mjs report
# Nieuwe volledige pakketten (bewaar oude v1-pakketten):
node bronnen/grammaticalab/bank/cli.mjs ai-packages --out /pad/batches-v2 --revision 2 --review-version independent-nl-2
node --test bronnen/grammaticalab/tests/model.test.mjs bronnen/grammaticalab/tests/bank.test.mjs bronnen/grammaticalab/tests/phase4.test.mjs bronnen/grammaticalab/tests/annotations.test.mjs
```

De reviewer toont de volledige inventaris en aparte zin-/onderwerpbesluiten. Via
“Per onderwerp beoordelen of antwoord corrigeren” kies je expliciet het oordeel;
correcties gebruiken nulgebaseerde tokenposities en worden apart gedownload.
Importeer, laad de bank opnieuw en beoordeel pas daarna het gecorrigeerde antwoord.
Een correctie en een goedkeuring in één stap worden niet automatisch gecombineerd.
De nieuwe import schrijft het hele bestand atomair of weigert het helemaal.

De AI-v2-import vereist een eigen volledige inventaris, alle onderdeelbesluiten,
negen expliciete onderwerpbesluiten en een onafhankelijk veiligheidsoordeel.
Ontbrekende gegevens, verkeerde posities of goedkeuring van een afwijkend model
worden geweigerd. Echte analyses mogen verschillen in zinsstructuur; die afwijking
wordt bewaard als afkeur/twijfel en forceert geen overschrijving van de engine.
Gebruik de bijgewerkte [agentopdracht](bank/AGENT-BEOORDELING.md).
Nieuwe v1-goedkeuringen zijn na migratie geblokkeerd; oude identieke import blijft
idempotent. `annotation-pilot/` bevat 25 nog **onbeoordeelde** v2-kandidaten, geen
extra AI-aanroepen of goedkeuringen. De oude pakketten blijven herleidbare historie.

[Volledig aanvullingsrapport](../../overdracht/GRAMMATICALAB-ANNOTATIE.md).

---

# Actueel: Grammaticlab fase 4

De oudere fasebeschrijvingen hieronder zijn historisch. De huidige toepassing heeft
**drie kwaliteitskeuzes** en kan weer oefenen met toegelaten experimentele en werkelijk
AI-beoordeelde zinnen. Zie [fase-4-rapport](../../overdracht/GRAMMATICALAB-FASE4.md)
voor de werkelijke aantallen en beperkingen. Geen docentgoedkeuringen verzonnen.

## Huidig beleid en bestanden

- `safety.mjs` controleert iedere zin met een vastgelegde woordenbank en combinatieregels;
  `quality.mjs` combineert technische validatie, inhoudelijk oordeel en veiligheid.
  Onbekende woorden of risicoconstructies worden niet toegelaten. Regelcontrole
  levert status `unreviewed`, nooit een verzonnen onafhankelijke veiligheidsgoedkeuring.
- `teacher`: uitsluitend docentgoedgekeurd; `ai`: onafhankelijk AI- of docentgoedgekeurd;
  `experimental`: technisch geldig, veiligheidsregels geslaagd, geen afkeur of blokkade.
  Twijfelgevallen blijven uit de leerlingexport tot herbeoordeling. De keuze geldt
  voor beide werkvormen, wordt lokaal bewaard en kent geen automatische terugval.
- Nieuwe sessies kiezen `ai` zodra elk onderwerp/niveau tien unieke fingerprints
  beschikbaar heeft; anders `experimental` met de expliciete foutwaarschuwing.
  Een al opgeslagen bewuste keuze blijft staan. Bestaande antwoorden/resultaten blijven
  bewaard; nieuwe/onbeantwoorde vragen worden aan de actuele keuze getoetst.
- `aiReviews`, `teacherReviews`, `safetyReviews` en de bestaande technische `checks`
  staan afzonderlijk in de bank. SHA-256 bindt een inhoudelijke goedkeuring aan de
  volledige zin, annotaties, antwoorden, niveaus en engine-/lexiconversies. De
  website-export heeft daarnaast een payloadhash en wordt bij laden én selecteren
  gecontroleerd. Die hashes zijn integriteitscontroles, geen digitale handtekeningen.
- Een afgekeurde AI-/docentzin komt ook experimenteel niet terug. Alleen expliciete
  nieuwe inhoudelijke beoordeling kan dat oordeel vervangen. Een vastgelegde
  veiligheidsblokkade blijft staan na een latere inhoudelijke goedkeuring.
- De compacte export bewaart alle toegelaten inhoudelijk goedgekeurde zinnen en
  maximaal 30 extra experimentele zinnen per constructie. De volledige 10.000-bank
  en beoordelingspakketten blijven buiten `site/`. Rapportage telt **werkelijk
  geëxporteerde** beschikbaarheid, niet alleen theoretische kandidaatcapaciteit.

## Onafhankelijke batches uitvoeren en hervatten

```sh
# A=270 bestaand, B=1000, C=2000, D=6730; deterministisch, geen overlap.
node bronnen/grammaticalab/bank/cli.mjs ai-packages
# Per deel maximaal 25 blinde teksten; vergelijkingsbestand pas daarna lezen.
# Concrete externe agentopdracht: bank/AGENT-BEOORDELING.md.
node bronnen/grammaticalab/bank/cli.mjs ai-import --input /pad/echt-agentresultaat.json --manifest bronnen/grammaticalab/bank/batches/A/manifest.json
# Na onderbreking checkpoint opnieuw uit de opgeslagen bank berekenen:
node bronnen/grammaticalab/bank/cli.mjs ai-checkpoint --manifest bronnen/grammaticalab/bank/batches/A/manifest.json --out bronnen/grammaticalab/bank/batches/A/checkpoint.json
node bronnen/grammaticalab/bank/cli.mjs validate
node bronnen/grammaticalab/bank/cli.mjs export
node bronnen/grammaticalab/bank/cli.mjs report
node bronnen/grammaticalab/tests/production-capacity.mjs bronnen/grammaticalab/bank/bruikbaarheid.json
node --test bronnen/grammaticalab/tests/model.test.mjs bronnen/grammaticalab/tests/bank.test.mjs bronnen/grammaticalab/tests/phase4.test.mjs
python3 tools/controleer.py
```

Bestaande manifesten mogen niet ongemerkt van inhoud veranderen. Gebruik bij een
gewijzigde kandidaatselectie een nieuwe `--out` map en `--revision 2` (of hoger);
bewaar de oude pakketten en besluiten.

Import weigert onbekende zinnen, gewijzigde hashes, ontbrekende eigen analyses,
ontbrekende antwoordsets, ongekende token-ID's, dubbele/conflicterende besluiten,
goedkeuring met verschillen of twijfel, onveilige goedkeuringen en onbekende versies.
Een fout weigert het hele bestand voordat de bank wordt aangepast. Identieke
herimport verandert niets. Bank en checkpoint worden afzonderlijk atomair geschreven;
na een crash tussen die twee is de bank leidend. `ai-checkpoint` herstelt de afgeleide
voortgang. `invocations` registreert echte herkomst per agenttaak/modelaanroep;
regelwerk en geëxporteerde pakketten tellen niet als modelaanroep.

## Docentcontrole en meldingen

Open de bestaande lokale reviewer zoals hieronder beschreven. Filters tonen AI-goed,
AI-afkeur, twijfel, veiligheid, antwoordverschillen, leerlingmeldingen en een gerichte
steekproef van maximaal 100 AI-goedgekeurde zinnen. De steekproef spreidt niveau,
onderwerp, constructie, werkwoord, semantische categorie en AI-batch. Het dashboard
toont steekproefomvang en gevonden fouten; zonder docentbesluiten staat het percentage
op `null`, nooit op een misleidende 0%. Gerichte steekproeven zijn geen aselecte schatting.

Alt+G = goedkeuren; Alt+A = afkeuren; Alt+O = onderzoek; Alt+N = volgende.
Individuele antwoordvinkjes en motivering blijven verplicht. Een aanpassing maakt
expliciet een **wijzigingsvoorstel** en zet de oorspronkelijke zin op nader onderzoek.
Het voorstel staat in `amendments`; een ontwikkelaar levert de nieuwe zin met volledige
annotaties aan `cli.mjs amend --input /pad/correctie.json`. Het formaat is
`{id,contentHash,actor,reason,at,sentence}`: de oorspronkelijke ID/hash en een volledig
geannoteerd sentence-object zoals de engine levert. `amend.mjs` maakt een nieuwe
stabiele ID, controleert techniek en veiligheidsregels, bewaart `correctionOf` en
kopieert geen goedkeuring. De oude zin blijft uitgesloten. Het nieuwe record moet
opnieuw onafhankelijk inhoudelijk worden beoordeeld. Vrije tekst wordt niet stilzwijgend
geparseerd of in een oud antwoordmodel gezet. Het oorspronkelijke model blijft intact.
Een docent kan een ernstige veiligheidsfout expliciet bevestigen: dat schrijft een
permanente `safetyReviews`-blokkade, onafhankelijk van het contentbesluit.

De leerling kan ook **Ongepaste of kwetsende inhoud** melden. Meldingen blijven lokaal,
krijgen het juiste zins-ID en leveren scorevrije vervanging binnen dezelfde kwaliteit.
Import markeert ernstige meldingen voor onderzoek en gebruikt de bestaande begrensde
hold tegen leegmelding. Dat plafond geldt uitsluitend voor onbevestigde leerlingclaims,
nooit voor daadwerkelijk bevestigde veiligheidsblokkades. Er worden geen accounts,
namen, IP-adressen of apparaatkenmerken verzameld; vrije toelichting moet zonder
persoonsgegevens worden ingevuld. Er is geen automatische verzending.

`review-risks.mjs` markeert verwante combinaties uit echte AI-bevindingen voor gerichte
herbeoordeling. Dat is geen zelfstandig AI-oordeel en verandert geen antwoorden.
Generator/lexiconversie is bewust behouden om bestaande ID's en beoordelingen te
bewaren. Een volgende generatorwijziging vraagt expliciete versie/migratie en nieuwe
beoordeling; oude goedkeuringen mogen niet worden meegenomen.

Geen browser uitvoeren zonder expliciete toestemming conform AGENTS.md. De DOM-tests
controleren bediening/voortgang, de capaciteitsmeting draait in Node; geen claim over
echte telefoonlayout, Safari, schermlezers of mobiel geheugengebruik. Geen merge,
publicatie of nieuwe runtime-afhankelijkheden.

---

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
