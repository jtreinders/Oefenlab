// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Machten, wortels en grote getallen" en "Schatten en rekenmachine".
import {MAAT, reeks, beurt, tekst, breuk, somrij, stip, metMaat, kader, streep, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- 3⁴: steeds drie keer zoveel hokjes ----
const machten = (() => {
 const C = 16, X = 22, Y = 74;
 // Hokje i in het drietallig stelsel: rij in een blokje, kolom, blokje naast elkaar, blokjes onder elkaar.
 const plek = i => { const d = [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9) % 3, Math.floor(i / 27)]; return {x:X + d[0] * C + d[2] * (3 * C + 5), y:Y + d[1] * C + d[3] * (3 * C + 5)}; };
 const hok = (n, oud) => reeks(n).map(i => ({...vak('h' + i, plek(i).x, plek(i).y, C, C, {lijn:1, tint:oud && i >= oud ? 2 : 1}), ...(oud && i >= oud ? {begin:{...plek(i % oud), zicht:0}, fase:beurt(Math.floor(i / oud) - 1, 2)} : {})}));
 const kop = actief => somrij([['g', '3⁴'], ['i', '='], ...reeks(4).flatMap(i => [...(i ? [['x' + i, '×']] : []), ['d' + i, '3', i < actief ? V1 : {}]])], {y:40, grootte:30});
 const rechts = (id, t, e = {}) => tekst(id, 294, 150, t, {grootte:30, ...e});
 const zes = (r, e = {}) => reeks(6 * r).map(i => vak('z' + i, 30 + (i % 6) * 22, 74 + Math.floor(i / 6) * 22, 22, 22, {lijn:1, ...(i >= 6 ? {begin:{y:74, zicht:0}, fase:beurt(Math.floor(i / 6) - 1, 5)} : {}), ...e}));
 const zesmacht = (t, e = {}) => [tekst('q6', 180, 40, '6', {grootte:30}), tekst('qe', 197, 28, t, {grootte:20, nadruk:true}), tekst('qu', 240, 40, '= 36', {grootte:30, ...e})];
 return metMaat([400, 244], [
  {items:[tekst('g', 90, 120, '3⁴', {grootte:44}), tekst('en', 180, 120, 'en', {grootte:22, vet:false}), tekst('q6', 254, 120, '6', {grootte:44}), tekst('qe', 278, 100, '?', {grootte:26, nadruk:true}), tekst('qu', 330, 120, '= 36', {grootte:36})]},
  {duur:1200, items:kop(0)},
  {duur:1200, items:[...kop(1), ...hok(3).map((h, i) => ({...h, fase:beurt(i, 3)})), rechts('r1', '3')]},
  {duur:1600, items:[...kop(2), ...hok(9, 3), rechts('r2', '3 × 3 = 9')]},
  {duur:1800, items:[...kop(3), ...hok(27, 9), rechts('r3', '9 × 3 = 27')]},
  {duur:2000, items:[...kop(4), ...hok(81, 27), rechts('r4', '27 × 3 = 81', NADRUK)]},
  {duur:900, items:[...zesmacht('?'), ...zes(1), tekst('o1', 290, 92, 'één keer 6', {grootte:22})]},
  {duur:2400, items:[...zesmacht('2'), ...zes(6), tekst('o2', 290, 146, '6 × 6 = 36', {grootte:28, nadruk:true, fase:[.8, 1]})]}
 ]);
})();

