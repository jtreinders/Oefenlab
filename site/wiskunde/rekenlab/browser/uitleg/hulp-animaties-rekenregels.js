// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenregels en volgorde" en "Delers en veelvouden". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip} from './bouwstenen.js';

const V1 = {vlak:1}, V2 = {vlak:2};
const som = (d, y = 212, grootte = 32) => somrij(d, {y, grootte});
const kader = (id, x, y, b, h, extra = {}) => ({soort:'kader', id, x, y, b, h, ...extra});

// ---- Keer voor plus: een taart van 5 euro en 3 ijsjes van 2 euro ----
const taart = {soort:'stuk', id:'t', x:34, y:54, b:84, h:66, kleur:1, t:'€ 5', letter:28};
const ijs = (i, extra = {}) => stip('y' + i, 190 + i * 74, 87, {straal:30, tint:2, t:'€ 2', letter:22, ...extra});
const winkel = animatie('Een taart van 5 euro en drie ijsjes van 2 euro.', [
 {tekst:'Je koopt een taart van 5 euro en 3 ijsjes van 2 euro.', items:[taart, ...reeks(3).map(i => ijs(i)), ...som([['a', '5', V1], ['p', '+'], ['b', '3 × 2', V2]])]},
 {tekst:'De keersom hoort bij de ijsjes. Die reken je eerst uit: 3 × 2 = 6.', items:[taart, ...reeks(3).map(i => ijs(i)), kader('k', 150, 44, 240, 86), tekst('u', 270, 162, '6 euro', {grootte:24, vlak:2})]},
 {tekst:'Tel daarna de taart erbij: 5 + 6 = 11 euro.', items:[taart, ...reeks(3).map(i => ijs(i)), ...som([['a', '5', V1], ['p', '+'], ['b', '6', V2], ['u', '= 11', {nadruk:true}]])]},
 {tekst:'Reken je eerst 5 + 3 = 8? Dan betaal je 8 dingen van 2 euro. Dat heb je niet gekocht.', items:[...reeks(8).map(i => stip('y' + i, 56 + (i % 4) * 96, 50 + Math.floor(i / 4) * 72, {straal:28, tint:2, t:'€ 2', letter:20})), ...som([['a', '8 × 2 = 16'], ['x', '✗']], 212, 28)]}
], {stap:4800});

// ---- Verdelen: 4 kaartjes van 19 euro ----
const kaart = (i, extra = {}) => ({soort:'stuk', id:'k' + i, x:20 + i * 94, y:22, b:78, h:46, wit:1, t:'€ 19', letter:22, ...extra});
const twintig = (i, extra = {}) => ({soort:'stuk', id:'b' + i, x:20 + i * 94, y:84, b:78, h:40, kleur:1, t:'€ 20', letter:22, ...extra});
const terug = (i, extra = {}) => stip('m' + i, 59 + i * 94, 152, {straal:16, tint:2, t:'€ 1', letter:13, ...extra});
const kassa = animatie('Vier kaartjes van 19 euro. Je betaalt vier keer 20 euro en krijgt vier keer 1 euro terug.', [
 {tekst:'Je koopt 4 kaartjes van 19 euro.', items:[...reeks(4).map(i => kaart(i)), ...som([['a', '4 × 19 = ?']])]},
 {tekst:'Betaal elk kaartje met 20 euro. Dat rekent makkelijk: 4 × 20 = 80.', items:[...reeks(4).map(i => kaart(i)), ...reeks(4).map(i => twintig(i, {fase:beurt(i, 4)})), ...som([['a', '4 × 20 = 80', V1]])]},
 {tekst:'Bij elk kaartje krijg je 1 euro terug. Dat is 4 keer 1 euro, niet 1 keer.', items:[...reeks(4).map(i => kaart(i)), ...reeks(4).map(i => twintig(i)), ...reeks(4).map(i => terug(i, {begin:{y:104, zicht:0}, fase:beurt(i, 4)})), ...som([['a', '80', V1], ['m', '−'], ['b', '4 × 1', V2]])]},
 {tekst:'80 − 4 = 76. Dus 4 × 19 = 76.', items:[...reeks(4).map(i => kaart(i)), ...reeks(4).map(i => twintig(i)), ...reeks(4).map(i => terug(i)), ...som([['a', '80', V1], ['m', '−'], ['b', '4', V2], ['u', '= 76', {nadruk:true}]])]}
]);

