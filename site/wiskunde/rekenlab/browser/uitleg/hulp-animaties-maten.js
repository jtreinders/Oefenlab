// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Maten omrekenen" en "Tijd". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, klok, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Een lint van 3 meter, gemeten met steeds kleinere stokjes ----
const lint = vak('lint', 20, 48, 360, 26, {tint:2}), stok = (i, e = {}) => vak('m' + i, 20 + i * 120, 88, 120, 24, {kleur:.5, t:'1 m', letter:16, ...e}), dm = i => vak('d' + i, 20 + i * 12, 122, 12, 24, {kleur:i % 10 ? .25 : .7, lijn:1, fase:beurt(Math.floor(i / 10), 3)});
const meten = animatie('Een lint van drie meter wordt gemeten met stokken van een meter en daarna met stokjes van een decimeter.', [
 {tekst:'Meet dit lint met een stok van 1 meter.', items:[lint, tekst('v', 200, 170, 'hoeveel stokken?', {grootte:22})]},
 {tekst:'De stok past er 3 keer langs. Het lint is 3 meter.', items:[lint, ...reeks(3).map(i => stok(i, {fase:beurt(i, 3)})), ...som([['a', '3 m', V1]])]},
 {tekst:'Neem nu een korter stokje: 1 dm. In elke meter gaan er 10. Je hebt er veel meer nodig: 30.', items:[lint, ...reeks(3).map(i => stok(i)), ...reeks(30).map(dm), ...reeks(3).map(i => tekst('t' + i, 80 + i * 120, 168, '10', {grootte:20, fase:beurt(i, 3)})), ...som([['b', '3 m = 30 dm', NADRUK]])]},
 {tekst:'Het lint is niet langer geworden. Alleen het stokje is korter. Een kleinere maat geeft dus een groter getal.', items:[lint, ...reeks(3).map(i => stok(i)), ...reeks(30).map(i => ({...dm(i), fase:undefined})), tekst('t0', 200, 168, 'nog kleiner: 300 cm', {grootte:20}), ...som([['c', '3 m'], ['i1', '='], ['d', '30 dm'], ['i2', '='], ['e', '300 cm']], 214, 24)]}
], {stap:5000});

// ---- Meel: 2,5 kilo in zakjes van 1000 gram ----
const zak = (i, v, t, e = {}) => [vak('z' + i, 40 + i * 116, 60 + 100 * (1 - v), 88, 100 * v, {rand:0, ...e}), vak('r' + i, 40 + i * 116, 60, 88, 100, {kleur:0, wit:0, lijn:3}), tekst('t' + i, 84 + i * 116, 176 - 100 * v / 2 - 8, t, {grootte:20})];
const meel = animatie('Tweeënhalve kilo meel in drie zakken: twee volle zakken van 1000 gram en een halve van 500 gram.', [
 {tekst:'Je hebt 2,5 kilo meel. In elke zak past 1 kilo. Hoeveel gram is het samen?', items:[...zak(0, 1, '1 kg'), ...zak(1, 1, '1 kg'), ...zak(2, .5, '0,5 kg')]},
 {tekst:'Een volle zak is 1000 gram. Twee volle zakken zijn 2000 gram.', items:[...zak(0, 1, '1000 g'), ...zak(1, 1, '1000 g'), ...zak(2, .5, '0,5 kg'), ...som([['a', '1000 + 1000 = 2000']])]},
 {tekst:'De halve zak is de helft van 1000: 500 gram.', items:[...zak(0, 1, '1000 g'), ...zak(1, 1, '1000 g'), ...zak(2, .5, '500 g', {tint:2}), ...som([['b', '0,5 kg = 500 g', V2]])]},
 {tekst:'Samen 2500 gram. Dat is 2,5 × 1000. Doe je × 10, dan houd je maar 25 gram meel over.', items:[...zak(0, 1, '1000 g'), ...zak(1, 1, '1000 g'), ...zak(2, .5, '500 g', {tint:2}), ...som([['c', '2,5 kg = 2500 g', NADRUK]])]}
], {stap:4800});

