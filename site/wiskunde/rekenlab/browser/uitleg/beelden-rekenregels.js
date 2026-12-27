// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Rekenen, Rekenregels en volgorde" en "Rekenen, Delers en veelvouden".
import {MAAT, reeks, beurt, tekst, somrij, stip} from './bouwstenen.js';

const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };
const kader = (id, x, y, b, h, extra = {}) => ({soort:'kader', id, x, y, b, h, ...extra});
const V1 = {vlak:1}, V2 = {vlak:2};

// ---- Bewerkingsvolgorde: 15 + 6 × 2 − 2 ----
const volgorde = (() => {
 const blauw = reeks(15).map(i => stip('a' + i, 40 + (i % 5) * 24, 110 + Math.floor(i / 5) * 24));
 const paar = (i, e = {}) => { const g = Math.floor(i / 2); return stip('b' + i, 216 + (g % 3) * 62 + (i % 2) * 22, 116 + Math.floor(g / 3) * 48, {tint:2, ...e}); };
 const dicht = (i, e = {}) => stip('b' + i, 170 + (i % 4) * 24, 110 + Math.floor(i / 4) * 24, {tint:2, ...e});
 const ring = e => reeks(6).map(g => kader('g' + g, 203 + (g % 3) * 62, 101 + Math.floor(g / 3) * 48, 48, 30, e(g)));
 const r = d => somrij(d, {y:50, grootte:34});
 return metMaat(MAAT, [
  {items:[...r([['a', '15', V1], ['p', '+'], ['x', '6 × 2'], ['m', '−'], ['d', '2']]), ...blauw, ...reeks(12).map(i => paar(i))]},
  {duur:1800, items:[...r([['a', '15', V1], ['p', '+'], ['x', '6 × 2', V2], ['m', '−'], ['d', '2']]), ...blauw, ...reeks(12).map(i => paar(i)), ...ring(g => ({fase:beurt(g, 6)})), tekst('o', 290, 222, '6 groepjes van 2 = 12', {grootte:20, nadruk:true})]},
  {duur:1400, items:[...r([['a', '15', V1], ['p', '+'], ['x', '12', V2], ['m', '−'], ['d', '2']]), ...blauw, ...reeks(12).map(i => dicht(i))]},
  {duur:1200, items:[...r([['a', '27'], ['m', '−'], ['d', '2']]), ...blauw, ...reeks(12).map(i => dicht(i)), kader('alles', 26, 94, 234, 78), tekst('o', 143, 206, '15 + 12 = 27', {grootte:24, nadruk:true})]},
  {duur:1600, items:[...r([['a', '27 − 2 ='], ['d', '25', {nadruk:true}]]), ...blauw, ...reeks(12).map(i => i < 10 ? dicht(i) : stip('b' + i, 320 + (i - 10) * 26, 158, {tint:2, zicht:.35, fase:beurt(i - 10, 2)}))]}
 ]);
})();

// ---- Verdeeleigenschap: 7 × 38 = 7 × 40 − 7 × 2 ----
const verdelen = (() => {
 const S = 8, X = 52, Y = 84, rij = 15;
 const lang = (extra = {}) => reeks(7).map(i => ({soort:'stuk', id:'r' + i, x:X, y:Y + i * rij, b:38 * S, h:rij, kleur:1, lijn:1, ...extra}));
 const stukje = (dx = 0, extra = () => ({})) => reeks(7).map(i => ({soort:'stuk', id:'s' + i, x:X + 38 * S + dx, y:Y + i * rij, b:2 * S, h:rij, kleur:1, tint:2, lijn:1, ...extra(i)}));
 const hoog = tekst('h', 32, Y + 60, '7', {grootte:26}), boven = (t, x = X + 19 * S) => tekst('bv', x, Y - 10, t, {grootte:22});
 const r = d => somrij(d, {y:38, grootte:28});
 return metMaat(MAAT, [
  {items:[...r([['a', '7 × 38 = ?']]), hoog, boven('38'), ...lang()]},
  {duur:1800, items:[...r([['a', '7 ×'], ['k', '(40 − 2)']]), hoog, boven('38'), ...lang(), ...stukje(0, i => ({begin:{b:0, zicht:1}, fase:beurt(i, 7)})), tekst('c', X + 39 * S, Y - 10, '2', {grootte:22, vlak:2})]},
  {duur:1000, items:[...r([['a', '7 × 40 = 280']]), hoog, boven('40', X + 20 * S), ...lang(), ...stukje(), kader('k', X - 4, Y - 4, 40 * S + 8, 7 * rij + 8)]},
  {duur:1600, items:[...r([['a', '7 × 40', V1], ['m', '−'], ['b', '7 × 2', V2]]), hoog, boven('38'), ...lang(), ...stukje(8, i => ({fase:beurt(i, 7)})), tekst('o', 200, 226, '7 × 2 = 14 te veel', {grootte:22, nadruk:true})]},
  {duur:1000, items:[...r([['a', '280', V1], ['m', '−'], ['b', '14', V2], ['u', '= 266', {nadruk:true}]]), hoog, boven('38'), ...lang()]}
 ]);
})();

