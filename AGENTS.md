# AGENTS.md — Oefenlab (jtreinders.nl)

**Publicatiebesluit 10-11-2026 (gaat vóór oudere publicatieafspraken hieronder):** de eenvoudige SFTP-route publiceert na merge naar main en geslaagde snelle controles, zodra de eigenaar de eerste ingebruikname expliciet heeft goedgekeurd en `SFTP_PUBLICATIE_ACTIEF=true` heeft ingesteld. Tot die tijd niet publiceren; deze implementatie-PR niet zelf mergen. Daarna geen afzonderlijke toestemming per publicatie. Korte onderbreking/gemengde versie is geaccepteerd; de zware voorwaarden uit #436/#438 vervallen voor deze route. Geen automatische nachtcron of browsermatrix. Zie [actuele publicatieprocedure](overdracht/eenvoudige-sftp-publicatie/README.md), inclusief rollback via herpublicatie van een eerdere commit.

**Didactisch besluit 31-10-2026 (gaat vóór oudere starttabafspraken):** labs met Uitleg/Oefenen/Vrij proberen starten standaard in **Vrij proberen**, conform #316; expliciete deeplinks, hervatten en apart beoordeelde uitzonderingen gaan vóór. De huidige knopvolgorde **Oefenen · Vrij proberen · Uitleg** blijft voorlopig; een herordening is nog niet vastgesteld. De klik-na-laden uit #316 is tijdelijk: bij gerichte werkzaamheden liever rechtstreeks de beginwerkvorm initialiseren, zonder onbedoelde reset. Voortgang en vrije invoer moeten bij werkvormwissels bewaard blijven. *Zo leer je dit* = leerstrategie, *Uitleg* = vakinhoud, *Hulp* = contextuele ondersteuning. Lees ook `LABSTIJL.md` en `overdracht/ONTWERPSTANDAARD.md`. De eerdere beschrijving van automatische nachtpublicatie hieronder is historisch: volgens PR #272 is deze uitgeschakeld; ga **niet** uit van automatische publicatie of nachtelijke browsertests, controleer de actuele workflows voordat je zulke claims doet.


Instructies voor ChatGPT, Codex en andere AI-assistenten die aan deze site werken.
Lees dit helemaal voordat je iets verandert. Bij twijfel: niet raden, maar vragen.

## 1. Wat dit is

- Oefenlab is een **statische site** met zelfgemaakte oefenapps voor het voortgezet onderwijs (vooral vmbo, deels havo/vwo).
  De eigenaar is docent Jan Tiemen Reinders (JT).
- Hosting: Mijndomein/Plesk. JT uploadt een zip in `httpdocs` en pakt die daar uit. **Er is geen bouwstap op de server**:
  geen npm, geen framework, geen PHP, geen database. Wat in de zip staat, is wat online komt.
- **Deze repository:** de map `site/` is precies wat in `httpdocs` staat. Alles daarbuiten (`tools/`, `bronnen/`,
  dit bestand, `README.md`) komt niet online.
  - `tools/controleer.py` controleert de afspraken hieronder; `tools/browsertest.py` opent elke pagina in een browser.
  - Elke avond om 23:00 draait "Nachtcontrole en publicatie": als `main` veranderd is, draaien de lichte controle
    en de browsertests van de apps die sinds de vorige publicatie veranderd zijn (bij gedeelde bestanden of workflows: alle).
    Alleen als alles slaagt, gaat de site automatisch naar Mijndomein en zet GitHub `oefenlab-site.zip` klaar
    (Releases → "Laatste versie van de site"). Wat je merget, staat dus de volgende ochtend online, niet meteen.
  - `bronnen/` bevat broncode waaruit een app gebouwd wordt (bijvoorbeeld het Ecosysteemlab). Pas je zo'n app aan,
    pas dan de bron aan en bouw het html-bestand in `site/` opnieuw.
- Elke app is een los html-bestand (of een map met bestanden) dat zonder installatie in de browser werkt.

## 2. Wie is leidend

- **De vormgeving en indeling in deze repository zijn leidend.** Volg de bestaande vormgeving; bedenk geen nieuwe stijl,
  kleuren, lettertypen of indeling.
- De volgende bestanden zijn van de site als geheel. **Verander ze alleen als JT daar expliciet om vraagt**:
  `site/index.html`, `site/terug.js`, alles in `site/gedeeld/`, `site/natuurkunde/straling/`,
  de doorverwijsbestanden (kleine html-bestanden met `meta refresh`), `tools/`, `.github/` (workflows en publicatie) en dit bestand.
