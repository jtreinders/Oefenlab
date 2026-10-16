# Overdracht: Vlakke figuren

Overdracht vanuit het Claude-project "Ombouwen tot HTML5". Dit project stopt. Het werk gaat verder in de repository jtreinders/Oefenlab.

> **Let op.** In dezelfde chat is ook **Vergelijkingen oplossen** gemaakt, met de Balansmethode-app. Die heeft een eigen overdracht: `overdracht/vergelijkingen.md`.

## Wat het is en voor wie
- **Vak:** wiskunde, klas 2.
- **Niveaus:** **KGT** en **vmbo-T**. Er is geen havo-niveau, omdat het hoofdstuk in het TH-boek alleen voor vmbo-T is en havo het overslaat.
- **Inhoud:** een oefenreeks (leerpad) bij het hoofdstuk Vlakke figuren, met namen van figuren, hoeken in driehoeken en vierhoeken, en tekenen met liniaal, koershoekmeter en passer.
- **Basis:** JT's leerboeken Wiskunde 2KGT en 2TH, 13e druk, deel 1, H1 Vlakke figuren:
  - voorkennis;
  - 1.1 namen;
  - 1.2 hoeken in driehoeken;
  - 1.3 driehoeken tekenen;
  - 1.4 parallellogram en ruit;
  - 1.5 vlieger en trapezium;
  - 1.6 hoeken in vierhoeken;
  - "Gemengd".
- **Opzet per pagina:** Oefenen, Vrij proberen en Uitleg. De Uitleg heeft een geanimeerd stap-voor-stapdeel met een play/pauze-knop.

## Versie en datum
- **Datum:** de bestanden in `site/wiskunde/vlakke-figuren/` zijn gebouwd op **15-10-2026**, de laatste build om 11:53. Er is geen formeel versienummer.
- **Tweede versie van die dag:** de koershoekmeter werkt nu "zoals op papier" (zie hieronder).
- **Herbouw-controle (16-10-2026):** de bronnen in `bronnen/vlakke-figuren/` leveren een identieke build op (`diff` zonder verschillen).

## Bestanden
- **Map:** `site/wiskunde/vlakke-figuren/`.
- **Pagina's:**

| Bestand | Inhoud |
|---|---|
| index.html | Overzicht: niveaukeuze KGT/vmbo-T, tegels met voortgang, knop "Voortgang wissen" |
| namen.html | 1 · Namen van vlakke figuren |
| hoeken-driehoek.html | 2 · Hoeken in een driehoek |
| driehoeken-tekenen.html | 3 · Driehoeken tekenen |
| parallellogram-ruit.html | 4 · Parallellogram en ruit |
| vlieger-trapezium.html | 5 · Vlieger en trapezium |
| hoeken-vierhoek.html | 6 · Hoeken in vierhoeken |
| door-elkaar.html | 7 · Alles door elkaar |

**Volgens AFSPRAKEN-oefenlab:**
- `<link rel="stylesheet" href="../../gedeeld/oefenlab.css">` en `<body data-vak="wiskunde">`.
- `<script src="../../terug.js" defer></script>` vlak boven `</body>`.
- Altijd licht.
- Niets van buiten geladen. Het lettertype komt via oefenlab.css uit `gedeeld/lettertypen.css`.

**Navigatie.**
- Bovenaan staat de eigen link "Vlakke figuren: overzicht". Die naam is bewust anders dan de link "← Alle onderdelen" die terug.js plaatst.
- Ook bovenaan staat "Onderdeel n van 7 · niveau X".
- Onderaan staan "← vorige" en "volgende →".

**Opslag in de browser (localStorage):**

| Sleutel | Inhoud |
|---|---|
| `vlakke-figuren-niveau` | k of t. Als die nog leeg is, wordt `vergelijkingen-niveau` overgenomen (havo wordt t). |
| `vlakke-figuren-voortgang` | De voortgang. Niets gaat naar een server. |

