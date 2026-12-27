// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Meten en eenheden": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, streep, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Grootheid en eenheid: hoeveel sap past in een fles? ----
const grootheid = (() => {
 const fles = (v, e = {}) => ({soort:'vat', id:'fles', x:78, y:206, b:76, h:112, nek:1, v, ...e});
 const G = [['lengte', 'cm'], ['gewicht', 'kg'], ['inhoud', 'L']];
 const kaart = (i, e = {}) => vak('g' + i, 160, 30 + i * 60, 104, 42, {kleur:0, t:G[i][0], letter:19, ...e}), een = (i, e = {}) => vak('e' + i, 300, 30 + [2, 0, 1][i] * 60, 70, 42, {kleur:0, t:G[i][1], letter:19, ...e});
 const kop = [tekst('kg', 212, 20, 'grootheid', {grootte:17, vet:false})], kop2 = tekst('ke', 335, 20, 'eenheid', {grootte:17, vet:false});
 const alle = (kies, extra = () => ({})) => reeks(3).map(i => kaart(i, i === kies ? {kleur:1, ...extra(i)} : {zicht:kies === undefined ? 1 : .35, ...extra(i)}));
 return metMaat(MAAT, [
  {items:[fles(0)]},
  {duur:2400, items:[fles(1), tekst('o', 270, 130, 'Hoeveel past erin?', {grootte:24, fase:[.6, 1]})]},
  {duur:1600, items:[fles(1), ...kop, ...alle(undefined, i => ({fase:beurt(i, 3)}))]},
  {duur:1000, items:[fles(1), ...kop, ...alle(2)]},
  {duur:1400, items:[fles(1), ...kop, kop2, ...alle(2), ...reeks(3).map(i => een(i, {fase:beurt(i, 3)}))]},
  {duur:1600, items:[fles(1), ...kop, kop2, ...alle(2), een(0, {zicht:.35}), een(1, {zicht:.35}), een(2, {kleur:1, tint:2, y:150}), {soort:'pijl', id:'p', x1:266, y1:171, x2:297, y2:171, fase:[.7, 1]}]}
 ].map((s, i) => i === 5 ? {...s, items:s.items.map(it => it.id === 'e0' ? {...it, y:30} : it.id === 'e1' ? {...it, y:90} : it)} : s));
})();

// ---- Referentiematen: 4 glazen in een kan, en 12 stappen in een gang ----
const referentie = (() => {
 const glas = (k, v, e = {}) => ({soort:'vat', id:'g' + k, x:36 + k * 50, y:170, b:36, h:54, v, tint:2, ...e});
 const kan = (v, e = {}) => ({soort:'vat', id:'kan', x:310, y:170, b:92, h:120, v, tint:2, ...e});
 const lagen = n => reeks(n).map(k => tekst('l' + k, 310, 170 - (k + .5) * 27 + 8, String((k + 1) * 250), {grootte:18, fase:beurt(k, 4, .1, 1)}));
 const giet = n => [...reeks(4).map(k => glas(k, k < n ? 0 : 1, k === n - 1 ? {fase:[.1, .9]} : {})), kan(n * .225, {fase:[.1, .9]})];
 const kop = (t, e = {}) => tekst('kop' + t.length, 200, 28, t, {grootte:22, ...e}), som = d => somrij(d, {y:218, grootte:28});
 const GX = 26, GB = 348, gang = [vak('gang', GX, 70, GB, 84, {kleur:0, lijn:2.5})];
 return metMaat(MAAT, [
  {items:[...reeks(4).map(k => glas(k, 1)), kan(0), tekst('w', 310, 206, '?', {grootte:26})]},
  {duur:1000, items:[...reeks(4).map(k => glas(k, 1)), kan(0), kader('k', 12, 106, 48, 72), tekst('m', 62, 206, '± 250 mL', {grootte:20, vlak:2})]},
  {duur:1400, items:[...giet(1), tekst('m', 62, 206, '± 250 mL', {grootte:20, vlak:2}), tekst('t', 310, 206, '1 glas', {grootte:20})]},
  {duur:3000, items:[...reeks(4).map(k => glas(k, 0, k ? {fase:beurt(k - 1, 3)} : {})), kan(.9), ...lagen(4), tekst('t4', 310, 206, '4 glazen', {grootte:20, fase:[.8, 1]})]},
  {duur:900, items:[...reeks(4).map(k => glas(k, 0)), kan(.9), ...lagen(4), ...som([['a', '4 × 250 =', V2], ['u', '1000 mL', NADRUK]])]},
  {duur:1200, items:[...gang, {soort:'poppetje', id:'p', x:GX + 6, y:120, maat:1, kleur:1}, kop('Hoe lang is deze gang?'), {soort:'hop', id:'h1', x1:GX, x2:GX + GB / 12, y:166, n:1, v:1, hoog:-16, bal:0, tint:2, begin:{v:0, zicht:1}}, tekst('st', GX + 34, 204, '1 stap: ± 1 m', {grootte:20, anker:'start'})]},
  {duur:4200, items:[...gang, {soort:'poppetje', id:'p', x:GX + GB - 6, y:120, maat:1, kleur:1}, kop('Hoe lang is deze gang?'), {soort:'hop', id:'h1', x1:GX, x2:GX + GB / 12, y:166, n:1, v:1, hoog:-16, bal:0, tint:2}, {soort:'hop', id:'h2', x1:GX + GB / 12, x2:GX + GB, y:166, n:11, v:1, hoog:-16, bal:0, tint:2, begin:{v:0, zicht:1}}, ...reeks(12).map(i => tekst('n' + i, GX + (i + .5) * GB / 12, 196, String(i + 1), {grootte:16, fase:beurt(i, 12)})), tekst('u12', 200, 230, '12 stappen: ongeveer 12 m', {grootte:22, nadruk:true, fase:[.9, 1]})]}
 ]);
})();

