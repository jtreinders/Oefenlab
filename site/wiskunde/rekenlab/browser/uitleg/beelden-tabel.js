// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Tabellen", "Groei, machten en omgekeerd evenredig" en "Patronen en stappenplannen".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, tabel, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 224, t, {grootte:22, ...e}), t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), som = (d, y = 224, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const hop = (id, x1, x2, y, e = {}) => ({soort:'hop', id, x1, x2, y, v:1, bal:0, hoog:-22, ...e});

// ---- Bij x = 5 hoort y = 10 ----
const aflezen = (() => {
 const X = 30, T = f => tabel('t', X, 70, [['x', '1', '2', '3', '4', '5', '6'], ['y', '2', '4', '6', '8', '10', '12']], {kop:46, cel:49, h:44, letter:22, f:(r, k) => k ? {kleur:0, ...f?.(r, k)} : {tint:r + 1, kleur:.35}});
 return metMaat(MAAT, [
  {items:[...T(), zin('z', 'welke y hoort bij x = 5?')]},
  {duur:1600, items:[...T((r, k) => r === 0 ? (k === 5 ? {tint:1, kleur:1} : {tint:1, kleur:.12}) : {}), kader('k', X + 46 + 4 * 49 - 3, 67, 55, 50, {begin:{x:X + 43, zicht:1}}), zin('z1', 'zoek x = 5')]},
  {duur:1400, items:[...T((r, k) => k === 5 ? {tint:r + 1, kleur:r ? .3 : 1} : {}), kader('k', X + 46 + 4 * 49 - 3, 67, 55, 94), zin('z2', 'kijk recht eronder')]},
  {duur:900, items:[...T((r, k) => k === 5 ? {tint:r + 1, kleur:1} : {}), kader('k', X + 46 + 4 * 49 - 3, 67, 55, 94), ...som([['a', 'x = 5', V1], ['b', 'dus'], ['c', 'y = 10', V2]], 218, 26, .7)]}
 ]);
})();

// ---- Weertabel: temperatuur om 09:35 ----
const waarde = (() => {
 const X = 34, Y = 18, R = [['tijd', 'temp. (°C)', 'wind (km/u)'], ['09:15', '13', '18'], ['09:35', '14', '21'], ['09:55', '16', '20'], ['10:15', '17', '24']], K = [84, 124, 124], kx = k => X + K.slice(0, k).reduce((a, b) => a + b, 0);
 const T = f => R.flatMap((rij, r) => rij.map((t, k) => vak(`c${r}-${k}`, kx(k), Y + r * 34, K[k], 34, {t, letter:r ? 19 : 16, lijn:1.5, kleur:r ? 0 : .3, ...f?.(r, k)})));
 return metMaat(MAAT, [
  {items:[...T(), zin('z', 'temperatuur om 09:35?')]},
  {duur:1600, items:[...T((r, k) => r === 2 ? {kleur:k ? .35 : 1} : {}), kader('kr', X - 4, Y + 68 - 2, 340, 38, {begin:{y:Y + 32, zicht:1}}), zin('z1', 'de rij van 09:35')]},
  {duur:1600, items:[...T((r, k) => k === 1 && r !== 2 ? {tint:2, kleur:r ? .3 : .8} : r === 2 ? {kleur:k ? .35 : 1} : {}), kader('kr', X - 4, Y + 68 - 2, 340, 38), kader('kk', kx(1) - 3, Y - 4, 130, 178), zin('z2', 'de kolom temperatuur')]},
  {duur:900, items:[...T((r, k) => r === 2 && k === 1 ? {tint:2, kleur:1, letter:24} : r === 0 && k === 1 ? {tint:2, kleur:.8} : {}), kader('kr', X - 4, Y + 68 - 2, 340, 38), kader('kk', kx(1) - 3, Y - 4, 130, 178), zin('z3', 'waar ze kruisen: 14 °C', NADRUK)]}
 ]);
})();

