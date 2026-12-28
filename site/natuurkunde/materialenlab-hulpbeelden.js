/* Animaties onder de hulpknoppen van Materiaaleigenschappen (LABSTIJL.md §7a). De teksten staan in bronnen/stoffenlab/src/uitleghulp.js, de bouwstenen in hulpbouw.js.
   De uitrekking in ma-rek is op schaal; het aantal moleculen en de diepte van het kuiltje zijn voor het beeld gekozen. */
import { film, rij, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, f } from './hulpbouw.js';
const B = '#2b6cb0', { sin } = Math, reeks = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
const mol = (x, y, k = BLAUW) => ['bol', x, y, { r: 10, k, tril: 1 }];
/* Wateroppervlak met een kuiltje van diepte u in het midden; moleculen langs het oppervlak. */
const vel = r => { const y = x => r.u * Math.exp(-(((x - 180) / 50) ** 2)); return `<path d="M20 0${reeks(65, i => `L${20 + i * 5} ${f(y(20 + i * 5))}`)}V110H20z" fill="${BLAUW}" fill-opacity=".45"/>${reeks(17, i => `<circle cx="${20 + i * 20}" cy="${f(y(20 + i * 20) + 9 + sin(klok.s * 4 + i))}" r="8.5" fill="${BLAUW}" ${RAND}/>`)}<path d="M20 -30V110H340V-30" fill="none" stroke="${INKT}" stroke-width="3"/>`; };
const clip = r => `<g transform="rotate(${f(r.draai || 0)})"><path d="M-34 0H34" stroke="#5b6472" stroke-width="7" stroke-linecap="round"/><path d="M-30 -1H30" stroke="#d5dbe8" stroke-width="2"/></g>`;
/* Water in een buis, rand omhoog (u > 0) of omlaag (u < 0). */
const buis = r => `<path d="M-60 ${f(-r.u)}Q-46 0 0 0Q46 0 60 ${f(-r.u)}V90H-60z" fill="${r.k || BLAUW}"/><path d="M-60 -70V90H60V-70" fill="none" stroke="${INKT}" stroke-width="4"/>`;
/* Elastiek van l px, liggend, met streepjes die mee uitrekken. */
const elast = r => `<rect y="-7" width="${f(r.l)}" height="14" rx="4" fill="${VAK}" ${RAND}/>${reeks(+r.n, i => `<path d="M${f((i + 1) * r.l / (+r.n + 1))} -7v14" stroke="${INKT}" stroke-width="1.5"/>`)}`;
const druppels = r => reeks(r.n, i => { const u = (klok.s * .5 + i / r.n) % 1; return `<circle cx="${f(i * r.d + 5 * sin(u * 6 + i))}" cy="${f(-u * 40)}" r="4" fill="${BLAUW}" fill-opacity="${f(1 - u)}" stroke="${INKT}" stroke-width="1.2"/>`; });
/* Keten van watermoleculen die langzaam omhoog schuift. */
const keten = r => `<path d="M0 0V${-r.h}" stroke="${B}" stroke-width="2"/>${reeks(Math.floor(r.h / 20), i => `<circle cy="${f(-((i * 20 + klok.s * 14) % (Math.floor(r.h / 20) * 20)))}" r="6.5" fill="${BLAUW}" ${RAND}/>`)}`;
const X = { soorten: { vel, clip, buis, elast, druppels, keten } };
film('ma-paperclip', 'Een paperclip blijft plat op water liggen. De moleculen aan het oppervlak vormen een strak vel. Met afwasmiddel zinkt hij.', 210, {},
  ['Aan het oppervlak trekken de watermoleculen elkaar aan. Samen vormen ze een strak vel.', { v: ['vel', 0, 90, { u: 0 }], c: ['clip', 180, 30, {}] }],
  ['Leg de paperclip plat neer. Het vel krijgt een kuiltje, maar houdt.', { v: ['vel', 0, 90, { u: 16 }], c: ['clip', 180, 102, {}] }],
  ['Een druppel afwasmiddel maakt het vel zwak. De paperclip zinkt meteen.', { v: ['vel', 0, 90, { u: 0 }], c: ['clip', 180, 190, { draai: 8 }], d: ['pad', 270, 40, { d: 'M0 -16C10 -2 11 4 11 8A11 11 0 0 1 -11 8C-11 4 -10 -2 0 -16z', k: '#a7d7b5' }], t: T(270, 74, 'afwasmiddel', { m: 15 }) }], X);
