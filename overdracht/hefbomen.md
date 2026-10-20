# Hefbomen en katrollen en aanvullingen krachtenapps

## Doelgroep, versie en bestanden
Natuurkunde/NaSk1, leerjaar 4 vmbo-GT/TL, Nova H14.1–14.3. Versie 1 van 16 oktober 2026. Bestanden: `site/natuurkunde/hefbomen-katrollen.html`, `site/natuurkunde/krachten/krachten-tekenen.html`, `site/natuurkunde/krachten/krachten-samenstellen.html`.

## Keuzes, status en later
De gebruiker vroeg leerdoelen H14 uit het aangeleverde boek naast de bestaande krachtenapps te leggen en ontbrekende onderdelen aan te vullen, met een nieuwe app over hefbomen/katrollen. Bestaande sitevormgeving behouden, alleen gewijzigde pagina's leveren. Zes onderwerpen, 28 oefenvarianten, armconstructie met digitale geodriehoek, momenten, evenwicht, werktuigen, balkmassa en katrollen gebouwd; gerichte correcties in twee bestaande apps. Druk werd vervolgens apart gebouwd en zit nu eveneens in dit pakket. De oude opmerking hieronder dat druk een vervolgstap is, beschrijft de situatie vóór de druklevering.

Negen testgroepen voor de nieuwe app geslaagd; de oude apps alleen syntax en gerichte wijzigingen gecontroleerd, niet volledig opnieuw functioneel getest. Echte browser-/touch-/schermlezercontrole en integratie van kaarten blijven open. Geen vrije takeltekening vanaf een leeg vlak; de leerling werkt met gegeven opstellingen. Kantelen geeft begindraairichting weer, geen volledige rotatiedynamica. Katrollen zijn ideaal zonder massa/wrijving; g=10 N/kg. Alle details, bronnen, tests en beperkingen volgen hieronder integraal.

## Bronnen en licenties
Gebruikersbestand Nova Nask1 4TL, H14; geen boekafbeeldingen overgenomen. Eigen SVG-tekeningen; oorspronkelijke krachtenapps door gebruiker aangeleverd. Voor oorspronkelijk werk en uitbreidingen is geen afzonderlijke open-sourcelicentie vastgesteld. Gedeelde fonts/stijl behouden hun bestaande rechten.

## Tegels
| Vak | Onderwerp | Titel | Soort | Leerlingtekst |
|---|---|---|---|---|
| Natuurkunde | Krachten / Werktuigen | Hefbomen en katrollen | Oefenen | Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen. |
| Natuurkunde | Krachten | Krachten tekenen | Oefenen | Oefen met het tekenen van krachten en herken waar ze aangrijpen. |
| Natuurkunde | Krachten | Krachten samenstellen | Oefenen | Onderzoek de resulterende kracht en oefen met krachten samenstellen en ontbinden. |

De twee laatste kaartteksten zijn integratievoorstellen, geen gewijzigde startpagina. Bestaande kaartidentiteiten en routes behouden.

## Overdracht en behoud
Deze overdracht is samengesteld op 16 oktober 2026 voor repository `jtreinders/Oefenlab`. De hieronder genoemde sitebestanden zijn de complete laatste chatlevering, ongewijzigd gekopieerd. De live site en repository zijn niet als bron voor deze export gebruikt. Geen nieuwe appfuncties of reparaties zijn uitgevoerd. Alle gedeelde stijlen, lettertypen en terugknoppen moeten uit de bestaande repository blijven komen. De eigen appbronnen en oorspronkelijke overdracht zijn meegeleverd. SHA256SUMS.txt maakt controle op ongewijzigde bestanden mogelijk.

De volledige oorspronkelijke wijzigingenlijst volgt hieronder integraal en is onderdeel van deze overdracht. Oudere secties beschrijven eerdere uitbreidingen; de nieuwste sectie is leidend. De daarin beschreven tests zijn historische uitgevoerde controles, geen nieuw uitgevoerde browsercontrole tijdens het verpakken.

---

## Integrale oorspronkelijke overdracht

# Hefbomen en katrollen — versie 1

## Oplevering voor Claude

Deze uitbreiding hoort bij de bestaande statische Oefenlab-site. De zip bevat uitsluitend drie nieuwe/gewijzigde HTML-bestanden en deze overdracht als `WIJZIGINGEN.md`. Geen installatie, externe bibliotheken of bouwstap op de server nodig.

Plaats de bestanden op de hieronder genoemde locaties. De aangeleverde krachtenapps stonden in een map `krachten/`; binnen de volledige site is dat `natuurkunde/krachten/`. Die bestaande sitepaden zijn aangehouden. Eventuele kleine doorverwijsbestanden rechtstreeks onder `natuurkunde/` blijven ongewijzigd.

