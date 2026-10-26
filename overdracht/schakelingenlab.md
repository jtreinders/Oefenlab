# Overdracht: Schakelingenlab + Practicum elektriciteit

Dit is het enige geheugen van de chat waarin deze app is gebouwd (project "Ombouwen tot HTML5", 10–13 oktober 2026). Lees dit helemaal voordat je iets aanpast.

## 1. Wat het is en voor wie

**Schakelingenlab – gelijkstroom** (`natuurkunde/schakelingenlab.html`) is een eigen HTML5-schakelingsimulator, als vervanging van de PhET-simulatie "Circuit constructiedoos: gelijkstroom – Virtueel lab".
- Leerlingen bouwen schakelingen met realistische onderdelen in de stijl van de grijze practicumkastjes uit de klas, of met schemasymbolen volgens BINAS.
- Ze meten met analoge en digitale meters.
- Alle onderdelen werken natuurkundig correct, ook de niet-lineaire: lamp, diode, LED, transistor en relais.

**Practicum elektriciteit** (`natuurkunde/practicum.html` + `natuurkunde/practicum-levels.js`) is de digitale versie van JT's vroegere PhET-practicum ("science practicum elektriciteit onderbouw", Word).
- Het bevat 21 opdrachten van Beginner tot Master, plus de eindopdracht "Stoplampje in de bus".
- De opdrachten worden automatisch nagekeken en de leerling kan hints opvragen.
- Het practicum draait op dezelfde motor als het lab.

Doelgroep: vak NaSk/natuurkunde, voortgezet onderwijs.
- Het practicum is bedoeld voor de onderbouw (vmbo en havo/vwo klas 1–3). De Expert- en Master-opdrachten (relais, transistor, P en R berekenen) passen ook bij NaSk1/NaSk2 vmbo-TL klas 3–4.
- Het lab zelf is breder bruikbaar, ook voor havo/vwo bovenbouw: karakteristieken, bronspanning/klemspanning, RC-tijd en transistor.

Plaats op de site: in het tabbladmodel van de site is het practicum **Oefenen** en het lab **Vrij proberen**. **Uitleg** bestaat nog niet.

## 2. Versie en datum van de bestanden

| Bestand | Versie | Datum |
|---|---|---|
| `site/natuurkunde/schakelingenlab.html` | lab 1.0 | 13-10-2026 |
| `site/natuurkunde/practicum.html` | practicum 1.0 | 13-10-2026 |
| `site/natuurkunde/practicum-levels.js` | levels 1.0 (21 opdrachten) | 13-10-2026 |

De drie bestanden zijn op 16-10-2026 opnieuw gebouwd uit de bronnen in `bronnen/schakelingenlab/` en zijn byte voor byte gelijk aan de laatst opgeleverde versie.

**Let op bij het plaatsen:**
- **Pad van het lab.** Ik weet niet zeker of het lab op de site als `natuurkunde/schakelingenlab.html` staat. Ik heb dat pad aangehouden volgens de afspraak "één bestand → in de vakmap". Controleer het in de repository.
- **Terug-link.** `terug.js` op de site kent al een speciaal geval voor het Schakelingenlab: een knop in de onderbalk `#bar .name`. Waarschijnlijk heeft de site-chat in de site-versie de regel `<script src="../terug.js" defer></script>` boven `</body>` toegevoegd. **Die regel zit niet in mijn bestanden.** Zet hem er weer in, in schakelingenlab.html én in practicum.html. In practicum.html werkt dezelfde knop, want daar staat ook `#bar .name`.
- **Bestandsnaam van het practicum.** `practicum.html` is een algemene naam in `natuurkunde/`. Hernoemen naar bijvoorbeeld `practicum-elektriciteit.html` kan zonder problemen. `practicum-levels.js` moet wel naast het html-bestand blijven staan, of je past de `<script src>` in de html aan.

## 3. Belangrijke keuzes van JT (niet terugdraaien)

