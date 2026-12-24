# AGENTS.md — Oefenlab (jtreinders.nl)

**Mergen en publiceren (besluit JT 23-12-2026, gaat vóór alle andere afspraken hierover):** mergen naar `main` en publiceren vragen **geen afzonderlijke toestemming** meer. JT bekijkt het resultaat achteraf online. Merge dus zelf zodra de vereiste controles slagen en meld kort wat er online is gekomen. Publiceren gaat vanzelf na een merge. Alleen als dat mislukt of uitblijft, mag een agent `publiceer-automatisch.yml` op `main` (opnieuw) starten. Dit besluit gaat alleen over mergen en publiceren: de andere punten onder *Toestemming van JT blijft nodig voor* blijven gelden.

**Werkafspraken 14-11-2026 (zelfstandig uitvoeren en mergen; gaat vóór oudere, strengere afspraken hieronder en in `overdracht/ONTWIKKELAFSPRAKEN.md`):** JT is de enige projecteigenaar en geeft opdrachten. Copilot, Codex en Claude voeren die zelfstandig uit. **Zelfstandig uitvoeren en mergen, tenzij expliciet een besluit van JT nodig is.** De opdracht geldt als scope-akkoord; stel geen goedkeuringsvragen voor reguliere technische wijzigingen.
- **Agents mogen zelfstandig:** branches maken; code en documentatie aanpassen binnen de opdracht; tests uitvoeren en fouten herstellen; pull requests openen; technische PR's mergen zodra de vereiste controles slagen; eigen tijdelijke branches opruimen; bestaande veilige controles handmatig starten (zie *Geblokkeerde workflowrun*).
- **Toestemming van JT blijft nodig voor:** wijzigingen aan GitHub Actions-workflows (`.github/`); beveiliging, rechten, secrets en repositoryinstellingen; grote ontwerpwijzigingen buiten de opdracht; expliciet voorbehouden inhoudelijke of visuele goedkeuringen (zoals Straling).
- **Veiligheidsvoorwaarden voor merge:** geen bekende kritieke fouten; geen onopgeloste conflicten; verplichte controles niet omzeilen; controleer vóór merge dat de branch actueel is met `main` (werk bij en test opnieuw als dat niet zo is); praktijkvalidatie mag na publicatie (zie hieronder).
- **Geblokkeerde workflowrun:** PR's van agents krijgen op `pull_request` vaak status `action_required` zonder jobs (GitHub vraagt dan een menselijke *Approve and run workflows*). Omzeil dat nooit met instellingen of door controles over te slaan. Gebruik uitsluitend de vooraf gecontroleerde route: `gh workflow run <workflow> --ref <branch>` voor een workflow die al op `main` staat, alleen leesrechten heeft en geen secrets gebruikt (nu: `bron-output-controle.yml`, `controle-en-zip.yml`, `rekenlab.yml`, `nask-startlab.yml`), en alleen als de PR niets onder `.github/` wijzigt. Wijzigt de PR workflows, of is de workflow onbekend of gebruikt hij secrets, dan start de agent niets maar meldt dat JT op *Approve and run workflows* moet tikken. Draai geen workflows met secrets, behalve `publiceer-automatisch.yml` zoals hierboven beschreven. Een geslaagde dispatch-run op de PR-commit telt als vereiste controle voor die workflow.
- **Rapportage na afloop (kort):** 1) wat is gewijzigd, 2) welke tests zijn uitgevoerd en geslaagd, 3) welke PR's zijn gemerged, 4) resterende beperkingen of problemen.

**Publicatiebesluit 06-12-2026 (gaat vóór alle eerdere publicatieafspraken):** de site wordt weer **automatisch via SFTP** gepubliceerd met `publiceer-automatisch.yml`, alleen als de repositoryvariabele `SFTP_PUBLICATIE_ACTIEF` op `true` staat. **Na elke merge naar `main`:** de relevante controles en daarna een *snelle* upload (vergelijkt met `versie.json` online, stuurt alleen afwijkende bestanden). **Elke nacht om 23:00 Nederlandse tijd:** alle controles met browsers en een *grondige* upload (controleert van alle bestanden op de server of ze bestaan en even groot zijn, en leest daarnaast 15 minuten lang willekeurige bestanden echt terug; vangt zo ook handmatige wijzigingen in Plesk). Er wordt nooit iets verwijderd. Een merge naar main publiceert vanzelf; diagnoseworkflows start een agent niet zelf. Zie [publicatie en rollback](overdracht/eenvoudige-sftp-publicatie/README.md).

