// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Tafels en vermenigvuldigen" en "Delen en rest".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- 7 × 8 via 5 × 8: rijen van 8 ----
const tafel = (() => {
 const D = 23, X = 58, rij = (r, gat = 0, f = () => ({})) => reeks(8).map(i => stip(`f${r}-${i}`, X + i * D, 34 + r * D + (r > 4 ? gat : 0), {straal:9.5, tint:r > 4 ? 2 : 1, ...f(i)}));
 const alle = (gat, f) => reeks(7).flatMap(r => rij(r, gat, i => f?.(r, i) || {}));
 const nr = (n, gat, f) => reeks(n).map(r => tekst('n' + r, 26, 41 + r * D + (r > 4 ? gat : 0), String(r + 1), {grootte:18, ...(f ? {fase:beurt(r, n)} : {})}));
 const zij = (id, y, t, e = {}) => tekst(id, 320, y, t, {grootte:26, ...e});
 return metMaat(MAAT, [
  {items:[...alle(0, () => ({tint:1})), zij('s', 110, '7 × 8 = ?')]},
  {duur:1400, items:[...alle(18), zij('s1', 88, '5 × 8', V1), zij('s2', 186, '2 × 8', V2)]},
  {duur:900, items:[...alle(18), zij('s3', 88, '40', {grootte:32, ...V1}), zij('s2', 186, '2 × 8', V2)]},
  {duur:900, items:[...alle(18), zij('s3', 88, '40', {grootte:32, ...V1}), zij('s4', 186, '16', {grootte:32, ...V2})]},
  {duur:1200, items:[...alle(0), ...somrij([['a', '40', V1], ['p', '+'], ['b', '16', V2]], {x:320, y:96, grootte:26}), zij('u', 140, '= 56', {grootte:34, nadruk:true})]},
  {duur:2400, items:[...alle(0, () => ({tint:1})), ...nr(7, 0, true), zij('d1', 96, '56 : 8 = 7', NADRUK), zij('d2', 134, '7 rijen van 8', {grootte:20})]}
 ]);
})();

// ---- 7 × 8 en 56 : 8 als sprongen ----
const sprongen = (() => {
 const L = getallenlijn({min:0, max:64, per:8, kort:4, y:146, grootte:17}), hop = (id, van, naar, n, e = {}) => ({soort:'hop', id, x1:L.pos(van), x2:L.pos(naar), y:140, n, v:1, hoog:26, ...e});
 const nieuw = {begin:{v:0, zicht:1}}, som = d => somrij(d, {y:44, grootte:28}), nr = (n, e = () => ({})) => reeks(n).map(i => tekst('n' + i, L.pos(i * 8 + 4), 92, String(i + 1), {grootte:18, ...e(i)}));
 return metMaat(MAAT, [
  {items:[...L.items, ...som([['s', '7 × 8 = ?']])]},
  {duur:2400, items:[...L.items, hop('a', 0, 40, 5, nieuw), ...nr(5, i => ({fase:beurt(i, 5)})), ...som([['a1', '5 × 8 = 40', V1]])]},
  {duur:1200, items:[...L.items, hop('a', 0, 40, 5, {bal:0}), hop('b', 40, 48, 1, {tint:2, ...nieuw}), ...nr(6, i => i > 4 ? {fase:[.5, 1]} : {}), ...som([['a1', '40', V1], ['p', '+'], ['b1', '8', V2], ['u1', '= 48']])]},
  {duur:1200, items:[...L.items, hop('a', 0, 40, 5, {bal:0}), hop('b', 40, 48, 1, {tint:2, bal:0}), hop('c', 48, 56, 1, {tint:2, ...nieuw}), ...nr(7, i => i > 5 ? {fase:[.5, 1]} : {}), ...som([['a2', '7 × 8 = 56', NADRUK]])]},
  {duur:900, items:[...L.items, stip('doel', L.pos(56), 146, {straal:9, tint:2}), ...som([['d', '56 : 8 = ?']]), tekst('o', 200, 214, 'Hoeveel sprongen van 8 tot 56?', {grootte:20})]},
  {duur:2800, items:[...L.items, stip('doel', L.pos(56), 146, {straal:9, tint:2}), hop('q', 0, 56, 7, nieuw), ...nr(7, i => ({fase:beurt(i, 7)})), ...som([['d1', '56 : 8 = 7', NADRUK]]), tekst('o', 200, 214, 'Hoeveel sprongen van 8 tot 56?', {grootte:20})]}
 ]);
})();