// ---- √29: past 29 in een vierkant? ----
const wortels = (() => {
 const C = 25, X = 26, Y = 50;
 const hok = (i, p, e = {}) => vak('h' + i, p.x, p.y, C, C, {lijn:1.5, ...e});
 const hoop = i => ({x:20 + (i % 10) * 36, y:80 + Math.floor(i / 10) * 36}), vierkant = i => ({x:X + (i % 5) * C, y:Y + Math.floor(i / 5) * C});
 const los = i => ({x:236 + (i - 25) * 34, y:Y + 20}), rand = i => i < 6 ? {x:X + 5 * C, y:Y + i * C} : {x:X + (10 - i) * C, y:Y + 5 * C};   // de 11 plekken om 5 × 5 heen
 const over = f => reeks(4).map(k => hok(25 + k, f(k), {tint:2}));
 const L = getallenlijn({min:4, max:7, per:1, kort:1, y:110, x:40, b:320, grootte:24});
 const kop = tekst('kop', 200, 32, '√29', {grootte:32});
 return metMaat(MAAT, [
  {items:[kop, ...reeks(29).map(i => hok(i, hoop(i)))]},
  {duur:2800, items:[kop, ...reeks(25).map(i => hok(i, vierkant(i), {fase:beurt(i, 25)})), ...over(k => los(25 + k)), tekst('z', X + 2.5 * C, 206, '5', {grootte:24}), tekst('o', 296, 130, '4 over', {grootte:24, vlak:2, fase:[.8, 1]})]},
  {duur:900, items:[kop, ...reeks(25).map(i => hok(i, vierkant(i))), ...over(k => los(25 + k)), tekst('z', X + 2.5 * C, 206, '5', {grootte:24}), tekst('o', 296, 130, '4 over', {grootte:24, vlak:2}), tekst('k5', 296, 186, '5² = 25', {grootte:28, nadruk:true})]},
  {duur:2600, items:[kop, ...reeks(25).map(i => hok(i, vierkant(i))), ...over(k => rand(k)).map((h, k) => ({...h, fase:beurt(k, 4, 0, .5)})), ...reeks(7).map(k => hok('l' + k, rand(k + 4), {kleur:0, fase:beurt(k, 7, .5, .9)})), tekst('z6', X + 3 * C, 226, '6', {grootte:24, fase:[.8, 1]}), tekst('o6', 296, 100, '7 te weinig', {grootte:24, fase:[.8, 1]}), tekst('k6', 296, 150, '6² = 36', {grootte:28, nadruk:true, fase:[.8, 1]})]},
  {duur:1400, items:[...L.items, tekst('b5', L.pos(5), 184, '√25', {grootte:22}), tekst('b6', L.pos(6), 184, '√36', {grootte:22}), stip('w', L.pos(Math.sqrt(29)), 110, {straal:9, tint:2}), tekst('w29', L.pos(Math.sqrt(29)), 78, '√29', {grootte:24, vlak:2}), tekst('u', 200, 226, '√29 ligt tussen 5 en 6', {grootte:26, nadruk:true, fase:[.6, 1]})]}
 ]);
})();

// ---- 1,89 miljoen en 1,89 × 10⁻⁵: de komma springt ----
const groot = (() => {
 const S = 40, Y = 120;
 // cijfers: tekst per plek; plek 0 staat op x0. De komma staat na plek k (dus op x0 + (k + .5) S).
 const rij = (id, x0, t, f = () => ({})) => [...t].map((c, i) => c === ' ' ? null : tekst(id + i, x0 + i * S, Y, c, {grootte:38, ...f(i, c)})).filter(Boolean);
 const komma = (x0, k, e = {}) => tekst('komma', x0 + (k + .5) * S, Y + 2, ',', {grootte:44, nadruk:true, ...e});
 const sprong = (x0, van, naar, v, e = {}) => ({soort:'hop', id:'s' + van, x1:x0 + (van + .5) * S, x2:x0 + (naar + .5) * S, y:Y + 10, n:Math.abs(naar - van), v:1, hoog:-20, bal:0, tint:2, ...(v ? {begin:{v:0, zicht:1}, fase:[.05, .95]} : {}), ...e});
 const tel = (x0, van, n, r, start, nieuw) => reeks(n).map(i => tekst('t' + (start + i), x0 + (van + r * (i + .5) + .5) * S, Y + 68, String(start + i + 1), {grootte:18, ...(nieuw ? {fase:beurt(i, n, .05, .95)} : {})}));
 const A = 80, B = 60, nul = {vlak:2}, kop = (id, t, e) => tekst(id, 200, 48, t, {grootte:26, ...e});
 const plekken = (x0, van, n) => reeks(n).map(i => ({soort:'stuk', id:'p' + (van + i), x:x0 + (van + i) * S - 15, y:Y - 34, b:30, h:42, wit:0, lijn:1, zicht:.5}));
 return metMaat(MAAT, [
  {items:[kop('k1', '1,89 miljoen'), ...rij('c', A, '189'), komma(A, 0)]},
  {duur:900, items:[kop('k2', '1,89 × 1 000 000'), ...rij('c', A, '189'), komma(A, 0), ...plekken(A, 3, 4), tekst('o', 200, 214, '6 nullen: 6 plaatsen naar rechts', {grootte:20})]},
  {duur:1600, items:[kop('k2', '1,89 × 1 000 000'), ...rij('c', A, '189'), komma(A, 2, {fase:[.05, .95]}), ...plekken(A, 3, 4), sprong(A, 0, 2, true), ...tel(A, 0, 2, 1, 0, true)]},
  {duur:2600, items:[kop('k2', '1,89 × 1 000 000'), ...rij('c', A, '1890000', i => i > 2 ? {...nul, fase:beurt(i - 3, 4, .05, .95)} : {}), komma(A, 6, {fase:[.05, .95]}), sprong(A, 0, 2), sprong(A, 2, 6, true), ...tel(A, 0, 2, 1, 0), ...tel(A, 2, 4, 1, 2, true)]},
  {duur:900, items:[kop('k3', '1,89 miljoen ='), ...[...'1890000'].map((c, i) => tekst('c' + i, 92 + i * 30 + (i > 0 ? 12 : 0) + (i > 3 ? 12 : 0), Y, c, {grootte:38, nadruk:true}))]},
  {duur:900, items:[kop('k4', '1,89 × 10⁻⁵'), ...rij('d', B + 5 * S, '189'), komma(B + 5 * S, 0), ...plekken(B, 0, 5), tekst('o5', 200, 214, 'min 5: 5 plaatsen naar links', {grootte:20})]},
  {duur:3000, items:[kop('k4', '1,89 × 10⁻⁵'), ...rij('d', B + 5 * S, '189'), komma(B, 0, {fase:[.05, .95]}), ...rij('n', B, '00000', i => ({...nul, fase:beurt(4 - i, 5, .2, .95)})), sprong(B, 5, 0, true), ...tel(B, 5, 5, -1, 0, true)]},
  {duur:900, items:[kop('k5', '1,89 × 10⁻⁵ ='), ...[...'0,0000189'].map((c, i) => tekst(c === ',' ? 'komma' : i < 1 ? 'n0' : i < 6 ? 'n' + (i - 1) : 'd' + (i - 6), 76 + i * 30, Y, c, {grootte:38, nadruk:true}))]}
 ]);
})();

