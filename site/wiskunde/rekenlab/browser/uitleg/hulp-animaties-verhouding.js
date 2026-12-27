// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Verhoudingen", "Breuk van een hoeveelheid" en "Procentuele verandering". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, breuksom, stip, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28, ruimte) => somrij(d, {y, grootte, ...(ruimte && {ruimte})});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Siroop : water = 1 : 4, dus siroop is 1/5 van het glas ----
const glas = {soort:'vat', id:'glas', x:120, y:196, b:100, h:172, v:0}, laag = (i, extra = {}) => vak('l' + i, 71.5, 196 - (i + 1) * 32, 97, 32, {tint:i ? 1 : 2, lijn:1.5, ...extra});
const zij = (id, y, t, extra = {}) => tekst(id, 292, y, t, {grootte:22, ...extra});
const siroop = animatie('In een glas gaat eerst één laag siroop en daarna vier lagen water.', [
 {tekst:'Je maakt limonade: 1 deel siroop op 4 delen water. Is de siroop dan 1/4 van het glas?', items:[glas, zij('a', 80, 'siroop : water'), ...somrij([['x', '1', V2], ['d', ':'], ['y', '4', V1]], {x:292, y:124, grootte:32})]},
 {tekst:'Schenk 1 laag siroop in.', items:[glas, laag(0, {begin:{y:20, zicht:0}}), zij('a', 80, 'siroop : water'), ...somrij([['x', '1', V2], ['d', ':'], ['y', '4', V1]], {x:292, y:124, grootte:32})]},
 {tekst:'En 4 lagen water. Nu is het glas vol.', items:[glas, laag(0), ...reeks(4).map(i => laag(i + 1, {begin:{y:20, zicht:0}, fase:beurt(i, 4)})), zij('a', 80, 'siroop : water'), ...somrij([['x', '1', V2], ['d', ':'], ['y', '4', V1]], {x:292, y:124, grootte:32})]},
 {tekst:'Tel alle lagen. Het zijn er 5, want de siroop telt ook mee.', items:[glas, laag(0), ...reeks(4).map(i => laag(i + 1)), ...reeks(5).map(i => tekst('n' + i, 120, 196 - (i + .5) * 32 + 8, String(i + 1), {fase:beurt(i, 5)})), zij('b', 104, '5 lagen', {grootte:26})]},
 {tekst:'Siroop is 1 van de 5 lagen: 1/5 van het glas. Vergelijk je met het water, dan is het 1 : 4.', items:[glas, laag(0), ...reeks(4).map(i => laag(i + 1)), ...reeks(5).map(i => tekst('n' + i, 120, 196 - (i + .5) * 32 + 8, String(i + 1))), kader('k', 60, 160, 120, 38), ...breuksom([['v', 'siroop ='], ['br', ['1', '5'], {nadruk:'noemer'}]], {x:292, y:110, grootte:26})]}
], {stap:4600});

// ---- Een foto vergroten: keer blijft op elkaar lijken, plus niet ----
const F = 22, foto = (id, x, y, b, h, extra = {}) => [vak(id, x, y, b * F, h * F, {kleur:.25, lijn:2.5, ...extra}), stip(id + 'z', x + b * F * .75, y + h * F * .3, {straal:Math.min(b, h) * F * .13, tint:2, ...extra}), vak(id + 'g', x + b * F * .12, y + h * F * .45, b * F * .4, h * F * .4, {kleur:.8, lijn:1.5, ...extra})];
const maat = (id, x, y, b, h, extra) => [tekst(id + 'b', x + b * F / 2, y - 8, String(b), {grootte:20, ...extra}), tekst(id + 'h', x - 14, y + h * F / 2 + 7, String(h), {grootte:20, ...extra})];
const vergroten = animatie('Een foto van 3 bij 2 wordt twee keer zo groot. Daarna worden de zijden allebei 3 langer gemaakt.', [
 {tekst:'Een foto is 3 breed en 2 hoog. Je wilt hem groter maken.', items:[...foto('a', 40, 60, 3, 2), ...maat('a', 40, 60, 3, 2)]},
 {tekst:'Doe beide maten × 2: 6 bij 4. Het plaatje ziet er hetzelfde uit, alleen groter.', items:[...foto('a', 40, 60, 3, 2), ...maat('a', 40, 60, 3, 2), ...foto('b', 200, 60, 6, 4, {}).map(it => ({...it, begin:{x:it.soort === 'fiche' ? 89 : 40, zicht:0}})), ...maat('b', 200, 60, 6, 4), ...som([['s', '3 : 2'], ['i', '='], ['t', '6 : 4', NADRUK]])]},
 {tekst:'Nu doe je bij allebei + 3. Dat wordt 6 bij 5. Kijk wat er met het plaatje gebeurt.', items:[...foto('a', 40, 60, 3, 2), ...maat('a', 40, 60, 3, 2), ...foto('b', 200, 60, 6, 5), ...maat('c', 200, 60, 6, 5), ...som([['s2', '3 : 2 en 6 : 5']])]},
 {tekst:'Het is uitgerekt. De verhouding klopt niet meer. Bij verhoudingen doe je dus keer of delen, nooit plus.', items:[...foto('a', 40, 60, 3, 2), ...maat('a', 40, 60, 3, 2), ...foto('b', 200, 60, 6, 5), ...maat('c', 200, 60, 6, 5), {soort:'lijnstuk', id:'l', x1:200, x2:332, y1:148, y2:148}, tekst('x', 356, 160, '✗', {grootte:28}), ...som([['s3', '+ 3 rekt de foto uit']], 214, 24)]}
], {stap:5000});

