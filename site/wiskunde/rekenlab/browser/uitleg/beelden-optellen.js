// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen, Optellen en aftrekken": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, somrij, stip} from './bouwstenen.js';

const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };

// ---- Over de 10: 8 + 7 en 15 − 7, met twee vakken van 10 ----
const overTien = (() => {
 const C = 32, plek = i => ({x:(i < 10 ? 24 : 216) + (i % 5 + .5) * C, y:44 + (Math.floor((i % 10) / 5) + .5) * C});
 const vak = [0, 10].flatMap(k => reeks(10).map(i => { const p = plek(k + i); return {soort:'stuk', id:'v' + (k + i), x:p.x - C / 2, y:p.y - C / 2, b:C, h:C, lijn:1}; }));
 const los = i => ({x:60 + i * 40 + (i > 1 ? 24 : 0), y:146});
 const f = (i, p, extra = {}) => stip('f' + i, p.x, p.y, {straal:12, tint:i < 8 ? 1 : 2, ...extra});
 const acht = reeks(8).map(i => f(i, plek(i)));
 const som = (d, extra) => somrij(d, {y:214, grootte:30, ...extra});
 const A = ['a', '8', {vlak:1}], B = ['b', '7', {vlak:2}];
 const vijftien = reeks(15).map(i => f(i, plek(i)));
 return metMaat(MAAT, [
  {items:[...vak, ...acht, ...reeks(7).map(i => f(8 + i, {x:60 + i * 40, y:146})), ...som([A, ['p', '+'], B])]},
  {duur:900, items:[...vak, ...acht, ...reeks(7).map(i => f(8 + i, los(i))), ...som([A, ['p', '+'], ['b', '2', {vlak:2}], ['q', '+'], ['c', '5', {vlak:2}]])]},
  {duur:1700, items:[...vak, ...acht, ...reeks(7).map(i => i < 2 ? f(8 + i, plek(8 + i), {fase:beurt(i, 2)}) : f(8 + i, los(i))), ...som([['a', '8 + 2 = 10'], ['q', '+'], ['c', '5', {vlak:2}]])]},
  {duur:2000, items:[...vak, ...vijftien.map((it, i) => i < 10 ? it : {...it, fase:beurt(i - 10, 5)}), ...som([['a', '10 + 5 = 15', {nadruk:true}]])]},
  {duur:2000, items:[...vak, ...vijftien.map((it, i) => ({...it, tint:1, ...(i < 10 ? {} : {x:los(i - 8).x, y:146, tint:2, zicht:.35, fase:beurt(14 - i, 5)})})), ...som([['a', '15'], ['p', '−'], ['b', '5', {vlak:2}], ['q', '= 10']])]},
  {duur:1600, items:[...vak, ...vijftien.map((it, i) => ({...it, tint:1, ...(i < 8 ? {} : {x:i < 10 ? los(i - 8).x : los(i - 8).x, y:146, tint:2, zicht:.35, ...(i < 10 ? {fase:beurt(9 - i, 2)} : {})})})), ...som([['a', '10'], ['p', '−'], ['b', '2', {vlak:2}], ['q', '= 8', {nadruk:true}]])]}
 ]);
})();

// ---- Blokken van 100, staven van 10 en losse blokjes van 1 ----
const U = 6, M = 60;
const plaat = (id, x, y, extra = {}) => ({soort:'stuk', id, x, y, b:M, h:M, kleur:1, ...extra});
const staaf = (id, x, y, extra = {}) => ({soort:'stuk', id, x, y, b:U, h:M, kleur:1, lijn:1, ...extra});
const blokje = (id, x, y, extra = {}) => ({soort:'stuk', id, x, y, b:U, h:U, kleur:1, lijn:1, ...extra});
const koppen = (L) => L.map(([t, x]) => tekst('k' + t, x, 26, t, {grootte:20}));

// ---- Onder elkaar optellen: 286 + 47 ----
const optellen = (() => {
 const kop = koppen([['H', 40], ['T', 132], ['E', 212]]);
 const som = extra => ({soort:'kolomsom', id:'s', x:392, y:96, cel:30, regels:['286', '+ 47'], tinten:[1, 2], uitkomst:'333', getoond:0, ...extra});
 const H = [plaat('h0', 10, 40), plaat('h1', 10, 108)];
 const E1 = (i, e) => blokje('e' + i, 200, 40 + i * 9, e), E2 = (i, e) => blokje('e' + (6 + i), 220, 40 + i * 9, {tint:2, ...e});
 const T1 = (i, e) => staaf('t' + i, 88 + i * 9, 40, e), T2 = (i, e) => staaf('t' + (8 + i), 88 + i * 9, 108, {tint:2, ...e});
 const alleT = [...reeks(8).map(i => T1(i)), ...reeks(4).map(i => T2(i))];
 // Tien blokjes (6 blauwe en 4 oranje) worden samen één staaf; 3 oranje blijven over.
 const erbij = (y, e = () => ({})) => reeks(10).map(i => blokje('e' + i, 166, y + i * U, {tint:i < 6 ? 1 : 2, ...e(i)}));
 const over = reeks(3).map(i => blokje('e' + (10 + i), 212, 40 + i * 9, {tint:2}));
 // Tien staven (8 blauwe en 2 oranje) worden samen één plaat; 2 oranje en de nieuwe staaf blijven.
 const plaatje = e => reeks(10).map(i => staaf('t' + i, 10 + i * U, 176, {tint:i < 8 ? 1 : 2, ...(e ? {fase:[.1, .9]} : {})}));
 const rest = [staaf('t10', 106, 40, {tint:2}), staaf('t11', 124, 40, {tint:2}), ...reeks(10).map(i => blokje('e' + i, 142, 40 + i * U, {tint:i < 6 ? 1 : 2, rand:.4}))];
 return metMaat([400, 270], [
  {items:[...kop, ...H, ...alleT, ...reeks(6).map(i => E1(i)), ...reeks(7).map(i => E2(i)), som()]},
  {duur:900, items:[...kop, ...H, ...alleT, ...reeks(6).map(i => E1(i)), ...reeks(7).map(i => E2(i)), {soort:'kader', id:'om', x:190, y:34, b:46, h:72}, som({nadruk:0}), tekst('o', 300, 238, '6 + 7 = 13', {grootte:24, nadruk:true})]},
  {duur:2200, items:[...kop, ...H, ...alleT, ...erbij(40, () => ({fase:[.05, .8]})), ...over, som({nadruk:0, getoond:1, onthoud:['', '1']}), tekst('o', 300, 238, '3, onthoud 1', {grootte:24})]},
  {duur:900, items:[...kop, ...H, ...alleT, ...erbij(40), ...over, {soort:'kader', id:'om', x:82, y:34, b:98, h:140}, som({nadruk:1, getoond:1, onthoud:['', '1']}), tekst('o', 300, 238, '8 + 4 + 1 = 13', {grootte:22, nadruk:true})]},
  {duur:2200, items:[...kop, ...H, ...plaatje(true), ...rest, ...over, som({nadruk:1, getoond:2, onthoud:['', '1', '1']}), tekst('o', 300, 238, '3, onthoud 1', {grootte:24})]},
  {duur:900, items:[...kop, ...H, ...plaatje(), ...rest, ...over, som({nadruk:2, getoond:3, onthoud:['', '1', '1']}), tekst('o', 300, 238, '2 + 1 = 3', {grootte:24, nadruk:true})]}
 ]);
})();