// ---- Dinsdag 128, vrijdag 213 ----
const verschil = (() => {
 const D = [['ma', 156], ['di', 128], ['wo', 171], ['do', 149], ['vr', 213]], T = f => D.map(([d, n], i) => [vak('d' + i, 34, 30 + i * 34, 60, 34, {t:d, letter:20, kleur:.3, lijn:1.5, ...f?.(i, 0)}), vak('n' + i, 94, 30 + i * 34, 84, 34, {t:String(n), letter:20, kleur:0, lijn:1.5, ...f?.(i, 1)})]).flat();
 const u = 1.5, kies = i => i === 1 ? {tint:2, kleur:1} : i === 4 ? {tint:1, kleur:1} : {}, X = 40;
 const v = vak('bv', X, 60, 213 * u, 40), d = vak('bd', X, 118, 128 * u, 40, {tint:2, t:'dinsdag 128', letter:20});
 const vt = t2('vt', X + 64 * u, 87, 'vrijdag 213', {grootte:20});
 return metMaat(MAAT, [
  {items:[...T(), t2('q', 292, 120, 'verschil?')]},
  {duur:1200, items:[...T(kies), t2('a', 292, 74, 'dinsdag 128', V2), t2('b', 292, 176, 'vrijdag 213', V1)]},
  {duur:1600, items:[{...v, begin:{x:34, y:166, b:144, h:34, zicht:0}}, {...d, begin:{x:34, y:64, b:144, h:34, zicht:0}}, vt, zin('z2', 'groot − klein: 213 − 128')]},
  {duur:2200, items:[v, d, vt, vak('gat', X + 128 * u, 118, 85 * u, 40, {kleur:0, t:'85', letter:22}), kader('k', X + 128 * u - 1, 56, 85 * u + 4, 106, {fase:[0, .4]}), t2('h1', X + 164 * u, 182, '+ 72', {grootte:18, fase:[.4, .7]}), t2('h2', X + 209 * u, 182, '+ 13', {grootte:18, fase:[.7, 1]}), t2('g1', X + 128 * u, 204, '128', {grootte:16, vet:false}), t2('g2', X + 200 * u - 8, 204, '200', {grootte:16, vet:false}), t2('g3', X + 213 * u + 16, 204, '213', {grootte:16, vet:false}), zin('z3', '72 + 13 = 85 bezoekers', {y:232, nadruk:true})]}
 ]);
})();

// ---- appel, peer, appel, banaan, peer turven ----
const turven = (() => {
 const A = ['appel', 'peer', 'appel', 'banaan', 'peer'], C = ['appel', 'banaan', 'peer'], tint = {appel:1, banaan:2, peer:3}, kaart = (i, e = {}) => vak('k' + i, 16 + i * 75, 22, 70, 32, {tint:tint[A[i]], t:A[i], letter:16, ...e}), rij = c => 82 + C.indexOf(c) * 38;
 const T = [...C.map((c, r) => vak('c' + r, 40, 82 + r * 38, 100, 38, {t:c, letter:18, tint:tint[c], kleur:.35, lijn:1.5})), ...C.map((c, r) => vak('t' + r, 140, 82 + r * 38, 120, 38, {kleur:0, lijn:1.5})), ...C.map((c, r) => vak('n' + r, 260, 82 + r * 38, 80, 38, {kleur:0, lijn:1.5}))];
 const hoeveelste = i => A.slice(0, i).filter(a => a === A[i]).length, streepje = (i, e = {}) => ({soort:'snede', id:'s' + i, x1:160 + hoeveelste(i) * 16, x2:160 + hoeveelste(i) * 16, y1:rij(A[i]) + 8, y2:rij(A[i]) + 30, nadruk:1, ...e});
 return metMaat(MAAT, [
  {items:[...A.map((a, i) => kaart(i)), t2('q', 200, 130, 'hoe vaak elk fruit?')]},
  {duur:1200, items:[...A.map((a, i) => kaart(i)), ...T, zin('z1', '3 soorten: 3 rijen')]},
  {duur:4000, items:[...A.map((a, i) => kaart(i, {kleur:.2, fase:beurt(i, 5)})), ...T, ...A.map((a, i) => streepje(i, {begin:{x1:51 + i * 75, x2:51 + i * 75, y1:32, y2:50, zicht:0}, fase:beurt(i, 5)})), zin('z2', 'elk antwoord één streepje')]},
  {duur:1400, items:[...A.map((a, i) => kaart(i, {kleur:.2})), ...T, ...A.map((a, i) => streepje(i)), ...['2', '1', '2'].map((n, r) => t2('a' + r, 300, 108 + r * 38, n, {fase:beurt(r, 3)})), zin('z3', '2 + 1 + 2 = 5: het klopt', NADRUK)]}
 ]);
})();

