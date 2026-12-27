// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenen met breuken". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, breuksom, stip, kader, V1, V2, V3} from './bouwstenen.js';

const som = (d, y = 209, grootte = 28) => breuksom(d, {y, grootte});

// ---- Optellen: een munt van 50 cent en een munt van 20 cent ----
const munt = (id, x, y, straal, tint, t, extra = {}) => stip(id, x, y, {straal, tint, t, letter:straal > 20 ? 20 : 15, ...extra});
const tienX = i => 32 + i * 37;
const tienen = (n, extra = () => ({})) => reeks(n).map(i => munt('m' + i, tienX(i), i < 5 ? 60 : 60, 16, i < 5 ? 1 : 2, '10', extra(i)));
const euro = (extra = {}) => reeks(10).map(i => stip('e' + i, tienX(i), 124, {straal:16, tint:3, t:'10', letter:15, ...extra}));
const munten = animatie('Een munt van 50 cent en een munt van 20 cent worden gewisseld voor munten van 10 cent.', [
 {tekst:'Je hebt 50 cent. Dat is 1/2 euro. En je hebt 20 cent. Dat is 1/5 euro.', items:[munt('v', 120, 74, 44, 1, '50'), munt('w', 280, 74, 36, 2, '20'), ...som([['a', ['1', '2'], V1], ['p', '+'], ['b', ['1', '5'], V2]])]},
 {tekst:'Je hebt 2 munten. Maar die zijn niet evenveel waard. Zo kun je ze niet samen tellen.', items:[munt('v', 156, 74, 44, 1, '50'), munt('w', 238, 74, 36, 2, '20'), kader('k', 100, 20, 186, 108), ...som([['a', ['1', '2'], V1], ['p', '+'], ['b', ['1', '5'], V2], ['i', '= ?']])]},
 {tekst:'Wissel ze voor munten die allebei passen: munten van 10 cent.', items:[...tienen(7, i => ({begin:{x:i < 5 ? 156 : 238, y:74, zicht:0}, fase:i < 5 ? beurt(i, 5, .2, .7) : beurt(i - 5, 2, .7, 1)})), ...somrij([['a', '50 = 5 × 10', V1], ['b', '20 = 2 × 10', V2]], {y:210, grootte:24})]},
 {tekst:'Een hele euro is 10 van die munten. Dus 1/2 = 5/10 en 1/5 = 2/10.', items:[...tienen(7), ...euro().map((it, i) => ({...it, fase:beurt(i, 10, 0, .7)})), tekst('eu', 200, 161, '1 euro', {grootte:20, vlak:3, fase:[.7, .9]}), ...som([['a5', ['5', '10'], V1], ['p5', '+'], ['b5', ['2', '10'], V2]])]},
 {tekst:'Nu mag je tellen: 5 + 2 = 7 munten van 10 cent. Dat is 7/10 euro.', items:[...tienen(7), ...euro(), tekst('eu', 200, 161, '1 euro', {grootte:20, vlak:3}), kader('k', 12, 38, 262, 44), ...som([['a5', ['5', '10'], V1], ['p5', '+'], ['b5', ['2', '10'], V2], ['i5', '='], ['u', ['7', '10'], {nadruk:'teller'}]])]}
]);

