// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Grafieken" en "Kans". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, breuksom, stip, kader, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), lijn = (id, [x1, y1], [x2, y2], e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:5, ...e}), groei = l => ({...l, begin:{x2:l.x1, y2:l.y1, zicht:1}});
const pad = (id, p, f = () => ({})) => p.slice(1).map((q, i) => lijn(id + i, p[i], q, f(i)));

// ---- Twee ladders tegen dezelfde muur ----
const LB = 192, LH = 160, ladder = (id, x, n, tint, e = {}) => [vak(id + 'l', x, LB - LH, 6, LH, {tint, ...e}), vak(id + 'r', x + 50, LB - LH, 6, LH, {tint, ...e}), ...reeks(n).map(i => vak(id + i, x + 6, LB - (i + 1) * LH / n - (i === n - 1 ? 0 : 2), 44, 5, {tint, ...e}))], tellen = (id, x, n, st, tint) => reeks(n).map(i => t2(id + 't' + i, x + 78, LB - (i + 1) * LH / n + 9, String((i + 1) * st), {grootte:17, vlak:tint, fase:beurt(i, n)})), gr = lijn('gr', [10, LB], [390, LB], {dik:3});
const ladders = animatie('Twee ladders van 80 centimeter. De ene heeft acht sporten met een stap van 10, de andere vier met een stap van 20.', [
 {tekst:'Twee ladders tegen dezelfde muur. Links zitten 8 sporten, rechts maar 4. Welke is hoger?', items:[gr, ...ladder('a', 60, 8, 1), ...ladder('b', 230, 4, 2)]},
 {tekst:'Links is elke sport 10 cm hoger. Tel: 10, 20, 30 … tot 80.', items:[gr, ...ladder('a', 60, 8, 1), ...ladder('b', 230, 4, 2, {zicht:.3}), ...tellen('a', 60, 8, 10, 1)]},
 {tekst:'Rechts is elke sport 20 cm hoger. Tel: 20, 40, 60, 80.', items:[gr, ...ladder('a', 60, 8, 1, {zicht:.3}), ...ladder('b', 230, 4, 2), ...tellen('b', 230, 4, 20, 2)]},
 {tekst:'Ze zijn even hoog. Tel dus nooit alleen de streepjes. Kijk eerst hoeveel één stap waard is.', items:[gr, ...ladder('a', 60, 8, 1), ...ladder('b', 230, 4, 2), {soort:'lijnstuk', id:'top', x1:40, x2:360, y1:LB - LH, y2:LB - LH}, t2('e', 200, 224, '8 × 10 = 80 en 4 × 20 = 80', {grootte:20, nadruk:true})]}
], {stap:4800});

// ---- Een hijskraan: eerst rijden, dan hijsen ----
const c = 30, KX = 40, KY = 186, P = (x, y) => [KX + x * c, KY - y * c], rooster = [...reeks(8).map(i => ({soort:'snede', id:'gx' + i, x1:P(i, 0)[0], y1:KY, x2:P(i, 0)[0], y2:P(0, 5)[1], zicht:.2})), ...reeks(6).map(i => ({soort:'snede', id:'gy' + i, x1:KX, y1:P(0, i)[1], x2:P(7, 0)[0], y2:P(0, i)[1], zicht:.2}))], kraan = (x, y) => [vak('kw', P(x, 0)[0] - 15, KY - 2, 30, 12, {}), lijn('km', P(x, 0), P(x, 5), {dik:5}), vak('kk', P(x, y)[0] - 10, P(x, y)[1] - 10, 20, 20, {tint:2})], rn = (id, y, t, e = {}) => t2(id, 332, y, t, e);
const hijs = animatie('Een kraan rijdt eerst drie opzij en hijst dan vijf omhoog. Bij vijf opzij en drie omhoog komt hij ergens anders uit.', [
 {tekst:'Een kraan kan rijden en hijsen. De opdracht is (3; 5). Wat doet hij eerst?', items:[...rooster, ...kraan(0, 0), rn('a', 90, '(3; 5)', {grootte:28})]},
 {tekst:'Hij rijdt eerst. Het eerste getal is opzij: 3.', items:[...rooster, ...kraan(3, 0), rn('a', 90, '(3; 5)', {grootte:28}), rn('b', 126, '3 opzij', V1)]},
 {tekst:'Daarna hijst hij. Het tweede getal is omhoog: 5.', items:[...rooster, ...kraan(3, 5), rn('a', 90, '(3; 5)', {grootte:28}), rn('b', 126, '3 opzij', V1), rn('c', 160, '5 omhoog', V2)]},
 {tekst:'Draai je de getallen om, dan rijdt hij 5 en hijst hij 3. Dat is een andere plek.', items:[...rooster, stip('oud', ...P(3, 5), {straal:9, tint:2, kleur:.25}), ...kraan(5, 3), rn('d', 90, '(5; 3)', {grootte:28}), rn('e', 130, 'andere plek', {grootte:20, nadruk:true})]}
], {stap:4600});

