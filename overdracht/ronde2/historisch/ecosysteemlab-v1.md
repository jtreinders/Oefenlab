# Overdracht: Ecosysteemlab

Overdracht van de chat "Ecosysteemlab" uit het Claude-project "Ombouwen tot HTML5" naar het project "Website Oefenlab" (repository jtreinders/Oefenlab). Dit document is het enige geheugen dat van die chat overblijft.

## In het kort

| | |
|---|---|
| Naam | **Ecosysteemlab** (werktitel van Claude, door JT nog niet bevestigd) |
| Soort | Spel (turn-based serious game), geen oefenapp |
| Vak | Biologie |
| Onderwerp | Ecologie: voedselwebben, trofische niveaus, biomassapiramide, 10%-regel, koolstof- en stikstofkringloop |
| Niveau | Simpele spelvorm voor vmbo, complexe spelvorm ook voor havo/vwo (keuze van JT: "beide") |
| Leerjaar | Niet vastgelegd in het gesprek |
| Bestand op de site | `site/biologie/ecosysteemlab.html` (één bestand, ±97 kB) |
| Versie | v1 van 14 oktober 2026, 21:04. Sindsdien niet veranderd: op 16 oktober 2026 opnieuw gebouwd, uitkomst byte-voor-byte gelijk (md5 `3901f3346f5a3fec018ff0beba262be9`) |
| Artifact | "Ecosysteemlab", https://claude.ai/artifact/8wTHpv9PNpjMvZREecMdE9 (versie 1, privé) |
| Bronnen | `bronnen/ecosysteemlab/` (zie LEESMIJ.md daar) |

## Wat de app is

De leerling bestuurt een ecosysteem van zestien soorten in een **Nederlands bos** (Veluwe) of in **de Noordzee**. Elke ronde is één jaar. Per ronde kan de leerling:

- de omgeving veranderen met drie schuifjes: zonlicht, neerslag of zoetwaterinstroom, en houtkap en jacht of visserij;
- één gebeurtenis kiezen (vijf per leefgebied);
- op **Volgende ronde** klikken.

Daarna laat de app zien wat er veranderde en waarom:

- een **voedselweb** met balkjes per soort (biomassa ten opzichte van de start). Klik je op een soort, dan lichten de prooien groen en de vijanden rood op. De dikte van een pijl laat zien hoeveel er gegeten wordt ten opzichte van normaal;
- een **logboek** op schriftpapier met per ronde de vijf grootste veranderingen en de oorzaak, bijvoorbeeld "Konijn −59%: getroffen door infectieziekte";
- een **lijngrafiek** van het verloop, per groep of per gekozen soort met zijn prooien en vijanden;
- een **biomassapiramide** op logaritmische schaal, met de start als stippellijn;
- een blok **"Waar blijft het voedsel?"**: welk deel van alles wat gegeten is lichaam werd, ademhaling (CO₂ en warmte) of ontlasting;
- alleen in de **complexe spelvorm** een blok **Kringlopen**: koolstof en stikstof verdeeld over biomassa, dode resten, CO₂ en nitraat, en wat is afgevoerd. Het blok rekent elke ronde zichtbaar na dat de massabalans klopt;
- alleen in de **Noordzee** een **zuurstofmeter** voor de zeebodem;
- vijf **prestaties** (badges) met een melding als je er een behaalt;
- een **uitlegvenster** ("Hoe werkt het?") met de theorie en een schema van de 10%-regel.

## Hoe het zo gekomen is

1. JT liet Gemini een prompt schrijven voor een ecologiegame. Die staat in `bronnen/ecosysteemlab/voorwerk-gemini-prompt.txt`.
2. JT vroeg Claude eerst om feedback op die prompt. De belangrijkste kritiek:
   - de "oceaan" mengde Noordzee-, koraalrif- en kelpsoorten;
   - de 10%-regel was verkeerd: 90% ging naar de dode resten in plaats van grotendeels naar ademhaling;
   - de "dode zone" kon niet werken zonder zuurstof in het model;
   - er ontbrak een tabel van wie wie eet;
   - de dempingsfactoren in de eerste 3 rondes verbloemden een instabiel model;
   - er was geen grafiek over de tijd en geen uitleg waarom iets gebeurde;
   - de prompt gebruikte Tailwind en FontAwesome via een CDN, wat in strijd is met de site-afspraken.
