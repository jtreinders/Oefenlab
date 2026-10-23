# 2. Visueel ontwerp en interactie

De vormgeving volgt de site: `gedeeld/oefenlab.css`, vakkleur aardrijkskunde `#7a5a12`, altijd licht, Atkinson Hyperlegible voor tekst en knoppen, Bricolage Grotesque voor de titel ([ontwerpstandaard](../ONTWERPSTANDAARD.md)). Er komt geen eigen stijl bij.

Schetsen (geen definitief ontwerp, wel de indeling):
- [schetsen/desktop.svg](schetsen/desktop.svg) — 1280 px breed
- [schetsen/telefoon.svg](schetsen/telefoon.svg) — 390 px breed
- [schetsen/zoomniveaus.svg](schetsen/zoomniveaus.svg) — van landschap naar molecuul

## 2.1 Het landschap

**Doorsnede, geen vogelvlucht.** Links de zee, rechts het binnenland, in het midden de berg. Onder de grond een laag met grondwater. Zo'n doorsnede is duidelijker voor infiltratie en grondwater, en het is precies wat het model uitrekent.

- Getekend als **SVG**, geïllustreerd met zachte verlopen in de decorlaag, dunne contouren. Geen fotorealisme. Rustig genoeg om op het digibord pijlen en labels te lezen.
- Opbouw: SVG in vier lagen (decor, terrein uit het model, processen, bediening); zie [deel 8](08-visuele-referentie.md) en de [stijlproef](schetsen/stijlproef-landschap.svg).
- Proceskleuren: blauw = water, groen = planten, oranje = energie; altijd met label of pijlvorm.
- Kleuren voor landschap: gedempte natuurlijke tinten (zee blauw, land groen-bruin, sneeuw wit met contour). Kleur is nooit de enige drager van betekenis: elke stroom heeft ook een label en een pijlvorm.
- **Waterstromen**: pijlen met een stippellijn die langzaam beweegt. Waterdamp is onzichtbaar; daarom krijgt damp een **gestippelde** pijl en vloeibaar water een **doorgetrokken** pijl. Een legenda legt dat uit.
- **Wolk** = witte vorm met contour. Bij de laag "temperatuur en luchtvochtigheid" verschijnt de **wolkenbasis** als stippellijn met hoogte in meters.
- De berg wordt hoger of lager met de schuif. Alleen de bergkam verandert; de rest van het landschap blijft staan, zodat de leerling het verschil ziet.
- De windrichting is een grote pijl boven het landschap ("wind van zee naar land" / "wind van land naar zee").

## 2.2 Klikken en inzoomen

Drie zoomniveaus ([schets](schetsen/zoomniveaus.svg)):

| Niveau | Wat je ziet | Schaal (altijd zichtbaar) |
|---|---|---|
| Landschap | Zee, berg, wolken, rivier | ≈ 50 km breed |
| Proces | Uitsnede: zeeoppervlak met lucht erboven, of een wolk met druppels | zeeoppervlak ≈ 1 mm, wolk ≈ 1 mm met druppels van 0,01 mm |
| Molecuul | H₂O-moleculen | ≈ 2 nanometer |

- Een onderdeel aanklikken (of Tab + Enter) opent een **zoompaneel** naast het landschap (desktop) of eronder (telefoon). Geen echte camera-zoom in het landschap: dat is op een telefoon onrustig en lastig met het toetsenbord.
- Het paneel heeft een **zoomladder** bovenaan: Landschap › Proces › Molecuul. Elke stap is een knop. Terug is altijd één klik.
- Bij elke stap staat een **schaalbalk** en de zin "Dit is een model. Echte moleculen zijn veel kleiner en bewegen veel sneller."
- Welke onderdelen een moleculaire zoom hebben, is te zien aan een vergrootglas-icoon met tekst ("Zoom in").

## 2.3 De moleculaire weergave

- Zelfde H₂O-tekening als het Waterlab: O rood `#dc322f`, H wit met donkere contour, hoek 104,5°. Een leerling die beide labs gebruikt, herkent het meteen.
- 2D als standaard; **2D/3D-knop rechtsboven in het zoompaneel**, met `ruimte-viewer.js`, volgens de [3D-standaard](../herstel-3d/ONTWERPSTANDAARD.md). 3D alleen hier, omdat hier een echt ruimtelijk model bestaat.
- Animatie start **gepauzeerd** (zoals Waterlab) en heeft Afspelen/Pauzeren en Opnieuw via `animatie-bediening.js`.
- Bij verminderde beweging: geen automatisch afspelen, stap-knop beschikbaar.

## 2.4 Indeling per scherm

**Digibord en laptop (1280 px en breder)**
- Boven: titel, tabbladen (Uitleg · Oefenen · Vrij proberen), niveaukeuze, knop Hulp.
- Midden links (± 75 %): landschap. Rechts (± 25 %, inklapbaar): opdracht of uitleg, of het zoompaneel. (Aangepast na de visuele referentie, zie [deel 8](08-visuele-referentie.md).)
- Onder het landschap: lagen-knoppen en de schuiven (in Oefenen en Vrij proberen).
- Meetpaneel klapt open onder het landschap.

**Tablet (768 – 1024 px)**
- Zelfde indeling, kolommen 55/45. Liggend als standaard; staand werkt als telefoon.

**Telefoon (390 px)**
- Alles onder elkaar: tabbladen → landschap over de volle breedte (verhouding 2:1, dus ± 195 px hoog) → schuiven → opdracht → zoompaneel.
- Labels in het landschap worden korter of verdwijnen; de namen staan dan in een lijst onder het beeld die ook klikbaar is. Zo blijven klikdoelen 44 × 44 px.
- Vergelijken staat **onder elkaar**, niet naast elkaar.
- Geen horizontaal scrollen.

## 2.5 Instellingen

- **Niveau** (Basis · Gevorderd · Verdieping): keuzegroep (`.ol-seg`) bovenaan. Verandert teksten, opdrachten en welke schuiven er zijn. Verandert het landschap niet.
- **Lagen** ("Wat wil je zien?"): aan/uit-knoppen onder het landschap. Dit ís het detailniveau. Ik stel geen tweede schuif "detail" voor: twee schuiven naast elkaar ("niveau" en "detail") zijn voor leerlingen verwarrend; lagen zijn concreet.
- Elke leerling mag alle lagen aanzetten, ook op Basis. Op Basis gebruiken de labels dan eenvoudige woorden ("waterdamp" in plaats van "luchtvochtigheid in g/kg").

## 2.6 Later: 3D-landschap en wereld

- **3D-landschap**: pas zinvol als het model rekent met lucht die óm een berg kan stromen (fase 6 of later). Tot die tijd geen 3D-landschap.
- **Wereld**: eerst een vlakke wereldkaart (eigen SVG, publiek domein of eigen tekening) met vier aanklikbare gebieden. Een gebied kiezen zet de schuiven op de waarden van dat gebied. Een draaiende bol (three.js met aardtextuur) kan later, maar voegt didactisch weinig toe.

## 2.7 Toegankelijkheid
- Elk klikbaar onderdeel in de SVG is een `<button>` of heeft `role="button"`, `tabindex="0"` en een naam.
- Wat er in het landschap verandert, staat ook als tekst in een statusregel (`role="status"`), bijvoorbeeld "Regen aan de loefzijde: veel. Lijzijde: droog."
- Pijltjestoetsen voor de schuiven. Focus 3 px.
