// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Hoeken en figuren", "Plaats en symmetrie" en "Pythagoras". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, stip, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), vorm = (id, punten, e = {}) => ({soort:'veelhoek', id, punten, kleur:.5, ...e}), lijn = (id, [x1, y1], [x2, y2], e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:6, ...e});
const pool = ([x, y], g, l) => [x + l * Math.cos(g * Math.PI / 180), y - l * Math.sin(g * Math.PI / 180)], sector = (id, [cx, cy], a, b, straal, tint, e = {}) => ({soort:'taartpunt', id, cx, cy, straal, van:90 - b, tot:90 - a, kleur:.7, tint, ...e});

// ---- Trek aan een vierkant: welke naam valt weg? ----
const N = ['vierkant', 'ruit', 'rechthoek', 'parallellogram', 'trapezium', 'vierhoek'], lijst = weg => N.map((n, i) => t2('n' + i, 304, 48 + i * 30, n, {grootte:20, zicht:weg.includes(i) ? .2 : 1}));
const trekken = animatie('Een vierkant wordt eerst breder getrokken, dan scheefgeduwd, en ten slotte wordt één zijde korter. Steeds vallen er namen weg.', [
 {tekst:'Een vierkant heeft al deze namen. Trek er eens aan: welke namen vallen weg?', items:[vorm('f', [[50, 170], [150, 170], [150, 70], [50, 70]]), ...lijst([])]},
 {tekst:'Trek hem breder. De zijden zijn niet meer allemaal even lang. Vierkant en ruit vallen weg.', items:[vorm('f', [[30, 170], [200, 170], [200, 70], [30, 70]]), ...lijst([0, 1])]},
 {tekst:'Duw hem scheef. De hoeken zijn niet meer recht. Ook rechthoek valt weg.', items:[vorm('f', [[20, 170], [180, 170], [214, 70], [54, 70]]), ...lijst([0, 1, 2])]},
 {tekst:'Maak de bovenkant korter. Er is nog maar één paar evenwijdig: een trapezium. En altijd een vierhoek.', items:[vorm('f', [[20, 170], [210, 170], [150, 70], [60, 70]]), ...lijst([0, 1, 2, 3])]}
], {stap:4800});

// ---- Een laptop openklappen ----
const O = [130, 176], scherm = (g, e = {}) => lijn('sch', O, pool(O, g, 118), {dik:9, tint:2, ...e}), toets = lijn('toe', O, [O[0] + 118, O[1]], {dik:9}), hk = g => sector('s', O, 0, g, 46, 2), zl = (id, t, e = {}) => t2(id, 326, 90, t, {grootte:26, ...e}), gr = (id, t) => t2(id, 326, 122, t, {grootte:20});
const laptop = animatie('Een laptop gaat steeds verder open: 40, 90, 130 en 180 graden.', [
 {tekst:'Doe een laptop een klein stukje open. De hoek is klein: scherp. Minder dan 90°.', items:[hk(40), toets, scherm(40), zl('a', 'scherp'), gr('a2', '40°')]},
 {tekst:'Zet het scherm rechtop. Dat is een rechte hoek: precies 90°.', items:[hk(90), toets, scherm(90), zl('b', 'recht', NADRUK), gr('b2', '90°')]},
 {tekst:'Zo typ je. Het scherm staat achterover: een stompe hoek. Meer dan 90°.', items:[hk(130), toets, scherm(130), zl('c', 'stomp'), gr('c2', '130°')]},
 {tekst:'Helemaal plat. Het is één rechte lijn geworden: een gestrekte hoek van 180°.', items:[hk(180), toets, scherm(180), zl('d', 'gestrekt'), gr('d2', '180°')]}
], {stap:4400});

