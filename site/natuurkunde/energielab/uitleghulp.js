/* Hulpteksten bij Uitleg van Energie en vermogen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Spaarzaam: alleen bij een echt struikelpunt. De getallen in de voorbeelden komen niet in Oefenen voor.
   Schrijf × en : in de teksten; index.html maakt daar buiten vmbo-basis · en / van, net als in de uitleg. */
import './hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, f, rij, klok, getal } from '../hulpbeeld.js';

/* Twee kranen en twee emmers: liter per minuut × minuten = liter. */
export const KRANEN = [{ x: 100, tempo: 1, tijd: 10 }, { x: 260, tempo: 5, tijd: 2 }];
export const liters = (k, t) => k.tempo * Math.min(t, k.tijd);
const emmer = r => { const h = 74 * Math.min(r.t, r.tijd) * r.tempo / 12, open = r.t < r.tijd - 1e-6 && r.loopt; return `<path d="M-14 -112H22V-98H6V-88H-8V-98H-14Z" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/>${open ? `<path d="M-1 -88V${f(-h)}" stroke="${BLAUW}" stroke-width="${r.tempo === 1 ? 3 : 11}"/>` : ''}<rect x="-38" y="${f(-h)}" width="76" height="${f(h)}" fill="${BLAUW}"/><path d="M-39 -76V0H39V-76" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`; };
const kranen = (t, loopt) => ({ ...rij(2, i => { const k = KRANEN[i]; return ['e' + i, ['emmer', k.x, 146, { t, tempo: k.tempo, tijd: k.tijd, loopt }]]; }), ...rij(2, i => ['l' + i, ['getal', KRANEN[i].x, 172, { v: liters(KRANEN[i], t), na: ' liter' }]]), n0: ['tekst', 100, 20, { t: '1 liter per minuut' }], n1: ['tekst', 260, 20, { t: '5 liter per minuut' }], k: ['getal', 180, 200, { v: t, voor: 'na ', na: ' minuten', m: 16 }] });
export const KRAAN = zet('en-kraan', maak({ naam: 'Een kraan met een dun straaltje loopt 10 minuten, een kraan met een dikke straal 2 minuten. In beide emmers komt 10 liter.', hoog: 210, soorten: { emmer, getal }, scenes: [
  { tekst: 'Links een dun straaltje: 1 liter per minuut. Rechts een dikke straal: 5 liter per minuut.', items: kranen(0, 1) },
  { tekst: 'Na 2 minuten zit er rechts al 10 liter in. Die kraan gaat dicht. Links zit er pas 2 liter in.', items: kranen(2, 1) },
  { tekst: 'Links loopt de kraan nog 8 minuten door. Nu zit daar ook 10 liter in: 10 keer 1 is evenveel als 2 keer 5.', items: kranen(10, 1) }
] }));

/* Tien uur trappen met 100 W = 1 kWh. */
export const TRAPPEN = { P: 100, uren: [0, 5, 10] }, kWh = u => TRAPPEN.P * u / 1000;
const fietser = r => { const a = r.rust ? .6 : 2 * Math.PI * .8 * klok.s, px = 12 * Math.cos(a), py = 12 * Math.sin(a); const been = (x, y, k) => { const hx = -14, hy = -62, dx = x - hx, dy = y - hy, l = Math.hypot(dx, dy), u = Math.sqrt(Math.max(0, 34 * 34 - l * l / 4)), kx = hx + dx / 2 + dy / l * u, ky = hy + dy / 2 - dx / l * u; return `<path d="M${hx} ${hy}L${f(kx)} ${f(ky)}L${f(x)} ${f(y)}" fill="none" stroke="${k}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`; };
  return `<path d="M-50 44H60M-20 44L0 0L-14 -52M0 0L40 -30L34 -62M40 -30L46 44" fill="none" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="16" r="24" fill="${GRIJS}" stroke="${INKT}" stroke-width="3"/>${been(-px, -py, '#8b97ab')}<circle r="14" fill="none" stroke="${INKT}" stroke-width="2"/>${been(px, py, VAK)}<path d="M-14 -62L6 -100L34 -66" fill="none" stroke="${VAK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-116" r="12" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`; };
export const FIETSER = zet('en-fietser', maak({ naam: 'Iemand trapt op een hometrainer. Na 5 uur staat er 0,5 kilowattuur op de meter, na 10 uur 1 kilowattuur.', hoog: 206, soorten: { fietser, getal }, scenes: TRAPPEN.uren.map((u, k) => ({
  tekst: ['Je stapt op een hometrainer en levert 100 W. Dat is stevig doortrappen.', 'Na 5 uur trappen staat er pas een halve kWh op de meter.', 'Na 10 uur ben je er: 1 kWh. Uit het stopcontact kost dat bij € 0,30 per kWh maar 30 cent.'][k],
  items: { a: ['fietser', 110, 144, { rust: k ? 0 : 1 }], v: ['lijn', 40, 190, { dx: 280, dy: 0, d: 3 }], u: ['getal', 268, 70, { v: u, na: ' uur', m: 22 }], b: ['blok', 268, 124, { b: 120, h: 46, k: 'wit' }], n: ['getal', 268, 132, { v: kWh(u), d: 1, na: ' kWh', m: 22 }] } })) }));

