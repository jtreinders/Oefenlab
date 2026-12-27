// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Verhoudingen", "Breuk van een hoeveelheid" en "Procentuele verandering".
import {MAAT, reeks, beurt, tekst, somrij, breuksom, stip, metMaat, kader, streep, tabel, V1, V2, V3, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const som = (d, y = 220, grootte = 26) => somrij(d, {y, grootte}), zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:22, ...e});
const euro = v => v < 10000 ? String(v) : String(v).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0');

// ---- 6 rode en 9 blauwe fiches. Roze met een R staat voor rood ----
const taal = (() => {
 const R = (i, p, e = {}) => stip('r' + i, p[0], p[1], {straal:15, tint:3, t:'R', letter:16, ...e}), B = (i, p, e = {}) => stip('b' + i, p[0], p[1], {straal:15, t:'B', letter:16, ...e});
 const rR = i => [40 + i * 36, 66], rB = i => [40 + i * 36, 116], gR = i => { const g = Math.floor(i / 2); return [52 + g * 126 + (i % 2) * 36, 70]; }, gB = i => { const g = Math.floor(i / 3); return [34 + g * 126 + (i % 3) * 36, 108]; };
 const alle = (a, b, e = () => ({})) => [...reeks(6).map(i => R(i, a(i), e('r', i))), ...reeks(9).map(i => B(i, b(i), e('b', i)))];
 return metMaat(MAAT, [
  {items:alle(rR, rB)},
  {duur:1000, items:[...alle(rR, rB), kader('a', 20, 46, 222, 40), kader('b', 20, 96, 330, 40), ...som([['x', 'rood', V3], ['d', ':'], ['y', 'blauw', V1], ['i', '='], ['x6', '6', V3], ['d2', ':'], ['y9', '9', V1]], 190)]},
  {duur:2200, items:[...alle(gR, gB, (s, i) => ({fase:beurt(Math.floor(i / (s === 'r' ? 2 : 3)), 3)})), ...reeks(3).map(g => kader('g' + g, 14 + g * 126, 48, 112, 82, {fase:[(g + .7) / 3, (g + 1) / 3]})), ...som([['x6', '6', V3], ['d2', ':'], ['y9', '9', V1], ['i2', '='], ['x2', '2', V3], ['d3', ':'], ['y3', '3', V1]], 190)]},
  {duur:1400, items:[...alle(rR, rB), kader('heel', 18, 42, 346, 98), ...som([['h', '6', V3], ['p', '+'], ['h2', '9', V1], ['u', '= 15 fiches']], 190)]},
  {duur:1600, items:[...alle(gR, gB), ...reeks(3).map(g => kader('g' + g, 14 + g * 126, 48, 112, 82)), ...breuksom([['v', 'rood is'], ['br', ['6', '15'], {nadruk:'teller'}], ['i3', '='], ['br2', ['2', '5'], {nadruk:'teller'}], ['w', 'van alles']], {y:186, grootte:25})]}
 ]);
})();

// ---- 6 : 9 en 30 : 45 zijn gelijk, 11 : 14 niet ----
const gelijk = (() => {
 const D = 15, blok = (g, x, y, e = {}) => reeks(15).map(i => { const r = Math.floor(i / 5), k = i % 5; return stip(`f${g}-${i}`, x + k * D, y + r * D, {straal:6.5, tint:k < 2 ? 1 : 2, ...e}); });
 const px = g => 20 + g * 78, T = (a, b, e) => tabel('t', 118, 118, [['blauw', '6', a], ['oranje', '9', b]], {kop:72, cel:54, h:32, letter:17, f:(r, k) => k ? {tint:r + 1, kleur:.35, ...e?.(r, k)} : {kleur:0}});
 const pijl = (t, y, e = {}) => tekst(`p${y}${t}`, 320, y, t, {grootte:22, nadruk:true, ...e});
 // 11 blauwe en 14 oranje: vier volle groepjes van 2 en 3, en dan 3 blauwe en 2 oranje over.
 const elf = reeks(4).flatMap(g => reeks(5).map(i => stip(`e${g}-${i}`, 26 + g * 78 + (i < 2 ? i : i - 2) * D, 34 + (i < 2 ? 0 : 20), {straal:6.5, tint:i < 2 ? 1 : 2, fase:beurt(g, 5)}))), rest = reeks(5).map(i => stip('x' + i, 344 + (i < 3 ? i : i - 3) * D, 34 + (i < 3 ? 0 : 20), {straal:6.5, tint:i < 3 ? 1 : 2, fase:beurt(4, 5)}));
 return metMaat(MAAT, [
  {items:[...blok(0, px(0), 30), ...T('?', '?')]},
  {duur:3000, items:[...reeks(5).flatMap(g => blok(g, px(g), 30, g ? {begin:{x:px(g - 1) + 20, zicht:0}, fase:beurt(g - 1, 4)} : {})), ...T('30', '45', (r, k) => k > 1 ? {fase:[.8, 1]} : {}), pijl('× 5', 141, {fase:[.8, 1]}), pijl('× 5', 173, {fase:[.8, 1]})]},
  {duur:900, items:[...reeks(5).flatMap(g => blok(g, px(g), 30)), ...T('30', '45'), pijl('× 5', 141), pijl('× 5', 173), zin('z1', '30 : 45 is gelijkwaardig', NADRUK)]},
  {duur:900, items:[...blok(0, px(0), 30), ...reeks(5).map(i => stip('pa' + i, 130 + i * D, 30, {straal:6.5})), ...reeks(5).map(i => stip('pb' + i, 130 + i * D, 56, {straal:6.5, tint:2})), ...T('11', '14'), pijl('+ 5', 141), pijl('+ 5', 173), zin('z2', 'Is 11 : 14 ook gelijkwaardig?')]},
  {duur:2400, items:[...elf, ...reeks(4).map(g => kader('k' + g, 14 + g * 78, 20, 56, 48, {fase:beurt(g, 5)})), ...rest, ...T('11', '14'), pijl('+ 5', 141), pijl('+ 5', 173), zin('z3', 'er blijft 3 : 2 over: niet gelijk', {nadruk:true, fase:[.8, 1]})]}
 ]);
})();

