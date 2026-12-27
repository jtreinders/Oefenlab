// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Inhoud en buitenoppervlak" en "Ruimtefiguren".
import {MAAT, reeks, beurt, tekst, somrij, metMaat, kader, doos, ovaal, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 228, t, {grootte:22, ...e}), som = (d, y = 228, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:.7, ...e});

// ---- Balk van 10 L, 2,5 dm lang en 2 dm hoog ----
const inhoud = (() => {
 const u = 52, X = 40, Y = 176, L = 2.5 * u, H = 2 * u, D = 1.1 * u, schijf = (k, e = {}) => doos('s' + k, X + k * D * .55, Y - k * D * .45, L, H, D, {tint:k ? 2 : 1, ...e}), z = (id, y, t, e = {}) => t2(id, 312, y, t, {grootte:20, ...e});
 const heel = (e = {}) => doos('d', X, Y, L, H, 2 * D, e), ml = t2('ml', X + L / 2, Y + 24, '2,5 dm', {grootte:20}), mh = t2('mh', 20, Y - H / 2 + 6, '2', {grootte:20}), mb = t => t2('mb' + t, X + L + D * .55 + 34, Y - D * .45 + 20, t, {grootte:20});
 return metMaat(MAAT, [
  {items:[...heel(), ml, mh, mb('?'), z('a', 60, '10 L')]},
  {duur:1600, items:[...heel({zicht:0}), ...reeks(10).flatMap(i => doos('k' + i, 44 + (i % 5) * 62, 104 + Math.floor(i / 5) * 72, 36, 36, 36, {fase:beurt(i, 10)})), ...reeks(10).map(i => t2('kt' + i, 62 + (i % 5) * 62, 92 + Math.floor(i / 5) * 72, '1 L', {grootte:16, fase:beurt(i, 10)})), zin('z1', '10 L = 10 dm³', NADRUK)]},
  {duur:1200, items:[...heel({vlak:{v:{tint:2, kleur:1}}}), ml, mh, t2('vk', X + L / 2, Y - H / 2 + 8, '5 dm²'), z('b', 60, 'voorkant:'), zin('z2', '2,5 × 2 = 5 dm²', NADRUK)]},
  {duur:2200, items:[...schijf(1, {fase:[.5, 1]}), ...schijf(0, {fase:[0, .5]}), ml, mh, t2('p1', X + L / 2, Y - H / 2 + 8, '5 L'), z('c', 60, 'schijf van 1 dm'), z('c2', 86, 'diep: 5 L'), mb('2 dm'), zin('z3', '10 : 5 = 2 dm breed', NADRUK)]}
 ]);
})();

// ---- Prisma: driehoek 5 bij 3, lengte 6 ----
const prisma = (() => {
 const u = 26, X = 34, Y = 178, a = 19, o = 9, drie = (k, e = {}) => vorm('t' + k, [[X + k * a, Y - k * o], [X + 5 * u + k * a, Y - k * o], [X + 2.5 * u + k * a, Y - 3 * u - k * o]], e);
 // Schijf k: voorkant k, en de twee zichtbare zijkanten naar k + 1.
 const schijf = (k, e = {}) => { const P = q => [[X + q * a, Y - q * o], [X + 5 * u + q * a, Y - q * o], [X + 2.5 * u + q * a, Y - 3 * u - q * o]], v = P(k), w = P(k + 1); return [vorm('r' + k, [v[1], w[1], w[2], v[2]], {kleur:.45, tint:k % 2 ? 2 : 1, ...e}), vorm('t' + k, v, {tint:k % 2 ? 2 : 1, ...e})]; };
 const alle = (f = () => ({})) => [5, 4, 3, 2, 1, 0].flatMap(k => schijf(k, f(k))), m5 = t2('m5', X + 2.5 * u, Y + 22, '5', {grootte:20}), m3 = {soort:'lijnstuk', id:'h3', x1:X + 2.5 * u, x2:X + 2.5 * u, y1:Y - 3 * u, y2:Y}, h3 = t2('m3', X + 2.5 * u + 12, Y - 26, '3', {grootte:20}), m6 = t2('m6', X + 5 * u + 3 * a + 18, Y - 3 * o + 16, '6', {grootte:20}), z = (id, y, t, e = {}) => t2(id, 318, y, t, {grootte:20, ...e});
 const egaal = () => ({tint:1});
 return metMaat(MAAT, [
  {items:[...alle(egaal), m5, m3, h3, m6]},
  {duur:1200, items:[...alle(k => ({tint:1, zicht:k ? .2 : 1})), m5, m3, h3, z('a', 70, '5 × 3 : 2'), zin('z1', 'driehoek: 7,5 cm²', NADRUK)]},
  {duur:1200, items:[...alle(k => ({tint:1, zicht:k ? .2 : 1})), m5, z('b', 60, 'plak van 1 cm'), z('b2', 86, '7,5 cm³'), zin('z2', '1 cm dik: 7,5 × 1 = 7,5 cm³')]},
  {duur:2600, items:[...alle(k => k ? {fase:beurt(k - 1, 5)} : {}), m5, m6, z('c', 60, '6 plakken'), zin('z3', '6 × 7,5 = 45 cm³', NADRUK)]},
  {duur:1400, items:[...doos('A', 40, 176, 7 * 18, 5 * 18, 4 * 18), ...doos('B', 54, 176 - 5 * 18 - 5, 6 * 18, 18, 3 * 18, {tint:2, begin:{zicht:0}}), t2('ta', 104, 138, 'A'), t2('tb', 108, 78, 'B', {grootte:18}), z('d', 90, 'A: 7 × 4 × 5 = 140', {vlak:1, grootte:15}), z('d2', 122, 'B: 6 × 3 × 1 = 18', {vlak:2, grootte:15}), zin('z4', 'los uitrekenen: 140 + 18 = 158 cm³', {grootte:20})]}
 ]);
})();

