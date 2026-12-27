// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Tafels en vermenigvuldigen", "Delen en rest" en "Kommagetallen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 28) => somrij(d, {y, grootte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const mens = (id, x, y, maat = .9, extra = {}) => ({soort:'poppetje', id, x, y, maat, ...extra});

// ---- 9 × 6 via 10 × 6: één doos eieren minder ----
const doos = (d, extra = {}) => vak('d' + d, 12 + (d % 5) * 76, 24 + Math.floor(d / 5) * 74, 70, 54, {kleur:0, wit:0, ...extra});
const ei = (d, n, extra = {}) => stip(`e${d}-${n}`, 12 + (d % 5) * 76 + 14 + (n % 3) * 21, 24 + Math.floor(d / 5) * 74 + 16 + Math.floor(n / 3) * 22, {straal:8, ...extra});
const eieren = (n, extra = () => ({})) => reeks(n).flatMap(d => [doos(d, extra(d)), ...reeks(6).map(k => ei(d, k, extra(d)))]);
const dozen = animatie('Tien dozen met elk zes eieren. Eén doos gaat weg.', [
 {tekst:'Weet je 9 × 6 niet? Denk eerst aan 10 × 6. Dat zijn 10 dozen van 6 eieren.', items:[...eieren(10), ...som([['a', '10 × 6 = 60', V1]])]},
 {tekst:'9 × 6 is één doos minder.', items:[...eieren(10, d => d === 9 ? {tint:2} : {}).map(it => it.id === 'd9' ? {...it, lijn:3} : it), kader('k', 310, 92, 82, 66), ...som([['b', '9 × 6 is 1 doos minder']], 214, 24)]},
 {tekst:'Haal die doos weg. Je haalt 6 eieren weg, niet 1.', items:[...eieren(10, d => d === 9 ? {tint:2, zicht:.2} : {}), ...som([['c', '60', V1], ['m', '−'], ['d', '6', V2]])]},
 {tekst:'60 − 6 = 54. Dus 9 × 6 = 54.', items:[...eieren(9), ...som([['e', '9 × 6 = 54', NADRUK]])]}
]);

// ---- Delen is teruglopen: 5 schalen van 6 broodjes ----
const schaal = (s, extra = {}) => vak('s' + s, 12 + s * 76, 116, 70, 56, {kleur:0, wit:0, ...extra}), bol = (i, p, extra = {}) => stip('b' + i, p[0], p[1], {straal:8, ...extra});
const opSchaal = i => { const s = Math.floor(i / 6), n = i % 6; return [12 + s * 76 + 14 + (n % 3) * 21, 134 + Math.floor(n / 3) * 21]; }, berg = i => [65 + (i % 10) * 30, 28 + Math.floor(i / 10) * 24];
const broodjes = animatie('Vijf schalen met zes broodjes worden één berg van dertig. Daarna worden de broodjes weer over schalen van zes verdeeld.', [
 {tekst:'5 schalen met 6 broodjes.', items:[...reeks(5).map(s => schaal(s)), ...reeks(30).map(i => bol(i, opSchaal(i))), ...som([['a', '5 × 6 = ?']])]},
 {tekst:'Leg alles bij elkaar: 5 × 6 = 30 broodjes.', items:[...reeks(5).map(s => schaal(s, {zicht:.3})), ...reeks(30).map(i => bol(i, berg(i), {fase:beurt(Math.floor(i / 6), 5)})), ...som([['b', '5 × 6 = 30', V1]])]},
 {tekst:'Nu andersom. Je hebt 30 broodjes en legt er steeds 6 op een schaal.', items:[...reeks(5).map(s => schaal(s)), ...reeks(30).map(i => bol(i, opSchaal(i), {tint:2, fase:beurt(Math.floor(i / 6), 5)})), ...reeks(5).map(s => tekst('n' + s, 47 + s * 76, 104, String(s + 1), {grootte:22, fase:[(s + .7) / 5, (s + 1) / 5]})), ...som([['c', '30 : 6 = ?']])]},
 {tekst:'Je vult weer 5 schalen. Dus 30 : 6 = 5. Delen is de keersom terug.', items:[...reeks(5).map(s => schaal(s)), ...reeks(30).map(i => bol(i, opSchaal(i), {tint:2})), ...reeks(5).map(s => tekst('n' + s, 47 + s * 76, 104, String(s + 1), {grootte:22})), ...som([['d', '30 : 6 = 5', NADRUK]])]}
]);

