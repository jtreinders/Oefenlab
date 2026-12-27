// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Inhoud en buitenoppervlak" en "Ruimtefiguren". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, doos, ovaal, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 222, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:.7, ...e});

// ---- Een doos vullen met suikerklontjes: 5 bij 3, 2 lagen ----
const k = 34, KX = 40, KY = 178, klont = (i, j, l, e = {}) => doos(`k${i}${j}${l}`, KX + i * k + j * k * .55, KY - j * k * .45 - l * k, k, k, k, {tint:l ? 2 : 1, ...e});
// Van achter naar voor en van onder naar boven tekenen.
const klontjes = (L, f = () => ({})) => reeks(L).flatMap(l => [2, 1, 0].flatMap(j => reeks(5).flatMap(i => klont(i, j, l, f(i, j, l))))), zk = (id, y, t, e = {}) => t2(id, 326, y, t, e);
const klont3 = animatie('Suikerklontjes in een doos: een rij van vijf, drie rijen, twee lagen.', [
 {tekst:'Je vult een doosje met suikerklontjes. Op de voorste rij passen er 5.', items:[...reeks(5).flatMap(i => klont(i, 0, 0)), zk('a', 166, '5')]},
 {tekst:'Achter elkaar passen 3 rijen. De bodem is vol: 5 × 3 = 15 klontjes. Dat is één laag.', items:[...klontjes(1, (i, j) => j ? {fase:beurt(j - 1, 2)} : {}), zk('b', 130, '1 laag'), ...som([['s', '5 × 3 = 15']])]},
 {tekst:'Er past nog een laag bovenop. Ook 15 klontjes.', items:[...klontjes(2, (i, j, l) => l ? {fase:beurt(2 - j, 3)} : {}), zk('c', 130, '2 lagen', V2), ...som([['s2', '15 + 15 = 30']])]},
 {tekst:'2 lagen van 15 is 30. Dat is 5 × 3 × 2: lengte × breedte × hoogte.', items:[...klontjes(2), zk('c', 130, '2 lagen', V2), ...som([['s3', '5 × 3 × 2 = 30', NADRUK]])]}
], {stap:4800});

// ---- Een kaas in plakken: doorsnede keer lengte ----
const plak = (i, uit, e = {}) => { const x = 26 + i * (20 + uit) , y = 176; return doos('p' + i, x, y, 20, 74, 84, {tint:i % 2 ? 2 : 1, ...e}); };
const brood = animatie('Een brood van tien centimeter lang wordt in tien sneetjes van een centimeter gesneden.', [
 {tekst:'Een klein brood is 10 cm lang. Hoe groot is de inhoud?', items:[...doos('heel', 26, 176, 200, 74, 84), t2('l', 126, 200, '10 cm', {grootte:20})]},
 {tekst:'Snijd er 1 sneetje af van 1 cm dik. Het snijvlak is 80 cm².', items:[...doos('heel', 60, 176, 180, 74, 84, {zicht:.35}), ...doos('p0', 14, 176, 20, 74, 84, {tint:2, vlak:{z:{kleur:1}}}), t2('a', 342, 96, '80 cm²', V2), t2('a2', 342, 130, '1 cm dik', {grootte:20})]},
 {tekst:'Dat sneetje is 80 × 1 = 80 cm³. Snijd de rest ook. Het zijn 10 sneetjes.', items:[...reeks(10).reverse().flatMap(i => plak(i, 8, {fase:beurt(i, 10), begin:{zicht:0}})), ...som([['b', '10 sneetjes van 80 cm³']], 222, 24)]},
 {tekst:'Samen 10 × 80 = 800 cm³. Zo werkt het bij elk lichaam dat overal dezelfde doorsnede heeft.', items:[...reeks(10).reverse().flatMap(i => plak(i, 0)), t2('d', 334, 110, '80 × 10', {grootte:20}), ...som([['c', '80 × 10 = 800 cm³', NADRUK]])]}
], {stap:4800});

