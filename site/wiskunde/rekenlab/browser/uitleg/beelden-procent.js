// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen, Procenten": één beginbeeld plus één beeld per stap uit de vakuitleg.
// Het honderdveld (bouwstenen.js) keert steeds terug: 100 hokjes is het geheel, 1 hokje is 1%.
import {MAAT, VELD, reeks, beurt, tekst, breuk, hokjes} from './bouwstenen.js';

const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };
const Z = VELD.cel * 10, R = 306;                       // zijde van het veld; midden van de tekst ernaast
const om = {soort:'stuk', id:'om', x:VELD.x, y:VELD.y, b:Z, h:Z, wit:0};
const regel = (id, y, t, extra = {}) => tekst(id, R, y, t, extra);
/** Lijnen die het veld in 100 hokjes snijden. */
const raster = reeks(9).flatMap(i => {
 const p = (i + 1) * VELD.cel;
 return [
  {soort:'snede', id:'rx' + i, x1:VELD.x + p, x2:VELD.x + p, y1:VELD.y, y2:VELD.y + Z, begin:{y2:VELD.y, zicht:1}, fase:beurt(i, 9, 0, .5)},
  {soort:'snede', id:'ry' + i, x1:VELD.x, x2:VELD.x + Z, y1:VELD.y + p, y2:VELD.y + p, begin:{x2:VELD.x, zicht:1}, fase:beurt(i, 9, .5, 1)}];
});
const kwarten = (gat, n) => reeks(n).map(q => ({soort:'kader', id:'q' + q, x:VELD.x + (q % 2) * (Z / 2 + gat) - 2, y:VELD.y + (q > 1 ? Z / 2 + gat : 0) - 2, b:Z / 2 + 4, h:Z / 2 + 4, fase:beurt(q, n)}));

// ---- Procent als honderdste: 75% van een zak met 60 knikkers ----
const honderdste = (() => {
 const knikker = (k, kleur, extra = {}) => { const q = Math.floor(k / 15), n = k % 15; return {soort:'fiche', id:'m' + k, straal:7.5, x:VELD.x + 10 + (q % 2) * 108 + (n % 5) * 19, y:VELD.y + 28 + (q > 1 ? 1 : 0) * 98 + Math.floor(n / 5) * 19, kleur, ...extra}; };
 const veld = (vol, gat, extra = () => ({})) => hokjes(k => ({kleur:k < vol ? 1 : 0, ...extra(k)}), {gat});
 return metMaat(MAAT, [
  {items:[...reeks(60).map(k => knikker(k, 0)), regel('a', 90, '60 knikkers'), regel('b', 124, '= 100%', {grootte:28})]},
  {duur:900, items:[...veld(0, 0), regel('a', 90, '100 hokjes'), regel('b', 124, '= 100%', {grootte:28})]},
  {duur:2800, items:[...veld(75, 0, k => k < 75 ? {fase:beurt(k, 75)} : {}), {soort:'getal', id:'g', x:R, y:104, v:75, na:'%', grootte:44, nadruk:true, begin:{v:0, zicht:1}, fase:[0, 1]}, regel('c', 142, '75 van de 100', {grootte:20})]},
  {duur:1600, items:[...veld(75, 10), ...kwarten(10, 3), breuk('b1', R - 44, 104, '75', '100', {grootte:28}), tekst('is', R + 4, 112, '='), breuk('b2', R + 44, 104, '3', '4', {grootte:28, nadruk:'teller'})]},
  {duur:2000, items:[...reeks(60).map(k => knikker(k, k < 45 ? 1 : 0)), ...kwarten(10, 3), regel('a', 84, '3 van de 4', {grootte:24}), regel('b', 114, 'groepjes', {grootte:24}), regel('c', 156, '3 × 15 = 45', {nadruk:true})]}
 ]);
})();

