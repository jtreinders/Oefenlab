// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Snelheid en prijs", "Geld en budget" en "Schaal".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, streep, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 222, t, {grootte:22, ...e}), som = (d, y = 220, grootte = 26) => somrij(d, {y, grootte});
const lijn = (id, x1, y1, x2, y2, e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, ...e});
const komma = (v, d = 2) => v.toFixed(d).replace('.', ',');

// ---- 18 km per uur, 20 minuten ----
const fietsen = (() => {
 const X = 24, S = 117, tijd = i => vak('t' + i, X + i * S, 50, S, 36, {tint:2, kleur:.35, rand:0}), weg = i => vak('w' + i, X + i * S, 128, S, 36, {kleur:.35, rand:0});
 const om = (id, y, e = {}) => vak(id, X, y, 3 * S, 36, {kleur:0, wit:0, lijn:3, ...e}), kop = [tekst('kt', X, 38, 'tijd', {grootte:20, anker:'start'}), tekst('kw', X, 116, 'afstand', {grootte:20, anker:'start'})];
 const man = (x, e = {}) => ({soort:'poppetje', id:'man', x, y:104, maat:.72, kleur:1, ...e});
 return metMaat(MAAT, [
  {items:[...reeks(3).flatMap(i => [tijd(i), weg(i)]), om('o1', 50, {t:'60 minuten', letter:20}), om('o2', 128, {t:'18 km', letter:20}), ...kop]},
  {duur:1800, items:[...reeks(3).flatMap(i => [{...tijd(i), rand:1, t:'20', letter:20, kleur:i ? .35 : 1, fase:beurt(i, 3)}, weg(i)]), om('o1', 50, {t:''}), om('o2', 128, {t:'18 km', letter:20}), ...kop, zin('z1', '20 minuten = 1/3 uur', NADRUK)]},
  {duur:1800, items:[...reeks(3).flatMap(i => [{...tijd(i), rand:1, t:'20', letter:20, kleur:i ? .35 : 1}, {...weg(i), rand:1, t:'6 km', letter:20, fase:beurt(i, 3)}]), om('o1', 50), om('o2', 128, {t:''}), ...kop, zin('z2', '1/3 van 18 km: 18 : 3 = 6')]},
  {duur:2000, items:[...reeks(3).flatMap(i => [{...tijd(i), rand:1, t:'20', letter:20, kleur:i ? .35 : 1}, {...weg(i), rand:1, t:'6 km', letter:20, kleur:i ? .35 : 1}]), om('o1', 50), om('o2', 128, {t:''}), kop[0], man(X + S, {begin:{x:X, zicht:1}}), kader('k', X - 7, 43, S + 14, 128), zin('z3', '18 × 1/3 = 6 km', NADRUK)]}
 ]);
})();

// ---- Noten: 9,50 euro per kg, 1600 gram ----
const noten = (() => {
 const X = 16, S = 23, zak = (i, e = {}) => vak('n' + i, X + i * S, 78, S, 44, {lijn:1.2, tint:i > 9 ? 2 : 1, ...e}), alle = e => reeks(16).map(i => zak(i, e?.(i)));
 const k1 = kader('k1', X - 4, 70, 10 * S + 6, 60), a = tekst('a', X + 5 * S, 60, '1 kg', {grootte:22}), b = tekst('b', X + 13 * S, 60, '0,6 kg', {grootte:22}), p = tekst('p', X + 5 * S, 158, '€ 9,50', {grootte:22, vlak:1}), q = tekst('q', X + 13 * S, 158, '€ 5,70', {grootte:22, vlak:2});
 return metMaat(MAAT, [
  {items:[...alle(() => ({tint:1, rand:0})), vak('om', X, 78, 16 * S, 44, {kleur:0, wit:0, lijn:3, t:'1600 gram', letter:24}), tekst('v', 200, 170, '1 kg kost € 9,50', {grootte:24})]},
  {duur:2200, items:[...alle(i => ({fase:beurt(i, 16)})), k1, {...a, fase:[.5, .8]}, {...b, fase:[.7, 1]}, tekst('c', 200, 158, 'elk blokje is 100 gram', {grootte:20}), zin('z1', '1600 g = 1,6 kg', NADRUK)]},
  {duur:1600, items:[...alle(), k1, a, b, p, {...q, fase:[.5, 1]}, zin('z2', '0,6 × 9,50 = 5,70')]},
  {duur:1200, items:[...alle(), a, b, p, q, vak('al', X, 78, 16 * S, 44, {kleur:0, wit:0, lijn:4}), ...som([['s1', '9,50', V1], ['s2', '+'], ['s3', '5,70', V2], ['s4', '= 15,20']])]}
 ]);
})();