// ---- Verhoudingstabel: 2 pizza's voor 5 mensen ----
const T = t => 14 + t * 128, tafel = (t, extra = {}) => [stip(`p${t}-0`, T(t) + 34, 62, {straal:22, tint:2, ...extra}), stip(`p${t}-1`, T(t) + 82, 62, {straal:22, tint:2, ...extra}), ...reeks(5).map(i => ({soort:'poppetje', id:`m${t}-${i}`, x:T(t) + 12 + i * 23, y:112, maat:.62, kleur:1, ...extra}))];
const pizza = animatie('Aan elke tafel zitten vijf mensen met twee pizza’s. Er komen drie tafels.', [
 {tekst:'Aan één tafel zitten 5 mensen. Zij krijgen 2 pizza’s.', items:[...tafel(0), kader('k0', T(0) - 4, 30, 122, 108), ...som([['a', '5 mensen', V1], ['b', '2 pizza’s', V2]], 184, 24, 1.1)]},
 {tekst:'Er komen 15 mensen. Dat zijn 3 tafels: × 3.', items:[...tafel(0), kader('k0', T(0) - 4, 30, 122, 108), ...[1, 2].flatMap(t => [...tafel(t, {fase:beurt(t - 1, 2)}).filter(it => it.id[0] === 'm'), kader('k' + t, T(t) - 4, 30, 122, 108, {fase:beurt(t - 1, 2)})]), ...som([['c', '5 × 3 = 15 mensen', V1]], 184, 24)]},
 {tekst:'Op elke tafel horen 2 pizza’s. Dus ook de pizza’s gaan × 3: dat zijn er 6.', items:[...reeks(3).flatMap(t => tafel(t)).map(it => it.id[0] === 'p' && it.id[1] !== '0' ? {...it, begin:{y:20, zicht:0}, fase:beurt(+it.id[1] - 1, 2)} : it), ...reeks(3).map(t => kader('k' + t, T(t) - 4, 30, 122, 108)), ...som([['d', '2 × 3 = 6 pizza’s', V2]], 184, 24)]},
 {tekst:'10 mensen erbij betekent niet 10 pizza’s erbij. Je telt tafels, geen losse mensen.', items:[...reeks(3).flatMap(t => tafel(t)), ...reeks(3).map(t => kader('k' + t, T(t) - 4, 30, 122, 108)), ...som([['e', '15 mensen', V1], ['f', '6 pizza’s', V2]], 184, 24, 1.1), tekst('u', 200, 222, 'allebei × 3', {grootte:22, nadruk:true})]}
], {stap:4800});