// ---- 4 schriften kosten 6 euro ----
const schalen = (() => {
 const X = g => 16 + g * 128, schrift = (g, i, e = {}) => vak(`s${g}-${i}`, X(g) + i * 27, 22, 22, 32, {lijn:1.5, ...e}), munt = (g, i, e = {}) => stip(`m${g}-${i}`, X(g) + 9 + i * 18.5, 76, {straal:8.5, tint:2, ...e});
 const T = (a, b, e) => tabel('t', 70, 122, [['schriften', '4', a], ['euro', '6', b]], {kop:96, cel:56, h:34, letter:17, f:(r, k) => k ? {tint:r + 1, kleur:.35, ...e?.(r, k)} : {kleur:0}});
 const x3 = (id, y, t = '× 3', e = {}) => tekst(id, 324, y, t, {grootte:22, nadruk:true, ...e});
 const groep = (g, wat, e = {}) => [...(wat[0] ? reeks(4).map(i => schrift(g, i, e)) : []), ...(wat[1] ? reeks(6).map(i => munt(g, i, e)) : [])];
 return metMaat(MAAT, [
  {items:[...groep(0, [1, 1]), ...T('', '')]},
  {duur:900, items:[...groep(0, [1, 1]), kader('k', 10, 14, 118, 80), ...T('12', '?')]},
  {duur:1800, items:[...groep(0, [1, 1]), ...groep(1, [1, 0], {fase:[0, .5]}), ...groep(2, [1, 0], {fase:[.5, 1]}), ...reeks(3).map(g => kader('k' + (g || ''), 10 + g * 128, 14, 118, 80, g ? {fase:[(g - 1) / 2, g / 2]} : {})), ...T('12', '?'), x3('x', 145)]},
  {duur:1800, items:[...groep(0, [1, 1]), ...groep(1, [1, 1]).map(it => it.id[0] === 'm' ? {...it, fase:[0, .5]} : it), ...groep(2, [1, 1]).map(it => it.id[0] === 'm' ? {...it, fase:[.5, 1]} : it), ...reeks(3).map(g => kader('k' + (g || ''), 10 + g * 128, 14, 118, 80)), ...T('12', '18', (r, k) => r && k > 1 ? {fase:[.8, 1]} : {}), x3('x', 145), x3('y', 179), zin('u', '12 schriften kosten 18 euro', {nadruk:true, fase:[.8, 1]})]},
  {duur:1400, items:[...groep(0, [1, 1]), ...reeks(2).map(i => schrift(1, i)), ...reeks(3).map(i => munt(1, i)), ...T('6', '9'), x3('x2', 145, '× 1,5'), x3('y2', 179, '× 1,5'), zin('u2', 'anderhalf keer: 6 schriften, 9 euro')]}
 ]);
})();