Verkeerslab staat geparkeerd en is niet aangepast. H14.4 Druk wordt een afzonderlijke vervolgstap en is niet opgenomen.

## Per bestand

### Nieuw: `natuurkunde/hefbomen-katrollen.html`

Eén HTML-bestand met eigen inline CSS, JavaScript en SVG-tekeningen. Gebruikt `../gedeeld/oefenlab.css` en `../terug.js`, met `body data-vak="natuurkunde"`.

Zes onderwerpen, elk met de tabs Oefenen, Vrij proberen en Uitleg:

1. **Draaipunt en arm:** werklijn, loodrechte arm, schuine krachten en een kracht waarvan de werklijn door D gaat. Leerlingen kunnen zelf een arm tekenen met twee aanwijzingen of met coördinatenvelden. Een verplaatsbare en draaibare digitale geodriehoek heeft een maatverdeling in meters van het model.
2. **Moment en draairichting:** M = F · l; onbekende kracht of arm; linksom en rechtsom; vrij variëren van kracht, aangrijpingspunt en richting.
3. **Hefboom in evenwicht:** momenten linksom en rechtsom, onbekende kracht/arm, ongelijke krachten in evenwicht. Extra brugopgave: twee tegengestelde krachten met somkracht nul kunnen toch samen een draaiend effect hebben.
4. **Werktuigen herkennen:** schematische tekeningen van flessenopener, steeksleutel, snoeischaar en notenkraker; enkele versus dubbele hefboom. Een dubbele hefboom bestaat uit twee verbonden hefbomen, niet simpelweg uit twee armen.
5. **De balk weegt mee:** zwaartepunt van een gelijkmatige rechte balk, Fz = m · g, draaipunt onder of naast Z, moment van de balkmassa en rekenen met drie krachten.
6. **Katrollen en takels:** vaste katrol, losse katrol, één vaste + één losse en twee vaste + twee losse. Doorlopende touwvoering, gekoppelde beweging van touw en last, markering van dragende touwdelen, krachtwinst en afstandsverhouding.

De app bevat **28 oefenvarianten**: vier per onderwerp 1–5 en acht voor katrollen. Ze komen in een vaste cyclus terug; bij momentopgaven variëren daarnaast getallen. Dit is geen onbeperkte bank met steeds nieuwe contexten.

Met hulp toont een passende aanwijzing; Zelfstandig verbergt die. Een hint, fout antwoord of bekeken uitwerking telt niet als zelfstandig goed. Afronding telt maximaal eenmaal per opgave. De leerling kan altijd verdergaan.

De uitleg loopt in vier stappen per onderwerp. Automatisch afspelen, pauzeren, handmatig verdergaan en opnieuw beginnen zijn mogelijk. De tekst en markeringen in de tekening veranderen per stap. Dit is visuele uitleg met tekst, geen gesproken audio. Daarnaast zijn er afzonderlijke bewegingsanimaties voor kantelen en hijsen.

### Gewijzigd: `natuurkunde/krachten/krachten-tekenen.html`

Gebaseerd op de door de gebruiker aangeleverde versie:

- De algemene uitspraak dat het zwaartepunt altijd in het midden ligt, is gecorrigeerd. Voor een rechte balk met gelijkmatige massaverdeling geldt dat wel.
- De plek van de resulterende normaalkracht is expliciet een vereenvoudiging voor de gebruikte symmetrische situaties.
- Een korte aansluiting naar werklijnen en momenten is toegevoegd, met een link naar de nieuwe app. De constructie van de arm wordt in de nieuwe app geoefend; er is geen tweede armconstructietool in de oude app ingebouwd.
- Externe Google Fonts vervangen door de gedeelde lokale stylesheet.
- Donkere stijlen verwijderd; hoofdvariabelen aangesloten op de gedeelde lichte sitekleuren en lettertypen. Diagramkleuren blijven onderscheidbaar.
- Meta description, vakkenmerk en gedeelde teruglink toegevoegd. Bestaande oefeningen en bediening zijn behouden.

### Gewijzigd: `natuurkunde/krachten/krachten-samenstellen.html`

Gebaseerd op de door de gebruiker aangeleverde versie:

- Bij krachten op één lijn is het onderscheid tussen somkracht nul en draaievenwicht toegevoegd, met verwijzing naar het vrij onderzoek in de nieuwe app.
- Bij de kop-staartmethode wordt verduidelijkt dat het verschuiven van een kopie een vectorconstructie is. In een echte situatie kan het verplaatsen van een aangrijpingspunt het moment veranderen.
- Dezelfde integratie met lokale lettertypen, gedeelde lichte stijl, vakkenmerk, meta description en teruglink als hierboven.
- Bestaande oefeningen voor tekenen, rekenen, samenstellen en ontbinden blijven aanwezig.

## Leerdoelen en herkomst