// ---- Terug naar 1: 4 flesjes kosten 6 euro ----
const fles = (i, x, extra = {}) => ({soort:'vat', id:'f' + i, x, y:112, b:30, h:52, nek:1, v:.85, ...extra}), munt = (i, x, y, t, extra = {}) => stip('c' + i, x, y, {straal:14, tint:2, t, letter:12, ...extra});
const flesjes = animatie('Vier flesjes kosten samen zes euro. Eerst wordt één flesje uitgerekend, daarna zeven.', [
 {tekst:'4 flesjes kosten 6 euro. Wat kosten 7 flesjes? Van 4 naar 7 is lastig.', items:[...reeks(4).map(i => fles(i, 50 + i * 46)), ...reeks(6).map(i => munt(i, 34 + i * 34, 146, '€ 1')), tekst('t', 306, 96, '4 flesjes', {grootte:22}), tekst('u', 306, 152, '6 euro', {grootte:22, vlak:2})]},
 {tekst:'Reken eerst terug naar 1 flesje. Verdeel de 6 euro over de 4 flesjes: elk 1,50.', items:[...reeks(4).map(i => fles(i, 50 + i * 46)), ...reeks(4).map(i => munt(i, 50 + i * 46, 146, '1,50', {straal:20, letter:14})), tekst('t2', 306, 122, '6 : 4 = 1,50', {grootte:24, nadruk:true})]},
 {tekst:'Nu weet je wat 1 flesje kost.', items:[...reeks(4).map(i => fles(i, 50 + i * 46, i ? {zicht:.2} : {})), ...reeks(4).map(i => munt(i, 50 + i * 46, 146, '1,50', {straal:20, letter:14, zicht:i ? .2 : 1})), kader('k', 24, 32, 52, 140), tekst('t3', 306, 122, '1 flesje: 1,50', {grootte:22})]},
 {tekst:'Vanaf 1 kun je naar elk aantal. 7 flesjes: 7 × 1,50 = 10,50 euro.', items:[...reeks(7).map(i => fles(i, 40 + i * 53, i > 3 ? {fase:beurt(i - 4, 3)} : {})), ...reeks(7).map(i => munt(i, 40 + i * 53, 146, '1,50', {straal:20, letter:14, ...(i > 3 ? {fase:beurt(i - 4, 3)} : {})})), tekst('t4', 200, 214, '7 × 1,50 = 10,50 euro', {grootte:26, nadruk:true})]}
], {stap:4600});

// ---- Niet evenredig: leeftijden ----
const J = 9, grond = 176, kind = (id, x, j, tint, extra = {}) => vak(id, x, grond - j * J, 44, j * J, {tint, t:String(j), letter:20, ...extra}), bodem = streep('gr', 20, grond, 380, grond);
const jaar = (x, t, id, extra) => tekst(id, x + 50, 200, t, {grootte:18, ...extra});
const leeftijd = animatie('Twee kinderen van 8 en 4 jaar. Zes jaar later zijn ze 14 en 10.', [
 {tekst:'Sam is 8 en Noor is 4. Sam is dus 2 keer zo oud als Noor.', items:[bodem, kind('s0', 40, 8, 1), kind('n0', 90, 4, 2), jaar(40, 'nu', 'j0'), tekst('t', 87, 60, '8 : 4 = 2', {grootte:22})]},
 {tekst:'Zes jaar later zijn ze allebei 6 jaar ouder: 14 en 10.', items:[bodem, kind('s0', 40, 8, 1), kind('n0', 90, 4, 2), jaar(40, 'nu', 'j0'), tekst('t', 87, 60, '8 : 4 = 2', {grootte:22}), kind('s1', 250, 14, 1, {begin:{y:grond - 8 * J, h:8 * J, zicht:0}}), kind('n1', 300, 10, 2, {begin:{y:grond - 4 * J, h:4 * J, zicht:0}}), jaar(250, 'over 6 jaar', 'j1')]},
 {tekst:'Is Sam nog steeds 2 keer zo oud? 14 : 10 = 1,4. Nee.', items:[bodem, kind('s0', 40, 8, 1), kind('n0', 90, 4, 2), jaar(40, 'nu', 'j0'), tekst('t', 87, 60, '8 : 4 = 2', {grootte:22}), kind('s1', 250, 14, 1), kind('n1', 300, 10, 2), jaar(250, 'over 6 jaar', 'j1'), tekst('t2', 297, 32, '14 : 10 = 1,4', {grootte:22, nadruk:true})]},
 {tekst:'Het verschil blijft 4, maar de deling verandert. Leeftijden zijn dus niet evenredig.', items:[bodem, kind('s0', 40, 8, 1), kind('n0', 90, 4, 2), jaar(40, 'nu', 'j0'), kind('s1', 250, 14, 1), kind('n1', 300, 10, 2), jaar(250, 'over 6 jaar', 'j1'), kader('v0', 86, grond - 8 * J, 52, 4 * J), kader('v1', 296, grond - 14 * J, 52, 4 * J), tekst('w0', 162, grond - 6 * J + 7, '+4', {grootte:20}), tekst('w1', 370, grond - 12 * J + 7, '+4', {grootte:20}), tekst('u', 200, 230, 'steeds + 4, niet steeds × 2', {grootte:20, nadruk:true})]}
], {stap:4800});

