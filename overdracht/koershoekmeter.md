# Overdracht: Koershoekmeter

## Wat het is en voor wie
Een oefenapp voor wiskunde (meetkunde, hoeken). Leerlingen meten en tekenen hoeken met een koershoekmeter op het scherm: een schijf met 360 graden met daarop een draaibare rode lijn.

- **Vak:** wiskunde.
- **Doelgroep:** onderbouw, ongeveer klas 1–2. De bronvideo hoort bij Getal & Ruimte (onderbouw). Een niveau (vmbo of havo/vwo) is niet vastgelegd.
- Er is een zusterapp **Geodriehoek** (`wiskunde/geodriehoek.html`). Die is in hetzelfde gesprek gemaakt en heeft een eigen overdracht.

## Bestanden in deze zip
| Bestand | Datum | sha256 |
|---|---|---|
| `site/wiskunde/koershoekmeter.html` | 12 oktober 2026 | `18fdcd599153aab6ac4aa07bb0ef79c2db109720127a4a082ae888ecc19079d5` |

- Er is geen versienummer in het bestand zelf. In Claude is dit artifact "Koershoekmeter oefenen", versie 4.
- In die artifactversie staat het stijlbestand ingebouwd. De siteversie hierboven laadt het via een link.
- Het is één los html-bestand, zonder bronbestanden of build-stap. Daarom is er geen map `bronnen/`.
- Het bestand laadt `../gedeeld/oefenlab.css`. Dat stijlbestand zit niet in deze zip: de versie op de site (met `@import "lettertypen.css"` en het vak biologie) bevat alles wat deze app gebruikt.
- Verder laadt de app niets van buiten.

## Opbouw
Drie tabbladen: **Oefenen**, **Vrij proberen** en **Uitleg**. Het laatst geopende tabblad wordt onthouden in localStorage (`koershoekmeter-tab`). Een tabblad openen met een link kan met `#oefenen`, `#vrij` of `#uitleg`.

### Oefenen
Vier soorten opgaven:
1. **Hoek meten** – een getekende hoek met letters (bijvoorbeeld ∠Q) en een boogje. De leerling vult het aantal graden in.
2. **Hoek tekenen** – één been is gegeven, met een pijltje met de klok mee. De leerling sleept een roze punt tot de hoek klopt.
3. **Koershoek meten** – op een zeekaart (noord is boven): meet de koers van het schip naar een bestemming.
4. **Koers uitzetten** – de koershoek is gegeven. De leerling kiest uit vier plaatsen waar het schip uitkomt.

**Schatstap:** bij Hoek meten en Koershoek meten kiest de leerling eerst 0–90°, 90–180°, 180–270° of 270–360°. Pas daarna wordt de meting gecontroleerd. Bij een foute schatting komt er direct feedback en kan de leerling opnieuw kiezen.

**Hulpniveaus:**
- **Ligt al op het punt** (niveau 1): het midden van de koershoekmeter ligt al op het hoekpunt of het schip.
- **Zelf neerleggen** (niveau 2): de leerling legt de koershoekmeter zelf neer.
- Na 3 goed op rij springt de app automatisch van niveau 1 naar 2. De leerling of docent kan het ook zelf omzetten.

**Knoppen:** Controleer, Hint, Volgende.
- **Hint** kost geen poging. Hij zegt wat er op dat moment nog niet goed ligt.
- **Controleer** beoordeelt het antwoord.
  - Goed is binnen 2°.
  - Na de eerste fout volgt een gerichte uitleg en een tweede poging.
  - Na de tweede fout legt de app de koershoekmeter goed neer en tekent de goede hoek. De opgave telt dan als fout.

**Feedback herkent deze denkfouten:**
- midden niet op het hoekpunt of schip;
- noordpijl niet op een been;
- noordpijl op het verkeerde been, of linksom gemeten;
- rode lijn niet op het andere been;
- noordpijl niet naar het noorden (bij de kaart);
- van bestemming naar schip gemeten (180° ernaast);
- hoek de verkeerde kant op getekend.

**Score:** goed, gemaakt en op rij. De score wordt niet bewaard.

### Vrij proberen
- Een hoek met drie versleepbare roze punten (hoekpunt en twee benen) en de koershoekmeter.
- Er zijn geen opgaven en geen score.
- Een vinkje toont de grootte van de hoek.
- Met de knop "Nieuwe hoek" maak je een nieuwe hoek.

