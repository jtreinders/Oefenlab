# Overdracht NaSk Startlab

> **17-12-2026 (besluit JT):** dit lab is gesplitst en opnieuw gebouwd als korte startpagina in labstijl. Over zijn drie onderdelen: welk vak, voorwerp/stof/materiaal en zelfde of nieuwe stof (1.1.1–1.1.3). Practicum staat in *Veilig werken en practicummateriaal*, meten in *Meetinstrumenten aflezen*, onderzoeken in *Onderzoeken*. De gemengde ronde is de oefentoets `nask-start` in het Toetslab. De huidige bestanden staan in `bronnen/nask-startlab/BOUWEN.md`. **De tekst hieronder beschrijft de oude versie van oktober 2026.**

## Doel, doelgroep en versie

Eerste complete versie, 17 oktober 2026. Zelfstandig leerpad voor vmbo-KGT leerjaar 1/2 over natuurkunde en scheikunde, onderzoeken, practicumveiligheid en meten. Alle teksten, voorbeelden, vragen, vectorbeelden en modellen zijn voor deze app geschreven. Er is geen boekhoofdstuk aangeleverd; de inhoud volgt de expliciete leerdoelen en randvoorwaarden uit de bouwopdracht. De leerlinginterface noemt geen methode, uitgever of hoofdstuk.

De opdracht noemt 15 leerdoelen, maar specificeert **16 unieke ID's**: 3 + 4 + 4 + 5. Alle 16 zijn geïmplementeerd. Dit verschil mag niet worden opgelost door een doel weg te laten.

Gebouwd vanaf de actuele `origin/main` op branch `feature/nask-startlab`. De tijdens onboarding bestaande checkout was ouder; die is niet als bouwbasis gebruikt.

## Bestanden en architectuur

- `bronnen/nask-startlab/src/index.html`: toegankelijke hoofdpagina met lokale stylesheets en importmap.
- `src/css/app.css`: uitsluitend aanvullende appvormgeving; overschrijft de gedeelde ontwerpvariabelen niet.
- `src/js/learning-goals.js`: centrale leerdoelen, uitlegstappen, modules en activiteitverwijzingen.
- `src/js/data.js`: materialen, veranderingen, zintuigen, veiligheidsmiddelen, instrumenten en omrekenfactoren.
- `src/js/questions.js`: 143 vraagvarianten, rondeverdeling en antwoordcontrole met decimale komma.
- `src/js/core.js`: veilige lokale opslag, feedback, knoppen en pauzeerbare animatieklok.
- `src/js/app.js`: navigatie en levensduur van de actieve werkvorm.
- `src/js/oefenen.js`: oefenrondes, aanwijzen/koppelen/volgorde/getalinvoer, adaptieve hints en rapportage.
- `src/js/uitleg.js`: korte uitlegstappen met bijpassende beelden en directe koppeling naar activiteiten.
- `src/js/veranderlab.js`: classificeren, stof/materiaal en vijf veranderingen.
- `src/js/onderzoekslab.js`: zintuigen, nooit proeven, veilig ruiken en twee complete virtuele onderzoeken.
- `src/js/practicum.js`: twaalf materialen, toepassingen, brander en veiligheidsmodus.
- `src/js/meten.js`: zes instrumenten, beweegbare liniaal, stopwatchbediening en omrekentrainer.
- `src/js/view2d.js`: eigen SVG-vormen, schalen, stroompaden en modellen.
- `src/js/view3d.js`: procedurele Three.js-modellen, camera en objectselectie. Alleen geladen na kiezen van 3D.
- `src/js/stage.js`: gedeelde 2D/3D-omschakeling, bediening en automatische foutterugval.
- `.github/workflows/nask-startlab.yml`: eigen CI-controle voor dekking, bron/site-overeenstemming en browsergedrag.
- `build.py`, `tests/dekking.mjs`, `tests/browser.py`, `tests/kaart.py`, `BOUWEN.md`: bouw- en controlehulpmiddelen.
- `site/natuurkunde/nask-startlab/`: gebouwde kopie van `src/`, zonder runtimebouwstap.
- `site/img/nask-startlab.jpg`: eigen screenshot, 480 × 240.
- `site/onderdelen.js`: alleen nieuw onderwerp `basis` / `NaSk basis` binnen Natuurkunde en één nieuwe kaart. Bestaande kaarten blijven intact.

Geen framework, npm-runtimepakketten, serverkant, leerlingaccounts, cookies of externe verzoeken. `package.json` verklaart alleen het ES-moduleformaat voor de Node-tests en heeft geen dependencies.

## Leerdoeldekking

Elke uitlegstap, vraag en activiteit heeft een `goals`-verwijzing. De automatische test controleert de exacte lijst, geldige verwijzingen, uitleg, activiteit, minstens drie verschillende vraagvarianten, unieke vraag-ID's, getalcontrole en 500 rondeverdelingen. Uitlegstappen hebben ID `u-<leerdoel>`; vragen `<leerdoel>-<variant>`.