// ---- Een rek van 5 rijen met 4 vakjes ----
const rek = (() => {
 const C = 34, X = 60, Y = 26, hok = (r, k, e = {}) => vak(`h${r}-${k}`, X + k * C, Y + r * C, C, C, {kleur:0, ...e}), alle = f => reeks(5).flatMap(r => reeks(4).map(k => hok(r, k, f(r, k))));
 const zij = (id, y, t, e = {}) => tekst(id, 316, y, t, {grootte:22, ...e});
 const tel = f => reeks(5).map(r => tekst('t' + r, X + 4 * C + 26, Y + (r + .5) * C + 8, String((r + 1) * 4), {grootte:22, ...f(r)}));
 return metMaat(MAAT, [
  {items:alle(() => ({}))},
  {duur:2000, items:[...alle(() => ({})), ...reeks(5).map(r => kader('r' + r, X - 5, Y + r * C + 3, 4 * C + 10, C - 6, {fase:beurt(r, 5)})), ...reeks(5).map(r => tekst('n' + r, 34, Y + (r + .5) * C + 8, String(r + 1), {grootte:22, fase:beurt(r, 5)})), zij('a', 110, '5 rijen')]},
  {duur:1600, items:[...alle((r, k) => r ? {} : {kleur:1, fase:beurt(k, 4)}), ...reeks(5).map(r => tekst('n' + r, 34, Y + (r + .5) * C + 8, String(r + 1), {grootte:22})), zij('a', 110, '5 rijen'), zij('b', 146, '4 in één rij'), zij('c', 190, '5 × 4', {grootte:30, nadruk:true, fase:[.7, 1]})]},
  {duur:3000, items:[...alle((r, k) => ({kleur:1, ...(r ? {fase:beurt(r - 1, 4)} : {})})), ...tel(r => ({fase:r ? beurt(r - 1, 4) : [0, .1]})), zij('d', 110, '5 × 4 = 20', {grootte:24, nadruk:true, fase:[.8, 1]})]},
  {duur:1800, items:[...reeks(5).flatMap(r => reeks(4).map(k => vak(`h${r}-${k}`, X - 20 + r * C, Y + 14 + k * C, C, C))), zij('e', 96, 'gedraaid:', {grootte:20}), zij('f', 130, '4 × 5 = 20', {grootte:28, nadruk:true})]}
 ]);
})();