// ---- Zak A: 500 g voor 2,40, 3 halen 2 betalen. Zak B: 750 g voor 3,30 ----
const actie = (() => {
 const U = 180, H = 40, A = (i, x, e = {}) => vak('a' + i, x, 34, U / 2, H, {t:'500 g', letter:16, ...e}), B = (i, e = {}) => vak('b' + i, 60 + i * U / 4, 126, U / 4, H, {tint:2, lijn:1.5, ...e});
 const la = tekst('la', 30, 62, 'A', {grootte:28}), lb = tekst('lb', 30, 154, 'B', {grootte:28}), bo = vak('bo', 60, 126, U * .75, H, {kleur:0, wit:0, lijn:2.5, t:'750 g', letter:16}), ax = i => 60 + i * (U / 2 + 10), dicht = i => 60 + i * U / 2;
 const pb = tekst('pb', 230, 153, '€ 3,30', {grootte:20, anker:'start'}), kg = (id, y, e = {}) => kader(id, 56, y, U + 8, H + 8, e);
 const w = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[la, lb, ...reeks(3).map(i => A(i, ax(i))), ...reeks(3).map(i => B(i, {rand:0})), bo, ...reeks(3).map(i => w('p' + i, ax(i) + U / 4, 98, '€ 2,40')), pb]},
  {duur:1400, items:[la, lb, ...reeks(3).map(i => A(i, ax(i), i > 1 ? {kleur:.35, fase:[0, .5]} : {})), ...reeks(3).map(i => B(i, {rand:0})), bo, ...reeks(2).map(i => w('p' + i, ax(i) + U / 4, 98, '€ 2,40')), w('gr', ax(2) + U / 4, 98, 'gratis', {nadruk:true}), pb, zin('z1', '2 × 2,40 = 4,80 euro voor A')]},
  {duur:2000, items:[la, lb, ...reeks(3).map(i => A(i, dicht(i), {begin:{x:ax(i), zicht:1}, fase:[0, .5]})), ...reeks(3).map(i => w('h' + i, dicht(i) + U / 4, 98, '1,60', {fase:[.5, .7]})), kg('ka', 30, {fase:[.7, 1]}), ...reeks(3).map(i => B(i, {rand:0})), bo, pb, zin('z2', 'A per kilo: 1,60 + 1,60 = 3,20', {fase:[.7, 1]})]},
  {duur:2000, items:[la, lb, ...reeks(3).map(i => A(i, dicht(i))), ...reeks(2).map(i => w('h' + i, dicht(i) + U / 4, 98, '1,60')), kg('ka', 30), ...reeks(3).map(i => B(i)), ...reeks(3).map(i => w('q' + i, 60 + (i + .5) * U / 4, 188, '1,10', {grootte:18, fase:beurt(i, 4)})), B(3, {kleur:.35, begin:{b:0, zicht:1}, fase:beurt(3, 4)}), w('q3', 60 + 3.5 * U / 4, 188, '1,10', {grootte:18, fase:beurt(3, 4)}), kg('kb', 122, {fase:[.8, 1]}), zin('z3', 'B per kilo: 4 × 1,10 = 4,40', {fase:[.8, 1]})]},
  {duur:1200, items:[la, lb, ...reeks(2).map(i => A(i, dicht(i))), kg('ka', 30), ...reeks(4).map(i => B(i)), kg('kb', 122), w('ea', 256, 62, '€ 3,20 per kg', {grootte:20, anker:'start', nadruk:true}), w('eb', 256, 154, '€ 4,40 per kg', {grootte:20, anker:'start'}), zin('z4', 'A is het goedkoopst', NADRUK)]}
 ]);
})();

