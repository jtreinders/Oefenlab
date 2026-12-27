// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Tabellen", "Groei, machten en omgekeerd evenredig" en "Patronen en stappenplannen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 220, grootte = 26, ruimte = .42) => somrij(d, {y, grootte, ruimte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e}), lijn = (id, [x1, y1], [x2, y2], e = {}) => ({soort:'lijn', id, x1, y1, x2, y2, dik:6, ...e});

// ---- Een ijskaart: elke kolom is een kaartje ----
const PR = ['1,50', '3,00', '4,50', '6,00'], kx = i => 100 + i * 70, krt = (i, op = 0, e = {}) => [vak('a' + i, kx(i), 64 - op, 64, 44, {t:String(i + 1), letter:22, kleur:.35, ...e}), vak('b' + i, kx(i), 108 - op, 64, 44, {t:PR[i], letter:19, tint:2, kleur:.35, ...e})], kop = [t2('kb', 48, 94, 'bollen', {grootte:18}), t2('ke', 48, 138, 'euro', {grootte:18})];
const ijs = animatie('Een prijslijst voor ijs. Elke kolom is een kaartje met een aantal bollen en een prijs. Kaartje drie schuift omhoog.', [
 {tekst:'Een prijslijst bij de ijskraam. Boven staat het aantal bollen, eronder de prijs.', items:[...kop, ...reeks(4).flatMap(i => krt(i))]},
 {tekst:'Knip de tabel in kaartjes. Wat onder elkaar staat, hoort bij elkaar.', items:[...kop, ...reeks(4).flatMap(i => krt(i)), ...reeks(4).map(i => kader('k' + i, kx(i) - 2, 60, 68, 96, {fase:beurt(i, 4)}))]},
 {tekst:'Je wilt 3 bollen. Pak het kaartje met een 3 bovenaan.', items:[...kop, ...reeks(4).flatMap(i => krt(i, i === 2 ? 26 : 0, i === 2 ? {kleur:1} : {kleur:.12}))]},
 {tekst:'Eronder staat de prijs: 4,50. Let op: zoek in de goede rij. Zoek je bij de prijzen naar een 3, dan pak je kaartje 2.', items:[...kop, ...reeks(4).flatMap(i => krt(i, i === 2 ? 26 : 0, i === 2 ? {kleur:1} : {kleur:.12})), ...som([['a', '3 bollen', V1], ['b', '4,50 euro', V2]], 206, 24, 1)]}
], {stap:4600});

// ---- Een kast met vakken: laag en kolom ----
const ding = ['pen', 'lijm', 'schaar', 'gum', 'verf', 'krijt', 'touw', 'klei', 'tape'], hok = (r, k, e = {}) => vak(`v${r}-${k}`, 110 + k * 76, 46 + r * 46, 76, 46, {t:ding[r * 3 + k], letter:17, kleur:0, ...e}), kast = f => reeks(9).map(i => hok(Math.floor(i / 3), i % 3, f?.(Math.floor(i / 3), i % 3)));
const kk = [...['1', '2', '3'].map((n, k) => t2('kk' + k, 148 + k * 76, 36, n, {grootte:20})), ...['A', 'B', 'C'].map((n, r) => t2('kr' + r, 88, 76 + r * 46, n, {grootte:20}))];
const kast2 = animatie('Een kast met drie planken en drie vakken per plank. Eerst de plank, dan het vak.', [
 {tekst:'In deze kast heeft elk vak een plek: een plank (A, B, C) en een nummer. Wat ligt er op C2?', items:[...kast(), ...kk]},
 {tekst:'Zoek eerst plank C. Alles op die plank kan het nog zijn.', items:[...kast(r => r === 2 ? {kleur:.4} : {}), ...kk, kader('kr', 104, 134, 240, 54)]},
 {tekst:'Zoek dan nummer 2. Ga recht naar beneden.', items:[...kast((r, k) => r === 2 ? {kleur:.4} : k === 1 ? {tint:2, kleur:.4} : {}), ...kk, kader('kr', 104, 134, 240, 54), kader('kk', 182, 40, 88, 148)]},
 {tekst:'Waar de twee elkaar kruisen, ligt de klei. Een tabel lees je net zo: eerst de rij, dan de kolom.', items:[...kast((r, k) => r === 2 && k === 1 ? {tint:2, kleur:1} : {}), ...kk, kader('kr', 104, 134, 240, 54), kader('kk', 182, 40, 88, 148), t2('a', 200, 216, 'C2: klei', NADRUK)]}
], {stap:4600});