// ---- 108 meter in 12 seconden ----
const eenheid = (() => {
 const X = 20, S = 30, baan = (n, f = () => ({})) => reeks(n).map(i => vak('b' + i, X + i * S, 70, S, 40, {rand:1, ...f(i)})), man = (x, e = {}) => ({soort:'poppetje', id:'man', x, y:50, maat:.6, kleur:1, tint:2, ...e});
 const heel = vak('om', X, 70, 12 * S, 40, {kleur:0, wit:0, lijn:3}), lang = tekst('l', 200, 136, '108 meter', {grootte:20});
 const uitver = f => reeks(9).map(i => vak('m' + i, 38 + i * 36, 74, 36, 52, {tint:2, kleur:.5, lijn:1.5, ...f(i)}));
 return metMaat(MAAT, [
  {items:[...baan(12, () => ({kleur:.35, rand:0})), heel, man(X), lang, zin('z', '12 seconden')]},
  {duur:3200, items:[...baan(12, i => ({kleur:.35, fase:beurt(i, 12)})), heel, man(X + 12 * S), ...reeks(12).map(i => tekst('s' + i, X + (i + .5) * S, 97, String(i + 1), {grootte:17, fase:beurt(i, 12)})), lang, zin('z1', 'elke seconde een even groot stuk')]},
  {duur:900, items:[...baan(12, i => ({kleur:i ? .2 : 1})), heel, man(X + S), lang, tekst('n', X + S / 2, 97, '9', {grootte:18}), zin('z2', '108 : 12 = 9 meter per seconde', NADRUK)]},
  {duur:2000, items:[...uitver(i => ({begin:{x:X, b:S / 9, zicht:0}, fase:[0, .6]})), vak('om1', 38, 74, 324, 52, {kleur:0, wit:0, lijn:3, begin:{x:X, b:S, zicht:1}, fase:[0, .6]}), ...reeks(9).map(i => tekst('q' + i, 56 + i * 36, 106, '1 m', {grootte:15, fase:[.6, .8]})), tekst('t1', 200, 52, 'dit stuk duurt 1 seconde', {grootte:22}), zin('z3', '1 meter duurt 1/9 seconde', {nadruk:true, fase:[.7, 1]})]},
  {duur:2000, items:[...baan(12, i => ({kleur:i < 5 ? 1 : .2})), heel, man(X + 5 * S, {begin:{x:X, zicht:1}}), ...reeks(5).map(i => tekst('n' + i, X + (i + .5) * S, 97, String(i + 1), {grootte:17, fase:beurt(i, 5)})), tekst('m45', X + 2.5 * S, 136, '45 meter', {grootte:20}), zin('z4', '45 × 1/9 = 5 seconden', NADRUK)]}
 ]);
})();

// ---- Fiets huren: 5 euro start en 7 euro per uur ----
const evenredig = (() => {
 const H = 4.2, onder = 186, start = (id, x, y0 = 0, e = {}) => vak('s' + id, x, onder - (y0 + 5) * H, 62, 5 * H, {tint:2, t:'5', letter:15, ...e}), uur = (id, x, k, y0 = 0, e = {}) => vak(`u${id}-${k}`, x, onder - (y0 + 5 + 7 * (k + 1)) * H, 62, 7 * H, {t:'7', letter:16, ...e});
 const grond = streep('gr', 14, onder, 386, onder), lab = (id, x, t, e = {}) => tekst(id, x + 31, 208, t, {grootte:18, ...e}), top = (id, x, v, t, e = {}) => tekst(id, x + 31, onder - v * H - 8, t, {grootte:20, ...e});
 const twee = [start('a', 30), ...reeks(2).map(k => uur('a', 30, k)), lab('la', 30, '2 uur')], vier = [start('b', 130), ...reeks(4).map(k => uur('b', 130, k)), lab('lb', 130, '4 uur')];
 return metMaat(MAAT, [
  {items:[grond, tekst('i1', 200, 80, '€ 5 starttarief', {grootte:24, vlak:2}), tekst('i2', 200, 126, '€ 7 per uur', {grootte:24, vlak:1})]},
  {duur:2400, items:[grond, ...twee.map((it, i) => ({...it, fase:beurt(i, 9)})), ...vier.map((it, i) => ({...it, fase:beurt(i + 3, 9)})), top('ta', 30, 19, '€ 19'), top('tb', 130, 33, '€ 33')]},
  {duur:1200, items:[grond, ...twee, ...vier, top('ta', 30, 19, '€ 19'), top('tb', 130, 33, '€ 33'), tekst('d1', 302, 74, '19 : 2 = 9,50', {grootte:20}), tekst('d2', 302, 108, '33 : 4 = 8,25', {grootte:20}), tekst('d3', 302, 148, 'niet gelijk', {grootte:22, nadruk:true, fase:[.6, 1]})]},
  {duur:2000, items:[grond, ...twee, ...vier, top('ta', 30, 19, '€ 19'), top('tb', 130, 33, '€ 33'), start('c', 240), uur('c', 240, 0), uur('c', 240, 1), {...start('d', 240, 19), fase:[.4, .6]}, {...uur('d', 240, 0, 19), fase:[.6, .8]}, {...uur('d', 240, 1, 19), fase:[.8, 1]}, lab('lc', 240, '2 × (2 uur)'), top('tc', 240, 38, '€ 38', {fase:[.8, 1]})]},
  {duur:900, items:[grond, ...twee, ...vier, top('ta', 30, 19, '€ 19'), top('tb', 130, 33, '€ 33'), start('c', 240), uur('c', 240, 0), uur('c', 240, 1), start('d', 240, 19), uur('d', 240, 0, 19), uur('d', 240, 1, 19), lab('lc', 240, '2 × (2 uur)'), top('tc', 240, 38, '€ 38'), kader('k1', 236, onder - 24 * H - 3, 70, 5 * H + 6), tekst('e1', 348, 98, '2 keer', {grootte:18, nadruk:true}), tekst('e2', 348, 120, 'start', {grootte:18, nadruk:true}), tekst('e', 200, 234, 'niet evenredig', {grootte:20, nadruk:true})]}
 ]);
})();

