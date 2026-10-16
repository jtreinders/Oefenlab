# Overdracht: Spijsverteringslab

## Wat het is en voor wie
Een HTML5-oefenapp over het spijsverteringsstelsel voor **biologie**, onderbouw en bovenbouw vmbo (ook bruikbaar bij NaSk/biologie in leerjaar 1–4). Leerlingen:
- volgen de weg van het voedsel van mond tot anus;
- klikken op organen in een 2D-plaat of een 3D-torso en zien per orgaan een animatie van wat daar gebeurt;
- leren hoe enzymen werken: slot en sleutel, temperatuur en pH;
- oefenen met rondes van 10 vragen.

Met de knop **Onderbouw/Bovenbouw** ziet de onderbouw "enzym 1, 2, 3" in plaats van de echte enzymnamen.

## Versie en datum
- **Versie 4, 13 oktober 2026.** Dit is de nieuwste versie: daarna is er niets meer veranderd.
- Hetzelfde als `spijsverteringslab-site.zip` van 13 oktober en als het artifact "Spijsverteringslab" (versie 4).
- Gecontroleerd: `bronnen/spijsverteringslab/build.sh` bouwt byte-voor-byte hetzelfde `spijsverteringslab.html`.

## Bestanden in deze zip
- `site/biologie/spijsvertering/`: de app zoals hij op de site moet staan.
  - Ik heb de map `biologie/spijsvertering/` gekozen volgens `AFSPRAKEN-oefenlab_2.md` ("een app van meerdere bestanden krijgt een eigen map, bijvoorbeeld `biologie/spijsvertering/`").
  - **Controleer of de site-chat hem op 13 oktober echt daar heeft gezet.** De zip van toen had een map `spijsverteringslab/`.
  - De pagina zelf heet `spijsverteringslab.html`. Alle verwijzingen zijn relatief, dus de map moet compleet blijven.
- `bronnen/spijsverteringslab/`: bronbestanden, het bouwscript, assets, hulpscripts en bronbeelden. Zie `BOUWEN.md` daar.

## Belangrijke keuzes van JT (niet terugdraaien)
**Inhoud en didactiek**
- Er komt geen AI-achtig plaatje. In een ChatGPT-plaatje zaten de lever en de maag te hoog en werd de werking van enzymen niet uitgelegd. Organen moeten anatomisch op de goede plek staan, en de enzymwerking moet uitgelegd worden.
- **Tabbladen:** Oefenen · Vrij proberen · Uitleg, in deze volgorde, net als de andere labs.
  - JT koos zelf "Vrij proberen", niet "Verken" en niet "Probeer zelf".
  - De eerste keer opent de app op **Uitleg**; daarna onthoudt hij het laatste tabblad. Open vraag: openen de andere labs op Oefenen?
- **Uitleg** begint met een geanimeerde **Stap voor stap** in 8 stappen: mond, slokdarm, maag, twaalfvingerige darm, dunne darm, dikke darm, endeldarm en anus, en een samenvatting.
  - Bediening: Vorige, Volgende, Speel alles af en klikbare stapbolletjes.
  - Rechts zoomt de plaat in op het orgaan, met een bewegend hapje en een spoor. Bij de twaalfvingerige darm stromen gal en alvleessap erbij.
  - Links staat korte B1-tekst met een mini-animatie.
  - Daaronder staat de bestaande uitleg: weg van het voedsel, vier soorten processen, hulporganen, enzymen met tabel.
- **Vrij proberen** heeft twee delen.
  - **Spijsverteringsstelsel:** klik op een orgaan om in te zoomen met uitleg en animatie, start "Laat een hapje reizen" (eerst een voorspelvraag: "In welk orgaan blijft het hapje het langst?"), of wissel tussen **2D en 3D**.
  - **Enzymlab:** slot en sleutel (enzym en voedingsstof kiezen) en temperatuur/pH met schuifknoppen en grafieken. Boven 55 °C raakt het enzym blijvend kapot; kou maakt het alleen traag. Bij beide staat een voorspelprompt.
- **Oefenen:** rondes van 10 vragen, gehaald bij 8 goed.
  - Per ronde 4 aanwijsvragen op de plaat (17 in de pool), 4 meerkeuzevragen (24 of meer in de pool, met uitleg) en 2 volgordevragen.
  - De vragen staan door elkaar (gemengde herhaling).
- **Onderbouw/bovenbouw:**
  - Onderbouw: enzym 1 = zetmeel (speekselamylase/amylase), enzym 2 = eiwit (pepsine/protease), enzym 3 = vet (lipase).
  - Bovenbouw: de echte namen; maltase heet in de onderbouw "darmenzymen".
  - Alle teksten gebruiken placeholders `{amy} {amy2} {pep} {prot} {lip} {malt}` via `tx()`.
- Gal is **geen** enzym. Dat staat er overal expliciet bij (gal emulgeert vet).