// ---- Kubus van 4 met een kubus van 2 erop gelijmd ----
const buiten = (() => {
 const u = 21, X = 30, Y = 190, G = e => doos('g', X, Y, 4 * u, 4 * u, 4 * u, e), KX = X + 2.1 * u, KY = Y - 4 * u - .9 * u * .9, K = (x, y, e) => doos('k', x, y, 2 * u, 2 * u, 2 * u, {tint:2, ...e});
 const vlek = (x, y, e = {}) => vorm('vl', [[x, y], [x + 2 * u, y], [x + 2 * u + 1.1 * u, y - .9 * u], [x + 1.1 * u, y - .9 * u]], {tint:3, kleur:1, ...e});
 const uit = (id, x0, y0, s, tint, t, f) => [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].map(([p, q], i) => vak(id + i, x0 + p * s, y0 + q * s, s, s, {tint, kleur:.6, t, letter:s > 30 ? 17 : 12, lijn:1.5, ...(f ? {fase:beurt(i, 6)} : {})}));
 return metMaat(MAAT, [
  {items:[...G(), ...K(236, 176), t2('a', X + 2 * u, Y + 22, '4 cm', {grootte:20}), t2('b', 236 + u, 198, '2 cm', {grootte:20})]},
  {duur:2000, items:[...G(), ...uit('u', 212, 38, 42, 1, '16', 1), zin('z1', '6 vlakken van 4 × 4: 96 cm²', V1)]},
  {duur:1800, items:[...G({zicht:.3}), ...K(60, 176), ...uit('w', 226, 70, 26, 2, '4', 1), zin('z2', '6 vlakken van 2 × 2: 24 cm²', V2)]},
  {duur:2200, items:[...G(), vlek(KX, KY), ...K(KX, KY - 18), t2('c', 300, 84, 'deze plek', {grootte:20}), t2('c2', 300, 110, 'verdwijnt 2 keer:', {grootte:20}), t2('c3', 300, 142, '2 × 4 = 8', {vlak:3}), zin('z3', 'onderkant klein, plek op groot')]},
  {duur:1400, items:[...G(), ...K(KX, KY), t2('d1', 300, 100, '96 + 24 = 120'), t2('d2', 300, 134, '120 − 8 = 112'), zin('z4', 'buitenoppervlak: 112 cm²', NADRUK)]}
 ]);
})();

