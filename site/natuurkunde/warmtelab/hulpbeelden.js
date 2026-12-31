/* Animaties onder de hulpknoppen van Warmte (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, klok, strooi, strip, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, f } from '../hulpbouw.js';
const ROOD = '#c2410c', IJS = '#dff0ff';
const kaars = () => `<rect x="-9" y="-44" width="18" height="44" rx="3" fill="${WIT}" ${RAND}/><path d="M0 -44v-6" ${RAND}/>`;
const radiator = () => `<rect x="-52" y="-62" width="104" height="58" rx="5" fill="${WIT}" ${RAND}/>${[-39, -26, -13, 0, 13, 26, 39].map(x => `<path d="M${x} -56v46" ${RAND}/>`).join('')}<path d="M-44 -4v4M44 -4v4" stroke="${INKT}" stroke-width="5"/>`;
const trui = r => `<path d="M-38 -34L-14 -46Q0 -34 14 -46L38 -34L50 20L36 24L26 -8V46H-26V-8L-36 24L-50 20z" fill="${r.k || VAK}" ${RAND}/>`;
const handje = () => `<path d="M-30 -8h38l14 -12q8 -2 6 6l-8 10h24q8 4 0 9H-30z" fill="${HUID}" ${RAND}/>`;
const rook = () => Array.from({ length: 16 }, (_, i) => `<circle cx="${f(-150 + (i * 53) % 300 + 5 * Math.sin(klok.s + i))}" cy="${f(-60 + (i * 37) % 120 + 4 * Math.cos(klok.s * .8 + i))}" r="${24 + i % 4 * 5}" fill="#8d97a6" fill-opacity=".75"/>`).join('');
/* Deeltjes: los = 0 netjes in een rooster, los = 1 door elkaar. */
const mol = r => Array.from({ length: r.n }, (_, i) => { const x = (i % r.per - (r.per - 1) / 2) * r.d + r.los * 10 * Math.sin(i * 2.3 + klok.s * r.los * 1.6) + r.tr * Math.sin(klok.s * 9 + i * 2), y = -Math.floor(i / r.per) * r.d + r.los * 8 * Math.cos(i * 1.7 + klok.s * r.los) + r.tr * Math.cos(klok.s * 8 + i); return `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="${r.k || BLAUW}" ${RAND}/>`; }).join('');
const S = { soorten: { kaars, radiator, trui, handje, rook, mol, strip } };

film('wa-kaars', 'Een kaars is heter dan een radiator, maar geeft veel minder warmte aan de kamer.', 205, { v: L(20, 190, 320, 0) },
  ['Een kaarsvlam is wel 1000 °C. Een radiator is ongeveer 60 °C. De vlam is dus veel heter.', { k: ['kaars', 90, 190, {}], w: ['vlam', 90, 142, { g: 1 }], r: ['radiator', 260, 190, {}], a: T(90, 86, '1000 °C', { m: 17 }), b: T(260, 100, '60 °C', { m: 17 }) }],
  ['Kijk nu hoeveel warmte ze geven. Uit de kaars komt een beetje. Uit de radiator komt veel meer.', { k: ['kaars', 90, 190, {}], w: ['vlam', 90, 142, { g: 1 }], r: ['radiator', 260, 190, {}], p: P(90, 96, 0, -26, { k: ROOD }), ...rij(6, i => ['q' + i, P(210 + i * 20, 118, 0, -60, { k: ROOD })]) }],
  ['Daarom wordt een koude kamer wel warm van de radiator en niet van één kaars.', { k: ['kaars', 40, 190, {}], w: ['vlam', 40, 142, { g: 1 }], r: ['radiator', 270, 190, {}], t: ['thermo', 105, 160, { v: .15, h: 100 }], u: ['thermo', 180, 160, { v: .75, h: 100 }], ta: T(82, 40, 'met kaars', { m: 14 }), tb: T(205, 40, 'met radiator', { m: 14 }) }], S);
