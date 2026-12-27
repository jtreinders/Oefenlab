// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Hoeken en figuren", "Plaats en symmetrie" en "Pythagoras".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 228, t, {grootte:22, ...e}), t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e});
const vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:.35, ...e}), lijn = (id, [x1, y1], [x2, y2], e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:6, ...e}), groei = l => ({...l, begin:{x2:l.x1, y2:l.y1, zicht:1}});
const pool = ([x, y], g, l) => [x + l * Math.cos(g * Math.PI / 180), y - l * Math.sin(g * Math.PI / 180)];
/** Hoek als taartpunt, van graden a tot b (0 = rechts, tegen de klok in). */
const sector = (id, [cx, cy], a, b, straal, tint, e = {}) => ({soort:'taartpunt', id, cx, cy, straal, van:90 - b, tot:90 - a, kleur:.7, tint, ...e});
/** Rechte hoek: een vierkantje in de hoek. */
const recht = (id, [x, y], dx, dy, e = {}) => vak(id, Math.min(x, x + dx), Math.min(y, y + dy), Math.abs(dx), Math.abs(dy), {kleur:.8, tint:2, lijn:1.5, ...e});
/** Rooster met assen: {P, items}. */
const veld = (x0, y0, c, minx, maxx, miny, maxy) => { const X = v => x0 + (v - minx) * c, Y = v => y0 + (maxy - v) * c, items = [{soort:'assen', id:'as', x:x0, y:y0, cel:c, minx, maxx, miny, maxy}]; return {P:(x, y) => [X(x), Y(y)], X, Y, items}; };

// ---- Namen van een vierkant ----
const namen = (() => {
 const S = 120, X = 34, Y = 44, A = [X, Y + S], B = [X + S, Y + S], C = [X + S, Y], D = [X, Y], f = (e = {}) => vorm('v', [A, B, C, D], e), rij = ['vierhoek', 'trapezium', 'parallellogram', 'rechthoek', 'ruit', 'vierkant'];
 const lijst = (n, nieuw = 0, van = 0) => reeks(n).map(i => tekst('n' + i, 292, 40 + i * 30, rij[i], {grootte:20, ...(i === 5 ? NADRUK : {}), ...(i >= n - nieuw ? {fase:beurt(i - n + nieuw, nieuw, van, 1)} : {})}));
 const hoeken = (e = {}) => [[A, 1, -1], [B, -1, -1], [C, -1, 1], [D, 1, 1]].map(([p, a, b], i) => recht('r' + i, p, a * 16, b * 16, e.f ? {fase:beurt(i, 4, 0, .5)} : {})), par = (e = {}) => [lijn('p1', A, B), lijn('p2', D, C), lijn('p3', A, D, {tint:2}), lijn('p4', B, C, {tint:2})].map((q, i) => e.f ? {...groei(q), fase:beurt(i, 4, 0, .5)} : q);
 return metMaat(MAAT, [
  {items:[f(), t2('q', 292, 112, 'welke namen?')]},
  {duur:1200, items:[f(), ...[A, B, C, D].map((p, i) => stip('h' + i, ...p, {straal:10, t:String(i + 1), letter:14, fase:beurt(i, 4)})), ...lijst(1, 1, .7), zin('z1', '4 hoeken: vierhoek')]},
  {duur:2000, items:[f(), ...par({f:1}), ...lijst(3, 2, .5), zin('z2', 'twee paar evenwijdige zijden')]},
  {duur:1800, items:[f(), ...hoeken({f:1}), ...lijst(4, 1, .6), zin('z3', 'alle hoeken recht: rechthoek')]},
  {duur:1800, items:[f(), lijn('q0', A, B, {tint:3}), ...[[A, B], [B, C], [C, D], [D, A]].map(([p, q], i) => lijn('e' + i, p, q, {tint:3, begin:{x1:A[0], y1:A[1], x2:B[0], y2:B[1], zicht:1}, fase:beurt(i, 4, 0, .7)})), ...lijst(5, 1, .7), zin('z4', 'alle zijden even lang: ruit')]},
  {duur:1000, items:[f({kleur:.7}), ...hoeken(), ...lijst(6, 1), zin('z5', 'recht én even lang: vierkant', NADRUK)]}
 ]);
})();