// ---- Schaal aflezen: 26 mL in een maatcilinder ----
const schaal = (() => {
 const X = 60, B = 90, onder = 224, per = 11, Y = v => onder - (v - 12) * per;       // het stuk van 12 tot 30 mL, 2 mL per streepje
 const glas = [vak('water', X, Y(26), B, onder - Y(26), {kleur:.35, rand:0}), streep('gl', X, 8, X, onder), streep('gr', X + B, 8, X + B, onder), streep('spiegel', X, Y(26), X + B, Y(26))];
 const strepen = reeks(9).map(i => { const v = 14 + i * 2; return streep('s' + v, X + B - (v % 10 ? 16 : 30), Y(v), X + B, Y(v)); });
 const getal = v => tekst('m' + v, X + B + 26, Y(v) + 7, String(v), {grootte:20}), alle = [...glas, ...strepen, getal(20), getal(30), tekst('ml', X + B / 2, 28, 'mL', {grootte:18, vet:false})];
 const pijl = {soort:'pijl', id:'pijl', x1:12, y1:Y(26), x2:X - 3, y2:Y(26)};
 const ruimte = (i, f) => vak('r' + i, X + B + 48, Y(20 + (i + 1) * 2), 30, 2 * per, {tint:2, lijn:1, t:String(i + 1), letter:16, ...(f ? {fase:beurt(i, 5)} : {})});
 const om = [20, 30].map(v => kader('k' + v, X + B - 34, Y(v) - 14, 80, 28));
 const som = (d, y) => somrij(d, {x:306, y, grootte:22});
 return metMaat(MAAT, [
  {items:[...alle, pijl]},
  {duur:1000, items:[...alle, pijl, ...om, tekst('o', 312, 100, '20 en 30 mL', {grootte:22, nadruk:true})]},
  {duur:2400, items:[...alle, pijl, ...reeks(5).map(i => ruimte(i, true)), tekst('o5', 312, 100, '5 ruimtes', {grootte:24, vlak:2, fase:[.8, 1]})]},
  {duur:1000, items:[...alle, pijl, ...reeks(5).map(i => ruimte(i)), ...som([['a', '30 − 20 = 10']], 84), ...som([['b', '10 : 5 = 2 mL', NADRUK]], 122), tekst('c', 306, 156, 'per stap', {grootte:18})]},
  {duur:2600, items:[...alle, pijl, {soort:'pijl', id:'q0', x1:210, y1:Y(20), x2:210, y2:Y(26), begin:{y2:Y(20) - 2, zicht:1}, fase:[.05, .95]}, ...[22, 24, 26].map((v, i) => tekst('v' + v, 246, Y(v) + 7, String(v), {grootte:18, vlak:2, fase:beurt(i, 3)})), tekst('o3', 330, Y(24) + 8, '3 stappen', {grootte:20})]},
  {duur:900, items:[...alle, pijl, {soort:'pijl', id:'q0', x1:210, y1:Y(20), x2:210, y2:Y(26)}, ...som([['d', '20 + 3 × 2']], 84), ...som([['e', '= 26 mL', NADRUK]], 122)]}
 ]);
})();