// ---- Een cadeau van 3 bij 2 bij 1 inpakken ----
const c = 26, cx = 120, cy = 96, vel = [['v', 0, 2, 3, 1, 1, '3'], ['a', 0, -1, 3, 1, 1, '3'], ['o', 0, 0, 3, 2, 2, '6'], ['b', 0, 3, 3, 2, 2, '6'], ['l', -1, 0, 1, 2, 3, '2'], ['r', 3, 0, 1, 2, 3, '2']], stukje = (q, e = {}) => { const [id, x, y, b, h, tint, t] = q; return vak('u' + id, cx - 78 + x * c + 30, cy - 34 + y * c, b * c, h * c, {tint, kleur:.7, t, letter:18, ...e}); };
const zc = (id, y, t, e = {}) => t2(id, 300, y, t, {grootte:20, ...e});
const cadeau = animatie('Een doosje van 3 bij 2 bij 1 wordt opengevouwen tot zes rechthoeken.', [
 {tekst:'Je pakt een doosje van 3 bij 2 bij 1 in. Hoeveel papier heb je nodig?', items:[...doos('d', 110, 150, 3 * 40, 40, 80), t2('m3', 170, 176, '3'), t2('m1', 96, 138, '1'), t2('m2', 262, 146, '2')]},
 {tekst:'Vouw het doosje open. Je ziet 6 rechthoeken.', items:[...vel.map((q, i) => stukje(q, {t:'', fase:beurt(i, 6)})), zc('a', 100, '6 vlakken')]},
 {tekst:'Ze horen per twee bij elkaar. Elke kleur komt 2 keer voor: 3, 6 en 2 vakjes.', items:[...vel.map(q => stukje(q)), zc('b', 70, '2 × 3 = 6', V1), zc('b2', 104, '2 × 6 = 12', V2), zc('b3', 138, '2 × 2 = 4', {vlak:3})]},
 {tekst:'Tel op: 6 + 12 + 4 = 22. Plak je twee doosjes tegen elkaar, dan hoeft daar geen papier tussen.', items:[...vel.map(q => stukje(q)), zc('b', 70, '2 × 3 = 6', V1), zc('b2', 104, '2 × 6 = 12', V2), zc('b3', 138, '2 × 2 = 4', {vlak:3}), t2('s', 300, 184, 'samen 22', NADRUK)]}
], {stap:5000});

// ---- Kegel, bol en cilinder: 1, 2, 3 ----
const R = 42, BY = 146, plek = [70, 200, 330], keg = (e = {}) => [ovaal('kg', plek[0], BY, R, 9, {tint:2, kleur:.7, ...e}), vorm('kk', [[plek[0] - R, BY], [plek[0], BY - 2 * R], [plek[0] + R, BY]], {tint:2, ...e})], bol = (e = {}) => [ovaal('bo', plek[1], BY - R, R, R, {tint:3, kleur:.7, ...e})], cil = (e = {}) => [ovaal('cg', plek[2], BY, R, 9, {kleur:.6, ...e}), vorm('cc', [[plek[2] - R, BY], [plek[2] + R, BY], [plek[2] + R, BY - 2 * R], [plek[2] - R, BY - 2 * R]], {kleur:.6, ...e}), ovaal('cb', plek[2], BY - 2 * R, R, 9, {kleur:.35, ...e})];
const namen = ['kegel', 'bol', 'cilinder'].map((n, i) => t2('n' + i, plek[i], 180, n, {grootte:20})), emmers = (i, n, tint, e = {}) => reeks(n).map(j => vak(`e${i}-${j}`, plek[i] - n * 13 + j * 26 + 2, 192, 22, 20, {tint, lijn:1.5, ...(e.nieuw ? {fase:beurt(j, n)} : {})}));
const eentweedrie = animatie('Een kegel, een bol en een cilinder die even breed en even hoog zijn. Er gaat een, twee en drie keer zoveel water in.', [
 {tekst:'Een kegel, een bol en een cilinder. Ze zijn even breed en even hoog. Vul ze met water.', items:[...keg(), ...bol(), ...cil(), ...namen]},
 {tekst:'De kegel is vol met 1 emmertje. De cilinder heeft er 3 nodig. De kegel is dus een derde.', items:[...keg(), ...bol({zicht:.25}), ...cil(), ...namen, ...emmers(0, 1, 2, {nieuw:1}), ...emmers(2, 3, 1, {nieuw:1})]},
 {tekst:'De bol zit ertussenin: 2 emmertjes.', items:[...keg(), ...bol(), ...cil(), ...namen, ...emmers(0, 1, 2), ...emmers(1, 2, 3, {nieuw:1}), ...emmers(2, 3, 1)]},
 {tekst:'Onthoud 1, 2, 3. Ken je de cilinder, dan is de kegel daar 1/3 van en deze bol 2/3.', items:[...keg(), ...bol(), ...cil(), ...namen, ...emmers(0, 1, 2), ...emmers(1, 2, 3), ...emmers(2, 3, 1), t2('a', plek[0], 32, '1/3', V2), t2('b', plek[1], 32, '2/3', {vlak:3}), t2('c', plek[2], 32, '1', V1)]}
], {stap:4800});