**Beeld**
- **2D-plaat:** de schematische plaat van Mariana Ruiz (Wikimedia Commons), met de Engelse labels eruit gehaald en Nederlandse labels eroverheen. De labels kun je aan- en uitzetten.
  - JT koos deze uit vijf aangeleverde afbeeldingen.
  - Afgevallen: zelfgetekende SVG ("verhoudingen kloppen niet, organen lijken nep, hoofd klopt niet"), een atlasplaat uit een lesmethode (rechten onzeker, lage resolutie), een 3D-render zonder lever, galblaas en alvleesklier, een render met skelet en een app-schermafdruk.
  - Hoofd en hals zijn van opzij getekend; dat is bewust.
- **3D:** het model "torso with removable organs" van JT.
  - Het model was **gespiegeld** (hart en maag rechts) en is in de breedte omgeklapt. **Niet terugdraaien.**
  - Uit het model komen lever, maag (met begin slokdarm), dunne darm en dikke darm. Hart, longen, nieren, vaten en luchtpijp staan grijs-doorzichtig als oriëntatie, de torsohuid op 30 % zichtbaar.
  - Zelf toegevoegd, op de echte organen geplaatst: slokdarm, twaalfvingerige darm (C-bocht), alvleesklier, galblaas met galgang, endeldarm met anus.
  - De **mond** is ook in code gebouwd: tandvlees, snijtanden en kiezen, tong en 3 paar speekselklieren. Hij staat los boven de hals, omdat het torso geen hoofd heeft, en sluit via de keelholte aan op de slokdarm. Hij kauwt tijdens de hapjesreis en bij hover.
  - **Klik in 3D:** de camera zoomt vloeiend in en het orgaan gaat over in een **opengesneden 3D-model met animatie**, bijvoorbeeld:
    - twaalfvingerige darm: gal en alvleessap komen erbij, vetdruppels worden kleiner;
    - maag: kneden, maagsap en pepsine, maagportier;
    - slokdarm: peristaltiek met kringspieren.

    De overige zeven organen hebben ook een eigen animatie. Labels in de stijl van 2D.
- JT wil bij beeld **eerst een voorstel zien** voordat er gebouwd wordt.
- **Stijl overal hetzelfde.** Vormgeving volgens de audit van 12 oktober:
  - Atkinson Hyperlegible voor alle tekst, Kalam alleen in de titel (h1).
  - 17 px tekst, regelafstand 1,5, maximaal 68 tekens per regel.
  - Knoppen minstens 44 px hoog, focusring van 3 px in de inktkleur.
  - Feedback altijd met ✓/✗ plus een vetgedrukt oordeel.
  - Groen #17703f, fout #b3261e, inkt #16233b, zacht #55647e, lijn #c9d4e5.
  - Chips niet in hoofdletters.
- **Afspeelknop** (pauze, play, en replay als het klaar is), klein en rechtsboven, in **elk** blok met een animatie: Stap voor stap (plaat en mini), detailkaart, beeld in Vrij proberen (hapjesreis en 3D-detail) en beide enzymanimaties.
- **Navigatie onderaan:** "← Alle onderdelen" naar `/biologie`, plus een knop naar het volgende onderdeel. Die is in te stellen in `PNAV` in `c_core.js` en staat nu leeg.
- Niets van buiten laden: lettertypes en three.js r128 zitten lokaal in de map.

**Werkwijze**
- Werk in een chat alleen aan de apps die in die chat gemaakt zijn.
- Sla tussendoor op (JT zat aan zijn gebruikslimiet).

## Wat af is en getest
Getest op 13 oktober in Chromium (Playwright, headless, WebGL via SwiftShader), op 1280 × 900 en 390 × 800 px. Zo getest:
- Geen JavaScript-fouten in de console.
- Alle tabbladen doorlopen.
- Stap voor stap: volgende en pauze.
- Hapjesreis in 2D met voorspelvraag en feedback; de afspeelknop wordt aan het eind "opnieuw".
- 3D geladen, met inzoomen op alle 10 organen en de mond (screenshots bekeken), en de hapjesreis in 3D.
- Enzymlab en quiz in onderbouw- en bovenbouwstand.
- Geen zichtbare knop lager dan 40 px; op 390 px schuift niets zijwaarts.
- Bouwscript gecontroleerd: levert exact de geleverde pagina.

**Niet getest:** een echt Chromebook, digibord of telefoon, aanraken (draaien in 3D met de vinger), trage schoolwifi, een schermlezer, axe-toegankelijkheidstest en echte leerlingen.

## Bekende fouten en zwakke plekken
1. **Volgt de nieuwe site-afspraken (`AFSPRAKEN-oefenlab_2.md`, opgesteld na deze levering) nog niet:**
   - Geen `../../gedeeld/oefenlab.css`; alle CSS staat in de pagina.
   - Eigen kopieën van de lettertypes (`fonts/`) en three r128 (`js/`) in plaats van `../../gedeeld/lettertypen.css` en `../../gedeeld/three-r128/`.
   - Geen `<script src="../../terug.js" defer>` en geen `data-vak="biologie"` op `<body>`.
   - **Donkere modus volgt het apparaat**, terwijl de afspraak nu "altijd licht" is.
   - Actiekleur #2c7a67 (teal) in plaats van de biologie-vakkleur **#15803d**.
   - De link "Alle onderdelen" is absoluut (`/biologie`).