// ---- 50 of 130? Leg een hoek van een blaadje erin ----
const P = [150, 178], b1 = lijn('b1', P, [P[0] + 150, P[1]], {dik:5}), b2 = lijn('b2', P, pool(P, 130, 150), {dik:5, tint:2}), blad = (e = {}) => vorm('blad', [P, [P[0] + 92, P[1]], [P[0] + 92, P[1] - 92], [P[0], P[1] - 92]], {kleur:.25, ...e});
const blaadje = animatie('Bij een hoek staan op de geodriehoek 50 en 130. Met de hoek van een blaadje zie je welke klopt.', [
 {tekst:'Je meet een hoek. Bij de streep staan twee getallen: 50 en 130. Welke is het?', items:[sector('s', P, 0, 130, 40, 2), b1, b2, t2('q', 326, 96, '50 of 130?')]},
 {tekst:'Pak een blaadje papier. De hoek daarvan is recht: 90°. Leg hem in je hoek.', items:[sector('s', P, 0, 130, 40, 2), blad({begin:{punten:[[270, 90], [362, 90], [362, 0], [270, 0]], zicht:0}}), b1, b2, t2('r', 326, 96, 'papier: 90°', {grootte:20})]},
 {tekst:'Je hoek steekt erbuiten. Hij is dus groter dan 90°. 50 kan niet.', items:[blad(), sector('s2', P, 90, 130, 92, 2), b1, b2, t2('g', 326, 96, 'groter dan 90°', {grootte:20})]},
 {tekst:'Het is 130°. Schat altijd eerst: scherp of stomp? Dan weet je welk getal je moet lezen.', items:[sector('s', P, 0, 130, 40, 2), b1, b2, t2('a', 326, 96, '130°', {grootte:30, nadruk:true})]}
], {stap:4800});

// ---- Een taart van 360 graden: 90 en 150 zijn op ----
const TC = [112, 112], punt = (id, a, b, tint, e = {}) => ({soort:'taartpunt', id, cx:TC[0], cy:TC[1], straal:84, van:a, tot:b, kleur:.7, tint, ...e}), zt = (id, y, t, e = {}) => t2(id, 306, y, t, e), wt = (id, g, t) => { const a = g * Math.PI / 180; return t2(id, TC[0] + 52 * Math.sin(a), TC[1] - 52 * Math.cos(a) + 7, t, {grootte:20}); };
const taart = animatie('Een hele taart is 360 graden. Er worden een stuk van 90 en een stuk van 150 graden gepakt. Er blijft 120 over.', [
 {tekst:'Een hele draai rond een punt is 360°. Zie het als een hele taart.', items:[punt('r', 0, 360, 1), zt('a', 118, '360°', {grootte:28})]},
 {tekst:'Er gaat een stuk van 90° af.', items:[punt('r', 90, 360, 1), punt('p1', 0, 90, 2, {uit:8}), wt('w1', 45, '90°'), zt('b', 118, '360 − 90 = 270')]},
 {tekst:'En nog een stuk van 150°.', items:[punt('r', 240, 360, 1), punt('p1', 0, 90, 2, {uit:8}), punt('p2', 90, 240, 3, {uit:8}), wt('w1', 45, '90°'), wt('w2', 165, '150°'), zt('c', 118, '270 − 150 = 120')]},
 {tekst:'Het laatste stuk is 120°. Bij een driehoek of een rechte lijn doe je hetzelfde, maar dan begin je met 180°.', items:[punt('r', 240, 360, 1), punt('p1', 0, 90, 2, {zicht:.3}), punt('p2', 90, 240, 3, {zicht:.3}), wt('w3', 300, '120°'), zt('d', 118, '120°', {grootte:30, nadruk:true})]}
], {stap:4600});

// ---- Drie latjes: past de driehoek? ----
const U = 26, LX = 60, LY = 180, top = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * c); return [LX + x * U, LY - Math.sqrt(a * a - x * x) * U]; }, onder = c => lijn('c', [LX, LY], [LX + c * U, LY]), maat = (id, x, y, t) => t2(id, x, y, t, {grootte:20});
const T6 = top(3, 5, 6), latjes = animatie('Van latjes van 3 en 5 maak je een driehoek met een onderkant van 6. Met een onderkant van 9 lukt het niet.', [
 {tekst:'Je hebt latjes van 3, 5 en 9. Kun je er een driehoek van maken?', items:[onder(9), lijn('a', [LX, 60], [LX + 3 * U, 60], {tint:2}), lijn('b', [LX + 4 * U, 60], [LX + 9 * U, 60], {tint:3}), maat('m1', LX + 1.5 * U, 48, '3'), maat('m2', LX + 6.5 * U, 48, '5'), maat('m3', LX + 4.5 * U, 206, '9')]},
 {tekst:'Leg de 9 neer en zet de andere twee eraan vast. Klap ze naar elkaar toe. Ze raken elkaar niet.', items:[onder(9), lijn('a', [LX, LY], [LX + 3 * U, LY - 5], {tint:2}), lijn('b', [LX + 4 * U, LY - 5], [LX + 9 * U, LY], {tint:3}), maat('m1', LX + 1.5 * U, LY - 20, '3'), maat('m2', LX + 6.5 * U, LY - 20, '5'), maat('m3', LX + 4.5 * U, 206, '9'), t2('x', 200, 80, '3 + 5 = 8, te kort', NADRUK)]},
 {tekst:'Neem nu een onderkant van 6. De twee latjes komen boven bij elkaar.', items:[onder(6), lijn('a', [LX, LY], T6, {tint:2}), lijn('b', T6, [LX + 6 * U, LY], {tint:3}), maat('m1', LX + 6, LY - 40, '3'), maat('m2', LX + 4.4 * U, LY - 50, '5'), maat('m3', LX + 3 * U, 206, '6'), t2('v', 310, 80, 'het past', NADRUK)]},
 {tekst:'De twee korte zijden moeten samen langer zijn dan de langste. 3 + 5 = 8 is meer dan 6.', items:[onder(6), lijn('a', [LX, LY], T6, {tint:2}), lijn('b', T6, [LX + 6 * U, LY], {tint:3}), maat('m1', LX + 6, LY - 40, '3'), maat('m2', LX + 4.4 * U, LY - 50, '5'), maat('m3', LX + 3 * U, 206, '6'), t2('v2', 310, 80, '3 + 5 = 8'), t2('v3', 310, 112, '8 is meer dan 6', {grootte:20, nadruk:true})]}
], {stap:4800});