3. JT koos daarna:
   - **beide niveaus**;
   - de **Noordzee** in plaats van de oceaan, met passende organismen zodat het web klopt en werkt;
   - **eerst een game**, net als Reflections en Boerenlab;
   - Claude mocht **"waar nodig aanpassingen doorvoeren om het wiskundig en inhoudelijk kloppend te krijgen"**.
4. Claude bouwde de app in één keer (14 oktober 2026). JT heeft daarna geen wijzigingen gevraagd. Op 16 oktober volgde deze overdracht.

## Keuzes die niet teruggedraaid mogen worden

### Door JT gemaakt
- Er zijn **twee spelvormen**: simpel (alleen het voedselweb) en complex (met kringlopen en reducenten).
- De oceaan is **de Noordzee**, met soorten die daar echt samen voorkomen. **Geen koraalrif, kelp, haai of orka.**
- Het is **een game**. Er komen dus **geen tabbladen Oefenen / Vrij proberen / Uitleg**, zoals in de oefenapps. De uitleg staat in een venster.
- De inhoud moet **inhoudelijk en wiskundig kloppen**. Waar de prompt van Gemini fout was, is die bewust verlaten.

### Door Claude gemaakt binnen die opdracht (door JT niet tegengesproken, wel nooit expliciet bevestigd)
- **Bos = Nederlands loofbos, zoals op de Veluwe**, met de wolf (sinds 2019 terug) en het edelhert.
- **Vervangen soorten:** "Haai/Orka" → gewone zeehond. Koraalalgen, kelp, papegaaivis, groene zeeschildpad en koraalvlinder → zeewier, slikalgen, wadslakje, rotgans en zandspiering. Krabben → strandkrab.
- **10%-regel goed uitgelegd:** hooguit 10% van het voedsel wordt eigen lichaam (zoogdieren en vogels 4%), 20–55% wordt ontlasting (dode resten) en de rest gaat via ademhaling naar CO₂ en warmte. Dit is een kernpunt van de didactiek. Laat 90% niet "naar detritus" gaan.
- **Er zit zuurstof op de zeebodem in het model** (in beide spelvormen), zodat eutrofiëring tot een dode zone kan leiden. Bodemdieren zijn er verschillend gevoelig voor: zeester en zee-egel het meest, de mossel het minst.
- **Te veel stikstof is ook slecht:** grassen verdringen de bosbes. Dit is een bewuste verwijzing naar de stikstofkwestie.
- **De start is een exact evenwicht.** Alle parameters worden teruggerekend uit het gekozen evenwicht. Er zijn geen dempingsfactoren. Als je niets verandert, blijft alles op 100%.
- **Gesloten massabalans** in de complexe spelvorm. Wat de mens weghaalt of toevoegt (hout, vis, kunstmest, de explosie van rupsen) en stikstof die uitspoelt of als N₂ ontsnapt, wordt apart bijgehouden.
- **Uitsterven:** een soort sterft uit onder 2% van de start (planten 1%) en komt niet terug.
- **Logboek met oorzaken:** de leerling moet kunnen lezen waarom iets gebeurt. Dit was een van de punten van kritiek op de prompt.
- **Vormgeving:**
  - in de stijl van de andere labs: Kalam voor de titel, Atkinson Hyperlegible voor de tekst, Share Tech Mono voor getallen;
  - altijd licht;
  - accentkleur bos #15803d (de vakkleur van biologie), Noordzee #1d5f8a;
  - het logboek op schriftpapier met een rode kantlijn;
  - op het startscherm twee getekende SVG-kaarten (bos en zee) als keuzeknoppen.