// ---- Haakjes zijn een zak: 1 + 2 × 4 en (1 + 2) × 4 ----
const zak = (i, extra = {}) => ({soort:'stuk', id:'z' + i, x:22 + i * 92, y:40, b:80, h:92, wit:0, lijn:2.5, ...extra});
const appel = (i, x, y, extra = {}) => stip('a' + i, x, y, {straal:14, ...extra});
const peer = (i, x, y, extra = {}) => stip('p' + i, x, y, {straal:14, tint:2, ...extra});
const uitleg = [tekst('la', 80, 24, 'appel', {grootte:18, vlak:1}), tekst('lp', 160, 24, 'peer', {grootte:18, vlak:2})];
const peren = i => [62 + Math.floor(i / 2) * 92 - 18 + (i % 2) * 36, 104];
const zakken = animatie('Een appel en vier keer twee peren. Daarna vier zakken met elk een appel en twee peren.', [
 {tekst:'Zonder haakjes: 1 appel en 4 keer 2 peren.', items:[...uitleg, appel(0, 62, 66), ...reeks(8).map(i => peer(i, ...peren(i))), ...som([['a', '1', V1], ['p', '+'], ['b', '4 × 2', V2]])]},
 {tekst:'Dat zijn 1 + 8 = 9 vruchten.', items:[...uitleg, appel(0, 62, 66), ...reeks(8).map(i => peer(i, ...peren(i))), ...som([['a', '1', V1], ['p', '+'], ['b', '8', V2], ['u', '= 9']])]},
 {tekst:'Haakjes werken als een zak: wat erin zit, hoort bij elkaar.', items:[zak(0), appel(0, 62, 66), ...reeks(2).map(i => peer(i, ...peren(i))), ...som([['h', '('], ['a', '1', V1], ['p', '+'], ['b', '2', V2], ['h2', ')']])]},
 {tekst:'Nu neem je de hele zak 4 keer, dus ook 4 appels.', items:[...reeks(4).map(i => zak(i, i ? {begin:{x:22, zicht:0}} : {})), ...reeks(4).map(i => appel(i, 62 + i * 92, 66, i ? {begin:{x:62, zicht:0}} : {})), ...reeks(8).map(i => peer(i, ...peren(i), i > 1 ? {begin:{x:peren(i % 2)[0], zicht:0}} : {})), ...som([['h', '('], ['a', '1', V1], ['p', '+'], ['b', '2', V2], ['h2', ')'], ['x', '× 4']])]},
 {tekst:'3 vruchten per zak, 4 zakken: 3 × 4 = 12.', items:[...reeks(4).map(i => zak(i)), ...reeks(4).map(i => appel(i, 62 + i * 92, 66)), ...reeks(8).map(i => peer(i, ...peren(i))), ...reeks(4).map(i => tekst('n' + i, 62 + i * 92, 160, String(3 * i + 3), {fase:beurt(i, 4)})), ...som([['a', '3 × 4 ='], ['u', '12', {nadruk:true}]])]}
]);

// ---- Speel het verhaal na: 3 tafels met 4 kinderen, 5 gaan weg ----
const pop = (i, x, y, extra = {}) => ({soort:'poppetje', id:'p' + i, x, y, maat:.9, kleur:1, ...extra});
const zit = i => [44 + Math.floor(i / 4) * 128 + (i % 2) * 40, 40 + Math.floor((i % 4) / 2) * 56];
const tafel = reeks(3).map(i => kader('t' + i, 14 + i * 128, 18, 100, 120));
const verhaal = animatie('Drie tafels met elk vier kinderen. Vijf kinderen gaan naar huis.', [
 {tekst:'Er zijn 3 tafels met elk 4 kinderen. Er gaan 5 kinderen naar huis. Hoeveel blijven er?', items:[...tafel, ...reeks(12).map(i => pop(i, ...zit(i)))]},
 {tekst:'Speel het na. Wat weet je eerst nog niet? Hoeveel kinderen er zijn.', items:[...tafel, ...reeks(12).map(i => pop(i, ...zit(i))), ...som([['a', '3 × 4 = 12', V1]])]},
 {tekst:'Dan pas gaan er 5 weg.', items:[...tafel, ...reeks(12).map(i => i < 7 ? pop(i, ...zit(i)) : pop(i, 210 + (i - 7) * 40, 178, {tint:2, fase:beurt(i - 7, 5)})), ...som([['a', '12', V1], ['m', '−'], ['b', '5', V2]], 206, 32).map(it => ({...it, x:it.x - 110}))]},
 {tekst:'Er blijven 7 kinderen. Elke gebeurtenis is een eigen stap.', items:[...tafel, ...reeks(7).map(i => pop(i, ...zit(i))), ...som([['a', '12', V1], ['m', '−'], ['b', '5', V2], ['u', '= 7', {nadruk:true}]])]}
], {stap:4800});

