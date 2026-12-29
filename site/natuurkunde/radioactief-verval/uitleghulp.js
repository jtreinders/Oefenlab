/* Hulpteksten bij Uitleg van Radioactief verval (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in STAPPEN in inhoud.js;
   welke je ziet hangt af van het niveau. De voorbeelden zijn eigen kernen en getallen, niet die uit Oefenen. Animaties: ../hulpbouw.js. */
import { film, beeld, rij, klok, f, klem, letter, INKT, VAK, BLAUW, GRIJS, GEEL, WIT, BRUIN } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, k) => ['pijl', x, y, { dx, dy, ...(k ? { k } : {}) }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const ruis = i => ((Math.sin(i * 91.7 + 3.1) * 43758.5) % 1 + 1) % 1;
const alfa = (x, y, r = {}) => ['kern', x, y, { p: 2, n: 2, ...r }], bol = (x, y, t, k, r = 15) => ['bol', x, y, { r, k, t }];

film('rv-wiebel', 'Een onrustige atoomkern trilt en schiet dan een klein stukje weg. Daarna is hij rustig.', 186, {},
  ['Deze kern is te zwaar. Hij is niet stabiel, net als een te hoge toren van blokken.', { k: ['kern', 120, 84, { p: 14, n: 18, r: 9, tril2: 1 }] }],
  ['Op een moment schiet hij vanzelf een stukje weg. Dat stukje is straling.', { k: ['kern', 120, 84, { p: 12, n: 16, r: 9 }], a: alfa(300, 60, { r: 9 }), p: P(190, 72, 70, -8), t: T(300, 100, 'straling') }],
  ['Wat overblijft, is een andere kern. Is die ook niet stabiel, dan gebeurt het later nog een keer.', { k: ['kern', 120, 84, { p: 12, n: 16, r: 9 }], t: T(120, 178, 'een nieuwe kern') }]);
film('rv-isotoop', 'Drie waterstofkernen. Ze hebben alle drie één proton, maar een ander aantal neutronen.', 170, { a: ['kern', 60, 74, { p: 1, n: 0, r: 15 }], ta: T(60, 130, 'waterstof-1') },
  ['Waterstof is het kleinste atoom. De kern heeft 1 proton en geen neutron.', {}],
  ['Er bestaat ook waterstof met 1 neutron erbij. Het blijft waterstof, want er is nog steeds 1 proton.', { b: ['kern', 180, 74, { p: 1, n: 1, r: 15 }], tb: T(180, 130, 'waterstof-2') }],
  ['En er is waterstof met 2 neutronen. Alleen het gewicht verandert, niet de naam.', { b: ['kern', 180, 74, { p: 1, n: 1, r: 15 }], tb: T(180, 130, 'waterstof-2'), c: ['kern', 300, 74, { p: 1, n: 2, r: 15 }], tc: T(300, 130, 'waterstof-3') }]);
const k0 = ['kern', 56, 100, { p: 9, n: 12, r: 8, tril2: 1 }];
film('rv-drie', 'Drie soorten straling uit een kern: een zwaar stukje, een licht elektron en een golf.', 200, { k: k0 },
  ['Alfa is een zwaar brokje: 2 protonen en 2 neutronen. Denk aan een bowlingbal.', { a: alfa(200, 40, { r: 11 }), pa: P(110, 78, 62, -24), ta: T(236, 45, 'α: zwaar', { a: 'start' }) }],
  ['Bèta is één elektron. Dat is duizenden keren lichter, maar heel snel. Denk aan een pingpongbal.', { a: alfa(200, 40, { r: 11 }), ta: T(236, 45, 'α: zwaar', { a: 'start' }), b: bol(200, 100, '−', BLAUW, 8), pb: P(112, 100, 72, 0), tb: T(236, 105, 'β: licht', { a: 'start' }) }],
  ['Gamma is geen deeltje met gewicht, maar een golf, net als licht. Je ogen zien het niet.', { a: alfa(200, 40, { r: 11 }), ta: T(236, 45, 'α: zwaar', { a: 'start' }), b: bol(200, 100, '−', BLAUW, 8), tb: T(236, 105, 'β: licht', { a: 'start' }), g: ['golf', 104, 124, { l: 124, a: 7, w: 18, v: 60, draai: 16 }], tg: T(236, 168, 'γ: golf', { a: 'start' }) }]);
const bomen = rij(24, i => ['b' + i, ['bol', 96 + (i % 8) * 34 + (Math.floor(i / 8) % 2) * 14, 40 + Math.floor(i / 8) * 54 + 10 * (ruis(i) - .5), { r: 8, k: '#cfd8e6' }]]);
film('rv-menigte', 'Alfa, bèta en gamma gaan door een stof vol atomen. Alfa stopt vooraan, bèta verderop, gamma gaat er bijna altijd door.', 190, bomen,
  ['De grijze bollen zijn atomen in een stof. Alfa is groot en heeft veel lading. Hij stoot bijna meteen overal tegenaan.', { a: alfa(118, 24, { r: 8 }), s: ['straal', 0, 0, { p: [[10, 24], [100, 24]], punt: 0 }], t: T(20, 14, 'α', { m: 17 }) }],
  ['Bèta is veel kleiner. Hij komt verder, maar botst onderweg toch af en toe.', { a: alfa(118, 24, { r: 8 }), t: T(20, 14, 'α', { m: 17 }), b: bol(250, 74, '−', BLAUW, 8), s2: ['straal', 0, 0, { p: [[10, 74], [120, 72], [170, 80], [240, 74]], k: '#195baf', punt: 0 }], t2: T(20, 66, 'β', { m: 17 }) }],
  ['Gamma gaat meestal tussen alles door. Alleen in een dikke laag zware stof raakt een deel iets.', { a: alfa(118, 24, { r: 8 }), t: T(20, 14, 'α', { m: 17 }), b: bol(250, 74, '−', BLAUW, 8), t2: T(20, 66, 'β', { m: 17 }), g: ['golf', 10, 122, { l: 340, a: 7, w: 20, v: 80 }], t3: T(20, 112, 'γ', { m: 17 }) }]);
const taart = r => { const h = r.deel * 359.9, a = (h - 90) * Math.PI / 180; return `<circle r="62" fill="#fff" stroke="#b9c3d3" stroke-width="2"/>${r.deel > .999 ? `<circle r="58" fill="${VAK}" ${R}/>` : `<path d="M0 0V-58A58 58 0 ${h > 180 ? 1 : 0} 1 ${f(58 * Math.cos(a))} ${f(58 * Math.sin(a))}z" fill="${VAK}" ${R}/>`}<circle r="5" fill="#b3261e"/>`; };
const E = { soorten: { taart } }, tijd = (n, t) => ({ a: T(256, 70, `${n} × de halveringstijd`), b: T(256, 104, t, { m: 22 }) });
film('rv-taart', 'Van een taart eet je steeds de helft op van wat er nog ligt. Er blijft altijd iets over.', 170, {},
  ['Een hele taart. Elk uur eet je de helft op van wat er nog ligt.', { t: ['taart', 90, 84, { deel: 1 }] }],
  ['Na 1 uur ligt er nog de helft.', { t: ['taart', 90, 84, { deel: .5 }], ...tijd(1, '1/2 over') }],
  ['Na 2 uur is niet alles op! De helft van de helft is een kwart.', { t: ['taart', 90, 84, { deel: .25 }], ...tijd(2, '1/4 over') }],
  ['Na 3 uur ligt er nog een achtste. Je halveert steeds wat er over is.', { t: ['taart', 90, 84, { deel: .125 }], ...tijd(3, '1/8 over') }], E);
/* 32 munten; ronde n: welke er nog liggen. Eerlijk verdeeld over het vel, met vaste volgorde. */
const volg = rij(32, i => [i, ruis(i + 5)]), rang = Object.entries(volg).sort((a, b) => a[1] - b[1]).map(([i]) => +i), over = n => new Set(rang.slice(0, n));
const munt = n => { const O = over(n); return rij(32, i => ['m' + i, ['bol', 26 + (i % 8) * 28, 34 + Math.floor(i / 8) * 34, { r: 11, k: O.has(i) ? GEEL : WIT, t: O.has(i) ? '?' : '' }]]); };
film('rv-munten', 'Je gooit met 32 munten en haalt elke keer alle munten met kop weg. Er blijft steeds ongeveer de helft over.', 170, {},
  ['Leg 32 munten neer. Gooi ze allemaal op. Elke munt met kop haal je weg.', { ...munt(32), t: T(300, 84, '32 munten') }],
  ['Wélke munt kop wordt, weet je niet. Maar je weet wel dat er ongeveer 16 overblijven.', { ...munt(16), t: T(300, 84, '16 munten') }],
  ['Gooi de rest weer op. Nu blijven er ongeveer 8 over.', { ...munt(8), t: T(300, 84, '8 munten') }],
  ['En daarna ongeveer 4. Met echte kernen klopt het nog veel beter, want dat zijn er miljarden.', { ...munt(4), t: T(300, 84, '4 munten') }]);
/* Pan met popcorn: n korrels, plop = plofjes per seconde. */
const pan = r => { const uit = []; for (let i = 0; i < Math.round(r.n); i++) uit.push(`<circle cx="${f(-44 + (i % 11) * 8.8)}" cy="${f(-6 - Math.floor(i / 11) * 8)}" r="4" fill="#c98500" ${R}/>`); const v = 1.1, n = Math.round(r.plop * v); for (let i = 0; i < n; i++) { const u = ((klok.s + i * v / n) % v) / v, k = Math.floor((klok.s + i * v / n) / v), x = -36 + 72 * ruis(i * 7 + k * 3), hh = 50 + 34 * ruis(i + k * 11); uit.push(`<path d="M-6 0a5 5 0 0 1 4 -7a5 5 0 0 1 9 2a5 5 0 0 1 -2 9a6 6 0 0 1 -11 -4z" fill="#fff8e1" ${R} transform="translate(${f(x + 10 * u * (x > 0 ? 1 : -1))} ${f(-18 - hh * 4 * u * (1 - u))})"/>`); } return uit.join('') + `<path d="M-54 -30V0Q-54 6 -48 6H48Q54 6 54 0V-30" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M54 -22H88" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/>`; };
const EP = { soorten: { pan } };
film('rv-popcorn', 'Een pan popcorn. Eerst ploft er veel per seconde, later minder, want er zijn minder korrels.', 170, {},
  ['Elke plof is een kern die vervalt. Tel de ploffen in één seconde. Zijn het er 8, dan is de activiteit 8 Bq.', { p: ['pan', 110, 148, { n: 44, plop: 8 }], a: T(280, 90, '8 per seconde'), b: T(280, 116, '= 8 Bq', { m: 20 }) }],
  ['De helft van de korrels is op. Dan hoor je ook nog maar de helft van de ploffen: 4 Bq.', { p: ['pan', 110, 148, { n: 22, plop: 4 }], a: T(280, 90, '4 per seconde'), b: T(280, 116, '= 4 Bq', { m: 20 }) }],
  ['Weer de helft minder: 2 Bq. De pan wordt vanzelf stiller.', { p: ['pan', 110, 148, { n: 11, plop: 2 }], a: T(280, 90, '2 per seconde'), b: T(280, 116, '= 2 Bq', { m: 20 }) }], EP);
film('rv-pannen', 'Twee pannen met evenveel korrels. De hete pan ploft veel vaker, maar is ook eerder leeg.', 180, { a: T(84, 172, 'lange t½'), b: T(256, 172, 'korte t½') },
  ['Twee pannen met evenveel korrels. Links staat het vuur laag, rechts hoog.', { p: ['pan', 84, 142, { n: 33, plop: 0 }], q: ['pan', 256, 142, { n: 33, plop: 0 }] }],
  ['Rechts ploft het veel vaker. Evenveel kernen, maar een korte halveringstijd geeft een hoge activiteit.', { p: ['pan', 84, 142, { n: 33, plop: 2 }], q: ['pan', 256, 142, { n: 33, plop: 10 }] }],
  ['Even later is de rechterpan bijna leeg. Links gaat het nog lang rustig door.', { p: ['pan', 84, 142, { n: 30, plop: 2 }], q: ['pan', 256, 142, { n: 4, plop: 1 }] }], EP);
/** Eigen voorbeeld: curium-244 (Z = 96) wordt plutonium-240 (Z = 94). */
export const CM = { A: 244, Z: 96, A2: 240, Z2: 94 };
film('rv-alfa', 'Een curiumkern schiet 2 protonen en 2 neutronen weg. De tellers van massa en lading gaan omlaag.', 180, {},
  ['Dit is curium-244. Er zitten 244 deeltjes in de kern. Daarvan zijn er 96 een proton.', { k: ['kern', 90, 84, { p: 13, n: 17, r: 9, tril2: 1 }], a: T(270, 60, '244 deeltjes'), b: T(270, 92, '96 protonen') }],
  ['Er gaan 4 deeltjes weg: 2 protonen en 2 neutronen.', { k: ['kern', 90, 84, { p: 11, n: 15, r: 9 }], q: alfa(180, 140, { r: 9 }), p: P(130, 112, 28, 16), a: T(270, 60, '244 − 4 = 240'), b: T(270, 92, '96 − 2 = 94') }],
  ['Met 94 protonen heet de kern anders: plutonium-240. De naam hangt af van het aantal protonen.', { k: ['kern', 90, 84, { p: 11, n: 15, r: 9 }], q: alfa(330, 142, { r: 9 }), a: T(270, 60, 'plutonium-240', { m: 18 }), b: T(270, 92, '94 protonen') }]);
const buren = { b1: bol(64, 70, '+', VAK, 20), b2: bol(64, 110, 'n', GRIJS, 20), b3: bol(100, 50, 'n', GRIJS, 20), b4: bol(100, 130, '+', VAK, 20) };
film('rv-min', 'In de kern verandert één neutron in een proton. Tegelijk vliegt er een elektron weg.', 180, buren,
  ['Kijk naar één neutron in de kern. Een neutron heeft geen lading: 0.', { x1: bol(136, 90, 'n', GRIJS, 20), t: T(270, 60, 'lading 0', { m: 18 }) }],
  ['Het neutron wordt een proton. Dat heeft lading +1. Dan moet er ook −1 ontstaan: het elektron.', { x1: bol(136, 90, '+', VAK, 20), e: bol(216, 112, '−', BLAUW, 9), t: T(270, 60, '0 = +1 − 1', { m: 18 }) }],
  ['Het elektron schiet weg. In de kern zitten nog evenveel deeltjes, maar er is 1 proton bij.', { x1: bol(136, 90, '+', VAK, 20), e: bol(338, 140, '−', BLAUW, 9), t: T(270, 60, 'massagetal gelijk'), t2: T(270, 84, 'atoomnummer +1') }]);
film('rv-plus', 'In de kern verandert één proton in een neutron. Er vliegt een positron weg.', 180, buren,
  ['Nu andersom. Kijk naar één proton in de kern. Zijn lading is +1.', { x1: bol(136, 90, '+', VAK, 20), t: T(270, 60, 'lading +1', { m: 18 }) }],
  ['Het proton wordt een neutron, met lading 0. De +1 moet ergens heen: er ontstaat een positron.', { x1: bol(136, 90, 'n', GRIJS, 20), e: bol(216, 112, '+', GEEL, 9), t: T(270, 60, '+1 = 0 + 1', { m: 18 }) }],
  ['Het positron schiet weg. Er is nu 1 proton minder. Het aantal deeltjes in de kern bleef gelijk.', { x1: bol(136, 90, 'n', GRIJS, 20), e: bol(338, 140, '+', GEEL, 9), t: T(270, 60, 'massagetal gelijk'), t2: T(270, 84, 'atoomnummer −1') }]);
film('rv-trap', 'Een kern staat op een hoge tree en valt naar beneden. Daarbij komt een lichtgolf vrij. De kern zelf blijft hetzelfde.', 180, { h: ['lijn', 30, 74, { dx: 130, dy: 0, d: 4 }], l: ['lijn', 30, 160, { dx: 130, dy: 0, d: 4 }], th: T(166, 68, 'veel energie', { a: 'start' }), tl: T(166, 176, 'rustig', { a: 'start' }) },
  ['Na een verval staat de nieuwe kern nog ‘op een hoge tree’. Hij heeft energie over.', { k: ['kern', 90, 48, { p: 6, n: 7, r: 6, tril2: 1 }] }],
  ['Hij valt naar beneden. De energie die hij kwijtraakt, vliegt weg als gammastraling.', { k: ['kern', 90, 134, { p: 6, n: 7, r: 6 }], g: ['golf', 130, 118, { l: 210, a: 9, w: 24, v: 90 }], t: T(270, 100, 'γ', { m: 20 }) }],
  ['Tel de deeltjes na: er is er geen één weg. Daarom veranderen de getallen niet.', { k: ['kern', 90, 134, { p: 6, n: 7, r: 6 }], t2: T(250, 120, 'zelfde kern') }]);
film('rv-balans', 'Links en rechts van de pijl staan evenveel deeltjes en evenveel lading, zoals bij een weegschaal in evenwicht.', 200, { w: ['wip', 180, 120, { l: 150, scheef: 0 }] },
  ['Links ligt curium-244, met 96 protonen. Rechts nog niets.', { w: ['wip', 180, 120, { l: 150, scheef: -7 }], a: ['blok', 66, 112, { b: 90, h: 32, t: '244', k: VAK, m: 17 }], c: T(66, 190, 'lading 96') }],
  ['Er gaat een alfadeeltje weg: massagetal 4, lading 2. Dan blijft er 244 − 4 = 240 over.', { w: ['wip', 180, 120, { l: 150, scheef: 0 }], a: ['blok', 66, 100, { b: 90, h: 32, t: '244', k: VAK, m: 17 }], b: ['blok', 262, 100, { b: 74, h: 32, t: '240', k: VAK, m: 17 }], d: ['blok', 318, 100, { b: 34, h: 32, t: '4', k: BLAUW, m: 17 }], c: T(66, 190, 'lading 96') }],
  ['Doe hetzelfde met de lading: 96 − 2 = 94. Zoek 94 op in Binas: plutonium. Klaar.', { w: ['wip', 180, 120, { l: 150, scheef: 0 }], a: ['blok', 66, 100, { b: 90, h: 32, t: '244', k: VAK, m: 17 }], b: ['blok', 262, 100, { b: 74, h: 32, t: '240', k: VAK, m: 17 }], d: ['blok', 318, 100, { b: 34, h: 32, t: '4', k: BLAUW, m: 17 }], c: T(66, 190, 'lading 96'), e: T(284, 190, 'lading 94 + 2') }]);
const treden = rij(5, i => ['tr' + i, ['blok', 48 + i * 66, 100 + i * 14, { b: 66, h: 130 - i * 28, k: GRIJS, rond: 0 }]]);
film('rv-stenen', 'Een knikker rolt een trap af. Op sommige treden ligt hij lang stil. Onderaan blijft hij liggen.', 176, treden,
  ['Zie een vervalreeks als een trap. Bovenaan ligt een kern die niet stabiel is.', { b: bol(48, 24, '', VAK, 11) }],
  ['Hij springt een tree lager en is dan een andere kern. Soms ligt hij daar kort, soms heel lang.', { b: bol(114, 52, '', VAK, 11) }],
  ['Ook die kern is niet stabiel. Dus gaat het verder, tree voor tree.', { b: bol(246, 108, '', VAK, 11) }],
  ['Onderaan kan hij niet verder. Dat is de stabiele kern. Daar stopt de reeks.', { b: bol(312, 136, '', '#a7d7b5', 11) }]);
const zon = (n, licht) => ({ ...rij(n, i => ['z' + i, ['blok', 110 + i * 70, 84, { b: 12, h: 110, k: '#5b6472' }]]), ...rij(licht.length, i => ['s' + i, ['blok', (i ? 116 + (i - 1) * 70 : 20) + (i === licht.length - 1 ? (i ? 35 : 45) : (i ? 32 : 42)), 84, { b: i ? 56 : 80, h: licht[i], k: GEEL, rond: 0 }]]), ...rij(licht.length, i => ['w' + i, T(i ? 150 + (i - 1) * 70 : 62, 160, String(licht[i]))]) });
film('rv-brillen', 'Straling gaat door een rij platen. Elke plaat laat de helft door: 80, 40, 20, 10.', 172, {},
  ['Er komt 80 aan straling aan. Er staat nog niets in de weg.', zon(0, [80])],
  ['Eén plaat van precies één halveringsdikte laat de helft door: 40.', zon(1, [80, 40])],
  ['De tweede plaat halveert wat er nog is: 20. Hij haalt dus niet de rest weg.', zon(2, [80, 40, 20])],
  ['Na drie platen is er 10 over. Het wordt steeds minder, maar nooit precies nul.', zon(3, [80, 40, 20, 10])]);
/** Eigen voorbeeld dosis: 0,6 J in 2 kg of in 6 kg. */
export const DOSIS = { E: .6, klein: 2, groot: 6 };
film('rv-dosis', 'Dezelfde energie komt in een klein en in een groot stuk weefsel. In het kleine stuk is de dosis hoger.', 190, { a: ['blok', 80, 110, { b: 50, h: 50, k: VAK, t: '2 kg', m: 16 }], b: ['blok', 260, 98, { b: 88, h: 74, k: VAK, t: '6 kg', m: 16 }] },
  ['Links 2 kg weefsel, rechts 6 kg. In allebei blijft evenveel energie steken: 0,6 J.', { p: P(80, 40, 0, 34), q: P(260, 24, 0, 30), t: T(80, 30, '0,6 J'), u: T(260, 16, '0,6 J') }],
  ['Links is dat 0,6 : 2 = 0,3 J voor elke kilogram: 0,3 Gy. Rechts 0,6 : 6 = 0,1 Gy.', { c: T(80, 166, '0,3 Gy', { m: 19 }), d: T(260, 166, '0,1 Gy', { m: 19 }) }],
  ['Was het alfastraling? Dan telt elke gray 20 keer zo zwaar: 20 × 0,3 = 6 Sv.', { c: T(80, 166, '0,3 Gy', { m: 19 }), d: T(260, 166, '0,1 Gy', { m: 19 }), e: T(80, 186, '× 20 = 6 Sv', { m: 16, k: '#a83208' }) }]);
film('rv-kwijt', 'Een kern op een weegschaal tegenover de losse brokstukken. De stukken zijn samen een heel klein beetje lichter.', 190, {},
  ['Leg een kern op een weegschaal en houd hem in evenwicht.', { w: ['wip', 180, 130, { l: 140, scheef: 0 }], a: ['kern', 70, 94, { p: 10, n: 13, r: 7 }], b: ['blok', 290, 107, { b: 46, h: 38, k: GRIJS }] }],
  ['De kern vervalt. Er gaat geen deeltje verloren. Toch weegt alles samen iets minder.', { w: ['wip', 180, 130, { l: 140, scheef: 5 }], a: ['kern', 54, 82, { p: 8, n: 11, r: 7 }], d: alfa(100, 96), b: ['blok', 290, 117, { b: 46, h: 38, k: GRIJS }] }],
  ['Dat kleine beetje massa is energie geworden. Daarmee schieten de stukken weg.', { w: ['wip', 180, 130, { l: 140, scheef: 5 }], a: ['kern', 58, 66, { p: 8, n: 11, r: 7 }], d: alfa(166, 34), p: P(102, 60, 48, -18), b: ['blok', 290, 117, { b: 46, h: 38, k: GRIJS }], t: T(212, 40, 'E = Δm · c²', { a: 'start', m: 18 }) }]);
film('rv-verf', 'Iemand staat bij een felle lamp en loopt weg: het licht stopt. Iemand met verf op de hand neemt de verf mee.', 200, { g: ['lijn', 10, 176, { dx: 340, dy: 0, d: 3 }] },
  ['Bestraling lijkt op een lamp. Zolang je ernaast staat, valt er licht op je.', { l: ['lamp', 60, 110, { aan: 1, g: 1.3 }], p: ['persoon', 130, 176, { g: 1.2 }] }],
  ['Loop je weg, dan is het voorbij. Je geeft zelf geen licht.', { l: ['lamp', 60, 110, { aan: 1, g: 1.3 }], p: ['persoon', 310, 176, { g: 1.2, loop: 1 }], o: ['oordeel', 310, 60, { ja: 1 }] }],
  ['Besmetting lijkt op natte verf. Die zit óp je.', { p: ['persoon', 110, 176, { g: 1.2 }], ...rij(5, i => ['v' + i, ['bol', 100 + 5 * (i % 3) + i, 116 + i * 9, { r: 4, k: GEEL }]]) }],
  ['Loop je weg, dan gaat de verf mee. Pas als je je wast, ben je ervan af.', { p: ['persoon', 300, 176, { g: 1.2, loop: 1 }], ...rij(5, i => ['v' + i, ['bol', 290 + 5 * (i % 3) + i, 116 + i * 9, { r: 4, k: GEEL }]]), o: ['oordeel', 300, 60, { ja: 0 }] }]);
film('rv-kampvuur', 'Een persoon bij een kampvuur. Verder weg, korter blijven of een muur ertussen: dan word je minder warm.', 200, { g: ['lijn', 10, 176, { dx: 340, dy: 0, d: 3 }], v: ['vlam', 60, 174, { g: 1.7 }] },
  ['Zit je dicht bij een kampvuur, dan word je snel heet.', { p: ['persoon', 116, 176, { g: 1.2 }], h: ['thermo', 320, 150, { v: .95, h: 90 }] }],
  ['Afstand: ga verder weg. Op twee keer de afstand krijg je nog maar een kwart.', { p: ['persoon', 230, 176, { g: 1.2 }], h: ['thermo', 320, 150, { v: .3, h: 90 }], t: T(180, 40, 'afstand', { m: 18 }) }],
  ['Tijd: blijf er kort. Half zo lang is half zoveel.', { p: ['persoon', 116, 176, { g: 1.2, loop: 1 }], h: ['thermo', 320, 150, { v: .5, h: 90 }], t: T(180, 40, 'tijd', { m: 18 }) }],
  ['Afscherming: zet er iets dichts tussen.', { p: ['persoon', 160, 176, { g: 1.2 }], m: ['blok', 112, 132, { b: 18, h: 86, k: '#5b6472' }], h: ['thermo', 320, 150, { v: .15, h: 90 }], t: T(190, 40, 'afscherming', { m: 18 }) }]);
/** Eén jaar 2,8 mSv en één longfoto 0,04 mSv: 70 foto's. */
export const JAAR = { jaar: 2.8, foto: .04 };
film('rv-jaar', 'Zeventig vakjes. Samen zijn ze de straling van één jaar. Eén vakje is een longfoto.', 190, {},
  ['Dit vakje is de straling van één longfoto: ongeveer 0,04 mSv.', { a0: ['blok', 40, 24, { b: 20, h: 20, k: VAK }], t: T(70, 29, 'één longfoto', { a: 'start' }) }],
  ['In een jaar krijg je gemiddeld 2,8 mSv. Dat zijn 2,8 : 0,04 = 70 vakjes, dus ook van gewoon rondlopen.', { ...rij(70, i => ['a' + i, ['blok', 40 + (i % 10) * 23, 24 + Math.floor(i / 10) * 23, { b: 20, h: 20, k: i ? GEEL : VAK }]]), t: T(312, 90, '1 jaar', { m: 18 }), t2: T(312, 112, '2,8 mSv') }]);
const buik = ['blok', 120, 100, { b: 180, h: 130, k: '#f3d3b3', rond: 50 }];
film('rv-tent', 'Een stof in het lichaam. Gammastraling komt naar buiten en is te zien voor de camera. Bètastraling blijft vlak bij de bron.', 190, { b: buik, s: ['bol', 120, 100, { r: 9, k: '#c2410c' }] },
  ['Een lamp in een tent zie je van buiten. Zo moet het ook bij een scan: de straling moet eruit komen.', {}],
  ['Gammastraling gaat door het lichaam heen. De camera buiten vangt hem op.', { g: ['golf', 132, 100, { l: 158, a: 7, w: 20, v: 80 }], c: ['blok', 318, 100, { b: 44, h: 90, k: BLAUW }], tc: T(318, 164, 'camera') }],
  ['Bètastraling komt maar een paar millimeter ver. Alle energie blijft bij de zieke plek. Dat wil je bij een behandeling.', { ...rij(8, i => ['e' + i, ['bol', 120 + 24 * Math.cos(i * .785), 100 + 24 * Math.sin(i * .785), { r: 5, k: BLAUW }]]), t: T(290, 104, 'blijft binnen') }]);
const accu = r => `<rect x="-60" y="-30" width="120" height="60" rx="8" fill="#fff" stroke="${INKT}" stroke-width="3"/><rect x="60" y="-12" width="9" height="24" rx="2" fill="${INKT}"/><rect x="-55" y="-25" width="${f(110 * r.vol)}" height="50" rx="4" fill="${GEEL}" ${R}/>${letter(0, 6, r.t || '', 17)}${r.lader ? `<path d="M-60 0H-120" stroke="${INKT}" stroke-width="4"/><rect x="-140" y="-12" width="22" height="24" rx="4" fill="${VAK}" ${R}/>` : ''}`;
film('rv-accu', 'Een accu aan de lader blijft vol. Los van de lader loopt hij langzaam leeg. Aan de stand zie je hoelang hij los is.', 160, {},
  ['Zolang een dier leeft, eet het steeds nieuw koolstof-14. Het is een accu aan de lader: altijd vol.', { a: ['accu', 200, 70, { vol: 1, t: '100%', lader: 1 }], t: T(200, 134, 'leeft') }],
  ['Het dier gaat dood. De lader gaat eruit. Er komt niets meer bij.', { a: ['accu', 200, 70, { vol: 1, t: '100%' }], t: T(200, 134, '0 jaar') }],
  ['Na 5700 jaar is de helft over. Meet je 50%, dan weet je dus hoe oud het bot is.', { a: ['accu', 200, 70, { vol: .5, t: '50%' }], t: T(200, 134, '5700 jaar') }], { soorten: { accu } });
const platen = { p1: ['blok', 120, 20, { b: 170, h: 12, k: VAK }], p2: ['blok', 120, 150, { b: 170, h: 12, k: BLAUW }], tp: T(20, 26, '+', { m: 20 }), tm: T(20, 156, '−', { m: 20 }) };
film('rv-rook', 'Tussen twee platen lopen geladen deeltjes, zodat de meter uitslaat. Rook vangt ze weg en het alarm gaat.', 180, platen,
  ['Alfastraling slaat elektronen uit de lucht tussen twee platen. De geladen deeltjes lopen naar de platen: er loopt stroom.', { s: ['stroom', 0, 0, { p: [[80, 32], [80, 142]], n: 3, v: 45, draad: 0, k: BLAUW }], u: ['stroom', 0, 0, { p: [[150, 142], [150, 32]], n: 3, v: 45, draad: 0, k: VAK }], m: ['meter', 290, 90, { v: .7, t: 'stroom' }] }],
  ['Er komt rook binnen. De deeltjes blijven aan de rook plakken. De stroom zakt.', { r: ['deeltjes', 120, 86, { b: 160, h: 100, n: 26, r: 7, k: '#8a94a6', v: 12, rand: 0 }], m: ['meter', 290, 90, { v: .15, t: 'stroom' }] }],
  ['De elektronica merkt dat en zet het alarm aan.', { r: ['deeltjes', 120, 86, { b: 160, h: 100, n: 26, r: 7, k: '#8a94a6', v: 12, rand: 0 }], m: ['meter', 290, 70, { v: .15 }], t: T(290, 130, 'PIEP!', { m: 24, k: '#b3261e' }) }]);
/** Eigen voorbeeld GM-teller: 5 zonder bron, 30 met bron. */
export const GM = { achter: 5, met: 30 };
film('rv-tellen', 'Twee staven. Zonder bron telt de teller 5, met bron 30. Het verschil van 25 komt van de bron.', 200, { g: ['lijn', 20, 166, { dx: 320, dy: 0, d: 3 }] },
  ['Er ligt nog geen bron. Toch telt de teller er 5 per tien seconden. Dat is de achtergrond.', { a: ['staaf', 70, 166, { h: 22, b: 54, t: 'zonder bron', w: '5', k: GRIJS }] }],
  ['Leg de bron erbij: 30 tellen. Maar daar zit de achtergrond nog in.', { a: ['staaf', 70, 166, { h: 22, b: 54, t: 'zonder bron', w: '5', k: GRIJS }], b: ['staaf', 180, 166, { h: 132, b: 54, t: 'met bron', w: '30' }], c: ['staaf', 180, 166, { h: 22, b: 54, k: GRIJS }] }],
  ['Trek hem eraf: 30 − 5 = 25. Dat komt echt van de bron.', { a: ['staaf', 70, 166, { h: 22, b: 54, t: 'zonder bron', w: '5', k: GRIJS }], b: ['staaf', 180, 166, { h: 132, b: 54, t: 'met bron', w: '30' }], c: ['staaf', 180, 166, { h: 22, b: 54, k: GRIJS }], d: ['staaf', 290, 166, { h: 110, b: 54, t: 'van de bron', w: '25' }] }]);

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
const HALF = h('Veel mensen denken: na twee halveringstijden is alles weg. Dat klopt niet. Je halveert steeds <b>wat er nog over is</b>. Denk aan een taart.', 'rv-taart');
const POP = h('Activiteit zegt niet hoeveel kernen er <b>zijn</b>, maar hoeveel er elke seconde <b>vervallen</b>. Luister maar naar een pan popcorn. Elke plop is één kern die vervalt.', 'rv-popcorn');
const VER = h('Waarom komt alfa zo kort en gamma zo ver? Het gaat om <b>botsen</b>. Hoe groter en hoe meer lading, hoe vaker het deeltje ergens tegenaan stoot.', 'rv-menigte', 'Bij elke botsing raakt het deeltje energie kwijt. Is alles op, dan stopt het.');
export const HULP = {
  'rv-wat': { snap: h('Een kern bestaat uit losse deeltjes die elkaar vasthouden. Bij sommige kernen lukt dat niet goed. Zo’n kern kun je zien als een wiebelende toren.', 'rv-wiebel') },
  'rv-isotopen': { snap: h('Isotopen zijn net <b>tweelingen met een ander gewicht</b>. Ze heten hetzelfde, omdat ze evenveel protonen hebben. Kijk alleen naar de grijze bolletjes: de neutronen.', 'rv-isotoop'),
    voorkennis: [{ naar: '../../scheikunde/deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar bouw je zelf een kern van protonen en neutronen.' }] },
  'rv-soorten': { snap: h('Haal je de drie namen door elkaar? Onthoud dan de <b>grootte</b>. Van alfa naar gamma wordt het steeds lichter. Hoe kleiner iets is, hoe makkelijker het ergens doorheen komt.', 'rv-drie') },
  'rv-ver': { snap: VER },
  'rv-halveren': { snap: HALF },
  'rv-activiteit': { snap: POP },
  'rv-straling': { snap: h('Radioactief verval gaat vanzelf. Je kunt het niet aanzetten of stoppen, ook niet door te verhitten. De kern zelf is niet in evenwicht. Denk aan een bal boven op een heuvel.', 'rv-wiebel') },
  'rv-alfaverval': { snap: h('Je hoeft niets uit je hoofd te leren. Tel gewoon wat er <b>weggaat</b>: 2 protonen en 2 neutronen. Hier is een ander voorbeeld dan in de les.', 'rv-alfa') },
  'rv-betaverval': { snap: h('Hoe kan er een elektron uit een kern komen? Daar zitten toch geen elektronen in? Klopt. Het elektron <b>ontstaat</b> pas op het moment zelf. Daarvoor was het er nog niet.', 'rv-min') },
  'rv-betaplus': { snap: h('Bèta-plus is het spiegelbeeld van bèta-min. Kijk steeds naar de lading: die moet voor en na gelijk zijn.', 'rv-plus', 'Bij elektronvangst wordt een proton ook een neutron. Er schiet dan geen positron weg. De +1 valt weg tegen de −1 van het elektron.') },
  'rv-gammaverval': { snap: h('Bij gamma verandert de kern niet van naam. Hij raakt alleen <b>energie</b> kwijt. Vergelijk het met iets dat van een hoge tree valt. Er gaat geen deeltje met massa weg.', 'rv-trap') },
  'rv-vergelijking': { snap: h('Een vervalvergelijking is een weegschaal met twee controles. Eerst de bovenste getallen, dan de onderste. Links en rechts moet hetzelfde zijn. Wat je links ziet staan, moet je rechts terugvinden.', 'rv-balans') },
  'rv-reeks': { snap: h('Waarom stopt het niet na één keer? Omdat de nieuwe kern vaak óók niet stabiel is. Het gaat door tot er een kern komt die rustig blijft.', 'rv-stenen') },
  'rv-doordringend': { snap: VER },
  'rv-halfwaarde': { snap: h('Hoe kun je iets voorspellen als elke kern doet wat hij wil? Dat kan als je er <b>heel veel</b> hebt. Probeer het met munten. Eén munt kun je niet voorspellen, duizend munten wel.', 'rv-munten') },
  'rv-bq': { snap: POP },
  'rv-lambda': { snap: h('Twee bronnen met evenveel kernen kunnen heel verschillend zijn. Bij een korte halveringstijd vervallen er elke seconde veel meer. Die bron is dus actiever, maar hij is ook sneller op.', 'rv-pannen') },
  'rv-dikte': { snap: h('Twee platen houden niet alles tegen. Elke plaat halveert wat er nog <b>aankomt</b>. Het werkt net zo als bij de halveringstijd, maar dan met dikte.', 'rv-brillen') },
  'rv-dosisstap': { snap: h('Gray en sievert lijken op elkaar. <b>Gray</b> gaat over energie per kilogram. <b>Sievert</b> gaat over schade. Kijk eerst alleen naar de gray. Dezelfde energie kan namelijk veel of weinig kilogram raken.', 'rv-dosis') },
  'rv-massa': { snap: h('Hoe kan er massa verdwijnen als er geen deeltje weg is? Massa en energie zijn twee vormen van hetzelfde. Een kern die energie afgeeft, wordt een beetje lichter.', 'rv-kwijt') },
  'rv-besmet': { snap: h('Deze twee woorden worden vaak verwisseld. Vraag jezelf af: <b>gaat het mee als ik wegloop?</b> Zo ja, dan is het besmetting. Blijft het achter, dan was het alleen bestraling.', 'rv-verf') },
  'rv-bescherm': { snap: h('Je kent deze drie regels al van een kampvuur. Als het te heet wordt, doe je precies hetzelfde.', 'rv-kampvuur', 'Bij straling voel je alleen niets. Daarom draagt wie ermee werkt een metertje.') },
  'rv-rondom': { snap: h('Is een röntgenfoto gevaarlijk? Zet hem naast wat je toch al krijgt. Een millisievert (mSv) is een duizendste sievert. Je krijgt namelijk elke dag een beetje straling uit de grond, de lucht en de ruimte.', 'rv-jaar') },
  'rv-ziekenhuis': { snap: h('Voor <b>kijken</b> wil je straling die het lichaam uit komt. Voor <b>behandelen</b> wil je straling die binnen blijft. Vergelijk het met een lamp in een tent.', 'rv-tent') },
  'rv-ouderdom': { snap: h('Koolstof-14 werkt als een klok die pas gaat lopen na de dood. Je leest de tijd af aan wat er nog over is, net als bij een accu.', 'rv-accu') },
  'rv-rookmelder': { snap: h('Lucht geleidt normaal geen stroom. In een rookmelder wel, een heel klein beetje. Dat komt door de straling.', 'rv-rook', 'Er zijn ook rookmelders zonder radioactieve stof. Die werken met licht.') },
  'rv-gmteller': { snap: h('Een teller weet niet waar een deeltje vandaan komt. Hij telt alles op. Daarom meet je eerst <b>zonder</b> bron. Dat heet de achtergrondstraling. Die trek je er later weer af.', 'rv-tellen') },
  vervolg: [
    { naar: '../kernsplijting-kernfusie/index.html', tekst: 'Kernsplijting en kernfusie', waarom: 'Daar zie je hoe je energie haalt uit kernen.' },
    { naar: '../medische-beeldvorming/index.html', tekst: 'Medische beeldvorming', waarom: 'Voor havo en vwo: daar gebruik je straling om in het lichaam te kijken.' }
  ]
};
