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

---

## Krachten tekenen — touchbediening fase 1, 19 oktober 2026

**Status: ter controle.** Werkkaart: de pull request van
`codex/krachten-tekenen-touch`. Uitsluitend de expliciet opgedragen fase 1;
niet samengevoegd of gepubliceerd. Deze sectie is leidend voor deze app;
de oorspronkelijke overdracht hierboven blijft als geschiedenis staan.

### Actuele basis en afbakening

Gebaseerd op GitHub main `421b4c72f912b24d38eb0e2c071197e471e5c904`,
inclusief de inmiddels samengevoegde verbeteringen aan Hefbomen en katrollen.
De actuele bestanden zijn via de GitHub-koppeling gelezen en daarna met Git
opgehaald. Er zijn geen losse ZIP-versies als werkbasis gebruikt.

De opdracht van de eigenaar geeft expliciet scopeakkoord voor touchbediening,
fijnregeling, mobiel werkvlak en toetsenbordbediening. De onderstaande concrete
werkpunten vallen daarbinnen. Er zijn geen optionele uitbreidingen uitgevoerd.
De leerlingpagina is de actuele bron; de historische `krachten-review/` en
`*-syntax.js` in de hefboombronnen zijn geen bouwinvoer en blijven ongewijzigd.

Gewijzigd:

- `site/natuurkunde/krachten/krachten-tekenen.html`: uitsluitend bediening,
  toegankelijkheid en schermindeling; geen nieuwe runtime-afhankelijkheden.
- `bronnen/krachten/tests/browser.py`: gerichte browser- en regressietests.
- `overdracht/krachten.md`: dit overdrachts- en testverslag.

Hefbomen en katrollen, referentielabs, gedeelde componenten, routes en links
zijn niet gewijzigd. De nieuwe opgavengenerator, krachten optellen en
einduitdaging vallen buiten deze fase.

### Bevindingen, oorzaken en uitgevoerde werkpunten

| Onderdeel | Voor de wijziging / oorzaak | Na de wijziging |
|---|---|---|
| Aangrijpingspunt | Alleen de pijllijn vastpakken; vinger bedekt de constructie. Bij korte pijlen liggen lijn en pijlpunt dicht bij elkaar. | Extra vierkant handvat **begin**, naast het echte beginpunt. Het verplaatst de pijl zonder hoek of lengte te wijzigen. De lijn blijft sleepbaar. |
| Richting en lengte | Slepen gebruikt direct de vingerpositie als pijlpunt; vastpakken naast het exacte punt kan een sprong geven. | Extra rond handvat **punt** naast de pijlpunt. De afstand tussen vinger en pijlpunt blijft tijdens de sleepactie behouden, ook bij de bestaande muisbediening. |
| Handvatten | Geen herkenbare, afzonderlijke bedieningsvlakken naast de constructie. | Handvatten van minimaal 44 schermpixels bij het normale werkvlak, met tekst, verschillende vorm, verbindingslijntjes en toegankelijke namen. Ook bij een heel korte pijl blijven de extra handvatten uit elkaar. |
| Fijnregeling | Pijl alleen met toetsen nauwkeurig te verschuiven; geen bruikbaar alternatief met tabletknoppen. | Knoppen voor verplaatsen met één modeleeneenheid, draaien met 1° en pijllengte met 1 mm op de modelschaal. Keuze tussen pijl, geodriehoek en vergrootglas. Geen aflezen van de juiste oplossing, geen nieuwe numerieke antwoordhulp op meetniveaus. |
| Sleepcyclus | Geen controle op actieve pointer, primaire aanraking of muisknop; verloren capture werd niet opgeruimd. | Eén primaire pointer tegelijk, pointercapture, afronden/afbreken bij up, cancel, verloren capture, vensterfocusverlies en wisselen van opgave/niveau/modus. Kleine tikbewegingen veranderen de stand niet. De eindpositie van een voltooide sleepactie wordt verwerkt. |
| Touchscroll | In Chromium-touch-emulatie kon een browsergebaar een SVG-sleepactie afbreken, ondanks `touch-action` op de vorm. | Gerichte, niet-passieve `touchstart`-fallback op sleepbare onderdelen en tijdens een actieve sleepactie. De achtergrond en pagina houden hun normale scrollgebaren. |
| Geodriehoek | Verplaatsen en draaien alleen met slepen; te klein op telefoon. | Bestaande geodriehoek en cm/mm/gradenverdeling behouden. Pijltjestoetsen verplaatsen, A/D draaien, plus fijnregelknoppen. Zichtbare focus. Bestaand vastklikken bij slepen behouden. |
| Vergrootglas | Alleen versleepbaar, geen toetsenbordalternatief. | Slepen, pijltjestoetsen en fijnregelknoppen. De bestaande vergroting van 2,2× blijft gelijk. |
| Mobiel werkvlak | Het hele vlak, inclusief geodriehoek, kromp tot telefoonbreedte; millimeterstreepjes werden erg klein. | Intern horizontaal verschuifbaar venster: minimaal 600 px zonder en 1040 px met geodriehoek. Geen horizontale overloop van de pagina. Nieuwe opgaven tonen de losse pijl weer; niveau 5 centreert de te meten pijl. |
| Indeling en focus | Vastgezet werkpaneel wordt met extra bediening te hoog; tabs missen standaard pijltjestoetsbediening. | Werkpaneel scrolt mee met de pagina. Knoppen en opdrachten staan buiten het verschuifbare venster. Focusbaar venster, duidelijke instructies, tabs met links/rechts/Home/End. |