## Onderdelen (Oefenen, met het doel per tabje)
1. **Namen**
   - Oefenen:
     - Tekens lezen (4): streepjes, pijltjes, rechte-hoekteken, symmetrieassen tellen.
     - Driehoeken (4).
     - Vierhoeken (5).
     - Veelhoeken en ronde figuren (3): cirkel, ellips, 5- t/m 8-hoek.
     - Raadsels (4).
   - Bij een fout antwoord krijgt de leerling de definitie van de gekozen figuur. Kiest de leerling een minder specifieke naam (bijvoorbeeld rechthoek bij een vierkant), dan zegt de app: "niet fout, maar er is een betere naam".
   - Vrij: een figuur met 3 t/m 6 sleepbare hoekpunten op een rooster. De naam, de tekens en de eigenschappen verschijnen live.
   - Uitleg: een vierhoek die van vorm verandert (gewone vierhoek → trapezium → … → vlieger), plus een galerij met alle figuren en hun eigenschap.
2. **Hoeken in een driehoek**
   - Oefenen: hoekensom 180° (4), bijzondere driehoeken (4), gestrekte hoek (3), hoekenpuzzels met ∠D₁/∠D₂ (3).
   - Vrij: een sleepbare driehoek met live hoeken. De afronding is zo gekozen dat de som altijd 180 is.
   - Uitleg: hoeken afscheuren en tegen elkaar leggen.
3. **Driehoeken tekenen**
   - Oefenen:
     - Eerst een schets (3): de goede schets kiezen, daarna het goede hulpmiddel.
     - Hoek-zijde-hoek (2), zijde-hoek-zijde (2), drie zijden (2).
     - "Kan het?" (3, alleen vmbo-T).
   - Bij hoek-zijde-hoek volgt nog een rekenvraag "hoe groot moet ∠C zijn?". De afgemaakte tekening blijft dan in beeld.
   - Vrij: zelf maten kiezen. De app tekent de constructie geanimeerd en meldt het als de driehoek niet bestaat.
   - Uitleg: de drie voorbeelden uit het boek, geanimeerd (AB = 4, ∠A = 51°, ∠B = 43° · KL = 3, LM = 4, ∠L = 72° · zijden 3, 2 en 1,5).
4. **Parallellogram en ruit**
   - Oefenen:
     - Eigenschappen (4): bij allebei, alleen ruit of geen van beide.
     - Vierde punt (3): D aantikken in een assenstelsel, daarna het snijpunt S van de diagonalen.
     - Ruit in een rooster (3).
     - Tekenen met maten (2): parallellogram of ruit DEFG met liniaal, koershoekmeter en passer.
   - Vrij: een sleepbare vierhoek met diagonalen aan/uit.
   - Uitleg: het vierde punt met "hokjes tellen", diagonalen die elkaar middendoor delen, en de vorm die naar een ruit verandert.
5. **Vlieger en trapezium**
   - Oefenen:
     - Eigenschappen (4).
     - Vlieger spiegelen (3).
     - Welk punt? (3): kiezen tussen P, Q en R.
     - Kies zelf D (4): elk punt dat de gevraagde figuur oplevert telt als goed.
   - Uitleg: spiegelen in de symmetrieas, gelijkbenig trapezium, rechthoekig trapezium.
6. **Hoeken in vierhoeken**
   - Oefenen: hoekensom 360° (4), rekenen met eigenschappen (4), veelhoeken (3).
     - Eigenschappen: parallellogram, ruit, vlieger, gelijkbenig en rechthoekig trapezium.
     - Veelhoeken: in driehoeken verdelen, (n−2)·180. Op vmbo-T ook regelmatige veelhoeken.
   - Vrij: sleepbaar met hoeken en verdeling in driehoeken.
   - Uitleg: een diagonaal maakt 2 driehoeken (360°), een vijfhoek 3 driehoeken (540°).
7. **Alles door elkaar**
   - Oefenen: een mix van alle soorten (8) en tekenopdrachten (2).
   - Uitleg: drie vragen om een vierhoek te herkennen (evenwijdig? rechte hoeken? even lang?) en een eigenschappentabel van alle vierhoeken.