2. **3D-model zelf:**
   - Toegevoegde organen staan op geschatte plekken (berekend uit maagmond, maagportier, leverbox en laagste punt dikke darm). De twaalfvingerige darm en alvleesklier kunnen deels door de dunne darm steken.
   - De slokdarm is door het doorzichtige hart heen zichtbaar.
   - De mond zweeft boven de hals (geen hoofd).
   - De maag van het model is erg lang en hangt laag; lever en maag overlappen weinig.
   - Het 3D-canvas is niet met het toetsenbord te bedienen; organen zijn daar alleen met de muis of via de lijst in de uitlegkaart te kiezen.
3. **Laden:** `spijsvertering-torso.js` is 3 MB (base64). Die wordt pas geladen bij de eerste keer 3D, maar dat kan op trage wifi even duren.
4. **2D-plaat:**
   - Het is een raster van 1410 px; ver ingezoomd wordt hij zacht.
   - De klikgebieden van twaalfvingerige darm en alvleesklier overlappen; de alvleesklier ligt erboven.
   - Bij aanwijsvragen in de quiz is een fout aangeklikt orgaan niet zichtbaar gedimd. Alleen het goede orgaan licht op.
5. **Teksten in de mini-animaties (SVG):**
   - Soms afgekapt, bijvoorbeeld "Speeksel: speekselamylase (chemisch)" in de mond-animatie in bovenbouwstand.
   - Tekst in die figuren is klein (11–13 px, met de figuur mee geschaald).
6. 3D-labels kunnen op smalle schermen over elkaar vallen.
7. Overbodig bestand: `d_explore.js` (oude versie 1) zit niet in de bronnen en wordt niet gebruikt.
8. localStorage-sleutels (allemaal met voorvoegsel `spijsvertering-`): `tab`, `sub`, `dim`, `niveau`, `quiz` (rondes en beste score).

## Nog op de lijst / "later"
- Aanpassen aan `AFSPRAKEN-oefenlab_2.md` (zie fouten, punt 1). Overleg eerst met JT over twee dingen:
  - "altijd licht" in plaats van donkere modus;
  - de vakkleur biologie #15803d.
- **Mond in 3D vervangen** door het Sketchfab-mondmodel waar JT afbeeldingen van stuurde, zodra hij de **.glb** aanlevert.
- **2D-plaat scherper:** JT zou "Digestive system without labels.svg" van Wikimedia Commons downloaden (vector, zonder labels). Vanuit de werkomgeving was Wikimedia niet bereikbaar.
- **Eerste tabblad:** gelijktrekken met de andere labs (Uitleg of Oefenen).
- **Navigatie onderaan:** controleren of `/biologie` het goede adres is, en "volgende" invullen zodra er meer biologie-onderdelen zijn.
- Eerder genoemd, nog niet gedaan:
  - leerpad met hulp die zich aanpast, zoals in Formulelab;
  - onderdeel over voedingsstoffen (koolhydraten, eiwitten, vetten, met testjes).
- `intestines.glb` (alleen darmen, door JT aangeleverd) is niet gebruikt; die zit al in het torso.
- Verder gesuggereerd maar niet besproken:
  - teksten verder naar B1 herschrijven;
  - toetsenbordbediening in 3D;
  - een kijk- of werkblad bij de hapjesreis.

## Bronnen en licenties
- **2D-plaat:** Mariana Ruiz Villarreal (LadyofHats), "Digestive system diagram" (en), Wikimedia Commons, **publiek domein**. Labels verwijderd en lichaamslijn aangevuld door ons.
- **3D-torso:** het bestand "torso with removable organs" (Blender-export), aangeleverd door JT als rechtenvrij.
  - De huid heet in het bestand "MakeHuman CC0 torso shell", dus die is CC0.
  - De herkomst en licentie van de organen in het model zijn niet apart nagegaan. **Controleer de bronpagina van het model.**
- **three.js r128** en **GLTFLoader:** MIT-licentie.
- **Lettertypes:** Atkinson Hyperlegible en Kalam, SIL Open Font License (via @fontsource).
- **Alle teksten, vragen, 2D-mini-animaties en 3D-detailmodellen:** eigen werk (JT met Claude).
- Niet gebruikt, alleen als inspiratie bekeken: stockbeelden met watermerk (Dreamstime), de atlasplaat met signatuur "MZ" uit een lesmethode, het ChatGPT-plaatje, app-schermafdrukken en de beelden van het Sketchfab-mondmodel.

## Tegel voor de startpagina
- **Vak:** biologie
- **Onderwerp:** spijsvertering
- **Titel:** Spijsverteringslab
- **Soort:** Simulatie
- **Voor de leerling:** "Volg een hapje boterham van je mond tot je anus. Klik op een orgaan in 2D of 3D en zie wat daar gebeurt, ontdek hoe enzymen werken en test jezelf."
- **Kaartbeeld:** een uitsnede van `spijsvertering-plaat.jpg`, bijvoorbeeld maag, lever en darmen.
