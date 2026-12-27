// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Snelheid en prijs", "Geld en budget" en "Schaal". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const lijn = (id, x1, y1, x2, y2, extra = {}) => ({soort:'lijn', id, x1, y1, x2, y2, ...extra});

// ---- 80 km per uur, een kwartier: steeds halveren ----
const klok = d => [{soort:'taartpunt', id:'wijzer', cx:86, cy:98, straal:64, van:0, tot:360 * d, kleur:1, tint:2}, {soort:'cirkel', id:'klok', cx:86, cy:98, straal:64, vul:false}, ...reeks(12).map(i => { const g = i * Math.PI / 6; return streep('u' + i, 86 + 56 * Math.sin(g), 98 - 56 * Math.cos(g), 86 + 64 * Math.sin(g), 98 - 64 * Math.cos(g)); })];
const auto = km => [vak('weg', 180, 108, 200, 12, {kleur:.2, lijn:1.5}), vak('rijd', 180, 108, 200 * km / 80, 12, {lijn:1.5}), vak('car', 180 + 200 * km / 80 - 26, 84, 30, 14, {lijn:2}), vak('dak', 180 + 200 * km / 80 - 20, 74, 17, 11, {lijn:2}), stip('w1', 180 + 200 * km / 80 - 19, 100, {straal:5}), stip('w2', 180 + 200 * km / 80 - 3, 100, {straal:5})];
const halveren = animatie('Een klok en een auto. In een uur rijdt de auto 80 kilometer, in een half uur 40 en in een kwartier 20.', [
 {tekst:'Een auto rijdt 80 km per uur. Dat betekent: in een heel uur 80 kilometer.', items:[...klok(1), ...auto(80), tekst('t1', 280, 156, '80 km', {grootte:26}), ...som([['a', '1 uur', V2], ['b', '80 km', V1]], 214, 28, 1)]},
 {tekst:'Hoe ver kom je in een half uur? De helft van de tijd, dus de helft van de weg: 40 km.', items:[...klok(.5), ...auto(40), tekst('t2', 280, 156, '40 km', {grootte:26}), ...som([['c', '1/2 uur', V2], ['d', '40 km', V1]], 214, 28, 1)]},
 {tekst:'Een kwartier is weer de helft. Dan ben je 20 km ver.', items:[...klok(.25), ...auto(20), tekst('t3', 280, 156, '20 km', {grootte:26}), ...som([['e', '1/4 uur', V2], ['f', '20 km', V1]], 214, 28, 1)]},
 {tekst:'15 minuten is dus 1/4 uur. En 1/4 van 80 is 20. Je rekent met uren, niet met 15.', items:[...klok(.25), ...auto(20), tekst('t4', 280, 156, '15 minuten', {grootte:22}), ...som([['g', '80 × 1/4 = 20 km', NADRUK]])]}
], {stap:4800});