// ---- Hoek van 120 graden verdeeld in 80 en 40 ----
const hoeken = (() => {
 const O = [150, 180], L = 130, been = (id, g, e = {}) => lijn(id, O, pool(O, g, L), {dik:5, ...e}), lab = (id, g, t, r = 84) => { const [x, y] = pool(O, g, r); return t2(id, x, y + 7, t, {grootte:20}); }, rh = [lijn('loodlijn', O, pool(O, 90, L), {tint:3, dik:3, stippel:1}), t2('l90', O[0], 38, '90°', {grootte:18})];
 const z = (id, y, t, e = {}) => t2(id, 320, y, t, e);
 return metMaat(MAAT, [
  {items:[sector('s1', O, 0, 80, 52, 1), sector('s2', O, 80, 120, 52, 2), been('b0', 0), been('b1', 120), been('b2', 80, {dik:4}), lab('t1', 40, '80°'), lab('t2', 100, '40°')]},
  {duur:1600, items:[sector('s1', O, 0, 120, 52, 1), been('b0', 0), been('b1', 120), ...rh, lab('t3', 45, '120°'), z('a', 80, 'stomp', NADRUK), zin('z1', '120° is meer dan 90°')]},
  {duur:1600, items:[sector('s1', O, 0, 80, 52, 1), been('b0', 0), been('b1', 120, {zicht:.2}), been('b2', 80, {dik:4}), ...rh, lab('t1', 40, '80°'), z('b', 80, 'scherp', NADRUK), zin('z2', '80° is minder dan 90°')]},
  {duur:2200, items:[sector('s2', O, 0, 40, 52, 2, {begin:{van:-30, tot:10, zicht:1}}), been('b0', 0), been('b3', 40, {dik:4, begin:{x2:pool(O, 120, L)[0], y2:pool(O, 120, L)[1], zicht:1}}), ...rh, lab('t4', 20, '40°'), z('c', 80, 'scherp', NADRUK), zin('z3', 'draai hem recht: 40° is minder dan 90°', {grootte:20})]}
 ]);
})();

// ---- Een hoek van 35 graden meten, vanaf links ----
const meten = (() => {
 const O = [200, 184], boog = (e = {}) => ({soort:'gradenboog', id:'gb', x:O[0], y:O[1], straal:140, dubbel:1, ...e}), b1 = lijn('b1', O, [44, 184], {dik:5}), b2 = lijn('b2', O, pool(O, 145, 156), {dik:5, tint:2});
 // De binnenste schaal begint links bij 0.
 const leeg = [0, 30].map((g, i) => { const [x, y] = pool(O, 180 - g, 88); return t2('g' + g, x, y + (g ? 6 : -5), String(g), {grootte:15, vlak:2, fase:beurt(i, 2)}); });
 return metMaat(MAAT, [
  {items:[b1, b2, stip('o', ...O, {straal:6}), t2('v', 122, 158, '?', {grootte:26})]},
  {duur:1600, items:[boog({begin:{y:150, zicht:0}}), b1, b2, stip('o', ...O, {straal:6}), zin('z1', 'midden op het hoekpunt')]},
  {duur:2200, items:[boog(), b1, b2, stip('o', ...O, {straal:6}), ...leeg, zin('z2', 'begin bij 0° aan de linkerkant')]},
  {duur:1800, items:[boog(), sector('s', O, 145, 180, 80, 2, {begin:{van:-90, tot:-90, zicht:1}}), b1, b2, stip('o', ...O, {straal:6}), t2('a', 150, 174, '35°', {grootte:16}), t2('b', 52, 72, '35', {vlak:2}), zin('z3', 'de hoek is 35°, niet 145°', NADRUK)]},
  {duur:1800, items:[boog({zicht:.3}), sector('s', O, 145, 180, 80, 2), b1, stip('o', ...O, {straal:6}), stip('p', ...pool(O, 145, 156), {straal:7, tint:2}), {...groei(lijn('b9', O, pool(O, 145, 156), {dik:5, tint:2}))}, t2('a', 150, 174, '35°', {grootte:16}), zin('z4', 'tekenen: door de streep bij 35')]}
 ]);
})();

