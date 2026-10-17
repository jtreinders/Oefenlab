# Codex-opdracht — Herstel 3D-integratie, startpagina en animatiebediening Oefenlab

## 1. Doel van deze opdracht

De vorige update met 2D- en 3D-weergaven voldoet niet aan de verwachtingen. Er zijn verschillende onvolledige implementaties, onnodige 3D-weergaven en inconsistenties ontstaan.

Voer een grondige correctieronde uit in de repository `jtreinders/Oefenlab`.

De belangrijkste uitgangspunten zijn:

1. **3D moet inhoudelijke en didactische meerwaarde hebben.** Voeg geen 3D toe alleen om een 3D-knop beschikbaar te maken.
2. **2D en 3D delen één weergavekader.** Maak geen extra vensters of losse kaders voor 3D.
3. **De kwaliteit van Formulelab is het referentieniveau.** Gebruik de bestaande implementatie als inspiratie voor bediening, vormgeving en animatiekwaliteit.
4. **Behoud alle bestaande functionaliteit.** De toevoegingen mogen geen bestaande uitleg, oefeningen, berekeningen of interacties beschadigen.
5. **Alle apps moeten consequent dezelfde visuele en functionele ontwerpprincipes volgen.**

Werk vanaf de nieuwste `main`. Controleer eerst de actuele bestanden en bijbehorende documenten in `overdracht/`. Houd rekening met eventuele wijzigingen vanuit andere ontwikkelaars.

Maak een afzonderlijke branch en lever de wijzigingen aan via een pull request. Merge niet automatisch.

---

## 2. Herstel de startpagina — hoogste prioriteit

De vorige opdracht om informatie aan de tegels toe te voegen is niet zichtbaar uitgevoerd.

Controleer minimaal:

- `site/index.html`
- `site/onderdelen.js`
- Eventuele bijbehorende CSS- en JavaScriptbestanden.

De toevoegingen moeten zichtbaar zijn op de tegels waarmee gebruikers de verschillende apps openen.

Gebruik bij voorkeur kleine, subtiele labels onder de bestaande titel of beschrijving. De informatie moet direct leesbaar zijn, maar mag de tegels niet onnodig vergroten.

### Scheikunde

| Applicatie | Label |
|---|---|
| Stoffenlab | 3 vmbo |
| Scheidingslab | 3 vmbo |
| Deeltjeslab | 4 vmbo |
| Formulelab | 4 vmbo |
| Reactielab | 3 vmbo |
| Meetlab | 3/4 vmbo |
| Massalab | 3/4 vmbo |
| Titreerlab | 3/4 vmbo |

### Wiskunde

Alle bestaande wiskundeonderdelen krijgen het label:

**2 vmbo**

### Biologie

- Spijsverteringstelsel: **2 vmbo / 2 havo-vwo**
- Ecologie: voeg een duidelijke typering **Simulatie** of **Spel** toe, afhankelijk van de daadwerkelijke werking van het onderdeel.

### Aardrijkskunde

Alle momenteel aanwezige aardrijkskundeonderdelen krijgen de typering:

**Spel**

### Natuurkunde

- Alle onderdelen over krachten: **3/4 vmbo**
- Straling: **4 vmbo**
- Reflections: **Spel**
- Gaslab: **Havo-vwo**
- Materialenlab: **Havo-vwo**

Controleer of er andere natuurkundeonderdelen zijn die onder krachten vallen en pas ook deze consequent aan.

### Vormgevingsregels

- Gebruik overal dezelfde labelstijl.
- Maak onderscheid tussen een niveaulabel en een typeringslabel zoals 'Spel' of 'Simulatie'.
- Zorg voor goede weergave op mobiel en desktop.
- Laat bestaande titels, pictogrammen, links en de volgorde van de tegels intact.
- Voorkom dat lange labels buiten een tegel vallen.
- Geen hoofdstuknummers op de tegels tenzij ze expliciet worden gevraagd.

**Acceptatiecriterium:** alle hierboven genoemde labels zijn daadwerkelijk zichtbaar op de startpagina. Controleer dit met browser-rendering, niet uitsluitend met een codecontrole.