// ---- Onder elkaar aftrekken met inwisselen: 500 − 68 ----
const aftrekken = (() => {
 const kop = koppen([['H', 70], ['T', 184], ['E', 244]]);
 const som = extra => ({soort:'kolomsom', id:'s', x:394, y:96, cel:26, regels:['500', '− 68'], tinten:[1, 2], uitkomst:'432', getoond:0, ...extra});
 const vier = reeks(4).map(i => plaat('h' + i, 6 + (i % 2) * 66, 38 + Math.floor(i / 2) * 68));
 // De vijfde plaat bestaat uit 10 staven, de tiende staaf uit 10 blokjes. Zo wordt er echt gewisseld.
 const vijfde = reeks(9).map(i => staaf('t' + i, 6 + i * U, 174, {rand:0})), tiende = reeks(10).map(i => blokje('e' + i, 60, 174 + i * U, {rand:0}));
 const om = {soort:'stuk', id:'om', x:6, y:174, b:M, h:M, wit:0};
 const los = (i, e = {}) => staaf('t' + i, 142 + i * 9, 38, e);
 const naastT = reeks(10).map(i => blokje('e' + i, 223, 38 + i * U, {rand:.2}));
 const E = (i, e = {}) => blokje('e' + i, 246, 38 + i * 10, e);
 const wegE = i => blokje('e' + i, 246, 150 + (i - 2) * 9, {tint:2, zicht:.45});
 const wegT = i => staaf('t' + i, 142 + (i - 3) * 9, 150, {tint:2, zicht:.45});
 const lenen = ['', '10', '4'], lenen2 = ['10', '9', '4'];
 return metMaat([400, 250], [
  {items:[...kop, ...vier, ...vijfde, ...tiende, om, som()]},
  {duur:900, items:[...kop, ...vier, ...vijfde, ...tiende, om, {soort:'kader', id:'k', x:136, y:34, b:124, h:70}, som({nadruk:0}), tekst('o', 326, 226, '0 − 8 kan niet', {grootte:20, nadruk:true})]},
  {duur:2400, items:[...kop, ...vier, ...reeks(9).map(i => los(i, {fase:beurt(i, 10)})), ...naastT.map(it => ({...it, fase:beurt(9, 10)})), som({onthoud:lenen}), tekst('o', 326, 226, '1 H = 10 T', {grootte:22})]},
  {duur:2200, items:[...kop, ...vier, ...reeks(9).map(i => los(i)), ...reeks(10).map(i => E(i, {fase:beurt(i, 10)})), som({onthoud:lenen2}), tekst('o', 326, 226, '1 T = 10 E', {grootte:22})]},
  {duur:2000, items:[...kop, ...vier, ...reeks(9).map(i => los(i)), ...reeks(10).map(i => i < 2 ? E(i) : {...wegE(i), fase:beurt(9 - i, 8)}), som({onthoud:lenen2, nadruk:0, getoond:1}), tekst('o', 326, 226, '10 − 8 = 2', {grootte:22, nadruk:true})]},
  {duur:2000, items:[...kop, ...vier, ...reeks(9).map(i => i < 3 ? los(i) : {...wegT(i), fase:beurt(8 - i, 6)}), ...reeks(10).map(i => i < 2 ? E(i) : wegE(i)), som({onthoud:lenen2, nadruk:1, getoond:2}), tekst('o', 326, 226, '9 − 6 = 3', {grootte:22, nadruk:true})]},
  {duur:1000, items:[...kop, ...vier, ...reeks(3).map(i => los(i)), ...reeks(2).map(i => E(i)), som({onthoud:lenen2, nadruk:2, getoond:3}), tekst('o', 326, 226, '432', {grootte:32, nadruk:true})]}
 ]);
})();

export default {'rk.g.007': overTien, 'rk.g.008': optellen, 'rk.g.009': aftrekken};
