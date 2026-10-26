# Overdracht: Boerenlab (Boer in de Sahel + Boer in Groningen)

## 1. Wat het is en voor wie

**Boerenlab** bestaat uit twee serious games die bij elkaar horen. Beide spelen 25 jaar lang een boerenbedrijf, en de leerling maakt elk jaar keuzes.

- **Boer in de Sahel** (`site/aardrijkskunde/boerenlab-sahel.html`): de familie Sawadogo, een kleine boerenfamilie in het noorden van Burkina Faso. Thema's: regen en droogte, voedselzekerheid, de magere maanden, voedsel- of verkoopgewassen, uitputting van de bodem, schulden bij de handelaar, school en gezondheid.
- **Boer in Groningen** (`site/aardrijkskunde/boerenlab-groningen.html`): het gezin Huizinga, een gemengd bedrijf (akkerbouw + melkvee) op de klei in Noord-Groningen. Thema's: weer, wereldmarktprijzen, bank en investeringen, EU-subsidie, mest, stikstof, veranderende regels en opvolging.
- **De vergelijking tussen de twee** is de kern van de les. Beide eindschermen tonen een vergelijkingstabel. De slotvraag is: waarom kan de ene boer een slecht jaar veel beter opvangen dan de andere?

**Doelgroep:** aardrijkskunde, onderbouw en bovenbouw vmbo, ook bruikbaar voor havo onderbouw. Er is geen leerjaar of niveau vastgelegd. Ook bruikbaar bij economie of maatschappijleer.

- De teksten zijn geschreven op vmbo-niveau: korte zinnen, termen worden uitgelegd.
- Het vak **Aardrijkskunde** is een aanname van Claude. JT is gevraagd: "aardrijkskunde of economie?" Hij heeft niet expliciet gekozen, maar ook niet bezwaard. Het vak is aangemaakt op de site (kleur `#7a5a12`, donker `#e3c27a`).

**Hoe het ontstond:** JT wilde de online serious game *3rd World Farmer* (3rdworldfarmer.org) ombouwen. Hij wilde een schermvullende versie, in het Nederlands, in de getekende stijl van de site en met een nieuwe naam. Later wilde hij er een deel over een westerse boer naast.

## 2. Versie en datum

Er zijn geen versienummers in de bestanden. De versie is vastgesteld aan de hand van de datum.

| Bestand | Versie | Datum |
|---|---|---|
| `site/aardrijkskunde/boerenlab-sahel.html` | v1.1 (v1 + vergelijkingstabel met Groningen op het eindscherm) | 11-10-2026, 21:45 |
| `site/aardrijkskunde/boerenlab-groningen.html` | v1 | 11-10-2026, 21:45 |
| `site/aardrijkskunde/index.html` | – | 11-10-2026, 21:16 |
| `site/img/boerenlab-sahel.jpg` | tegelplaatje, 960×600 | 11-10-2026 |
| `site/img/boerenlab-groningen.jpg` | tegelplaatje, 960×600 | 11-10-2026 |
| `bronnen/boerenlab/*` | bronbestanden | 11-10-2026 |

- **`index.html`:** een doorverwijzing naar `index.html#aardrijkskunde`. Dit bestand hoort bij het vak, niet bij één app. Het is gemaakt in dezelfde stijl als `biologie/index.html`.
- **Bronnen:** de bronbestanden bouwen exact deze html, gecontroleerd op 16-10-2026. Zie `bronnen/boerenlab/BOUWEN.md`.
- **Online versies:** in dit gesprek zijn ook twee claude.ai-artifacts gepubliceerd: "Boerenlab Sahel" en "Boerenlab Groningen". Die hebben dezelfde inhoud, maar zonder de `terug.js`-regel.

## 3. Belangrijke keuzes (niet terugdraaien zonder overleg met JT)

### Juridisch en naam

