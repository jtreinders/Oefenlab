// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Formules en lineaire verbanden" en "Vergelijkingen en modellen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, streep, assenstelsel, tabel, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 216, grootte = 28) => somrij(d, {y, grootte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Invullen: een getal gaat door twee machines, y = 2 × x + 5 ----
const doos = (id, x, t, extra = {}) => vak(id, x, 76, 84, 64, {kleur:.35, t, letter:24, lijn:2.5, ...extra});
const band = [streep('band', 10, 140, 390, 140), doos('m1', 96, '× 2'), doos('m2', 224, '+ 5', {tint:2})];
const bal = (x, t, extra = {}) => stip('bal', x, 118, {straal:21, t, letter:22, ...extra});
const machine = animatie('Een getal rolt door twee machines. De eerste doet keer 2, de tweede doet plus 5.', [
 {tekst:'Een formule is een machine. y = 2 × x + 5 zegt: eerst keer 2, dan plus 5.', items:[bal(40, 'x'), ...band, tekst('in', 40, 176, 'erin: x', {grootte:20}), tekst('uit', 352, 176, 'eruit: y', {grootte:20})]},
 {tekst:'Stop er x = 4 in.', items:[bal(40, '4'), ...band, tekst('in4', 40, 176, 'x = 4', {grootte:22, vlak:1})]},
 {tekst:'Na de eerste machine is het 4 × 2 = 8.', items:[bal(202, '8'), ...band, tekst('in4', 40, 176, 'x = 4', {grootte:22, vlak:1}), tekst('t8', 160, 176, '4 × 2 = 8', {grootte:22, fase:[.7, 1]})]},
 {tekst:'Na de tweede machine is het 8 + 5 = 13. Dus y = 13.', items:[bal(344, '13'), ...band, tekst('in4', 40, 176, 'x = 4', {grootte:22, vlak:1}), tekst('t8', 150, 176, '4 × 2 = 8', {grootte:22}), tekst('t13', 330, 176, '8 + 5 = 13', {grootte:22, nadruk:true, fase:[.7, 1]})]},
 {tekst:'Een ander getal volgt precies dezelfde weg. x = 6 geeft 12 en dan 17.', items:[bal(344, '17', {tint:2}), ...band, tekst('in6', 40, 176, 'x = 6', {grootte:22, vlak:1}), tekst('t12', 150, 176, '6 × 2 = 12', {grootte:22}), tekst('t17', 330, 176, '12 + 5 = 17', {grootte:22, nadruk:true})]}
]);

// ---- Punten zetten: eerst opzij, dan omhoog ----
const G1 = assenstelsel({x:150, y:42, b:200, h:160, maxx:6, maxy:5});
const rooster = [...G1.items, ...reeks(6).map(i => ({...streep('rv' + i, G1.X(i + 1), G1.Y(0), G1.X(i + 1), G1.Y(5)), zicht:.12}))];
const loper = (x, y, extra = {}) => ({soort:'poppetje', id:'p', x:G1.X(x), y:G1.Y(y) - 17, maat:.55, kleur:1, ...extra});
const kist = (id, x, y, tint, extra = {}) => vak(id, G1.X(x) - 9, G1.Y(y) - 9, 18, 18, {tint, ...extra});
const schat = animatie('Een poppetje loopt op een rooster: vijf naar rechts en twee omhoog. Een ander loopt andersom en komt ergens anders uit.', [
 {tekst:'Er ligt een schat op (5; 2). Je begint in de hoek, bij 0.', items:[...rooster, loper(0, 0), tekst('t', 62, 74, '(5; 2)', {grootte:28})]},
 {tekst:'Het eerste getal is x. Loop 5 opzij.', items:[...rooster, streep('w1', G1.X(0), G1.Y(0), G1.X(5), G1.Y(0), {nadruk:1, groei:true}), loper(5, 0), tekst('t', 62, 74, '(5; 2)', {grootte:28}), tekst('t1', 62, 118, '5 opzij', {grootte:22})]},
 {tekst:'Het tweede getal is y. Klim 2 omhoog. Daar ligt de schat.', items:[...rooster, streep('w1', G1.X(0), G1.Y(0), G1.X(5), G1.Y(0), {nadruk:1}), streep('w2', G1.X(5), G1.Y(0), G1.X(5), G1.Y(2), {nadruk:1, groei:true}), kist('k', 5, 2, 2, {fase:[.7, 1]}), loper(5, 2), tekst('t', 62, 74, '(5; 2)', {grootte:28}), tekst('t1', 62, 118, '5 opzij', {grootte:22}), tekst('t2', 62, 150, '2 omhoog', {grootte:22})]},
 {tekst:'Wissel je ze om? Dan sta je op (2; 5). Daar ligt niets.', items:[...rooster, kist('k', 5, 2, 2), streep('w3', G1.X(0), G1.Y(0), G1.X(2), G1.Y(0), {nadruk:1, groei:true, fase:[0, .4]}), streep('w4', G1.X(2), G1.Y(0), G1.X(2), G1.Y(5), {nadruk:1, begin:{y2:G1.Y(0), zicht:0}, fase:[.4, .9]}), loper(2, 5), tekst('f', 62, 74, '(2; 5) ✗', {grootte:26})]}
]);

