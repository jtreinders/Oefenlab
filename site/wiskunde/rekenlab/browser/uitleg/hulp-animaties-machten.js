// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Machten, wortels en grote getallen" en "Schatten en rekenmachine". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst, somrij, stip, kader, streep, V1, V2, NADRUK} from './bouwstenen.js';

const som = (d, y = 214, grootte = 30) => somrij(d, {y, grootte});
const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});

// ---- Machten: een bacterie deelt zich steeds in tweeën ----
const plek = (i, n) => { const g = 340 / n; return {x:30 + g * (i + .5), y:92}; };
const bac = (n, vorig) => reeks(n).map(i => stip('b' + (n === 1 ? 0 : i), plek(i, n).x, 92, {straal:[0, 26, 24, 0, 20, 0, 0, 0, 16][n] || 9, tint:i % 2 && vorig ? 2 : 1, ...(vorig ? {begin:{x:plek(Math.floor(i / 2), vorig).x, zicht:Math.floor(i / 2) * 2 === i ? 1 : 0}} : {})}));
// Elke bacterie i wordt 2i en 2i + 1. Nieuwe id's per ronde, zodat ze uit hun moeder komen.
const ronde = (k, nieuw = true) => bac(2 ** k, nieuw && k ? 2 ** (k - 1) : 0).map((it, i) => ({...it, id:`r${k}-${i}`, tint:1}));
const teller = (k, t) => tekst('ronde' + k, 200, 36, t, {grootte:22});
const delen = animatie('Eén bacterie deelt zich in tweeën. Elke ronde zijn er twee keer zoveel: 1, 2, 4, 8, 16.', [
 {tekst:'Hier is 1 bacterie. Ze heeft zich nog 0 keer gedeeld: 2⁰ = 1.', items:[teller(0, '0 keer gedeeld'), ...ronde(0), ...som([['a', '2⁰ = 1']])]},
 {tekst:'Ze deelt zich in tweeën. Nu zijn er 2.', items:[teller(1, '1 keer gedeeld'), ...ronde(1), ...som([['b', '2¹ = 2']])]},
 {tekst:'Elke bacterie deelt zich weer. Er komen er niet 2 bij, het worden er 2 keer zoveel: 4.', items:[teller(2, '2 keer gedeeld'), ...ronde(2), ...som([['c', '2² = 2 × 2 = 4']], 214, 28)]},
 {tekst:'Na de derde keer zijn het er 8. En 2 × 3 is maar 6.', items:[teller(3, '3 keer gedeeld'), ...ronde(3), ...som([['d', '2³ = 2 × 2 × 2 = 8']], 214, 28)]},
 {tekst:'Na de vierde keer 16. De exponent telt hoe vaak je verdubbelt.', items:[teller(4, '4 keer gedeeld'), ...ronde(4), ...som([['e', '2⁴ = 2 × 2 × 2 × 2 = 16', NADRUK]], 214, 26)]}
], {stap:4800});

// ---- Wortels: 16 tegels, de helft of een vierkant ----
const tegel = (i, p, extra = {}) => vak('t' + i, p.x, p.y, 34, 34, {lijn:1.5, tint:i < 8 ? 1 : 2, ...extra});
const twee = i => ({x:64 + (i % 8) * 34, y:60 + Math.floor(i / 8) * 34}), vier = i => ({x:132 + (i % 4) * 34, y:36 + Math.floor(i / 4) * 34});
const tuin = animatie('Zestien tegels liggen eerst in twee rijen van acht en daarna in een vierkant van vier bij vier.', [
 {tekst:'Je hebt 16 tegels. Hoeveel is √16? Is dat de helft, dus 8?', items:[...reeks(16).map(i => tegel(i, twee(i), {tint:1})), ...som([['a', '√16 = ?']])]},
 {tekst:'16 : 2 = 8 geeft 2 rijen van 8. Dat is geen vierkant.', items:[...reeks(16).map(i => tegel(i, twee(i))), tekst('r', 40, 104, '2', {grootte:24}), tekst('k', 200, 50, '8', {grootte:24}), ...som([['b', '2 × 8 = 16']])]},
 {tekst:'Bij een wortel zoek je een vierkant: evenveel rijen als kolommen.', items:[...reeks(16).map(i => tegel(i, vier(i), {tint:1, fase:beurt(i, 16)})), ...som([['c', '? × ? = 16']])]},
 {tekst:'4 rijen van 4. Dus √16 = 4, want 4 × 4 = 16.', items:[...reeks(16).map(i => tegel(i, vier(i), {tint:1})), tekst('r4', 112, 112, '4', {grootte:26, nadruk:true}), tekst('k4', 200, 26, '4', {grootte:26, nadruk:true}), ...som([['d', '√16 = 4', NADRUK]])]}
]);

