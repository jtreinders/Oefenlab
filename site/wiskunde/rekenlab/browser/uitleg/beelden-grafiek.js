// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Grafieken" en "Kans".
import {MAAT, reeks, beurt, tekst, breuksom, stip, metMaat, kader, streep, assenstelsel, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 230, t, {grootte:22, ...e}), t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e});
const stippel = (id, x1, y1, x2, y2, e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, tint:2, dik:3, stippel:1, ...e}), groei = l => ({...l, begin:{x2:l.x1, y2:l.y1, zicht:1}});
/** Grafiek door punten [[x, y], …] als losse lijnstukken; f(i) geeft per stuk de extra's. */
const kromme = (id, A, p, f = () => ({})) => p.slice(1).map((q, i) => A.lijn(id + i, p[i], q, {dik:5, ...f(i)}));

// ---- Een as met 7 streepjes, hoogste gegeven 120 ----
const as = (() => {
 const X = 150, Y = 196, h = 28, lijn = [streep('as', X, Y, X, Y - 6 * h), ...reeks(7).map(i => streep('s' + i, X - 8, Y - i * h, X + 8, Y - i * h))], staaf = vak('st', X + 40, Y - 6 * h, 50, 6 * h, {kleur:.5, t:'120', letter:22});
 const ruimte = (i, e = {}) => vak('r' + i, X - 6, Y - (i + 1) * h, 12, h, {tint:2, kleur:.6, lijn:1, ...e}), z = (id, y, t, e = {}) => t2(id, 316, y, t, e);
 return metMaat(MAAT, [
  {items:[...lijn, staaf, t2('n0', X - 26, Y + 6, '0', {grootte:18}), z('q', 110, 'welke stap?')]},
  {duur:2000, items:[...reeks(6).map(i => ruimte(i, {fase:beurt(i, 6)})), ...lijn, staaf, t2('n0', X - 26, Y + 6, '0', {grootte:18}), ...reeks(6).map(i => t2('k' + i, 104, Y - (i + .5) * h + 6, String(i + 1), {grootte:16, vlak:2, fase:beurt(i, 6)})), z('a', 96, '7 streepjes', {grootte:20}), z('a2', 124, '6 stappen', NADRUK)]},
  {duur:900, items:[...reeks(6).map(i => ruimte(i)), ...lijn, staaf, t2('n0', X - 26, Y + 6, '0', {grootte:18}), z('b', 110, '120 : 6 = 20', NADRUK)]},
  {duur:2000, items:[...lijn, staaf, ...reeks(7).map(i => t2('n' + i, X - 26, Y - i * h + 6, String(i * 20), {grootte:18, ...(i ? {fase:beurt(i - 1, 6)} : {})})), z('c', 96, 'stap van 20', NADRUK), z('c2', 124, 'past precies', {grootte:20})]}
 ]);
})();