/* Spanning als rugzak: elke coulomb brengt evenveel joule. */
export const LADING = { U: 6, Q: 3 };
const loper = r => `<path d="M-7 14V28M7 14V28" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><rect x="-12" y="-14" width="24" height="30" rx="9" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.6"/><circle cy="-24" r="9" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.6"/>${r.vol > .02 ? `<g opacity="${r.vol.toFixed(2)}"><rect x="-41" y="-16" width="30" height="28" rx="6" fill="${VAK}" stroke="${INKT}" stroke-width="1.6"/>${`<text x="-26" y="4" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">6 J</text>`}</g>` : ''}`;
const lamp = r => `<circle r="${f(24 + r.v)}" fill="#fde68a" opacity="${(r.v / 30).toFixed(2)}"/><circle r="22" fill="#fff" stroke="${INKT}" stroke-width="2.5"/><path d="M-15 -15L15 15M15 -15L-15 15" stroke="${INKT}" stroke-width="2.5"/>`;
const stoet = n => ({ lijn: ['lijn', 14, 128, { dx: 332, dy: 0, d: 3 }], lamp: ['lamp', 210, 46, { v: n * LADING.U }], ...rij(LADING.Q, i => ['q' + i, ['loper', i < n ? 338 - (n - 1 - i) * 44 : 168 - (i - n) * 58, 98, { vol: i < n ? 0 : 1 }]]), t: ['getal', 210, 158, { v: n * LADING.U, voor: 'lampje kreeg ', na: ' J' }] });
export const RUGZAK = zet('en-rugzak', maak({ naam: 'Drie koeriers met een rugzak van 6 joule lopen langs een lampje. Het lampje krijgt 6, 12 en dan 18 joule.', hoog: 172, soorten: { loper, lamp, getal }, scenes: [0, 1, 2, 3].map(n => ({
  tekst: ['Drie koeriers: elke koerier is 1 coulomb lading. Bij 6 V heeft ieder 6 J in zijn rugzak.', 'De eerste koerier geeft zijn 6 J aan het lampje. De koerier zelf verdwijnt niet, hij loopt door.', 'De tweede ook: 6 + 6 = 12 J.', '3 koeriers van 6 J: samen 18 J. Een hogere spanning betekent: meer energie in elke rugzak.'][n], items: stoet(n) })) }));