// ---- Kwadraat eerst: 2 × 3² is twee terrassen, (2 × 3)² is één groot terras ----
const teg = (id, x, y, extra = {}) => vak(id, x, y, 24, 24, {lijn:1, ...extra});
const terras = (v, x0, y0, f = () => ({})) => reeks(9).map(i => teg(`t${v}-${i}`, x0 + (i % 3) * 24, y0 + Math.floor(i / 3) * 24, f(i)));
const terrassen = animatie('Twee terrassen van drie bij drie tegels, en daarna één terras van zes bij zes.', [
 {tekst:'Wat is 2 × 3²? Begin met de macht: 3² is een terras van 3 bij 3.', items:[...terras(0, 60, 70), tekst('u', 96, 172, '3² = 9', {grootte:24, vlak:1})]},
 {tekst:'Daarna keer 2: je legt dat terras twee keer. 2 × 9 = 18.', items:[...terras(0, 60, 70), ...terras(1, 150, 70, () => ({begin:{x:90, zicht:0}})), tekst('u2', 141, 172, '2 × 9 = 18', {grootte:24, vlak:1})]},
 {tekst:'Doe je eerst 2 × 3 = 6 en dan pas het kwadraat? Dan krijg je een terras van 6 bij 6.', items:[...terras(0, 20, 70), ...terras(1, 102, 70), ...reeks(36).map(i => teg('g' + i, 226 + (i % 6) * 24, 34 + Math.floor(i / 6) * 24, {tint:2, fase:beurt(Math.floor(i / 6), 6)})), tekst('u2', 98, 172, '2 × 9 = 18', {grootte:24, vlak:1}), tekst('u3', 298, 204, '6² = 36', {grootte:24, vlak:2, fase:[.8, 1]})]},
 {tekst:'Dat zijn 36 tegels in plaats van 18. Het kwadraat hoort alleen bij de 3.', items:[...terras(0, 20, 70), ...terras(1, 102, 70), ...reeks(36).map(i => teg('g' + i, 226 + (i % 6) * 24, 34 + Math.floor(i / 6) * 24, {tint:2, zicht:.3})), tekst('u4', 98, 172, '2 × 3² = 18', {grootte:24, nadruk:true}), tekst('u5', 298, 204, '✗', {grootte:28})]}
], {stap:4800});