De aanpak uit Hefbomen is gericht gebruikt voor het verschuifbare werkvenster,
keyboardalternatieven en pointerafhandeling. De meetdriehoek uit dat lab is niet
overgenomen: die meet modelmeters en past niet bij deze bestaande centimeterschaal.

### Behoud en risicoafbakening

De vijf niveau-instellingen, alle twaalf bestaande situatiegeneratoren, de
krachtenschalen, tekeningen, bootberekening en beoordelingsfuncties zijn
tekstueel vergeleken met de basisversie en ongewijzigd. Ook de inhoudelijke
uitlegstappen zijn ongewijzigd. De instelbare waterdichtheid zat al correct in
de bootberekening; er is geen natuurkundige reparatie uitgevoerd.

De fijnregeling gebruikt alleen de eigen pijl of het gekozen hulpmiddel. Ze
zet niets automatisch op het juiste punt, de juiste hoek of de juiste lengte.
Bestaand vastklikken bij slepen blijft behouden; fijnregelstappen klikken niet
vast. Een afgeronde opgave, demonstratie en de vaste pijl van niveau 5 blijven
geblokkeerd voor pijlwijzigingen.

### Reproduceerbare controles

De gerichte test start zelf een tijdelijke lokale HTTP-server. Benodigd:
Python met Playwright en een lokale Chromium op `/usr/bin/chromium`.
In de gebruikte omgeving:

```sh
/workspace/.oefenlab-venv/bin/python bronnen/krachten/tests/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Voor `tools/browsertest.py` is alleen tijdens het uitvoeren, via een tijdelijk
script buiten de repository, de Chromium-launch naar `/usr/bin/chromium`
verwezen. Het gedeelde testscript is niet aangepast. Geen testpakketten of
browserbestanden zijn toegevoegd aan de site.

### Definitieve testresultaten

- **Chromium/Playwright: geslaagd** op desktop 1280×900 (muis en toetsenbord),
  tablet 768×1024 en 1024×768 (touch-emulatie), telefoon 390×844 en 844×390
  (touch-emulatie). Touchgebaren gaan via de browserinvoer, inclusief echte
  hit-testing en pointercapture; niet uitsluitend via nagebootste DOM-events.
- Op alle vijf formaten: aangrijpingspunt verplaatsen zonder hoek/lengte te
  wijzigen; pijlpunt draaien en verlengen zonder het beginpunt te verschuiven;
  vastpakken naast de pijlpunt zonder sprong; onafhankelijke fijnregelstappen;
  toetsen voor pijl/geodriehoek/vergrootglas; geodriehoek slepen/draaien;
  vergrootglas slepen; blokkering van de vaste niveau-5-pijl en vrijgeven op
  niveau 1; geen horizontale pagina-overloop.
- Op alle touchformaten: horizontaal verschuiven over leeg tekenvlak,
  verticaal paginaschuiven buiten handvatten, geen paginaschuiven tijdens
  pijlverplaatsing, touchcancel en daarna opnieuw slepen. Massa en dichtheid
  van de boot met aanraking op de bestaande schuifregelaars aangepast.
- Desktopregressie: alle **12 situaties × 5 niveaus = 60 opgaven** met
  geldige antwoorden geaccepteerd; op niveaus 1–4 ieder apart verkeerde
  positie, richting en lengte afgewezen; op niveau 5 verkeerde invoer
  afgewezen. Opnieuw controleren telt niet dubbel. Opnieuw proberen,
  hintteksten na controleren, uitgewerkte oplossing en niveauwisselingen
  functioneren.
- Alle acht vrije tekeningen geopend. Bootmassa en waterdichtheid veranderen
  de bestaande volume-/diepganguitkomsten. De bestaande 3D-boot opent,
  volgt dezelfde waterdichtheid en kan draaien; terug naar 2D werkt.
- De bestaande stap-voor-stapuitleg doorlopen tot het einde; ander voorbeeld
  werkt. Toetsenbordtabs ondersteunen links/rechts/Home en niveauknoppen
  ondersteunen spatie. Verloren capture en niveauwissel tijdens muisslepen
  beëindigen de oude sleepactie.
- Geen JavaScript-fouten, ontbrekende bestanden of externe verzoeken in de
  gerichte browserproeven. De bestaande gedeelde teruglink blijft beschikbaar.
- `python3 tools/controleer.py`: **Alles in orde**, 72 HTML-bestanden.
- Brede `tools/browsertest.py`: **57 pagina’s in orde**. De twee al bekende
  waarschuwingen voor horizontale overloop in Schakelingenlab blijven staan;
  die bestanden zijn niet gewijzigd.
- JavaScript-syntax en `git diff --check`: geslaagd. Bronvergelijking bevestigt
  behoud van niveau-instellingen, situatiegeneratoren, natuurkundige
  berekeningen, beoordeling en inhoudelijke demonstratiestappen.

### Beperkingen en resterende aandachtspunten

Geen fysiek touchscreen, iPad, smartphone of Chromebook beschikbaar; alle
touchcontroles hierboven zijn browseremulatie. Safari/iPadOS, Firefox en een
schermlezer zijn niet afzonderlijk getest. Controle op die echte apparaten
blijft nodig voor publicatie; emulatie bewijst hun werking niet.

Het werkvlak vereist op een smal scherm bewust horizontaal verschuiven. De
schaal is een modelschaal, geen fysieke schermcentimeter. Het bestaande
vergrootglas bedekt zijn meetgebied en onderschept aanraking daar; de nieuwe
fijnregelknoppen bieden bediening terwijl je door het glas kijkt. De vergroting
kan ook worden verplaatst of verborgen. Er zijn geen grotere didactische of
natuurkundige problemen binnen deze fase gerepareerd.

---

## Krachten tekenen — uitgebreide opgavengenerator, fase 2

**Status: ter controle.** Werkkaart: pull request van
`codex/krachten-tekenen-opgaven`. De eigenaar heeft fase 2 expliciet opgedragen;
geen fase 3, krachten optellen of einduitdaging uitgevoerd. Niet gemerged of
gepubliceerd.

### Basis, scope en bestanden

PR #30 is via GitHub gecontroleerd: **gemerged** in
`8f99864635dba56582d690d7158fbc37bcace6c7`. De nieuwe branch is vanaf deze
actuele main gemaakt; vóór oplevering is main opnieuw opgehaald en vergeleken.
De fase-1-sectie hierboven is de historische oplevering vóór die merge.

Vooraf gelezen: actuele ontwikkelafspraken, deze volledige overdracht,
applicatiecode, fase-1-tests en bediening, relevante situaties en generatoren
van Krachten samenstellen, gedeelde koppelingen en de centrale beeldcatalogus.
De huidige HTML blijft de bouwbron; historische hefboomexports zijn niet
opnieuw toegepast.

Alleen deze bestanden wijzigen:

- `site/natuurkunde/krachten/krachten-tekenen.html`: nieuwe bankvarianten,
  getallenkeuze, opgavenselectie en bijbehorende feedback/demonstratieteksten.
- `bronnen/krachten/tests/generator.py`: systematische generator-, corrector-,
  schaalgrens-, selectie-, teken- en demonstratieproeven.
- `bronnen/krachten/NATUURKUNDIGE-CONTROLE.md`: modellen, motivatie, punten,
  krachtberekeningen en grenzen per nieuwe variant.
- `overdracht/krachten.md`: dit verslag.

De bestaande vijf niveaus, muis-/touchbediening, handvatten, fijnregeling,
geodriehoek, vergrootglas, animatieklok, vrije modus, bootregelaars,
scoretelling, navigatie en gedeelde componenten blijven behouden. De bronblokken
voor pijlbediening, slepen/toetsen/fijnregeling, geodriehoek en vergrootglas
zijn bytegelijk met main vergeleken. Andere labs zijn niet gewijzigd.

### Nieuwe situaties en natuurkundige keuzes

De twaalf oorspronkelijke situatie-krachtcombinaties blijven aanwezig. Acht
nieuwe contexten voegen dertien varianten toe: **25 bankvarianten in totaal**,
verdeeld over vijftien fysieke contexten. Dit volgt de oorspronkelijke telling,
waarin zwaartekracht en normaalkracht op dezelfde doos aparte situaties zijn.

| Context | Toegevoegde krachten |
|---|---|
| Gelijkmatig boek op tafel | Zwaartekracht, normaalkracht |
| Bloempot met licht ophangsysteem aan één verticaal touw | Zwaartekracht, spankracht |
| Winkelwagen met hand op het handvat | Horizontale duwkracht, links/rechts |
| Auto aan een sleepkabel | Trekkracht, horizontaal of 15/25/35° schuin, links/rechts |
| Schuivende kist | Remmende wrijvingskracht, tegen de beweging in |
| Volledig ondergedompelde verzwaarde bol | Zwaartekracht bij de kern, opwaartse kracht bij D |
| Recht dalende parachutist zonder wind | Zwaartekracht, luchtweerstand bij constante snelheid |
| Passagier in een stilstaande lift | Zwaartekracht, normaalkracht van de vloer |

De remmende fietser is vervangen door de kist: zo zijn de kracht en het
contactpunt toetsbaar zonder extra aannames over beide wielen en meerdere
weerstandskrachten. Bij de lift gaat de vraag over de passagier; de cabine
hangt aan een kabel en zou daarvoor spankracht vragen.

Bij evenwichtsopgaven staat expliciet welke twee krachten meetellen. De
parachutist daalt met constante snelheid; dat is ook evenwicht, niet stilstaan.
Normaalkrachten zijn resultanten in expliciet symmetrische modellen.

De verzwaarde bol onderscheidt Z bij de zware kern van D midden in het
verplaatste watervolume. Voor opwaartse kracht krijgt de leerling de grootte
in N; er wordt geen onterecht evenwicht verondersteld. De bestaande
bootopgave voor opwaartse kracht gebruikte Z en is gericht gecorrigeerd naar
D, een derde van de diepgang onder de waterlijn van het gebruikte rompmodel.
Bootmassa, waterdichtheid, verplaatst volume, diepgang en 3D-berekening zelf
zijn ongewijzigd. De waterdichtheid werkte al correct.

De centrale beeldbank (108 vermeldingen) bevatte geen passende beelden bij
deze onderwerpen. Eigen SVG-schema's volgen de bestaande stijl, met duidelijke
contacten en bevestigingen. Geen foto's of externe bestanden toegevoegd.

### Generator en opdrachtvormen

- Niveaus 1–4 blijven tekenopgaven: de kracht is gegeven in N, wordt uit de
  massa berekend met g = 10 N/kg, of volgt uit expliciet evenwicht. Niveau 5
  toont de vaste pijl om lengte en kracht te meten/berekenen.
- Alle 25 varianten zijn beschikbaar op alle vijf niveaus. Geen extra
  keuzeschermen, knoppen of niveaus toegevoegd.
- Getallen komen uit een eindige lijst geldige combinaties van lengte en
  schaal. Lengtes variëren per millimeter van 1,5 cm tot 4/4,5/5 cm, afhankelijk
  van de situatie. Hierdoor zijn er veel niet-gehele centimeteruitkomsten.
- De kracht volgt uit lengte × krachtenschaal; de gegeven massa in
  massaopgaven volgt uit F/10. Per context zijn drie passende schalen
  beschikbaar. De parachutist blijft tussen 50 en 120 kg, de passagier tussen
  40 en 100 kg. Alle correcte pijlen blijven met marge binnen het tekenvlak
  en zijn korter dan de meetbare 7 cm van de geodriehoek.
- Elke ronde bevat elke bankvariant één keer. Een voorkeursweging wisselt
  contexten, krachtsoorten en horizontale/verticale/schuine werklijnen zo veel
  mogelijk af, ook aan de rondegrens. De bank bevat fysisch meer verticale
  krachten; een gelijke verdeling van werklijnen wordt niet kunstmatig
  afgedwongen.
- Bij een volgende keer krijgt dezelfde variant een andere lengte én
  krachtgrootte. De schaal mag terugkomen. Geen onbegrensde willekeurige
  zoeklus; de geldige combinaties zijn vooraf voor die opgave bepaald.
- Het eerste bestaande uitlegvoorbeeld blijft 60 g, 0,2 N/cm en 3 cm.
  Andere voorbeelden gebruiken dezelfde gecontroleerde generator als oefenen.

### Beoordeling en feedback

De bestaande toleranties en scorevoorwaarden zijn ongewijzigd. Correctheid
van aangrijpingspunt, werklijn, zin en lengte is op de relevante niveaus
getest. Een omgekeerde pijl geldt als fout. Meetwaarden moeten volledige,
eindige getallen zijn; een komma blijft geldig, tekst achter een getal niet.

Uitwerkingen beschrijven het aangrijpingspunt, de werklijn en de zin, de
krachtberekening en de lengteberekening. Ook bij gegeven punten volgt uitleg
waarom die plaats juist is. Bij meetopgaven volgt na oplossen de uitleg van
punt, richting en zin. Gegeven hoeken van gespiegelde kabels blijven in de
uitwerking herkenbaar als kleine hoek met de horizontaal.

Bestaande teksten zijn alleen voor deze samenhang aangepast: onderscheid
richting/zin, drukkingspunt en evenwicht bij constante snelheid. De
fijnregeling raadpleegt nog steeds geen juiste oplossing.

### Definitieve controles

Uitvoering met Python/Playwright en lokale Chromium op `/usr/bin/chromium`:

```sh
/workspace/.oefenlab-venv/bin/python bronnen/krachten/tests/generator.py
/workspace/.oefenlab-venv/bin/python bronnen/krachten/tests/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