### Algemeen en techniek
- **Eigen motor.** We bouwen een eigen simulator in plaats van PhET aan te passen. PhET is gecompileerde code met een lineair model en kent alleen onderdelen met twee aansluitingen.
- **Natuurkundig correct.** Alle onderdelen moeten natuurkundig correct werken.
- **Bouwen in stappen.** Stap 1 basis, stap 2 halfgeleiders en sensoren, stap 3 sturen en uitvoer. Alle voorgestelde extra onderdelen zijn meegenomen.
- **Eén motor voor twee pagina's.** Het lab blijft intact. Het practicum is een tweede pagina op **dezelfde** motor (gedeelde bronbestanden) en geen kopie.
- **Offline.** Het lab werkt zonder internet: één bestand met het lettertype ingebakken.

### Vormgeving
JT droeg een palet aan van ChatGPT en koos daarvoor:
- **Kleuren:** werkvlak effen #F2F6FA (geen raster), panelen wit, tekst en onderbalk #213B5B, accent #3478C0. Meters mat ambergeel #F3AD35, elektronen cyaan #27B7EC, snoeren koper #B96B39. Hoekafronding 10 px.
- **Lijnen:** dikke omtreklijnen en dikke snoeren, zoals bij PhET.
- **Aansluitpunten:** een zwart gestreept rondje betekent verbonden, een rood gestreept rondje betekent los. Dit is een expliciete wens van JT, naar PhET; het advies stelde groen voor, maar JT wil zwart. Bij busjes op kastjes en meters verschijnt in de realistische weergave geen rood rondje.
- **Practicumkastjes:** onderdelen zijn grijze kastjes zoals in de klas, naar JT's foto's.
  - De 4 mm-busjes zijn geel bij onderdelen zonder polariteit, rood/zwart bij onderdelen met polariteit, en blauw voor U_D bij de LED.
  - Het echte onderdeel ligt óp de printlijn tussen de busjes, zodat de **elektronen door het onderdeel zelf** lopen. JT wees dit aan bij de zekering. Het schemasymbool staat klein eronder gedrukt.
- **Schema:** de symbolen volgen **BINAS tabel 14**:
  - schakelaars met open contactrondjes;
  - de spanningsbron als twee doorgestreepte klemmen met het gelijkspanningsteken;
  - meters als cirkel met A of V, met een mini-wijzerplaat van het gebruikte bereik.
- **Analoge meters:** nagebouwd naar JT's foto's van schoolmeters. Ze hebben een bewegende wijzer met traagheid en doorschot, en slaan tegen de aanslag bij overbelasting of verkeerde polariteit.
  - Stroommeter: bereiken 5 / 0,5 / 0,05 A, met 0,1 V spanningsval bij volle uitslag.
  - Spanningsmeter: bereiken 30 / 15 / 3 V, met 20 kΩ/V.
- **Digitale meters:** eenvoudig, zoals bij PhET. Het display blijft leesbaar, want de elektronen verdwijnen onder de behuizing.
- **Voeding:** nagebouwd naar het apparaat in de klas, alleen het DC-deel.
  - Draaiknop 0–12 V **met rood cijferdisplay**. JT liet het display uitdrukkelijk terugzetten.
  - Busjes − zwart en + rood, "Max. 3 A", een klikbare aan/uit-schakelaar en een lampje "Overbelast" bij stroombegrenzing.
  - Het AC-deel is bewust weggelaten.
- **Gloeilamp:** een bolvormig lampje met schroefvoet (1,1× vergroot; JT vond 1,3× te groot).
  - Glas standaard geel; ook te kiezen: helder, rood, groen en blauw.
  - Branden moet duidelijk zichtbaar zijn: grote gloed en lichtstralen. De elektronen lopen door de gloeidraad.
- **LED:** zichtbaar vanaf ongeveer 0,1 mA. Brandend heeft hij een witte kern, gloed en stralen; uit is hij donker gekleurd.
- **Lettertype:** Inter, ingebakken.
- **Panelen:** links groepen met grote pictogrammen. Rechts losse kaarten: Stroom tonen als, Weergave, Tonen en horen, Omgeving.
- **Bediening:** vrij draaien met een draaihendel, in stappen van 15° (met Shift vrij); toets R draait 90°.