// ---- Regel opstellen: een plant groeit elke week evenveel ----
const PX = w => 64 + w * 56, PH = 7, grond = 194, cm = [5, 8, 11, 14, 17, 20];
const plant = (w, extra = {}) => vak('p' + w, PX(w) - 9, grond - cm[w] * PH, 18, cm[w] * PH, {t:'', ...extra}), top = (w, extra = {}) => tekst('c' + w, PX(w), grond - cm[w] * PH - 8, String(cm[w]), {grootte:20, ...extra});
const as = [streep('gr', 24, grond, 380, grond), ...reeks(6).map(w => tekst('w' + w, PX(w), 214, String(w), {grootte:18, vet:false})), tekst('wk', 200, 234, 'week', {grootte:16, vet:false})];
const groei = (w, extra = {}) => vak('g' + w, PX(w) - 9, grond - cm[w] * PH, 18, 3 * PH, {tint:2, t:'3', letter:14, ...extra});
const plantje = animatie('Een plant is in week 2 elf centimeter en in week 5 twintig centimeter. Elke week komt er evenveel bij.', [
 {tekst:'In week 2 is een plant 11 cm. In week 5 is hij 20 cm.', items:[...as, plant(2), top(2), plant(5), top(5)]},
 {tekst:'In 3 weken kwam er 9 cm bij. Dat is 3 cm per week.', items:[...as, plant(2), top(2), ...[3, 4, 5].map((w, i) => plant(w, w < 5 ? {fase:beurt(i, 3)} : {})), ...[3, 4, 5].map((w, i) => groei(w, {fase:beurt(i, 3)})), top(3), top(4), top(5), tekst('s', 116, 40, '9 : 3 = 3 per week', {grootte:20, vlak:2})]},
 {tekst:'Hoe hoog was hij bij de start? Ga terug: elke week 3 cm eraf.', items:[...as, ...reeks(6).map(w => plant(w, w < 2 ? {fase:beurt(1 - w, 2)} : {})), ...reeks(6).map(w => top(w, w < 2 ? {fase:beurt(1 - w, 2)} : {})), ...[3, 4, 5].map(w => groei(w)), tekst('s2', 116, 40, '11 − 2 × 3 = 5', {grootte:20, vlak:1})]},
 {tekst:'Hij begon met 5 cm. Dus hoogte = 3 × week + 5. En niet 20 : 5 = 4 per week, want hij begon niet bij 0.', items:[...as, ...reeks(6).map(w => plant(w, {kleur:.35})), ...reeks(6).map(w => vak('b' + w, PX(w) - 9, grond - 5 * PH, 18, 5 * PH, {t:'5', letter:14})), ...reeks(6).map(w => top(w)), ...somrij([['h', 'h ='], ['a', '3 × w', V2], ['p', '+'], ['b', '5', V1]], {x:110, y:42, grootte:22, ruimte:.35})]}
], {stap:5200});