// ---- Met en zonder haakjes: 3 + 4 × 5 en (3 + 4) × 5 ----
const haakjes = (() => {
 const D = 21, X = 230, Y = 86;
 const drie = (plek, extra = {}) => reeks(3).map(i => stip('a' + i, ...plek(i), extra));
 const los = i => [110, Y + 21 + i * D];
 const vier = (dy, extra = () => ({})) => reeks(20).map(i => { const k = i % 5, g = Math.floor(i / 5); return stip('b' + i, X + k * D, Y + (g + dy) * D, {tint:2, ...extra(i)}); });
 const r = d => somrij(d, {y:44, grootte:32});
 const rijen = (n, extra = () => ({})) => reeks(35).filter(i => i % 5 < n).map(i => { const g = Math.floor(i / 5), id = i % 5 ? 'n' + i : g < 3 ? 'a' + g : 'b' + (g - 3) * 5; return stip(id, 150 + (i % 5) * D, 78 + g * 22, {tint:g < 3 ? 1 : 2, ...extra(i)}); });
 return metMaat([400, 250], [
  {items:r([['a', '3', V1], ['p', '+'], ['x', '4 × 5']])},
  {duur:2000, items:[...r([['a', '3', V1], ['p', '+'], ['x', '4 × 5', V2]]), ...vier(0, i => ({fase:beurt(Math.floor(i / 5), 4)})), tekst('o', 272, 200, '4 rijen van 5 = 20', {grootte:22, nadruk:true})]},
  {duur:1200, items:[...r([['a', '3', V1], ['p', '+'], ['x', '20', V2], ['u', '= 23', {nadruk:true}]]), ...drie(los), ...vier(0)]},
  {duur:1400, items:[...r([['h1', '('], ['a', '3', V1], ['p', '+'], ['b', '4', V2], ['h2', ')'], ['c', '× 5']]), ...rijen(1), tekst('o', 262, 160, '3 + 4 = 7 rijen', {grootte:22, nadruk:true})]},
  {duur:2000, items:[...r([['a', '7 × 5 ='], ['u', '35', {nadruk:true}]]), ...rijen(5, i => i % 5 ? {begin:{x:150 + (i % 5 - 1) * D, zicht:0}, fase:beurt(i % 5 - 1, 4)} : {}), tekst('o', 318, 152, '7 rijen van 5', {grootte:18})]}
 ]);
})();

// ---- In stappen: 6 dozen met 2 boeken, 6 boeken uitgedeeld ----
const boeken = (() => {
 const doos = extra => reeks(6).map(i => ({soort:'stuk', id:'d' + i, x:22 + i * 61, y:66, b:52, h:56, wit:0, lijn:2.5, ...extra}));
 const boek = (i, plek, extra = {}) => ({soort:'stuk', id:'b' + i, b:15, h:38, kleur:1, ...plek, ...extra});
 const inDoos = i => ({x:31 + Math.floor(i / 2) * 61 + (i % 2) * 19, y:76}), plank = i => ({x:24 + i * 30, y:86});
 const r = d => somrij(d, {y:40, grootte:28});
 return metMaat(MAAT, [
  {items:[...doos(), ...reeks(12).map(i => boek(i, inDoos(i)))]},
  {duur:2200, items:[...r([['a', '6 × 2 ='], ['u', '12', V1]]), ...doos(), ...reeks(12).map(i => boek(i, inDoos(i))), ...reeks(6).map(i => tekst('n' + i, 48 + i * 61, 152, String(2 * i + 2), {grootte:22, fase:beurt(i, 6)}))]},
  {duur:1400, items:[...r([['a', '6 × 2 ='], ['u', '12', V1]]), ...reeks(12).map(i => boek(i, plank(i))), tekst('o', 200, 172, '12 boeken', {grootte:24})]},
  {duur:2200, items:[...r([['u', '12', V1], ['m', '−'], ['w', '6', V2]]), ...reeks(12).map(i => i < 6 ? boek(i, plank(i)) : boek(i, {x:plank(i).x, y:168}, {tint:2, fase:beurt(11 - i, 6)})), tekst('o', 296, 230, 'uitgedeeld', {grootte:20})]},
  {duur:900, items:[...r([['u', '12', V1], ['m', '−'], ['w', '6', V2], ['x', '= 6', {nadruk:true}]]), ...reeks(6).map(i => boek(i, plank(i))), ...reeks(6).map(i => tekst('n' + i, 31.5 + i * 30, 150, String(i + 1), {grootte:20}))]}
 ]);
})();