// ---- Verf mengen: 1 deel blauw, 3 delen wit, 12 potjes ----
const pot = (i, x, y, extra = {}) => vak('v' + i, x, y, 34, 36, {lijn:2, kleur:i % 4 ? 0 : 1, ...extra}), los = i => [22 + (i % 6) * 60, 40 + Math.floor(i / 6) * 60], setje = i => { const g = Math.floor(i / 4), n = i % 4; return [18 + g * 128 + (n % 2) * 44, 40 + Math.floor(n / 2) * 46]; };
const verf = animatie('Twaalf potjes verf in setjes van één blauw en drie wit.', [
 {tekst:'Je mengt lichtblauwe verf: 1 potje blauw op 3 potjes wit. Je hebt 12 potjes nodig.', items:[...reeks(12).map(i => pot(i, ...los(i), {kleur:0, t:'?', letter:20})), ...som([['a', '1 blauw', V1], ['b', '3 wit']])]},
 {tekst:'Eén setje is 1 + 3 = 4 potjes. Niet 12 delen door 3!', items:[...reeks(12).map(i => pot(i, ...(i < 4 ? setje(i) : los(i)), i < 4 ? {} : {kleur:0, t:'?', letter:20, zicht:.3, x:los(i)[0]})), kader('k0', 10, 32, 100, 98, {fase:[.6, 1]}), ...som([['c', '1 + 3 = 4 potjes']])].filter(it => !/^v([4-9]|1\d)$/.test(it.id))},
 {tekst:'In 12 potjes passen 12 : 4 = 3 setjes.', items:[...reeks(12).map(i => pot(i, ...setje(i), i > 3 ? {fase:beurt(Math.floor(i / 4) - 1, 2)} : {})), ...reeks(3).map(g => kader('k' + g, 10 + g * 128, 32, 100, 98, g ? {fase:beurt(g - 1, 2)} : {})), ...som([['d', '12 : 4 = 3 setjes', NADRUK]])]},
 {tekst:'Tel de potjes: 3 × 1 = 3 blauw en 3 × 3 = 9 wit. Samen 12.', items:[...reeks(12).map(i => pot(i, ...setje(i), {t:i % 4 ? String(i - Math.floor(i / 4)) : String(i / 4 + 1), letter:16})), ...reeks(3).map(g => kader('k' + g, 10 + g * 128, 32, 100, 98)), ...som([['e', '3 blauw', V1], ['p', '+'], ['f', '9 wit'], ['u', '= 12']])]}
], {stap:4800});

// ---- 1/3 van 18 kaarten: uitdelen op stapels ----
const kaart = (i, p, extra = {}) => vak('k' + i, p[0], p[1], 20, 28, {lijn:1.5, ...extra}), waaier = i => [20 + i * 20, 24], stapel = i => [58 + (i % 3) * 110 + (Math.floor(i / 3) % 3) * 24, 92 + Math.floor(i / 9) * 34];
const kaarten = animatie('Achttien kaarten worden om de beurt op drie stapels gelegd.', [
 {tekst:'Je hebt 18 kaarten. Je mag 1/3 hebben. Hoeveel zijn dat?', items:[...reeks(18).map(i => kaart(i, waaier(i))), ...breuksom([['a', ['1', '3']], ['b', 'van 18']], {y:196, grootte:28})]},
 {tekst:'De 3 onder de streep betekent: maak 3 gelijke stapels. Deel om de beurt uit.', items:[...reeks(18).map(i => kaart(i, stapel(i), {fase:beurt(i, 18)})), ...breuksom([['a', ['1', '3'], {nadruk:'noemer'}], ['b', 'van 18']], {y:196, grootte:28})]},
 {tekst:'Op elke stapel liggen 18 : 3 = 6 kaarten.', items:[...reeks(18).map(i => kaart(i, stapel(i))), ...reeks(3).map(s => tekst('n' + s, 92 + s * 110, 80, '6', {grootte:24, fase:beurt(s, 3)})), tekst('c', 200, 204, '18 : 3 = 6', {grootte:28})]},
 {tekst:'De 1 boven de streep betekent: neem 1 stapel. 1/3 van 18 is 6.', items:[...reeks(18).map(i => kaart(i, stapel(i), i % 3 ? {kleur:.2} : {})), kader('s', 50, 84, 84, 80), ...breuksom([['a2', ['1', '3'], {nadruk:'teller'}], ['b2', 'van 18 = 6', NADRUK]], {y:200, grootte:28})]}
]);