- **Siteversie volgens AFSPRAKEN-oefenlab:** `../gedeeld/oefenlab.css`, `<body data-vak="biologie">`, `../terug.js` vlak boven `</body>`, niets van buiten. De app gebruikt grotendeels zijn eigen CSS-klassen (de layout is schermvullend en heeft drie kolommen), maar wel de lettertypen van de site.
- **Gekozen schuifbereiken:** zonlicht 0–200%, neerslag 0–200% en mens 0–100%. Bij de start in de complexe spelvorm: CO₂ 50–200% en stikstof 25–300%.

## Het model (zodat een volgende chat het niet stukmaakt)

### Eenheden en tijd
- Eenheid: kg koolstof per hectare. Dit zijn **modelwaarden, geen metingen**. Dat staat ook in de app.
- 1 ronde = 1 jaar. Het rekenen gebeurt in kleine deelstappen: het bos heeft 209 stappen per ronde, de Noordzee 1376. Het aantal wordt automatisch gekozen uit de snelste soort.

### Producenten
- Logistische groei met een draagkracht K. Groei en draagkracht worden zo gekozen dat bij de start precies gelijk is wat gegeten wordt plus wat afvalt.
- κ (kappa) bepaalt hoe dicht de producent bij zijn draagkracht zit.
- Boven K sterft extra biomassa af.

### Consumenten
- Holling type II met meerdere prooien. De aandelen in het dieet schalen met de beschikbaarheid, dus een dier schakelt over op een andere prooi.
- Bij de start is een dier voor 30% verzadigd (`CFG.sat = 0.3`).
- **Honger:** als een dier minder dan 60% van het normale voedsel krijgt, loopt de sterfte geleidelijk op tot 2,5 keer zo hoog (geen harde drempel).
- De sterfte is voor de helft lineair en voor de helft **zelfremming** (dichtheidsafhankelijk). Het edelhert heeft 15% zelfremming, zodat het zonder wolf echt kan doorgroeien.
- Deze instellingen (`sTop/sCarn/sHerb = 0.5`, `sat = 0.3`) zijn gekozen na een **eigenwaardenanalyse**. Met de eerste instellingen (0,3/0,4/0,5 en verzadiging 0,5) **schommelde de keten rups–mees–slak–egel zich op**. Verander ze niet zonder `jac.js` + `eig.py` en `stab.js` opnieuw te draaien.

### Groei, ontlasting en stikstof
- Groei = e × opname, met e = 0,10 voor koudbloedige dieren en 0,04 voor warmbloedige.
- Ontlasting f gaat naar de dode resten. De rest is ademhaling.
- Herbivoren kunnen beperkt worden door stikstof. Bij planten is de verhouding N:C 0,035–0,15, bij dieren 0,2.

### Reducenten (alleen complex)
- Ze nemen dode resten op volgens Holling II. Van wat ze opnemen wordt 30% eigen biomassa (CUE 0,3), de rest wordt CO₂. Daarbij komt stikstof vrij als nitraat (mineralisatie).
- Er blijft altijd een kleine "sporenvoorraad", zodat het bodemleven na gif kan herstellen.

### Kringlopen in de complexe spelvorm
- Planten zijn beperkt door nitraat en CO₂. Bij 2× CO₂ groeien landplanten ±20% sneller.
- Overtollig nitraat verdwijnt: in het bos door uitspoeling, in de zee door denitrificatie, sneller bij weinig zuurstof.
- Veel CO₂ in zee geeft verzuring: extra sterfte bij soorten met kalk (mossel, wadslakje, zee-egel).

### Zuurstof (Noordzee)
- De zuurstof herstelt naar 100% en daalt met het verbruik door afbraak. Dat verbruik werkt niet-lineair (macht 1,7), zodat alleen een echte algenbloei tot een tekort leidt.
- Onder 50% zuurstof stijgt de sterfte van gevoelige soorten. Onder 15% (anoxie) stijgt die heel sterk.