const lek = (id, x, n, v) => ({ [id]: ['stroom', 0, 0, { p: [[x, 116], [x, 116 + n * 13]], n, v, draad: 0, r: 5, k: ROOD }] });
film('wa-tafel', 'Een hand op hout en een hand op metaal, allebei 20 graden. Metaal haalt de warmte sneller uit je hand.', 210, { h: ['blok', 95, 130, { b: 140, h: 30, k: '#d8b98a', t: 'hout 20 °C', m: 16 }], m: ['blok', 265, 130, { b: 140, h: 30, k: '#aab3c2', t: 'metaal 20 °C', m: 16 }], a: ['handje', 95, 110, {}], b: ['handje', 265, 110, {}] },
  ['Hout en metaal in dezelfde kamer. Een thermometer wijst bij allebei 20 °C aan.', {}],
  ['Je hand is warmer. Er gaat warmte weg. Het hout geeft die langzaam door, het metaal snel.', { ...lek('wa', 30, 3, 9), ...lek('wb', 200, 6, 60), ...lek('wc', 330, 6, 60) }],
  ['Je voelt hoe snel je warmte kwijtraakt. Daarom voelt metaal kouder, terwijl het even warm is.', { ...lek('wa', 30, 3, 9), ...lek('wb', 200, 6, 60), ...lek('wc', 330, 6, 60), tb: T(265, 60, 'voelt koud', { m: 17 }), ta: T(95, 60, 'voelt warmer', { m: 17 }) }], S);
film('wa-rondje', 'Een liter warme lucht bevat minder deeltjes en is lichter. In een kamer ontstaat zo een rondje.', 220, {},
  ['Twee dozen van 1 liter. In de warme lucht zitten de deeltjes verder uit elkaar. Het zijn er minder.', { a: ['deeltjes', 95, 90, { b: 130, h: 110, n: 9, v: 90, k: VAK }], b: ['deeltjes', 265, 90, { b: 130, h: 110, n: 18, v: 45, k: BLAUW }], ta: T(95, 170, 'warm: lichter', { m: 17 }), tb: T(265, 170, 'koud: zwaarder', { m: 17 }) }],
  ['In een kamer maakt de radiator lucht warm. Koude lucht zakt en duwt de warme lucht omhoog.', { k: ['blok', 180, 110, { b: 330, h: 190, k: WIT, rond: 2 }], r: ['radiator', 80, 200, {}], w: ['stroom', 0, 0, { p: [[80, 124], [80, 40]], n: 5, v: 40, draad: 0, r: 6, k: VAK }], c: ['stroom', 0, 0, { p: [[300, 60], [300, 185]], n: 5, v: 40, draad: 0, r: 6 }] }],
  ['Boven koelt de lucht weer af. Hij zakt en stroomt terug. Zo ontstaat een rondje.', { k: ['blok', 180, 110, { b: 330, h: 190, k: WIT, rond: 2 }], r: ['radiator', 80, 200, {}], w: ['stroom', 0, 0, { p: [[80, 124], [80, 40], [300, 40]], n: 10, v: 40, draad: 0, r: 6, k: VAK }], c: ['stroom', 0, 0, { p: [[300, 60], [300, 185], [150, 185]], n: 9, v: 40, draad: 0, r: 6 }] }], S);
film('wa-rook', 'Een kamer vol rook. Met je ogen zie je niemand. Een warmtebeeldcamera ziet de persoon wel.', 200, {},
  ['Er zit iemand in deze kamer.', { p: ['persoon', 200, 170, { g: 1.7 }] }],
  ['De kamer staat vol rook. Je ogen zien niemand meer.', { p: ['persoon', 200, 170, { g: 1.7 }], r: ['rook', 180, 105, {}] }],
  ['Een mens straalt de hele dag infrarood uit. Een warmtebeeldcamera ziet dat, dwars door de rook.', { s: ['blok', 180, 100, { b: 250, h: 170, k: '#1f2a44', rond: 10 }], p: ['pad', 200, 170, { d: 'M-12 0L-8 -40H8L12 0zM-14 -40Q-16 -78 0 -78T14 -40z', k: '#ffb347', r: '#ffe28a', b: 3 }], h: ['bol', 200, 76, { r: 15, k: '#fff1a8' }], t: T(116, 40, '37 °C', { k: '#fff', m: 16 }) }], S);
