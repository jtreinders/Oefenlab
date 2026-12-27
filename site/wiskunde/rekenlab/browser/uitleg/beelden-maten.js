// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Maten omrekenen" en "Tijd".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, streep, getallenlijn, klok, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:22, ...e}), som = (d, y = 220, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const lab = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:20, anker:'start', ...e});

// ---- 16 dm en 80 cm ----
const lengte = (() => {
 const X = 16, S = 23, H = 34, dm = (i, e = {}) => vak('d' + i, X + i * S, 48, S, H, {lijn:1.5, ...e}), cm = (i, e = {}) => vak('c' + i, X + i * S, 128, S, H, {tint:2, lijn:1.5, ...e});
 const la = lab('la', X, 40, '16 dm'), lb = lab('lb', X, 120, '80 cm'), heelB = vak('hb', X, 128, 8 * S, H, {tint:2, kleur:0, wit:0, lijn:2.5}), cmv = e => reeks(8).map(i => cm(i, {rand:0, ...e?.(i)}));
 return metMaat(MAAT, [
  {items:[...reeks(16).map(i => dm(i)), la, ...cmv(), heelB, lb]},
  {duur:1800, items:[...reeks(16).map(i => dm(i, i ? {kleur:.25} : {})), la, vak('z', 60, 116, 280, 40, {kleur:.4, begin:{x:X, y:48, b:S, h:H, zicht:0}, fase:[0, .6]}), ...reeks(9).map(i => streep('s' + i, 88 + i * 28, 116, 88 + i * 28, 156, {fase:beurt(i, 9, .5, 1)})), ...reeks(10).map(i => tekst('t' + i, 74 + i * 28, 143, String(i + 1), {grootte:17, fase:beurt(i, 10, .5, 1)})), zin('z1', '1 dm = 10 cm', NADRUK)]},
  {duur:2400, items:[...reeks(16).map(i => dm(i, {t:'10', letter:15, fase:beurt(i, 16)})), la, tekst('u', 200, 130, '16 × 10 = 160', {grootte:26}), zin('z2', '16 dm = 160 cm', NADRUK)]},
  {duur:2000, items:[...reeks(16).map(i => dm(i, {t:'10', letter:15, kleur:i < 8 ? .25 : 1})), lab('la2', X, 40, '160 cm'), ...cmv(i => ({rand:1, t:'10', letter:15})), heelB, lb, kader('k', X + 8 * S - 3, 42, 8 * S + 6, H + 12, {fase:[.6, 1]}), tekst('v', X + 12 * S, 108, '80 cm langer', {grootte:20, nadruk:true, fase:[.6, 1]}), zin('z3', '160 − 80 = 80 cm')]}
 ]);
})();

// ---- 16 g en 8000 mg ----
const massa = (() => {
 const X = 24, S = 44, H = 34, gr = (i, e = {}) => vak('g' + i, X + (i % 8) * S, 34 + Math.floor(i / 8) * H, S, H, {t:'1 g', letter:15, lijn:1.5, ...e}), mg = (e = {}) => vak('mg', X, 140, 8 * S, H, {tint:2, t:'8000 mg', letter:18, ...e}), la = lab('la', X, 26, '16 g');
 return metMaat(MAAT, [
  {items:[...reeks(16).map(i => gr(i)), la, mg()]},
  {duur:1800, items:[...reeks(16).map(i => gr(i, i ? {kleur:.25} : {})), la, ...reeks(10).map(i => vak('h' + i, 40 + i * 32, 140, 32, 40, {t:'100', letter:14, lijn:1.5, kleur:.5, begin:{x:X, y:34, b:4.4, h:H, zicht:0}, fase:[0, .7]})), tekst('tm', 200, 130, '10 × 100 mg', {grootte:20, fase:[.7, 1]}), zin('z1', '1 g = 1000 mg', NADRUK)]},
  {duur:2400, items:[...reeks(16).map(i => gr(i, {t:'1000', fase:beurt(i, 16)})), la, tekst('u', 200, 146, '16 × 1000 = 16 000', {grootte:26}), zin('z2', '16 g = 16 000 mg', NADRUK)]},
  {duur:1600, items:[...reeks(16).map(i => gr(i, {t:'1000', kleur:i > 7 ? .25 : 1})), lab('la2', X, 26, '16 000 mg'), mg({y:112}), kader('k', X - 4, 30, 8 * S + 8, H + 4, {fase:[.5, 1]}), tekst('v', 200, 176, '8000 mg zwaarder', {grootte:22, nadruk:true, fase:[.5, 1]}), zin('z3', '16 000 − 8000 = 8000 mg')]}
 ]);
})();