### Schuifjes
- **Zon:** werkt op de groei van alle producenten. Boven 100% helpt extra licht steeds minder.
- **Neerslag (bos):** werkt op de K van producenten (bij 0% blijft 20% over) en op de sterfte van slakken (tot 4×).
- **Zoetwater (zee):**
  - weinig zoetwater geeft iets minder fytoplankton;
  - veel zoetwater geeft extra sterfte bij zeester en zee-egel (zoutgevoelig). In de complexe spelvorm voert het ook nitraat aan;
  - in de simpele spelvorm geeft veel zoetwater ook een hogere K voor fytoplankton.
- **Mens bij 100%, per jaar:**

  | Bos | Noordzee |
  |---|---|
  | 8% van eik en struikgewas gekapt | 35% haring gevangen |
  | 12% van de herten geschoten | 35% kabeljauw |
  | 30% van de vossen geschoten | 40% zandspiering |
  | | 20% mosselen |

### Events (zie `evDef` in engine.js)
De vlaggen bij de soorten in data.js (`gifgevoelig`, `olie`, `plastic`, `warmtegevoelig`) zijn **alleen beschrijvend**. Welke soorten een event raakt, staat hard in `evDef`.

| Bos | Effect |
|---|---|
| Boskap | eik −40%, struik −30%; 70% van het hout wordt afgevoerd |
| Infectieziekte | konijn −70%, vos −40% |
| Droogte | slak −60%; 2 rondes minder K voor gras en bosbes en meer slakkensterfte |
| Gifdumping | uil, vos, wolf −50%, egel −30%; complex: bodemleven −90% en 3 rondes afbraak ×0,3 |
| Rupsenplaag | rupsen ×3 (aangevoerd van buiten); 2 rondes minder sterfte en minder predatie door mezen |

| Noordzee | Effect |
|---|---|
| Olieramp | rotgans −60%, zeehond −40%, zoöplankton −40%, fytoplankton en zeegras −30% |
| Hittegolf in zee | kabeljauw −40% (trekt weg), zandspiering −30%, zeewier −20%; 3 rondes nawerking |
| Overbevissing | haring −60%, kabeljauw −60%, zandspiering −50% (afgevoerd) |
| Eutrofiëring | simpel: 2 rondes hogere K en groei van fytoplankton. Complex: nitraatpuls plus 2 rondes extra aanvoer |
| Microplastics | zoöplankton en mossel −30%, krab −20%; 3 rondes slechter eten |

### Prestaties
- **Echte Ranger:** 15 rondes zonder uitsterven.
- **Trofische cascade:** een toppredator is uitgestorven, een dier eronder staat op ≥140% en een soort op ≤50%.
- **Dode zone:** alleen Noordzee, zuurstof ≤5%.
- **Apocalyps:** minder dan 3 soorten over.
- **Crisismanager:** 3 rondes achter elkaar 3 verschillende events, zonder uitsterven tot en met de ronde erna.

### Soorten en startwaarden (uit data.js)
μ = sterfte per jaar, m = afval of omzet per jaar, κ = hoe dicht de producent bij zijn draagkracht zit, e = deel dat lichaam wordt, f = deel dat ontlasting wordt.

#### Het bos (209 deelstappen per ronde)