// ---- Rijen en kolommen: niet 3 + 6 maar 3 × 6 ----
const R = 40, raam = (r, k, extra = {}) => vak(`r${r}-${k}`, 90 + k * R, 44 + r * R, R, R, {kleur:0, ...extra}), ruiten = f => reeks(3).flatMap(r => reeks(6).map(k => raam(r, k, f(r, k))));
const ruitjes = animatie('Een raam met drie rijen van zes ruitjes. Eerst zijn alleen de randen gekleurd, daarna alle ruitjes.', [
 {tekst:'Een raam heeft 3 rijen met 6 ruitjes. Hoeveel ruitjes zijn dat?', items:[...ruiten(() => ({})), tekst('b', 210, 32, '6', {grootte:24}), tekst('l', 66, 112, '3', {grootte:24})]},
 {tekst:'3 + 6 telt alleen de rand: een zijkant en een bovenkant.', items:[...ruiten((r, k) => k === 0 ? {kleur:1, tint:2, fase:[0, .4]} : r === 0 ? {kleur:1, fase:[.4, 1]} : {}), tekst('b', 210, 32, '6', {grootte:24}), tekst('l', 66, 112, '3', {grootte:24}), ...som([['x', '3 + 6 ✗']])]},
 {tekst:'Je wilt alle ruitjes. In elke rij zitten er 6: 6, 12, 18.', items:[...ruiten(r => ({kleur:1, fase:beurt(r, 3)})), ...reeks(3).map(r => tekst('t' + r, 360, 72 + r * R, String(6 * (r + 1)), {grootte:22, fase:beurt(r, 3)})), tekst('b', 210, 32, '6', {grootte:24}), tekst('l', 66, 112, '3', {grootte:24})]},
 {tekst:'Dus 3 × 6 = 18 ruitjes.', items:[...ruiten(() => ({kleur:1})), ...reeks(3).map(r => tekst('t' + r, 360, 72 + r * R, String(6 * (r + 1)), {grootte:22})), tekst('b', 210, 32, '6', {grootte:24}), tekst('l', 66, 112, '3', {grootte:24}), ...som([['y', '3 × 6 = 18', NADRUK]])]}
]);

// ---- 23 × 14: twee stapels van 10 dozen en 3 losse dozen ----
const pak = (s, i, extra = {}) => vak(`p${s}-${i}`, 30 + s * 100, 160 - i * 15, 80, 15, {t:'14', letter:12, lijn:1.5, ...extra}), los = (i, extra = {}) => vak('l' + i, 262, 160 - i * 15, 80, 15, {tint:2, t:'14', letter:12, lijn:1.5, ...extra});
const stapels = animatie('Drieëntwintig dozen van veertien. Twintig staan op twee stapels van tien, drie staan los.', [
 {tekst:'Je hebt 23 dozen met 14 flesjes. Zet ze op stapels van 10.', items:[...reeks(2).flatMap(s => reeks(10).map(i => pak(s, i))), ...reeks(3).map(i => los(i)), tekst('n0', 70, 200, '10 dozen', {grootte:18}), tekst('n1', 170, 200, '10 dozen', {grootte:18}), tekst('n2', 302, 200, '3 dozen', {grootte:18})]},
 {tekst:'De 2 van 23 betekent 2 stapels, geen 2 dozen. 2 dozen zijn maar 28 flesjes.', items:[...reeks(2).flatMap(s => reeks(10).map(i => pak(s, i, i ? {zicht:.25} : {}))), ...reeks(3).map(i => los(i, {zicht:.25})), tekst('m', 120, 200, '2 × 14 = 28', {grootte:20, vlak:1}), tekst('mx', 210, 201, '✗', {grootte:22})]},
 {tekst:'Eén stapel is 10 × 14 = 140. Twee stapels zijn 280.', items:[...reeks(2).flatMap(s => reeks(10).map(i => pak(s, i, i ? {fase:beurt(i, 10)} : {}))), ...reeks(3).map(i => los(i, {zicht:.25})), tekst('q0', 70, 200, '140', {grootte:22, vlak:1}), tekst('q1', 170, 200, '140', {grootte:22, vlak:1}), tekst('q', 200, 232, '20 × 14 = 280', {grootte:22, fase:[.7, 1]})]},
 {tekst:'De 3 losse dozen: 3 × 14 = 42. Samen 280 + 42 = 322.', items:[...reeks(2).flatMap(s => reeks(10).map(i => pak(s, i))), ...reeks(3).map(i => los(i)), tekst('q0', 70, 200, '140', {grootte:22, vlak:1}), tekst('q1', 170, 200, '140', {grootte:22, vlak:1}), tekst('q2', 302, 200, '42', {grootte:22, vlak:2}), tekst('u', 200, 232, '23 × 14 = 322', {grootte:22, nadruk:true})]}
], {stap:4800});