// ---- Een lift: ook naar links en naar beneden ----
const g = 26, NX = 150, NY = 116, Q = (x, y) => [NX + x * g, NY - y * g], vloer = [...reeks(9).map(i => ({soort:'snede', id:'lx' + i, x1:Q(i - 4, 0)[0], y1:Q(0, 4)[1], x2:Q(i - 4, 0)[0], y2:Q(0, -3)[1], zicht:.15})), ...reeks(8).map(i => ({soort:'snede', id:'ly' + i, x1:Q(-4, 0)[0], y1:Q(0, i - 3)[1], x2:Q(4, 0)[0], y2:Q(0, i - 3)[1], zicht:.15})), lijn('gang', Q(-4, 0), Q(4, 0), {dik:3}), lijn('sch', Q(0, -3), Q(0, 4), {dik:3})], pop = (x, y) => ({soort:'poppetje', id:'pop', x:Q(x, y)[0], y:Q(x, y)[1] - 14, maat:.5, kleur:1, tint:2}), rl = (id, y, t, e = {}) => t2(id, 324, y, t, {grootte:18, ...e});
const lift = animatie('Een poppetje loopt vanuit het midden drie naar links en gaat dan twee verdiepingen omhoog.', [
 {tekst:'Je staat midden in de gang op de begane grond: (0; 0). Je moet naar kamer (−3; 2).', items:[...vloer, pop(0, 0), rl('a', 70, '(−3; 2)', {grootte:28})]},
 {tekst:'Eerst de gang door. −3 heeft een min: dus 3 naar links.', items:[...vloer, groei(lijn('w1', Q(0, 0), Q(-3, 0), {tint:2})), pop(-3, 0), rl('a', 70, '(−3; 2)', {grootte:28}), rl('b', 108, '3 naar links', V2)]},
 {tekst:'Dan de lift. 2 heeft geen min: dus 2 omhoog. Daar is de kamer.', items:[...vloer, lijn('w1', Q(0, 0), Q(-3, 0), {tint:2}), groei(lijn('w2', Q(-3, 0), Q(-3, 2), {tint:3})), pop(-3, 2), rl('a', 70, '(−3; 2)', {grootte:28}), rl('b', 108, '3 naar links', V2), rl('c', 140, '2 omhoog', {vlak:3})]},
 {tekst:'En (−3; −2)? Dan ga je 2 naar beneden, de kelder in. De min zegt alleen welke kant je op gaat.', items:[...vloer, lijn('w1', Q(0, 0), Q(-3, 0), {tint:2}), groei(lijn('w3', Q(-3, 0), Q(-3, -2), {tint:3})), stip('k', ...Q(-3, 2), {straal:7, kleur:.3}), pop(-3, -2), rl('d', 70, '(−3; −2)', {grootte:28}), rl('b', 108, '3 naar links', V2), rl('e', 140, '2 omlaag', {vlak:3})]}
], {stap:4800});