// ---- Vier keer hetzelfde: een spaarpot met 6 euro en 2 euro per week ----
const G2 = assenstelsel({x:250, y:30, b:128, h:160, maxx:4, maxy:16, stapy:4});
const pot = {soort:'vat', id:'pot', x:58, y:196, b:84, h:120, v:0}, munt = (i, extra = {}) => stip('m' + i, 30 + (i % 4) * 19, 184 - Math.floor(i / 4) * 19, {straal:9, tint:i < 6 ? 2 : 1, ...extra});
const inPot = (n, oud) => reeks(n).map(i => munt(i, i >= oud ? {begin:{y:50, zicht:0}, fase:beurt(i - oud, n - oud)} : {}));
const T = (n, nu) => tabel('t', 118, 62, [['week', '€'], ...reeks(4).map(w => [w, w < n ? 6 + 2 * w : ''])], {kop:52, cel:44, h:32, letter:17, f:(r, k) => ({kleur:r === 0 || r - 1 === nu ? .35 : 0, tint:r && r - 1 === nu ? 2 : 1})});
const P = n => reeks(n).map(w => G2.punt('q' + w, w, 6 + 2 * w, {tint:w ? 1 : 2}));
const spaarpot = animatie('Een spaarpot met zes euro. Elke week komt er twee euro bij. De tabel en de grafiek lopen mee.', [
 {tekst:'Je hebt 6 euro in je spaarpot. Dat staat ook in de tabel en in de grafiek, bij week 0.', items:[...inPot(6, 6), pot, ...T(1, 0), ...G2.items, ...P(1), tekst('f', 120, 36, '6 + 2 × w', {grootte:24})]},
 {tekst:'Week 1: er komt 2 euro bij. In de tabel staat 8. Het punt ligt 1 opzij en 2 hoger.', items:[...inPot(8, 6), pot, ...T(2, 1), ...G2.items, G2.lijn('l1', [0, 6], [1, 8], {groei:true}), ...P(2), tekst('f', 120, 36, '6 + 2 × w', {grootte:24})]},
 {tekst:'Week 2: weer 2 erbij. Overal gebeurt hetzelfde.', items:[...inPot(10, 8), pot, ...T(3, 2), ...G2.items, G2.lijn('l1', [0, 6], [1, 8]), G2.lijn('l2', [1, 8], [2, 10], {groei:true}), ...P(3), tekst('f', 120, 36, '6 + 2 × w', {grootte:24})]},
 {tekst:'De 6 is waar je begint. De 2 is hoeveel er steeds bij komt.', items:[...inPot(12, 10), pot, ...T(4, 3), ...G2.items, G2.lijn('l1', [0, 6], [1, 8]), G2.lijn('l2', [1, 8], [2, 10]), G2.lijn('l3', [2, 10], [3, 12], {groei:true}), ...P(4), ...somrij([['f1', '6', V2], ['f2', '+'], ['f3', '2 × w', V1]], {x:120, y:36, grootte:24, ruimte:.35})]}
], {stap:5200});

// ---- Twee verbanden: een fietser haalt een wandelaar in ----
const M = m => 30 + m * 28.3, baan = [streep('b1', 20, 92, 384, 92), streep('b2', 20, 166, 384, 166), ...reeks(13).map(i => tekst('m' + i, M(i), 194, String(i), {grootte:15, vet:false}))];
const snel = (t, extra = {}) => ({soort:'poppetje', id:'a', x:M(3 * t), y:62, maat:.9, kleur:1, ...extra}), traag = (t, extra = {}) => ({soort:'poppetje', id:'b', x:M(4 + t), y:136, maat:.9, kleur:1, tint:2, ...extra});
const tijd = t => tekst('tijd' + t, 200, 28, t ? `na ${t} s` : 'start', {grootte:22}), stand = t => som([['sa' + t, `${3 * t} m`, V1], ['sb' + t, `${4 + t} m`, V2]], 228, 22).map((it, i) => ({...it, x:it.x + (i ? 10 : -10)}));
const spoor = t => [{soort:'lijn', id:'s1', x1:M(0), x2:M(3 * t), y1:92, y2:92, tint:1}, {soort:'lijn', id:'s2', x1:M(4), x2:M(4 + t), y1:166, y2:166, tint:2}];
const inhalen = animatie('Een snelle loper start op 0 meter, een langzame op 4 meter. Na 2 seconden zijn ze op dezelfde plek.', [
 {tekst:'Blauw rent 3 meter per seconde. Oranje loopt 1 meter per seconde, maar krijgt 4 meter voorsprong.', items:[...baan, tijd(0), ...spoor(0), snel(0), traag(0), ...stand(0)]},
 {tekst:'Na 1 seconde: blauw is op 3 m, oranje op 5 m. Oranje ligt nog voor.', items:[...baan, tijd(1), ...spoor(1), snel(1), traag(1), ...stand(1)]},
 {tekst:'Na 2 seconden zijn ze allebei op 6 m. In een grafiek is dit het snijpunt.', items:[...baan, tijd(2), ...spoor(2), {soort:'lijnstuk', id:'gelijk', x1:M(6), x2:M(6), y1:40, y2:176, fase:[.7, 1]}, snel(2), traag(2), ...stand(2)]},
 {tekst:'Na 4 seconden ligt blauw ver voor: 12 m tegen 8 m. Voor en na het snijpunt wint dus een ander.', items:[...baan, tijd(4), ...spoor(4), snel(4), traag(4), ...stand(4)]}
], {stap:4800});