// ---- 2,3 duizend: blokken van 1000 en platen van 100 ----
const duizend = (i, extra = {}) => ({soort:'kubus', id:'d' + i, x:20 + i * 84, y:62, maat:60, diep:12, ...extra});
const plaat = (i, x, y, extra = {}) => vak('p' + i, x, y, 40, 40, {t:'100', letter:14, tint:2, ...extra});
const rijtje = i => [188 + (i % 5) * 41, 48 + Math.floor(i / 5) * 41];
const blokken = animatie('Twee blokken van duizend en een derde blok dat in tien platen van honderd wordt verdeeld.', [
 {tekst:'Hoeveel is 2,3 duizend? Je hebt 2 hele blokken van 1000.', items:[duizend(0), duizend(1), tekst('n0', 50, 98, '1000', {grootte:20}), tekst('n1', 134, 98, '1000', {grootte:20}), ...som([['a', '2,3 duizend']])]},
 {tekst:'En nog 0,3 van een blok. Verdeel een blok van 1000 in 10 platen van 100.', items:[duizend(0), duizend(1), tekst('n0', 50, 98, '1000', {grootte:20}), tekst('n1', 134, 98, '1000', {grootte:20}), ...reeks(10).map(i => plaat(i, ...rijtje(i), {kleur:0, fase:beurt(i, 10)})), ...som([['a', '2,3 duizend']])]},
 {tekst:'0,3 is 3 van die 10 platen. Dat is 300.', items:[duizend(0), duizend(1), tekst('n0', 50, 98, '1000', {grootte:20}), tekst('n1', 134, 98, '1000', {grootte:20}), ...reeks(10).map(i => plaat(i, ...rijtje(i), {kleur:i < 3 ? 1 : 0, zicht:i < 3 ? 1 : .35, fase:i < 3 ? beurt(i, 3) : [0, .3]})), ...som([['b', '0,3 × 1000 = 300', V2]])]},
 {tekst:'Samen 2000 + 300 = 2300. Je zet dus niet zomaar drie nullen achter 23.', items:[duizend(0), duizend(1), tekst('n0', 50, 98, '1000', {grootte:20}), tekst('n1', 134, 98, '1000', {grootte:20}), ...reeks(3).map(i => plaat(i, ...rijtje(i))), ...som([['c', '2000', V1], ['p', '+'], ['d', '300', V2], ['u', '= 2300', NADRUK]])]}
]);

// ---- Schatten met tientallen: 20 mensen betalen elk 30 euro ----
const mens = i => ({soort:'poppetje', id:'m' + i, x:28 + (i % 10) * 24, y:28 + Math.floor(i / 10) * 84, maat:.7});
const briefje = (i, extra = {}) => { const g = Math.floor(i / 10), k = i % 10, r = Math.floor(g / 3); return vak('b' + i, 18 + k * 24, 58 + r * 84 + (g % 3) * 12, 20, 9, {lijn:1, ...extra}); };
const honderd = (g, extra = {}) => vak('h' + g, 290, 54 + Math.floor(g / 3) * 84 + (g % 3) * 17 - 6, 56, 16, {tint:2, t:'100', letter:13, ...extra});
const tientjes = animatie('Twintig mensen betalen elk drie tientjes. Tien tientjes worden samen een briefje van honderd.', [
 {tekst:'20 mensen betalen elk 30 euro. Is dat samen 60, 600 of 6000 euro?', items:[...reeks(20).map(mens), ...som([['a', '20', V1], ['k', '×'], ['b', '30', V2]], 224)]},
 {tekst:'30 euro is 3 tientjes. Iedereen legt 3 briefjes van 10 neer.', items:[...reeks(20).map(mens), ...reeks(60).map(i => briefje(i, {fase:beurt(Math.floor(i / 10), 6)})), ...som([['c', '30 = 3 tientjes']], 224)]},
 {tekst:'20 mensen zijn 2 rijen van 10. Tien tientjes zijn samen 100 euro.', items:[...reeks(20).map(mens), ...reeks(60).map(i => briefje(i)), kader('k', 12, 52, 250, 18, {fase:[0, .3]}), honderd(0, {begin:{x:150, zicht:0}, fase:[.4, 1]}), ...som([['d', '10 × 10 = 100']], 224)]},
 {tekst:'Dat krijg je 2 × 3 = 6 keer. Dus 600 euro.', items:[...reeks(20).map(mens), ...reeks(60).map(i => briefje(i, {zicht:.4})), ...reeks(6).map(g => honderd(g, g ? {begin:{x:150, zicht:0}, fase:beurt(g - 1, 5)} : {})), ...som([['a', '20', V1], ['k', '×'], ['b', '30', V2], ['u', '= 600', NADRUK]], 224)]}
]);