// ---- 1875 mL drank: 2 delen sap, 3 delen water ----
const mengen = (() => {
 const X = 30, B = 68, deelstuk = (i, e = {}) => vak('d' + i, X + i * B, 76, B, 60, {tint:i < 2 ? 2 : 1, letter:18, ...e}), heel = t => vak('om', X, 76, 5 * B, 60, {kleur:0, wit:0, lijn:3, t, letter:26});
 const onder = (id, i, n, t, e = {}) => tekst(id, X + (i + n / 2) * B, 164, t, {grootte:22, ...e});
 return metMaat(MAAT, [
  {items:[heel('1875 mL'), tekst('a', 98, 44, '2 delen sap', {grootte:20, vlak:2}), tekst('b', 268, 44, '3 delen water', {grootte:20, vlak:1})]},
  {duur:2000, items:[...reeks(5).map(i => deelstuk(i, {t:String(i + 1), letter:22, fase:beurt(i, 5)})), heel(''), tekst('a', 98, 44, '2 delen sap', {grootte:20, vlak:2}), tekst('b', 268, 44, '3 delen water', {grootte:20, vlak:1}), zin('z1', '2 + 3 = 5 delen', NADRUK)]},
  {duur:1600, items:[...reeks(5).map(i => deelstuk(i, {t:'375', letter:22, fase:beurt(i, 5)})), heel(''), tekst('t', 200, 48, '1875 mL', {grootte:26}), zin('z2', '1875 : 5 = 375 mL per deel', NADRUK)]},
  {duur:1000, items:[...reeks(5).map(i => deelstuk(i, {t:'375', letter:22, zicht:i < 2 ? 1 : .3})), heel(''), tekst('t', 200, 48, '1875 mL', {grootte:26}), onder('s', 0, 2, '750 mL sap', V2), zin('z3', '2 × 375 = 750')]},
  {duur:1000, items:[...reeks(5).map(i => deelstuk(i, {t:'375', letter:22})), heel(''), tekst('t', 200, 48, '1875 mL', {grootte:26}), onder('s', 0, 2, '750 mL sap', V2), onder('w', 2, 3, '1125 mL water', V1), zin('z4', '3 × 375 = 1125')]},
  {duur:2000, items:[{soort:'vat', id:'k2', x:200, y:190, b:130, h:140, v:.9, tint:1}, vak('sap', 136.5, 190 - 140 * .9 * .4, 127, 140 * .9 * .4 - 2, {tint:2, rand:0}), tekst('m1', 200, 172, '750', {grootte:22}), tekst('m2', 200, 110, '1125', {grootte:22}), zin('z5', '750 + 1125 = 1875 mL', NADRUK)]}
 ]);
})();

// ---- 1/4 van 12 gram ----
const kwart = (() => {
 const blok = (i, p, e = {}) => vak('g' + i, p[0], p[1], 24, 24, {t:'1', letter:14, lijn:1.5, ...e}), rij = i => [38 + i * 27.5, 60], groep = i => { const g = Math.floor(i / 3), n = i % 3; return [30 + g * 92 + n * 25, 78]; };
 const bak = (g, e = {}) => vak('b' + g, 24 + g * 92, 64, 86, 52, {kleur:0, wit:0, ...e});
 const br = (e = {}) => ({soort:'breuk', id:'br', x:70, y:172, teller:'1', noemer:'4', grootte:30, ...e});
 return metMaat(MAAT, [
  {items:[...reeks(12).map(i => blok(i, rij(i))), tekst('t', 200, 38, '12 gram', {grootte:24}), br(), tekst('v', 160, 180, 'van 12 = ?', {grootte:26})]},
  {duur:2400, items:[...reeks(12).map(i => blok(i, groep(i), {fase:beurt(Math.floor(i / 3), 4)})), ...reeks(4).map(g => bak(g, {fase:beurt(g, 4)})), tekst('t', 200, 38, '12 gram', {grootte:24}), br({nadruk:'noemer'}), tekst('v1', 200, 180, '4 gelijke delen', {grootte:24})]},
  {duur:1000, items:[...reeks(12).map(i => blok(i, groep(i), i < 3 ? {} : {kleur:.35})), ...reeks(4).map(g => bak(g)), tekst('t', 200, 38, '12 gram', {grootte:24}), br({nadruk:'noemer'}), tekst('v2', 220, 180, '12 : 4 = 3 gram', {grootte:26, nadruk:true})]},
  {duur:1000, items:[...reeks(12).map(i => blok(i, groep(i), i < 3 ? {} : {kleur:0})), ...reeks(4).map(g => bak(g)), kader('k', 18, 56, 98, 68), tekst('t', 200, 38, '12 gram', {grootte:24}), br({nadruk:'teller'}), tekst('v3', 224, 180, '1 deel: 3 gram', {grootte:26, nadruk:true})]}
 ]);
})();