// ---- 5,3 dl en 0,3975 l ----
const liter = (() => {
 const H = 160, Y = 190, beker = (id, x, v, e = {}) => ({soort:'vat', id, x, y:Y, b:92, h:H, v, ...e}), maat = (id, x, f, e = {}) => reeks(10).flatMap(i => [streep(`${id}s${i}`, x + 46, Y - (i + 1) * 16, x + (i === 4 || i === 9 ? 58 : 53), Y - (i + 1) * 16, e), ...(i === 4 || i === 9 ? [tekst(`${id}t${i}`, x + 62, Y - (i + 1) * 16 + 6, f(i + 1), {grootte:16, anker:'start', ...e})] : [])]);
 const A = 80, B = 270, dl = i => i + ' dl', l = i => i === 10 ? '1 l' : '0,5 l';
 return metMaat(MAAT, [
  {items:[beker('a', A, .53), beker('b', B, .3975, {tint:2}), tekst('ta', A, Y - 30, '5,3 dl', {grootte:22}), tekst('tb', B, Y - 24, '0,3975 l', {grootte:20}), zin('z', 'samen hoeveel liter?', {y:228})]},
  {duur:1600, items:[beker('a', A, .53), ...maat('m', A, dl), beker('b', B, .3975, {tint:2, zicht:0}), tekst('ta', A, Y - 30, '5,3 dl', {grootte:22}), tekst('u1', 286, 80, '10 dl = 1 l', {grootte:26, nadruk:true}), zin('z1', 'van dl naar l: delen door 10', {y:228})]},
  {duur:1400, items:[beker('a', A, .53), ...maat('m', A, dl).filter(it => it.soort !== 'tekst'), ...maat('n', A, l).filter(it => it.soort === 'tekst'), beker('b', B, .3975, {tint:2, zicht:0}), tekst('ta2', A, Y - 30, '0,53 l', {grootte:22}), zin('z2', '5,3 dl : 10 = 0,53 l', {y:228, nadruk:true})]},
  {duur:2400, items:[beker('a', A, .53), vak('bij', A - 45, Y - (.53 + .3975) * H, 90, .3975 * H, {tint:2, rand:0, begin:{y:Y - .53 * H, h:0, zicht:1}}), ...maat('m', A, dl).filter(it => it.soort !== 'tekst'), ...maat('n', A, l).filter(it => it.soort === 'tekst'), beker('b', B, 0, {tint:2}), tekst('ta2', A, Y - 30, '0,53 l', {grootte:22}), tekst('tb2', A, Y - 108, '0,3975 l', {grootte:18, fase:[.7, 1]}), zin('z3', '0,53 + 0,3975 = 0,9275 l', {y:228, nadruk:true})]}
 ]);
})();