**Verschil KGT / vmbo-T:**
- KGT krijgt hoeken in veelvouden van 5° en lengtes op halve centimeters.
- vmbo-T krijgt gewone hele graden en lengtes in millimeters.
- "Kan het?" en regelmatige veelhoeken zijn alleen voor vmbo-T.

## Tekenbord en koershoekmeter
**Liniaal**
- De leerling sleept het blauwe eindpunt langs de liniaal. Er zijn ook knoppen −1 mm en +1 mm.
- Speling: 1 mm.

**Passer**
- De leerling stelt de opening in op de liniaal onderaan.
- "Zet op A/B" zet de passer op een punt. "Teken een boog" tekent de boog.
- Het snijpunt moet de leerling zelf aantikken.

**Koershoekmeter (versie 15-10 middag, op verzoek van JT)**
- **Uiterlijk:** precies als JT's eigen app `wiskunde/koershoekmeter.html`:
  - schaal 0–360 met de klok mee;
  - noordpijl met N;
  - rode lijn met rode knop;
  - zwarte draaiknop;
  - koperen naaf.
- **Bediening "zoals op papier":**
  - De leerling sleept het midden naar het hoekpunt (het klikt vast) of verplaatst met de pijltjestoetsen.
  - De leerling draait de hele meter zelf, aan de rand of aan de zwarte knop, tot de noordpijl over de zijde ligt. De meter lijnt **niet** vanzelf uit.
  - De rode lijn draait aan de rode knop. Fijn verstellen gaat met knoppen per 0,5° (meter en rode lijn).
  - Er is een versleepbaar **vergrootglas**. Er staat **geen** getal bij de rode lijn: de leerling leest de schaal af.
  - De leerling sleept een **roze punt** op de rode lijn en drukt op Controleer.
- **Controle:** alleen het resultaat telt, met ±1,5° speling, en het been moet boven de zijde liggen.
- **Feedback** zoals in JT's app: midden niet op het punt, noordpijl niet over de zijde, rode lijn niet goed, of punt niet op de lijn.
- **Tip "360 − hoek":** omdat de schaal alleen met de klok mee loopt, kom je bij hoekpunt A onder AB uit. De leerling moet dan 360 − hoek instellen. Op KGT staat die tip in de opdracht, op vmbo-T pas in de hint.

## Belangrijke keuzes van JT (niet terugdraaien)
- **Opzet:** dezelfde opzet als de reeks Vergelijkingen: niveaukeuze, de drie tabbladen, geanimeerde uitleg en consistente navigatie.
- **Koershoekmeter:** precies zoals in JT's eigen Koershoekmeter-app en zo te bedienen als op papier. JT vond zijn eigen app "heel erg fijn". Zet daarom geen automatisch uitlijnen, geen getallen-aflezing en geen "teken het been"-knop terug.
- **Figuren:** zelf nagetekend, niet uit het boek gekopieerd.
- **Niveaus:** twee niveaus, KGT en vmbo-T.
- **Afspraken site:** die zijn gevolgd, zie de lijst bij Bestanden.

## Wat af is en hoe het getest is
- **Klaar:** alle 7 onderdelen en de overzichtspagina.
- **Automatische test (Playwright + Chromium):**
  - Op beide niveaus worden per oefentabje 2–3 opgaven automatisch opgelost met `window.__solve()`.
  - Ook worden alle uitlegstappen doorgeklikt en worden Vrij proberen geopend.
  - Resultaat: **0 JavaScript-fouten** (`tests/vt1.js`, laatst gedraaid 15-10 na de laatste wijziging).
- **Koershoekmeter:**
  - Getest met echt slepen: de meter op het punt neerleggen, en de foutmelding bij een verkeerde stand.
  - Het draaien, de rode lijn en het roze punt zijn alleen getest via de automatische oplossing, niet met echt slepen. Het vergrootglas is alleen op een schermafbeelding bekeken.