Bron: de door de gebruiker aangeleverde *Nova Nask 1, 4 vmbo-GT, deel B*. De leerdoelen staan op boekpagina 72, 88 en 100; het overzicht op 128–129. De PDF-paginanummers liggen twee hoger.

| Leerdoelen | Verwerking |
|---|---|
| 14.1.1–14.1.2 | Uitleg moment en arm, armconstructie, rekenen met M/F/l, vrij variëren |
| 14.1.3–14.1.4 | Evenwicht voorspellen, onbekende kracht en arm, vergelijking van momenten |
| 14.1.5 | Vier werktuigen herkennen als enkele/dubbele hefboom |
| 14.2.1–14.2.2 | Uitleg zwaartepunt, plaats Z bij de modelbalk bepalen |
| 14.2.3 | Verklaren waarom het moment van Fz wel/niet meetelt |
| 14.2.4 | Berekening van evenwicht inclusief balkmassa |
| 14.3.1–14.3.2 | Vaste/losse katrol en vier getekende opstellingen met bewegende onderdelen |
| 14.3.3–14.3.4 | Dragende touwdelen, krachtwinst, touwlengte, hijsafstand en onbekende lastkracht |
| 14.4.1–14.4.5 | Niet opgenomen: Druk wordt een aparte app |

Op boekpagina 88 is het tweede leerdoel foutief opnieuw 14.2.1 genoemd. De taxonomietabel daaronder geeft 14.2.2; die nummering is hier gebruikt.

De leerdoelen zijn in uitleg, oefeningen of vrij onderzoek verwerkt. Een leerling tekent nog niet zelf een volledige takel vanaf een leeg vlak. De app is een ondersteuning van het leerdoel uitleggen met een tekening, geen automatische beoordeling van zo’n vrije ontwerptekening. Er zijn geen boekafbeeldingen gekopieerd; alle apptekeningen zijn eigen SVG-schematiseringen.

## Belangrijke modelkeuzes

- Lengte in meter, kracht in newton, moment in N·m, g = 10 N/kg.
- De arm wordt geometrisch bepaald als loodrechte afstand van D tot de werklijn. Bij de armopgaven wordt ook de getekende constructie gecontroleerd, met een tolerantie van 0,07 m voor de eindpunten in het model.
- De modelbalk is 3 m lang, recht, overal even dik en van hetzelfde materiaal. Z ligt op 1,5 m vanaf links. De steunkracht door D heeft geen moment om D.
- De kantelanimatie toont de richting van het beginmoment. Hoeksnelheid en rotatiedynamica worden niet fysisch doorgerekend. De getoonde momenten horen bij de horizontale beginstand, zoals expliciet vermeld bij de tekening.
- Voor katrollen worden wrijving en de massa van touw en katrollen verwaarloosd. De beschreven krachten gelden bij langzaam hijsen met constante snelheid, niet tijdens de aanloop.
- In hetzelfde ideale touw is de spanning gelijk. Voor n verticale dragende delen geldt Ftrek = Flast/n en stouw = n·h.
- Het aantal katrollen is geen algemene vervanging voor het aantal dragende touwdelen. De losse katrol en de takel met één extra vaste omloopkatrol hebben allebei n = 2. De vergelijking daarvan is onderdeel van de oefeningen.
- De geodriehoek gebruikt modelmeters, niet fysieke schermcentimeters. De schermgrootte heeft daardoor geen invloed op de berekende afstand.

## Bediening en privacy

- Geodriehoek: slepen; pijltjes verplaatsen; A/D draaien; daarnaast een schuifregelaar voor de hoek.
- Arm: twee plaatsen aanwijzen of eindpuntcoördinaten invoeren; D is bij de coördinateninvoer automatisch het beginpunt.
- Sliders, keuzelijsten en knoppen zijn met toetsen te bedienen. Tabs ondersteunen links/rechts, Home en End.
- Bij de voorkeur voor minder beweging worden de bewegingsanimaties direct op hun eindstand gezet. De uitleg kan nog steeds stap voor stap worden gelezen.
- Op smalle schermen kan de tekening binnen een apart, focusbaar vlak horizontaal worden verschoven zodat de schaal en labels leesbaar blijven. De pagina zelf gebruikt een enkele kolom.
- Alleen aantallen afgeronde en zelfstandig goede oefeningen worden lokaal bewaard onder `hefbomen_progress`, met try/catch. Geen accounts, leerlingnamen of serveropslag. Verwijdering van browseropslag wist deze voortgang.

## Controles

Negen geautomatiseerde testgroepen op de nieuwe HTML, met jsdom en een gecontroleerde klok, zijn geslaagd:

1. Loodrechte afstand, projectie op de werklijn, momenten en tekens.
2. Evenwicht inclusief balkmassa en het krachtenkoppel met somkracht nul.
3. Referentie-uitkomsten van katrollen en behoud van kracht × afstand.
4. Alle 28 oefenvarianten: antwoorden, armconstructies en eenmaal tellen van scores.
5. Afwijzen van onjuiste armconstructies; hints en uitwerkingen leveren geen zelfstandige score.
6. Tonen/verbergen van de SVG-geodriehoek, verplaatsen met toetsen en draaien.
7. Beweging voor de vier katrolopstellingen, pauzeren/hervatten en afbreken bij onderwerpwissel.
8. Verminderde beweging en functioneren met geblokkeerde localStorage.
9. Herstellen van voortgang met opnieuw ingelezen opslag en vier uitlegstappen voor ieder onderwerp.

JavaScript-syntaxcontrole voor alle drie de HTML-bestanden is geslaagd. De bronbestanden bevatten geen externe fontverwijzingen of donkere mediastijlen meer. Representatieve SVG-tekeningen zijn apart gerenderd en visueel gecontroleerd: schuine arm, balkmassa, vierdragende takel, losse katrol, snoeischaar en krachtenkoppel.

**Nog niet uitgevoerd:** echte browsercontrole van de volledige pagina’s, touch-sleepbediening, vloeiendheid, schermlezeruitvoer, netwerklijst en weergave op 390/1280/1920 px. De beschikbare omgeving biedt hiervoor geen toegestane browsercontrole. De twee bestaande apps zijn op syntax en de gerichte wijzigingen gecontroleerd, niet volledig opnieuw functioneel getest. Controleer deze punten voor publicatie.

## Integratievoorstel voor Claude

Voeg de nieuwe app toe aan de startpagina en aan het bestaande krachtenoverzicht. Deze indexbestanden zijn niet gewijzigd.

- Vak: **Natuurkunde**
- Onderwerp: **Krachten / Werktuigen**
- Titel: **Hefbomen en katrollen**
- Soort: **Oefenen**
- Pad: `natuurkunde/hefbomen-katrollen.html`
- Leerlingtekst: **Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen.**

Voor de kaart in `natuurkunde/krachten/index.html` is de link `../hefbomen-katrollen.html`.

De wijzigingen aan de twee bestaande apps zijn gebaseerd op de bijgevoegde zip. Als Claude inmiddels nieuwere versies heeft, neem dan de gerichte inhouds- en integratiewijzigingen over in die versies; overschrijf geen later werk blind.

Niet gewijzigd: algemene startpagina, onderdelen.js, terug.js, gedeeld/, bestaand krachtenoverzicht, doorverwijspagina’s, Verkeerslab en andere apps.

---

## Hefbomen en katrollen 2.0 — 19 oktober 2026

**Status: ter controle.** Opdracht van de eigenaar voor dit lab uitgevoerd op
`codex/hefbomen-katrollen-verbetering`. Niet samengevoegd of gepubliceerd.
De onderstaande sectie is leidend voor deze uitbreiding; de eerdere overdracht
blijft staan als geschiedenis.

### Afbakening en actuele basis

De voorbereiding gebruikte GitHub main `9a8ac66`; alle verplichte bestanden,
relevante bronnen, tests en 3D-koppelingen zijn gelezen en met blobhashes
gecontroleerd. Tijdens het werk kwam PR #28 voor Stoffenonderzoekslab erbij.
De werkbranch is vervolgens zonder conflicten op main `ae17f1c` gebaseerd.
De verplichte hefboombestanden waren daarin ongewijzigd. De referentielabs en
alle overige labs zijn ongewijzigd ten opzichte van die main.

Alleen de leerlingpagina, de eigen bronnen/tests, deze overdracht en de
appspecifieke adapter `site/gedeeld/ruimte-hefbomen.js` zijn aangepast.
`ruimte-apps.js`, `ruimte-viewer.js`, `animatie-bediening.js`, de gedeelde
vormgeving en centrale beeldcatalogus blijven ongewijzigd.

### Natuurkundige audit

Geen bewezen fout gevonden in de oorspronkelijke arm-, moment-, evenwichts- en
katrolberekeningen. Die modellen zijn behouden. Een voorlopige verdenking bij de
losse katrol is na berekening verworpen: ook daar blijft de totale touwlengte
constant. Details: `bronnen/hefbomen/NATUURKUNDIGE-CONTROLE.md`.

`model.js` bevat voortaan de gezamenlijke berekeningen en de touwgeometrie.
De 2D-tekening en 3D-adapter gebruiken dezelfde geometrie en simulatietoestand.
Het aantal dragende delen komt overeen met de werkelijk getekende verbindingen.
Tests controleren de totale touwlengte inclusief omloopbogen tijdens hijsen.

### Werkplaatsen