// ---- 5/6 van een reep van 24 blokjes ----
const blokje = (i, extra = {}) => { const k = Math.floor(i / 4); return vak('c' + i, 50 + k * 34, 32 + (i % 4) * 30, 34, 30, {lijn:1.5, ...extra}); };
const reep = animatie('Een reep van vierentwintig blokjes heeft zes stroken van vier. Vijf stroken worden gegeten.', [
 {tekst:'Een reep heeft 24 blokjes. Je eet 5/6 op. Hoeveel blokjes zijn dat?', items:[...reeks(24).map(i => blokje(i)), ...breuksom([['a', ['5', '6']], ['b', 'van 24']], {y:200, grootte:26})]},
 {tekst:'Breek de reep eerst in 6 gelijke stroken. Elke strook heeft 24 : 6 = 4 blokjes.', items:[...reeks(24).map(i => { const k = Math.floor(i / 4); return {...blokje(i), x:36 + k * 46, fase:beurt(k, 6)}; }), ...reeks(6).map(k => tekst('n' + k, 53 + k * 46, 174, '4', {grootte:22, fase:beurt(k, 6)})), ...breuksom([['a', ['5', '6'], {nadruk:'noemer'}], ['c', '24 : 6 = 4']], {y:208, grootte:24})]},
 {tekst:'Neem er 5: 5 × 4 = 20 blokjes.', items:[...reeks(24).map(i => { const k = Math.floor(i / 4); return {...blokje(i, k < 5 ? {tint:2} : {kleur:.25}), x:36 + k * 46, fase:beurt(k, 6)}; }), ...reeks(6).map(k => tekst('n' + k, 53 + k * 46, 174, '4', {grootte:22})), ...breuksom([['a', ['5', '6'], {nadruk:'teller'}], ['d', '5 × 4 = 20', NADRUK]], {y:208, grootte:24})]},
 {tekst:'Sneller kan ook: er blijft 1 strook over. 24 − 4 = 20. Dat klopt.', items:[...reeks(24).map(i => { const k = Math.floor(i / 4); return {...blokje(i, k < 5 ? {tint:2} : {kleur:.25}), x:36 + k * 46 + (k > 4 ? 26 : 0)}; }), tekst('t1', 145, 174, '20', {grootte:24, vlak:2}), tekst('t2', 309, 174, '4', {grootte:24, vlak:1}), ...som([['e', '24 − 4 = 20']], 218, 26)]}
], {stap:4600});

// ---- Van deel naar geheel: 2/3 van een film is 60 minuten ----
const FX = 30, FB = 340, film = (d, extra = {}) => vak('f' + d, FX + d * FB / 3, 84, FB / 3, 44, {letter:20, ...extra}), rand = vak('rand', FX, 84, FB, 44, {kleur:0, wit:0, lijn:3}), knop = (p, extra = {}) => stip('knop', FX + p * FB, 106, {straal:12, tint:2, ...extra});
const filmpje = animatie('Een voortgangsbalk van een film. Twee van de drie stukken zijn bekeken: samen 60 minuten.', [
 {tekst:'Je hebt 2/3 van een film gezien. Dat duurde 60 minuten. Hoelang duurt de hele film?', items:[film(0, {rand:0}), film(1, {rand:0}), rand, knop(2 / 3), tekst('a', FX + FB / 3, 70, '60 minuten', {grootte:22}), tekst('q', FX + FB * 5 / 6, 114, '?', {grootte:26})]},
 {tekst:'Die 60 minuten zijn 2 stukken. Eén stuk is 60 : 2 = 30 minuten.', items:[film(0, {t:'30'}), film(1, {t:'30'}), rand, knop(2 / 3), tekst('a', FX + FB / 3, 70, '60 minuten', {grootte:22}), tekst('q', FX + FB * 5 / 6, 114, '?', {grootte:26}), ...som([['b', '60 : 2 = 30']], 190)]},
 {tekst:'De hele film heeft 3 stukken. Kijk het laatste stuk erbij: ook 30 minuten.', items:[film(0, {t:'30'}), film(1, {t:'30'}), film(2, {t:'30', tint:2, begin:{b:0, zicht:1}}), rand, knop(1), ...som([['c', '3 × 30 = 90']], 190)]},
 {tekst:'De film duurt 90 minuten. Dat moet meer zijn dan 60, want je was nog niet klaar.', items:[film(0, {t:'30'}), film(1, {t:'30'}), film(2, {t:'30', tint:2}), rand, tekst('h', FX + FB / 2, 70, '90 minuten', {grootte:24, nadruk:true}), ...som([['d', '90 is meer dan 60']], 190, 24)]}
], {stap:4600});