film('wa-trui', 'Een trui op tafel is niet warmer dan de kamer. Om jou heen houdt hij jouw warmte binnen.', 210, {},
  ['Leg een thermometer in een trui op tafel. Hij wijst 20 °C aan, net als de kamer.', { l: L(60, 170, 240, 0), t: ['trui', 160, 122, {}], m: ['thermo', 270, 150, { v: .4, h: 100 }], n: T(270, 192, '20 °C', { m: 17 }) }],
  ['Jij bent de kachel. Zonder trui lekt er veel warmte weg.', { p: ['persoon', 180, 200, { g: 2.7, k: HUID }], ...rij(4, i => ['q' + i, P(i % 2 ? 214 : 146, 84 + Math.floor(i / 2) * 34, i % 2 ? 70 : -70, 0, { k: ROOD })]) }],
  ['De trui maakt geen warmte. Hij houdt jouw warmte tegen. Er lekt nog maar een beetje weg.', { p: ['persoon', 180, 200, { g: 2.7, k: HUID }], t: ['trui', 180, 126, { }], ...rij(4, i => ['q' + i, P(i % 2 ? 240 : 120, 84 + Math.floor(i / 2) * 34, i % 2 ? 22 : -22, 0, { k: ROOD })]) }], S);
const zaklamp = () => `<path d="M-70 -9H-28L-10 -20V20L-28 9H-70z" fill="${GRIJS}" ${RAND}/>`;
film('wa-spiegel', 'Een zaklamp schijnt op zwart papier en daarna op een spiegel. De spiegel kaatst het licht terug.', 190, {},
  ['Het zwarte papier neemt het licht op. Er komt bijna niets terug.', { z: ['zaklamp', 100, 90, {}], m: ['blok', 300, 90, { b: 16, h: 130, k: INKT }], a: ['stroom', 0, 0, { p: [[100, 90], [288, 90]], n: 8, v: 70, draad: 0, r: 5, k: '#c98500' }], t: T(280, 180, 'zwart papier', { m: 16 }) }],
  ['De spiegel kaatst het licht terug. Zo kaatst folie de warmtestraling terug.', { z: ['zaklamp', 100, 90, {}], m: ['blok', 300, 90, { b: 16, h: 130, k: '#e5e9ef' }], a: ['stroom', 0, 0, { p: [[100, 90], [288, 90]], n: 8, v: 70, draad: 0, r: 5, k: '#c98500' }], c: ['stroom', 0, 0, { p: [[288, 98], [110, 160]], n: 8, v: 70, draad: 0, r: 5, k: ROOD }], t: T(290, 180, 'spiegel', { m: 16 }) }], { soorten: { ...S.soorten, zaklamp } });
const strand = (z, w) => ({ zon: ['zon', 180, 36, { r: 20 }], a: ['blok', 95, 150, { b: 150, h: 60, k: '#ecd39a', t: 'zand', m: 17 }], b: ['blok', 265, 150, { b: 150, h: 60, k: BLAUW, t: 'zee', m: 17 }], ta: ['thermo', 40, 106, { v: z, h: 80 }], tb: ['thermo', 320, 106, { v: w, h: 80 }] });
film('wa-prijs', 'Zand en zee krijgen evenveel zon. Het zand wordt snel heet, de zee nauwelijks warmer.', 200, {},
  ['Vroeg in de ochtend. Het zand en de zee zijn even koel.', strand(.25, .25)],
  ['De zon geeft aan allebei evenveel energie.', { ...strand(.25, .25), p: P(150, 66, -40, 44), q: P(210, 66, 40, 44) }],
  ['Het zand is al heet. Bij water is elke graad “duur”: er is veel energie voor nodig. De zee blijft koud.', { ...strand(.95, .33), p: P(150, 66, -40, 44), q: P(210, 66, 40, 44) }], S);