- **Geen ombouw, maar een eigen spel.**
  - *3rd World Farmer* is "© 2006–2026, All Rights Reserved" (3rd World Farmer Team / Creative Spark Studios) en wordt nog onderhouden.
  - Hun code vertalen, restylen en een andere naam geven mag niet zonder toestemming.
  - Daarom zijn de code, tekeningen, regels, getallen, gebeurtenissen en teksten volledig nieuw. Alleen het spelidee is overgenomen, en een spelidee is niet beschermd.
  - JT stuurde schermafbeeldingen en de handleiding van het origineel. Die zijn alleen gebruikt om te zien hoe het spel werkt. Er is niets uit overgenomen.
  - Ook technisch kon het niet: de opgeslagen pagina bevatte alleen `game.js`, zonder model, gebeurtenissen en de sprite-atlas.
- **Vermelding** (zo laten staan):
  - Sahel, startscherm: *"Geïnspireerd op het spel 3rd World Farmer (© 3rd World Farmer Team). Deze versie is opnieuw gemaakt door Jan Tiemen Reinders, met eigen tekeningen, regels en getallen."*
  - Groningen, startscherm: *"Deel 2 van Boerenlab. Deel 1 is "Boer in de Sahel", geïnspireerd op 3rd World Farmer (© 3rd World Farmer Team). Gemaakt door Jan Tiemen Reinders. De bedragen zijn afgerond en vereenvoudigd."*
  - Voettekst van de site: *"Boerenlab (Sahel) is geïnspireerd op 3rd World Farmer (3rd World Farmer Team)."*
- **Copyrightvraag van JT, beantwoord (geen juridisch advies):**
  - Auteursrecht op eigen werk ontstaat automatisch. "© 2026 Jan Tiemen Reinders" mag, maar is niet nodig.
  - Gebruik geen logo, schermafbeeldingen of teksten van het origineel, en wek geen indruk van goedkeuring door de makers.
  - Bij code die met AI is gemaakt, is de juridische situatie onduidelijk.
  - Er is een licentieregel aangeboden (bijvoorbeeld CC BY-NC-SA). JT heeft daar nog niet op gereageerd.
- **Naam:** werktitel "Boerenlab", met de delen "Boer in de Sahel" en "Boer in Groningen".
  - Het was een voorstel van Claude. De andere opties waren "Twee akkers" en "Oogst & overleven".
  - JT heeft de naam niet expliciet bevestigd, maar er wel mee doorgewerkt.
  - De naam staat in `SCENARIO.naam`/`ondertitel`, in `<title>` en in het logo.
  - Bewust níet "derde wereld" in de naam, omdat die term verouderd is.

### Inhoud en didactiek

- **Sahel:**
  - Burkina Faso, de familie Sawadogo: Amadou (38), Mariam (34), Issa (13), Awa (10) en Ali (6).
  - Geldbedragen in euro's, zodat leerlingen ze kunnen vergelijken met Groningen.
  - Het klimaat wordt na jaar 10 droger en grilliger.
  - Geen geboortes en geen huwelijken. Het origineel had "Have baby" en "Marriage" met bruidsschat. Die zijn bewust weggelaten, omdat ze cultureel beladen zijn en niet nodig voor de les.
  - Familieleden kunnen wel overlijden aan honger of ziekte. Er komt eerst een waarschuwing en daarna een rustige melding.
- **Sahel, eigen dilemma's** (geen kopieën van het origineel): jatropha-grond verhuren (landroof en biobrandstof), goudmijn, voorschot van een opkoper, bruiloft van een neef, proef met droogtebestendige gierst, kind laten katoenplukken en de buren graan lenen.
  - De dilemma's "chemisch afval" en "dansen voor toeristen" uit het origineel zijn bewust niet gebruikt.
- **Sahel, katoenprijs:** de gebeurtenis "Katoenprijs zakt" (door subsidies in rijke landen) is een bewuste brug naar het Groningen-deel.
- **Vee verkopen bij een tekort:** heb je te weinig geld voor eten, dan verkoopt het spel eerst automatisch vee, tegen de lage prijs van een droog jaar. Pas daarna leen je bij de handelaar.
- **Groningen, gemengd bedrijf:** dit is de keuze van JT. De opties waren een akkerbouwer, een melkveehouder of de leerling laten kiezen.
- **Groningen, stikstof en regels:** JT vroeg expliciet om een stikstofevent en veranderende regels. Dat is uitgewerkt als **"Nieuws uit Den Haag en Brussel"**:
  - Regels worden een paar jaar van tevoren aangekondigd. De leerling kan zich voorbereiden of afwachten.
  - De derogatie en de stikstofnorm komen altijd. Daarnaast komen 3 willekeurige regels.
  - Soms schrapt een "nieuw kabinet" een aangekondigde regel of stelt die uit.