| Doel | Inhoud / uitlegstap | Activiteit | Vraagvarianten |
|---|---|---|---|
| 1.1.1 | Levende en niet-levende natuur / u-1.1.1 | classificeren | 7 |
| 1.1.2 | Stof en materiaal / u-1.1.2 | materialen | 6 |
| 1.1.3 | Veranderen: dezelfde stof of andere stoffen? / u-1.1.3 | veranderlab | 5 |
| 1.2.1 | Waarnemen met vijf zintuigen / u-1.2.1 | zintuigen | 5 |
| 1.2.2 | Voorzichtig ruiken / u-1.2.2 | ruiken | 3 |
| 1.2.3 | Nooit proeven / u-1.2.3 | proeven | 3 |
| 1.2.4 | Van vraag naar conclusie / u-1.2.4 | onderzoek | 4 |
| 1.3.1 | Practicummateriaal herkennen / u-1.3.1 | practicumbank | 12 |
| 1.3.2 | Het juiste gereedschap kiezen / u-1.3.2 | toepassingen | 12 |
| 1.3.3 | Veilig werken en hulp inschakelen / u-1.3.3 | veiligheid | 14 |
| 1.3.4 | Hoe werkt een gasbrander? / u-1.3.4 | brander | 6 |
| 1.4.1 | Een meetapparaat kiezen / u-1.4.1 | instrumenten | 6 |
| 1.4.2 | Analoog en digitaal / u-1.4.2 | analoog | 4 |
| 1.4.3 | Grootheid, meetwaarde en eenheid / u-1.4.3 | grootheden | 6 |
| 1.4.4 | Meetinstrumenten aflezen / u-1.4.4 | aflezen | 20 |
| 1.4.5 | Eenheden omrekenen / u-1.4.5 | omrekenen | 30 |

## Bediening en didactiek

**Oefenen · Vrij proberen · Uitleg**, in die volgorde. De eerste keer opent het lab bij Uitleg. Daarna onthoudt het de laatste werkvorm en module. Iedere module heeft een korte uitleg, eigen interactieve activiteiten en een ronde van zes vragen. Ieder doel van die module zit in de ronde. Geslaagd bij vijf zelfstandig goede antwoorden. Alles door elkaar heeft tien vragen met alle vier modules vertegenwoordigd; geslaagd bij acht zelfstandig goed. Eén gemengde ronde kan niet alle zestien doelen tegelijk bevatten; volgende rondes variëren.

De vraagvolgorde en afleestaken wisselen. De bank bevat 143 varianten. Vraagtypen: meerkeuze/classificatie/scenario, aanwijzen tussen vier voorwerpen in 2D of 3D, koppelen, sleepvolgorde met toetsenbordknoppen en getalinvoer/aflezen. Bij aanwijzen zijn genummerde vormbeschrijvingen het toegankelijke alternatief voor klikken op een model.

Een eerste poging begint zonder hint. Na één fout volgt inhoudelijke hulp; na een tweede fout concrete uitleg. De leerling geeft daarna zelf opnieuw het antwoord. Handmatig gevraagde hints, fouten en opnieuw proberen sluiten een zelfstandig punt uit. Een lege invoer kost geen punt. Afronding toont de score, zelfstandig behaalde doelen, aandachtspunten, een link naar bijpassende uitleg en de voortgang per module.

Uitleg en veilig ruiken: Vorige, Volgende, klikbare stapnummers, Speel alles af en afspelen/pauze/opnieuw. Animaties starten uitsluitend op verzoek. Stilstaande stappen blijven beschikbaar, ook met `prefers-reduced-motion`. Bij de brander en stofveranderingen zijn begin- en eindbeeld apart te kiezen.

De practicumbank toont maatcilinder, bekerglas, erlenmeyer, kookkolf, reageerbuis, knijper, borstel, rek, statief, klem, voet en brander. Bij aanwijsvragen werkt selecteren via knoppen, SVG-beeldklikken en in 3D via raycasting. De toepassingsopdracht kiest een handeling; de leerling kiest materiaal. De veiligheidsmodus heeft acht beoordeelbare situaties en zes aanklikbare veiligheidsmiddelen.

De brander vraagt een voorspelling voordat de schuifknoppen worden vrijgegeven. Gas en lucht veranderen direct het model, de grootte, de soort en de uitleg van de vlam. De geeloranje pauzevlam is niet bedoeld voor verwarmen; de stille blauwe vlam voor rustig verwarmen en de ruisende blauwe vlam voor sterk verwarmen. Gas dicht geeft geen vlam. Het model toont mengen in de schoorsteen, een gaskraan en luchtschijf, met zichtbare stroompaden en optionele transparantie. Geen echte aansteekinstructie en geen geluid.

Onderzoeken: de lijnillusie vereist een vraag en voorspelling, geeft een verplaatsbare liniaal, meet twee gelijke lijnen van 8 cm en vraagt een conclusie. De temperatuurproef laat de invloed van gewenning zien met twee virtuele handen en één bad met dezelfde temperatuur. Beide zijn simulaties; geen thuisinstructie voor warmwaterproeven.

De meettafel geeft nieuwe meetwaarden, afleesfeedback, grootheid en eenheid. De liniaal kan met slepen, een schuifknop of de uitlijnknop worden verplaatst. Analoge en digitale stopwatch gebruiken een pauzeerbare klok; dezelfde tijd kan tegelijk in cijfers en met wijzer worden getoond. De thermometer, weegschaal en maatcilinder geven nieuwe afleesopdrachten. De omrekentrainer behandelt beide richtingen van mm/cm, cm/m, m/km, g/kg en mL/L. Groepen, factoren en verschuiving van de komma maken duidelijk dat de hoeveelheid gelijk blijft.

## 2D, 3D en prestaties

Three.js r160 en OrbitControls komen uit de bestaande `site/gedeeld/three/` (MIT). Er zijn geen nieuwe gedeelde dependencies toegevoegd of bestaande gedeelde bestanden gewijzigd.

2D is de standaard en bevat alle leerstof. 3D gebruikt hetzelfde toestandsobject: dezelfde stofverandering, hetzelfde materiaal, dezelfde vlaminstellingen en dezelfde meetwaarde. Water is in beide beelden een vereenvoudigd waterdeeltjesmodel; ijs, water en waterdamp blijven water. Waterdamp is zelf onzichtbaar, wat in de interface staat.