// ---- Kaas van 12 euro per kilo, 250 gram ----
const punt = (i, uit = 0, extra = {}) => ({soort:'taartpunt', id:'k' + i, cx:104, cy:104, straal:72, van:i * 90, tot:(i + 1) * 90, uit, kleur:1, ...extra}), zij = (id, y, t, extra = {}) => tekst(id, 294, y, t, {grootte:24, ...extra});
const kaas = animatie('Een kaas van 1 kilo wordt in vier stukken van 250 gram gesneden.', [
 {tekst:'Kaas kost 12 euro per kilo. Dit is een hele kilo.', items:[...reeks(4).map(i => punt(i, 0, {rand:0})), {soort:'cirkel', id:'om', cx:104, cy:104, straal:72, vul:false}, zij('a', 90, '1000 gram'), zij('b', 130, '€ 12')]},
 {tekst:'Je wilt 250 gram. Doe je 250 × 12, dan betaal je 3000 euro. Dat kan niet kloppen!', items:[...reeks(4).map(i => punt(i, 0, {rand:0})), {soort:'cirkel', id:'om', cx:104, cy:104, straal:72, vul:false}, zij('c', 90, '250 × 12 = 3000'), zij('d', 134, '✗', {grootte:32})]},
 {tekst:'Snijd de kilo in stukken van 250 gram. Dat zijn er 4, want 4 × 250 = 1000.', items:[...reeks(4).map(i => punt(i, 7, {fase:beurt(i, 4)})), ...reeks(4).map(i => tekst('g' + i, 104 + [38, 38, -38, -38][i], 104 + [-30, 44, 44, -30][i], '250', {grootte:18, fase:beurt(i, 4)})), zij('e', 110, '1000 : 250 = 4')]},
 {tekst:'Eén stuk is 1/4 kilo. Dat kost 12 : 4 = 3 euro. En 0,25 × 12 is ook 3.', items:[...reeks(4).map(i => punt(i, i ? 7 : 20, i ? {kleur:.2} : {tint:2})), zij('f', 80, '250 g = 0,25 kg'), zij('h', 124, '0,25 × 12 = € 3', NADRUK)]}
], {stap:4800});

// ---- Klein en groot flesje shampoo: gelijk maken ----
const fles = (id, x, b, h, extra = {}) => ({soort:'vat', id, x, y:140, b, h, nek:1, v:.9, ...extra});
const evenveel = animatie('Een kleine fles van een halve liter en een grote van anderhalve liter. Er komen kleine flessen bij tot er evenveel in zit.', [
 {tekst:'Een kleine fles kost 2 euro. Een grote fles kost 5 euro. Is klein goedkoper?', items:[fles('a0', 60, 40, 56), fles('g', 310, 64, 100, {tint:2}), tekst('p', 60, 168, '€ 2', {grootte:22}), tekst('q', 310, 168, '€ 5', {grootte:22})]},
 {tekst:'Kijk wat erin zit: een halve liter en anderhalve liter. Zo kun je de prijzen niet vergelijken.', items:[fles('a0', 60, 40, 56), fles('g', 310, 64, 100, {tint:2}), tekst('p2', 60, 168, '0,5 liter', {grootte:20}), tekst('q2', 310, 168, '1,5 liter', {grootte:20})]},
 {tekst:'Maak het gelijk. Zet 3 kleine flessen neer: ook 1,5 liter.', items:[...reeks(3).map(i => fles('a' + i, 60 + i * 60, 40, 56, i ? {fase:beurt(i - 1, 2)} : {})), fles('g', 310, 64, 100, {tint:2}), tekst('p3', 120, 168, '1,5 liter', {grootte:20}), tekst('q2', 310, 168, '1,5 liter', {grootte:20})]},
 {tekst:'3 kleine flessen kosten 6 euro. De grote kost 5 euro. Groot is hier goedkoper.', items:[...reeks(3).map(i => fles('a' + i, 60 + i * 60, 40, 56)), fles('g', 310, 64, 100, {tint:2}), kader('k', 268, 22, 84, 154), tekst('p4', 120, 168, '3 × 2 = € 6', {grootte:22}), tekst('q3', 310, 168, '€ 5', {grootte:22}), ...som([['s', '5 euro is minder dan 6 euro', NADRUK]], 214, 22)]}
], {stap:4800});