---

## 3. Eén gezamenlijk weergavekader voor 2D en 3D

De huidige implementatie van bijvoorbeeld Druk is onjuist.

Daar staat de oorspronkelijke 2D-visualisatie bovenaan en verschijnt daaronder een tweede sectie met een 3D-weergave.

Dit moet worden vervangen.

### Gewenste werking

Gebruik één vaste visualisatieruimte met rechtsboven, indien beide weergaven beschikbaar zijn, een schakelaar:

`[ 2D ] [ 3D ]`

Wanneer de gebruiker 2D selecteert, verschijnt de bestaande 2D-weergave.

Wanneer de gebruiker 3D selecteert, wordt in exact hetzelfde kader de 3D-scène getoond.

De rest van de applicatie blijft staan.

### Technische eisen

- Behoud bij het wisselen de huidige waarden en instellingen.
- Gebruik zoveel mogelijk dezelfde onderliggende data voor beide weergaven.
- Voorkom dubbele simulatie- of berekeningslogica.
- Geen tweede titel, tweede uitlegkaart of apart 3D-paneel.
- De kaders moeten dezelfde afmetingen of een stabiele, responsieve verhouding hebben.
- Camera en verlichting moeten correct worden ingesteld.
- De 3D-renderer mag niet onnodig actief blijven wanneer 2D is geselecteerd.
- Voorkom geheugenlekken door niet-opgeruimde animatielussen.
- Bij ontbrekende WebGL-ondersteuning blijft de 2D-versie bruikbaar.
- Respecteer waar mogelijk de voorkeur voor verminderde beweging.

Bestaande 2D-weergaven die inhoudelijk goed functioneren mogen niet visueel of functioneel achteruitgaan.

**Acceptatiecriterium:** er is nooit meer dan één hoofdvisualisatie zichtbaar voor dezelfde oefening of uitleg.

---

## 4. Kwaliteitseisen voor 3D-modellen

De huidige 3D-toevoegingen bevatten te veel platte objecten die slechts onder een andere hoek worden weergegeven.

Dat is geen acceptabele 3D-uitwerking.

Een goede 3D-weergave laat leerlingen iets zien dat in 2D moeilijker te begrijpen is.

### Voorbeelden van gewenste verbeteringen

**Druk**

Toon bij een drukproef echte ruimtelijke blokken met zichtbaar volume, een contactoppervlak en een ondergrond.

Het verschil in contactoppervlak moet vanuit verschillende camerahoeken begrijpelijk blijven.

Laat leerlingen desgewenst de camera draaien om het contactoppervlak te bekijken.

De krachtpijl en relevante waarden moeten duidelijk zichtbaar blijven.

**Drijfkracht**

Gebruik een herkenbare driedimensionale boot met een ruimtelijke romp, een dek en eventueel een eenvoudige opbouw.

Voeg een wateroppervlak toe met een rustige golfbeweging.

De boot moet daadwerkelijk gedeeltelijk onder water liggen.

Maak het mogelijk om de ondergedompelde delen te bekijken, bijvoorbeeld door een transparante weergave van het water of een doorsnedemodus.

Laat bij relevante interacties de waterverplaatsing, diepgang en het gedrag van de boot correct veranderen.

Een plat silhouet van een boot dat rechtop in een 3D-scène staat is uitdrukkelijk niet toegestaan.

**Krachten en hellingen**

Gebruik een ruimtelijk herkenbare helling en een driedimensionaal voorwerp.

Krachtvectoren moeten aan het juiste aangrijpingspunt gekoppeld blijven en natuurkundig correct worden weergegeven.

Voorkom onleesbare labels en pijlen die door objecten heen verdwijnen.

**Scheikunde**

Bij toepassingen waarbij de deeltjesstructuur relevant is, moeten atomen, moleculen of andere modellen daadwerkelijk een ruimtelijke structuur hebben.

Gebruik correcte bindingen, verhoudingen en waar relevant ruimtelijke rangschikking.

Neem Formulelab als kwaliteitsreferentie.

### Algemene 3D-kwaliteitseisen

