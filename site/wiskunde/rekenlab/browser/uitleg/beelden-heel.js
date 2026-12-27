// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen, Hele getallen": één beginbeeld plus één beeld per stap uit de vakuitleg.
// Uitgebreide animaties (besluit JT 27-12-2026): zie bronnen/uitleghulp/README.md, Animaties in Rekenen.
import {MAAT, reeks, beurt, tekst} from './bouwstenen.js';

const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };
const lijnstuk = (id, x1, y1, x2, y2, extra = {}) => ({soort:'snede', id, x1, y1, x2, y2, ...extra});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, ...extra});

// ---- Aantallen en nul: 3 rondjes en 2 vierkantjes ----
const tellen = (() => {
 const x = i => 60 + i * 70, rond = [0, 2, 3], kant = [1, 4];
 const r = (n, plek, extra = {}) => ({soort:'fiche', id:'r' + n, straal:22, kleur:1, ...plek, ...extra});
 const boven = i => ({x:x(i), y:56}), onder = n => ({x:130 + n * 70, y:140});
 const vier = extra => kant.map(i => ({soort:'fiche', id:'v' + i, straal:20, vierkant:1, ...boven(i), ...extra}));
 const cijfer = (n, extra = {}) => tekst('n' + n, 130 + n * 70, 198, String(n + 1), {grootte:26, ...extra});
 return metMaat(MAAT, [
  {items:[...rond.map((i, n) => r(n, boven(i))), ...vier()]},
  {duur:900, items:[...rond.map((i, n) => r(n, boven(i))), ...vier({zicht:.2})]},
  {duur:2700, items:[...rond.map((i, n) => r(n, onder(n), {fase:beurt(n, 3, 0, .95)})), ...vier({zicht:.2}), ...rond.map((i, n) => cijfer(n, {fase:[(n + .8) / 3 * .95, (n + 1) / 3 * .95]}))]},
  {duur:900, items:[...rond.map((i, n) => r(n, onder(n))), ...vier({zicht:.2}), cijfer(0, {zicht:.35}), cijfer(1, {zicht:.35}), cijfer(2, {grootte:40, y:208, nadruk:true})]},
  {duur:2700, items:[...rond.map((i, n) => r(n, {x:onder(n).x, y:140}, {zicht:0, fase:beurt(2 - n, 3, 0, .95)})), {soort:'kader', id:'k', x:90, y:106, b:220, h:68}, {soort:'getal', id:'g', x:200, y:216, v:0, grootte:40, nadruk:true, begin:{v:3, zicht:1}, fase:[.1, .95]}]}
 ]);
})();

// ---- Lezen en schrijven: 2405 ----
const schrijven = (() => {
 const kx = i => 72 + i * 64, mid = i => kx(i) + 32;
 const vakjes = nadruk => reeks(4).map(i => vak('v' + i, kx(i), 116, 64, 62, {lijn:i === nadruk ? 4 : 2}));
 const kop = ['D', 'H', 'T', 'E'].map((t, i) => tekst('k' + i, mid(i), 106, t, {grootte:20}));
 const woord = [['tweeduizend', 118, 0, '2'], ['vierhonderd', 238, 1, '4'], ['vijf', 326, 3, '5']];
 const tekstje = (n, bezig) => tekst('w' + n, woord[n][1], 40, woord[n][0], {grootte:20, nadruk:bezig === n, zicht:bezig === undefined || bezig === n ? 1 : .35});
 const cijfer = (n, nieuw) => tekst('c' + n, mid(woord[n][2]), 160, woord[n][3], {grootte:38, nadruk:nieuw, ...(nieuw ? {begin:{x:woord[n][1], y:48, grootte:20, zicht:0}, fase:[.25, 1]} : {})});
 const nul = extra => tekst('nul', mid(2), 160, '0', {grootte:38, ...extra});
 const alle = bezig => reeks(3).map(n => tekstje(n, bezig));
 return metMaat(MAAT, [
  {items:[...alle(), ...vakjes(), ...kop]},
  {duur:1500, items:[...alle(0), ...vakjes(0), ...kop, cijfer(0, true)]},
  {duur:1500, items:[...alle(1), ...vakjes(1), ...kop, cijfer(0), cijfer(1, true)]},
  {duur:1500, items:[...alle(2), ...vakjes(3), ...kop, cijfer(0), cijfer(1), cijfer(2, true)]},
  {duur:1500, items:[...alle(), ...vakjes(2), ...kop, ...reeks(3).map(n => cijfer(n)), nul({nadruk:true, begin:{y:220, zicht:0}, fase:[.3, 1]})]},
  {duur:1000, items:[...alle(), ...['2', '4', '5'].map((t, n) => tekst('c' + n, 200 + [-36, -12, 36][n], 152, t, {grootte:42})), tekst('nul', 212, 152, '0', {grootte:42}), ...['2000', '400', '0', '5'].map((t, i) => tekst('o' + i, 70 + i * 86, 214, i ? '+ ' + t : t, {grootte:22}))]}
 ]);
})();