- **Groningen, opvolging:** de kinderen Ruben en Lotte hebben elk een balk "wil boer worden". Of er een opvolger is, telt mee in de uitslag.
- **Groningen, typisch Gronings:** een gebeurtenis over aardbevingsschade door de gaswinning, en verwijzingen naar de coöperaties Suiker Unie en Avebe en naar het Lauwersmeer (Natura 2000).
- **Toeval:** het spel is opzettelijk willekeurig. Er is elk jaar weer, één gebeurtenis en ongeveer de helft van de jaren een dilemma.
  - De toevalsgenerator (mulberry32) bewaart zijn stand in de spelstand.
  - Na opnieuw laden komt dus dezelfde uitkomst. Leerlingen kunnen een slecht jaar niet "overspelen" door te herladen.
- **Vergelijking tussen de delen:**
  - Elk deel schrijft na afloop zijn uitslag naar localStorage: `boerenlab-uitslag-sahel` en `boerenlab-uitslag-groningen`.
  - Het andere deel toont die cijfers op zijn eindscherm.
  - Dit werkt alleen als beide spellen op hetzelfde domein staan (jtreinders.nl). Anders staan er vaste voorbeeldcijfers.

### Vormgeving

- **Schermvullend:** dit was een expliciete wens van JT.
  - Een grid van één schermhoogte: links een paneel om te kopen en zaaien (tabs), in het midden een grote getekende SVG-scène, rechts de familie en een kaart met de stand van het jaar.
  - De startknop staat sticky onderaan rechts.
  - Onder 1000 px breed wordt alles gestapeld, met de scène bovenaan.
  - Het rechterpaneel is compact gemaakt, zodat de scène groter wordt. Getest op 1366×768.
- **"Getekende stijl" zoals de scheikundelabs:** Kalam (handschrift) en Atkinson Hyperlegible via Google Fonts, inktlijnen, en een licht "ruw" SVG-filter (feTurbulence) voor een getekend randje.
  - Jaarverslag en vensters staan op schriftpapier: lijntjes en een rode kantlijn.
- **Sahel:** warm papier (`#fbf8f0`), accent okerrood `#b0531a`.
  - Scène: lemen hutten, een baobab, de graanschuur op palen, een kraal met vee, akkers in perspectief met een bodemkleur die de vruchtbaarheid laat zien, en de horizon met dorpsprojecten.
- **Groningen:** bewust een ander palet en een andere omgeving. Dat was een wens van JT ("als je Europees speelt, moet de stijl en omgeving ook anders zijn").
  - Koel papier (`#f2f5f6`), accent Ploeg-blauw `#2c5f93`, met De Ploeg als inspiratie.
  - Scène: een grote Groninger lucht, een wierde met kerk, de dijk, windmolens, sloten, een kop-hals-rompboerderij, een ligboxstal en zwartbonte koeien.
  - Gekochte investeringen worden zichtbaar in de scène.
- **Groeianimatie:** bij "Start" groeien de planten, verschijnen regen of droogte, en staan de opbrengsten per veld in beeld. Daarna komt het jaarverslag.
- Ingebouwd: de knoppen "Hoe werkt het?", "Weetjes" en "Opnieuw". Spelstand opslaan in localStorage (`boerenlab-sahel-v1`, `boerenlab-groningen-v1`), met try/catch.

## 4. Wat af en getest is

Allebei de delen zijn speelbaar van begin tot eind.

**Tests op 11-10-2026, met Playwright en Chromium:**
- Automatisch een heel spel van 25 jaar doorgespeeld in de echte pagina, voor beide delen. Daarbij zijn knoppen geklikt, dilemma's beantwoord, investeringen gedaan en het eindscherm bereikt. Geen JavaScript-fouten.
- Schermafbeeldingen bekeken van start, planning, groei, verslag, dilemma, nieuws en eindscherm, op 1600×900, 1366×768, 1000×800 en 390×844, in licht en donker.

