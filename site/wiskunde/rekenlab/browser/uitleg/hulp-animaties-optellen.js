// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenen, Optellen en aftrekken". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip} from './bouwstenen.js';

const V1 = {vlak:1}, V2 = {vlak:2}, V3 = {vlak:3};
const som = (d, y = 212, grootte = 32) => somrij(d, {y, grootte});

// ---- Bijna dubbel: 6 + 7 ----
const zes = reeks(6).map(i => stip('a' + i, 80 + i * 40, 56, {straal:14}));
const zeven = (los, f = () => ({})) => reeks(7).map(i => stip('b' + i, 80 + i * 40, los ? 140 : 96, {straal:14, tint:i < 6 || los ? 2 : 3, ...f(i)}));
const dubbel = animatie('Zes blauwe en zeven oranje fiches worden in paren onder elkaar gelegd. Eén blijft over.', [
 {tekst:'Hoeveel is 6 + 7? Je kunt ook aan een dubbele denken.', items:[...zes, ...zeven(true), ...som([['a', '6', V1], ['p', '+'], ['b', '7', V2]])]},
 {tekst:'Leg de fiches in paren onder elkaar.', items:[...zes, ...zeven(false, i => ({tint:2, fase:beurt(i, 7)})), ...som([['a', '6', V1], ['p', '+'], ['b', '7', V2]])]},
 {tekst:'Je ziet de dubbele: 6 + 6 = 12.', items:[...zes, ...zeven(false), {soort:'kader', id:'k', x:58, y:34, b:244, h:84}, ...som([['a', '6', V1], ['p', '+'], ['b', '6', V2], ['u', '= 12']])]},
 {tekst:'En nog 1 erbij. 12 + 1 = 13, dus 6 + 7 = 13.', items:[...zes, ...zeven(false), ...som([['a', '12'], ['p', '+'], ['b', '1', V3], ['u', '= 13', {nadruk:true}]])]}
]);

// ---- Onthouden met geld: 38 + 25 ----
const tien = (id, x, y, tint, extra = {}) => ({soort:'stuk', id, x, y, b:50, h:28, kleur:1, tint, t:'10', letter:17, ...extra});
const munt = (id, x, y, tint, extra = {}) => stip(id, x, y, {straal:11, tint, t:'1', letter:14, ...extra});
const A = [...reeks(3).map(i => tien('t' + i, 20 + i * 56, 20, 1)), ...reeks(8).map(i => munt('m' + i, 206 + i * 24, 34, 1))];
const B = [...reeks(2).map(i => tien('t' + (3 + i), 20 + i * 56, 66, 2)), ...reeks(5).map(i => munt('m' + (8 + i), 206 + i * 24, 80, 2))];
const tint = i => i < 8 ? 1 : 2;
const wissel = animatie('Een bedrag van 38 euro en een bedrag van 25 euro. Tien munten worden gewisseld voor een tientje.', [
 {tekst:'Je hebt 38 euro en je krijgt er 25 euro bij.', items:[...A, ...B, ...som([['a', '38', V1], ['p', '+'], ['b', '25', V2]])]},
 {tekst:'Tel eerst de losse munten: 8 + 5 = 13. Dat is meer dan 10.', items:[...A, ...B, {soort:'kader', id:'k', x:190, y:14, b:198, h:84}, ...som([['a', '8', V1], ['p', '+'], ['b', '5', V2], ['u', '= 13']])]},
 {tekst:'Leg 10 munten apart en wissel ze voor een tientje.', items:[...A.slice(0, 3), ...B.slice(0, 2), ...reeks(10).map(i => munt('m' + i, 206 + (i % 5) * 24, 34 + Math.floor(i / 5) * 26, tint(i))), ...reeks(3).map(i => munt('m' + (10 + i), 340 + i * 22, 80, 2)), {soort:'kader', id:'k', x:190, y:16, b:128, h:62}, ...som([['a', '10 munten = 1 tientje']], 212, 24)]},
 {tekst:'Dat tientje leg je bij de andere tientjes. Dat is het getal dat je onthoudt.', items:[...A.slice(0, 3), ...B.slice(0, 2), tien('nieuw', 132, 66, 3, {begin:{x:230, y:34, zicht:0}}), ...reeks(3).map(i => munt('m' + (10 + i), 340 + i * 22, 80, 2)), ...som([['a', '3', V1], ['p', '+'], ['b', '2', V2], ['q', '+'], ['c', '1', V3], ['u', '= 6 tientjes']], 212, 26)]},
 {tekst:'6 tientjes en 3 losse euro’s: 38 + 25 = 63.', items:[...A.slice(0, 3), ...B.slice(0, 2), tien('nieuw', 132, 66, 3), ...reeks(3).map(i => munt('m' + (10 + i), 340 + i * 22, 80, 2)), ...som([['a', '38', V1], ['p', '+'], ['b', '25', V2], ['u', '= 63', {nadruk:true}]])]}
]);

// ---- Lenen over een nul: 100 − 37 ----
const T = (i, extra = {}) => tien('t' + i, 16 + (i % 5) * 56, 24 + Math.floor(i / 5) * 36, 1, extra);
const E = (i, extra = {}) => munt('m' + i, 316 + (i % 3) * 28, 30 + Math.floor(i / 3) * 26, 1, extra);
const betaald = extra => ({tint:2, zicht:.45, ...extra});
const lenen = animatie('Een briefje van 100 wordt gewisseld voor tientjes, en één tientje voor losse euro’s. Daarna wordt 37 euro betaald.', [
 {tekst:'Je hebt één briefje van 100 en moet 37 euro betalen. Gepast lukt niet.', items:[{soort:'stuk', id:'h', x:16, y:24, b:120, h:64, kleur:1, t:'100', letter:30}, ...som([['a', '100', V1], ['p', '−'], ['b', '37', V2]])]},
 {tekst:'Wissel het briefje voor 10 tientjes. Losse euro’s heb je nog niet.', items:[...reeks(10).map(i => T(i, {begin:{x:50, y:42, zicht:0}})), ...som([['a', '100 = 10 tientjes']], 212, 26)]},
 {tekst:'Wissel ook 1 tientje, voor 10 losse euro’s. Er blijven 9 tientjes over.', items:[...reeks(9).map(i => T(i)), ...reeks(10).map(i => E(i, {begin:{x:266, y:74, zicht:0}, fase:beurt(i, 10)})), ...som([['a', '9 tientjes en 10 euro']], 212, 26)]},
 {tekst:'Betaal 37 euro: 3 tientjes en 7 losse euro’s.', items:[...reeks(9).map(i => i < 6 ? T(i) : {...T(i), ...betaald({y:134, fase:beurt(i - 6, 3)}), x:16 + (i - 6) * 56}), ...reeks(10).map(i => i < 3 ? E(i) : {...E(i), ...betaald({x:200 + (i - 3) * 26, y:148, fase:beurt(i - 3, 7)})}), ...som([['a', '100', V1], ['p', '−'], ['b', '37', V2]])]},
 {tekst:'Er blijven 6 tientjes en 3 euro’s over: 63 euro.', items:[...reeks(6).map(i => T(i)), ...reeks(3).map(i => E(i)), ...som([['a', '100', V1], ['p', '−'], ['b', '37', V2], ['u', '= 63', {nadruk:true}]])]}
]);

export default {'rk-dubbel':dubbel, 'rk-wissel-munten':wissel, 'rk-lenen':lenen};