// ---- Driehoek met hoeken 48 en 57: de derde is 75 ----
const aanvullen = (() => {
 const b = 230, X = 34, Y = 172, ta = Math.tan(48 * Math.PI / 180), tb = Math.tan(57 * Math.PI / 180), hx = b * tb / (ta + tb), hy = hx * ta, u = .82, A = [X, Y], B = [X + b * u, Y], C = [X + hx * u, Y - hy * u], d = (e = {}) => vorm('d', [A, B, C], {kleur:.15, ...e});
 const sA = e => sector('sa', A, 0, 48, 34, 1, e), sB = e => sector('sb', B, 123, 180, 34, 2, e), sC = e => sector('sc', C, 228, 303, 34, 3, e), la = t2('la', X + 52, Y - 12, '48°', {grootte:18}), lb = t2('lb', B[0] - 50, Y - 12, '57°', {grootte:18}), M = [310, 150];
 const op = (id, a, e, tint, van) => sector(id, M, a, e, 62, tint, van), vlakte = lijn('rl', [240, 150], [380, 150], {dik:3});
 const w = (id, g, t) => { const [x, y] = pool(M, g, 44); return t2(id, x, y + 6, t, {grootte:16, fase:[.7, 1]}); };
 return metMaat(MAAT, [
  {items:[d(), sA(), sB(), sC({kleur:.2}), la, lb, t2('lc', C[0], C[1] + 62, '?', {grootte:24})]},
  {duur:2600, items:[d(), sA(), sB(), sC(), vlakte, op('m1', 0, 48, 1, {begin:{cx:A[0], cy:A[1], straal:34, zicht:1}, fase:beurt(0, 3)}), op('m3', 48, 123, 3, {begin:{cx:C[0], cy:C[1], van:90 - 303, tot:90 - 228, straal:34, zicht:1}, fase:beurt(1, 3)}), op('m2', 123, 180, 2, {begin:{cx:B[0], cy:B[1], straal:34, zicht:1}, fase:beurt(2, 3)}), zin('z1', 'samen een rechte lijn: 180°', NADRUK)]},
  {duur:1000, items:[d(), sA(), sB(), sC({kleur:.2}), vlakte, op('m1', 0, 48, 1), op('m3', 48, 123, 3, {kleur:.15}), op('m2', 123, 180, 2), w('w1', 24, '48'), w('w2', 151, '57'), zin('z2', '48 + 57 = 105')]},
  {duur:1000, items:[d(), sA(), sB(), sC(), vlakte, op('m1', 0, 48, 1), op('m3', 48, 123, 3), op('m2', 123, 180, 2), t2('w1', ...pool(M, 24, 44).map((v, i) => v + i * 6), '48', {grootte:16}), t2('w2', ...pool(M, 151, 44).map((v, i) => v + i * 6), '57', {grootte:16}), w('w3', 85, '75'), t2('lc2', C[0], C[1] + 58, '75°', {grootte:18}), zin('z3', '180 − 105 = 75°', NADRUK)]}
 ]);
})();

// ---- A (1; 1), B (5; 1) en BC 3 omhoog ----
const tekenen = (() => {
 const V = veld(80, 14, 28, 0, 7, 0, 6), P = V.P, A = P(1, 1), B = P(5, 1), C = P(5, 4), n = (id, p, t, dx, dy) => t2(id, p[0] + dx, p[1] + dy, t, {grootte:18}), z = (id, y, t, e = {}) => t2(id, 336, y, t, {grootte:20, ...e});
 const pa = stip('a', ...A, {straal:6}), pb = stip('b', ...B, {straal:6}), nA = n('nA', A, 'A', -12, 18), nB = n('nB', B, 'B', 14, 18);
 return metMaat(MAAT, [
  {items:[...V.items, pa, pb, nA, nB, z('v', 90, 'A (1; 1)'), z('v2', 120, 'B (5; 1)')]},
  {duur:1200, items:[...V.items, groei(lijn('ab', A, B)), pa, pb, nA, nB, zin('z1', 'teken AB: 4 vakjes opzij')]},
  {duur:2000, items:[...V.items, lijn('ab', A, B), recht('r', B, -14, -14, {fase:[0, .3]}), ...reeks(3).map(i => lijn('c' + i, P(5, 1 + i), P(5, 2 + i), {tint:2, begin:{y2:P(5, 1 + i)[1], zicht:1}, fase:beurt(i, 3, .3, 1)})), pa, pb, nA, nB, z('r90', 100, 'loodrecht'), zin('z2', 'vanaf B 3 vakjes omhoog')]},
  {duur:900, items:[...V.items, vorm('d', [A, B, C]), lijn('ab', A, B), recht('r', B, -14, -14), lijn('bc', B, C, {tint:2}), pa, pb, stip('c', ...C, {straal:6, tint:2}), nA, nB, n('nC', C, 'C', 14, -6), z('c1', 100, 'C (5; 4)', NADRUK), zin('z3', '5 opzij, 1 + 3 = 4 omhoog')]}
 ]);
})();