// ---- 16 dm² en 800 cm² ----
const oppervlak = (() => {
 const S = 38, blok = (i, e = {}) => vak('d' + i, 20 + (i % 4) * S, 30 + Math.floor(i / 4) * S, S, S, {lijn:1.5, letter:15, ...e}), veel = (i, e = {}) => vak('o' + i, 226 + (i % 4) * S, 30 + Math.floor(i / 4) * S, S, S, {tint:2, lijn:1.5, rand:0, letter:15, ...e});
 const alle = f => reeks(16).map(i => blok(i, f?.(i))), or = f => reeks(8).map(i => veel(i, f?.(i))), om = vak('om', 226, 30, 4 * S, 2 * S, {kleur:0, wit:0, lijn:2.5}), la = tekst('la', 96, 22, '16 dm²', {grootte:20}), lb = tekst('lb', 302, 22, '800 cm²', {grootte:20});
 return metMaat(MAAT, [
  {items:[...alle(), ...or(), om, la, lb]},
  {duur:2200, items:[...alle(i => i === 3 ? {} : {kleur:.25}), la, ...reeks(100).map(i => vak('c' + i, 226 + (i % 10) * 15, 32 + Math.floor(i / 10) * 15, 15, 15, {lijn:1, kleur:.5, begin:{x:134 + (i % 10) * 3.8, y:30 + Math.floor(i / 10) * 3.8, b:3.8, h:3.8, zicht:0}})), tekst('l10', 301, 24, '10', {grootte:18}), tekst('h10', 212, 112, '10', {grootte:18}), zin('z1', '1 dm² = 10 × 10 = 100 cm²', NADRUK)]},
  {duur:2400, items:[...alle(i => ({t:'100', fase:beurt(i, 16)})), la, tekst('u', 304, 112, '16 × 100', {grootte:26}), zin('z2', '16 dm² = 1600 cm²', NADRUK)]},
  {duur:1600, items:[...alle(i => ({t:'100', kleur:i < 8 ? .25 : 1})), tekst('la2', 96, 22, '1600 cm²', {grootte:20}), ...or(() => ({t:'100', rand:1})), om, lb, kader('k', 16, 30 + 2 * S - 2, 4 * S + 8, 2 * S + 6, {fase:[.5, 1]}), tekst('v', 304, 150, '800 cm² meer', {grootte:22, nadruk:true, fase:[.5, 1]}), zin('z3', '1600 − 800 = 800 cm²')]}
 ]);
})();

// ---- 16 cm³ en 8 ml ----
const kubiek = (() => {
 const kub = (i, p, e = {}) => ({soort:'kubus', id:'k' + i, x:p[0], y:p[1], maat:24, diep:6, ...e}), rij = i => [24 + (i % 8) * 26, 40 + Math.floor(i / 8) * 36], glas = (id, x, v, e = {}) => ({soort:'vat', id, x, y:190, b:64, h:160, v:v / 20, ...e}), G = 300;
 const merk = (id, x) => [4, 8, 12, 16, 20].flatMap(q => [streep(id + q, x + 32, 190 - q * 8, x + 40, 190 - q * 8), ...(q % 8 ? [] : [tekst(id + 't' + q, x + 44, 196 - q * 8, String(q), {grootte:16, anker:'start'})])]);
 return metMaat(MAAT, [
  {items:[...reeks(16).map(i => kub(i, rij(i))), tekst('a', 130, 132, '16 cm³', {grootte:24}), glas('g', G, 8, {tint:2}), ...merk('m', G), tekst('b', G, 164, '8 ml', {grootte:22})]},
  {duur:1600, items:[...reeks(16).map(i => kub(i, rij(i), i ? {zicht:.25} : {})), kub('x', [90, 116], {maat:52, diep:14, begin:{x:24, y:40, maat:24, diep:6, zicht:0}}), tekst('g1', 116, 196, '1 cm³', {grootte:22}), tekst('is', 190, 152, '=', {grootte:32}), {soort:'vat', id:'g2', x:264, y:168, b:52, h:62, v:52 / 62, tint:1}, tekst('g3', 264, 196, '1 ml', {grootte:22}), zin('z1', 'een blokje van 1 cm is 1 ml', NADRUK)]},
  {duur:2600, items:[...reeks(16).map(i => kub(i, [98, 40], {zicht:0, fase:beurt(i, 16)})), glas('h', 110, 16), ...merk('n', 110), tekst('a2', 110, 140, '16 ml', {grootte:22, fase:[.8, 1]}), glas('g', G, 8, {tint:2, zicht:.3}), zin('z2', '16 cm³ = 16 ml', NADRUK)]},
  {duur:1400, items:[glas('h', 110, 16), ...merk('n', 110), glas('g', G, 8, {tint:2}), ...merk('m', G), tekst('b', G, 164, '8 ml', {grootte:22}), kader('k', 74, 62, 72, 64, {fase:[.4, 1]}), tekst('v', 110, 100, '8 ml', {grootte:22, fase:[.4, 1]}), tekst('w', 110, 164, '8 ml', {grootte:22, fase:[.4, 1]}), {soort:'lijnstuk', id:'l', x1:74, x2:332, y1:126, y2:126}, zin('z3', '16 − 8 = 8 ml meer', NADRUK)]}
 ]);
})();