| Soort | Niveau | Start (kg C/ha) | Sterfte/omzet | Dieet (aandeel bij evenwicht) | Bijzonder |
|---|---|---|---|---|---|
| Eik | producent | 8000 | m 0,08, κ 0,8 | – | |
| Struikgewas | producent | 300 | m 0,08, κ 0,3 | – | |
| Grassen & kruiden | producent | 200 | m 0,3, κ 0,3 | – | |
| Bosbes | producent | 200 | m 0,15, κ 0,4 | – | stikstofgevoelig |
| Bosmuis | herbivoor | 2 | μ 1,2 | bosbes 40%, eik 40%, grassen 20% | e 0,04, f 0,3 |
| Edelhert | herbivoor | 12 | μ 0,08 | struikgewas 50%, grassen 35%, bosbes 10%, eik 5% | jacht 0,12; zelfremming 0,15 |
| Konijn | herbivoor | 3 | μ 0,5 | grassen 80%, struikgewas 20% | |
| Rupsen | herbivoor | 3 | μ 1,5 | eik 70%, struikgewas 30% | e 0,1, f 0,4 |
| Slakken | herbivoor | 4 | μ 0,8 | grassen 60%, bosbes 20%, struikgewas 20% | droogtegevoelig |
| Koolmees | kl. carnivoor | 0,25 | μ 0,5 | rupsen 85%, eik 15% | |
| Egel | kl. carnivoor | 0,35 | μ 0,35 | slakken 65%, rupsen 35% | |
| Bosuil | kl. carnivoor | 0,06 | μ 0,15 | bosmuis 75%, koolmees 15%, konijn 10% | |
| Wezel | kl. carnivoor | 0,05 | μ 0,5 | bosmuis 85%, koolmees 15% | |
| Vos | top | 0,12 | μ 0,25 | konijn 50%, bosmuis 30%, egel 10%, bosbes 10% | jacht 0,3 |
| Wolf | top | 0,15 | μ 0,2 | edelhert 85%, konijn 10%, vos 5% | |
| Schimmels & bodembacteriën | reducent | afgeleid | – | dode resten | alleen complex |

#### De Noordzee (1376 deelstappen per ronde)

| Soort | Niveau | Start (kg C/ha) | Sterfte/omzet | Dieet (aandeel bij evenwicht) | Bijzonder |
|---|---|---|---|---|---|
| Fytoplankton | producent | 60 | m 3, κ 0,5 | – | |
| Zeewier | producent | 150 | m 0,6, κ 0,6 | – | |
| Zeegras | producent | 80 | m 0,8, κ 0,6 | – | |
| Slikalgen | producent | 40 | m 2, κ 0,5 | – | |
| Zoöplankton | herbivoor | 15 | μ 3 | fytoplankton 100% | |
| Mossel | herbivoor | 40 | μ 0,3 | fytoplankton 85%, slikalgen 15% | visserij 0,2; kalk; O₂ 0,35 |
| Wadslakje | herbivoor | 6 | μ 1 | slikalgen 70%, zeegras 30% | kalk; O₂ 0,6 |
| Zee-egel | herbivoor | 8 | μ 0,3 | zeewier 90%, zeegras 10% | zoutgevoelig; kalk; O₂ 1 |
| Rotgans | herbivoor | 0,3 | μ 0,25 | zeegras 70%, zeewier 30% | e 0,04, f 0,55 |
| Haring | kl. carnivoor | 5 | μ 0,5 | zoöplankton 100% | visserij 0,35 |
| Zandspiering | kl. carnivoor | 4 | μ 0,6 | zoöplankton 100% | visserij 0,4 |
| Zeester | kl. carnivoor | 4 | μ 0,3 | mossel 80%, zee-egel 10%, wadslakje 10% | zoutgevoelig; O₂ 1 |
| Strandkrab | kl. carnivoor | 3 | μ 0,5 | wadslakje 40%, mossel 40%, zee-egel 20% | O₂ 0,9 |
| Kabeljauw | top | 3 | μ 0,25 | haring 35%, zandspiering 35%, strandkrab 20%, zee-egel 10% | visserij 0,35; O₂ 0,4 |
| Gewone zeehond | top | 0,3 | μ 0,12 | haring 35%, kabeljauw 30%, zandspiering 35% | |
| Mariene bacteriën | reducent | afgeleid | – | dode resten | alleen complex |

## Wat af is en hoe het getest is

Alles uit de prompt van Gemini is gebouwd, met de verbeteringen hierboven. De tests zijn op 14 oktober gedaan en op 16 oktober 2026 opnieuw gedraaid, met dezelfde uitkomsten. De testscripts zitten in `bronnen/ecosysteemlab/`.

