// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Negatieve getallen": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const min = v => String(v).replace('-', '−');
const hop = (id, L, van, naar, n, extra = {}) => ({soort:'hop', id, x1:L.pos(van), x2:L.pos(naar), y:L.y - 8, n, v:1, hoog:30, ...extra});

// ---- Vergelijken: −6, 6, 4 en −5. Oranje = onder nul, blauw = boven nul ----
const vergelijken = (() => {
 const L = getallenlijn({min:-8, max:8, per:2, y:140}), get = [-6, 6, 4, -5], plek = [92, 164, 236, 308];
 const kaart = (v, x, y, e = {}) => tekst('g' + v, x, y, min(v), {grootte:30, vlak:v < 0 ? 2 : 1, ...e});
 const boven = v => kaart(v, plek[get.indexOf(v)], 34), op = (v, e) => kaart(v, L.pos(v), 98, {grootte:22, ...e});
 const punt = (v, e = {}) => stip('p' + v, L.pos(v), 140, {straal:8, tint:v < 0 ? 2 : 1, ...e});
 const nul = kader('nul', L.pos(0) - 13, 124, 26, 54);
 const spring = v => hop('h' + v, L, 0, v, Math.abs(v), {tint:v < 0 ? 2 : 1, hoog:16, begin:{v:0, zicht:1}});
 const orde = [-6, -5, 4, 6];
 return metMaat(MAAT, [
  {items:[...get.map(boven), ...L.items]},
  {duur:900, items:[...get.map(boven), ...L.items, nul, tekst('l', 108, 216, 'onder nul', {grootte:20, vlak:2}), tekst('r', 292, 216, 'boven nul', {grootte:20, vlak:1})]},
  {duur:2400, items:[...[6, 4, -5].map(boven), ...L.items, spring(-6), op(-6, {fase:[.8, 1]}), tekst('o', 200, 216, '6 stappen naar links', {grootte:22})]},
  {duur:2200, items:[...[6, 4].map(boven), ...L.items, punt(-6), op(-6), spring(-5), op(-5, {x:L.pos(-5) + 8, fase:[.8, 1]}), tekst('o', 200, 216, '5 stappen: minder ver', {grootte:22})]},
  {duur:2600, items:[...L.items, punt(-6), punt(-5), op(-6), op(-5, {x:L.pos(-5) + 8}), {...spring(4), fase:[0, .4]}, {...spring(6), fase:[.45, .9]}, op(4, {fase:[.3, .45]}), op(6, {fase:[.8, 1]})]},
  {duur:1800, items:[...L.items, ...orde.map(v => punt(v)), ...orde.map((v, i) => kaart(v, 80 + i * 80, 58, {fase:beurt(i, 4, 0, .8)})), ...reeks(3).map(i => tekst('t' + i, 120 + i * 80, 58, '<', {grootte:28, fase:[.8, 1]})), {soort:'pijl', id:'pijl', x1:60, y1:212, x2:340, y2:212, t:'steeds groter'}]}
 ]);
})();