// ---- Een bergwandeling: hoe hoog ben je na 3 km? ----
const BX = v => 50 + v * 42, BY = v => 184 - v * .3, berg = [[0, 100], [1, 180], [2, 260], [3, 400], [4, 500], [5, 340], [6, 200]], bergL = pad('bg', berg.map(([x, y]) => [BX(x), BY(y)]), () => ({dik:6})), voet = [lijn('bx', [BX(0), 184], [BX(6.2), 184], {dik:2}), lijn('by', [BX(0), 184], [BX(0), 26], {dik:2}), ...[1, 2, 3, 4, 5, 6].map(x => t2('kx' + x, BX(x), 204, String(x), {grootte:15, vet:false})), ...[100, 200, 300, 400, 500].map(y => t2('ky' + y, 28, BY(y) + 5, String(y), {grootte:14, vet:false})), t2('km', BX(6) + 32, 204, 'km', {grootte:15, vet:false}), t2('hm', 28, 20, 'meter', {grootte:14, vet:false})], wan = (x, y) => ({soort:'poppetje', id:'wan', x:BX(x), y:BY(y) - 18, maat:.5, kleur:1, tint:2}), rb = (id, y, t, e = {}) => t2(id, 352, y, t, {grootte:18, ...e});
const bergtocht = animatie('Een wandelaar op een berg. Na 3 kilometer staat hij op 400 meter hoogte.', [
 {tekst:'De lijn is de berg. Onder staat hoe ver je gelopen hebt, links hoe hoog je bent.', items:[...voet, ...bergL, wan(0, 100)]},
 {tekst:'Hoe hoog ben je na 3 km? Zoek de 3 onderaan. Kijk recht omhoog tot je de berg raakt.', items:[...voet, ...bergL, groei(lijn('op', [BX(3), 184], [BX(3), BY(400)], {tint:2, dik:3, stippel:1})), kader('k', BX(3) - 12, 190, 24, 20), wan(3, 400)]},
 {tekst:'Kijk dan recht opzij. Je staat op 400 meter.', items:[...voet, ...bergL, lijn('op', [BX(3), 184], [BX(3), BY(400)], {tint:2, dik:3, stippel:1}), groei(lijn('oz', [BX(3), BY(400)], [BX(0), BY(400)], {tint:2, dik:3, stippel:1})), wan(3, 400), rb('a', 60, '400 m', NADRUK)]},
 {tekst:'Andersom kan ook. Waar ben je op 200 meter? Dan ga je van links naar rechts. Soms zijn er twee plekken.', items:[...voet, ...bergL, groei(lijn('oz2', [BX(0), BY(200)], [BX(6), BY(200)], {tint:3, dik:3, stippel:1})), stip('p1', BX(1.25), BY(200), {straal:7, tint:3}), stip('p2', BX(6), BY(200), {straal:7, tint:3}), rb('b', 60, '2 plekken', NADRUK)]}
], {stap:5000});

