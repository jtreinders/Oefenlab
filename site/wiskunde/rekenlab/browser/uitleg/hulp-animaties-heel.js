// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop voor "Rekenen, Hele getallen". Werkwijze: zie hulp-animaties.js.
import {animatie, reeks, beurt, tekst} from './bouwstenen.js';

const lijn = (id, x1, y1, x2, y2, extra = {}) => ({soort:'snede', id, x1, y1, x2, y2, ...extra});

// ---- Tellen: opzij schuiven, en nul ----
const chaos = [[60, 40], [150, 78], [240, 34], [330, 70], [96, 100], [208, 112], [300, 118]];
const knoop = (i, plek, extra = {}) => ({soort:'fiche', id:'k' + i, straal:17, kleur:1, x:plek[0], y:plek[1], ...extra});
const rij = i => [50 + i * 50, 170];
const koek = (n, extra = () => ({})) => reeks(n).map(i => ({soort:'fiche', id:'c' + i, x:160 + i * 80, y:104, straal:28, kleur:1, ...extra(i)}));
const trommel = {soort:'stuk', id:'tr', x:100, y:62, b:200, h:86, wit:0, lijn:3};
const opzij = animatie('Zeven fiches worden één voor één opzij geschoven en geteld. Daarna wordt een koektrommel leeg.', [
 {tekst:'Hoeveel fiches zijn dit? Ze liggen door elkaar.', items:chaos.map((p, i) => knoop(i, p))},
 {tekst:'Schuif ze één voor één naar een rij en tel mee.', items:[...chaos.map((p, i) => knoop(i, rij(i), {fase:beurt(i, 7)})), ...reeks(7).map(i => tekst('n' + i, rij(i)[0], 214, String(i + 1), {fase:[(i + .7) / 7, (i + 1) / 7]}))]},
 {tekst:'Het laatste getal is 7. Je hebt niets dubbel geteld.', items:[...chaos.map((p, i) => knoop(i, rij(i))), ...reeks(7).map(i => tekst('n' + i, rij(i)[0], i < 6 ? 214 : 222, String(i + 1), {zicht:i < 6 ? .35 : 1, grootte:i < 6 ? 22 : 34, nadruk:i === 6}))]},
 {tekst:'Nu een trommel met 2 koekjes.', items:[trommel, ...koek(2), tekst('t', 200, 206, '2', {grootte:44})]},
 {tekst:'Je eet er 1 op. Er is er nog 1.', items:[trommel, ...koek(1), tekst('t', 200, 206, '1', {grootte:44})]},
 {tekst:'Je eet de laatste op. De trommel is leeg. Dat schrijf je als 0.', items:[trommel, tekst('t', 200, 206, '0', {grootte:44, nadruk:true})]}
], {stap:4600});

// ---- Schrijven: vierenzestig ----
const vakT = {soort:'stuk', id:'vt', x:126, y:116, b:74, h:74}, vakE = {soort:'stuk', id:'ve', x:200, y:116, b:74, h:74};
const kop = [tekst('kt', 163, 214, 'tientallen', {grootte:18, anker:'end'}), tekst('ke', 206, 214, 'eenheden', {grootte:18, anker:'start'})];
const woord = (w, zicht = 1) => [tekst('w0', 118, 46, 'vier', {grootte:30, nadruk:w === 0}), tekst('w1', 176, 46, 'en', {grootte:30, zicht}), tekst('w2', 246, 46, 'zestig', {grootte:30, nadruk:w === 2})];
const kruis = animatie('Het woord vierenzestig. De vier gaat naar rechts, de zestig naar links.', [
 {tekst:'Je hoort: vier-en-zestig. Eerst de vier, dan de zestig.', items:[...woord(), vakT, vakE, ...kop]},
 {tekst:'De vier hoort bij de eenheden. Die staan rechts.', items:[...woord(0), vakT, vakE, ...kop, tekst('c4', 237, 170, '4', {grootte:48, nadruk:true, begin:{x:118, y:60, grootte:30, zicht:0}})]},
 {tekst:'Zestig is 6 tientallen. Die staan links.', items:[...woord(2), vakT, vakE, ...kop, tekst('c4', 237, 170, '4', {grootte:48}), tekst('c6', 163, 170, '6', {grootte:48, nadruk:true, begin:{x:246, y:60, grootte:30, zicht:0}})]},
 {tekst:'Je hoort eerst de 4, maar je schrijft eerst de 6. Het is 64, niet 46.', items:[...woord(), vakT, vakE, ...kop, tekst('c4', 237, 170, '4', {grootte:48}), tekst('c6', 163, 170, '6', {grootte:48})]}
]);