### Rekenmodel (in node)
- **Evenwicht:** na 1 en 50 rondes staan in beide leefgebieden en beide spelvormen alle soorten op 100%.
- **Massabalans complex:** C en N kloppen tot op 6 decimalen in elke geteste situatie: alle events, uiterste schuifstanden en verschillende startvoorraden.
- **Stabiliteit:** alle eigenwaarden van de Jacobiaan zijn negatief (bos: grootste reële deel −0,046; Noordzee −0,057). Na een verstoring van +30% keren 59 van de 60 gevallen binnen 80 rondes terug. De uitzondering staat bij de zwakke plekken.
- **Cascades (30 rondes):**
  - Zonder wolf: edelhert 229%, struikgewas 61%, vos 127%, konijn 15%.
  - Zonder wolf en vos: konijn 162%, bosmuis 124%, slakken sterven uit.
  - Zonder kabeljauw: strandkrab 148%, zee-egel 2%, wadslakje sterft uit.
- **Events:** alle tien events in beide spelvormen. Geen enkel event laat op zichzelf een soort uitsterven.
- **Eutrofiëring:**
  - Simpel: zuurstof daalt tot 34%. Fytoplankton schiet omhoog en zakt dan in.
  - Complex: zuurstof daalt tot 14%.
  - Bij herhaalde eutrofiëring of hoge stikstof sterven krab en zeester uit en wordt "Dode zone" haalbaar.
- **Uiterste schuifstanden:**
  - Zon 0% laat het hele web instorten.
  - Neerslag 0% in het bos: slakken, egel, muis, mees, wezel en vos sterven uit.
  - Visserij 100%: de kabeljauw sterft uit in ronde 19.
  - Jacht 100%: de wolf verhongert langzaam (8% na 30 rondes).

### Interface (headless Chromium via Playwright)
- Startscherm, bos complex, Noordzee complex, bos met 30 rondes jacht, het uitlegvenster en het scherm op telefoonbreedte (400 px) zijn bekeken. De pagina scrollt niet horizontaal; het voedselweb scrollt binnen zijn eigen kader.
- Geen JavaScript-fouten.
- De drie scripts zijn ook op syntax gecontroleerd.
- **Niet getest met de echte `oefenlab.css` en `terug.js`.** Die bestanden ontbraken in de testomgeving (twee meldingen "bestand niet gevonden").
- **Niet getest door leerlingen of in de klas.**

## Bekende fouten en zwakke plekken

1. **Siteversie niet getest op de site zelf.** Het is onbekend:
   - waar de link "Alle onderdelen" van `terug.js` komt; die kan over de sticky kopbalk of de knop Volgende ronde vallen. Mogelijke oplossing: `data-plek` op het script zetten;
   - of `oefenlab.css` stijlen meebrengt die botsen met de eigen CSS van de app (die wordt later geladen en wint meestal).
2. **Langzaam herstel in het bos (complex).** Na +30% eik keert het systeem niet binnen 80 rondes terug: na 80 rondes wijkt nog een soort 49% af. Het systeem is wel stabiel. De oorzaak is waarschijnlijk dat veel stikstof lang vastzit in eikenhout. Niet erg voor het spel, maar wel opvallend.
3. **CO₂ is een gesloten voorraad.** In de complexe spelvorm is de "lucht" een kleine, gesloten doos. In werkelijkheid is de atmosfeer open. Dit is een bewuste vereenvoudiging, nodig voor de massabalans.
4. **Simpele spelvorm, Noordzee:** eutrofiëring werkt daar via de groei en K van fytoplankton, zonder nitraat (er is geen kringloop).
5. **"Echte Ranger" is te makkelijk:** je haalt hem ook door 15 keer op Volgende ronde te klikken zonder iets te doen.
6. **Het logboek kiest oorzaken met vuistregels.** Soms is de uitleg kort door de bocht of minder logisch, bijvoorbeeld "minder opgegeten door wolf" als de wolf zelf afneemt.
7. **De voortgang wordt niet bewaard.** Bij herladen van de pagina is het spel weg. (Boerenlab bewaart wel in localStorage.)
8. **Toegankelijkheid:**
   - de grafiek heeft geen tabelweergave;
   - de kleuren van de grafiek staan vast in de code;
   - de melding van een prestatie kan even over de grafiek vallen;
   - de knooppunten in het voedselweb zijn wel met het toetsenbord te bedienen.