// ---- 3/8 van 12 meter touw ----
const touw = (() => {
 const X = 20, S = 45, stuk = (i, e = {}) => vak('t' + i, X + i * S, 74, S, 26, {letter:17, ...e}), br = nadruk => ({soort:'breuk', id:'br', x:52, y:172, teller:'3', noemer:'8', grootte:30, nadruk}), m = [tekst('m0', X, 60, '0', {grootte:18, vet:false}), tekst('m12', X + 8 * S - 12, 60, '12 m', {grootte:18, vet:false})];
 return metMaat(MAAT, [
  {items:[...reeks(8).map(i => stuk(i, {rand:0})), vak('om', X, 74, 8 * S, 26, {kleur:0, wit:0}), ...m, br(''), tekst('v', 160, 180, 'van 12 meter', {grootte:24})]},
  {duur:2400, items:[...reeks(8).map(i => stuk(i)), ...reeks(7).map(i => streep('c' + i, X + (i + 1) * S, 66, X + (i + 1) * S, 108, {nadruk:1, groei:true, fase:beurt(i, 7)})), ...m, br('noemer'), tekst('v1', 200, 180, '8 gelijke delen', {grootte:24})]},
  {duur:1200, items:[...reeks(8).map(i => stuk(i, {t:'1,5', fase:beurt(i, 8)})), ...m, br('noemer'), tekst('v2', 228, 180, '12 : 8 = 1,5 meter', {grootte:26, nadruk:true})]},
  {duur:1600, items:[...reeks(8).map(i => stuk(i, {t:'1,5', ...(i < 3 ? {tint:2, y:88, fase:beurt(i, 3)} : {kleur:.35})})), ...m, br('teller'), tekst('v3', 228, 180, '3 × 1,5 = 4,5 meter', {grootte:26, nadruk:true, fase:[.6, 1]})]},
  {duur:1000, items:[...reeks(8).map(i => stuk(i, {t:'1,5', ...(i < 3 ? {tint:2, y:88} : {kleur:.35})})), ...m, {soort:'lijnstuk', id:'h', x1:X + 4 * S, x2:X + 4 * S, y1:42, y2:132}, tekst('hh', X + 4 * S, 36, 'de helft: 6 m', {grootte:18}), br(''), tekst('v4', 228, 180, '4,5 is minder dan 6', {grootte:24})]}
 ]);
})();

// ---- 5/7 deel is 35 knikkers ----
const terug = (() => {
 const X = g => 12 + g * 54, bak = (g, e = {}) => vak('b' + g, X(g), 62, 50, 74, {kleur:0, wit:0, ...e}), kn = (i, p, e = {}) => stip('k' + i, p[0], p[1], {straal:6.5, ...e});
 const plek = i => { const g = Math.floor(i / 7), n = i % 7; return [X(g) + 11 + (n % 3) * 14, 76 + Math.floor(n / 3) * 20]; };
 const zeven = (id, n, van = 0, e = {}) => reeks(n).map(g => tekst(id + (g + van), X(g + van) + 25, 160, '7', {grootte:22, ...e}));
 return metMaat(MAAT, [
  {items:[...reeks(7).map(g => bak(g)), kader('k', 8, 56, 270, 86), tekst('t', 142, 40, '5 delen: samen 35', {grootte:22}), ...reeks(2).map(i => tekst('v' + i, X(5 + i) + 25, 108, '?', {grootte:28}))]},
  {duur:3000, items:[...reeks(7).map(g => bak(g)), ...reeks(35).map(i => kn(i, plek(i), {begin:{y:30, zicht:0}, fase:beurt(i, 35)})), kader('k', 8, 56, 270, 86), tekst('t', 142, 40, '5 delen: samen 35', {grootte:22}), ...reeks(2).map(i => tekst('v' + i, X(5 + i) + 25, 108, '?', {grootte:28}))]},
  {duur:1000, items:[...reeks(7).map(g => bak(g)), ...reeks(35).map(i => kn(i, plek(i))), ...zeven('z', 5), ...reeks(2).map(i => tekst('v' + i, X(5 + i) + 25, 108, '?', {grootte:28})), zin('o1', '35 : 5 = 7 per deel', NADRUK)]},
  {duur:2000, items:[...reeks(7).map(g => bak(g)), ...reeks(49).map(i => kn(i, plek(i), i > 34 ? {tint:2, begin:{y:30, zicht:0}, fase:beurt(i - 35, 14)} : {})), ...zeven('z', 7), zin('o2', '7 × 7 = 49 knikkers', NADRUK)]},
  {duur:1000, items:[...reeks(7).map(g => bak(g)), ...reeks(49).map(i => kn(i, plek(i), i > 34 ? {tint:2} : {})), tekst('a', 142, 164, '35', {grootte:24, vlak:1}), tekst('b', X(5) + 52, 164, '14', {grootte:24, vlak:2}), zin('o3', '49 − 35 = 14 komen er nog bij')]}
 ]);
})();