Procedurele geometrie voor alle twaalf materialen, de maatcilinder, brander, waterfaseveranderingen, meerkeuzeobjecten en werkbank. Gewone afleesschalen en digitale displays blijven bewust in 2D. Transparant glas, contrasterende vloeistof en eenvoudige vormen. Geen gedownloade 3D-assets. Draaien en zoomen kan met de muis, knoppen en pijlen/+/-/Home op het beeld. De materiaalkeuze blijft via een lijst bereikbaar.

Een WebGL- of importfout schakelt terug naar 2D met een begrijpelijke melding. Ook contextverlies wordt afgehandeld. De camera tekent alleen op verandering; er draait geen permanente 3D-renderlus. De gezamenlijke animatieklok is begrensd op ongeveer 20 beeldupdates per seconde, pauzeert bij een verborgen browsertab en wordt opgeruimd bij wisselen van module of werkvorm. Wisselen naar 2D verwijdert het WebGL-canvas en ruimt geometrie, materialen, textures, controls en resize-observer op. Pixelratio maximaal 1,5.

### Overgenomen 3D-aanbevelingen uit de aanvullende opdracht

De aanvullende tekst gaat over herstel van andere apps. Die herstelopdracht is niet uitgevoerd; alleen de ontwerpaanbevelingen zijn toegepast op Startlab. De bestaande Formulelab-viewer is als referentie bestudeerd voor ruimtelijke geometrie, rustige verlichting en camerabediening. Er is geen vlakke SVG-textuur als 3D-model gebruikt.

| Onderdeel Startlab | Keuze | Didactische reden |
|---|---|---|
| Practicummateriaal en aanwijsvragen | 3D behouden en verbeterd | Vorm, opening, bolle bodem, steun en klem zijn vanuit meerdere richtingen herkenbaar. |
| Gasbrander | 3D behouden en verbeterd | Mengen in de schoorsteen, gas- en luchttoevoer en een transparante doorsnede verduidelijken de werking. |
| Water bevriezen, smelten en verdampen | 3D behouden | Een ruimtelijke rangschikking laat vaste, vloeibare en gasvormige toestanden van dezelfde waterdeeltjes zien. |
| Hout verbranden en ijzer roesten | Alleen 2D | Een verkleurd blok in 3D voegt geen inzicht in het ontstaan van andere stoffen toe. |
| Maatcilinder | 2D + 3D | Volume, gebogen vloeistofoppervlak en ooghoogte hebben ruimtelijke betekenis. De 2D-schaal blijft volledig beschikbaar. |
| Liniaal, stopwatch, thermometer en digitale weegschaal | Alleen 2D | Een gedraaid display of schaal maakt aflezen lastiger en voegt geen leerinhoud toe. |
| Classificeren, stof/materiaal, zintuigen, lijnillusie en temperatuurgevoel | Alleen 2D | De leerdoelen gaan over indeling, waarnemen, meten en redeneren; perspectief is hier overbodig. |

Beide modi delen exact één `.scene`-kader met stabiele afmetingen; de schakelaar en animatiebediening staan bovenin dat kader. Instellingen en simulatiestand blijven behouden. Ruimtelijke scènes hebben een rustige ondergrond, dieptewerking en zachte schaduwen. De algemene meetinstrument-3D is verwijderd; de maatcilinder heeft een eigen gebogen meniscus. Geen wijzigingen aan Reflections, het bestaande Meetlab, Druk, Titreerlab, hun gedeelde code of andere kaarten.

## Opslag en privacy

Alleen niet-persoonlijke voortgang op dit apparaat, zonder verzending:

- `nask-startlab-tab`: laatste hoofdtab.
- `nask-startlab-module`: laatste module.
- `nask-startlab-progress`: rondes, beste/laatste score, totaal en geslaagd per module.
- `nask-startlab-goals`: aantallen pogingen en zelfstandig goede antwoorden per leerdoel, plus de laatste uitkomst.

Iedere opslag- en leestoegang zit in `try/catch`. Geblokkeerde opslag blokkeert de app niet; na een ronde volgt een melding dat bewaren niet lukte. Geen namen of vrije leerlingteksten worden opgeslagen. Wissen van browsergegevens wist de voortgang. Voortgang wordt na afgeronde rondes bewaard; een onafgemaakte ronde start bij verlaten opnieuw.

## Bronnen en rechten

Teksten en opdrachten: eigen formuleringen op basis van de door JT gegeven leerdoelen. Alle SVG's en procedurele 3D-modellen: eigen werk voor deze app. De tegel komt rechtstreeks uit de app via `tests/kaart.py`. Geen afbeeldingen, boekteksten of opdrachten uit een lesmethode overgenomen. Geen externe 3D- of stockassets. Three.js: bestaande MIT-licentie in de gedeelde map. Atkinson Hyperlegible en Kalam: bestaande lokale lettertypen met SIL OFL. De veiligheidsicoontjes zijn eigen schematische onderwijsillustraties, geen vervanging voor echte gecertificeerde lokaalbebording.

## Tests en beperkingen