9. **Iconen van events en badges zijn emoji.** Die zien er per apparaat anders uit.
10. **Kleine inhoudelijke vereenvoudigingen:**
    - de rotgans heeft geen vijanden in het model;
    - de wolf eet ook 5% vos;
    - haring en zandspiering eten alleen zoöplankton;
    - bij de zeehond staat in de app "Wordt gegeten door: niemand".
11. **De vlaggen in data.js zijn alleen beschrijvend.** Wie een event aanpast, moet `evDef` in engine.js aanpassen, niet de vlaggen in data.js.
12. **"Nieuw spel" vraagt om bevestiging met een tweede klik** (binnen 3 seconden), omdat de artifact-omgeving geen `confirm()` toestaat.

## Nog op de lijst / "later"

JT heeft in deze chat zelf **geen punten voor later** genoemd. Open staan:

- **Naam bevestigen.** "Ecosysteemlab" is een werktitel van Claude. Hij staat in `<title>`, op het startscherm en in de kopbalk (`shell.html` en `build.py`).
- **Tegel op de startpagina:** de regel in `onderdelen.js` ontbreekt nog. Dat regelt de chat die de site beheert. Er is ook nog **geen tegelafbeelding** (zoals `img/boerenlab-sahel.jpg` bij Boerenlab). JT maakt die normaal zelf met Perchance.
- **Testen op de site** met de echte oefenlab.css en terug.js (zwakke plek 1).

Suggesties van Claude, niet door JT gevraagd:

- het spel een keer met een klas proberen, om te zien of de veranderingen per ronde groot genoeg zijn om te bespreken;
- opslaan in localStorage;
- een tabelweergave bij de grafiek;
- een strengere voorwaarde voor "Echte Ranger", bijvoorbeeld minimaal 3 events gebruikt;
- het deel over de koolstof- en stikstofkringloop later eventueel koppelen aan het Boerenlab Groningen (stikstof).

## Bronnen en licenties

- **Code, teksten en tekeningen:** alles is nieuw geschreven door Claude in opdracht van JT. Dat geldt ook voor de SVG-tekeningen van bos en zee op het startscherm, het schema van de 10%-regel en alle teksten in de app. Er zijn geen afbeeldingen, modellen of teksten van anderen gebruikt.
- **Idee en opzet:** gebaseerd op een prompt die JT door Gemini liet schrijven (`voorwerk-gemini-prompt.txt`). Er is geen code van Gemini gebruikt.
- **Getallen:** zelf bedachte modelwaarden, geen gegevens uit een bron. Algemene kennis die is gebruikt: de 10%-regel (Lindeman), Lotka-Volterra, Holling type II, de terugkeer van de wolf op de Veluwe (2019), en dat mosselen ongeveer 2 liter water per uur filteren.
- **Lettertypen:** Atkinson Hyperlegible, Kalam en Share Tech Mono, alle drie onder de SIL Open Font License. De siteversie gebruikt de lettertypen van de site (`gedeeld/lettertypen.css`). De artifactversie laadt ze van Google Fonts.
- **Emoji** komen uit het systeemlettertype van het apparaat.
- **Geen externe bibliotheken.**

## Tegel voor de startpagina

| | |
|---|---|
| Vak | Biologie |
| Onderwerp | Ecologie: voedselwebben |
| Titel | Ecosysteemlab |
| Soort | Spel |
| Tekst voor de leerling | Bestuur een bos of de Noordzee. Verander licht, water en de invloed van de mens en ontdek hoe alles in het voedselweb met elkaar samenhangt. |
| Link | `biologie/ecosysteemlab.html` |
| Afbeelding | nog niet gemaakt (bijvoorbeeld `img/ecosysteemlab.jpg`) |