// ---- Elastiek: 20 cm uitrekken tot 30 cm en terug ----
const ES = 11, el = (n, breed, y, extra = {}) => reeks(n).map(i => vak('e' + i, 36 + i * breed, y, breed, 26, {t:'10', letter:18, ...extra})), maatlat = [streep('ml', 36, 140, 36 + 30 * ES, 140), ...[0, 10, 20, 30].flatMap(v => [streep('mm' + v, 36 + v * ES, 134, 36 + v * ES, 146), tekst('mt' + v, 36 + v * ES, 166, String(v), {grootte:18, vet:false})])];
const elastiek = animatie('Een elastiek van 20 centimeter wordt uitgerekt tot 30 centimeter en springt weer terug.', [
 {tekst:'Een elastiek is 20 cm. Zie het als 2 stukken van 10.', items:[...maatlat, ...el(2, 10 * ES, 84), ...som([['a', '20 cm']], 212)]},
 {tekst:'Rek het uit tot 30 cm. Dat zijn 3 stukken van 10. Van 2 naar 3 stukken is × 3/2.', items:[...maatlat, ...el(3, 10 * ES, 84).map((it, i) => i < 2 ? it : {...it, tint:2, begin:{b:0, zicht:1}}), ...som([['b', '20 × 3/2 = 30']], 212)]},
 {tekst:'Laat het los. Je gaat van 3 stukken terug naar 2. Dat is × 2/3.', items:[...maatlat, ...el(2, 10 * ES, 84), vak('weg', 36 + 20 * ES, 84, 10 * ES, 26, {tint:2, zicht:.25}), ...som([['c', '30 × 2/3 = 20']], 212)]},
 {tekst:'Eerst × 3/2, terug × 2/3. De breuk staat op zijn kop.', items:[...maatlat, ...el(2, 10 * ES, 84), ...breuksom([['d', '×'], ['e', ['3', '2'], V1], ['f', 'en terug ×'], ['g', ['2', '3'], V2]], {y:46, grootte:22}), ...som([['h', '20 → 30 → 20', NADRUK]], 212)]}
], {stap:4600});

// ---- 20% korting op 50 euro: het prijskaartje ----
const tien = (i, extra = {}) => vak('t' + i, 24 + i * 35, 80, 35, 48, {t:'€ 5', letter:14, lijn:1.5, ...extra});
const korting = animatie('Een prijskaartje van 50 euro is verdeeld in tien stukken van 10 procent. Twee stukken worden eraf geknipt.', [
 {tekst:'Een trui kost 50 euro. Je krijgt 20% korting. Eén stukje van het kaartje is 10%.', items:[...reeks(10).map(i => tien(i)), tekst('p', 199, 62, '100% = 50 euro', {grootte:22}), tekst('q', 199, 160, '10% = 5 euro', {grootte:20})]},
 {tekst:'20% zijn 2 stukjes. Die knip je eraf.', items:[...reeks(10).map(i => tien(i, i > 7 ? {tint:2, y:104, fase:beurt(9 - i, 2)} : {})), streep('knip', 304, 66, 304, 140, {nadruk:1, groei:true, fase:[0, .4]}), tekst('p2', 164, 62, '100% − 20% = 80%', {grootte:22}), ...som([['a', '10 euro korting', V2]], 204, 24)]},
 {tekst:'Er blijft 80% over. Dat betaal je: 8 stukjes van 5 euro.', items:[...reeks(8).map(i => tien(i)), tekst('p3', 164, 62, '80%', {grootte:24}), ...som([['b', '8 × 5 = 40 euro', NADRUK]], 204)]},
 {tekst:'In één keer: 80% = 0,8. Dus 50 × 0,8 = 40 euro.', items:[...reeks(8).map(i => tien(i, {rand:.3})), vak('om', 24, 80, 280, 48, {kleur:0, wit:0, lijn:3}), tekst('p4', 164, 62, '80% = 0,8', {grootte:24}), ...som([['c', '50 × 0,8 = 40', NADRUK]], 204)]}
], {stap:4600});