// ---- Door het raam kijken ----
const HU = [70, 120, 60, 95, 50, 110, 65], hx = i => 24 + i * 51, huis = (i, z = 1) => vak('hu' + i, hx(i), 184 - HU[i], 42, HU[i], {tint:i === 3 ? 2 : 1, kleur:.6, zicht:z}), raam = (e = {}) => kader('raam', hx(2) - 6, 30, 3 * 51 + 2, 160, e), ht = (i, e = {}) => t2('ht' + i, hx(i) + 21, 176 - HU[i], String(HU[i] / 10).replace('.', ','), {grootte:18, ...e});
const doorraam = animatie('Een rij huizen. Door een raam zie je er maar drie. Het hoogste huis in het raam is niet het hoogste van de rij.', [
 {tekst:'Een rij huizen met hun hoogte in meters. Het hoogste huis is 12.', items:[...reeks(7).flatMap(i => [huis(i), ht(i)])]},
 {tekst:'Nu kijk je door een raam. Je ziet maar drie huizen.', items:[...reeks(7).map(i => huis(i, i > 1 && i < 5 ? 1 : .15)), ...[2, 3, 4].map(i => ht(i)), raam()]},
 {tekst:'Welk huis is het hoogste in het raam? Dat van 9,5. De 12 en de 11 zie je niet, dus die tellen niet mee.', items:[...reeks(7).map(i => huis(i, i > 1 && i < 5 ? 1 : .15)), ...[2, 3, 4].map(i => ht(i, i === 3 ? NADRUK : {})), raam(), {soort:'lijnstuk', id:'l', x1:hx(2) - 6, x2:hx(5), y1:184 - 95, y2:184 - 95}, t2('a', 200, 222, 'in het raam: 9,5', NADRUK)]},
 {tekst:'“Tussen x = 8 en x = 20” is zo’n raam. Dek de rest van de grafiek af met je hand.', items:[...reeks(7).map(i => huis(i, i > 1 && i < 5 ? 1 : 0)), raam(), t2('b', 200, 222, 'dek de rest af')]}
], {stap:4800});

// ---- Een weg met heuvels: van links naar rechts ----
const WG = [[20, 170], [120, 80], [200, 80], [300, 150], [380, 60]], weg = f => pad('wg', WG, f), auto = (x, y) => [vak('au', x - 16, y - 24, 32, 13, {tint:3}), vak('ad', x - 8, y - 33, 17, 9, {tint:3}), stip('w1', x - 9, y - 9, {straal:5, kleur:0}), stip('w2', x + 9, y - 9, {straal:5, kleur:0})], wn = (id, x, y, t, e = {}) => t2(id, x, y, t, {grootte:20, ...e});
const rit = animatie('Een auto rijdt van links naar rechts: omhoog, vlak, omlaag en weer omhoog.', [
 {tekst:'Rijd over de grafiek, altijd van links naar rechts.', items:[...weg(), ...auto(...WG[0])]},
 {tekst:'Ga je omhoog, dan stijgt de grafiek.', items:[...weg(i => i === 0 ? {tint:2, dik:8} : {}), ...auto(...WG[1]), wn('a', 60, 210, 'stijgt', V2)]},
 {tekst:'Is de weg vlak, dan verandert er niets: constant.', items:[...weg(i => i === 1 ? {tint:2, dik:8} : {}), ...auto(...WG[2]), wn('a', 60, 210, 'stijgt'), wn('b', 162, 210, 'constant', V2)]},
 {tekst:'Omlaag is dalen. Daarna stijgt hij weer. Rijd je terug van rechts naar links, dan lijkt het precies andersom.', items:[...weg(i => i === 2 ? {tint:2, dik:8} : {}), ...auto(...WG[3]), wn('a', 60, 210, 'stijgt'), wn('b', 162, 210, 'constant'), wn('d', 258, 210, 'daalt', V2), wn('e', 346, 210, 'stijgt')]}
], {stap:4400});