// ---- 287 × 41 schatten: het vlak wordt een handig vlak ----
const schatten = (() => {
 const X = 60, Y = 62, h1 = 41 * 2.6, h0 = 40 * 2.6;
 const blok = (e = {}) => vak('b', X, Y, 287, h1, {...e}), extra = (e = {}) => vak('x', X + 287, Y, 13, h1, {tint:2, ...e});
 const b = (t, e = {}) => tekst('tb', X + 150, Y - 12, t, {grootte:24, ...e}), h = (t, e = {}) => tekst('th', 32, Y + 60, t, {grootte:24, ...e});
 const som = (id, t, e = {}) => tekst(id, 210, 222, t, {grootte:28, ...e});
 const duizend = f => reeks(12).map(i => vak('d' + i, X + (i % 3) * 100, Y + Math.floor(i / 3) * h0 / 4, 100, h0 / 4, {t:'1000', letter:16, lijn:1.5, ...f(i)}));
 const L = getallenlijn({min:11000, max:13000, per:1000, kort:250, y:140, x:50, b:300, schrijf:v => String(v).replace(/(\d{3})$/, ' $1')});
 return metMaat(MAAT, [
  {items:[blok(), b('287'), h('41'), som('s0', '287 × 41')]},
  {duur:1600, items:[blok(), extra({begin:{b:0, zicht:1}, fase:[.1, .7]}), b('300', V2), h('41'), som('s1', '287 → 300')]},
  {duur:1400, items:[blok({h:h0}), extra({h:h0}), vak('weg', X, Y + h0, 300, h1 - h0 + 1, {tint:2, begin:{zicht:1}, y:Y + h0 + 22, zicht:.25}), b('300'), h('40', V2), som('s2', '41 → 40')]},
  {duur:2600, items:[...duizend(i => ({fase:beurt(i, 12)})), b('300'), h('40'), tekst('s3', 210, 222, '1 vakje: 100 × 10 = 1000', {grootte:24})]},
  {duur:1000, items:[...duizend(() => ({})), b('3 × 100', V2), h('4 × 10', {grootte:18, ...V2}), som('s4', '3 × 4 = 12 vakjes: 12 000', {grootte:26, nadruk:true})]},
  {duur:1200, items:[...L.items, stip('e', L.pos(11767), 140, {straal:9}), stip('s', L.pos(12000), 140, {straal:9, tint:2}), tekst('e1', L.pos(11767) - 40, 98, '11 767', {grootte:22, vlak:1}), tekst('s5', L.pos(12000) + 48, 98, '12 000', {grootte:22, vlak:2}), tekst('e2', L.pos(11767) - 40, 66, 'exact', {grootte:18, vet:false}), tekst('s6', L.pos(12000) + 48, 66, 'schatting', {grootte:18, vet:false}), som('s7', 'Dicht bij elkaar', NADRUK)]}
 ]);
})();

