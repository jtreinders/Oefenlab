# Overdracht: Krachten (Krachten tekenen + Krachten samenstellen)

## Wat het is en voor wie
Een reeks van twee oefenapps voor **natuurkunde (NaSk1)**, onderwerp **krachten**, met een overzichtspagina.
- **Krachten tekenen**: een kracht tekenen als pijl op schaal (aangrijpingspunt, richting, lengte), meten met de geodriehoek en de kracht uit een getekende pijl berekenen.
- **Krachten samenstellen**: krachten op één lijn optellen en aftrekken, de resulterende kracht met de kop-staartmethode en de parallellogrammethode, en een kracht ontbinden.

Doelgroep: vmbo onderbouw/bovenbouw (NaSk1, klas 2–3). Het niveau is in dit gesprek niet precies vastgelegd. De rekenstappen zijn eenvoudig (F = m × g met g = 10 N/kg, lengte = kracht ÷ schaal).

## Bestanden en versie
Stand van **13 oktober 2026**, ongewijzigd geleverd op 16 oktober 2026.
- `site/natuurkunde/krachten/index.html`: overzichtspagina "Krachten" met twee kaarten.
- `site/natuurkunde/krachten/krachten-tekenen.html`: versie 8 (zo heette hij als gepubliceerde pagina in claude.ai).
- `site/natuurkunde/krachten/krachten-samenstellen.html`: versie 7 (zo heette hij als gepubliceerde pagina in claude.ai).

Elk bestand is één los HTML-bestand met alle CSS en JavaScript erin, zonder bibliotheken en zonder build-stap. Er is dus geen map `bronnen/`: het HTML-bestand ís de bron. Alleen de lettertypes komen van Google Fonts:
- Atkinson Hyperlegible voor de lopende tekst;
- Bricolage Grotesque voor de koppen;
- Caveat voor het handschrift in de uitleg.

Zonder internet valt de pagina terug op systeemletters. De apps gebruiken (nog) niet de gedeelde `oefenlab.css` of `terug.js` van de site.

**Plaats op de site:** de map hoort op `natuurkunde/krachten/`. Daar gaat de knop "← Natuurkunde" op de overzichtspagina naar `../`, dus `natuurkunde/`. De knoppen onderaan de apps linken naar `index.html` en naar elkaar binnen dezelfde map. Staat de map ergens anders, pas dan die ene link `../` aan.

**Link-ankers:**
- Krachten tekenen: `#niveau1` t/m `#niveau5`, `#vrij`, `#uitleg`.
- Krachten samenstellen: `#lijn`, `#kopstaart`, `#parallellogram`, `#ontbinden`, `#vrij`, `#uitleg`.

## Keuzes van JT (niet terugdraaien)
### Algemeen
- **Drie tabbladen** in elke app: **Oefenen**, **Vrij proberen** en **Uitleg**. Uitleg bevat minstens een stap-voor-stap-uitleg, geanimeerd. Dit is een sitebrede afspraak.
- **Tekeningen in plaats van foto's.** Het voorbeeld was de Facet-opgave "teken de kracht van de haak op de schaar".
- **De pijl** kan altijd verplaatst, gedraaid en langer of korter gemaakt worden:
  - de lijn slepen verplaatst hem, de pijlpunt slepen draait hem en verandert de lengte;
  - het werkt ook met de pijltjestoetsen.
- **Overal dezelfde geodriehoek**, overgenomen uit de wiskunde-app "Geodriehoek oefenen":
  - de rode nul midden op de lange kant, een liniaal van 7–0–7 cm, een gradenboog met gele band en drie ↻-draaipunten;
  - het midden slepen verplaatst hem, de rest slepen draait hem om de nul.
- **Vergrootglas** zoals in de wiskunde-app: een cirkel die het beeld eronder 2,2 keer vergroot en die je kunt verslepen.
- **Uitleg afspelen:**
  - de knop **Afspelen** laat de hele uitleg vanzelf van begin tot eind lopen, met **Pauzeer**, **Verder afspelen** en **Opnieuw afspelen**;
  - een **ronde knop rechtsboven in het tekenveld** (▶ / ❚❚ / ↻) doet hetzelfde en zit altijd bij de animatie; JT vroeg uitdrukkelijk om de gangbare play-, pauze- en replay-symbolen;
  - **Stap voor stap** (handmatig) blijft bestaan.