// ---- Schatten of precies? Drie boodschappen onder een grens van 10 euro ----
const E = 17, onder = 184, prijs = [2.95, 3.9, 1.95], rond = [3, 4, 2], naam = ['brood', 'kaas', 'melk'];
const cumulatief = (p, i) => p.slice(0, i).reduce((a, b) => a + b, 0), euro = v => '€ ' + v.toFixed(2).replace('.', ',');
const pot = (x, lab) => [streep('v' + x, x, onder, x + 90, onder), tekst('l' + x, x + 45, 208, lab, {grootte:18, vet:false})];
const tint = i => i === 1 ? 2 : i === 2 ? 3 : 1;
const los = (i, extra = {}) => vak('p' + i, 14, 44 + i * 48, 96, 36, {tint:tint(i), t:euro(prijs[i]), letter:18, ...extra});
const stapel = (id, x, p, i, extra = {}) => vak(id + i, x, onder - cumulatief(p, i + 1) * E, 90, p[i] * E, {tint:tint(i), t:id === 'r' ? String(p[i]) : p[i].toFixed(2).replace('.', ','), letter:18, ...extra});
const tien = [streep('tien', 146, onder - 10 * E, 390, onder - 10 * E, {nadruk:1}), tekst('t10', 372, onder - 10 * E + 20, '10', {grootte:20, nadruk:true})];
const kassa = animatie('Drie prijzen worden afgerond en gestapeld onder een grens van 10 euro. Daarna worden ze precies opgeteld.', [
 {tekst:'Je hebt 10 euro bij je. Is dat genoeg voor deze drie boodschappen?', items:[...reeks(3).map(i => los(i)), ...tien, ...pot(150, 'ongeveer')]},
 {tekst:'Je wilt alleen weten of het past. Dan is schatten genoeg: 3 + 4 + 2 = 9 euro.', items:[...reeks(3).map(i => los(i)), ...tien, ...pot(150, 'ongeveer'), ...reeks(3).map(i => stapel('r', 150, rond, i, {begin:{x:14, y:44 + i * 48, zicht:0}, fase:beurt(i, 3)}))]},
 {tekst:'Het blijft onder de 10. Je kunt naar de kassa. Een rekenmachine was niet nodig.', items:[...reeks(3).map(i => los(i)), ...tien, ...pot(150, 'ongeveer'), ...reeks(3).map(i => stapel('r', 150, rond, i)), tekst('ok', 195, 236, '9 is genoeg', {grootte:18, nadruk:true})]},
 {tekst:'De kassa moet het wél precies weten. Dan pak je papier of een rekenmachine: 8,80 euro.', items:[...reeks(3).map(i => los(i)), ...tien, ...pot(150, 'ongeveer'), ...pot(262, 'precies'), ...reeks(3).map(i => stapel('r', 150, rond, i)), ...reeks(3).map(i => stapel('q', 262, prijs, i, {fase:beurt(i, 3)})), tekst('ok', 195, 236, '9 is genoeg', {grootte:18, nadruk:true}), tekst('pr', 307, 236, '8,80', {grootte:18, nadruk:true})]}
], {stap:4800});