Een 3D-scène beschikt waar relevant over:

- Echte ruimtelijke geometrie, geen plat vlak met daarop een 2D-afbeelding.
- Passende materialen en rustige, consistente kleuren.
- Verlichting, dieptewerking en schaduwen.
- Een herkenbare omgeving zoals een tafel, laboratorium, vloer, helling of waterbak.
- Een bruikbare standaardcamerahoek.
- Bediening voor draaien, zoomen en eventueel herstellen van de camera.
- Leesbare labels, pijlen en meetwaarden.
- Correcte schaalverhoudingen waar deze didactisch relevant zijn.

De omgeving moet het verschijnsel verduidelijken en mag niet afleiden.

**Belangrijk:** als een overtuigende en didactisch zinvolle 3D-uitwerking niet haalbaar is, verwijder dan de 3D-optie voor dat onderdeel. Behoud in dat geval uitsluitend de bestaande goede 2D-visualisatie.

Maak dus geen cosmetische 3D-implementaties om aan een quotum te voldoen.

---

## 5. Verwijder specifieke onnodige 3D-implementaties

### Reflections

Verwijder de toegevoegde 3D-weergave volledig uit het spel Reflections.

Behoud de oorspronkelijke spelmechaniek en 2D-weergave.

Verwijder de overbodige 3D-interface en uitsluitend de code en afhankelijkheden die niet meer worden gebruikt.

### Meetlab

Verwijder ook hier de toegevoegde 3D-weergave.

De bestaande 2D-weergave is voldoende en sluit beter aan bij het didactische doel.

Behoud alle instrumenten en de bestaande functionaliteit.

### Overige applicaties

Controleer kritisch of de 3D-weergave daadwerkelijk een verbetering is.

Verwijder 3D als:

- Het model voornamelijk een plat vlak is.
- Het object moeilijk herkenbaar wordt.
- Meetwaarden minder duidelijk afleesbaar zijn.
- Het model geen extra inzicht oplevert.
- De interacties minder nauwkeurig worden.
- De 3D-weergave alleen een gedraaide versie van 2D is.

Documenteer per applicatie waarom 3D behouden, verbeterd of verwijderd wordt.

---

## 6. Herstel play/pauze bij animaties

In verschillende apps ontbreken de bedieningselementen voor animaties in het uitlegkader.

Controleer alle scheikunde- en natuurkundeapplicaties waarin uitleg via een bewegende visualisatie wordt gegeven.

Wanneer een animatie automatisch of handmatig kan afspelen, moet de gebruiker deze kunnen pauzeren en hervatten.

### Gewenste bediening

Een consistente animatiebediening:

`[ ▶ Afspelen / ⏸ Pauzeren ] [ ↺ Opnieuw ]`

Bij voorkeur binnen het bestaande visualisatiekader, op een vaste en herkenbare plaats.

### Gedrag

- Afspelen start of hervat de animatie.
- Pauzeren bevriest de animatie in de huidige toestand.
- Opnieuw zet de animatie terug naar het begin.
- Indien van toepassing kunnen leerlingen het effect van variabelen veranderen terwijl de animatie stilstaat.
- De bediening werkt in zowel de 2D- als 3D-weergave.
- Bij het wisselen tussen 2D en 3D blijft de simulatiestatus logisch behouden.
- Er ontstaan geen dubbele animatielussen of verspringende toestanden.

Onderscheid expliciet tussen een animatie en een interactieve simulatie.

Een statische afbeelding of uitsluitend handmatig bestuurde simulatie heeft niet automatisch een play/pauzeknop nodig.

**Acceptatiecriterium:** iedere daadwerkelijk afspeelbare uitleg- of demonstratieanimatie heeft werkende en consistente bediening.

---

## 7. Verwijder hoofdstukverwijzingen uit de applicaties

In verschillende onderdelen staan verwijzingen zoals:

- H14
- 14.4.1
- Hoofdstuk 14
- Andere methodegebonden hoofdstuk- of paragraafcodes.

Ik wil dat Oefenlab onafhankelijk van een specifieke schoolboekindeling functioneert.