// ---- De hoogste kaart onthouden ----
const HK = [34, 51, 47, 58, 42], sx = i => 60 + i * 58, sk = (i, e = {}) => vak('s' + i, sx(i), 40, 50, 60, {t:String(HK[i]), letter:22, kleur:.25, ...e}), hand = (w, van, e = {}) => vak('hand' + w, 175, 140, 50, 60, {t:String(w), letter:24, tint:2, ...(van === null ? {} : {begin:{x:sx(van), y:40, zicht:0}}), ...e}), aanw = (i, e = {}) => kader('aan', sx(i) - 4, 36, 58, 68, e), hl = t2('hl', 104, 178, 'grootste:', {grootte:20});
const hoogste = animatie('Vijf kaarten worden een voor een bekeken. De hoogste tot nu toe wordt steeds onthouden: 34, 51 en dan 58.', [
 {tekst:'Welke kaart is de hoogste? Begin links en onthoud de eerste: 34.', items:[...HK.map((v, i) => sk(i)), aanw(0), hl, hand(34, null)]},
 {tekst:'De volgende is 51. Die is hoger. Onthoud nu 51.', items:[...HK.map((v, i) => sk(i, i < 1 ? {kleur:.08} : {})), aanw(1), hl, hand(51, 1)]},
 {tekst:'47 is lager dan 51. Je houdt 51 vast.', items:[...HK.map((v, i) => sk(i, i < 2 ? {kleur:.08} : {})), aanw(2), hl, hand(51, null), t2('x', 308, 178, '47 is lager', {grootte:18})]},
 {tekst:'58 is hoger. Onthoud 58. Daarna komt 42, die is weer lager.', items:[...HK.map((v, i) => sk(i, i < 3 ? {kleur:.08} : {})), aanw(3), hl, hand(58, 3)]},
 {tekst:'Je bent alle kaarten langs geweest. De hoogste is 58. Sla je er een over, dan kun je hem missen.', items:[...HK.map((v, i) => sk(i, i === 3 ? {tint:2, kleur:1} : {kleur:.08})), hl, hand(58, null), t2('e', 200, 228, 'hoogste: 58', NADRUK)]}
], {stap:4200});

// ---- Sokken sorteren, en er ligt er nog een ----
const K = [1, 2, 1, 3, 2, 1, 3, 1], sok = (i, p, e = {}) => vak('k' + i, p[0], p[1], 22, 30, {tint:K[i], ...e}), los = i => [30 + (i % 8) * 44, 34 + (i % 3) * 12], naar = i => { const c = K[i] - 1, n = K.slice(0, i).filter(q => q === K[i]).length; return [36 + c * 122 + (n % 3) * 28, 156 - Math.floor(n / 3) * 34]; }, mand = reeks(3).map(c => vak('m' + c, 26 + c * 122, 116, 102, 76, {kleur:0, wit:0, lijn:3})), tel = d => d.map((n, c) => t2('n' + c + n, 77 + c * 122, 216, String(n)));
const sokken = animatie('Acht sokken worden op kleur in drie manden gelegd. Na het tellen blijkt er een te ontbreken.', [
 {tekst:'Je hebt 8 sokken in drie kleuren. Hoeveel van elke kleur?', items:[...K.map((v, i) => sok(i, los(i))), ...mand]},
 {tekst:'Pak ze één voor één en leg ze in de goede mand.', items:[...K.map((v, i) => i === 7 ? sok(i, [350, 210], {zicht:0}) : sok(i, naar(i), {fase:beurt(i, 7)})), ...mand]},
 {tekst:'Tel de manden: 3 + 2 + 2 = 7. Maar je had er 8! Je bent er een vergeten.', items:[...K.map((v, i) => i === 7 ? sok(i, [350, 60], {zicht:0}) : sok(i, naar(i))), ...mand, ...tel([3, 2, 2]), t2('w', 200, 80, '3 + 2 + 2 = 7, geen 8', NADRUK)]},
 {tekst:'Daar is hij. Nu klopt het: 4 + 2 + 2 = 8. Tel daarom altijd het totaal na.', items:[...K.map((v, i) => sok(i, naar(i))), ...mand, ...tel([4, 2, 2]), t2('w2', 200, 80, '4 + 2 + 2 = 8', NADRUK)]}
], {stap:4800});