- Uitzondering: bij een **nieuwe app** mag je in `site/onderdelen.js` één blok voor die app toevoegen (zie §7)
  en een kaartplaatje in `site/img/` zetten. Bestaande blokken laat je staan, tenzij JT iets anders vraagt.
- Werk je aan één app, verander dan alleen die app.
- Wil je iets aan de site als geheel verbeteren? Zet het als **voorstel** in de beschrijving van je pull request, niet als wijziging.

## 3. Werkwijze en opleveren

- Werk op een **eigen branch** en open een **pull request** naar `main`. Push nooit direct naar `main`:
  `main` wordt automatisch gepubliceerd via de bestaande nachtworkflow. **Agents mogen goedgekeurde wijzigingen zelfstandig mergen** volgens de voorwaarden hieronder; JT hoeft niet iedere merge afzonderlijk te bevestigen.
- **Autonoom mergebeleid:** toestemming voor de inhoudelijke scope blijft vereist, maar een afzonderlijk merge-akkoord niet. Een agent mag een PR zelfstandig mergen wanneer (1) de scope vooraf is goedgekeurd of het uitsluitend onderhoud/documentatie binnen bestaande afspraken betreft, (2) de PR niet meer draft is, (3) alle vereiste CI- en relevante regressietests groen zijn, (4) de diff en actuele `main` opnieuw zijn gecontroleerd, (5) er geen onopgeloste conflicten, regressies of afhankelijkheden zijn en (6) de wijziging geen nieuwe expliciet voorbehouden beslissing vergt. Een ontbrekende test, onduidelijke scope of onbekend risico betekent: niet mergen, eerst melden.
- **Volgorde en parallel werk:** inventariseer vóór de merge openstaande PR's en afhankelijkheden van Codex, Claude en andere agents; merge eerst noodzakelijke voorgangers. Werk verouderde branches bij, herhaal tests na conflictoplossing, controleer dat eerder gemergede functionaliteit behouden blijft en voorkom dubbel uitgevoerde wijzigingen. Force-push nooit over andermans werk. Laat bij twijfel de PR open met een concrete blokkade.
- **Na elke merge:** controleer mergecommit en relevante bestanden op `main` (een merge start zelf geen controles meer; de pull request is al gecontroleerd); leg PR-nummer, resultaat en eventuele open punten vast. De bestaande nachtpublicatie kan door een merge automatisch starten: een merge is daarom ook toestemming om deze bestaande publicatieroute te laten lopen, niet om handmatig of versneld te publiceren. Wijzigingen aan hosting, secrets, beveiliging of publicatieworkflows vereisen apart expliciet akkoord.
- Eén pull request per app of per onderwerp. Titel en beschrijving in het Nederlands, voor een docent zonder programmeerkennis:
  - wat er nieuw of veranderd is, per bestand in een paar zinnen;
  - wat je hebt getest (zie §9) en wat je níet kon testen;
  - voorstellen voor de rest van de site (los van je wijzigingen).
- Draai vóór je pull request `python3 tools/controleer.py` (moet "geen fouten" geven) en de snelle controles zonder browser
  die bij je app horen (bouwcontroles met `--check`, modeltests met `node --test`).
- **Draai zelf geen browsertests** (Playwright, `*-browser.py`, `browser*.cjs`, `tools/browsertest.py`), tenzij JT daar
  in die opdracht expliciet om vraagt. Dat kost JT veel agentbudget. Zet in je pull request welke browsertests bij je
  wijziging horen; die draaien 's nachts.
- **Testtijd Rekenlab en Rekenhuis** (afspraak JT, 29-10-2026):
  - Tijdens het werk en vóór een pull request draai je alleen `sh bronnen/rekenlab/tests/snel.sh`
    (doel 2 minuten) en de bouwcontroles met `--check`. Rekenhuis: alleen `node --test bronnen/rekenhuis/tests/model.test.mjs`.
  - De volledige set (`model.test.mjs`, met historie en volumetests) en alle browsermatrices draaien alleen 's nachts.
    Draai ze niet zelf, ook niet "voor de zekerheid", tenzij JT erom vraagt.
  - Een nieuwe test die langer duurt dan ongeveer 3 seconden krijgt `(volledig)` in de naam. Dan draait hij alleen 's nachts.
  - Grenzen: snelle set 4 minuten bij een pull request, volledige rekenmodellen 10 minuten, de hele nachtelijke
    Rekenlab-controle 35 minuten. Raakt een test een grens, maak hem dan lichter (minder seeds of gevallen).
    Verhoog geen timeout zonder akkoord van JT.
  - Geen bewijsverzamelingen in `overdracht/` (honderden screenshots, logs van miljoenen gevallen).
    Een pull request noemt in een paar zinnen wat getest is.