// ---- Een plank van 40 meter wordt 24 meter ----
const factor = (() => {
 const X = 24, S = 70, plank = (i, y = 60, e = {}) => vak('p' + i, X + i * S, y, S, 34, {t:'8', letter:20, ...e}), lab = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e});
 const pijl = (id, y1, y2, x) => ({soort:'pijl', id, x1:x, x2:x, y1, y2, begin:{y2:y1 + 2, zicht:0}});
 return metMaat(MAAT, [
  {items:[vak('a', X, 40, 5 * S, 34, {t:'40 meter', letter:20}), vak('b', X, 130, 3 * S, 34, {tint:2, t:'24 meter', letter:20})]},
  {duur:1800, items:[...reeks(5).map(i => plank(i, 40, {fase:beurt(i, 8)})), ...reeks(3).map(i => vak('q' + i, X + i * S, 130, S, 34, {tint:2, t:'8', letter:20, fase:beurt(i + 5, 8)})), ...breuksom([['f1', ['24', '40']], ['i', '='], ['f2', ['3', '5'], {nadruk:'teller', fase:[.8, 1]}]], {y:206, grootte:24}), tekst('k', 366, 32, '5 delen', {grootte:16, anker:'end'}), tekst('k2', 300, 152, '3 delen', {grootte:16})]},
  {duur:1600, items:[...reeks(5).map(i => plank(i, 40, i > 2 ? {zicht:.25} : {})), ...reeks(3).map(i => vak('q' + i, X + i * S, 130, S, 34, {tint:2, t:'8', letter:20, begin:{y:40, zicht:0}})), pijl('p', 82, 124, 128), lab('pf', 166, 110, '× 3/5', NADRUK), zin('z2', '40 × 3/5 = 24')]},
  {duur:1800, items:[...reeks(5).map(i => plank(i, 40, i > 2 ? {fase:beurt(i - 3, 2)} : {})), ...reeks(3).map(i => vak('q' + i, X + i * S, 130, S, 34, {tint:2, t:'8', letter:20})), pijl('pt', 124, 82, 128), lab('pg', 166, 110, '× 5/3', NADRUK), zin('z3', '24 : 3 = 8 en 5 × 8 = 40')]}
 ]);
})();

