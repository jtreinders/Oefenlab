# Examentrainer – data bijwerken

De app staat in `site/examentrainer/`; de vragen staan in `site/examentrainer/data/` en komen uit de Toetsenbank.

1. Haal de nieuwste Toetsenbank op (`jtreinders/toetsenbank`, branch `main`).
2. Export, vanuit de Toetsenbank-map:
   `python3 -I scripts/export_web.py <oefenlab>/site/examentrainer/data --vak nask2-gt nask1-gt nask1-kb nask1-bb wiskunde-bb biologie-bb nederlands-bb engels-bb wiskunde-gt biologie-gt biologie-kb economie-gt aardrijkskunde-gt natuurkunde-havo scheikunde-havo biologie-havo natuurkunde-vwo scheikunde-vwo wiskunde-b-vwo biologie-vwo aardrijkskunde-vwo nederlands-vwo frans-vwo engels-vwo --vervang`
   (`--vervang` is nodig omdat stap 3 de PNG's vervangt door WebP; het script ruimt dan de oude bestanden op.)
3. Afbeeldingen naar WebP (besluit JT 30-11-2026):
   `python3 bronnen/examentrainer/webp.py site/examentrainer/data`
4. Plaatjes bij meerkeuzevragen herstellen (#993): `python3 bronnen/examentrainer/plaatjes.py site/examentrainer/data`
   (nodig: Pillow, numpy, opencv-python). Bij het uitsnijden in de Toetsenbank is een rij plaatjes met A–D soms rechts of
   boven afgesneden en staat het afgesneden plaatje nog eens los in de vraag, of staat een plaatje dubbel. Het script vult
   de strook aan met precies dezelfde pixels en haalt de losse stukken weg; bij een paar vragen zonder letters in het
   plaatje (lijst `LETTERS`) zet het de plaatjes in een tabel van 2 x 2 met de letters eronder. Opnieuw draaien is veilig;
   `--check` meldt alleen. De examen-pdf's zitten niet in de Toetsenbank, dus opnieuw uitsnijden kan daar nu niet.
5. Testen: `node --test tests/examentrainer/data.test.cjs`, `python3 tests/examentrainer/plaatjes.py` (ca. 2 minuten)
   en `python3 tests/examentrainer/browser.py site/examentrainer/data`.

Welke vakken erin staan, bepaalt de lijst bij `--vak`. Nog niet opgenomen (23-12-2026):
- `aardrijkskunde-kb`, `wiskunde-kb`, `engels-gt`, `nederlands-gt` en `wiskunde-b-havo`: de examens staan in de Toetsenbank, maar zijn nog
  niet nagekeken voor de trainer;
- `nask2-kb`: NaSk2 bestaat niet meer op KB (besluit JT); de trainer toont bij KB een melding (lijst `VERVALLEN` in `trainer.js`).

Formules: een vak heeft formules als er tussen `$…$` LaTeX staat (`\frac`, `^{…}`). Dan laadt de trainer KaTeX (`lib/katex/`)
en worden formules in Word echte vergelijkingen. Bij economie is `$` de dollar; dat blijft gewone tekst.

Een vraag zonder bronvermelding (examen zonder `bron`) toont de trainer niet.

Na elke wijziging aan de code van de trainer (`*.js`, `*.css`, `lib/`): `python3 bronnen/examentrainer/versie.py`. Dat zet een versie achter elk bestand, zodat browsers geen oude kopie gebruiken. De datatest controleert dit.

## Digitaal examen oefenen (`digitaal.html`)

Een heel examen maken in een omgeving zoals bij digitale examens: kopbalk met hulpmiddelen (vergroten, markeren,
voorlezen, uitleg, rekenmachine, formulekaart, meetlat, letterplankje), vraagnummers onderin, overzicht en inleveren.
Gebruikt `kern.js` en dezelfde data. Paarse balken: besluit JT 03-12-2026 (alleen op deze pagina).
Voorstel en besluiten: projectdoc `claude/facet-oefenomgeving-voorstel.md`.

- De vraagsoort wordt afgeleid uit de tekst (`soortVan` in `digitaal.js`): meerkeuze (`**A**`-regels + letter in het cv),
  keuzelijst (`[a / b / c]` in de tekst; goede keuzes uit het cv, anders zelf nakijken; moet de leerling ook tekenen
  of een zin afmaken, dan een tekenvlak of tekstvak), rekenvak (vorm berekenen),
  tekenen/invullen op de uitwerkbijlage en een tekstvak.
- Tekenen en invullen (`digitaal-teken.js`, fase 2): op de afbeelding van de uitwerkbijlage (tekst na `*Uitwerkbijlage:*`,
  anders afbeeldingen die op `u.webp` eindigen) met selecteren/verplaatsen, punt, lijn, pijl, vrije lijn, tekst, symbolen en gum;
  met het toetsenbord via een kruis en Enter. Zonder uitwerkbijlage: leeg raster (5 mm).
- Kromme lijn zoals bij het digitale examen: eerst recht van punt naar punt (vorm `q`, kwadratische bezier), daarna
  het blauwe rondje in het midden opzij trekken; de kromme gaat door dat punt. Toetsenbord: pijltjes buigen. Oude vrije lijnen (`k`) worden nog getoond.
- Schakelingen (de vraag noemt "schakel"): palet met 31 symbolen en draadstukken zoals bij het digitale examen (`SYMBOLEN`
  in `digitaal-teken.js`, nagetekend naar het palet van het digitale examen; zwart, lijndikte 2,6). Een geplaatst symbool krijgt ↶ ↷ ✕ (of R / Delete). Lijnen klikken binnen 2 mm vast aan aansluitingen.
  "Hokjes": symbolen vallen in een hokje; bij een leeg schakelschema staan hokjes van 1,25 cm aan (symbolen vullen het hokje).
  Vormen worden bewaard in pixels van de originele afbeelding: `{ b: {afbeelding: [vormen]}, t: toelichting }`.
- Schaal: de afbeeldingen zijn 150 dpi (gecontroleerd met de pijl van 3,0 cm in het cv van KB 2023 vraag 3);
  0,64 × = examengrootte. Uitwerkbijlagen worden nooit kleiner getoond (smal scherm: opzij schuiven).
- Rubric bij nakijken: regels `• … | punten` uit het cv worden vinkjes; allemaal "indien …" = één keuze.
- Antwoorden in localStorage (`examendigitaal_<vak>_<examen>`); na inleveren gaan de punten ook naar Mijn voortgang van de trainer.
- De formulekaart staat in `digitaal.js` (`FORMULEKAART`, nu alleen `nask1-kb`).
- De meetlat meet op examengrootte: 1 cm = 96/2,54 px, net als de plaatjes (150 dpi × 0,64).
- Test: `python3 tests/examentrainer/digitaal.py [map-voor-schermafbeeldingen]`.
- Fase 3 (nalopen, 03-12-2026): alle 33 hele KB-examens (1315 vragen) zijn in de browser doorlopen met
  `python3 tests/examentrainer/digitaal_alle_examens.py nask1-kb` (ca. 8 minuten): geen fouten. Meerkeuze met de
  antwoorden in een plaatje of tabel krijgt alleen letters; het aantal is A–D, behalve de met de hand nagelopen
  uitzonderingen in `AANTAL_LETTERS`. Een uitwerkbijlage "gegeven uit vraag N" is alleen ter informatie; je tekent
  op de uitwerkbijlage met het eigen vraagnummer (`…_v19u.webp` bij vraag 19). Dubbele of afgesneden plaatjes bij
  meerkeuzevragen zijn hersteld met `plaatjes.py` (#993).
- **Uitwerkbijlage als invulvelden (23-12-2026):** `digitaal-vormen.js` toont een bijlage als echte velden, zoals bij het
  digitale examen: keuzelijst, invulvak, kruisjestabel, sleepvak of invulvakken op een schema. De velden staan
  in `site/examentrainer/vormen/<vak>.json`. Die bestanden worden gemaakt met `python3 bronnen/examentrainer/vormen_auto.py`: kruisjestabellen,
  invultabellen en antwoordregels (`P = …`) gaan vanzelf, met de punten uit het correctievoorschrift. Is de puntenregel niet zeker, dan kijkt
  de leerling zelf na. Wat met de hand is gemaakt, staat in `bronnen/examentrainer/vormen-hand/` en gaat voor (NaSk1 KB 168, NaSk1 GL/TL 17).
  Draai het script na elke nieuwe export van `data/`, en daarna `versie.py`. Met `knip` verdwijnen de antwoordregels uit de vraag zelf. De schrijfwijze en de puntenregels staan
  bovenaan `digitaal-vormen.js`. De map `data/` blijft de ongewijzigde export. Alleen de bijlage verandert, niet de vraagtekst.
  Zonder puntenregel kijkt de leerling zelf na. Wie al in het plaatje getekend had, houdt het tekenvlak. Vijf bijlagen blijven
  een tekenvlak (2004-1-18, 2006-2-06, 2007-2-29, 2016-1-04, 2019-1-19). Nieuw vak: voeg het toe aan `VORMEN` in
  `digitaal.js`; `versie.py` vindt het zelf. Test: `node --test tests/examentrainer/vormen.test.cjs`.
- **Stijl volgens de openbare digitale KB-examens (23-12-2026):** opdracht vet zonder pijltje, meerkeuze zonder letters (na
  inleveren wel, want het correctievoorschrift noemt de letter), vijf nummers met … onderin, markeerstift, en per vak alleen
  de knoppen die daar horen (`HULPMIDDELEN` in `digitaal.js`).
- **Digitale examens KB NaSk1 uit Facet (23-12-2026):** tien examens (2021 tot en met 2026, 371 vragen) uit de openbare oefenomgeving,
  met toestemming die JT telefonisch van het CvTE kreeg voor deze niet-commerciële site (#2079). Ze staan alleen in *Digitaal examen
  oefenen*, los van `data/`: `site/examentrainer/facet/nask1-kb.json` en `facet/media/`. De gewone Examentrainer gebruikt ze niet.
  - `digitaal-facet.js` toont de vragen en kijkt na met de regels van het examen zelf (183 vragen); bij de rest vinkt de leerling af.
  - `bronnen/examentrainer/facet/zetom.py` maakt de bestanden. De ruwe examenbestanden staan bewust niet in deze repository.
  - Aangepast ten opzichte van Facet: onze eigen tekenknoppen, simulaties en schuifknoppen; bij 2022-2 vraag 35 een krachtenschaal
    (Facet toont de grootte op de pijl) en bij 2021-2 vraag 16 vakken in plaats van lijnen.
  - De meetlat heeft bij sommige vragen een eigen schaal (`f.lat`), net als in Facet. Bij zulke vragen worden plaatjes niet verkleind.
  - De makers van foto's en filmpjes staan per vraag op de informatiepagina van elk examen (`beeldbronnen`).
  - Test: `node --test tests/examentrainer/facet.test.cjs`.
  - **Beeld op slot (besluit JT 23-12-2026, #2079):** foto's en filmpjes van andere makers dan Cito/CvTE zijn versleuteld
    (`*.slot`, 156 van de 384). De vragen, schema's en diagrammen zijn open. `digitaal-slot.js` vraagt het wachtwoord en onthoudt de
    sleutel op het apparaat. JT heeft het wachtwoord; zet het nooit in deze repository, een issue of een PR. Volgorde bij opnieuw maken:
    `zetom.py` naar een map buiten de repository, dan `slot.py`, dan `versie.py`. Is er toestemming, draai dan `slot.py … --open`.

## Proef digitale interactie (#2076, #2080)

- De knoppen Breuk, Macht en Wortel plaatsen leesbare rekennotatie in het bestaande rekenvak. Een selectie wordt de teller, het grondtal of het getal onder de wortel. Controle van de berekening loopt via het bestaande correctievoorschrift.
- Een vraag met `f.leestekst: true` toont `f.bron` in een apart scrollvak. Bij papieren taalexamens geldt dit voor de bestaande tekstbronnen. Bij opeenvolgende vragen over dezelfde tekst blijft de leespositie staan.
- Een Facet-veld met `t: "klik"` laat één keuze toe. `op` bevat per woord `[id, label]`. Met `zin` voeg je tekst toe vóór ieder klikbaar woord en na het laatste woord. Voor een klikvraag op beeld geeft `beeld` het openbare lokale mediabestand (`src`) en de beschrijving (`alt`), en bevat elke optie ook de horizontale en verticale positie in procenten. Gebruik labels die ook zonder de positie op het scherm duidelijk zijn. Nakijken gebruikt de ID in `decl.RESPONSE.goed` en de bestaande antwoordregel.
- De proef gebruikt eigen vragen en een eigen afbeelding in `python3 tests/examentrainer/facet-interactie.py`. Op een machine met systeem-Chromium kun je `CHROMIUM_BIN` instellen op het uitvoerbare bestand.

## Vmbo-BB in het digitale examen

Bij BB schrijft de leerling in het opgavenboekje; er is meestal geen uitwerkbijlage. `vormen_boekje.py` (aangeroepen door `vormen_auto.py`,
alleen voor examens met `-BB-`) maakt daarom zelf invulvelden van genummerde stellingen, tabellen en zinnen met puntjes. Een teken- of
invulvraag krijgt `{"plaat": [afbeelding]}`: de leerling tekent in het plaatje uit de vraag of de bron. Handwerk staat in `vormen-hand/<vak>-bb.json`.
Extra puntenregel `f`: alle punten, min 1 per fout of leeg veld.

## Herstel NaSk na de export

- #2061 en #2062: de trainer verbergt papieren vragen met een ontbrekend correctievoorschrift of een als concept gemarkeerd antwoord. Een examen met zo'n ontbrekende vraag is niet als heel examen beschikbaar. Ook NaSk1-BB bevat op dezelfde manier gemarkeerde conceptantwoorden. Publiceer zulke vragen weer zodra een origineel correctievoorschrift is gecontroleerd. De PDF die AlleExamens onder NaSk2 1999 tijdvak 2 aanbiedt, vermeldt op het voorblad tijdvak 1.
- #2074: `plaatjes.py` zet het gedeelde rooster uit vraag 31 ook bij vraag 32. Gecontroleerd tegen pagina 4 van de [originele uitwerkbijlage 700045-2-737u](https://static.alleexamens.nl/VMBO-KB/Natuur-%20en%20scheikunde%201/2007/II/Natuur-%20en%20scheikunde%201/Natuur-%20en%20scheikunde%201%202007%20II_uitwerkbijlage.pdf). In het digitale examen verschijnt de eigen grafiek van vraag 31 bij vraag 32 zodra die is getekend.
