// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Omtrek en oppervlakte" en "Cirkel".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 228, t, {grootte:22, ...e}), som = (d, y = 222, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const lijn = (id, x1, y1, x2, y2, e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:6, ...e}), groei = l => ({...l, begin:{x2:l.x1, y2:l.y1, zicht:1}});
const vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:1, ...e}), t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e});
// Rooster van k bij r vakjes, van onder naar boven genummerd.
const rooster = (id, x, y, k, r, c, f = () => ({})) => reeks(k * r).map(i => vak(id + i, x + (i % k) * c, y + (r - 1 - Math.floor(i / k)) * c, c, c, {lijn:1.2, ...f(i)}));

// ---- Omtrek 38, een zijde 11 ----
const omtrek = (() => {
 const U = 13, X = 40, Y = 34, B = 11 * U, H = 8 * U, z = {o:lijn('o', X, Y + H, X + B, Y + H), r:lijn('r', X + B, Y + H, X + B, Y, {tint:2}), b:lijn('b', X + B, Y, X, Y), l:lijn('l', X, Y, X, Y + H, {tint:2})}, bin = vak('bin', X, Y, B, H, {kleur:.1, rand:0});
 const e = t2('e', X + B / 2, Y + H + 28, '11'), v = t2('v', X + B + 22, Y + H / 2 + 8, '?', {grootte:28}), LX = 76, LY = 188;
 return metMaat(MAAT, [
  {items:[bin, ...Object.values(z).map(q => ({...q, tint:1})), e, v, t2('om', 306, 60, 'omtrek 38 cm')]},
  {duur:2200, items:[bin, z.o, z.r, {...z.b, zicht:.25}, {...z.l, zicht:.25}, v, lijn('o2', LX, LY, LX + B, LY, {begin:{x1:X, y1:Y + H, x2:X + B, y2:Y + H, zicht:1}}), lijn('r2', LX + B, LY, LX + 19 * U, LY, {tint:2, begin:{x1:X + B, y1:Y + H, x2:X + B, y2:Y, zicht:1}}), t2('om', 306, 60, 'omtrek 38 cm'), t2('h', 306, 96, 'helft: 19 cm', NADRUK), zin('z1', '38 : 2 = 19')]},
  {duur:1400, items:[bin, z.o, z.r, {...z.b, zicht:.25}, {...z.l, zicht:.25}, v, lijn('o2', LX, LY, LX + B, LY), lijn('r2', LX + B, LY, LX + 19 * U, LY, {tint:2}), t2('n1', LX + B / 2, 176, '11', V1), t2('n2', LX + B + H / 2, 176, '8', {...V2, fase:[.6, 1]}), t2('h', 306, 96, 'helft: 19 cm'), zin('z2', '19 − 11 = 8 cm', NADRUK)]},
  {duur:2400, items:[bin, ...Object.values(z).map((q, i) => ({...groei({...q, id:'w' + q.id}), fase:beurt(i, 4)})), e, t2('v8', X + B + 22, Y + H / 2 + 8, '8'), t2('e2', X + B / 2, Y - 10, '11', {fase:beurt(2, 4)}), t2('v2', X - 20, Y + H / 2 + 8, '8', {fase:beurt(3, 4)}), zin('z3', '11 + 8 + 11 + 8 = 38', NADRUK)]}
 ]);
})();