// ---- Tegels tellen: stappen, geen tegels ----
const TS = 50, tx = i => 40 + i * TS, tegel = (i, e = {}) => vak('t' + i, tx(i), 110, TS, TS, {kleur:.12, lijn:1.5, ...e}), man = i => ({soort:'poppetje', id:'man', x:tx(i) + TS / 2, y:76, maat:.8, kleur:1, tint:2}), pijl = (i, e = {}) => ({soort:'pijl', id:'p' + i, x1:tx(i) + 28, x2:tx(i + 1) + 22, y1:184, y2:184, ...e});
const stappen = animatie('Een poppetje loopt van de ene tegel naar de andere. Vijf tegels zijn maar vier stappen.', [
 {tekst:'Je staat op de eerste tegel en loopt naar de oranje. Hoeveel stappen zijn dat?', items:[...reeks(6).map(i => tegel(i, i === 4 ? {tint:2, kleur:.7} : {})), man(0)]},
 {tekst:'Tel je de tegels, dan kom je op 5. Maar op tegel 1 sta je al. Daarvoor hoef je niet te lopen.', items:[...reeks(6).map(i => tegel(i, {...(i === 4 ? {tint:2, kleur:.7} : {}), ...(i < 5 ? {t:String(i + 1), letter:20, fase:beurt(i, 5)} : {})})), man(0), t2('x', 200, 206, '5 tegels')]},
 {tekst:'Tel de stappen: elke keer dat je naar de volgende tegel gaat. Dat zijn er 4.', items:[...reeks(6).map(i => tegel(i, i === 4 ? {tint:2, kleur:.7} : {})), man(4), ...reeks(4).map(i => pijl(i, {fase:beurt(i, 4)})), ...reeks(4).map(i => t2('s' + i, tx(i) + 50, 212, String(i + 1), {grootte:20, fase:beurt(i, 4)}))]},
 {tekst:'Is elke stap 50 meter, dan heb je 4 × 50 = 200 meter gelopen.', items:[...reeks(6).map(i => tegel(i, i === 4 ? {tint:2, kleur:.7} : {})), man(4), ...reeks(4).map(i => pijl(i)), t2('a', 200, 218, '4 × 50 = 200 m', NADRUK)]}
], {stap:4800});