**Balans, getest met simulaties in node:**

Sahel (400 spellen per speelstijl):

| Speelstijl | Haalt de 25 jaar |
|---|---|
| Slimme mix (schuur, zaï, compost, coöperatie, school, pinda) | ~75% |
| Alleen gierst | ~73%, maar de bodem raakt uitgeput |
| Alleen maïs | ~25% |
| Veel katoen | ~10% |

Groningen (300 spellen per speelstijl):

| Speelstijl | Gemiddeld per jaar | Bijzonderheden |
|---|---|---|
| Passief, alleen vruchtwisseling | ~−€5.000 | ~14 verliesjaren; stikstofboetes kosten grond |
| Veel aardappelen en uien | ~−€53.000 | verliest veel grond |
| Slim | ~+€110.000 | altijd een opvolger |

**Bugs die tijdens de bouw zijn opgelost:**
- De toevalsgenerator gaf eerst gecorreleerde uitkomsten: al het vee stierf tegelijk.
- In de Sahel werd de rente dubbel gerekend.
- De geldstand verraadde de uitslag al tijdens de groeianimatie. Die is nu bevroren.
- Overlappende labels in de scène.

## 5. Bekende fouten en zwakke plekken

- **Huisstijl:** de apps volgen de **nieuwere site-afspraken nog niet** (van na 11-10, zie het project):
  - geen gedeelde `gedeeld/oefenlab.css`: elke app heeft een eigen ingebouwde stijl;
  - ze volgen de donkere modus van het apparaat, terwijl de afspraak nu "altijd licht" is;
  - er zijn geen onderdelen "Oefenen / Vrij proberen / Uitleg" met een geanimeerde stap-voor-stap-uitleg. Er is wel "Hoe werkt het?" en "Weetjes";
  - geen navigatie onderaan naar "Alle onderdelen" of het volgende deel;
  - geen play/pauze-knop bij animaties.
- **Lettertypes** komen van Google Fonts. Zonder internet gebruikt het spel vervanglettertypes en ziet het er anders uit.
- **Sahel, late spel:** dit is te makkelijk voor een slimme speler. Het geld loopt na jaar 15 hard op, tot €3.000–4.000.
  - Er zijn geen geboortes of huwelijken. De familie veroudert alleen en heeft dus steeds meer volwassen eters.
- **Sahel, balans:** een mislukte oogst zonder schuur en zonder vee is erg hard. De schuldval (25% rente bij de handelaar) is bedoeld, maar kan frustreren.
- **Sahel, scène:** maximaal 4 koeien, 9 geiten en 10 kippen worden getekend. Meer dieren staan als tekst bij de kraal.
- **Groningen, slimme speler wordt erg rijk** (~€110.000 per jaar, vermogen €6–7 miljoen). Een passieve speler zit net onder nul.
- **Groningen, werkdruk:** het model is eenvoudig.
  - Henk werkt na zijn 67e nog 0,4 fte door. Het spel stopt niet automatisch bij zijn pensioen.
  - Ina is vast 0,6 fte.
- **Groningen, de buurman** kan twee keer 2 percelen verkopen (4 percelen in totaal). Het dilemma komt alleen als de bank genoeg vertrouwen heeft.
- **Groningen, natuurpunten:** de drempels (brons 15, zilver 35, goud 55) en de manier van rekenen zijn zelf bedacht, niet de echte GLB-regels.
- **Groningen, bedragen:** alle bedragen, prijzen en normen zijn **vereenvoudigd en indicatief**. Dat geldt ook voor de derogatie, mestruimte, stikstofnorm, subsidie per hectare, de vergoeding van aardbevingsschade, de grondprijs van €75.000/ha en de vaste kosten.
  - Het spel zegt dat zelf op het startscherm.
  - Niet gecontroleerd tegen actuele cijfers van WUR of CBS.