// ---- Een pan van 1 liter vullen met bekers van 1 dl ----
const pan = v => ({soort:'vat', id:'pan', x:110, y:186, b:140, h:150, v}), streepjes = reeks(9).map(i => streep('q' + i, 162, 186 - (i + 1) * 15, 180, 186 - (i + 1) * 15)), rand = tekst('rl', 194, 42, '1 l', {grootte:20, anker:'start'}), beker = (i, e = {}) => ({soort:'vat', id:'b' + i, x:256 + (i % 5) * 28, y:110 + Math.floor(i / 5) * 54, b:20, h:26, v:0, ...e});
const pannetje = animatie('Een pan van een liter wordt gevuld met bekers van een deciliter. Er gaan er tien in.', [
 {tekst:'In deze pan past 1 liter. Je vult hem met een klein bekertje van 1 dl.', items:[pan(0), rand, beker(0, {v:.85, tint:1}), tekst('d', 256, 134, '1 dl', {grootte:18})]},
 {tekst:'Na 10 bekertjes is de pan vol. Dus 10 dl is 1 liter, en 1 dl is 0,1 liter.', items:[pan(1), rand, ...streepjes, ...reeks(10).map(i => beker(i, {fase:beurt(i, 10)})), ...som([['a', '10 dl = 1 l', NADRUK]], 222, 26)]},
 {tekst:'Nu schenk je maar 4 bekertjes. De pan is niet eens half vol.', items:[pan(.4), rand, ...streepjes, ...reeks(4).map(i => beker(i)), ...som([['b', '4 dl']], 222, 26)]},
 {tekst:'4 dl is 0,4 liter. Zou 4 dl 40 liter zijn, dan liep de keuken onder.', items:[pan(.4), rand, ...streepjes, ...reeks(4).map(i => beker(i)), ...som([['c', '4 : 10 = 0,4 l', NADRUK]], 222, 26)]}
], {stap:4800});

// ---- 1 m² leggen met tegels van 1 dm² ----
const T = 16, tegel = (k, e = {}) => vak('t' + k, 40 + (k % 10) * T, 28 + (9 - Math.floor(k / 10)) * T, T, T, {lijn:1, ...e}), plein = vak('plein', 40, 28, 160, 160, {kleur:0, wit:0, lijn:3}), kant = [tekst('kb', 120, 210, '1 m = 10 dm', {grootte:18})], r = (id, y, t, e = {}) => tekst(id, 302, y, t, {grootte:24, ...e});
const plaats = animatie('Een vierkant van een vierkante meter wordt gelegd met tegels van een vierkante decimeter: tien rijen van tien.', [
 {tekst:'Dit vierkant is 1 meter bij 1 meter. Je legt het vol met tegels van 1 dm bij 1 dm.', items:[plein, ...kant, tegel(0)]},
 {tekst:'Langs de onderkant passen 10 tegels. Maar kijk: het vierkant is nog bijna leeg.', items:[plein, ...kant, ...reeks(10).map(k => tegel(k, {fase:beurt(k, 10)})), r('a', 108, '10 tegels')]},
 {tekst:'Er passen 10 van die rijen boven elkaar.', items:[plein, ...kant, ...reeks(100).map(k => tegel(k, k > 9 ? {kleur:.6, fase:beurt(Math.floor(k / 10) - 1, 9)} : {})), r('b', 90, '10 rijen'), r('b2', 126, 'van 10')]},
 {tekst:'Dat zijn 100 tegels. Daarom doe je bij oppervlakte × 100: 10 opzij en 10 omhoog.', items:[plein, ...kant, ...reeks(100).map(k => tegel(k, k > 9 ? {kleur:.6} : {})), r('c', 90, '10 × 10 = 100'), r('c2', 130, '1 m² = 100 dm²', NADRUK)]}
], {stap:4800});

