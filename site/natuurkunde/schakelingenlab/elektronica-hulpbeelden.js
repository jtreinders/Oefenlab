/* Animaties onder de hulpknoppen van diode, led, NPN en MOSFET (LABSTIJL.md §7a). De teksten staan in elektronica-hulp.js,
   de bouwstenen in ../hulpbouw.js. De films pn-heuvel en pn-kruiend komen uit Energiebanden. */
import '../energiebanden/hulpbeelden.js';
import { film, T, P, L, RAND, klok, f, INKT, VAK, BLAUW, GRIJS, WIT, GEEL } from '../hulpbouw.js';
const e = (x, y) => ['bol', x, y, { r: 8, k: GEEL }], g = (x, y) => ['bol', x, y, { r: 8, k: WIT }], pad = (d, m = {}) => ['pad', 0, 0, { d, b: 4, ...m }];
/* Elektronen die een landschap aflopen: b = hoogte van de heuvel, val = diepte rechts, n = aantal, v = tempo. */
const loop = { loop: r => { const y = x => x < 110 ? 0 : x < 140 ? -r.b * (x - 110) / 30 : x < 200 ? -r.b : x < 250 ? -r.b + (r.b + r.val) * (x - 200) / 50 : r.val;
  return Array.from({ length: Math.round(r.n) }, (_, i) => { const x = (i * 320 / Math.round(r.n) + klok.s * r.v) % 320; return `<circle cx="${f(x)}" cy="${f(y(x) - 10)}" r="8" fill="${GEEL}" ${RAND}/>`; }).join(''); } }, X = { soorten: loop };
const berg = (b, val) => pad(`M20 120H130L160 ${120 - b}H220L270 ${120 + val}H345`, { k: 'none', b: 5 });
const namen = { a: T(74, 205, 'emitter', { m: 16 }), b: T(190, 205, 'basis', { m: 16 }), c: T(300, 205, 'collector', { m: 16 }) };
film('npn-heuvel', 'De basis is een heuvel. De basisspanning maakt de heuvel lager. Dan rollen elektronen naar de collector.', 215, namen,
  ['Zonder basisspanning is de heuvel te hoog. De elektronen blijven in de emitter.', { h: berg(80, 50), e1: e(40, 108), e2: e(70, 108), e3: e(100, 108) }],
  ['Zet 0,7 V op de basis. De heuvel wordt laag. Elektronen komen eroverheen en rollen naar beneden.', { h: berg(14, 50), l: ['loop', 20, 120, { b: 14, val: 50, n: 7, v: 60 }] }],
  ['Een kleine verandering van de heuvel geeft een grote verandering van de stroom. Dat is versterken.', { h: berg(4, 50), l: ['loop', 20, 120, { b: 4, val: 50, n: 13, v: 90 }] }], X);
film('npn-vol', 'In verzadiging is er geen helling meer naar de collector. Een lagere heuvel helpt dan niet meer.', 215, namen,
  ['Actief gebied: achter de heuvel ligt een helling. Elk elektron dat over de heuvel komt, rolt door.', { h: berg(10, 50), l: ['loop', 20, 120, { b: 10, val: 50, n: 8, v: 60 }] }],
  ['Meer stroom geeft meer spanning over de weerstand. Er blijft minder over voor de transistor: de helling wordt vlakker.', { h: berg(8, 24), l: ['loop', 20, 120, { b: 8, val: 24, n: 11, v: 60 }] }],
  ['De helling is bijna weg. De weerstand bepaalt nu hoeveel stroom er loopt. Meer basisstroom maakt niets meer uit.', { h: berg(6, 3), l: ['loop', 20, 120, { b: 6, val: 3, n: 11, v: 60 }] }], X);
const mos = { p: ['pad', 0, 0, { d: 'M30 90H330V190H30z', k: '#f3d9ca', b: 2.5 }], s: ['pad', 0, 0, { d: 'M45 90H115V135H45z', k: BLAUW, b: 2.5 }], d: ['pad', 0, 0, { d: 'M245 90H315V135H245z', k: BLAUW, b: 2.5 }], gt: ['pad', 0, 0, { d: 'M110 52H250V76H110z', k: GRIJS, b: 2.5 }], t1: T(80, 40, 'source', { m: 16 }), t2: T(280, 40, 'drain', { m: 16 }), t3: T(180, 40, 'gate', { m: 16 }), e1: e(62, 112), e2: e(98, 112), e3: e(262, 112), e4: e(298, 112) };
film('mos-kanaal', 'De plus op de gate duwt gaten weg en trekt elektronen aan. Zo ontstaat een kanaal van source naar drain.', 215, mos,
  ['Zonder spanning op de gate zitten er alleen gaten tussen source en drain. Elektronen komen er niet door.', { g1: g(140, 108), g2: g(180, 108), g3: g(220, 108) }],
  ['Zet plus op de gate. Gelijke ladingen stoten elkaar af: de gaten gaan naar beneden.', { plus: T(180, 70, '+   +   +', { m: 18 }), g1: g(140, 170), g2: g(180, 172), g3: g(220, 170), q1: P(160, 112, 0, 36), q2: P(200, 112, 0, 36) }],
  ['Boven de drempelspanning komen er elektronen onder de gate. Zij vormen een kanaal.', { plus: T(180, 70, '+ + + + +', { m: 18 }), g1: g(140, 170), g2: g(180, 172), g3: g(220, 170), k1: e(130, 102), k2: e(155, 102), k3: e(180, 102), k4: e(205, 102), k5: e(230, 102) }],
  ['De drain is plus. De elektronen lopen door het kanaal van source naar drain.', { plus: T(180, 70, '+ + + + +', { m: 18 }), g1: g(140, 170), g2: g(180, 172), g3: g(220, 170), st: ['stroom', 0, 0, { p: [[118, 102], [242, 102]], n: 5, v: 40, r: 8, k: GEEL, draad: 0 }], q: P(140, 128, 80, 0) }]);
film('mos-emmer', 'De gate is een klein bakje voor lading. Vullen kost even tijd. Daarna is er geen stroom meer nodig.', 215, { v: L(178, 100, 100, 0, { d: 2 }), t: T(312, 105, 'drempel', { m: 15 }) },
  ['De gate is leeg. Er stroomt lading naar de gate: er loopt even een gatestroom.', { b: ['bak', 228, 180, { b: 90, h: 130, peil: 14 }], p: P(90, 60, 80, 0, { d: 8 }), u: T(80, 45, 'gatestroom', { m: 16 }) }],
  ['De gate raakt voller. Bij de drempel gaat de MOSFET open.', { b: ['bak', 228, 180, { b: 90, h: 130, peil: 82 }], p: P(90, 60, 50, 0, { d: 5 }), u: T(80, 45, 'gatestroom', { m: 16 }) }],
  ['De gate is vol. De gatestroom is nul, maar de MOSFET blijft open. Het laagje isoleert.', { b: ['bak', 228, 180, { b: 90, h: 130, peil: 112 }], u: T(90, 45, 'geen gatestroom', { m: 16 }) }]);