- **Toegankelijkheid:** axe-core 4.10.2 gaf **0 overtredingen** op alle pagina's en tabbladen (`tests/vt3.js`, na het toevoegen van `<main>`).
- **Telefoonbreedte (390 px):** bekeken via schermafbeeldingen. JT bekeek een proefversie op zijn iPhone via een Claude-artifact. De terugkoppeling daarop was het verzoek om de koershoekmeter zoals op papier.
- **Niet getest:** op echte tablets/Chromebooks en met leerlingen.

## Bekende fouten en zwakke plekken
- **Telefoon:**
  - Het tekenbord is daar krap: de meter is ongeveer 2,8 cm en de schaal is dicht op elkaar.
  - Slepen met een vinger is priegelig. Op laptop of tablet werkt het veel beter.
  - Op kleine schermen staan de schaalgetallen alleen per 30°, als de meter kleiner is dan 80 px.
- **Koershoekmeter alleen met de klok mee.** Bij de eerste hoek is "360 − hoek" vaak nodig. Didactisch klopt dat met het instrument, maar het kan leerlingen hinderen.
- **Diagonaal "deelt de hoeken middendoor"** wordt in Vrij proberen niet live gecontroleerd. Het staat alleen in de uitleg en bij de eigenschappen.
- **Zwakke plekken in de opgaven:**
  - In "Welk punt?" liggen de kandidaat-punten soms op één rij.
  - Het assenstelsel is op een telefoon klein en de as-getallen zijn klein.
  - De sectoren in de afscheur-animatie draaien mee, dus de gradentekst kan scheef of op zijn kop staan.
- **Bestandsgrootte:** elke pagina is ±170 kB, omdat de hele motor in elk bestand zit. Er is geen gedeeld JS-bestand.
- **Geodriehoek:** JT's eigen geodriehoek-app is *niet* gebruikt in deze reeks.

## Nog te doen of "later"
- **Geodriehoek:** gebruiken voor evenwijdige lijnen en loodlijnen (1.4/1.5 in het boek: evenwijdige lijnen tekenen bij het parallellogram). Nu wordt het vierde punt met de passer gevonden.
- **Vrij tekenen:** een vrij tekenbord in "Vrij proberen" van Driehoeken tekenen, waar de leerling zelf met koershoekmeter, liniaal en passer tekent. Nu is het daar alleen een geanimeerde constructie bij zelfgekozen maten.
- **Telefoon:** de tekenopdrachten beter bruikbaar maken (groter bord of schermvullende modus).
- **Proefversie:** de artifact-proefversie (claude.ai) bevat de CSS ingebouwd en geen terug.js. Die hoort niet op de site.
- **Gevraagd maar niet volledig gedaan:** "waar mogelijk de gemaakte applicatie over de geodriehoek en de koershoekmeter gebruiken". De koershoekmeter is nagebouwd in dezelfde stijl en bediening, de geodriehoek nog niet.

## Bronnen en licenties
- **Teksten, opgaven, figuren (SVG), animaties en de koershoekmeter-tekening:** zelf gemaakt in dit project.
- **Koershoekmeter:** naar het voorbeeld van JT's eigen app `wiskunde/koershoekmeter.html` (eigen werk van JT).
- **Leerboeken:** de PDF's 2KGT en 2TH (13e druk, deel 1) zijn alleen gebruikt als bron voor inhoud, volgorde en voorbeeldmaten. Er zijn geen afbeeldingen of teksten letterlijk overgenomen.
- **Lettertype:** Atkinson Hyperlegible, via de gedeelde `lettertypen.css` van de site (SIL Open Font License).
- **Externe bronnen:** geen.

## Tegel voor de startpagina
- **Vak:** wiskunde
- **Onderwerp:** meetkunde / vlakke figuren
- **Titel:** Vlakke figuren
- **Soort:** Leerpad
- **Voor de leerling:** "Leer de namen van driehoeken en vierhoeken, reken hoeken uit en teken figuren met liniaal, koershoekmeter en passer. Kies eerst je niveau."