// ---- −6 − (−2): eerst met minfiches, dan op de getallenlijn ----
const aftrekken = (() => {
 const F = i => ({x:75 + i * 50, y:112}), min1 = (i, e = {}) => stip('m' + i, F(i).x, F(i).y, {straal:20, tint:2, t:'−1', letter:18, ...e});
 const som = (d, y = 44) => somrij(d, {y, grootte:32});
 const S = [['a', '−6', V2], ['k', '−'], ['b', '(−2)', V1]];
 const L = getallenlijn({min:-8, max:2, per:1, y:150});
 return metMaat(MAAT, [
  {items:som(S)},
  {duur:1800, items:[...som(S), ...reeks(6).map(i => min1(i, {fase:beurt(i, 6)})), tekst('o', 200, 178, '6 fiches van −1 zijn samen −6', {grootte:22, fase:[.8, 1]})]},
  {duur:2000, items:[...som(S), ...reeks(6).map(i => min1(i, i > 3 ? {y:180, zicht:.35, fase:beurt(i - 4, 2)} : {})), kader('weg', 250, 154, 100, 52, {fase:[0, .2]}), tekst('o2', 130, 190, '2 weghalen', {grootte:22, vlak:1})]},
  {duur:900, items:[...som([...S, ['i', '='], ['u', '−4', NADRUK]]), ...reeks(4).map(i => min1(i)), tekst('o3', 200, 178, 'Er blijven 4 fiches van −1 over', {grootte:22})]},
  {duur:900, items:[...som([['a5', '−6', V2], ['k5', '+'], ['b5', '2', V1]]), ...L.items, stip('p', L.pos(-6), 150, {straal:9, tint:2}), tekst('o4', 200, 222, 'min een min wordt plus', {grootte:22, nadruk:true})]},
  {duur:2200, items:[...som([['a5', '−6', V2], ['k5', '+'], ['b5', '2', V1]]), ...L.items, stip('p', L.pos(-6), 150, {straal:9, tint:2}), hop('h', L, -6, -4, 2, {begin:{v:0, zicht:1}, fase:[.1, .9]}), tekst('o5', L.pos(-5), 88, '+2', {grootte:22, fase:[.7, 1]})]},
  {duur:900, items:[...somrij([...S.map(([a, t, e]) => [a + '9', t, e]), ['i9', '= −4', NADRUK]], {y:44, grootte:32}), ...L.items, stip('p', L.pos(-6), 150, {straal:9, tint:2, zicht:.4}), hop('h', L, -6, -4, 2), kader('uit', L.pos(-4) - 17, 160, 34, 28)]}
 ]);
})();

// ---- −8 × 4 en −32 ÷ (−4) op dezelfde getallenlijn ----
const keerdelen = (() => {
 const L = getallenlijn({min:-32, max:8, per:8, kort:4, y:150});
 const som = d => somrij(d, {y:42, grootte:32});
 const nr = (n, stap, y, f) => reeks(n).map(i => tekst('n' + stap + '-' + i, L.pos(-(i + .5) * stap), y, String(i + 1), {grootte:18, ...(f ? {fase:beurt(i, n)} : {})}));
 return metMaat(MAAT, [
  {items:[...som([['a', '−8', V2], ['k', '×'], ['b', '4']]), ...L.items]},
  {duur:900, items:[...som([['a', '−8', V2], ['k', '×'], ['b', '4']]), ...L.items, hop('g', L, 0, -8, 1, {tint:2, begin:{v:0, zicht:1}}), tekst('o', 200, 222, '−8 is 8 naar links', {grootte:22})]},
  {duur:2600, items:[...som([['a', '−8', V2], ['k', '×'], ['b', '4']]), ...L.items, hop('g', L, 0, -8, 1, {tint:2, bal:0}), hop('h', L, -8, -32, 3, {tint:2, begin:{v:0, zicht:1}}), ...nr(4, 8, 86, true), tekst('o', 200, 222, '4 sprongen van 8', {grootte:22})]},
  {duur:900, items:[...som([['a', '−8', V2], ['k', '×'], ['b', '4'], ['u', '= −32', NADRUK]]), ...L.items, hop('g', L, 0, -8, 1, {tint:2, bal:0}), hop('h', L, -8, -32, 3, {tint:2}), ...nr(4, 8, 86), tekst('o3', 200, 222, 'tekens verschillend: min', {grootte:22, nadruk:true})]},
  {duur:900, items:[...som([['c', '−32', V2], ['d', '÷'], ['e', '(−4)', V1]]), ...L.items, stip('doel', L.pos(-32), 150, {straal:9, tint:2}), tekst('o4', 200, 222, 'Hoe vaak past −4 in −32?', {grootte:22})]},
  {duur:4000, items:[...som([['c', '−32', V2], ['d', '÷'], ['e', '(−4)', V1]]), ...L.items, stip('doel', L.pos(-32), 150, {straal:9, tint:2}), hop('q', L, 0, -32, 8, {hoog:22, begin:{v:0, zicht:1}}), ...nr(8, 4, 96, true), tekst('o4', 200, 222, 'Hoe vaak past −4 in −32?', {grootte:22})]},
  {duur:900, items:[...som([['c', '−32', V2], ['d', '÷'], ['e', '(−4)', V1], ['f', '= 8', NADRUK]]), ...L.items, stip('doel', L.pos(-32), 150, {straal:9, tint:2}), hop('q', L, 0, -32, 8, {hoog:22}), ...nr(8, 4, 96), tekst('o6', 200, 222, 'tekens gelijk: plus', {grootte:22, nadruk:true})]}
 ]);
})();