// ---- 34 × 26: het vlak in 30 en 4 ----
const groot = (() => {
 const S = 6.6, X = 60, Y = 50, H = 26 * 5.2, strook = (i, e = {}) => vak('s' + i, X + i * 10 * S, Y, 10 * S, H, {rand:1, letter:22, ...e}), vier = (dx, e = {}) => vak('v', X + 30 * S + dx, Y, 4 * S, H, {tint:2, letter:16, ...e});
 const h = tekst('h', 34, Y + H / 2 + 8, '26', {grootte:24}), som = d => somrij(d, {y:228, grootte:26});
 const b1 = (t, e) => tekst('b1', X + 15 * S, Y - 12, t, {grootte:24, ...e}), b2 = (dx, e) => tekst('b2', X + 32 * S + dx, Y - 12, '4', {grootte:24, ...e});
 return metMaat([400, 244], [
  {items:[...reeks(3).map(i => strook(i, {rand:0})), vier(0, {tint:1, rand:0}), vak('om', X, Y, 34 * S, H, {kleur:0, wit:0}), h, tekst('b0', X + 17 * S, Y - 12, '34', {grootte:24}), ...som([['a', '34 × 26 = ?']])]},
  {duur:1400, items:[...reeks(3).map(i => strook(i, {rand:0})), vier(18), vak('om', X, Y, 30 * S, H, {kleur:0, wit:0}), h, b1('30', V1), b2(18, V2), ...som([['b', '34 = 30 + 4']])]},
  {duur:1000, items:[strook(0, {t:'260'}), ...reeks(2).map(i => strook(i + 1, {rand:1, kleur:.35})), vier(18), h, b1('30', V1), b2(18, V2), ...som([['c', '10 × 26 = 260', V1]])]},
  {duur:1600, items:[...reeks(3).map(i => strook(i, {t:'260', ...(i ? {fase:beurt(i - 1, 2)} : {})})), vier(18), h, b1('30', V1), b2(18, V2), ...som([['d', '30 × 26 = 780', V1]])]},
  {duur:1000, items:[...reeks(3).map(i => strook(i, {t:'260'})), vier(18, {t:''}), kader('k', X + 30 * S + 12, Y - 6, 4 * S + 12, H + 12), h, b1('30', V1), b2(18, V2), ...som([['e', '4 × 26 = 104', V2]])]},
  {duur:1400, items:[...reeks(3).map(i => strook(i, {t:'260'})), vier(0), h, tekst('b0', X + 17 * S, Y - 12, '34', {grootte:24}), ...som([['f', '780', V1], ['p', '+'], ['g', '104', V2], ['u', '= 884', NADRUK]])]}
 ]);
})();

// ---- ? × 6 = 126: stoelen in rijen van 6 ----
const ontbreekt = (() => {
 const C = 15, X = 40, Y = 92, hoop = i => ({x:44 + (i % 21) * C, y:Y + Math.floor(i / 21) * C}), kol = i => { const k = Math.floor(i / 6); return {x:X + k * C + (k > 19 ? 12 : 0), y:Y + (i % 6) * C}; };
 const st = (i, p, e = {}) => vak('c' + i, p.x, p.y, C, C, {lijn:.8, ...e}), som = d => somrij(d, {y:44, grootte:30}), zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:24, ...e});
 return metMaat(MAAT, [
  {items:[...som([['v', '?', V2], ['k', '× 6 = 126']]), ...reeks(126).map(i => st(i, hoop(i)))]},
  {duur:900, items:[...som([['w', '126 : 6 = ?']]), ...reeks(126).map(i => st(i, hoop(i))), zin('o', 'Hoeveel keer past 6 in 126?')]},
  {duur:1400, items:[...som([['w', '126 : 6 = ?']]), ...reeks(126).map(i => st(i, {...hoop(i), y:hoop(i).y + (i > 119 ? 18 : 0)}, i > 119 ? {tint:2} : {})), zin('o1', '126 = 120 + 6')]},
  {duur:3200, items:[...som([['x', '120 : 6 = 20', V1]]), ...reeks(126).map(i => i < 120 ? st(i, kol(i), {fase:beurt(Math.floor(i / 6), 20)}) : st(i, {...hoop(i), y:hoop(i).y + 18}, {tint:2, zicht:.35})), zin('o2', '20 groepjes van 6')]},
  {duur:1400, items:[...som([['x2', '20', V1], ['p2', '+'], ['y2', '1', V2], ['u2', '= 21', NADRUK]]), ...reeks(126).map(i => st(i, kol(i), i > 119 ? {tint:2} : {})), zin('o3', 'en nog 1 groepje van 6')]},
  {duur:900, items:[...som([['z', '21 × 6 = 126', NADRUK]]), ...reeks(126).map(i => st(i, {...kol(i), x:X + Math.floor(i / 6) * C}, {tint:i > 119 ? 2 : 1})), zin('o4', 'controle: 120 + 6 = 126')]}
 ]);
})();

