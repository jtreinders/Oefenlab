# AGENTS.md — Oefenlab (jtreinders.nl)

Instructies voor ChatGPT, Codex, Claude, Copilot en andere AI-assistenten die aan deze site werken.
Lees dit helemaal voordat je iets verandert. Bij twijfel: niet raden, maar vragen.
**Bij tegenspraak geldt het nieuwste besluit van JT.** Dit bestand gaat vóór alle andere documenten.

## 1. Wat dit is

- Oefenlab is een **statische site** met zelfgemaakte oefenapps voor het voortgezet onderwijs (vooral vmbo, deels havo/vwo).
  De eigenaar is docent Jan Tiemen Reinders (JT).
- Hosting: Mijndomein/Plesk. `publiceer-automatisch.yml` zet de site via SFTP in `httpdocs`, na elke merge en elke nacht (zie §3, *Publiceren*). **Er is geen bouwstap op de server**: geen npm, framework, PHP of database.
- **Deze repository:** `site/` bevat de publieke websitebestanden. Alles daarbuiten (`tools/`, `bronnen/`, dit bestand en `README.md`) komt niet online. Extra hostingbestanden blijven staan.
  - `tools/controleer.py` controleert de afspraken hieronder; `tools/browsertest.py` opent pagina's in een browser.
  - `publiceer-automatisch.yml` is de enige schrijvende publicatieworkflow voor de website onder `site/`. **Afzonderlijke uitzondering (besluit JT 29-12-2026):** `kaart-publicatie.yml` publiceert uitsluitend gecontroleerde nieuwe kaartreleases onder `/httpdocs/voorrang-in-de-stad/<slug>/`; kaartbestanden blijven uit Git. `kaart-stadspatch.yml` beheert uitsluitend de specifiek beoordeelde bestaande stadspatches, met aparte bevestiging en vaste bewijsbestanden. `kaart-scenery.yml` beheert uitsluitend afzonderlijk goedgekeurde immutable scenery-only releases en stadmarkering, zonder legacy kaart-/runtimebestanden te wijzigen. `controle-en-zip.yml` maakt met *pakket* het downloadpakket voor Plesk (reserve); dat publiceert zelf niets.
  - `bronnen/` bevat broncode waaruit een app gebouwd wordt. Pas bij zo'n app de bron aan en bouw het bestand in `site/` opnieuw.
- Elke app is een los html-bestand (of een map met bestanden) dat zonder installatie in de browser werkt.

## 2. Wie is leidend

- **De vormgeving en indeling in deze repository zijn leidend.** Volg de bestaande vormgeving; bedenk geen nieuwe stijl,
  kleuren, lettertypen of indeling.
- **Gedeelde bestanden (besluit JT 27-12-2026):** `site/gedeeld/`, `site/terug.js`, `site/index.html` en `tools/` mag je wijzigen als
  je opdracht dat nodig heeft. Noem het in de PR, houd het klein en controleer minstens drie andere labs die het bestand gebruiken.
- **Verander alleen als JT daar expliciet om vraagt:** `site/natuurkunde/straling/`, de doorverwijsbestanden (kleine html-bestanden
  met `meta refresh`), `.github/` (workflows en publicatie) en dit bestand.
- Bij een **nieuwe app** mag je in `site/onderdelen.js` één blok voor die app toevoegen (zie §7)
  en een kaartplaatje in `site/img/` zetten. Bestaande blokken laat je staan, tenzij JT iets anders vraagt.
- Werk je aan één app, verander dan alleen die app en wat die nodig heeft in de gedeelde bestanden.
- Wil je buiten je opdracht iets aan de site als geheel verbeteren? Maak er een issue met het label `voorstel` van (zie §3a), geen wijziging.

## 3. Werkwijze en opleveren

Deze afspraken gelden gelijk voor **Codex, Claude en ChatGPT**. De gebruikte assistent verandert de bevoegdheden niet.

