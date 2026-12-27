// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen met kommagetallen": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, somrij, metMaat, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

// ---- Optellen: 4,09 + 7,898, met cijfers die op hun plek schuiven en 18 honderdsten die je kunt wisselen ----
const optellen = (() => {
 const kol = {T:26, E:62, k:84, t:106, h:142, d:178};                 // plek van tientallen, eenheden, komma, tienden, honderdsten, duizendsten
 const cijfer = (id, plek, y, t, extra = {}) => tekst(id, plek, y, t, {grootte:32, ...extra});
 const A = (schuif = 0, e = {}) => [['a4', 'E', '4'], ['ak', 'k', ','], ['a0', 't', '0'], ['a9', 'h', '9']].map(([id, k, t]) => cijfer(id, kol[k] + schuif, 90, t, {vlak:t === ',' ? 0 : 1, ...e}));
 const B = [['b7', 'E', '7'], ['bk', 'k', ','], ['b8', 't', '8'], ['b9', 'h', '9'], ['b0', 'd', '8']].map(([id, k, t]) => cijfer(id, kol[k], 136, t, {vlak:t === ',' ? 0 : 2}));
 const vast = [streep('lijn', 8, 154, 200, 154), tekst('plus', 16, 136, '+', {grootte:28})];
 const kop = reeksKop => reeksKop.map(([t, k]) => tekst('k' + k, kol[k], 32, t, {grootte:18, vet:false}));
 const koppen = kop([['T', 'T'], ['E', 'E'], ['t', 't'], ['h', 'h'], ['d', 'd']]);
 const nul = (e = {}) => cijfer('an', kol.d, 90, '0', {vlak:1, ...e});
 const uit = {d:'8', h:'8', t:'9', k:',', E:'1', T:'1'};
 const antwoord = (tot, nieuw) => ['d', 'h', 't', 'E', 'T', 'k'].slice(0, tot).map((k, i) => cijfer('u' + k, kol[k], 190, uit[k], i >= nieuw ? {fase:[.7, 1]} : {}));
 const om = k => kader('om', kol[k] - 17, 42, 34, 156);
 const een = (e = {}) => tekst('een', kol.t, 58, '1', {grootte:18, nadruk:true, ...e});
 // Honderdsten als blokjes: 9 blauwe en 9 oranje. Tien blokjes worden samen één staaf van een tiende.
 const S = 14;
 const blok = (i, plek, e = {}) => ({soort:'stuk', id:'e' + i, b:S, h:S, kleur:1, lijn:1, tint:i < 9 ? 1 : 2, ...plek, ...e});
 const los = i => ({x:236 + (i % 9) * (S + 2), y:i < 9 ? 48 : 72});
 const staaf = i => ({x:246, y:40 + i * S});
 const rest = i => ({x:300 + ((i - 10) % 4) * (S + 4), y:48 + Math.floor((i - 10) / 4) * (S + 4)});
 const noot = (t, e = {}) => tekst('o', 300, 214, t, {grootte:22, ...e});
 return metMaat(MAAT, [
  {items:[...A(kol.d - kol.h), ...B, ...vast]},
  {duur:1600, items:[...koppen, ...A(), ...B, ...vast, kader('om', kol.k - 9, 58, 18, 92, {fase:[.7, 1]})]},
  {duur:1000, items:[...koppen, ...A(), nul(), ...B, ...vast, noot('4,09 = 4,090', NADRUK)]},
  {duur:1000, items:[...koppen, ...A(), nul(), ...B, ...vast, om('d'), ...antwoord(1, 0), noot('0 + 8 = 8', NADRUK)]},
  {duur:1800, items:[...koppen, ...A(), nul(), ...B, ...vast, om('h'), ...antwoord(1, 1), ...reeks(18).map(i => blok(i, los(i), {fase:beurt(i, 18)})), tekst('s0', 306, 36, 'honderdsten', {grootte:18}), noot('9 + 9 = 18', NADRUK)]},
  {duur:2600, items:[...koppen, ...A(), nul(), ...B, ...vast, om('h'), ...antwoord(2, 1), een({fase:[.8, 1]}), ...reeks(18).map(i => i < 10 ? blok(i, staaf(i), {fase:beurt(i, 10, 0, .7), rand:.4}) : blok(i, rest(i), {fase:[.4, .8]})), tekst('s1', 253, 32, '1 tiende', {grootte:18, fase:[.7, .9]}), tekst('s2', 336, 32, '8', {grootte:18, fase:[.8, 1]}), noot('schrijf 8, onthoud 1', {grootte:18})]},
  {duur:1000, items:[...koppen, ...A(), nul(), ...B, ...vast, om('t'), ...antwoord(3, 2), een(), noot('0 + 8 + 1 = 9', NADRUK)]},
  {duur:1200, items:[...koppen, ...A(), nul(), ...B, ...vast, om('E'), ...antwoord(5, 3), een(), noot('4 + 7 = 11', NADRUK)]},
  {duur:900, items:[...koppen, ...A(), nul(), ...B, ...vast, kader('om', kol.k - 9, 58, 18, 142), ...antwoord(6, 5), een(), tekst('eind', 300, 122, '11,988', {grootte:40, nadruk:true})]}
 ]);
})();

