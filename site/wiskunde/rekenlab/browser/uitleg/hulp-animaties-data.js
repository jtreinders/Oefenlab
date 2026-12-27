// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Diagrammen" en "Gemiddelde, mediaan en spreiding". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, stip, kader, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), lijn = (id, [x1, y1], [x2, y2], e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:5, ...e}), stippel = (id, x1, y1, x2, y2) => ({soort:'lijnstuk', id, x1, y1, x2, y2});

// ---- Dezelfde ballen, een andere legenda ----
const HB = f => [...reeks(3).map(i => stip('v' + i, 60 + i * 52, 92, {straal:21, ...f?.(i)})), {soort:'taartpunt', id:'half', cx:216, cy:92, straal:21, van:180, tot:360, kleur:1, ...f?.(3)}], legv = (id, t, e = {}) => [stip(id + 's', 300, 48, {straal:13, kleur:.5, ...e}), t2(id, 344, 55, t, {grootte:20})];
const legenda = animatie('Drieënhalf plaatje. Met de legenda 1 is 2 zijn het er zeven, met de legenda 1 is 10 zijn het er vijfendertig.', [
 {tekst:'Hoeveel doelpunten zijn dit? Je ziet 3 hele ballen en een halve. Maar 3,5 doelpunt bestaat niet.', items:[...HB(), t2('q', 200, 176, '3,5 doelpunt?')]},
 {tekst:'Kijk in de legenda. Eén bal staat voor 2 doelpunten. Een halve bal is er dan 1.', items:[...HB(), ...legv('l1', '= 2'), ...reeks(4).map(i => t2('a' + i, i < 3 ? 60 + i * 52 : 206, 100, i < 3 ? '2' : '1', {grootte:20, fase:beurt(i, 4)})), t2('s', 200, 176, '2 + 2 + 2 + 1 = 7', NADRUK)]},
 {tekst:'Nu dezelfde ballen met een andere legenda. Eén bal is 10 doelpunten, een halve is er 5.', items:[...HB(() => ({tint:2})), ...legv('l2', '= 10', {tint:2}), ...reeks(4).map(i => t2('b' + i, i < 3 ? 60 + i * 52 : 206, 100, i < 3 ? '10' : '5', {grootte:i < 3 ? 20 : 18, fase:beurt(i, 4)})), t2('s2', 200, 176, '10 + 10 + 10 + 5 = 35', NADRUK)]},
 {tekst:'Precies hetzelfde plaatje, een heel ander antwoord. Kijk dus altijd eerst in de legenda.', items:[...HB(() => ({tint:2})), t2('c', 316, 80, '7'), t2('c1', 316, 108, 'of', {grootte:18}), t2('c2', 316, 138, '35'), t2('s3', 200, 190, 'eerst de legenda', NADRUK)]}
], {stap:4800});

// ---- Achter een muur zie je alleen de bovenkant ----
const G = 190, HH = v => v * .95, kind = (id, x, v, tint) => [vak(id + 'l', x - 20, G - HH(v) + 34, 40, HH(v) - 34, {tint}), stip(id + 'k', x, G - HH(v) + 17, {straal:17, tint, kleur:.35})], muur = (v, e = {}) => vak('muur', 30, G - HH(v), 210, HH(v), {kleur:.12, lijn:3, ...e}), zm = (id, y, t, e = {}) => t2(id, 322, y, t, {grootte:20, ...e});
const muurtje = animatie('Twee kinderen van 150 en 160 centimeter staan achter een muur van 140. Boven de muur zie je 10 en 20 centimeter.', [
 {tekst:'Achter een muur staan twee kinderen. Rechts steekt er twee keer zoveel uit. Is dat kind twee keer zo lang?', items:[...kind('a', 90, 150, 1), ...kind('b', 180, 160, 2), muur(140)]},
 {tekst:'De muur is 140 cm hoog. Je ziet maar 10 cm en 20 cm. De rest is verstopt.', items:[...kind('a', 90, 150, 1), ...kind('b', 180, 160, 2), muur(140), zm('a1', 70, '10 cm', V1), zm('a2', 104, '20 cm', V2), t2('m', 134, 130, 'muur 140', {grootte:20})]},
 {tekst:'Haal de muur weg. Ze zijn 150 en 160 cm. Dat scheelt maar een beetje.', items:[...kind('a', 90, 150, 1), ...kind('b', 180, 160, 2), muur(140, {y:G, h:0, zicht:0}), zm('b1', 70, '150 cm', V1), zm('b2', 104, '160 cm', V2)]},
 {tekst:'Een as die bij 140 begint, is zo’n muur. Hij verstopt het onderste stuk van elke staaf.', items:[vak('s1', 70, G - HH(150), 40, HH(150), {}), vak('s2', 160, G - HH(160), 40, HH(160), {tint:2}), lijn('as', [40, G], [240, G], {dik:3}), stippel('d', 30, G - HH(140), 250, G - HH(140)), t2('d1', 40, G - HH(140) + 22, '140', {grootte:16}), zm('c', 100, 'begin bij 0', NADRUK)]}
], {stap:5000});

