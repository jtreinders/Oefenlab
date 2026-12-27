// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Kommagetallen": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, stip, metMaat, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
/** Plaatswaardekaart van losse cellen met cijfers die kunnen schuiven. koppen: tekst per kolom; komma na kolom k. */
const kaart = (X, Y, C, koppen, na, nu = -1, tint = 1) => [
 ...koppen.map((k, i) => vak('kop' + i, X + i * C, Y, C, 28, {kleur:i === nu ? 1 : .3, tint:i === nu ? tint : 1, t:k, letter:18, lijn:1.5})), ...koppen.map((k, i) => vak('cel' + i, X + i * C, Y + 28, C, 46, {kleur:0, lijn:1.5})),
 tekst('komma', X + na * C, Y + 66, ',', {grootte:40, nadruk:true})];
const cijfer = (id, X, Y, C, k, t, e = {}) => tekst(id, X + (k + .5) * C, Y + 62, t, {grootte:30, ...e});

// ---- De 4 in 57,004: inzoomen op een hele ----
const waarde = (() => {
 const X = 14, Y = 20, C = 40, K = ['T', 'E', 't', 'h', 'd'], kk = (nu) => [...kaart(X, Y, C, K, 2, nu, 2), ...[...'57004'].map((c, i) => cijfer('c' + i, X, Y, C, i, c, i === 4 && nu === 4 ? {vlak:2} : {}))];
 const Z = {x:244, y:36, z:140}, heel = (id, e = {}) => vak(id, Z.x, Z.y, Z.z, Z.z, {kleur:0, wit:0, lijn:3, ...e});
 const strook = (id, f = () => ({})) => reeks(10).map(i => vak(id + i, Z.x + i * 14, Z.y, 14, Z.z, {kleur:0, lijn:1.5, ...f(i)}));
 // Vergroten: het eerste stukje groeit uit tot het hele vak.
 const groei = {begin:{b:14, zicht:1}, fase:[0, .4]}, zin = (id, t, e = {}) => tekst(id, 314, 206, t, {grootte:20, ...e}), links = (id, t, e = {}) => tekst(id, 114, 140, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:kk(-1)},
  {duur:1800, items:[...kk(2), heel('h1'), ...strook('a', i => ({fase:beurt(i, 10, .3, 1)})), zin('z1', '1 stukje = 0,1'), links('l1', '0 tienden')]},
  {duur:2200, items:[...kk(3), vak('zoom1', Z.x, Z.y, Z.z, Z.z, {kleur:.3, rand:0, ...groei}), ...strook('b', i => ({wit:0, fase:beurt(i, 10, .4, 1)})), heel('h1'), zin('z2', '1 stukje = 0,01'), links('l2', '0 honderdsten')]},
  {duur:2200, items:[...kk(4), vak('zoom2', Z.x, Z.y, Z.z, Z.z, {kleur:.3, rand:0, ...groei}), ...strook('f', i => ({wit:0, fase:beurt(i, 10, .4, 1)})), heel('h1'), zin('z3', '1 stukje = 0,001')]},
  {duur:1600, items:[...kk(4), vak('zoom2', Z.x, Z.y, Z.z, Z.z, {kleur:.3, rand:0}), ...strook('f', i => i < 4 ? {kleur:1, tint:2, fase:beurt(i, 4)} : {wit:0}), heel('h1'), zin('z4', '4 duizendsten'), tekst('u', 114, 150, '0,004', {grootte:36, nadruk:true, fase:[.7, 1]})]}
 ]);
})();