// ---- Een bad loopt leeg ----
const bad = v => ({soort:'vat', id:'bad', x:120, y:184, b:180, h:140, v:v / 44}), bt = v => t2('bt' + v, 120, 174, `${v} L`), zb = (id, y, t, e = {}) => t2(id, 316, y, t, e), streepL = v => ({soort:'lijnstuk', id:'s' + v, x1:22, x2:218, y1:184 - 140 * v / 44, y2:184 - 140 * v / 44});
const badkuip = animatie('Een bad loopt in zes minuten leeg van 40 naar 10 liter. Dat is 5 liter per minuut.', [
 {tekst:'In een bad zit 40 liter. Je trekt de stop eruit.', items:[bad(40), bt(40), zb('a', 100, '0 minuten')]},
 {tekst:'Na 6 minuten zit er nog 10 liter in.', items:[bad(10), streepL(40), bt(10), zb('b', 100, '6 minuten')]},
 {tekst:'Wat is er veranderd? Kijk naar nu en haal eraf wat het was: 10 − 40 = −30. De min zegt: eruit.', items:[bad(10), streepL(40), bt(10), zb('c', 84, '10 − 40'), zb('c2', 120, '= −30 liter', V2)]},
 {tekst:'Dat ging in 6 minuten. Per minuut is dat −30 : 6 = −5 liter.', items:[bad(10), streepL(40), ...reeks(6).map(i => vak('m' + i, 32, 184 - 140 * (40 - 5 * i) / 44, 176, 140 * 5 / 44, {tint:2, kleur:.3, t:'5', letter:14, lijn:1, fase:beurt(i, 6)})), bt(10), zb('d', 84, '−30 : 6'), zb('d2', 120, '−5 per minuut', NADRUK)]}
], {stap:4800});

// ---- Een boei op de golven ----
const golf = f => { const p = reeks(37).map(i => [20 + i * 10, 104 - 40 * Math.sin(i * Math.PI / 9)]); return pad('go', p, f); }, midL = {soort:'lijnstuk', id:'ml', x1:14, x2:386, y1:104, y2:104}, boei = i => stip('boei', 20 + i * 10, 104 - 40 * Math.sin(i * Math.PI / 9), {straal:12, tint:2});
const golven = animatie('Een boei gaat op en neer op golven. Van het midden naar boven is het 1 meter, van top naar dal 2 meter.', [
 {tekst:'Een boei dobbert op de golven. Zonder golven ligt hij op de stippellijn.', items:[midL, ...golf(), boei(0)]},
 {tekst:'Hij gaat 1 meter omhoog en later 1 meter omlaag. Die 1 meter is de amplitude: vanaf het midden.', items:[midL, ...golf(), boei(4.5), lijn('a', [65, 104], [65, 64], {tint:3, dik:6}), t2('t1', 98, 92, '1 m', {grootte:20, vlak:3})]},
 {tekst:'Van de top tot het dal is 2 meter. Dat is dus niet de amplitude, maar het dubbele.', items:[midL, ...golf(), boei(13.5), lijn('b', [155, 64], [155, 144], {tint:3, dik:6, begin:{y2:64, zicht:1}}), t2('t2', 188, 100, '2 m', {grootte:20})]},
 {tekst:'De periode is hoelang één keer op en neer duurt: van top tot de volgende top.', items:[midL, ...golf(), boei(22.5), lijn('p', [65, 40], [245, 40], {tint:2, dik:6, begin:{x2:65, zicht:1}}), t2('t3', 155, 30, '1 periode', {grootte:20, vlak:2}), t2('t4', 200, 214, 'van top tot top', NADRUK)]}
], {stap:4800});