// ---- 20 leerlingen in een kring ----
const N = 20, KP = (i, r = 78) => { const a = (i + .5) * 18 * Math.PI / 180; return [116 + r * Math.sin(a), 112 - r * Math.cos(a)]; }, leer = (i, p, e = {}) => stip('l' + i, p[0], p[1], {straal:10, tint:i < 5 ? 2 : 1, ...e}), zr = (id, y, t, e = {}) => t2(id, 310, y, t, {grootte:20, ...e}), straalLijn = (id, g) => { const a = g * Math.PI / 180; return lijn(id, [116, 112], [116 + 92 * Math.sin(a), 112 - 92 * Math.cos(a)], {dik:3}); };
const kring = animatie('Twintig leerlingen gaan in een kring staan. De vijf voetballers vormen samen een kwart van de cirkel.', [
 {tekst:'Een klas van 20 leerlingen. 5 van hen voetballen: de oranje.', items:reeks(N).map(i => leer(i, [40 + (i % 5) * 36, 40 + Math.floor(i / 5) * 40]))},
 {tekst:'Laat ze in een kring gaan staan, de voetballers bij elkaar.', items:reeks(N).map(i => leer(i, KP(i), {fase:beurt(i, N, 0, .9)}))},
 {tekst:'Trek lijnen naar het midden. De voetballers staan in een kwart van de cirkel: 90 van de 360 graden.', items:[{soort:'taartpunt', id:'sec', cx:116, cy:112, straal:62, van:0, tot:90, tint:2, kleur:.3}, straalLijn('r1', 0), straalLijn('r2', 90), ...reeks(N).map(i => leer(i, KP(i))), zr('a', 90, '90 : 360'), zr('a2', 118, '= 1/4 = 25%', NADRUK)]},
 {tekst:'Klopt het? 25% van 20 is 5. Dat zijn precies de voetballers. Elke leerling krijgt 360 : 20 = 18 graden.', items:[{soort:'taartpunt', id:'sec', cx:116, cy:112, straal:62, van:0, tot:90, tint:2, kleur:.3}, straalLijn('r1', 0), straalLijn('r2', 90), ...reeks(N).map(i => leer(i, KP(i), i < 5 ? {t:String(i + 1), letter:13} : {})), zr('b', 90, '1/4 × 20 = 5'), zr('b2', 118, 'het klopt', NADRUK)]}
], {stap:4800});