// ---- Dezelfde getallen, vier verhalen: 6 en 2 ----
const F = (i, x, y, extra = {}) => stip('f' + i, x, y, {straal:14, ...extra});
const rijtje = i => [70 + i * 44, 80];
const titel = t => tekst('w', 200, 30, t, {grootte:26, nadruk:true});
const kiezen = animatie('Vier verhalen met de getallen 6 en 2: erbij, eraf, meer groepjes en verdelen.', [
 {tekst:'Steeds 6 en 2, maar er gebeurt iets anders. Kijk naar wat er gebeurt.', items:[...reeks(6).map(i => F(i, ...rijtje(i)))]},
 {tekst:'Er komen er 2 bij. Dat is plus.', items:[titel('erbij'), ...reeks(6).map(i => F(i, 42 + i * 44, 80)), ...[6, 7].map(i => F(i, 42 + i * 44, 80, {tint:2, begin:{y:150, zicht:0}, fase:beurt(i - 6, 2)})), ...som([['a', '6', V1], ['p', '+'], ['b', '2', V2], ['u', '= 8']])]},
 {tekst:'Er gaan er 2 af. Dat is min.', items:[titel('eraf'), ...reeks(4).map(i => F(i, ...rijtje(i))), ...[4, 5].map(i => F(i, rijtje(i)[0], 142, {tint:2, zicht:.4})), ...som([['a', '6', V1], ['p', '−'], ['b', '2', V2], ['u', '= 4']])]},
 {tekst:'Je hebt 6 groepjes van 2. Dat is keer.', items:[titel('gelijke groepjes'), ...reeks(12).map(i => F(i, 72 + (Math.floor(i / 2) % 3) * 110 + (i % 2) * 34, 76 + Math.floor(i / 6) * 58)), ...reeks(6).map(g => kader('g' + g, 50 + (g % 3) * 110, 55 + Math.floor(g / 3) * 58, 78, 42)), ...som([['a', '6'], ['p', '×'], ['b', '2'], ['u', '= 12']])]},
 {tekst:'Je verdeelt er 6 over 2 borden. Dat is delen.', items:[titel('eerlijk verdelen'), ...reeks(6).map(i => F(i, (i % 2 ? 252 : 72) + Math.floor(i / 2) * 38, 100, {fase:beurt(i, 6)})), kader('b0', 46, 66, 130, 68), kader('b1', 226, 66, 130, 68), ...som([['a', '6'], ['p', ':'], ['b', '2'], ['u', '= 3']])]}
], {stap:4600});

// ---- Deelbaar is een rechthoek zonder gat: 15 tegels ----
const tegel = (i, perRij, extra = {}) => ({soort:'stuk', id:'t' + i, x:200 - perRij * 18 + (i % perRij) * 36, y:20 + Math.floor(i / perRij) * 36, b:36, h:36, kleur:1, ...extra});
const tegels = animatie('Vijftien tegels in rijen van vier en in rijen van vijf.', [
 {tekst:'Je hebt 15 tegels. Kun je er een rechthoek van leggen?', items:reeks(15).map(i => ({...tegel(i, 8), x:20 + (i % 8) * 46, y:30 + Math.floor(i / 8) * 52}))},
 {tekst:'Probeer rijen van 4.', items:[...reeks(15).map(i => tegel(i, 4, {fase:beurt(Math.floor(i / 4), 4)})), ...som([['a', '4, 8, 12 …']])]},
 {tekst:'Er zit een gat in. Je houdt 3 tegels over, dus 15 is niet deelbaar door 4.', items:[...reeks(15).map(i => tegel(i, 4, {tint:i < 12 ? 1 : 2})), kader('g', 238, 130, 32, 32), ...som([['a', '15 : 4 = 3 rest'], ['b', '3', V2]], 212, 26)]},
 {tekst:'Probeer rijen van 5. Dat past precies.', items:[...reeks(15).map(i => tegel(i, 5, {fase:beurt(Math.floor(i / 5), 3)})), ...som([['a', '15 : 5 = 3']])]},
 {tekst:'Geen gat en geen rest: 15 is deelbaar door 5.', items:[...reeks(15).map(i => tegel(i, 5)), kader('r', 104, 14, 192, 120), ...som([['a', '15 is deelbaar door 5', {nadruk:true}]], 212, 26)]}
]);