// ---- Wisselkoers met muntjes op een festival: 1 munt = 3 euro ----
const euro = (i, x, y, extra = {}) => stip('e' + i, x, y, {straal:13, t:'€ 1', letter:12, ...extra}), munt = (i, x, extra = {}) => stip('m' + i, x, 146, {straal:22, tint:2, t:'1', letter:20, ...extra}), kol = g => 60 + g * 70, plek = i => [kol(Math.floor(i / 3)), 34 + (i % 3) * 30];
const festival = animatie('Festivalmuntjes van drie euro per stuk. Vier muntjes kosten twaalf euro. Terug wordt twaalf euro in groepjes van drie gelegd.', [
 {tekst:'Op een festival kost 1 muntje 3 euro. Hoeveel betaal je voor 4 muntjes?', items:[...reeks(4).map(g => munt(g, kol(g))), tekst('v', 340, 154, '4 muntjes', {grootte:18})]},
 {tekst:'Bij elk muntje horen 3 euro. Van muntjes naar euro doe je × 3: 12 euro.', items:[...reeks(4).map(g => munt(g, kol(g))), ...reeks(12).map(i => euro(i, ...plek(i), {fase:beurt(Math.floor(i / 3), 4)})), ...som([['a', '4 × 3 = 12 euro', V1]])]},
 {tekst:'Nu andersom. Je hebt 12 euro. Hoeveel muntjes krijg je?', items:[...reeks(12).map(i => euro(i, 34 + i * 30, 80)), ...som([['b', '12 euro', V1], ['c', '= ? muntjes']])]},
 {tekst:'Maak groepjes van 3 euro. Elk groepje is 1 muntje. Terug doe je dus : 3.', items:[...reeks(12).map(i => euro(i, ...plek(i), {fase:[0, .5]})), ...reeks(4).map(g => kader('k' + g, kol(g) - 22, 14, 44, 100, {fase:beurt(g, 4, .4, .7)})), ...reeks(4).map(g => munt(g, kol(g), {fase:beurt(g, 4, .6, 1)})), ...som([['d', '12 : 3 = 4 muntjes', V2]])]}
], {stap:4800});

// ---- Wisselgeld: de kassa telt door van 6,80 tot 10 ----
const trap = [[6.8, '6,80'], [7, '7,00'], [8, '8,00'], [9, '9,00'], [10, '10,00']], TX = i => 50 + i * 75, muntje = (i, t, s, extra = {}) => stip('m' + i, TX(i) - 37, 66, {straal:s, tint:2, t, letter:15, ...extra}), tree = (i, extra = {}) => vak('t' + i, TX(i) - 32, 120, 64, 34, {kleur:.25, t:trap[i][1], letter:18, ...extra});
const kassa = animatie('De kassa legt munten neer en telt door: van 6,80 naar 7, 8, 9 en 10 euro.', [
 {tekst:'Je koopt iets van 6,80 en geeft een briefje van 10. De kassa trekt niets af, maar telt door.', items:[tree(0, {kleur:1}), ...[1, 2, 3].map(i => tree(i, {kleur:0, t:'', zicht:.3})), tree(4)]},
 {tekst:'Leg eerst 20 cent neer. Dan ben je bij 7 euro.', items:[tree(0, {kleur:1}), tree(1, {kleur:1}), ...[2, 3].map(i => tree(i, {kleur:0, t:'', zicht:.3})), tree(4), muntje(1, '0,20', 20, {begin:{y:10, zicht:0}})]},
 {tekst:'Daarna euro’s: 8, 9, 10. Je hebt er 3 neergelegd.', items:[...reeks(5).map(i => tree(i, {kleur:1, ...(i > 1 ? {fase:beurt(i - 2, 3)} : {})})), muntje(1, '0,20', 20), ...[2, 3, 4].map(i => muntje(i, '€ 1', 24, {begin:{y:10, zicht:0}, fase:beurt(i - 2, 3)}))]},
 {tekst:'Wat er ligt, is het wisselgeld: 0,20 + 3,00 = 3,20 euro.', items:[...reeks(5).map(i => tree(i, {kleur:.25})), muntje(1, '0,20', 20), ...[2, 3, 4].map(i => muntje(i, '€ 1', 24)), kader('k', 58, 36, 280, 60), ...som([['a', '0,20 + 3,00 = 3,20', NADRUK]], 204)]}
], {stap:4600});