// ---- Ontbrekende factor: rijen achter een gordijn ----
const kr = (i, extra = {}) => stip('k' + i, 60 + (i % 4) * 34, 40 + Math.floor(i / 4) * 27, {straal:11, ...extra}), nr = r => tekst('r' + r, 210, 47 + r * 27, String((r + 1) * 4), {grootte:20});
const gordijn = animatie('Rijen van vier knikkers verschijnen één voor één, tot er 24 zijn. Dat zijn zes rijen.', [
 {tekst:'? × 4 = 24. Je weet dat er 4 in een rij liggen en dat er samen 24 zijn. Hoeveel rijen zijn het?', items:[...reeks(4).map(i => kr(i)), nr(0), vak('g', 30, 56, 210, 142, {kleur:.35, tint:2, t:'?', letter:44}), ...somrij([['v', '?', V2], ['x', '× 4 = 24']], {x:316, y:110, grootte:24, ruimte:.3})]},
 {tekst:'Schuif het gordijn omlaag en tel met sprongen van 4 mee.', items:[...reeks(16).map(i => kr(i, i > 3 ? {fase:beurt(Math.floor(i / 4) - 1, 3)} : {})), ...reeks(4).map(r => ({...nr(r), ...(r ? {fase:beurt(r - 1, 3)} : {})})), vak('g', 30, 140, 210, 58, {kleur:.35, tint:2, t:'?', letter:44}), ...somrij([['v', '?', V2], ['x', '× 4 = 24']], {x:316, y:110, grootte:24, ruimte:.3})]},
 {tekst:'Bij 24 stop je. Je hebt 6 rijen gezien.', items:[...reeks(24).map(i => kr(i, i > 15 ? {fase:beurt(Math.floor(i / 4) - 4, 2)} : {})), ...reeks(6).map(r => ({...nr(r), ...(r > 3 ? {fase:beurt(r - 4, 2)} : {})})), ...somrij([['v', '6', V2], ['x', '× 4 = 24']], {x:316, y:110, grootte:24, ruimte:.3})]},
 {tekst:'Je zocht dus hoe vaak 4 in 24 past. Dat is delen: 24 : 4 = 6. Je trekt er niets af.', items:[...reeks(24).map(i => kr(i)), ...reeks(6).map(r => kader('o' + r, 44, 28 + r * 27, 136, 24, {fase:beurt(r, 6)})), ...reeks(6).map(r => tekst('n' + r, 24, 47 + r * 27, String(r + 1), {grootte:18, fase:beurt(r, 6)})), tekst('d', 310, 110, '24 : 4 = 6', {grootte:26, nadruk:true})]}
], {stap:4800});