// ---- Lopen op een rooster: eerst opzij, dan omhoog ----
const lopen = (px, py) => {
 const A = assenstelsel({x:60, y:14, b:216, h:160, minx:0, maxx:6, miny:0, maxy:5}), P = [A.X(px), A.Y(py)], hx = (e = {}) => ({soort:'hop', id:'hx', x1:A.X(0), x2:A.X(px), y:A.Y(0) + 10, n:px, v:1, hoog:12, bal:0, tint:1, ...e}), omh = (e = {}) => A.lijn('om', [px, 0], [px, py], {tint:2, dik:5, ...e}), z = (id, y, t, e = {}) => t2(id, 340, y, t, {grootte:20, ...e});
 return {A, P, hx, omh, z};
};
const coordinaten = (() => {
 const {A, P, z, omh} = lopen(4, 2), p = stip('p', ...P, {straal:8}), nP = t2('nP', P[0] + 14, P[1] - 12, 'P');
 return metMaat(MAAT, [
  {items:[...A.items, p, nP, z('q', 100, 'P = (?; ?)')]},
  {duur:1800, items:[...A.items, A.lijn('op', [0, 0], [4, 0], {tint:1, dik:6, groei:true}), p, nP, z('a', 80, 'opzij: 4', V1), zin('z1', 'eerst x: 4 naar rechts')]},
  {duur:1600, items:[...A.items, A.lijn('op', [0, 0], [4, 0], {tint:1, dik:6}), omh({begin:{y2:A.Y(0), zicht:1}}), p, nP, z('a', 80, 'opzij: 4', V1), z('b', 114, 'omhoog: 2', V2), zin('z2', 'dan y: 2 omhoog')]},
  {duur:900, items:[...A.items, A.lijn('op', [0, 0], [4, 0], {tint:1, dik:6}), omh(), p, nP, z('c', 96, 'P = (4; 2)', NADRUK), zin('z3', 'eerst opzij, dan omhoog')]}
 ]);
})();
const plaatsen = (() => {
 const {A, P, z, hx, omh} = lopen(5, 3), b = (x, y) => stip('b', A.X(x), A.Y(y), {straal:8});
 return metMaat(MAAT, [
  {items:[...A.items, z('q', 60, '(5; 3)', {grootte:28})]},
  {duur:900, items:[...A.items, b(0, 0), z('q', 60, '(5; 3)', {grootte:28}), zin('z1', 'begin in (0; 0)')]},
  {duur:2400, items:[...A.items, hx({begin:{v:0, zicht:1}}), b(5, 0), z('q', 60, '(5; 3)', {grootte:28}), z('a', 110, '5 opzij', V1), zin('z2', '5 stappen naar rechts')]},
  {duur:1800, items:[...A.items, hx(), omh({begin:{y2:A.Y(0), zicht:1}}), {...b(5, 3), x:P[0], y:P[1]}, z('q', 60, '(5; 3)', {grootte:28}), z('a', 110, '5 opzij', V1), z('c', 146, '3 omhoog', V2), zin('z3', '3 omhoog: zet het punt', NADRUK)]}
 ]);
})();

// ---- Bij x = 4 hoort y = 4 ----
const aflezen = (() => {
 const A = assenstelsel({x:56, y:14, b:230, h:160, minx:0, maxx:8, miny:0, maxy:6}), K = kromme('k', A, [[0, 1], [2, 2], [4, 4], [6, 5], [8, 3]]), op = stippel('op', A.X(4), A.Y(0), A.X(4), A.Y(4)), opzij = stippel('oz', A.X(4), A.Y(4), A.X(0), A.Y(4)), z = (id, y, t, e = {}) => t2(id, 344, y, t, {grootte:20, ...e});
 const px = kader('kx', A.X(4) - 13, A.Y(0) + 5, 26, 24), p = stip('p', A.X(4), A.Y(4), {straal:7, tint:2});
 return metMaat(MAAT, [
  {items:[...A.items, ...K, z('q', 90, 'x = 4', V1), z('q2', 124, 'y = ?', V2)]},
  {duur:900, items:[...A.items, ...K, px, z('q', 90, 'x = 4', V1), zin('z1', 'zoek x = 4 op de x-as')]},
  {duur:1600, items:[...A.items, ...K, px, groei(op), {...p, fase:[.8, 1]}, z('q', 90, 'x = 4', V1), zin('z2', 'recht omhoog tot de grafiek')]},
  {duur:1600, items:[...A.items, ...K, px, op, groei(opzij), p, kader('ky', A.X(0) - 28, A.Y(4) - 12, 24, 24, {fase:[.8, 1]}), z('q', 90, 'x = 4', V1), z('q3', 124, 'y = 4', V2), zin('z3', 'dan opzij naar de y-as: 4', NADRUK)]}
 ]);
})();

// ---- Grootste waarde tussen x = 8 en x = 20 ----
const top = (() => {
 const A = assenstelsel({x:50, y:14, b:260, h:160, minx:0, maxx:24, miny:0, maxy:10, stapx:4, stapy:2}), pt = [[0, 3], [4, 9], [8, 4], [14, 7], [20, 2], [24, 5]], K = f => kromme('k', A, pt, f), gebied = (e = {}) => vak('geb', A.X(8), A.Y(10), A.X(20) - A.X(8), A.Y(0) - A.Y(10), {tint:2, kleur:.25, wit:0, rand:0, ...e}), binnen = i => i === 2 || i === 3, z = (id, y, t, e = {}) => t2(id, 354, y, t, {grootte:18, ...e});
 return metMaat(MAAT, [
  {items:[...A.items, ...K()]},
  {duur:1600, items:[gebied({begin:{b:0, zicht:1}}), ...A.items, ...K(i => binnen(i) ? {} : {zicht:.25}), z('a', 80, 'van 8'), z('a2', 104, 'tot 20'), zin('z1', 'kijk alleen naar dit stuk')]},
  {duur:1400, items:[gebied(), ...A.items, ...K(i => binnen(i) ? {} : {zicht:.25}), stip('t', A.X(14), A.Y(7), {straal:8, tint:2, begin:{x:A.X(8), y:A.Y(4), zicht:1}}), z('b', 80, 'hoogste'), z('b2', 104, 'hier: 7'), zin('z2', 'de hogere top links telt niet mee', {grootte:20})]},
  {duur:1600, items:[gebied(), ...A.items, ...K(i => binnen(i) ? {} : {zicht:.25}), groei(stippel('oz', A.X(14), A.Y(7), A.X(0), A.Y(7))), stip('t', A.X(14), A.Y(7), {straal:8, tint:2}), z('c', 92, 'y = 7', {grootte:22, nadruk:true}), zin('z3', 'lees af op de y-as: 7', NADRUK)]}
 ]);
})();