- **1.000 systematisch verdeelde opgaven:** 25 varianten × 5 niveaus × 8
  herhalingen. Eindige en positieve getallen, F = lengte × schaal, Fz = m × 10,
  realistische massagrenzen, meetbaarheid en eindpunten binnen het vlak:
  geslaagd.
- **3.800 controles met goede antwoorden en 7.000 met foutieve antwoorden:**
  geslaagd. Daaronder vallen verkeerde aangrijpingspunten, verkeerde
  werklijnen, omgekeerde zin, te korte/lange pijlen, verkeerde meetlengtes en
  krachten, ongeldige tekstinvoer, tolerantiegrenzen en net-buiten-grenzen.
  Opnieuw controleren telt niet dubbel.
- **6.000 aanvullende generaties** met extreme willekeurkeuzes: alle drie
  schalen per variant komen voor; de onafhankelijk vastgelegde minimum- en
  maximumkrachten worden bereikt en niet overschreden.
- **250 opgaven via Volgende opgave:** iedere ronde is volledig en bevat
  iedere variant eenmaal; in deze proef geen directe contextherhaling;
  iedere volgende ronde bevat nieuwe lengtes en krachten per variant.
- Nieuwe tekeningen op desktop en telefoon op alle vijf niveaus gerenderd;
  geen horizontale pagina-overloop. Representatieve tekeningen visueel bekeken.