// ---- Procenten als balk: 8 blokken van 12,5% (19200 = 8 × 2400) ----
const P = {x:14, s:33.5, h:46}, pb = (id, i, y, e = {}) => vak(id + i, P.x + i * P.s, y, P.s, P.h, {lijn:1, rand:.4, ...e}), rand = (id, y, van, tot, e = {}) => vak(id, P.x + van * P.s, y, (tot - van) * P.s, P.h, {kleur:0, wit:0, lijn:2.5, ...e});
const mid = (id, van, tot, y, t, e = {}) => tekst(id, P.x + (van + tot) / 2 * P.s, y, t, {grootte:22, ...e});
const toename = metMaat(MAAT, [
 {items:[...reeks(8).map(i => pb('b', i, 70, {rand:0})), rand('oud', 70, 0, 8), mid('t', 0, 8, 100, euro(19200)), mid('p', 0, 8, 58, '100%')]},
 {duur:1600, items:[...reeks(8).map(i => pb('b', i, 70, {rand:0})), rand('oud', 70, 0, 8), mid('t', 0, 8, 100, euro(19200)), mid('p', 0, 8, 58, '100%'), ...reeks(3).map(i => pb('b', i + 8, 70, {tint:2, rand:0, begin:{b:0, zicht:1}, fase:beurt(i, 3)})), rand('bij', 70, 8, 11, {begin:{b:0, zicht:1}}), mid('p2', 8, 11, 58, '37,5%', {grootte:20, fase:[.7, 1]}), zin('z1', '100% + 37,5% = 137,5%', NADRUK)]},
 {duur:900, items:[...reeks(11).map(i => pb('b', i, 70, {rand:0, tint:i > 7 ? 2 : 1})), rand('oud', 70, 0, 8), rand('bij', 70, 8, 11), mid('t', 0, 8, 100, euro(19200)), rand('al', 70, 0, 11, {lijn:4}), mid('p3', 0, 11, 58, '137,5% = 1,375'), zin('z2', 'groeifactor 1,375', NADRUK)]},
 {duur:2000, items:[...reeks(11).map(i => pb('b', i, 70, {rand:1, tint:i > 7 ? 2 : 1, fase:beurt(i, 11, 0, .7)})), rand('oud', 70, 0, 8), rand('bij', 70, 8, 11), mid('q0', 0, 11, 58, '1 blok = 2400 euro'), mid('q1', 0, 8, 142, euro(19200), V1), mid('q2', 8, 11, 142, euro(7200), V2), zin('z3', `${euro(19200)} × 1,375 = ${euro(26400)}`, {nadruk:true, fase:[.7, 1]})]}
]);
const bepalen = metMaat(MAAT, [
 {items:[...reeks(8).map(i => pb('o', i, 44, {rand:0})), rand('oud', 44, 0, 8), ...reeks(11).map(i => pb('n', i, 122, {rand:0})), rand('nw', 122, 0, 11), mid('to', 0, 8, 74, `oud: ${euro(19200)}`), mid('tn', 0, 8, 152, `nieuw: ${euro(26400)}`)]},
 {duur:1400, items:[...reeks(8).map(i => pb('o', i, 44, {rand:0})), rand('oud', 44, 0, 8), ...reeks(11).map(i => pb('n', i, 122, {rand:0, tint:i > 7 ? 2 : 1})), rand('nw', 122, 0, 11), {soort:'lijnstuk', id:'l', x1:P.x + 8 * P.s, x2:P.x + 8 * P.s, y1:44, y2:176}, mid('to', 0, 8, 74, `oud: ${euro(19200)}`), mid('tn', 0, 8, 152, `nieuw: ${euro(26400)}`), mid('v', 8, 11, 152, euro(7200)), zin('z1', `verschil: ${euro(7200)} euro`, V2)]},
 {duur:2200, items:[...reeks(8).map(i => pb('o', i, 44, {rand:1, fase:beurt(i, 8, 0, .5)})), rand('oud', 44, 0, 8), ...reeks(11).map(i => pb('n', i, 122, {rand:i > 7 ? 1 : 0, zicht:i > 7 ? 1 : .3, tint:i > 7 ? 2 : 1})), ...reeks(3).map(i => pb('c', i, 44, {tint:2, rand:1, begin:{x:P.x + (8 + i) * P.s, y:122, zicht:0}, fase:beurt(i, 3, .5, 1)})), zin('z2', 'welk deel is dat van de oude prijs?')]},
 {duur:900, items:[...reeks(8).map(i => pb('o', i, 44, {rand:1})), rand('oud', 44, 0, 8), ...reeks(3).map(i => pb('c', i, 44, {tint:2, rand:1})), mid('d', 0, 8, 118, `${euro(7200)} : ${euro(19200)} = 0,375`, {grootte:24}), mid('d2', 0, 8, 154, '3 van de 8 blokken', {grootte:20}), zin('z3', '37,5% gestegen', NADRUK)]}
]);
const terugrekenen = metMaat(MAAT, [
 {items:[...reeks(11).map(i => pb('n', i, 70, {rand:0})), rand('nw', 70, 0, 11), mid('t', 0, 11, 100, `nieuw: ${euro(26400)}`)]},
 {duur:1400, items:[...reeks(11).map(i => pb('n', i, 70, {rand:0, tint:i > 7 ? 2 : 1})), rand('nw', 70, 0, 11), rand('o', 70, 0, 8), mid('t', 0, 11, 142, euro(26400)), mid('p1', 0, 8, 100, 'oud = 100%'), mid('p2', 8, 11, 100, '37,5%', {grootte:20}), zin('z1', `${euro(26400)} is 137,5% van oud`, NADRUK)]},
 {duur:2000, items:[...reeks(11).map(i => pb('n', i, 70, {rand:1, tint:i > 7 ? 2 : 1, fase:beurt(i, 11)})), rand('nw', 70, 0, 11), mid('t', 0, 11, 142, euro(26400)), mid('p3', 0, 11, 58, '137,5% : 11 = 12,5% per blok', {grootte:20}), zin('z2', `${euro(26400)} : 11 = ${euro(2400)} per blok`)]},
 {duur:1600, items:[...reeks(11).map(i => pb('n', i, 70, {rand:1, tint:i > 7 ? 2 : 1, ...(i > 7 ? {y:84, zicht:.25} : {})})), rand('o', 70, 0, 8), mid('p4', 0, 8, 58, '100% is 8 blokken', {grootte:20}), mid('u', 0, 8, 146, `8 × ${euro(2400)} = ${euro(19200)}`, {grootte:22, vlak:1}), zin('z3', `${euro(26400)} : 1,375 = ${euro(19200)}`, NADRUK)]},
 {duur:900, items:[...reeks(11).map(i => pb('n', i, 70, {rand:.4, tint:i > 7 ? 2 : 1})), rand('o', 70, 0, 8), rand('b2', 70, 8, 11), mid('u1', 0, 8, 100, euro(19200)), mid('u2', 8, 11, 100, euro(7200), {grootte:20}), zin('z4', `controle: ${euro(19200)} × 1,375 = ${euro(26400)}`, {grootte:20})]}
]);