// ---- Aftrekken: 3/4 uur fietsen, al 1/3 uur gedaan ----
const K = {cx:120, cy:120, straal:88};
const vijf = (i, extra = {}) => ({soort:'taartpunt', id:'p' + i, ...K, van:i * 30, tot:(i + 1) * 30, ...extra});
const wijzerplaat = [{soort:'taartpunt', id:'rond', ...K, van:0, tot:360, wit:0}, ...[[0, '60'], [15, '15'], [30, '30'], [45, '45']].map(([m, t]) => { const g = m * Math.PI / 30; return tekst('w' + m, K.cx + 102 * Math.sin(g), K.cy - 102 * Math.cos(g) + 6, t, {grootte:17}); })];
const som2 = (d, y = 96) => breuksom(d, {x:314, y, grootte:28});
const klok = animatie('Een klok met drie kwartier gekleurd. Eerst gaat er een derde uur af, in stukken van vijf minuten.', [
 {tekst:'Je fietst 3/4 uur naar school. Dat zijn 45 minuten.', items:[...reeks(12).map(i => vijf(i, {kleur:i < 9 ? 1 : 0, rand:0})), ...wijzerplaat, ...som2([['a', ['3', '4'], V1]])]},
 {tekst:'Je bent al 1/3 uur onderweg. Hoelang moet je nog?', items:[...reeks(12).map(i => vijf(i, {kleur:i < 9 ? 1 : 0, rand:0})), ...wijzerplaat, ...som2([['a', ['3', '4'], V1], ['m', '−'], ['b', ['1', '3'], V2]])]},
 {tekst:'Een kwart en een derde zijn niet even groot. Verdeel de klok in stukjes van 5 minuten. Dat zijn er 12.', items:[...reeks(12).map(i => vijf(i, {kleur:i < 9 ? 1 : 0, fase:beurt(i, 12)})), ...wijzerplaat, ...som2([['a', ['3', '4'], V1], ['m', '−'], ['b', ['1', '3'], V2]]), tekst('o', 314, 180, '12 stukjes', {grootte:22})]},
 {tekst:'3/4 uur is 9 stukjes. 1/3 uur is 4 stukjes, want 12 : 3 = 4.', items:[...reeks(12).map(i => vijf(i, {kleur:i < 9 ? 1 : 0, tint:i > 4 && i < 9 ? 2 : 1, uit:0})), ...wijzerplaat, ...som2([['a2', ['9', '12'], V1], ['m2', '−'], ['b2', ['4', '12'], V2]])]},
 {tekst:'Haal die 4 stukjes eraf. Er blijven 5 stukjes over: 5/12 uur. Dat is 25 minuten.', items:[...reeks(12).map(i => vijf(i, i < 5 ? {kleur:1} : i < 9 ? {kleur:0, tint:2, fase:beurt(8 - i, 4, 0, .7)} : {kleur:0})), ...wijzerplaat, ...som2([['a2', ['9', '12'], V1], ['m2', '−'], ['b2', ['4', '12'], V2]]), ...breuksom([['i', '='], ['u', ['5', '12'], {nadruk:'teller', fase:[.7, 1]}]], {x:314, y:172, grootte:30})]}
], {stap:4800});

// ---- Herhaald nemen: 4 bekers van 2/3 liter in kannen van 1 liter ----
const beker = (k, extra = {}) => ({soort:'stuk', id:'b' + k, x:18 + k * 50, y:34, b:40, h:90, wit:0, lijn:2.5, ...extra});
const inBeker = (i, extra = {}) => ({soort:'stuk', id:'l' + i, x:18 + Math.floor(i / 2) * 50, y:94 - (i % 2) * 30, b:40, h:30, kleur:1, lijn:1, ...extra});
const kan = (k, extra = {}) => ({soort:'stuk', id:'k' + k, x:234 + k * 54, y:34, b:44, h:90, wit:0, lijn:2.5, ...extra});
const inKan = (i, extra = {}) => ({soort:'stuk', id:'l' + i, x:234 + Math.floor(i / 3) * 54, y:94 - (i % 3) * 30, b:44, h:30, kleur:1, tint:i > 5 ? 2 : 1, lijn:1, ...extra});
const bekers = animatie('Vier bekers met elk twee lagen van een derde liter. De lagen gaan in kannen van 1 liter.', [
 {tekst:'In één beker zit 2/3 liter: 2 lagen van 1/3 liter.', items:[beker(0), inBeker(0), inBeker(1), ...som([['b', ['2', '3'], V1]])]},
 {tekst:'Je hebt 4 bekers. Dat zijn 4 × 2 = 8 lagen.', items:[...reeks(4).map(k => beker(k, k ? {fase:beurt(k - 1, 3, 0, .8)} : {})), ...reeks(8).map(i => inBeker(i, i > 1 ? {fase:beurt(Math.floor(i / 2) - 1, 3, 0, .8)} : {})), ...som([['k', '4 ×'], ['b', ['2', '3'], V1], ['i', '='], ['u', ['8', '3'], {nadruk:'teller', fase:[.8, 1]}]])]},
 {tekst:'Er zijn meer lagen, maar elke laag is nog steeds 1/3 liter. Daarom blijft de 3 onder de streep staan.', items:[...reeks(4).map(k => beker(k)), ...reeks(8).map(i => inBeker(i, {t:'1/3', letter:14})), ...som([['k', '4 ×'], ['b', ['2', '3'], V1], ['i', '='], ['u', ['8', '3'], {nadruk:'noemer'}]])]},
 {tekst:'Giet de lagen in kannen van 1 liter. In elke kan passen 3 lagen.', items:[...reeks(4).map(k => beker(k, {zicht:.35})), ...reeks(3).map(k => kan(k, {fase:[0, .1]})), ...reeks(8).map(i => inKan(i, {t:'1/3', letter:14, fase:beurt(i, 8, .1, 1)})), ...som([['u', ['8', '3']]])]},
 {tekst:'Je hebt 2 volle kannen en 2 lagen: 2 2/3 liter.', items:[...reeks(4).map(k => beker(k, {zicht:.35})), ...reeks(3).map(k => kan(k)), ...reeks(8).map(i => inKan(i, {t:'1/3', letter:14})), ...som([['u', ['8', '3']], ['j', '='], ['h', '2', V1], ['r', ['2', '3'], V2]])]}
], {stap:4800});