| Controle | Status | Resultaat |
|---|---|---|
| Leerdoeldekking en rondes | Geslaagd | Alle 16 doelen, 143 varianten; 500 rondeverdelingen; Nederlandse getalweergave behoudt kleine waarden zoals 0,0025. |
| Bron/site-overeenstemming | Geslaagd | `build.py --check`: identieke bestanden en exacte bestandslijst. |
| Algemene afsprakencontrole | Geslaagd | 70 HTML-bestanden; 32 onderdelen; geen fouten. |
| Eigen browserregressies | Geslaagd | Alle uitlegstappen en activiteiten op 1280 × 900 en 390 × 800; alle beschikbare 2D/3D-schakelaars, stabiel gedeeld kader en camerabediening. |
| Practicum, onderzoeken en meten | Geslaagd | Twaalf materiaalmodellen, twee volledige onderzoeken, ruikstappen, drie vlammen/gas dicht, acht veiligheidssituaties, zes veiligheidsmiddelen, zes instrumenten en tien omrekenrichtingen. |
| Oefenen en hulp | Geslaagd | Volledige A/B/C/D/E-rondes (34 vragen), alle vijf technische vraagtypen, aanwijzen in SVG met 3D-alternatief, score en hints; extra ronde met hulp en complete ronde zonder opslag. |
| Opslag en foutterugval | Geslaagd | Voortgang blijft na herladen; geblokkeerde localStorage en ontbrekend WebGL blijven bruikbaar. |
| Animatie | Geslaagd | Start, pauze, herstart en opnieuw afspelen na herstart; omschakelen tijdens afspelen en vertraagde 3D-import zonder dubbel beeld. |
| Netwerk en fouten | Geslaagd | Geen JavaScript-fouten, ontbrekende bestanden of externe verzoeken tijdens de appcontroles. |
| Bestaande audit- en bedieningsregressies | Geslaagd | Ongewijzigde bestaande browser- en controleregeltests slagen. |
| Hele site in browser | Geslaagd | 55 pagina’s op desktop- en telefoonbreedte; twee al bekende scrollwaarschuwingen in Schakelingenlab/practicum, geen fouten. |
| GitHub Actions | Niet gecontroleerd | Workflow toegevoegd en YAML gecontroleerd; geen claim over een externe CI-run. |
| Echte leerlingapparaten en schermlezer | Niet gecontroleerd | Geen fysieke apparaten, handmatige schermlezertest of klassikale evaluatie beschikbaar. |

Schermafbeeldingen staan in `overdracht/nask-startlab-beelden/`. De sitekaart is rechtstreeks uit de eigen 3D-werkbank gemaakt. De website is niet gepubliceerd en de branch wordt niet automatisch gemerged.

Tests zijn uitgevoerd in headless Chromium 154 op Linux met software-WebGL (SwiftShader), met Playwright 1.47.0 en Python 3.12. Dit is dezelfde Playwright-versie als CI, met een nieuwere aanwezige systeembrowser. Echte telefoons, Chromebooks, touchhardware, digiborden, schermlezers en lessen met leerlingen zijn niet getest. Toetsenbordbediening is wel programmatisch gecontroleerd. De modellen zijn onderwijsmodellen, geen nauwkeurige technische tekeningen. Er wordt geen echte veiligheidstraining of docentbegeleiding vervangen.

## Bouwen en ontwerpkeuzes behouden

Zie `bronnen/nask-startlab/BOUWEN.md`. Werk in de bronmap en bouw de sitekopie opnieuw. Voeg bij nieuwe leerdoelen de drie soorten dekking toe; laat de build niet slagen door de dekkingseisen te verlagen.

Behoud de methode-onafhankelijke leerlingtaal, alle zestien doelen, volledige 2D-toegang, lokale dependencies, lichte vormgeving, vaste Oefenlab-tabnamen en feedback met symbolen. Faseveranderingen mogen nooit als nieuwe stoffen worden getoond. Pauzevlam mag nooit als verwarmingsvlam worden aangeleerd. Veilig ruiken vereist docenttoestemming en proeven wordt nooit als veilige handeling gesimuleerd. Hints mogen niet alsnog zelfstandig goed tellen. Geen nieuw hoofdvak NaSk en geen wijzigingen aan andere labs zonder opdracht.

## Kwaliteitsronde 17 oktober 2026

Alle zestien uitlegstappen hebben nu een eigen controlevraag met inhoudelijke
feedback, herkansen en afzonderlijke lokale voortgang. Alleen een goed antwoord
telt. Dit vervangt de 143 bestaande oefenvragen niet. Zie
`nask-startlab-leerdoelenmatrix.md`; de volledige Nova MAX-bronnen ontbreken.
De nieuwe browserproef `tests/uitlegcontroles.py` controleert alle zestien vragen,
leeg/fout/goed, herladen, focus, mobiel en geblokkeerde opslag.

Hoofdactiviteiten gebruiken de opt-in component `gedeeld/hoofdkeuze.js`:
keuzekaarten tot zes opties, anders een opvallende native keuzelijst.
Secundaire instellingen behouden hun bediening. De bestaande browserproeven
kiezen nu de zichtbare kaarten, inclusief de afbeeldingskoppelingstest.

Op uitdrukkelijk verzoek is `site/img/nask-startlab.jpg` vervangen door een
AI-gegenereerde illustratie op basis van de bestaande apptegel: bekerglas,
brander en maatcilinder. Formaat 480 × 240; geen externe runtimebron. Dit is
oriëntatiebeeld voor de startpagina, geen nauwkeurige aflees- of
veiligheidsinstructie. `tests/kaart.py` schrijft screenshotkandidaten voortaan
naar work/ en overschrijft het gekozen beeld niet meer.

## Verbeteringsronde 1 — onderdeel 1.1 Een nieuw vak

