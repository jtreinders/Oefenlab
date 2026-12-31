/* Animaties onder de hulpknoppen van Energie en vermogen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, klok, strooi, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, f } from '../hulpbouw.js';
const ROOD = '#c2410c';
const pot = r => `<g transform="rotate(${f(r.h || 0)})"><path d="M-38 30q-14 -56 38 -58q52 2 38 58zM34 -4l30 -22l6 8l-32 34z" fill="${WIT}" ${RAND}/><path d="M-38 -8q-30 0 -22 24q6 10 24 6" fill="none" stroke="${INKT}" stroke-width="5"/><path d="M-12 -28q12 -14 24 0z" fill="${VAK}" ${RAND}/></g>`;
const tv = r => `<path d="M-50 -66H50V0H-50z" fill="#33405e" ${RAND}/><path d="M-42 -58H42V-8H-42z" fill="${r.aan ? BLAUW : '#56617c'}"/><path d="M-22 0L-28 14H28L22 0z" fill="${GRIJS}" ${RAND}/>`;
const kachel = () => `<path d="M-42 -62H42V6H-42z" fill="${WIT}" ${RAND}/>${[-46, -32, -18].map(y => `<path d="M-32 ${y}h64" stroke="${ROOD}" stroke-width="6" stroke-linecap="round"/>`).join('')}<path d="M-34 6v8M34 6v8" ${RAND}/>`;
const molen = r => { const h = klok.s * r.v * 40; return `<path d="M-5 0L5 0L9 104H-9z" fill="${WIT}" ${RAND}/><g transform="rotate(${f(h % 360)})">${[0, 120, 240].map(a => `<path d="M0 -4L7 -20L2 -66L-4 -20z" transform="rotate(${a})" fill="${WIT}" ${RAND}/>`).join('')}</g><circle r="6" fill="${GRIJS}" ${RAND}/>`; };
const doel = () => `<circle r="50" fill="${WIT}" ${RAND}/><circle r="33" fill="${BLAUW}" ${RAND}/><circle r="15" fill="${VAK}" ${RAND}/>`;
const S = { soorten: { pot, tv, kachel, molen, doel } };
const vakjes = (id, n, x, y, k, per = 5, d = 24) => rij(n, i => [id + i, ['blok', x + (i % per) * d, y + Math.floor(i / per) * d, { b: d - 4, h: d - 4, k, rond: 3 }]]);

film('ev-morsen', 'Thee schenken en morsen. De gemorste thee is er nog, maar zit niet in je kopje.', 210, { l: L(20, 190, 320, 0), k: ['bak', 200, 190, { b: 80, h: 60, peil: 0 }] },
  ['Je schenkt thee in een kopje.', { p: ['pot', 90, 70, { h: 0 }] }],
  ['Een deel gaat ernaast.', { p: ['pot', 116, 70, { h: 30 }], k: ['bak', 200, 190, { b: 80, h: 60, peil: 34, k: '#d9a35f' }], w: ['pad', 0, 0, { d: 'M176 86Q196 110 192 150M180 88Q250 100 268 186', b: 5, r: '#d9a35f' }] }],
  ['De gemorste thee is niet weg. Je hebt er alleen niets aan. Zo is het ook met ‘verloren’ energie.', { p: ['pot', 90, 70, { h: 0 }], k: ['bak', 200, 190, { b: 80, h: 60, peil: 34, k: '#d9a35f' }], w: ['pad', 290, 188, { d: 'M-34 0q10 -12 34 -10q30 -2 36 10z', k: '#d9a35f' }], a: T(200, 118, 'nuttig', { m: 17 }), b: T(294, 160, 'niet nuttig', { m: 17 }) }], S);
film('ev-kacheltje', 'Een televisie van 100 watt en een kacheltje van 100 watt warmen een kamer bijna even goed op.', 210, { v: L(20, 190, 320, 0) },
  ['Links een televisie van 100 W, rechts een kacheltje van 100 W.', { a: ['tv', 90, 176, { aan: 1 }], b: ['kachel', 270, 176, {}], ta: T(90, 90, '100 W', { m: 18 }), tb: T(270, 90, '100 W', { m: 18 }) }],
  ['De televisie geeft ook licht en geluid. De muren en je kleren nemen dat op. Dan wordt het warmte.', { a: ['tv', 90, 176, { aan: 1 }], b: ['kachel', 270, 176, {}], ...rij(4, i => ['p' + i, P(60 + i * 20, 100, (i - 1.5) * 14, -36)]), ...rij(4, i => ['q' + i, P(240 + i * 20, 104, 0, -40, { k: ROOD })]) }],
  ['Uiteindelijk geven ze allebei elke seconde bijna 100 J warmte.', { a: ['tv', 90, 176, { aan: 1 }], b: ['kachel', 270, 176, {}], ...rij(4, i => ['p' + i, P(60 + i * 20, 100, 0, -40, { k: ROOD })]), ...rij(4, i => ['q' + i, P(240 + i * 20, 104, 0, -40, { k: ROOD })]) }], S);
const sec = n => ({ a: ['blok', 60, 90, { b: 90, h: 70, k: GRIJS, t: '500 W', m: 19 }], p: P(112, 90, 40, 0), ...rij(n, i => ['j' + i, ['blok', 196 + i * 58, 90, { b: 52, h: 40, k: VAK, t: '500 J', m: 15 }]]) });
film('ev-seconde', 'Een apparaat van 500 watt. Elke seconde komt er 500 joule bij. Het vermogen blijft 500 watt.', 185, {},
  ['Een apparaat van 500 W. Na 1 seconde: 500 J.', { ...sec(1), t: T(180, 160, 'na 1 s: 500 J', { m: 19 }) }],
  ['Na 2 seconden: nog eens 500 J erbij.', { ...sec(2), t: T(180, 160, 'na 2 s: 1000 J', { m: 19 }) }],
  ['Na 3 seconden: 1500 J. Er staat al die tijd 500 W op het apparaat.', { ...sec(3), t: T(180, 160, 'na 3 s: 1500 J', { m: 19 }) }], S);
film('ev-kwh', 'Een kacheltje van 3 kilowatt staat 2 uur aan. Dat zijn 3 rijen van 2 blokjes: 6 kilowattuur.', 205, {},
  ['Zet het vermogen eerst in kW. 3000 : 1000 = 3 kW.', { k: ['kachel', 80, 130, {}], t: T(230, 100, '3000 W = 3 kW', { m: 20 }) }],
  ['Teken een blokje voor 1 kW dat 1 uur aanstaat. Dat is 1 kWh. In 1 uur heb je er 3.', { k: ['kachel', 80, 130, {}], ...rij(3, i => ['a' + i, ['blok', 200, 60 + i * 38, { b: 58, h: 34, k: VAK, t: '1 kWh', m: 14 }]]), u: T(200, 180, 'uur 1') }],
  ['In het tweede uur komen er nog 3 bij. 3 kW × 2 uur = 6 kWh.', { k: ['kachel', 80, 130, {}], ...rij(3, i => ['a' + i, ['blok', 200, 60 + i * 38, { b: 58, h: 34, k: VAK, t: '1 kWh', m: 14 }]]), ...rij(3, i => ['b' + i, ['blok', 264, 60 + i * 38, { b: 58, h: 34, k: VAK, t: '1 kWh', m: 14 }]]), u: T(200, 180, 'uur 1'), w: T(264, 180, 'uur 2') }], S);
film('ev-klein', 'Dezelfde lengte in meters en in millimeters. Kleine stukjes heb je er veel van nodig, net als joules.', 200, {},
  ['Deze lijn is 1 meter. Dat is maar één stuk.', { m: ['blok', 180, 70, { b: 300, h: 26, k: BLAUW, t: '1 m', m: 17 }] }],
  ['In millimeters zijn het er 1000. Kleine stukjes, dus een groot getal.', { m: ['blok', 180, 70, { b: 300, h: 26, k: BLAUW, t: '1 m', m: 17 }], ...rij(60, i => ['s' + i, L(32.5 + i * 5, 96, 0, 18, { d: 1.2 })]), t: T(180, 138, '1000 mm', { m: 18 }) }],
  ['Een joule is ook heel klein. In 1 kWh passen er 3 600 000. In 3 kWh dus 10 800 000.', { k: ['blok', 180, 60, { b: 200, h: 44, k: VAK, t: '1 kWh', m: 20 }], p: P(180, 86, 0, 30), ...strooi('j', 70, 40, 126, 280, 34, GEEL, 3, { tril: 1 }), t: T(180, 190, '3 600 000 J', { m: 19 }) }], S);
const drie = (a, b, c) => ({ d: ['pad', 180, 106, { d: 'M0 -84L-104 74H104zM-55 0H55M0 0V74', k: WIT }], a: T(180, 88, a, { m: 26 }), b: T(140, 156, b, { m: 26 }), c: T(222, 156, c, { m: 26 }) });
film('ev-driehoek', 'Zes is drie keer twee. Op dezelfde plek staan P, U en I. Zo zie je hoe je moet delen.', 200, {},
  ['Dit weet je zeker: 6 = 3 × 2.', drie('6', '3', '2')],
  ['Dan is 2 = 6 : 3. Het bovenste getal gedeeld door het onderste.', { ...drie('6', '3', '2'), o: ['bol', 222, 147, { r: 24, k: 'none' }] }],
  ['P, U en I staan op dezelfde plekken. Dus I = P : U.', { ...drie('P', 'U', 'I'), o: ['bol', 222, 147, { r: 24, k: 'none' }] }],
  ['Bij 24 W en 12 V loopt er dus 24 : 12 = 2 A.', { ...drie('24 W', '12 V', '2 A'), o: ['bol', 222, 147, { r: 30, k: 'none' }] }], S);
film('ev-raak', 'Vijftig joule gaat erin. Twintig daarvan zijn nuttig. Dat is veertig procent.', 205, {},
  ['Rendement is een score. Hoeveel van de 100 zijn raak?', { d: ['doel', 180, 100, {}], p: P(300, 60, -112, 36) }],
  ['Er gaat 50 J in een apparaat. Elk blokje is 5 J.', { ...vakjes('v', 10, 132, 84, GRIJS), t: T(180, 170, 'erin: 50 J', { m: 19 }) }],
  ['Daarvan is 20 J nuttig: 4 van de 10 blokjes.', { ...vakjes('v', 10, 132, 84, GRIJS), ...vakjes('n', 4, 132, 84, VAK), t: T(180, 170, '20 : 50 × 100% = 40%', { m: 19 }) }], S);
film('ev-acht', 'Bij twee keer zo harde wind komt er twee keer zoveel lucht, en elke kilogram heeft vier keer zoveel energie.', 215, { m: ['molen', 290, 92, { v: 1 }] },
  ['In één seconde komt er een hoeveelheid lucht door de wieken. Elke kilogram heeft bewegingsenergie.', { a: ['blok', 90, 90, { b: 60, h: 40, k: BLAUW, t: 'lucht', m: 15 }], e: ['blok', 90, 124, { b: 60, h: 14, k: GEEL, rond: 1 }], p: P(132, 92, 60, 0) }],
  ['Waait het twee keer zo hard, dan komt er twee keer zoveel lucht door.', { m: ['molen', 290, 92, { v: 2 }], a: ['blok', 50, 90, { b: 60, h: 40, k: BLAUW, t: 'lucht', m: 15 }], e: ['blok', 50, 124, { b: 60, h: 14, k: GEEL, rond: 1 }], b: ['blok', 118, 90, { b: 60, h: 40, k: BLAUW, t: 'lucht', m: 15 }], e2: ['blok', 118, 124, { b: 60, h: 14, k: GEEL, rond: 1 }], p: P(154, 92, 66, 0) }],
  ['En elke kilogram heeft ook nog 4 keer zoveel energie (geel). Samen 2 × 4 = 8 keer.', { m: ['molen', 290, 92, { v: 2 }], a: ['blok', 50, 90, { b: 60, h: 40, k: BLAUW, t: 'lucht', m: 15 }], b: ['blok', 118, 90, { b: 60, h: 40, k: BLAUW, t: 'lucht', m: 15 }], ...rij(8, i => ['g' + i, ['blok', i < 4 ? 50 : 118, 122 + (i % 4) * 16, { b: 60, h: 14, k: GEEL, rond: 1 }]]), p: P(154, 92, 66, 0) }], S);
film('ev-betz', 'Lucht stroomt langzamer door achter een windmolen. Een molen haalt nooit alle energie uit de wind.', 215, { m: ['molen', 180, 92, { v: 1.4 }] },
  ['Lucht stroomt naar de molen toe en geeft energie af aan de wieken.', { ...rij(4, i => ['a' + i, ['stroom', 0, 40 + i * 32, { p: [[10, 0], [165, 0]], n: 6, v: 70, draad: 0, r: 5 }]]) }],
  ['Zou de molen álle energie pakken, dan stond de lucht erachter stil. Er kan geen nieuwe lucht meer bij.', { ...rij(4, i => ['a' + i, ['stroom', 0, 40 + i * 32, { p: [[10, 0], [165, 0]], n: 6, v: 1, draad: 0, r: 5 }]]), ...rij(4, i => ['b' + i, ['stroom', 0, 40 + i * 32, { p: [[200, 0], [345, 0]], n: 9, v: 1, draad: 0, r: 5 }]]) }],
  ['De lucht moet dus langzamer door blijven stromen. Een molen kan hoogstens 59% van het vermogen benutten.', { ...rij(4, i => ['a' + i, ['stroom', 0, 40 + i * 32, { p: [[10, 0], [165, 0]], n: 6, v: 70, draad: 0, r: 5 }]]), ...rij(4, i => ['b' + i, ['stroom', 0, 40 + i * 32, { p: [[200, 0], [345, 0]], n: 9, v: 25, draad: 0, r: 5 }]]) }], S);
const munt = (n, y, id) => rij(20, i => [id + i, ['blok', 26 + i * 16, y, { b: 13, h: 13, k: i < n ? GEEL : ROOD, rond: 6 }]]);
film('ev-munten', 'Van twintig munten gaat er bij de gloeilamp één naar licht, bij de spaarlamp vier en bij de ledlamp zes.', 200, {},
  ['Gloeilamp: 1 van de 20 munten wordt licht (geel). De rest wordt warmte (rood).', { a: T(180, 24, 'gloeilamp', { m: 16 }), ...munt(1, 44, 'a') }],
  ['Spaarlamp: 4 van de 20 munten worden licht.', { a: T(180, 24, 'gloeilamp', { m: 16 }), ...munt(1, 44, 'a'), b: T(180, 86, 'spaarlamp', { m: 16 }), ...munt(4, 106, 'b') }],
  ['Ledlamp: 6 van de 20 munten worden licht. Zo is er minder energie nodig voor evenveel licht.', { a: T(180, 24, 'gloeilamp', { m: 16 }), ...munt(1, 44, 'a'), b: T(180, 86, 'spaarlamp', { m: 16 }), ...munt(4, 106, 'b'), c: T(180, 148, 'ledlamp', { m: 16 }), ...munt(6, 168, 'c') }], S);
