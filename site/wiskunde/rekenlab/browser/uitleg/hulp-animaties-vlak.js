// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Omtrek en oppervlakte" en "Cirkel". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const lijn = (id, x1, y1, x2, y2, e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:6, ...e});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:1, ...e});

// ---- Een mier loopt over de rand van een tafel van 5 bij 3 ----
const S = 36, MX = 110, MY = 46, hk = [[MX, MY + 3 * S], [MX + 5 * S, MY + 3 * S], [MX + 5 * S, MY], [MX, MY]], tafel = vak('tafel', MX, MY, 5 * S, 3 * S, {kleur:.12, lijn:1.5});
const mier = ([x, y]) => [stip('m1', x - 7, y, {straal:5, tint:3}), stip('m2', x + 1, y, {straal:4, tint:3}), stip('m3', x + 8, y, {straal:5, tint:3})], pad = (i, e = {}) => lijn('p' + i, ...hk[i], ...hk[(i + 1) % 4], {tint:i % 2 ? 2 : 1, ...e}), nieuw = (i, f) => pad(i, {begin:{x2:hk[i][0], y2:hk[i][1], zicht:1}, fase:f});
const mlab = [['5', MX + 2.5 * S, MY + 3 * S + 28], ['3', MX + 5 * S + 20, MY + 1.5 * S + 8], ['5', MX + 2.5 * S, MY - 14], ['3', MX - 20, MY + 1.5 * S + 8]], getal = (i, e = {}) => t2('g' + i, mlab[i][1], mlab[i][2], mlab[i][0], e);
const mierpad = animatie('Een mier loopt langs de rand van een tafel van 5 bij 3. Na twee zijden is hij op de helft.', [
 {tekst:'Een mier loopt helemaal rond over de rand van een tafel. De tafel is 5 bij 3.', items:[tafel, ...mier(hk[0]), getal(0), getal(1)]},
 {tekst:'Eerst loopt hij 5.', items:[tafel, nieuw(0, [0, 1]), ...mier(hk[1]), getal(0), getal(1)]},
 {tekst:'Dan 3. Samen 8. Is hij rond?', items:[tafel, pad(0), nieuw(1, [0, 1]), ...mier(hk[2]), getal(0), getal(1), ...som([['a', '5 + 3 = 8']], 226, 24)]},
 {tekst:'Nee, hij is pas op de helft. Er komt nog een keer 5.', items:[tafel, pad(0), pad(1), nieuw(2, [0, 1]), ...mier(hk[3]), ...reeks(3).map(i => getal(i)), ...som([['a2', '8 + 5 = 13']], 226, 24)]},
 {tekst:'En nog een keer 3. Nu is hij weer terug.', items:[tafel, ...reeks(3).map(i => pad(i)), nieuw(3, [0, 1]), ...mier(hk[0]), ...reeks(4).map(i => getal(i)), ...som([['b', '5 + 3 + 5 + 3 = 16', NADRUK]], 226, 24)]},
 {tekst:'De omtrek is 16. Dat is 2 keer 8. Ken je de omtrek? Dan is de helft één lengte en één breedte.', items:[tafel, ...reeks(4).map(i => pad(i)), ...mier(hk[0]), ...reeks(4).map(i => getal(i)), ...som([['c', '16 : 2 = 8', NADRUK]], 226, 24)]}
], {stap:4000});

// ---- Matten in een gymzaal: rijen van 6 ----
const mat = (i, e = {}) => vak('m' + i, 34 + (i % 6) * 40, 122 - Math.floor(i / 6) * 40, 40, 40, {lijn:1.5, ...e}), vloer = vak('vloer', 34, 42, 240, 120, {kleur:0, wit:0, lijn:3}), zr = (id, y, t, e = {}) => t2(id, 336, y, t, e);
const matten = animatie('Een vloer van 6 bij 3 meter wordt volgelegd met matten van een vierkante meter.', [
 {tekst:'Een vloer is 6 meter bij 3 meter. Je legt matten van 1 bij 1 meter. Hoeveel matten zijn nodig?', items:[vloer, t2('b', 154, 188, '6 m'), t2('h', 18, 110, '3')]},
 {tekst:'6 + 3 = 9 matten? Leg ze maar neer: één rij onder en één rij opzij. De vloer is niet vol.', items:[vloer, ...reeks(6).map(i => mat(i, {fase:beurt(i, 8)})), ...[6, 12].map((i, k) => mat(i, {tint:2, fase:beurt(6 + k, 8)})), t2('b', 154, 188, '6 m'), t2('h', 18, 110, '3'), zr('x', 110, 'niet vol', {grootte:20})]},
 {tekst:'Leg hele rijen. Elke rij heeft 6 matten en er zijn 3 rijen.', items:[...reeks(18).map(i => mat(i, i > 5 ? {fase:beurt(Math.floor(i / 6) - 1, 2)} : {})), vloer, ...reeks(3).map(r => zr('r' + r, 150 - r * 40, '6')), t2('b', 154, 188, '6 m'), t2('h', 18, 110, '3')]},
 {tekst:'3 keer 6 is 18 matten. De oppervlakte is 18 m².', items:[...reeks(18).map(i => mat(i, {t:String(i + 1), letter:16})), vloer, ...som([['a', '6 × 3 = 18 m²', NADRUK]])]}
], {stap:4800});