// ---- Meetprecisie: 13 g, stap 0,5 g, instrumentfout 0,3 g ----
const precisie = (() => {
 const L = getallenlijn({min:12, max:14, per:.5, kort:.5, y:150, x:36, b:328, grootte:19}), X = v => L.pos(v);
 const band = (id, a, b, tint, e = {}) => vak(id, X(a), 100, X(b) - X(a), 32, {tint, ...e}), punt = stip('p', X(13), 150, {straal:9});
 const scherm = [vak('sch', 150, 14, 100, 42, {kleur:0, lijn:2.5, t:'13,0 g', letter:24})];
 const g = (id, v, y, t, e = {}) => tekst(id, X(v), y, t, {grootte:19, ...e}), rand = (id, v, e = {}) => ({soort:'lijnstuk', id, x1:X(v), x2:X(v), y1:92, y2:150, ...e});
 const zin = (id, t, e = {}) => tekst(id, 200, 226, t, {grootte:22, ...e});
 return metMaat(MAAT, [
  {items:[...scherm, ...L.items, punt]},
  {duur:1200, items:[...scherm, ...L.items, punt, {soort:'hop', id:'h', x1:X(13), x2:X(13.5), y:148, n:1, v:1, hoog:24, bal:0, tint:2, begin:{v:0, zicht:1}}, zin('z1', '1 stap = 0,5 g')]},
  {duur:1800, items:[...scherm, ...L.items, band('l', 12.75, 13, 1, {begin:{x:X(13), b:0, zicht:1}, fase:[0, .5]}), band('r', 13, 13.25, 1, {begin:{b:0, zicht:1}, fase:[.5, 1]}), punt, zin('z2', 'halve stap = 0,25 g naar elke kant')]},
  {duur:1000, items:[...scherm, ...L.items, band('l', 12.75, 13, 1, {rand:0}), band('r', 13, 13.25, 1, {rand:0}), rand('ra', 12.75), rand('rb', 13.25), g('ga', 12.75, 84, '12,75', V1), g('gb', 13.25, 84, '13,25', V1), punt, zin('z3', 'alles hiertussen wordt 13')]},
  {duur:1800, items:[...scherm, ...L.items, band('l', 12.75, 13, 1, {rand:0}), band('r', 13, 13.25, 1, {rand:0}), band('il', 12.45, 12.75, 2, {begin:{x:X(12.75), b:0, zicht:1}, fase:[.1, .5]}), band('ir', 13.25, 13.55, 2, {begin:{b:0, zicht:1}, fase:[.5, .9]}), tekst('i1', X(12.6), 122, '0,3', {grootte:18, fase:[.5, .7]}), tekst('i2', X(13.4), 122, '0,3', {grootte:18, fase:[.8, 1]}), punt, zin('z4', 'instrumentfout: nog 0,3 g erbij')]},
  {duur:1000, items:[...scherm, ...L.items, band('l', 12.75, 13, 1, {rand:0}), band('r', 13, 13.25, 1, {rand:0}), band('il', 12.45, 12.75, 2), band('ir', 13.25, 13.55, 2), g('gc', 12.45, 84, '12,45', V2), g('gd', 13.55, 84, '13,55', V2), punt, zin('z5', 'tussen 12,45 g en 13,55 g', NADRUK)]}
 ]);
})();

