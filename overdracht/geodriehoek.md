# Overdracht: Geodriehoek

## Wat het is en voor wie
Een oefenapp voor wiskunde (meetkunde, hoeken). Leerlingen meten en tekenen hoeken met een geodriehoek op het scherm.

- **Vak:** wiskunde.
- **Doelgroep:** onderbouw, ongeveer klas 1–2. De bronvideo is van de WiskundeAcademie voor havo/vwo 1. Een niveau (vmbo of havo/vwo) is niet vastgelegd.
- Er is een zusterapp **Koershoekmeter** (`wiskunde/koershoekmeter.html`). Die is in hetzelfde gesprek gemaakt en heeft een eigen overdracht. De twee apps delen bijna alle code-opzet.

## Bestanden in deze zip
| Bestand | Datum | sha256 |
|---|---|---|
| `site/wiskunde/geodriehoek.html` | 12 oktober 2026 | `c5b86cebec8ada516e695296bc374a227754c6742439b46f2add6eca06075f97` |

- Er is geen versienummer in het bestand zelf. In Claude is dit artifact "Geodriehoek oefenen", versie 3.
- In die artifactversie staat het stijlbestand ingebouwd. De siteversie hierboven laadt het via een link.
- Het is één los html-bestand, zonder bronbestanden of build-stap. Daarom is er geen map `bronnen/`.
- Het bestand laadt `../gedeeld/oefenlab.css`. Dat stijlbestand zit niet in deze zip: de versie op de site bevat alles wat deze app gebruikt.
- Verder laadt de app niets van buiten.

## Opbouw
Drie tabbladen: **Oefenen**, **Vrij proberen** en **Uitleg**. Het laatst geopende tabblad wordt onthouden in localStorage (`geodriehoek-tab`). Een tabblad openen met een link kan met `#oefenen`, `#vrij` of `#uitleg`.

### De geodriehoek
Nagetekend naar de beelden uit de video:
- de nul in het midden van de lange kant;
- een liniaal tot 7 cm aan beide kanten, met mm-streepjes;
- een gradenboog met een streepje per graad;
- twee rijen getallen:
  - de binnenste rij, in blauw, loopt rechts van 0 naar links 180;
  - de buitenste rij, op de gele band, loopt andersom;
- de hulplijnen van 45° (gestippeld) en 90°;
- lijntjes per 10° naar de rand.

De geodriehoek draait om de nul.

### Oefenen
Twee soorten opgaven:
1. **Hoek meten:** eerst kiest de leerling scherp of stomp, dat wordt direct beoordeeld. Daarna vult hij het aantal graden in.
2. **Hoek tekenen:** het eerste been is gegeven. De leerling sleept een roze punt tot de hoek klopt. Beide kanten van het been worden goed gerekend.

**Hulpniveaus:**
- **Ligt al op het punt** (niveau 1): de nul ligt al op het hoekpunt, in een willekeurige draaiing.
- **Zelf neerleggen** (niveau 2): de leerling legt de geodriehoek zelf neer.
- Na 3 goed op rij springt de app automatisch naar niveau 2. Het niveau is ook met de hand om te zetten.

**Knoppen:** Controleer, Hint, Volgende.
- **Hint** kost geen poging.
- **Controleer** beoordeelt het antwoord.
  - Goed is binnen 2°.
  - Na de tweede fout legt de app de geodriehoek goed neer en tekent de telboog. De opgave telt dan als fout.

**Feedback herkent deze denkfouten:**
- verkeerd geschat;
- de nul niet op het hoekpunt;
- de lange kant niet langs een been;
- het andere been niet onder de geodriehoek ("draai een halve slag");
- de verkeerde getallenboog afgelezen (180 − de hoek);
- het antwoord past niet bij scherp of stomp.

**Score:** goed, gemaakt en op rij. De score wordt niet bewaard.