// ---- Een boterham doorsnijden en de punt verschuiven ----
const u = 28, BX = 66, BY = 190, P = (a, b) => [BX + a * u, BY - b * u], bm = [t2('b6', BX + 3 * u, 216, '6'), t2('h4', BX - 18, BY - 2 * u + 8, '4')], z3 = (id, y, t, e = {}) => t2(id, 322, y, t, {grootte:20, ...e});
const boterham = animatie('Een boterham van 6 bij 4 wordt schuin doorgesneden. Daarna schuift de punt opzij.', [
 {tekst:'Een boterham van 6 bij 4. Dat is 24 vierkantjes brood.', items:[vorm('d1', [P(0, 0), P(6, 0), P(0, 4)]), vorm('d2', [P(6, 4), P(0, 4), P(6, 0)]), ...bm, z3('a', 130, '24')]},
 {tekst:'Snijd hem schuin door. Je hebt twee gelijke driehoeken: allebei de helft.', items:[vorm('d1', [P(0, 0), P(6, 0), P(0, 4)]), vorm('d2', [P(6.6, 4.4), P(.6, 4.4), P(6.6, .4)], {tint:2}), ...bm, z3('b', 130, '24 : 2 = 12')]},
 {tekst:'Eén driehoek is dus 6 × 4 : 2 = 12.', items:[vorm('d1', [P(0, 0), P(6, 0), P(0, 4)]), ...bm, z3('c', 106, '6 × 4 : 2'), z3('c2', 136, '= 12', NADRUK)]},
 {tekst:'Schuif de punt opzij, op dezelfde hoogte. Onderkant en hoogte blijven gelijk. De oppervlakte ook.', items:[vorm('d1', [P(0, 0), P(6, 0), P(4, 4)]), streep('sl', BX - 6, P(0, 4)[1], BX + 6 * u + 6, P(0, 4)[1], {zicht:.4}), {soort:'lijnstuk', id:'hl', x1:P(4, 0)[0], x2:P(4, 0)[0], y1:P(0, 4)[1], y2:BY}, t2('b6', BX + 3 * u, 216, '6'), t2('h42', P(4, 0)[0] + 14, BY - 40, '4'), z3('d', 130, 'nog steeds 12', NADRUK)]}
], {stap:5000});

// ---- Tuin van 6 bij 5 met een zwembad van 3 bij 2 ----
const c = 28, gras = (i, e = {}) => vak('g' + i, 40 + (i % 6) * c, 28 + Math.floor(i / 6) * c, c, c, {lijn:1.2, ...e}), bad = i => i % 6 > 1 && i % 6 < 5 && Math.floor(i / 6) > 1 && Math.floor(i / 6) < 4, zg = (id, y, t, e = {}) => t2(id, 302, y, t, e);
const zwembad = animatie('Een tuin van 6 bij 5 met gras. In het midden komt een zwembad van 3 bij 2.', [
 {tekst:'Een tuin is 6 bij 5 meter. In het gras ligt een zwembad van 3 bij 2. Hoeveel gras is er?', items:[...reeks(30).map(i => gras(i, bad(i) ? {tint:2} : {})), t2('b', 124, 192, '6'), t2('h', 24, 106, '5')]},
 {tekst:'Denk het zwembad even weg. Dan is alles gras: 6 × 5 = 30.', items:[...reeks(30).map(i => gras(i)), t2('b', 124, 192, '6'), t2('h', 24, 106, '5'), zg('a', 106, '6 × 5 = 30', V1)]},
 {tekst:'Graaf het zwembad eruit: 3 × 2 = 6.', items:[...reeks(30).map(i => gras(i, bad(i) ? {tint:2, fase:[0, .6]} : {})), zg('a', 90, '6 × 5 = 30', V1), zg('bad', 130, '3 × 2 = 6', V2)]},
 {tekst:'Er blijft 30 − 6 = 24 m² gras over. Tel de blauwe vakjes maar na.', items:[...reeks(30).map(i => gras(i, bad(i) ? {tint:2, kleur:.2} : {t:String(reeks(i + 1).filter(k => !bad(k)).length), letter:13})), zg('a', 90, '6 × 5 = 30', V1), zg('bad', 130, '3 × 2 = 6', V2), ...som([['s', '30 − 6 = 24 m²', NADRUK]])]}
], {stap:4800});