// ---- Vermenigvuldigen: 2,5 × 0,3 als vlak op hokjes van een honderdste ----
const keer = (() => {
 const C = 12, H = 10 * C, X = 16, Y = 62;
 const rand = (e = () => ({})) => reeks(3).map(k => ({soort:'stuk', id:'w' + k, x:X + k * H, y:Y, b:H, h:H, wit:0, lijn:2.5, ...e(k)}));
 const grid = (dik, extra) => reeks(3).flatMap(k => reeks(9).flatMap(i => [
  {soort:'snede', id:`gv${k}-${i}`, x1:X + k * H + (i + 1) * C, x2:X + k * H + (i + 1) * C, y1:Y, y2:Y + H, zicht:dik, ...(extra ? {begin:{y2:Y, zicht:dik}, fase:beurt(i, 9, 0, .5)} : {})},
  {soort:'snede', id:`gh${k}-${i}`, x1:X + k * H, x2:X + (k + 1) * H, y1:Y + (i + 1) * C, y2:Y + (i + 1) * C, zicht:dik, ...(extra ? {begin:{x2:X + k * H, zicht:dik}, fase:beurt(i, 9, .5, 1)} : {})}]));
 const hok = (i, e = {}) => { const k = i % 25, r = Math.floor(i / 25); return {soort:'stuk', id:'c' + i, x:X + k * C, y:Y + r * C, b:C, h:C, kleur:1, lijn:.8, ...e}; };
 // De 75 hokjes schuiven in één hele: zeven rijen van 10 en een rij van 5.
 const naar = i => ({x:X + (i % 10) * C, y:Y + Math.floor(i / 10) * C});
 const breedte = (e = {}) => [streep('br', X, Y - 10, X + 25 * C, Y - 10, {nadruk:1, ...e})], hoogte = (e = {}) => [streep('hh', X - 8, Y, X - 8, Y + 3 * C, {nadruk:1, ...e})];
 const som = (d, y = 231) => somrij(d, {y, grootte:28});
 const helen = reeks(3).map(k => tekst('n' + k, X + (k + .5) * H, Y + H + 19, '1', {grootte:18, vet:false}));
 return metMaat(MAAT, [
  {items:[...rand(), ...helen, ...som([['a', '2,5'], ['k', '×'], ['b', '0,3']])]},
  {duur:2600, items:[...grid(.3, true), ...rand(), ...helen, {soort:'stuk', id:'c0', x:X, y:Y, b:C, h:C, kleur:1, lijn:.8, fase:[.9, 1]}, ...som([['o', '1 hokje = 0,01', {nadruk:true, fase:[.8, 1]}]])]},
  {duur:2200, items:[...grid(.3), ...rand(), hok(0), ...breedte({groei:true, fase:[0, .5]}), ...hoogte({groei:true, fase:[.5, .8]}), tekst('tb', X + 12.5 * C, Y - 20, '2,5 = 25 hokjes', {grootte:20, fase:[.3, .5]}), ...som([['a', '2,5', V1], ['k', '×'], ['b', '0,3', V2]]), tekst('t3', 92, Y + 62, '0,3 = 3 hokjes', {grootte:18, vlak:2, fase:[.7, .9]})]},
  {duur:3000, items:[...grid(.3), ...rand(), ...reeks(75).map(i => hok(i, {fase:beurt(Math.floor(i / 25), 3)})), ...breedte(), ...hoogte(), tekst('tb', X + 12.5 * C, Y - 20, '25', {grootte:20}), {soort:'getal', id:'tel', x:348, y:Y + 27, v:75, grootte:26, begin:{v:0, zicht:1}}, ...som([['z', '25 × 3 = 75 hokjes', NADRUK]])]},
  {duur:2800, items:[...grid(.3), ...rand(), ...reeks(75).map(i => hok(i, {...naar(i), fase:beurt(Math.floor(i / 25), 3)})), tekst('tq', 264, Y - 20, '1 hele = 100 hokjes', {grootte:20}), ...som([['q', '75 honderdsten = 0,75', NADRUK]])]},
  {duur:1200, items:[...reeks(75).map(i => hok(i, naar(i))), rand()[0], ...somrij([['a5', '2,'], ['a6', '5', V1]], {x:206, y:84, grootte:32, ruimte:.12}), tekst('kk', 252, 84, '×', {grootte:32}), ...somrij([['b5', '0,'], ['b6', '3', V1]], {x:304, y:84, grootte:32, ruimte:.12}), tekst('regel', 262, 124, '2 cijfers achter de komma', {grootte:18}), ...somrij([['u5', '= 0,'], ['u6', '75', V1]], {x:262, y:170, grootte:34, ruimte:.12})]},
  {duur:1200, items:[...reeks(75).map(i => hok(i, naar(i))), rand()[0], tekst('s1', 268, 84, '0,3 is ongeveer 1/3', {grootte:22}), tekst('s2', 268, 118, '1/3 van 2,5 is bijna 1', {grootte:22}), tekst('s3', 268, 162, '0,75 klopt', {grootte:30, nadruk:true, fase:[.6, 1]})]}
 ]);
})();