// ---- Plaatswaarde: 14 tientjes ----
const honderd = i => ({soort:'stuk', id:'h' + i, x:16 + i * 92, y:18, b:84, h:44, kleur:1, t:'100', letter:22});
const tien = (i, plek, extra = {}) => ({soort:'stuk', id:'t' + i, b:46, h:28, t:'10', letter:17, ...plek, ...extra});
const los = i => ({x:20 + (i % 7) * 53, y:i < 7 ? 92 : 128}), stapel = i => ({x:314 - i * 2, y:40 - i * 2, zicht:1});
const overig = (i, extra = {}) => tien(i, {x:20 + (i - 10) * 53, y:92}, extra);
const wisselen = animatie('Tien briefjes van 10 worden gewisseld voor één briefje van 100.', [
 {tekst:'Je hebt 3 briefjes van 100 en 14 briefjes van 10.', items:[...reeks(3).map(honderd), ...reeks(14).map(i => tien(i, los(i))), tekst('s', 200, 208, '3 honderdjes en 14 tientjes')]},
 {tekst:'Leg 10 tientjes op een stapel.', items:[...reeks(3).map(honderd), ...reeks(10).map(i => tien(i, stapel(i), {fase:beurt(i, 10)})), ...[10, 11, 12, 13].map(i => tien(i, los(i))), tekst('s', 200, 208, '10 × 10 = 100')]},
 {tekst:'Wissel de stapel voor 1 briefje van 100.', items:[...reeks(4).map(honderd), ...[10, 11, 12, 13].map(i => tien(i, los(i)))]},
 {tekst:'Nu heb je 4 honderdjes en 4 tientjes: 440 euro.', items:[...reeks(4).map(honderd), ...[10, 11, 12, 13].map(i => overig(i)), tekst('s', 200, 198, '440', {grootte:52, nadruk:true})]}
]);

// ---- Vergelijken: 890 en 908 euro ----
const S = .36, X = 66;
const balk = (naam, y, honderden, rest, restKleur, f = {}) => [
 ...reeks(honderden).map(i => ({soort:'stuk', id:`${naam}${i}`, x:X + i * 100 * S, y, b:100 * S, h:44, kleur:1, ...(f.nieuw ? {begin:{x:X + i * 100 * S - 14, zicht:0}, fase:beurt(i, 9)} : {}), ...(f.dof ? {kleur:i < 8 ? .3 : 1} : {})})),
 ...(rest ? [{soort:'stuk', id:naam + 'r', x:X + honderden * 100 * S, y, b:rest * S, h:44, kleur:restKleur, begin:{b:0, zicht:1}}] : [])];
const prijs = [tekst('pa', 32, 66, '890', {grootte:26}), tekst('pb', 32, 146, '908', {grootte:26})];
const laptops = animatie('Twee prijzen als balken: 890 en 908 euro.', [
 {tekst:'Welke laptop is duurder: 890 of 908 euro? In allebei zit een 9.', items:prijs},
 {tekst:'Leg eerst de honderdjes neer: 8 en 9.', items:[...prijs, ...balk('a', 36, 8, 0, 0, {nieuw:true}), ...balk('b', 116, 9, 0, 0, {nieuw:true})]},
 {tekst:'908 heeft al een honderdje meer.', items:[...prijs, ...balk('a', 36, 8, 0, 0, {dof:true}), ...balk('b', 116, 9, 0, 0, {dof:true}), {soort:'kader', id:'k', x:X + 800 * S - 3, y:110, b:100 * S + 6, h:56}]},
 {tekst:'De 9 in 890 is maar 9 tientjes: 90 euro. Dat past niet over een heel honderdje.', items:[...prijs, ...balk('a', 36, 8, 90, 0), ...balk('b', 116, 9, 0, 0), tekst('r', X + 845 * S, 28, '90', {grootte:20, nadruk:true}), {soort:'lijnstuk', id:'l', x1:X + 900 * S, x2:X + 900 * S, y1:30, y2:172}]},
 {tekst:'908 heeft ook nog 8 losse euro’s. Dus 908 is meer dan 890.', items:[...prijs, ...balk('a', 36, 8, 90, 0), ...balk('b', 116, 9, 8, 0), tekst('s', 200, 216, '908 > 890', {grootte:32, nadruk:true})]}
]);