// ---- Plaatswaarde: 3 D, 12 T, 6 E = 3126 ----
const plaatswaarde = (() => {
 const M = 54, d = M / 10, kolom = [0, 116, 206, 316, 400], mid = i => (kolom[i] + kolom[i + 1]) / 2;
 const kop = [...['D', 'H', 'T', 'E'].map((t, i) => tekst('k' + i, mid(i), 24, t, {grootte:20})), ...[1, 2, 3].map(i => lijnstuk('l' + i, kolom[i], 8, kolom[i], 282))];
 const kubussen = reeks(3).map(k => ({soort:'kubus', id:'d' + k, x:22, y:52 + k * 66, maat:M}));
 const staaf = (i, x, extra = {}) => vak('t' + i, x, 46, d, M, {kleur:1, lijn:1, ...extra});
 const los = i => staaf(i, 211 + i * 8.6);
 const dicht = (x, extra) => reeks(10).map(i => staaf(i, x + i * d, extra ? extra(i) : {}));
 const rest = [10, 11].map(los);
 const een = reeks(6).map(i => vak('e' + i, 355, 46 + i * 12, d, d, {kleur:1, lijn:1}));
 const onder = (rij, nadruk) => rij.map((t, i) => tekst('g' + i, mid(i), 266, t, {grootte:t.length > 2 ? 24 : 34, nadruk:nadruk === i}));
 return metMaat([400, 290], [
  {items:[...kop, ...kubussen, ...reeks(12).map(los), ...een, ...onder(['3', '', '12', '6'])]},
  {duur:700, items:[...kop, ...kubussen, ...reeks(12).map(los), ...een, ...onder(['3', '', '12', '6'], 2), {soort:'kader', id:'m', x:212, y:234, b:98, h:46}]},
  {duur:1800, items:[...kop, ...kubussen, ...dicht(211), ...rest, ...een, ...onder(['3', '', '12', '6']), {soort:'kader', id:'m', x:207, y:40, b:M + 8, h:M + 12, fase:[.3, 1]}]},
  {duur:1800, items:[...kop, ...kubussen, ...dicht(134, () => ({rand:.35})), vak('h', 134, 46, M, M, {wit:0, fase:[.8, 1]}), ...rest, ...een, ...onder(['3', '1', '2', '6'], 1)]},
  {duur:900, items:[...kop.map(it => it.soort === 'snede' ? {...it, zicht:.25} : it), ...kubussen, ...dicht(134, () => ({rand:.35})), vak('h', 134, 46, M, M, {wit:0}), ...rest, ...een, ...['3', '1', '2', '6'].map((t, i) => tekst('g' + i, 158 + i * 28, 266, t, {grootte:44}))]},
  {duur:900, items:[...kop, ...kubussen, ...dicht(134, () => ({rand:.35})), vak('h', 134, 46, M, M, {wit:0}), ...rest, ...een, ...onder(['3000', '100', '20', '6'], 2), ...[1, 2, 3].map(i => tekst('p' + i, kolom[i] + 12, 266, '+', {grootte:20}))]}
 ]);
})();

