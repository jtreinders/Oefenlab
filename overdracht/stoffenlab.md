# Overdracht: Stoffenlab-familie (6 labs uit één broncode)

## Oefentoets voor Scheidingslab (#646)

Via **Oefentoets Scheidingsmethoden** ga je vanuit Scheidingslab naar Toetslab.
Het [dekkingsrapport](toetslab-scheidingslab.md) beschrijft de vragen voor
vmbo BB, KB en TL en de koppeling met de uitleg in het lab.

De [Stoffenlab-oefentoets voor vmbo BB, KB en TL](toetslab-stoffenlab.md)
staat in het Toetslab. De vragen over meten en dichtheid verwijzen naar de
uitleg in de onderbouwstand. Vragen over fasen, deeltjes en kookgedrag
verwijzen naar de vmbo-stand.

Deze overdracht hoort bij `overdracht-stoffenlab.zip`. Het gaat om zes labs die uit **één broncode** worden gebouwd (`bronnen/stoffenlab/`). Pas je de bron aan, dan bouw je alle zes opnieuw.

| Lab | Bestand op de site | Vak |
|---|---|---|
| Stoffenlab | `scheikunde/stoffenlab.html` | scheikunde |
| Scheidingslab | `scheikunde/scheidingslab.html` | scheikunde |
| Meetlab | `scheikunde/meetlab.html` | scheikunde |
| Deeltjeslab | `scheikunde/deeltjeslab.html` (+ `img/deeltjeslab.jpg`) | scheikunde |
| Gaslab | `natuurkunde/gaslab.html` | natuurkunde |
| Materialenlab | `natuurkunde/materialenlab.html` | natuurkunde |

Het **Toetslab** is in dezelfde chat gemaakt, maar is een aparte app met een eigen overdracht (`overdracht-toetslab.zip`).

**Formulelab, Massalab, Reactielab en Titreerlab** komen uit een andere chat. Deze labs linken er alleen naar en hebben ze nooit aangepast.

---

## 1. Wat het is en voor wie

Interactieve oefenlabs voor NaSk/scheikunde en natuurkunde. Elk lab heeft per onderdeel drie tabbladen:

- **Oefenen**: rondes van 6 opgaven. Een onderdeel is gehaald bij 5 goed zonder hulp. De hulp past zich aan en vóór sommige vragen komt een voorspelcirkel.
- **Vrij proberen**: een eigen lab per onderdeel.
- **Uitleg**: stap voor stap en geanimeerd, met een afspeelknop ▶/❚❚/↻ in het beeld.

Er is een **niveauknop vmbo / havo-vwo**. Onderdelen met `:h` in `apps.js` zijn alleen havo/vwo. Bij vmbo komt de mol niet voor.

| Lab | Doelgroep | Onderdelen |
|---|---|---|
| Stoffenlab | leerjaar 2–3, vmbo-gt/tl en havo/vwo ("stoffen en mengsels") | Veilig werken · Stofeigenschappen · Dichtheid · Fasen en faseovergangen · Zuivere stof of mengsel · Kookpunt en kooktraject · Soorten mengsels · Chemische reacties · Alles door elkaar |
| Scheidingslab | leerjaar 2–3 | Filtreren, bezinken, centrifugeren · Extraheren en adsorberen · Indampen en destilleren · Kies de goede methode |
| Meetlab | leerjaar 3–4 (chemisch rekenen) | Meten: Grootheden en eenheden, Massa omrekenen, Volume bepalen · Omrekenen: Omrekenen met voorvoegsels, Machten van tien (+ wetenschappelijke notatie) · Rekenen met meetwaarden: Significante cijfers · Rekenen met percentages: Massa- en volumepercentage, Rekenen met een verhoudingstabel |
| Deeltjeslab | leerjaar 4 vmbo-gt/tl, NaSk2, hoofdstuk "Stoffen en deeltjes" | Elementen en verbindingen · Het periodiek systeem · Het atoommodel · Ionen · Metaal, moleculaire stof of zout? · Alles door elkaar |
| Gaslab | natuurkunde | Gas en druk (beide niveaus) · havo/vwo: Gaswetten, Algemene gaswet |
| Materialenlab | natuurkunde | Cohesie, adhesie, capillair (beide niveaus) · havo/vwo: Relatieve rek, Mechanische spanning, Elasticiteitsmodulus |

**Volgorde op het leerpad** (knop "volgende" onderaan, alleen in de siteversie):
- Stoffenlab → Scheidingslab → Meetlab → Deeltjeslab → Formulelab
- Gaslab → Materialenlab

## 2. Versie en datum