// ---- Route: 3 zuid, 2 oost ----
const route = (() => {
 const c = 34, X = 80, Y = 24, P = (k, r) => [X + (k + .5) * c, Y + (r + .5) * c], grond = reeks(25).map(i => vak('v' + i, X + (i % 5) * c, Y + Math.floor(i / 5) * c, c, c, {kleur:.06, lijn:1})), school = [vak('sch', X + c + 5, Y + 7, c - 10, c - 14, {tint:2}), t2('st', X + 1.5 * c, Y - 6, 'School', {grootte:16})];
 const stap = (i, van, naar, tint, e = {}) => lijn('s' + i, P(...van), P(...naar), {tint, ...e}), nieuw = l => ({...l, begin:{x2:l.x1, y2:l.y1, zicht:1}}), Z = reeks(3).map(i => stap(i, [1, i], [1, i + 1], 1)), O = reeks(2).map(i => stap(i + 3, [1 + i, 3], [2 + i, 3], 2)), man = (p, e = {}) => stip('man', ...p, {straal:9, tint:3, ...e});
 const wind = [{soort:'pijl', id:'w1', x1:330, x2:330, y1:74, y2:40}, t2('wn', 330, 32, 'noord', {grootte:16}), t2('wz', 330, 128, 'zuid', {grootte:16}), {soort:'pijl', id:'w2', x1:330, x2:330, y1:80, y2:112}, {soort:'pijl', id:'w3', x1:334, x2:362, y1:77, y2:77}, t2('wo', 376, 96, 'oost', {grootte:16})];
 return metMaat(MAAT, [
  {items:[...grond, ...school, man(P(1, 0)), ...wind]},
  {duur:2000, items:[...grond, ...school, ...Z.map((l, i) => ({...nieuw(l), fase:beurt(i, 3)})), man(P(1, 3)), ...wind, t2('n1', X - 22, Y + 2.5 * c, '3', V1), zin('z1', 'zuid is naar beneden')]},
  {duur:1800, items:[...grond, ...school, ...Z, ...O.map((l, i) => ({...nieuw(l), fase:beurt(i, 2)})), man(P(3, 3)), ...wind, t2('n1', X - 22, Y + 2.5 * c, '3', V1), t2('n2', X + 2.5 * c, Y + 4.3 * c, '2', V2), zin('z2', 'oost is naar rechts')]},
  {duur:1200, items:[...grond, ...school, ...Z, ...O, man(P(3, 3)), ...reeks(5).map(i => { const [x, y] = i < 3 ? P(1, i + .5) : P(i - 1.5, 3); return stip('t' + i, x, y, {straal:10, kleur:0, t:String(i + 1), letter:14, fase:beurt(i, 5)}); }), t2('c', 330, 110, '1 vak = 100 m', {grootte:18}), zin('z3', '5 × 100 = 500 m', NADRUK)]}
 ]);
})();

// ---- (6; 2) spiegelen in x = 4 ----
const spiegelen = (() => {
 const V = veld(70, 16, 32, 0, 8, 0, 5), P = V.P, as = lijn('spa', P(4, 0), P(4, 5), {tint:3, dik:5}), pA = stip('p', ...P(6, 2), {straal:8}), nA = t2('na', P(6, 2)[0] + 6, P(6, 2)[1] + 26, '(6; 2)', {grootte:18}), nx = t2('nx', P(4, 0)[0], 196, 'x = 4', {grootte:18});
 const hopv = (id, a, b, tint, e = {}) => ({soort:'hop', id, x1:P(a, 2)[0], x2:P(b, 2)[0], y:P(0, 2)[1] + 10, n:2, v:1, bal:0, hoog:18, tint, ...e});
 return metMaat(MAAT, [
  {items:[...V.items, as, pA, nA, nx]},
  {duur:1400, items:[...V.items, as, hopv('h1', 6, 4, 1, {begin:{v:0, zicht:1}}), pA, nA, nx, zin('z1', '2 stappen tot de spiegelas')]},
  {duur:1800, items:[...V.items, as, hopv('h1', 6, 4, 1), hopv('h2', 4, 2, 2, {begin:{v:0, zicht:1}, fase:[0, .8]}), pA, nA, stip('q', ...P(2, 2), {straal:8, tint:2, fase:[.8, 1]}), nx, zin('z2', 'aan de andere kant ook 2 stappen')]},
  {duur:1000, items:[...V.items, as, lijn('vb', P(2, 2), P(6, 2), {dik:3}), recht('r', P(4, 2), 12, -12), pA, nA, stip('q', ...P(2, 2), {straal:8, tint:2}), t2('nq', P(2, 2)[0] - 6, P(2, 2)[1] + 26, '(2; 2)', {grootte:18, nadruk:true}), nx, zin('z3', 'even hoog, dus (2; 2)', NADRUK)]}
 ]);
})();