// ---- Een literpak als kubus: 10 lagen van 100 blokjes ----
const laag = (k, e = {}) => ({soort:'blok', id:'l' + k, x:40, y:190 - k * 11, l:110, h:11, d:90, ...e}), rk = (id, y, t, e = {}) => tekst(id, 304, y, t, {grootte:22, ...e}), roost = reeks(9).flatMap(i => [streep('ra' + i, 40 + (i + 1) * 11, 179, 40 + (i + 1) * 11 + 54, 125), streep('rb' + i, 40 + (i + 1) * 5.4, 179 - (i + 1) * 5.4, 150 + (i + 1) * 5.4, 179 - (i + 1) * 5.4)]);
const literpak = animatie('Een kubus van 10 bij 10 bij 10 centimeter wordt opgebouwd uit tien lagen van honderd blokjes.', [
 {tekst:'Een bakje van 10 cm bij 10 cm. Leg er een laag blokjes van 1 cm³ in.', items:[laag(0), ...roost, rk('a', 120, '10 × 10 = 100')]},
 {tekst:'Eén laag is 100 blokjes. Bouw door tot het bakje ook 10 cm hoog is: 10 lagen.', items:[...reeks(10).map(k => laag(k, k ? {fase:beurt(k - 1, 9)} : {})), rk('b', 120, '10 lagen')]},
 {tekst:'Samen 10 × 100 = 1000 blokjes. Elk blokje is 1 cm³, dus 1 ml.', items:[...reeks(10).map(k => laag(k)), rk('c', 100, '1000 cm³'), rk('d', 140, '1000 ml')]},
 {tekst:'1000 ml is 1 liter. Een kubus van 1 dm is dus precies een literpak melk.', items:[...reeks(10).map(k => laag(k)), rk('e', 100, '1 dm³ = 1 liter', NADRUK), rk('f', 140, '1 cm³ = 1 ml', NADRUK)]}
], {stap:4800});

// ---- De klok gaat twee keer rond ----
const ring = (n, e = {}) => reeks(n).map(i => { const g = (i + 1) * Math.PI / 6; return stip('r' + i, 112 + 98 * Math.sin(g), 118 - 98 * Math.cos(g), {straal:12, tint:2, t:String(i + 13).replace('24', '0'), letter:14, ...(e.beurt ? {fase:beurt(i, 12)} : {})}); });
const rond = animatie('Een klok staat op acht uur. In de ochtend is dat 8 uur, in de avond is het 20 uur.', [
 {tekst:'De klok staat op 8 uur. Is het ochtend of avond? Dat zie je niet aan de wijzers.', items:[...klok(112, 118, 84, 8, 0), tekst('v', 304, 126, '8 uur', {grootte:28})]},
 {tekst:'De wijzers gaan elke dag 2 keer rond. In de eerste ronde tel je van 0 tot 12.', items:[...klok(112, 118, 84, 8, 0), tekst('a', 304, 104, 'ochtend', {grootte:22}), tekst('b', 304, 142, '08:00', {grootte:30, vlak:1})]},
 {tekst:'In de tweede ronde tel je door: 13, 14, 15 … Er komt overal 12 bij.', items:[...klok(112, 118, 84, 8, 0), ...ring(12, {beurt:1}), tekst('c', 304, 126, '+ 12', {grootte:28, vlak:2})]},
 {tekst:'’s Avonds om 8 uur is het dus 8 + 12 = 20 uur.', items:[...klok(112, 118, 84, 8, 0), ...ring(12), kader('k', 10, 150, 34, 34), tekst('d', 304, 104, 'avond', {grootte:22}), tekst('e', 304, 142, '20:00', {grootte:30, vlak:2})]}
], {stap:4800});

