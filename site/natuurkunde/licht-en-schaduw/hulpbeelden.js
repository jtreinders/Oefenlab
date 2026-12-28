/* Animaties onder de hulpknoppen van Licht en schaduw (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, klok, strooi, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, GROEN, f } from '../hulpbouw.js';
const DONKER = '#4a5268', LICHT = '#fff3b8';
const hand = () => `<path d="M-9 26V4L-16 -6l5 -5l6 7V-24h5v16v-20h5v20v-17h5v19v-12h5V6Q14 18 10 26z" fill="${HUID}" ${RAND}/>`;
const paraplu = () => `<path d="M-62 0Q-56 -52 0 -56Q56 -52 62 0Q46 -12 31 0Q16 -12 0 0Q-16 -12 -31 0Q-46 -12 -62 0z" fill="${VAK}" ${RAND}/><path d="M0 -6V60" stroke="${INKT}" stroke-width="4"/>`;
const regen = () => Array.from({ length: 34 }, (_, i) => { const x = 14 + i * 10, y = (klok.s * 90 + i * 53) % 170, droog = x > 116 && x < 244; return droog && y > 40 ? '' : `<path d="M${x} ${f(y)}v10" stroke="#2b6cb0" stroke-width="2.5"/>`; }).join('');
const mier = () => `<ellipse cx="-9" rx="7" ry="5" fill="${INKT}"/><ellipse rx="4" ry="3.5" fill="${INKT}"/><circle cx="8" r="4.5" fill="${INKT}"/><path d="M-3 0l-5 9M0 0v10M3 0l5 9M10 -3l5 -7" stroke="${INKT}" stroke-width="1.6"/>`;
const vlag = r => `<g transform="scale(${r.om ? -1 : 1} 1)"><path d="M0 0V-60" stroke="${INKT}" stroke-width="4"/><path d="M0 -60L34 -48L0 -36z" fill="${VAK}" ${RAND}/></g>`;
const zonrand = r => `<circle r="30" fill="${GEEL}" ${RAND}/>${r.d === undefined ? '' : `<circle cx="${f(r.d)}" r="30" fill="${DONKER}" ${RAND}/>`}`;
const S = { soorten: { hand, paraplu, regen, mier, vlag, zonrand } };
const lampje = (x, y, aan = 1) => ['lamp', x, y, { aan }], str = (x, y, dx, dy) => ['lijn', x, y, { dx, dy, d: 2.5, k: '#b87700' }];

film('ls-kamer', 'In een donkere kamer komt geen licht in je oog. Met een lamp aan wel. Je oog zendt zelf niets uit.', 200, {},
  ['Het licht gaat uit. Je ogen zijn open en doen het nog. Toch zie je niets.', { k: ['blok', 180, 100, { b: 350, h: 190, k: DONKER, rond: 4 }], l: lampje(70, 40, 0), b: ['bol', 130, 150, { r: 18, k: '#5d667f' }], o: ['oog', 300, 100, { g: 1.6 }] }],
  ['Doe de lamp aan. Licht valt op de bal. De bal kaatst het alle kanten op.', { k: ['blok', 180, 100, { b: 350, h: 190, k: LICHT, rond: 4 }], l: lampje(70, 40), b: ['bol', 130, 150, { r: 18, k: VAK }], o: ['oog', 300, 100, { g: 1.6 }], p: P(80, 58, 36, 68, { k: '#b87700' }) }],
  ['Een deel komt in je oog. Nu zie je de bal. Je oog vangt licht op, net als een camera.', { k: ['blok', 180, 100, { b: 350, h: 190, k: LICHT, rond: 4 }], l: lampje(70, 40), b: ['bol', 130, 150, { r: 18, k: VAK }], o: ['oog', 300, 100, { g: 1.6 }], p: P(80, 58, 36, 68, { k: '#b87700' }), q: P(152, 144, 112, -36, { k: '#b87700' }) }], S);
film('ls-paraplu', 'Regen valt recht naar beneden. Onder een paraplu blijft het droog, zoals het in een schaduw donker blijft.', 215, { g: L(10, 200, 340, 0) },
  ['De regen valt recht naar beneden. Onder de paraplu blijft het droog.', { r: ['regen', 0, 20, {}], p: ['paraplu', 180, 84, {}], m: ['persoon', 180, 200, { g: 1.4, k: BLAUW }] }],
  ['Licht gaat ook rechtdoor. Houd er iets voor en daaronder komt minder licht.', { ...rij(17, i => ['s' + i, str(20 + i * 20, 10, 0, i > 4 && i < 12 ? 62 : 188)]), b: ['blok', 180, 78, { b: 130, h: 12, k: VAK }] }],
  ['Die plek heet een schaduw. Het is geen ding, maar een plek waar licht ontbreekt.', { ...rij(17, i => ['s' + i, str(20 + i * 20, 10, 0, i > 4 && i < 12 ? 62 : 188)]), b: ['blok', 180, 78, { b: 130, h: 12, k: VAK }], z: ['blok', 180, 194, { b: 140, h: 12, k: DONKER, rond: 0 }], t: T(180, 146, 'hier komt geen licht') }], S);
const schaduw = (x, h) => { const s = 26 * 280 / (x - 40); return { l: lampje(40, 100), m: ['blok', 326, 100, { b: 12, h: 180, k: LICHT, rond: 0 }], z: ['blok', 326, 100, { b: 12, h: Math.min(180, 2 * s), k: DONKER, rond: 0 }], h: ['hand', x, 100, {}], a: str(40, 100, 280, -Math.min(90, s)), b: str(40, 100, 280, Math.min(90, s)) }; };
film('ls-hand', 'Een hand vlak voor een lampje geeft een enorme schaduw. Vlak bij de muur is de schaduw zo groot als de hand.', 205, {},
  ['Houd je hand vlak voor het lampje. De hele muur wordt donker.', schaduw(120)],
  ['Schuif je hand naar het midden. De schaduw wordt kleiner.', schaduw(200)],
  ['Vlak bij de muur is de schaduw bijna zo groot als je hand. Je hand is niet veranderd, alleen de plek.', schaduw(300)], S);
const drieh = n => ({ d: ['pad', 40, 170, { d: `M0 0H${90 * n}V${-45 * n}z`, k: LICHT }], ...rij(n, i => ['h' + i, L(40 + 90 * (i + 1), 170, 0, -45 * (i + 1), { d: 4, k: VAK })]), ...rij(n, i => ['t' + i, T(40 + 90 * (i + 1) + 8, 170 - 22 * (i + 1), i + 1 + '×', { a: 'start', m: 17 })]) });
film('ls-driehoek', 'De stralen vormen een driehoek. Twee keer zo ver is hij twee keer zo hoog, drie keer zo ver drie keer.', 195, {},
  ['De stralen lopen uit elkaar, als de zijkanten van een driehoek.', drieh(1)],
  ['Twee keer zo ver van de punt: de driehoek is twee keer zo hoog.', drieh(2)],
  ['Drie keer zo ver: drie keer zo hoog. Zo groeit een schaduw ook.', drieh(3)], S);
/* Twee lampen (x 30, y 80 en 140), voorwerp op x 180 van y 84 tot 136, scherm op x 336. Met gelijkvormige driehoeken: kernschaduw y 88-132, halfschaduw y 26-194. */
const sch = { a: ['lamp', 30, 80, { g: .8 }], b: ['lamp', 30, 140, { g: .8 }], v: ['blok', 180, 110, { b: 10, h: 52, k: VAK, rond: 1 }], s: ['blok', 336, 110, { b: 10, h: 210, k: LICHT, rond: 0 }], h1: ['blok', 336, 57, { b: 10, h: 62, k: '#a6abb8', rond: 0 }], h2: ['blok', 336, 163, { b: 10, h: 62, k: '#a6abb8', rond: 0 }], k: ['blok', 336, 110, { b: 10, h: 44, k: DONKER, rond: 0 }] };
film('ls-mier', 'Een mier op het scherm kijkt naar twee lampen. Ze ziet er twee, een of geen.', 222, sch,
  ['Je bent een mier helemaal bovenaan het scherm. Je ziet allebei de lampen: vol licht.', { m: ['mier', 318, 12, {}], p: str(306, 14, -262, 66), q: str(306, 16, -262, 122) }],
  ['Loop naar beneden. Het voorwerp zit voor de onderste lamp. Je ziet er één: halfschaduw.', { m: ['mier', 318, 56, {}], p: str(306, 57, -262, 23), q: str(306, 59, -121, 37) }],
  ['In het midden zie je geen enkele lamp meer: kernschaduw.', { m: ['mier', 318, 110, {}], p: str(306, 108, -121, -14), q: str(306, 112, -121, 14) }], S);