- **Feitelijke uitspraken in "Weetjes"** die bij twijfel nog gecontroleerd moeten worden:
  - Yacouba Sawadogo maakte zaï bekend;
  - Burkina Faso verbouwt veel katoen en subsidies in rijke landen drukken de prijs;
  - remittances zijn samen meer dan ontwikkelingshulp;
  - Nederland is de grootste exporteur van pootaardappelen.
- **Scène:** wordt op smalle schermen kleiner, met lucht en grond als rand (letterbox). Op een telefoon staat de scène bovenaan en moet je scrollen naar de panelen.
- **De knop "Opnieuw"** werkt alleen in de planningsfase, niet tijdens de animatie of het verslag.
- **Kleine restjes in de code:** `ICO.koe` in `ui_gr.js` wordt niet gebruikt, en de functie `kandidaat()` wordt in het Sahel-model alleen voor dilemma's gebruikt.
- **Kleurenschema:** in donkere modus blijft de scène licht. Alleen de panelen worden donker.

## 6. Nog op de lijst / "later"

1. **Naam definitief maken:** bevestigen dat het "Boerenlab" wordt.
2. **Vak bevestigen:** aardrijkskunde of economie.
3. **Licentieregel:** wel of niet, bijvoorbeeld CC BY-NC-SA, eventueel met "© 2026 Jan Tiemen Reinders".
4. **Aanpassen aan de huidige site-afspraken:**
   - `oefenlab.css`, altijd licht;
   - onderdelen Oefenen / Vrij proberen / Uitleg, met een stap-voor-stap-uitleg (bij voorkeur geanimeerd);
   - navigatie onderaan, met "volgende deel": Sahel ↔ Groningen;
   - play/pauze bij animaties.
5. **Mogelijk later** (aangeboden, niet gekozen):
   - de leerling aan het begin laten kiezen tussen akkerbouwer en melkveehouder in Groningen;
   - geboortes en huwelijken toevoegen in de Sahel;
   - het late spel moeilijker maken.
6. **Bedragen en normen** eventueel controleren aan de hand van actuele bronnen (WUR Agrimatie, CBS, RVO).

## 7. Bronnen en licenties

