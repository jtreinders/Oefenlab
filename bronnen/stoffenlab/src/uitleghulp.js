/* Hulpteksten bij Uitleg van Stoffen, Scheidingsmethoden en Meten en eenheden (site/gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a).
   Kort: alleen bij een echt struikelpunt. De sleutel is de uid van de stap (walks.js, rekenen.js, concentratie.js, onderbouw.js).
   build.py zet dit bestand alleen in de drie labs hierboven. Voorbeelden hebben eigen getallen: die komen niet in Oefenen voor.
   Er is geen blok vervolg: onder de laatste stap staan al links naar verwante labs. */
(function () {
const NOEMT = 'noemt en toont één ding; het beeld is genoeg', EEN = 'één duidelijke regel of handeling', ZELFDE = 'volgt uit de vorige stap';
const DICHTHEID = { naar: '../natuurkunde/dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar begin je met kubusjes van 1 cm³, zonder formule.' };
const AFLEZEN = { naar: '../natuurkunde/meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar leer je stap voor stap een schaal aflezen.' };

/* Animatie: hoeveel cm³ passen er in 1 dm³? Eerst een rij van 10, dan een laag van 100, dan 10 lagen. Schuine projectie; het aantal wordt geteld. */
const INKT = '#16233b', VAK = '#6d28d9', V1 = '#ede9fe', V2 = '#c4b5fd', V3 = '#a78bfa', E = 13;
const FASE = [[1, 1, 1], [10, 1, 1], [10, 10, 1], [10, 10, 5], [10, 10, 10]];
const KZIN = ['Eén kubusje van 1 cm³.', 'Een rij: 10 kubusjes. Dat is 10 cm lang.', 'Tien rijen naast elkaar: één laag van 100 kubusjes.', 'Stapel de lagen. Na 5 lagen heb je 500 kubusjes.', '10 lagen van 100: samen 1000 kubusjes. 1 dm³ = 1000 cm³.'];
function kubusTeken(t) {
  const f = Math.max(0, Math.min(4, Math.round(t * 4 - .001))), n = Math.max(0, Math.min(1, t)) * 4, i = Math.min(3, Math.floor(n + 1e-9)), d = n - i, A = FASE[i], B = FASE[i + 1];
  const [x, y, z] = A.map((a, k) => Math.round(a + (B[k] - a) * d));
  const p = (a, b, c) => `${(40 + a * E + b * E * .5).toFixed(1)},${(212 - c * E - b * E * .38).toFixed(1)}`;
  const vlak = (P, k) => `<polygon points="${P.join(' ')}" fill="${k}" stroke="${INKT}" stroke-width="1.6"/>`, lijn = (a, b) => `<polyline points="${a} ${b}" fill="none" stroke="${INKT}" stroke-width=".6"/>`;
  let s = vlak([p(0, 0, 0), p(x, 0, 0), p(x, 0, z), p(0, 0, z)], V2) + vlak([p(x, 0, 0), p(x, y, 0), p(x, y, z), p(x, 0, z)], V3) + vlak([p(0, 0, z), p(x, 0, z), p(x, y, z), p(0, y, z)], V1);
  for (let k = 1; k < x; k++) s += lijn(p(k, 0, 0), p(k, 0, z)) + lijn(p(k, 0, z), p(k, y, z));
  for (let k = 1; k < z; k++) s += lijn(p(0, 0, k), p(x, 0, k)) + lijn(p(x, 0, k), p(x, y, k));
  for (let k = 1; k < y; k++) s += lijn(p(x, k, 0), p(x, k, z)) + lijn(p(0, k, z), p(x, k, z));
  return { svg: `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700">${s}<text x="296" y="120" text-anchor="middle" font-size="30" fill="${VAK}">${x * y * z}</text><text x="296" y="144" text-anchor="middle" font-size="16" fill="${INKT}">cm³</text></svg>`, tekst: KZIN[f] };
}
if (window.UitlegHulp) window.UitlegHulp.animaties.kubus = { duur: 9000, fasen: 5, naam: 'Kubusjes van 1 cm³ vullen een kubus van 1 dm³', teken: kubusTeken };

window.HULP_STOFFEN = {
  /* ---------- Stoffen: veilig werken ---------- */
  'vw-gevaar': { geen: 'overzicht; de symbolen komen hierna één voor één' },
  'vw-ontvlambaar': { geen: NOEMT }, 'vw-explosief': { geen: NOEMT }, 'vw-corrosief': { geen: NOEMT }, 'vw-schadelijk': { geen: NOEMT },
  'vw-giftig': {
    snap: `<p>Wat is het verschil met <i>schadelijk</i>? Kijk naar de <b>hoeveelheid</b> en naar hoe erg het is.</p>
<ul><li><b>Schadelijk:</b> je kunt er last van krijgen, zoals een rode huid of hoofdpijn.</li><li><b>Giftig:</b> een klein beetje kan je al heel ziek maken of doden.</li></ul>`
  },
  'vw-binas': {
    meer: `<p>Waarom geen water op brandend magnesium? Water blust meestal, omdat het afkoelt. Magnesium brandt zo heet dat het zelfs <b>met water reageert</b>. Daarbij ontstaat waterstof. Dat gas brandt ook.</p>
<p>Het vuur wordt dan juist groter. Zand dekt het af, zodat er geen zuurstof meer bij kan.</p>`
  },
  'vw-chemiekaart': { geen: 'zegt alleen wat erop staat; het beeld laat het zien' },
  'vw-veilig': {
    snap: `<p>Waarom houd je het etiket naar je <b>handpalm</b>? Bij het schenken loopt er vaak een druppel langs de fles naar beneden. Zit het etiket aan die kant, dan wordt het nat en onleesbaar.</p>
<p>Een fles zonder leesbaar etiket is gevaarlijk: niemand weet dan nog wat erin zit.</p>`
  },
  'vw-borden': {
    snap: `<p>Groen en rood vierkant lijken allebei op <i>hulp</i>. Zo houd je ze uit elkaar:</p>
<ul><li><b>Groen</b> gaat over <b>mensen</b>: waar kun je heen, waar vind je hulp?</li><li><b>Rood vierkant</b> gaat over <b>vuur</b>: waar hangt iets om te blussen?</li></ul>
<p>Rood en <b>rond</b> is weer iets anders: dat verbiedt iets.</p>`
  },
  'vw-materiaal': { geen: NOEMT },
  'vw-geel': {
    snap: `<p>Waarom is geel de <b>pauzevlam</b>? Een blauwe vlam zie je bijna niet. Je kunt er zo met je mouw in komen. Een gele vlam valt meteen op.</p>
<p>Je verwarmt er niet mee, want hij maakt je glas zwart van het roet.</p>`
  },
  'vw-blauw': { geen: NOEMT },
  'vw-ruisend': {
    meer: `<p>Waarom is de vlam niet in de blauwe kern het heetst? Daar is het gas nog <b>niet verbrand</b>. Het stroomt nog omhoog en mengt met lucht.</p>
<p>Net boven de kern verbrandt het gas. Daar komt de meeste warmte vrij. Houd je glas dus niet te laag in de vlam.</p>`
  },
  /* ---------- Stoffen: stofeigenschappen ---------- */
  'eig-scheikundige': { geen: 'zegt alleen waar het vak over gaat' },
  'eig-wat': { geen: 'het verschil met geen stofeigenschap komt verderop' },
  'eig-kleur': { geen: NOEMT }, 'eig-geur': { geen: NOEMT }, 'eig-brandbaar': { geen: NOEMT }, 'eig-stroom': { geen: NOEMT },
  'eig-magnetisch': {
    meer: `<p>Houd een magneet bij je kleingeld. Een munt van 5 cent plakt eraan vast, maar een munt van 50 cent niet. Toch ziet 5 cent eruit als <b>koper</b>.</p>
<p>Het is een munt van staal met een heel dun laagje koper. In staal zit ijzer. De magneet vertelt je dus wat er <b>binnenin</b> zit.</p>`
  },
  'eig-oplosbaar': {
    snap: `<p>Is de opgeloste stof weg? Nee, je ziet hem alleen niet meer. Dat kun je <b>wegen</b>. Doe 5 g suiker in 100 g water en roer. Samen weegt het 105 g.</p>
<p>De suiker is dus nog helemaal aanwezig. Hij is verdeeld in stukjes die te klein zijn om te zien.</p>`
  },
  'eig-smeltpunt': { geen: 'noemt ze alleen; ze komen terug in eigen onderdelen' },
  'eig-geen': {
    snap: `<p>Doe in gedachten deze test: <b>breek het ding in tweeën</b>. Neem een krijtje.</p>
<ul><li>Het halve krijtje is kleiner en lichter. Grootte en gewicht horen dus bij het <b>voorwerp</b>.</li><li>Het is nog steeds wit en lost nog steeds niet op. Dat hoort bij de <b>stof</b>.</li></ul>`
  },
  'eig-herkennen': {
    snap: `<p>Het werkt als het spel <i>Wie is het?</i>. Met elke eigenschap <b>streep je stoffen weg</b>. Lost het op? Dan vallen alle stoffen af die niet oplossen.</p>
<p>Eén vraag is bijna nooit genoeg. Ga door tot er één stof over is.</p>`
  },
  /* ---------- Stoffen: dichtheid ---------- */
  'rho-wat': {
    snap: `<p>De formule zegt: neem de massa en deel door het volume. Je krijgt dan de massa van <b>één kubusje van 1 cm³</b>.</p>
<p>Verzonnen stof: 24 g en 6 cm³. Eén kubusje weegt dan 24 : 6 = 4 g. De dichtheid is 4 g/cm³. De letter ρ spreek je uit als <i>ro</i>.</p>`,
    voorkennis: [DICHTHEID]
  },
  'rho-wegen': { geen: EEN },
  'rho-begin': { geen: 'het waarom staat bij de volgende stap' },
  'rho-steen': {
    snap: `<p>Denk aan een vol bad. Stap je erin, dan stijgt het water. Jij neemt plaats in, en het water moet <b>opzij</b>.</p>
<p>Bij de steen is het net zo. Het water stijgt precies zoveel als de steen ruimte inneemt. Daarom heb je twee getallen nodig: vóór en na.</p>`
  },
  'rho-berekenen': {
    snap: `<p>Weet je niet wat je door wat deelt? Kijk naar de <b>eenheid</b>: g/cm³. De streep betekent <i>gedeeld door</i>. Er staat dus: gram gedeeld door cm³.</p>
<p>Het getal met gram gaat voorop. Het getal met cm³ komt erachter.</p>`
  },
  'rho-opzoeken': {
    snap: `<p>Je antwoord staat vaak <b>niet precies</b> in de tabel. Dat is niet erg. Elke meting zit er een klein beetje naast.</p>
<p>Kies de stof die het dichtst in de buurt ligt. Vind je 4,2 en staan er 4,1 en 5,3 in de tabel? Dan kies je 4,1.</p>`
  },
  'rho-blok': { geen: 'zelfde stof als bij Volume bepalen; het beeld laat de maten zien' },
  'rho-blok-rekenen': { geen: 'herhaalt stap 4 en 5 met andere getallen' },
  'rho-drijft': {
    snap: `<p>Let niet op hoe zwaar het hele ding is. Een boomstam is zwaar en drijft toch. Een muntje is licht en zinkt.</p>
<p>Vergelijk <b>één kubusje van de stof</b> met <b>één kubusje van de vloeistof</b>. Het lichtste komt boven.</p>`,
    voorkennis: [DICHTHEID]
  },
  /* ---------- Stoffen: fasen ---------- */
  'fa-model': {
    snap: `<p><i>Zit er dan geen lucht tussen de moleculen?</i> Nee. Lucht bestaat zelf ook uit moleculen. Die zijn ongeveer even groot als die van water.</p>
<p>Tussen de moleculen is dus <b>echt niets</b>: een lege ruimte. Dat voelt gek, maar zo is het in elke stof.</p>`
  },
  'fa-vast': { geen: 'het beeld laat het zien; de vergelijking staat bij Gas' },
  'fa-vloeibaar': { geen: 'het beeld laat het zien; de vergelijking staat bij Gas' },
  'fa-gas': {
    snap: `<p>Vergelijk de drie fasen met je klas:</p>
<ul><li><b>Vast:</b> iedereen zit op zijn eigen stoel en wiebelt een beetje.</li><li><b>Vloeibaar:</b> iedereen loopt dicht langs elkaar door het lokaal.</li><li><b>Gas:</b> iedereen rent los over een groot plein.</li></ul>
<p>Het zijn steeds dezelfde leerlingen.</p>`
  },
  'fa-snelheid': {
    snap: `<p>Denk aan twee magneetjes die aan elkaar plakken. Schud je zacht, dan blijven ze bij elkaar. Schud je hard, dan schieten ze los.</p>
<p>Zo is het ook met moleculen. Een hogere temperatuur betekent: <b>harder schudden</b>. De aantrekking is er nog wel, maar wint het niet meer.</p>`
  },
  'fa-aanduiding': {
    snap: `<p>Haal <b>(l)</b> en <b>(aq)</b> niet door elkaar. Neem keukenzout:</p>
<ul><li>Zout <b>(l)</b> is gesmolten zout. Er is geen water bij. Dat lukt pas boven 800 °C.</li><li>Zout <b>(aq)</b> is opgelost in water. Dat kan in een glas op tafel.</li></ul>
<p>Het is allebei vloeibaar om te zien, maar bij (aq) zijn het twee stoffen samen.</p>`
  },
  'fa-smelten': {
    snap: `<p>Twee namen voor <b>dezelfde temperatuur</b>? Zie het als een deur. Je kunt er naar binnen en naar buiten, maar het is één deur.</p>
<p>Gaat er warmte bij, dan smelt de stof. Gaat er warmte af, dan stolt hij. De temperatuur waarbij het gebeurt, is gelijk.</p>`
  },
  'fa-stollen': { geen: ZELFDE },
  'fa-verdampen': {
    snap: `<p>Een vloeistof hoeft <b>niet te koken</b> om te verdampen. Een plas op straat is na een paar uur weg. Toch werd hij nooit 100 °C.</p>
<p>Aan het oppervlak ontsnappen steeds een paar snelle moleculen. Hoe warmer het is, hoe sneller dat gaat.</p>`
  },
  'fa-condenseren': { geen: ZELFDE },
  'fa-sublimeren': {
    snap: `<p>De naam <b>droogijs</b> helpt je. Een gewoon ijsblokje laat een plasje water achter. Droogijs laat niets achter: de tafel blijft droog.</p>
<p>Er is nooit vloeistof geweest. De vaste stof werd meteen gas. Vervluchtigen is een ander woord voor sublimeren.</p>`
  },
  'fa-rijpen': { geen: ZELFDE },
  'fa-mist': {
    snap: `<p>Kijk goed naar een fluitketel die kookt. Vlak bij de tuit zie je <b>niets</b>. Een stukje verder begint het witte wolkje.</p>
<p>In dat lege stukje zit de waterdamp. Die is onzichtbaar. Daarna koelt hij af tot kleine druppeltjes, en die zie je wel.</p>`
  },
  /* ---------- Stoffen: zuivere stof of mengsel ---------- */
  'zm-water': { geen: 'het beeld laat het zien; de volgende stap maakt het verschil duidelijk' },
  'zm-suiker': {
    snap: `<p>Tel de <b>soorten</b>, niet de deeltjes. Een bak met honderd witte knikkers heeft één soort. Dat is zuiver. Leg je er één rode bij, dan zijn er twee soorten. Nu is het een mengsel.</p>
<p>Ook als er maar heel weinig van de tweede soort in zit.</p>`
  },
  'zm-homogeen': {
    snap: `<p>Neem in gedachten een slokje van boven en een slokje van onderen. Smaken ze <b>precies hetzelfde</b>? Dan is het mengsel homogeen.</p>
<p>Homo betekent <i>gelijk</i>. Hetero betekent <i>verschillend</i>. Bij een heterogeen mengsel is niet elk slokje gelijk.</p>`
  },
  'zm-krijt': { geen: 'het tegendeel van de vorige stap; het beeld laat het zien' },
  'zm-kraanwater': {
    snap: `<p>Hoe weet je dat er iets in zit, als je het niet ziet? Kijk in een oude waterkoker. Op de bodem zit een witte laag: <b>kalk</b>.</p>
<p>Het water is verdampt, maar de kalk bleef achter. Die zat dus al die tijd in het heldere water.</p>`
  },
  'zm-winkel': { geen: 'legt het verschil met gewone taal al uit' },
  /* ---------- Stoffen: kookpunt en kooktraject ---------- */
  'kt-ijs': { geen: 'begin van de proef' }, 'kt-opwarmen': { geen: 'het beeld laat het zien' },
  'kt-smelten': {
    snap: `<p>De brander staat aan. Waarom stijgt de temperatuur dan niet? De warmte wordt ergens anders voor gebruikt: om de moleculen van hun <b>vaste plek los te maken</b>.</p>
<p>Pas als het laatste stukje ijs weg is, gaat de warmte weer naar sneller bewegen. Dan stijgt de lijn weer.</p>`
  },
  'kt-vloeibaar': { geen: ZELFDE },
  'kt-koken': {
    snap: `<p>Zet je het gas hoger, dan wordt kokend water <b>niet heter</b>. Het blijft 100 °C. Het verdampt alleen sneller.</p>
<p>Aardappels worden dus niet sneller gaar van een hoge vlam. Als het water maar blijft koken, is een lage vlam genoeg.</p>`
  },
  'kt-damp': { geen: 'het beeld laat het zien' },
  'kt-mengsel': {
    snap: `<p>Waarom loopt de lijn schuin? Kook zout water. Het water verdampt, het zout blijft. Wat overblijft, wordt <b>steeds zouter</b>. Zouter water kookt pas bij een hogere temperatuur.</p>
<p>Het mengsel verandert dus tijdens het koken. Daarom verandert ook de temperatuur.</p>`
  },
  'kt-conclusie': { geen: 'samenvatting; het beeld zet de twee grafieken naast elkaar' },
  /* ---------- Stoffen: soorten mengsels ---------- */
  'mg-oplossing': {
    snap: `<p><b>Helder</b> is niet hetzelfde als <b>kleurloos</b>. Blauw mondwater heeft een kleur, maar je kijkt er zo doorheen. Dat is helder.</p>
<p>Houd er in gedachten een krant achter. Kun je de letters lezen? Dan is het helder. Zie je alleen een waas? Dan is het troebel.</p>`
  },
  'mg-suspensie': {
    snap: `<p>Op sommige flesjes medicijn staat: <i>schudden voor gebruik</i>. Dat is een suspensie. Het medicijn is niet opgelost. Het zakt naar de bodem.</p>
<p>Schud je niet, dan krijg je eerst bijna niets binnen en later veel te veel. Bij een <b>oplossing</b> hoeft schudden niet.</p>`
  },
  'mg-emulsie': { geen: 'de volgende stap gaat verder op hetzelfde voorbeeld' },
  'mg-emulgator': {
    snap: `<p>Zie een emulgator als iemand met <b>twee handen</b>. De ene hand houdt water vast, de andere hand houdt olie vast.</p>
<p>Rond elk druppeltje olie staan heel veel van die deeltjes. Zo kunnen de druppeltjes niet meer samenvloeien tot één laag.</p>`
  },
  'mg-schuim': { geen: NOEMT }, 'mg-rook': { geen: NOEMT },
  'mg-nevel': {
    snap: `<p>Rook en nevel zweven allebei in de lucht. Vraag je af: wat blijft er achter op een koud raam?</p>
<ul><li>Zijn het natte druppeltjes? Dan was het <b>nevel</b>.</li><li>Is het een droog, zwart laagje? Dan was het <b>rook</b>.</li></ul>`
  },
  'mg-overzicht': {
    snap: `<p>Je hoeft de namen niet los te leren. Stel steeds twee vragen:</p>
<ol><li><b>Wat</b> is er verdeeld: een vaste stof, een vloeistof of een gas?</li><li><b>Waarin</b> zit het: in een vloeistof of in een gas?</li></ol>
<p>Met die twee antwoorden vind je de naam in het overzicht.</p>`
  },
  /* ---------- Stoffen: chemische reacties ---------- */
  're-nieuw': { geen: 'een voorbeeld als begin; de volgende stap legt het uit' },
  're-wat': {
    snap: `<p><i>Verdwijnen</i> klinkt alsof er iets weg is. Dat is niet zo. Denk aan een huisje van bouwblokjes. Je haalt het uit elkaar en maakt er een auto van.</p>
<p>Het huisje is weg. Alle <b>blokjes</b> zijn er nog. Bij een reactie zijn de blokjes de atomen.</p>`
  },
  're-fase': { geen: 'het beeld zet de twee gevallen naast elkaar' },
  're-schema': {
    snap: `<p>Lees het als een recept: bloem + ei + melk → pannenkoek. Links staat wat je <b>erin stopt</b>. Rechts staat wat je <b>krijgt</b>.</p>
<p>De pijl is geen =-teken. Links en rechts staan juist verschillende stoffen. De pijl betekent dat er iets gebeurt.</p>`
  },
  're-toestand': { geen: 'staat bij Fasen; hier alleen toegepast' },
  're-papier': {
    snap: `<p>Bij verbranden vergeet je snel een beginstof, want je ziet hem niet: <b>zuurstof</b> uit de lucht. Schrijf die dus altijd links.</p>
<p>Rechts vergeet je snel de gassen. Er blijft maar een beetje as over. De rest van het papier is als gas de lucht in gegaan.</p>`
  },
  're-gisting': {
    meer: `<p>In brooddeeg ontstaat ook <b>alcohol</b>, net als in wijn. Word je dan dronken van brood? Nee. In de hete oven verdampt bijna alle alcohol.</p>
<p>De belletjes koolstofdioxide zie je nog wel terug. Dat zijn de gaatjes in je boterham.</p>`
  },
  're-roesten': {
    meer: `<p>Aluminium reageert ook met zuurstof. Waarom zie je dan nooit een doorgeroest blikje? Op aluminium ontstaat een heel dun, hard laagje. Dat sluit het metaal af, zodat er <b>geen zuurstof meer bij kan</b>.</p>
<p>Roest op ijzer is brokkelig. Daar komt steeds weer zuurstof doorheen.</p>`
  },
  're-zelf': {
    snap: `<p>Oefen het met een voorbeeld. Een zinken dakgoot wordt dof. Het zink reageert met zuurstof tot zinkoxide.</p>
<ol><li>Wat had je eerst? Zink en zuurstof.</li><li>Wat is er nieuw? Zinkoxide.</li></ol>
<p class="uh-som">zink (s) + zuurstof (g) → zinkoxide (s)</p>`
  },
  /* ---------- Stoffen onderbouw: oplossen en filteren ---------- */
  'oopl-mengsel': { geen: 'stelt alleen de vraag' }, 'oopl-oplossen': { geen: EEN },
  'oopl-filtreren': {
    snap: `<p>Haal je de twee woorden door elkaar? Denk aan koffiezetten.</p>
<ul><li><b>Residu</b> lijkt op <i>rest</i>. Dat is de koffiedik in het filter.</li><li><b>Filtraat</b> is wat door het <i>filter</i> gaat. Dat is de koffie in de kan.</li></ul>`
  },
  'oopl-indampen': { geen: EEN },
  'oopl-alcohol': {
    meer: `<p>Heb je per ongeluk met een watervaste stift op het whiteboard geschreven? Met water krijg je het er niet af. De inkt lost niet op in water. Met <b>alcohol</b> wel.</p>
<p>Zo kies je altijd een oplosmiddel dat bij de vlek past. Een schilder gebruikt om die reden terpentine.</p>`
  },
  /* ---------- Stoffen onderbouw: massa meten ---------- */
  'omas-weegschaal': { geen: EEN }, 'omas-leeg': { geen: 'het waarom staat bij de volgende stap' },
  'omas-inhoud': {
    snap: `<p>Hoe weeg je een kat die niet stil blijft zitten? Je gaat zelf op de weegschaal staan <b>met</b> de kat: 58 kg. Daarna <b>zonder</b> de kat: 54 kg.</p>
<p>Het verschil is de kat: 58 − 54 = 4 kg. Met een glas en water werkt het net zo.</p>`
  },
  'omas-tarra': { geen: 'zelfde idee als de vorige stap; de weegschaal trekt het nu zelf af' },
  /* ---------- Volume bepalen (Stoffen onderbouw en Meten en eenheden) ---------- */
  'ev-liter': { geen: 'het beeld van de trap laat het zien' },
  'ev-ml': {
    snap: `<p>Eén milliliter is heel klein: ongeveer 20 druppels. Je hebt er dus <b>veel</b> van nodig om een liter te vullen. Daarom wordt het getal groter.</p>
<p>Op een grote fles frisdrank staat 1,5 L. Dat is 1,5 × 1000 = 1500 mL.</p>`
  },
  'ev-cm3': {
    snap: `<p>1 dm is 10 cm. Waarom is 1 dm³ dan geen 10 cm³, maar <b>1000</b>? Een kubus is lang, breed én hoog. Je hebt dus drie keer een factor 10.</p><div data-uh-anim="kubus"></div>`
  },
  'ev-aflezen': {
    snap: `<p>Het water kruipt langs het glas een beetje omhoog. Dat randje is heel dun. Bijna al het water staat lager, in het midden. Daarom lees je <b>onderaan</b> de holle lijn af.</p>`,
    voorkennis: [AFLEZEN]
  },
  'ev-blok': {
    snap: `<p>Vul het blok in gedachten met kubusjes van 1 cm³. Neem een blok van 6 cm lang, 3 cm breed en 4 cm hoog.</p>
<ol><li>Onderste laag: 6 × 3 = 18 kubusjes.</li><li>Er passen 4 lagen op elkaar: 18 × 4 = 72.</li></ol>
<p>Het volume is dus 72 cm³.</p>`
  },
  'ev-onderdompelen': {
    snap: `<p>Stap je in een vol bad, dan stijgt het water. Het gaat <b>opzij</b> voor jou. Het stijgt precies zoveel als jij ruimte inneemt.</p>
<p>De eindstand is dus water én voorwerp samen. Trek het water eraf, dan houd je het voorwerp over.</p>`
  },
  /* ---------- Stoffen onderbouw: eerlijk vergelijken ---------- */
  'over-zwaarder': { geen: 'stelt alleen de vraag' }, 'over-eerlijk': { geen: 'het beeld laat het verschil zien' },
  'over-cm3': {
    snap: `<p>Het gaat net als een <b>prijs per stuk</b>. Zes broodjes kosten 12 euro. Eén broodje kost dan 12 : 6 = 2 euro.</p>
<p>Verzonnen stof: 12 cm³ weegt 60 g. Eén cm³ weegt dan 60 : 12 = 5 g. Deel dus de gram door het aantal cm³.</p>`,
    voorkennis: [DICHTHEID]
  },
  'over-eigenschap': { geen: ZELFDE },
  /* ---------- Stoffen onderbouw: uitzetten ---------- */
  'ouit-kogel': { geen: 'begin van de proef' },
  'ouit-uitzetten': {
    snap: `<p>Worden de deeltjes zelf groter? <b>Nee.</b> De deeltjes blijven even groot. Er komt alleen meer ruimte tussen.</p>
<p>Denk aan mensen op een dansvloer. Staan ze stil, dan passen ze dicht op elkaar. Gaan ze wild dansen, dan heeft iedereen meer ruimte nodig.</p>`
  },
  'ouit-massa': {
    snap: `<p>Je klas verhuist naar een groter lokaal. Er zijn nog evenveel leerlingen. Maar het is er <b>minder vol</b>.</p>
<p>Zo is het ook hier. Het aantal deeltjes blijft gelijk, dus de massa ook. In elke cm³ zitten er nu minder. Eén cm³ weegt dus minder.</p>`
  },
  'ouit-praktijk': {
    meer: `<p>Krijg je een pot jam niet open? Houd het metalen deksel even onder de warme kraan. Metaal zet bij dezelfde verwarming <b>meer uit</b> dan glas. Het deksel wordt een heel klein beetje ruimer.</p>
<p>Dat is minder dan een millimeter, maar vaak net genoeg.</p>`
  },
  /* ---------- Scheidingsmethoden ---------- */
  'sf-sorteren': {
    snap: `<p>Je hebt een bak met knikkers en rijst door elkaar. Een zeef laat de rijst door en houdt de knikkers tegen. Ze verschillen in <b>grootte</b>.</p>
<p>Zijn alle korrels even groot? Dan helpt een zeef niet. Je zoekt dan een ander verschil. Zoek dus eerst: <b>waarin verschillen de stoffen?</b></p>`
  },
  'sf-filtreren': {
    snap: `<p>Haal je de twee woorden door elkaar? Denk aan koffiezetten.</p>
<ul><li><b>Residu</b> lijkt op <i>rest</i>: de koffiedik die in het filter blijft.</li><li><b>Filtraat</b> gaat door het <i>filter</i>: de koffie in de kan.</li></ul>`
  },
  'sf-oplossing': {
    snap: `<p>Een voetbaldoel heeft een net. Een bal blijft erin hangen. Gooi je een hand zand, dan vliegt die er zo doorheen.</p>
<p>Een korrel krijt is de bal: miljarden deeltjes aan elkaar. Een opgeloste stof is het zand: <b>losse deeltjes</b>, veel te klein voor het filter.</p>`
  },
  'sf-bezinken': { geen: 'het beeld laat het zien' },
  'sf-centrifuge': {
    snap: `<p>Een slacentrifuge werkt ook zo. Je draait de natte sla snel rond. Het water vliegt naar de <b>buitenkant</b>.</p>
<p>In een centrifuge wijst de bodem van de buis naar buiten. De korrels worden daar heen gedrukt. Dat gaat veel sterker dan alleen door de zwaartekracht, en dus sneller.</p>`
  },
  'se-eruit': { geen: 'noemt alleen de twee methoden die komen' },
  'se-extraheren': {
    snap: `<p>Het gaat om de keuze van het <b>oplosmiddel</b>. Het moet de stof die je wilt wél oplossen, en de rest niet.</p>
<p>Voorbeeld: vanillestokjes liggen weken in alcohol. De geurstof lost op in de alcohol. Het stokje zelf lost niet op. Zo maak je vanille-extract. Daar komt het woord <i>extraheren</i> vandaan.</p>`
  },
  'se-adsorberen': {
    snap: `<p>Let op de letter <b>d</b>. A<b>d</b>sorberen is niet hetzelfde als absorberen.</p>
<ul><li>Bij <b>absorberen</b> trekt iets naar binnen, zoals water in een spons.</li><li>Bij <b>adsorberen</b> blijft iets aan de buitenkant plakken, zoals pluisjes aan klittenband.</li></ul>`,
    meer: `<p>Actieve kool zit vol heel kleine gaatjes en gangetjes. Al die wandjes tellen mee als buitenkant. In één gram kool zit daardoor een oppervlak dat groter is dan een <b>tennisbaan</b>.</p>
<p>Daarom kan een klein beetje kool heel veel kleurstof vasthouden. Is alles bezet, dan werkt de kool niet meer.</p>`
  },
  'se-samen': { geen: 'zet de twee stappen achter elkaar; het beeld laat het zien' },
  'sk-kookpunt': { geen: 'de twee methoden worden hierna uitgelegd' },
  'sk-indampen': {
    meer: `<p>In warme landen doet de <b>zon</b> dit werk. Zeewater stroomt in grote, ondiepe bakken. Het water verdampt langzaam. Na weken ligt er een laag wit zout.</p>
<p>Het water hoeft dus niet te koken. Verdampen kan ook bij een gewone temperatuur. Het duurt alleen langer.</p>`
  },
  'sk-destilleren': {
    snap: `<p>Het lijkt moeilijk, maar je kent het van een pan met een deksel. Water verdampt, raakt het koude deksel en wordt weer druppels.</p>
<ol><li><b>Verwarmen:</b> er ontstaat damp.</li><li><b>Koelen:</b> de damp wordt weer vloeistof.</li><li><b>Opvangen:</b> de druppels komen in een ander glas.</li></ol>
<p>De stof met het laagste kookpunt gaat vooral als eerste over.</p>`
  },
  'sk-kiezen': { geen: 'vat het verschil al kort samen' },
  'sch-vragen': { geen: 'de vragen worden hierna uitgewerkt' },
  'sch-niet-opgelost': {
    snap: `<p>Hoe zie je of iets is opgelost? Kijk door het glas en laat het even staan.</p>
<ul><li>Is het <b>troebel</b>, of ligt er na een tijdje iets op de bodem? Dan is het niet opgelost.</li><li>Is het <b>helder</b> en blijft het zo? Dan is het opgelost. Een kleur mag wel.</li></ul>`
  },
  'sch-opgelost': { geen: 'de keuze staat er al in één zin' },
  'sch-filtreren': { geen: 'de leerling voorspelt hier zelf; hulp zou het antwoord verklappen' },
  'sch-indampen': { geen: 'de leerling voorspelt hier zelf; hulp zou het antwoord verklappen' },
  /* ---------- Meten en eenheden: grootheden ---------- */
  'gr-meten': { geen: 'één begrip met voorbeelden' },
  'gr-eenheid': {
    snap: `<p>Iemand zegt: <i>mijn tas is 6</i>. Dan vraag je: 6 wat? Kilo? Liter? Jaar oud? Zonder <b>eenheid</b> zegt een getal niets.</p>
<p>Schrijf daarom na elk meetresultaat de eenheid op. Zo zie je ook meteen wélke grootheid het is: 6 kg is een massa, 6 L is een volume.</p>`
  },
  'gr-symbolen': {
    snap: `<p>De letter <b>m</b> komt twee keer voor. Kijk waar hij staat:</p>
<ul><li>Vóór het =-teken is het een <b>grootheid</b>: m = 5 g. Hier is m de massa.</li><li>Achter een getal is het een <b>eenheid</b>: 5 m. Hier is m de meter.</li></ul>
<p>In boeken staat de grootheid vaak schuin gedrukt.</p>`
  },
  'gr-binas': { geen: 'laat alleen zien waar het staat' },
  /* ---------- Meten en eenheden: massa ---------- */
  'em-trap': { geen: 'het beeld van de trap laat het zien' },
  'em-naar-g': {
    snap: `<p>Het getal wordt groter, maar er komt niets bij. Vergelijk het met geld. 3 euro is evenveel als 300 cent. Een cent is <b>kleiner</b>, dus heb je er <b>meer</b> nodig.</p>
<p>Zo is 4 kg evenveel als 4000 g.</p>`
  },
  'em-weg': { geen: 'laat alleen stappen weg; het beeld toont het' }, 'em-duizend': { geen: ZELFDE },
  'em-omhoog': {
    snap: `<p>Twijfel je tussen keer en delen? Vraag: heb ik er straks <b>meer of minder</b> van nodig? Een kilogram is groot. Daarvan heb je er minder nodig. Het getal wordt dus kleiner: delen.</p>
<p>Voorbeeld: 4600 g : 1000 = 4,6 kg. Een kat van 4600 kg zou niet kunnen.</p>`
  },
  /* ---------- Meten en eenheden: voorvoegsels ---------- */
  'vv-wat': {
    snap: `<p>Een voorvoegsel is een <b>getal in woordvorm</b>. Kilo betekent altijd duizend, wat er ook achter staat:</p>
<ul><li>1 kilometer = 1000 meter</li><li>1 kilogram = 1000 gram</li><li>1 kilojoule = 1000 joule</li></ul>
<p>Je hoeft het dus maar één keer te leren.</p>`
  },
  'vv-milli': {
    snap: `<p>Kijk naar één streepje op je liniaal: 1 mm. Verdeel dat in duizend stukjes. Eén stukje is 1 µm: een <b>micrometer</b>.</p>
<p>Een haar op je hoofd is ongeveer 70 µm dik. Van mm naar µm is dus ook weer een stap van 1000.</p>`
  },
  'vv-boogjes': { geen: 'het beeld telt de boogjes mee' },
  'vv-omhoog': { geen: 'zelfde manier, de andere kant op' },
  'vv-komma': {
    snap: `<p>Zie je geen komma? Dan staat hij <b>achter het laatste cijfer</b>. Neem 45 mg naar g: drie plaatsen naar links.</p>
<ol><li>45 is hetzelfde als 45,0.</li><li>Schuif: 4,50 → 0,450 → 0,0450.</li><li>Lege plaatsen vul je met een nul. Dus 45 mg = 0,045 g.</li></ol>`
  },
  /* ---------- Meten en eenheden: machten van tien ---------- */
  'mt-groot': { geen: 'zegt alleen waarom je machten gebruikt' },
  'mt-nullen': {
    snap: `<p>De macht zegt <b>hoe vaak je met 10 vermenigvuldigt</b>: 10⁴ = 10 × 10 × 10 × 10 = 10 000.</p>
<p>Waarom is 10⁰ dan 1 en niet 0? Volg de rij: 1000, 100, 10. Bij elke stap deel je door 10. Na 10 komt dus 10 : 10 = 1.</p>`
  },
  'mt-klein': {
    snap: `<p>Een negatieve macht geeft <b>geen negatief getal</b>. Je deelt gewoon verder door 10: 1, dan 0,1, dan 0,01.</p>
<p>10⁻² betekent: begin bij 1 en deel twee keer door 10. Je krijgt 0,01. Dat is klein, maar nog steeds groter dan nul.</p>`
  },
  'mt-macht': { geen: 'de volgende stap legt dezelfde manier uit' },
  'mt-notatie': {
    snap: `<p>Doe het in twee stappen:</p>
<ol><li>Zet de komma achter het <b>eerste cijfer</b> dat geen nul is.</li><li>Tel hoeveel plaatsen je bent opgeschoven. Dat is de macht.</li></ol>
<p>Een groot getal krijgt een positieve macht: 56 000 = 5,6 · 10⁴. Een getal kleiner dan 1 krijgt een negatieve: 0,0071 = 7,1 · 10⁻³.</p>`
  },
  'mt-rij': { geen: 'overzicht van de vorige stappen' },
  /* ---------- Meten en eenheden: significante cijfers ---------- */
  'sc-precies': { geen: 'het beeld laat het zien' }, 'sc-duizend': { geen: 'stelt alleen de vraag' },
  'sc-telwaarde': {
    snap: `<p>Vraag je af: <b>kan er een half bij?</b></p>
<ul><li>In de klas zitten 24 leerlingen. 24,3 leerlingen kan niet. Je telt ze: een <b>telwaarde</b>.</li><li>Een potlood is 17,2 cm. Het kan ook 17,24 cm zijn. Je meet het: een <b>meetwaarde</b>.</li></ul>`
  },
  'sc-twee': { geen: 'past de vorige stap toe' },
  'sc-tellen': {
    snap: `<p>Waarom tellen nullen vooraan niet mee? Je meet een pasje: 0,086 m. In centimeters is dat 8,6 cm. Het is <b>dezelfde meting</b>, maar de nullen zijn weg.</p>
<p>Ze zeggen dus niets over hoe precies je meet. Ze houden alleen de plaats van de komma vast.</p>`
  },
  'sc-keer': {
    snap: `<p>Een ketting is zo sterk als de <b>zwakste schakel</b>. Je antwoord is zo precies als je slechtste meting.</p>
<p>Meet je de lengte heel precies, maar schat je de breedte? Dan weet je de oppervlakte ook maar ongeveer. Extra cijfers in je antwoord zijn dan nep.</p>`
  },
  'sc-macht': {
    snap: `<p>Iemand schrijft: 600 g. Is dat op de gram precies, of ongeveer 600? Dat kun je niet zien. Met een macht van tien wel:</p>
<ul><li>6 · 10² g: één cijfer is zeker.</li><li>6,0 · 10² g: twee cijfers zijn zeker.</li><li>6,00 · 10² g: alle drie zijn zeker.</li></ul>`
  },
  'sc-plus': {
    snap: `<p>Zet de getallen onder elkaar. Schrijf een vraagteken waar je niets weet:</p>
<p class="uh-som">12,4? + 0,53 = 12,9?</p>
<p>Bij de honderdsten tel je een vraagteken op bij 3. Dat weet je dus niet. Je antwoord <b>stopt</b> bij de tienden: 12,9.</p>`
  },
  'sc-regels': { geen: 'samenvatting van de vorige stappen' },
  /* ---------- Meten en eenheden: percentages ---------- */
  'pc-etiket': { geen: 'stelt alleen de vraag' },
  'pc-mengsel': {
    snap: `<p>De meeste fouten ontstaan hier: het mengsel is <b>alles samen</b>, dus ook de stof zelf.</p>
<p>Je lost 20 g zout op in 180 g water. Hoe zwaar is het mengsel? Niet 180 g, maar 20 + 180 = 200 g. Staat er op een pak <i>200 g</i>, dan is dat al alles samen.</p>`
  },
  'pc-formule': {
    snap: `<p>Procent betekent: hoeveel van elke honderd. Je deelt het <b>deel</b> door het <b>geheel</b>. Het geheel is het grootste getal.</p>
<p>Controleer jezelf: een deel van een mengsel is altijd minder dan 100%. Komt er meer dan 100% uit? Dan heb je de getallen omgedraaid.</p>`,
    voorkennis: [{ naar: '../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je procenten zonder scheikunde.' }]
  },
  'pc-invullen': { geen: ZELFDE }, 'pc-volume': { geen: 'zelfde struikelpunt als bij Stof en mengsel' }, 'pc-volume-rekenen': { geen: ZELFDE },
  'pc-gegevens': {
    meer: `<p>Waarom zijn de twee percentages niet gelijk? Alcohol is <b>lichter</b> dan water. Eén milliliter alcohol weegt ongeveer 0,8 g. Eén milliliter water weegt 1,0 g.</p>
<p>Alcohol neemt dus veel ruimte in, maar weegt weinig. Daarom is het volumepercentage groter dan het massapercentage.</p>`
  },
  'pc-massa': { geen: ZELFDE },
  'pc-andersom': {
    snap: `<p>Reken eerst uit hoeveel <b>1%</b> is. Een flesje is 200 mL en bevat 12% siroop:</p>
<ol><li>1% is 200 : 100 = 2 mL.</li><li>12% is 12 × 2 = 24 mL.</li></ol>
<p>Kijk of het kan: 24 mL is een klein deel van 200 mL. Dat past bij 12%.</p>`
  },
  /* ---------- Meten en eenheden: verhoudingstabel ---------- */
  'vt-water': { geen: 'stelt de vraag en zoekt twee getallen op' },
  'vt-massas': {
    snap: `<p>Het kleine cijfer hoort bij het atoom dat er <b>vóór</b> staat. In H₂O hoort de 2 bij H, niet bij O. Staat er geen cijfer achter een atoom, dan is het er één.</p>
<p>Tel dus eerst de atomen. Vermenigvuldig pas daarna met de massa uit de tabel.</p>`
  },
  'vt-tabel': { geen: 'het beeld laat zien wat waar komt' },
  'vt-rekenen': {
    snap: `<p>Waarom ga je eerst naar <b>1</b>? Vanaf 1 kun je naar elk getal. In een pak zitten 20 koekjes. Dat is 100%.</p>
<ol><li>1 koekje is 100 : 20 = 5%.</li><li>3 koekjes is 3 × 5 = 15%.</li></ol>
<p>Wat je boven in de tabel doet, doe je onder ook.</p>`
  },
  'vt-mengsel': { geen: 'zelfde manier met andere getallen' },
  /* ---------- Meten en eenheden: concentratie ---------- */
  'cn-sterk': { geen: 'het beeld laat het verschil zien' },
  'cn-wat': {
    snap: `<p>Concentratie is iets anders dan <b>hoeveelheid</b>. Schenk een glas limonade uit een volle kan. In het glas zit veel minder siroop dan in de kan.</p>
<p>Toch smaakt het glas <b>even sterk</b>. De concentratie is dus gelijk. Het maakt niet uit hoeveel je ervan neemt.</p>`
  },
  'cn-druk': { geen: 'is zelf al de vergelijking' }, 'cn-ruimte': { geen: ZELFDE }, 'cn-lichaam': { geen: 'een toepassing; het beeld laat het zien' },
  'cn-formule': {
    snap: `<p>Weet je niet wat je door wat deelt? De <b>eenheid</b> vertelt het: g/L. De streep betekent <i>gedeeld door</i>. Dus gram gedeeld door liter.</p>
<p>Het antwoord zegt hoeveel gram er in één volle liter zit.</p>`
  },
  'cn-voorbeeld': {
    snap: `<p>Je deelt en het antwoord wordt toch <b>groter</b>. Kan dat? Ja, als je minder dan één liter hebt.</p>
<p>In een half litertje zit 3 g zout. In een hele liter past dat twee keer, dus 6 g. En 3 : 0,5 = 6 g/L. Dat klopt.</p>`
  },
  'cn-liter': {
    snap: `<p>In een liter gaan 1000 mL. Een bekertje van 200 mL is dus een klein deel van een liter: 200 : 1000 = <b>0,2 L</b>.</p>
<p>Controleer: heb je minder dan 1000 mL? Dan komt er een getal onder de 1 uit. Vijf van die bekertjes vullen samen precies een liter.</p>`
  },
  'cn-andersom': { geen: 'het voorbeeld staat al uitgewerkt in de stap' },
  'cn-verdunnen': {
    snap: `<p>Er is 4 g zout opgelost in 1 L water. De concentratie is 4 g/L. Je giet er 1 L water bij.</p>
<ul><li>Zout: nog steeds <b>4 g</b>. Er kwam alleen water bij.</li><li>Volume: nu <b>2 L</b>.</li><li>Concentratie: 4 : 2 = 2 g/L.</li></ul>`
  }
};
})();