// ---- Budget als een ton water ----
const ton = (v, extra = {}) => ({soort:'vat', id:'ton', x:120, y:196, b:130, h:176, v:v / 40, ...extra}), peil = v => 196 - 176 * v / 40, stand = (v, t) => tekst('st' + v, 120, peil(v) + 28, t, {grootte:24}), merk = [streep('mk', 44, peil(25), 196, peil(25), {nadruk:1}), tekst('mt', 204, peil(25) + 6, 'spel: € 25', {grootte:18, anker:'start'})];
const watertom = animatie('Geld als water in een ton. Er komt zakgeld bij en er gaat geld uit. Aan het eind staat het water onder de streep van 25 euro.', [
 {tekst:'Zie je geld als water in een ton. Je hebt 20 euro.', items:[ton(20), stand(20, '€ 20'), tekst('a', 290, 178, 'begin', {grootte:22})]},
 {tekst:'Je krijgt 10 euro zakgeld. Het water stijgt naar 30.', items:[ton(30), stand(30, '€ 30'), {soort:'pijl', id:'in', x1:250, x2:200, y1:40, y2:64}, tekst('b', 296, 40, '+ 10', {grootte:26, vlak:1})]},
 {tekst:'Je geeft 12 euro uit. Het water zakt naar 18.', items:[ton(18), stand(18, '€ 18'), {soort:'pijl', id:'uit', x1:200, x2:250, y1:150, y2:176}, tekst('c', 290, 182, '− 12', {grootte:26, vlak:2})]},
 {tekst:'Je wilt een spel van 25 euro. Het water haalt de streep niet. Je komt 7 euro tekort.', items:[ton(18), stand(18, '€ 18'), ...merk, kader('k', 48, peil(25), 144, peil(18) - peil(25)), tekst('d', 204, peil(20) + 10, '7 euro tekort', {grootte:22, anker:'start', nadruk:true})]}
], {stap:4600});

// ---- Speelgoedauto op schaal 1 : 50 ----
const mini = (i, x, y, s = 1, extra = {}) => [vak('a' + i, x, y, 30 * s, 9 * s, {lijn:1.2, ...extra}), vak('b' + i, x + 7 * s, y - 7 * s, 15 * s, 7 * s, {lijn:1.2, ...extra}), ...[7, 23].map((q, w) => stip(`w${w}-${i}`, x + q * s, y + 9 * s, {straal:3.2 * s, kleur:0, ...(extra.fase ? {fase:extra.fase} : {})}))];
const speelgoed = animatie('Een speelgoedauto van 8 centimeter. Vijftig van die auto’s achter elkaar zijn even lang als de echte auto.', [
 {tekst:'Deze speelgoedauto is 8 cm. De schaal is 1 : 50.', items:[...mini('x', 125, 90, 5), tekst('a', 200, 182, '8 cm', {grootte:24})]},
 {tekst:'1 : 50 betekent: de echte auto is 50 keer zo lang. Hier staan er 50.', items:[...reeks(50).flatMap(i => mini(i, 22 + (i % 10) * 36, 28 + Math.floor(i / 10) * 28, 1, {fase:beurt(Math.floor(i / 10), 5)})), ...som([['b', '10 + 10 + 10 + 10 + 10 = 50']], 196, 22)]},
 {tekst:'Eén rij van 10 autootjes is 80 cm. Vijf rijen achter elkaar: 5 × 80 = 400 cm.', items:[...reeks(50).flatMap(i => mini(i, 22 + (i % 10) * 28, 28 + Math.floor(i / 10) * 28, .85)), ...reeks(5).map(i => tekst('r' + i, 306, 38 + i * 28, '80 cm', {grootte:18, anker:'start', fase:beurt(i, 5)})), ...som([['c', '50 × 8 = 400 cm']], 196, 26)]},
 {tekst:'400 cm is 4 meter. Dat past bij een echte auto. 400 meter zou niet kunnen.', items:[...mini('x', 80, 82, 8, {tint:2}), tekst('d', 200, 216, '400 cm = 4 meter', {grootte:26, nadruk:true})]}
], {stap:5000});