const eclips = { z: ['zon', 36, 100, { r: 26 }], m: ['bol', 210, 100, { r: 14, k: GRIJS }], h: ['pad', 0, 0, { d: 'M210 86L292 70V130L210 114z', k: '#c9ced9', r: 'none' }], k: ['pad', 0, 0, { d: 'M210 86L290 97V103L210 114z', k: DONKER, r: 'none' }], a: ['bol', 310, 100, { r: 34, k: BLAUW }] };
film('ls-eclips', 'De maan staat tussen zon en aarde. In de kernschaduw is de zon helemaal weg, in de halfschaduw een deel.', 215, {},
  ['De maan staat tussen de zon en de aarde. Zijn schaduw valt op de aarde. (Niet op schaal.)', eclips],
  ['Sta je in de kernschaduw (donker), dan is de hele zon weg.', { ...eclips, s: ['bol', 276, 100, { r: 5, k: VAK }], o: ['zonrand', 130, 180, { d: 0 }], t: T(170, 186, 'dit zie je', { a: 'start' }) }],
  ['Sta je in de halfschaduw (lichtgrijs), dan zie je nog een stuk van de zon. Kijk alleen met een eclipsbril.', { ...eclips, s: ['bol', 286, 76, { r: 5, k: VAK }], o: ['zonrand', 130, 180, { d: 22 }], t: T(190, 186, 'dit zie je', { a: 'start' }) }], S);
