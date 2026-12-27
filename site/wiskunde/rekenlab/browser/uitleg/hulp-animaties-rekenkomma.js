// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenen met kommagetallen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, V1, V2} from './bouwstenen.js';

const som = (d, y = 214, grootte = 30) => somrij(d, {y, grootte});

// ---- Soort bij soort: 2,40 + 1,35 euro ----
const SOORT = {e:[60, 22, '€ 1'], d:[190, 16, '10'], c:[334, 12, '1']};
const kopjes = [['e', 'euro’s'], ['d', 'dubbeltjes'], ['c', 'centen']].map(([s, t]) => tekst('k' + s, SOORT[s][0], 26, t, {grootte:18, vet:false}));
const X = {e:i => 36 + i * 48, d:i => 140 + (i % 4) * 33, c:i => 284 + i * 25};
const geld = (id, s, i, y, tint, extra = {}) => stip(id, X[s](i), y, {straal:SOORT[s][1], tint, t:SOORT[s][2], letter:s === 'e' ? 15 : 13, ...extra});
const A = [...reeks(2).map(i => geld('ae' + i, 'e', i, 66, 1)), ...reeks(4).map(i => geld('ad' + i, 'd', i, 66, 1))];
const B = (extra = () => ({})) => [geld('be0', 'e', 0, 126, 2, extra('e')), ...reeks(3).map(i => geld('bd' + i, 'd', i, 126, 2, extra('d'))), ...reeks(5).map(i => geld('bc' + i, 'c', i, 126, 2, extra('c')))];
const soort = animatie('Twee bedragen in euro’s, dubbeltjes en centen. Elke soort wordt apart geteld.', [
 {tekst:'Hoeveel is 2,4 + 1,35? Leg de getallen neer als geld. 2,4 euro is 2 euro en 4 dubbeltjes.', items:[...kopjes, ...A, ...som([['a', '2,4', V1], ['p', '+'], ['b', '1,35', V2]])]},
 {tekst:'1,35 euro is 1 euro, 3 dubbeltjes en 5 centen. Leg soort onder soort.', items:[...kopjes, ...A, ...B(s => ({fase:{e:[0, .3], d:[.3, .6], c:[.6, 1]}[s]})), ...som([['a', '2,4', V1], ['p', '+'], ['b', '1,35', V2]])]},
 {tekst:'Bij de centen liggen er alleen 5. In 2,4 zitten 0 losse centen, dus 2,40.', items:[...kopjes, ...A, ...B(), kader('k', 264, 38, 132, 116), tekst('nul', 334, 74, '0', {grootte:28, vlak:1}), ...som([['a2', '2,40', V1], ['p2', '+'], ['b2', '1,35', V2]])]},
 {tekst:'Een dubbeltje telt dus nooit bij de centen. 4 + 3 = 7 dubbeltjes.', items:[...kopjes, ...A, ...B(), kader('k', 118, 38, 142, 116), ...som([['a2', '2,40', V1], ['p2', '+'], ['b2', '1,35', V2]])]},
 {tekst:'Samen 3 euro, 7 dubbeltjes en 5 centen. Dat is 3,75.', items:[...kopjes, ...A, ...B(), ...[['e', '3'], ['d', '7'], ['c', '5']].map(([s, t], i) => tekst('t' + s, SOORT[s][0], 176, t, {grootte:26, nadruk:true, fase:beurt(i, 3, 0, .7)})), ...som([['a2', '2,40', V1], ['p2', '+'], ['b2', '1,35', V2], ['u', '= 3,75', {nadruk:true, fase:[.7, 1]}]], 220)]}
], {stap:4800});