// ---- 7 bij 5 vierkantjes ----
const oppervlak = (() => {
 const c = 30, X = 40, Y = 20, R = f => rooster('v', X, Y, 7, 5, c, f), maat = [t2('b', X + 3.5 * c, 194, '7'), t2('h', 22, Y + 2.5 * c + 8, '5')];
 const z = (id, y, t, e = {}) => t2(id, 324, y, t, e);
 return metMaat(MAAT, [
  {items:[...R(() => ({kleur:.15, rand:.3})), vak('om', X, Y, 7 * c, 5 * c, {kleur:0, wit:0, lijn:3}), ...maat]},
  {duur:2600, items:[...R(i => ({fase:beurt(Math.floor(i / 7), 5)})), vak('om', X, Y, 7 * c, 5 * c, {kleur:0, wit:0, lijn:3}), ...maat, ...reeks(5).map(r => tekst('r' + r, X + 7 * c + 18, Y + (4.5 - r) * c + 6, String(7 * (r + 1)), {grootte:18, fase:beurt(r, 5)})), z('a', 112, '5 rijen'), z('a2', 142, 'van 7'), zin('z1', '7 × 5 = 35 cm²', NADRUK)]},
  {duur:1600, items:[...R(i => i > 20 ? {kleur:0, rand:.25} : {}), vak('om', X, Y + 2 * c, 7 * c, 3 * c, {kleur:0, wit:0, lijn:3}), maat[0], t2('h3', 22, Y + 3.5 * c + 8, '3'), z('c', 132, '3 rijen'), z('c2', 162, 'van 7'), zin('z2', '7 × 3 = 21 cm²', NADRUK)]},
  {duur:1600, items:[...R(i => i > 20 ? {tint:2, fase:beurt(i > 27 ? 1 : 0, 2)} : {kleur:.35}), vak('om', X, Y + 2 * c, 7 * c, 3 * c, {kleur:0, wit:0, lijn:3}), maat[0], z('d', 56, '2 rijen'), z('d2', 86, 'van 7'), zin('z3', '35 − 21 = 14 cm² eraf', NADRUK)]}
 ]);
})();

// ---- Driehoek: grondlijn 8, hoogte 5 ----
const driehoek = (() => {
 const u = 25, X = 60, Y = 170, P = (a, b) => [X + a * u, Y - b * u], D = [P(0, 0), P(8, 0), P(3, 5)], een = (e = {}) => vorm('d1', D, e);
 const hoogte = (x, e = {}) => ({soort:'lijnstuk', id:'h', x1:P(x, 0)[0], x2:P(x, 0)[0], y1:P(0, 5)[1], y2:Y, ...e}), g8 = t2('g', P(4, 0)[0], Y + 26, '8'), h5 = x => t2('h5', P(x, 0)[0] + 14, Y - 50, '5');
 return metMaat(MAAT, [
  {items:[een(), hoogte(3), g8, h5(3)]},
  {duur:2200, items:[een(), vorm('d2', [P(11, 5), P(3, 5), P(8, 0)], {tint:2, begin:{punten:D, zicht:0}}), hoogte(3), g8, h5(3), zin('z1', '2 driehoeken: een parallellogram')]},
  {duur:2200, items:[vorm('m1', [P(3, 0), P(8, 0), P(3, 5)]), vorm('m2', [P(11, 5), P(3, 5), P(8, 0)], {tint:2}), vorm('m3', [P(8, 0), P(11, 0), P(11, 5)], {begin:{punten:[P(0, 0), P(3, 0), P(3, 5)], zicht:1}}), vak('rh', P(3, 0)[0], P(0, 5)[1], 8 * u, 5 * u, {kleur:0, wit:0, lijn:3, fase:[.8, 1]}), t2('g8', P(7, 0)[0], Y + 26, '8'), t2('h52', P(3, 0)[0] - 16, Y - 54, '5'), zin('z2', 'schuif het stuk op: 8 × 5 = 40 cm²', NADRUK)]},
  {duur:1400, items:[een(), vorm('d2', [P(11, 5), P(3, 5), P(8, 0)], {tint:2, zicht:.25}), hoogte(3), g8, h5(3), zin('z3', 'de helft: 40 : 2 = 20 cm²', NADRUK)]}
 ]);
})();