// ---- 50 euro wisselen, 2,50 kosten, 1 euro = 1,10 dollar ----
const wisselen = (() => {
 const X = 20, U = 6.4, H = 44, eu = (e = {}) => vak('e', X, 40, 47.5 * U, H, {letter:20, ...e}), blok = (i, e = {}) => vak('d' + i, X + i * 4.75 * U, 128, 4.75 * U, H, {tint:2, lijn:1.2, ...e});
 const le = tekst('le', X, 32, 'euro', {grootte:18, anker:'start'}), ld = tekst('ld', X, 120, 'dollar', {grootte:18, anker:'start'}), af = (e = {}) => vak('k', X + 47.5 * U, 40, 2.5 * U, H, {tint:2, ...e});
 return metMaat(MAAT, [
  {items:[eu({rand:0}), af({tint:1, rand:0}), vak('om', X, 40, 50 * U, H, {kleur:0, wit:0, lijn:3, t:'50 euro', letter:22}), le, tekst('v', 200, 150, '1 euro = 1,10 dollar', {grootte:24}), tekst('v2', 200, 182, 'kosten: 2,50 euro', {grootte:22, vlak:2})]},
  {duur:1400, items:[eu({t:'47,50 euro', letter:22}), af({y:62, fase:[0, .6]}), le, tekst('w', 366, 128, '2,50', {grootte:18, vlak:2, fase:[.5, 1]}), zin('z1', '50 − 2,50 = 47,50 euro', NADRUK)]},
  {duur:2400, items:[eu({t:'47,50 euro', letter:22}), le, ld, ...reeks(10).map(i => blok(i, {begin:{y:40, zicht:0}, fase:[0, .5]})), blok(10, {kleur:.55, begin:{b:0, zicht:1}, fase:[.6, 1]}), tekst('x', X + 10.5 * 4.75 * U, 194, '+ 0,10', {grootte:16, fase:[.8, 1]}), tekst('y', X + 5 * 4.75 * U, 194, 'voor elke euro 1 dollar', {grootte:18, fase:[.5, .7]})]},
  {duur:1200, items:[eu({t:'47,50 euro', letter:22}), le, ld, ...reeks(11).map(i => blok(i, {rand:.3, kleur:i > 9 ? .55 : 1})), vak('od', X, 128, 52.25 * U, H, {kleur:0, wit:0, lijn:3, t:'52,25 dollar', letter:22}), zin('z3', '47,50 × 1,10 = 52,25 dollar', NADRUK)]}
 ]);
})();