// ---- Twee soorten delen: 12 koekjes met 3 kinderen, of 3 per zakje ----
const koek = (i, x, y, extra = {}) => stip('k' + i, x, y, {straal:10, ...extra}), blik = i => [90 + (i % 6) * 44, 36 + Math.floor(i / 6) * 28];
const bijKind = i => [70 + (i % 3) * 130 - 18 + (Math.floor(i / 3) % 2) * 36, 172 + Math.floor(i / 6) * 24], inZak = i => { const z = Math.floor(i / 3); return [22 + z * 98 + 14 + (i % 3) * 25, 130]; };
const koekjes = animatie('Twaalf koekjes worden eerst verdeeld over drie kinderen en daarna ingepakt met drie per zakje.', [
 {tekst:'Je hebt 12 koekjes. Er zijn 3 kinderen. Deel ze uit: om de beurt één.', items:[...reeks(12).map(i => koek(i, ...blik(i))), ...reeks(3).map(k => mens('m' + k, 70 + k * 130, 124))]},
 {tekst:'Elk kind krijgt er 4. Je vond hoeveel er bij één kind liggen.', items:[...reeks(12).map(i => koek(i, ...bijKind(i), {fase:beurt(i, 12)})), ...reeks(3).map(k => mens('m' + k, 70 + k * 130, 124)), tekst('a', 200, 50, '12 : 3 = 4 per kind', {grootte:24, nadruk:true, fase:[.8, 1]})]},
 {tekst:'Nog een keer 12 koekjes. Nu doe je er 3 in een zakje.', items:[...reeks(12).map(i => koek(i, ...inZak(i), {tint:2, fase:beurt(Math.floor(i / 3), 4)})), ...reeks(4).map(z => vak('z' + z, 22 + z * 98, 104, 80, 52, {kleur:0, wit:0, fase:beurt(z, 4)}))]},
 {tekst:'Je vult 4 zakjes. Dezelfde som, maar nu vond je hoeveel zakjes het zijn.', items:[...reeks(12).map(i => koek(i, ...inZak(i), {tint:2})), ...reeks(4).map(z => vak('z' + z, 22 + z * 98, 104, 80, 52, {kleur:0, wit:0})), ...reeks(4).map(z => tekst('n' + z, 62 + z * 98, 184, String(z + 1), {grootte:22, fase:beurt(z, 4)})), tekst('b', 200, 50, '12 : 3 = 4 zakjes', {grootte:24, nadruk:true})]}
], {stap:5000});

// ---- Groot delen met geld: 84 euro met z'n drieën ----
const tien = (i, x, y, extra = {}) => vak('t' + i, x, y, 40, 22, {t:'10', letter:14, ...extra}), een = (i, x, y, extra = {}) => stip('e' + i, x, y, {straal:9, tint:2, t:'1', letter:12, ...extra});
const PX = k => 72 + k * 128, drie = reeks(3).map(k => mens('m' + k, PX(k), 96, .8)), bijT = i => [PX(i % 3) - 42 + Math.floor(i / 3) * 44, 134], E8 = i => [PX(i % 3) - 33 + (Math.floor(i / 3) % 4) * 22, 176 + Math.floor(i / 12) * 22];
const erfenis = animatie('Acht tientjes en vier losse euro’s worden over drie mensen verdeeld. Twee tientjes worden gewisseld.', [
 {tekst:'Verdeel 84 euro over 3 mensen. Dat zijn 8 tientjes en 4 losse euro’s.', items:[...reeks(8).map(i => tien(i, 20 + i * 44, 14)), ...reeks(4).map(i => een(i, 32 + i * 24, 54)), ...drie]},
 {tekst:'Deel eerst de tientjes uit. Iedereen krijgt er 2. Er blijven 2 tientjes over.', items:[...reeks(8).map(i => i < 6 ? tien(i, ...bijT(i), {fase:beurt(i, 6)}) : tien(i, 20 + i * 44, 14)), ...reeks(4).map(i => een(i, 32 + i * 24, 54)), ...drie]},
 {tekst:'Wissel die 2 tientjes voor losse euro’s. Je hebt dan 20 + 4 = 24 euro’s.', items:[...reeks(6).map(i => tien(i, ...bijT(i))), ...reeks(24).map(i => een(i, 34 + (i % 12) * 30, 20 + Math.floor(i / 12) * 26, i > 3 ? {begin:{x:i % 2 ? 304 : 348, y:25, zicht:0}, fase:beurt(i - 4, 20)} : {})), ...drie]},
 {tekst:'Deel ook die uit: 24 : 3 = 8. Iedereen krijgt 2 tientjes en 8 euro’s. Dus 84 : 3 = 28.', items:[...reeks(6).map(i => tien(i, ...bijT(i))), ...reeks(24).map(i => een(i, ...E8(i), {fase:beurt(i, 24)})), ...drie, tekst('u', 200, 48, '84 : 3 = 28', {grootte:28, nadruk:true, fase:[.85, 1]})]}
], {stap:5000});