- Bij Evenwicht en De balk weegt mee: maximaal acht gewichten, massa kiezen,
  plaatsen, verplaatsen en verwijderen; D verschuiven; balkmassa meenemen.
  Ook meerdere gewichten op dezelfde plaats blijven zichtbaar. De schaal en
  het tekenveld passen zich zo nodig aan de stapel aan.
- Onderzoeken toont kracht, arm en moment per gewicht en beide totale momenten.
  Voorspellen vereist eerst linksom/rechtsom/evenwicht; daarna verschijnt de
  vergelijking. Meten en rekenen vraagt het moment van het eerste gewicht;
  diens arm en moment blijven in het overzicht eerst verborgen.
- De eerdere proef met afzonderlijke krachten blijft beschikbaar door
  ‘Werkplaats met gewichten’ uit te schakelen. Het krachtenkoppel blijft behouden.
- Katrollen: vaste, losse, één vaste + één losse, drie, vier en zes dragende
  touwdelen. Het vrije touweinde is sleepbaar; massa, trekkracht, getrokken
  touwlengte, hijshoogte en arbeid volgen hetzelfde model.
- Bouwmodus: gecontroleerde blokken met één, twee of drie losse schijven,
  een vast bovenblok en een passende touwbevestiging. Ongeldige combinaties
  geven uitleg en veranderen de werkende opstelling niet. Dit is een begeleide
  bouwmodus met geldige verbindingen, geen willekeurige touwtekenaar.
- De vergelijkingstabel toont bij dezelfde last de kracht en touwlengte voor
  0,1 m hijsen. Markering maakt de dragende touwdelen telbaar.

### Uitleg en oefenen

De oorspronkelijke vier geanimeerde uitlegbeelden zijn behouden. Elk onderwerp
kreeg aanvullend herkennen, een onderzoeksopdracht, een rekenaanpak en een
interactieve begripscontrole als vijfde didactische stap.

Alle 28 oorspronkelijke varianten blijven aanwezig. Twee extra varianten per
onderwerp brengen het totaal op **40**. De knop ‘Extra context of verdieping’
gaat direct naar de aanvullende opgaven. Voorbeelden: een wip met ongelijke
massa’s, een kruiwagen, een langere steeksleutel, foutieve redeneringen over
momenten, en takels met drie of zes dragende delen. Hints, uitwerkingen,
zelfstandige scores en de opslag onder `hefbomen_progress` blijven behouden.

De centrale afbeeldingenbibliotheek bevat geen passende beelden voor de
gevraagde praktijkvoorbeelden. Er zijn geen vervangende praktijktekeningen of
ongecontroleerde foto’s toegevoegd. De inventarisatie van dertien gewenste
foto’s, met bestandsnamen en didactische koppelingen, staat in
`bronnen/hefbomen/AFBEELDINGEN-GEWENST.md`.

### Invoer en animatie

Pointer Events ondersteunen muis, touch en pen. Het actieve werkplaatsvlak
voorkomt browserscrollen tijdens het slepen. Op kleine schermen blijft het
bestaande horizontaal verschuifbare tekenvenster beschikbaar; de pagina zelf
loopt niet horizontaal over. Sliders, knoppen en toetsen bieden alternatieven:
pijltjes verplaatsen gewichten en D, Delete verwijdert een gewicht, Enter plaatst
een massablok, en het touwhandvat ondersteunt pijltjes/Home/End. De geodriehoek
behoudt de bestaande toetsen en heeft ook afhandeling voor afgebroken capture.

Start, lokale pauze/hervatten, beginstand en één stap zijn beschikbaar. Dezelfde
bestaande gedeelde klok stuurt de beweging aan; de globale pauzeknop blijft
werken. Onderwerpwisselingen breken lopende bewegingen af. Verminderde beweging
slaat interpolatie over. Kantelen blijft uitsluitend de begindraairichting,
geen volledige bewegingsberekening. Katrollen zijn ideaal en massaloos;
g = 10 N/kg, gelijke spanning in hetzelfde touw, langzaam hijsen.

### Uitgevoerde controles

- Modelregressies: loodrechte projectie, momenttekens, evenwicht, balkgewicht,
  meerdere gewichten, zes touwvoeringen, constant touw, krachten, richtingen,
  behoud van arbeid en geldige/ongeldige bouwcombinaties: geslaagd.
- DOM-regressies: oorspronkelijke 28 en alle 40 oefenvarianten, armconstructies,
  hints, uitwerkingen, eenmalige score, voortgang, geodriehoek,
  voorspellen/rekenen en werkplaatsen: geslaagd.
- Chromium/Playwright op 390, 768, 1280 en 1920 px: alle onderwerpen en tabs,
  geen pagina-overloop; muis of touch-emulatie; toetsenbord; zes daadwerkelijk
  gerenderde 3D-takels met dezelfde touwsegmenten als 2D; camera; lokale en
  globale pauze/hervatten; bouwvalidatie; onderwerpwissel en geodriehoek:
  geslaagd. Geen JavaScript-fouten, 404 of externe verzoeken in deze tests.