// ---- 7,35 euro betalen met 11 euro ----
const wisselgeld = (() => {
 const eur = v => komma(v), K = getallenlijn({x:34, b:332, y:120, min:7.3, max:8, per:.2, kort:.05, grootte:18, schrijf:eur}), G = getallenlijn({x:34, b:332, y:120, min:7, max:11, per:1, kort:.5, schrijf:v => String(v)});
 const hop = (id, L, a, b, e = {}) => ({soort:'hop', id, x1:L.pos(a), x2:L.pos(b), y:120, v:1, bal:0, begin:{v:0, zicht:1}, ...e}), bij = (id, L, a, b, t, y, e = {}) => tekst(id, (L.pos(a) + L.pos(b)) / 2, y, t, {grootte:22, ...e});
 const anders = L => L.items.map(it => ({...it, id:'g' + it.id})), munt = (id, x, t, s, e = {}) => stip(id, x, 80, {straal:s, t, letter:15, ...e});
 return metMaat(MAAT, [
  {items:[...G.items, stip('p', G.pos(7.35), 120), stip('q', G.pos(11), 120, {tint:2}), tekst('a', G.pos(7.35), 100, '7,35', {grootte:20}), tekst('b', G.pos(11) - 6, 100, '11,00', {grootte:20}), zin('z', 'hoeveel zit ertussen?')]},
  {duur:2600, items:[...anders(K), stip('gp', K.pos(7.35), 120), hop('h1', K, 7.35, 7.4, {hoog:26, fase:[.2, .5]}), hop('h2', K, 7.4, 8, {hoog:52, tint:2, fase:[.5, 1]}), bij('t1', K, 7.35, 7.4, '5 cent', 72, {grootte:18, vlak:1, fase:[.4, .5]}), bij('t2', K, 7.4, 8, '60 cent', 46, {vlak:2, fase:[.9, 1]}), zin('z1', '5 cent + 60 cent = 0,65', NADRUK)]},
  {duur:2200, items:[...G.items, hop('h3', G, 7.35, 8, {hoog:28, fase:[0, .4]}), hop('h4', G, 8, 11, {hoog:56, tint:2, fase:[.4, 1]}), bij('t3', G, 7.35, 8, '0,65', 72, {vlak:1, grootte:20, fase:[.3, .4]}), bij('t4', G, 8, 11, '3,00', 42, {vlak:2, fase:[.9, 1]}), stip('p', G.pos(7.35), 120), stip('q', G.pos(11), 120, {tint:2})]},
  {duur:2000, items:[munt('m0', 42, '0,05', 21, {letter:14, fase:beurt(0, 5)}), munt('m1', 98, '0,50', 26, {fase:beurt(1, 5)}), munt('m2', 150, '0,10', 19, {letter:14, fase:beurt(2, 5)}), munt('m3', 226, '€ 1', 28, {tint:2, letter:18, fase:beurt(3, 5)}), munt('m4', 312, '€ 2', 34, {tint:2, letter:20, fase:beurt(4, 5)}), tekst('u1', 98, 150, '0,65', {grootte:22, vlak:1}), tekst('u2', 270, 150, '3,00', {grootte:22, vlak:2}), zin('z3', 'je krijgt € 3,65 terug', NADRUK)]},
  {duur:1000, items:[vak('c1', 30, 70, 7.35 * 31, 44, {t:'€ 7,35', letter:20}), vak('c2', 30 + 7.35 * 31, 70, 3.65 * 31, 44, {tint:2, t:'€ 3,65', letter:20}), tekst('ct', 200, 56, '€ 11,00', {grootte:22}), zin('z4', 'controle: 7,35 + 3,65 = 11,00')]}
 ]);
})();

// ---- Budget van de schoolkrant ----
const budget = (() => {
 const X = 20, U = 6.7, H = 46, Y = 70, st = (id, van, n, t, e = {}) => vak(id, X + van * U, Y, n * U, H, {t, letter:18, ...e}), saldo = (id, t, e = {}) => zin(id, t, e);
 const weg = (id, van, n, t, e = {}) => st(id, van, n, t, {tint:2, kleur:.35, ...e}), lab = (id, van, n, t, e = {}) => tekst(id, X + (van + n / 2) * U, 58, t, {grootte:18, ...e});
 const r = (id, van, n, e = {}) => vak(id, X + van * U, Y, n * U, H, {kleur:0, wit:0, lijn:3, ...e});
 return metMaat(MAAT, [
  {items:[st('b', 0, 35, '€ 35,00'), lab('lb', 0, 35, 'in kas'), saldo('z', 'saldo: 35,00')]},
  {duur:1400, items:[st('b', 0, 35, '€ 35,00'), lab('lb', 0, 35, 'in kas'), st('i', 35, 18.5, '+ 18,50', {kleur:.7, begin:{b:0, zicht:1}}), lab('li', 35, 18.5, 'abonnementen'), saldo('z1', '35,00 + 18,50 = 53,50')]},
  {duur:1600, items:[st('b', 0, 26.5, '', {rand:0}), r('ro', 0, 26.5, {t:'€ 26,50', letter:20}), weg('d', 26.5, 27, '− 27,00', {begin:{x:X + 53.5 * U, b:0, zicht:1}}), lab('ld', 26.5, 27, 'drukwerk'), saldo('z2', '53,50 − 27,00 = 26,50')]},
  {duur:1400, items:[st('b', 0, 21.5, '', {rand:0}), r('ro', 0, 21.5, {t:'€ 21,50', letter:20}), weg('v', 21.5, 5, '−5', {begin:{x:X + 26.5 * U, b:0, zicht:1}}), lab('lv', 21.5, 5, 'enveloppen'), weg('d', 26.5, 27, '− 27,00', {kleur:.15}), saldo('z3', '26,50 − 5,00 = 21,50')]},
  {duur:1400, items:[st('b', 0, 21.5, '', {rand:0}), r('ro', 0, 21.5, {t:'€ 21,50', letter:20}), lab('lo', 0, 21.5, 'over'), vak('pr', X, 138, 24 * U, H, {tint:2, t:'proefdruk € 24,00', letter:16, begin:{x:X + 120, zicht:0}}), {soort:'lijnstuk', id:'l', x1:X + 21.5 * U, x2:X + 21.5 * U, y1:62, y2:190}, tekst('te', X + 24 * U + 12, 166, '€ 2,50 te weinig', {grootte:20, anker:'start', nadruk:true}), saldo('z4', 'de proefdruk past niet')]}
 ]);
})();

