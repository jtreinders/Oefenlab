// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Negatieve getallen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, getallenlijn, V1, V2} from './bouwstenen.js';

const min = v => String(v).replace('-', '−');
const som = (d, y = 214, grootte = 30) => somrij(d, {y, grootte});

// ---- Vergelijken: duikers op −3 en −7 meter ----
const diep = v => 34 - v * 21;
const zee = [{soort:'stuk', id:'zee', x:60, y:34, b:220, h:168, kleur:.25, rand:0}, streep('water', 40, 34, 300, 34), ...reeks(9).map(i => tekst('d' + i, 30, diep(-i) + 6, min(-i), {grootte:16, vet:false})), ...reeks(8).map(i => streep('s' + i, 52, diep(-i - 1), 62, diep(-i - 1)))];
const duiker = (id, x, v, tint, extra = {}) => stip(id, x, diep(v), {straal:13, tint, ...extra});
const touw = (id, x, v, extra = {}) => ({soort:'lijnstuk', id, x1:x, x2:x, y1:34, y2:diep(v), ...extra});
const zeeAnim = animatie('Twee duikers in zee. De ene gaat naar 3 meter diep, de andere naar 7 meter diep.', [
 {tekst:'Het water begint bij 0. Eronder tel je met mintekens.', items:[...zee, duiker('a', 120, 0, 1), duiker('b', 210, 0, 2)]},
 {tekst:'De ene duiker gaat naar −3 meter.', items:[...zee, touw('ta', 120, -3, {begin:{y2:34, zicht:1}}), duiker('a', 120, -3, 1), duiker('b', 210, 0, 2), tekst('la', 164, diep(-3) + 7, '−3', {grootte:22, vlak:1, fase:[.7, 1]})]},
 {tekst:'De andere gaat naar −7 meter.', items:[...zee, touw('ta', 120, -3), duiker('a', 120, -3, 1), tekst('la', 164, diep(-3) + 7, '−3', {grootte:22, vlak:1}), touw('tb', 210, -7, {begin:{y2:34, zicht:1}}), duiker('b', 210, -7, 2), tekst('lb', 254, diep(-7) + 7, '−7', {grootte:22, vlak:2, fase:[.7, 1]})]},
 {tekst:'Wie zit lager? De duiker op −7. Lager betekent: kleiner. Dus −7 < −3.', items:[...zee, touw('ta', 120, -3), duiker('a', 120, -3, 1), tekst('la', 164, diep(-3) + 7, '−3', {grootte:22, vlak:1}), touw('tb', 210, -7), duiker('b', 210, -7, 2), tekst('lb', 254, diep(-7) + 7, '−7', {grootte:22, vlak:2}), ...somrij([['x', '−7', V2], ['y', '<'], ['z', '−3', V1]], {x:338, y:110, grootte:22}), {soort:'pijl', id:'p', x1:338, y1:130, x2:338, y2:192}, tekst('lager', 338, 216, 'lager', {grootte:18})]}
]);

// ---- Min min: een schuld die verdwijnt ----
const euro = (i, extra = {}) => stip('e' + i, 50 + i * 50, 62, {straal:20, t:'+1', letter:17, ...extra});
const schuld = (i, extra = {}) => ({soort:'stuk', id:'s' + i, x:30 + i * 50, y:106, b:40, h:40, kleur:1, tint:2, t:'−1', letter:17, ...extra});
const paren = (n, extra = {}) => reeks(n).map(i => kader('p' + i, 26 + i * 50, 36, 48, 116, extra));
const schuldAnim = animatie('Vijf euro en drie briefjes met een schuld van 1 euro. De schulden worden weggehaald.', [
 {tekst:'Je hebt 5 euro in je portemonnee, maar je moet nog 3 euro terugbetalen.', items:[...reeks(5).map(i => euro(i)), ...reeks(3).map(i => schuld(i))]},
 {tekst:'Een euro en een schuld van 1 heffen elkaar op. Eigenlijk heb je dus maar 2 euro.', items:[...reeks(5).map(i => euro(i)), ...reeks(3).map(i => schuld(i)), ...paren(3).map((k, i) => ({...k, fase:beurt(i, 3)})), ...som([['a', '5'], ['m', '−'], ['b', '3'], ['u', '= 2', V1]])]},
 {tekst:'Nu zegt iemand: je hoeft die 3 euro niet meer terug te betalen. De schulden gaan weg.', items:[...reeks(5).map(i => euro(i)), ...reeks(3).map(i => schuld(i, {y:150, zicht:.25, fase:beurt(i, 3)})), ...som([['a2', '2', V1], ['m2', '−'], ['b2', '(−3)', V2]], 226)]},
 {tekst:'Een schuld weghalen maakt je rijker. Je hebt nu echt 5 euro: 2 − (−3) = 2 + 3 = 5.', items:[...reeks(5).map(i => euro(i)), ...som([['a3', '2', V1], ['m3', '−'], ['b3', '(−3)', V2], ['u3', '= 2 + 3 = 5', {nadruk:true}]], 226, 28)]}
], {stap:5000});

