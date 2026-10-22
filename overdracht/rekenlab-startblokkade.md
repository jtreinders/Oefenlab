# Rekenlab — herstel startblokkade op telefoon en laptop

Status: **Ter controle**. Basis: actuele main `a54c25c0f920b31016fac6d878331cce46e1fd14`
(PR #70, bouwronde 1b). Gelezen: AGENTS.md, README, ontwikkelafspraken,
Rekenlab-LEESMIJ, prototype-/1a-/1b-overdracht, interface, worker en gekoppelde
rekenkern, bestaande tests en Rekenlab-workflow. De gebruiker heeft herstel,
mobiele tests en een afzonderlijke branch/pull request expliciet opgedragen.
Geen merge of publicatie.

## Oorzaak en gevolgen

Op 22 oktober 2026 met echte HTTP-GET-responses vastgesteld:

| Live bestand | Geleverd inhoudstype |
|---|---|
| `https://jtreinders.nl/wiskunde/rekenlab/app.mjs` | `application/octet-stream` |
| `https://jtreinders.nl/wiskunde/rekenlab/skills.mjs` | `text/plain` |
| `https://jtreinders.nl/terug.js` | `application/javascript` |

De bestanden bestaan (HTTP 200), maar ES-modules vereisen een JavaScript-MIME-type.
De browser weigert de entry of zijn imports vóór uitvoering van `options()` en
de registratie van de handlers. Daarom blijft Vaardigheid leeg, opent Start
tien opgaven geen reeks en reageren ook de tabbladen niet. Dit is geen
iPhone-specifieke touchfout: dezelfde blokkade treft Chrome op een laptop.
De vaardighedenbank ontbreekt niet; de runtime bevat 28 vaardigheden.

De eerdere browserproeven gebruikten de Python-server, die `.mjs` wel correct
serveert. Daardoor konden ze deze productieconfiguratie niet vinden. De nieuwe
testserver levert `.mjs` bewust als `application/octet-stream` en reproduceert
de oude lege lijst/inactieve tabbladen op 390 en 1280 px vóór de herstelproeven.

## Herstel en bestanden

- `bronnen/rekenlab/bouw-browser.py` maakt deterministisch 24 browsermodules
  met `.js`-extensie onder `site/wiskunde/rekenlab/browser/`. Alleen extensies
  in imports/worker-URL en een bronverwijzingscommentaar veranderen. De bestaande
  `.mjs`-paden worden niet hernoemd of verwijderd. Er is geen handmatig onderhouden
  tweede rekenkern en geen nieuwe server- of frameworkafhankelijkheid.
- `index.html` laadt `bootstrap.js`, toont aanvankelijk “Vaardigheden laden…”
  en schakelt de startknop pas vrij na herstel/initialisatie.
- `bootstrap.js` vangt ook falende module-imports op en toont een leesbare melding.
- `app.mjs` geeft een defecte worker een blijvende foutstatus, wijst volgende
  aanroepen direct af en blokkeert starten. Een mislukte tweede herstelpoging
  wordt niet langer verstopt achter de melding dat starten wel mogelijk is.
  Bij terugkeer van Uitleg naar resultaten verschijnt het keuzescherm niet
  tegelijk met de resultaten.
- `browser-mobile.cjs` controleert de daadwerkelijke verstuurde `.js`-modules,
  met echte worker en gebrekkige MIME-configuratie. Geen `.mjs`-browserrequests
  toegestaan. `browser.cjs` gebruikt ook voor de rechtstreekse workerproef de
  verstuurde browserworker. De bestaande hinttest wacht nu op de zichtbare
  feedback van de asynchrone worker in plaats van die te vroeg te lezen.
- De Rekenlab-workflow controleert de browserdistributie en draait de nieuwe
  proeven met Chromium en WebKit. De LEESMIJ beschrijft onderhoud en opdrachten.
- Op aanvullend verzoek is `site/img/rekenhuis.jpg` vervangen door een nieuwe
  **480 × 240 px** JPEG-uitsnede van de actuele ingerichte Rekenhuis-omgeving:
  drie kamers met meubels, in plaats van de oude vrijwel lege kamer. Rekenlab
  heeft geen eigen cataloguskaart; daarom is de bestaande Rekenhuis-kaart
  behouden en alleen haar afbeelding vervangen. Opname via Chromium met de
  bestaande `houseExample()`-testsave; geen spelcode of cataloguslink veranderd.
  De nieuwe afbeelding is visueel bekeken en de repositorycontrole slaagt.

De canonieke generatoren, antwoordcontrole, adaptieve regels, sessielogica,
versies, opslagcontract en resultaatcontract zijn inhoudelijk ongewijzigd.
Vrij adaptief oefenen start met de standaardkeuze “Alle vaardigheden in deze
keuze”; een handmatige vaardigheidskeuze is niet nodig. Met “Alle modules
afwisselen” wordt een reeks voor alle 28 vaardigheden gestart. De bestaande
planner bepaalt welke vaardigheden in de tien opgaven aan bod komen.

## Tests

Uitgevoerd vanuit de repositoryroot:

```sh
python3 tools/controleer.py
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
node bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenlab/tests/browser.cjs
node bronnen/rekenlab/tests/browser-mobile.cjs
python3 tools/browsertest.py
```

- Model: **107/107 geslaagd**, inclusief historische generatorversies en
  G1/G2/G3/1a/1b-regressies.
- Bestaande browsermatrix: **407 + 60 combinaties geslaagd**, plus bestaande
  sessie-, hulp-, herstel-, opslag- en exportproeven. Geen JS-fouten, 404 of
  externe verzoeken.
- Repositorycontrole: **77 HTML-bestanden, 36 onderdelen in 8 vakken in orde**.
- Distributie: **10 bron-/getallenbestanden en 24 browsermodules in orde**.
- Nieuwe browserproeven: **8 volledige scherm-/browsercombinaties geslaagd**
  (Chromium en WebKit × 375/390/430/1280 px), **4 reproducties** van de oude
  MIME-blokkade en **8 afzonderlijke import-/worker-/opslagfoutscenario's**.
  Geen onverwachte consolefouten, 404, externe verzoeken of horizontale overloop.
- Algemene browsercontrole: **62 pagina's in orde** op 1280/390 px; alleen de
  twee reeds gedocumenteerde Schakelingenlab-scrollwaarschuwingen.

De nieuwe matrix omvat Chromium en WebKit op 375, 390, 430 en 1280 px:
tien correcte eerste antwoorden, hervatten na antwoord vijf, afgeronde export,
een nieuwe/afgebroken gemengde reeks, drie tabbladen, alle modules en oefenmodi,
vrij proberen, hints, opnieuw, volgende, keuzeknoppen, telhulp en grafiekpunten/
lijnpunten via touch, ongeldige module-/worker-responses, beschadigde en
geblokkeerde opslag. De completeertest start zonder handmatige skillkeuze.

Lokale uitvoering gebruikt Chromium en Playwright WebKit 26.5. Voor WebKit
zijn ontbrekende Linux-bibliotheken uitsluitend in `/tmp` uitgepakt; een
tijdelijke browserwrapper laadt die bibliotheken. Repository en website
bevatten deze testhulpmiddelen niet. De algemene browsertest gebruikt via een
externe runner de geïnstalleerde Chromium; de algemene tool is ongewijzigd.

Geen fysieke iPhone, daadwerkelijke iOS Safari/Chrome of klassentest uitgevoerd.
WebKit-emulatie is wel gericht browserbewijs, maar vervangt die apparaatproef
niet. Geen toegang tot Plesk-configuratie gewijzigd; de bronwijziging vermijdt
de onjuiste `.mjs`-configuratie met normale `.js`-bestanden.

## Uitrollen na beoordeling

Na merge/publicatie moet de volledige map `browser/` en `bootstrap.js` naast
de gewijzigde HTML worden meegenomen. De bestaande release-zip bevat de hele
map `site/`. Controleer na upload dat `bootstrap.js`, `browser/app.js` en
`browser/worker.js` HTTP 200 met een JavaScript-inhoudstype leveren. Herlaad de
pagina en start een reeks op laptop en iPhone. De huidige live host blijft
geblokkeerd tot de eigenaar deze PR laat publiceren.