### Inhoud en didactiek van het practicum (13-10-2026)
- **Volgorde:** de leerling kiest vrij, met een aanbevolen volgorde. Het label "Aanbevolen" staat op de eerste opdracht die nog niet af is.
- **Nakijken:** voorlopig alleen in de app. Er komt geen rapport en niets wordt ingeleverd. De voortgang staat in localStorage.
- **Levels:** voorlopig maakt alleen JT ze, door `practicum-levels.js` te bewerken. Er is nog geen editor.
- **Echte onderdelen:** opdrachten die alleen met echte onderdelen kunnen, staan als kaartje met de knop "Gedaan met echte onderdelen". Dat is nu alleen Master 1, Benzinetank.
- **Stoplampje in de bus:** moet met **precies 2 relais**. De deur is een schakelaar: dicht = deur dicht.
- **Hints:** een hintknop met 3 hints per opdracht, die één voor één verschijnen.
- **Nieuw in de app:** opdrachten die vroeger alleen met echte onderdelen konden, zijn nu app-opdrachten: Expert 3 (Controleren weerstand), Master 2 en 3 (Nachtlampje met relais en met transistor) en de bus.
- **Standaardonderdelen:** batterij 6 V en lampje 6 V – 0,5 A. Zo zijn zowel 3 lampjes in serie als 3 parallel goed zichtbaar en brandt er niets onbedoeld door.
- **Basisniveau 4:** het rechterlampje met schakelaar brandt nooit, door de draad in het midden. Dat is zo overgenomen uit JT's schema, als denkopdracht; hint 3 verwijst ernaar.

## 4. Wat af is en getest

**Lab, alle onderdelen**
- Bronnen en schakelen: draad, batterij (met inwendige weerstand), voeding, zonnecel, gloeilamp (niet-ohms, kan doorbranden), weerstand (E12, kleurcode, kan doorbranden), schuifweerstand (3 aansluitingen), weerstandsdraad (R = ρ·ℓ/A), schakelaar, wisselschakelaar, drukknop, reedcontact + magneet, zekering.
- Halfgeleiders en sensoren: diode (ongeveer 0,7 V, −2 mV/K), LED-kastje (1,5 kΩ ingebouwd, U_D-bus, 5 kleuren, brandt door zonder weerstand), transistor (BC547/BD139, Ebers-Moll), LDR, NTC (B = 3950, eigen opwarming), PTC, condensator (elco, kapot bij overspanning of verkeerd om).
- Sturen en uitvoer: relais (spoel 5 V/70 Ω, aan bij ongeveer 3,8 V, af bij ongeveer 1,5 V, vrijloopdiode, NO/NC/COM, klikgeluid), zoemer (geluid 2,7 kHz), elektromotor (tegen-emk, afremmen).
- Meters: analoge en digitale stroom- en spanningsmeter.

**Lab, functies**
- Realistische weergave en schemaweergave.
- Elektronen of conventionele stroom tonen.
- Namen, waarden en vermogen tonen.
- Schuifjes voor temperatuur en licht.
- Meettabel met (I,U)-diagram en kopiëren naar Excel.
- Opslaan en openen als JSON.
- De knop "Netjes ordenen": onderdelen uitlijnen, snoeren haaks leggen, losse eindjes weg, controle dat de verbindingen gelijk blijven, met "Ongedaan maken".
- Geluid aan/uit.

**Practicum**
- Overzicht per niveau met voortgangsbalk.
- Opdrachtpaneel met schema dat de app zelf tekent, plus voorbeeld.
- Gereedschapskist beperkt per opdracht.
- Nakijken van schema, eisen en metingen.
- Hints.
- Voortgang en het werkblad per opdracht bewaard in localStorage.

**Hoe getest:** met Playwright en headless Chromium (scripts in `bronnen/schakelingenlab/tests/`).
- **Natuurkunde,** steeds vergeleken met handberekeningen:
  - stroom en spanning in serie, parallel en spanningsdeler: binnen 0,1 %;
  - RC-tijd binnen 0,5 %;
  - meteruitslagen, zekering, stroombegrenzing, ρ·ℓ/A;
  - de lampkarakteristiek;
  - diode- en LED-karakteristiek, NTC/PTC/LDR-waarden, klemspanning en kortsluitstroom van de zonnecel;
  - transistor (stroomversterking ongeveer 200, verzadiging);
  - hysterese van het relais;
  - aanloopstroom en tegen-emk van de motor.
- **Bediening:** met de muis getest:
  - slepen uit de kist, snoeren vastklikken, schakelaar klikken, draaien, verwijderen door terug te slepen;
  - knop en loper, aan/uit van de voeding;
  - Netjes ordenen, meettabel.