// ---- 18,007 en 18,07: hoeveel duizendsten? ----
const vergelijken = (() => {
 const D = 28, X = 20, rij = (id, y, t, f = () => ({})) => [...t].map((c, i) => tekst(id + i, X + (i < 2 ? i : i - .35) * D + (i === 2 ? -4 : i > 2 ? -6 : 0) + 14, y, c, {grootte:34, ...f(i)}));
 const veld = (id, x, y, n, tint, tel) => reeks(100).map(i => vak(id + i, x + (i % 10) * 9, y + Math.floor(i / 10) * 9, 9, 9, {lijn:.7, tint, kleur:i < n ? 1 : 0, ...(tel && i < n ? {fase:beurt(i, n)} : {})}));
 const zin = (id, t, e = {}) => tekst(id, 200, 228, t, {grootte:24, ...e});
 const A = f => rij('a', 66, '18,007', f), B = (t, f) => rij('b', 166, t, f);
 const heel = i => i < 2 ? V1 : {};
 return metMaat(MAAT, [
  {items:[...A(), ...B('18,07'), tekst('q', 104, 118, '?', {grootte:30, nadruk:true})]},
  {duur:900, items:[...A(heel), ...B('18,07', heel), tekst('q', 104, 118, '?', {grootte:30, nadruk:true}), zin('z1', 'allebei 18 helen')]},
  {duur:1000, items:[...A(), ...B('18,070', i => i === 5 ? {...V2, fase:[.2, 1]} : {}), tekst('q', 104, 118, '?', {grootte:30, nadruk:true}), zin('z2', '18,07 = 18,070')]},
  {duur:2600, items:[...A(), ...B('18,070'), ...veld('v', 214, 14, 7, 1, true), ...veld('w', 214, 114, 70, 2, true), tekst('t7', 350, 62, '7', {grootte:30, vlak:1}), tekst('t70', 350, 164, '70', {grootte:30, vlak:2, fase:[.8, 1]}), zin('z3', '1 hokje = 1 duizendste')]},
  {duur:900, items:[...A(), ...B('18,070'), tekst('q2', 104, 118, 'is minder dan', {grootte:20, nadruk:true}), ...veld('v', 214, 14, 7, 1), ...veld('w', 214, 114, 70, 2), tekst('t7', 350, 62, '7', {grootte:30, vlak:1}), tekst('t70', 350, 164, '70', {grootte:30, vlak:2}), zin('z4', '18,007 < 18,07', NADRUK)]}
 ]);
})();

// ---- 48,9823 afronden op één decimaal ----
const afronden = (() => {
 const schrijf = v => v.toFixed(Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? 1 : 2).replace('.', ','), L = getallenlijn({min:48.9, max:49, per:.05, kort:.01, y:148, x:44, b:312, grootte:20, schrijf});
 const get = f => [...'48,9823'].map((c, i) => tekst('g' + i, 112 + i * 29 - (i > 2 ? 8 : 0), 46, c, {grootte:38, ...f?.(i)}));
 const bal = (v, e = {}) => stip('bal', L.pos(v), 136, {straal:11, ...e}), zin = (id, t, e = {}) => tekst(id, 200, 224, t, {grootte:22, ...e});
 const midden = {soort:'lijnstuk', id:'mid', x1:L.pos(48.95), x2:L.pos(48.95), y1:86, y2:158};
 return metMaat(MAAT, [
  {items:get()},
  {duur:900, items:[...get(i => i === 3 ? V1 : {}), zin('z1', 'eerste cijfer na de komma: tienden')]},
  {duur:1200, items:[...get(i => i === 3 ? V1 : {}), ...L.items, bal(48.9823, {begin:{y:60, zicht:0}}), zin('z2', 'het wordt 48,9 of 49,0')]},
  {duur:1000, items:[...get(i => i === 3 ? V1 : i === 4 ? V2 : i > 4 ? {zicht:.35} : {}), ...L.items, midden, bal(48.9823), zin('z3', '8 is 5 of meer: naar boven')]},
  {duur:1600, items:[...get(i => i === 3 ? V1 : i > 3 ? {zicht:.25} : {}), ...L.items, midden, bal(49), {soort:'hop', id:'rol', x1:L.pos(48.9823), x2:L.pos(49), y:134, n:1, v:1, hoog:22, bal:0, tint:2, begin:{v:0, zicht:1}}, zin('z4', '9 + 1 = 10 tienden = 1 hele', NADRUK)]},
  {duur:900, items:[tekst('uit', 200, 50, '49,0', {grootte:44, nadruk:true}), ...L.items, bal(49), zin('z5', 'de 0 blijft staan: één decimaal')]}
 ]);
})();

// ---- 72,5 : 1000: de cijfers schuiven drie plaatsen ----
const schuiven = (() => {
 const X = 20, Y = 50, C = 60, K = ['T', 'E', 't', 'h', 'd', 'td'], basis = kaart(X, Y, C, K, 2);
 const get = (n, schuif) => [...'725'].map((c, i) => cijfer('c' + i, X, Y, C, i + n, c, {grootte:34, vlak:1, ...(schuif ? {fase:[.05, .95]} : {})}));
 const nul = (van, tot, nieuw) => reeks(tot - van).map(i => cijfer('n' + (van + i), X, Y, C, van + i, '0', {grootte:34, vlak:2, ...(nieuw?.includes(van + i) ? {fase:[.6, 1]} : {})}));
 const zin = (id, t, e = {}) => tekst(id, 200, 164, t, {grootte:26, ...e}), op = (id, t) => tekst(id, 200, 34, t, {grootte:24}), pijl = n => ({soort:'pijl', id:'p' + n, x1:X + 90, x2:X + 90 + n * C, y1:192, y2:192, begin:{x2:X + 92, zicht:0}});
 return metMaat(MAAT, [
  {items:[...basis, ...get(0), op('o', '72,5 : 1000')]},
  {duur:900, items:[...basis, ...get(0), op('o', '72,5 : 1000'), zin('z0', '1000 = 10 × 10 × 10')]},
  {duur:1400, items:[...basis, ...get(1, true), op('o1', ': 10'), zin('z1', '7,25'), pijl(1)]},
  {duur:1400, items:[...basis, ...get(2, true), ...nul(1, 2, [1]), op('o2', ': 10, en weer : 10'), zin('z2', '0,725'), {...pijl(2), id:'p1'}]},
  {duur:1400, items:[...basis, ...get(3, true), ...nul(1, 3, [2]), op('o3', ': 10, : 10 en : 10'), zin('z3', '0,0725', {nadruk:true, grootte:34}), {...pijl(3), id:'p1'}]},
  {duur:1800, items:[...basis, ...get(0, true), op('o4', '0,0725 × 1000'), zin('z4', '= 72,5'), {soort:'pijl', id:'terug', x1:X + 90 + 3 * C, x2:X + 90, y1:192, y2:192}]}
 ]);
})();