// ---- Een bewerking kiezen: 63 kaartjes in dozen van 9 ----
const kaartjes = (() => {
 const k = (i, plek, extra = {}) => ({soort:'stuk', id:'k' + i, b:13, h:13, kleur:1, lijn:1, ...plek, ...extra});
 const hoop = i => ({x:22 + (i % 21) * 17, y:20 + Math.floor(i / 21) * 17});
 const doosX = d => 14 + d * 54;
 const inDoos = i => { const d = Math.floor(i / 9), n = i % 9; return {x:doosX(d) + 3 + (n % 3) * 14, y:113 + Math.floor(n / 3) * 14}; };
 const doos = (n, extra = () => ({})) => reeks(n).map(d => ({soort:'stuk', id:'d' + d, x:doosX(d), y:110, b:48, h:48, wit:0, lijn:2.5, ...extra(d)}));
 const stand = (vol, extra = () => ({})) => reeks(63).map(i => k(i, i < vol * 9 ? inDoos(i) : hoop(i), extra(i)));
 return metMaat(MAAT, [
  {items:[...stand(0), tekst('o', 200, 140, '63 kaartjes', {grootte:26})]},
  {duur:1800, items:[...stand(1, i => i < 9 ? {fase:beurt(i, 9)} : {}), ...doos(1, () => ({fase:[0, .05]})), tekst('o', 240, 142, '9 in één doos', {grootte:24})]},
  {duur:900, items:[...stand(1), ...doos(1), tekst('o', 240, 142, '63 : 9', {grootte:38, nadruk:true})]},
  {duur:3600, items:[...stand(7, i => i > 8 ? {fase:beurt(i - 9, 54)} : {}), ...doos(7, d => d ? {fase:[(d - 1) / 6, (d - .8) / 6]} : {}), ...reeks(7).map(d => tekst('n' + d, doosX(d) + 24, 186, String(d + 1), {fase:d ? [(d - .2) / 6, d / 6] : [0, .1]}))]},
  {duur:800, items:[...stand(7), ...doos(7), ...reeks(7).map(d => tekst('n' + d, doosX(d) + 24, 186, String(d + 1))), tekst('o', 200, 56, '63 : 9 = 7 dozen', {grootte:32, nadruk:true})]}
 ]);
})();

// ---- Deelbaar: past 44 in rijen van 12? ----
const deelbaar = (() => {
 const f = (i, e = {}) => stip('f' + i, 62 + (i % 12) * 25, 34 + Math.floor(i / 12) * 28, e);
 const hoop = i => ({x:70 + (i % 11) * 26 + (Math.floor(i / 11) % 2) * 8, y:46 + Math.floor(i / 11) * 34});
 const tellers = (n, extra = () => ({})) => reeks(n).map(i => tekst('n' + i, 28, 41 + i * 28, String(12 * (i + 1)), {grootte:20, ...extra(i)}));
 return metMaat(MAAT, [
  {items:[...reeks(44).map(i => ({...f(i), ...hoop(i)})), tekst('o', 200, 206, '44 fiches', {grootte:28})]},
  {duur:2600, items:[...reeks(44).map(i => f(i, {fase:beurt(Math.floor(i / 12), 4)})), ...tellers(3, i => ({fase:[(i + .8) / 4, (i + 1) / 4]})), tekst('o', 200, 206, '3 × 12 = 36', {grootte:28})]},
  {duur:1000, items:[...reeks(44).map(i => f(i, {tint:i < 36 ? 1 : 2})), ...tellers(3), ...somrij([['s1', '44 − 36 ='], ['s2', '8', V2]], {y:184, grootte:28}), tekst('o', 200, 226, 'Rest 8: niet deelbaar', {grootte:22, nadruk:true})]},
  {duur:1600, items:[...reeks(44).map(i => f(i, {tint:i < 36 ? 1 : 2})), ...reeks(4).map(i => f(44 + i, {kleur:0, begin:{y:170, zicht:0}, fase:beurt(i, 4)})), ...tellers(4), tekst('o', 200, 200, 'Met 4 erbij is het 48 = 4 × 12', {grootte:22, nadruk:true})]}
 ]);
})();