// ---- Temperatuur: van −6 °C naar 2 °C ----
const temperatuur = (() => {
 const T = {min:-8, max:4, y:24, h:168}, Y = v => T.y + (T.max - v) / (T.max - T.min) * T.h;
 const th = (id, x, v, e = {}) => ({soort:'thermometer', id, x, ...T, v, ...e});
 const tijd = (id, x, t, e = {}) => tekst(id, x, 236, t, {grootte:18, ...e});
 // Een balk naast de thermometer: 1 blokje per graad.
 const graad = (i, e = {}) => ({soort:'stuk', id:'g' + i, x:236, y:Y(-5 + i), b:34, h:T.h / 12, kleur:1, tint:i < 6 ? 1 : 2, lijn:1, t:String(i < 6 ? i + 1 : i - 5), letter:12, ...e});
 const nul = {soort:'lijnstuk', id:'nul', x1:40, x2:290, y1:Y(0), y2:Y(0)};
 const som = (d, y) => somrij(d, {x:340, y, grootte:28});
 return metMaat([400, 244], [
  {items:[th('a', 48, -6), th('b', 158, 2), tijd('ta', 86, '7 uur'), tijd('tb', 196, '12 uur')]},
  {duur:900, items:[th('a', 48, -6), th('b', 158, -6), nul, tijd('ta', 86, '7 uur'), tijd('tc', 196, 'het stijgt'), tekst('v', 340, Y(-6) + 6, '−6 °C', {grootte:22})]},
  {duur:3000, items:[th('a', 48, -6), th('b', 158, 0), nul, ...reeks(6).map(i => graad(i, {fase:beurt(i, 6)})), tijd('ta', 86, '7 uur'), tijd('tc', 196, 'het stijgt'), tekst('v6', 334, Y(-3) + 8, '6 graden', {grootte:22, vlak:1, fase:[.8, 1]})]},
  {duur:1600, items:[th('a', 48, -6), th('b', 158, 2), nul, ...reeks(8).map(i => graad(i, i > 5 ? {fase:beurt(i - 6, 2)} : {})), tijd('ta', 86, '7 uur'), tijd('tb', 196, '12 uur', {fase:[.7, 1]}), tekst('v6', 334, Y(-3) + 8, '6 graden', {grootte:22, vlak:1}), tekst('v2', 334, Y(1) + 8, '2 graden', {grootte:22, vlak:2, fase:[.7, 1]})]},
  {duur:900, items:[th('a', 48, -6), th('b', 158, 2), nul, ...reeks(8).map(i => graad(i)), tijd('ta', 86, '7 uur'), tijd('tb', 196, '12 uur'), ...som([['s6', '6', V1], ['p', '+'], ['s2', '2', V2]], 90), tekst('u', 340, 136, '= 8 °C', {grootte:30, nadruk:true})]}
 ]);
})();

export default {'rk.g.044': vergelijken, 'rk.g.045': aftrekken, 'rk.g.046': keerdelen, 'rk.m.009': temperatuur};