De ZIP-route (reserve) staat in [handmatige Plesk-publicatie](overdracht/handmatige-plesk-publicatie.md): *Actions → Basiscontrole en downloadpakket → Run workflow* op `main`, met pakket aan.

**Tegels en labels 10-12-2026 (besluit JT, gaat vóór oudere afspraken over kwaliteitslabels):** alle tegels op de homepage zijn even groot. De tegeltekst is maximaal 100 tekens; een langere omschrijving gaat in `zoektekst`. Op de tegel staan alleen niveaulabels (Vmbo, Havo, Vwo, Alle niveaus, Hoger onderwijs), onderbouw of bovenbouw als die beperkt, en als enige kwaliteitslabel **In ontwikkeling**. Proefversie en Bèta bestaan niet meer; een lab zonder label is op kwaliteitsniveau. Een nieuw lab start met *In ontwikkeling* tot JT het vrijgeeft. Zie `site/onderdelen.js` en [kwaliteitsstatus](overdracht/KWALITEITSSTATUS-ONDERDELEN.md).

**Didactisch besluit 31-10-2026 (gaat vóór oudere starttabafspraken):** labs met Uitleg/Oefenen/Vrij proberen starten standaard in **Vrij proberen**, conform #316; expliciete deeplinks, hervatten en apart beoordeelde uitzonderingen gaan vóór. **Knopvolgorde (besluit JT 16-12-2026, vervangt de voorlopige volgorde van 31-10): Vrij proberen · Uitleg · Oefenen**, van links naar rechts, ook in de broncode en bij de pijltjestoetsen; zo opent een lab op de eerste knop. Het is geen verplichte route. De klik-na-laden uit #316 is tijdelijk: bij gerichte werkzaamheden liever rechtstreeks de beginwerkvorm initialiseren, zonder onbedoelde reset. Voortgang en vrije invoer moeten bij werkvormwissels bewaard blijven. *Zo leer je dit* = leerstrategie, *Uitleg* = vakinhoud, *Hulp* = contextuele ondersteuning. Lees ook `LABSTIJL.md` en `overdracht/ONTWERPSTANDAARD.md`.


Instructies voor ChatGPT, Codex en andere AI-assistenten die aan deze site werken.
Lees dit helemaal voordat je iets verandert. Bij twijfel: niet raden, maar vragen.

## 1. Wat dit is

- Oefenlab is een **statische site** met zelfgemaakte oefenapps voor het voortgezet onderwijs (vooral vmbo, deels havo/vwo).
  De eigenaar is docent Jan Tiemen Reinders (JT).
- Hosting: Mijndomein/Plesk. `publiceer-automatisch.yml` zet de site via SFTP in `httpdocs`, na elke merge en elke nacht (zie het publicatiebesluit van 06-12-2026). **Er is geen bouwstap op de server**: geen npm, framework, PHP of database.
- **Deze repository:** `site/` bevat de publieke websitebestanden. Alles daarbuiten (`tools/`, `bronnen/`, dit bestand en `README.md`) komt niet online. Extra hostingbestanden blijven staan.
  - `tools/controleer.py` controleert de afspraken hieronder; `tools/browsertest.py` opent pagina's in een browser.
  - `publiceer-automatisch.yml` is de enige schrijvende publicatieworkflow. `controle-en-zip.yml` maakt met *pakket* het downloadpakket voor Plesk (reserve); dat publiceert zelf niets.
  - `bronnen/` bevat broncode waaruit een app gebouwd wordt. Pas bij zo'n app de bron aan en bouw het bestand in `site/` opnieuw.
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
- Wil je iets aan de site als geheel verbeteren? Maak er een issue met het label `voorstel` van (zie §3a), geen wijziging.

## 3. Werkwijze en opleveren

Deze afspraken gelden gelijk voor **Codex, Claude en ChatGPT**. De gebruikte assistent verandert de bevoegdheden niet.