// ---- Vergelijken: 5104 en 5041 ----
const vergelijken = (() => {
 const kx = i => 110 + i * 46, A = ['5', '1', '0', '4'], B = ['5', '0', '4', '1'];
 const rijen = (kijk, nadruk) => [A, B].flatMap((rij, k) => rij.flatMap((t, i) => [
  vak(`v${k}-${i}`, kx(i), 34 + k * 56, 46, 48, {zicht:kijk === undefined || i <= kijk ? 1 : .25}),
  tekst(`c${k}-${i}`, kx(i) + 23, 34 + k * 56 + 35, t, {grootte:32, nadruk:nadruk === i, zicht:kijk === undefined || i <= kijk ? 1 : .25})]));
 const kop = ['D', 'H', 'T', 'E'].map((t, i) => tekst('k' + i, kx(i) + 23, 26, t, {grootte:18}));
 const om = (i, extra = {}) => ({soort:'kader', id:'om', x:kx(i) - 3, y:30, b:52, h:112, ...extra});
 const uitslag = (t, extra = {}) => tekst('u', 350, 98, t, {grootte:34, nadruk:true, ...extra});
 const vier = fase => [0, 1].flatMap(k => reeks(4).map(i => tekst(`n${k}-${i}`, kx(i) + 23, k ? 166 : 200, k ? '' : String(i + 1), {grootte:20, ...(fase ? {fase:beurt(i, 4)} : {})}))).filter(it => it.t);
 const blokken = [vak('hv', 92, 176, 54, 54, {kleur:1}), ...reeks(4).map(i => vak('tv' + i, 246 + i * 9, 176, 5.4, 54, {kleur:1, lijn:1})), tekst('ht', 74, 211, '1 H', {grootte:20, anker:'end'}), tekst('tt', 296, 211, '4 T', {grootte:20, anker:'start'}), tekst('gt', 196, 213, '>', {grootte:32, nadruk:true, fase:[.6, 1]})];
 return metMaat([400, 246], [
  {items:[...kop, ...rijen()]},
  {duur:1600, items:[...kop, ...rijen(), ...vier(true)]},
  {duur:900, items:[...kop, ...rijen(0), om(0, {begin:{x:kx(0) - 60, zicht:0}}), uitslag('=', {fase:[.6, 1]})]},
  {duur:1100, items:[...kop, ...rijen(1, 1), om(1), uitslag('1 > 0', {grootte:28, fase:[.6, 1]})]},
  {duur:1400, items:[...kop, ...rijen(undefined, 1), om(1), ...blokken]},
  {duur:900, items:[...kop, ...rijen(), tekst('slot', 200, 210, '5104 > 5041', {grootte:38, nadruk:true})]}
 ]);
})();