- **Tekeningen:** alle tekeningen zijn eigen SVG, met de hand geschreven in de code in dit gesprek: scène, gewassen, dieren, mensen, gebouwen, pictogrammen en grafieken. Er zijn geen externe afbeeldingen, foto's of modellen gebruikt.
- **Tegelplaatjes** `img/boerenlab-sahel.jpg` en `img/boerenlab-groningen.jpg`: schermafbeeldingen van de eigen spellen.
- **Teksten** (uitleg, weetjes, gebeurtenissen, dilemma's): eigen werk, voor de les geschreven.
- **Lettertypes:** Kalam en Atkinson Hyperlegible, via Google Fonts (SIL Open Font License).
- **Inspiratie:** *3rd World Farmer* (© 2006–2026 3rd World Farmer Team / Creative Spark Studios, 3rdworldfarmer.org).
  - Overgenomen is alleen het spelidee: een boerenfamilie, keuzes per jaar, gebeurtenissen.
  - Geen code, afbeeldingen, teksten of getallen.
- **Achtergrond voor het Groningen-voorstel** (alleen geraadpleegd, niets overgenomen):
  - Agraaf: "NCM: Mestoverschot vervijfvoudigd in 2026"
  - Melkvee.nl: "Wat is jouw plan B bij de afbouw van derogatie"
  - Provincie Groningen: "Landbouw in de Veenkoloniën" (2023)
  - Akkerwijzer: "Groningen, koester de pootgoedsector"
  - ABN AMRO: "Prijsverschillen in landbouwgrond nemen toe"

## 8. Tegels voor de startpagina

**Tegel 1**
- Vak: Aardrijkskunde
- Onderwerp: Landbouw en voedselzekerheid (Sahel / ontwikkelingslanden)
- Titel: Boerenlab: boer in de Sahel
- Soort: serious game (spel)
- Bestand: `aardrijkskunde/boerenlab-sahel.html`
- Plaatje: `img/boerenlab-sahel.jpg`
- Tekst voor de leerling: *Leid 25 jaar lang een boerenfamilie in Burkina Faso. Regen, oogst, geld, school en gezondheid: elke keuze telt.*

**Tegel 2**
- Vak: Aardrijkskunde
- Onderwerp: Landbouw in Nederland (Groningen, regels en wereldmarkt)
- Titel: Boerenlab: boer in Groningen
- Soort: serious game (spel)
- Bestand: `aardrijkskunde/boerenlab-groningen.html`
- Plaatje: `img/boerenlab-groningen.jpg`
- Tekst voor de leerling: *Run 25 jaar een gemengd bedrijf op de Groninger klei. Weer, wereldmarkt, bank, stikstof en nieuwe regels. Vergelijk met de Sahel.*

---

## Bijlage A: rekenmodel Sahel (`engine.js`)

- **Opzet:**
  - 25 jaar, 12 akkers van ¼ ha, 4 moestuinvakken (alleen met waterput);
  - start: €50, 150 kg graan, 4 kippen, 2 geiten, bodem ongeveer 70%.
- **Regen:**

  | | zeer droog | droog | normaal | nat | zeer nat |
  |---|---|---|---|---|---|
  | kans | 10% | 22% | 43% | 17% | 8% |
  | kans vanaf jaar 11 | 16% | 27% | 37% | 12% | 8% |
  | regenval | 230 mm | 360 mm | 520 mm | 680 mm | 880 mm |
  | graanprijs na de oogst (€/kg) | 0,42 | 0,31 | 0,22 | 0,18 | 0,24 |

- **Gewassen:**

  | Gewas | Zaad | kg per akker | Bodem per jaar | Regenfactor (zeer droog → zeer nat) |
  |---|---|---|---|---|
  | gierst | eigen zaad, €0 | 170 | −6% | 0,45 / 0,75 / 1 / 1,05 / 0,8 |
  | sorghum | €0 | 190 | −6% | 0,35 / 0,7 / 1 / 1,15 / 0,8 |
  | maïs | €7 | 300 | −13% | 0,08 / 0,45 / 1 / 1,25 / 0,7 |
  | pinda (€0,40/kg) | €6 | 110 | +8% | 0,3 / 0,65 / 1 / 1,1 / 0,6 |
  | katoen (€0,50/kg, wereldmarkt €0,28–0,70) | €12 | 150 | −12% | 0,3 / 0,7 / 1 / 1,1 / 0,6 |
  | groente (€0,20/kg, alleen moestuin, 1,5 werk) | €10 | 220 | −5% | – |

- **Bodem:** braak geeft +10%. Mest van vee, compost (+3%) en zaï (+2%) helpen ook.
  - Opbrengst = kg × regenfactor × (0,4 + 0,6 × bodem) × werkfactor.
- **Werkkracht:**
  - per persoon: volwassene 3,5, 12–15 jaar 2,5, 8–11 jaar 1,2;
  - een schoolkind van 10 jaar of ouder 0,5 (met dorpsschool 1);
  - correcties: × (0,4 + 0,6 × gezondheid), en +2% per jaar opleiding;
  - werktuigen: hakken +10%, ezelkar +1,5, ossenploeg +5.
- **Eten:**
  - Een volwassene heeft 200 kg graan per jaar nodig, een kind onder de 12 140 kg.
  - Melk en eieren tellen mee als eten.
  - Opslag zonder schuur: 200 kg, met 20% verlies. Met schuur: 2000 kg en 5% verlies.
  - Wat overblijft wordt verkocht tegen de oogstprijs.
  - Een tekort koop je tegen de oogstprijs × 1,7 (× 1,4 met een weg). Is het geld op, dan wordt eerst vee verkocht en daarna geleend bij de handelaar.
- **Rente en einde:**
  - handelaar 25%, coöperatie 10%;
  - bij een schuld van €600 of meer is het spel voorbij;
  - het spel eindigt ook als er niemand van 12 jaar of ouder meer op de boerderij is.
- **Gezondheid:**
  - elk jaar een willekeurige daling van 0–9 punten (met kliniek 0–5), +2 met een waterput;
  - honger kost gezondheid, voor kinderen meer;
  - genoeg te eten geeft +6;
  - bij 0 overlijdt iemand.
- **Taken:**
  - thuis / land / school (€15, met dorpsschool €6) / stad (vanaf 15 jaar, stuurt €50 + €20 per jaar opleiding);
  - via dilemma's ook de goudmijn (€120, −30 gezondheid) en katoen plukken (€30).
- **Vee:**

  | Dier | Koop | Verkoop | Eten | Geld per jaar | Kans op jong | Maximum |
  |---|---|---|---|---|---|---|
  | kip | €5 | €4 | 4 kg | €1 | groep groeit 25% per jaar | 30 |
  | geit | €35 | €30 | 20 kg | – | 35% | 15 |
  | koe | €300 | €260 | 90 kg | €15 | 25% | 6 |

  - Sterfte loopt op bij droogte. Een waterput en een veearts halveren die elk.
  - De verkoopprijs × 0,5–1 hangt af van het weer van vorig jaar.
- **Spullen:**
  - werktuigen: hakken €15, ezelkar €120, ossenploeg €400;
  - per jaar: zaaigoed €25, kunstmest €30, weerverzekering €12 (keert €120 uit);
  - erf: schuur €60, waterput €250, composthoop €20, zaï €40;
  - dorp: telefoonmast €60 (weerbericht, 70% juist, en +10% verkoopprijs), weg €120, coöperatie €50, veearts €40, school €150, gezondheidspost €200.
- **Gebeurtenissen:** rustig, sprinkhanen (vanaf jaar 4), malaria, veeziekte, lage katoenprijs, hoge vraag naar pinda's, dieven, geld van een oom, voedselhulp (in een zeer droog jaar).
- **Dilemma's** (55% kans per jaar): jatropha, goudmijn, voorschot (€50 nu, 250 kg terug), bruiloft (€25, familie helpt later €60), proef met gierst (+30%), katoen plukken, buren graan lenen (100 kg, na 2 jaar terug).

## Bijlage B: rekenmodel Groningen (`engine_gr.js`)

- **Opzet:**
  - 12 eigen percelen van 5 ha (60 ha) en 4 percelen van de buurman;
  - 65 koeien, stal voor 75 koeien (+40 bij uitbreiding);
  - lening €1,1 mln (4,5% rente, 3% aflossing per jaar), bank €60.000;
  - je mag €150.000 rood staan; sta je dieper rood, dan dwingt de bank de verkoop van 5 ha af (€375.000);
  - minder dan 6 percelen over betekent einde spel;
  - vaste kosten €110.000 per jaar, huishoudgeld €48.000 per jaar.
- **Weer:**

  | | normaal | droog voorjaar | natte herfst | hagel | extreem nat |
  |---|---|---|---|---|---|
  | kans | 46% | 20% | 16% | 8% | 10% |
  | kans vanaf jaar 11 | 37% | 26% | 18% | 8% | 11% |

  - Beregening: 60% minder schade bij droogte. Drainage: 50% minder schade bij nattigheid.
- **Teelten (per ha):**

  | Teelt | Opbrengst | Prijs | Kosten | Bijzonderheden |
  |---|---|---|---|---|
  | tarwe | 9 t | €210 | €950 | |
  | suikerbieten | 85 t | €42 | €1.900 | |
  | pootaardappelen | 38 t | €290 | €6.800 | marktprijs €120–600; contract €280; hooguit 1 op 3 jaar |
  | uien | 60 t | €130 | €3.600 | prijs €40–320; niet 2 jaar achter elkaar |
  | grasland | voer voor 1,7 koe | – | €500 | |
  | snijmaïs | voer voor 2,6 koe | – | €1.100 | |
  | bloemrand | – | €1.800 subsidie | €300 | |

  - Een te nauwe vruchtwisseling geeft 30% minder.
  - De bodemfactor is 0,75 + 0,25 × bodem.
- **Koeien:**
  - 9.500 kg melk per koe (+5% met robots); melkprijs €0,34–0,60, start €0,46;
  - krachtvoer €0,09 per kg melk; overige kosten €350 per koe;
  - voertekort €1.000 per koe, voeroverschot levert €400 per koe op;
  - mest 26 m³ per koe (de helft met een vergister).
- **Mestruimte op eigen land:**
  - gras 42 m³/ha, na het einde van de derogatie 30 m³/ha; bouwland 24 m³/ha;
  - afvoer €18 per m³, na de derogatie €26.
- **Ammoniak:** 10 kg per koe, 6 kg met een emissiearme vloer. Stikstofnorm 600 kg, anders €40.000 boete per jaar.
- **Werk:**
  - Henk 1 fte, Ina 0,6 fte, kind op school 0,15 fte (vanaf 18 jaar 0,3);
  - koeien: 1 fte per 55 koeien (per 110 met robots), akkerbouw 0,003–0,012 fte per ha;
  - personeel €52.000 per fte;
  - te veel werk geeft tot 35% minder oogst en melk.
- **Subsidie (GLB):**
  - basispremie €180/ha, na de hervorming €120;
  - eco-regeling op basis van natuurpunten (bloemrand, grasaandeel, tarwe, precisielandbouw, bio, bufferstroken): brons €60, zilver €100, goud €150 per ha, na de hervorming × 1,5.
- **Investeringen:**

  | Investering | Prijs |
  |---|---|
  | melkrobots | €250k |
  | emissiearme vloer | €130k |
  | stal +40 koeien (vergunning nodig) | €550k |
  | vergister (+€30k stroom per jaar) | €320k |
  | zonnepanelen (+€9k per jaar) | €70k |
  | beregening | €90k |
  | drainage | €60k |
  | precisielandbouw (−15% kosten) | €80k |
  | bewaarloods (+12% prijs, bodem onder de prijs) | €220k |

  - Per jaar te kiezen: weersverzekering (€50 per ha akkerbouw, 60% van de weerschade vergoed) en contract voor pootaardappelen.
- **Regels** (aankondiging in jaar 2, daarna steeds 3–5 jaar later, ingang 2–3 jaar na de aankondiging; de vergunningstop gaat direct in en duurt 6 jaar):
  - altijd: derogatie en stikstof;
  - plus 3 uit: vergunningstop, bufferstroken (−3% opbrengst), middelenverbod (aardappelen en uien −8% zonder precisielandbouw), GLB-hervorming, kunstmestnorm (−4% zonder vergister).
- **Gebeurtenissen:**
  - aardappelprijs × 1,8 of × 0,45;
  - uienexport stopt (× 0,4);
  - melkprijs +€0,08 of −€0,10;
  - phytophthora (in natte jaren);
  - blauwtong (−8% melk, 3% van de koeien dood);
  - aardbevingsschade (€45k voorschieten, na 2 jaar vergoed);
  - energie duur (+€25k);
  - rente +1,5% gedurende 3 jaar;
  - nieuw kabinet.
- **Dilemma's:**
  - zonnepark (2 percelen, €24k per jaar);
  - de buurman verkoopt (2 percelen voor €800k, alleen als de schuld onder 60% van het bezit blijft);
  - biologisch (2 jaar overgang; daarna × 0,8 opbrengst, × 1,6 prijs, +€0,10 melkprijs);
  - uitkoopregeling (einde spel, waarde + 20%);
  - minicamping (€20k investering, €14–22k per jaar);
  - kind een jaar naar Nieuw-Zeeland;
  - windmolen (€35k per jaar, 15 jaar);
  - weidegangpremie (+€0,015 per kg melk bij 1 ha gras per 4 koeien);
  - HAS-studie (€8k per jaar).
- **Motivatie van de kinderen:**

  | Wat er gebeurt | Effect |
  |---|---|
  | meewerken op de boerderij | +5 |
  | school | +1 |
  | HAS | +4 |
  | baan buiten de deur | −4 |
  | werkdruk boven 110% | −8 |
  | goed jaar | +3 |
  | slecht jaar | −4 |
  | in het rood | −3 |
  | moderne investering | +6 |
  | nieuwe regels | −2 |

  - Een opvolger heeft motivatie 60 of meer en minstens 3 jaar opleiding.