const pan = m => ({ v: ['vlam', 130, 206, { g: 1.1 }], b: ['pad', 130, 166, { d: 'M-76 0H76M-76 0V-120M76 0V-120', b: 3 }], ...m });
film('wa-los', 'IJs smelt. Tijdens het smelten blijft de thermometer staan, want de energie maakt deeltjes los.', 215, {},
  ['Vast: de deeltjes zitten aan elkaar vast en trillen op hun plek.', pan({ m: ['mol', 130, 154, { n: 24, per: 6, d: 20, los: 0, tr: 1.5 }], t: ['thermo', 290, 160, { v: .5, h: 120 }] })],
  ['Je verwarmt door. De deeltjes laten elkaar los. Ze bewegen niet sneller, dus de thermometer blijft staan.', pan({ m: ['mol', 130, 154, { n: 24, per: 6, d: 21, los: .5, tr: 1.5 }], t: ['thermo', 290, 160, { v: .5, h: 120 }] })],
  ['Alles is los. Vanaf nu gaan de deeltjes weer sneller bewegen. De temperatuur stijgt.', pan({ m: ['mol', 130, 150, { n: 24, per: 6, d: 22, los: 1, tr: 3.5 }], t: ['thermo', 290, 160, { v: .75, h: 120 }], p: P(316, 100, 0, -40, { k: ROOD }) })], S);
film('wa-stoom', 'Eén gram water van 100 graden geeft ongeveer 260 joule af op je huid. Eén gram stoom geeft bijna tien keer zoveel.', 220, { l: L(30, 190, 300, 0) },
  ['Op je huid komt 1 gram water van 100 °C. Het koelt af en geeft ongeveer 260 J aan je huid.', { a: ['staaf', 100, 190, { h: 17, b: 70, t: 'water', w: '260 J', k: BLAUW }] }],
  ['Eén gram stoom van 100 °C wordt eerst water. Daarbij komt ruim 2200 J in één keer vrij.', { a: ['staaf', 100, 190, { h: 17, b: 70, t: 'water', w: '260 J', k: BLAUW }], b: ['staaf', 250, 190, { h: 146, b: 70, t: 'stoom', w: '2260 J', k: VAK }] }],
  ['Daarna koelt dat water ook nog af. Samen ongeveer 2500 J. Daarom is stoom zo gevaarlijk.', { a: ['staaf', 100, 190, { h: 17, b: 70, t: 'water', w: '260 J', k: BLAUW }], b: ['staaf', 250, 190, { h: 146, b: 70, t: 'stoom', k: VAK }], c: ['blok', 250, 35, { b: 70, h: 17, k: BLAUW, rond: 0 }], t: T(250, 18, '2520 J') }], S);
const buis = (h, k, t) => ({ g: ['bak', 100, 190, { b: 70, h: 150, peil: h, k }], n: T(100, 26, t, { m: 18 }), s: L(50, 90, 100, 0, { streep: 1 }) });
film('wa-ijswater', 'Water van 4 graden neemt de minste ruimte in. Bij 0 graden is het iets meer, en ijs neemt veel meer ruimte in.', 215, {},
  ['Water van 4 °C neemt de minste ruimte in.', buis(100, BLAUW, '4 °C')],
  ['Koel je het af naar 0 °C, dan zet het juist een klein beetje uit. In het echt zie je dat bijna niet.', buis(103, BLAUW, '0 °C')],
  ['Bevriest het, dan neemt het veel meer ruimte in.', { ...buis(110, IJS, 'ijs'), p: P(160, 90, 0, -16) }],
  ['Gebeurt dat in een waterleiding, dan is er geen plaats. De leiding barst.', { ...buis(110, IJS, 'ijs'), b: ['blok', 265, 110, { b: 160, h: 44, k: '#c98a4b', rond: 6 }], i: ['blok', 265, 110, { b: 160, h: 26, k: IJS, rond: 0 }], c: ['pad', 265, 110, { d: 'M-14 -24l10 12l-8 10l14 12l-8 14', r: '#b3261e', b: 4 }] }], S);