// ---- Heen en terug: van 20 naar 30 cm en van 30 naar 20 cm ----
const pl = (id, x, n, f = () => ({}), extra = {}) => reeks(n).map(i => vak(id + i, x, 170 - (i + 1) * 40, 54, 40, {t:'10', letter:18, ...f(i), ...extra})), gr = streep('gr', 20, 170, 380, 170);
const heenterug = animatie('Een plant van 20 centimeter groeit naar 30. Een andere plant gaat van 30 naar 20. Steeds is het verschil 10.', [
 {tekst:'Een plant groeit van 20 naar 30 cm. Er komt 10 cm bij.', items:[gr, ...pl('a', 40, 2), ...pl('b', 114, 3, i => i > 1 ? {tint:2, fase:[.4, 1], begin:{y:90, h:0, zicht:1}} : {}), tekst('t1', 104, 196, '20 → 30', {grootte:20})]},
 {tekst:'Vergelijk met waar je begon: 20. De 10 is de helft daarvan. Dus + 50%.', items:[gr, ...pl('a', 40, 2, i => i ? {} : {tint:2}), ...pl('b', 114, 3, i => i > 1 ? {tint:2} : {}), tekst('t1', 104, 196, '20 → 30', {grootte:20}), tekst('u1', 104, 224, 'de helft: + 50%', {grootte:18, vlak:2})]},
 {tekst:'Nu knip je een plant van 30 terug naar 20 cm. Er gaat ook 10 cm af.', items:[gr, ...pl('a', 40, 2), ...pl('b', 114, 3, i => i > 1 ? {tint:2} : {}), tekst('t1', 104, 196, '20 → 30', {grootte:20}), tekst('u1', 104, 224, '+ 50%', {grootte:20, vlak:2}), ...pl('c', 236, 3, i => i > 1 ? {tint:2} : {}), ...pl('d', 310, 2), tekst('t2', 300, 196, '30 → 20', {grootte:20})]},
 {tekst:'Maar nu begon je bij 30. De 10 is maar een derde daarvan: ongeveer − 33%.', items:[gr, ...pl('a', 40, 2), ...pl('b', 114, 3, i => i > 1 ? {tint:2} : {}), tekst('t1', 104, 196, '20 → 30', {grootte:20}), tekst('u1', 104, 224, '+ 50%', {grootte:20, vlak:2}), ...pl('c', 236, 3, i => i > 1 ? {tint:2} : {}), kader('k', 230, 44, 66, 130), ...pl('d', 310, 2), tekst('t2', 300, 196, '30 → 20', {grootte:20}), tekst('u2', 300, 224, 'een derde: − 33%', {grootte:18, vlak:2})]}
], {stap:5000});

// ---- Terugrekenen: 25% erbij werd 75 euro ----
const blk = (i, extra = {}) => vak('q' + i, 34 + i * 66, 78, 66, 48, {t:'15', letter:20, tint:i > 3 ? 2 : 1, ...extra}), nieuw = tekst('nw', 199, 62, 'nieuw: 75 euro', {grootte:22});
const terugweg = animatie('Een prijs van 75 euro bestaat uit vijf blokken van 25 procent. Haal er één blok af.', [
 {tekst:'Iets is 25% duurder geworden en kost nu 75 euro. Wat kostte het eerst?', items:[vak('heel', 34, 78, 330, 48, {}), nieuw]},
 {tekst:'25% van 75 eraf halen klopt niet. Die 25% hoorde bij de oude prijs, en die ken je nog niet.', items:[vak('heel', 34, 78, 330, 48, {}), nieuw, tekst('x', 200, 172, '75 − 18,75 ✗', {grootte:26})]},
 {tekst:'De oude prijs was 4 blokken van 25%. Er kwam 1 blok bij. Nu zijn het er 5.', items:[...reeks(5).map(i => blk(i, {t:'25%', letter:18, fase:beurt(i, 5)})), nieuw, tekst('o', 166, 158, 'oud: 100%', {grootte:22, vlak:1}), tekst('b', 331, 158, 'erbij', {grootte:20, vlak:2})]},
 {tekst:'Eén blok is 75 : 5 = 15 euro. De oude prijs is 4 × 15 = 60 euro.', items:[...reeks(5).map(i => blk(i, i > 3 ? {y:92, zicht:.4} : {})), nieuw, tekst('o2', 166, 158, 'oud: 60 euro', {grootte:24, nadruk:true}), ...som([['s', '75 : 1,25 = 60']], 212)]}
], {stap:5000});

