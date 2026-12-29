# C2 · Lassen en materiaalbewerking

Opdracht C2, afgebakend tot `site/techniek/laslab/` en een eigen test. Gedeelde bestanden, de catalogus, het logboek en de centrale dekkingsaudit zijn niet gewijzigd. Wat daar nodig is, staat onder [Integratievoorstel](#integratievoorstel).

## Dekking

"Gebouwd" betekent: aanwezig, getest en bekeken in de browser. Een vakdocent heeft het nog niet beoordeeld ([#882](https://github.com/jtreinders/Oefenlab/issues/882)).

| ID | Vindplaats | Status | Nieuw in deze ronde | Blijft over |
|---|---|---|---|---|
| T-037 MIG/MAG | `laslab/` | Gebouwd | Toorts met zwanenhals, gasstroom uit het mondstuk, beeld van dichtbij met contactbuis, kortsluitboog, tussengebied en sproeiboog | Geen pulserende boog |
| T-038 TIG | `laslab/` | Gebouwd | Toorts met keramisch mondstuk, spantang, lasstaaf die in het bad dipt | Wisselstroom alleen in tekst en hulpanimatie |
| T-039 BMBE | `laslab/` | Gebouwd | Kern en bekleding in doorsnede, houder, gas en slak | Verschil tussen soorten bekleding |
| T-040 Puntlassen | `laslab/` | Gebouwd | Koelwater door de elektroden, groeiende lasklont, spatten bij te veel warmte | Elektrodetang zelf |
| T-041 Laserlassen | `verdieping.html#laser` | Gebouwd | Hulp met animatie | Geen praktijkfoto |
| T-042 Autogeen lassen | `verdieping.html#autogeen` | Gebouwd | Staaf voor of achter de vlam, invloed op diepte en breedte, roet en spatten per vlam | Geen praktijkfoto |
| T-043 Onderpoederlassen | `verdieping.html#onderpoeder` | Gebouwd | Praktijkfoto van een las in dikke plaat | Meerdere draden tegelijk |
| T-044 Wrijvingsroerlassen | `verdieping.html#wrijvingsroer` | Gebouwd | Hulp met animatie | Geen bruikbare foto gevonden |
| T-045 Solderen | `fabricagelab/#verbinden`, vergelijking in Laslab | Bestaand, niet gewijzigd | Foto's van zacht- en hardsolderen en vergelijking met lassen | Zie hieronder |
| T-046 Snijbranden | `fabricagelab/#snijbranden`, vergelijking in Laslab | Bestaand, niet gewijzigd | Vergelijking en animatie waarom rvs niet lukt | Zie hieronder |
| T-047 Plasmasnijden | `fabricagelab/#plasma`, vergelijking in Laslab | Bestaand, niet gewijzigd | Praktijkfoto en vergelijking | Zie hieronder |
| T-048 Lasfouten en inspectie | `verdieping.html#lasnaadfouten` tot en met `#radiografisch` | Gebouwd | Hoektaster met kaatsing en diepte, keuze van VT/PT/MT/UT/RT per fout, magneetjuk met spoel, foto van een scheur | Echte foto's van de fouttypen ([#2123](https://github.com/jtreinders/Oefenlab/issues/2123)) |
| T-057 Warmtebehandeling | `fabricagelab/#warmtebehandeling` | Bestaand, niet gewijzigd | In Laslab: structuur, afkoeltijd, hardheid en voorverwarmen rond een las (`#lasstructuur`) | Zie hieronder |

T-045, T-046, T-047 en T-057 staan in Fabricagelab. Dat lab mocht in deze opdracht niet veranderen. Ik heb alleen de opbouw in de code nagelopen en de bestaande modeltest gedraaid. Wat daar opvalt:

- Bij warmtebehandeling zijn hardheid, taaiheid en brosheid woorden, geen getallen. De staalsoort is niet te kiezen. De formules uit `lasstructuur.js` zijn daarvoor te gebruiken.
- Bij solderen zitten zacht- en hardsolderen in één keuzelijst met bouten, klinken en lijmen. Een aparte module met spleet, vloeimiddel en vlam is duidelijker.
- De links vanuit Laslab gaan naar `#verbinden`, `#snijbranden` en `#plasma`. Laat die namen bestaan.

## Wat er veranderd is

- **Van dichtbij** (`toortsen.js`): een lengtedoorsnede per methode die meeloopt met stroom, spanning, snelheid en plaatdikte. Onderdelen zijn aan te klikken en via knoppen met het toetsenbord te kiezen.
- **Vier nieuwe onderdelen** in de verdieping: processen vergelijken (`vergelijken.js`), staal rond de las (`lasstructuur.js`), keuze van de methode en hoektaster (`inspectiekeuze.js`).
- **Vragen**: kenmerken van 8 naar 16, plus vier foto's en vier beelden. Veiligheid van 6 naar 14, lasfouten van 6 naar 14. Binnen een ronde komt geen vraag twee keer. Het beeld verklapt de methode niet meer.
- **Hulpknoppen**: alle 61 uitlegstappen in de verdieping zijn beoordeeld. Bij 16 staat hulp met een eigen animatie. In Lassen zelf kwamen er twee bij.
- **Hersteld**: de lassnelheid werkte niet door in het beeld. Bij een herkenningsvraag stond altijd MIG/MAG in beeld. De animatie liep door als het beeld niet zichtbaar was. De kleur op de gasfles klopte niet met EN 1089-3.

## Onderdelen en werking

| Onderdeel | Wat je ziet | Hangt af van |
|---|---|---|
| Draad, druppels, boog | Kortsluiten, grote druppels of fijne druppels | Stroom en spanning |
| Smeltbad en gestolde las | Diepte, breedte, stolfronten, doorbranden | Warmte-inbreng, plaatdikte, snelheid |
| Warmte-beïnvloede zone | Strook naast het bad, korrels en hardheid | Warmte-inbreng, dikte, staalsoort, voorverwarmen |
| Beschermgas, slak | Gas alleen uit het mondstuk en over de plaat; slak op de las | Methode |
| Puntlas | Aandrukken, stroom, klont, nahouden, openen | Stroom en tijd |
| Hoektaster | Geluidsweg, kaatsing, echo op het scherm | Hoek, plaats van de taster, soort fout |

## Bronnen

- Druppelovergang: [TWI Job Knowledge 4](https://www.twi-global.com/technical-knowledge/job-knowledge/mig-welding-004). Voor draad van 1,2 mm: kortsluitboog van ongeveer 17 V bij 100 A tot 22 V bij 200 A, open boog vanaf ongeveer 27 V bij 250 A. De grenzen in het lab zijn daarvan afgeleid.
- Hardheid en afkoeltijd: Kasuya en anderen, [Nippon Steel Technical Report 65](https://www.nipponsteel.com/en/tech/report/nsc/pdf/n9510.pdf).
- Temperatuurveld: oplossing van Rosenthal voor een bewegende lijnbron, gespiegeld voor de plaatdikte.
- Lasinspectie: [TWI Job Knowledge](https://www.twi-global.com/technical-knowledge/job-knowledge).
- Foto's: herkomst en licentie per bestand in `site/techniek/laslab/beelden/bronnen.csv`. De licentie is steeds op de bronpagina bekeken.

## Grenzen van het model

- Het beeld van dichtbij is een schema. Druppels, draad en gas bewegen sterk vertraagd. De warmtezone is daar geschat.
- `lasstructuur` rekent met één las in een grote, vlakke plaat, vaste stofwaarden, geen smeltwarmte, geen voegvorm en geen tweede laag. De zonegrenzen en de overgang tussen de zones zijn vereenvoudigd. De getallen zijn niet geschikt om een voorwarmtemperatuur te kiezen.
- De hoektaster gebruikt één rechte bundel met vaste breedte, 3,2 mm/µs en een plaat van 20 mm. De echohoogte is relatief.
- De tabel voor de keuze van de methode is kwalitatief, voor gewoon staal en aluminium. De norm en een bevoegde onderzoeker bepalen de echte keuze.
- De hulpanimaties zijn vergelijkingen, geen metingen.

## Simulatiestandaard

- [x] Essentiële onderdelen zijn herkenbaar en bewegen waar dat voor het leerdoel nodig is.
- [x] De werking is zonder lange uitleg te volgen. Details zijn aanklikbaar, met het toetsenbord te kiezen en volgen dezelfde instelling als het overzicht.
- [x] Mondstuk, contactbuis, spantang, elektrode en werkstuk sluiten op elkaar aan.
- [x] Gas stroomt alleen uit het mondstuk en over de plaat. Koelwater blijft in de elektrode. Stroom loopt in een kring.
- [x] Beeld, meetwaarden en oordeel volgen dezelfde toestand. Uitvergroting en vertraging staan bij het beeld of in het docentblok.
- [x] Beweging stopt buiten beeld en bij de instelling voor minder beweging. Er is een pauzeknop.
- [x] Bekeken op 1280 en 390 px, zonder horizontaal scrollen, consolefouten of verzoeken naar buiten.

## Controles

- Nieuw: `node --test bronnen/tests/laslab-verdieping.test.mjs`, 10 tests.
- Bestaand: `laslab`, `uitleghulp-techniek-ronde-10`, `uitleghulp-techniek-ronde-18`, `nakijken`, `techniek-getal`, sessie 25 `model` en `bronnen/uitleghulp/controle.mjs` slagen.
- `oefenen-techniek` heeft twee fouten die ook op `main` staan: `pompenlab/waterslag-demping` en `warmtebehandeling/wijs:Oven`. Ze horen bij andere labs.
- `python3 tools/controleer.py`: geen fouten.
- In de browser doorlopen: alle uitlegstappen van Lassen, twee rondes oefenen, een ronde met alleen het toetsenbord en de uitleg van zes onderdelen uit de verdieping.
- Niet gedaan: `tools/browsertest.py`, een test met een schermlezer, een test op een echte telefoon en een controle door een vakdocent.

## Nog te doen

- Foto's van penetrant, ultrasoon en radiografisch onderzoek. De licenties zijn bekeken, maar Wikimedia beperkte het downloaden. De bestandsnamen staan in de projectmap in `lassen-vrije-beelden.md`. Dit hoort bij [#2123](https://github.com/jtreinders/Oefenlab/issues/2123).
- Vakdocent: [#882](https://github.com/jtreinders/Oefenlab/issues/882). Vraag vooral aandacht voor de grenzen van de boogsoorten, de hardheid rond de las en de keuzetabel.

## Integratievoorstel

Voor sessie 31. Niets hiervan is in deze PR uitgevoerd.

1. **`site/onderdelen.js`**, tegel Lassen. Zoektekst aanvullen met: "Vergelijk twaalf processen, ook solderen en snijden. Onderzoek staal rond de las en kies een onderzoeksmethode voor lasfouten."
2. **`site/leren/labs.js`**: leerdoelen toevoegen over de warmte-beïnvloede zone, de keuze van een onderzoeksmethode en het verschil tussen lassen en solderen.
3. **Sitemap en *Over dit onderdeel***: `verdieping.html` heeft een nieuwe titel. Draai de generator als die de titel overneemt.
4. **`overdracht/logboek.json`**, concept, soort *verbeterd*, onderdeel *Lassen*: "Bij Lassen kun je de las nu van dichtbij bekijken. Je ziet hoe de draad afsmelt, hoe het smeltbad stolt en wat er met het staal ernaast gebeurt. In de verdieping vergelijk je twaalf processen en kies je zelf een onderzoeksmethode voor een lasfout. Er zijn ook nieuwe foto's, vragen en animaties bij de uitleg."
5. **`overdracht/ideeenregister-techniek.md`** en de dekkingsaudit: bij T-037 tot en met T-044 en T-048 verwijzen naar deze pagina.
6. **`bronnen/uitleghulp/controle.mjs`**: kent alleen labs met `modules.js`. Voor `verdieping.html` controleert de nieuwe test de koppeling.