// ---- 1,5 GB en 1,5 GiB: blokken van 1000 en van 1024, op schaal ----
const opslag = (() => {
 const S = .21, X = 20, A = 52, B = 148, H = 44;                      // beeldpunten per MB
 const stukken = f => reeks(15).map(i => vak('a' + i, X + i * 100 * S, A, 100 * S, H, {lijn:1, ...f(i)}));
 const extra = 24 * S, blok = (id, x, b, t, e = {}) => vak(id, x, B, b, H, {t, letter:19, ...e});
 const kop = (id, y, t) => tekst(id, X, y, t, {grootte:20, anker:'start'}), uit = (id, y, t, e) => tekst(id, 392, y, t, {grootte:19, anker:'end', ...e});
 const heel = (id, x, n, e = {}) => vak(id, x, A, n * S, H, {wit:0, kleur:0, lijn:2.5, ...e});
 const gb = [...stukken(() => ({rand:.3})), heel('h1', X, 1000), heel('h2', X + 1000 * S, 500), tekst('d1', X + 500 * S, A + 30, '1000', {grootte:20}), tekst('d2', X + 1250 * S, A + 30, '500', {grootte:20})];
 const k1 = kop('ka', A - 12, '1,5 GB'), k2 = kop('kb', B - 12, '1,5 GiB');
 const g1 = [blok('g1', X, 1000 * S, '1000'), blok('x1', X + 1000 * S, extra, '', {tint:2})], g2 = [blok('g2', X + 1024 * S, 500 * S, '500'), blok('x2', X + 1524 * S, 12 * S, '', {tint:2})];
 const plus = (id, x, t, e = {}) => tekst(id, x, B + H + 24, t, {grootte:19, vlak:2, ...e});
 return metMaat(MAAT, [
  {items:[k1, k2, heel('h1', X, 1000), heel('h2', X + 1000 * S, 500)]},
  {duur:2200, items:[k1, ...stukken(i => i < 10 ? {fase:beurt(i, 10)} : {zicht:0}), heel('h1', X, 1000), heel('h2', X + 1000 * S, 500), tekst('d1', X + 500 * S, A + 30, '1000', {grootte:20, fase:[.9, 1]}), tekst('o', 200, 150, '1 GB = 1000 MB', {grootte:26})]},
  {duur:1600, items:[k1, ...gb.map(it => /^a1\d/.test(it.id) ? {...it, fase:beurt(+it.id.slice(1) - 10, 5)} : it), uit('u1', A - 12, '1000 + 500 = 1500 MB', NADRUK)]},
  {duur:2000, items:[k1, ...gb, uit('u1', A - 12, '1500 MB', NADRUK), k2, {...g1[0], begin:{b:0, zicht:1}, fase:[0, .6]}, {...g1[1], begin:{b:0, zicht:1}, fase:[.6, .9]}, plus('p1', X + 1012 * S, '+ 24', {fase:[.7, 1]}), tekst('o2', 96, B + H + 24, '1 GiB = 1024 MiB', {grootte:18})]},
  {duur:1800, items:[k1, ...gb, uit('u1', A - 12, '1500 MB', NADRUK), k2, ...g1, plus('p1', X + 1012 * S, '+ 24'), {...g2[0], begin:{b:0, zicht:1}, fase:[0, .6]}, {...g2[1], begin:{b:0, zicht:1}, fase:[.6, .9]}, plus('p2', X + 1524 * S, '+ 12', {fase:[.7, 1]}), uit('u2', B - 12, '1024 + 512 = 1536 MiB', {...NADRUK, fase:[.8, 1]})]},
  {duur:900, items:[k1, ...gb, uit('u1', A - 12, '1500 MB', NADRUK), k2, ...g1, ...g2, {soort:'lijnstuk', id:'lijn', x1:X + 1500 * S, x2:X + 1500 * S, y1:A, y2:B + H + 8}, uit('u3', B - 12, '1536 MiB', NADRUK), tekst('o4', 200, B + H + 34, 'GiB is een iets grotere stap', {grootte:20})]}
 ]);
})();

export default {'rk.m.001': grootheid, 'rk.m.002': referentie, 'rk.m.008': schaal, 'rk.m.010': precisie, 'rk.m.041': opslag};