- GitHub draait bij een pull request alleen de lichte controle en de snelle controles (zonder browser) van de app die je verandert.
  De browsertests draaien 's avonds in de nachtcontrole. Een fout die daar pas naar boven komt, blokkeert de publicatie
  van álle wijzigingen van die dag. Wil JT eerder zekerheid, dan start hij de workflow van die app met de hand
  (Actions → workflow → Run workflow → branch kiezen).
- **Zuinig met GitHub Actions-minuten** (die kosten geld):
  - Open een pull request eerst als **concept (draft)** en zet hem pas op "Ready for review" als hij af is.
    Zolang hij een concept is, draaien er geen controles.
  - Werk lokaal af en push in zo weinig mogelijk keren; elke push naar een open pull request start de controles opnieuw.
  - Voeg geen nieuwe workflows toe en verander bestaande niet, tenzij JT erom vraagt. Een nieuwe controle voor één app
    draait alleen bij wijzigingen aan die app (`paths:`), niet bij concepten, en zonder browser bij een pull request;
    de browsertest gaat in de nachtcontrole (`publiceer-automatisch.yml`), alleen als die app veranderd is.
- Schrijf tests niet met vaste aantallen van de hele site (bijvoorbeeld "precies 22 kaarten"):
  dan faalt de controle bij elke nieuwe app. Vergelijk liever met `onderdelen.js`.
- Werk je níet in deze repository (bijvoorbeeld in een losse chat)? Lever dan alleen de gewijzigde en nieuwe bestanden als zip,
  in dezelfde mappen als in `site/`, met een `WIJZIGINGEN.md` met dezelfde inhoud als hierboven.

## 4. Mappen

Alles hieronder staat in `site/`.

```
index.html            startpagina; de kaarten komen uit onderdelen.js
onderdelen.js         lijst van vakken, onderwerpen en onderdelen
terug.js              zet de link "Terug naar <vak>" in elke app
gedeeld/oefenlab.css  gedeelde vormgeving
gedeeld/lab.css       gedeelde opmaak voor labs (zie LABSTIJL.md)
gedeeld/deeltjes.js   gedeeld bewegend deeltjesvat voor labs (ES-module)
gedeeld/lettertypen.css + lettertypen/   alle lettertypen, lokaal
gedeeld/three/        three.js 0.160 (module)
gedeeld/three-r128/   three.js r128 (oud, niet-module) + GLTFLoader
img/                  kaartplaatjes 480 x 240 (jpg)
wiskunde/  natuurkunde/  scheikunde/  biologie/  aardrijkskunde/  engels/  nederlands/
toetslab/             oefentoetsen voor alle vakken; vragenbanken in toetslab/banken/ (zie LEESMIJ.txt daar)
leren/                Zo leer je dit: leerstrategieën en planning per lab; welke leerdoelen bij welk lab horen staat in leren/labs.js
```

- Een app van één bestand staat los in de map van het vak, bijvoorbeeld `scheikunde/meetlab.html`.
- Een app van meerdere bestanden krijgt een eigen map, bijvoorbeeld `natuurkunde/schakelingenlab/`.
- Bestandsnamen: kleine letters, koppeltekens, geen spaties.
- **Verplaats of hernoem nooit een bestaand bestand.** Docenten en leerlingen hebben links gedeeld.

## 5. Eisen voor elke app

Begin van elk html-bestand (één map diep; in een submap wordt `../` → `../../`):

```html
<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Naam van de app</title>
<meta name="description" content="Eén zin over wat de leerling hier oefent.">
<link rel="stylesheet" href="../gedeeld/oefenlab.css">
```

- `<body data-vak="scheikunde">` met één van: `wiskunde`, `natuurkunde`, `scheikunde`, `biologie`, `aardrijkskunde`, `engels`, `nederlands`.
- Vlak boven `</body>`: `<script src="../terug.js" defer></script>`.
  Bij een schermvullende app mag `data-plek="linksboven|rechtsboven|linksonder|rechtsonder"` erbij.
  Maak zelf geen eigen terugknop naar de startpagina; links naar andere apps (vorige/volgende) mogen wel, met relatieve paden.