- Werk op een **eigen branch** en open een **pull request** naar `main`. Push nooit direct naar main. Eén PR per app of onderwerp; titel en beschrijving in begrijpelijk Nederlands, met wat is veranderd, testresultaten en eventuele beperkingen.
- **Mergebeleid:** een agent mag zelfstandig mergen als (1) de wijziging binnen de opdracht van JT valt (die geldt als scope-akkoord) of onderhoud/documentatie binnen bestaande afspraken betreft, (2) de PR klaar is voor review, (3) vereiste CI en relevante regressietests groen zijn, (4) diff en actuele main opnieuw zijn gecontroleerd, (5) geen conflicten, regressies of onopgeloste afhankelijkheden bestaan en (6) geen expliciet voorbehouden besluit nodig is. Een uitdrukkelijk verbod op mergen of publiceren in de opdracht blijft leidend.
- **Volgorde en parallel werk:** inventariseer vóór merge open PR's en afhankelijkheden van alle agents. Merge noodzakelijke voorgangers eerst, werk verouderde branches bij en test na conflictoplossing. Force-push nooit over andermans werk. Bij een concrete blokkade blijft de PR open.
- **Een merge naar `main` publiceert vanzelf** (besluit 06-12-2026). Merge dus alleen wat online mag. Meld na de merge of de publicatierun groen is; is hij rood, meld dat aan JT.
- **Herstel:** een mislukte of half afgebroken upload herstel je door de run opnieuw te starten (*Re-run all jobs*); de volgende merge of de nachtrun herstelt het ook. Voor rollback: een Revert-PR op main; die publiceert na merge vanzelf. Zie [publicatie en rollback](overdracht/eenvoudige-sftp-publicatie/README.md).
- **Lokaal vóór oplevering:** draai altijd `python3 tools/controleer.py` en de snelle controles van de gewijzigde app, inclusief bouwcontroles met `--check`. Voor nieuwe of gewijzigde technische, natuurkundige, scheikundige en biologische simulaties en natuurlijke processen bij aardrijkskunde geldt de [bindende simulatiestandaard](docs/SIMULATIESTANDAARD.md), inclusief de visuele browseracceptatie vóór oplevering. Bekijk overige nieuwe of zichtbaar gewijzigde apps kort zelf in de browser, op 1280 en 390 px, en klik de belangrijkste knoppen aan. Draai uitgebreide browsersuites lokaal op verzoek van JT. Vermeld welke browsersuites relevant zijn; Actions voert ze na merge uit voor de betrokken onderdelen. Een browserjob voor een ongewijzigde app wordt overgeslagen. Handmatig kan een appworkflow ook met of zonder browsers worden gestart.
**Rekenlab-tests lichter (besluit JT 01-12-2026, gaat vóór 26-11 en de testregels hieronder):** de volledige browsermatrix (Chromium + WebKit, alle schermbreedtes en combinaties) is **geen mergevoorwaarde** meer. Een Rekenlab-PR mag gemerged worden met groene snelle tests (`snel.sh`, `--check`, `controleer.py`) en, als de leerlingroute verandert, een korte browserrooktest. Browsersuites mogen worden ingekort: antwoordcorrectheid hoort in de modeltests, de browser controleert alleen of de bediening werkt. Doel: elke suite onder 5 minuten. Zie [de teststrategie](overdracht/rekenlab-teststrategie/README.md#besluit-1-december-2026-lichtere-tests).

**Rekenlab-teststrategie (besluit 26-11-2026):** gebruik voortaan [de zuinige ontwikkel- en teststrategie](overdracht/rekenlab-teststrategie/README.md) voor Rekenlab. Ontwikkel met gerichte tests, scheid bronpakketten/integratie/herstel, voer de volledige regressie slechts op het vereiste vrijgavemoment uit, en diagnoseer bij falen eerst gericht. Na twee mislukte integrale vrijgaveruns zonder aantoonbare vooruitgang: niet automatisch blijven herhalen maar oorzaak en vervolg vastleggen. Deze afspraak vervangt geen verplichte test, kwaliteitsvoorwaarde, tijdslimiet of mergecontrole en geeft **geen** toestemming om workflows te wijzigen.
- **Testtijd Rekenlab en Rekenhuis:** lokaal en op PR's alleen `sh bronnen/rekenlab/tests/snel.sh` (doel 2 minuten, grens 4 minuten), de bouwcontroles met `--check` en voor Rekenhuis `node --test bronnen/rekenhuis/tests/model.test.mjs`. De volledige Rekenlab-modellen (maximaal 10 minuten) en browsermatrices draaien bij relevante main-wijzigingen of een expliciet gekozen handmatige browsercontrole. Draai deze lokaal niet voor de zekerheid. Een test boven ongeveer 3 seconden krijgt `(volledig)` in de naam en blijft buiten de snelle set. De drie Rekenlab-browsersuites draaien sinds 29-11-2026 als aparte, parallelle jobs, met elk maximaal 15 minuten per suite (besluit JT, #780). Verhoog geen timeout zonder akkoord; maak een te zware test lichter.
- **Zuinig met Actions-minuten:** begin een PR als concept en zet hem klaar voor review zodra het lokale werk af is. Push in zo weinig mogelijk rondes. PR's krijgen lichte en appgerichte snelle controles, zonder browsers. Gebruik dezelfde herbruikbare appworkflow voor main; maak geen tweede publicatiejob of kopie van dezelfde tests in de uploader. De basiscontrole controleert algemene afspraken één keer; NaSk-bouw staat bij NaSk, Rekenlab-bouw bij Rekenlab en Rekenhuis-bouw bij Rekenhuis.
- Verander workflows alleen als JT daarom vraagt of er expliciet toestemming voor geeft; een agent mag een workflowwijziging wel voorstellen als concept-PR en merget die niet zelf. Nieuwe appcontroles hebben gerichte `paths`, slaan concept-PR's over en gebruiken bij hergebruik een expliciete browserkeuze. De workflows voor het Weerlab-referentiearchief en het Rekenhuis-beoordelingspakket zijn afzonderlijke handmatige hulpmiddelen; zij publiceren de website niet.
- Schrijf geen tests met vaste aantallen van de hele site; vergelijk met `onderdelen.js`. Voeg geen grote bewijsverzamelingen, screenshots of uitvoerlogs toe aan `overdracht/`; beschrijf testresultaten kort in de PR.

### Ontwikkellogboek bij iedere PR

- Zet in iedere PR-beschrijving **Openbaar logboek** met het bericht-ID of een korte reden waarom er geen bericht nodig is. Beoordeel wat leerlingen en docenten merken. Nieuwe labs, oefeningen, leerstof, betere uitleg, relevante oplossingen en verbeteringen in vormgeving of toegankelijkheid komen in aanmerking. Interne bouw-, test-, onderhouds- en documentatiewijzigingen zonder merkbaar bezoekerseffect blijven intern.
- Voeg bij een merkbare wijziging in dezelfde PR een begrijpelijk Nederlands concept toe aan `overdracht/logboek.json`, met de PR-referentie en bewijsbestanden. Beoordeel de tekst tijdens de PR-review. Bewaar bij een merge de status `concept`. Streef naar één bericht per lab of onderdeel per publicatiedag. Zie [werkwijze ontwikkellogboek](overdracht/ontwikkellogboek.md).
- Neem de logboekbevestiging mee na iedere geslaagde publicatierun (automatisch of met de ZIP). Pas na de geslaagde live controle bevestigt een agent de uitgeleverde concepten met de werkelijk vastgelegde publicatiedag. Bevestig meerdere berichten in één administratieve PR en genereer het openbare bestand vanuit de redactiebron. Gebruik hiervoor de [publicatie-instructie](overdracht/handmatige-plesk-publicatie.md).

## 3a. Open punten en regie (besluit 19-11-2026)

- **GitHub Issues is het enige register** van open werk, vragen en voorstellen. Chats, PR-teksten en projectdocs verwijzen naar issues; ze zijn zelf geen takenlijst.
- **Elke PR eindigt** met een issue per open vraag of voorstel, niet met een losse lijst in de PR-tekst. Zoek eerst of het issue al bestaat. Titel: `[lab of onderwerp] korte omschrijving`. Noem de issues in de PR.
- **Labels:** `wacht-op-JT` (er is een besluit of handeling van JT nodig), `voorstel` (idee, nog geen opdracht), `bug`, `enhancement`, `accessibility`. Uitvoerder: `claude` of `codex`. Zonder uitvoerderslabel is een issue nog niet verdeeld.
- **Klaar** betekent: gemerged, controles volgens §3 groen, issue gesloten met een link naar de PR. Online komt het vanzelf via de publicatierun na de merge.
- **De regieagent** is verantwoordelijk voor de voortgang, niet voor de uitvoering. Hij houdt de issues bij (aanmaken, labelen, ontdubbelen, sluiten met bewijs), signaleert werk dat 7 dagen stilstaat, bewaakt afhankelijkheden, verdeelt opdrachten met het uitvoerderslabel en geeft wekelijks een kort overzicht. Hij schrijft geen site-code, publiceert nooit en sluit een PR alleen na akkoord van JT of als een gemergde PR hem overbodig maakt (met uitleg in een reactie).

## 3b. Audits (besluit JT 24-12-2026)

- De site wordt elke maand op één punt als geheel nagekeken. De lijst, het rooster, de werkwijze en het logboek staan in [docs/audits/README.md](docs/audits/README.md), de standaarden in `docs/audits/standaarden/`.
- Doe je een audit, gebruik dan die standaard en leg de uitkomst daar vast. Een audit verandert niets aan de site; herstel begint na akkoord van JT.
- Bouw of wijzig je een onderdeel, dan zijn de standaarden bruikbaar als checklist. Ze zijn geen extra voorwaarde om te mergen.

## Praktijkvalidatie is geen vrijgavevoorwaarde (besluit 14-11-2026)

- **Een nog niet uitgevoerde praktijktest met leerlingen of docenten blokkeert nooit op zichzelf een PR-merge of publicatie.** De gepubliceerde versie, ook met het label *In ontwikkeling*, mag juist worden gebruikt voor praktijkvalidatie.
- Voor merge blijven de toepasselijke technische controles, bron-outputcontroles, relevante regressietests, inhoudelijke controles en het bestaande scope-/mergebeleid gelden. Leg ontbrekende praktijkvalidatie vast als vervolgstap, **niet** als blokkade.
- Na publicatie registreer je praktijkbevindingen als issues en herstel je ze in afzonderlijke PR's. Het label *In ontwikkeling* gaat er pas af na akkoord van JT (besluit 10-12-2026).
- **Bekende kritieke vakinhoudelijke fouten, ernstige regressies, beveiligings- of veiligheidsproblemen** blijven wel een reden om merge of publicatie tegen te houden. Een niet-uitgevoerde praktijktest is op zichzelf geen aanwijzing voor zo'n fout.
- Dit besluit heft expliciet voorbehouden ontwerpkeuzes of afzonderlijk vereiste visuele goedkeuring niet op. Publiceren gebeurt via de automatische run na een merge of 's nachts (zie het besluit van 23-12-2026 bovenaan).

## 4. Mappen

Alles hieronder staat in `site/`.

```
index.html            startpagina; de kaarten komen uit onderdelen.js
onderdelen.js         lijst van vakken, onderwerpen en onderdelen
terug.js              zet de link "Terug naar <vak>" in elke app
gedeeld/oefenlab.css  gedeelde vormgeving
gedeeld/lab.css       gedeelde opmaak voor labs (zie LABSTIJL.md)
gedeeld/deeltjes.js   gedeeld bewegend deeltjesvat voor labs (ES-module)
gedeeld/taallab.js + taallab.css   motor van de kleine grammaticalabs voor Engels, Frans en Duits (zie bronnen/taallab/README.md)
gedeeld/lettertypen.css + lettertypen/   alle lettertypen, lokaal
gedeeld/three/        three.js 0.160 (module)
gedeeld/three-r128/   three.js r128 (oud, niet-module) + GLTFLoader
img/                  kaartplaatjes 480 x 240 (jpg)
wiskunde/  natuurkunde/  scheikunde/  biologie/  aardrijkskunde/  engels/  nederlands/  frans/  duits/  maatschappijleer/
geschiedenis/  lo/ (lichamelijke opvoeding)  techniek/  rekenen/  hoger-onderwijs/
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
<title>Naam van de app – wat je oefent | Oefenlab</title>
<meta name="description" content="Eén zin over wat de leerling hier oefent.">
<link rel="stylesheet" href="../gedeeld/oefenlab.css">
```

- **Titel en description** (vindbaarheid, besluit JT 14-12-2026): de titel eindigt op ` | Oefenlab` en is uniek, bijvoorbeeld
  `Druk – rekenen met p = F / A | Oefenlab`. De description is één of twee zinnen van hoogstens 160 tekens.
  `tools/vindbaarheid_site.py --check` (via `controleer.py`) controleert dit. Wordt de pagina gebouwd uit `bronnen/`, pas dan de bron aan.
- `<body data-vak="scheikunde">` met één van: `wiskunde`, `natuurkunde`, `scheikunde`, `biologie`, `aardrijkskunde`, `engels`, `nederlands`, `frans`, `duits`, `maatschappijleer`, `geschiedenis`, `lichamelijke-opvoeding`, `techniek`.
  Labs in `rekenen/` gebruiken `wiskunde`; labs in `hoger-onderwijs/` het vak waar ze bij horen, bijvoorbeeld `scheikunde`.
- Vlak boven `</body>`: `<script src="../terug.js" defer></script>`.
  Bij een schermvullende app mag `data-plek="linksboven|rechtsboven|linksonder|rechtsonder"` erbij.
  Maak zelf geen eigen terugknop naar de startpagina; links naar andere apps (vorige/volgende) mogen wel, met relatieve paden.
- **Alle paden relatief** (`../gedeeld/...`). Nooit beginnen met `/` (de site kan ook in een submap of lokaal draaien).
- **Niets van buiten laden**: geen Google Fonts, geen CDN (jsdelivr, unpkg, cdnjs), geen externe afbeeldingen, iframes of scripts.
  - Lettertypen via oefenlab.css (laadt `lettertypen.css` al): Atkinson Hyperlegible (400, 700, 400 cursief), Kalam (400, 700),
    Bricolage Grotesque (600, 800), Caveat (600), Barlow Semi Condensed (600, 700), IBM Plex Sans (400, 500),
    Share Tech Mono (400), Space Grotesk (700). Een ander lettertype nodig? Maak er een issue met het label `voorstel` van.
  - three.js 0.160 via importmap: `"three": "../gedeeld/three/three.module.min.js"`, `"three/addons/": "../gedeeld/three/addons/"`
    (aanwezig: `controls/OrbitControls.js`). Of r128: `../gedeeld/three-r128/three.min.js` en `GLTFLoader.js`.
  - Afbeeldingen en andere bestanden: in de map van de app, of als data-URI/inline SVG.
- **Privacy**: geen leerlingdata naar een server, geen accounts, geen login, geen analytics, geen trackers, geen cookies.
  Voortgang alleen in `localStorage`, met een prefix per app (bijvoorbeeld `meetlab_`) en altijd in `try { } catch`.
- Werkt op digibord (1280–1920 breed), laptop, tablet en telefoon (390 px breed, geen horizontaal scrollen). Streef ook naar 320 px zonder horizontaal scrollen (400 % zoom, WCAG 1.4.10); `tools/browsertest.py` waarschuwt daarvoor.

## 6. Vormgeving (leidend: gedeeld/oefenlab.css en, voor labs, LABSTIJL.md)

- **Labs** (apps met de tabbladen Vrij proberen · Uitleg · Oefenen en een beeld ernaast) volgen **`LABSTIJL.md`** in de root.
  Laad `gedeeld/oefenlab.css` én `gedeeld/lab.css`, gebruik voor bewegende deeltjes `gedeeld/deeltjes.js`
  en begin vanuit het werkende voorbeeld in `bronnen/lab-sjabloon/`.
- **Geen beschermde labs meer (besluit JT 23-12-2026):** de status *referentielab* is vervallen. Buffers, Formules en namen,
  Reactievergelijkingen, Stoffen, Massa en Titreren volgen dezelfde regels als elk ander lab: een agent mag ze binnen een opdracht
  zelfstandig wijzigen en mergen. Oudere documenten die hiervoor apart akkoord vragen, gelden op dit punt niet meer.
  Leidend zijn `LABSTIJL.md`, `bronnen/lab-sjabloon/` en, voor simulaties, `docs/SIMULATIESTANDAARD.md`.
  **Straling** (`natuurkunde/straling/`) blijft wel beschermd (zie §8).
- **Besluit van JT (28-10-2026) voor alle labs:**
  actiekleur = vakkleur, Kalam ook in de kopjes, tabbladen als losse knoppen,
  extra uitleg achter ?-knopjes en een ingeklapt blok *Voor de docent*. Bestaande labs zet je om als je er toch aan werkt.
- **Hulpknoppen in Uitleg (besluit JT 24-12-2026):** elk lab met leerstof krijgt onder de uitlegstappen *Ik snap het nog niet*
  (dezelfde stof anders uitgelegd) en, waar er echte verdieping is, *Leg me meer uit*. Vrijwillig, standaard dicht, nooit vanzelf open,
  zonder antwoorden te verklappen. Zie `LABSTIJL.md` §7a, `site/gedeeld/uitleghulp.js` en `bronnen/uitleghulp/README.md`.
  De uitrol en de volgorde staan in het uitrolissue (#2274). Spellen doen niet mee.
- Gebruik de variabelen en klassen uit `oefenlab.css` (`--ol-ink`, `--ol-soft`, `--ol-bg`, `--ol-line`, `--ol-good`, `--ol-bad`,
  `--ol-hint`, `--vak`, `--vak-soft`, `.ol-wrap`, `.ol-card`, enzovoort). Overschrijf ze niet.
- Vakkleuren: wiskunde `#1d4fd8`, natuurkunde `#c2410c`, scheikunde `#6d28d9`, biologie `#15803d`,
  aardrijkskunde `#7a5a12`, engels `#be185d`, nederlands `#9f1239`, frans `#3730a3`, duits `#4d7c0f`, maatschappijleer `#86198f`,
  geschiedenis `#8a4826`, lichamelijke opvoeding `#0f6b54`, techniek `#475569`. Goed `#17703f`, fout `#b3261e`, hint `#8a5a00`.
- **Altijd licht.** Geen donkere modus toevoegen.
- Tekst 17 px, regelafstand 1,5, tekstblokken maximaal 68 tekens breed.
  Atkinson Hyperlegible voor tekst en knoppen; een eigen letter (bijvoorbeeld Kalam) alleen voor de titel
  (in labs ook voor de kopjes h2 en h3, zie LABSTIJL.md).
- Knoppen minstens 44 px hoog. Volgorde: **Controleer** (gevuld, vakkleur), dan Hint, Opnieuw, Volgende (omlijnd).
- Feedback: één blok onder de invoer met ✓, ✗ of !, een vetgedrukt oordeel, wat er mis is en de volgende stap.
  Nooit alleen kleur gebruiken om goed/fout te tonen.
- Tabbladen heten **Vrij proberen · Uitleg · Oefenen**, in deze volgorde. Niet "Verken" of "Probeer zelf".
  Uitzondering: de pagina Zo leer je dit (`leren/`) heeft **Oefenen · Planning · Uitleg**.
- Toegankelijkheid (WCAG 2.2 AA): tekstcontrast minstens 4,5:1, zichtbare focus (3 px), alles met het toetsenbord te bedienen,
  knoppen zijn `<button>`, links zijn `<a href>`, afbeeldingen met betekenis hebben een `alt`.
  Animaties respecteren `prefers-reduced-motion` en hebben een pauzeknop.
  **Voorlezen** (besluit JT 06-12-2026): de hele site moet met een schermlezer te gebruiken zijn. Zie LABSTIJL.md §10 *Voorlezen*;
  `gedeeld/voorlezen.js` (via `terug.js`) is een vangnet, geen vervanging. `tools/browsertest.py` meldt ernstige axe-core-meldingen als waarschuwing.
- Geen decoratieve animaties, geen emoji als enige uitleg, geen pop-ups bij openen.
- Kijk voor een voorbeeld naar `wiskunde/geodriehoek.html` (gebruikt de `ol-`-klassen) en, voor labs, naar `bronnen/lab-sjabloon/` en `LABSTIJL.md`.

## 6a. Beeld, video en geluid (besluit JT 23-12-2026)

Zoek bij elk nieuw of uitgebreid onderdeel **uit jezelf** naar vrij te gebruiken media: foto's, illustraties, svg's, animaties, video en audio. JT hoeft daar niet om te vragen. Sla dit over als media niets toevoegen aan de leerstof.

- **Volgorde:** 1) de eigen beeldbank (`site/afbeeldingenbibliotheek.html`, [beeldregister](docs/beeldregister/README.md)) en eerdere beeldlijsten, 2) internet, 3) een opdracht voor ChatGPT voor wat ontbreekt. Teken zelf alleen svg's voor animaties en interactieve onderdelen.
- **Zoek ook in andere taalgebieden**, met vaktermen in die taal: minstens Engels, Duits, Frans, Spaans, Japans, Chinees en Koreaans (besluit JT 23-12-2026), en andere talen als het onderwerp daarom vraagt. Voor biologie is [TogoTV](https://togotv.dbcls.jp/en) (Japan, CC BY 4.0) een goede eerste bron. Koreaanse overheidsbeelden zijn bruikbaar met KOGL type 1; controleer dat het keurmerk voor het beeld geldt en niet alleen voor de tekst.
- **Kijk verder dan Wikimedia Commons:** ook bij musea, universiteiten, overheden, omroepen en wetenschappelijke beeldbanken.
- **Controleer de licentie** op de oorspronkelijke bronpagina, niet in zoekresultaten. Bij twijfel beslist JT.
- **Bekijk elk beeld echt** voordat je het gebruikt: vakinhoudelijk juist, scherp en passend bij de leeftijd. Kies liefst beeld zonder tekst; vertaal anderstalige tekst en haal anderstalig geluid weg als het niet nodig is.
- **Sla bestanden lokaal op** in de map van de app. Zet maker, licentie, bronpagina en bewerking in `bronnen.csv` en de bronvermelding zichtbaar in de app.

## 7. Taal en didactiek

- Nederlands op taalniveau B1: korte zinnen, actieve vorm, één instructie per zin, vaktermen uitleggen bij eerste gebruik.
  (Engels: alleen de app in `engels/` en de Engelse varianten van Reflections. In de taallabs van `engels/`, `frans/` en `duits/`
  zijn uitleg en knoppen Nederlands en de oefenzinnen in de doeltaal; ze worden gebouwd met `bronnen/taallab/bouw.py`.)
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

Voor Codex, Claude en ChatGPT: stap 2 t/m 7 vragen een browser. Volg voor simulaties de acceptatiecontrole uit §3. Voor overige wijzigingen volstaat lokaal de korte blik uit §3, tenzij JT om de volledige lijst vraagt. Uitgebreide browsersuites draaien via Actions na merge of handmatig (zie §3). Draai altijd `python3 tools/controleer.py`.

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
- **Speelhal (besluit JT 12-12-2026):** `site/speelhal/` en `site/deeltjesstorm/` (en alles eronder) zijn verborgen spellen (paaseitjes).
  Daar mag bewust worden afgeweken van §5 en §6: een eigen arcadestijl, donker, een eigen lettertype (lokaal in de map of in
  `gedeeld/lettertypen/`), geen `oefenlab.css`, geen `terug.js` (wel een eigen link terug naar de startpagina), geen `data-vak`,
  geen tegel of kaartplaatje in `onderdelen.js`, niet in de sitemap en geen bericht in het openbaar logboek (reden in de PR:
  "paaseitje"). Het spel zelf (canvas) hoeft niet volledig met een schermlezer speelbaar te zijn; menu's en knoppen wel.
  **Blijft wel gelden:** `<meta name="robots" content="noindex, nofollow">` (controleer.py eist dat), niets van buiten laden,
  relatieve paden, geen accounts of analytics (alleen localStorage), alles met het toetsenbord, zichtbare focus,
  tekstcontrast ≥ 4,5:1, niets dat vaker dan 3 keer per seconde flitst en `prefers-reduced-motion` respecteren.
  Deeltjesstorm blijft in `site/deeltjesstorm/` (niet verplaatsen); de Speelhal linkt ernaar. Zie het Speelhal-voorstel.