// ---- Vergelijking oplossen: sokken en schoenen ----
const stap = (id, x, y, t, extra = {}) => vak(id, x - 29, y - 22, 58, 44, {t, letter:22, kleur:.35, ...extra}), pijl = (id, x1, x2, y, t, extra = {}) => ({soort:'pijl', id, x1, x2, y1:y, y2:y, t, ...extra});
const heen = [stap('h0', 50, 78, 'x'), pijl('p1', 82, 166, 78, '× 2'), stap('h1', 200, 78, ''), pijl('p2', 232, 316, 78, '+ 6'), stap('h2', 350, 78, '20')];
const terug = animatie('Een rijtje van x naar 20: eerst keer 2, dan plus 6. Terug gaat het andersom: min 6 en dan gedeeld door 2.', [
 {tekst:'’s Ochtends: eerst je sokken aan, dan je schoenen. ’s Avonds moet eerst de schoen uit.', items:[tekst('a1', 110, 64, 'ochtend', {grootte:18, vet:false}), tekst('b1', 110, 174, 'avond', {grootte:18, vet:false}), ...[['sok aan', 84, 1], ['schoen aan', 84, 2]].map(([t, y, n], i) => vak('o' + i, 30 + i * 180, 76, 150, 44, {t, letter:20, tint:n})), ...[['schoen uit', 2], ['sok uit', 1]].map(([t, n], i) => vak('u' + i, 30 + i * 180, 186, 150, 44, {t, letter:20, tint:n, fase:beurt(i, 2, .3, 1)}))]},
 {tekst:'Een vergelijking werkt ook zo. 2x + 6 = 20 betekent: x ging eerst keer 2 en toen plus 6.', items:[...heen, tekst('f', 200, 30, '2x + 6 = 20', {grootte:26})]},
 {tekst:'Ga terug van achter naar voren. Wat het laatst kwam, gaat er het eerst af: 20 − 6 = 14.', items:[...heen, tekst('f', 200, 30, '2x + 6 = 20', {grootte:26}), stap('t2', 350, 170, '20', {tint:2}), pijl('q2', 318, 234, 170, '− 6', {fase:[.1, .5]}), stap('t1', 200, 170, '14', {tint:2, fase:[.5, 1]})]},
 {tekst:'Dan de keer 2 terug: 14 : 2 = 7. Dus x = 7.', items:[...heen, tekst('f', 200, 30, '2x + 6 = 20', {grootte:26}), stap('t2', 350, 170, '20', {tint:2}), pijl('q2', 318, 234, 170, '− 6'), stap('t1', 200, 170, '14', {tint:2}), pijl('q1', 168, 84, 170, ': 2', {fase:[.1, .5]}), stap('t0', 50, 170, '7', {tint:2, kleur:1, fase:[.5, 1]}), tekst('c', 200, 226, '2 × 7 + 6 = 20', {grootte:22, nadruk:true, fase:[.8, 1]})]}
], {stap:5200});