// ---- Procenten na elkaar: een sneeuwbal ----
const bal = (id, x, kg, extra = {}) => stip(id, x, 160 - 20 * Math.sqrt(kg), {straal:20 * Math.sqrt(kg), t:`${kg} kg`, letter:18, ...extra}), sneeuw = streep('gr', 14, 160, 386, 160);
const sneeuwbal = animatie('Een sneeuwbal van 4 kilo wordt twee keer 50 procent zwaarder: 6 kilo en daarna 9 kilo.', [
 {tekst:'Een sneeuwbal weegt 4 kilo. Je rolt hem en hij wordt 50% zwaarder.', items:[sneeuw, bal('b0', 60, 4)]},
 {tekst:'50% van 4 is 2. Hij weegt nu 6 kilo.', items:[sneeuw, bal('b0', 60, 4, {zicht:.35}), bal('b1', 180, 6, {begin:{x:60, straal:40, y:120, zicht:0}}), tekst('p1', 120, 190, '+ 2', {grootte:22, vlak:2})]},
 {tekst:'Je rolt nog een keer: weer 50% erbij. Maar nu is het 50% van 6. Dat is 3.', items:[sneeuw, bal('b0', 60, 4, {zicht:.35}), bal('b1', 180, 6, {zicht:.35}), bal('b2', 318, 9, {begin:{x:180, straal:49, y:111, zicht:0}}), tekst('p1', 120, 190, '+ 2', {grootte:22, vlak:2}), tekst('p2', 249, 190, '+ 3', {grootte:22, vlak:2})]},
 {tekst:'Hij weegt 9 kilo en geen 8. Twee keer 50% is niet 100%, want elke keer begin je met een zwaardere bal.', items:[sneeuw, bal('b0', 60, 4), bal('b1', 180, 6), bal('b2', 318, 9), ...som([['a', '4 × 1,5 × 1,5 = 9', NADRUK]], 206)]}
], {stap:5000});

// ---- Procentpunt en procent: van 1 naar 2 op de 100 ----
const mm = (i, extra = {}) => stip('h' + i, 24 + (i % 20) * 18.5, 40 + Math.floor(i / 20) * 24, {straal:7, kleur:0, ...extra}), honderd = n => reeks(100).map(i => mm(i, i < n ? {kleur:1, tint:i ? 2 : 1} : {}));
const punten = animatie('Honderd mensen. Eerst is er één gekleurd, daarna twee.', [
 {tekst:'In een dorp van 100 mensen heeft 1 iemand een robothond. Dat is 1%.', items:[...honderd(1), tekst('a', 200, 186, '1 van de 100 = 1%', {grootte:24})]},
 {tekst:'Een jaar later zijn het er 2. Dat is 2%.', items:[...honderd(2), tekst('b', 200, 186, '2 van de 100 = 2%', {grootte:24})]},
 {tekst:'Op alle mensen is dat maar 1 hokje verschil. Er is 1 procentpunt bij gekomen.', items:[...honderd(2), kader('k', 12, 26, 364, 122), tekst('c', 200, 186, '2% − 1% = 1 procentpunt', {grootte:24, nadruk:true})]},
 {tekst:'Kijk je alleen naar de robothonden? Die zijn verdubbeld: 100% meer. Allebei is waar.', items:[...honderd(2).map(it => it.kleur ? it : {...it, zicht:.25}), kader('k', 13, 28, 41, 24), tekst('d', 200, 186, 'van 1 naar 2 = 100% meer', {grootte:24, nadruk:true})]}
], {stap:4800});

export default {
 'rk-siroop':siroop, 'rk-foto-vergroten':vergroten, 'rk-pizzatafels':pizza, 'rk-flesjes':flesjes, 'rk-leeftijd':leeftijd, 'rk-verfpotjes':verf, 'rk-kaarten-delen':kaarten, 'rk-reep-stroken':reep, 'rk-film':filmpje, 'rk-elastiek':elastiek,
 'rk-prijskaartje':korting, 'rk-heen-en-terug':heenterug, 'rk-oude-prijs':terugweg, 'rk-sneeuwbal':sneeuwbal, 'rk-robothond':punten
};