// ---- Kaart 1 : 25 000, 4 cm ----
const kaart = (() => {
 const X = 60, S = 70, cm = (i, y, h, t, e = {}) => vak('c' + i, X + i * S, y, S, h, {t, letter:18, ...e}), dorp = [vak('kaart', 24, 20, 352, 112, {kleur:.12}), lijn('weg1', 24, 104, 376, 44, {dik:3, tint:2}), lijn('weg2', 130, 20, 200, 132, {dik:3, tint:2}), vak('h1', 250, 92, 22, 18, {kleur:.5, lijn:1.5}), vak('h2', 90, 34, 22, 18, {kleur:.5, lijn:1.5})];
 const punten = y => [stip('p', X, y, {straal:8}), stip('q', X + 4 * S, y, {straal:8})];
 return metMaat(MAAT, [
  {items:[...dorp, streep('af', X, 76, X + 4 * S, 76, {nadruk:1}), ...punten(76), ...reeks(4).map(i => cm(i, 142, 24, '1 cm', {letter:15, kleur:.35})), zin('z', '4 cm op de kaart')]},
  {duur:2000, items:[...dorp.map(it => ({...it, zicht:.25})), ...reeks(4).map(i => cm(i, 62, 34, '1 cm', {kleur:i ? .35 : 1})), ...punten(50), vak('echt', X, 146, S, 34, {tint:2, begin:{y:62, zicht:0}, fase:[.2, .7]}), tekst('et', X + S + 12, 170, '25 000 cm in het echt', {grootte:20, anker:'start', fase:[.6, 1]})]},
  {duur:2400, items:[...reeks(4).map(i => cm(i, 62, 34, '1 cm')), ...punten(50), ...reeks(4).map(i => vak(i ? 'e' + i : 'echt', X + i * S, 128, S, 34, {tint:2, t:'25 000', letter:15, ...(i ? {begin:{y:62, zicht:0}, fase:beurt(i - 1, 3)} : {})})), zin('z2', '4 × 25 000 = 100 000 cm', {nadruk:true, fase:[.8, 1]})]},
  {duur:1800, items:[...reeks(4).map(i => cm(i, 62, 34, '1 cm')), ...punten(50), ...reeks(4).map(i => vak(i ? 'e' + i : 'echt', X + i * S, 128, S, 34, {tint:2, t:'250 m', letter:18, fase:beurt(i, 4)})), zin('z3', '100 000 cm : 100 = 1000 m')]},
  {duur:1000, items:[...reeks(4).map(i => cm(i, 62, 34, '1 cm')), ...punten(50), vak('km', X, 128, 4 * S, 34, {tint:2, t:'1000 m = 1 km', letter:20}), zin('z4', '4 cm op de kaart is 1 km', NADRUK)]}
 ]);
})();