// ---- Rest te groot: 23 eieren in dozen van 4 ----
const D4 = d => 14 + d * 63, bak = (d, extra = {}) => vak('d' + d, D4(d), 84, 56, 56, {kleur:0, wit:0, ...extra}), egg = (i, p, extra = {}) => stip('e' + i, p[0], p[1], {straal:9, ...extra}), inBak = i => [D4(Math.floor(i / 4)) + 16 + (i % 2) * 24, 100 + Math.floor((i % 4) / 2) * 24], naast = i => [40 + (i - 16) * 34, 46];
const teveel = animatie('Drieëntwintig eieren in doosjes van vier. Er zijn eerst zeven over, en dan nog drie.', [
 {tekst:'Je doet 23 eieren in doosjes van 4. Je hebt er 4 gevuld. Rest 7?', items:[...reeks(4).map(d => bak(d)), ...reeks(23).map(i => i < 16 ? egg(i, inBak(i)) : egg(i, naast(i), {tint:2})), ...som([['a', '4 doosjes, rest'], ['b', '7', V2]])]},
 {tekst:'Kijk naar die 7. Daar kun je nog een doosje mee vullen, want 7 is meer dan 4.', items:[...reeks(4).map(d => bak(d)), ...reeks(23).map(i => i < 16 ? egg(i, inBak(i)) : egg(i, naast(i), {tint:2})), kader('k', 26, 32, 130, 28), bak(4, {zicht:.5}), ...som([['a', '4 doosjes, rest'], ['b', '7', V2], ['x', '✗']])]},
 {tekst:'Vul het vijfde doosje. Nu zijn er 3 over.', items:[...reeks(5).map(d => bak(d)), ...reeks(23).map(i => i < 20 ? egg(i, inBak(i), i > 15 ? {fase:beurt(i - 16, 4)} : {}) : egg(i, naast(i), {tint:2})), ...som([['c', '5 doosjes, rest'], ['d', '3', V2]])]},
 {tekst:'Met 3 eieren vul je geen doosje meer. De rest is kleiner dan 4. Nu ben je klaar.', items:[...reeks(5).map(d => bak(d)), ...reeks(23).map(i => i < 20 ? egg(i, inBak(i)) : egg(i, naast(i), {tint:2})), ...som([['e', '5 × 4 + 3 = 23', NADRUK]])]}
], {stap:4600});

// ---- Eén deling, drie vragen: 22 foto's, 5 per bladzijde ----
const B5 = b => 12 + b * 77, blad = (b, extra = {}) => vak('b' + b, B5(b), 40, 70, 96, {kleur:0, wit:0, ...extra}), foto = (i, extra = {}) => { const b = Math.floor(i / 5), n = i % 5; return vak('f' + i, B5(b) + 8 + (n % 2) * 29, 48 + Math.floor(n / 2) * 29, 24, 21, {lijn:1.5, ...extra}); };
const album = animatie('Tweeëntwintig foto’s met vijf op een bladzijde. Er zijn vier volle bladzijden en op de vijfde staan er twee.', [
 {tekst:'Je plakt 22 foto’s in een album. Op één bladzijde passen er 5. 22 : 5 = 4 rest 2.', items:[...reeks(5).map(b => blad(b)), ...reeks(22).map(i => foto(i)), ...som([['a', '22 : 5 = 4 rest 2']])]},
 {tekst:'Vraag 1: hoeveel bladzijden zijn vol? Kijk naar de volle: 4.', items:[...reeks(5).map(b => blad(b, b < 4 ? {lijn:4} : {zicht:.3})), ...reeks(22).map(i => foto(i, i > 19 ? {zicht:.3} : {})), ...som([['b', 'vol:'], ['c', '4', V1]])]},
 {tekst:'Vraag 2: hoeveel foto’s staan er op de laatste bladzijde? Dat is de rest: 2.', items:[...reeks(5).map(b => blad(b, b < 4 ? {zicht:.3} : {})), ...reeks(22).map(i => foto(i, i > 19 ? {tint:2} : {zicht:.3})), ...som([['d', 'rest:'], ['e', '2', V2]])]},
 {tekst:'Vraag 3: hoeveel bladzijden heb je nodig? Alle foto’s moeten erin, dus ook die laatste twee: 5.', items:[...reeks(5).map(b => blad(b, {lijn:4})), ...reeks(22).map(i => foto(i, i > 19 ? {tint:2} : {})), ...som([['f', 'nodig: 4 + 1 = 5', NADRUK]])]}
], {stap:4800});