### Vrij proberen
- Een hoek met drie versleepbare roze punten en de geodriehoek.
- Er zijn geen opgaven en geen score.
- Een vinkje toont de grootte van de hoek en of hij scherp, recht of stomp is.

### Uitleg
- **Geanimeerde demonstratie** van de vier stappen uit de video, met ∠P = 126° als voorbeeld (net als in de video).
  1. **Scherp of stomp?** Er verschijnt een stippellijn van 90° met een haakje.
  2. **Neerleggen:** de geodriehoek schuift naar P en draait langs een been.
  3. **Tellen:** er loopt een rode boog langs de gradenboog, waarbij 10, 20 en 30 worden omcirkeld.
  4. **Aflezen:** het vergrootglas verschijnt op 126.
- **Knoppen:** Afspelen/Pauzeer, Vorige stap, Volgende stap, Opnieuw, en klikken op een stap.
- **"Twee getallenbogen":** een korte tekst over de twee rijen getallen.

### Bediening
- **Muis en aanraking:** sleep het midden om de geodriehoek te verplaatsen en een van de drie punten om hem te draaien.
- **Knoppen:**
  - een halve graad draaien;
  - "Halve slag" (180°);
  - het vergrootglas (2,2 keer).
- **Toetsenbord:** met de pijltjestoetsen verplaats je de geodriehoek. Ook de roze punten zijn met Tab en de pijltjestoetsen te bedienen.
- **Vastklikken:** de nul klikt vast op het hoekpunt als je hem er dichtbij loslaat. Dit is uit te zetten.

## Keuzes van JT (niet terugdraaien)
- **Apart onderdeel:** de geodriehoek is een eigen app, los van de koershoekmeter. Dat vroeg JT uitdrukkelijk.
- **Werkwijze:** die van de video van de WiskundeAcademie, in vier stappen.
  1. Is de hoek scherp of stomp?
  2. Leg de geodriehoek met de nul op het hoekpunt en de lange kant langs een been. Het andere been ligt onder de geodriehoek.
  3. Loop vanaf dat been langs de gradenboog: 10°, 20°, 30°, … tot het andere been.
  4. Lees af en controleer met scherp/stomp.
- **Schatten vóór het meten (scherp of stomp)**: dit is een vaste stap, zoals in de video. Het is ook een sterk punt uit de audit.
- **Uiterlijk:** de schaal is nagetekend zoals in de screenshots van de video: blauwe binnenste getallen en een gele band met de buitenste getallen.
- **Vergrootglas:** een idee van JT, om het aflezen makkelijker te maken.
- **Vaste indeling** zoals voor alle apps: Oefenen / Vrij proberen / Uitleg, met een geanimeerde stap-voor-stap-uitleg.
- **Punten uit de audit (12 oktober 2026)**, nu in de app:
  - opgavetype Hoek tekenen;
  - opbouw in hulp;
  - tekst 17 px en knoppen 44 px;
  - Atkinson Hyperlegible;
  - feedback met ✓/✗/! en de volgende stap;
  - altijd licht, gedeeld stijlbestand.
- **Werkafspraak:** in een chat werkt Claude alleen aan de apps die in die chat gemaakt zijn.

## Wat af is en hoe getest
Getest op 12 oktober 2026 in Chromium (Playwright) via file://, op 1280 × 900 en 390 × 800:
- **Alle drie de tabbladen** werken zonder JavaScript-fouten.
- **Oefenen:**
  - schatten (fout, daarna goed);
  - Hint;
  - twee foute antwoorden: eerst gerichte feedback, daarna legt de app de geodriehoek goed neer en tekent de telboog;
  - Hoek tekenen: hint en twee foute pogingen.
- **Vrij proberen:** vinkje en waarde-weergave.
- **Uitleg:** afgespeeld tot het eind, met de eindtekst "∠P = 126°". Vorige stap en Opnieuw werken.
- **Telefoonbreedte:** geen zijwaarts scrollen.
- **Syntax:** het script is met node gecontroleerd.