- Alle dertien nieuwe demonstraties plus de gewijzigde bootvariant doorlopen
  tot de juiste eindpijl, met de bestaande animatieklok en gesimuleerde
  browsertijd. Het bestaande eerste voorbeeld en uitleg blijven beschikbaar.
- **Fase-1-regressies geslaagd:** desktop 1280×900 met muis en toetsenbord,
  touch-emulatie 768×1024, 1024×768, 390×844 en 844×390. Pijl, fijnregeling,
  geodriehoek, vergrootglas, scrollen, afgebroken capture, niveauwissels,
  vrije modus, bootregelaars, bestaande 3D-boot en stap-voor-stapuitleg.
  Het bestaande testbestand is ongewijzigd uitgevoerd.
- Gerichte browserproeven: geen JavaScript-fouten, ontbrekende bestanden of
  externe verzoeken.
- `tools/controleer.py`: **Alles in orde**, 72 HTML-bestanden.
- Brede `tools/browsertest.py`: **57 pagina's in orde**, alleen de twee reeds
  bekende overloopwaarschuwingen bij Schakelingenlab. Voor de launch is buiten
  de repository tijdelijk de aanwezige Chromium gekozen; geen wijziging van
  het gedeelde testscript.
- JavaScript-syntax, `git diff --check` en bronvergelijking fase 1: geslaagd.