// ---- Een trap naar beneden: steeds 4 treden ----
const TR = [9, 5, 1, -3], tX = i => 56 + i * 84, tY = v => 118 - v * 9, trede = (i, e = {}) => [vak('tr' + i, tX(i) - 34, tY(TR[i]), 68, 8, {kleur:.8, ...e}), t2('tn' + i, tX(i), tY(TR[i]) - 10, String(TR[i]).replace('-', '−'), {grootte:22, ...e})], nul = [{soort:'lijnstuk', id:'nul', x1:16, x2:384, y1:tY(0), y2:tY(0)}, t2('n0', 376, tY(0) - 8, '0', {grootte:16})], val = (i, e = {}) => [{soort:'pijl', id:'v' + i, x1:tX(i) + 42, x2:tX(i) + 42, y1:tY(TR[i]) + 4, y2:tY(TR[i + 1]) + 2, ...e}, t2('w' + i, tX(i) + 14, tY(TR[i]) + 30, '− 4', {grootte:18, vlak:2, ...e})];
const trap = animatie('Een trap gaat steeds vier omlaag: van 9 naar 5 naar 1 en dan naar min 3.', [
 {tekst:'Een trap met een regel. De eerste drie treden zijn 9, 5 en 1. Hoe hoog is de volgende?', items:[...nul, ...reeks(3).flatMap(i => trede(i))]},
 {tekst:'Kijk hoe ver je zakt. Van 9 naar 5 is 4 omlaag. Van 5 naar 1 ook.', items:[...nul, ...reeks(3).flatMap(i => trede(i)), ...val(0, {fase:[0, .5]}), ...val(1, {fase:[.5, 1]})]},
 {tekst:'Doe diezelfde stap nog een keer. Van 1 ga je 4 omlaag. Je gaat door de nul heen.', items:[...nul, ...reeks(3).flatMap(i => trede(i)), ...val(0), ...val(1), ...val(2, {fase:[0, .6]}), ...trede(3, {fase:[.5, 1]})]},
 {tekst:'1 − 4 = −3. Eén stap bekijken is niet genoeg. Pas als er twee gelijk zijn, weet je de regel.', items:[...nul, ...reeks(4).flatMap(i => trede(i)), ...val(0), ...val(1), ...val(2), ...som([['a', '1 − 4 = −3', NADRUK]], 216)]}
], {stap:4600});

// ---- Een stuiterbal: elke keer de helft ----
const HB = [80, 40, 20, 10], bX = i => 50 + i * 92, GB = 176, bh = v => v * 1.7, top = (i, e = {}) => t2('to' + i, bX(i), GB - bh(HB[i]) - 14, `${HB[i]} cm`, {grootte:18, ...e}), grond = lijn('gr', [10, GB], [390, GB], {dik:3});
const stuit = i => ({soort:'hop', id:'bo' + i, x1:bX(i) - 40, x2:bX(i) + 40, y:GB, hoog:bh(HB[i]) - 10, v:1, bal:0});
const stuiter = animatie('Een bal stuitert steeds half zo hoog: 80, 40, 20 en 10 centimeter.', [
 {tekst:'Een bal stuitert 80 cm hoog. Elke keer komt hij nog maar half zo hoog.', items:[grond, stuit(0), top(0)]},
 {tekst:'De tweede keer: de helft van 80 is 40. Er ging 40 af.', items:[grond, stuit(0), top(0), {...stuit(1), begin:{v:0, zicht:1}, fase:[0, .8]}, top(1, {fase:[.6, 1]})]},
 {tekst:'Gaat er nu weer 40 af? Dan lag de bal stil. Nee: de helft van 40 is 20.', items:[grond, ...reeks(2).flatMap(i => [stuit(i), top(i)]), {...stuit(2), begin:{v:0, zicht:1}, fase:[0, .8]}, top(2, {fase:[.6, 1]})]},
 {tekst:'Daarna 10. Je doet steeds × 0,5. Wat eraf gaat, wordt steeds kleiner.', items:[grond, ...reeks(3).flatMap(i => [stuit(i), top(i)]), {...stuit(3), begin:{v:0, zicht:1}, fase:[0, .8]}, top(3, {fase:[.6, 1]}), t2('s', 200, 214, '80 × 0,5 × 0,5 × 0,5 = 10', NADRUK)]}
], {stap:4800});