// ---- Vermenigvuldigen: een blad papier vouwen ----
const P = {x:36, y:22, b:216, h:150};
const vel = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, ...extra});
const vouw = (id, x1, y1, x2, y2, extra = {}) => ({soort:'lijnstuk', id, x1, y1, x2, y2, ...extra});
const som3 = d => breuksom(d, {x:326, y:90, grootte:26});
const zesde = (kleur, extra = () => ({})) => reeks(6).map(i => vel('z' + i, P.x + (i % 2) * P.b / 2, P.y + Math.floor(i / 2) * P.h / 3, P.b / 2, P.h / 3, {rand:0, kleur:i ? 0 : kleur, tint:2, ...extra(i)})).reverse();
const papier = animatie('Een blad papier wordt dubbelgevouwen, daarna in drieën. Eén vakje wordt gekleurd en het blad gaat weer open.', [
 {tekst:'Neem een blad papier. Dit is 1 heel blad.', items:[vel('L', P.x, P.y, 108, P.h, {rand:0}), vel('R', P.x + 108, P.y, 108, P.h, {rand:0}), vel('om', P.x, P.y, P.b, P.h, {wit:0})]},
 {tekst:'Vouw het dubbel. Je ziet nu 1/2 van het blad.', items:[vel('L', P.x, P.y, 108, P.h, {rand:0}), vel('R', P.x + 108, P.y, 0, P.h, {rand:0, zicht:0, fase:[0, .5]}), vel('om', P.x, P.y, 108, P.h, {wit:0, fase:[0, .5]}), vel('R2', P.x, P.y, 108, P.h, {kleur:.35, begin:{x:P.x + 108, b:0, zicht:1}, fase:[.5, 1]}), ...som3([['a', ['1', '2'], V1]])]},
 {tekst:'Vouw die helft in drieën. Je ziet nu 1/3 van 1/2.', items:[vel('L', P.x, P.y, 108, 50, {rand:0}), vel('om', P.x, P.y, 108, 50, {wit:0}), vel('R2', P.x, P.y, 108, 50, {kleur:.35}), ...som3([['b', ['1', '3'], V2], ['k', '×'], ['a', ['1', '2'], V1]])]},
 {tekst:'Kleur dat stukje.', items:[vel('om', P.x, P.y, 108, 50, {wit:0}), vel('z0', P.x, P.y, 108, 50, {kleur:1, tint:2, begin:{b:0, zicht:1}}), ...som3([['b', ['1', '3'], V2], ['k', '×'], ['a', ['1', '2'], V1]])]},
 {tekst:'Vouw het blad weer open. Hoe groot is het gekleurde stukje van het hele blad?', items:[...zesde(1, i => i ? {begin:{x:P.x, y:P.y, zicht:0}} : {}), vouw('v0', P.x + 108, P.y, P.x + 108, P.y + P.h, {fase:[.7, 1]}), vouw('v1', P.x, P.y + 50, P.x + P.b, P.y + 50, {fase:[.7, 1]}), vouw('v2', P.x, P.y + 100, P.x + P.b, P.y + 100, {fase:[.7, 1]}), vel('om', P.x, P.y, P.b, P.h, {wit:0}), ...som3([['b', ['1', '3'], V2], ['k', '×'], ['a', ['1', '2'], V1]])]},
 {tekst:'Tel de vakjes: 3 × 2 = 6. Het gekleurde stukje is 1/6. Keer een breuk maakt het dus kleiner.', items:[...zesde(1), vouw('v0', P.x + 108, P.y, P.x + 108, P.y + P.h), vouw('v1', P.x, P.y + 50, P.x + P.b, P.y + 50), vouw('v2', P.x, P.y + 100, P.x + P.b, P.y + 100), vel('om', P.x, P.y, P.b, P.h, {wit:0}), ...reeks(6).map(i => tekst('n' + i, P.x + (i % 2 + .5) * 108, P.y + (Math.floor(i / 2) + .5) * 50 + 8, String(i + 1), {fase:beurt(i, 6, 0, .7)})), ...som3([['b', ['1', '3'], V2], ['k', '×'], ['a', ['1', '2'], V1]]), ...breuksom([['i', '='], ['u', ['1', '6'], {nadruk:'noemer', fase:[.7, 1]}]], {x:326, y:166, grootte:28})]}
]);

