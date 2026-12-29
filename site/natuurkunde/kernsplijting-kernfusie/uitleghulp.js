/* Hulpteksten bij Uitleg van Kernsplijting en kernfusie (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in STAPPEN in
   inhoud.js; welke je ziet hangt af van het niveau. De voorbeelden en getallen zijn eigen. Animaties: ../hulpbouw.js. */
import { film, beeld, rij, klok, f, klem, INKT, VAK, BLAUW, GRIJS, GEEL } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, k) => ['pijl', x, y, { dx, dy, ...(k ? { k } : {}) }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const n0 = (x, y) => ['bol', x, y, { r: 9, k: GRIJS, t: 'n' }], ster = (x, y, g = 1) => ['pad', x, y, { d: 'M0 -22L6 -8L21 -10L10 1L17 15L2 9L-8 21L-9 6L-23 2L-10 -6L-14 -19z', k: '#fcd34d', g }];
film('kf-twee', 'Links breekt een grote kern in twee stukken. Rechts smelten twee kleine kernen samen. Bij allebei komt energie vrij.', 190, { t1: T(90, 178, 'splijten'), t2: T(270, 178, 'fuseren'), m: ['lijn', 180, 14, { dx: 0, dy: 160, d: 1.6, streep: 1 }] },
  ['Links een grote, zware kern. Rechts twee heel lichte kernen.', { a: ['kern', 90, 84, { p: 16, n: 24, r: 7 }], c: ['kern', 226, 84, { p: 1, n: 1, r: 10 }], d: ['kern', 314, 84, { p: 1, n: 1, r: 10 }] }],
  ['De zware kern breekt in twee stukken. De lichte kernen smelten samen tot één.', { a: ['kern', 48, 84, { p: 9, n: 13, r: 6 }], b: ['kern', 130, 84, { p: 7, n: 11, r: 6 }], c: ['kern', 270, 84, { p: 2, n: 2, r: 10 }] }],
  ['In allebei de gevallen komt er energie vrij. De nieuwe kernen zitten steviger in elkaar.', { a: ['kern', 42, 104, { p: 9, n: 13, r: 6 }], b: ['kern', 138, 104, { p: 7, n: 11, r: 6 }], c: ['kern', 270, 104, { p: 2, n: 2, r: 10 }], s: ster(90, 40, 1.2), z: ster(270, 40, 1.2) }]);
/* Druppel die uitrekt en in tweeën breekt: u = 0..1. */
const druppel = r => { const d = 62 * r.u, q = 44 - 12 * klem(r.u * 1.4), tr = r.tril ? 3 * Math.sin(klok.s * 9) : 0, hals = Math.max(0, 34 - 46 * r.u), vorm = `<ellipse cx="${f(-d)}" rx="${f(q + tr)}" ry="${f(q - tr)}"/><ellipse cx="${f(d)}" rx="${f(q + tr)}" ry="${f(q - tr)}"/>${hals > 1 ? `<rect x="${f(-d)}" y="${f(-hals)}" width="${f(2 * d)}" height="${f(2 * hals)}"/>` : ''}`; return `<g fill="${VAK}" stroke="${INKT}" stroke-width="4">${vorm}</g><g fill="${VAK}">${vorm}</g>`; };
film('kf-druppel', 'Een kern gedraagt zich als een druppel. Een neutron laat hem trillen, uitrekken en breken.', 180, {},
  ['Een grote kern lijkt op een waterdruppel: hij kan van vorm veranderen. Er komt een neutron aan.', { d: ['druppel', 190, 90, { u: 0 }], n: n0(40, 90), p: P(56, 90, 50, 0) }],
  ['De kern vangt het neutron. Nu begint hij te trillen en rekt hij uit.', { d: ['druppel', 190, 90, { u: .35, tril: 1 }] }],
  ['In het midden wordt hij dun. De positieve stukken duwen elkaar weg.', { d: ['druppel', 190, 90, { u: .68, tril: 1 }] }],
  ['Dan breekt hij. Twee kleinere kernen vliegen weg. Er blijven een paar losse neutronen over.', { d: ['druppel', 190, 90, { u: 1.6 }], n: n0(170, 60), n2: n0(206, 84), n3: n0(180, 122), s: ster(190, 26, .9) }], { soorten: { druppel } });
const rijen = d => Object.fromEntries(Array.from({ length: d }, (_, r) => Array.from({ length: 2 ** r }, (_, i) => ['v' + r + '_' + i, ['bol', 40 + r * 92, 96 + (i - (2 ** r - 1) / 2) * (172 / 2 ** r), { r: 10, k: VAK }]])).flat());
film('kf-appje', 'Een bericht wordt doorgestuurd. Stuurt iedereen het naar twee mensen, dan groeit het heel snel. Stuurt iedereen het naar één, dan blijft het gelijk.', 200, {},
  ['Jij krijgt een grappig filmpje en stuurt het door naar 2 vrienden.', { ...rijen(2), t: T(180, 194, '1, 2') }],
  ['Zij doen dat ook. Na drie keer doorsturen krijgen 8 mensen het tegelijk. Dat loopt snel uit de hand.', { ...rijen(4), t: T(180, 194, '1, 2, 4, 8') }],
  ['Stuurt iedereen het naar precies 1 ander, dan blijft het rustig doorgaan. Zo moet het in een kerncentrale.', { ...Object.fromEntries(Array.from({ length: 4 }, (_, r) => ['v' + r + '_0', ['bol', 40 + r * 92, 96, { r: 10, k: VAK }]])), t: T(180, 194, '1, 1, 1, 1') }]);
const vat = { w: ['blok', 120, 104, { b: 200, h: 130, k: '#dbeafe' }] }, staven = h => rij(3, i => ['s' + i, ['blok', 65 + i * 55, 22 + h / 2, { b: 14, h, k: '#5b6472' }]]);
film('kf-staven', 'Neutronen vliegen door een vat. Regelstaven zakken erin en vangen neutronen weg. De meter zakt.', 190, vat,
  ['De neutronen vliegen door het water en raken steeds nieuwe kernen. De centrale levert veel warmte.', { n: ['deeltjes', 120, 104, { b: 196, h: 126, n: 20, r: 5, k: VAK, v: 70, rand: 0 }], ...staven(22), m: ['meter', 292, 80, { v: .85, t: 'warmte' }] }],
  ['Schuif de staven een stuk naar beneden. Ze slikken neutronen op. Er zijn minder neutronen voor nieuwe splijtingen.', { n: ['deeltjes', 120, 104, { b: 196, h: 126, n: 11, r: 5, k: VAK, v: 70, rand: 0 }], ...staven(80), m: ['meter', 292, 80, { v: .5, t: 'warmte' }] }],
  ['Staven helemaal erin: bijna alle neutronen zijn weg. De kettingreactie stopt.', { n: ['deeltjes', 120, 104, { b: 196, h: 126, n: 2, r: 5, k: VAK, v: 70, rand: 0 }], ...staven(136), m: ['meter', 292, 80, { v: .08, t: 'warmte' }] }]);
/** Percentage over na j jaar bij een halveringstijd van 30 jaar. */
export const over = j => 100 * .5 ** (j / 30);
film('kf-afval', 'Staven die steeds halveren: elke 30 jaar is de helft over. Na 300 jaar is er bijna niets meer.', 200, { g: ['lijn', 16, 160, { dx: 330, dy: 0, d: 3 }], a: ['staaf', 56, 160, { h: 120, b: 44, t: 'nu', w: '100%' }] },
  ['Cesium-137 halveert elke 30 jaar. We beginnen met 100%.', {}],
  ['Na 30 jaar is er 50% over. Na 60 jaar 25%. Dat is al bijna een heel mensenleven.', { b: ['staaf', 136, 160, { h: 60, b: 44, t: '30 jaar', w: '50%' }], c: ['staaf', 216, 160, { h: 30, b: 44, t: '60 jaar', w: '25%' }] }],
  ['Pas na 300 jaar is er nog ongeveer 0,1% over. Plutonium halveert veel langzamer: elke 24 000 jaar.', { b: ['staaf', 136, 160, { h: 60, b: 44, t: '30 jaar', w: '50%' }], c: ['staaf', 216, 160, { h: 30, b: 44, t: '60 jaar', w: '25%' }], d: ['staaf', 306, 160, { h: .4, b: 44, t: '300 jaar', w: '0,1%' }] }]);
const heuvel = { h: ['pad', 0, 0, { d: 'M0 150C70 150 110 146 150 90C172 60 190 60 206 92C222 126 226 170 262 170C292 170 300 150 330 146H360V196H0z', k: GRIJS }] };
film('kf-heuvel', 'Een balletje rolt een heuvel op. Langzaam rolt het terug. Snel genoeg gaat het over de top en valt het in een diep dal.', 200, heuvel,
  ['Twee waterstofkernen zijn allebei positief. Ze duwen elkaar weg. Dat is een heuvel waar je tegenop moet.', { b: ['bol', 40, 137, { r: 12, k: VAK, t: '+' }], c: ['bol', 262, 157, { r: 12, k: VAK, t: '+' }], p: P(58, 128, 36, 0) }],
  ['Gaat de kern langzaam, dan komt hij niet boven. Hij rolt terug.', { b: ['bol', 122, 102, { r: 12, k: VAK, t: '+' }], c: ['bol', 262, 157, { r: 12, k: VAK, t: '+' }], p: P(108, 84, -32, 22) }],
  ['Is het heel heet, dan gaat hij zo snel dat hij over de top komt. Van dichtbij trekken de kernen elkaar juist aan.', { b: ['bol', 240, 146, { r: 12, k: VAK, t: '+' }], c: ['bol', 268, 157, { r: 12, k: VAK, t: '+' }], s: ster(300, 84, 1.3) }]);
film('kf-dal', 'Een dal met ijzer op de bodem. Van links rollen lichte kernen erin, van rechts zware.', 200, { h: ['pad', 0, 0, { d: 'M0 34C40 40 60 150 130 156C200 160 280 130 360 112V196H0z', k: GRIJS }], t: T(130, 186, 'ijzer'), l: T(26, 22, 'licht', { a: 'start' }), z: T(350, 74, 'zwaar', { a: 'end' }) },
  ['Draai de grafiek uit de les ondersteboven. Dan is het een dal. Hoe lager, hoe steviger de kern.', { a: ['bol', 32, 42, { r: 9, k: BLAUW }], b: ['bol', 330, 107, { r: 14, k: VAK }] }],
  ['Lichte kernen rollen van links naar beneden door samen te smelten: fusie. De helling is steil, dus er komt veel energie vrij.', { a: ['bol', 88, 132, { r: 11, k: BLAUW }], b: ['bol', 330, 107, { r: 14, k: VAK }], p: P(64, 60, 24, 44) }],
  ['Zware kernen rollen van rechts naar beneden door te splijten. Onderaan, bij ijzer, houdt het op.', { a: ['bol', 88, 132, { r: 11, k: BLAUW }], b: ['bol', 226, 137, { r: 12, k: VAK }], q: P(316, 86, -66, 16) }]);
const blokjes = (id, n, x, y, k, kol = 5) => rij(n, i => [id + i, ['blok', x + (i % kol) * 20, y + Math.floor(i / kol) * 20, { b: 18, h: 18, k }]]);
film('kf-lego', 'Een stapel van 20 blokjes en één los blokje. Na het breken tel je weer 21 blokjes.', 180, {},
  ['Een bouwwerk van 20 blokjes. Er komt 1 los blokje bij. Samen 21.', { ...blokjes('a', 12, 110, 50, VAK), ...blokjes('b', 8, 110, 110, BLAUW), z: ['blok', 50, 90, { b: 18, h: 18, k: GEEL }], t: T(150, 168, '20 + 1 = 21') }],
  ['Het valt uit elkaar in een stuk van 12, een stuk van 7 en losse blokjes.', { ...blokjes('a', 12, 40, 50, VAK), ...blokjes('b', 7, 190, 60, BLAUW), t: T(150, 168, '12 + 7 = 19') }],
  ['Er ontbreken er nog 21 − 19 = 2. Dat zijn de losse. Zo reken je ook uit hoeveel neutronen er vrijkomen.', { ...blokjes('a', 12, 40, 50, VAK), ...blokjes('b', 7, 190, 60, BLAUW), ...rij(2, i => ['z' + i, ['blok', 320, 60 + i * 34, { b: 18, h: 18, k: GEEL }]]), t: T(150, 168, '12 + 7 + 2 = 21') }]);
/** Eén gram massa in kWh, en hoeveel huizen daarvan een jaar stroom hebben (2500 kWh per huis). */
export const GRAM = { kWh: 1e-3 * 9e16 / 3.6e6, huis: 2500 };
film('kf-gram', 'Eén gram massa wordt energie: genoeg stroom voor tienduizend huizen, een jaar lang.', 190, {},
  ['Een paperclip weegt ongeveer 1 gram. Stel dat je die helemaal in energie kon omzetten.', { p: ['pad', 180, 92, { d: 'M-30 -10H26a12 12 0 0 1 0 24H-22a8 8 0 0 1 0 -16H20', b: 4 }], t: T(180, 146, '1 g', { m: 20 }) }],
  ['c² is een enorm getal. Daarom geeft 1 gram al 25 miljoen kWh.', { p: ['pad', 60, 92, { d: 'M-30 -10H26a12 12 0 0 1 0 24H-22a8 8 0 0 1 0 -16H20', b: 4 }], q: P(108, 92, 60, 0), t: T(262, 98, '25 miljoen kWh', { m: 19 }) }],
  ['Daar kunnen 10 000 huizen een heel jaar stroom van gebruiken. Bij een kern gaat het om een miniem stukje massa.', { ...rij(10, i => ['h' + i, ['huis', 44 + (i % 5) * 68, i < 5 ? 78 : 146, { licht: 1 }]]), t: T(180, 180, 'elk huisje = 1000 huizen') }]);
/* Ring van boven met rondvliegende deeltjes. heel = 0..1: hoe sterk de magneten zijn. */
const ring = r => `<circle r="84" fill="#eef2f7" ${R}/><circle r="34" fill="#fff" ${R}/>${Array.from({ length: 12 }, (_, i) => { const h = i * Math.PI / 6; return `<rect x="-5" y="-94" width="10" height="16" rx="2" fill="${r.mag > .5 ? BLAUW : '#fff'}" ${R} transform="rotate(${f(h * 57.296)})"/>`; }).join('')}${Array.from({ length: 16 }, (_, i) => { const h = i * .3927 + klok.s * 1.3, q = r.mag > .5 ? 59 + 9 * Math.sin(i * 2.3 + klok.s * 3) : 78 - 4 * ((i * 7) % 3); return `<circle cx="${f(q * Math.cos(h))}" cy="${f(q * Math.sin(h))}" r="5" fill="${VAK}" ${R}/>`; }).join('')}`;
film('kf-ring', 'Een ring van boven gezien. Zonder magneten raken de hete deeltjes de wand, met magneten blijven ze in het midden zweven.', 210, {},
  ['Heet gas van 150 miljoen °C kun je niet in een pan doen. Raakt het de wand, dan koelt het af en stopt de fusie.', { r: ['ring', 120, 104, { mag: 0 }], t: T(286, 100, 'raakt de wand') , o: ['oordeel', 286, 130, { ja: 0 }] }],
  ['De deeltjes hebben lading. Sterke magneten houden ze daarom op hun plek, zonder iets aan te raken.', { r: ['ring', 120, 104, { mag: 1 }], t: T(286, 100, 'zweeft rond'), o: ['oordeel', 286, 130, { ja: 1 }] }], { soorten: { ring } });

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'kf-energie': { snap: h('Splijten en fuseren zijn elkaars tegenpool. Toch komt er bij allebei energie vrij. Dat kan, omdat het om heel verschillende kernen gaat: heel zware en heel lichte.', 'kf-twee'),
    voorkennis: [{ naar: '../radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar zie je waaruit een kern bestaat.' }] },
  'kf-splijting': { snap: h('Hoe kan zo’n klein neutron een zware kern kapotmaken? Het neutron slaat hem niet stuk. Het maakt hem <b>onrustig</b>. Denk aan een trillende waterdruppel.', 'kf-druppel') },
  'kf-ketting': { snap: h('Een kettingreactie ken je van je telefoon: een filmpje dat iedereen doorstuurt. Het gaat erom naar <b>hoeveel</b> mensen je het doorstuurt. Precies zo gaat het met neutronen.', 'kf-appje') },
  'kf-centrale': { snap: h('De regelstaven zijn de rem van de centrale. Ze zijn gemaakt van een stof die neutronen opslokt.', 'kf-staven', 'De rest van de centrale werkt als elke andere centrale: warmte, stoom, turbine, generator.') },
  'kf-afval': { snap: h('Waarom moet het afval zo lang opgeborgen blijven? Omdat je steeds alleen de <b>helft</b> kwijt bent. Kijk hoe langzaam dat gaat. Er blijft dus steeds iets over dat nog straling geeft.', 'kf-afval') },
  'kf-zon': { snap: h('Waarom moet het zo heet zijn? Waterstofkernen zijn allebei positief. Ze duwen elkaar weg, net als twee magneten. Alleen heel snelle kernen komen dicht genoeg bij elkaar.', 'kf-heuvel') },
  'kf-binding': { snap: h('Bindingsenergie is een lastig woord. Je zou denken dat een kern die energie <b>heeft</b>. Het is andersom: zoveel energie is hij al <b>kwijt</b>. Zie het als een dal.', 'kf-dal') },
  'kf-behoud': { snap: h('Je hoeft de scheikunde hier niet te kennen. Het is tellen, net als met blokjes. Er raakt er geen één kwijt.', 'kf-lego', 'Doe daarna hetzelfde met de onderste getallen, de ladingen.') },
  'kf-massa': { snap: h('Een heel klein beetje massa geeft enorm veel energie. Dat komt door <b>c²</b>: de lichtsnelheid keer zichzelf. Vergelijk het met iets kleins dat je kent.', 'kf-gram') },
  'kf-aarde': { snap: h('Geen enkel materiaal kan tegen 150 miljoen °C. Hoe houd je het hete gas dan vast? Je zorgt dat het <b>niets aanraakt</b>. Dat kan met magneten.', 'kf-ring') },
  vervolg: [
    { naar: '../energiebronnen/index.html', tekst: 'Energiebronnen en opslag', waarom: 'Daar vergelijk je een kerncentrale met andere energiebronnen.' },
    { naar: '../kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Voor vwo: daar reken je met het massadefect en met behoudswetten.' }
  ]
};