- **Versie 16-10-2026**: laatste build in de nacht van 15 op 16 oktober 2026.
- De bestanden in `site/` zijn opnieuw gebouwd uit `bronnen/` en byte voor byte vergeleken: ze zijn gelijk.
- Er is geen intern versienummer. De datum geldt als versie.
- Laatste wijzigingen:
  - Meetlab: "waarom significante cijfers", wetenschappelijke notatie en het onderdeel verhoudingstabel.
  - Deeltjeslab: schillenmodel, delen of geven van elektronen, 3D.
  - Scheidingslab: tekenfoutje bij filtreren verholpen.
- Losse versies (artifacts op claude.ai, alleen om te bekijken): Deeltjeslab v2 en Meetlab v2 van 16-10-2026. De losse versie bouw je met `build.py` (map `out/los/`).

## 3. Belangrijke keuzes van JT (niet terugdraaien)

### Algemeen
- **Nooit verwijzen naar een hoofdstuknummer of methode** in de apps (dus geen "H7" of "§7.6"). Citaat: "Als je van methode verandert of je gebruikt het voor een andere klas, dan wordt dat verwarrend."
- Wél links tussen de labs. Per onderdeel staan knoppen naar een passend ander lab (`MORE` in `apps.js`) en onderaan staat "Andere labs".
- Het Stoffenlab mag niet oneindig uitdijen. Wat er niet echt in hoort, gaat naar een eigen lab. Zo zijn op 14-10-2026 de labs gesplitst: JT koos "optie B", met scheiden als eigen app.
- Overlap met bestaande labs liever in die labs integreren dan dubbel bouwen.
  - Significante cijfers horen in het Meetlab.
  - Taakverdeling:
    - **Deeltjeslab** = wat een stof *is*.
    - **Formulelab** = hoe je een stof *schrijft* (naam ↔ formule, telwoorden, Romeinse cijfers).
    - **Massalab** = rekenen met massa.
    - **Meetlab** = chemisch rekenen.
    - **Toetslab-bank "Stoffen en deeltjes"** = het hele hoofdstuk.
- In deze chat alleen werken aan de apps die in deze chat gemaakt zijn. Formulelab, Massalab, Reactielab en Titreerlab niet aanpassen.

### Site-afspraken (AFSPRAKEN-oefenlab)
- `gedeeld/oefenlab.css` en `data-vak` op `<body>` (scheikunde paars, natuurkunde oranje).
- **Altijd licht.** De eerdere keuze "volgt het apparaat" is vervangen.
- In de siteversie wordt **niets van buiten geladen**. three.js komt uit `../gedeeld/three/three.module.min.js`.
- `terug.js` onderaan.
- Feedback met ✓/✗-symbool.
- Elke app heeft Oefenen, Vrij proberen en Uitleg. Uitleg is minstens stap voor stap en liefst geanimeerd.
- Een subtiele afspeelknop in elk blok met een animatie, met een opnieuw-symbool als hij klaar is.
- Onderaan dezelfde navigatie als op de wiskundepagina's: "← Alle onderdelen" en de volgende app.
- Bestaande bestanden nooit hernoemen. Alleen gewijzigde bestanden leveren, met `WIJZIGINGEN.md` en de tekst voor de startpagina.

### Inhoud en didactiek
- Water als rode O met twee blauwe H. Zout als Na⁺ (groen) en Cl⁻ (paars). In de uitleg over zuivere stof of mengsel wordt suiker gebruikt.
- **Getallen volgen Binas vmbo-kgt** (2e editie): Al 2,70, Fe 7,87, eikenhout 0,78, lood 11,35, glas 2,60, suiker 1,58, paraffine 0,85, zink 7,13, tin 7,28, magnesium 1,74, keukenzout 2,17.
  - Smeltpunt ijzer: 1535 °C. Binas kgt geeft kelvin; de app rekent in °C.
  - Het boek rondt af op 2,7 en 7,9; de app volgt Binas.
  - Natuurkunde: R = 8,31 en T = t + 273.
- **Gevarensymbolen**: de exacte pictogrammen zoals in Binas. Alle negen staan in de uitleg; de vijf uit de leerdoelen hebben een rand en komen in de oefenvragen. Veiligheidsborden uit Binas (gebod, verbod, redding, brand).
- Chemiekaarten zijn bewust vereenvoudigd voor de les: ethanol, aceton, methanol, zoutzuur, natronloog, wasbenzine en kwik.
- Capillair: stijghoogte water ≈ 3 / d cm (d in mm), afgerond.
- **Meetlab, significante cijfers:** begint met **waarom**, naar JT's eigen bordschema's:
  1. 35 mL kan ook 34,5 of 35,49 mL zijn.
  2. 1000 keer meten: 35 000, 34 500 of 35 490?
  3. Telwaarde of meetwaarde.
  4. Het antwoord in 2 significante cijfers: 3,5 · 10⁴ mL.
  5. Tellen vanaf het eerste cijfer dat geen 0 is (12 → 2, 0,0540 → 3).

  Daarna: bij × en : tellen de significante cijfers, bij + en − de decimalen.