// ---- Gelijkvormige driehoeken: AB = 4, BC = 6; DE = 6, dus EF = 9 ----
const gelijkvormig = (() => {
 // Hoek B is 60 graden: A ligt schuin boven B, C ligt rechts van B.
 const tri = (Bx, By, u) => ({B:[Bx, By], C:[Bx + 6 * u, By], A:[Bx + 4 * u * .5, By - 4 * u * .866]}), k = tri(26, 170, 17), g = tri(180, 170, 17 * 1.5);
 const vlak = (id, t) => ({soort:'veelhoek', id, punten:[t.A, t.B, t.C]}), L = (id, p, q, tint, e = {}) => lijn(id, ...p, ...q, {tint, dik:6, ...e});
 const n = (id, p, t, dx, dy) => tekst(id, p[0] + dx, p[1] + dy, t, {grootte:18}), namen = [n('nA', k.A, 'A', 0, -10), n('nB', k.B, 'B', -12, 6), n('nC', k.C, 'C', 12, 6), n('nD', g.A, 'D', 0, -10), n('nE', g.B, 'E', -12, 6), n('nF', g.C, 'F', 12, 6)];
 const m = (id, p, q, t, dx, dy, e = {}) => tekst(id, (p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, t, {grootte:20, ...e});
 const maten = [m('m4', k.A, k.B, '4', -12, 0), m('m6', k.B, k.C, '6', 0, 24), m('m6b', g.A, g.B, '6', -14, 0)], vr = m('mv', g.B, g.C, '?', 0, 26, {grootte:24}), basis = [vlak('k', k), vlak('g', g), ...namen];
 const kleuren = [L('ab', k.A, k.B, 2), L('bc', k.B, k.C, 3), L('de', g.A, g.B, 2), L('ef', g.B, g.C, 3)];
 const langs = g.B, C2 = [g.B[0] + 6 * 17, g.B[1]];
 return metMaat(MAAT, [
  {items:[...basis, ...maten, vr]},
  {duur:1800, items:[...basis, ...kleuren.map((it, i) => ({...it, fase:i % 2 ? [.5, 1] : [0, .5]})), ...maten, vr, zin('z1', 'zelfde kleur hoort bij elkaar')]},
  {duur:1600, items:[...basis, ...kleuren, ...maten, vr, ...som([['s1', '6'], ['s2', ':'], ['s3', '4'], ['s4', '='], ['s5', '1,5', NADRUK]], 230)]},
  {duur:2200, items:[...basis, ...kleuren, ...maten, lijn('kop', ...langs, ...C2, {tint:1, dik:8, begin:{x1:k.B[0], y1:k.B[1], x2:k.C[0], y2:k.C[1], zicht:1}, fase:[0, .6]}), lijn('half', ...C2, ...g.C, {tint:2, dik:8, begin:{x2:C2[0], zicht:1}, fase:[.6, 1]}), tekst('h1', (langs[0] + C2[0]) / 2, 196, '6', {grootte:20, vlak:1, fase:[.5, .6]}), tekst('h2', (C2[0] + g.C[0]) / 2, 196, '3', {grootte:20, vlak:2, fase:[.9, 1]}), zin('z3', 'EF = 1,5 × 6 = 9 cm', {y:230, nadruk:true})]}
 ]);
})();

// ---- Balk van 12 blokjes, alle lengtes keer 3 ----
const inhoud = (() => {
 const c = 13, D = .6, B = (id, i, j, d, e = {}) => ({soort:'blok', id, x:X0 + i * 3 * c + d * 2 * c * D, y:Y0 - j * 2 * c - d * 2 * c * D, l:3 * c, h:2 * c, d:2 * c, ...e}), X0 = 170, Y0 = 182;
 const klein = (e = {}) => ({soort:'blok', id:'kl', x:30, y:Y0, l:3 * c, h:2 * c, d:2 * c, ...e}), kt = tekst('kt', 62, 126, '12 cm³', {grootte:20});
 // Van achter naar voor en van onder naar boven tekenen, zodat de voorste blokken bovenop liggen.
 const alle = [2, 1, 0].flatMap(d => [0, 1, 2].flatMap(j => [0, 1, 2].map(i => [i, j, d])));
 const rij = alle.filter(([, j, d]) => j === 0 && d === 0), voor = alle.filter(([, , d]) => d === 0), id = ([i, j, d]) => `b${i}${j}${d}`, som2 = (i, t, e = {}) => zin(i, t, {y:230, ...e});
 return metMaat(MAAT, [
  {items:[klein(), kt, tekst('v', 270, 110, 'alle lengtes × 3', {grootte:24})]},
  {duur:2000, items:[klein(), kt, ...rij.map((p, n) => B(id(p), ...p, {fase:beurt(n, 3)})), som2('z1', 'lengte: 3 keer zo groot')]},
  {duur:2400, items:[klein({nadruk:'voor'}), kt, ...voor.map((p, n) => B(id(p), ...p, {nadruk:'voor', ...(p[1] ? {fase:beurt(n - 3, 6)} : {})})), som2('z2', 'voorkant: 3 × 3 = 9 keer', NADRUK)]},
  {duur:2800, items:[klein(), kt, ...alle.map(p => B(id(p), ...p, p[2] ? {fase:beurt(p[2] - 1, 2)} : {})), som2('z3', '27 keer: 27 × 12 = 324 cm³', NADRUK)]}
 ]);
})();

// ---- Kaart van 6 bij 10 cm verkleinen ----
const verkleinen = (() => {
 const U = 15, Y = 32, blad = (id, x, b, h, e = {}) => [vak(id, x, Y, b * U, h * U, {kleur:.2, lijn:2.5, ...e}), vak(id + 'k', x + b * U * .2, Y + h * U * .12, b * U * .6, h * U * .36, {kleur:1, lijn:1.5, ...e}), ...[.6, .72, .84].map((q, i) => vak(id + 'r' + i, x + b * U * .15, Y + h * U * q, b * U * .7, h * U * .05, {tint:2, lijn:1, ...e}))];
 const b = (id, x, v, w, e = {}) => tekst(id, x + v * U / 2, Y - 9, w, {grootte:20, ...e}), h = (id, x, v, w, e = {}) => tekst(id, x - 16, Y + v * U / 2 + 7, w, {grootte:20, ...e});
 const G = [...blad('g', 40, 6, 10), b('gb', 40, 6, '6'), h('gh', 40, 10, '10')], K = [...blad('k', 190, 3, 5), b('kb', 190, 3, '3'), h('kh', 190, 5, '5')], F = [...blad('f', 310, 3, 7), b('fb', 310, 3, '3'), h('fh', 310, 7, '7')];
 return metMaat(MAAT, [
  {items:[...G, ...K]},
  {duur:1400, items:[...G, ...K, streep('s1', 40, Y, 130, Y, {nadruk:1, groei:true}), streep('s2', 190, Y, 235, Y, {nadruk:1, groei:true}), zin('z1', 'breed: 6 → 3 is × 0,5')]},
  {duur:1400, items:[...G, ...K, streep('s3', 40, Y, 40, Y + 150, {nadruk:1, groei:true}), streep('s4', 190, Y, 190, Y + 75, {nadruk:1, groei:true}), zin('z2', 'hoog: 10 → 5 is ook × 0,5')]},
  {duur:1000, items:[...G, ...K, kader('ok', 166, 6, 80, 112), tekst('okt', 212, 146, 'zelfde vorm', {grootte:20, nadruk:true}), zin('z3', 'breed × 0,5 en hoog × 0,5')]},
  {duur:1400, items:[...G, ...K, tekst('okt', 212, 146, 'zelfde vorm', {grootte:20, nadruk:true}), ...F.map(it => ({...it, ...(it.soort === 'stuk' ? {begin:{x:it.x - 120, zicht:0}} : {})})), tekst('ft', 332, 160, 'uitgerekt', {grootte:20}), zin('z4', '3 bij 7: hoog is × 0,7')]}
 ]);
})();

export default {'rk.v.024': fietsen, 'rk.v.025': noten, 'rk.v.023': actie, 'rk.v.026': wisselen, 'rk.m.023': wisselgeld, 'rk.m.024': budget, 'rk.v.019': kaart, 'rk.v.020': gelijkvormig, 'rk.v.021': inhoud, 'rk.m.036': verkleinen};