- **Alle paden relatief** (`../gedeeld/...`). Nooit beginnen met `/` (de site kan ook in een submap of lokaal draaien).
- **Niets van buiten laden**: geen Google Fonts, geen CDN (jsdelivr, unpkg, cdnjs), geen externe afbeeldingen, iframes of scripts.
  - Lettertypen via oefenlab.css (laadt `lettertypen.css` al): Atkinson Hyperlegible (400, 700, 400 cursief), Kalam (400, 700),
    Bricolage Grotesque (600, 800), Caveat (600), Barlow Semi Condensed (600, 700), IBM Plex Sans (400, 500),
    Share Tech Mono (400), Space Grotesk (700). Een ander lettertype nodig? Zet het als voorstel in WIJZIGINGEN.md.
  - three.js 0.160 via importmap: `"three": "../gedeeld/three/three.module.min.js"`, `"three/addons/": "../gedeeld/three/addons/"`
    (aanwezig: `controls/OrbitControls.js`). Of r128: `../gedeeld/three-r128/three.min.js` en `GLTFLoader.js`.
  - Afbeeldingen en andere bestanden: in de map van de app, of als data-URI/inline SVG.
- **Privacy**: geen leerlingdata naar een server, geen accounts, geen login, geen analytics, geen trackers, geen cookies.
  Voortgang alleen in `localStorage`, met een prefix per app (bijvoorbeeld `meetlab_`) en altijd in `try { } catch`.
- Werkt op digibord (1280–1920 breed), laptop, tablet en telefoon (390 px breed, geen horizontaal scrollen).

## 6. Vormgeving (leidend: gedeeld/oefenlab.css en, voor labs, LABSTIJL.md)

- **Labs** (apps met de tabbladen Oefenen · Vrij proberen · Uitleg en een beeld ernaast) volgen **`LABSTIJL.md`** in de root.
  Laad `gedeeld/oefenlab.css` én `gedeeld/lab.css`, gebruik voor bewegende deeltjes `gedeeld/deeltjes.js`
  en begin vanuit het werkende voorbeeld in `bronnen/lab-sjabloon/`. Referentielabs voor opbouw en didactiek: `scheikunde/formulelab.html`,
  `scheikunde/reactielab.html`, `scheikunde/stoffenlab.html` en `scheikunde/buffers/` (kleur: altijd de vakkleur).
  Besluit van JT (28-10-2026): actiekleur = vakkleur, Kalam ook in de kopjes, tabbladen als losse knoppen,
  extra uitleg achter ?-knopjes en een ingeklapt blok *Voor de docent*. Bestaande labs zet je om als je er toch aan werkt.
- Gebruik de variabelen en klassen uit `oefenlab.css` (`--ol-ink`, `--ol-soft`, `--ol-bg`, `--ol-line`, `--ol-good`, `--ol-bad`,
  `--ol-hint`, `--vak`, `--vak-soft`, `.ol-wrap`, `.ol-card`, enzovoort). Overschrijf ze niet.
- Vakkleuren: wiskunde `#1d4fd8`, natuurkunde `#c2410c`, scheikunde `#6d28d9`, biologie `#15803d`,
  aardrijkskunde `#7a5a12`, engels `#be185d`, nederlands `#9f1239`. Goed `#17703f`, fout `#b3261e`, hint `#8a5a00`.
- **Altijd licht.** Geen donkere modus toevoegen.
- Tekst 17 px, regelafstand 1,5, tekstblokken maximaal 68 tekens breed.
  Atkinson Hyperlegible voor tekst en knoppen; een eigen letter (bijvoorbeeld Kalam) alleen voor de titel
  (in labs ook voor de kopjes h2 en h3, zie LABSTIJL.md).
- Knoppen minstens 44 px hoog. Volgorde: **Controleer** (gevuld, vakkleur), dan Hint, Opnieuw, Volgende (omlijnd).
- Feedback: één blok onder de invoer met ✓, ✗ of !, een vetgedrukt oordeel, wat er mis is en de volgende stap.
  Nooit alleen kleur gebruiken om goed/fout te tonen.
- Tabbladen heten **Oefenen · Vrij proberen · Uitleg**. Niet "Verken" of "Probeer zelf".
  Uitzondering: de pagina Zo leer je dit (`leren/`) heeft **Oefenen · Planning · Uitleg**.
- Toegankelijkheid (WCAG 2.2 AA): tekstcontrast minstens 4,5:1, zichtbare focus (3 px), alles met het toetsenbord te bedienen,
  knoppen zijn `<button>`, links zijn `<a href>`, afbeeldingen met betekenis hebben een `alt`.
  Animaties respecteren `prefers-reduced-motion` en hebben een pauzeknop.
- Geen decoratieve animaties, geen emoji als enige uitleg, geen pop-ups bij openen.
- Kijk voor een voorbeeld naar `wiskunde/geodriehoek.html` (gebruikt de `ol-`-klassen) en, voor labs, naar `bronnen/lab-sjabloon/` en `LABSTIJL.md`.