// ---- De nul houdt een plek vrij: 3,05 en 3,50 euro ----
const kol = [70, 200, 330], koppen = ['euro’s', 'dubbeltjes', 'centen'].map((t, i) => tekst('k' + i, kol[i], 30, t, {grootte:18, vet:false}));
const munt = (id, k, i, y, tint = 1, extra = {}) => stip(id, kol[k] + [-44 + i * 44, -52 + i * 26, -52 + i * 26][k], y, {straal:[20, 12, 12][k], tint, t:['€ 1', '10', '1'][k], letter:[14, 11, 12][k], ...extra});
const bedrag = (id, y, d, t, tint, nul) => [...reeks(3).map(i => munt(id + 'e' + i, 0, i, y)), ...reeks(d).map(i => munt(id + 'm' + i, t, i, y, tint)), ...(nul === undefined ? [] : [tekst(id + 'nul', kol[nul], y + 9, '0', {grootte:26, nadruk:true})])];
const nul = animatie('Drie euro en vijf cent naast drie euro en vijf dubbeltjes. De nul staat op de plek die leeg is.', [
 {tekst:'Je hebt 3 euro en 5 centen. Hoe schrijf je dat op? 3,5?', items:[...koppen, ...bedrag('a', 76, 5, 2, 1), ...som([['x', '3,5 ?']])]},
 {tekst:'Er zijn geen dubbeltjes. Zet op die plek een 0: 3,05.', items:[...koppen, ...bedrag('a', 76, 5, 2, 1, 1), ...som([['y', '3,05', V1]])]},
 {tekst:'3,50 is iets anders: 3 euro en 5 dubbeltjes.', items:[...koppen, ...bedrag('a', 76, 5, 2, 1, 1), ...bedrag('b', 146, 5, 1, 2, 2), ...som([['y', '3,05', V1], ['en', 'en'], ['z', '3,50', V2]])]},
 {tekst:'Zonder de nul schuift de 5 naar een andere plek. Dan is hij 10 keer zoveel waard.', items:[...koppen, ...bedrag('a', 76, 5, 2, 1, 1), ...bedrag('b', 146, 5, 1, 2, 2), kader('w1', 266, 58, 128, 36), kader('w2', 136, 128, 128, 36), ...som([['p', '5 cent', V1], ['q', 'of'], ['r', '50 cent', V2]])]}
]);

// ---- Langer is niet groter: 0,3 en 0,25 meter lint ----
const M = 11, L0 = 30, lint = (id, y, n, tint, extra = {}) => vak(id, L0, y, n * M, 32, {tint, ...extra});
const meet = [vak('lin', L0, 104, 30 * M, 30, {kleur:0, lijn:2}), ...reeks(31).map(i => ({...streep('c' + i, L0 + i * M, 104, L0 + i * M, i % 10 ? 111 : 120)})), ...[10, 20, 30].map(v => tekst('l' + v, L0 + v * M - (v === 30 ? 12 : 0), 150, String(v), {grootte:16, vet:false}))];
const linten = animatie('Een lint van 0,3 meter en een lint van 0,25 meter langs een liniaal van 30 centimeter.', [
 {tekst:'Wat is langer: 0,3 meter of 0,25 meter? 25 lijkt meer dan 3.', items:[...somrij([['a', '0,3 m', V1], ['q', 'of'], ['b', '0,25 m', V2]], {y:60, grootte:34})]},
 {tekst:'0,3 meter is 3 tienden. Een tiende meter is 10 centimeter. Dus 30 centimeter.', items:[...meet, lint('a', 64, 30, 1, {begin:{b:0, zicht:1}}), tekst('ta', 200, 46, '0,3 m = 30 cm', {grootte:24, vlak:1})]},
 {tekst:'0,25 meter is 25 honderdsten: 25 centimeter.', items:[...meet, lint('a', 64, 30, 1), tekst('ta', 200, 46, '0,3 m = 30 cm', {grootte:24, vlak:1}), lint('b', 160, 25, 2, {begin:{b:0, zicht:1}}), tekst('tb', 200, 220, '0,25 m = 25 cm', {grootte:24, vlak:2})]},
 {tekst:'0,3 is langer. Schrijf het als 0,30. Dan zie je het meteen: 30 is meer dan 25.', items:[...meet, lint('a', 64, 30, 1), lint('b', 160, 25, 2), kader('k', L0 + 25 * M, 158, 5 * M, 36), tekst('u1', 200, 46, '0,30', {grootte:28, vlak:1}), tekst('u2', 200, 222, '0,25', {grootte:28, vlak:2})]}
]);