const klem = { k: ['blok', 70, 100, { b: 30, h: 56, k: GRIJS }] }, bi = (u, l = 190) => ['strip', 84, 100, { l, u, k1: VAK, k2: BLAUW, d: 11 }];
film('wa-baan', 'De buitenste baan van een bocht is langer. Bij een bimetaal zet één laag meer uit en ligt die in de buitenbocht.', 215, {},
  ['Een bocht op een atletiekbaan. De buitenste baan is langer dan de binnenste.', { a: ['pad', 180, 190, { d: 'M-120 0A120 120 0 0 1 120 0', b: 12, r: VAK }], b: ['pad', 180, 190, { d: 'M-96 0A96 96 0 0 1 96 0', b: 12, r: BLAUW }], ta: T(180, 56, 'buiten: langer'), tb: T(180, 130, 'binnen: korter') }],
  ['Twee metalen op elkaar geplakt. Koud zijn ze even lang. De strip is recht.', { ...klem, s: bi(0) }],
  ['Verwarm ze. Oranje zet meer uit dan blauw. Schuiven kan niet, dus de strip buigt. Oranje ligt buiten.', { ...klem, s: bi(.8), v: ['vlam', 170, 210, { g: 1.5 }] }], S);
film('wa-afkoelen', 'Koel je een bimetaal af, dan buigt het de andere kant op.', 215, klem,
  ['Bij kamertemperatuur is de strip recht.', { s: bi(0) }],
  ['Warm: oranje zet het meest uit. Het wordt het langst en ligt in de buitenbocht.', { s: bi(.8), v: ['vlam', 170, 210, { g: 1.5 }] }],
  ['Koud: oranje krimpt ook het meest. Nu is het juist het kortst. De strip buigt de andere kant op.', { s: bi(-.5), i: ['blok', 180, 180, { b: 44, h: 40, k: IJS, t: 'ijs' }] }], S);
const meters = n => rij(n, i => ['m' + i, ['blok', 45 + i * 44, 70, { b: 43, h: 22, k: BLAUW, rond: 0, t: '1 m' }]]);
film('wa-staaf', 'Een staaf van zes meter. Elke meter wordt 3 millimeter langer bij 100 graden. Bij 25 graden is het een vierde.', 200, {},
  ['De staaf is 6 meter. Elke meter wordt 3 mm langer als het 100 °C warmer wordt.', { ...meters(6), ...rij(6, i => ['q' + i, T(45 + i * 44, 110, '3', { m: 17, k: ROOD })]) }],
  ['Alle meters samen: 6 × 3 = 18 mm. Dat hoort bij 100 °C.', { ...meters(6), e: ['blok', 300, 70, { b: 18, h: 22, k: ROOD, rond: 0 }], t: T(180, 140, '6 × 3 = 18 mm', { m: 20 }) }],
  ['Het wordt maar 25 °C warmer. Dat is een vierde van 100 °C. Dus 18 : 4 = 4,5 mm.', { ...meters(6), e: ['blok', 293, 70, { b: 5, h: 22, k: ROOD, rond: 0 }], t: T(180, 140, '18 : 4 = 4,5 mm', { m: 20 }) }], S);
const schaal = r => `<path d="M0 0V-160" ${RAND}/>${[0, 1, 2, 3].map(i => `<path d="M-8 ${-i * 48}h16" ${RAND}/><text x="${r.kant * 16}" y="${-i * 48 + 5}" font-size="16" font-weight="700" text-anchor="${r.kant < 0 ? 'end' : 'start'}" fill="${INKT}">${r.v[i]}</text>`).join('')}`;
const twee = { a: ['schaal', 140, 180, { kant: -1, v: ['0 °C', '5 °C', '10 °C', '15 °C'] }], b: ['schaal', 220, 180, { kant: 1, v: ['273 K', '278 K', '283 K', '288 K'] }] };
film('wa-schalen', 'Twee schalen naast elkaar: Celsius en kelvin. De stappen zijn even groot, de getallen schelen altijd 273.', 210, twee,
  ['Links Celsius, rechts kelvin. De streepjes staan even ver uit elkaar.', {}],
  ['Kies een plek. 15 °C is 15 + 273 = 288 K. Overal is het verschil 273.', { s: L(120, 36, 120, 0, { d: 5, k: ROOD }) }],
  ['Wordt het 5 °C warmer, dan is het ook 5 K warmer. Van 10 naar 15, en van 283 naar 288.', { p: P(170, 84, 0, -46, { k: ROOD }), q: P(190, 84, 0, -46, { k: ROOD }), t: T(180, 24, '+5  en  +5', { m: 17 }) }], { soorten: { schaal } });