const sp = { s: L(180, 20, 0, 175, { d: 5, k: '#6b7a99' }), v: ['vlag', 60, 90, {}], o: ['oog', 78, 190, { g: 1.2, spiegel: 1 }] };
film('ls-vlag', 'Licht van een vlag kaatst in de spiegel naar je oog. Je hersenen trekken de straal recht door achter de spiegel.', 215, sp,
  ['Licht van de vlag gaat naar de spiegel en kaatst terug naar je oog.', { a: str(94, 46, 86, 71), b: P(180, 117, -80, 66, { k: '#b87700' }) }],
  ['Je hersenen weten niets van die bocht. Ze denken dat het licht rechtdoor kwam.', { a: str(94, 46, 86, 71), b: P(180, 117, -80, 66, { k: '#b87700' }), c: L(180, 117, 86, -71, { d: 2.5, streep: 1 }) }],
  ['Daarom zie je de vlag áchter de spiegel, even ver weg. Daar staat niets.', { a: str(94, 46, 86, 71), b: P(180, 117, -80, 66, { k: '#b87700' }), c: L(180, 117, 86, -71, { d: 2.5, streep: 1 }), w: ['vlag', 300, 90, { om: 1, o: .5 }] }], S);
const raam = (x, r) => { const y = Math.min(95, 40 * (330 - x) / (190 - x)); return { k: ['pad', 0, 0, { d: `M${x} 100L190 60L330 ${f(100 - y)}V${f(100 + y)}L190 140z`, k: LICHT, r: 'none' }], m1: L(190, 5, 0, 55, { d: 7 }), m2: L(190, 140, 0, 55, { d: 7 }), o: ['oog', x, 100, { g: 1.1, spiegel: 1 }], ...rij(5, i => ['b' + i, ['boom', 336, 34 + i * 40, { g: .55 }]]) }; };
film('ls-raam', 'Dicht bij een raam zie je veel van de straat. Verder weg zie je maar een klein stuk.', 215, {},
  ['Van boven gezien: jij staat ver van het raam. Je ziet een klein stuk van de straat.', raam(30)],
  ['Loop naar het raam toe. Je ziet steeds meer.', raam(90)],
  ['Vlak bij het raam zie je bijna de hele straat. Een spiegel werkt net als zo’n raam.', raam(140)], S);