- **Wetenschappelijke notatie:** basisgetal tussen 1 en 10 × een macht van 10 (224,45 = 2,2445 · 10²; 0,043 = 4,3 · 10⁻²). Met de tabel 10⁵ … 10⁻² en 10⁻¹ = 1/10¹ = 0,1.
- **Verhoudingstabel** (Meetlab, id `vt`), volgens JT's bord:
  - De 1e kolom is de bekende verhouding (het geheel = 100%).
  - In de laatste kolom staat het getal waarvoor je het percentage uitrekent.
  - Voorbeeld: H in H₂O, 18 u ↔ 100%, 2 u ↔ 11,1%.
- **Deeltjeslab, kern van JT's wens:**
  - Moleculaire stoffen **delen** elektronen (geanimeerd: H₂, Cl₂, HCl, H₂O, NH₃, CH₄).
  - Zouten: het metaal **geeft** elektronen aan het niet-metaal, dat ze **opneemt** (Na → Cl, Be → O).
  - Metalen hebben elektronen die vrij bewegen.
  - "De buitenste ring 'wil' 8 elektronen."
  - Deeltjes zijn waar mogelijk geanimeerd en in **3D, net als in het Formulelab**: draaibaar atoom met schillen, moleculen, zoutrooster en metaalrooster.
- Deeltjeslab volgt het boek en JT's eigen video's:
  - stoffenschema;
  - kleurmethode geel (niet-metaal) + blauw (metaal);
  - proton blauw +, neutron groen, elektron rood;
  - lading/massa-tabel;
  - haakjesmethode.
- Periodiek systeem zoals Binas tabel 34, tot en met Rg (111), zonder lanthaniden en actiniden. Po is een metaal, At een niet-metaal.
- Ionnamen zoals tabel 1 in het boek: koperion, loodion en tinion **zonder** Romeins cijfer; ijzer(II) en ijzer(III) wel.
- In het Deeltjeslab staat de naamgeving met telwoorden alleen kort in de uitleg (NO₂, MgCl₂, lood(IV)sulfaat), met een link naar het Formulelab. Oefenen gebeurt in het Formulelab.

### Vormgeving
- Kalam alleen in de app-titel. De rest is Atkinson Hyperlegible.
- Groen #17703f in plaats van #1f8a4c (audit).
- Formules in knoppen breken niet af (`span.fm`, nowrap).
- Het Deeltjeslab heeft een eigen kaartplaatje (`img/deeltjeslab.jpg`, 480 × 240).

## 4. Wat af is en getest

Alle zes labs zijn af en staan in `site/`. Getest met Playwright en Chromium; de scripts staan in `bronnen/stoffenlab/tests/`.

| Test | Wat hij doet | Uitslag |
|---|---|---|
| `t11.js <app>` | Elke opgave van elk onderdeel op vmbo en havo/vwo automatisch goed beantwoord. Alle uitlegstappen doorgeklikt, alle "Vrij proberen"-labs geopend. | 16-10-2026: 0 fouten in alle zes labs |
| `t2_<app>.js` | Alle animaties automatisch afgespeeld | geen fouten |
| `t13.js <app>` | Breedte 375–390 px: geen horizontaal scrollen in Oefenen, Vrij proberen en Uitleg | meetlab en deeltjeslab 16-10-2026 in orde |
| `shot.js` / `shot3d.js` | Schermafbeeldingen | 3D via een lokale webserver met software-WebGL (swiftshader): atoom, molecuul, zoutrooster en metaal worden getekend |

- Er wordt niets van buiten geladen in de siteversie (gecontroleerd op `googleapis` en `jsdelivr`: 0).

## 5. Bekende fouten en zwakke plekken