// ---- 28 stiften: 4 bakjes, of 4 per bakje ----
const verdelen = (() => {
 const stift = (i, p, e = {}) => vak('s' + i, p.x, p.y, 8, 34, {lijn:1, ...e}), hoop = i => ({x:52 + i * 11, y:26});
 const bakX = b => 16 + b * 96, A = i => ({x:bakX(i % 4) + 5 + Math.floor(i / 4) * 11, y:104}), klX = b => 12 + b * 55, B = i => ({x:klX(Math.floor(i / 4)) + 4 + (i % 4) * 10.5, y:104});
 const bak = (id, x, b, e = {}) => vak(id, x, 98, b, 48, {kleur:0, wit:0, lijn:2.5, ...e}), zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:24, ...e});
 const zeven = (id, xs, b, t, f) => xs.map((x, i) => tekst(id + i, x + b / 2, 176, t(i), {grootte:22, ...(f ? {fase:beurt(i, xs.length)} : {})}));
 return metMaat(MAAT, [
  {items:[...reeks(28).map(i => stift(i, hoop(i))), zin('z', '28 : 4')]},
  {duur:900, items:[...reeks(28).map(i => stift(i, hoop(i))), zin('z1', '4 × 7 = 28, dus 28 : 4 = 7', NADRUK)]},
  {duur:4000, items:[...reeks(28).map(i => stift(i, A(i), {fase:beurt(i, 28)})), ...reeks(4).map(b => bak('a' + b, bakX(b), 84, {fase:[0, .05]})), zin('z2', 'om de beurt één in elk bakje')]},
  {duur:900, items:[...reeks(28).map(i => stift(i, A(i))), ...reeks(4).map(b => bak('a' + b, bakX(b), 84)), ...zeven('t', reeks(4).map(bakX), 84, () => '7'), zin('z3', '7 stiften in elk bakje', NADRUK)]},
  {duur:3600, items:[...reeks(28).map(i => stift(i, B(i), {tint:2, fase:beurt(Math.floor(i / 4), 7)})), ...reeks(7).map(b => bak('b' + b, klX(b), 48, {fase:beurt(b, 7)})), zin('z4', 'steeds 4 in een bakje')]},
  {duur:1800, items:[...reeks(28).map(i => stift(i, B(i), {tint:2})), ...reeks(7).map(b => bak('b' + b, klX(b), 48)), ...zeven('u', reeks(7).map(klX), 48, i => String(i + 1), true), zin('z5', '7 bakjes', NADRUK)]}
 ]);
})();

// ---- 238 : 7: kolommen van 7 ----
const exact = (() => {
 const C = 9.6, Y = 88, kolX = (k, gat) => 14 + k * C + Math.floor(k / 10) * 6 + (k > 29 ? gat : 0), kol = (k, e = {}, gat = 10) => vak('k' + k, kolX(k, gat), Y, C, 7 * C, {lijn:1, tint:k > 29 ? 2 : 1, ...e});
 const strepen = (n, z = .35, gat = 10) => [0, 1, 2, 3].filter(d => d * 10 < n).flatMap(d => reeks(6).map(i => ({soort:'snede', id:`l${d}-${i}`, x1:kolX(d * 10, gat), x2:kolX(Math.min(d * 10 + 9, n - 1), gat) + C, y1:Y + (i + 1) * C, y2:Y + (i + 1) * C, zicht:z})));
 const som = d => somrij(d, {y:40, grootte:28}), zin = (id, t, e = {}) => tekst(id, 200, 220, t, {grootte:22, ...e}), onder = (id, k, n, t, e, gat = 10) => tekst(id, (kolX(k, gat) + kolX(k + n - 1, gat) + C) / 2, Y + 7 * C + 28, t, {grootte:20, ...e});
 const heel = {...vak('balk', 14, Y, 34 * C + 18, 7 * C, {t:'238', letter:28})};
 return metMaat(MAAT, [
  {items:[...som([['a', '238 : 7 = ?']]), heel]},
  {duur:2200, items:[...som([['b', '30 × 7 = 210', V1]]), ...reeks(30).map(k => kol(k, {fase:beurt(k, 30)})), ...strepen(30), onder('g1', 0, 10, '10', {}), onder('g2', 10, 10, '10', {}), onder('g3', 20, 10, '10', {}), zin('o1', '30 groepen van 7')]},
  {duur:1000, items:[...som([['c', '238 − 210 = 28', V2]]), ...reeks(30).map(k => kol(k)), ...strepen(30), vak('rest', kolX(30, 10), Y, 4 * C, 7 * C, {tint:2, t:'28', letter:18}), onder('g1', 0, 10, '10', {}), onder('g2', 10, 10, '10', {}), onder('g3', 20, 10, '10', {}), zin('o2', 'er blijft 28 over')]},
  {duur:1400, items:[...som([['d', '28 : 7 = 4', V2]]), ...reeks(34).map(k => kol(k, k > 29 ? {fase:beurt(k - 30, 4)} : {})), ...strepen(34), onder('g1', 0, 10, '10', {}), onder('g2', 10, 10, '10', {}), onder('g3', 20, 10, '10', {}), onder('g4', 30, 4, '4', {}), zin('o3', 'nog 4 groepen van 7')]},
  {duur:900, items:[...som([['e', '30', V1], ['p', '+'], ['f', '4', V2], ['u', '= 34', NADRUK]]), ...reeks(34).map(k => kol(k)), ...strepen(34), onder('h1', 0, 30, '30 groepen', V1), onder('h2', 30, 4, '4', V2), zin('o4', 'tel de groepen op: 238 : 7 = 34')]},
  {duur:900, items:[...som([['g', '34 × 7 = 238', NADRUK]]), ...reeks(34).map(k => kol(k)), ...strepen(34), onder('h1', 0, 30, '210', V1), onder('h2', 30, 4, '28', V2), zin('o5', '210 + 28 = 238, geen rest')]}
 ]);
})();