// ---- Driehoek inzoomen: elke zijde past er twee keer op ----
const u = 11, A = [34, 150], Z = (o, f) => [[o[0], o[1]], [o[0] + 8 * u * f / 1.6, o[1]], [o[0], o[1] - 6 * u * f / 1.6]], kl = Z(A, 1.6), G0 = [180, 176], gr = Z(G0, 3.2), driehoek = (id, p) => ({soort:'veelhoek', id, punten:p}), half = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const zijden = [['l', 0, 1, 1, '4', 0, 24], ['s', 1, 2, 2, '5', 14, -8], ['h', 2, 0, 3, '3', -14, 6]];
const kleinset = zijden.flatMap(([id, a, b, tint, t, dx, dy]) => { const m = half(kl[a], kl[b]); return [lijn('k' + id, ...kl[a], ...kl[b], {tint, dik:6}), tekst('n' + id, m[0] + dx, m[1] + dy, t, {grootte:20})]; });
const zoom = (tot, nieuw) => zijden.slice(0, tot).flatMap(([id, a, b, tint, t, dx, dy], i) => { const m = half(gr[a], gr[b]), e = nieuw && i === tot - 1; return [lijn('g1' + id, ...gr[a], ...m, {tint, dik:7, ...(e ? {begin:{x1:kl[a][0], y1:kl[a][1], x2:kl[b][0], y2:kl[b][1], zicht:1}, fase:[0, .5]} : {})}), lijn('g2' + id, ...m, ...gr[b], {tint, dik:7, ...(e ? {begin:{x1:kl[a][0], y1:kl[a][1], x2:kl[b][0], y2:kl[b][1], zicht:0}, fase:[.4, .9]} : {})}), stip('d' + id, ...m, {straal:5, kleur:0}), tekst('m' + id, m[0] + dx * 1.3, m[1] + dy, String(2 * t), {grootte:22, ...(e ? {fase:[.8, 1]} : {})})]; });
const inzoomen = animatie('Een driehoek met zijden 3, 4 en 5 wordt twee keer zo groot. Elke zijde past er twee keer op.', [
 {tekst:'Je zoomt in op een driehoek. De zijden zijn 3, 4 en 5. Rechts zie je hem groter.', items:[driehoek('a', kl), driehoek('b', gr), ...kleinset]},
 {tekst:'De blauwe zijde past er precies 2 keer op. 4 wordt 8. De factor is 2.', items:[driehoek('a', kl), driehoek('b', gr), ...kleinset, ...zoom(1, true)]},
 {tekst:'De schuine zijde ook: 5 wordt 10.', items:[driehoek('a', kl), driehoek('b', gr), ...kleinset, ...zoom(2, true)]},
 {tekst:'En de staande zijde: 3 wordt 6. Eén factor geldt voor alle zijden die bij elkaar horen.', items:[driehoek('a', kl), driehoek('b', gr), ...kleinset, ...zoom(3, true), ...som([['s', 'elke zijde × 2', NADRUK]], 230, 24)]}
], {stap:4800});