// ---- 24 tegels in rijen van 8 ----
const tg = (i, p, e = {}) => vak('t' + i, p[0], p[1], 24, 24, {lijn:1.5, ...e}), inrij = i => [70 + (i % 8) * 24, 150 - Math.floor(i / 8) * 24];
const tegels = animatie('Vierentwintig losse tegels worden in rijen van acht gelegd. Er komen drie rijen.', [
 {tekst:'Je hebt 24 tegels. Het pad wordt 8 tegels lang. Hoe breed wordt het?', items:[...reeks(24).map(i => tg(i, [30 + (i % 12) * 29, 50 + Math.floor(i / 12) * 40])), t2('a', 200, 164, '24 tegels')]},
 {tekst:'Leg eerst een rij van 8.', items:[...reeks(24).map(i => i < 8 ? tg(i, inrij(i), {fase:beurt(i, 8)}) : tg(i, [30 + (i % 12) * 29, 50 + Math.floor(i / 12) * 40 - 24], {kleur:.35})), t2('b', 166, 200, '8')]},
 {tekst:'Leg er rijen bovenop tot de tegels op zijn. Het worden 3 rijen.', items:[...reeks(24).map(i => tg(i, inrij(i), i > 7 ? {fase:beurt(Math.floor(i / 8) - 1, 2)} : {})), t2('b', 166, 200, '8'), t2('h', 50, 146, '3', {fase:[.8, 1]})]},
 {tekst:'24 : 8 = 3. Weet je de oppervlakte en één zijde? Deel dan. Controle: 8 × 3 = 24.', items:[...reeks(24).map(i => tg(i, inrij(i))), t2('b', 166, 200, '8'), t2('h', 50, 146, '3'), t2('s', 332, 122, '24 : 8 = 3', {grootte:20, nadruk:true})]}
], {stap:4600});

// ---- Een touw van 12 als rand van drie weitjes ----
const W = 30, wei = (b, h) => { const x = 130 - b * W / 2, y = 176 - h * W; return [...reeks(9).map(i => vak('w' + i, x + (i % b) * W, y + (h - 1 - Math.floor(i / b)) * W, W, W, {lijn:1, kleur:.4, rand:.5, ...(i < b * h ? {} : {zicht:0, x, y})})), ...[[x, y + h * W, x + b * W, y + h * W], [x + b * W, y + h * W, x + b * W, y], [x + b * W, y, x, y], [x, y, x, y + h * W]].map((q, i) => lijn('h' + i, ...q, {tint:2}))]; }, zw = (id, y, t, e = {}) => t2(id, 316, y, t, e);
const weitje = animatie('Een touw van 12 meter wordt om drie weitjes gelegd: 5 bij 1, 4 bij 2 en 3 bij 3.', [
 {tekst:'Je hebt 12 meter hek. Je maakt een weitje van 5 bij 1. Daarin past 5 m² gras.', items:[...wei(5, 1), zw('a', 100, 'rand 12', V2), zw('b', 142, 'gras 5')]},
 {tekst:'Zet hetzelfde hek om naar 4 bij 2. De rand is nog steeds 12. Maar er past nu 8 m² in.', items:[...wei(4, 2), zw('a', 100, 'rand 12', V2), zw('c', 142, 'gras 8')]},
 {tekst:'En nog eens: 3 bij 3. Nu is er 9 m² gras.', items:[...wei(3, 3), zw('a', 100, 'rand 12', V2), zw('d', 142, 'gras 9')]},
 {tekst:'Zelfde rand, steeds meer vlak. Omtrek en oppervlakte zijn dus twee verschillende dingen.', items:[...wei(3, 3), zw('a', 100, 'rand 12', V2), zw('d', 142, 'gras 9'), ...som([['s', '5 → 8 → 9', NADRUK]], 220)]}
], {stap:4800});