### Beperkingen en vervolg

Touch is getest met browseremulatie; geen fysieke iPad, smartphone, tablet of
Chromebook beschikbaar. Geen afzonderlijke Safari-, Firefox- of
schermlezerproef. De bestaande horizontale verschuiving op smalle schermen
blijft nodig. Nieuwe contexten zijn 2D-schema's; er zijn geen extra 3D-modellen
toegevoegd.

De bestaande voortgang en score blijven sessiegebonden; fase 2 introduceert
geen nieuwe opslag. De opgaven blijven expliciete vereenvoudigde modellen:
vooral de verdeelde normaalkracht en luchtweerstand hebben een afgesproken
modelplaats. Er zijn geen overige grotere technische of didactische
problemen automatisch opgelost. Krachten optellen en de einduitdaging blijven
buiten deze PR.

### Vervolg: handvatten zonder tekst

PR #31 is gemerged in main `b4b9ed6`. Op aanvullend verzoek van de eigenaar
zijn de zichtbare teksten ‘begin’ en ‘punt’ uit de handvatten verwijderd.
De vormen, aanraakvlakken, verbindingslijnen, toegankelijke namen en bediening
blijven behouden. De instructie verwijst naar het vierkante en ronde handvat.

Werkbranch: `codex/krachten-tekenen-handvatten`; status: ter controle.
`tools/controleer.py`, `git diff --check` en de bestaande fase-1-browsertests
op desktop en vier touchformaten zijn geslaagd. Geen fysieke touchtest.

## Fase 3 — Krachten optellen (20 oktober 2026)