// ---- L-vorm: 8 bij 6 met een hoek van 3 bij 2 eruit ----
const Lvorm = (() => {
 const c = 26, X = 40, Y = 18, kol = i => i % 8, rij = i => Math.floor(i / 8), gat = i => kol(i) > 4 && rij(i) > 3, R = f => rooster('v', X, Y, 8, 6, c, f);
 const rand = [[0, 6, 8, 6], [8, 6, 8, 2], [8, 2, 5, 2], [5, 2, 5, 0], [5, 0, 0, 0], [0, 0, 0, 6]].map((p, i) => streep('s' + i, X + p[0] * c, Y + p[1] * c, X + p[2] * c, Y + p[3] * c)), mt = [t2('b8', X + 4 * c, 198, '8'), t2('h6', 22, Y + 3 * c + 8, '6'), t2('g3', X + 6.5 * c, Y + 2 * c + 20, '3', {grootte:18}), t2('g2', X + 5 * c - 12, Y + c + 6, '2', {grootte:18})];
 const z = (id, y, t, e = {}) => t2(id, 324, y, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...R(i => gat(i) ? {kleur:0, rand:0, wit:0} : {}), ...rand, ...mt]},
  {duur:1800, items:[...R(i => gat(i) ? {tint:2, wit:1, fase:[0, .6]} : {}), vak('om', X, Y, 8 * c, 6 * c, {kleur:0, wit:0, lijn:3, fase:[.4, 1]}), mt[0], mt[1], z('a', 90, '8 × 6 = 48', V1), z('b', 130, '3 × 2 = 6', V2), zin('z1', 'maak er een rechthoek van')]},
  {duur:1400, items:[...R(i => gat(i) ? {tint:2, kleur:.15, rand:.2} : {}), ...rand, mt[0], mt[1], z('a', 90, '8 × 6 = 48', V1), z('b', 130, '3 × 2 = 6', V2), zin('z2', '48 − 6 = 42 cm²', NADRUK)]},
  {duur:1800, items:[...R(i => gat(i) ? {kleur:0, rand:0, wit:0} : rij(i) > 3 ? {tint:2, fase:[.3, .8]} : {}), ...rand, streep('knip', X, Y + 2 * c, X + 5 * c, Y + 2 * c, {nadruk:1, groei:true, fase:[0, .3]}), z('c', 72, '5 × 2 = 10', V2), z('d', 142, '8 × 4 = 32', V1), zin('z3', 'controle: 32 + 10 = 42 cm²', NADRUK)]}
 ]);
})();

// ---- Breedte 7, omtrek 38: een lint vouwen ----
const zijde = (() => {
 const U = 9.6, X = 18, H = 26, deel = (id, van, n, y, e = {}) => vak(id, X + van * U, y, n * U, H, {letter:18, ...e});
 const r = (() => { const u = 11, x = 110, y = 40; return [vak('bin', x, y, 12 * u, 7 * u, {kleur:.1, rand:0}), lijn('wa', x, y + 7 * u, x + 12 * u, y + 7 * u), lijn('wb', x + 12 * u, y + 7 * u, x + 12 * u, y, {tint:2}), lijn('wc', x + 12 * u, y, x, y), lijn('wd', x, y, x, y + 7 * u, {tint:2}), t2('m12', x + 6 * u, y + 7 * u + 26, '12'), t2('m7', x + 12 * u + 20, y + 3.5 * u + 8, '7')]; })();
 return metMaat(MAAT, [
  {items:[deel('l1', 0, 19, 60, {rand:0}), deel('l2', 19, 19, 60, {rand:0}), deel('om', 0, 38, 60, {kleur:0, wit:0, lijn:3, t:'38 cm'}), t2('v', 200, 138, 'lint om de hele rand', {grootte:20})]},
  {duur:1800, items:[deel('l1', 0, 19, 60, {t:'19'}), deel('l2', 0, 19, 100, {t:'19', begin:{x:X + 19 * U, y:60, zicht:1}}), t2('v1', 296, 92, '1 lengte', {grootte:20}), t2('v1b', 296, 118, '+ 1 breedte', {grootte:20}), zin('z1', 'dubbelvouwen: 38 : 2 = 19', NADRUK)]},
  {duur:1600, items:[deel('l1', 0, 12, 60, {t:'12'}), deel('k1', 12, 7, 60, {tint:2, t:'7', begin:{b:0, x:X + 19 * U, zicht:1}}), deel('l2', 0, 12, 100, {t:'12'}), deel('k2', 12, 7, 100, {tint:2, t:'7', begin:{b:0, x:X + 19 * U, zicht:1}}), t2('v2', 296, 106, 'breedte is 7', {grootte:20}), zin('z2', '19 − 7 = 12 cm', NADRUK)]},
  {duur:1600, items:[...r, zin('z3', '2 × (12 + 7) = 38 cm', NADRUK)]}
 ]);
})();