- **Practicum:** elke opdracht automatisch opgelost. Een goede oplossing werd goedgekeurd en een foute variant afgekeurd met een zinvolle melding. Dat gold ook voor de bus (7 stappen) en de nachtlampjes (licht/donker). 19 van de 19 nakijkbare opdrachten gaven het juiste oordeel; de echt-opdracht vinkt af.
- **Niet getest:** op echte tablets en Chromebooks, met touch. Pointer events zijn wel ingebouwd. Ook niet getest in Safari.

## 5. Bekende fouten en zwakke plekken

**Nog niet volgens de site-afspraken (AFSPRAKEN-oefenlab_2.md)**
- Het lab en het practicum laden `gedeeld/oefenlab.css` niet. Ze gebruiken een eigen ingebakken Inter in plaats van Atkinson Hyperlegible.
- De vakkleur natuurkunde (#c2410c) wordt niet gebruikt; het accent is #3478C0.
- Er is geen `data-vak` op `<body>` en geen `terug.js`-regel (zie §2).
- Sommige knoppen zijn lager dan 44 px.
- Oefenen en Vrij proberen zijn twee losse pagina's en geen tabbladen. Uitleg ontbreekt.

**Model**
- Zelfinductie van relaisspoel en motor is niet gemodelleerd. De inductiepiek bij uitschakelen ontbreekt, dus de vrijloopdiode heeft geen beschermende werking.
- De condensator rekent met de frametijd als tijdstap. De nauwkeurigheid hangt dus wat af van de framerate.
- De Newton-iteratie stopt na 100 stappen zonder melding. Bij hele vreemde schakelingen kan een uitkomst dan onnauwkeurig zijn.
- Het rekenhart rekent met een volle matrix (O(n³)). Bij heel grote schakelingen (honderden aansluitingen) kan het traag worden.
- De snelheid van de elektronen is visueel gecomprimeerd en niet evenredig met de stroom. De helderheid van lamp en LED is in beeld versterkt, zodat zwak branden opvalt.
- De soortelijke weerstanden in `CFG` (koper 0,017; constantaan 0,45; nichroom 1,1 × 10⁻⁶ Ω·m) zijn niet gecontroleerd met JT's BINAS-uitgave.

**Bediening**
- Verbinden kan alleen via de uiteinden (gelijke plek). Een snoer kan niet halverwege een ander snoer worden aangesloten.
- Een snoer ligt boven de kastjes. Klikken op een kastje waar een snoer overheen loopt, pakt het snoer. Uitzondering: de knop en de aan/uit-schakelaar van de voeding gaan vóór de snoeren.
- "Netjes ordenen" is een heuristiek. Eenvoudige schakelingen worden heel netjes; bij grote schakelingen met meer dan 10 onderdelen kunnen omwegen en kruisingen ontstaan.
- Opslagbestanden uit de eerste versies (voor de kastjes) passen niet meer goed.
- Het LED-kastje bereikt via + en − bij 12 V maar ongeveer 7 mA, door de 1,5 kΩ. Dat is natuurkundig juist, maar de LED brandt dan matig. Ik heb aangeboden de maximale spanning van de voeding te verhogen; JT heeft daar niet op gereageerd.

**Practicum**
- De voortgang staat in de browser. Wissen van browserdata of een ander apparaat betekent geen voortgang.
- "Gedaan met echte onderdelen" vinkt de leerling zelf af.
- Bij meetopdrachten kijkt de app naar de huidige toestand. Klikt een leerling vlak voor Controleer een schakelaar om, dan kan een lampje nog even nagloeien.
- Bij meetopdrachten koppelt de app de lampnummers (1, 2, 3) automatisch aan de juiste lampjes in de schakeling, via de eisen. Bij een fout verschijnt een extra melding over de nummering.
- Uitvoer bij eisen-opdrachten zijn alleen gloeilampjes. De code kan ook LED, zoemer en motor als "aan" herkennen, maar telt alleen type `lamp`.
- Als invoer bij eisen-opdrachten werken alleen de schakelaar en de drukknop, niet de wisselschakelaar.
- De geheime weerstand (Expert 3): de waarde en kleurcode zijn verborgen, maar met "Vermogen" en een meter kun je hem natuurlijk berekenen. Dat is ook de bedoeling.
- Master 2 (nachtlampje met relais) werkt alleen met de voeding op 12 V. Met 6 V trekt het relais in daglicht niet aan. De opdrachttekst zegt dat; zo is het ook in het echt.

## 6. Nog op de lijst / "later"

1. **Docentmodus.** Levels in de app maken: doelschakeling bouwen, soort controle kiezen, tekst en kist instellen, opslaan als bestand of deellink.
2. **Uitleg.** Een geanimeerde uitleg met de "vrachtwagentjes": elektronen die energie van de batterij naar het lampje brengen, uit JT's inleiding van het practicum. Met de afspeel- en pauzeknop zoals elders op de site.
3. **Aansluiten op de site.** oefenlab.css, Atkinson, de vakkleur natuurkunde, `terug.js`, knoppen van 44 px, de feedbackvorm uit de afspraken. Mogelijk Oefenen, Vrij proberen en Uitleg als tabbladen samenvoegen.
4. **Voortgangsrapport.** PDF of printpagina met de opgeloste opdrachten en automatische schermafbeeldingen, om in te leveren via Somtoday. Voorlopig niet nodig volgens JT.
5. **Klassenoverzicht met accounts.** Bewust niet gedaan (geen accounts, geen leerlingdata naar een server).
6. **Zelfinductie.** Voor relaisspoel en motor, zodat de les over de inductiepiek en de vrijloopdiode kan.
7. **Wisselspanning en transformator.** Het AC-deel van de voeding; dat vraagt een ander rekenmodel.
8. **Zenerdiode en logische poorten (systeembord).** Destijds als "niet in deze versie" genoemd.
9. **Benzinetank als nakijkbare app-opdracht.** Bijvoorbeeld een vlotter als schuifweerstand met een waarschuwingslampje.
10. **Meer levels met de nieuwe onderdelen.** Bijvoorbeeld een alarm met reedcontact en zoemer, een thermostaat met NTC/PTC, een motor met wisselschakelaar (draairichting), en het laden van een condensator.
11. **Hogere maximale spanning van de voeding,** zodat het LED-kastje feller kan branden (zie §5).
12. **Soortelijke weerstanden** in `CFG` controleren met BINAS.

## 7. Bronnen en licenties

- **Lettertype:** Inter (rsms.me/inter), SIL Open Font License 1.1. Ingebakken in de html, via npm `@fontsource/inter` 5.0.18.
- **Afbeeldingen:** er zijn **geen** externe afbeeldingen. Alle onderdelen, meters, kastjes en symbolen worden in de code getekend (canvas).
- **Vormgeving en symbolen:**
  - De kastjes en meters zijn nagetekend naar JT's eigen foto's van practicummateriaal en schoolmeters. Het merk op de kastjes is weggelaten.
  - De symbolen zijn getekend volgens de conventies van BINAS tabel 14 (NEN/IEC-symbolen), door mij in code nagemaakt.
- **Teksten:** de practicumopdrachten, leerdoelen en schema's komen uit JT's eigen Word-document. De hints, feedbackteksten en uitleg zijn door mij (Claude) geschreven.
- **PhET:** "Circuit Construction Kit: DC – Virtual Lab", © PhET Interactive Simulations, University of Colorado Boulder, CC BY-NC 4.0. **Er zit geen PhET-code in het lab of het practicum.** Alleen de los gemaakte PhET-versie in `bronnen/schakelingenlab/extra/` valt onder die licentie; die staat niet op de site.
- **Kleurenadvies:** het palet kwam uit een advies van ChatGPT dat JT heeft aangedragen.

## 8. Tegels voor de startpagina

**Tegel 1**
- Vak: Natuurkunde
- Onderwerp: Elektriciteit – schakelingen
- Titel: Schakelingenlab
- Soort: Simulatie
- Tekst voor de leerling: Bouw zelf elektrische schakelingen met lampjes, schakelaars, sensoren, relais en meer. Meet stroom en spanning met echte meters en zie de elektronen door de draden bewegen.

**Tegel 2**
- Vak: Natuurkunde
- Onderwerp: Elektriciteit – schakelingen
- Titel: Practicum elektriciteit
- Soort: Oefenen
- Tekst voor de leerling: Speel 21 opdrachten van Beginner tot Master: bouw schakelingen na, ontwerp ze zelf en doe metingen. De app kijkt je schakeling meteen na, en met een hint kom je verder als je vastzit.