// ---- Kwart over drie 's middags ----
const kloktijd = (() => {
 const L = getallenlijn({x:28, b:344, y:110, min:0, max:24, per:6, kort:1, grootte:18});
 return metMaat(MAAT, [
  {items:[...klok(110, 112, 92, 3, 15), tekst('v', 304, 104, 'kwart over drie', {grootte:20}), tekst('v2', 304, 136, '’s middags', {grootte:20})]},
  {duur:2200, items:[...klok(110, 112, 92, 3, 15), ...[5, 10, 15].map((m, i) => { const g = m * Math.PI / 30; return stip('m' + m, 110 + 108 * Math.sin(g), 112 - 108 * Math.cos(g), {straal:12, tint:2, t:String(m), letter:13, fase:beurt(i, 3)}); }), tekst('a', 312, 84, '3 uur', {grootte:24, vlak:1}), tekst('b', 312, 136, '15 minuten', {grootte:22, vlak:2})]},
  {duur:2200, items:[...L.items, vak('nacht', L.pos(0), 150, L.pos(12) - L.pos(0), 24, {kleur:.2, rand:0, t:'ochtend', letter:16}), vak('dag', L.pos(12), 150, L.pos(12) - L.pos(0), 24, {tint:2, kleur:.3, rand:0, t:'middag en avond', letter:16}), stip('p', L.pos(3), 110, {straal:7}), {soort:'hop', id:'h', x1:L.pos(3), x2:L.pos(15), y:110, hoog:62, v:1, begin:{v:0, zicht:1}, fase:[.2, .8]}, tekst('t3', L.pos(3), 84, '3', {grootte:22, vlak:1}), tekst('t15', L.pos(15), 84, '15', {grootte:22, vlak:1, fase:[.8, 1]}), zin('z2', '3 + 12 = 15', NADRUK)]},
  {duur:1000, items:[...klok(110, 112, 92, 3, 15), vak('schermpje', 236, 74, 136, 64, {kleur:.15, lijn:3}), tekst('d1', 276, 120, '15', {grootte:38, vlak:0}), tekst('dp', 304, 118, ':', {grootte:38}), tekst('d2', 332, 120, '15', {grootte:38}), tekst('u1', 268, 164, 'uur', {grootte:18}), tekst('u2', 338, 164, 'minuten', {grootte:18})]}
 ]);
})();