// ---- 3 bij 8 en 4 bij 6: even groot, andere rand ----
const vergelijk = (() => {
 const c = 21, A = [20, 78], B = [232, 57], ra = f => rooster('a', ...A, 8, 3, c, f), rb = f => rooster('b', ...B, 6, 4, c, f), rand = (id, [x, y], b, h, e) => [[x, y + h, x + b, y + h, 1], [x + b, y + h, x + b, y, 2], [x + b, y, x, y, 1], [x, y, x, y + h, 2]].map(([p, q, s, t, tint], i) => ({...lijn(id + i, p, q, s, t, {tint}), ...(e ? {begin:{x2:p, y2:q, zicht:1}, fase:beurt(i, 4)} : {})}));
 const onder = [t2('la', 104, 168, '3 bij 8', {grootte:20}), t2('lb', 295, 168, '4 bij 6', {grootte:20})], dof = () => ({kleur:.15, rand:.3}), g = (id, x, t, e) => t2(id, x, 196, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...ra(), ...rb(), ...onder]},
  {duur:2400, items:[...ra(i => ({t:String(i + 1), letter:12, fase:beurt(i, 24, 0, .5)})), ...rb(i => ({t:String(i + 1), letter:12, fase:beurt(i, 24, .5, 1)})), ...onder, zin('z1', 'allebei 24 vierkantjes: 24 cm²', NADRUK)]},
  {duur:2400, items:[...ra(dof), ...rb(dof), ...rand('ra', A, 8 * c, 3 * c, 1), ...onder, g('oa', 104, 'rand 22'), zin('z2', '8 + 3 + 8 + 3 = 22 cm')]},
  {duur:2400, items:[...ra(dof), ...rb(dof), ...rand('ra', A, 8 * c, 3 * c), ...rand('rb', B, 6 * c, 4 * c, 1), ...onder, g('oa', 104, 'rand 22'), g('ob', 295, 'rand 20'), zin('z3', '6 + 4 + 6 + 4 = 20 cm')]},
  {duur:900, items:[...ra(dof), ...rb(dof), ...rand('ra', A, 8 * c, 3 * c), ...rand('rb', B, 6 * c, 4 * c), ...onder, g('oa', 104, 'rand 22', V1), g('ob', 295, 'rand 20', V2), zin('z4', 'zelfde vlak, andere rand', NADRUK)]}
 ]);
})();

// ---- Een ronde knop met diameter 18 mm ----
const straal = (() => {
 const u = 8.6, cx = 104, cy = 106, R = 9 * u, C = (e = {}) => stip('c', cx, cy, {straal:R, kleur:.25, ...e}), M = stip('m', cx, cy, {straal:5}), z = (id, y, t, e = {}) => t2(id, 300, y, t, e);
 return metMaat(MAAT, [
  {items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2}), z('a', 100, 'diameter 18 mm', {grootte:20, vlak:2}), z('b', 136, 'straal ?', {grootte:20})]},
  {duur:1000, items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2, zicht:.3}), M, z('m1', 112, 'middelpunt'), zin('z1', 'het midden van de cirkel')]},
  {duur:1600, items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2, zicht:.3}), groei(lijn('s', cx, cy, cx + R, cy)), M, t2('n9', cx + R / 2, cy - 12, '9'), z('s1', 112, 'straal', V1), zin('z2', '18 : 2 = 9 mm', NADRUK)]},
  {duur:2000, items:[C(), lijn('s', cx, cy, cx + R, cy), lijn('s2', cx, cy, cx - R, cy, {tint:2, begin:{x2:cx + R, zicht:1}}), M, t2('n9', cx + R / 2, cy - 12, '9'), t2('n92', cx - R / 2, cy - 12, '9', {fase:[.7, 1]}), z('d1', 96, 'diameter:'), z('d2', 126, '2 keer de straal'), zin('z3', '2 × 9 = 18 mm', NADRUK)]},
  {duur:1600, items:[C(), lijn('s', cx, cy, cx + R, cy), M, t2('n9', cx + R / 2, cy - 12, '9'), stip('c2', 298, cy, {straal:10 * u, kleur:.25, tint:2}), groei(lijn('s3', 298, cy, 298 + 10 * u, cy, {tint:2})), stip('m2', 298, cy, {straal:5, tint:2}), t2('n10', 298 + 5 * u, cy - 12, '10'), zin('z4', 'straal 1 cm = 10 mm is groter', NADRUK)]}
 ]);
})();