// ---- 80 kaarten in pakjes van 6 ----
const rest = (() => {
 const K = (i, p, e = {}) => vak('k' + i, p.x, p.y, 10, 14, {lijn:.8, ...e}), hoop = i => ({x:40 + (i % 20) * 16, y:70 + Math.floor(i / 20) * 20});
 const pX = p => 14 + (p % 7) * 54, pY = p => 64 + Math.floor(p / 7) * 58, pak = i => { const p = Math.floor(i / 6), n = i % 6; return {x:pX(p) + 6 + (n % 3) * 12, y:pY(p) + 6 + Math.floor(n / 3) * 17}; };
 const om = (p, e = {}) => vak('p' + p, pX(p), pY(p), 48, 44, {kleur:0, wit:0, ...e}), som = d => somrij(d, {y:40, grootte:26}), zin = (id, t, e = {}) => tekst(id, 200, 218, t, {grootte:24, ...e});
 const over = i => ({x:20 + (i % 20) * 18, y:176});
 return metMaat([400, 244], [
  {items:[...som([['a', '80 : 6 = ?']]), ...reeks(80).map(i => K(i, hoop(i)))]},
  {duur:3600, items:[...som([['b', '10 × 6 = 60', V1]]), ...reeks(80).map(i => i < 60 ? K(i, pak(i), {fase:beurt(Math.floor(i / 6), 10)}) : K(i, over(i - 60), {fase:[0, .1]})), ...reeks(10).map(p => om(p, {fase:beurt(p, 10)})), zin('o1', '20 kaarten over: er past meer')]},
  {duur:1800, items:[...som([['c', '13 × 6 = 78', V1]]), ...reeks(80).map(i => i < 78 ? K(i, pak(i), i > 59 ? {fase:beurt(Math.floor(i / 6) - 10, 3)} : {}) : K(i, over(i - 60), {tint:2})), ...reeks(13).map(p => om(p, p > 9 ? {fase:beurt(p - 10, 3)} : {})), zin('o2', '13 volle pakjes', NADRUK)]},
  {duur:1400, items:[...som([['d', '14 × 6 = 84: te veel']]), ...reeks(80).map(i => K(i, pak(i), i > 77 ? {tint:2} : {})), ...reeks(4).map(n => K(80 + n, pak(80 + n), {kleur:0, begin:{zicht:0}, fase:[.5, 1]})), ...reeks(14).map(p => om(p, p > 12 ? {zicht:.5} : {})), zin('o3', 'voor pakje 14 mis je er 4')]},
  {duur:1200, items:[...som([['e', '80 − 78 ='], ['f', '2', V2]]), ...reeks(80).map(i => i < 78 ? K(i, pak(i)) : K(i, {x:pak(i).x + 6, y:pak(i).y + 6}, {tint:2})), ...reeks(13).map(p => om(p)), zin('o4', '13 pakjes, rest 2', NADRUK)]},
  {duur:900, items:[...som([['g', '13 × 6', V1], ['p', '+'], ['h', '2', V2], ['u', '= 80', NADRUK]]), ...reeks(80).map(i => i < 78 ? K(i, pak(i)) : K(i, {x:pak(i).x + 6, y:pak(i).y + 6}, {tint:2})), ...reeks(13).map(p => om(p)), zin('o5', 'controle: 78 + 2 = 80')]}
 ]);
})();