Status: **Ter controle**. Branch: `codex/krachten-tekenen-optellen`.
De eigenaar heeft zowel krachten op één lijn als schuine krachten met een
tekenconstructie opgedragen. Geen einduitdaging in deze fase.
Fase 1 (#30), fase 2 (#31) en handvatten zonder zichtbare tekst (#34) waren
al gemerged. Gestart op main `3910102`; bij afronding bijgewerkt met de actuele
main. Andere labs en gedeelde componenten zijn niet aangepast.

### Wat er is toegevoegd

- Zesde niveau naast de bestaande vijf: krachten optellen op één lijn en
  met een parallellogram. Acht opgavevormen, meerdere oriëntaties,
  willekeurige getallen en vijf krachtenschalen.
- Twee krachten in hetzelfde punt P; expliciet alleen hun resultante.
  Geen onbedoelde conclusies over evenwicht of draaieffecten.
- Eigen hulplijnen met muis, twee tikken, touchslepen of toetsenbord.
  De corrector beoordeelt beide lijnen, het krachtgetal en de resultantepijl.
- Expliciete keuze voor geen pijl bij 0 N, inclusief correcte nulcontrole.
- Gerichte feedback, uitwerkingen en acht stapsgewijze demonstraties met
  de bestaande animatieklok. Geen automatische constructie tijdens oefenen.
- Op smalle schermen staat de nieuwe opgave gecentreerd. Bij constructie
  komt P in beeld; normale verticale scrolling blijft buiten de tekenactie.

### Bestanden en validatie

`site/natuurkunde/krachten/krachten-optellen.js` bevat het onafhankelijke
opgavenmodel, de corrector en de hulplijnbediening; het HTML-bestand koppelt
dit aan de bestaande bediening. Geen bouwstap of externe afhankelijkheid.
`bronnen/krachten/OPTELLEN-CONTROLE.md` beschrijft de natuurkundige keuzes,
toleranties, meetgrenzen, toetsen en reproduceerbare tests.

Nieuwe modeltest: 3.000 opgaven, 27.000 afwijzingscontroles, geslaagd.
Nieuwe browsertest: desktop plus vier touchformaten, staand en liggend,
inclusief toetsen, nulresultante, constructie, annuleren, score en alle
acht demonstraties, geslaagd. Bestaande fase-2-generatortest: 1.000 opgaven,
3.800 correcte en 7.000 verkeerde antwoorden, geslaagd. Bestaande fase-1-
browsertests: alle vijf schermformaten, geodriehoek, vergrootglas, fijnregeling,
uitleg, vrije modus en bootsimulatie, geslaagd.

Geen test op fysieke touchapparaten en geen afzonderlijke Safari-, Firefox-
of schermlezerproef. Voortgang blijft zoals voorheen sessiegebonden.
Horizontaal verschuiven van het werkgebied blijft nodig op smalle schermen.

### Aanvullend verzoek: alleen de pijl zichtbaar

De eigenaar wil de oorspronkelijke pijl terug zonder vierkant, cirkel of
verbindingslijntjes. De losse handvatten en de gestippelde ring bij de
pijlpunt zijn verwijderd. Verplaatsen gebeurt rechtstreeks aan de pijl;
draaien en verlengen rechtstreeks aan de pijlpunt. De onzichtbare
aanraakvlakken zijn 44 px breed; toetsenbediening, focusmarkering en
fijnregeling blijven. De bedieningsinstructie en de bestaande regressietest
zijn hierop aangepast. De test controleert nu ook dat de losse handvatten
en ring daadwerkelijk ontbreken.

Pull request: https://github.com/jtreinders/Oefenlab/pull/41 — open voor
beoordeling, niet gemerged. Laatste bijgewerkte main: `5011ac8` (wijzigingen
in Vergelijkingen, geen overlap met deze app). `tools/controleer.py` slaagt;
sitebrede Chromium-controle op main `d72dc21` plus deze fase: 57 pagina's in
orde, alleen de twee bekende Schakelingenlab-overloopwaarschuwingen.
De gerichte pijl-/touchtests en fase-3-tests slagen op alle vijf formaten.