// ---- 202 × 25: 202 is 200 en 2 ----
const aanpak = (() => {
 const X = 46, Y = 58, H = 70, B = 300;                              // 200 kolommen = 300 breed; de 2 extra zijn iets breder getekend
 const links = (e = {}) => vak('l', X, Y, B / 2, H, {rand:1, ...e}), rechts = (e = {}) => vak('r', X + B / 2, Y, B / 2, H, {rand:1, ...e});
 const twee = (dx = 0, e = {}) => vak('t', X + B + dx, Y, 8, H, {tint:2, ...e});
 const h = tekst('h', 24, Y + 42, '25', {grootte:22});
 const kaart = (i, t, e = {}) => ({...vak('k' + i, 12 + i * 126, 192, 120, 36, {kleur:0, t, letter:17}), ...e});
 const kaarten = (k = -1, nieuw) => ['uit je hoofd', 'op papier', 'machine'].map((t, i) => kaart(i, t, {kleur:i === k ? 1 : 0, ...(nieuw ? {fase:beurt(i, 3)} : {})}));
 const som = d => somrij(d, {y:166, grootte:26});
 return metMaat(MAAT, [
  {items:[links({rand:0}), rechts({rand:0}), twee(0, {tint:1, rand:0}), vak('om', X, Y, B + 8, H, {kleur:0, wit:0}), h, tekst('b', X + 154, Y - 14, '202', {grootte:24}), ...kaarten()]},
  {duur:1600, items:[links({rand:0}), rechts({rand:0}), vak('om', X, Y, B, H, {kleur:0, wit:0}), twee(18), h, tekst('b', X + 150, Y - 14, '200', {grootte:24, vlak:1}), tekst('b2', X + B + 22, Y - 14, '2', {grootte:24, vlak:2}), ...som([['a', '202 = 200 + 2']]), ...kaarten()]},
  {duur:1600, items:[links({t:'2500', letter:24, fase:[0, .5]}), rechts({t:'2500', letter:24, fase:[.5, 1]}), twee(18), h, tekst('b', X + 150, Y - 14, '100 en 100', {grootte:22, vlak:1}), tekst('b2', X + B + 22, Y - 14, '2', {grootte:24, vlak:2}), ...som([['c', '200 × 25 = 5000', V1]]), ...kaarten()]},
  {duur:1000, items:[links({t:'2500', letter:24}), rechts({t:'2500', letter:24}), twee(18), kader('om2', X + B + 10, Y - 6, 24, H + 12), h, tekst('b', X + 150, Y - 14, '200', {grootte:24, vlak:1}), tekst('b2', X + B + 22, Y - 14, '2', {grootte:24, vlak:2}), ...som([['c', '5000', V1], ['p', '+'], ['d', '2 × 25 = 50', V2]]), ...kaarten()]},
  {duur:1400, items:[links({t:'2500', letter:24}), rechts({t:'2500', letter:24}), twee(), h, tekst('b3', X + 154, Y - 14, '202', {grootte:24}), ...som([['e', '5000', V1], ['q', '+'], ['f', '50', V2], ['u', '= 5050', NADRUK]]), ...kaarten()]},
  {duur:900, items:[links({t:'2500', letter:24}), rechts({t:'2500', letter:24}), twee(), h, tekst('b3', X + 154, Y - 14, '202', {grootte:24}), ...som([['e', '5000', V1], ['q', '+'], ['f', '50', V2], ['u', '= 5050', NADRUK]]), ...kaarten(0)]}
 ]);
})();