// ---- 2, −3, −8, ? ----
const aanvullen = (() => {
 const X = 60, C = 66, T = (v, f) => tabel('t', X, 56, [['x', '1', '2', '3', '4'], ['y', '2', '−3', '−8', v]], {kop:44, cel:C, h:44, letter:22, f:(r, k) => k ? {kleur:0, ...f?.(r, k)} : {tint:r + 1, kleur:.35}}), mx = k => X + 44 + (k - .5) * C;
 const h = (k, e = {}) => hop('h' + k, mx(k), mx(k + 1), 146, {tint:2, hoog:-24, ...e}), l = (k, e = {}) => t2('l' + k, mx(k + .5), 198, '− 5', {grootte:20, vlak:2, ...e});
 return metMaat(MAAT, [
  {items:[...T('?', (r, k) => r && k === 4 ? {tint:2, kleur:.4} : {}), zin('z', 'welke y ontbreekt?')]},
  {duur:2200, items:[...T('?', (r, k) => r && k === 4 ? {tint:2, kleur:.4} : {}), h(1, {begin:{v:0, zicht:1}, fase:[0, .4]}), l(1, {fase:[.3, .5]}), h(2, {begin:{v:0, zicht:1}, fase:[.5, .9]}), l(2, {fase:[.8, 1]})]},
  {duur:1000, items:[...T('?', (r, k) => r && k === 4 ? {tint:2, kleur:.4} : {}), h(1), l(1), h(2), l(2), zin('z2', 'steeds − 5', {y:36, nadruk:true})]},
  {duur:1600, items:[...T('−13', (r, k) => r && k === 4 ? {tint:2, kleur:1, fase:[.6, 1]} : {}), h(1), l(1), h(2), l(2), h(3, {begin:{v:0, zicht:1}, fase:[0, .6]}), l(3, {fase:[.5, .7]}), zin('z3', '−8 − 5 = −13', {y:36, nadruk:true})]}
 ]);
})();

// ---- 200 mg, elke dag de helft ----
const groeifactor = (() => {
 const W = [200, 100, 50, 25], cx = i => 62 + i * 92, G = (i, e = {}) => ({soort:'vat', id:'g' + i, x:cx(i), y:166, b:58, h:130, v:W[i] / 210, ...e}), n = (i, e = {}) => t2('n' + i, cx(i), 196, `${W[i]} mg`, {grootte:20, ...e}), d = i => t2('d' + i, cx(i), 26, i ? 'dag ' + i : 'start', {grootte:18}), p = (i, e = {}) => [t2('p' + i, cx(i) + 46, 90, '× 0,5', {grootte:17, vlak:2, ...e})];
 const stand = (k, nieuw = true) => [...reeks(k + 1).flatMap(i => [G(i, i === k && nieuw && k ? {begin:{x:cx(i - 1), v:W[i - 1] / 210, zicht:0}} : {}), d(i), n(i)]), ...reeks(k).flatMap(i => p(i))];
 return metMaat(MAAT, [
  {items:stand(0)},
  {duur:1600, items:[...stand(1), zin('z1', 'de helft blijft over: factor 0,5', {y:232})]},
  {duur:1600, items:[...stand(2), zin('z2', 'weer de helft: 100 × 0,5 = 50', {y:232})]},
  {duur:1600, items:[...stand(3), zin('z3', 'en nog eens: 50 × 0,5 = 25', {y:232})]},
  {duur:900, items:[...stand(3, false), kader('k', cx(3) - 38, 8, 76, 196), zin('z4', '200 × 0,5³ = 25 mg', {y:232, nadruk:true})]}
 ]);
})();