// ---- Toppen bij 2, 6 en 10: periode 4 ----
const periode = (() => {
 const A = assenstelsel({x:40, y:20, b:300, h:120, minx:0, maxx:12, miny:0, maxy:4, stapx:2}), f = x => 2 + 1.4 * Math.sin((x - 1) * Math.PI / 2), pt = reeks(49).map(i => [i / 4, f(i / 4)]), stijgt = i => Math.cos(((i + .5) / 4 - 1) * Math.PI / 2) > 0, K = g => kromme('k', A, pt, g), T = [2, 6, 10], toppen = (e = {}) => T.map((x, i) => stip('t' + i, A.X(x), A.Y(f(x)), {straal:7, tint:2, ...(e.f ? {fase:beurt(i, 3)} : {})}));
 const maat = (id, a, b, y, e = {}) => ({soort:'lijn', id, x1:A.X(a), x2:A.X(b), y1:y, y2:y, tint:3, dik:5, ...e});
 return metMaat(MAAT, [
  {items:[...A.items, ...K()]},
  {duur:2000, items:[...A.items, ...K(i => ({tint:stijgt(i) ? 1 : 2, fase:beurt(i, 48)})), t2('s', 120, 196, 'stijgt', V1), t2('d', 260, 196, 'daalt', V2)]},
  {duur:1400, items:[...A.items, ...K(), ...toppen({f:1}), zin('z1', 'toppen bij 2, 6 en 10')]},
  {duur:2000, items:[...A.items, ...K(), ...toppen(), ...T.map((x, i) => stippel('v' + i, A.X(x), A.Y(f(x)), A.X(x), 190, {tint:3})), {...groei(maat('m1', 2, 6, 190)), fase:[0, .5]}, {...groei(maat('m2', 6, 10, 190)), fase:[.5, 1]}, t2('n1', A.X(4), 184, '4', {grootte:20}), t2('n2', A.X(8), 184, '4', {grootte:20}), zin('z2', 'de periode is 4', NADRUK)]}
 ]);
})();

// ---- Van (12; 30) naar (20; 18) ----
const verandering = (() => {
 const A = assenstelsel({x:56, y:14, b:220, h:160, minx:8, maxx:24, miny:0, maxy:40, stapx:4, stapy:10}), a = [12, 30], b = [20, 18], L = A.lijn('l', a, b, {dik:5}), pa = stip('a', A.X(12), A.Y(30), {straal:7}), pb = stip('b', A.X(20), A.Y(18), {straal:7}), z = (id, y, t, e = {}) => t2(id, 340, y, t, {grootte:20, ...e});
 const opz = (e = {}) => A.lijn('h', [12, 30], [20, 30], {tint:3, dik:5, ...e}), neer = (e = {}) => A.lijn('v', [20, 30], [20, 18], {tint:2, dik:5, ...e}), lh = t2('lh', A.X(16), A.Y(30) - 10, '8', {grootte:18}), lv = t2('lv', A.X(20) + 24, A.Y(24) + 6, '−12', {grootte:18});
 return metMaat(MAAT, [
  {items:[...A.items, L, pa, pb, z('q', 70, '(12; 30)'), z('q2', 100, '(20; 18)')]},
  {duur:1600, items:[...A.items, L, neer({begin:{y2:A.Y(30), zicht:1}}), pa, pb, lv, z('za', 86, '18 − 30'), zin('z1', 'eind − begin = −12', V2)]},
  {duur:1600, items:[...A.items, L, neer(), opz({begin:{x2:A.X(12), zicht:1}}), pa, pb, lv, lh, z('zb', 86, '20 − 12'), zin('z2', 'lengte van het stuk: 8', {vlak:3})]},
  {duur:2600, items:[...A.items, {...L, zicht:.3}, ...reeks(8).flatMap(i => [A.lijn('sh' + i, [12 + i, 30 - 1.5 * i], [13 + i, 30 - 1.5 * i], {tint:3, dik:4, fase:beurt(i, 8)}), A.lijn('sv' + i, [13 + i, 30 - 1.5 * i], [13 + i, 28.5 - 1.5 * i], {tint:2, dik:4, fase:beurt(i, 8)})]), pa, pb, z('c', 74, '8 stapjes'), z('c2', 102, 'van −1,5'), zin('z3', '−12 : 8 = −1,5 per stap', NADRUK)]}
 ]);
})();