// ---- Dezelfde getallen, drie vragen ----
const D = [['ma', 4], ['di', 7], ['wo', 9], ['do', 5]], dx = i => 70 + i * 60, dy = v => 172 - v * 13, basis = lijn('bas', [40, 172], [290, 172], {dik:3}), dn = D.map(([d], i) => t2('dn' + i, dx(i) + 18, 194, d, {grootte:18})), zv = (id, t, e = {}) => t2(id, 200, 224, t, {grootte:20, ...e});
const drievragen = animatie('De regen op vier dagen als tabel, als staven en als lijn. Bij elke vraag past een andere tekening.', [
 {tekst:'Regen op vier dagen, in mm. Hoeveel viel er precies op woensdag? In een tabel vind je dat meteen.', items:[...D.map(([d, v], i) => [vak('c' + i, dx(i) - 8, 60, 52, 38, {t:d, letter:18, kleur:.25}), vak('w' + i, dx(i) - 8, 98, 52, 38, {t:String(v), letter:20, kleur:i === 2 ? 1 : 0, tint:i === 2 ? 2 : 1})]).flat(), zv('a', 'precies opzoeken: tabel', NADRUK)]},
 {tekst:'Welke dag was het natst? Staven naast elkaar vergelijk je in één blik.', items:[basis, ...dn, ...D.map(([, v], i) => vak('s' + i, dx(i), dy(v), 36, 172 - dy(v), {tint:i === 2 ? 2 : 1, begin:{y:172, h:0, zicht:1}, fase:beurt(i, 4)})), zv('b', 'vergelijken: staven', NADRUK)]},
 {tekst:'Hoe ging het door de week? Verbind de punten. Je ziet het stijgen en dalen.', items:[basis, ...dn, ...D.map(([, v], i) => vak('s' + i, dx(i), dy(v), 36, 172 - dy(v), {kleur:.12, rand:.2})), ...reeks(3).map(i => lijn('l' + i, [dx(i) + 18, dy(D[i][1])], [dx(i + 1) + 18, dy(D[i + 1][1])], {tint:2, begin:{x2:dx(i) + 18, y2:dy(D[i][1]), zicht:1}, fase:beurt(i, 3)})), ...D.map(([, v], i) => stip('p' + i, dx(i) + 18, dy(v), {straal:7, tint:2})), zv('c', 'verloop in de tijd: lijn', NADRUK)]},
 {tekst:'Samen viel er 25 mm. Welk deel viel op woensdag? Dan maak je er één geheel van: een cirkel.', items:[...(() => { let nu = 0; return D.map(([d, v], i) => { const g = (nu + v / 2) * 14.4 * Math.PI / 180, it = [{soort:'taartpunt', id:'t' + i, cx:200, cy:104, straal:78, van:nu * 14.4, tot:(nu + v) * 14.4, tint:i === 2 ? 2 : 1, kleur:i === 2 ? 1 : .3}, t2('td' + i, 200 + 50 * Math.sin(g), 104 - 50 * Math.cos(g) + 6, d, {grootte:18})]; nu += v; return it; }).flat(); })(), zv('d', 'deel van het geheel: cirkel', NADRUK)]}
], {stap:5000});

// ---- IJsjes en zonnebrand: de zon is de oorzaak ----
const bar = (id, x, v, tint, e = {}) => vak(id, x, 176 - v, 44, v, {tint, ...e}), nmn = [t2('n1', 90, 200, 'ijsjes', {grootte:18}), t2('n2', 210, 200, 'zonnebrand', {grootte:18})], gr = lijn('gr', [30, 176], [280, 176], {dik:3}), zon = (e = {}) => [stip('zon', 334, 66, {straal:26, tint:2, ...e}), ...reeks(8).map(i => { const a = i * Math.PI / 4; return lijn('zs' + i, [334 + 32 * Math.cos(a), 66 + 32 * Math.sin(a)], [334 + 42 * Math.cos(a), 66 + 42 * Math.sin(a)], {tint:2, dik:4, ...e}); })];
const zomer = animatie('In de zomer worden er meer ijsjes verkocht en zijn er meer mensen met zonnebrand. De zon zorgt voor allebei.', [
 {tekst:'In de lente worden er weinig ijsjes verkocht. Er zijn ook weinig mensen met zonnebrand.', items:[gr, bar('a', 68, 40, 1), bar('b', 188, 30, 3), ...nmn, t2('t', 334, 130, 'lente')]},
 {tekst:'In de zomer gaan allebei omhoog. Krijg je van ijsjes dan zonnebrand?', items:[gr, bar('a', 68, 130, 1), bar('b', 188, 110, 3), ...nmn, t2('t2', 334, 130, 'zomer'), t2('q', 334, 160, '?', {grootte:28})]},
 {tekst:'Natuurlijk niet. Er is iets anders dat voor allebei zorgt: de zon.', items:[gr, bar('a', 68, 130, 1), bar('b', 188, 110, 3), ...nmn, ...zon(), {soort:'pijl', id:'p1', x1:296, x2:120, y1:50, y2:36}, {soort:'pijl', id:'p2', x1:300, x2:240, y1:80, y2:92}, t2('t2', 334, 130, 'zomer')]},
 {tekst:'Een diagram laat zien dat iets samen verandert. Het zegt niet waardoor. Dat moet je apart uitzoeken.', items:[gr, bar('a', 68, 130, 1), bar('b', 188, 110, 3), ...nmn, ...zon(), t2('s', 200, 230, 'samen is nog geen oorzaak', NADRUK)]}
], {stap:4800});