// ---- 65 mensen in busjes van 14 ----
const situatie = (() => {
 const D = 9.4, busX = b => 8 + b * 78, inBus = i => { const b = Math.floor(i / 14), n = i % 14; return [busX(b) + 8 + (n % 7) * D - 1, 146 + Math.floor(n / 7) * 16]; }, hoop = i => [44 + (i % 17) * 19.5, 66 + Math.floor(i / 17) * 17];
 const m = (i, p, e = {}) => stip('m' + i, p[0], p[1], {straal:5, tint:i < 56 ? 1 : 2, ...e}), bus = (b, e = {}) => [vak('b' + b, busX(b), 128, 72, 44, {kleur:0, wit:0, lijn:2.5, ...e}), ...[16, 56].map((d, j) => stip(`w${b}-${j}`, busX(b) + d, 176, {straal:6, kleur:0, ...e}))];
 const som = d => somrij(d, {y:40, grootte:26}), zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:24, ...e}), nr = (n, f = () => ({})) => reeks(n).map(b => tekst('n' + b, busX(b) + 36, 200, String(b + 1), {grootte:18, ...f(b)}));
 const rij = i => [90 + (i - 56) * 26, 84];
 return metMaat(MAAT, [
  {items:[...som([['a', '65 mensen, 14 per busje']]), ...reeks(65).map(i => m(i, hoop(i), {tint:1})), ...bus(0)]},
  {duur:4000, items:[...som([['b', '4 × 14 = 56', V1]]), ...reeks(65).map(i => i < 56 ? m(i, inBus(i), {fase:beurt(i, 56)}) : m(i, rij(i), {fase:[.9, 1]})), ...reeks(4).flatMap(b => bus(b, b ? {fase:[b / 4 - .05, b / 4 + .05]} : {})), ...nr(4, b => ({fase:beurt(b, 4)})), zin('o1', '4 busjes zijn vol')]},
  {duur:900, items:[...som([['c', '65 : 14 = 4 rest'], ['d', '9', V2]]), ...reeks(65).map(i => m(i, i < 56 ? inBus(i) : rij(i))), ...reeks(4).flatMap(b => bus(b)), ...nr(4), kader('k', 76, 68, 236, 32), zin('o2', '9 mensen staan nog buiten')]},
  {duur:2200, items:[...som([['e', '4', V1], ['p', '+'], ['f', '1', V2], ['u', '= 5 busjes', NADRUK]]), ...reeks(65).map(i => m(i, inBus(i), i > 55 ? {fase:beurt(i - 56, 9, .2, 1)} : {})), ...reeks(5).flatMap(b => bus(b, b > 3 ? {fase:[0, .2]} : {})), ...nr(5, b => b > 3 ? {fase:[0, .2]} : {}), zin('o3', 'busje 5 is wel nodig')]}
 ]);
})();

export default {'a.mul': tafel, 'a.divide': sprongen, 'rk.g.010': rek, 'rk.g.012': groot, 'a.missing': ontbreekt, 'rk.g.013': verdelen, 'rk.g.014': exact, 'a.remainder': rest, 'rk.g.017': situatie};