Status: Ter controle; geen merge of publicatie zonder afzonderlijke toestemming.
Basis: actuele main `ca63d05`, inclusief samengevoegde PR #22 met de herstelbeelden.
Scope: uitsluitend de vier expliciet goedgekeurde werkpunten A01–A04 voor vmbo-KGT
leerjaar 1. De geplakte opdracht is als gebruikersopdracht gelezen. De leerdoelen
hieronder volgen die opdracht; de volledige NOVA Max-brontekst is niet aangeleverd.

### A01 — uitleg

De drie bestaande doelcodes, introducties, controlevragen en modelweergaven zijn
behouden. Binnen deze doelen zijn acht aanvullende uitlegblokken toegevoegd:
herkenbaar voorbeeld, begrippen, denkvraag, uitklapbare gedachtevergelijking en
rechtstreekse knop naar dezelfde bestaande activiteit. De controlevraag volgt
na deze extra uitleg. Geen nieuwe hoofdtab of concurrerende activiteitnavigatie.

- 1.1.1: levensverschijnselen; licht, geluid, elektriciteit en luchtdruk; stoffen
  en andere stoffen; dezelfde telefoon vanuit natuurkunde of biologie bekijken.
- 1.1.2: voorwerp, stof en materiaal; materialen kunnen mengsels zijn; verschillende
  onderdelen/materialen in één voorwerp; materiaalkeuze op basis van eigenschappen.
- 1.1.3: smelten, bevriezen, verdampen, roesten en verbranden; waarneming versus
  schematisch model; onzichtbare waterdamp versus zichtbare vloeibare nevel.

### A02 — exact gekoppelde afbeeldingen

| Catalogus-ID | Plaats en toepassing |
| --- | --- |
| fietsband-oppompen | Uitleg 1.1.1/luchtdruk, classificeren en toepassingsvraag over luchtdruk |
| oordopjes-en-luidspreker | Uitleg 1.1.1/geluid, classificeren en geluidsvraag |
| smartphone-bellen | Uitleg 1.1.1/onderzoeksvraag, classificeren vanuit twee vakken en twee toepassingsvragen |
| materialen-overzicht | Uitleg 1.1.2, materiaalactiviteit en drie redeneervragen |
| aggregatietoestanden-water | Uitleg 1.1.3: toestanden en model versus waarneming; niet vóór een verander-voorspelling |

Alleen expliciete IDs via `afbeelding11.js`, dat de bestaande centrale
`toonAfbeelding` gebruikt. Goedkeuringsfilter, asynchrone aanvraagbewaking en
foutterugval blijven centraal afgedwongen. Vraagfoto's hebben geen bijschrift
of antwoordverradende alt-tekst; de tekst beschrijft de situatie ook zonder foto.
Bij uitleg blijft het inhoudelijke catalogusbijschrift zichtbaar. Geen wijziging
van de catalogus of algemene afbeeldingenbank.

De waterplaat bevat een bekende dichtheidsfout bij ijs. Het begeleidende blok en
het verplichte bijschrift benoemen dat ijs minder dicht is dan vloeibaar water.
De afbeelding wordt niet voor exacte deeltjesafstanden, dichtheden of metingen
gebruikt; de oorspronkelijke goedgekeurde bytes zijn niet bewerkt.

### A03 — oefenen en beheersing

Alle 143 bestaande vraag-IDs blijven behouden. Dertien nieuwe 1.1-vragen zijn
toegevoegd: foto-/toepassingsvragen, twee koppelopdrachten en verklaringen bij
misvattingen over materialen, nieuwe stoffen, deeltjesmodellen en waterdamp.
Totaal 156 varianten; onderdeel 1.1 heeft 31 vragen (12/10/9 per leerdoel).
De eerste fout geeft een gerichte denkaanwijzing; verdere hulp en zelfstandige
punten volgen de bestaande werkwijze. Verklarende veranderbeelden verschijnen
bij deze vragen pas na het goede antwoord.

Een A-ronde bevat precies twee vragen per leerdoel. De bestaande grens van vijf
zelfstandig goede antwoorden blijft de rondescore bepalen; dit is geen claim dat
alle doelen worden beheerst. Het resultaat toont afzonderlijk 0/2, 1/2 of 2/2 per
doel, met uitlegknoppen en oefenadvies. Ook bij 5/6 blijft het onvolledig behaalde
doel zichtbaar. De modulekaart noemt daarom 'Rondescore behaald'. Opslagsleutels
en structuren van progress/goals/explanation-checks blijven intact. Eerdere scores
worden niet gewist, omgerekend of als nieuwe beheersing geregistreerd.

### A04 — drie bestaande activiteiten

- Welke natuur onderzoek je?: tien precieze onderzoekssituaties, foto's zonder
  vaklabel en inhoudelijke verklaring na de keuze. Dezelfde telefoon kan een
  biologie- of natuurkundevraag ondersteunen. De volledige vraag staat ook buiten
  de keuzelijst, zodat afgekorte opties op mobiel geen informatie wegnemen.
- Van stof naar voorwerp: zes toepassingen/onderdelen en zes materiaalkeuzes.
  Meerdere verdedigbare materialen worden geaccepteerd met eigenschappen als
  reden. Bodem/handvat en draadkern/isolatie worden afzonderlijk behandeld.
  Het SVG-bijschrift benoemt de keuze voor het onderdeel, niet de hele pan.
- NaSk-veranderlab: vijf veranderingen, begin/eindbeeld, afspelen/pauze/herstart
  en bestaande water-2D/3D blijven behouden. Eerst een voorspelling, daarna pas
  het verklarende beeld en de bediening. Wisselen van verandering vraagt opnieuw
  een voorspelling. De modellen blijven uitdrukkelijk schematisch.

### Bestanden en regressieafbakening