// ---- 2 × 2³ en 2 × wortel 4 ----
const machten = (() => {
 const s = 26, X = 44, Y = 160, kub = (g, x, y, z, e = {}) => ({soort:'kubus', id:`k${g}-${x}${y}${z}`, x:X + g * 120 + x * s + z * 10, y:Y - (y + 1) * s - z * 10, maat:s, diep:10, ...e}), blok = (g, e = {}) => [1, 0].flatMap(z => [0, 1].flatMap(y => [0, 1].map(x => kub(g, x, y, z, {...e, ...(e.fase ? {fase:beurt(x + 2 * y + 4 * (1 - z), 8)} : {})})))), z = (id, y, t, e = {}) => t2(id, 320, y, t, e);
 const teg = (g, e = {}) => reeks(4).map(i => vak(`t${g}-${i}`, 50 + g * 130 + (i % 2) * 36, 74 + Math.floor(i / 2) * 36, 36, 36, {tint:2, kleur:.6, ...e})), zij = (g, e = {}) => ({soort:'lijn', id:'zij' + g, x1:50 + g * 130, y1:146, x2:122 + g * 130, y2:146, tint:1, dik:7, ...e});
 return metMaat(MAAT, [
  {items:[t2('a', 110, 84, 'y = 2 × x³', {grootte:26, vlak:1}), t2('b', 290, 84, 'y = 2 × √x', {grootte:26, vlak:2}), t2('a2', 110, 136, 'x = 2', {grootte:22}), t2('b2', 290, 136, 'x = 4', {grootte:22})]},
  {duur:2000, items:[...blok(0, {fase:1}), z('c', 100, '2 × 2 × 2'), z('c2', 132, '= 8'), zin('z1', 'eerst de macht: 2³ = 8')]},
  {duur:1600, items:[...blok(0), ...blok(1).map(it => ({...it, begin:{x:it.x - 120, zicht:0}})), z('d', 100, '2 × 8'), z('d2', 132, '= 16', NADRUK), zin('z2', 'daarna keer 2')]},
  {duur:2000, items:[...teg(0), zij(0), zij(1, {begin:{x1:50, x2:122, zicht:0}, fase:[.5, 1]}), t2('w', 86, 178, '2', {grootte:20}), t2('w2', 216, 178, '2', {grootte:20, fase:[.8, 1]}), t2('v4', 86, 60, '4 tegels', {grootte:18}), z('e', 100, '√4 = 2'), z('e2', 132, '2 × 2 = 4', NADRUK), zin('z3', 'eerst de wortel, dan keer 2')]},
  {duur:1800, items:[...[[2, 1, 40, '1'], [16, 1, 100, '2'], [2, 2, 240, '1'], [4, 2, 300, '4']].flatMap(([v, tint, x, l], i) => [vak('s' + i, x, 176 - v * 8.5, 44, v * 8.5, {tint, begin:{y:176, h:0, zicht:1}, fase:beurt(i, 4)}), t2('sv' + i, x + 22, 176 - v * 8.5 - 8, String(v), {grootte:18, fase:beurt(i, 4)}), t2('sl' + i, x + 22, 198, 'x = ' + l, {grootte:16})]), zin('z4', 'de macht gaat veel harder', {y:228})]}
 ]);
})();

// ---- 36 meter werk: 3 mensen of 6 mensen ----
const omgekeerd = (() => {
 const s = 21, X = 66, plek = (i, n) => { const per = 36 / n; return [X + (i % per) * s, 38 + Math.floor(i / per) * s * (n === 3 ? 1.6 : 1.08)]; }, blok = (n, e) => reeks(36).map(i => { const [x, y] = plek(i, n), r = Math.floor(i / (36 / n)); return vak('b' + i, x, y, s, s, {lijn:1.2, tint:r % 2 ? 2 : 1, kleur:.7, ...(e ? {fase:beurt(r, n)} : {})}); });
 const man = (n, e = {}) => reeks(n).map(r => ({soort:'poppetje', id:'m' + r, x:44, y:plek(r * 36 / n, n)[1] + 6, maat:n === 3 ? .55 : .42, kleur:1, tint:r % 2 ? 2 : 1, ...e}));
 return metMaat(MAAT, [
  {items:[...reeks(36).map(i => vak('b' + i, 11 + (i % 18) * s, 70 + Math.floor(i / 18) * s, s, s, {lijn:1.2, kleur:.5})), t2('a', 200, 50, '36 meter werk'), zin('z', '3 mensen, of 6 mensen?')]},
  {duur:2200, items:[...blok(3, 1), ...man(3), t2('p', 356, 92, '12 elk', {grootte:20}), zin('z1', '3 × 12 = 36', NADRUK)]},
  {duur:2400, items:[...blok(6, 1), ...man(6), t2('p2', 250, 104, '6 elk', {grootte:20}), zin('z2', '6 × 6 = 36', NADRUK)]},
  {duur:1200, items:[...blok(6), ...man(6), t2('q1', 300, 74, 'mensen × 2', {grootte:20, vlak:1}), t2('q2', 300, 114, 'werk elk : 2', {grootte:20, vlak:2}), zin('z3', 'het product blijft 36')]}
 ]);
})();