// ---- Een geit aan een touw ----
const GR = 80, gx = 110, gy = 106, g = d => [gx + GR * Math.cos(d * Math.PI / 180), gy - GR * Math.sin(d * Math.PI / 180)], paal = stip('paal', gx, gy, {straal:6}), geit = d => stip('geit', ...g(d), {straal:11, tint:3, t:'G', letter:14}), touw = (d, e = {}) => lijn('touw', gx, gy, ...g(d), {tint:2, ...e}), boog = (tot, e = {}) => ({soort:'cirkel', id:'boog', cx:gx, cy:gy, straal:GR, vul:false, toon:['boog'], boogVan:0, boogTot:tot, ...e});
const zt = (id, y, t, e = {}) => t2(id, 304, y, t, e);
const geitje = animatie('Een geit zit met een touw van 4 meter vast aan een paal. Ze loopt een rondje.', [
 {tekst:'Een geit zit aan een paal met een touw van 4 meter. Hoe ver kan ze komen?', items:[paal, touw(0), geit(0), t2('v', gx + 40, gy - 12, '4 m', {grootte:20})]},
 {tekst:'Loopt ze met een strak touw, dan maakt ze een cirkel. De paal is het middelpunt, het touw is de straal.', items:[{soort:'cirkel', id:'boog0', cx:gx, cy:gy, straal:GR, vul:false}, paal, touw(0), geit(0), t2('v', gx + 40, gy - 12, '4 m', {grootte:20}), zt('a', 86, 'middelpunt = paal', {grootte:18}), zt('b', 126, 'straal = touw', {grootte:18, vlak:2})]},
 {tekst:'Van de ene kant naar de andere is 2 keer het touw: 8 meter. Dat is de diameter.', items:[{soort:'cirkel', id:'boog0', cx:gx, cy:gy, straal:GR, vul:false}, lijn('dia', ...g(0), ...g(180), {begin:{x2:g(0)[0], zicht:1}}), paal, stip('geit', ...g(180), {straal:11, tint:3, t:'G', letter:14}), t2('v1', gx + 40, gy - 12, '4', {grootte:20}), t2('v2', gx - 40, gy - 12, '4', {grootte:20}), zt('c', 86, 'diameter', V1), zt('d', 126, '2 × 4 = 8 m', NADRUK)]},
 {tekst:'Loopt ze maar een stukje van de rand? Dat stukje heet een boog.', items:[{soort:'cirkel', id:'boog0', cx:gx, cy:gy, straal:GR, vul:false}, boog(70), paal, touw(70), geit(70), zt('e', 106, 'boog', {grootte:24, nadruk:true})]}
], {stap:5000});

// ---- Een pizza in een vierkante doos ----
const D = 160, PX = 30, PY = 32, doos = vak('doos', PX, PY, D, D, {kleur:0, wit:0, lijn:4}), pizza = (e = {}) => stip('pizza', PX + D / 2, PY + D / 2, {straal:D / 2, tint:2, kleur:.8, ...e}), zp = (id, y, t, e = {}) => t2(id, 298, y, t, {grootte:20, ...e});
const pizzadoos = animatie('Een ronde pizza met een diameter van 20 centimeter past precies in een vierkante doos.', [
 {tekst:'Een pizza van 20 cm breed past precies in een vierkante doos. De straal is 10 cm.', items:[pizza(), doos, lijn('d', PX, PY + D / 2, PX + D, PY + D / 2, {dik:4}), t2('d20', PX + D / 2, PY + D / 2 - 10, '20 cm')]},
 {tekst:'De rand van de doos is 4 diameters. De korst neemt de bocht en is korter: 3,14 diameters.', items:[pizza(), doos, ...[[PX, PY, PX + D, PY], [PX + D, PY, PX + D, PY + D], [PX + D, PY + D, PX, PY + D], [PX, PY + D, PX, PY]].map((q, i) => lijn('r' + i, ...q, {begin:{x2:q[0], y2:q[1], zicht:1}, fase:beurt(i, 4)})), zp('a', 80, 'doos: 4 × 20 = 80'), zp('b', 122, 'korst: π × 20 ≈ 63', NADRUK)]},
 {tekst:'Nu het vlak. In de doos passen 4 vierkanten van 10 bij 10: straal keer straal.', items:[pizza({kleur:.35}), doos, ...reeks(4).map(i => vak('q' + i, PX + (i % 2) * D / 2, PY + Math.floor(i / 2) * D / 2, D / 2, D / 2, {kleur:0, wit:0, lijn:2.5, t:'100', letter:22, fase:beurt(i, 4)})), zp('c', 100, 'doos: 4 × 100')]},
 {tekst:'De pizza vult de doos niet helemaal: geen 4, maar 3,14 van die vierkanten. Dat is ongeveer 314 cm².', items:[pizza(), doos, ...reeks(4).map(i => vak('q' + i, PX + (i % 2) * D / 2, PY + Math.floor(i / 2) * D / 2, D / 2, D / 2, {kleur:0, wit:0, lijn:1.5})), zp('d', 90, 'π × 10 × 10'), zp('e', 126, '≈ 314 cm²', NADRUK)]}
], {stap:5200});

export default {
 'rk-mier-op-rand':mierpad, 'rk-gymmatten':matten, 'rk-boterham':boterham, 'rk-zwembad':zwembad, 'rk-tegelpad':tegels, 'rk-weitje':weitje, 'rk-geit':geitje, 'rk-pizzadoos':pizzadoos
};