Primair gewijzigd in `bronnen/nask-startlab/src/`: uitleg, oefenen, vragenbank,
module-A-activiteit, aanvullende opmaak, activiteitnamen en het onderdeelbijschrift
in de bestaande product-SVG. Nieuwe modules: `nieuw-vak.js` (lesblokken, situaties,
materiaalkeuzes en doelrapportage) en `afbeelding11.js` (beperkte weergaveadapter).
De sitekopie is uitsluitend met de bestaande build opnieuw gegenereerd.

De 16 leerdoeldefinities en alle vragen van B/C/D zijn met main vergeleken en
inhoudelijk exact gelijk (vaste toevalsbron voor dezelfde willekeurige opties).
Onderzoekslab, practicum, meten, stage, view3d, data, uitlegcontrolevragen en alle
referentielabs zijn ongewijzigd. De afbeeldingenbank en gedeelde hoofdkeuze zijn
ongewijzigd. Alleen de bestaande hoofdkeuzekaarten krijgen duidelijkere namen
voor de drie A-activiteiten.

Nieuwe tests `tests/nieuw-vak.mjs` en `tests/nieuw-vak-browser.py` draaien mee via
de bestaande dekking- en browseringangen, dus ook in de bestaande CI. De eerdere
veranderlab-tests doen nu eerst de vereiste voorspelling; geen bestaande controle
op de vijf veranderingen, camera, animatie of andere onderdelen is verwijderd.
Screenshots staan in `overdracht/nask-startlab-beelden/ronde1/` (desktop/mobiel).

### Testresultaten ronde 1

- Bouw, bron/site-overeenstemming en leerdoeldekking: geslaagd. Alle 16 doelen,
  156 vragen en de bestaande 500 rondeverdelingen; aanvullend 500 A-rondes met
  exact twee vragen per doel. Geen dekkingseis verlaagd.
- Bestaande Startlab-browserregressies: geslaagd voor alle uitleg/activiteiten,
  vijf veranderingen, animatie/camera, 2D/3D, twee onderzoeken, practicum, meten,
  34 oefenvragen, hints, herladen, geblokkeerde opslag en WebGL-terugval.
- Nieuwe browserregressies: geslaagd op 1280 en 390 px. Vijf foto's daadwerkelijk
  in uitleg geladen en na scrollen gedecodeerd; iedere nieuwe fotovraag getest.
  Geen antwoordverradende bijschriften/alt-teksten. Telefoonvraag vanuit twee vakken,
  materiaalalternatieven, voorspelling vóór uitkomst, 2D/3D en 5/6 met apart doeladvies
  gecontroleerd. Bestaande opslag blijft na herladen behouden.
- Ontbrekende foto's, catalogusstatus controle_nodig en geblokkeerde opslag:
  activiteiten blijven bruikbaar; niet-goedgekeurde beelden blijven verborgen.
- Alle zestien bestaande uitlegcontrolevragen: leeg/fout/goed, herkansen, opslag,
  mobiel en zichtbare toetsenbordfocus geslaagd.
- Centrale catalogus- en selectietests: 108 records/beelden, geslaagd; atoomgrenzen
  en herstelhashes ongewijzigd.
- Algemene afsprakencontrole: 72 HTML-bestanden in orde.
- Algemene browsertest: 57 pagina's op desktop/mobiel in orde. Alleen de twee
  bekende scrollwaarschuwingen voor Schakelingenlab/practicum (615/567 px op 390 px).
- `git diff --check`: geslaagd. Twaalf definitieve screenshots vastgelegd
  en opgenomen bij de overdracht; representatieve desktop- en mobiele voorbeelden
  zijn opnieuw bekeken na het corrigeren van het onderdeelbijschrift.

Getest met aanwezige systeem-Chromium en Playwright in de ingerichte testomgeving.
Geen fysieke leerlingapparaten, schermlezer of klassikale proef beschikbaar. Geen
claim op volledige methodevalidatie zonder de ontbrekende NOVA Max-bron. Geen
wijziging aan de bekende inhoudelijke fout in de goedgekeurde waterplaat. Het
catalogusveld gebruikt_in is niet aangepast: de afbeeldingenbank valt buiten deze
opdracht; de tabel hierboven beschrijft de daadwerkelijk aangebrachte koppelingen.
Niets samengevoegd of gepubliceerd.


## Ronde 2 — Onderzoeken 1.2 (18 oktober 2026, ter controle)

Goedgekeurde scope B01–B06, uitgevoerd op `feature/nask-startlab-12-onderzoeken`
vanaf actuele main `113a38c66f67db538bd690574c5f7a87e7c44150`. A01–A04 is via
PR #24 al samengevoegd; geen afzonderlijke samenvoegvolgorde of rebase nodig
zolang main niet verder verandert. De opdracht en de ontwikkelafspraken verlenen
geen toestemming voor samenvoegen of publiceren: daarvoor blijft apart akkoord nodig.

- **B01:** acht uitlegblokken voor de vier bestaande doelen. Vijf zintuigen,
  waarneming/conclusie, grenzen aan gevoel, instrumentgebruik, toestemming en
  geschiktheid, nooit proeven, zes onderzoeksstappen en conclusies uit gegevens.
- **B02:** dezelfde lijnillusie, nu met horizontaal en verticaal verschuifbare
  liniaal, ook via toetsenbord. Nul ligt binnen de rand. 35 SVG-eenheden/cm,
  280 eenheden/lijn en 0,1-cm-streepjes. Leerling voert beide waarden zelf in.
  Uitlijning en gekozen rij worden gecontroleerd, tolerantie ±0,15 cm per lijn.
  Het juiste getal verschijnt pas na twee vastgelegde eigen metingen én een
  correcte conclusie. Resultaten en voorspelling worden vergeleken.