// ---- Een verhaal wordt een vergelijking: de bon ----
const regel = (id, y, l, r, extra = {}) => [tekst(id + 'l', 36, y, l, {grootte:20, anker:'start', vet:false, ...extra}), tekst(id + 'r', 196, y, r, {grootte:20, anker:'end', ...extra})];
const papier = vak('bon', 20, 14, 194, 192, {kleur:0, lijn:2}), balk = streep('tot', 32, 152, 202, 152);
const bon = animatie('Een kassabon met een pizza van 8 euro en een onbekend aantal extra toppings van 2 euro. Samen 14 euro.', [
 {tekst:'Een pizza kost 8 euro. Elke extra topping kost 2 euro. Op de bon staat samen 14 euro.', items:[papier, ...regel('a', 50, 'pizza', '8'), ...regel('b', 84, 'topping', '2'), ...regel('c', 114, '? keer', '…'), balk, ...regel('d', 182, 'samen', '14')]},
 {tekst:'Wat weet je niet? Hoeveel toppings het zijn. Noem dat aantal x.', items:[papier, ...regel('a', 50, 'pizza', '8'), ...regel('b', 84, 'topping', '2'), ...regel('c2', 114, 'x keer', '…', {nadruk:true, vet:true}), balk, ...regel('d', 182, 'samen', '14'), tekst('x', 308, 60, 'x = aantal', {grootte:22, vlak:1}), tekst('x2', 308, 92, 'toppings', {grootte:22, vlak:1})]},
 {tekst:'Schrijf de bon op één regel. De pizza is 8. De toppings zijn samen 2 × x.', items:[papier, ...regel('a', 50, 'pizza', '8'), ...regel('b2', 100, 'x toppings', '2 × x'), balk, ...regel('d', 182, 'samen', '14'), ...somrij([['e1', '8', {...V2, begin:{x:190, y:50, zicht:0}, fase:[0, .4]}], ['e2', '+'], ['e3', '2x', {...V1, begin:{x:180, y:100, zicht:0}, fase:[.4, .8]}]], {x:308, y:100, grootte:30})]},
 {tekst:'Het totaal is 14. Dat zet je achter het gelijkteken: 8 + 2x = 14.', items:[papier, ...regel('a', 50, 'pizza', '8'), ...regel('b2', 100, 'x toppings', '2 × x'), balk, ...regel('d', 182, 'samen', '14'), ...somrij([['e1', '8', V2], ['e2', '+'], ['e3', '2x', V1], ['e4', '= 14', {begin:{x:190, y:182, zicht:0}}]], {x:306, y:100, grootte:27, ruimte:.3})]},
 {tekst:'Na de pizza blijft er 6 euro over. Dat zijn 3 toppings: x = 3.', items:[papier, ...regel('a', 50, 'pizza', '8'), ...reeks(3).flatMap(i => regel('k' + i, 78 + i * 24, 'topping', '2').map(it => ({...it, fase:beurt(i, 3)}))), balk, ...regel('d', 182, 'samen', '14'), ...somrij([['e1', '8', V2], ['e2', '+'], ['e3', '2x', V1], ['e4', '= 14']], {x:306, y:100, grootte:27, ruimte:.3}), tekst('klaar', 306, 150, 'x = 3', {grootte:30, nadruk:true, fase:[.8, 1]})]}
], {stap:5200});

// ---- Grens van een model: groeien met 6 cm per jaar ----
const G3 = assenstelsel({x:64, y:26, b:312, h:168, maxx:48, stapx:10, maxy:350, stapy:50, xnaam:'', ynaam:'lengte in cm'});
const mens = (j, l, tint, extra = {}) => { const h = l * 168 / 350; return {soort:'poppetje', id:'m', x:G3.X(j), y:G3.Y(0) - h * 32 / 43, maat:h / 43, kleur:1, tint, ...extra}; };
const jaar = tekst('jr', 220, 232, 'leeftijd in jaren', {grootte:16, vet:false}), regelG = tekst('r', 160, 60, '6 cm per jaar', {grootte:20, vlak:1});
const reus = animatie('Een kind van 10 jaar is 140 centimeter en groeit 6 centimeter per jaar. Trek je dat door tot 40 jaar, dan krijg je een reus van 320 centimeter.', [
 {tekst:'Een kind van 10 jaar is 140 cm. Het groeit 6 cm per jaar.', items:[...G3.items, jaar, mens(10, 140, 1), regelG]},
 {tekst:'Een paar jaar klopt dat model aardig. Met 14 jaar: 140 + 4 × 6 = 164 cm.', items:[...G3.items, jaar, G3.lijn('l', [10, 140], [14, 164], {groei:true}), mens(14, 164, 1), regelG, tekst('v', G3.X(24), G3.Y(164) + 6, '164 cm', {grootte:20})]},
 {tekst:'Reken je door tot 40 jaar? Dan kom je op 140 + 30 × 6 = 320 cm. De som is goed uitgerekend.', items:[...G3.items, jaar, G3.lijn('l', [10, 140], [14, 164]), {...G3.lijn('door', [14, 164], [40, 320], {groei:true}), tint:2, stippel:1}, mens(40, 320, 2, {begin:{x:G3.X(14), zicht:1}}), tekst('v2', G3.X(20), G3.Y(320), '320 cm?', {grootte:20, vlak:2})]},
 {tekst:'Maar zo groot is niemand. Na de groei stopt het model. Controleer dus altijd of een uitkomst kan.', items:[...G3.items, jaar, G3.lijn('l', [10, 140], [17, 182]), G3.lijn('n', [17, 182], [48, 182], {groei:true}), mens(40, 182, 1), tekst('v3', G3.X(24), G3.Y(182) - 16, 'ongeveer 182 cm', {grootte:20, nadruk:true})]}
], {stap:5200});