### Uitleg
- **Geanimeerde demonstratie** van de vijf stappen, met ∠B = 115° als voorbeeld. Er zijn knoppen voor Afspelen/Pauzeer, Vorige stap, Volgende stap en Opnieuw, en je kunt op een stap in de lijst klikken. Bij de laatste stap verschijnt het vergrootglas op de plek waar je afleest.
- **Stappenplan voor een koershoek op een kaart:** een tweede stappenplan, als gewone tekst zonder animatie.

### Bediening
- **Muis en aanraking:**
  - sleep het midden om de koershoekmeter te verplaatsen;
  - sleep de rand of de zwarte knop om de hele koershoekmeter te draaien;
  - sleep de rode knop om alleen de rode lijn te draaien.
- **Fijn draaien:** knoppen draaien de koershoekmeter of de rode lijn een halve graad per klik.
- **Toetsenbord:** met de pijltjestoetsen verplaats je de koershoekmeter (1 px, met Shift 10 px). Ook de roze punten zijn met Tab en de pijltjestoetsen te bedienen.
- **Vergrootglas** (aan/uit, versleepbaar): toont het werkblad 2,2 keer zo groot.
- **Vastklikken:**
  - het midden klikt vast op een punt als je het er dichtbij loslaat (uit te zetten met een vinkje);
  - de rode lijn klikt vast op de beginstand (de noordpijl).

## Keuzes van JT (niet terugdraaien)
- **Werkwijze:** die van de video van Getal & Ruimte, in vijf stappen.
  1. Beginstand: rode lijn op de noordpijl.
  2. Midden op het hoekpunt.
  3. Noordpijl op één been. Kies het been waarvan je met de klok mee over het boogje draait.
  4. Rode lijn met de klok mee naar het andere been.
  5. Aflezen.
- **Hele koershoekmeter draait:** niet alleen de rode lijn. Draai je het hele instrument, dan draait de rode lijn mee, net als bij het echte instrument.
- **Uiterlijk:** zoals de foto van de Kangaro-koershoekmeter die JT aanleverde. Een streepje per graad, getallen per 10 en de windrichtingen in het Nederlands (N, NO, O, ZO, Z, ZW, W, NW).
- **Hoek meten op wit ruitjespapier** is de hoofdopdracht. De kaartopdrachten (zeekaart) zijn gebleven als extra opgavetypen.
- **Vergrootglas:** een idee van JT, om het aflezen makkelijker te maken.
- **Vaste indeling** zoals voor alle apps op de site: Oefenen / Vrij proberen / Uitleg, met een stap-voor-stap-uitleg die bij voorkeur geanimeerd is. "Vrij proberen" is de afgesproken naam (dus niet "Verkennen").
- **Punten uit de audit (12 oktober 2026)**, nu in de app:
  - schatstap vóór het meten;
  - opgavetype Hoek tekenen;
  - opbouw in hulp (instrument ligt al op het punt → zelf neerleggen);
  - tekst 17 px en knoppen 44 px;
  - Atkinson Hyperlegible;
  - herschreven stap 3: "Draai de koershoekmeter. Leg de noordpijl op één been van de hoek. Kies het been waarvan je met de klok mee over het boogje kunt draaien.";
  - feedback met ✓/✗/! en de volgende stap;
  - altijd licht, gedeeld stijlbestand.
- **Werkafspraak:** in een chat werkt Claude alleen aan de apps die in die chat gemaakt zijn.

## Wat af is en hoe getest
Getest op 12 oktober 2026 in Chromium (Playwright) via file://, op 1280 × 900 en 390 × 800:
- **Alle drie de tabbladen openen** zonder JavaScript-fouten.
- **Oefenen:**
  - schatten (fout, daarna goed);
  - Hint;
  - twee foute antwoorden: eerst de gerichte feedback, daarna legt de app het instrument goed neer;
  - Hoek tekenen en Koers uitzetten: eerste foute poging met feedback.
- **Vrij proberen:** vinkje en waarde-weergave.
- **Uitleg:** afgespeeld tot het eind. De eindstand klopt (115°).
- **Telefoonbreedte:** geen zijwaarts scrollen.
- **Syntax:** het script is met node gecontroleerd.

Niet getest:
- een opgave volledig góéd oplossen met de muis (het goede-antwoordpad is alleen in de code gecontroleerd);
- aanraking (digibord, tablet, telefoon);
- een schermlezer;
- een echt Chromebook;
- de app op de echte site, met `terug.js` en het stijlbestand van de site.