## 7. Taal en didactiek

- Nederlands op taalniveau B1: korte zinnen, actieve vorm, één instructie per zin, vaktermen uitleggen bij eerste gebruik.
  (Engels: alleen de app in `engels/` en de Engelse varianten van Reflections.)
  Het Grammaticalab (`nederlands/grammaticalab/`) wordt gebouwd uit `bronnen/grammaticalab/`; zie de README daar.
- Opbouw: eerst uitleg met een voorbeeld, dan oefenen met veel hulp, daarna steeds minder hulp.
- Een nieuwe app krijgt een blok in `site/onderdelen.js`, bij het juiste vak en onderwerp:
  vak, onderwerp, titel, soort (Leerpad, Oefenen, Simulatie, Spel, Animatie, Hulpmiddel of Oefentoets), één of twee zinnen
  voor de leerling, het bestand en een kaartplaatje.
  - Kaartplaatje: een uitsnede van het meest kenmerkende beeld uit de app (niet van een instellingenscherm),
    480 × 240 pixels, jpg, in `site/img/` met dezelfde naam als de app.
  - Past de app bij geen bestaand onderwerp, voeg dan bij het vak in `VAKKEN` een onderwerp toe en noem dat in je pull request.
- Oefentoetsen horen in het Toetslab (`site/toetslab/`, een vragenbank per onderwerp), niet als losse tegel.
- **Zo leer je dit** (`site/leren/`): een lab kan een link krijgen naar `../leren/index.html?lab=<id>`, met de knoptekst
  "Zo leer je dit", naast de tabbladen. Het lab moet dan in `leren/labs.js` staan, met leerdoelen uit een Toetslab-bank.

## 8. Niet doen

- Geen framework of bouwstap invoeren (React, Next.js, Astro, Vite, Tailwind via npm, enzovoort). De site blijft gewone html/css/js.
- Geen serverkant (PHP, Node, database, formulieren die iets versturen).
- Geen bestaande functionaliteit weghalen. Twijfel je of iets weg mag, laat het staan en vraag het.
- Niet de vraag voor de Straling-animatie veranderen of omzeilen (`natuurkunde/straling/`). Het antwoord staat niet in deze bestanden; laat het zo.
- De bronvermeldingen niet weghalen (o.a. Reflections: input-entertainment.de; Boerenlab: 3rd World Farmer; Spijsverteringslab: Mariana Ruiz, MakeHuman).
- Geen bestanden buiten de app waar je aan werkt "even opruimen".

## 9. Testen voor je oplevert

Voor agents (Claude, Codex): stap 2 t/m 7 vragen een browser. Doe die alleen als JT er in de opdracht expliciet om vraagt;
anders controleert de nachtcontrole de browserkant (zie §3). Draai wel altijd `python3 tools/controleer.py`.

1. Start een lokale server in de map `site/`: `python3 -m http.server 8000` en open `http://localhost:8000/`.
   (Niet openen via `file://`; dan werken sommige paden anders.)
2. Open elke gewijzigde pagina. De console toont **geen fouten**.
3. Het Netwerk-tabblad toont **geen verzoeken naar andere domeinen** en geen 404.
4. De link "Terug naar <vak>" (bijvoorbeeld "Terug naar Natuurkunde") verschijnt en gaat naar de startpagina met het juiste vak (`index.html#vak-<vak>`).
5. Op 390 px breed is er geen horizontale scrollbalk; op 1280 px past de app zonder te scrollen waar dat kan.
6. Alles werkt met alleen het toetsenbord (Tab, Enter, spatie, pijltjes).
7. Voortgang overleeft herladen, en de app werkt ook als `localStorage` geblokkeerd is.

## 10. Bekende uitzonderingen (niet "repareren" zonder overleg)

- `biologie/spijsvertering/` en `engels/engelse-literatuur.html` hebben eigen lettertypen of een donkere modus. Dat wordt later gelijkgetrokken.
- De lessen `wiskunde/vergelijkingen/1-…` t/m `7-…` hebben bewust geen terug-link; ze zitten in het leerpad en laden de balansmethode in een iframe.
- Schakelingenlab heeft de terug-link in de onderbalk (`#bar`); `terug.js` regelt dat. Het Schakelingenlab en het practicum
  scrollen op een telefoon horizontaal; dat is bekend (bouwen gaat op een groot scherm).
- `natuurkunde/straling/index.html` (de vraagpagina) heeft een eigen terug-link in plaats van `terug.js`.
- Het onderdeel Engels staat er tijdelijk.