// ---- Een vlek inkt en een vouw ----
const M = 200, papier = [vak('pl', 50, 30, 150, 150, {kleur:.06, lijn:2}), vak('pr', 200, 30, 150, 150, {kleur:.06, lijn:2})], vouw = {soort:'lijnstuk', id:'vouw', x1:M, x2:M, y1:20, y2:192}, dots = [[60, 70], [110, 110], [30, 140]], vl = (k, e = {}) => dots.map(([d, y], i) => stip(k + i, k === 'l' ? M - d : M + d, y, {straal:[14, 10, 8][i], tint:k === 'l' ? 1 : 2, ...e}));
const inkt = animatie('Drie vlekken inkt op de linkerhelft van een blad. Na dichtvouwen staan ze even ver aan de rechterkant.', [
 {tekst:'Maak drie natte vlekken op de linkerhelft van een blaadje. Vouw het blaadje dicht langs de lijn.', items:[...papier, vouw, ...vl('l')]},
 {tekst:'De linkerhelft klapt over de vouw. De vlekken drukken af op de rechterkant.', items:[...papier, vouw, ...vl('l'), ...vl('r').map((it, i) => ({...it, begin:{x:M - dots[i][0], zicht:1}, fase:beurt(i, 3)}))]},
 {tekst:'Vouw open en meet. Elke vlek en zijn afdruk liggen even ver van de vouw, op dezelfde hoogte.', items:[...papier, vouw, ...dots.flatMap(([d, y], i) => [lijn('a' + i, [M - d, y], [M, y], {dik:3}), lijn('b' + i, [M, y], [M + d, y], {dik:3, tint:2})]), ...vl('l'), ...vl('r'), t2('n1', M - 34, 62, '6', {grootte:18}), t2('n2', M + 34, 62, '6', {grootte:18})]},
 {tekst:'Tel dus vanaf de vouw, niet vanaf de rand. De vouw is de spiegelas.', items:[...papier, vouw, ...vl('l'), ...vl('r'), t2('s', 200, 218, 'links 6, dan ook rechts 6', NADRUK)]}
], {stap:4800});

// ---- Verschuiven en draaien: een tram en een reuzenrad ----
const RC = [270, 106], bak = (id, [x, y], e = {}) => [vak(id, x - 13, y - 10, 26, 20, {tint:2, ...e})], wiel = [{soort:'cirkel', id:'wiel', cx:RC[0], cy:RC[1], straal:72, vul:false}, stip('as', ...RC, {straal:6})], rails = lijn('rails', [20, 152], [160, 152], {dik:3}), tram = x => [vak('tr', x, 112, 56, 34, {kleur:.7}), stip('tw1', x + 14, 146, {straal:6, kleur:0}), stip('tw2', x + 42, 146, {straal:6, kleur:0})];
const rad = animatie('Een tram schuift recht vooruit. Een bakje van een reuzenrad draait een kwartslag rond de as.', [
 {tekst:'Een tram en een reuzenrad. Ze gaan allebei bewegen, maar op een andere manier.', items:[rails, ...tram(22), ...wiel, lijn('sp', RC, pool(RC, 0, 72), {tint:2, dik:4}), ...bak('b', pool(RC, 0, 72))]},
 {tekst:'De tram verschuift. Elk punt gaat even ver dezelfde kant op.', items:[rails, ...tram(96), {soort:'pijl', id:'p', x1:50, x2:124, y1:94, y2:94}, ...wiel, lijn('sp', RC, pool(RC, 0, 72), {tint:2, dik:4}), ...bak('b', pool(RC, 0, 72)), t2('a', 90, 200, 'verschuiven', V1)]},
 {tekst:'Het bakje draait een kwartslag om de as. Het was rechts en is nu boven.', items:[rails, ...tram(96), ...wiel, lijn('sp0', RC, pool(RC, 0, 72), {tint:2, dik:3, zicht:.25}), lijn('sp', RC, pool(RC, 90, 72), {tint:2, dik:4}), ...bak('b', pool(RC, 90, 72)), t2('a', 90, 200, 'verschuiven', V1), t2('b2', 280, 206, 'draaien', V2)]},
 {tekst:'De stang blijft even lang. Ver rechts wordt dus even ver omhoog. Let ook op de richting: tegen de klok in.', items:[rails, ...tram(96), ...wiel, lijn('sp0', RC, pool(RC, 0, 72), {tint:2, dik:3, zicht:.4}), sector('kw', RC, 0, 90, 30, 2), lijn('sp', RC, pool(RC, 90, 72), {tint:2, dik:4}), ...bak('b', pool(RC, 90, 72)), t2('c', 200, 212, 'even ver van de as', NADRUK)]}
], {stap:4800});