- **Elke app bevat de hele broncode** (ongeveer 570 kB per bestand). Het Stoffenlab is 875 kB door de ingebouwde foto's en pictogrammen. Werkt prima, maar is zwaar.
- **3D is alleen getest met software-WebGL**, niet op echte telefoons of Chromebooks. Lukt WebGL of het laden van three.js niet, dan blijft de 2D-tekening staan.
- De 3D-modellen hebben `gedeeld/three/three.module.min.js` op de site nodig. Dat bestand stond er al (van het Formulelab).
- `build.py` heeft **twee vaste paden** (`/home/claude/stoffenlab/oefenlab.css` en `/home/claude/ref/massa.css`). Zie de bouwuitleg.
- `ref/massa.css` is de basisstijl van het **Massalab** (andere chat). Die wordt hier alleen als basis ingelezen.
- **De losse versies (artifacts)** laden Google Fonts en three.js van jsDelivr. Dat mag alleen buiten de site.
- **Overlap Meetlab ↔ Massalab:** het massapercentage van een atoomsoort komt in beide voor. In het Meetlab ligt de nadruk op de verhoudingstabel als methode.
- **Inconsistentie in ionnamen:** het Deeltjeslab volgt het boek (koperion, zonder Romeins cijfer). De Toetslab-bank vraagt bij CuCl₂ om koper(II)chloride. Kies één lijn.
- Binas kgt is niet compleet aangeleverd. Onder meer het vervolg van de tabel gevaarlijke chemicaliën ontbreekt; de app gebruikt 14 stoffen.
- Bij de foto's zijn twee dingen aangenomen: "olie" is de gele vloeistof in de erlenmeyer, "keukenzout" de witte kristallen.
- **Bronfouten** gevonden in het lesmateriaal (niet overgenomen in de app):
  - de definitie van indampen in de notities (gekopieerd van adsorberen);
  - video 11: E(koper) is een factor 10 te klein;
  - video 12: n in gram.
- Voortgang staat per app in localStorage (sleutels met de app-naam). Geen account, dus wissen of een ander apparaat betekent dat de voortgang weg is. De oude voortgang van het Stoffenlab bleef bewaard voor de onderdelen die erin bleven.
- Openen op een onderdeel werkt via `?onderdeel=<id>&tab=uitleg|verken|oefen`. Het Toetslab gebruikt dit.

## 6. Nog op de lijst / "later"

- **Links naar JT's eigen uitlegvideo's** in het Deeltjeslab (en eventueel andere labs). JT: "Dat kan later wel. Nu eerst niet."
  - Aangeleverde video's:
    - "Uitleg H7 Stoffen part 1" (met terugblik op stoffen en mengsels)
    - "part 2" (periodiek systeem)
    - "part 3 Bouw van atomen"
    - "video 4 Verbindingen: het verschil tussen moleculaire stoffen en zouten"
    - "Uitleg formules opstellen van zouten voor klas 4"
    - "Scheikunde 4TL Diagnostische toets H7 vraag 12 en 13"
  - Let op: in de app géén hoofdstuknummer tonen.
- **Startpagina (`onderdelen.js`)** wordt door de site-chat bijgewerkt:
  - De tegel van het Deeltjeslab staat er mogelijk nog niet op. Plaats: vóór het Formulelab.
  - Gaslab en Materialenlab hebben bij natuurkunde nog een **onderwerp** nodig ("stoffen" of "materie").
- **Meer labs** later, bijvoorbeeld een **zoutenlab** (eerder genoemd). Het Deeltjeslab en het Formulelab dekken nu een deel daarvan.
- De rest van Binas kgt aanvullen als JT die aanlevert, onder meer het vervolg van de tabel gevaarlijke chemicaliën.
- 3D testen op echte apparaten van leerlingen.
- De ionnamen tussen Deeltjeslab en Toetslab gelijktrekken (zie hierboven).
- Mogelijk: de dubbele code per app opsplitsen in een gedeeld scriptbestand. Dat is nooit besproken en alleen een idee.

## 7. Bronnen en licenties

**Teksten**
- Alle teksten in de apps zijn eigen formuleringen. Er zijn geen methodeteksten letterlijk overgenomen.
- Gebaseerd op:
  - de videoreeks "Natuurkunde uitleg Stoffen" (delen 1–14);
  - JT's notities en bordschema's (eigen werk);
  - JT's eigen uitlegvideo's over stoffen en deeltjes (JT: "Je mag alles gebruiken uit deze videos");
  - de leerdoelen van zijn methode NaSk2 4TL ("Stoffen en deeltjes") en 3TL ("Stoffen en mengsels").

