/* Platentektoniek en aardbevingen — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = de id van het onderwerp in inhoud.js plus het stapnummer, bijvoorbeeld andes-3 (zie stapId in app.js).
   `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom een stap geen knop heeft.
   De knoppen komen uit gedeeld/uitleghulp.js. */
import { cirkelAnimatie } from './driecirkels.js';

/* Animatie bij Gebruik het tijdsverschil: drie stations, drie cirkels, één plek (zie ./driecirkels.js). Eigen getallen, niet die van de oefenvragen. */
cirkelAnimatie('drie-cirkels');

export const HULP = {
  /* ---------- Waarom beeft de aarde? ---------- */
  'basis-1': {
    snap: `<p>Denk aan een gekookt ei waarvan je de schaal hebt gekneusd. De schaal zit er nog omheen, maar in losse stukken. Zo ligt de buitenste laag van de aarde om de rest heen.</p>
<p>Let op: een plaat is <b>niet</b> hetzelfde als een werelddeel. Kijk op de kaart naar de Zuid-Amerikaanse plaat. Daar hoort het land bij, maar ook een groot stuk van de bodem van de Atlantische Oceaan.</p>
<p>De grenzen van de platen lopen dus vaak midden door een oceaan, en niet langs de kust.</p>`
  },
  'basis-2': { voorkennis: [{ naar: '../continenten-op-drift/index.html', tekst: 'Continenten op drift', waarom: 'Daar zie je hoe de aarde van binnen is opgebouwd en waarom platen bewegen.' }],
    snap: `<p>De mantel is <b>vast</b> gesteente dat toch stroomt. Dat lijkt niet te kunnen. Denk aan een gletsjer: ijs is hard, maar een gletsjer schuift in de loop van jaren langzaam het dal in.</p>
<p>Gesteente in de mantel is heet en staat onder hoge druk. Over miljoenen jaren vervormt het, net als dat ijs.</p>
<p>Een paar centimeter per jaar lijkt niets. Reken het eens door:</p>
<p class="uh-som">5 cm per jaar × 1 miljoen jaar = 5 miljoen cm = 50 km</p>
<p>In de tijd van de aarde is dat snel. Oceanen kunnen zo ontstaan en weer verdwijnen.</p>`,
    meer: `<p>Wat houdt de platen in beweging? Lang dacht men dat de stromende mantel de platen meesleept, zoals een lopende band.</p>
<p>Nu denken onderzoekers dat de platen vooral zichzelf trekken. Waar een oude, koude oceaanplaat de diepte in duikt, is hij zwaarder dan de mantel eromheen. Hij zakt weg en trekt de rest van de plaat achter zich aan. Dat heet <b>plaattrek</b>.</p>
<p>Platen met een lange duikende rand bewegen daarom het snelst.</p>`
  },
  'basis-3': {
    snap: `<p>Probeer een zware kast over de vloer te schuiven. Je duwt steeds harder en er gebeurt niets. Dan schiet de kast ineens een stuk door.</p>
<p>Zo gaat het ook bij een plaatgrens.</p>
<ol><li>De platen willen bewegen, maar de randen haken in elkaar vast.</li>
<li>Het gesteente buigt een beetje mee en komt onder spanning te staan. Vergelijk het met een stok die je buigt.</li>
<li>Wordt de spanning te groot, dan schiet het gesteente los. De opgeslagen energie komt in één keer vrij.</li></ol>
<p>Die energie gaat als trillingen door de aarde. Dat voel je als een aardbeving.</p>`
  },
  'basis-4': {
    snap: `<p>Waarom smelt het gesteente hier wel en op andere plekken niet? Het komt door <b>water</b>.</p>
<ol><li>De oceaanplaat lag miljoenen jaren onder zee. In het gesteente zit water.</li>
<li>Diep in de aarde komt dat water vrij en stijgt het op in de hete mantel erboven.</li>
<li>Gesteente met water erin smelt bij een lagere temperatuur. Vergelijk het met zout op een bevroren stoep: het ijs smelt terwijl het nog vriest.</li>
<li>Het gesmolten gesteente, magma, is lichter dan de omgeving en stijgt op.</li></ol>
<p>Daarom staan de vulkanen in een rij, op een afstand van de plek waar de plaat naar beneden duikt.</p>`
  },

  /* ---------- IJsland ---------- */
  'ijsland-1': { geen: 'Aanwijsstap met kaart en foto; de werking van de grens komt in de volgende stappen.' },
  'ijsland-2': {
    snap: `<p>De som in kleine stappen.</p>
<ol><li>De linkerplaat gaat 1 cm per jaar naar links. De rechterplaat 1 cm per jaar naar rechts. Samen groeit de afstand met <b>2 cm per jaar</b>.</li>
<li>In 1 miljoen jaar is dat 2 × 1 000 000 = 2 000 000 cm.</li>
<li>Reken om naar kilometers. Eén kilometer is 100 000 cm.</li></ol>
<p class="uh-som">2 000 000 cm : 100 000 = 20 km</p>
<p>Veelgemaakte fout: maar één van de twee snelheden gebruiken. De platen bewegen van elkaar af, dus je telt de snelheden op.</p>`
  },
  'ijsland-3': {
    snap: `<p>Smelten zonder dat het warmer wordt: dat klinkt vreemd. Gesteente smelt door een hogere temperatuur, maar ook door een <b>lagere druk</b>.</p>
<ol><li>Diep in de mantel is het gesteente heet genoeg om te smelten. De hoge druk houdt het toch vast.</li>
<li>Waar de platen uit elkaar gaan, ontstaat ruimte. Heet mantelgesteente stijgt op.</li>
<li>Hoger is de druk lager. Het gesteente blijft bijna even heet en smelt nu voor een deel.</li>
<li>Het magma komt in de spleet en stolt. Dat is nieuwe oceaankorst.</li></ol>
<p>Dit is een andere manier van smelten dan bij een duikende plaat. Daar zorgt water voor het smelten.</p>`,
    meer: `<p>Een mid-oceanische rug ligt bijna overal diep onder water. Waarom steekt IJsland er dan bovenuit?</p>
<p>Onder IJsland ligt ook een <b>hotspot</b>: een plek waar extra heet gesteente uit de diepe mantel opstijgt. Er ontstaat daardoor veel meer magma dan op de rest van de rug. De korst is er dikker en komt boven zee uit.</p>
<p>IJsland is dus een bijzonder stuk rug, waar je op het land kunt zien wat elders op de zeebodem gebeurt.</p>`
  },
  'ijsland-4': {
    snap: `<p>De strepen werken als de jaarringen van een boom, maar dan naar twee kanten.</p>
<ul><li>Bij de rug ligt het gesteente dat net is gestold: het jongste.</li>
<li>Elk stuk schuift daarna met de plaat mee naar buiten. Ver van de rug ligt dus het oudste gesteente.</li>
<li>Links en rechts van de rug zie je hetzelfde patroon, in spiegelbeeld.</li></ul>
<p>Je kunt de ouderdom ook uitrekenen: afstand tot de rug gedeeld door de snelheid van de plaat.</p>
<p class="uh-som">40 km bij 1 cm per jaar = 4 000 000 cm : 1 cm per jaar = 4 miljoen jaar</p>`,
    meer: `<p>Op de echte zeebodem zijn zulke strepen gemeten, als verschillen in magnetisme. Het magneetveld van de aarde keert af en toe om. Stollend gesteente legt de richting van dat moment vast.</p>
<p>Schepen maten in de jaren zestig aan beide kanten van een rug hetzelfde streeppatroon, in spiegelbeeld. Dat was sterk bewijs dat de zeebodem uit elkaar schuift.</p>
<p>De oudste oceaanbodem is ongeveer 180 miljoen jaar oud. Dat is jong: continenten hebben gesteente van miljarden jaren oud. Oude oceaanbodem verdwijnt weer bij subductie.</p>`
  },

  /* ---------- Andes ---------- */
  'andes-1': { voorkennis: [{ naar: '../../natuurkunde/dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar zie je wat dichtheid is.' }],
    snap: `<p>'Dichter' betekent: zwaarder bij hetzelfde volume. Een blok oceaankorst weegt meer dan een even groot blok continentkorst.</p>
<table><thead><tr><th>korst</th><th>gesteente</th><th>dichtheid</th></tr></thead><tbody>
<tr><td>oceanisch</td><td>vooral basalt</td><td>ongeveer 3,0 g/cm³</td></tr>
<tr><td>continentaal</td><td>vooral graniet</td><td>ongeveer 2,7 g/cm³</td></tr></tbody></table>
<p>Beide platen drijven op de mantel. De continentkorst drijft hoger, zoals een blok licht hout hoger in het water ligt dan een blok zwaar hout.</p>
<p>Botsen ze, dan gaat de zwaarste onderdoor. Dat is de oceaanplaat.</p>`
  },
  'andes-2': {
    snap: `<p>Een <b>trog</b> is een lange, diepe geul in de zeebodem. Hij ligt precies op de plek waar de oceaanplaat naar beneden buigt.</p>
<p>Haal een trog niet door elkaar met een rug:</p>
<table><thead><tr><th></th><th>trog</th><th>rug</th></tr></thead><tbody>
<tr><td>vorm</td><td>diepe geul</td><td>bergketen onder water</td></tr>
<tr><td>platen</td><td>naar elkaar toe</td><td>uit elkaar</td></tr>
<tr><td>korst</td><td>verdwijnt</td><td>ontstaat</td></tr></tbody></table>
<p>De trog voor de kust van Peru en Chili is ongeveer 8 kilometer diep.</p>`
  },
  'andes-3': {
    snap: `<p>Veel leerlingen denken dat de duikende plaat zelf smelt, door de wrijving of de hitte. Dat is niet wat hier gebeurt.</p>
<ol><li>De plaat neemt water mee de diepte in. Dat water zit in het gesteente.</li>
<li>Op ongeveer 100 km diepte komt het water vrij. Het stijgt op in de mantel <b>boven</b> de plaat.</li>
<li>Met water erbij smelt dat mantelgesteente bij een lagere temperatuur.</li>
<li>Het magma stijgt op naar de vulkanen.</li></ol>
<p>Daarom staan de vulkanen niet bij de trog, maar een stuk landinwaarts: boven de plek waar de plaat 100 km diep is.</p>`,
    meer: `<p>Vulkanen boven een duikende plaat barsten vaak met een explosie uit. Op IJsland stroomt de lava meestal rustig weg. Dat verschil komt door het magma.</p>
<p>Boven een duikende plaat is het magma taai en zit er veel gas in, onder andere waterdamp. Het gas kan niet makkelijk ontsnappen. De druk loopt op, tot de vulkaan openbarst. Er ontstaan steile, kegelvormige vulkanen.</p>
<p>Bij een rug is het magma dun en vloeibaar. Het gas ontsnapt makkelijk en de lava stroomt uit.</p>`
  },
  'andes-4': {
    snap: `<p>Aardbevingen ontstaan waar gesteente vastzit en losschiet. Hier is dat het raakvlak tussen de twee platen, en de duikende plaat zelf.</p>
<p>Volg de paarse punten van links naar rechts:</p>
<ul><li>bij de trog liggen ze <b>ondiep</b>;</li><li>verder landinwaarts liggen ze steeds <b>dieper</b>.</li></ul>
<p>Ze tekenen dus de schuine lijn van de plaat die naar beneden gaat. Maak je de duikhoek in het lab groter, dan loopt de rij punten steiler.</p>`,
    meer: `<p>Zo is subductie ook ontdekt. Onderzoekers bepaalden van duizenden aardbevingen de plaats en de diepte. In een doorsnede lagen ze op een schuin vlak dat vanaf de trog de aarde in gaat.</p>
<p>Dat vlak heet de <b>Wadati-Benioffzone</b>. De diepste bevingen liggen op ongeveer 700 km. Dieper is de plaat te warm geworden om nog te breken.</p>`
  },

  /* ---------- Himalaya ---------- */
  'himalaya-1': {
    snap: `<p>Het gebeurt in twee fasen. Die worden vaak door elkaar gehaald.</p>
<ol><li><b>Eerst subductie.</b> Tussen India en Azië lag een oceaan. De oceaanbodem dook onder Azië weg, net als bij de Andes. India kwam daardoor steeds dichterbij.</li>
<li><b>Dan de botsing.</b> Toen de oceaanbodem op was, kwamen de twee continenten tegen elkaar aan.</li></ol>
<p>De doorsnede in het lab laat de tweede fase zien: twee keer continentkorst.</p>`
  },
  'himalaya-2': {
    snap: `<p>Bij de Andes dook de zware oceaanplaat onder. Waarom gebeurt dat hier niet?</p>
<p>Beide platen dragen hier lichte continentkorst. Die is te licht om in de zwaardere mantel weg te zakken. Vergelijk het met twee kurken op water: je kunt de ene niet zomaar onder de andere duwen.</p>
<p>De platen blijven wel naar elkaar toe bewegen. Het gesteente kan maar één kant op: het wordt in elkaar gedrukt, zoals de kreukelzone van een auto bij een botsing.</p>`
  },
  'himalaya-3': {
    snap: `<p>Leg een tafelkleed plat op tafel en schuif het vanaf één kant in elkaar. Het kleed wordt <b>korter</b> en er komen <b>plooien</b> omhoog. Er is niets bijgekomen: hetzelfde kleed neemt minder plek in en wordt daardoor dikker.</p>
<p>Met gesteentelagen gebeurt hetzelfde, heel langzaam.</p>
<ul><li><b>Plooien:</b> de lagen buigen in golven.</li>
<li><b>Over elkaar schuiven:</b> gesteente breekt, en het ene pak lagen schuift over het andere heen.</li></ul>
<p>In beide gevallen wordt de korst korter en dikker.</p>`,
    meer: `<p>Hoog in de Himalaya, ook bij de top van de Mount Everest, ligt kalksteen met fossielen van zeedieren. Dat gesteente is ontstaan op de bodem van de oceaan die tussen India en Azië lag.</p>
<p>Bij de botsing is die zeebodem in elkaar gedrukt en kilometers omhoog geduwd. De fossielen zijn bewijs dat het gebergte uit vroegere zeebodem is opgebouwd.</p>`
  },
  'himalaya-4': {
    snap: `<p>Denk aan een ijsberg. Je ziet een punt boven water, maar het grootste deel zit eronder. Een grotere ijsberg steekt hoger uit én reikt dieper.</p>
<p>De korst drijft op dezelfde manier op de zwaardere mantel. Wordt de korst dikker, dan gebeurt er twee dingen tegelijk:</p>
<ul><li>een deel komt hoger: de bergen;</li><li>een groter deel zakt dieper: de <b>korstwortel</b>.</li></ul>
<p>Onder een hoog gebergte is de korst daarom veel dikker dan onder laagland.</p>`,
    meer: `<p>Dit drijfevenwicht heet <b>isostasie</b>. Het werkt ook de andere kant op. Slijt een gebergte af door erosie, dan wordt het lichter en veert de korst langzaam omhoog. Daardoor duurt het heel lang voor een gebergte verdwenen is.</p>
<p>Je ziet isostasie ook in Scandinavië. In de laatste ijstijd lag daar een ijskap van kilometers dik, die de korst naar beneden drukte. Het ijs is al duizenden jaren weg, en het land komt nog steeds omhoog, op sommige plekken bijna een centimeter per jaar.</p>`
  },

  /* ---------- San Andreas ---------- */
  'san-andreas-1': { geen: 'Aanwijsstap met kaart en foto; de werking van de breuk komt in de volgende stappen.' },
  'san-andreas-2': {
    snap: `<p>Vergelijk deze grens met de twee andere soorten.</p>
<table><thead><tr><th>de platen gaan</th><th>korst</th><th>vulkanen</th></tr></thead><tbody>
<tr><td>uit elkaar</td><td>komt erbij</td><td>ja</td></tr>
<tr><td>naar elkaar toe</td><td>verdwijnt of wordt dikker</td><td>bij subductie</td></tr>
<tr><td>langs elkaar</td><td>blijft gelijk</td><td>nee</td></tr></tbody></table>
<p>Bij een transformbreuk komt er geen magma omhoog. Er zijn dus geen vulkanen. Aardbevingen zijn er juist wel, omdat de platen langs elkaar schuren en vasthaken.</p>`
  },
  'san-andreas-3': {
    snap: `<p>'De andere plaat schuift naar rechts': het maakt niet uit op welke plaat je staat.</p>
<ol><li>Ga in gedachten op de linkerplaat staan en kijk over de breuk heen. De overkant schuift voor jou naar rechts.</li>
<li>Steek over en draai je om. Je kijkt nu de andere kant op. Ook nu schuift de overkant voor jou naar rechts.</li></ol>
<p>Je ziet het in het echt aan dingen die recht over de breuk liepen: een weg, een hek of een beekje. Na een beving zit er een knik in. Het stuk aan de overkant is opgeschoven.</p>
<p>In het lab doen de twee bruine lijnen hetzelfde.</p>`
  },
  'san-andreas-4': {
    snap: `<p>Niet elk stuk van de breuk doet hetzelfde.</p>
<ul><li>Op sommige stukken <b>kruipen</b> de platen langzaam langs elkaar. De spanning loopt daar niet hoog op.</li>
<li>Op andere stukken zit de breuk <b>vast</b>. De platen bewegen door, het gesteente buigt mee en de spanning groeit.</li></ul>
<p>Hoe langer een stuk vastzit, hoe meer beweging er nog 'ingehaald' moet worden. Schiet het los, dan gebeurt dat in één keer.</p>`,
    meer: `<p>Bij de aardbeving van San Francisco in 1906 verschoof de grond langs de breuk op sommige plekken ongeveer zes meter, in minder dan een minuut. De platen bewegen daar een paar centimeter per jaar. De breuk haalde dus in één keer de beweging van meer dan honderd jaar in.</p>
<p>Onderzoekers meten nu met gps hoe snel de platen bewegen en welke stukken van de breuk vastzitten. Zo weten ze waar veel spanning is opgebouwd. Wanneer een stuk losschiet, kan niemand voorspellen.</p>`,
    voorkennis: [{ stap: 'basis-3', tekst: 'Stap: Aardbevingen op de grens', waarom: 'Daar staat hoe spanning in gesteente zich opbouwt en vrijkomt.' }]
  },

  /* ---------- Marianen ---------- */
  'japan-1': {
    meer: `<p>Het diepste punt van de Marianentrog heet de Challengerdiepte. De zeebodem ligt daar bijna 11 kilometer onder het wateroppervlak.</p>
<p>Ter vergelijking: de Mount Everest is bijna 9 kilometer hoog. Zet je die berg in de trog, dan staat de top nog ongeveer 2 kilometer onder water.</p>`
  },
  'japan-2': {
    snap: `<p>Waarom is oude oceaanplaat zwaarder dan jonge?</p>
<ol><li>Nieuwe oceaankorst ontstaat heet, bij een rug.</li>
<li>De plaat schuift van de rug weg en koelt miljoenen jaren af.</li>
<li>Koud gesteente krimpt een beetje. Dezelfde massa neemt minder ruimte in: de dichtheid wordt groter.</li>
<li>Onder de plaat groeit ook een steeds dikkere laag afgekoeld mantelgesteente aan.</li></ol>
<p>Hoe ouder de plaat, hoe kouder, dikker en zwaarder. Botsen twee oceaanplaten, dan duikt de oudste het makkelijkst weg. In het lab kies je daarom zelf welke plaat de oudste is.</p>`
  },
  'japan-3': {
    snap: `<p>Het smelten gaat hier net zo als bij de Andes: water uit de duikende plaat laat de mantel erboven smelten.</p>
<p>Het verschil zit in wat erboven ligt.</p>
<ul><li><b>Andes:</b> boven de duikende plaat ligt een continent. De vulkanen staan op het land.</li>
<li><b>Marianen:</b> boven de duikende plaat ligt oceaanbodem. De vulkanen groeien vanaf de zeebodem omhoog. Komen ze boven water, dan zijn het eilanden.</li></ul>
<p>De eilanden liggen in een gebogen rij langs de trog. Zo'n rij heet een <b>eilandboog</b>.</p>`,
    voorkennis: [{ stap: 'andes-3', tekst: 'Stap: Volg water en magma (Andes)', waarom: 'Daar staat in stappen hoe water uit de plaat de mantel laat smelten.' }]
  },
  'japan-4': {
    snap: `<p>Niet elke aardbeving onder zee geeft een tsunami. Het gaat erom of de zeebodem <b>omhoog of omlaag</b> gaat.</p>
<ol><li>De bovenste plaat zit vast aan de duikende plaat en wordt jarenlang mee naar beneden gebogen.</li>
<li>Bij de beving schiet de rand los en veert in één keer omhoog.</li>
<li>De zeebodem tilt al het water erboven op. Dat water stroomt weg als een golf.</li></ol>
<p>Schuiven de platen alleen langs elkaar, zoals bij San Andreas, dan wordt het water niet opgetild.</p>`
  },

  /* ---------- Aardbeving ---------- */
  'aardbeving-1': {
    snap: `<p>De twee woorden lijken op elkaar. De voorvoegsels helpen je.</p>
<ul><li><b>Hypo</b> betekent 'onder'. Het hypocentrum ligt onder de grond: de plek waar de breuk begint te schuiven.</li>
<li><b>Epi</b> betekent 'op'. Het epicentrum ligt op het aardoppervlak, recht boven het hypocentrum.</li></ul>
<p>Op een kaart kun je alleen het epicentrum aangeven. Voor het hypocentrum heb je ook de diepte nodig.</p>`
  },
  'aardbeving-2': {
    snap: `<p>De P staat voor <b>primair</b>: deze golf komt als eerste aan.</p>
<p>Een P-golf duwt en trekt het gesteente in de richting waarin de golf loopt. Leg een springveer op tafel en geef een duw tegen het uiteinde. Je ziet een verdichting door de veer lopen. Geluid in de lucht werkt op dezelfde manier.</p>
<p>Gesteente laat zich moeilijk samendrukken en veert snel terug. Daardoor gaat deze golf zo snel.</p>`
  },
  'aardbeving-3': {
    snap: `<p>De S staat voor <b>secundair</b>: deze golf komt als tweede aan.</p>
<p>Een S-golf schudt het gesteente <b>dwars</b> op de richting waarin de golf loopt. Houd een touw vast en beweeg je hand op en neer. De golf loopt naar voren, het touw zelf gaat op en neer.</p>
<p>Deze beweging gaat trager door gesteente dan het duwen en trekken van de P-golf. Het schudden van een S-golf richt vaak meer schade aan gebouwen aan.</p>`,
    meer: `<p>Een S-golf kan niet door een vloeistof. Een vloeistof geeft mee als je er dwars tegen duwt en veert niet terug. Een P-golf kan wel door een vloeistof.</p>
<p>Na een zware aardbeving meten stations aan de andere kant van de aarde wel P-golven, maar geen S-golven die recht door het midden zijn gegaan. Daaruit weten we dat de buitenkern van de aarde vloeibaar is.</p>`
  },
  'aardbeving-4': {
    snap: `<p>Denk aan onweer. Je ziet de flits meteen en hoort de donder later. Hoe verder het onweer weg is, hoe langer je wacht.</p>
<p>Bij een aardbeving is de P-golf de 'flits' en de S-golf de 'donder'. Een voorbeeld voor een station op 84 km van de bron:</p>
<p class="uh-som">P-golf: 84 km : 6 km/s = 14 s<br>S-golf: 84 km : 3,5 km/s = 24 s<br>verschil: 10 s</p>
<p>Staat het station twee keer zo ver weg, dan is het verschil ook twee keer zo groot. Uit het tijdsverschil volgt dus de afstand.</p>`,
    meer: `<p>Eén station weet alleen de <b>afstand</b> tot de bron, niet de richting. De bron kan overal liggen op een cirkel rond het station.</p>
<p>Een tweede station geeft een tweede cirkel. Twee cirkels snijden elkaar op twee plekken. Pas een derde cirkel wijst één plek aan. Daarom zijn er minstens drie meetstations nodig om een aardbeving te lokaliseren.</p>
<div data-uh-anim="drie-cirkels"></div>
<p>Let op: de cirkels zijn geen golven. De golven vertrekken bij de bron. Een cirkel laat alle plekken zien die op de berekende afstand van het station liggen. De getallen zijn een voorbeeld.</p>
<p>In dit voorbeeld ligt de bron vlak onder het oppervlak. Ligt de bron diep, dan gaan de drie cirkels op de kaart niet precies door één punt. Het epicentrum ligt dan in het kleine gebied ertussen.</p>`
  },

  /* ---------- Tsunami ---------- */
  'tsunami-1': {
    snap: `<p>Probeer het in gedachten in een badkuip.</p>
<ul><li>Duw je vlakke hand vanaf de bodem snel <b>omhoog</b>. Het water boven je hand komt omhoog en er loopt een golf door het bad.</li>
<li>Schuif je hand over de bodem <b>opzij</b>. Er gebeurt bijna niets aan het oppervlak.</li></ul>
<p>Bij een tsunami is het net zo. De zeebodem tilt de hele kolom water erboven op, van de bodem tot het oppervlak. Dat is veel meer water dan bij een golf die de wind maakt. Die beweegt alleen de bovenste meters.</p>`
  },
  'tsunami-2': {
    snap: `<p>Een tsunami op open zee ziet er heel anders uit dan je verwacht.</p>
<table><thead><tr><th></th><th>windgolf</th><th>tsunami op open zee</th></tr></thead><tbody>
<tr><td>hoogte</td><td>meters</td><td>vaak minder dan een meter</td></tr>
<tr><td>lengte van top tot top</td><td>tientallen meters</td><td>honderden kilometers</td></tr>
<tr><td>snelheid</td><td>als een fietser</td><td>als een vliegtuig</td></tr></tbody></table>
<p>Een schip op zee merkt er niets van: het gaat in een paar minuten een klein stukje omhoog en omlaag. Het gevaar zit in de enorme hoeveelheid water die meebeweegt, niet in de hoogte op zee.</p>`,
    meer: `<p>De snelheid van een tsunami hangt alleen af van de diepte van het water: <b>v = √(g · d)</b>. Daarin is g de valversnelling (9,8 m/s²) en d de diepte in meters.</p>
<p class="uh-som">5000 m diep: v = √(9,8 × 5000) ≈ 221 m/s ≈ 800 km/h<br>50 m diep: v = √(9,8 × 50) ≈ 22 m/s ≈ 80 km/h</p>
<p>Een honderd keer zo kleine diepte geeft een tien keer zo kleine snelheid. De formule geldt alleen voor golven die veel langer zijn dan het water diep is.</p>`
  },
  'tsunami-3': {
    snap: `<p>Denk aan een file die ontstaat. De voorste auto's remmen af. De auto's erachter rijden nog hard en komen dichter op elkaar.</p>
<p>Met de golf gebeurt hetzelfde.</p>
<ol><li>De voorkant van de golf komt in ondiep water en gaat langzamer.</li>
<li>De achterkant zit nog in dieper water en loopt in.</li>
<li>De golf wordt korter. Al het water moet ergens heen: het gaat omhoog.</li></ol>
<p>Zo wordt een golf van minder dan een meter op zee bij de kust meters hoog.</p>`
  },
  'tsunami-4': {
    snap: `<p>De golf gaat door twee zones, elk met een eigen snelheid. Reken de reistijd per zone uit en tel ze op.</p>
<p>Een voorbeeld met ronde getallen:</p>
<p class="uh-som">diep water: 400 km met 800 km/h = 0,5 uur<br>ondiep water: 40 km met 80 km/h = 0,5 uur<br>samen: 1 uur</p>
<p>Het korte ondiepe stuk kost hier evenveel tijd als het lange diepe stuk. Reken dus niet met één gemiddelde snelheid over de hele afstand.</p>`,
    meer: `<p>Rond de Grote Oceaan liggen meetboeien met een druksensor op de zeebodem. Die meet het gewicht van het water erboven en merkt een tsunami op die aan het oppervlak nauwelijks te zien is.</p>
<p>Omdat de snelheid uit de diepte volgt, kunnen computers uitrekenen wanneer de golf welke kust bereikt. Verre kusten krijgen zo uren van tevoren een waarschuwing. Dicht bij de bron is er soms maar een paar minuten.</p>
<p>Soms trekt de zee zich eerst ver terug voordat de golf komt. Dat is een teken om meteen naar hoger gelegen grond te gaan.</p>`
  },

  vervolg: [
    { naar: '../vulkanen/index.html', tekst: 'Vulkanen', waarom: 'Daar zie je hoe magma ontstaat en waarom de ene vulkaan rustig is en de andere niet.' },
    { naar: '../van-berg-tot-zandkorrel/index.html', tekst: 'Van berg tot zandkorrel', waarom: 'Daar zie je wat er met een gebergte gebeurt nadat het is ontstaan: verwering, erosie en afzetting.' }
  ]
};
