// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Meten en eenheden". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28) => somrij(d, {y, grootte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Grootheid en eenheid: één sporter, drie keer meten ----
const sporter = (x, extra = {}) => ({soort:'poppetje', id:'p', x, y:78, maat:3, kleur:1, ...extra});
const lat = f => [streep('lat', 60, 174, 60, 45, f ? {groei:true} : {}), ...reeks(9).map(i => streep('ls' + i, 60, 174 - i * 16, 72, 174 - i * 16, f ? {fase:beurt(i, 9)} : {}))];
const kop = (t, id) => tekst(id, 200, 28, t, {grootte:24});
const meet = animatie('Een sporter wordt drie keer gemeten: met een meetlat, op een weegschaal en met een stopwatch.', [
 {tekst:'Hier is een sporter. Je kunt van alles aan haar meten.', items:[sporter(130)]},
 {tekst:'Hoe lang is ze? Je meet de lengte, in centimeter.', items:[sporter(130), ...lat(true), kop('lengte', 'k1'), ...somrij([['a', '165 cm', V1]], {x:290, y:120, grootte:32})]},
 {tekst:'Hoe zwaar is ze? Je meet het gewicht, in kilogram. Een meetlat helpt nu niet.', items:[sporter(130, {y:62}), vak('weeg', 82, 160, 96, 22, {kleur:0, lijn:2.5}), kop('gewicht', 'k2'), ...somrij([['b', '54 kg', V1]], {x:290, y:120, grootte:32})]},
 {tekst:'Hoe snel rent ze een rondje? Je meet de tijd, in seconden.', items:[sporter(60, {maat:2, y:100}), streep('baan', 20, 166, 240, 166), {soort:'hop', id:'h', x1:80, x2:230, y:160, n:3, v:1, hoog:12, bal:0, tint:2, begin:{v:0, zicht:1}}, stip('klok', 290, 158, {straal:26, kleur:0}), streep('wijzer', 290, 158, 306, 146), kop('tijd', 'k3'), ...somrij([['c', '48 s', V1]], {x:290, y:110, grootte:32})]},
 {tekst:'Eén sporter, drie grootheden, drie eenheden. Eerst kies je wat je wilt weten. Daarna pas de eenheid.', items:[...[['lengte', '165', 'cm'], ['gewicht', '54', 'kg'], ['tijd', '48', 's']].flatMap(([g, n, e], i) => [vak('g' + i, 40, 40 + i * 58, 120, 42, {kleur:.35, t:g, letter:20, fase:beurt(i, 3)}), tekst('n' + i, 226, 70 + i * 58, n, {grootte:28, fase:beurt(i, 3)}), tekst('e' + i, 306, 70 + i * 58, e, {grootte:28, vlak:2, fase:beurt(i, 3)})])]}
], {stap:4800});

// ---- Schatten: een flat meten met deuren ----
const deur = (i, extra = {}) => vak('d' + i, 254, 194 - (i + 1) * 34, 22, 34, {tint:2, lijn:1.5, ...extra});
const flat = [vak('flat', 100, 24, 140, 170, {kleur:.2, lijn:2.5}), ...reeks(5).flatMap(v => reeks(3).map(k => vak(`r${v}-${k}`, 116 + k * 40, 30 + v * 34, 24, 18, {kleur:0, lijn:1.5}))), vak('voordeur', 159, 164, 20, 30, {tint:2, lijn:1.5}), streep('grond', 20, 194, 380, 194)];
const mens = {soort:'poppetje', id:'m', x:60, y:172, maat:.68, kleur:1};
const deuren = animatie('Een flat van vijf verdiepingen. Naast de flat worden vijf deuren van ongeveer 2 meter op elkaar gezet.', [
 {tekst:'Hoe hoog is deze flat? Een meetlint heb je niet.', items:[...flat, mens]},
 {tekst:'Zoek iets wat je kent. Een deur is ongeveer 2 meter hoog.', items:[...flat, mens, deur(0, {begin:{x:159, zicht:0}}), tekst('t', 330, 184, '± 2 m', {grootte:22, vlak:2})]},
 {tekst:'Zet in gedachten deuren op elkaar, tot je boven bent.', items:[...flat, mens, ...reeks(5).map(i => deur(i, i ? {begin:{y:160, zicht:0}, fase:beurt(i - 1, 4)} : {})), ...reeks(5).map(i => tekst('n' + i, 296, 194 - (i + .5) * 34 + 7, String(i + 1), {grootte:20, fase:i ? beurt(i - 1, 4) : [0, .1]}))]},
 {tekst:'Er passen 5 deuren. 5 × 2 = 10, dus de flat is ongeveer 10 meter hoog.', items:[...flat, mens, ...reeks(5).map(i => deur(i)), ...reeks(5).map(i => tekst('n' + i, 296, 194 - (i + .5) * 34 + 7, String(i + 1), {grootte:20})), ...som([['a', '5 × 2 m', V2], ['u', '= 10 m', NADRUK]], 226)]}
]);