// ---- Van 12:41 naar 15:14 ----
const duur = (() => {
 const L = getallenlijn({x:24, b:352, y:120, min:12.5, max:15.5, per:1, kort:.25, grootte:18, schrijf:v => v + ':00'}), a = 12 + 41 / 60, b = 15 + 14 / 60, hop = (id, van, tot, n, e = {}) => ({soort:'hop', id, x1:L.pos(van), x2:L.pos(tot), y:120, n, v:1, bal:0, hoog:40, ...e}), groei = {begin:{v:0, zicht:1}};
 const p = [stip('pa', L.pos(a), 120), stip('pb', L.pos(b), 120, {tint:2}), tekst('ta', L.pos(a), 176, '12:41', {grootte:20, vlak:1}), tekst('tb', L.pos(b) + 4, 176, '15:14', {grootte:20, vlak:2})], m = (id, van, tot, t, e = {}) => tekst(id, (L.pos(van) + L.pos(tot)) / 2, 58, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...L.items, ...p]},
  {duur:1400, items:[...L.items, hop('h1', a, 13, 1, groei), ...p, m('m1', a, 13, '19', {fase:[.8, 1]}), zin('z1', 'naar 13:00 is 19 minuten')]},
  {duur:1800, items:[...L.items, hop('h1', a, 13, 1), hop('h2', 13, 15, 2, groei), ...p, m('m1', a, 13, '19'), m('m2', 13, 14, '60', {fase:[.4, .5]}), m('m3', 14, 15, '60', {fase:[.9, 1]}), zin('z2', '2 uur = 120 minuten')]},
  {duur:1200, items:[...L.items, hop('h1', a, 13, 1), hop('h2', 13, 15, 2), hop('h3', 15, b, 1, groei), ...p, m('m1', a, 13, '19'), m('m2', 13, 14, '60'), m('m3', 14, 15, '60'), m('m4', 15, b, '14', {fase:[.8, 1]}), zin('z3', 'naar 15:14 is 14 minuten')]},
  {duur:1000, items:[...L.items, hop('h1', a, 13, 1), hop('h2', 13, 15, 2), hop('h3', 15, b, 1), ...p, m('m1', a, 13, '19'), m('m2', 13, 14, '60'), m('m3', 14, 15, '60'), m('m4', 15, b, '14'), zin('z4', '19 + 120 + 14 = 153 minuten', NADRUK)]}
 ]);
})();

// ---- Zondag 27 februari 2028, 5 dagen later ----
const kalender = (() => {
 const S = 52, X = 18, dagen = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], w1 = [21, 22, 23, 24, 25, 26, 27], w2 = [28, 29, 1, 2, 3, 4, 5], cel = (r, k, t, e = {}) => vak(`c${r}-${k}`, X + k * S, 50 + r * 62, S, 40, {kleur:0, t:String(t), letter:18, lijn:1.5, ...(r && k > 1 ? {tint:2} : {}), ...e});
 const basis = (f = () => ({})) => [...dagen.map((d, k) => tekst('k' + d, X + (k + .5) * S, 40, d, {grootte:17})), ...w1.map((t, k) => cel(0, k, t, f(0, k))), ...w2.map((t, k) => cel(1, k, t, f(1, k)))], mnd = [tekst('feb', X + S, 170, 'februari', {grootte:17, vlak:1}), tekst('mrt', X + 4.5 * S, 170, 'maart', {grootte:17, vlak:2})];
 const start = (r, k) => r === 0 && k === 6 ? {kleur:1} : {}, kleurt = (r, k) => r ? (k < 2 ? {kleur:.25} : {kleur:.35}) : {kleur:k === 6 ? 1 : .25}, tel = (n, e = {}) => reeks(n).map(i => stip('n' + i, X + (i + .5) * S, 100, {straal:11, kleur:1, tint:1, t:String(i + 1), letter:14, ...e, ...(e.fase ? {fase:beurt(i, n)} : {})}));
 return metMaat(MAAT, [
  {items:[...basis(start), zin('z', 'zondag 27 februari + 5 dagen')]},
  {duur:1200, items:[...basis(kleurt), ...mnd, kader('k', X + S - 3, 109, S + 6, 46), zin('z1', '2028: februari heeft 29 dagen', NADRUK)]},
  {duur:2600, items:[...basis(kleurt), ...mnd, ...tel(5, {fase:1}), zin('z2', 'tel 5 dagen verder')]},
  {duur:1000, items:[...basis((r, k) => r === 1 && k === 4 ? {kleur:1} : kleurt(r, k)), ...mnd, ...tel(5), kader('k', X + 4 * S - 3, 24, S + 6, 128), zin('z3', 'vrijdag 3 maart', NADRUK)]}
 ]);
})();

export default {'rk.m.003': lengte, 'rk.m.004': massa, 'rk.m.005': liter, 'rk.m.006': oppervlak, 'rk.m.007': kubiek, 'rk.m.020': kloktijd, 'rk.m.021': duur, 'rk.m.022': kalender};