- **Wat er tijdens het afspelen gebeurt** (ook bij "Doe voor" in Oefenen):
  - een **ondertitel** onder de tekening met de stap van dat moment;
  - **berekeningen in handschrift**, letter voor letter, in een kladblok-vak linksboven op het tekenveld; labels zoals "← aangrijpingspunt Z" staan in de tekening zelf;
  - een **pulserende oranje ring** om het onderdeel waar het om gaat;
  - **inzoomen** op het voorwerp of de constructie en aan het eind weer uitzoomen;
  - vloeiende bewegingen.
- **Handschrift alleen voor notities in de tekening.** Lopende tekst en instructies blijven in Atkinson (audit P5).
- **"Doe voor"** in Oefenen telt als gemaakt, niet als goed.
- **Navigatie onderaan** zoals bij wiskunde:
  - Krachten tekenen: "← Alle onderdelen" | "Krachten samenstellen →";
  - Krachten samenstellen: "← Krachten tekenen" | "Alle onderdelen →".

  In claude.ai-weergave worden deze knoppen verborgen. Dat gebeurt op hostnaam: staat "claude" in de hostnaam, dan zijn ze weg.
- **Donkere modus volgt het apparaat** (sitebreed besluit).
- **Auditpunten van 12-10-2026 die verwerkt zijn:**
  - focusring van 3 px rond pijl en pijlpunt bij het toetsenbord (P9);
  - eerst schatten bij Krachten samenstellen (P8);
  - het bovenschrift "NATUURKUNDE · KRACHTEN" is weg;
  - beide introducties herschreven volgens de B1-voorstellen;
  - lopende tekst 17 px en paneeltekst minstens 16 px;
  - tekstblokken van hooguit 68 tekens;
  - knoppen minstens 44 px hoog;
  - focusrand van knoppen 3 px in de inktkleur;
  - feedback met ✓/✗ en een vetgedrukt oordeel.

### Krachten tekenen, Oefenen in 5 niveaus
1. **Getal bij de pijl:** de pijl toont live hoeveel N hij is. Het aangrijpingspunt staat in de tekening.
2. **Meten met de geodriehoek:** geen getal. De leerling rekent de lengte uit en meet.
3. **Zelf het aangrijpingspunt:** wel het getal, maar het punt staat niet in de tekening.
4. **Alles zelf:** geodriehoek en zelf het punt kiezen. Dit niveau heeft Claude toegevoegd; JT heeft het geaccepteerd.
5. **Pijl meten:** een vaste pijl. De leerling legt de geodriehoek erlangs en vult de lengte (cm) en de kracht (N) in. Lengtes op de millimeter.

Verder:
- Op niveau 1 en 3 kan de geodriehoek met een knop getoond worden.
- Er zijn 12 situaties met willekeurige getallen:
  - gewichtje aan een krachtmeter: zwaartekracht en kracht van de haak;
  - doos op tafel: zwaartekracht en normaalkracht;
  - lamp: zwaartekracht en spankracht;
  - kar;
  - slee met touw onder 20, 30 of 40°;
  - blok op een helling: zwaartekracht en trekkracht;
  - boot: zwaartekracht en opwaartse kracht.
- De normaalkracht begint in het midden van het contactvlak, niet in het zwaartepunt.
- **Vrij proberen:** tekening en krachtenschaal kiezen, het getal aan of uit, live lengte, kracht, richting en rekensom.
- **Uitleg:** een samenvatting en een voorbeeld in 8 stappen. Het eerste voorbeeld is het Facet-voorbeeld (60 g, 1 cm ≙ 0,2 N). "Ander voorbeeld" kiest willekeurig.