// ---- Delen: 4 repen, een portie is 2/3 reep ----
const RX = k => 14 + k * 95;
const brok = (i, extra = {}) => { const k = Math.floor(i / 3); return {soort:'stuk', id:'s' + i, x:RX(k) + (i % 3) * 29, y:30, b:29, h:52, kleur:1, ...extra}; };
const reep = (k, extra = {}) => ({soort:'stuk', id:'r' + k, x:RX(k), y:30, b:87, h:52, wit:0, lijn:2.5, ...extra});
const portie = i => ({x:12 + Math.floor(i / 2) * 64 + (i % 2) * 28, y:104, b:28, h:46});
const porties = animatie('Vier repen worden in stukken van een derde gebroken. Steeds twee stukken zijn samen één portie.', [
 {tekst:'Je hebt 4 repen. Een portie is 2/3 reep. Hoeveel porties zijn dat?', items:[...reeks(12).map(i => brok(i, {rand:0})), ...reeks(4).map(k => reep(k)), ...som([['a', '4', V1], ['d', ':'], ['b', ['2', '3'], V2]])]},
 {tekst:'Breek elke reep in 3 stukken. Je hebt dan 4 × 3 = 12 stukken.', items:[...reeks(12).map(i => brok(i, {fase:beurt(Math.floor(i / 3), 4)})), ...reeks(4).map(k => reep(k)), ...reeks(12).map(i => tekst('n' + i, RX(Math.floor(i / 3)) + (i % 3 + .5) * 29, 64, String(i + 1), {grootte:18, fase:beurt(i, 12)})), ...som([['c', '4 × 3 = 12', V1]])]},
 {tekst:'Een portie is 2 stukken. Leg steeds 2 stukken bij elkaar.', items:[...reeks(12).map(i => brok(i, {...portie(i), tint:2, fase:beurt(Math.floor(i / 2), 6)})), ...reeks(6).map(g => tekst('p' + g, 40 + g * 64, 176, String(g + 1), {grootte:22, fase:[(g + .8) / 6, (g + 1) / 6]})), tekst('q', 200, 60, '12 stukken, 2 per portie', {grootte:22, fase:[.6, 1]})]},
 {tekst:'12 : 2 = 6 porties. Je deed eerst × 3 en daarna : 2.', items:[...reeks(12).map(i => brok(i, {...portie(i), tint:2})), ...reeks(6).map(g => tekst('p' + g, 40 + g * 64, 176, String(g + 1), {grootte:22})), tekst('q2', 200, 60, '4 × 3 : 2 = 6', {grootte:30, nadruk:true})]},
 {tekst:'Keer 3 en gedeeld door 2 is hetzelfde als keer 3/2. Daarom draai je de tweede breuk om.', items:[...reeks(12).map(i => brok(i, {...portie(i), tint:2})), ...breuksom([['a', '4', V1], ['d', ':'], ['b', ['2', '3'], V2], ['i', '='], ['a9', '4', V1], ['k9', '×'], ['b9', ['3', '2'], V2], ['i9', '= 6', {nadruk:true}]], {y:56, grootte:28})]}
], {stap:4800});

export default {'rk-munten-wisselen':munten, 'rk-klok-af':klok, 'rk-bekers':bekers, 'rk-papier-vouwen':papier, 'rk-porties':porties};