- **B03:** onderzoeksvraag vóór voorspelling; voorspelling vergrendeld vóór de
  virtuele handbewegingen. Handen apart of samen verplaatsen, thermometer lezen,
  eigen meetwaarde vastleggen, tabel en conclusie. Een andere watertemperatuur
  start een nieuwe proef en wist verouderde gegevens. Gevoel en meting blijven
  bij alle instellingen van 22–28 °C consistent. Modelbeperking en waarschuwing
  tegen zelfstandig experimenteren met heet water blijven zichtbaar.
- **B04:** bestaande ruikanimatie en bediening behouden. Vier ruiksituaties en
  vier nooit-proevenscenario's met veilige keuze en uitleg. Onbekende potjes
  blijven dicht; wuiven maakt schadelijke damp niet veilig.
- **B05:** achttien nieuwe vraagvarianten, totaal 174 (B: 33). Doelen 1.2.1 t/m
  1.2.4 hebben nu respectievelijk 10, 6, 6 en 11 vragen. Herkennen, toepassen,
  koppelen, volgorde, getalinvoer en onderzoeksgegevens interpreteren. B behoudt
  zes vragen/ronde en vijf zelfstandige punten als scoregrens. Rondescore en
  zelfstandig bewijs staan apart. Nieuwe sleutel `research-evidence-v1` onder
  de bestaande appprefix bewaart unieke zelfstandig goede vraag-ID's per doel.
  Minimaal twee verschillende vragen en een zelfstandig goede laatste poging
  zijn nodig voor voldoende oefenbewijs. Hulp telt niet als zelfstandig. Oude
  scores/opsleutels worden behouden; oude doelstatistiek wordt niet als nieuw
  bewijs geïnterpreteerd. Ook gemengde rondes rapporteren het B-bewijs expliciet.
- **B06:** centrale API, expliciete IDs en bijschriften met de gebruiksgrenzen.
  Geen nieuwe afbeelding gemaakt en geen meetvisualisatie door een foto vervangen.

### Aanvullende beeldgoedkeuring tijdens deze opdracht

De eigenaar verduidelijkte: alle foto's zijn goedgekeurd. Op de expliciete vraag
of ook `leerling-veilig-ruiken` als kritisch te beoordelen situatie moest worden
gebruikt, antwoordde de eigenaar: **“Ja, als kritisch te beoordelen situatie.”**
De eerdere uitsluiting is daarmee voor dit beperkte doel vervangen. Alleen dit
relevante catalogusrecord is aangepast: status goedgekeurd, met vastgelegde
gebruikersgoedkeuring en verplichte kritische beschrijving/bijschrift. De foto
is geen veilig voorbeeld en wordt uitsluitend in de vierde ruiksituatie getoond.
Alle overige 107 catalogusrecords en de centrale selectielogica zijn behouden.

| Afbeeldings-ID | Gebruik en beperking |
|---|---|
| `leerling-natuurkundig-onderzoek` | Introductie/onderzoeksstappen; herkenning, geen afleestaak |
| `leerling-labjas-veiligheidsbril` | Persoonlijke bescherming herkennen; geen toestemming om te ruiken |
| `practicumwerkplek-veilig` | Practicumomgeving; geen volledige veiligheids- of uitvoeringsinstructie |
| `leerling-veilig-ruiken` | Aanvullend goedgekeurde kritische beoordeling van de te kleine afstand |

### Bestanden en controle

Nieuwe bronmodules: `onderzoek-model.js`, `onderzoek-lessen.js`,
`onderzoek-proeven.js`, `onderzoek-situaties.js` en `onderzoek-vragen.js`.
`onderzoekslab.js` koppelt ze aan de bestaande activiteitkaarten. Kleine,
noodzakelijke B-integraties in `uitleg.js`, `oefenen.js`, `questions.js`,
`learning-goals.js`, `data.js`, `view2d.js`, `app.js` en `css/app.css`.
Bron en `site/natuurkunde/nask-startlab/` zijn met de bestaande build gelijk.
Nieuwe tests `onderzoeken.mjs` en `onderzoeken-browser.py` draaien mee vanuit
de bestaande dekking- en browseringangen. De enige wijziging buiten Startlab,
naast overdracht, is het expliciet aanvullend goedgekeurde catalogusrecord.

Alle A/C/D-leerdoelen, vraagobjecten en rondeverdelingen zijn bij vaste toevalsbron
exact met de basis vergeleken. Nieuw-vak-, practicum-, meten-, stage-, 3D- en
veranderlabmodules en de referentielabs zijn niet gewijzigd.

Zie [testresultaten en beperkingen](nask-startlab-12-tests.md) en
[18 screenshots op desktop, tablet en telefoon](nask-startlab-beelden/ronde2/LEESMIJ.md).
De automatische controles en browserroutes slagen; geen claim op volledige
methodevalidatie zonder de ontbrekende NOVA Max-bron, fysieke apparaten,
schermlezer of klassikale proef. Werkpunten B01–B06: **Ter controle**.
Niet automatisch samenvoegen of publiceren. Onderdeel 1.3 is niet uitgebreid.
## Ronde 3 — Practicum 1.3: C01–C07 ter controle

De verbeteringen aan 1.1 en 1.2 zijn samengevoegd via PR #24 en #25. Voor deze
ronde is begonnen op main `94dda49` en aangesloten op de intussen samengevoegde
PR #26, main `b8015177bc587900c8f7c674b0181fe54b0c610c`.