// ---- Een plant op maandag en woensdag gemeten ----
const plant = (id, x, h, e = {}) => [vak(id + 's', x - 4, 176 - h * 7, 8, h * 7, {kleur:.8, ...e}), stip(id + 't', x, 176 - h * 7, {straal:11, ...e}), vak(id + 'p', x - 18, 176, 36, 16, {tint:2, kleur:.5, ...e})], dg = [['ma', 80], ['di', 180], ['wo', 280]].map(([d, x]) => t2('dg' + d, x, 214, d, {grootte:20}));
const plantje = animatie('Een plant is op maandag 10 centimeter en op woensdag 16. Dinsdag is niet gemeten.', [
 {tekst:'Je meet een plant op maandag: 10 cm. En op woensdag: 16 cm.', items:[...dg, ...plant('a', 80, 10), ...plant('c', 280, 16), t2('n1', 120, 110, '10', {grootte:20}), t2('n3', 320, 70, '16', {grootte:20})]},
 {tekst:'Je trekt er een lijn tussen. Op dinsdag ligt die op 13. Was de plant toen 13 cm?', items:[...dg, ...plant('a', 80, 10), ...plant('c', 280, 16), groei(lijn('l', [80, 106], [280, 64], {tint:3, dik:3, stippel:1})), ...plant('b', 180, 13, {zicht:.35}), t2('q', 180, 62, '13?', {grootte:22, nadruk:true})]},
 {tekst:'Misschien groeide hij pas in de nacht van dinsdag. Dan was hij 10.', items:[...dg, ...plant('a', 80, 10), ...plant('c', 280, 16), lijn('l', [80, 106], [280, 64], {tint:3, dik:3, stippel:1, zicht:.3}), ...plant('b', 180, 10, {zicht:.35}), t2('q2', 180, 58, 'of 10?', {grootte:22, nadruk:true})]},
 {tekst:'Je weet het niet, want je hebt niet gemeten. 13 is een goede schatting, maar geen meting.', items:[...dg, ...plant('a', 80, 10), ...plant('c', 280, 16), lijn('l', [80, 106], [280, 64], {tint:3, dik:3, stippel:1}), stip('s', 180, 85, {straal:9, tint:3, kleur:0}), t2('z', 180, 40, 'schatting', {grootte:20, nadruk:true}), t2('m1', 80, 78, 'gemeten', {grootte:16}), t2('m3', 280, 38, 'gemeten', {grootte:16})]}
], {stap:4800});

// ---- Een doos met 2 oranje en 3 blauwe ballen ----
const BL = [2, 2, 1, 1, 1], ball = (i, e = {}) => stip('bl' + i, 60 + i * 58, 100, {straal:24, tint:BL[i], ...e}), dd = vak('dd', 22, 60, 308, 80, {kleur:0, wit:0, lijn:3}), nog = BL.map((v, i) => i);
const ballen = animatie('In een doos liggen twee oranje en drie blauwe ballen. De kans op oranje is twee van de vijf.', [
 {tekst:'In een doos liggen 2 oranje en 3 blauwe ballen. Je pakt er blind één. Hoe groot is de kans op oranje?', items:[...nog.map(i => ball(i)), dd]},
 {tekst:'2 : 3? Dan vergelijk je oranje met blauw. Maar je pakt uit alle ballen.', items:[...nog.map(i => ball(i)), dd, ...breuksom([['a', ['2', '3']], ['x', '✗']], {y:184, grootte:28})]},
 {tekst:'Tel ze allemaal: 5 ballen. Elke bal kan het worden.', items:[...nog.map(i => ball(i, {t:String(i + 1), letter:20, fase:beurt(i, 5)})), dd, t2('b', 200, 190, '5 mogelijk')]},
 {tekst:'2 van de 5 zijn goed. De kans is 2/5. Onder de streep staat altijd alles samen.', items:[...nog.map(i => ball(i, i > 1 ? {kleur:.25} : {})), dd, ...breuksom([['c', ['2', '5'], {nadruk:'noemer'}], ['d', '= 0,4 = 40%']], {y:184, grootte:28})]}
], {stap:4800});