// ---- Waarom is min keer min plus? Het patroon van de tafel van −2 ----
const L = getallenlijn({min:-8, max:4, per:2, y:176});
const rij = [[3, -6], [2, -4], [1, -2], [0, 0], [-1, 2], [-2, 4]];
const regel = (k, extra = {}) => { const [a, u] = rij[k]; return somrij([['r' + k, `${min(a)} × −2`], ['i' + k, '='], ['u' + k, min(u), {vlak:u < 0 ? 2 : u > 0 ? 1 : 0}]], {x:k < 3 ? 100 : 300, y:34 + (k % 3) * 34, grootte:24}).map(it => ({...it, ...extra})); };
const punt = v => stip('p', L.pos(v), 176, {straal:10, tint:v < 0 ? 2 : 1});
const spring = (id, van, naar, extra = {}) => ({soort:'hop', id, x1:L.pos(van), x2:L.pos(naar), y:166, n:Math.abs(naar - van) / 2, v:1, hoog:18, bal:0, ...extra});
const patroon = animatie('Een rijtje sommen met keer min 2. De uitkomst schuift op de getallenlijn steeds 2 naar rechts.', [
 {tekst:'Kijk naar dit rijtje. 3 × −2 = −6.', items:[...regel(0), ...L.items, punt(-6)]},
 {tekst:'Neem je er steeds één minder, dan komt er steeds 2 bij: −6, −4, −2.', items:[...regel(0), ...regel(1, {fase:[0, .4]}), ...regel(2, {fase:[.5, .9]}), ...L.items, spring('h1', -6, -2, {begin:{v:0, zicht:1}}), punt(-2)]},
 {tekst:'0 × −2 = 0. Er kwam weer 2 bij.', items:[...regel(0), ...regel(1), ...regel(2), ...regel(3), ...L.items, spring('h1', -6, -2), spring('h2', -2, 0, {begin:{v:0, zicht:1}}), punt(0)]},
 {tekst:'Ga nu verder onder nul. Het rijtje blijft hetzelfde doen: weer 2 erbij.', items:[...reeks(5).flatMap(k => regel(k)), ...L.items, spring('h1', -6, -2), spring('h2', -2, 0), spring('h3', 0, 2, {begin:{v:0, zicht:1}}), punt(2)]},
 {tekst:'Zo zie je het: min keer min moet wel plus zijn.', items:[...reeks(6).flatMap(k => regel(k)), ...L.items, spring('h1', -6, -2), spring('h2', -2, 0), spring('h3', 0, 2), spring('h4', 2, 4, {begin:{v:0, zicht:1}}), punt(4), kader('k', 208, 44, 184, 68, {fase:[.7, 1]})]}
], {stap:4800});

// ---- Verschil over nul heen: een lift van −2 naar 5 ----
const V = v => 188 - (v + 2) * 21;                                   // onderkant van verdieping v
const flat = [...reeks(9).map(i => { const v = i - 2; return {soort:'stuk', id:'f' + i, x:70, y:V(v), b:120, h:21, kleur:v < 0 ? .25 : 0, lijn:1.5}; }), ...reeks(9).map(i => tekst('n' + i, 50, V(i - 2) + 16, min(i - 2), {grootte:16, vet:i === 2})), streep('grond', 20, V(-1), 200, V(-1), {nadruk:1})];
const lift = v => ({soort:'stuk', id:'lift', x:110, y:V(v) + 1, b:36, h:19, kleur:1});
const trap = (i, extra = {}) => tekst('t' + i, 214, V(i - 2) + 6, String(i < 2 ? i + 1 : i - 1), {grootte:18, vlak:i < 2 ? 2 : 1, ...extra});
const liftAnim = animatie('Een flat met een parkeerkelder. De lift gaat van min 2 naar 5.', [
 {tekst:'Een flat met verdiepingen onder de grond. De lift staat op −2.', items:[...flat, lift(-2)]},
 {tekst:'Ga eerst naar 0, de begane grond. Dat zijn 2 verdiepingen.', items:[...flat, lift(0), ...reeks(2).map(i => trap(i, {fase:beurt(i, 2)})), tekst('o2', 318, 170, '2 omhoog', {grootte:22, vlak:2, fase:[.8, 1]})]},
 {tekst:'Ga dan door naar 5. Dat zijn nog 5 verdiepingen.', items:[...flat, lift(5), ...reeks(7).map(i => trap(i, i > 1 ? {fase:beurt(i - 2, 5)} : {})), tekst('o2', 318, 170, '2 omhoog', {grootte:22, vlak:2}), tekst('o5', 318, 84, '5 omhoog', {grootte:22, vlak:1, fase:[.8, 1]})]},
 {tekst:'Samen 2 + 5 = 7 verdiepingen. Je gaat over nul heen, dus je telt de twee stukken op.', items:[...flat, lift(5), ...reeks(7).map(i => trap(i)), ...somrij([['a', '2', V2], ['p', '+'], ['b', '5', V1], ['u', '= 7', {nadruk:true}]], {x:318, y:130, grootte:28})]}
]);

export default {'rk-duikers':zeeAnim, 'rk-schuld-weg':schuldAnim, 'rk-patroon-min':patroon, 'rk-lift':liftAnim};