// ---- 6, 9, 12: tel 3 op ----
const patroon = (() => {
 const N = [6, 9, 12, 15], c = 22, x = k => 32 + k * 94, y = i => 170 - Math.floor(i / 3) * c, stapel = (k, van = 0, e = {}) => reeks(N[k]).map(i => stip(`f${k}-${i}`, x(k) + (i % 3) * c, y(i), {straal:9.5, tint:i >= N[k] - 3 && k ? 2 : 1, ...(e.f && i >= N[k] - 3 ? {begin:{y:20, zicht:0}, fase:beurt(i - N[k] + 3, 3)} : e.f ? {begin:{x:x(k - 1) + (i % 3) * c, zicht:0}, fase:[0, .4]} : {})})), g = k => t2('g' + k, x(k) + c, 204, String(N[k])), plus = (k, e = {}) => t2('p' + k, x(k) + c + 47, 44, '+ 3', {grootte:20, vlak:2, ...e});
 const eerste3 = [0, 1, 2].flatMap(k => [...stapel(k), g(k)]);
 return metMaat(MAAT, [
  {items:[...eerste3.map(it => ({...it, tint:1})), t2('q', x(3) + c, 130, '?', {grootte:32})]},
  {duur:1600, items:[...eerste3, plus(0, {fase:[0, .5]}), plus(1, {fase:[.5, 1]}), t2('q', x(3) + c, 130, '?', {grootte:32}), zin('z1', '9 − 6 = 3 en 12 − 9 = 3', {y:234})]},
  {duur:2000, items:[...eerste3, plus(0), plus(1), plus(2), ...stapel(3, 0, {f:1}), g(3), zin('z2', 'regel “tel 3 op”: 12 + 3 = 15', {y:234, nadruk:true})]},
  {duur:1600, items:[...['6', '9', '12'].map((t, i) => vak('r1' + i, 70 + i * 62, 40, 54, 44, {t, letter:22, kleur:i > 1 ? 1 : .3})), ...['6', '9', '13,5'].map((t, i) => vak('r2' + i, 70 + i * 62, 118, 54, 44, {t, letter:i > 1 ? 18 : 22, tint:2, kleur:i > 1 ? 1 : .3})), t2('u1', 310, 70, 'tel 3 op', {grootte:20}), t2('u2', 310, 148, '× 1,5', {grootte:20}), zin('z3', '6 en 9 passen bij twee regels', {y:216})]}
 ]);
})();

// ---- Begin bij 4, tel 3 op zolang kleiner dan 11 ----
const algoritme = (() => {
 const s = 13, B = 178, W = [4, 7, 10, 13], x = i => 40 + i * 62, toren = (i, e = {}) => reeks(W[i]).map(k => vak(`t${i}-${k}`, x(i), B - (k + 1) * s + 0, 40, s, {lijn:1, tint:i && k >= W[i] - 3 ? 2 : 1, kleur:.8, ...(e.f ? (k >= W[i] - 3 ? {begin:{y:4, zicht:0}, fase:beurt(k - W[i] + 3, 3, .4, 1)} : {begin:{x:x(i - 1), zicht:0}, fase:[0, .4]}) : {})})), n = i => t2('n' + i, x(i) + 20, 200, String(W[i]), {grootte:20}), grens = [{soort:'lijnstuk', id:'gr', x1:28, x2:292, y1:B - 11 * s, y2:B - 11 * s}, t2('gt', 316, B - 11 * s + 6, '11', {grootte:20, nadruk:true})];
 const tot = k => reeks(k + 1).flatMap(i => [...toren(i), n(i)]), z = (id, y, t, e = {}) => t2(id, 336, y, t, {grootte:18, ...e});
 return metMaat(MAAT, [
  {items:[...tot(0), ...grens]},
  {duur:2200, items:[...tot(0), ...toren(1, {f:1}), n(1), ...grens, z('v', 100, '4 < 11: ja'), z('v2', 126, 'tel 3 op', V2), zin('z1', '4 + 3 = 7', {y:230})]},
  {duur:2200, items:[...tot(1), ...toren(2, {f:1}), n(2), ...grens, z('w', 100, '7 < 11: ja'), z('w2', 126, 'tel 3 op', V2), zin('z2', '7 + 3 = 10', {y:230})]},
  {duur:2200, items:[...tot(2), ...toren(3, {f:1}), n(3), ...grens, z('u', 100, '10 < 11: ja'), z('u2', 126, 'tel 3 op', V2), zin('z3', '10 + 3 = 13', {y:230})]},
  {duur:900, items:[...tot(3), ...grens, z('s', 100, '13 < 11: nee'), z('s2', 126, 'stop', NADRUK), zin('z4', 'uitkomst: 13', {y:230, nadruk:true})]}
 ]);
})();