// ---- Haakjes als vlak: 4(x + 1), voor elke x ----
const U = 26, tuinY = 60, veld = (x, extra = {}) => vak('v', 40, tuinY, x * U, 4 * U, {t:'4x', letter:24, ...extra}), rand = (x, n = 4, extra = {}) => reeks(n).map(i => vak('r' + i, 40 + x * U, tuinY + i * U, U, U, {tint:2, t:'1', letter:16, lijn:1.5, ...extra}));
const boven = (x, extra = {}) => [tekst('bx', 40 + x * U / 2, tuinY - 12, `x = ${x}`, {grootte:20, ...extra}), tekst('b1', 40 + (x + .5) * U, tuinY - 12, '1', {grootte:20})];
const lezen = tekst('h', 22, tuinY + 60, '4', {grootte:22});
const tuin = animatie('Een tuin van 4 meter diep en x plus 1 meter breed. De strook van 1 meter breed heeft altijd 4 tegels.', [
 {tekst:'Een tuin is 4 meter diep. Hij is x meter breed, en nog 1 meter. Dat is 4(x + 1).', items:[lezen, veld(3), ...rand(3), ...boven(3), ...som([['a', '4(x + 1)']])]},
 {tekst:'Het blauwe stuk is 4 × x. De strook erbij is 4 × 1. Dus 4(x + 1) = 4x + 4.', items:[lezen, veld(3), ...rand(3).map((it, i) => ({...it, x:it.x + 14})), ...boven(3).map(it => it.id === 'b1' ? {...it, x:it.x + 14} : it), ...som([['b', '4x', V1], ['p', '+'], ['c', '4', V2]])]},
 {tekst:'Maak x groter. De tuin wordt breder, maar de strook blijft 4.', items:[lezen, veld(7), ...rand(7), ...boven(7), ...som([['b', '4x', V1], ['p', '+'], ['c', '4', V2]])]},
 {tekst:'Schrijf je 4x + 1? Dan leg je maar 1 tegel in de strook. Er ontbreken er 3, hoe groot x ook is.', items:[lezen, veld(7), ...rand(7, 1), ...reeks(3).map(i => vak('g' + i, 40 + 7 * U, tuinY + (i + 1) * U, U, U, {kleur:0, zicht:.6})), ...boven(7), ...som([['d', '4x', V1], ['q', '+'], ['e', '1', V2], ['f', '✗']])]}
], {stap:5000});

export default {'rk-machine':machine, 'rk-schat':schat, 'rk-terrassen':terrassen, 'rk-plant':plantje, 'rk-spaarpot':spaarpot, 'rk-inhalen':inhalen, 'rk-sokken':terug, 'rk-bon':bon, 'rk-reus':reus, 'rk-tuin-haakjes':tuin};