// ---- Kegel met straal 3 en hoogte 8 ----
const kegel = (() => {
 const u = 17, R = 3 * u, H = 8 * u, cx = 96, Y = 182, zk = (id, y, t, e = {}) => t2(id, 300, y, t, {grootte:20, ...e});
 const keg = (e = {}) => [ovaal('kg', cx, Y, R, 12, {tint:2, kleur:.7, ...e}), vorm('kl', [[cx - R, Y], [cx, Y - H], [cx + R, Y]], {tint:2, ...e})];
 const cil = (v, e = {}) => [ovaal('cg', cx, Y, R, 12, {kleur:.6, ...e}), vorm('cv', [[cx - R, Y], [cx + R, Y], [cx + R, Y - H * v], [cx - R, Y - H * v]], {kleur:.6, ...e}), ovaal('cw', cx, Y - H * v, R, 12, {kleur:.4, ...e})], wand = [vorm('ww', [[cx - R, Y], [cx + R, Y], [cx + R, Y - H], [cx - R, Y - H]], {kleur:0, zicht:.35})];
 const r3 = t2('r3', 62, Y + 34, 'r = 3', {grootte:18}), h8 = t2('h8', 22, Y - H / 2, '8', {grootte:20});
 return metMaat(MAAT, [
  {items:[...keg(), h8, r3]},
  {duur:1200, items:[...keg({zicht:.3}), ovaal('gv', cx, Y, R, 12, {tint:1, kleur:1}), h8, r3, zk('a', 96, 'grondvlak = cirkel'), zin('z1', 'π × 3 × 3 ≈ 28,3 cm²', {x:236, nadruk:true})]},
  {duur:1600, items:[...cil(1, {begin:{zicht:0}}), h8, r3, zk('b', 80, 'cilinder met'), zk('b2', 106, 'dezelfde maten'), zin('z2', '28,3 × 8 ≈ 226,2 cm³', {x:236, nadruk:true})]},
  {duur:3000, items:[...wand, ...cil(1).map(it => ({...it, id:'n' + it.id, begin:it.id === 'cg' ? {} : it.id === 'cv' ? {punten:[[cx - R, Y], [cx + R, Y], [cx + R, Y], [cx - R, Y]], zicht:1} : {punten:ovaal('q', cx, Y, R, 12).punten, zicht:1}})), h8, ...reeks(3).map(i => vorm('p' + i, [[220 + i * 56, 60], [264 + i * 56, 60], [242 + i * 56, 128]], {tint:2, fase:beurt(i, 3)})), zk('c', 160, '3 kegels vullen'), zk('c2', 186, '1 cilinder')]},
  {duur:1200, items:[...keg(), h8, r3, zk('d', 96, '226,2 : 3 ≈ 75,4'), zin('z4', 'kegel ≈ 75,4 cm³', {x:236, nadruk:true})]}
 ]);
})();

// ---- Welk lichaam: 2 cirkels en een gebogen vlak ----
const herken = (() => {
 const cx = 110, R = 52, T = 56, B = 166, lijf = (e = {}) => vorm('l', [[cx - R, B], [cx + R, B], [cx + R, T], [cx - R, T]], {kleur:.35, ...e}), on = (e = {}) => ovaal('on', cx, B, R, 15, e), bo = (e = {}) => ovaal('bo', cx, T, R, 15, e), z = (id, y, t, e = {}) => t2(id, 298, y, t, e);
 return metMaat(MAAT, [
  {items:[on(), lijf(), bo(), z('a', 116, 'welk lichaam?')]},
  {duur:1600, items:[on({tint:2, kleur:1}), lijf({zicht:.35}), bo({tint:2, kleur:1}), z('b', 104, '2 cirkels', V2), z('b2', 140, 'plat', {grootte:20}), zin('z1', 'onder en boven een cirkel')]},
  {duur:2000, items:[on({tint:2, kleur:.35}), lijf({punten:[[196, B], [380, B], [380, T], [196, T]], kleur:.8}), bo({tint:2, kleur:.35}), t2('c', 288, 118, 'gebogen vlak'), zin('z2', 'rol de zijkant uit: 1 rechthoek')]},
  {duur:1600, items:[on({tint:2, kleur:.5}), lijf({kleur:.8}), bo({tint:2, kleur:.8}), z('d', 104, '2 cirkels', V2), z('d2', 140, '1 gebogen vlak', V1), zin('z3', 'dit is een cilinder', NADRUK)]}
 ]);
})();

// ---- Bouwplan: kolom 1 met stapels 1 (voor) en 3 (achter), kolom 2 met 2 (voor) en 0 ----
const aanzicht = (() => {
 const s = 34, X = 40, Y = 176, hok = (id, k, d, h, e = {}) => doos(id, X + k * s + d * s * .55, Y - d * s * .45 - h * s, s, s, s, e);
 const bouw = (f = () => ({})) => [...reeks(3).flatMap(h => hok('a' + h, 0, 1, h, f('a', h))), ...reeks(1).flatMap(h => hok('b' + h, 0, 0, h, f('b', h))), ...reeks(2).flatMap(h => hok('c' + h, 1, 0, h, f('c', h)))];
 const VX = 268, plat = (k, n, e = {}) => reeks(n).map(h => vak(`p${k}-${h}`, VX + k * s, Y - (h + 1) * s, s, s, {tint:k ? 2 : 1, ...e, ...(e.f ? {fase:beurt(h, n)} : {})})), k1 = t2('k1', X + s / 2, Y + 22, '1', {grootte:18}), k2 = t2('k2', X + 1.5 * s, Y + 22, '2', {grootte:18}), vv = t2('vv', VX + s, Y + 22, 'van voren', {grootte:18});
 return metMaat(MAAT, [
  {items:[...bouw(k => ({tint:k === 'c' ? 2 : 1})), k1, k2, t2('v', 300, 110, 'van voren?')]},
  {duur:1800, items:[...bouw(k => k === 'c' ? {tint:2, zicht:.2} : {tint:1}), k1, k2, ...plat(0, 3, {f:1}), vv, zin('z1', 'kolom 1: 1 en 3, hoogste is 3', NADRUK)]},
  {duur:1800, items:[...bouw(k => k === 'c' ? {tint:2} : {tint:1, zicht:.2}), k1, k2, ...plat(0, 3), ...plat(1, 2, {f:1}), vv, zin('z2', 'kolom 2: 2 en 0, hoogste is 2', NADRUK)]},
  {duur:900, items:[...bouw(k => ({tint:k === 'c' ? 2 : 1})), k1, k2, ...plat(0, 3), ...plat(1, 2), vv, kader('k', VX - 8, Y - 3 * s - 8, 2 * s + 16, 3 * s + 16), zin('z3', 'vooraanzicht: 3 hoog en 2 hoog')]}
 ]);
})();

