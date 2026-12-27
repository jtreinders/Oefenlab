// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenen, Procenten". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, breuk} from './bouwstenen.js';

const stuk = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, ...extra});

// ---- 50% is niet altijd evenveel ----
const zak = (id, n, y, kleur, f = () => ({})) => reeks(n).map(i => ({soort:'fiche', id:id + i, straal:9, x:26 + (i % 15) * 24.5, y:y + Math.floor(i / 15) * 25, kleur:kleur(i) ? 1 : 0, ...f(i)}));
const klein = kleur => zak('a', 10, 44, i => kleur && i < 5), groot = kleur => zak('b', 30, 124, i => kleur && (i % 15) < 7.5 && (i < 15 ? i < 8 : i % 15 < 7));
const kop = (a, b) => [tekst('ka', 16, 24, a, {anker:'start', grootte:20}), tekst('kb', 16, 104, b, {anker:'start', grootte:20})];
const helft = animatie('Een zakje met 10 knikkers en een zak met 30 knikkers. Van allebei wordt de helft gekleurd.', [
 {tekst:'Een zakje met 10 knikkers en een zak met 30 knikkers.', items:[...klein(false), ...groot(false), ...kop('10 knikkers', '30 knikkers')]},
 {tekst:'Neem van het zakje 50%. Dat is de helft: 5 knikkers.', items:[...klein(true).map((k, i) => i < 5 ? {...k, fase:beurt(i, 5)} : k), ...groot(false), ...kop('50% van 10 = 5', '30 knikkers')]},
 {tekst:'Neem van de grote zak ook 50%. Dat zijn er 15.', items:[...klein(true), ...groot(true).map((k, i) => k.kleur ? {...k, fase:beurt(i % 15, 8)} : k), ...kop('50% van 10 = 5', '50% van 30 = 15')]},
 {tekst:'Het percentage is gelijk, het aantal niet. Het hangt af van het geheel.', items:[...reeks(5).map(i => ({soort:'fiche', id:'a' + i, straal:9, kleur:1, x:26 + i * 24.5, y:44})), ...groot(true).filter(k => k.kleur).map((k, i) => ({...k, x:26 + i * 24.5, y:124})), ...kop('50% = 5', '50% = 15'), tekst('s', 200, 200, 'Allebei de helft', {grootte:26, nadruk:true})]}
]);

// ---- Een euro is 100 cent ----
const cent = (k, extra = {}) => ({soort:'fiche', id:'c' + k, straal:7.5, x:26 + (k % 10) * 19, y:28 + Math.floor(k / 10) * 19, ...extra});
const euro = animatie('Een euro wordt 100 cent. Daarvan worden er 25 gekleurd.', [
 {tekst:'Dit is 1 euro.', items:[{soort:'fiche', id:'euro', x:111, y:114, straal:84, t:'1 euro', letter:34}]},
 {tekst:'Wissel hem voor 100 cent. Eén cent is dus 1 van de 100: 1%.', items:[...reeks(100).map(k => cent(k, {kleur:k ? 0 : 1, begin:{x:111, y:114, zicht:0}})), tekst('p', 304, 122, '1 cent = 1%')]},
 {tekst:'Neem een kwart euro. Dat is 25 cent.', items:[...reeks(100).map(k => cent(k, {kleur:k % 10 < 5 && k < 50 ? 1 : 0, ...(k % 10 < 5 && k < 50 && k ? {fase:beurt(Math.floor(k / 10) * 5 + k % 10, 25)} : {})})), {soort:'getal', id:'g', x:304, y:122, v:25, na:' cent', grootte:32, begin:{v:1, zicht:1}, fase:[0, 1]}]},
 {tekst:'Je kunt hetzelfde deel op drie manieren schrijven.', items:[...reeks(100).map(k => cent(k, {kleur:k % 10 < 5 && k < 50 ? 1 : 0})), breuk('b', 304, 60, '1', '4', {grootte:34, fase:beurt(0, 3, .4, 1)}), tekst('d', 304, 146, '0,25', {grootte:34, fase:beurt(1, 3, .4, 1)}), tekst('e', 304, 200, '25%', {grootte:34, nadruk:true, fase:beurt(2, 3, .4, 1)})]}
]);