// ---- Vierkanten van 1, 2, 3 en 4: x in het kwadraat, en terug ----
const q = 20, vk = (n, x, e = {}) => reeks(n * n).map(i => { const a = i % n, b = Math.floor(i / n), rand = a === n - 1 || b === n - 1; return vak(`q${n}-${i}`, x + a * q, 150 - (b + 1) * q, q, q, {lijn:1.2, tint:rand && n > 1 && e.nieuw ? 2 : 1, kleur:.75, ...(e.fase ? {fase:e.fase} : {})}); }), vX = [30, 80, 156, 252], vl = (n, e = {}) => [t2('vz' + n, vX[n - 1] + n * q / 2, 172, String(n), {grootte:18, vlak:1, ...e}), t2('vo' + n, vX[n - 1] + n * q / 2, 204, String(n * n), {grootte:22, ...e})];
const kwadraten = animatie('Vierkanten met zijde 1, 2, 3 en 4. Er zitten 1, 4, 9 en 16 tegels in. Van 16 tegels terug is de zijde 4.', [
 {tekst:'Een vierkant met zijde 1 heeft 1 tegel. Met zijde 2 heeft het er al 4.', items:[...vk(1, vX[0]), ...vl(1), ...vk(2, vX[1]), ...vl(2)]},
 {tekst:'Zijde 3 geeft 9 en zijde 4 geeft 16. Er komt steeds een grotere rand bij: 3, 5, 7.', items:[...reeks(4).flatMap(i => [...vk(i + 1, vX[i], {nieuw:1, ...(i > 1 ? {fase:beurt(i - 2, 2)} : {})}), ...vl(i + 1, i > 1 ? {fase:beurt(i - 2, 2)} : {})])]},
 {tekst:'Dat is een kwadraat: zijde keer zijde. Kleine stapjes in x worden grote stappen in y.', items:[...reeks(4).flatMap(i => [...vk(i + 1, vX[i]), ...vl(i + 1)]), t2('f', 150, 40, 'x² = x × x', NADRUK)]},
 {tekst:'De wortel gaat terug. Je hebt 16 tegels. Hoe lang is de zijde? √16 = 4.', items:[...vk(4, vX[3]), t2('vo4', vX[3] + 40, 204, '16'), lijn('z', [vX[3], 154], [vX[3] + 80, 154], {tint:2}), t2('w', 130, 116, '√16 = 4', {grootte:30, nadruk:true}), t2('w2', 130, 150, 'niet 16 : 2 = 8', {grootte:20})]}
], {stap:4800});

// ---- 12 koekjes voor steeds meer mensen ----
const kp = (i, n) => { const per = 12 / n, g = Math.floor(i / per), b = 372 / n, k = Math.min(per, 3); return [14 + g * b + b / 2 - (k - 1) * 12 + (i % k) * 24, 48 + Math.floor((i % per) / k) * 24]; }, koek = (n, e) => reeks(12).map(i => { const [x, y] = kp(i, n); return stip('ko' + i, x, y, {straal:10, tint:2, ...(e ? {fase:beurt(Math.floor(i / (12 / n)), n)} : {})}); }), pers = n => reeks(n).map(g => ({soort:'poppetje', id:'pe' + g, x:14 + (g + .5) * 372 / n, y:148, maat:.72, kleur:1}));
const koekdelen = animatie('Twaalf koekjes worden eerlijk verdeeld over 2, 4 en 6 mensen. Ieder krijgt 6, 3 en 2 koekjes.', [
 {tekst:'12 koekjes voor 2 mensen. Ieder krijgt er 6.', items:[...koek(2), ...pers(2), ...som([['a', '2 × 6 = 12']], 212)]},
 {tekst:'Er komen 2 mensen bij. Met 4 mensen krijgt ieder er 3. Twee keer zoveel mensen, de helft per persoon.', items:[...koek(4, 1), ...pers(4), ...som([['b', '4 × 3 = 12']], 212)]},
 {tekst:'Met 6 mensen krijgt ieder er 2. Drie keer zoveel mensen als in het begin, een derde per persoon.', items:[...koek(6, 1), ...pers(6), ...som([['c', '6 × 2 = 12']], 212)]},
 {tekst:'Meer mensen betekent minder koekjes. Maar keer elkaar blijft het 12, want er komen geen koekjes bij.', items:[...koek(6), ...pers(6), ...som([['d', 'mensen × koekjes = 12', NADRUK]], 212, 24)]}
], {stap:4800});