// ---- Drie zakjes snoep eerlijk verdelen: 2, 7, 6 ----
const ZW = [2, 7, 6], zx = i => 50 + i * 90, sn = (i, k, e = {}) => stip(`s${i}-${k}`, zx(i) + (k % 2) * 26, 164 - Math.floor(k / 2) * 26, {straal:11, tint:i + 1, ...e}), zak = reeks(3).map(i => ({soort:'vat', id:'z' + i, x:zx(i) + 13, y:180, b:66, h:124})), rechts = (id, y, t, e = {}) => t2(id, 338, y, t, {grootte:20, ...e});
const EV = {'1-5':[0, 2], '1-6':[0, 3], '2-5':[0, 4]}, snoepjes = f => ZW.flatMap((n, i) => reeks(n).map(k => f(i, k))), opp = ([i, k]) => ({x:zx(i) + (k % 2) * 26, y:164 - Math.floor(k / 2) * 26});
const snoep = animatie('Drie zakjes met 2, 7 en 6 snoepjes. Na eerlijk verdelen zitten er in elk zakje vijf.', [
 {tekst:'Drie zakjes snoep. Er zitten er 2, 7 en 6 in. Hoeveel is dat gemiddeld?', items:[...zak, ...snoepjes((i, k) => sn(i, k)), ...ZW.map((n, i) => t2('n' + i, zx(i) + 13, 206, String(n)))]},
 {tekst:'Gemiddeld betekent: maak alle zakjes even vol. Haal er weg waar er veel zijn en leg ze waar er weinig zijn.', items:[...zak, ...snoepjes((i, k) => { const q = EV[`${i}-${k}`]; return sn(i, k, q ? {...opp(q), fase:beurt(Object.keys(EV).indexOf(`${i}-${k}`), 3)} : {}); }), ...reeks(3).map(i => t2('m' + i, zx(i) + 13, 206, '5', {fase:[.8, 1]}))]},
 {tekst:'Rekenen gaat sneller. Gooi alles op één hoop: 2 + 7 + 6 = 15.', items:[...(() => { let q = -1; return snoepjes((i, k) => { q++; return sn(i, k, {x:80 + (q % 5) * 30, y:76 + Math.floor(q / 5) * 30}); }); })(), rechts('a', 106, '15 samen', V1)]},
 {tekst:'Verdeel die 15 over 3 zakjes: 15 : 3 = 5. Je deelt door het aantal zakjes.', items:[...zak, ...snoepjes((i, k) => { const q = EV[`${i}-${k}`]; return sn(i, k, q ? opp(q) : {}); }), ...reeks(3).map(i => t2('m' + i, zx(i) + 13, 206, '5')), rechts('b', 106, '15 : 3 = 5', NADRUK)]}
], {stap:4800});