### Krachten samenstellen
Vier onderdelen:
1. **Op één lijn:** keuze tussen Berekenen (grootte en richting) en Tekenen (pijl vanuit Z).
2. **Kop-staartmethode:** de leerling **kiest zelf welke kracht hij kloont** (knoppen Kloon F₁ / Kloon F₂). Hij sleept de kloon en tekent de resultante met dezelfde pijl als in Krachten tekenen.
3. **Parallellogram:** de leerling **trekt zelf de evenwijdige hulplijnen**.
4. **Ontbinden:** kracht F met stippellijnen a en b, op dezelfde manier.

Opties:
- **Hulplijnen automatisch evenwijdig** of **met de geodriehoek**. Met de geodriehoek is een lijn alleen recht als je hem langs een rand van de geodriehoek trekt.
- **Alleen pijlen** (eerst) of **met een situatie**: tekeningen waar de pijlen echt bij horen.

Na het tekenen vult de leerling ook de grootte in, gemeten en omgerekend.

**24 situaties:**
- **Op één lijn, horizontaal:** kar (3 varianten), touwtrekken (1-1, 2-1, 1-2), fietser met lucht- en rolweerstand.
- **Op één lijn, verticaal:** parachutist, lift, raket, heteluchtballon.
- **Kop-staart en parallellogram:**
  - schip met sleepboten;
  - boomstam met paarden;
  - slee met honden;
  - auto in de modder met tractoren (krachten naar links);
  - lamp aan twee kabels (resultante verticaal, natuurkundig kloppend);
  - zendmast met tuidraden (omlaag);
  - gespannen boog (symmetrisch).
- **Ontbinden:**
  - blok op een helling;
  - auto op een helling;
  - slee aan een touw;
  - grasmaaier;
  - vlieger;
  - schommel (langs en loodrecht op de touwen).

De tabbladen:
- **Oefenen:** eerst een schatvraag bij kop-staart, parallellogram en ontbinden; pas daarna kan de leerling tekenen. De schatting telt niet mee voor de score.
- **Vrij proberen:** zelf pijlpunten slepen.
  - De resultante of de componenten worden live getekend.
  - Een schuifregelaar zet de richting van a.
  - Parallellogram en kop-staart kun je aan- of uitzetten.
  - Er staan drie onderzoeksvragen per onderdeel bij.
- **Uitleg:** per onderdeel een samenvatting en een voorbeeld dat stap voor stap wordt opgelost.

### Overzichtspagina
`index.html` heeft twee genummerde kaarten met een klein plaatje, en onderaan "← Natuurkunde" en "Beginnen: Krachten tekenen →".

## Wat af is en hoe getest
Getest met Playwright in Chromium, op 1250–1366 × 800–950 en op 390 px (telefoonbreedte).
- **Nakijken:**
  - Krachten tekenen: alle 12 opgaven op niveau 1–4 worden goed gerekend met de juiste pijl.
  - Niveau 5 wordt goed gerekend met de juiste invoer.
  - Krachten samenstellen: per onderdeel 120 opgaven, met en zonder situatie, worden goed gerekend met de juiste constructie en niet met een leeg veld. Alle punten vallen binnen het tekenveld.
- **Doe voor en Uitleg:**
  - Ze lopen bij elk niveau en onderdeel tot het eind en eindigen in een tekening die het nakijken goed rekent.
  - Dat geldt ook voor beide hulplijnversies en met en zonder situatie.
  - Dit is vooral getest met "minder beweging" aan. De volledige animatie is in een paar gevallen bekeken.
- **Afspelen:** Pauzeer, Verder afspelen en Opnieuw afspelen werken, en de ronde knop wisselt tussen ▶, ❚❚ en ↻.
  - Een hele uitleg duurt 4–30 seconden.
  - Inzoomen en uitzoomen is gecontroleerd.
- **Met de muis getest:**
  - de pijl en de pijlpunt slepen;
  - de geodriehoek verplaatsen en draaien, met vastklikken;
  - lijnen trekken, ook langs de geodriehoek;
  - de kloon slepen;
  - het vergrootglas slepen;
  - de schatvraag;
  - Vrij proberen (slepen en de schuifregelaar).
- Op 390 px schuift de pagina niet zijwaarts.
- De navigatielinks tussen de drie pagina's zijn gecontroleerd.
- Er waren geen JavaScript-fouten.
- **Niet getest:**
  - een touchscreen (Chromebook, digibord, telefoon);
  - een schermlezer;
  - een axe-toegankelijkheidstest;
  - Safari en Firefox;
  - het echte Caveat-lettertype: dat laadde niet in de testomgeving, daar werd een schreefletter getoond.