## Bekende fouten en zwakke plekken
- **Fout pad naar terug.js.** De app laadt `<script src="../gedeeld/terug.js" defer>` direct na `<body>`. Volgens de site-afspraken staat `terug.js` in de hoofdmap: `<script src="../terug.js" defer></script>`, vlak boven `</body>`. Zonder aanpassing verschijnt de link "Alle onderdelen" niet. Dit is één regel om te verplaatsen en aan te passen.
- **Titelletter:** de titel gebruikt "Avenir Next" / "Segoe UI". Die staat niet in `gedeeld/lettertypen.css` en valt dus terug op de systeemletter. Kies eventueel een titelletter uit de site-lettertypen.
- **Afspeelknop:** de afspeelknop van de animatie staat in het zijpaneel, niet in of vlak bij het animatieblok. JT wil een subtiele play/pause-knop (met een herhaalsymbool als de animatie klaar is) in elk blok met een animatie. Dat is nog niet gedaan.
- **Navigatie onderaan ontbreekt:** een knop naar "Alle onderdelen" of het vorige deel, en een knop naar het volgende deel, zoals op de wiskundepagina's.
- **Vergrootglas ligt bovenop:** door het vergrootglas heen kun je het instrument niet vastpakken. De leerling moet het opzij schuiven of uitzetten.
- **Kleine getallen:** op een telefoon (smal scherm) zijn de getallen op de schaal klein. Op een laptop, tablet of digibord zijn ze goed leesbaar.
- **Score wordt niet bewaard:** na herladen staat hij weer op 0.
- **Hulp gaat niet terug:** het hulpniveau gaat automatisch omhoog, maar nooit automatisch terug na fouten.
- **Uitzonderingen in de opgaven:** hoeken vlak bij 0°, 90°, 180°, 270° en 360° (binnen 7°) worden niet gevraagd, zodat de schatting eenduidig is. Bij Hoek tekenen worden 170–190° overgeslagen.
- **Geen schatstap:** Koers uitzetten en Hoek tekenen hebben die niet.
- **Hoek tekenen** telt alleen met de klok mee vanaf het gegeven been. Een hoek die de andere kant op is getekend, telt als fout, met de uitleg waarom.
- **Kaartstappenplan:** het stappenplan voor de kaart in Uitleg is niet geanimeerd.
- **Oude versies niet gebruiken:** `koershoekmeter-los.html` van 11 oktober, met donkere modus en zonder tabbladen, is vervangen.

## Wat nog op de lijst staat of "later"
- Het pad naar `terug.js` goedzetten (zie boven).
- De subtiele play/pause/herhaal-knop in het animatieblok.
- Navigatie onderaan (vorige/volgende deel). Eventueel Koershoekmeter en Geodriehoek als reeks "Hoeken" met doorklikken, zoals bij wiskunde.
- Een animatie voor het kaartstappenplan (koershoek op een kaart).
- Eventueel een schatstap bij Koers uitzetten en Hoek tekenen.
- Eventueel de score lokaal bewaren (alleen als JT dat wil; geen gegevens naar een server).
- Eventueel het hulpniveau terug laten gaan na een paar fouten.
- Aanraking testen op digibord en Chromebook.

## Bronnen en licenties
- **Werkwijze en woorden van de stappen:** naar de uitlegvideo "koershoekmeter" van Meno ("Malta Meno"), gemaakt in samenwerking met Getal & Ruimte. JT leverde de link (`https://share.google/lbPlFMDKpHvwCZNwq`) en screenshots van de transcriptie. De video zelf is niet bekeken.
  - De stappen zijn in eigen woorden opgeschreven. Er is niets uit de video overgenomen behalve de werkwijze.
- **Uiterlijk:** naar een foto van een Kangaro-koershoekmeter die JT aanleverde (`IMG_7672.WEBP`). De foto zit niet in de app. Alles is opnieuw getekend in SVG.
- **Overig:** alle tekeningen, de kaart, de teksten en de code zijn eigen werk. Er zitten geen afbeeldingen, modellen of bibliotheken van anderen in.

## Tegel voor de startpagina
- **Vak:** wiskunde
- **Onderwerp:** Hoeken (meetkunde)
- **Titel:** Koershoekmeter
- **Soort:** Oefenen
- **Tekst:** Meet en teken hoeken met de koershoekmeter. Eerst schatten, dan precies meten, met een vergrootglas om goed af te lezen.

## Integratiecontrole 23 oktober 2026

Uitgevoerd op actuele `main` (`6a8e19e`), in een afzonderlijke branch.
De historische beschrijving hierboven is geen actuele foutenlijst: de losse app
laadt inmiddels `../terug.js` en de gedeelde instrumenttekening.

### Opgeloste verschillen in Driehoeken tekenen

- De rode lijn kan nu over de lijn zelf worden vastgepakt, zoals in de losse app.
  Bij loslaten binnen 1,5° van nul klikt zij op de noordpijl vast.