// ---- Top 12 bij 4 en 16 s, dal 4 ----
const amplitude = (() => {
 const A = assenstelsel({x:46, y:20, b:250, h:156, minx:0, maxx:20, miny:0, maxy:14, stapx:4, stapy:2}), f = t => 8 + 4 * Math.cos((t - 4) * Math.PI / 6), K = kromme('k', A, reeks(41).map(i => [i / 2, f(i / 2)])), t1 = stip('t1', A.X(4), A.Y(12), {straal:7, tint:2}), tt = stip('t2', A.X(16), A.Y(12), {straal:7, tint:2}), d = stip('d', A.X(10), A.Y(4), {straal:7, tint:3}), z = (id, y, t, e = {}) => t2(id, 348, y, t, {grootte:20, ...e});
 const mid = stippel('mid', A.X(0), A.Y(8), A.X(20), A.Y(8), {tint:1});
 return metMaat(MAAT, [
  {items:[...A.items, ...K]},
  {duur:1200, items:[...A.items, ...K, {...t1, fase:[0, .5]}, {...tt, fase:[.5, 1]}, zin('z1', 'toppen bij 4 s en 16 s')]},
  {duur:1600, items:[...A.items, ...K, t1, tt, A.lijn('p', [4, 13.2], [16, 13.2], {tint:2, dik:5, groei:true}), z('a', 60, '16 − 4'), zin('z2', 'periode: 12 seconden', V2)]},
  {duur:1600, items:[...A.items, ...K, t1, tt, d, stippel('s1', A.X(4), A.Y(12), A.X(20), A.Y(12)), stippel('s2', A.X(10), A.Y(4), A.X(20), A.Y(4), {tint:3}), A.lijn('h', [19, 4], [19, 12], {tint:3, dik:5, begin:{y2:A.Y(4), zicht:1}}), z('b', 80, 'top 12'), z('b2', 106, 'dal 4'), zin('z3', 'hoogteverschil: 12 − 4 = 8')]},
  {duur:1600, items:[...A.items, ...K, groei(mid), t1, tt, d, A.lijn('am', [16, 8], [16, 12], {tint:2, dik:6, begin:{y2:A.Y(8), zicht:1}, fase:[.5, 1]}), z('c', 80, '8 : 2 = 4', NADRUK), z('c2', 106, 'midden: 8', {grootte:18}), zin('z4', 'amplitude: 4 dm vanaf het midden', {grootte:20, nadruk:true})]}
 ]);
})();