## Bekende fouten en zwakke plekken
- **Eén geodriehoek, geen tweede om langs te schuiven.** De geodriehoek blijft bij verschuiven vanzelf evenwijdig. Op papier is dat juist het lastige deel.
- **Telefoon:** met de geodriehoek wordt de tekening erg klein, en de millimeterstreepjes zijn op een laptop krap (± 2,5 px). Het vergrootglas helpt.
- **Onder het vergrootglas** kun je niets verslepen, net als bij wiskunde.
- **Ontbinden** kan alleen in twee loodrechte richtingen. Er zijn geen drie krachten in 2D en geen opgaven over krachten in evenwicht.
- **Trekkers** (sleepboten, paarden, honden, tractoren) zijn eenvoudige symbolen.
- **Labels** in de tekening zijn F₁, F₂ en F₃. Welke kracht het is, staat alleen in de tekst.
- **Toetsenbord in Krachten samenstellen:** lijnen trekken en de kloon verslepen kan alleen met de muis of met aanraken.
- **Afronding:** bij de lamp aan twee kabels zijn de krachten geen ronde getallen. De gemeten resultante wordt afgerond met "≈".
- **Navigatie verbergen:** de navigatieknoppen worden verborgen als de hostnaam "claude" bevat. Op jtreinders.nl staan ze er gewoon.
- **Vastklikken:** bij Krachten tekenen klikt de pijl alleen in de oefenniveaus vast op 0/90/180/270° en op het punt.

## Nog op de lijst of "later"
- Een tweede geodriehoek om langs te schuiven, voor de echte papieren werkwijze. Aangeboden, nog geen besluit.
- Foto's als achtergrond: optioneel, eerder genoemd ("tekeningen mogen ook").
- Meerdere krachten in één tekening bij Krachten tekenen.
- Opgaven met krachten in evenwicht, drie krachten in 2D en ontbinden in niet-loodrechte richtingen.
- Overstappen op de gedeelde `oefenlab.css` en `terug.js` van de site; nog niet gedaan.
- Een toegankelijkheidstest (axe) en een test op een touchscreen of digibord.
- De knoppen onderaan doorvoeren in de apps van wiskunde, biologie en scheikunde. Dat hoort bij die apps en is hier niet gedaan.

## Bronnen en licenties
- Alle tekeningen, situaties, opgaven en teksten zijn zelf gemaakt in dit gesprek (SVG in de code). Er zijn geen externe afbeeldingen of modellen gebruikt.
- De Facet-opgave (schaar aan krachtmeter) diende alleen als voorbeeld van de werkwijze. Er is niets van overgenomen behalve het idee; het eerste uitlegvoorbeeld gebruikt dezelfde getallen (60 g, 1 cm ≙ 0,2 N).
- De geodriehoek is nagetekend naar JT's eigen wiskunde-app "Geodriehoek oefenen".
- **Lettertypes** (Google Fonts, SIL Open Font License 1.1):
  - Atkinson Hyperlegible;
  - Bricolage Grotesque;
  - Caveat.

## Tegel voor de startpagina
- **Vak:** Natuurkunde
- **Onderwerp:** Krachten
- **Titel:** Krachten
- **Soort:** Oefenapp (reeks van 2 onderdelen)
- **Link:** natuurkunde/krachten/
- **Tekst voor de leerling:** Teken krachten als pijl op schaal en meet ze met de geodriehoek. Daarna tel je krachten op tot één resulterende kracht en splits je een kracht in twee.

Wil je de twee apps toch als losse tegels:
- **Krachten tekenen** (natuurkunde/krachten/krachten-tekenen.html): "Teken een kracht als pijl: waar hij begint, welke kant hij op wijst en hoe lang hij is."
- **Krachten samenstellen** (natuurkunde/krachten/krachten-samenstellen.html): "Tel krachten op met de kop-staartmethode of de parallellogrammethode, en ontbind een kracht in twee krachten."