// ---- Rolt het van een helling? ----
const helling = {soort:'veelhoek', id:'hel', punten:[[30, 60], [30, 176], [330, 176]], kleur:.12}, gr = vak('gr', 14, 176, 372, 3, {kleur:0, lijn:1.5}), op = v => [30 + 300 * v, 60 + 116 * v], ns = [.361, -.932], boven = (v, h) => { const [x, y] = op(v); return [x + ns[0] * h, y + ns[1] * h]; };
const balletje = (v, e = {}) => { const [x, y] = boven(v, 22); return [ovaal('bal', x, y, 22, 22, {tint:3, kleur:.8, ...e})]; };
const kist = (v, e = {}) => { const [x, y] = op(v), dx = .933 * 40, dy = .361 * 40, ux = .361 * 34, uy = -.933 * 34; return [vorm('kist', [[x, y], [x + dx, y + dy], [x + dx + ux, y + dy + uy], [x + ux, y + uy]], {tint:1, ...e})]; };
const blikkie = (e = {}) => [ovaal('bg', 300, 164, 30, 9, {tint:2, ...e}), vorm('bl', [[270, 164], [330, 164], [330, 104], [270, 104]], {tint:2, ...e}), ovaal('bt', 300, 104, 30, 9, {tint:2, kleur:.4, ...e})];
const blikrol = v => { const [x, y] = boven(v, 24); return [ovaal('br', x, y, 24, 24, {tint:2, kleur:.8}), ovaal('br2', x, y, 17, 17, {tint:2, kleur:.4})]; };
const rollen = animatie('Een doos glijdt niet weg van een helling, een bal rolt altijd en een blikje alleen op zijn kant.', [
 {tekst:'Voel met je hand langs een doos. Alles is plat. Hij staat stil op de helling.', items:[helling, gr, ...kist(.25), t2('a', 290, 60, 'doos: alleen plat', {grootte:20})]},
 {tekst:'Een bal heeft nergens iets plats. Hij rolt altijd weg.', items:[helling, gr, ...balletje(.9, {begin:{punten:balletje(.08)[0].punten, zicht:1}}), t2('b', 290, 60, 'bol: alleen gebogen', {grootte:20})]},
 {tekst:'Een blikje heeft allebei. Op zijn platte kant blijft het staan.', items:[...blikkie(), gr, t2('c', 150, 110, 'platte cirkel onder'), t2('c2', 150, 142, 'staat stil', {grootte:20})]},
 {tekst:'Leg je het op zijn gebogen kant, dan rolt het. 2 cirkels en 1 gebogen vlak: een cilinder.', items:[helling, gr, ...blikrol(.85).map(it => ({...it, begin:{punten:blikrol(.08).find(q => q.id === it.id).punten, zicht:1}})), t2('d', 290, 60, 'cilinder: plat en rond', {grootte:18})]}
], {stap:4600});