// ---- Een toets die 2 keer telt ----
const TK = (id, x, c, tint, e = {}) => vak(id, x, 60, 70, 84, {t:String(c), letter:32, tint, kleur:.6, ...e});
const tweekeer = animatie('Een 6 telt één keer en een 9 telt twee keer. Dat zijn eigenlijk drie cijfers: 6, 9 en 9.', [
 {tekst:'Je hebt een 6 voor een kleine toets en een 9 voor een grote. De grote telt 2 keer mee.', items:[TK('a', 90, 6, 1), TK('b', 230, 9, 2), t2('a1', 125, 170, '1 keer', {grootte:18}), t2('b1', 265, 170, '2 keer', {grootte:18})]},
 {tekst:'(6 + 9) : 2 = 7,5? Dan telt de grote toets niet zwaarder. Dat klopt niet.', items:[TK('a', 90, 6, 1), TK('b', 230, 9, 2), t2('a1', 125, 170, '1 keer', {grootte:18}), t2('b1', 265, 170, '2 keer', {grootte:18}), t2('x', 200, 214, '15 : 2 = 7,5 ✗')]},
 {tekst:'2 keer meetellen betekent: schrijf hem 2 keer op. Nu heb je 3 cijfers.', items:[TK('a', 60, 6, 1), TK('b', 165, 9, 2), TK('c', 270, 9, 2, {begin:{x:230, zicht:0}}), t2('s', 200, 190, '6 + 9 + 9 = 24')]},
 {tekst:'Deel door 3: 24 : 3 = 8. Het gemiddelde ligt dichter bij de 9, want die telt vaker.', items:[TK('a', 60, 6, 1), TK('b', 165, 9, 2), TK('c', 270, 9, 2), t2('s2', 200, 190, '24 : 3 = 8', NADRUK)]}
], {stap:4600});

// ---- Vijf in een rij, en dan een giraffe ----
const RL = [40, 48, 56, 64, 72], rx = i => 50 + i * 58, pop = (i, h, e = {}) => [vak('p' + i, rx(i) - 13, 184 - h, 26, h, {kleur:.6, ...e}), stip('h' + i, rx(i), 184 - h - 12, {straal:12, kleur:.25, ...e})], wo = [3, 0, 4, 1, 2], grd = lijn('gd', [20, 184], [380, 184], {dik:3});
const rijtje = animatie('Vijf kinderen gaan op lengte staan. De middelste is de mediaan. Wordt de langste vervangen door een giraffe, dan blijft de middelste dezelfde.', [
 {tekst:'Vijf kinderen staan door elkaar. Wie is de middelste? Dat zie je zo nog niet.', items:[grd, ...wo.flatMap((k, plek) => pop(k, RL[k]).map(it => ({...it, x:it.x + (plek - k) * 58})))]},
 {tekst:'Laat ze eerst op lengte gaan staan.', items:[grd, ...RL.flatMap((h, i) => pop(i, h))]},
 {tekst:'Nu is het makkelijk: 2 links, 2 rechts. De middelste is de mediaan.', items:[grd, ...RL.flatMap((h, i) => pop(i, h, i === 2 ? {tint:2} : {})), kader('k', rx(2) - 22, 184 - 92, 44, 98), t2('m', rx(2), 218, 'mediaan', {grootte:20, nadruk:true})]},
 {tekst:'De langste ruilt met een giraffe. Het gemiddelde schiet omhoog, maar de middelste blijft dezelfde.', items:[grd, ...RL.flatMap((h, i) => pop(i, i === 4 ? 140 : h, i === 2 ? {tint:2} : i === 4 ? {tint:3} : {})), kader('k', rx(2) - 22, 184 - 92, 44, 98), t2('m', rx(2), 218, 'mediaan', {grootte:20, nadruk:true}), t2('g', rx(4) + 52, 80, 'giraffe', {grootte:18})]}
], {stap:4800});