// ---- Breuk, kommagetal, procent en verhouding: 17 van de 40 ----
const verbinden = (() => {
 const X = 20, B = 360, w = B / 40, y = 26;
 const vakjes = (extra = () => ({})) => reeks(40).map(i => ({soort:'stuk', id:'v' + i, x:X + i * w, y, b:w, h:44, kleur:i < 17 ? 1 : 0, lijn:1, ...extra(i)}));
 const honderd = nieuw => [
  {soort:'stuk', id:'pv', x:X, y:92, b:B * .425, h:34, kleur:1, rand:0, ...(nieuw ? {begin:{b:0, zicht:1}, fase:[.4, 1]} : {})},
  ...reeks(10).map(i => ({soort:'stuk', id:'t' + i, x:X + i * B / 10, y:92, b:B / 10, h:34, wit:0, ...(nieuw ? {fase:beurt(i, 10, 0, .4)} : {})})),
  tekst('p0', X, 146, '0', {grootte:18}), tekst('p1', X + B - 6, 146, '100', {grootte:18}),
  {soort:'lijnstuk', id:'neer', x1:X + B * .425, x2:X + B * .425, y1:y, y2:132}, tekst('pm', X + B * .425, 150, '42,5', {grootte:22, nadruk:true, ...(nieuw ? {fase:[.8, 1]} : {})})];
 return metMaat(MAAT, [
  {items:vakjes()},
  {duur:2400, items:[...vakjes(i => i < 17 ? {y:y - 8, fase:beurt(i, 17, 0, .8)} : {}), breuk('b', 200, 160, '17', '40', {grootte:44, fase:[.8, 1]})]},
  {duur:2200, items:[...vakjes(), ...honderd(true), tekst('som', 200, 208, '× 2,5: van 40 naar 100', {grootte:22})]},
  {duur:900, items:[...vakjes(), ...honderd(false), tekst('som', 200, 208, '42,5/100 = 0,425 = 42,5%', {grootte:24})]},
  {duur:1500, items:[...vakjes(), {soort:'kader', id:'k1', x:X - 4, y:y - 6, b:17 * w + 6, h:56, begin:{b:4, zicht:0}, fase:[0, .4]}, {soort:'kader', id:'k2', x:X - 10, y:y - 12, b:B + 20, h:68, begin:{b:4, zicht:0}, fase:[.4, .8]}, tekst('d', 200, 146, 'deel : geheel', {grootte:22}), tekst('e', 200, 186, '17 : 40', {grootte:34, nadruk:true})]},
  {duur:1500, items:[...vakjes(i => i < 17 ? {x:X + i * w - 10} : {x:X + i * w + 10, tint:2, kleur:1}), tekst('l', 87, 100, '17', {grootte:24}), tekst('r', 286, 100, '23', {grootte:24}), tekst('d', 200, 146, 'gekleurd : niet gekleurd', {grootte:22}), tekst('e1', 160, 190, '17', {grootte:34, vlak:1}), tekst('e2', 200, 190, ':', {grootte:34}), tekst('e3', 240, 190, '23', {grootte:34, vlak:2})]}
 ]);
})();

// ---- Percentage van een hoeveelheid: 75% van 1040 euro ----
const vanHoeveel = (() => {
 const veld = (vol, gat = 0, extra = () => ({})) => hokjes(k => ({kleur:k < vol ? 1 : 0, ...extra(k)}), {gat});
 const kwart = (n, extra = {}) => reeks(4).map(q => tekst('k' + q, VELD.x + (q % 2) * (Z / 2 + 12) + Z / 4, VELD.y + (q > 1 ? Z / 2 + 12 : 0) + Z / 4 + 8, '260', {grootte:26, ...extra}));
 const blok = n => reeks(4).map(q => ({soort:'stuk', id:'b' + q, x:VELD.x + (q % 2) * (Z / 2 + 12), y:VELD.y + (q > 1 ? Z / 2 + 12 : 0), b:Z / 2, h:Z / 2, kleur:q < n ? 1 : 0, ...(n ? {fase:beurt(Math.min(q, 2), 3)} : {})}));
 return metMaat(MAAT, [
  {items:[om, regel('a', 96, '1040 euro', {grootte:28}), regel('b', 132, '= 100%')]},
  {duur:2200, items:[om, ...raster, regel('a', 96, '100 hokjes', {grootte:24}), regel('b', 132, '= 1040 euro')]},
  {duur:900, items:[...veld(1), regel('a', 84, '1% = 1 hokje', {grootte:24}), regel('b', 118, '1040 : 100'), regel('c', 150, '= 10,40 euro', {nadruk:true})]},
  {duur:3000, items:[...veld(75, 0, k => k && k < 75 ? {fase:beurt(k, 75)} : {}), {soort:'getal', id:'g', x:R, y:78, v:75, na:'%', grootte:38, begin:{v:1, zicht:1}, fase:[0, 1]}, regel('b', 118, '75 × 10,40', {fase:[.8, 1]}), regel('c', 150, '= 780 euro', {nadruk:true, fase:[.8, 1]})]},
  {duur:1400, items:[...blok(0), ...kwart(0), regel('a', 84, '75% = 3/4', {grootte:28}), regel('b', 118, '1040 : 4 = 260')]},
  {duur:1600, items:[...blok(3), ...kwart(3), regel('a', 84, '75% = 3/4', {grootte:28}), regel('b', 118, '3 × 260'), regel('c', 150, '= 780 euro', {nadruk:true, fase:[.8, 1]})]}
 ]);
})();