### Uitvoering

Verwijder deze verwijzingen uit de zichtbare gebruikersinterface van alle apps.

Gebruik inhoudelijke titels in plaats van methodegebonden nummeringen.

Bijvoorbeeld:

`Kracht en oppervlakte — 14.4.1`

wordt:

`Kracht en oppervlakte`

Behoud correcte vakinhoudelijke getallen, formules, eenheden, opgavenummers en eventuele nummeringen die nodig zijn voor de werking van een oefening.

Verwijder dus niet blind alle numerieke patronen uit de broncode.

---

## 8. Titreerlab — behouden en gericht verbeteren

De nieuwe 3D-implementatie van Titreerlab is in de basis geslaagd.

Behoud deze.

Er is echter een probleem: bij langzaam druppelen zijn de afzonderlijke vloeistofdruppels onvoldoende of niet zichtbaar.

### Gewenste verbetering

- Maak individuele druppels zichtbaar zodra deze uit de buret komen.
- De druppels vallen zichtbaar richting de vloeistof in de erlenmeyer.
- Bij lage toevoersnelheid zijn afzonderlijke druppels duidelijk waarneembaar.
- Bij hogere toevoersnelheid neemt de druppelfrequentie toe.
- Een druppel mag niet uitsluitend als korte kleurflits worden getoond.
- Pas de visuele druppelgrootte waar nodig iets aan voor de zichtbaarheid, zonder de hoeveelheid toegevoegde vloeistof onjuist voor te stellen.
- De vloeistofvolumes, concentraties, reactie en pH-berekeningen blijven gekoppeld aan de bestaande correcte simulatielogica.
- Een pauze stopt de animatie en behoudt de actuele toestand.

Gebruik bij voorkeur een kleine objectpool of vergelijkbare efficiënte techniek voor de druppelanimaties.

Test expliciet langzaam druppelen bij verschillende buretstanden.

---

## 9. Maak een centrale ontwerpstandaard

Voorkom dat iedere applicatie afzonderlijk een eigen afwijkende bediening en vormgeving krijgt.

Onderzoek welke gedeelde CSS- en JavaScriptcomponenten geschikt zijn voor hergebruik.

Standaardiseer waar dit verantwoord is:

- 2D/3D-schakelaar
- Animatiebediening
- Camerabediening
- Kleurgebruik
- Labels en meetwaarden
- Visualisatiekaders
- Responsieve afmetingen
- Foutafhandeling en terugval naar 2D

Bouw geen grote nieuwe algemene infrastructuur wanneer bestaande componenten herbruikbaar zijn.

Voorkom ook dat het aanpassen van gedeelde componenten andere applicaties onbedoeld verandert.

---

## 10. Controleer alle relevante applicaties

Maak vóór het aanpassen een volledige inventarisatie van de scheikunde- en natuurkundeapplicaties in de actuele repository.

Vermeld per applicatie:

1. Bestandslocatie.
2. Of 2D aanwezig is.
3. Of 3D aanwezig is.
4. Of de 3D-weergave echte meerwaarde heeft.
5. Of een gedeeld weergavekader aanwezig is.
6. Of animatiebediening ontbreekt of onjuist functioneert.
7. Of hoofdstukverwijzingen zichtbaar zijn.
8. Welke herstelactie noodzakelijk is.

Classificeer vervolgens elke applicatie als:

- **Behouden:** bestaande 3D voldoet.
- **Verbeteren:** 3D is zinvol maar moet inhoudelijk of visueel worden herbouwd.
- **Verwijderen:** 3D heeft geen aantoonbare meerwaarde.
- **Toevoegen:** er ontbreekt 3D terwijl een zinvolle implementatie haalbaar is.
- **Alleen 2D:** een goede 2D-weergave is voldoende.

Documenteer deze inventarisatie in `overdracht/`.

---

## 11. Werk in gecontroleerde fasen

Voer de werkzaamheden in deze volgorde uit.

### Fase A — Startpagina

Herstel eerst alle niveaulabels en typeringen op de startpagina.

Controleer de daadwerkelijke weergave.