// ---- 10.00 uur 12 graden, 11.00 uur 16 graden ----
const metingen = (() => {
 const A = assenstelsel({x:56, y:14, b:220, h:160, minx:9.5, maxx:11.5, miny:8, maxy:18, stapx:.5, stapy:2, xlabels:[[10, '10.00'], [10.5, '10.30'], [11, '11.00']]}), p1 = stip('p1', A.X(10), A.Y(12), {straal:8}), p2 = stip('p2', A.X(11), A.Y(16), {straal:8}), L = (e = {}) => A.lijn('l', [10, 12], [11, 16], {dik:4, ...e}), z = (id, y, t, e = {}) => t2(id, 342, y, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...A.items, p1, p2, z('q', 100, '2 metingen')]},
  {duur:2000, items:[...A.items, {...groei(stippel('a1', A.X(10), A.Y(12), A.X(9.5), A.Y(12))), fase:[0, .5]}, {...groei(stippel('a2', A.X(11), A.Y(16), A.X(9.5), A.Y(16))), fase:[.5, 1]}, p1, p2, z('a', 70, '12 °C'), z('a2t', 100, '16 °C'), zin('z1', 'lees de twee punten af')]},
  {duur:1400, items:[...A.items, A.lijn('h', [10, 12], [11, 12], {tint:3, dik:3}), A.lijn('v', [11, 12], [11, 16], {tint:2, dik:6, begin:{y2:A.Y(12), zicht:1}}), p1, p2, z('b', 86, '16 − 12'), zin('z2', 'toename: 4 °C', NADRUK)]},
  {duur:2000, items:[...A.items, L({begin:{x2:A.X(10), y2:A.Y(12), zicht:1}, fase:[0, .5]}), p1, p2, stip('s', A.X(10.5), A.Y(14), {straal:8, tint:2, kleur:.15, fase:[.6, 1]}), stippel('s1', A.X(10.5), A.Y(14), A.X(9.5), A.Y(14), {fase:[.6, 1]}), z('c', 74, '14 °C?'), z('c2', 100, 'niet gemeten', {grootte:16}), zin('z3', 'tussen de punten: een schatting')]}
 ]);
})();

// ---- 12 fiches, 3 sterren ----
const kans = (() => {
 const ster = (i, p, e = {}) => stip('f' + i, p[0], p[1], {straal:18, tint:i % 4 === 0 ? 2 : 1, kleur:i % 4 === 0 ? 1 : .3, t:i % 4 === 0 ? '★' : '', letter:22, ...e}), door = i => [72 + (i % 4) * 46, 50 + Math.floor(i / 4) * 46], zak = {soort:'vat', id:'zak', x:141, y:176, b:216, h:156}, groep = i => [56 + Math.floor(i / 4) * 122 + ((i % 4) % 2) * 42, 70 + Math.floor((i % 4) / 2) * 42], z = (id, y, t, e = {}) => t2(id, 322, y, t, e);
 return metMaat(MAAT, [
  {items:[zak, ...reeks(12).map(i => ster(i, door(i))), z('q', 100, 'kans op ★?')]},
  {duur:1400, items:[zak, ...reeks(12).map(i => ster(i, door(i), i % 4 ? {} : {straal:21})), z('a', 80, 'gunstig: 3', {vlak:2, grootte:20}), z('b', 120, 'mogelijk: 12', {vlak:1, grootte:20})]},
  {duur:2000, items:[...reeks(12).map(i => ster(i, groep(i))), ...reeks(3).map(g => kader('k' + g, 30 + g * 122, 44, 94, 94, {fase:[.6, 1]})), ...breuksom([['br', ['3', '12'], {nadruk:'teller'}], ['i', '='], ['br2', ['1', '4'], {nadruk:'teller'}]], {y:186, grootte:28})]},
  {duur:1800, items:[vak('b0', 30, 84, 340, 36, {kleur:.12, lijn:2.5}), vak('b1', 30, 84, 85, 36, {tint:2, begin:{b:0, zicht:1}}), ...[['0', 0], ['1/2', .5], ['1', 1]].map(([t, v], i) => t2('l' + i, 30 + 340 * v, 146, t, {grootte:18})), t2('w0', 46, 70, 'onmogelijk', {grootte:15, anker:'middle'}), t2('w1', 356, 70, 'zeker', {grootte:15}), t2('p', 115, 170, '25%', {grootte:22, vlak:2}), zin('z3', '1/4 = 0,25 = 25%: kleine kans', NADRUK)]}
 ]);
})();