// ---- Twee bussen: allebei in het midden 5 minuten te laat ----
const bx = v => 60 + v * 29, asje = [lijn('as', [bx(0), 170], [bx(10), 170], {dik:3}), ...[0, 5, 10].map(v => t2('bas' + v, bx(v), 194, String(v), {grootte:17, vet:false})), t2('bm', bx(5), 218, 'minuten te laat', {grootte:17, vet:false})], bus = (id, y, V, tint, e = {}) => V.map((v, i) => stip(id + i, bx(v), y, {straal:10, tint, ...e})), nb = [t2('nA', 24, 74, 'A', V1), t2('nB', 24, 128, 'B', V2)];
const bussen = animatie('Bus A is 4, 5 en 6 minuten te laat, bus B 0, 5 en 10 minuten. Het midden is gelijk, de spreiding niet.', [
 {tekst:'Bus A was 4, 5 en 6 minuten te laat. Bus B 0, 5 en 10 minuten.', items:[...asje, ...nb, ...bus('a', 67, [4, 5, 6], 1), ...bus('b', 121, [0, 5, 10], 2)]},
 {tekst:'De middelste is bij allebei 5. Zijn de bussen dan even goed?', items:[...asje, ...nb, stippel('m', bx(5), 40, bx(5), 170), ...bus('a', 67, [4, 5, 6], 1), ...bus('b', 121, [0, 5, 10], 2), t2('q', bx(5), 32, 'midden: 5', {grootte:18})]},
 {tekst:'Meet van de kleinste tot de grootste. Bij A is dat 2 minuten, bij B wel 10.', items:[...asje, ...nb, lijn('ra', [bx(4), 67], [bx(6), 67], {dik:6, begin:{x2:bx(4), zicht:1}}), lijn('rb', [bx(0), 121], [bx(10), 121], {tint:2, dik:6, begin:{x2:bx(0), zicht:1}}), ...bus('a', 67, [4, 5, 6], 1), ...bus('b', 121, [0, 5, 10], 2), t2('sa', bx(8), 74, '6 − 4 = 2', {grootte:20}), t2('sb', bx(7.5), 104, '10 − 0 = 10', {grootte:20})]},
 {tekst:'Op bus A kun je rekenen, op bus B niet. Het midden vertelt dus niet alles.', items:[...asje, ...nb, vak('va', bx(4) - 14, 50, bx(6) - bx(4) + 28, 34, {kleur:.2}), vak('vb', bx(0) - 14, 104, bx(10) - bx(0) + 28, 34, {tint:2, kleur:.2}), ...bus('a', 67, [4, 5, 6], 1), ...bus('b', 121, [0, 5, 10], 2), t2('e', 270, 34, 'spreiding 2 en 10', {grootte:20, nadruk:true})]}
], {stap:4800});

// ---- Soep proeven: eerst roeren ----
const SX = 40, SY = 60, zout = (i, geroerd) => geroerd ? [SX + 24 + (i % 6) * 32, SY + 22 + Math.floor(i / 6) * 30] : [SX + 18 + (i % 12) * 16, SY + 112 + Math.floor(i / 12) * 14], ko = (g, e = {}) => reeks(24).map(i => { const [x, y] = zout(i, g); return stip('zo' + i, x, y, {straal:6, tint:2, ...e}); }), pan = {soort:'vat', id:'pan', x:SX + 104, y:SY + 140, b:216, h:150, v:.93}, lepel = (e = {}) => kader('lep', SX + 62, SY + 6, 84, 34, e), zs = (id, y, t, e = {}) => t2(id, 326, y, t, {grootte:20, ...e});
const soep = animatie('In een pan soep ligt al het zout onderin. Een lepel van boven zegt dan niets over de hele pan. Na roeren wel.', [
 {tekst:'In deze pan soep zit zout. Je wilt weten of de hele pan goed smaakt, met één lepel.', items:[pan, ...ko(false), zs('a', 110, '24 korrels')]},
 {tekst:'Je neemt een lepel van boven. Geen zout! Maar al het zout ligt onderin. Je conclusie klopt niet.', items:[pan, ...ko(false), lepel(), zs('b', 96, 'lepel: 0 zout'), zs('b2', 128, '✗', {grootte:28})]},
 {tekst:'Roer eerst goed. Nu zit het zout overal.', items:[pan, ...ko(true), zs('c', 110, 'eerst roeren', NADRUK)]},
 {tekst:'Nu lijkt je lepel op de hele pan. Bij een vraag aan mensen is dat ook zo: vraag niet alleen één groepje.', items:[pan, ...ko(true), lepel(), zs('d', 96, 'lepel past'), zs('d2', 124, 'bij de pan', NADRUK)]}
], {stap:5000});

export default {
 'rk-legenda':legenda, 'rk-muurtje':muurtje, 'rk-kring':kring, 'rk-drie-vragen':drievragen, 'rk-ijs-en-zon':zomer, 'rk-snoepzakjes':snoep, 'rk-telt-dubbel':tweekeer, 'rk-giraffe':rijtje, 'rk-bussen-te-laat':bussen, 'rk-soep':soep
};