// ---- Niet in stapjes afronden: 2,46 naar een heel getal ----
const X0 = 40, XB = 320, px = v => X0 + (v - 2) * XB, lijn = [streep('as', 30, 150, 372, 150), ...reeks(11).map(i => streep('t' + i, px(2 + i / 10), i % 5 ? 144 : 138, px(2 + i / 10), i % 5 ? 156 : 162)), ...[[2, '2'], [2.5, '2,5'], [3, '3']].map(([v, t]) => tekst('v' + t, px(v), 184, t, {grootte:22}))];
const bal = (v, extra = {}) => stip('bal', px(v), 138, {straal:11, ...extra}), boog = (id, a, b, tint, extra = {}) => ({soort:'hop', id, x1:px(a), x2:px(b), y:132, n:1, v:1, hoog:34, bal:0, tint, begin:{v:0, zicht:1}, ...extra});
const stapjes = animatie('Het getal 2,46 op een lijn van 2 tot 3. Het ligt net links van het midden.', [
 {tekst:'Rond 2,46 af op een heel getal. Het wordt 2 of 3.', items:[...lijn, bal(2.46), tekst('g', px(2.46), 104, '2,46', {grootte:24, vlak:1})]},
 {tekst:'In stapjes gaat het mis. Eerst 2,46 → 2,5 en dan 2,5 → 3.', items:[...lijn, bal(3, {tint:2, fase:[.1, .9]}), {...boog('h1', 2.46, 2.5, 2), hoog:16, fase:[0, .4]}, {...boog('h2', 2.5, 3, 2), fase:[.4, .9]}, tekst('f', 200, 50, '2,46 → 2,5 → 3 ✗', {grootte:26})]},
 {tekst:'Kijk waar 2,46 echt ligt: links van het midden. Hij ligt dus dichter bij 2.', items:[...lijn, bal(2.46), {soort:'lijnstuk', id:'mid', x1:px(2.5), x2:px(2.5), y1:60, y2:164}, tekst('g', px(2.46) - 30, 104, '2,46', {grootte:24, vlak:1}), tekst('m', px(2.5), 50, 'midden', {grootte:18})]},
 {tekst:'Kijk in één keer naar het cijfer achter de 2. Dat is een 4, dus het blijft 2.', items:[...lijn, bal(2, {fase:[.1, .9]}), boog('h3', 2.46, 2, 1, {fase:[.1, .9]}), {soort:'lijnstuk', id:'mid', x1:px(2.5), x2:px(2.5), y1:60, y2:164}, tekst('u', 200, 222, '2,46 wordt 2', {grootte:26, nadruk:true})]}
], {stap:4600});