// ---- (29 + 7) : 3 met de rekenmachine ----
const invoer = (() => {
 const D = 21, hoop = i => ({x:40 + (i % 12) * D, y:104 + Math.floor(i / 12) * D}), rij = i => ({x:58 + (i % 12) * D, y:96 + Math.floor(i / 12) * 34});
 const f = (i, p, e = {}) => stip('f' + i, p.x, p.y, {straal:9, tint:i < 29 ? 1 : 2, ...e});
 const alle = (plek, e) => reeks(36).map(i => f(i, plek(i), e?.(i)));
 const som = (d, y = 46) => somrij(d, {y, grootte:28});
 const S = [['h', '('], ['a', '29', V1], ['p', '+'], ['b', '7', V2], ['j', ')'], ['d', '÷ 3']];
 const zeven = i => { const n = i - 29; return n < 6 ? {x:322 + (n % 2) * D, y:104 + Math.floor(n / 2) * 26} : {x:374, y:130}; };
 return metMaat(MAAT, [
  {items:[breuk('br', 130, 100, '29 + 7', '3', {grootte:36}), vak('scherm', 250, 72, 110, 50, {kleur:0, t:'13', letter:30}), tekst('sc', 305, 56, 'scherm', {grootte:18, vet:false})]},
  {duur:1800, items:[...som(S), ...alle(hoop, i => ({fase:i < 29 ? [0, .4] : [.4, .7]})), kader('om', 24, 88, 270, 74, {fase:[.7, 1]}), tekst('o', 200, 210, 'alles boven de streep hoort bij elkaar', {grootte:20})]},
  {duur:900, items:[...som([['s', '29 + 7 = 36', NADRUK]]), ...alle(hoop), kader('om', 24, 88, 270, 74)]},
  {duur:2400, items:[...som([['c', '36 ÷ 3 = 12', NADRUK]]), ...alle(rij, i => ({fase:beurt(i, 36)})), ...reeks(3).map(g => kader('g' + g, 42, 82 + g * 34, 264, 28, {fase:[(g + .8) / 3, (g + 1) / 3]})), ...reeks(3).map(g => tekst('t' + g, 344, 104 + g * 34, '12', {grootte:24, fase:[(g + .8) / 3, (g + 1) / 3]}))]},
  {duur:1400, items:[...som([['e', '3 × 13 = 39, geen 36']]), ...alle(rij), ...reeks(3).map(g => stip('x' + g, 58 + 12 * D, 96 + g * 34, {straal:9, kleur:0, fase:beurt(g, 3)})), ...reeks(3).map(g => tekst('t' + g, 352, 104 + g * 34, '13?', {grootte:24}))]},
  {duur:2000, items:[...som([['a2', '29', V1], ['p2', '+'], ['b2', '7 ÷ 3', V2], ['u2', '≈ 31,3']]), ...reeks(36).map(i => i < 29 ? f(i, hoop(i)) : f(i, zeven(i))), kader('om7', 306, 88, 84, 84, {fase:[.7, 1]}), tekst('o2', 200, 210, 'zonder haakjes: alleen de 7 wordt gedeeld', {grootte:18})]}
 ]);
})();

// ---- Maximaal 20,8 kg op de plank: elk blokje is 1 kg ----
const grens = (() => {
 const L = getallenlijn({min:19, max:22, per:1, kort:.2, y:158, x:40, b:320, grootte:22}), X = v => L.pos(v);
 const W = 16, X0 = 22, plank = [streep('plank', 8, 88, 392, 88), streep('steun', 16, 88, 16, 104), streep('steun2', 384, 88, 384, 104)];
 const kg = (n, f = () => ({})) => reeks(n).map(i => vak('kg' + i, X0 + i * W, 60, W, 28, {lijn:1, ...f(i)}));
 const muur = [streep('grens', X0 + 20.8 * W, 38, X0 + 20.8 * W, 104, {nadruk:1}), tekst('gt', 318, 28, 'grens 20,8 kg', {grootte:20, nadruk:true})];
 const punt = (v, e = {}) => stip('p', X(v), 158, {straal:8, tint:v > 20.8 ? 2 : 1, ...e}), op = [...L.items, streep('g2', X(20.8), 138, X(20.8), 178, {nadruk:1})];
 const zin = (id, t, e = {}) => tekst(id, 200, 226, t, {grootte:24, ...e});
 return metMaat(MAAT, [
  {items:[...plank, ...muur, ...op]},
  {duur:1400, items:[...plank, ...muur, ...op, {soort:'hop', id:'h', x1:X(20.8), x2:X(21), y:150, n:1, v:1, hoog:14, begin:{v:0, zicht:1}}, zin('o1', 'gewoon afronden: 21')]},
  {duur:3000, items:[...plank, ...kg(21, i => ({tint:i > 19 ? 2 : 1, begin:{y:10, zicht:0}, fase:beurt(i, 21, 0, .85)})), ...muur, ...op, punt(21), zin('o2', '21 blokjes van 1 kg: te zwaar', {nadruk:true, fase:[.85, 1]})]},
  {duur:1400, items:[...plank, ...kg(21, i => i > 19 ? {tint:2, y:18, x:X0 + 12 * W, zicht:.4} : {}), ...muur, ...op, punt(20), zin('o3', '20 kg blijft onder de grens', {nadruk:true, fase:[.6, 1]})]},
  {duur:900, items:[...plank, ...kg(20), ...muur, vak('bord', 110, 118, 180, 84, {kleur:0, lijn:3, fase:[.5, 1]}), tekst('b1', 200, 150, 'MAXIMAAL', {grootte:22}), tekst('b2', 200, 188, '20 kg', {grootte:32, nadruk:true})]}
 ]);
})();

export default {'rk.g.047': machten, 'rk.g.048': wortels, 'rk.g.049': groot, 'rk.g.050': schatten, 'rk.g.051': aanpak, 'rk.g.052': invoer, 'rk.g.053': grens};