// ---- Klassenfoto: wie zie je? ----
const kind = (id, x, h, tint, e = {}) => [{soort:'stuk', id:id + 'l', x:x - 22, y:176 - h, b:44, h, kleur:1, tint, ...e}, {soort:'fiche', id:id + 'h', x, y:176 - h - 18, straal:18, kleur:.35, tint, ...e}, t2(id + 't', x, 176 - 14, String(h / 30), {grootte:20, ...e})];
const klassenfoto = animatie('Twee kinderen staan achter elkaar voor een foto. Van voren zie je alleen de hoogte van de langste.', [
 {tekst:'Voor de klassenfoto staan Bo en Sil naast elkaar. Bo is 2 blokken hoog, Sil 4.', items:[...kind('s', 240, 120, 2), ...kind('b', 130, 60, 1), t2('n1', 130, 202, 'Bo'), t2('n2', 240, 202, 'Sil')]},
 {tekst:'Bo gaat voor Sil staan. De fotograaf ziet Bo, en daarachter steekt Sil erboven uit.', items:[...kind('s', 200, 120, 2), ...kind('b', 200, 60, 1), t2('n3', 320, 110, 'Sil steekt', {grootte:20}), t2('n4', 320, 136, 'erbovenuit', {grootte:20})]},
 {tekst:'Hoe hoog is het op de foto? 4, zo hoog als Sil. Niet 2 + 4 = 6, want ze staan niet op elkaar.', items:[...kind('s', 200, 120, 2), ...kind('b', 200, 60, 1), {soort:'lijnstuk', id:'l', x1:120, x2:280, y1:56, y2:56}, t2('v4', 320, 124, 'hoogste: 4', NADRUK)]},
 {tekst:'En als Sil vooraan staat? Dan zie je Bo niet eens. Het aanzicht blijft 4 hoog.', items:[...kind('b', 200, 60, 1, {zicht:0}), ...kind('s', 200, 120, 2), {soort:'lijnstuk', id:'l', x1:120, x2:280, y1:56, y2:56}, t2('v4', 320, 124, 'hoogste: 4', NADRUK), t2('w', 80, 124, 'Bo is weg', {grootte:20})]}
], {stap:4800});

// ---- Een uitslag die mislukt: een blok van 2 bij 2 ----
const s = 66, O = [90, 160], P = ([x, y, z = 0]) => [O[0] + x * s + y * s * .5, O[1] - y * s * .42 - z * s], v = (id, p, e = {}) => vorm(id, p.map(P), {kleur:.5, ...e});
const vA = [[0, 0], [1, 0], [1, 1], [0, 1]], vB = [[1, 0], [2, 0], [2, 1], [1, 1]], vC = [[0, 1], [1, 1], [1, 2], [0, 2]], vD = [[1, 1], [2, 1], [2, 2], [1, 2]];
const wR = [[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0]], wA = [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], zD = [[1, 1, 0], [1, 1, 1], [1, 2, 1], [1, 2, 0]], wD = [[1, 1, 0], [1, 1, 1], [0, 1, 1], [0, 1, 0]], zv = (id, y, t, e = {}) => t2(id, 306, y, t, {grootte:20, ...e});
const mislukt = animatie('Vier vierkanten in een blok van twee bij twee. Bij het vouwen komen er twee op dezelfde plek.', [
 {tekst:'Hier zitten 4 vierkanten in een blok van 2 bij 2. Kan dit een stuk van een kubus worden?', items:[v('D', vD, {tint:2}), v('C', vC), v('A', vA, {kleur:.9}), v('B', vB), t2('a', 200, 200, 'oranje zit vast aan 2 vierkanten', {grootte:20})]},
 {tekst:'Vierkant A is de bodem. Klap het rechter vierkant omhoog. Het oranje gaat mee.', items:[v('C', vC), v('A', vA, {kleur:.9}), v('D', zD, {tint:2}), v('B', wR), zv('b', 70, 'rechterkant')]},
 {tekst:'Klap ook het achterste vierkant omhoog. Dat is de achterkant.', items:[v('C', wA), v('A', vA, {kleur:.9}), v('D', zD, {tint:2}), v('B', wR), zv('c', 70, 'achterkant')]},
 {tekst:'Waar moet oranje heen? Ook naar de achterkant. Maar die is al bezet. Dit wordt nooit een kubus.', items:[v('C', wA), v('A', vA, {kleur:.9}), v('D', wD, {tint:2, kleur:.8}), v('B', wR), zv('d', 70, 'dubbel!', {grootte:24, nadruk:true})]}
], {stap:5000});

export default {
 'rk-suikerklontjes':klont3, 'rk-sneetjes':brood, 'rk-cadeau':cadeau, 'rk-een-twee-drie':eentweedrie, 'rk-rolt-het':rollen, 'rk-klassenfoto':klassenfoto, 'rk-vouw-mislukt':mislukt
};