// ---- Getallenlijn: 5 streepjes, 4 sprongen ----
const G = {x:40, y:124, b:320};
const gx = i => G.x + i * G.b / 4;
const hek = nadruk => [lijn('as', G.x, G.y, G.x + G.b, G.y), ...reeks(5).map(i => lijn('p' + i, gx(i), G.y - 14, gx(i), G.y + 14, {nadruk:nadruk ? 1 : 0, ...(nadruk ? {fase:beurt(i, 5)} : {})}))];
const rand = [tekst('e0', G.x, 166, '200'), tekst('e4', G.x + G.b, 166, '300')];
const sprongen = animatie('Een getallenlijn van 200 naar 300 met vijf streepjes en vier sprongen.', [
 {tekst:'Hoe groot is één stap op deze lijn?', items:[...hek(), ...rand]},
 {tekst:'Tel je de streepjes? Dan kom je op 5. Dat gaat mis.', items:[...hek(true), ...rand, ...reeks(5).map(i => tekst('n' + i, gx(i), 98, String(i + 1), {fase:beurt(i, 5)}))]},
 {tekst:'Tel de sprongen. Dat zijn er 4.', items:[...hek(), ...rand, {soort:'springer', id:'s', ...G, stukken:4, v:1, begin:{v:0, zicht:1}}, ...reeks(4).map(i => tekst('m' + i, (gx(i) + gx(i + 1)) / 2, 66, String(i + 1), {nadruk:true, fase:beurt(i, 4)}))]},
 {tekst:'Van 200 naar 300 is 100. Verdeeld over 4 sprongen is dat 25 per sprong.', items:[...hek(), ...rand, {soort:'springer', id:'s', ...G, stukken:4, v:1}, ...reeks(4).map(i => tekst('m' + i, (gx(i) + gx(i + 1)) / 2, 66, '25', {nadruk:true})), tekst('som', 200, 218, '100 : 4 = 25', {grootte:28})]},
 {tekst:'Controleer het: 200, 225, 250, 275, 300. Je komt goed uit.', items:[...hek(), ...rand, {soort:'springer', id:'s', ...G, stukken:4, v:1}, ...[225, 250, 275].map((g, i) => tekst('g' + g, gx(i + 1), 166, String(g), {nadruk:true, fase:beurt(i, 3)}))]}
]);

// ---- Afronden: de bal rolt naar beneden ----
const berg = v => ({soort:'heuvel', id:'b', x:44, y:166, b:312, h:96, v});
const plek = v => 44 + 312 * v;
const voet = kies => [['4000', 0], ['5000', 1]].map(([t, v]) => tekst('v' + t, plek(v), 204, t, {grootte:24, nadruk:kies === t}));
const top = tekst('top', 200, 42, '4500', {grootte:22});
const rollen = animatie('Een heuvel met 4500 op de top. Een bal rolt naar 4000 of 5000.', [
 {tekst:'Rond 4370 af op duizendtallen. Het wordt 4000 of 5000.', items:[berg(.37), ...voet(), top, tekst('g', 96, 74, '4370', {grootte:26, nadruk:true})]},
 {tekst:'Precies in het midden, op de top, ligt 4500.', items:[berg(.37), ...voet(), {...top, nadruk:true}, {soort:'lijnstuk', id:'m', x1:200, x2:200, y1:72, y2:176}, tekst('g', 96, 74, '4370', {grootte:26})]},
 {tekst:'4370 ligt links van de top. De bal rolt terug naar 4000.', items:[berg(0), ...voet('4000'), top]},
 {tekst:'4620 ligt rechts van de top.', items:[berg(.62), ...voet(), top, tekst('g', 300, 74, '4620', {grootte:26, nadruk:true})]},
 {tekst:'Die bal rolt naar 5000.', items:[berg(1), ...voet('5000'), top]},
 {tekst:'En precies 4500? Dan is de afspraak: naar boven, dus 5000.', items:[berg(.5), ...voet('5000'), {soort:'pijl', id:'p', x1:236, y1:62, x2:300, y2:62}]}
]);

export default {'rk-opzij':opzij, 'rk-kruis':kruis, 'rk-wisselen':wisselen, 'rk-laptops':laptops, 'rk-sprongen':sprongen, 'rk-rollen':rollen};