// ---- Schaal: een trap van 40 naar 60 in vier treden ----
const T = i => ({x:30 + i * 66, y:176 - i * 32});
const trede = i => [streep('h' + i, T(i).x, T(i).y, T(i).x + 66, T(i).y), ...(i < 4 ? [streep('v' + i, T(i).x + 66, T(i).y, T(i).x + 66, T(i).y - 32)] : [])];
const trap = [...reeks(5).flatMap(trede), tekst('b', T(0).x + 20, T(0).y + 26, '40', {grootte:24}), tekst('t', T(4).x + 80, T(4).y + 8, '60', {grootte:24})];
const op = (i, extra = {}) => stip('bal', T(i).x + 34, T(i).y - 12, {straal:11, ...extra});
const treden = animatie('Een trap met de getallen 40 onderaan en 60 bovenaan. Er zijn vier stappen omhoog.', [
 {tekst:'Een schaal is net een trap. Onderaan staat 40, bovenaan 60. Hoe hoog is één stap?', items:[...trap, op(0)]},
 {tekst:'Tel de stappen omhoog. Dat zijn er 4. Je ziet wel 5 plekken om te staan.', items:[...trap, op(4, {fase:[.02, 1]}), ...reeks(4).map(i => tekst('n' + i, T(i).x + 84, T(i).y - 8, String(i + 1), {grootte:22, vlak:2, fase:beurt(i, 4)}))]},
 {tekst:'Van 40 naar 60 is 20. Verdeel dat over 4 stappen: 20 : 4 = 5.', items:[...trap, op(4), ...reeks(4).map(i => tekst('n' + i, T(i).x + 84, T(i).y - 8, '+5', {grootte:20, vlak:2})), ...som([['a', '20 : 4 = 5', NADRUK]], 228)]},
 {tekst:'Loop de trap op en tel mee: 40, 45, 50, 55, 60. Kom je precies uit? Dan klopt je stap.', items:[...trap, op(0, {zicht:.3}), ...[45, 50, 55].map((v, i) => tekst('w' + v, T(i + 1).x + 32, T(i + 1).y + 26, String(v), {grootte:22, nadruk:true, fase:beurt(i, 3)}))]}
]);

// ---- Meetprecisie: een potlood langs een liniaal in hele centimeters ----
const C = 40, X0 = 26, liniaal = [vak('lin', X0 - 8, 120, 352, 46, {kleur:.2, lijn:2}), ...reeks(9).map(i => streep('c' + i, X0 + i * C, 120, X0 + i * C, 138)), ...reeks(9).map(i => tekst('g' + i, X0 + i * C, 158, String(i), {grootte:18, vet:false}))];
const potlood = (l, extra = {}) => [vak('pot', X0, 76, l * C, 26, {tint:2, ...extra}), {soort:'lijnstuk', id:'eind', x1:X0 + l * C, x2:X0 + l * C, y1:70, y2:138}];
const lees = (l, id) => [tekst('echt' + id, 98, 44, `echt: ${String(l).replace('.', ',')} cm`, {grootte:20, vlak:2}), tekst('lees', 296, 44, 'afgelezen: 7 cm', {grootte:20, vlak:1})];
const pot = animatie('Een potlood langs een liniaal met alleen hele centimeters. Het wordt langer van 6,5 tot 7,5 cm.', [
 {tekst:'Deze liniaal heeft alleen hele centimeters. Het potlood is precies 7 cm.', items:[...liniaal, ...potlood(7), ...lees(7, 0)]},
 {tekst:'Dit potlood is 6,6 cm. Het eind ligt het dichtst bij 7, dus je leest weer 7 cm af.', items:[...liniaal, ...potlood(6.6), ...lees(6.6, 1)]},
 {tekst:'En dit is 7,4 cm. Ook dan lees je 7 cm af.', items:[...liniaal, ...potlood(7.4), ...lees(7.4, 2)]},
 {tekst:'Alles van 6,5 tot 7,5 wordt dus 7. Dat is een halve stap aan elke kant.', items:[...liniaal, ...potlood(7), vak('band', X0 + 6.5 * C, 172, C, 18, {begin:{x:X0 + 7 * C, b:0, zicht:1}}), tekst('l1', X0 + 6.5 * C - 6, 214, '6,5', {grootte:20}), tekst('l2', X0 + 7.5 * C + 6, 214, '7,5', {grootte:20}), tekst('lees', 296, 44, 'afgelezen: 7 cm', {grootte:20, vlak:1})]}
]);

// ---- 1024: tien keer verdubbelen ----
const Q = 5.6, V = {x:20, y:28};
const veld = (k, extra = {}) => { const b = 2 ** Math.ceil(k / 2), h = 2 ** Math.floor(k / 2); return vak('veld', V.x, V.y, b * Q, h * Q, {lijn:1.5, ...extra}); };
const tellen = (k, t) => [tekst('t' + k, 300, 96, `${k} keer`, {grootte:22}), {soort:'getal', id:'w', x:300, y:136, v:+t, grootte:32, nadruk:true}];
const dubbel = animatie('Een vlak dat tien keer verdubbelt, tot 32 bij 32 hokjes. Dat zijn 1024 hokjes, 24 meer dan 1000.', [
 {tekst:'Een computer verdubbelt graag. Begin met 1 hokje en verdubbel.', items:[veld(1), ...tellen(1, '2')]},
 {tekst:'Verdubbel nog 4 keer: 4, 8, 16, 32.', items:[veld(5), ...tellen(5, '32')]},
 {tekst:'Ga door: 64, 128, 256, 512.', items:[veld(9), ...tellen(9, '512')]},
 {tekst:'De tiende keer kom je op 1024. Dat is bijna 1000, maar net niet.', items:[veld(10), ...tellen(10, '1024')]},
 {tekst:'Er zijn 24 hokjes meer dan 1000. Daarom hebben stappen van 1024 een eigen naam gekregen: KiB, MiB en GiB.', items:[veld(10), vak('extra', V.x + 8 * Q, V.y + 31 * Q, 24 * Q, Q, {tint:2, lijn:1}), tekst('w10', 300, 116, '1000', {grootte:30, vlak:1}), tekst('plus', 300, 160, '+ 24', {grootte:30, vlak:2})]}
], {stap:4400});

export default {'rk-sporter':meet, 'rk-deuren':deuren, 'rk-trap':treden, 'rk-potlood':pot, 'rk-1024':dubbel};