// ---- Delen: 0,594 : 0,54. Eerst × 100, daarna passen: 54 past 1 keer en nog een tiende keer ----
const deling = (() => {
 const U = 6, X = 20;                                             // 6 beeldpunten per eenheid: 59,4 en 54
 const A = [96, 'a', ['0', '5', '9', '4']], B = [292, 'b', ['0', '5', '4']];
 // Cijfers staan vast; de komma verspringt. plek 0 = achter het eerste cijfer.
 const getal = ([x, id, c], komma, {weg = 0, y = 74, fase} = {}) => [
  ...c.map((t, i) => tekst(id + i, x - 60 + i * 34, y, t, {grootte:36, zicht:i < weg ? 0 : 1})),
  ...(komma >= c.length - 1 ? [] : [tekst(id + 'k', x - 43 + komma * 34, y, ',', {grootte:36, nadruk:true, ...(fase ? {fase} : {})})])];
 const boog = (id, x, v, tint) => ({soort:'hop', id, x1:x - 43, x2:x + 25, y:112, n:2, v, hoog:-22, bal:0, tint, begin:{v:0, zicht:1}, fase:[.1, .9]});
 const deelteken = tekst(':', 196, 74, ':', {grootte:36});
 const keer100 = (id, x) => tekst(id, x, 164, '× 100', {grootte:24, nadruk:true, fase:[.6, 1]});
 const bA = (e = {}) => ({soort:'stuk', id:'ba', x:X, y:60, b:59.4 * U, h:44, kleur:1, t:'59,4', letter:22, ...e});
 const tien = (i, e = {}) => ({soort:'stuk', id:'t' + i, x:X + i * 5.4 * U, y:112, b:5.4 * U, h:44, kleur:1, tint:2, ...e});
 const som = d => somrij(d, {y:36, grootte:28}), S = [['p', '59,4', V1], ['q', ':'], ['r', '54', V2]];
 const omB = (e = {}) => ({soort:'stuk', id:'bb', x:X, y:112, b:54 * U, h:44, kleur:0, wit:0, ...e});
 return metMaat(MAAT, [
  {items:[...getal(A, 0), deelteken, ...getal(B, 0)]},
  {duur:2000, items:[...getal(A, 0), deelteken, ...getal(B, 2, {weg:1, fase:[.1, .9]}), boog('hb', 292, 1, 2), keer100('xb', 283)]},
  {duur:2000, items:[...getal(A, 2, {weg:1, fase:[.1, .9]}), deelteken, ...getal(B, 2, {weg:1}), boog('hb', 292, 1, 2), tekst('xb', 283, 164, '× 100', {grootte:24, nadruk:true}), boog('ha', 96, 1, 1), keer100('xa', 87)]},
  {duur:1800, items:[...som(S), bA({begin:{b:0, zicht:1}, fase:[.1, .6]}), ...reeks(10).map(i => tien(i, {rand:0, fase:[.6, 1]})), omB({t:'54', letter:22, fase:[.6, 1]}), tekst('o', 200, 200, '1 keer', {grootte:26, fase:[.8, 1]})]},
  {duur:1200, items:[...som(S), bA(), ...reeks(10).map(i => tien(i, {rand:0})), omB({t:'54', letter:22}), kader('gat', X + 54 * U, 108, 5.4 * U, 52), tekst('o', 200, 200, '1 keer, en 5,4 over', {grootte:26})]},
  {duur:2600, items:[...som(S), bA(), ...reeks(10).map(i => tien(i, {rand:1, fase:beurt(i, 10, 0, .5)})), {...tien(10), id:'extra', begin:{x:X + 9 * 5.4 * U, y:112, zicht:0}, fase:[.55, 1]}, tekst('o', 200, 200, '5,4 is 1 van de 10 stukken: 0,1 keer', {grootte:20, fase:[.5, .8]})]},
  {duur:1000, items:[...somrij([['p', '59,4', V1], ['q', ':'], ['r', '54', V2], ['u', '= 1,1', NADRUK]], {y:36, grootte:28}), bA(), ...reeks(10).map(i => tien(i, {rand:.2})), {...tien(10), id:'extra'}, omB(), tekst('n1', X + 27 * U, 190, '1', {grootte:28}), tekst('n2', X + 56.7 * U, 190, '0,1', {grootte:22}), tekst('o2', 200, 226, 'Dus ook 0,594 : 0,54 = 1,1', {grootte:22, nadruk:true})]}
 ]);
})();

export default {'rk.g.039': optellen, 'rk.g.040': keer, 'rk.g.041': deling};