// ---- Uitslag van een kubus: rij van 4 met boven en onder het tweede vierkant een vierkant ----
const uitslag = (() => {
 const s = 56, O = [90, 150], P = (x, y, z) => [O[0] + x * s + y * s * .5, O[1] - y * s * .42 - z * s];
 const plat = {a:[[-1, 0], [0, 0], [0, 1], [-1, 1]], b:[[0, 0], [1, 0], [1, 1], [0, 1]], c:[[1, 0], [2, 0], [2, 1], [1, 1]], d:[[2, 0], [3, 0], [3, 1], [2, 1]], e:[[0, 1], [1, 1], [1, 2], [0, 2]], f:[[0, -1], [1, -1], [1, 0], [0, 0]]};
 const dicht = {a:[[0, 0, 1], [0, 0, 0], [0, 1, 0], [0, 1, 1]], c:[[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0]], d:[[1, 0, 1], [0, 0, 1], [0, 1, 1], [1, 1, 1]], e:[[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], f:[[0, 0, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0]]};
 const half = {...dicht, d:[[1, 0, 1], [1, 0, 2], [1, 1, 2], [1, 1, 1]]};
 const v = (k, p, e = {}) => vorm(k, p.map(q => P(q[0], q[1], q[2] || 0)), {kleur:.45, ...e}), F = k => v(k, plat[k]);
 const nr = (id, x, y, t) => { const [a, b] = P(x, y, 0); return t2('n' + id, a, b + 7, t, {grootte:18}); };
 return metMaat(MAAT, [
  {items:[...'eabcdf'.split('').map(F), nr(1, -.5, .5, '1'), nr(2, .5, .5, '2'), nr(3, 1.5, .5, '3'), nr(4, 2.5, .5, '4')]},
  {duur:900, items:[...'eacdf'.split('').map(F), v('b', plat.b, {tint:2, kleur:1}), nr(1, -.5, .5, '1'), {...nr(2, .5, .5, 'bodem'), grootte:15}, nr(3, 1.5, .5, '3'), nr(4, 2.5, .5, '4'), zin('z1', 'het tweede vierkant is de bodem')]},
  {duur:2400, items:[F('e'), v('b', plat.b, {tint:2, kleur:1}), v('a', dicht.a, {kleur:.6}), v('c', dicht.c, {kleur:.6}), v('d', half.d, {kleur:.6}), F('f'), t2('u', 306, 80, 'zijkanten omhoog', {grootte:20}), zin('z2', '1 en 3: zijkant, 4: deksel')]},
  {duur:2400, items:[v('e', dicht.e, {tint:3}), v('b', plat.b, {tint:2, kleur:1}), v('a', dicht.a, {kleur:.6}), v('c', dicht.c, {kleur:.6}), v('d', half.d, {kleur:.6}), v('f', dicht.f, {tint:3, kleur:.6}), t2('u2', 306, 80, 'voor en achter', {grootte:20}), zin('z3', 'de losse vierkanten klappen op')]},
  {duur:1600, items:[v('e', dicht.e, {tint:3}), v('b', plat.b, {tint:2, kleur:1}), v('a', dicht.a, {kleur:.6}), v('c', dicht.c, {kleur:.6}), v('d', dicht.d, {kleur:.6}), v('f', dicht.f, {tint:3, kleur:.6}), t2('u3', 306, 80, 'niets dubbel'), t2('u4', 306, 110, '6 vlakken'), zin('z4', 'dit is een kubusuitslag', NADRUK)]}
 ]);
})();

export default {'rk.m.017': inhoud, 'rk.m.018': prisma, 'rk.m.019': buiten, 'rk.m.040': kegel, 'rk.m.030': herken, 'rk.m.031': aanzicht, 'rk.m.032': uitslag};
