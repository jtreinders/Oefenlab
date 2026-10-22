# Stoffenonderzoekslab H2 — gerichte verbeteringsronde

Status: **Ter controle**. Scope H2-01 t/m H2-06 expliciet goedgekeurd in de opdracht. Branch `feature/stoffenonderzoekslab-h2-verbetering`, basis `main` **5a1e81d** (22 oktober 2026, opgehaald met `git fetch origin main`). Geen merge of publicatie; Waterlab en de andere labs zijn niet gewijzigd.

## Voorbereiding en begrenzing

`AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, beide eerdere overdrachten, alle bronmodules, bouwinstructies, dekkingsmatrix, bestaande zes testscripts en de actuele kopie onder `site/natuurkunde/stoffenonderzoekslab/` gelezen/gecontroleerd. De model- en onderzoekstests en de bestaande 226 browsertoestanden slaagden als nulmeting. De websitekopie is via lokaal HTTP geopend; de publieke hosting is niet aangepast.

Recente wijzigingen gecontroleerd: `aacf91e` (v1.1, onderzoeksbladen/opdrachten), `a686e0e` (zichtbare hoofdkeuzes), `599b647` (Plesk/MIME en laadfout), en de recente main-historie met Claude-presentaties (`994f9bb`, `d4d0ad7`) en de andere Codex-taken rond Rekenlab, Reactielab en Rekenhuis. Die recente wijzigingen vallen buiten deze implementatie. De gedeelde hoofdkeuzes, `.js`-hostingroute en bewaarde onderzoeksstatus blijven gebruikt worden.

## Resultaat per werkpunt

| Werkpunt | Uitvoering |
|---|---|
| H2-01 | Fisher–Yates-husseling met gegarandeerd afwijkende startvolgorde. Antwoordvolgorde blijft apart. Iedere stap komt éénmaal voor. Verplaatsen via muisslepen of native pijlknoppen met touch/toetsenbord. Elke beweging geeft feedback; Controleer legt de poging vast. Volgorde blijft bij opnieuw tekenen en tabwisselen bewaard. Voltooide antwoorden blijven vergrendeld. Getalinvoer accepteert komma/punt en weigert lege of ongeldige notatie; negatieve antwoorden worden fout beoordeeld. Fout, hint of Opnieuw blijft een geholpen vraag. |
| H2-02 | Drie inhoudelijk verschillende varianten per doel: **54 variantfamilies** verdeeld over Herkennen, Toepassen, Verklaren en onderzoeken. Willekeurige getallen/materialen zijn extra variatie binnen een familie. Een ronde behandelt eerst de moduledoelen en herhaalt geen variantcode. Antwoordopties worden gehusseld. Afleesvragen gebruiken nu alle drie cilinderbereiken en ook tussenliggende schaalstrepen. |
| H2-03 | Aparte registratie `progress[doel].practice` met unieke variantcodes en de laatste zelfstandige uitkomst. Twee verschillende eerste antwoorden correct zonder hint zijn nodig; een foutieve eerste poging kan niet via herkansen worden gerepareerd tot zelfstandig bewijs. De laatste zelfstandige poging moet goed zijn. Statussen: Nog niet geoefend, Aan het oefenen, Voldoende zelfstandig geoefend. De criteria en het ontbreken van toetsgarantie zijn zichtbaar. |
| H2-04 | Bestaande rekenkern gecontroleerd en behouden. De ooghoogtetekening gecorrigeerd: Te laag toont het oog onder de meniscus; Te hoog erboven. De kijklijn loopt door de werkelijke onderkant van de getekende meniscus. Leeg glas 65 g, tarra 65 g, inhoud als verschil, materiaalmassa = rho × volume. Balkvolume, 909 onderdompelposities, dichtheden, drijven/zweven/zinken en thermische uitzetting getest. Exacte berekeningen gebruiken een kleine absolute rekentolerantie; dichtheid op twee decimalen een halve honderdste; afleesvragen een halve kleinste schaalstap, expliciet genoemd in de vraag. Het gekozen plasticmodel van 1,00 g/cm³ is nadrukkelijk geen algemene kunststofeigenschap. |
| H2-05 | Alle 14 experimenten, SVG/3D, onderzoeksbladen, animaties en drie opdrachten behouden. Extra herstel voor verlies van de WebGL-context tijdens de proef: dezelfde gegevens blijven in 2D beschikbaar. Bestaande regressies en gerichte tests op 1280, 768 en 390 px, muis, toetsenbord en geëmuleerde touch. |
| H2-06 | Alle 18 uitlegonderdelen beginnen met een herkenbare situatie, naast de bestaande uitleg, begrippen, interactieve opstelling en controlevraag. Drie bestaande goedgekeurde herkenningsbeelden nu ook in Uitleg. Meetmodellen blijven SVG/3D. Link naar het bestaande Stoffenlab toegevoegd; Scheidingslab, Meetlab en Massalab behouden, zonder dubbele route. |

## Leerdoeldekking en voorbeelden

De codes hieronder zijn intern. Ze worden niet als leerlingtekst weergegeven. Elk doel heeft uitleg, controlevraag, praktische opstelling en drie verschillende oefenfamilies. De categorie wordt bij de vraag getoond; bij rekenonderwerpen is de bestaande rekengenerator Toepassen en de methode-/formulekeuze Herkennen.

| Intern doel | Herkennen | Toepassen | Verklaren en onderzoeken |
|---|---|---|---|
| 2.1.1 | Stof- versus voorwerpeigenschappen | Eigenschappen kiezen om materialen te vergelijken | Vorm veranderen zonder andere stof |
| 2.1.2 | Meerdere monsterkenmerken | Veilige onderscheidende waarneming kiezen | Onvoldoende gegevens bij wit/oplosbaar |
| 2.1.3 | Veilige keuze in vijf situaties | Handelen bij gemorste onbekende vloeistof | Ook weinig stof kan gevaarlijk zijn |
| 2.1.4 | GHS-symbool aanwijzen | Ontstekingsbronnen vermijden | Symbool vereist verdere etiketinformatie |
| 2.2.1 | Zuivere stoffen/mengsels classificeren | Suiker bij water beschrijven | Helder bewijst geen zuiverheid |
| 2.2.2 | Oplossing of suspensie | Bezinken/filtreren kiezen | Gekleurde heldere oplossing interpreteren |
| 2.2.3 | Volgorde en begrippen koppelen | Extraheren kiezen vóór filtreren | Opgelost zout blijft in filtraat |
| 2.2.4 | Functie alcohol herkennen | Geschikt oplosmiddel kiezen | Verdamping en achterblijvende geurstof |
| 2.3.1 | Betekenis van tarra-aflezing | Verschilweging met variabele massa’s | Waarom lege massa nodig is |
| 2.3.2 | Kleinste schaalstap herkennen | Aflezen op 100/200/500 mL | Meniscus en kijkfout beoordelen |
| 2.3.3 | Passende berekening met mm/cm | Balkvolume berekenen | Eén afmeting verdubbelen |
| 2.3.4 | Geschikt voorwerp voor onderdompelen | Eindstand min beginstand | Andere beginstand, hetzelfde verschil |
| 2.3.5 | mL en cm³ als gelijk volume | Massa-/volume-eenheden omrekenen | Foute omrekenrichting herkennen |
| 2.4.1 | Massa’s bij gelijk volume vergelijken | Massa uit g per cm³ toepassen | Zwaarste voorwerp is niet altijd dichtste stof |
| 2.4.2 | Gelijkblijvende dichtheid herkennen | Een blok verdelen bij gelijke temperatuur | Evenredige massa en volume interpreteren |
| 2.4.3 | Formule kiezen met kg naar g | Gegevens, formule, eenheid en dichtheid berekenen | Verwisselde massa/volume herkennen |
| 2.4.4 | Dichtheden en drijfgedrag | Vloeistofdichtheid veranderen | Groter kurkblok blijft drijven |
| 2.4.5 | Effect van verwarmen | Massa en groter volume gebruiken | Afkoelen en toenemende dichtheid voorspellen |

Concrete nieuwe vragen: een balk van **20 mm × 3 cm × 2 cm** heeft **12 cm³** volume; een blokje van **1,00 g/cm³** gaat in vloeistof van **1,20 g/cm³** drijven; bij dezelfde steen met een **10 mL hogere beginstand** stijgt ook de eindstand 10 mL, terwijl het gemeten steenvolume gelijk blijft. Bij twee witte oplosbare poeders zijn de gegevens onvoldoende voor een zekere stofnaam. De bestaande numerieke generators en zes antwoordtypen blijven beschikbaar.

## Opslag en compatibiliteit

Sleutel **`stoffenonderzoekslab_v1`**, bestaande schemaVersion **2**, bestaande `progress`, module, tab en `researchSession` blijven behouden. Per leerdoel wordt uitsluitend een `practice`-veld toegevoegd. Oude aantallen worden niet gewist of achteraf als twee verschillende vragen uitgelegd: die informatie bestond eerder niet. Leerlingen zien bij oude resultaten “Aan het oefenen” en de bewaarde aantallen. Herladen bewaart het nieuwe bewijs, onderzoeksblad, metingen en experimentinstellingen volgens v1.1.

De rondes blijven 6 vragen met grens 5 en 10 vragen met grens 8. Een geholpen correcte vraag telt voor de bestaande goede-antwoordenstatistiek, maar niet voor de zelfstandige rondescore of nieuwe variantbewijzen. Een hint is geen zelfstandige poging en verandert een eerdere zelfstandige uitkomst niet; een eerste zelfstandige fout zet de laatste uitkomst op fout. Een latere nieuwe zelfstandige correcte vraag kan die laatste uitkomst weer op goed zetten.

## Afbeeldingen en rechten

Catalogus `site/img/catalogus/afbeeldingen.json` en selectieregels in `site/afbeeldingen/bibliotheek.js` gecontroleerd. Geen catalogus-/goedkeuringswijzigingen of nieuwe gegenereerde beelden.

| Gebruikt | Plaats en beperking |
|---|---|
| `veiligheidsbril` | Veiligheidsuitleg en herkenning in het onderzoeksblad; geen volledige veiligheidsinstructie |
| `bekerglas-vergelijking` | Massauitleg en herkenning; geen exacte schaalmeting |
| `maatcilinder-vergelijking` | Volume-uitleg en herkenning; aflezen gebeurt op het dynamische SVG/3D-model |
| Bestaande drie GHS-pictogrammen | Ongewijzigd uit de bestaande bron; geen methodefiguren toegevoegd |
| Bestaande SVG en geometrische 3D-modellen | Behouden voor exacte schaal, meetwaarden, deeltjes en opstellingen |

Ontbrekende geschikte beelden voor een eventuele latere beeldronde: een eenduidige foto van een digitale weegschaal met leeg/gevuld glas (alleen herkenning), een betrouwbaar vergelijkingsoverzicht van oplossing versus suspensie, en een goedgekeurde herkenningsfoto van filter met apart residu en filtraat. De catalogus biedt voor deze specifieke uitleg geen direct bruikbare goedgekeurde combinatie. De aanwezige `leerling-veilig-ruiken` is ondanks goedkeuring volgens de catalogus onvoldoende betrouwbaar als veiligheidsinstructie en is daarom niet ingezet. Foto’s van zout/suiker geven geen veilige unieke identificatie en vervangen het onderzoek niet. Niets zelfstandig gegenereerd.

## Gewijzigde bestanden

- `bronnen/stoffenonderzoekslab/data.mjs`: 54 vraagfamilies, categorieën, situaties, husseling en rondekeuze.
- `bronnen/stoffenonderzoekslab/practice.mjs` (nieuw): invoer, tolerantie, variantbewijs en status.
- `bronnen/stoffenonderzoekslab/app.mjs`: gebruik van die regels, volgordefeedback/vergrendeling, uitlegbeelden, plastictoelichting en WebGL-contextverlies.
- `bronnen/stoffenonderzoekslab/view2d.mjs`: juiste ooghoogtepositie en kijklijn bij de meniscus.
- `bronnen/stoffenonderzoekslab/index.html`: zichtbaar criterium en één link naar Stoffenlab.
- `bronnen/stoffenonderzoekslab/build.py`: nieuwe module in bestaande `.mjs`/`.js`-bouw.
- `bronnen/stoffenonderzoekslab/BOUWEN.md` en `DEKKING.md`: testcommando’s, architectuur en gewijzigd criterium.
- `bronnen/stoffenonderzoekslab/tests/h2.mjs`, `tests/h2-browser.cjs` (nieuw): gerichte model-/bank-/voortgangs- en leerlingregressies.
- `bronnen/stoffenonderzoekslab/tests/research-browser.cjs`: één oud zelfstandig antwoord geeft nu 0 voldoende doelen in plaats van 1. De bewaarde oude teller wordt daarnaast expliciet op 1 gecontroleerd. De twee betreffende zichtbare voortgangsverwachtingen zijn aangepast omdat de functionaliteit bewust strenger is; geen bestaande controle verwijderd.
- Gegenereerde `site/natuurkunde/stoffenonderzoekslab/{app,data,practice,view2d}.{mjs,js}` en `index.html`; uitsluitend via het bestaande bouwscript.
- `overdracht/stoffenonderzoekslab.md`, dit document en screenshots/testrapporten onder `overdracht/stoffenonderzoekslab-beelden/h2/`.

De natuurkundige kern, 3D-renderer, onderzoeksmodules, gedeelde bestanden en andere labs zijn inhoudelijk ongewijzigd. Het bestaande 2D-model heeft alleen de genoemde kijkhoogtecorrectie.

## Uitgevoerde controles

| Controle | Resultaat |
|---|---|
| `node tests/model.mjs` | Geslaagd: eenheden, alle doelen/antwoordtypen, 909 onderdompelposities, dichtheid, filtratie, uitzetting |
| `node tests/research.mjs` | Geslaagd: opslagmomentopname, meetreeksen, drie onderzoeksopdrachten |
| `node tests/h2.mjs` | Geslaagd: 18 × 3 verschillende vraagfamilies/categorieën, 1000 husselingen en rondes, zelfstandig bewijs, invoer/afronding, alle omrekenrichtingen, tarra en goedgekeurde catalogusbeelden; kijkhoogte bij drie schalen en grensstanden |
| `node tests/browser.cjs` | Geslaagd: 226 schermen/vragen, 18 doelen, volledige rondes met behouden slaaggrenzen, alle experimentkeuzes, 2D/3D, 1280/390, geblokkeerde opslag en WebGL-uitval bij starten; geen runtimefouten, ontbrekende bestanden of externe verzoeken |
| `node tests/research-browser.cjs` | Geslaagd: drie opdrachten via leerlinginterface, herladen/notities/meetblad/instellingen, intact oud voortgangsrecord, beelden en beeldbankuitval, toetsenbord en touch-emulatie, 1280/768/390 zonder pagina-overloop |
| `node tests/animation.cjs` | Geslaagd: echte beweging, pauze/hervatten/opnieuw, behoud bij 2D/3D, uitleg pauzeren |
| `node tests/loading.cjs` | Geslaagd: Plesk-MIME-terugval via `.js`, 2D/3D en ontbrekende hoofdmodule/afhankelijkheid met herstelmelding |
| `node tests/h2-browser.cjs` | Geslaagd: alle zes antwoordtypen; leeg/fout/eenheid/negatief/komma/punt/hints/herkansingen/herhaling; touch, muisslepen, toetsenbord en volgordebehoud; twee verschillende zelfstandige antwoorden en daarna fout bij alle 18 doelen; opgeslagen bewijs na herladen; echte touch-emulatie op schuifregelaar; WebGL-contextverlies met behouden meting/tekst in 2D |
| `python3 tools/controleer.py` | Geslaagd: 77 HTML-bestanden, Alles in orde |
| Sitebrede `tools/browsertest.py` | Geslaagd: 62 pagina’s in orde, geen fouten. Twee bestaande waarschuwingen voor horizontale overloop bij het ongewijzigde Schakelingenlab (`practicum.html` 567 px en `schakelingenlab.html` 615 px op 390 px); deze staan al als uitzondering in AGENTS.md. Geen overloopwaarschuwing voor Stoffenonderzoekslab. |
| Bouw / syntax / `git diff --check` | Geslaagd; bron en `.mjs`-websitekopie zijn bytegelijk, `.js`-imports gegenereerd via bestaande bouw |

De `tests/`-commando’s hierboven zijn relatief aan `bronnen/stoffenonderzoekslab/`. Browsercommando’s gebruiken `BROWSER_PATH=/usr/bin/chromium` en een lokale HTTP-server op 8765. De sitebrede Pythoncontrole draait met dezelfde controles op vrije poort 8766 en geïnstalleerd Chromium: de meegeleverde Python-Playwright-runtime mist zijn eigen gedownloade browser. Alleen deze twee uitvoerinstellingen zijn in het geheugen aangepast; `tools/browsertest.py` in de repository is niet gewijzigd.

Screenshots: [beginscherm desktop](stoffenonderzoekslab-beelden/h2/01-hoofdscherm.png), [afgerond onderzoeksblad desktop](stoffenonderzoekslab-beelden/h2/01-onderzoek-desktop.png), [veiligheid met beeld](stoffenonderzoekslab-beelden/h2/02-veiligheid-desktop.png), [onderzoeksblad mobiel](stoffenonderzoekslab-beelden/h2/03-onderzoek-mobiel.png), [tank in 3D](stoffenonderzoekslab-beelden/h2/05-dichtheidstank-3d.png), [onderdompelen mobiel](stoffenonderzoekslab-beelden/h2/06-mobiel.png). De beginpagina desktop en het mobiele onderdompelblad zijn visueel bekeken; de overige schermen zijn als testartefact vastgelegd. Machineleesbare bestaande browseruitvoer: `testresultaten.json` en `resultaten.json` in dezelfde map.

Statisch gecontroleerd: bron/site-gelijkheid na bouwen; relatieve/lokale assets; geen zichtbare methodeverwijzingen of interne codes; behoud van de 14 experimenten, native controls, schaal-/meniscusgeometrie en onderzoekscyclus. Niet fysiek getest: echte iPhone, tablet, digibord, Chromebook, schermlezer of praktijksituatie met leerlingen. Touch is browseremulatie en 3D is software-WebGL. Dit is geen volledige WCAG-audit of bewijs van toetsbeheersing.