// ---- 30% van 60 euro, via 10% ----
const T = i => 20 + i * 36;
const tiende = (vol, op = 0, t = '', f = () => ({})) => reeks(10).map(i => stuk('t' + i, T(i), 70 - (i < vol ? op : 0), 36, 56, {kleur:i < vol ? 1 : 0, t, letter:22, ...f(i)}));
const tienProcent = animatie('Een balk van 60 euro wordt in 10 stukken van 6 euro gesneden. Drie stukken zijn 30%.', [
 {tekst:'De hele balk is 60 euro. Dat is 100%.', items:[...reeks(10).map(i => stuk('t' + i, T(i), 70, 36, 56, {rand:0})), stuk('om', 20, 70, 360, 56, {wit:0}), tekst('a', 200, 108, '60 euro', {grootte:28})]},
 {tekst:'Snijd hem in 10 gelijke stukken. Eén stuk is 10%.', items:[...tiende(1), ...reeks(9).map(i => ({soort:'snede', id:'s' + i, x1:T(i + 1), x2:T(i + 1), y1:70, y2:126, nadruk:1, begin:{y2:70, zicht:1}, fase:beurt(i, 9)})), tekst('p', 38, 56, '10%', {grootte:20, nadruk:true, fase:[.85, 1]})]},
 {tekst:'60 : 10 = 6. In elk stuk zit 6 euro.', items:[...tiende(1, 0, '6'), tekst('p', 38, 56, '10%', {grootte:20}), tekst('s', 200, 186, '60 : 10 = 6 euro', {grootte:28})]},
 {tekst:'30% is 3 stukken. Pak ze eruit.', items:[...tiende(3, 24, '6', i => i < 3 ? {fase:beurt(i, 3)} : {}), {soort:'getal', id:'q', x:74, y:34, v:30, na:'%', grootte:26, nadruk:true, begin:{v:10, zicht:1}, fase:[0, 1]}]},
 {tekst:'3 × 6 = 18 euro. Dat is minder dan de helft van 60, dus dat kan kloppen.', items:[...tiende(3, 24, '6'), {soort:'getal', id:'q', x:74, y:34, v:30, na:'%', grootte:26, nadruk:true}, tekst('s', 200, 190, '3 × 6 = 18 euro', {grootte:32, nadruk:true})]}
]);

// ---- 7 van de 20 stoelen ----
const stoel = (i, extra = {}) => stuk('s' + i, 30 + (i % 10) * 34 + (i % 10 > 4 ? 8 : 0), i < 10 ? 34 : 84, 28, 34, extra);
const bus = animatie('Een bus met 20 stoelen. Zeven stoelen zijn bezet.', [
 {tekst:'In een bus zijn 7 van de 20 stoelen bezet.', items:[...reeks(20).map(i => stoel(i, {kleur:i < 7 ? 1 : 0})), breuk('b', 200, 180, '7', '20', {grootte:34})]},
 {tekst:'Alle 20 stoelen samen zijn 100%.', items:[...reeks(20).map(i => stoel(i, {kleur:i < 7 ? 1 : 0})), {soort:'kader', id:'k', x:20, y:24, b:362, h:104}, tekst('t', 200, 186, '20 stoelen = 100%', {grootte:28})]},
 {tekst:'Eén stoel is dan 100 : 20 = 5%.', items:[...reeks(20).map(i => stoel(i, {kleur:i < 7 ? 1 : 0, t:'5', letter:18, fase:beurt(i, 20)})), tekst('t', 200, 186, '1 stoel = 5%', {grootte:28})]},
 {tekst:'Tel de 7 bezette stoelen: 7 × 5 = 35%.', items:[...reeks(20).map(i => stoel(i, {kleur:i < 7 ? 1 : 0, t:'5', letter:18, zicht:i < 7 ? 1 : .3})), {soort:'getal', id:'g', x:200, y:194, v:35, na:'%', grootte:46, nadruk:true, begin:{v:0, zicht:1}, fase:[.1, 1]}]},
 {tekst:'Met delen kom je op hetzelfde uit: 7 : 20 = 0,35. Dat is 35%.', items:[...reeks(20).map(i => stoel(i, {kleur:i < 7 ? 1 : 0})), tekst('t', 200, 190, '7 : 20 = 0,35 = 35%', {grootte:30})]}
]);

// ---- 3 blokjes zijn 30% en wegen 12 gram ----
const blok = (i, extra = {}) => stuk('r' + i, T(i), 50, 36, 56, {kleur:1, letter:22, ...extra});
const reep = animatie('Drie blokjes chocola zijn 30% van een reep. De reep wordt aangevuld tot 10 blokjes.', [
 {tekst:'Je hebt een stuk van een reep. Het is 30% en weegt 12 gram.', items:[...reeks(3).map(i => blok(i, {rand:0})), stuk('om', 20, 50, 108, 56, {wit:0}), tekst('a', 74, 136, '30%'), tekst('v', 256, 86, 'Hoe zwaar is alles?', {grootte:20})]},
 {tekst:'Dat zijn 3 blokjes van 10%.', items:[...reeks(3).map(i => blok(i)), tekst('p', 74, 136, '3 × 10%', {nadruk:true})]},
 {tekst:'Eén blokje weegt 12 : 3 = 4 gram.', items:[...reeks(3).map(i => blok(i, {t:'4', kleur:i ? .3 : 1})), tekst('s', 200, 196, '12 : 3 = 4 gram', {grootte:28})]},
 {tekst:'De hele reep is 100%. Dat zijn 10 blokjes.', items:[...reeks(10).map(i => blok(i, {t:'4', ...(i > 2 ? {begin:{x:T(i) + 20, zicht:0}, fase:beurt(i - 3, 7)} : {})})), {soort:'getal', id:'g', x:200, y:196, v:100, na:'%', grootte:36, begin:{v:30, zicht:1}, fase:[0, 1]}]},
 {tekst:'De hele reep weegt 10 × 4 = 40 gram.', items:[...reeks(10).map(i => blok(i, {t:'4'})), tekst('s', 200, 196, '10 × 4 = 40 gram', {grootte:32, nadruk:true})]}
]);

export default {'rk-helft':helft, 'rk-euro':euro, 'rk-tien-procent':tienProcent, 'rk-bus':bus, 'rk-hele-reep':reep};