- **Zelfstandig uitvoeren (besluiten JT 14-11 en 23-12-2026):** JT geeft de opdracht en die geldt als akkoord. Voer zelfstandig uit: branches maken, code en documentatie aanpassen, testen, herstellen, pull requests openen, mergen, publiceren en eigen tijdelijke branches opruimen. Vraag geen aparte goedkeuring. JT bekijkt het resultaat achteraf online.
- **Toestemming van JT blijft nodig voor:** wijzigingen aan GitHub Actions-workflows (`.github/`); beveiliging, rechten, secrets en repositoryinstellingen; grote ontwerpwijzigingen buiten de opdracht; expliciet voorbehouden goedkeuringen (zoals Straling).
- Werk op een **eigen branch** en open een **pull request** naar `main`. Push nooit direct naar main. Eén PR per app of onderwerp; titel en beschrijving in begrijpelijk Nederlands, met wat is veranderd, testresultaten en eventuele beperkingen.
- **Mergebeleid:** merge zelf als (1) de wijziging binnen de opdracht valt of onderhoud binnen bestaande afspraken is, (2) de PR klaar is voor review, (3) de vereiste controles en relevante regressietests groen zijn, (4) je de diff opnieuw hebt bekeken en de branch actueel is met `main` (werk anders bij en test opnieuw), (5) er geen conflicten, bekende kritieke fouten of open afhankelijkheden zijn en (6) er geen voorbehouden besluit nodig is. Omzeil verplichte controles nooit. Een verbod op mergen of publiceren in de opdracht blijft leidend.
- **Volgorde en parallel werk:** inventariseer vóór merge open PR's en afhankelijkheden van alle agents. Merge noodzakelijke voorgangers eerst, werk verouderde branches bij en test na conflictoplossing. Force-push nooit over andermans werk. Bij een concrete blokkade blijft de PR open.
- **Geblokkeerde workflowrun:** staat een run op `action_required`, start dan de leescontrole met `gh workflow run <workflow> --ref <branch>`. Dat mag alleen met `bron-output-controle.yml`, `controle-en-zip.yml`, `rekenlab.yml` en `nask-startlab.yml` (leesrechten, geen secrets). Een geslaagde run op de PR-commit telt als vereiste controle. Wijzigt de PR `.github/`, vraag dan JT om op *Approve and run workflows* te tikken.
- **Publiceren (besluit JT 06-12-2026):** een merge naar `main` publiceert vanzelf via SFTP met `publiceer-automatisch.yml`, zolang de repositoryvariabele `SFTP_PUBLICATIE_ACTIEF` op `true` staat. Merge dus alleen wat online mag.
  - **Na elke merge:** de relevante controles en een *snelle* upload van afwijkende bestanden (volgens `versie.json` online). **Uitzondering (besluit JT 29-12-2026):** een push met uitsluitend de vaste kaart-/stadspatch-/scenery-verzoekmetadata (`publicatie/verzoek.json`, `publicatie/bouwbatch.json`, `stadspatch/verzoek.json`, `scenerypatch/verzoek.json`) verandert geen gewone sitebestanden en slaat alleen de dubbele gewone siteworkflow over. Bij elk ander gewijzigd pad blijft de gewone route lopen. De afzonderlijke requestgates behouden exact één gewijzigd bestand; een gemengde push geeft geen kaartpublicatie.
  - **Elke nacht vanaf 23:00:** alle controles met browsers en een *grondige* upload, die alle bestanden op de server naloopt. GitHub start deze run vaak pas uren later.
  - Er wordt nooit iets verwijderd. Diagnoseworkflows start een agent niet zelf.
  - **Verkeersspelkaartdata (besluit JT 29-12-2026):** gebruik de afzonderlijk goedgekeurde [kaartworkflow](bronnen/voorrang-in-de-stad/publicatie/README.md), niet een Plesk-zip. Bouw eerst een read-only artifact uit openbare bronnen; controleer de exacte bytes, bronkwaliteit en werkelijke spel-runtime. Alleen een expliciet gekozen, toegestaan gebied op main en de eerder beoordeelde bouwrun, manifest-SHA en runtimefingerprint zijn publiceerbaar. **Uitsluitend bij read-only bouwen** kan een apart zuiver `publicatie/bouwbatch.json`-verzoek één of twee unieke bestaande allowlistgebieden parallel bouwen; zonder productievelden/secrets, en iedere kaart moet afzonderlijk worden beoordeeld en gepubliceerd. De uploader gebruikt dezelfde vertrouwde SSH-hostkey, dezelfde publicatie-concurrencygroep en de bestaande actieve-SFTP-variabele, controleert SFTP- én publieke HTTPS-bytes en schrijft het kaartmanifest als laatste. Oude releases blijven behouden. Zonder Actions-interface kan één afzonderlijk, expliciet beoordeeld GitOps-verzoekbestand worden gemerged (zie kaartworkflow); alleen een zuivere push van dat exacte metadata-bestand met een nieuwe verzoek-ID wordt geaccepteerd. Niet automatisch publiceren of sitebreed `versie.json`, PHP, andere gebieden of onbekende bestanden wijzigen. Plesk blijft reserve; verdere workflow- en rechtenwijzigingen vragen nog steeds expliciete toestemming.
  - **Bestaande stadskaartreparaties:** gebruik apart het [bewaakte stadskaartpatchprotocol](bronnen/voorrang-in-de-stad/stadspatch/README.md), uitsluitend voor de expliciet toegestane, met bron- en na-SHA vastgelegde stadspaden. Nieuwere of onbekende live bytes blokkeren elke schrijfopdracht. Na exacte artifact- en runtimecontrole eerst kaartbundels, dan netbestand; SFTP- én publieke HTTPS-controle na iedere write. Een bewuste rollback vereist de aparte herstelbevestiging, met oud net eerst en oude bundels daarna. Ook hier kan uitsluitend het afzonderlijk beoordeelde stadskaartverzoekbestand worden gemerged (zie protocol). Geen delete, geen arbitrary path, geen root-manifest. Uitbreiding naar andere stadsplannen pas na vastgelegde technische en vakinhoudelijke audit.
  - **Scenery-only (besluit JT 29-12-2026 17:54):** gebruik uitsluitend het afzonderlijke [sceneryprotocol](bronnen/voorrang-in-de-stad/scenerypatch/README.md) met vaste profiel-/asset-/SHA-allowlist, exacte onafhankelijke native voor/na-review op 390/1280, actuele live runtime/basis en apart expliciet vrijgaveverzoek. Runtime eerst normaal via site/SFTP; oude clients en oorspronkelijke kaartdata blijven legacy. Alleen immutable data en één stadmarker, exact parent-marker onder hetzelfde schrijver-slot; marker als laatste na publieke/SFTP-readback, rollback uitsluitend marker naar bewezen oude/basisversie. Geen automatische productieactivering bij bronbouw, geen kaartbinaries in Git, geen delete, geen Plesk, geen omzeiling van #2770. Uitbreiding naar andere profiel-/assetpaden eerst afzonderlijk beoordelen.