// ---- 2 broeken en 3 shirts ----
const shirt = (id, x, y, tint, e = {}) => [vak(id + 'a', x - 17, y - 14, 34, 30, {tint, ...e}), vak(id + 'b', x - 27, y - 14, 10, 13, {tint, ...e}), vak(id + 'c', x + 17, y - 14, 10, 13, {tint, ...e})], broek = (id, x, y, tint, e = {}) => [vak(id + 'd', x - 14, y, 28, 9, {tint, ...e}), vak(id + 'e', x - 14, y + 9, 12, 20, {tint, ...e}), vak(id + 'f', x + 2, y + 9, 12, 20, {tint, ...e})], set = (r, k, e = {}) => [...shirt(`s${r}${k}`, 110 + k * 92, 62 + r * 76, k + 1, e), ...broek(`b${r}${k}`, 110 + k * 92, 78 + r * 76, r ? 2 : 1, e)];
const kleding = animatie('Twee broeken en drie shirts geven zes verschillende setjes. Bij één setje zijn broek en shirt allebei oranje.', [
 {tekst:'Je hebt 3 shirts en 2 broeken. Hoeveel verschillende setjes kun je maken?', items:[...[0, 1, 2].flatMap(k => shirt('x' + k, 90 + k * 80, 70, k + 1)), ...[0, 1].flatMap(r => broek('y' + r, 130 + r * 80, 126, r ? 2 : 1))]},
 {tekst:'Neem de blauwe broek. Daar passen alle 3 de shirts bij: 3 setjes.', items:[0, 1, 2].flatMap(k => set(0, k, {fase:beurt(k, 3)}))},
 {tekst:'Met de oranje broek kan dat ook. Samen 2 × 3 = 6 setjes.', items:[...[0, 1, 2].flatMap(k => set(0, k)), ...[0, 1, 2].flatMap(k => set(1, k, {fase:beurt(k, 3)})), t2('a', 200, 222, '2 × 3 = 6', NADRUK)]},
 {tekst:'Pak je in het donker een setje, dan is de kans op helemaal oranje 1 van de 6.', items:[...[0, 1, 2].flatMap(k => set(0, k, {zicht:.25})), ...[0, 1, 2].flatMap(k => set(1, k, k === 1 ? {} : {zicht:.25})), kader('k', 166, 116, 72, 82), t2('b', 200, 226, 'kans 1/6', NADRUK)]}
], {stap:4800});

// ---- 10 loten, 1 prijs van 20 euro ----
const lot = (i, e = {}) => vak('lo' + i, 22 + i * 36, 40, 32, 46, {tint:i === 6 ? 2 : 1, kleur:i === 6 ? 1 : .25, t:i === 6 ? '20' : '0', letter:18, ...e}), eu = (k, p, e = {}) => stip('eu' + k, p[0], p[1], {straal:9, tint:2, ...e}), opstapel = k => [22 + 6 * 36 + 6 + (k % 2) * 20, 206 - Math.floor(k / 2) * 11], uitgedeeld = k => [30 + (k % 10) * 36 + 8, 124 + Math.floor(k / 10) * 22];
const loten = animatie('Tien loten, waarvan één met twintig euro. Eerlijk verdeeld is dat twee euro per lot.', [
 {tekst:'Er zijn 10 loten. Op één lot win je 20 euro, op de rest niets. Hoeveel is een lot gemiddeld waard?', items:reeks(10).map(i => lot(i))},
 {tekst:'Alle loten samen leveren 20 euro op. Alles ligt bij één lot.', items:[...reeks(10).map(i => lot(i)), ...reeks(20).map(k => eu(k, opstapel(k), {fase:beurt(k, 20)}))]},
 {tekst:'Gemiddeld betekent: verdeel het eerlijk over alle loten. Ieder lot krijgt 2 euro.', items:[...reeks(10).map(i => lot(i)), ...reeks(20).map(k => eu(k, uitgedeeld(k), {fase:beurt(k, 20)})), t2('a', 200, 200, '20 : 10 = 2 euro', NADRUK)]},
 {tekst:'Je wint nooit echt 2 euro. Maar kost een lot 3 euro, dan verlies je op de lange duur.', items:[...reeks(10).map(i => lot(i)), ...reeks(20).map(k => eu(k, uitgedeeld(k))), t2('b', 200, 200, 'waard 2, kost 3', NADRUK)]}
], {stap:4800});

export default {
 'rk-ladders':ladders, 'rk-hijskraan':hijs, 'rk-gang-en-lift':lift, 'rk-bergtocht':bergtocht, 'rk-door-het-raam':doorraam, 'rk-autorit':rit, 'rk-bad-leeg':badkuip, 'rk-boei':golven, 'rk-plant-meten':plantje, 'rk-ballen-in-doos':ballen, 'rk-kledingsetjes':kleding, 'rk-loten':loten
};