// ---- A-B-D of A-C-D ----
const netwerk = (() => {
 const P = {A:[44, 100], B:[150, 36], C:[150, 164], D:[256, 100]}, L = [['A', 'B', 4], ['B', 'D', 7], ['A', 'C', 6], ['C', 'D', 3]], lijn = (i, aan, e = {}) => { const [a, b] = L[i]; return {soort:'lijn', id:'l' + i, x1:P[a][0], y1:P[a][1], x2:P[b][0], y2:P[b][1], dik:aan ? 8 : 3, tint:i < 2 ? 1 : 2, zicht:aan === 0 ? .3 : 1, ...e}; }, loop = (i, f) => { const [a] = L[i]; return {...lijn(i, 1), id:'w' + i, begin:{x2:P[a][0], y2:P[a][1], zicht:1}, fase:f}; };
 const kn = Object.entries(P).map(([n, [x, y]]) => stip('k' + n, x, y, {straal:17, kleur:0, t:n, letter:18})), g = L.map(([a, b, w], i) => { const x = (P[a][0] + P[b][0]) / 2, y = (P[a][1] + P[b][1]) / 2; return t2('g' + i, x, y + (i < 2 ? -12 : 26), `${w}`, {grootte:20}); });
 const s = 9, balk = (id, y, d, tint) => { let x = 288; return d.map((w, i) => { const it = vak(id + i, x, y, w * s, 26, {tint, t:String(w), letter:16, kleur:.8}); x += w * s; return it; }); };
 return metMaat(MAAT, [
  {items:[...reeks(4).map(i => lijn(i)), ...kn, ...g, t2('q', 336, 106, 'A naar D?', {grootte:20})]},
  {duur:2000, items:[...reeks(4).map(i => lijn(i, i < 2 ? undefined : 0)), loop(0, [0, .5]), loop(1, [.5, 1]), ...kn, ...g, ...balk('b', 60, [4, 7], 1), t2('s1', 336, 48, 'A–B–D', {grootte:18}), zin('z1', '4 + 7 = 11 km', V1)]},
  {duur:2000, items:[...reeks(4).map(i => lijn(i, i < 2 ? 0 : undefined)), loop(2, [0, .5]), loop(3, [.5, 1]), ...kn, ...g, ...balk('b', 60, [4, 7], 1), ...balk('c', 134, [6, 3], 2), t2('s1', 336, 48, 'A–B–D', {grootte:18}), t2('s2', 336, 122, 'A–C–D', {grootte:18}), zin('z2', '6 + 3 = 9 km', V2)]},
  {duur:1000, items:[...reeks(4).map(i => lijn(i, i < 2 ? 0 : 1)), ...kn, ...g, ...balk('b', 60, [4, 7], 1), ...balk('c', 134, [6, 3], 2), t2('s1', 336, 48, '11 km', {grootte:18}), t2('s2', 336, 122, '9 km', {grootte:18, nadruk:true}), zin('z3', 'A–C–D is de kortste', NADRUK)]}
 ]);
})();

export default {'c.read': aflezen, 'rk.b.001': waarde, 'rk.b.002': verschil, 'rk.b.003': turven, 'c.fill': aanvullen, 'rk.b.016': groeifactor, 'rk.b.017': machten, 'rk.b.018': omgekeerd, 'rk.b.033': patroon, 'rk.b.034': algoritme, 'rk.b.040': netwerk};