film('wa-nulpunt', 'Deeltjes bewegen steeds langzamer als het kouder wordt. Ver van de sterren is het ongeveer 3 kelvin.', 200, {},
  ['Kamertemperatuur: 293 K. De deeltjes gaan hard heen en weer.', { d: ['deeltjes', 120, 95, { b: 180, h: 130, n: 14, v: 120 }], t: ['thermo', 290, 140, { v: .9, h: 110 }], n: T(290, 176, '293 K', { m: 18 }) }],
  ['In het heelal, ver van alle sterren: ongeveer 3 K. Bijna alles staat stil.', { d: ['deeltjes', 120, 95, { b: 180, h: 130, n: 14, v: 6, vul: '#dbe6f5' }], t: ['thermo', 290, 140, { v: .06, h: 110 }], n: T(290, 176, '3 K', { m: 18 }) }],
  ['Bij 0 K kan het niet kouder. Dat punt is nog nooit helemaal bereikt.', { d: ['deeltjes', 120, 95, { b: 180, h: 130, n: 14, v: 1, vul: '#dbe6f5' }], t: ['thermo', 290, 140, { v: 0, h: 110 }], n: T(290, 176, '0 K?', { m: 18 }) }], S);
film('wa-ijsblok', 'De energie om een kilo ijs te smelten is genoeg om een kilo water van 0 naar 80 graden te brengen.', 210, {},
  ['Smelt 1 kg ijs van 0 °C. Je hebt daarna water van 0 °C. Dat kost 334 000 J.', { i: ['blok', 80, 120, { b: 60, h: 60, k: IJS, t: '0 °C', m: 17 }], p: P(124, 120, 56, 0, { k: ROOD }), w: ['bak', 240, 160, { b: 90, h: 90, peil: 66 }], t: T(240, 134, '0 °C', { m: 17 }), e: T(152, 100, '334 kJ', { m: 15 }) }],
  ['Geef je diezelfde energie aan 1 kg water van 0 °C, dan wordt het ongeveer 80 °C!', { i: ['bak', 80, 160, { b: 90, h: 90, peil: 66 }], ti: T(80, 134, '0 °C', { m: 17 }), p: P(134, 120, 50, 0, { k: ROOD }), w: ['bak', 240, 160, { b: 90, h: 90, peil: 66, k: '#f3b08e' }], t: T(240, 134, '80 °C', { m: 17 }), e: T(158, 100, '334 kJ', { m: 15 }) }],
  ['Een ijsblokje haalt die energie uit je drinken. Daarom koelt het zo goed.', { g: ['bak', 180, 180, { b: 110, h: 140, peil: 100, k: '#f3d08e' }], ...rij(3, i => ['b' + i, ['blok', 150 + i * 30, 88 + (i % 2) * 8, { b: 26, h: 26, k: IJS, tril: 1 }]]), a: P(130, 150, 22, -34, { k: ROOD }), c: P(230, 150, -22, -34, { k: ROOD }) }], S);