### Fase B — Bestaande 3D corrigeren

Verwijder de ongewenste 3D-implementaties in Reflections en Meetlab.

Herstel vervolgens de dubbele kaders in de overige applicaties.

Gebruik Druk als eerste voorbeeld om de architectuur van één gedeeld weergavekader te realiseren.

### Fase C — 3D-kwaliteit

Verbeter de ruimtelijke modellen die inhoudelijke meerwaarde hebben, inclusief de boot en relevante krachtenmodellen.

Gebruik geen platte 2D-objecten als surrogaat voor echte 3D-modellen.

### Fase D — Animatiebediening

Controleer en herstel play/pauze en herstart bij alle relevante animaties.

### Fase E — Titreerlab

Verbeter de zichtbaarheid van de druppels bij langzaam titreren zonder bestaande berekeningen te veranderen.

### Fase F — Opschoning en regressietests

Verwijder zichtbare hoofdstukcodes, controleer de lay-out en test de bestaande functionaliteit opnieuw.

Werk de overdrachtsdocumentatie bij.

---

## 12. Verplichte tests

Gebruik waar mogelijk Chromium met Playwright om de daadwerkelijke weergave te controleren.

Alleen controleren of een HTML-element of JavaScriptfunctie bestaat, is onvoldoende.

### Test minimaal

**Startpagina**
- Alle labels zichtbaar.
- Geen ontbrekende of verkeerd gekoppelde tegels.
- Correct op desktop en mobiel.

**2D/3D**
- Precies één visualisatiekader.
- Wisselen zonder verlies van instellingen.
- Werkende camerabediening.
- Geen consolefouten.
- Geen onnodige tweede 3D-sectie.

**Druk**
- Correcte contactoppervlakken.
- Correcte waarden voor kracht, oppervlakte en druk.
- Duidelijke en ruimtelijk correcte 3D-weergave.

**Drijfkracht**
- Herkenbare 3D-boot.
- Correcte ligging ten opzichte van het wateroppervlak.
- Correcte veranderingen bij aanpassing van relevante variabelen.

**Titreerlab**
- Afzonderlijke druppels zichtbaar bij langzaam druppelen.
- Bestaande chemische berekeningen werken ongewijzigd.

**Reflections en Meetlab**
- Geen 3D-knoppen of ongewenste 3D-secties meer.
- Oorspronkelijke functionaliteit blijft intact.

**Animatiebediening**
- Pauzeren en hervatten werken.
- Herstarten werkt.
- De animatie blijft gesynchroniseerd met de actuele waarden.

Wanneer browsergebaseerde controles niet beschikbaar zijn, meld dit expliciet en presenteer de betreffende controles niet als geslaagd.

Maak waar mogelijk screenshots vóór en na de wijzigingen.

---

## 13. Definitie van gereed

De opdracht is pas afgerond wanneer:

- Alle gevraagde labels daadwerkelijk op de startpagina zichtbaar zijn.
- Geen onnodige dubbele 2D/3D-kaders meer bestaan.
- 3D-modellen overtuigend ruimtelijk en didactisch bruikbaar zijn.
- Reflections en Meetlab uitsluitend de gewenste 2D-weergaven bevatten.
- Alle relevante afspeelbare animaties werkende bediening hebben.
- De druppels in Titreerlab zichtbaar zijn.
- Zichtbare methodegebonden hoofdstukverwijzingen zijn verwijderd.
- Bestaande oefeningen en simulaties nog steeds correct functioneren.
- De gewijzigde applicaties daadwerkelijk visueel zijn gecontroleerd.
- De overdrachtsdocumentatie is bijgewerkt.

Lever bij de pull request een controleoverzicht aan met per eis de status:

**Geslaagd / Niet geslaagd / Niet gecontroleerd**

Vermeld expliciet wat niet gerealiseerd is en waarom.

Claim geen volledige afronding als een deel van de controles ontbreekt.

**Belangrijkste instructie: kwaliteit gaat boven hoeveelheid. Een uitstekende 2D-simulatie heeft de voorkeur boven een matige 3D-implementatie.**