// ---- Deel als percentage: 780 van 1040 euro ----
const alsPercentage = (() => {
 const X = 20, B = 360, ya = 44, yb = 128, p = B * .75;
 const euro = [{soort:'stuk', id:'heel', x:X, y:ya, b:B, h:40}, {soort:'stuk', id:'deel', x:X, y:ya, b:p, h:40, kleur:1}];
 const boven = g => [tekst('td', X + p / 2, ya + 28, '780 euro'), tekst('tg', X + B - 40, 30, '1040 euro', {grootte:20, nadruk:g})];
 const honderd = (vol, extra = {}) => [{soort:'stuk', id:'vol', x:X, y:yb, b:B * vol, h:34, kleur:1, rand:0, ...extra}, ...reeks(10).map(i => ({soort:'stuk', id:'t' + i, x:X + i * B / 10, y:yb, b:B / 10, h:34, wit:0}))];
 const neer = {soort:'lijnstuk', id:'neer', x1:X + p, x2:X + p, y1:ya, y2:yb + 40};
 return metMaat(MAAT, [
  {items:[...euro, ...boven()]},
  {duur:1200, items:[...euro, ...boven(true), {soort:'kader', id:'k', x:X - 6, y:ya - 6, b:B + 12, h:52, begin:{b:10, zicht:0}}, tekst('som', 200, 150, 'geheel = 1040 euro = 100%', {grootte:24})]},
  {duur:1200, items:[...euro, ...boven(), tekst('som', 200, 150, '780 : 1040 = 0,75', {grootte:30}), tekst('s2', 200, 188, 'deel : geheel', {grootte:20})]},
  {duur:2600, items:[...euro, ...boven(), ...honderd(.75, {begin:{b:0, zicht:1}, fase:[.15, 1]}), neer, {soort:'getal', id:'g', x:X + p, y:204, v:75, na:'%', grootte:32, nadruk:true, begin:{v:0, x:X + 20, zicht:1}, fase:[.15, 1]}]},
  {duur:1000, items:[...euro, ...boven(), ...honderd(.75), neer, {soort:'getal', id:'g', x:X + p, y:204, v:75, na:'%', grootte:32}, tekst('ok', 130, 204, '75% van 1040 = 780', {grootte:20, nadruk:true})]}
 ]);
})();

// ---- Geheel uit een deel: 75% is 780 euro ----
const geheel = (() => {
 const bekend = extra => hokjes(k => ({kleur:1, ...extra(k)}), {tot:75});
 const rest = extra => hokjes(k => ({kleur:1, ...extra(k)}), {van:75});
 const stippel = {soort:'kader', id:'st', x:VELD.x + Z / 2 + 3, y:VELD.y + Z / 2 + 3, b:Z / 2 - 5, h:Z / 2 - 5};
 const vraag = tekst('vr', VELD.x + Z * .75, VELD.y + Z * .75 + 12, '?', {grootte:36, nadruk:true});
 return metMaat(MAAT, [
  {items:[...bekend(() => ({rand:0})), stippel, vraag, regel('a', 84, '75% = 780 euro'), regel('b', 122, '100% = ?', {grootte:28})]},
  {duur:900, items:[...bekend(() => ({})), stippel, vraag, regel('a', 84, '75 hokjes', {grootte:26}), regel('b', 118, '= 780 euro')]},
  {duur:1200, items:[...bekend(k => ({kleur:k ? .3 : 1})), stippel, vraag, regel('a', 84, '1% = 1 hokje', {grootte:24}), regel('b', 118, '780 : 75'), regel('c', 150, '= 10,40 euro', {nadruk:true})]},
  {duur:2400, items:[...bekend(() => ({fase:[0, .15]})), ...rest(k => ({fase:beurt(k - 75, 25, .15, 1)})), {soort:'getal', id:'g', x:R, y:112, v:100, na:'%', grootte:44, nadruk:true, begin:{v:75, zicht:1}, fase:[.15, 1]}]},
  {duur:900, items:[...bekend(() => ({})), ...rest(() => ({})), regel('a', 84, '100 × 10,40', {grootte:24}), regel('b', 122, '= 1040 euro', {grootte:28, nadruk:true})]},
  {duur:1400, items:[...hokjes(k => ({kleur:k < 75 ? 1 : 0}), {gat:10}), ...kwarten(10, 3), regel('a', 84, '1040 : 4 = 260', {grootte:20}), regel('b', 118, '3 × 260 = 780', {grootte:20}), regel('c', 152, 'Dat klopt.', {nadruk:true})]}
 ]);
})();

export default {
 'rk.v.009': honderdste,
 'rk.v.010': verbinden,
 'rk.v.011': vanHoeveel,
 'rk.v.012': alsPercentage,
 'rk.v.013': geheel
};