// ---- ggd met zakjes, kgv met bussen ----
const snoep = (i, x, y, extra = {}) => stip('s' + i, x, y, {straal:10, ...extra}), koek = (i, x, y, extra = {}) => ({soort:'fiche', id:'k' + i, x, y, straal:9, vierkant:1, kleur:1, tint:2, ...extra});
const zakje = (n, b) => reeks(n).map(i => ({soort:'stuk', id:`z${n}-${i}`, x:200 - n * b / 2 + i * b + 5, y:44, b:b - 10, h:96, wit:0, lijn:2.5}));
const vul = (n, b, f = () => ({})) => [...reeks(8).map(i => { const g = i % n, r = Math.floor(i / n); return snoep(i, 200 - n * b / 2 + g * b + b / 2 + (r % 2 ? 13 : -13), 58 + Math.floor(r / 2) * 22, f(i)); }),
 ...reeks(12).map(i => { const g = i % n, r = Math.floor(i / n), per = 12 / n; return koek(i, 200 - n * b / 2 + g * b + b / 2 + ((r % 3) - 1) * 23, (per > 3 ? 106 : 114) + Math.floor(r / 3) * 21, f(i)); })];
const B = {x:30, b:340}, bx = m => B.x + m * B.b / 20;
const bus = (id, y, stap, tot, tint, extra = {}) => ({soort:'springer', id, x:B.x, y, b:18 * B.b / 20, stukken:18 / stap, v:tot / 18, hoog:26, tint, ...extra});
const as = [66, 146].flatMap(y => [{soort:'snede', id:'as' + y, x1:B.x, y1:y, x2:B.x + B.b, y2:y}]);
const min = (y, stap, n, vlak, fase) => reeks(n).map(i => tekst(`m${y}-${i}`, bx(stap * (i + 1)), y + 26, String(stap * (i + 1)), {grootte:18, vlak, ...(fase ? {fase:[(i + .8) / n, (i + 1) / n]} : {})}));
const samen = animatie('Snoepjes en koekjes worden over zakjes verdeeld. Daarna vertrekken twee bussen, om de 6 en om de 9 minuten.', [
 {tekst:'Je hebt 8 snoepjes en 12 koekjes. Je maakt zoveel mogelijk gelijke zakjes.', items:[...reeks(8).map(i => snoep(i, 60 + i * 40, 60)), ...reeks(12).map(i => koek(i, 35 + i * 30, 110))]},
 {tekst:'2 zakjes lukt. Kan het met meer?', items:[...zakje(2, 110), ...vul(2, 110), ...som([['a', '2 zakjes']], 206, 26)]},
 {tekst:'4 zakjes lukt ook. Meer kan niet. De grootste deler van 8 en 12 is 4.', items:[...zakje(4, 88), ...vul(4, 88), ...som([['a', 'ggd = 4', {nadruk:true}]], 206, 30)]},
 {tekst:'Nu iets anders. Bus A gaat om de 6 minuten, bus B om de 9. Ze vertrekken samen.', items:[...as, bus('A', 56, 6, 0, 1), bus('B', 136, 9, 0, 2), tekst('ta', 372, 40, 'A', {vlak:1}), tekst('tb', 372, 120, 'B', {vlak:2})]},
 {tekst:'Wanneer vertrekken ze weer tegelijk? Tel de sprongen.', items:[...as, bus('A', 56, 6, 18, 1), bus('B', 136, 9, 18, 2), ...min(66, 6, 3, 1, true), ...min(146, 9, 2, 2, true), tekst('ta', 372, 40, 'A', {vlak:1}), tekst('tb', 372, 120, 'B', {vlak:2})]},
 {tekst:'Na 18 minuten. Dat is het kleinste getal in allebei de tafels: het kgv.', items:[...as, bus('A', 56, 6, 18, 1), bus('B', 136, 9, 18, 2), ...min(66, 6, 3, 1), ...min(146, 9, 2, 2), kader('k', bx(18) - 20, 34, 40, 146), tekst('ta', 372, 40, 'A', {vlak:1, zicht:0}), tekst('tb', 372, 120, 'B', {vlak:2, zicht:0}), ...som([['a', 'kgv = 18', {nadruk:true}]], 218, 30)]}
], {stap:4800});

export default {'rk-winkel':winkel, 'rk-kassa':kassa, 'rk-zakken':zakken, 'rk-verhaal':verhaal, 'rk-kiezen':kiezen, 'rk-tegels':tegels, 'rk-samen':samen};