// ---- 3/25 = 12/100 = 0,12 ----
const breukkomma = (() => {
 const V = {x:20, y:20, c:19}, blokje = (b, extra = {}) => vak('b' + b, V.x + (b % 5) * 38, V.y + Math.floor(b / 5) * 38, 38, 38, {lijn:2.5, kleur:0, ...extra});
 const hok = (b, n, e = {}) => vak(`h${b}-${n}`, V.x + (b % 5) * 38 + (n % 2) * 19, V.y + Math.floor(b / 5) * 38 + Math.floor(n / 2) * 19, 19, 19, {lijn:1, kleur:b < 3 ? 1 : 0, ...e});
 const br = (id, x, t, n, e = {}) => ({soort:'breuk', id, x, y:100, teller:t, noemer:n, grootte:28, ...e}), zin = (id, t, e = {}) => tekst(id, 306, 180, t, {grootte:18, ...e});
 const honderd = f => reeks(25).flatMap(b => reeks(4).map(n => hok(b, n, f?.(b, n)))), rand = reeks(25).map(b => blokje(b, {wit:0, lijn:2}));
 const pijl = [{soort:'pijl', id:'pb', x1:274, x2:338, y1:74, y2:74, t:'× 4', fase:[.6, 1]}, {soort:'pijl', id:'po', x1:274, x2:338, y1:134, y2:134, t:'× 4', fase:[0, .4]}];
 return metMaat(MAAT, [
  {items:[br('a', 312, '3', '25')]},
  {duur:1400, items:[...reeks(25).map(b => blokje(b, b < 3 ? {kleur:1, fase:beurt(b, 3, .3, 1)} : {})), br('a', 312, '3', '25'), zin('z1', '3 van de 25 vakjes')]},
  {duur:2600, items:[...honderd(b => ({fase:beurt(b, 25, 0, .8)})), ...rand, br('a', 246, '3', '25'), br('b', 370, '?', '100'), ...pijl.slice(1), zin('z2', 'elk vakje in 4: 100')]},
  {duur:2000, items:[...honderd(), ...rand, ...reeks(12).map(i => tekst('n' + i, V.x + Math.floor(i / 4) * 38 + (i % 2) * 19 + 9.5, V.y + Math.floor((i % 4) / 2) * 19 + 14.5, String(i + 1), {grootte:13, fase:beurt(i, 12, 0, .8)})), br('a', 246, '3', '25'), br('b', 370, '12', '100', {nadruk:'teller', fase:[.7, 1]}), pijl[0], pijl[1], zin('z3', '3 × 4 = 12 hokjes')]},
  {duur:900, items:[...honderd(), ...rand, br('c', 262, '12', '100'), tekst('is', 312, 108, '=', {grootte:28}), tekst('u', 360, 110, '0,12', {grootte:32, nadruk:true}), zin('z4', '12 honderdsten')]},
  {duur:2000, items:[...honderd((b, n) => ({rand:.2, fase:[0, .5]})), ...rand.map((r, b) => ({...r, lijn:2.5})), br('d', 246, '12', '100'), br('e', 370, '3', '25', {nadruk:'teller', fase:[.6, 1]}), {soort:'pijl', id:'qb', x1:274, x2:338, y1:74, y2:74, t:': 4'}, {soort:'pijl', id:'qo', x1:274, x2:338, y1:134, y2:134, t:': 4'}, zin('z5', 'weer 25 vakjes')]}
 ]);
})();

export default {'rk.g.036': waarde, 'rk.g.037': vergelijken, 'rk.g.038': afronden, 'rk.g.042': schuiven, 'rk.g.043': breukkomma};