// ---- Vierkantjes van lucifers: 4, 7, 10 ----
const l = 62, lx = i => 60 + i * l, ly = 64, luc = (n, nieuw = -1) => [lijn('l0', [lx(0), ly], [lx(0), ly + l]), ...reeks(n).flatMap(i => [lijn('a' + i, [lx(i), ly], [lx(i + 1), ly]), lijn('b' + i, [lx(i + 1), ly], [lx(i + 1), ly + l]), lijn('c' + i, [lx(i + 1), ly + l], [lx(i), ly + l])].map((s, k) => ({...s, tint:i === nieuw ? 2 : 1, ...(i === nieuw ? {begin:{y1:10, y2:10, zicht:0}, fase:beurt(k, 3)} : {})})))];
const lucifers = animatie('Een rij vierkantjes van lucifers. Het eerste kost er vier, elk volgend vierkantje drie.', [
 {tekst:'Eén vierkantje leg je met 4 lucifers.', items:[...luc(1), t2('n', 200, 176, '4', {grootte:30})]},
 {tekst:'Voor het tweede heb je er maar 3 nodig. Eén kant ligt er al.', items:[...luc(2, 1), t2('n1', 200, 176, '4 + 3 = 7', {grootte:28})]},
 {tekst:'Weer 3 erbij. Nu zijn het er 10.', items:[...luc(3, 2), t2('n2', 200, 176, '7 + 3 = 10', {grootte:28})]},
 {tekst:'De regel is: steeds 3 erbij. Het vierde vierkantje kost er dus 10 + 3 = 13. Niet 4 × 4 = 16.', items:[...luc(4, 3), t2('n3', 200, 176, '10 + 3 = 13', {grootte:28, nadruk:true}), t2('r', 200, 212, 'regel: + 3', {grootte:20})]}
], {stap:4400});

// ---- Een emmer vullen: eerst kijken, dan gieten ----
const em = v => ({soort:'vat', id:'em', x:110, y:190, b:120, h:165, v:v / 13}), streepje = [{soort:'lijnstuk', id:'st', x1:40, x2:190, y1:190 - 165 * 10 / 13, y2:190 - 165 * 10 / 13}, t2('stt', 206, 190 - 165 * 10 / 13 + 6, '10 L', {grootte:18, anker:'start', nadruk:true})], vr = (id, t, a, e) => [t2(id, 298, 110, t, {grootte:17}), t2(id + 'b', 306, 140, a, {grootte:20, ...e})], pl = v => t2('pl' + v, 110, 176, `${v} L`, {grootte:22});
const emmer = animatie('In een emmer gaat steeds drie liter, zolang er minder dan tien liter in zit. Hij eindigt op elf liter.', [
 {tekst:'De regel: zit er minder dan 10 liter in? Giet er dan 3 bij. In de emmer zit nu 2 liter.', items:[em(2), ...streepje, pl(2)]},
 {tekst:'Kijk eerst: 2 is minder dan 10. Dus 3 erbij. Dat wordt 5.', items:[em(5), ...streepje, pl(5), ...vr('a', '2 minder dan 10? ja', '+ 3', V2)]},
 {tekst:'Kijk weer: 5 is minder dan 10. Dus 3 erbij. Dat wordt 8.', items:[em(8), ...streepje, pl(8), ...vr('b', '5 minder dan 10? ja', '+ 3', V2)]},
 {tekst:'8 is ook nog minder dan 10. Dus gewoon 3 erbij: 11. Dat hij over de streep gaat, geeft niet.', items:[em(11), ...streepje, pl(11), ...vr('c', '8 minder dan 10? ja', '+ 3', V2)]},
 {tekst:'11 is niet minder dan 10. Nu stop je. Je kijkt dus steeds vóór het gieten, niet erna.', items:[em(11), ...streepje, pl(11), ...vr('d', '11 minder dan 10? nee', 'stop bij 11', NADRUK)]}
], {stap:4400});