// ---- 9 en 16 tegels verhuizen naar een vierkant van 25 ----
const q = 20, D = [96, 128], klein = (i, k) => k === 'a' ? [D[0] - 3 * q + (i % 3) * q, D[1] - 3 * q + Math.floor(i / 3) * q] : [D[0] + (i % 4) * q, D[1] + Math.floor(i / 4) * q], groot = i => [262 + (i % 5) * q, 60 + Math.floor(i / 5) * q], tg = (k, i, p, e = {}) => vak(k + i, p[0], p[1], q, q, {tint:k === 'a' ? 2 : 1, lijn:1.2, kleur:.8, ...e});
const drie = vorm('d', [D, [D[0] + 4 * q, D[1]], [D[0], D[1] - 3 * q]], {kleur:.15}), schuin = lijn('sch', [D[0], D[1] - 3 * q], [D[0] + 4 * q, D[1]], {tint:3, dik:5}), leeg = vak('leeg', 262, 60, 5 * q, 5 * q, {kleur:0, lijn:3});
const tegels = animatie('Negen en zestien tegels van de korte zijden verhuizen naar een vierkant van vijf bij vijf.', [
 {tekst:'Een driehoek met een rechte hoek. De korte zijden zijn 3 en 4. Leg op elke zijde een vierkant van tegels.', items:[...reeks(9).map(i => tg('a', i, klein(i, 'a'))), ...reeks(16).map(i => tg('b', i, klein(i, 'b'))), drie, schuin]},
 {tekst:'Tel ze: 3 × 3 = 9 en 4 × 4 = 16.', items:[...reeks(9).map(i => tg('a', i, klein(i, 'a'), {t:String(i + 1), letter:12})), ...reeks(16).map(i => tg('b', i, klein(i, 'b'), {t:String(i + 1), letter:12})), drie, schuin, t2('n1', 310, 90, '9', V2), t2('n2', 310, 130, '16', V1)]},
 {tekst:'Verhuis alle tegels naar één groot vierkant. Ze passen er precies in: 25 tegels.', items:[leeg, ...reeks(9).map(i => tg('a', i, groot(i), {fase:beurt(i, 25)})), ...reeks(16).map(i => tg('b', i, groot(i + 9), {fase:beurt(i + 9, 25)})), drie, schuin, t2('s', 312, 190, '9 + 16 = 25')]},
 {tekst:'Dat vierkant is 5 bij 5. De schuine zijde is dus 5. Niet 3 + 4 = 7, want schuin is korter dan omlopen.', items:[leeg, ...reeks(9).map(i => tg('a', i, groot(i))), ...reeks(16).map(i => tg('b', i, groot(i + 9))), drie, schuin, t2('v5', 156, 84, '5', {vlak:3}), t2('k5', 312, 48, '5', {vlak:3}), t2('w', 312, 190, '√25 = 5', NADRUK)]}
], {stap:5000});

// ---- Een helling: groter, maar even steil ----
const H = [40, 180], hu = 30, hel = (n, e = {}) => [vorm('h' + n, [H, [H[0] + 2 * n * hu, H[1]], [H[0] + 2 * n * hu, H[1] - n * hu]], {kleur:.12 + .1 * n, ...e}), t2('o' + n, H[0] + 2 * n * hu + 12, H[1] - n * hu / 2 + 6, String(n), {grootte:18, vlak:2, ...e})], hoek = sector('hk', H, 0, 26.565, 40, 3), br = (n, y) => t2('b' + n, 334, y, `${n} : ${2 * n} = 0,5`, {grootte:20});
const baan = animatie('Drie hellingen met dezelfde hoek. De hoogte gedeeld door de lengte is steeds een half.', [
 {tekst:'Een kleine helling gaat 2 opzij en 1 omhoog. Deel: 1 : 2 = 0,5.', items:[...hel(1), hoek, br(1, 60)]},
 {tekst:'Maak de helling langer, met dezelfde hoek. 4 opzij en 2 omhoog. Weer 0,5.', items:[...hel(2), ...hel(1), hoek, br(1, 60), br(2, 90)]},
 {tekst:'Nog langer: 6 opzij en 3 omhoog. Nog steeds 0,5.', items:[...hel(3), ...hel(2), ...hel(1), hoek, br(1, 60), br(2, 90), br(3, 120)]},
 {tekst:'Bij deze hoek hoort dus altijd 0,5, hoe groot de driehoek ook is. Dat getal heet de tangens.', items:[...hel(3), ...hel(2), ...hel(1), hoek, t2('t', 326, 74, 'tan = 0,5', NADRUK), t2('t2', 326, 106, 'hoek ≈ 26,6°', {grootte:20})]}
], {stap:4800});

export default {
 'rk-vierkant-trekken':trekken, 'rk-laptop':laptop, 'rk-blaadje':blaadje, 'rk-taart-360':taart, 'rk-latjes':latjes, 'rk-stappen-tellen':stappen, 'rk-inktvlek':inkt, 'rk-reuzenrad':rad, 'rk-tegels-verhuizen':tegels, 'rk-hellingen':baan
};