const wand = (d, n, w) => ({ m: ['blok', 180, 95, { b: d, h: 150, k: '#e2b48c', rond: 0 }], ...rij(4, i => ['q' + i, P(180 - d / 2 - 50, 40 + i * 36, 100 + d, 0, { k: ROOD, o: i < n ? 1 : 0 })]), a: T(60, 100, 'binnen'), b: T(306, 100, 'buiten'), t: T(180, 196, w, { m: 18 }) });
film('wa-wand', 'Door een dunne wand lekt 100 watt. Maak je de wand twee keer zo dik, dan lekt er 50 watt.', 210, {},
  ['Een wand van 0,2 m dik. Binnen is het 10 °C warmer dan buiten. Er lekt 100 W.', wand(40, 4, '0,2 m: 100 W')],
  ['Maak de wand twee keer zo dik. De warmte moet nu twee keer zo ver. Er lekt nog maar 50 W.', wand(80, 2, '0,4 m: 50 W')],
  ['Groter getal voor d, kleiner antwoord. Daarom staat d onder de streep.', { ...wand(80, 2, '0,4 m: 50 W') }], S);
const breed = (x, y, l, b, k) => ['pad', x, y, { d: `M0 ${-b / 2}H${l - 16}V${-b / 2 - 8}L${l} 0L${l - 16} ${b / 2 + 8}V${b / 2}H0Z`, k }];
const huis = { h: ['pad', 285, 110, { d: 'M-60 60V-14L0 -62L60 -14V60Z', k: '#fff3e0' }], p: ['blok', 180, 118, { b: 50, h: 70, k: WIT, t: 'pomp', m: 15 }] };
film('wa-pomp', 'Een warmtepomp: 5 kilowattuur uit de lucht en 2 kilowattuur elektrisch geven samen 7 kilowattuur in huis.', 215, { h: huis.h, p: huis.p },
  ['De pomp haalt warmte uit de koude buitenlucht. Hier is dat 5 kWh.', { a: breed(30, 118, 118, 40, BLAUW), ta: T(82, 84, '5 kWh', { m: 18 }) }],
  ['Daar is elektrische energie voor nodig: 2 kWh.', { a: breed(30, 118, 118, 40, BLAUW), ta: T(82, 84, '5 kWh', { m: 18 }), e: P(180, 196, 0, -36, { k: GEEL, b: 12 }), te: T(120, 194, '2 kWh', { m: 18 }) }],
  ['Alles komt in huis terecht: 5 + 2 = 7 kWh. Er verdwijnt niets en er komt niets uit het niets.', { a: breed(30, 118, 118, 40, BLAUW), ta: T(82, 84, '5 kWh', { m: 18 }), e: P(180, 196, 0, -36, { k: GEEL, b: 12 }), te: T(120, 194, '2 kWh', { m: 18 }), w: breed(208, 118, 100, 56, ROOD), tw: T(285, 194, '7 kWh', { m: 18 }) }], S);
const KRING = { r: ['pad', 180, 105, { d: 'M-90 -60H90V60H-90Z', k: 'none' }], b: T(40, 26, 'buiten'), i: T(322, 26, 'binnen') };
film('wa-kring', 'De kringloop in een warmtepomp: buiten verdampt de vloeistof, de pomp perst de damp samen, binnen condenseert de damp.', 215, KRING,
  ['Buiten verdampt de vloeistof. Daar is warmte voor nodig. Die komt uit de lucht.', { d: ['deeltjes', 90, 105, { b: 60, h: 90, n: 9, v: 30, vul: IJS }], p: P(12, 105, 40, 0, { k: BLAUW }), t: T(180, 110, 'verdampen', { m: 17 }) }],
  ['De pomp perst de damp samen. De deeltjes gaan sneller: de damp wordt heet.', { d: ['deeltjes', 180, 45, { b: 70, h: 40, n: 9, v: 130, vul: '#fbd0bb' }], t: T(180, 110, 'samenpersen', { m: 17 }) }],
  ['Binnen wordt de hete damp weer vloeibaar. Daarbij komt de warmte vrij in huis.', { d: ['deeltjes', 270, 105, { b: 60, h: 90, n: 9, v: 60, vul: '#fbd0bb' }], p: P(306, 105, 40, 0, { k: ROOD }), t: T(180, 110, 'condenseren', { m: 17 }) }], S);