C01–C07 zijn uitgevoerd op `feature/nask-startlab-13-practicum`: uitgebreidere
uitleg van alle vier doelen, verkennen versus naamloos testen, correcte 2D/3D-
objectselectie, dertien materiaaltoepassingen en een kleine combinatieopdracht,
elf veiligheidssituaties en zes incidentvoorzieningen, een vijfstaps branderpad,
47 nieuwe vragen en bewijs per doel uit verschillende zelfstandige opdrachten.
De bestaande modellen, gas/luchtregelingen, animaties en doorsnede blijven werken.
De centrale catalogus, goedkeuringen en algemene beeldselectie zijn ongewijzigd.

PR #26 bleek alleen twee sitebestanden te wijzigen. De bestaande A/B-
uitlegtekeningen en routering zijn daarom exact naar de overeenkomstige bron
gekopieerd; de nieuwe C-functies zijn daarop gebouwd. Dit voorkomt dat een
bouwstap de nieuwste main-tekeningen verwijdert. De inhoud van die tekeningen
is niet aangepast. A/B/D-vraagobjecten en rondeverdelingen zijn bij vaste
randombron vergeleken; beschermde modules en doeldefinities zijn behouden.

Zie [volledige overdracht, beeldinventaris en tests](nask-startlab-13-practicum.md)
en [18 desktop- en telefoonscreenshots](nask-startlab-beelden/ronde3/LEESMIJ.md).
Alle bestaande vraag-ID's blijven aanwezig (221 varianten, waarvan 91 voor C).
Voor voldoende C-oefenbewijs zijn twee verschillende zelfstandig goede vragen
uit twee opdrachtsoorten en een zelfstandig goede laatste poging nodig.
Oude voortgang blijft behouden en wordt niet stilzwijgend nieuw bewijs.

**Status C01–C07: Ter controle. Niet automatisch samenvoegen of publiceren.**
Deze ronde geeft geen toestemming om 1.4 Meten te wijzigen.
## Eerste herstelfase — lopende oefenronde (27 oktober 2026)

Uitvoering van PR 1 uit het verbeterplan van PR #257, op expliciete opdracht.
Begonnen vanaf main `23a1aae`; tussentijdse main `43611ff` wijzigt uitsluitend
Krachten samenstellen. Alle open PR-bestandslijsten gecontroleerd vóór de
wijziging en opnieuw vóór oplevering: geen Startlab-overlap.

`app.js` bewaart een snapshot per oefenmodule A–E in sessiegeheugen. Terugkeer
naar Oefenen herstelt de laatst gebruikte oefenmodule (ook E); bij de eerste
keer blijft de huidige module gekozen. Een klik op de actieve tab/module doet
niets. `oefenen.js` herstelt concrete vragen en optievolgorde, vraagindex,
gedeeltelijke getalinvoer (ook `1,`), keuzes, koppelingen en volgordes, pogingen,
hulp, feedback en reeds verwerkte antwoorden. Het uitslagpaneel wordt hersteld
zonder scores of B/C-bewijs opnieuw op te slaan. Nieuwe ronde blijft de bewuste
reset. Viewers worden opgeruimd en opnieuw opgebouwd; geen verborgen actieve
viewers. De uitvoer is met de bestaande build gegenereerd.

Uitleg blijft de startwerkvorm. Vragen, leerdoelen, cesuur, opslagsleutels en
bestaande les-/simulatie-/practicuminhoud zijn behouden. Deze kleine fase bewaart
nog geen uitlegstappen of vrije activiteiten; die volgen in PR 2a–2d uit het
plan. Een onafgemaakte ronde overleeft geen herladen of verlaten van de pagina.
Bestaande afgeronde opslag blijft intact. Geen andere labs of gedeelde navigatie
gewijzigd.

Nieuwe regressie `tests/behoud-browser.py` draait mee via `tests/browser.py`:
heen-en-weer via echte tabs/modules A–E en toetsenbord, gedeeltelijke invoer,
alle vijf vraagtypen, exacte snapshots, geholpen antwoord blijft geholpen,
afgeronde B/C/E-rapporten zonder dubbele opslag en Nieuwe ronde. Desktop 1280
én mobiel 390 px, met beschikbare en geblokkeerde localStorage. Bestaande tests
voor een bewust nieuwe ronde gebruiken nu de knop Nieuwe ronde bij een eerder
afgeronde module in plaats van een impliciete reset door navigatie.

Validatie: build, bron/site-check, dekking (16 doelen, 221 vragen, 500 rondes),
algemene afsprakencontrole en alle zestien uitlegcontroles geslaagd.
Definitieve browserresultaten en representatieve beelden: zie de zelfstandige
PR. Getest met systeem-Chromium en Playwright; geen fysieke iPhone/Safari,
schermlezer of klassikale acceptatie. Geen volledige WCAG-claim.

Advies: GO voor deze afgebakende oefenfase zodra de genoemde regressies groen
zijn; NO-GO voor de claim dat alle werkvormen al volledig behouden blijven.
Niet automatisch mergen of publiceren.

Definitieve uitkomst: de volledige `tests/browser.py` inclusief A/B/C en nieuwe
herstelregressies is geslaagd. Ook `tests/uitlegcontroles.py --url
http://127.0.0.1:8770` slaagt. Geen JS-fouten, ontbrekende runtimebestanden of
externe verzoeken in de bestaande suite. Beelden na herstel met gedeeltelijke
invoer en hint: [mobiel](nask-startlab-beelden/behoud-fase1/390.png) en
[desktop](nask-startlab-beelden/behoud-fase1/1280.png), visueel gecontroleerd.
**GO voor PR 1**, met de bovengenoemde vervolgscope en apparaatbeperkingen.