export const HULP = {
  omzetten: { geen: 'benoemt alleen welke energie erin gaat en eruit komt' },
  behoud: {
    snap: `<p>Het woord <b>verlies</b> is verwarrend. Het klinkt alsof de energie weg is. Dat is niet zo: jij hebt er alleen niets aan.</p><p>Vergelijk het met morsen. Schenk je thee in en gaat er wat naast, dan is die thee er nog. Hij zit alleen niet in je kopje.</p>
<div data-uh-anim="ev-morsen"></div>`,
    meer: `<p>Een televisie van 100 W verwarmt je kamer bijna net zo goed als een <b>kacheltje</b> van 100 W. Ook het licht en het geluid worden uiteindelijk warmte: de muren en je kleren nemen ze op.</p><p>Daarom wordt een kamer vol computers zo warm.</p>
<div data-uh-anim="ev-kacheltje"></div>`
  },
  vermogen: {
    snap: `<p>Vermogen is niet <b>hoeveel</b> energie, maar <b>hoe snel</b>. In watt zit de tijd er al in: 1 W is 1 J <b>per seconde</b>. Neem een apparaat van 500 W:</p><ul><li>in 1 seconde gebruikt het 500 J;</li><li>in 3 seconden 3 × 500 = 1500 J.</li></ul><p>Het vermogen blijft al die tijd 500 W.</p>
<div data-uh-anim="ev-seconde"></div>`
  },
  energie: {
    snap: `<p>Vermogen lijkt op de straal uit een kraan. Energie is het water in de emmer. Hoeveel erin komt, hangt af van de <b>straal</b> én van de <b>tijd</b>.</p><div data-uh-anim="en-kraan"></div><p>Een klein vermogen dat lang aan staat, kan dus net zoveel energie gebruiken als een groot vermogen dat kort aan staat.</p>`
  },
  kwh: {
    snap: `<p>kWh betekent kilowatt <b>maal</b> uur, niet kilowatt per uur. Zet het vermogen dus eerst in kW. Een kacheltje van 3000 W staat 2 uur aan:</p><ol><li>3000 : 1000 = 3 kW</li><li>3 × 2 = 6 kWh</li></ol><p>Vergeet je stap 1, dan krijg je 6000. Dat is duizend keer te veel.</p>
<div data-uh-anim="ev-kwh"></div>`,
    meer: `<p>Hoeveel is 1 kWh eigenlijk? Maak het maar eens zelf op een hometrainer. Een sportief iemand houdt 100 W wel even vol. Hoelang moet je dan trappen?</p><div data-uh-anim="en-fietser"></div>`
  },
  'kwh-joule': {
    snap: `<p>Waarom zo'n groot getal? Een joule is heel <b>klein</b>. Van iets kleins heb je er veel nodig, net als bij meter en millimeter. Zo weet je ook of je moet vermenigvuldigen of delen: naar J wordt het getal <b>groter</b>, naar kWh wordt het <b>kleiner</b>.</p><p class="uh-som">3 kWh = 3 × 3 600 000 = 10 800 000 J</p>
<div data-uh-anim="ev-klein"></div>`
  },
  kosten: { geen: 'één vermenigvuldiging met een voorbeeld; het struikelpunt (eerst naar kW) staat bij de kilowattuur' },
  'p-is-ui': { voorkennis: [{ naar: '../../rekenen/vergelijkingen.html', tekst: 'Vergelijkingen en modellen', waarom: 'Daar oefen je terugrekenen in een vergelijking.' }],
    snap: `<p>Weet je niet hoe je moet terugrekenen? Vul makkelijke getallen in. Je weet dat 6 = 3 × 2. Dan is 2 = 6 : 3.</p><p>P staat op de plek van de 6, U op de plek van de 3 en I op de plek van de 2. Dus I = P : U. Bij 24 W en 12 V loopt er 24 : 12 = 2 A.</p>
<div data-uh-anim="ev-driehoek"></div>`
  },
  groepen: { geen: 'één optelling, en het beeld laat de te grote stroom zien' },
  rendement: { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je met deel, geheel en percentage.' }],
    snap: `<p>Rendement is net als een score: hoeveel van de 100 zijn raak? Er gaat 50 J in een apparaat. Daarvan is 20 J nuttig.</p><p class="uh-som">20 : 50 × 100% = 40%</p><p>Van elke 100 J zijn er dus 40 nuttig. Deel altijd door wat <b>erin</b> gaat. Kom je boven de 100% uit? Dan heb je de getallen omgedraaid.</p>
<div data-uh-anim="ev-raak"></div>`
  },
  lampen: {
    snap: `<p>Een gloeilamp is eigenlijk een <b>kacheltje</b> dat ook wat licht geeft. Van elke 20 munten die je betaalt, gaat er maar 1 naar licht. Bij een spaarlamp zijn het er 4, bij een ledlamp 6.</p><div data-uh-anim="ev-munten"></div>`,
    meer: `<p>In een spaarlamp zit een heel klein beetje <b>kwik</b>. Dat is giftig. Breng een kapotte spaarlamp daarom naar een inzamelpunt. In een ledlamp zit geen kwik, maar wel elektronica. Ook die lever je in.</p>`
  },
  spanning: {
    snap: `<p>Zie elke coulomb lading als een koerier met een rugzak vol energie. De <b>spanning</b> zegt hoeveel joule er in <b>elke</b> rugzak zit. De <b>stroomsterkte</b> zegt hoeveel koeriers er per seconde langskomen.</p><div data-uh-anim="en-rugzak"></div><p class="uh-som">ΔE = 6 × 3 = 18 J</p>`
  },
  wind: {
    snap: `<p>Waarom acht keer, en niet twee keer? De snelheid telt op twee plekken mee.</p><ol><li><b>Meer lucht.</b> Bij een twee keer zo hoge snelheid komt er elke seconde twee keer zoveel lucht door de wieken.</li><li><b>Meer energie per kilogram.</b> De bewegingsenergie is ½ · m · v². Elke kilogram lucht heeft dus 2 × 2 = 4 keer zoveel energie.</li></ol><p class="uh-som">2 × 4 = 8 keer zoveel vermogen</p><p>Bij een drie keer zo hoge snelheid is het 3 × 9 = 27 keer zoveel.</p>
<div data-uh-anim="ev-acht"></div>`,
    meer: `<p>Een windmolen kan nooit alle energie uit de wind halen. Dan zou de lucht achter de wieken stilstaan en kon er geen nieuwe lucht meer bij.</p><p>De natuurkundige Betz rekende in 1919 uit dat een molen hoogstens <b>59%</b> van het windvermogen kan benutten. Moderne windturbines halen ongeveer 45 tot 50%.</p>
<div data-uh-anim="ev-betz"></div>`
  },
  vervolg: [
    { naar: '../energiebronnen/index.html', tekst: 'Energiebronnen en opslag', waarom: 'Vergelijk bronnen, accu’s en waterstof.' },
    { naar: '../elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Zie hoe de energie van de centrale bij jou thuis komt.' },
    { naar: '../../techniek/duurzame-energielab/index.html', tekst: 'Zonnepanelen, wind en waterstof', waarom: 'Zie hoe je zelf stroom opwekt en opslaat.' }
  ]
};