// ---- Van 9:50 naar 10:20: via het hele uur ----
const part = (id, van, tot, tint, e = {}) => ({soort:'taartpunt', id, cx:112, cy:118, straal:84, van:van * 6, tot:tot * 6, kleur:.75, tint, ...e}), tj = (id, y, t, e = {}) => tekst(id, 304, y, t, {grootte:24, ...e});
const pauze = animatie('Van tien voor tien tot twintig over tien. Eerst tien minuten tot het hele uur, dan nog twintig.', [
 {tekst:'De les begint om 9:50 en stopt om 10:20. Hoelang duurt dat?', items:[...klok(112, 118, 84, 9, 50), tj('a', 104, '9:50 → 10:20')]},
 {tekst:'Reken je 10,20 − 9,50 uit, dan krijg je 0,70. Maar een uur heeft 60 minuten, geen 100.', items:[...klok(112, 118, 84, 9, 50), tj('a', 104, '9:50 → 10:20'), tj('b', 144, '10,20 − 9,50 ✗')]},
 {tekst:'Loop met de grote wijzer mee. Tot 10 uur zijn het 10 minuten.', items:[part('p1', 50, 60, 1, {begin:{tot:300, zicht:1}}), ...klok(112, 118, 84, 10, 0), tj('c', 122, '10 minuten', V1)]},
 {tekst:'Daarna nog 20 minuten tot 10:20. Samen 30 minuten: een half uur.', items:[part('p1', 50, 60, 1), part('p2', 0, 20, 2, {begin:{tot:0, zicht:1}}), ...klok(112, 118, 84, 10, 20), tj('c', 96, '10 minuten', V1), tj('d', 136, '20 minuten', V2), tj('e', 180, 'samen 30', NADRUK)]}
], {stap:5000});

// ---- Maanden tellen op je knokkels ----
const M = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul'], N = ['aug', 'sep', 'okt', 'nov', 'dec'], KX = i => 34 + i * 55, knok = i => stip('kn' + i, KX(i), i % 2 ? 122 : 92, {straal:i % 2 ? 10 : 24, kleur:i % 2 ? .15 : .55, tint:1}), hand = [vak('hand', 12, 104, 376, 56, {kleur:.15, rand:0}), ...reeks(7).map(knok)], naam = (L, y, tag, e = () => ({})) => L.map((m, i) => tekst(tag + i, KX(i), y, m, {grootte:18, ...e(i)}));
const knokkels = animatie('Je vuist met vier knokkels en drie kuilen. De maanden worden erop geteld: op een knokkel 31 dagen, in een kuil minder.', [
 {tekst:'Hoeveel dagen heeft een maand? Maak een vuist. Je ziet knokkels en kuilen.', items:[...hand, tekst('a', 200, 206, '4 knokkels en 3 kuilen', {grootte:22})]},
 {tekst:'Tel de maanden af. Op een knokkel: 31 dagen. In een kuil: 30, maar februari heeft er 28 of 29.', items:[...hand, ...naam(M, 58, 'm', i => ({fase:beurt(i, 7)})), ...reeks(7).map(i => tekst('d' + i, KX(i), i % 2 ? 150 : 99, i === 1 ? '28/29' : i % 2 ? '30' : '31', {grootte:i === 1 ? 16 : 18, fase:beurt(i, 7)}))]},
 {tekst:'Bij augustus begin je weer bij de eerste knokkel. Dus juli en augustus hebben allebei 31 dagen.', items:[...hand, ...naam(N, 58, 'n', i => ({fase:beurt(i, 5)})), ...reeks(5).map(i => tekst('e' + i, KX(i), i % 2 ? 150 : 99, i % 2 ? '30' : '31', {grootte:18, fase:beurt(i, 5)}))]},
 {tekst:'Tel nu 4 dagen verder vanaf 28 april. April is een kuil: 30 dagen. Na 30 april komt 1 mei.', items:[...['29', '30', '1', '2'].map((t, i) => vak('c' + i, 116 + i * 62, 84, 62, 48, {t, letter:24, kleur:.5, tint:i > 1 ? 2 : 1, fase:beurt(i, 4)})), vak('c', 54, 84, 62, 48, {t:'28', letter:24, kleur:.15}), tekst('ap', 147, 164, 'april', {grootte:20, vlak:1}), tekst('me', 302, 164, 'mei', {grootte:20, vlak:2}), tekst('z', 200, 214, '4 dagen later: 2 mei', {grootte:24, nadruk:true})]}
], {stap:5400});

export default {
 'rk-meetstokken':meten, 'rk-meel':meel, 'rk-pannetje':pannetje, 'rk-plaatsje':plaats, 'rk-literpak':literpak, 'rk-rondjes':rond, 'rk-lesuur':pauze, 'rk-knokkels':knokkels
};