// ---- Cirkel met diameter 10 en straal 5 ----
const cirkel = (() => {
 const R = 50, X = 42, cx = 92, cy = 78, C = (e = {}) => stip('c', cx, cy, {straal:R, kleur:.25, ...e}), Ln = 100 * Math.PI, N = 12, u = 60;
 // De cirkel in 12 punten, om en om naast elkaar gelegd: samen bijna een rechthoek van pi keer de straal bij de straal.
 const punt = (i, rij) => { const b = {soort:'taartpunt', id:'p' + i, straal:u, tint:i % 2 ? 2 : 1, kleur:.7}; if(!rij) return {...b, cx:96, cy:86, van:i * 30, tot:(i + 1) * 30};
  const op = i % 2 === 0, w = Math.PI * u / N, x = 126 + (i + .5) * w; let v = op ? -15 : 165; while(v - i * 30 > 180) v -= 360; while(v - i * 30 < -180) v += 360; return {...b, cx:x, cy:op ? 146 : 86, van:v, tot:v + 30, fase:beurt(i, N, 0, .9)}; };
 return metMaat(MAAT, [
  {items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2}), stip('m', cx, cy, {straal:4}), t2('dt', cx, cy - 10, '10', {grootte:20}), t2('a', 284, 66, 'diameter 10 cm', {grootte:20}), t2('b', 284, 98, 'straal 5 cm', {grootte:20})]},
  {duur:3000, items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2}), stip('m', cx, cy, {straal:4}), t2('dt', cx, cy - 10, '10', {grootte:20}), lijn('uit', X, 156, X + Ln, 156, {begin:{x2:X, zicht:1}}), ...reeks(3).map(i => lijn('k' + i, X + i * 100, 174, X + (i + 1) * 100, 174, {tint:2, begin:{x2:X + i * 100, zicht:1}, fase:beurt(i, 4)})), lijn('k3', X + 300, 174, X + Ln, 174, {tint:3, begin:{x2:X + 300, zicht:1}, fase:beurt(3, 4)}), ...[0, 1, 2, 3].map(i => streep('q' + i, X + i * 100, 166, X + i * 100, 182)), t2('a1', 284, 82, 'rand uitgerold', {grootte:20}), zin('z1', 'de rand is iets meer dan 3 diameters', {grootte:20})]},
  {duur:900, items:[C(), lijn('d', cx - R, cy, cx + R, cy, {tint:2}), stip('m', cx, cy, {straal:4}), t2('dt', cx, cy - 10, '10', {grootte:20}), lijn('uit', X, 156, X + Ln, 156), ...reeks(3).map(i => lijn('k' + i, X + i * 100, 174, X + (i + 1) * 100, 174, {tint:2})), lijn('k3', X + 300, 174, X + Ln, 174, {tint:3}), ...[0, 1, 2, 3].map(i => streep('q' + i, X + i * 100, 166, X + i * 100, 182)), t2('a2', 284, 82, 'π ≈ 3,14 keer', {grootte:22}), zin('z2', 'omtrek = π × 10 ≈ 31,42 cm', NADRUK)]},
  {duur:3600, items:[...reeks(N).map(i => punt(i, true)), t2('b1', 220, 176, 'halve omtrek: π × 5', {grootte:20, fase:[.8, 1]}), t2('b2', 92, 124, '5', {grootte:22, fase:[.8, 1]}), zin('z3', 'de punten vormen bijna een rechthoek', {grootte:20})].map(it => it.soort === 'taartpunt' ? {...it, begin:{...punt(Number(it.id.slice(1)), false), zicht:1, fase:undefined}} : it)},
  {duur:900, items:[...reeks(N).map(i => ({...punt(i, true), fase:undefined})), vak('rh', 126, 86, Math.PI * u, u, {kleur:0, wit:0, lijn:3}), t2('b1', 220, 176, 'halve omtrek: π × 5', {grootte:20}), t2('b2', 92, 124, '5', {grootte:22}), zin('z4', 'oppervlakte = π × 5 × 5 ≈ 78,54 cm²', {grootte:20, nadruk:true})]}
 ]);
})();

export default {'rk.m.011': omtrek, 'rk.m.012': oppervlak, 'rk.m.013': driehoek, 'rk.m.014': Lvorm, 'rk.m.015': zijde, 'rk.m.016': vergelijk, 'rk.m.029': straal, 'rk.m.039': cirkel};