// ---- (4; 1) een kwartslag tegen de klok in ----
const draaien = (() => {
 const V = veld(18, 20, 28, -2, 5, -1, 5), P = V.P, O = P(0, 0), z = (id, y, t, e = {}) => t2(id, 308, y, t, {grootte:18, ...e});
 const h0 = lijn('h', O, P(4, 0)), v0 = lijn('v', P(4, 0), P(4, 1), {tint:2}), p0 = stip('p', ...P(4, 1), {straal:7}), n0 = t2('n0', P(4, 1)[0] + 4, P(4, 1)[1] - 12, '(4; 1)', {grootte:18}), dun = l => ({...l, zicht:.25});
 return metMaat(MAAT, [
  {items:[...V.items, h0, v0, p0, n0, z('a', 60, '4 naar rechts', V1), z('b', 92, '1 omhoog', V2)]},
  {duur:1600, items:[...V.items, dun(h0), dun(v0), lijn('h2', O, P(0, 4), {begin:{x2:P(4, 0)[0], y2:O[1], zicht:1}}), p0, n0, z('a2', 60, '4 rechts → 4 omhoog', {grootte:16, vlak:1}), zin('z1', 'draai de lange pijl een kwartslag')]},
  {duur:1600, items:[...V.items, dun(h0), dun(v0), lijn('h2', O, P(0, 4)), lijn('v2', P(0, 4), P(-1, 4), {tint:2, begin:{x2:P(0, 4)[0], y2:P(0, 5)[1], zicht:0}}), p0, n0, z('a2', 60, '4 rechts → 4 omhoog', {grootte:16, vlak:1}), z('b2', 92, '1 omhoog → 1 links', {grootte:16, vlak:2}), zin('z2', 'de korte draait mee')]},
  {duur:1400, items:[...V.items, dun(h0), dun(v0), lijn('h2', O, P(0, 4)), lijn('v2', P(0, 4), P(-1, 4), {tint:2}), lijn('s1', O, P(4, 1), {tint:3, dik:3, stippel:1}), lijn('s2', O, P(-1, 4), {tint:3, dik:3, stippel:1}), p0, n0, stip('q', ...P(-1, 4), {straal:7, tint:2}), t2('nq', P(-1, 4)[0] + 2, P(-1, 4)[1] - 12, '(−1; 4)', {grootte:18, nadruk:true}), z('c', 76, 'zelfde afstand', {grootte:18}), z('c2', 100, 'tot (0; 0)', {grootte:18}), zin('z3', 'beeldpunt (−1; 4)', NADRUK)]}
 ]);
})();