// ---- 15200 euro: +25% en daarna −25% ----
const naElkaar = (() => {
 const X = 14, U = 340 / 20000, H = 40, balk = (id, y, v, e = {}) => vak(id, X, y, v * U, H, {letter:18, ...e}), stukje = (id, y, van, v, e = {}) => vak(id, X + van * U, y, v * U, H, {tint:2, letter:15, ...e});
 const snij = (id, y, v, n) => reeks(n - 1).map(i => ({...streep(id + i, X + (i + 1) * v / n * U, y, X + (i + 1) * v / n * U, y + H), zicht:.6}));
 const l1 = balk('a', 26, 15200, {t:euro(15200)});
 return metMaat(MAAT, [
  {items:[l1]},
  {duur:1800, items:[l1, ...snij('s', 26, 15200, 4), balk('b', 90, 15200, {begin:{y:26, zicht:0}, fase:[0, .4]}), stukje('p', 90, 15200, 3800, {t:'+' + euro(3800), begin:{b:0, zicht:0}, fase:[.4, .8]}), zin('z1', `+25%: ${euro(15200)} × 1,25 = ${euro(19000)}`, {grootte:20, nadruk:true, fase:[.8, 1]})]},
  {duur:1800, items:[l1, balk('b', 90, 15200, {t:'', rand:0}), stukje('p', 90, 15200, 3800, {tint:1, rand:0, t:''}), vak('bh', X, 90, 19000 * U, H, {kleur:0, wit:0, t:euro(19000), letter:18}), ...snij('q', 90, 19000, 4), kader('k', X + 14250 * U, 84, 4750 * U, 52, {fase:[.6, 1]}), zin('z2', `25% van ${euro(19000)} is ${euro(4750)}`, {fase:[.6, 1]})]},
  {duur:1800, items:[l1, vak('bh', X, 90, 19000 * U, H, {kleur:.35, t:euro(19000), letter:18}), balk('c', 154, 14250, {begin:{y:90, zicht:0}}), stukje('m', 154, 14250, 4750, {zicht:.3, t:'−' + euro(4750)}), tekst('cc', X + 14250 * U / 2, 181, euro(14250), {grootte:18}), zin('z3', `${euro(19000)} × 0,75 = ${euro(14250)}`, NADRUK)]},
  {duur:1000, items:[l1, balk('c', 90, 14250, {t:euro(14250)}), {soort:'lijnstuk', id:'l', x1:X + 15200 * U, x2:X + 15200 * U, y1:20, y2:140}, vak('gat', X + 14250 * U, 90, 950 * U, H, {tint:2, zicht:.5}), tekst('f', 200, 176, '1,25 × 0,75 = 0,9375', {grootte:24}), zin('z4', `${euro(950)} euro lager dan het begin`, NADRUK)]}
 ]);
})();

// ---- Van 40% naar 25%: procentpunt en procent ----
const punten = (() => {
 const C = 17, X = 20, Y = 24, hok = (i, e = {}) => vak('h' + i, X + (i % 10) * C, Y + Math.floor(i / 10) * C, C, C, {lijn:1, kleur:i < 40 ? 1 : 0, ...e}), veld = f => reeks(100).map(i => hok(i, f?.(i)));
 const Z = (id, y, t, e = {}) => tekst(id, 298, y, t, {grootte:22, ...e});
 const B = i => ({x:26 + (i % 8) * 44, y:30 + Math.floor(i / 8) * 26, b:44, h:26});
 return metMaat(MAAT, [
  {items:[...veld(), Z('a', 100, '40 van de 100')]},
  {duur:2000, items:[...veld(i => i > 24 && i < 40 ? {tint:2, kleur:.5, fase:beurt(39 - i, 15)} : {}), Z('a1', 80, '40% → 25%'), Z('a2', 120, '15 hokjes minder', {vlak:2, grootte:20})]},
  {duur:900, items:[...veld(i => i > 24 && i < 40 ? {tint:2, kleur:.5} : {}), Z('b1', 80, '25 − 40 = −15'), Z('b2', 120, '15 procentpunt', NADRUK), Z('b3', 150, 'van alle leden', {grootte:18})]},
  {duur:2000, items:[...reeks(100).filter(i => i < 40).map(i => hok(i, {...B(i), tint:i > 24 ? 2 : 1, kleur:i > 24 ? .5 : 1})), tekst('c', 200, 190, 'Kijk nu alleen naar de 40 sporters.', {grootte:20})]},
  {duur:900, items:[...reeks(40).map(i => hok(i, {...B(i), tint:i > 24 ? 2 : 1, kleur:i > 24 ? .5 : 1})), tekst('d', 200, 190, '15 van de 40: 15 : 40 = 0,375', {grootte:22}), zin('e', '37,5% minder sporters', NADRUK)]}
 ]);
})();

export default {'rk.v.001': taal, 'rk.v.002': gelijk, 'rk.v.003': schalen, 'rk.v.004': eenheid, 'rk.v.005': evenredig, 'rk.v.022': mengen, 'b.quantity': kwart, 'rk.v.006': touw, 'rk.v.007': terug, 'rk.v.008': factor,
 'rk.v.014': toename, 'rk.v.015': bepalen, 'rk.v.016': terugrekenen, 'rk.v.017': naElkaar, 'rk.v.018': punten};