Niet getest:
- een opgave volledig góéd oplossen met de muis;
- aanraking;
- een schermlezer;
- een echt Chromebook;
- de app op de echte site met `terug.js` en het stijlbestand van de site.

## Bekende fouten en zwakke plekken
- **Fout pad naar terug.js.** De app laadt `<script src="../gedeeld/terug.js" defer>` direct na `<body>`. Volgens de site-afspraken moet dat `<script src="../terug.js" defer></script>` zijn, vlak boven `</body>`. Zonder aanpassing verschijnt de link "Alle onderdelen" niet.
- **Titelletter:** de titel gebruikt "Avenir Next" / "Segoe UI". Die staat niet in `gedeeld/lettertypen.css` en valt dus terug op de systeemletter.
- **Afspeelknop:** de afspeelknop staat in het zijpaneel, niet in of vlak bij het animatieblok (gewenst: een subtiele play/pause/herhaal-knop in het blok).
- **Navigatie onderaan ontbreekt:** vorige/volgende deel en "Alle onderdelen".
- **Hoeken in de opgaven:** de app maakt hoeken van 15° tot 170° en slaat 85°–95° over, zodat scherp of stomp altijd duidelijk is. Rechte hoeken, gestrekte hoeken en hoeken groter dan 180° komen niet voor.
- **Weggelaten op de geodriehoek:** de evenwijdige lijnen en de schaalverdeling op de korte zijden. Die spelen bij het meten van hoeken geen rol.
- **Kleine getallen:** op een smal telefoonscherm zijn de getallen op de gradenboog klein.
- **Vergrootglas ligt bovenop:** door het vergrootglas heen kun je de geodriehoek niet vastpakken.
- **Hoek tekenen** heeft geen schatstap.
- **Score wordt niet bewaard.**
- **Hulp gaat niet terug:** het hulpniveau gaat nooit automatisch terug.
- **Oude versie niet gebruiken:** `geodriehoek-los.html` van 11 oktober, met donkere modus en zonder tabbladen, is vervangen.

## Wat nog op de lijst staat of "later"
- Het pad naar `terug.js` goedzetten.
- De subtiele play/pause/herhaal-knop in het animatieblok.
- Navigatie onderaan. Eventueel samen met Koershoekmeter een reeks "Hoeken" met doorklikken.
- Eventueel rechte hoeken, gestrekte hoeken en hoeken groter dan 180° (meten via 360° min de hoek).
- Eventueel een schatstap bij Hoek tekenen.
- Eventueel de score lokaal bewaren (alleen als JT dat wil).
- Aanraking testen op digibord en Chromebook.

## Bronnen en licenties
- **Werkwijze, voorbeeld en stappen:** naar de video "De geodriehoek - Hoe meet je een hoek? (havo/vwo 1)" van de WiskundeAcademie (`https://youtu.be/ud2Fy1fMkGY`). JT leverde screenshots van de transcriptie en van de video. Claude kon de video en de transcriptie niet zelf ophalen.
  - De stappen zijn in eigen woorden opgeschreven, dicht bij het stappenplan in de video.
  - Het voorbeeld ∠P = 126° komt uit de video.
- **Overig:** de geodriehoek is opnieuw getekend in SVG naar de beelden. Er is geen beeldmateriaal van de WiskundeAcademie overgenomen, ook geen logo. Alle tekeningen, teksten en code zijn eigen werk. Er zitten geen afbeeldingen, modellen of bibliotheken van anderen in.

## Tegel voor de startpagina
- **Vak:** wiskunde
- **Onderwerp:** Hoeken (meetkunde)
- **Titel:** Geodriehoek
- **Soort:** Oefenen
- **Tekst:** Meet en teken hoeken met de geodriehoek. Kies eerst of de hoek scherp of stomp is, en lees dan af op de goede getallenboog.