// ---- Vermenigvuldigen: van 5 repen steeds 0,3 reep ----
const S = 32;
const reep = (k, extra = {}) => ({soort:'stuk', id:'r' + k, x:36, y:12 + k * 30, b:10 * 20, h:24, wit:0, lijn:2.5, ...extra});
const brok = (i, extra = {}) => ({soort:'stuk', id:'b' + i, x:36 + (i % 10) * 20, y:12 + Math.floor(i / 10) * 30, b:20, h:24, lijn:1, kleur:i % 10 < 3 ? 1 : 0, ...extra});
const pakt = i => i % 10 < 3, nr = i => Math.floor(i / 10) * 3 + i % 10;       // de 15 gepakte brokjes op volgorde
const weg = i => { const n = nr(i); return {x:n < 10 ? 36 + n * S : 36 + (n - 10) * S, y:n < 10 ? 48 : 96, b:S, h:36, tint:n < 10 ? 1 : 2}; };
const repen = animatie('Vijf repen van tien brokjes. Van elke reep worden drie brokjes gepakt.', [
 {tekst:'Je hebt 5 repen van 10 brokjes. Eén brokje is 0,1 reep.', items:[...reeks(50).map(i => brok(i, {kleur:0})), ...reeks(5).map(k => reep(k)), tekst('o', 314, 90, '1 brokje = 0,1', {grootte:20}), ...som([['a', '5 × 0,3 = ?']])]},
 {tekst:'Je pakt van elke reep 0,3. Dat zijn 3 brokjes.', items:[...reeks(50).map(i => brok(i, pakt(i) ? {fase:beurt(Math.floor(i / 10), 5)} : {})), ...reeks(5).map(k => reep(k)), tekst('o2', 314, 90, '5 × 3 brokjes', {grootte:20}), ...som([['a', '5 × 0,3 = ?']])]},
 {tekst:'Dat is 5 × 3 = 15. Maar let op: 15 brokjes, geen 15 repen.', items:[...reeks(50).map(i => brok(i)), ...reeks(5).map(k => reep(k)), ...reeks(50).filter(pakt).map(i => tekst('n' + i, 46 + (i % 10) * 20, 30 + Math.floor(i / 10) * 30, String(nr(i) + 1), {grootte:15, fase:beurt(nr(i), 15)})), tekst('o3', 314, 90, '15 brokjes', {grootte:26, nadruk:true}), ...som([['a', '5 × 0,3 = ?']])]},
 {tekst:'Schuif de brokjes bij elkaar. Tien brokjes zijn samen weer 1 reep.', items:[...reeks(50).filter(pakt).map(i => brok(i, {...weg(i), fase:beurt(nr(i), 15)})), {soort:'stuk', id:'heel', x:36, y:48, b:10 * S, h:36, wit:0, lijn:3, fase:[.8, 1]}, tekst('h1', 196, 38, '1 hele reep', {grootte:20, fase:[.8, 1]}), tekst('h2', 282, 122, 'en 5 brokjes: 0,5', {grootte:20, fase:[.9, 1]})]},
 {tekst:'Je hebt 1,5 reep. Dus 5 × 0,3 = 1,5. Dat is minder dan 5, want je pakte steeds minder dan een hele.', items:[...reeks(50).filter(pakt).map(i => brok(i, weg(i))), {soort:'stuk', id:'heel', x:36, y:48, b:10 * S, h:36, wit:0, lijn:3}, tekst('h1', 196, 38, '1 hele reep', {grootte:20}), tekst('h2', 282, 122, 'en 5 brokjes: 0,5', {grootte:20}), ...som([['a5', '5 × 0,3 ='], ['u', '1,5', {nadruk:true}]])]}
]);

// ---- Delen: 2,40 euro, pennen van 0,60 euro ----
const dub = (i, plek, extra = {}) => stip('f' + i, plek.x, plek.y, {straal:13, t:'10', letter:12, ...extra});
const rijtje = i => ({x:44 + (i % 12) * 28.5, y:62 + Math.floor(i / 12) * 32});
const groep = i => { const g = Math.floor(i / 6), n = i % 6; return {x:42 + g * 94 + (n % 3) * 28, y:62 + Math.floor(n / 3) * 32}; };
const pennen = animatie('Een bedrag van 2,40 euro in dubbeltjes wordt verdeeld in groepjes van 0,60 euro.', [
 {tekst:'Je hebt 2,40 euro. Een pen kost 0,60 euro. Hoeveel pennen kun je kopen?', items:[...[0, 1].map(i => stip('e' + i, 110 + i * 66, 76, {straal:28, t:'€ 1', letter:20})), ...reeks(4).map(i => stip('q' + i, 236 + i * 30, 76, {straal:13, t:'10', letter:12})), ...som([['a', '2,40', V1], ['d', ':'], ['b', '0,60', V2]])]},
 {tekst:'Tel in dubbeltjes. 2,40 euro is 24 dubbeltjes.', items:[...reeks(24).map(i => dub(i, rijtje(i), {begin:{x:i < 20 ? 110 + (i % 2) * 66 : 236 + (i - 20) * 30, y:76, zicht:0}, fase:i < 20 ? beurt(i, 20, .1, .9) : [0, .1]})), ...som([['a1', '24', V1], ['d1', ':'], ['b1', '?', V2]])]},
 {tekst:'0,60 euro is 6 dubbeltjes. Je doet bij allebei × 10. Het geld verandert niet.', items:[...reeks(24).map(i => dub(i, rijtje(i), {tint:i < 6 ? 2 : 1})), kader('k', 26, 44, 176, 36), ...som([['a2', '24', V1], ['d2', ':'], ['b2', '6', V2]])]},
 {tekst:'Maak groepjes van 6. Dat lukt precies 4 keer.', items:[...reeks(24).map(i => dub(i, groep(i), {tint:2, fase:beurt(Math.floor(i / 6), 4)})), ...reeks(4).map(g => kader('g' + g, 26 + g * 94, 42, 88, 72, {fase:[(g + .7) / 4, (g + 1) / 4]})), ...reeks(4).map(g => tekst('t' + g, 70 + g * 94, 144, String(g + 1), {grootte:26, fase:[(g + .7) / 4, (g + 1) / 4]})), ...som([['a2', '24', V1], ['d2', ':'], ['b2', '6', V2], ['u', '= 4', {nadruk:true, fase:[.9, 1]}]])]},
 {tekst:'Maak je alleen 0,60 groter? Dan vraag je hoe vaak 6 euro in 2,40 euro past. Dat is iets heel anders.', items:[...reeks(24).map(i => dub(i, rijtje(i))), {soort:'stuk', id:'pen', x:26, y:120, b:346, h:36, kleur:1, tint:2, t:'6 euro = 60 dubbeltjes', letter:20}, ...som([['a9', '2,40', V1], ['d9', ':'], ['b9', '6', V2], ['x', '✗']])]}
], {stap:4800});

export default {'rk-soort-bij-soort':soort, 'rk-repen-tiende':repen, 'rk-pennen':pennen};