// ---- Twee dobbelstenen, som 8 ----
const dobbel = (() => {
 const c = 28, X = 60, Y = 38, hok = (i, e = {}) => { const a = i % 6, b = Math.floor(i / 6); return vak('h' + i, X + a * c, Y + b * c, c, c, {lijn:1.2, kleur:0, letter:15, ...e}); }, s = i => (i % 6) + Math.floor(i / 6) + 2, acht = i => s(i) === 8, rand = [...reeks(6).map(i => t2('a' + i, X + (i + .5) * c, Y - 8, String(i + 1), {grootte:17, vlak:1})), ...reeks(6).map(i => t2('b' + i, X - 16, Y + (i + .5) * c + 6, String(i + 1), {grootte:17, vlak:2}))], z = (id, y, t, e = {}) => t2(id, 316, y, t, {grootte:20, ...e}), nr = reeks(36).filter(acht);
 return metMaat(MAAT, [
  {items:[vak('d1', 90, 70, 70, 70, {kleur:.3, t:'?', letter:34}), vak('d2', 200, 70, 70, 70, {tint:2, kleur:.3, t:'?', letter:34}), zin('z', 'samen 8 gooien: hoe groot is de kans?', {grootte:20})]},
  {duur:2000, items:[...reeks(36).map(i => hok(i, {fase:beurt(Math.floor(i / 6), 6)})), ...rand, z('zr', 100, '6 rijen van 6'), zin('z1', '6 × 6 = 36 mogelijke worpen', NADRUK)]},
  {duur:2600, items:[...reeks(36).map(i => hok(i, {t:String(s(i)), ...(acht(i) ? {tint:3, kleur:1, fase:beurt(nr.indexOf(i), 5)} : {zicht:.55})})), ...rand, z('zs', 80, 'som 8:'), z('zv', 110, '5 vakjes', {vlak:3}), zin('z2', '(2,6) en (6,2) tellen allebei')]},
  {duur:900, items:[...reeks(36).map(i => hok(i, acht(i) ? {tint:3, kleur:1, t:'8'} : {})), ...rand, ...breuksom([['k', 'kans ='], ['br', ['5', '36'], {nadruk:'teller'}]], {x:316, y:110, grootte:26}), zin('z3', '5 gunstig van de 36')]}
 ]);
})();

// ---- Rad met 0, 0, 2 en 10 euro ----
const rad = (() => {
 const V = [0, 0, 2, 10], cx = 88, cy = 104, R = 72, punt = (i, e = {}) => ({soort:'taartpunt', id:'p' + i, cx, cy, straal:R, van:i * 90, tot:(i + 1) * 90, tint:V[i] ? 2 : 1, kleur:V[i] ? .8 : .2, ...e}), n = V.map((v, i) => t2('n' + i, cx + [36, 36, -36, -36][i], cy + [-28, 42, 42, -28][i], String(v)));
 const munt = (i, p, e = {}) => stip('m' + i, p[0], p[1], {straal:11, tint:2, t:'1', letter:13, ...e}), kol = i => 218 + i * 48, hoop = k => k < 2 ? [kol(2), 150 - k * 23] : [kol(3) + (k % 2 ? 12 : -12), 150 - Math.floor((k - 2) / 2) * 23], eerlijk = k => [kol(k % 4), 150 - Math.floor(k / 4) * 23], voet = V.map((v, i) => t2('v' + i, kol(i), 186, (i + 1) + 'e', {grootte:17}));
 return metMaat(MAAT, [
  {items:[...reeks(4).map(i => punt(i)), ...n, t2('q', 290, 110, 'gemiddeld?')]},
  {duur:1400, items:[...reeks(4).map(i => punt(i, {uit:6, fase:beurt(i, 4)})), ...n, t2('a', 290, 92, '4 gelijke vakken', {grootte:20}), t2('a2', 290, 124, 'elk kans 1/4', NADRUK)]},
  {duur:2400, items:[...reeks(4).map(i => punt(i)), ...n, ...reeks(12).map(k => munt(k, hoop(k), {fase:beurt(k, 12)})), ...voet, zin('z2', '4 draaien: 0 + 0 + 2 + 10 = 12', {grootte:20})]},
  {duur:2400, items:[...reeks(4).map(i => punt(i)), ...n, ...reeks(12).map(k => munt(k, eerlijk(k), {fase:beurt(k, 12)})), ...voet, t2('g', 290, 74, '3 per draai', NADRUK), zin('z3', '12 : 4 = 3 euro gemiddeld', NADRUK)]}
 ]);
})();

export default {'rk.b.005': as, 'rk.b.006': coordinaten, 'c.point': plaatsen, 'c.interpret': aflezen, 'rk.b.011': top, 'rk.b.012': periode, 'rk.b.013': verandering, 'rk.b.019': amplitude, 'rk.b.022': metingen, 'rk.b.030': kans, 'rk.b.031': dobbel, 'rk.b.032': rad};