- Aanvullende browseremulatie: pen verplaatst gewicht en D; touchcancel ruimt
  de sleepactie op; geodriehoek slepen; 3D draaien en pinch-zoom: geslaagd.
- Verminderde beweging, voortgang na herladen en geblokkeerde localStorage:
  geslaagd.
- Bouwcontrole `build.py --check`, JavaScript-syntax, `git diff --check` en
  `python3 tools/controleer.py`: geslaagd.

De bestaande brede `tools/browsertest.py` is ook uitgevoerd: **57 pagina’s in
orde**. Alleen de twee reeds bekende waarschuwingen voor horizontale overloop
van Schakelingenlab op 390 px blijven staan. Die apps zijn niet aangepast.
Playwright gebruikte de geïnstalleerde `/usr/bin/chromium` via een tijdelijke
launch-instelling; het gedeelde testscript is ongewijzigd.

**Beperkingen:** geen fysieke smartphone-, tablet- of pentest; geen afzonderlijke
schermlezerproef en geen Safari/Firefox-proef. Emulatie is geen bewijs van werking
op een fysiek touchscreen. Controleer die apparaten vóór publicatie. De gewenste
praktijkfoto’s zijn nog niet beschikbaar.

---

## Opdracht 2 — modelcontrole, bediening en oefenen, 20 oktober 2026

**Status: ter controle.** Basis GitHub-main `b97b671`; eigen branch
`codex/hefbomen-katrollen-verbeteren`. Geen merge of publicatie uitgevoerd.
Deze sectie is leidend voor de aanvullende ronde; historische testresultaten
hierboven blijven herkenbaar als resultaten van de vorige ronde.

### Bevindingen: fouten en verbeterwensen

Bevestigde fouten/beperkingen in de uitgangsversie:

- Een fout antwoord zette `usedHelp` op waar. Daardoor kreeg zelfstandig
  verbeteren ten onrechte geen zelfstandige score. Een foutpoging wordt nu
  apart geregistreerd; alleen getoonde hulp telt als hulp.
- De universele tolerantie 0,035 accepteerde bijvoorbeeld 2,01 touwdelen.
  Telantwoorden zijn nu exact; reken- en meetantwoorden hebben eigen grenzen.
- Sleepacties werden al op pointercancel/lostpointercapture beëindigd, maar
  misten expliciete beëindiging bij vensterfocusverlies en onderwerpnavigatie.
  Dit wordt nu voor gewicht, D, touwhandvat en geodriehoek afgehandeld.
  Een tweede pointer kan een actieve gewicht-/touwsleepactie niet overnemen;
  armconstructie accepteert uitsluitend de primaire aanwijzer.
- De strengere consolecontrole vond een ontbrekend automatisch favicon-verzoek.
  Een expliciete lege data-icoonverwijzing voorkomt dat verzoek voor deze app.

Onderzochte vermoedens die **geen bevestigde fout** bleken:

- `model.arm().momentSign`, render-readout en updateMotion hadden dezelfde
  tekenafspraak. De parameters p en a moeten als draaipunt en aangrijpingspunt
  worden gelezen. Geen teken omgedraaid; wel de dubbele momentformule vervangen
  door een gezamenlijke modelfunctie en onafhankelijk getest.
- De zes touwroutes, aantallen dragende delen en kracht-/afstandverhoudingen
  zijn correct bevonden, inclusief de touwbevestiging bij drie dragende delen.

Gerichte verbeterwensen uitgevoerd: numerieke alternatieven voor sliders,
interactief beoordeeld evenwicht, gerichte feedback, meer oefenvariatie,
moeilijkheidslabels en uitschakelbare hulplijnen/momentuitkomsten bij Vrij proberen.

### Natuurkundige conventie en behoud

Model: x rechts, y omhoog; linksom positief, rechtsom negatief.
Onafhankelijk moment: `r_x F_y − r_y F_x`. Een kracht door D geeft nulmoment.
De arm is de loodrechte afstand tot de werklijn, niet de balklengte of automatisch
D–A. SVG gebruikt y omlaag en dus een tegengesteld rotatieteken; 3D gebruikt weer
y omhoog. `model.torque()` verbindt arm, richting, readout en beweging.

Alle oorspronkelijke 40 varianten, uitlegstappen, werkplaatsen, 2D/3D,
animeren/pauzeren/hervatten/resetten, bouwmodus en opslag blijven beschikbaar.
Geen externe runtime-afhankelijkheden toegevoegd. Andere apps zijn ongewijzigd.

### Oefenen en feedback

48 varianten, waarvan acht aanvullingen:

1. Draaipunt herkennen aan de letter D.
2. Nulmoment bij een werklijn door D berekenen.
3. Moment berekenen bij een schuine kracht met gegeven loodrechte arm.
4. Moment bij een loodrechte kracht met gevarieerde kracht en arm.
5. Zelf F₂ instellen voor evenwicht.
6. Zelf het aangrijpingspunt van F₂ verschuiven voor evenwicht.
7. Arbeid van de trekkracht berekenen met arbeidsbehoud; massa, hijshoogte en
   takeltype variëren over de oefencycli.
8. Voorspellen hoe de trekkracht verandert bij verdubbelde lastmassa.

Basis/Toepassen/Verdieping staat boven iedere opdracht. Bestaande opdrachten
voor onbekende kracht/arm, meerdere krachten, balkmassa, vergelijken van takels
en hijs-/touwafstand blijven staan. De interactieve opgaven tonen voor controle
geen momentuitkomst; de oplossing stelt de juiste toestand in en blokkeert
verder wijzigen van die afgeronde opgave.

Foutfeedback richt zich op loodrechte arm, draairichting, balkmassa, dragende
stukken, afstandsverhouding of eenheid, zonder meteen het getal te onthullen.
Hints en uitwerkingen blijven aparte knoppen.

Voortgang kent nu vier categorieën: `direct`, `corrected`, `hint`, `solution`.
Direct en zelfstandig verbeterd tellen allebei als zelfstandig; hulpniveau Met
hulp toont al een hint en telt daarom als hulpgebruik. Iedere opgave telt
hoogstens eenmaal. Bestaande `done`/`own`-scores blijven behouden; historische
opgaven kunnen achteraf niet betrouwbaar over de vier nieuwe categorieën worden
verdeeld. Alleen de bestaande lokale opslag wordt gebruikt.

### Antwoordtoleranties

| Antwoordsoort | Grens |
|---|---|
| Aantal touwdelen | Exact; geen fractionele marge |
| Berekening | Afronden op 2 decimalen; ±0,005 met 1e-9 rekenruis |
| Arm meten | Bestaande ±0,035 m |
| Arm tekenen | Bestaande 0,07 m per eindpunt |
| Interactief evenwicht | Netto moment < 1e-8 N·m, exact bereikbaar op rooster |
| Conceptuele keuze | Exacte aangeboden keuze |

Komma en punt worden geaccepteerd. Eenheid mag wegblijven wanneer die al bij
het invoerveld staat; een expliciete verkeerde eenheid wordt afgewezen.
Er is geen stilzwijgende omzetting van cm naar m of kg naar N. Moment accepteert
N·m, Nm en N*m. De rekencontrole in de werkplaats gebruikt dezelfde antwoordparser.

### Bediening

- Muis/touch/pen blijven via Pointer Events werken. Aanwijs-offset en het
  oorspronkelijke instelrooster blijven behouden; er is geen tweede sleepsysteem.
- Gewicht en D: slepen of pijltjes; Shift geeft grotere stappen. Delete/Backspace
  verwijdert een gewicht; Enter/spatie plaatst een aangeboden massablok.
- Touw: slepen in de getoonde trekrichting; pijltjes, Home en End blijven werken.
- Geodriehoek: slepen/pijltjes; A/D draaien; bestaande hoekslider blijft aanwezig.
- Arm tekenen: twee primaire aanwijzingen of bestaande eindpuntvelden.
- Bij sliders staat een numeriek alternatief met komma-ondersteuning. Het volgt
  de bestaande minimum-/maximumwaarden en roosterstappen; ongeldige waarden
  geven een invoermelding. Tabs behouden pijltjes, Home en End.
- Navigatie, pointercancel, captureverlies, focusverlies en verborgen document
  ruimen sleepacties op. De bestaande animatiepauze bij verborgen document blijft.
- ‘Toon hulplijnen en momenten’ schakelt hulp bij Vrij proberen uit, inclusief
  de 3D-armconstructie. De instelling blijft bij wisselen van kijkstand behouden.
- Op telefoon blijft het aparte tekenvenster horizontaal verschuifbaar wanneer
  er geen sleepbediening actief is. De pagina zelf loopt niet horizontaal over.

### Gewijzigde bestanden

- `bronnen/hefbomen/hefbomen-work/model.js`: gezamenlijke momentfunctie,
  antwoordparser en parametrische aanvullende oefeningen.
- `bronnen/hefbomen/hefbomen-work/app.js`: hulpregistratie, bankvoorbereiding,
  interactieve opdrachten, numerieke alternatieven en pointerlevenscyclus.
- `bronnen/hefbomen/hefbomen-work/shell.html`: velden/hulpschakelaar,
  tekenafspraak en voorkomen favicon-verzoek.
- `site/natuurkunde/hefbomen-katrollen.html`: opnieuw gebouwde leerlingpagina.
- `site/gedeeld/ruimte-hefbomen.js`: uitsluitend de eigen 3D-adapter; de
  hulpschakelaar geldt ook voor de ruimtelijke armconstructie.