// ---- Haakjes: pizza van 12 euro en drinken van 8 euro delen met z'n vieren ----
const munt = (i, x, y, extra = {}) => stip('m' + i, x, y, {straal:10, tint:i < 12 ? 1 : 2, t:'1', letter:12, ...extra});
const thuis = i => i < 12 ? [36 + (i % 6) * 24, 52 + Math.floor(i / 6) * 26] : [248 + (i - 12) % 4 * 24, 52 + Math.floor((i - 12) / 4) * 26];
const vriend = k => ({soort:'poppetje', id:'v' + k, x:52 + k * 98, y:128, maat:.9});
const elk = i => { const k = i % 4, r = Math.floor(i / 4); return [52 + k * 98 - 24 + (r % 3) * 24, 176 + Math.floor(r / 3) * 24]; };
const elk2 = i => { const k = (i - 12) % 4, r = Math.floor((i - 12) / 4); return i < 12 ? [22 + (i % 4) * 21, 168 + Math.floor(i / 4) * 21] : k ? [52 + k * 98 - 10 + r * 21, 168] : [22 + r * 21, 228]; };
const labels = [tekst('l1', 96, 30, 'pizza 12', {grootte:18, vlak:1}), tekst('l2', 284, 30, 'drinken 8', {grootte:18, vlak:2})];
const rekening = animatie('Vier vrienden delen 12 euro voor pizza en 8 euro voor drinken. Eerst alles samen, daarna alleen het drinken.', [
 {tekst:'Vier vrienden kopen pizza voor 12 euro en drinken voor 8 euro. Ze delen alles.', items:[...labels, ...reeks(20).map(i => munt(i, ...thuis(i))), ...reeks(4).map(vriend)]},
 {tekst:'Haakjes zeggen: gooi eerst alles op één hoop. (12 + 8) = 20 euro.', items:[...labels, ...reeks(20).map(i => munt(i, ...thuis(i))), kader('k', 18, 36, 324, 58), ...reeks(4).map(vriend), ...som([['a', '( 12 + 8 ) ÷ 4']], 214, 28)]},
 {tekst:'Verdeel die hoop. Iedereen betaalt 5 euro.', items:[...reeks(20).map(i => munt(i, ...elk(i), {fase:beurt(i, 20)})), ...reeks(4).map(vriend), ...som([['b', '( 12 + 8 ) ÷ 4 = 5', NADRUK]], 48, 28)]},
 {tekst:'Vergeet je de haakjes? Dan deelt de machine alleen het drinken. Eén vriend betaalt dan de hele pizza: 12 + 2 = 14 euro.', items:[...reeks(20).map(i => munt(i, ...elk2(i), {fase:beurt(i, 20)})), ...reeks(4).map(vriend), ...som([['c', '12 + 8 ÷ 4 = 14']], 48, 28)]}
], {stap:5200});

// ---- Naar boven afronden: 26 leerlingen in busjes van 8 ----
const bus = (k, extra = {}) => vak('bus' + k, 10 + k * 97, 96, 90, 56, {kleur:0, lijn:2.5, ...extra});
const wiel = k => [20, 70].map((d, j) => stip(`w${k}-${j}`, 10 + k * 97 + d, 156, {straal:7, kleur:0}));
const kind = (i, plek, extra = {}) => stip('l' + i, ...plek, {straal:8, tint:i < 24 ? 1 : 2, ...extra});
const wacht = i => [44 + (i % 13) * 26, 30 + Math.floor(i / 13) * 26], in_ = i => { const k = Math.floor(i / 8), n = i % 8; return [10 + k * 97 + 15 + (n % 4) * 20, 112 + Math.floor(n / 4) * 24]; };
const busjes = animatie('Zesentwintig leerlingen stappen in busjes van acht. Na drie volle busjes staan er nog twee.', [
 {tekst:'26 leerlingen gaan op pad. In één busje passen er 8.', items:[...reeks(26).map(i => kind(i, wacht(i), {tint:1})), bus(0), ...wiel(0), ...som([['a', '26 : 8 = 3,25']], 214, 28)]},
 {tekst:'Vul de busjes. Drie busjes zitten vol: 3 × 8 = 24.', items:[...reeks(26).map(i => i < 24 ? kind(i, in_(i), {fase:beurt(i, 24)}) : kind(i, wacht(i))), ...reeks(3).flatMap(k => [bus(k, k ? {fase:[k / 3 - .1, k / 3]} : {wit:0}), ...wiel(k)]).map(it => it.soort === 'stuk' ? {...it, wit:0} : it), ...som([['a', '26 : 8 = 3,25']], 214, 28)]},
 {tekst:'Gewoon afronden geeft 3 busjes. Maar er staan nog 2 leerlingen buiten.', items:[...reeks(26).map(i => kind(i, i < 24 ? in_(i) : wacht(i))), ...reeks(3).flatMap(k => [bus(k, {wit:0}), ...wiel(k)]), kader('k', 294, 14, 86, 58), ...som([['b', '3,25 → 3 ✗']], 214, 28)]},
 {tekst:'Die moeten ook mee. Je hebt 4 busjes nodig: hier rond je naar boven af.', items:[...reeks(26).map(i => kind(i, in_(i), i > 23 ? {fase:beurt(i - 24, 2, .4, 1)} : {})), ...reeks(4).flatMap(k => [bus(k, {wit:0, ...(k > 2 ? {begin:{x:340, zicht:0}, fase:[0, .4]} : {})}), ...wiel(k)]), ...som([['c', '3,25 → 4 busjes', NADRUK]], 214, 28)]}
]);

export default {'rk-bacterie':delen, 'rk-vierkant':tuin, 'rk-duizendblok':blokken, 'rk-tientjes':tientjes, 'rk-genoeg-geld':kassa, 'rk-rekening':rekening, 'rk-busjes':busjes};