// ---- ggd van 12 en 18, kgv van 4 en 6 ----
const ggdKgv = (() => {
 const S = 16.5, X = 48;
 const balk = (id, n, y, tint, maat, extra = {}) => reeks(n).map(i => { const g = Math.floor(i / maat); return {soort:'stuk', id:id + i, x:X + i * S + (maat > 1 ? g * 5 : 0), y, b:S, h:36, kleur:1, tint, lijn:1, rand:maat > 1 ? .25 : .5, ...extra}; });
 const om = (id, n, y, maat) => maat > 1 ? reeks(n / maat).map(g => ({soort:'stuk', id:`${id}m${maat}-${g}`, x:X + g * (maat * S + 5), y, b:maat * S, h:36, wit:0})) : [];
 const paar = maat => [...balk('a', 12, 34, 1, maat), ...balk('b', 18, 96, 2, maat), ...om('a', 12, 34, maat), ...om('b', 18, 96, maat), tekst('ta', 24, 60, '12', {grootte:24}), tekst('tb', 24, 122, '18', {grootte:24})];
 const G = {x:28, b:344}, gx = v => G.x + v * G.b / 13;
 const lijn = [{soort:'snede', id:'as', x1:G.x, y1:122, x2:G.x + G.b, y2:122}, ...reeks(14).map(v => ({soort:'snede', id:'v' + v, x1:gx(v), y1:116, x2:gx(v), y2:128}))];
 const hop = (id, stap, n, y, tint, extra = {}) => ({soort:'springer', id, x:G.x, y, b:12 * G.b / 13, stukken:12 / stap, v:n * stap / 12, hoog:34, tint, ...extra});
 const klein = (v, y, t, extra = {}) => tekst('g' + y + v, gx(v), y, t, {grootte:18, ...extra});
 return metMaat([400, 250], [
  {items:paar(1)},
  {duur:1200, items:[...paar(2), tekst('o', 200, 178, 'stukken van 2: past allebei', {grootte:22}), tekst('l', 200, 222, 'Delers van allebei: 1, 2, …', {grootte:20})]},
  {duur:1200, items:[...paar(3), tekst('o', 200, 178, 'stukken van 3: past ook', {grootte:22}), tekst('l', 200, 222, 'Delers van allebei: 1, 2, 3, …', {grootte:20})]},
  {duur:1200, items:[...paar(6), tekst('o', 200, 178, 'stukken van 6: past ook', {grootte:22}), tekst('l', 200, 222, 'Groter past niet: ggd = 6', {grootte:26, nadruk:true})]},
  {duur:3000, items:[...lijn, hop('p4', 4, 3, 112, 1, {begin:{v:0, zicht:1}}), ...[4, 8].map((v, i) => klein(v, 152, String(v), {vlak:1, fase:beurt(i, 3)})), klein(12, 152, '12', {vlak:1, fase:[.9, 1]}), tekst('o', 200, 40, 'sprongen van 4', {grootte:22})]},
  {duur:2600, items:[...lijn, hop('p4', 4, 3, 112, 1), ...[4, 8, 12].map(v => klein(v, 152, String(v), {vlak:1})), hop('p6', 6, 2, 112, 2, {hoog:62, begin:{v:0, zicht:1}}), ...[6, 12].map((v, i) => klein(v, 184, String(v), {vlak:2, fase:[(i + .8) / 2, (i + 1) / 2]})), tekst('o', 200, 232, 'eerste keer samen: kgv = 12', {grootte:22, nadruk:true, fase:[.9, 1]})]}
 ]);
})();

export default {
 'a.order': volgorde,
 'rk.g.018': verdelen,
 'rk.g.019': haakjes,
 'a.context': boeken,
 'rk.g.020': kaartjes,
 'rk.g.022': deelbaar,
 'rk.g.023': ggdKgv
};