- `bronnen/hefbomen/tests/audit.cjs`, `assessment.cjs`: onafhankelijke model- en
  bankcontrole en regressies voor alle 48 varianten en voortgangscategorieën.
- `bronnen/hefbomen/tests/browser.py`, `input-browser.py`: aanvullende
  browsercontroles voor interactief oefenen, console, multitouch en focusverlies.
- Eigen README, natuurkundige audit en deze overdracht: reproduceerbare controles
  en resultaten. Gedeelde sitecode en tools zijn verder ongewijzigd.

### Testresultaten en beperkingen

Zie de afrondende testregistratie hieronder. De modellen blijven ideaal:
katrollen zonder massa/wrijving, g = 10 N/kg, langzaam hijsen. Kantelen toont
uitsluitend de begindraairichting; er is geen nieuwe rotatiedynamica toegevoegd.

Geen fysieke telefoon, tablet, Chromebook, digibord of penhardware getest.
Geen Safari/iOS, Firefox of afzonderlijke schermlezerproef. Touch- en pentests
zijn Chromium-emulatie. De bestaande praktijkfoto-wensen blijven open. De
herkenningsvragen hebben bewust een beperkte bank; 10.020 tests betekenen geen
10.020 unieke vragen. Er zijn 394 verschillende configuraties in deze steekproef.

### Afrondende testregistratie — 20 oktober 2026

Alle onderstaande controles zijn in deze ronde uitgevoerd en geslaagd:

- `node bronnen/hefbomen/tests/audit.cjs`: onafhankelijk kruisproduct,
  momentensommen/balkmassa, alle zes echte touwroutes, dragende delen uit
  bewegende bevestigingen, constante touwlengte, arbeidsbehoud, grenzen,
  eenheden en afronding; **10.020 opgaven, 48 varianten, 394 configuraties**.
- `NODE_PATH=/workspace/oefenlab-test-deps/node_modules node
  bronnen/hefbomen/tests/assessment.cjs`: alle **48 varianten** in de gebouwde
  HTML, beide interactieve opdrachten, correcte oplossingstoestand, vier
  scorecategorieën, herladen, exacte telling, komma/eenheid, numerieke invoer,
  uitschakelen hulp en animatierichting aan beide zijden van D.
- Bestaande `model.cjs`, `hefbomen-work/test.cjs`, `learning.cjs`, `pulley.cjs`
  en `workshop.cjs`: oorspronkelijke 28 en 40 oefeningen, begripscontroles,
  constructies, geodriehoek, gewichten, balkmassa, bouwen en animatieregressies.
- `python3 bronnen/hefbomen/tests/browser.py`: Chromium **154.0.8037.57**,
  **390, 768, 1280 en 1920 px**. Muis/touch-emulatie/toetsenbord, alle onderwerpen
  en tabs, zes daadwerkelijk gerenderde 3D-katrollen, behoud van toestand bij
  kijkstandwissel, camera, lokale/globale pauze/hervatten/resetten, interactieve
  opgave met numerieke invoer, zelfstandig verbeteren en voortgang na herladen.
  Ook verminderde beweging en geblokkeerde opslag. Geen pagina-overloop,
  JavaScript-/consolefouten, ontbrekende bestanden of externe verzoeken.
- `python3 bronnen/hefbomen/tests/input-browser.py`: pen-emulatie voor gewicht/D,
  touchcancel, tweede aanraking, focusverlies, onderwerpnavigatie met capture,
  geen scroll tijdens slepen, geodriehoek, 3D-draaien/pinch en gestapelde gewichten.
- `python3 tools/browsertest.py`: **57 pagina’s in orde**; uitsluitend de twee
  reeds bekende waarschuwingen voor pagina-overloop op 390 px in
  `schakelingenlab.html` en `practicum.html`. Deze andere apps zijn ongewijzigd.
  Het ongewijzigde script is via een tijdelijke launcher uitgevoerd met
  `/usr/bin/chromium`, omdat het standaard Playwright-browserpad hier ontbreekt.
- `python3 tools/controleer.py`: **72 HTML-bestanden, alles in orde**.
- `python3 bronnen/hefbomen/hefbomen-work/build.py --check`, `git diff --check`:
  geslaagd. Bouwbron en leerlingpagina zijn bytegelijk volgens de buildcontrole.
- Visuele controle van de interactieve opgave op 390 px: bestaande stijl,
  leesbare bediening, numeriek alternatief en apart verschuifbaar tekenvenster.

De browsertests gebruiken een lokale HTTP-server en softwarematige WebGL.
Geen nieuwe afhankelijkheden of wijzigingen aan de algemene testtools nodig.
GitHub-main is vlak voor oplevering opnieuw opgehaald en bleef `b97b671`.