// ---- Tegels leggen: factor 4 ----
const tegel = (i, j, extra = {}) => vak(`t${i}-${j}`, 200 + i * 40, 28 + j * 40, 40, 40, {lijn:1.5, ...extra}), eentje = [vak('een', 60, 108, 40, 40, {lijn:2}), tekst('et', 80, 172, '1 tegel', {grootte:18})];
const tegels = animatie('Een vierkant van 1 tegel krijgt zijden die vier keer zo lang zijn. Dan passen er 16 tegels in.', [
 {tekst:'Eén tegel. Maak alle zijden 4 keer zo lang. Hoeveel tegels passen erin?', items:[...eentje, vak('om', 200, 28, 160, 160, {kleur:0, lijn:3})]},
 {tekst:'Op de onderste rij passen 4 tegels. Maar het vierkant is nog niet vol.', items:[...eentje, vak('om', 200, 28, 160, 160, {kleur:0, lijn:3}), ...reeks(4).map(i => tegel(i, 3, {fase:beurt(i, 4)})), tekst('a', 280, 212, '4', {grootte:22})]},
 {tekst:'Er komen 4 rijen, want de hoogte is ook 4 keer zo groot.', items:[...eentje, vak('om', 200, 28, 160, 160, {kleur:0, lijn:3}), ...[3, 2, 1, 0].flatMap(j => reeks(4).map(i => tegel(i, j, j < 3 ? {fase:beurt(2 - j, 3)} : {}))), tekst('a', 280, 212, '4', {grootte:22}), tekst('b', 182, 116, '4', {grootte:22})]},
 {tekst:'Samen 4 × 4 = 16 tegels. Zou je ook 4 lagen stapelen? Dan heb je 4 × 4 × 4 = 64 blokken.', items:[...eentje, ...[3, 2, 1, 0].flatMap(j => reeks(4).map(i => tegel(i, j, {t:String((3 - j) * 4 + i + 1), letter:15}))), vak('om', 200, 28, 160, 160, {kleur:0, wit:0, lijn:3}), ...som([['s', '4 × 4 = 16', NADRUK]], 222)]}
], {stap:4800});

// ---- Een bal in een kader: uitrekken geeft een ei ----
const ei = (cx, cy, rx, ry) => ({soort:'veelhoek', id:'bal', punten:reeks(48).map(i => [cx + rx * Math.cos(i * Math.PI / 24), cy + ry * Math.sin(i * Math.PI / 24)])}), raam = (x, y, b, h) => [vak('raam', x, y, b, h, {kleur:0, wit:0, lijn:3}), ei(x + b / 2, y + h / 2, b * .4, h * .4)], mt = (x, y, b, h, tb, th) => [tekst('b' + tb, x + b / 2, y - 9, tb, {grootte:20}), tekst('h' + th, x - 16, y + h / 2 + 7, th, {grootte:20})];
const bal = animatie('Een foto van een bal. Alleen breder maken geeft een ei, breder en hoger geeft weer een bal.', [
 {tekst:'Een foto van een bal: 4 bij 4.', items:[...raam(150, 60, 88, 88), ...mt(150, 60, 88, 88, '4', '4')]},
 {tekst:'Je trekt alleen aan de zijkant: 8 bij 4. De bal wordt een ei.', items:[...raam(110, 60, 176, 88), ...mt(110, 60, 176, 88, '8', '4'), ...som([['a', 'breed × 2'], ['b', 'hoog × 1']], 206, 22)]},
 {tekst:'Trek nu ook de hoogte 2 keer zo groot: 8 bij 8. Het is weer een bal.', items:[...raam(110, 32, 176, 176), ...mt(110, 32, 176, 176, '8', '8'), tekst('c', 344, 112, 'breed × 2', {grootte:18}), tekst('d', 344, 140, 'hoog × 2', {grootte:18})]},
 {tekst:'Aan het hoekje van een foto trekken verandert breedte en hoogte samen. Daarom blijft de vorm goed.', items:[...raam(110, 32, 176, 176), ...mt(110, 32, 176, 176, '8', '8'), stip('hoek', 286, 208, {tint:2, straal:9}), {soort:'pijl', id:'p', x1:300, x2:340, y1:196, y2:222}, tekst('c2', 344, 120, 'zelfde factor', {grootte:16, nadruk:true})]}
], {stap:4600});

export default {
 'rk-halve-uren':halveren, 'rk-kaas':kaas, 'rk-shampoo':evenveel, 'rk-festivalmunten':festival, 'rk-doortellen':kassa, 'rk-geldton':watertom, 'rk-speelgoedauto':speelgoed, 'rk-inzoomen':inzoomen, 'rk-tegelfactor':tegels, 'rk-bal-of-ei':bal
};