- **Na de merge:** controleer of de publicatierun groen is en meld kort wat online staat. Een geannuleerde run is meestal ingehaald door een nieuwere merge; kijk dan naar die run.
- **Publicatie mislukt (besluit JT 27-12-2026):** is de publicatierun rood door de verbinding, start hem dan na 15 minuten één keer opnieuw (*Re-run all jobs*), tenzij er al een nieuwere run loopt. Meld het pas aan JT als ook die mislukt. Is hij rood door een test, herstel dan eerst de fout.
- **Nachtrun mislukt (besluit JT 27-12-2026):** de eerstvolgende agent zoekt de oorzaak en start `publiceer-automatisch.yml` op `main` opnieuw met *grondig*. Mislukt de nachtrun twee nachten achter elkaar, dan komt er een issue met `wacht-op-JT`.
- **Rollback van de gewone site:** een Revert-PR op main; die publiceert na merge vanzelf. Voor kaartreleases gelden de bovenstaande afzonderlijke, gecontroleerde artifact- en runtimevoorwaarden. Zie [publicatie en rollback](overdracht/eenvoudige-sftp-publicatie/README.md). Reserve: de [ZIP-route in Plesk](overdracht/handmatige-plesk-publicatie.md).
- **Rapportage na afloop (kort):** wat is gewijzigd, welke tests zijn geslaagd, welke PR's zijn gemerged en wat nog open is.
- **Lokaal vóór oplevering:** draai altijd `python3 tools/controleer.py` en de snelle controles van de gewijzigde app, inclusief bouwcontroles met `--check`. Voor nieuwe of gewijzigde technische, natuurkundige, scheikundige en biologische simulaties en natuurlijke processen bij aardrijkskunde geldt de [bindende simulatiestandaard](docs/SIMULATIESTANDAARD.md), inclusief de visuele browseracceptatie vóór oplevering. Bekijk overige nieuwe of zichtbaar gewijzigde apps kort zelf in de browser, op 1280 en 390 px, en klik de belangrijkste knoppen aan. Draai uitgebreide browsersuites lokaal op verzoek van JT. Vermeld welke browsersuites relevant zijn; Actions voert ze na merge uit voor de betrokken onderdelen. Een browserjob voor een ongewijzigde app wordt overgeslagen. Handmatig kan een appworkflow ook met of zonder browsers worden gestart.
- **Tests Rekenlab en Rekenhuis (besluiten JT 26-11, 29-11 en 01-12-2026):** zie ook [de teststrategie](overdracht/rekenlab-teststrategie/README.md).
  - **Lokaal en op PR's:** `sh bronnen/rekenlab/tests/snel.sh` (doel 2 minuten, grens 4), de bouwcontroles met `--check` en voor Rekenhuis `node --test bronnen/rekenhuis/tests/model.test.mjs`. Verandert de leerlingroute, doe dan ook een korte browserrooktest. Meer is niet nodig om te mergen.
  - **Volledige modellen en browsersuites** draaien in Actions bij relevante main-wijzigingen, of als iemand daar bewust voor kiest. Draai ze lokaal niet voor de zekerheid. De modeltests controleren de antwoorden, de browser alleen de bediening.
  - **Tijd:** een test boven ongeveer 3 seconden krijgt `(volledig)` in de naam en blijft buiten de snelle set. De volledige modellen duren hoogstens 10 minuten. De drie browsersuites draaien naast elkaar, met als doel elk onder 5 minuten en als grens 15 (#780). Verhoog geen tijdslimiet zonder akkoord; maak een te zware test lichter.
  - **Bij falen:** zoek eerst gericht de oorzaak. Na twee mislukte volledige runs zonder vooruitgang niet blijven herhalen, maar oorzaak en vervolg vastleggen.
- **Zuinig met Actions-minuten:** begin een PR als concept en zet hem klaar voor review zodra het lokale werk af is. Push in zo weinig mogelijk rondes. PR's krijgen lichte en appgerichte snelle controles, zonder browsers. Gebruik dezelfde herbruikbare appworkflow voor main; maak geen tweede sitepublicatiejob of kopie van dezelfde tests in de uploader (behalve de uitdrukkelijk goedgekeurde, strikt begrensde kaartdata-uitzondering hierboven). De basiscontrole controleert algemene afspraken één keer; NaSk-bouw staat bij NaSk, Rekenlab-bouw bij Rekenlab en Rekenhuis-bouw bij Rekenhuis.
- Verander workflows alleen als JT daarom vraagt of er expliciet toestemming voor geeft; zonder dat akkoord mag je een wijziging alleen voorstellen als concept-PR en merge je die niet. Nieuwe appcontroles hebben gerichte `paths`, slaan concept-PR's over en gebruiken bij hergebruik een expliciete browserkeuze.
- Schrijf geen tests met vaste aantallen van de hele site; vergelijk met `onderdelen.js`. Voeg geen grote bewijsverzamelingen, screenshots of uitvoerlogs toe aan `overdracht/`; beschrijf testresultaten kort in de PR.

### Ontwikkellogboek bij iedere PR

- Zet in iedere PR-beschrijving **Openbaar logboek** met het bericht-ID of een korte reden waarom er geen bericht nodig is. Beoordeel wat leerlingen en docenten merken. Nieuwe labs, oefeningen, leerstof, betere uitleg, relevante oplossingen en verbeteringen in vormgeving of toegankelijkheid komen in aanmerking. Interne bouw-, test-, onderhouds- en documentatiewijzigingen zonder merkbaar bezoekerseffect blijven intern.
- Voeg bij een merkbare wijziging in dezelfde PR een begrijpelijk Nederlands concept toe aan `overdracht/logboek.json`, met de PR-referentie en bewijsbestanden. Beoordeel de tekst tijdens de PR-review. Bewaar bij een merge de status `concept`. Streef naar één bericht per lab of onderdeel per publicatiedag. Zie [werkwijze ontwikkellogboek](overdracht/ontwikkellogboek.md).
- **Bevestigen (besluit JT 27-12-2026):** bevestig concepten één keer per week, in één PR voor alle labs samen. Dat hoeft niet na elke publicatie. Bevestig alleen wat aantoonbaar online staat, met de werkelijke publicatiedag, en genereer het openbare bestand vanuit de redactiebron. Zie [werkwijze ontwikkellogboek](overdracht/ontwikkellogboek.md).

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
- Dit besluit heft expliciet voorbehouden ontwerpkeuzes of afzonderlijk vereiste visuele goedkeuring niet op. Publiceren gaat zoals in §3.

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
  Deze kleuren gelden **in de labs**. Op de startpagina hebben natuurkunde, scheikunde en biologie een eigen kleur (`site/onderdelen.js`).
  Dat is bewust (besluit JT 27-12-2026); trek het niet gelijk.
- **Altijd licht.** Geen donkere modus toevoegen.
- Tekst 17 px, regelafstand 1,5, tekstblokken maximaal 68 tekens breed.
  Atkinson Hyperlegible voor tekst en knoppen; een eigen letter (bijvoorbeeld Kalam) alleen voor de titel
  (in labs ook voor de kopjes h2 en h3, zie LABSTIJL.md).
- Knoppen minstens 44 px hoog. Volgorde: **Controleer** (gevuld, vakkleur), dan Hint, Opnieuw, Volgende (omlijnd).
- Feedback: één blok onder de invoer met ✓, ✗ of !, een vetgedrukt oordeel, wat er mis is en de volgende stap.
  Nooit alleen kleur gebruiken om goed/fout te tonen.
- Tabbladen heten **Vrij proberen · Uitleg · Oefenen**, in deze volgorde, ook in de broncode en bij de pijltjestoetsen
  (besluit JT 16-12-2026). Niet "Verken" of "Probeer zelf".
  Uitzondering: de pagina Zo leer je dit (`leren/`) heeft **Oefenen · Planning · Uitleg**.
- **Beginwerkvorm (besluit JT 31-10-2026):** een lab start in **Vrij proberen**. Een expliciete deeplink, hervatten en apart beoordeelde
  uitzonderingen gaan vóór. Het is geen verplichte route. Vervang de tijdelijke klik-na-laden uit #316 bij gericht werk door
  rechtstreeks starten. Voortgang en vrije invoer blijven bewaard als de leerling van werkvorm wisselt.
  *Zo leer je dit* = leerstrategie, *Uitleg* = vakinhoud, *Hulp* = ondersteuning bij de handeling.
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
- **Tegels en labels (besluit JT 10-12-2026):** alle tegels op de homepage zijn even groot. De tegeltekst is maximaal 100 tekens;
  een langere omschrijving gaat in `zoektekst`. Op de tegel staan alleen niveaulabels (Vmbo, Havo, Vwo, Alle niveaus, Hoger onderwijs),
  onderbouw of bovenbouw als die beperkt, en als enige kwaliteitslabel **In ontwikkeling**. Een nieuw lab start met dat label tot JT het
  vrijgeeft. Een lab zonder label is op kwaliteitsniveau. Zie [kwaliteitsstatus](overdracht/KWALITEITSSTATUS-ONDERDELEN.md).
- Oefentoetsen horen in het Toetslab (`site/toetslab/`, een vragenbank per onderwerp), niet als losse tegel.
  De bestaande afbeeldingen in het Toetslab hebben geen prioriteit; meld inhoudelijke fouten daarin wel.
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
- **Speelhal (besluit JT 12-12-2026):** `site/speelhal/` en `site/deeltjesstorm/` (en alles eronder) zijn verborgen spellen (paaseitjes).
  Daar mag bewust worden afgeweken van §5 en §6: een eigen arcadestijl, donker, een eigen lettertype (lokaal in de map of in
  `gedeeld/lettertypen/`), geen `oefenlab.css`, geen `terug.js` (wel een eigen link terug naar de startpagina), geen `data-vak`,
  geen tegel of kaartplaatje in `onderdelen.js`, niet in de sitemap en geen bericht in het openbaar logboek (reden in de PR:
  "paaseitje"). Het spel zelf (canvas) hoeft niet volledig met een schermlezer speelbaar te zijn; menu's en knoppen wel.
  **Blijft wel gelden:** `<meta name="robots" content="noindex, nofollow">` (controleer.py eist dat), niets van buiten laden,
  relatieve paden, geen accounts of analytics (alleen localStorage), alles met het toetsenbord, zichtbare focus,
  tekstcontrast ≥ 4,5:1, niets dat vaker dan 3 keer per seconde flitst en `prefers-reduced-motion` respecteren.
  Deeltjesstorm blijft in `site/deeltjesstorm/` (niet verplaatsen); de Speelhal linkt ernaar. Zie het Speelhal-voorstel.