film('ma-touwtrekken', 'Aan de rand trekken het glas en de rest van het water allebei. Wie wint, bepaalt of de rand omhoog of omlaag gaat.', 215, {},
  ['Een molecuul aan de rand. Het glas trekt aan de ene kant, het water aan de andere.', { g: ['blok', 60, 105, { b: 40, h: 180, k: GRIJS, rond: 0 }], m: mol(130, 105, VAK), ...rij(6, i => ['w' + i, mol(200 + (i % 3) * 34, 88 + Math.floor(i / 3) * 34)]), p: P(114, 105, -30, 0, { b: 6 }), q: P(146, 105, 34, 0, { b: 6, k: B }), t: T(60, 110, 'glas', { m: 16 }) }],
  ['Trekt de wand het hardst, dan kruipt de rand omhoog. Zo is het bij water in glas.', { b: ['buis', 180, 100, { u: 26 }], p: P(104, 110, 0, -50, { b: 6 }), q: P(256, 110, 0, -50, { b: 6 }), t: T(180, 24, 'wand wint', { m: 17 }) }],
  ['Trekken de eigen moleculen het hardst, dan trekt de vloeistof zich terug.', { c: ['buis', 180, 100, { u: -26, k: GRIJS }], p: P(104, 80, 0, 50, { b: 6 }), q: P(256, 80, 0, 50, { b: 6 }), t: T(180, 24, 'eigen moleculen winnen', { m: 17 }) }], X);
const stam = { s1: ['blok', 180, 136, { b: 46, h: 130, k: '#d8b98a', rond: 0 }], kr: ['bol', 180, 70, { r: 42, k: '#a7d7b5' }], g: L(0, 200, 360, 0) };
film('ma-boom', 'Water kruipt in dunne vaten nog geen meter omhoog. Verdamping in de bladeren trekt een lange draad water van de wortel naar het blad.', 215, stam,
  ['In zijn dunne vaten klimt het water vanzelf nog geen meter. De top is veel hoger.', { k: ['keten', 180, 196, { h: 21 }], a: P(236, 200, 0, -24, { k: B }), t: T(250, 194, '< 1 m', { a: 'start', m: 16 }), b: P(300, 200, 0, -172, { k: INKT }), u: T(310, 100, '30 m', { a: 'start', m: 16 }) }],
  ['In de bladeren verdampt water.', { d: ['druppels', 150, 48, { n: 4, d: 20 }] }],
  ['De moleculen houden elkaar vast. Wat verdampt, trekt het volgende omhoog. Eén lange draad, van wortel tot blad.', { d: ['druppels', 150, 48, { n: 4, d: 20 }], k2: ['keten', 180, 196, { h: 130 }], p: P(236, 170, 0, -90, { b: 6 }) }], X);
const nul = { w: L(24, 30, 0, 150, { d: 5 }) };
film('ma-rek', 'Twee elastieken worden allebei 10 centimeter langer. Voor het korte is dat de helft erbij, voor het lange bijna niets.', 210, nul,
  ['Twee elastieken: één van 20 cm en één van 200 cm.', { a: ['elast', 26, 70, { l: 29, n: '1' }], b: ['elast', 26, 140, { l: 290, n: '9' }], t: T(66, 58, '20 cm', { a: 'start', m: 16 }), u: T(180, 124, '200 cm', { m: 16 }) }],
  ['Allebei 10 cm langer.', { a: ['elast', 26, 70, { l: 43.5, n: '1' }], b: ['elast', 26, 140, { l: 304.5, n: '9' }], t: T(80, 58, '+ 10 cm', { a: 'start', m: 16 }), u: T(180, 124, '+ 10 cm', { m: 16 }) }],
  ['Het korte is flink uitgerekt: 10 / 20 = 0,50. Bij het lange merk je het amper: 10 / 200 = 0,050.', { a: ['elast', 26, 70, { l: 43.5, n: '1' }], b: ['elast', 26, 140, { l: 304.5, n: '9' }], t: T(80, 76, 'rek 0,50', { a: 'start', m: 18 }), u: T(180, 178, 'rek 0,050', { m: 18 }) }], X);
/* Raster van 1000 vakjes: 50 breed, 20 hoog; aan = aantal gekleurd. */
const vakjes = r => `<rect width="300" height="120" fill="${WIT}" ${RAND}/><path d="${reeks(49, i => `M${(i + 1) * 6} 0V120`)}${reeks(19, i => `M0 ${(i + 1) * 6}H300`)}" stroke="#c3cbdc" stroke-width=".7"/>${reeks(Math.round(r.aan), i => `<rect x="${Math.floor(i / 20) * 6}" y="${(i % 20) * 6}" width="6" height="6" fill="#c2410c" stroke="${INKT}" stroke-width=".5"/>`)}`;
film('ma-procent', 'In een vlak van duizend vakjes is 3 procent dertig vakjes en 0,3 procent maar drie vakjes.', 205, {},
  ['Dit zijn 1000 vakjes. Samen 100%.', { v: ['vakjes', 30, 20, { aan: 0 }], t: T(180, 176, '100% = 1', { m: 20 }) }],
  ['3% is 30 van de 1000 vakjes: 3 / 100 = 0,03.', { v: ['vakjes', 30, 20, { aan: 30 }], t: T(180, 176, '3% = 0,03', { m: 20 }) }],
  ['0,3% is tien keer zo weinig: 3 vakjes. 0,3 / 100 = 0,003.', { v: ['vakjes', 30, 20, { aan: 3 }], t: T(180, 176, '0,3% = 0,003', { m: 20 }) }], { soorten: { vakjes } });