**Afbeeldingen**
- **Foto's** (alleen in het Stoffenlab, `src/fotos.js`): aluminium, olie, goud, ijzer, koper, keukenzout, suiker, zwavel en een leerling met bril. Gemaakt door JT met Perchance; JT beschouwt ze als rechtenvrij.
- **Gevarensymbolen** (`src/ghs.js`): de GHS-pictogrammen, overgenomen zoals in Binas. De pictogrammen zelf zijn internationale standaardsymbolen (VN-GHS).
- **Veiligheidsborden** (`src/ghs.js`): ISO 7010-pictogrammen, ook uit Binas gehaald. Het gaat om de afbeeldingen uit de Binas-scan; voor openbaar gebruik eventueel vervangen door vrije versies (bijvoorbeeld Wikimedia Commons, publiek domein).
- **Kaartplaatje** `img/deeltjeslab.jpg`: zelf gemaakt (SVG gerenderd met `tests/card.js`).
- **Alle overige tekeningen** zijn zelf getekend in SVG, in de code: deeltjes, opstellingen, PS, schillen.

**Software en lettertypen**
- **3D:** three.js r160 (MIT-licentie), op de site uit `gedeeld/three/`.
- **Lettertypen:** Atkinson Hyperlegible en Kalam (SIL Open Font License), via `gedeeld/oefenlab.css` en `gedeeld/lettertypen/`.

**Getallen**
- Binas vmbo-kgt (2e editie) en Binas tabel 34 (indeling periodiek systeem).

## 8. Tegels voor de startpagina

```js
{ vak:"scheikunde", onderwerp:"stoffen", titel:"Stoffenlab", soort:"Leerpad",
  tekst:"Stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties. Met een leerpad voor vmbo en havo/vwo.",
  bestand:"scheikunde/stoffenlab.html" },
{ vak:"scheikunde", onderwerp:"stoffen", titel:"Scheidingslab", soort:"Leerpad",
  tekst:"Filtreren, bezinken, centrifugeren, extraheren, adsorberen, indampen en destilleren. Met de opstelling én ingezoomd op de deeltjes.",
  bestand:"scheikunde/scheidingslab.html" },
{ vak:"scheikunde", onderwerp:"rekenen", titel:"Meetlab", soort:"Leerpad",
  tekst:"Grootheden en eenheden, omrekenen, machten van tien en wetenschappelijke notatie, significante cijfers en rekenen met percentages en een verhoudingstabel.",
  bestand:"scheikunde/meetlab.html" },
{ vak:"scheikunde", onderwerp:"stoffen", titel:"Deeltjeslab", soort:"Leerpad",
  tekst:"Het periodiek systeem, de bouw van een atoom en hoe ionen ontstaan. Is een stof een metaal, een moleculaire stof of een zout?",
  plaatje:"img/deeltjeslab.jpg", bestand:"scheikunde/deeltjeslab.html" },   // vóór het Formulelab
{ vak:"natuurkunde", onderwerp:"stoffen" /* nog te kiezen: stoffen of materie */, titel:"Gaslab", soort:"Leerpad",
  tekst:"Gas en druk in het deeltjesmodel. Voor havo/vwo ook de gaswetten en de algemene gaswet.",
  bestand:"natuurkunde/gaslab.html" },
{ vak:"natuurkunde", onderwerp:"stoffen" /* nog te kiezen */, titel:"Materialenlab", soort:"Leerpad",
  tekst:"Cohesie, adhesie en capillaire werking. Voor havo/vwo ook rek, spanning en elasticiteitsmodulus.",
  bestand:"natuurkunde/materialenlab.html" },
```

## 9. Opnieuw bouwen

Zie `bronnen/stoffenlab/BOUWEN.md`.

## Kwaliteitsronde 17 oktober 2026 – kooktraject

In `bronnen/stoffenlab/src/verken.js` toonde de mengselstand van labFase dezelfde
26 identieke deeltjes als de zuivere stof. Nu toont de zuivere stof 26 deeltjes
van één soort en het modelmengsel 22 van de hoofdstof plus vier van een tweede
modelstof. De tekst benoemt die vereenvoudiging en maakt duidelijk dat de
trajectgrafiek geen meetcurve van een specifiek water-ethanolmengsel is.
Tijdens verwarmen veranderen alleen fase, ordening en beweging: soorten en
hoeveelheden blijven behouden. De canvasinitialisatie start met eindige
vloeistofsnelheden voordat de beginfase wordt ingesteld.

De gedeelde bron staat ingebouwd in zes gepubliceerde labs; uitsluitend het
betreffende bronblok is daarin bijgewerkt, met behoud van latere
beeldbibliotheek- en 3D-koppelingen. De bestaande bouwgenerator bevat die
latere koppelingen nog niet volledig: een blinde volledige herbouw zou ze
overschrijven. Die reeds bestaande brondrift vraagt een afzonderlijke
bouwcontrole; er is geen brede regeneratie als schijnoplossing uitgevoerd.
`bronnen/tests/kooktraject-browser.py` controleert in Chromium zes
samenstellingen maal vijf fasen, soort-/aantalbehoud en eindige posities.