// ---- Minder lijnen is niet altijd korter ----
const Q = {H:[36, 104], M:[190, 40], P:[126, 168], R:[214, 168], S:[300, 104]}, E = [['H', 'M', 8, 1], ['M', 'S', 7, 1], ['H', 'P', 3, 2], ['P', 'R', 4, 2], ['R', 'S', 2, 2]], weg = (i, aan) => lijn('e' + i, Q[E[i][0]], Q[E[i][1]], {tint:E[i][3], dik:aan ? 8 : 3, zicht:aan === 0 ? .25 : 1}), wal = (i, f) => { const a = Q[E[i][0]]; return {...weg(i, 1), id:'f' + i, begin:{x2:a[0], y2:a[1], zicht:1}, fase:f}; }, kno = Object.entries(Q).map(([n, [x, y]]) => stip('q' + n, x, y, {straal:n === 'H' || n === 'S' ? 17 : 9, kleur:n === 'H' || n === 'S' ? 0 : 1, t:n === 'H' || n === 'S' ? n : '', letter:18})), gew = E.map(([a, b, w], i) => t2('gw' + i, (Q[a][0] + Q[b][0]) / 2 + (i === 2 ? -14 : i === 4 ? 14 : 0), (Q[a][1] + Q[b][1]) / 2 + (i < 2 ? -10 : i === 3 ? 26 : 16), String(w), {grootte:20}));
const wandelen = animatie('Van huis naar school kan met twee lange stukken of met drie korte stukken. De drie korte zijn samen korter.', [
 {tekst:'Van huis (H) naar school (S) kun je boven of onder langs. De getallen zijn minuten.', items:[...reeks(5).map(i => weg(i)), ...kno, ...gew]},
 {tekst:'Boven langs zijn maar 2 stukken. Dat lijkt kort. Tel op: 8 + 7 = 15 minuten.', items:[...reeks(5).map(i => weg(i, i < 2 ? undefined : 0)), wal(0, [0, .5]), wal(1, [.5, 1]), ...kno, ...gew, t2('a', 356, 70, '15', {grootte:28, vlak:1})]},
 {tekst:'Onder langs zijn 3 stukken. Tel op: 3 + 4 + 2 = 9 minuten.', items:[...reeks(5).map(i => weg(i, i < 2 ? 0 : undefined)), ...[2, 3, 4].map((i, k) => wal(i, beurt(k, 3))), ...kno, ...gew, t2('a', 356, 70, '15', {grootte:28, vlak:1}), t2('b', 356, 160, '9', {grootte:28, vlak:2})]},
 {tekst:'Onder langs is sneller, ook al heb je meer stukken. Tel dus de getallen, niet de lijnen.', items:[...reeks(5).map(i => weg(i, i < 2 ? 0 : 1)), ...kno, ...gew, t2('a', 356, 70, '15', {grootte:28, zicht:.3}), t2('b', 356, 160, '9', {grootte:28, vlak:2}), t2('c', 200, 228, '9 minuten is korter', NADRUK)]}
], {stap:4800});

export default {
 'rk-ijskaart':ijs, 'rk-kast':kast2, 'rk-hoogste-kaart':hoogste, 'rk-sokken-tellen':sokken, 'rk-trap-omlaag':trap, 'rk-stuiterbal':stuiter, 'rk-kwadraten':kwadraten, 'rk-koekjes-delen':koekdelen, 'rk-lucifers':lucifers, 'rk-emmer':emmer, 'rk-wandelroute':wandelen
};