const hokjes = (id, n, x, y, k) => rij(n, i => [id + i, ['blok', x + i * 34, y, { b: 32, h: 30, k, rond: 2 }]]);
film('wa-cop', 'Zeven blokjes warmte in huis, waarvan je er twee betaalt. De COP is 7 gedeeld door 2.', 205, {},
  ['Dit wil je hebben: 7 kWh warmte in huis. Elk blokje is 1 kWh.', { ...hokjes('w', 7, 78, 60, ROOD), t: T(180, 30, 'warmte in huis') }],
  ['Hier betaal je voor: 2 kWh elektrische energie. De andere 5 kWh komt gratis uit de lucht.', { ...hokjes('w', 7, 78, 60, ROOD), t: T(180, 30, 'warmte in huis'), ...hokjes('e', 2, 78, 120, GEEL), u: T(230, 125, 'elektrisch') }],
  ['Deel die twee: 7 : 2 = 3,5. Voor elke kWh die je betaalt, krijg je 3,5 kWh warmte.', { ...hokjes('w', 7, 78, 60, ROOD), t: T(180, 30, 'warmte in huis'), ...hokjes('e', 2, 78, 120, GEEL), u: T(230, 125, 'elektrisch'), c: T(180, 180, 'COP = 7 : 2 = 3,5', { m: 20 }) }], S);
const pijp = { b: ['blok', 180, 90, { b: 330, h: 64, k: IJS, rond: 0 }], s: L(110, 44, 0, 92, { d: 3, k: ROOD }) };
film('wa-debiet', 'In 1 seconde schuift een cilinder water langs de streep. Het volume daarvan is de doorsnede keer de snelheid.', 205, pijp,
  ['Water stroomt door een buis. Let op de rode streep.', { p: P(30, 90, 50, 0, { k: INKT }) }],
  ['Na 1 seconde is dit stuk water langs de streep geschoven. Het is 3 m lang.', { c: ['blok', 200, 90, { b: 180, h: 62, k: BLAUW, rond: 0 }], l: P(112, 150, 176, 0, { k: INKT }), t: T(200, 176, '3 m in 1 s', { m: 18 }) }],
  ['Volume is grondvlak keer lengte: 0,002 · 3 = 0,006 m³. Dat is 6 liter per seconde.', { c: ['blok', 200, 90, { b: 180, h: 62, k: BLAUW, rond: 0 }], t: T(200, 176, 'Q = A · v = 6 L/s', { m: 20 }) }], S);
const auto = (x, y) => ['blok', x, y, { b: 26, h: 14, k: VAK, rond: 4 }];
const weg = { w: ['pad', 180, 90, { d: 'M-170 -34H-10L20 -14H170V14H20L-10 34H-170Z', k: '#d8dee8' }] };
film('wa-smal', 'Auto’s van twee banen moeten samen over één baan. Daar moeten ze sneller rijden, net als water in een smalle buis.', 190, weg,
  ['Twee banen met auto’s komen samen op één baan.', { ...rij(8, i => ['a' + i, auto(30 + Math.floor(i / 2) * 38, i % 2 ? 107 : 73)]) }],
  ['Per minuut moeten er evenveel auto’s door. Op de ene baan rijden ze sneller, met meer ruimte ertussen.', { ...rij(4, i => ['a' + i, auto(68 + Math.floor(i / 2) * 38, i % 2 ? 107 : 73)]), ...rij(4, i => ['b' + i, auto(190 + i * 40, 90)]), p: P(60, 145, 40, 0, { k: INKT }), q: P(210, 145, 100, 0, { k: INKT }) }],
  ['Water doet dat ook. In het smalle stuk van een buis stroomt het sneller. Het debiet blijft gelijk.', { w: ['pad', 180, 90, { d: 'M-170 -34H-10L20 -14H170V14H20L-10 34H-170Z', k: IJS }], p: P(60, 90, 40, 0, { k: BLAUW }), q: P(210, 90, 100, 0, { k: BLAUW }), t: T(180, 160, 'evenveel liter per seconde', { m: 17 }) }], S);