const cirk = { c: ['bol', 90, 105, { r: 62, k: GRIJS }] };
film('ma-doorsnede', 'De doorsnede van een draad is een cirkel. Halveer de diameter, reken om naar meter en bereken dan pas de oppervlakte.', 215, {},
  ['Snijd een draad door. Je ziet een cirkel met diameter d = 4,0 mm.', { ...cirk, d: L(28, 105, 124, 0, { d: 3 }), t: T(90, 94, 'd = 4,0 mm', { m: 16 }) }],
  ['Halveer: r = 2,0 mm.', { ...cirk, d: L(90, 105, 62, 0, { d: 5 }), p: ['bol', 90, 105, { r: 4, k: INKT }], t2: T(260, 60, 'r = 2,0 mm', { m: 18 }) }],
  ['Reken eerst om naar meter: r = 2,0·10⁻³ m.', { ...cirk, d: L(90, 105, 62, 0, { d: 5 }), p: ['bol', 90, 105, { r: 4, k: INKT }], t2: T(260, 60, 'r = 2,0 mm', { m: 18 }), q: P(260, 72, 0, 26), t3: T(260, 122, '2,0·10⁻³ m', { m: 18 }) }],
  ['Nu pas kwadrateren en maal π: A = 1,3·10⁻⁵ m².', { c: ['bol', 90, 105, { r: 62, k: VAK }], t2: T(260, 60, '2,0·10⁻³ m', { m: 18 }), q: P(260, 72, 0, 26), t3: T(260, 122, 'A = π·r²', { m: 18 }), t4: T(260, 156, '1,3·10⁻⁵ m²', { m: 18 }) }], X);
const gew = r => `<rect x="-20" y="0" width="40" height="30" rx="3" fill="#5b6472" ${RAND}/>`;
const scherf = r => `<path d="M-6 0H6V${f(r.h - 6)}L1 ${f(r.h + 4)}L-2 ${f(r.h - 5)}L-6 ${f(r.h + 2)}z" fill="${r.k}" ${RAND}/>`;
const proef = (l1, l2) => ({ bal: L(30, 24, 300, 0, { d: 6 }), a: ['blok', 110, 27 + l1 / 2, { b: 12, h: l1, k: VAK }], ga: ['gew', 110, 27 + l1, {}], ta: T(110, 206, 'elastiek', { m: 16 }), tb: T(250, 206, 'glas', { m: 16 }), ...(l2 ? { b: ['blok', 250, 27 + l2 / 2, { b: 12, h: l2, k: BLAUW }], gb: ['gew', 250, 27 + l2, {}] } : {}) });
film('ma-stijf', 'Een elastiek rekt ver uit: niet stijf. Glas rekt bijna niet: wel stijf. Toch breekt glas plotseling.', 215, {},
  ['Een elastiek en een glasstaafje, even lang.', { ...proef(60, 60) }],
  ['Hang er evenveel aan. Het elastiek rekt ver uit: kleine E, niet stijf. Glas rekt bijna niet: grote E, stijf.', { ...proef(118, 61) }],
  ['Hang er meer aan en het glas breekt plotseling. Stijf is dus niet hetzelfde als sterk.', { ...proef(126, 0), s1: ['scherf', 250, 27, { h: 30, k: BLAUW }], gb: ['gew', 250, 156, {}] }], { soorten: { gew, scherf } });
film('ma-driehoek', 'Drie is twaalf gedeeld door vier. Vier is twaalf gedeeld door drie. Zo wisselen E en ε ook van plaats, σ blijft boven.', 215, {},
  ['Probeer het met makkelijke getallen: 3 = 12 / 4.', { a: T(80, 110, '3', { m: 28 }), is: T(110, 110, '=', { m: 28 }), n: T(180, 88, '12', { m: 28 }), l: L(150, 100, 60, 0), o2: T(180, 130, '4', { m: 28 }) }],
  ['De 3 en de 4 wisselen van plaats. De 12 blijft boven: 4 = 12 / 3.', { a: T(180, 130, '3', { m: 28 }), is: T(110, 110, '=', { m: 28 }), n: T(180, 88, '12', { m: 28 }), l: L(150, 100, 60, 0), o2: T(80, 110, '4', { m: 28 }) }],
  ['Nu met letters: E = σ / ε.', { E: T(80, 110, 'E', { m: 30 }), is: T(110, 110, '=', { m: 28 }), n2: T(180, 88, 'σ', { m: 30 }), l: L(150, 100, 60, 0), e: T(180, 132, 'ε', { m: 30 }) }],
  ['E en ε wisselen, σ blijft boven: ε = σ / E.', { E: T(180, 132, 'E', { m: 30 }), is: T(110, 110, '=', { m: 28 }), n2: T(180, 88, 'σ', { m: 30 }), l: L(150, 100, 60, 0), e: T(80, 110, 'ε', { m: 30 }) }], X);