- Vastklikken van het midden gebeurt bij loslaten met muis/aanraking. Met
  pijltjestoetsen kun je nu van een vastgeklikt punt weg: voorheen trok iedere
  toetsdruk het instrument onmiddellijk terug. Verplaatsen blijft 1 px of,
  met Shift, 10 px; toetsenbordverplaatsing blijft binnen het werkblad.
- Een keuzelijst laat de pijltjestoetsen ook het tekenpunt en vergrootglas
  bedienen. A/D, Q/E en de knoppen voor halve graden blijven beschikbaar.
- Het SVG-vergrootglas wordt met `display:none` verborgen. Het HTML-attribuut
  `hidden` op een SVG-groep verbergt deze niet betrouwbaar in Chromium.
- Zonder expliciete draairichting kiest de beoordeling het hoogste van de twee
  mogelijke benen. De oude keuze testte alleen of één richting positief was;
  bij bijvoorbeeld een basisrichting van 135° koos zij het lagere been.
  Expliciete linksom/rechtsom-opdrachten blijven hun opgegeven kant beoordelen.
  De hint voor 360 min de hoek houdt rekening met de opgegeven draairichting.

### Bewust behouden

- De losse app en `site/wiskunde/koershoekmeter-instrument.js` zijn niet gewijzigd.
  Beide gebruiken al `OefenlabKoershoekmeter.maak`: 360 graadstreepjes, getallen
  per 10°, Nederlandse windrichtingen en dezelfde rode en zwarte knoppen.
  De bronkopie van de instrumenttekening is gelijk aan het sitebestand.
- Het constructiebord gebruikt cm en een omgekeerde y-as; de losse app gebruikt
  schermcoördinaten. De eigen interactie vertaalt naar deze coördinaten en
  behoudt de opeenvolgende constructiestappen, liniaal, passer en snijpunten.
  Deze logica is daarom niet vervangen door die van de meetoefeningen.
- Constructies behouden hun 1,5° tolerantie (de losse meetoefeningen 2°),
  controle op midden/noordpijl/rode lijn en de voorgeschreven kant van het been.
- Schaalbare instrumentgrootte, de knop die het tekenpunt op de rode lijn zet,
  de 2,2× lens en het verslepen van de lens blijven bestaan. De lens neemt
  aanrakingen op haar eigen oppervlak over, net als in de losse app.
- De zeven lespagina's bevatten dezelfde gegenereerde constructiebibliotheek.
  Ze zijn opnieuw gebouwd uit `bronnen/vlakke-figuren/tools.js`; er is geen
  tweede instrumenttekening of nieuwe handmatig onderhouden kopie toegevoegd.

### Reproduceerbare tests

Start `python3 -m http.server 8000 --directory site` en voer met een Python-omgeving
met Playwright uit:

```
python bronnen/vlakke-figuren/tests/koershoekmeter.py
```

Standaard gebruikt de test `/usr/bin/chromium`; wijzig dit met `CHROMIUM`.
Een ander serveradres kan met `OEFENLAB_TEST_URL` (inclusief afsluitende slash).

Geslaagd in Chromium op 1280×900 en 390×900, op telefoonformaat ook via echte
browser-touch-events (CDP):

- 18 combinaties van basisrichting en expliciete draairichting per formaat:
  goede been geaccepteerd, spiegelbeeld afgewezen; plus zes gedraaide
  constructies zonder expliciete draairichting.
- Rode lijn verslepen en op nul vastklikken; midden vastklikken aan/uit;
  zwarte knop slepen zonder de relatieve rode hoek te veranderen.
- Halve graden voor meter en rode lijn; pijltjestoetsen en Shift;
  tekenpunt via toetsenbord; vergrootglas aan/uit en toetsenbordbediening.
- Beide apps openen zonder JavaScript-fouten, externe verzoeken of ontbrekende
  bestanden; geen horizontale scroll op 390 px.
- `python3 tools/controleer.py`: alles in orde (82 HTML-bestanden).

Niet getest op fysieke telefoon, digibord, Chromebook of met schermlezer.
De automatische test monteert de echte constructiestap voor de oriëntatiematrix;
zij is geen volledige leerlingdoorloop van elke willekeurige constructieopgave.

Ook de sitebrede `tools/browsertest.py` is geslaagd: 66 pagina's op beide
schermbreedtes, geen fouten. Uitgevoerd met de geïnstalleerde `/usr/bin/chromium`
via een tijdelijke launcher, zonder het testbestand aan te passen. Alleen de twee
al in `AGENTS.md` genoemde waarschuwingen voor horizontaal scrollen bij
Schakelingenlab en het bijbehorende practicum blijven bestaan.