// ---- 9, 12 en 15: vierkanten op de zijden ----
const pythagoras = (() => {
 const u = 6.5, A = [150, 150], B = [150 + 12 * u, 150], C = [150, 150 - 9 * u], d = vorm('d', [A, B, C], {kleur:.2}), r = recht('r', A, 10, -10), a = vorm('qa', [A, C, [C[0] - 9 * u, C[1]], [A[0] - 9 * u, A[1]]], {kleur:.7, tint:2}), b = vorm('qb', [A, B, [B[0], B[1] + 12 * u], [A[0], A[1] + 12 * u]], {kleur:.7}), c = vorm('qc', [C, B, [B[0] + 9 * u, B[1] - 12 * u], [C[0] + 9 * u, C[1] - 12 * u]], {kleur:.7, tint:3});
 const m9 = t2('m9', A[0] + 14, A[1] - 26, '9', {grootte:18}), m12 = t2('m12', A[0] + 42, A[1] - 8, '12', {grootte:18}), z = (id, y, t, e = {}) => t2(id, 336, y, t, {grootte:20, ...e});
 const plat = (id, p) => ({begin:{punten:p, zicht:1}});
 return metMaat(MAAT, [
  {items:[d, r, m9, m12, t2('q', 208, 96, '?', {grootte:26})]},
  {duur:2000, items:[{...a, ...plat('a', [A, C, C, A]), fase:[0, .5]}, {...b, ...plat('b', [A, B, B, A]), fase:[.5, 1]}, d, r, t2('ta', A[0] - 32, A[1] - 24, '81', {fase:[.4, .5]}), t2('tb', A[0] + 42, A[1] + 48, '144', {fase:[.9, 1]}), z('a1', 150, '9² = 81', V2), z('b1', 184, '12² = 144', V1)]},
  {duur:1800, items:[a, b, {...c, ...plat('c', [C, B, B, C])}, d, r, t2('ta', A[0] - 32, A[1] - 24, '81'), t2('tb', A[0] + 42, A[1] + 48, '144'), t2('tc', 222, 78, '225', {fase:[.8, 1]}), z('c1', 150, '81 + 144', {grootte:20}), z('c2', 180, '= 225', {vlak:3})]},
  {duur:1000, items:[{...a, zicht:.25}, {...b, zicht:.25}, c, d, r, lijn('sz', C, B, {tint:3}), m9, m12, t2('tc', 222, 78, '225'), z('d1', 150, '√225 = 15'), z('d2', 184, '15 cm', NADRUK)]}
 ]);
})();

// ---- Overstaand 5, aanliggend 12 ----
const tangens = (() => {
 const u = 21, A = [40, 164], B = [40 + 12 * u, 164], C = [B[0], 164 - 5 * u], d = vorm('d', [A, B, C], {kleur:.15}), r = recht('r', B, -14, -14, {kleur:.3}), h = sector('s', A, 0, 22.62, 60, 3), nA = t2('nA', 24, 170, 'A'), ov = lijn('ov', B, C, {tint:2}), aa = lijn('aa', A, B), sc = lijn('sc', A, C, {tint:3}), z = (id, x, y, t, e = {}) => t2(id, x, y, t, {grootte:20, ...e});
 const t5 = z('t5', B[0] + 18, 118, '5'), t12 = z('t12', 170, 188, '12');
 return metMaat(MAAT, [
  {items:[d, r, h, nA, t5, t12]},
  {duur:2000, items:[d, r, h, {...groei(aa), fase:[.5, 1]}, {...groei(ov), fase:[0, .5]}, nA, t5, t12, z('o', 340, 60, 'overstaand', {vlak:2, grootte:18, fase:[.3, .5]}), z('a', 120, 212, 'aanliggend', {vlak:1, grootte:18, fase:[.8, 1]})]},
  {duur:1000, items:[d, r, h, aa, ov, nA, t5, t12, z('t', 120, 48, 'tan A ='), {soort:'breuk', id:'br', x:190, y:40, teller:'5', noemer:'12', grootte:24}, zin('z2', 'overstaand : aanliggend')]},
  {duur:1000, items:[d, r, h, aa, ov, nA, t5, t12, z('t', 120, 48, 'tan A ='), {soort:'breuk', id:'br', x:190, y:40, teller:'5', noemer:'12', grootte:24}, z('hk', 130, 154, '22,6°', {grootte:18}), zin('z3', 'inverse tangens: A ≈ 22,6°', NADRUK)]},
  {duur:1200, items:[d, r, h, aa, ov, groei(sc), nA, t5, t12, z('hk', 130, 154, '22,6°', {grootte:18}), z('sch', 146, 92, 'schuin', {vlak:3, grootte:18}), z('sn', 110, 34, 'sin = overstaand : schuin', {grootte:16}), z('cs', 110, 58, 'cos = aanliggend : schuin', {grootte:16}), zin('z4', 'de schuine zijde hoort bij sin en cos', {grootte:20})]}
 ]);
})();

export default {'rk.m.025': namen, 'rk.m.026': hoeken, 'rk.m.027': meten, 'rk.m.028': aanvullen, 'rk.m.042': tekenen, 'rk.m.033': route, 'rk.m.034': spiegelen, 'rk.m.035': draaien, 'rk.m.037': pythagoras, 'rk.m.038': tangens};