// ---- Keer 10: elke munt wordt tien keer zoveel waard ----
const kolommen = ['euro’s', 'dubbeltjes', 'centen'].map((t, i) => tekst('k' + i, kol[i], 34, t, {grootte:18, vet:false}));
const geld = (id, k, i, van) => stip(id, k ? kol[k] + (i - 2) * [0, 28, 25][k] : 26 + i * 44, 92, {straal:[20, 14, 12][k], t:['€ 1', '10', '1'][k], letter:[13, 12, 12][k], ...van});
const x10 = (id, x, extra = {}) => ({soort:'pijl', id, x1:x, x2:x - 64, y1:142, y2:142, t:'× 10', ...extra});
const keertien = animatie('Drie dubbeltjes en vijf centen worden keer tien drie euro’s en vijf dubbeltjes.', [
 {tekst:'Je hebt 0,35 euro: 3 dubbeltjes en 5 centen.', items:[...kolommen, ...reeks(3).map(i => geld('d' + i, 1, i + 1)), ...reeks(5).map(i => geld('c' + i, 2, i, {tint:2})), ...som([['a', '0,35']], 200, 32)]},
 {tekst:'Doe het geld keer 10. Tien keer een dubbeltje is een euro. De 3 schuift een plek op.', items:[...kolommen, ...reeks(3).map(i => geld('d' + i, 0, i, {fase:beurt(i, 3)})), ...reeks(5).map(i => geld('c' + i, 2, i, {tint:2})), x10('p1', 166), ...som([['a1', '0,35 × 10']], 200, 32)]},
 {tekst:'Tien keer een cent is een dubbeltje. Je hebt nu 3 euro’s en 5 dubbeltjes: 3,50.', items:[...kolommen, ...reeks(3).map(i => geld('d' + i, 0, i)), ...reeks(5).map(i => geld('c' + i, 1, i, {tint:2, fase:beurt(i, 5)})), x10('p1', 166, {zicht:.4}), x10('p2', 298), ...som([['b', '0,35 × 10 = 3,5', NADRUK]], 200, 30)]},
 {tekst:'Zet je alleen een nul achter 0,35? Dan staat er 0,350. Dat is nog steeds 35 cent.', items:[...kolommen, ...reeks(3).map(i => geld('d' + i, 1, i + 1)), ...reeks(5).map(i => geld('c' + i, 2, i, {tint:2})), ...som([['c', '0,350 = 0,35']], 200, 30)]}
], {stap:4800});

// ---- 2/5 euro: vijf munten van 20 cent ----
const F = i => 56 + i * 72, stuk20 = (i, extra = {}) => stip('m' + i, F(i), 70, {straal:28, kleur:i < 2 ? 1 : 0, t:'20', letter:20, ...extra});
const vijfde = animatie('Eén euro wordt gewisseld voor vijf munten van 20 cent. Twee daarvan zijn samen 40 cent.', [
 {tekst:'Hoeveel is 2/5 euro? Begin met 1 euro.', items:[stip('e', 200, 80, {straal:44, t:'€ 1', letter:26}), ...som([['a', '2/5 euro = ?']])]},
 {tekst:'Verdeel hem in 5 gelijke delen. 100 cent : 5 = 20 cent.', items:[...reeks(5).map(i => stuk20(i, {kleur:0, begin:{x:200, y:80, zicht:0}, fase:beurt(i, 5)})), ...som([['b', '1/5 = 20 cent']])]},
 {tekst:'Neem er 2: 20 + 20 = 40 cent.', items:[...reeks(5).map(i => stuk20(i, i < 2 ? {fase:beurt(i, 2)} : {zicht:.4})), kader('k', 22, 34, 142, 72, {fase:[.6, 1]}), ...som([['c', '2/5 = 40 cent']])]},
 {tekst:'40 cent schrijf je als 0,40 euro. Dus 2/5 = 0,4. En niet 2,5.', items:[...reeks(5).map(i => stuk20(i, i < 2 ? {} : {zicht:.4})), ...reeks(4).map(i => stip('d' + i, 146 + i * 36, 142, {straal:14, t:'10', letter:13, fase:beurt(i, 4)})), ...som([['d', '2/5 = 0,40 = 0,4', NADRUK]])]}
]);

export default {
 'rk-eierdozen':dozen, 'rk-broodjes':broodjes, 'rk-ruitjes':ruitjes, 'rk-stapels':stapels, 'rk-gordijn':gordijn, 'rk-koekjes':koekjes, 'rk-samen-delen':erfenis, 'rk-rest-te-groot':teveel, 'rk-fotoalbum':album,
 'rk-plek-vrij':nul, 'rk-linten':linten, 'rk-stapjes':stapjes, 'rk-keer-tien':keertien, 'rk-twee-vijfde':vijfde
};