// ---- Getallenlijn: 6900 ----
const lijn = {x:34, y:130, b:332};
const lx = v => lijn.x + v * lijn.b;
const as = [lijnstuk('as', lijn.x, lijn.y, lijn.x + lijn.b, lijn.y), ...reeks(11).map(i => lijnstuk('s' + i, lx(i / 10), lijn.y - (i % 10 ? 8 : 13), lx(i / 10), lijn.y + (i % 10 ? 8 : 13)))];
const getallenlijn = (() => {
 const eind = nadruk => [['6000', 0], ['7000', 1]].map(([t, v]) => tekst('e' + v, lx(v), lijn.y + 40, t, {nadruk}));
 const pijl = (t, extra = {}) => [{soort:'pijl', id:'pijl', x1:lx(.9), y1:212, x2:lx(.9), y2:lijn.y + 14}, tekst('vraag', lx(.9) - 12, 222, t, {anker:'end', grootte:28, nadruk:true, ...extra})];
 const spring = v => ({soort:'springer', id:'p', ...lijn, stukken:10, v, hoog:24});
 const nummers = (n, f, extra = {}) => reeks(n).map(i => tekst('n' + i, lx((i + .5) / 10), 78, f(i + 1), {grootte:18, fase:beurt(i, n), ...extra}));
 return metMaat(MAAT, [
  {items:[...as, ...eind(false), ...pijl('?')]},
  {duur:1000, items:[...as, ...eind(true), ...pijl('?'), lijnstuk('m0', lx(0), 52, lx(1), 52, {nadruk:1, begin:{x2:lx(0), zicht:1}}), tekst('m', 200, 40, '1000')]},
  {duur:3600, items:[...as, ...eind(false), ...pijl('?'), {...spring(1), begin:{v:0, zicht:1}}, ...nummers(10, n => String(n))]},
  {duur:900, items:[...as, ...eind(false), ...pijl('?'), {...spring(.1)}, tekst('st', lx(.05), 74, '100', {grootte:20, nadruk:true}), tekst('som', 230, 74, '1000 : 10 = 100')]},
  {duur:3400, items:[...as, ...eind(false), ...pijl('?'), spring(.9), {soort:'getal', id:'tel', x:200, y:58, v:6900, grootte:32, begin:{v:6000, zicht:1}, fase:[0, 1]}]},
  {duur:700, items:[...as, ...eind(false), ...pijl('6900'), spring(.9), tekst('som', 200, 58, '6000 + 900 = 6900', {grootte:26})]}
 ]);
})();

// ---- Afronden: 2648 wordt 2600 ----
const afronden = (() => {
 const y = 126, L = v => lijn.x + (v - 2600) / 100 * lijn.b;
 const basis = [lijnstuk('as', L(2600), y, L(2700), y), ...[2600, 2650, 2700].map(v => lijnstuk('s' + v, L(v), y - 11, L(v), y + 11))];
 const bij = (kies, zicht = 1) => [2600, 2700].map(v => tekst('b' + v, L(v), y + 36, String(v), {nadruk:kies === v || kies === 'beide', zicht:v === 2700 ? zicht : 1}));
 const cijfers = (rij, nadruk) => rij.map((t, i) => tekst('c' + i, 146 + i * 36, 48, t, {grootte:40, nadruk:nadruk.includes(i)}));
 const punt = v => ({soort:'fiche', id:'p', x:L(v), y, straal:9, kleur:1});
 const midden = [lijnstuk('mid', L(2650), y - 40, L(2650), y + 18, {nadruk:1}), tekst('mt', L(2650), y + 40, '2650')];
 const stuk = (id, van, tot, t, extra) => vak(id, L(van), 186, L(tot) - L(van), 34, {t, letter:20, ...extra});
 return metMaat(MAAT, [
  {items:[...cijfers(['2', '6', '4', '8'], []), ...basis, punt(2648)]},
  {duur:900, items:[...cijfers(['2', '6', '4', '8'], [1]), ...basis, ...bij('beide'), punt(2648)]},
  {duur:900, items:[...cijfers(['2', '6', '4', '8'], [2]), ...basis, ...bij(), punt(2648), {soort:'pijl', id:'pijl', x1:182, y1:66, x2:216, y2:66}]},
  {duur:1100, items:[...cijfers(['2', '6', '4', '8'], [2]), ...basis, ...bij(), ...midden, punt(2648)]},
  {duur:1600, items:[...cijfers(['2', '6', '4', '8'], []), ...basis, ...bij(2600), punt(2648), stuk('a', 2600, 2648, '48', {kleur:1, begin:{x:L(2648), b:0, zicht:1}, fase:[0, .5]}), stuk('b', 2648, 2700, '52', {kleur:1, tint:2, begin:{b:0, zicht:1}, fase:[.5, 1]})]},
  {duur:1600, items:[...cijfers(['2', '6', '0', '0'], [2, 3]), ...basis, ...bij(2600, .3), punt(2600)]}
 ]);
})();

export default {
 'rk.g.001': tellen,
 'rk.g.002': schrijven,
 'rk.g.003': plaatswaarde,
 'rk.g.004': vergelijken,
 'rk.g.005': getallenlijn,
 'rk.g.006': afronden
};
