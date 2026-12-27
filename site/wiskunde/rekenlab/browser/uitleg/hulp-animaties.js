// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Animaties onder de knop "Ik snap het nog niet" in Rekenen (besluit JT 27-12-2026).
// Een ander beeld dan in de stappenspeler, met eigen getallen. In de hulptekst: <div data-uh-anim="naam"></div>.
// Elke animatie is een lijst scènes met een korte zin. Afspelen, pauze, opnieuw en stil bij "minder beweging"
// regelt gedeeld/uitleghulp.js; hulpknop.js meldt de animaties daar aan. Dit bestand bevat Breuken; de andere labs
// hebben een eigen bestand hulp-animaties-<lab>.js, dat hier onderaan wordt samengevoegd.
import {animatie, reeks, beurt, tekst, breuk, deel, delen, sneden, tel} from './bouwstenen.js';
import HEEL from './hulp-animaties-heel.js';
import OPTELLEN from './hulp-animaties-optellen.js';
import REGELS from './hulp-animaties-rekenregels.js';
import REKENBREUKEN from './hulp-animaties-rekenbreuken.js';
import REKENKOMMA from './hulp-animaties-rekenkomma.js';
import NEGATIEF from './hulp-animaties-negatief.js';
import MACHTEN from './hulp-animaties-machten.js';
import MEETBASIS from './hulp-animaties-meetbasis.js';
import FORMULES from './hulp-animaties-formules.js';
import TAFELS from './hulp-animaties-tafels.js';
import VERHOUDING from './hulp-animaties-verhouding.js';
import SCHAAL from './hulp-animaties-schaal.js';
import MATEN from './hulp-animaties-maten.js';
import VLAK from './hulp-animaties-vlak.js';
import RUIMTE from './hulp-animaties-ruimte.js';
import FIGUUR from './hulp-animaties-figuur.js';
import TABEL from './hulp-animaties-tabel.js';
import GRAFIEK from './hulp-animaties-grafiek.js';
import DATA from './hulp-animaties-data.js';
import PROCENT from './hulp-animaties-procent.js';

const pizza = {cx:115, cy:120, straal:92};
const S = [310, 114];                                 // plek van de som naast een pizza
const punten = (n, f) => delen('p', pizza, n, f);
const groot = {grootte:44};

// ---- Breuken herkennen: 1 van de 4 punten ----
const opgegeten = animatie('Een pizza van 4 punten. Eén punt gaat eruit en komt terug.', [
 {tekst:'Dit is een hele pizza.', items:[...punten(4, () => ({rand:0})), deel('heel', pizza, 0, 1, {wit:0})]},
 {tekst:'Je snijdt hem in 4 gelijke punten.', items:[...punten(4, () => ({rand:0})), deel('heel', pizza, 0, 1, {wit:0}), ...sneden('c', pizza, 4)]},
 {tekst:'Jij pakt 1 punt.', items:punten(4, i => i ? {} : {op:34, kleur:1})},
 {tekst:'Er liggen er nog 3. Is jouw deel dan 1/3?', items:[...punten(4, i => i ? {} : {op:34, kleur:1}), ...tel('n', pizza, 4, 4).slice(1).map((t, k) => ({...t, t:String(k + 1), fase:beurt(k, 3, 0, .7)})), breuk('b', ...S, '1', '3', {...groot, fase:[.7, 1]})]},
 {tekst:'Nee. Jouw punt hoort ook bij de pizza. Leg hem even terug.', items:[...punten(4, i => i ? {} : {kleur:1}), breuk('b', ...S, '1', '3', {...groot, zicht:.35}), {soort:'snede', id:'x', x1:S[0] - 32, y1:S[1] + 40, x2:S[0] + 32, y2:S[1] - 40, nadruk:1, begin:{x2:S[0] - 32, y2:S[1] + 40, zicht:1}, fase:[0, .4]}]},
 {tekst:'Tel nu alle punten: 4. Jij hebt er 1 van de 4. Dat is 1/4.', items:[...punten(4, i => i ? {} : {kleur:1}), ...tel('m', pizza, 4, 4, {van:0, tot:.7}), breuk('g', ...S, '1', '4', {...groot, nadruk:'noemer', fase:[.7, 1]})]}
]);

// ---- Het geheel: 2/4 van het groepje, 2/24 van de klas ----
const klein = i => ({x:42 + (i % 8) * 45, y:28 + Math.floor(i / 8) * 54, maat:.95});
const wie = (i, plek, extra = {}) => ({soort:'poppetje', id:'k' + i, bril:i < 2 ? 1 : 0, kleur:i < 2 ? 1 : 0, ...plek, ...extra});
const groepje = i => ({x:92 + i * 72, y:50, maat:1.5});
const klas = extra => reeks(24).map(i => wie(i, klein(i), i > 3 && extra ? {fase:beurt(i - 4, 20, .5, 1)} : {}));
const omVier = {soort:'kader', id:'o', x:20, y:10, b:180, h:56}, omKlas = {soort:'kader', id:'o', x:14, y:8, b:372, h:166};
const bril = animatie('Vier leerlingen, en daarna de hele klas van 24. Steeds dragen dezelfde twee een bril.', [
 {tekst:'Een groepje van 4 leerlingen. Twee dragen een bril.', items:reeks(4).map(i => wie(i, groepje(i)))},
 {tekst:'Het geheel is dit groepje: 2 van de 4. Dat is 2/4.', items:[...reeks(4).map(i => wie(i, groepje(i))), {soort:'kader', id:'o', x:52, y:20, b:296, h:92}, breuk('b', 200, 182, '2', '4', groot)]},
 {tekst:'Het groepje zit in een klas van 24.', items:[...klas(true), omVier, breuk('b', 200, 208, '2', '4', {grootte:28, zicht:0})]},
 {tekst:'Nu is de hele klas het geheel.', items:[...klas(), omKlas]},
 {tekst:'Nog steeds 2 brillen, maar nu van de 24. Dat is 2/24.', items:[...klas(), omKlas, breuk('c', 200, 211, '2', '24', {grootte:26, nadruk:'noemer'})]}
]);

// ---- Getallenlijn: een reep op de lijn ----
const L = {x:30, y:150, b:330}, reep = {x:30, y:14, b:330, h:44};
const as = [{soort:'snede', id:'as', x1:L.x, y1:L.y, x2:L.x + L.b, y2:L.y}, ...[0, 1].map(v => ({soort:'snede', id:'e' + v, x1:L.x + v * L.b, y1:L.y - 10, x2:L.x + v * L.b, y2:L.y + 12})), tekst('t0', L.x, L.y + 38, '0'), tekst('t1', L.x + L.b, L.y + 38, '1')];
const vijf = n => reeks(5).map(i => ({...deel('r', reep, i, 5, {kleur:i < 2 ? 1 : 0}), id:'r' + i, ...(i < n ? {y:L.y - 46} : {})}));
const eind = (i, extra = {}) => { const x = L.x + i * L.b / 5; return [{soort:'snede', id:'s' + i, x1:x, y1:L.y - 10, x2:x, y2:L.y + 14, nadruk:1, fase:[.7, 1], ...extra}, breuk('q' + i, x, L.y + 42, String(i), '5', {grootte:26, fase:[.7, 1]})]; };
const reepOpLijn = animatie('Twee stukken van een reep komen op een getallenlijn te liggen.', [
 {tekst:'Deze reep is precies zo lang als de lijn van 0 tot 1.', items:[...as, deel('heel', reep, 0, 1)]},
 {tekst:'Breek hem in 5 gelijke stukken.', items:[...as, deel('heel', reep, 0, 1), ...sneden('c', reep, 5)]},
 {tekst:'Bij 0 heb je nog niets. Je wilt 2 stukken.', items:[...as, ...vijf(0)]},
 {tekst:'Leg het eerste stuk neer. Het eindigt bij 1/5.', items:[...as, ...vijf(1), ...eind(1)]},
 {tekst:'Leg het tweede stuk ertegenaan. Het eindigt bij 2/5.', items:[...as, ...vijf(2), ...eind(1), ...eind(2)]}
]);

// ---- Eerlijk verdelen: 2 pizza's, 3 kinderen ----
const tafel = reeks(2).map(k => ({cx:120 + k * 160, cy:54, straal:48}));
const bord = i => ({cx:70 + i * 130, cy:170, straal:48});
const borden = reeks(3).map(i => ({soort:'kader', id:'b' + i, cx:bord(i).cx, cy:bord(i).cy, straal:54}));
const punt = (k, i, klaar, extra = {}) => klaar ? deel('', bord(i), k, 3, {id:`p${k}-${i}`, kleur:1, ...extra}) : deel('', tafel[k], i, 3, {id:`p${k}-${i}`, kleur:1, ...extra});
const uitgedeeld = n => reeks(2).flatMap(k => reeks(3).map(i => punt(k, i, k < n, k === n - 1 ? {fase:beurt(i, 3)} : {})));
const heelTafel = [...uitgedeeld(0).map(s => ({...s, rand:0})), ...tafel.map((p, k) => deel('h' + k, p, 0, 1, {wit:0}))];
const drieKinderen = animatie('Twee pizza’s worden over drie borden verdeeld.', [
 {tekst:'2 pizza’s en 3 borden.', items:[...heelTafel, ...borden]},
 {tekst:'Snijd elke pizza in 3 gelijke punten.', items:[...heelTafel, ...tafel.flatMap((p, k) => sneden('c' + k, p, 3, 1, {nadruk:0}, k / 2, (k + 1) / 2)), ...borden]},
 {tekst:'Van de eerste pizza krijgt ieder 1 punt.', items:[...uitgedeeld(1), ...borden]},
 {tekst:'Van de tweede pizza ook.', items:[...uitgedeeld(2), ...borden]},
 {tekst:'Op elk bord liggen 2 punten van 1/3. Dat is 2/3 pizza.', items:[...uitgedeeld(2).map(({fase, ...rest}) => rest), ...borden, ...reeks(3).map(i => breuk('q' + i, bord(i).cx, 54, '2', '3', {grootte:34}))]}
]);

// ---- Gelijkwaardig: 1/2 = 2/4 = 4/8 ----
const half = n => [...punten(8, i => ({kleur:i < 4 ? 1 : 0, rand:0})), deel('om', pizza, 0, 1, {wit:0}), ...sneden('l', pizza, n).map(({begin, fase, ...l}, i) => ({...l, id:'l' + i * 8 / n, nadruk:0}))];
const doorsnijden = animatie('Een halve pizza wordt steeds verder doorgesneden. Het gekleurde deel blijft even groot.', [
 {tekst:'Je hebt een halve pizza: 1 van de 2 stukken.', items:[...half(2), breuk('b', ...S, '1', '2', groot)]},
 {tekst:'Snijd elk stuk doormidden.', items:[...half(2), ...sneden('c', pizza, 4, 2), breuk('b', ...S, '1', '2', groot)]},
 {tekst:'Nu heb je 2 van de 4 stukken. Het is evenveel pizza.', items:[...half(4), ...tel('n', pizza, 4, 2), breuk('b', ...S, '2', '4', groot)]},
 {tekst:'Snijd nog een keer.', items:[...half(4), ...sneden('d', pizza, 8, 4), breuk('b', ...S, '2', '4', groot)]},
 {tekst:'4 van de 8 stukken. Nog steeds een halve pizza!', items:[...half(8), ...tel('m', pizza, 8, 4), breuk('b', ...S, '4', '8', groot)]}
]);

// ---- Vereenvoudigen: 6/8 = 3/4 ----
const zes = [...punten(8, i => ({kleur:i < 6 ? 1 : 0, rand:0})), deel('om', pizza, 0, 1, {wit:0}), ...sneden('g', pizza, 4).map(({begin, fase, ...l}) => ({...l, nadruk:0}))];
const extra = (kort, nadruk) => sneden('c', pizza, 8, 4).map(({begin, fase, ...l}) => ({...l, nadruk, ...(kort ? {x2:l.x1, y2:l.y1, zicht:0} : {})}));
const plakken = animatie('Een pizza met 6 van de 8 punten. Steeds 2 punten worden samen 1 grote punt.', [
 {tekst:'6 van de 8 punten: 6/8.', items:[...zes, ...extra(false, 0), ...tel('n', pizza, 8, 6, {nieuw:false}), breuk('b', ...S, '6', '8', groot)]},
 {tekst:'Plak steeds 2 punten aan elkaar. Deze sneden gaan weg.', items:[...zes, ...extra(false, 1), breuk('b', ...S, '6', '8', groot)]},
 {tekst:'Je hebt nu grotere punten.', items:[...zes, ...extra(true, 1), breuk('b', ...S, '6', '8', groot)]},
 {tekst:'Tel opnieuw: 3 van de 4 punten. Evenveel pizza, kleinere getallen.', items:[...zes, ...tel('m', pizza, 4, 3, {tot:.7}), breuk('b', ...S, '3', '4', groot)]}
]);

// ---- Vergelijken: hoe meer mensen, hoe kleiner je stuk ----
const samen = n => [deel('bodem', pizza, 0, 1), {...deel('', pizza, 0, n, {kleur:1}), id:'mijn'}, ...sneden(`c${n}-`, pizza, n, 1, {nadruk:0}, .4, 1).filter(() => n > 1), ...reeks(n).map(i => ({soort:'poppetje', id:'k' + i, x:260 + (i % 3) * 50, y:26 + Math.floor(i / 3) * 52, kleur:i ? 0 : 1})), breuk('b', 310, 172, '1', String(n), {grootte:40, zicht:n > 1 ? 1 : 0})];
const naast = [{cx:105, cy:96, straal:84}, {cx:295, cy:96, straal:84}];
const meerMensen = animatie('Je deelt een pizza met steeds meer mensen. Jouw stuk wordt steeds kleiner.', [
 {tekst:'Je bent alleen. De hele pizza is voor jou.', items:samen(1)},
 {tekst:'Met 2 mensen krijg je 1/2.', items:samen(2)},
 {tekst:'Met 3 mensen krijg je 1/3. Je stuk wordt kleiner.', items:samen(3)},
 {tekst:'Met 6 mensen krijg je maar 1/6.', items:samen(6)},
 {tekst:'Een groter getal onder de streep geeft een kleiner stuk: 1/3 > 1/6.', items:[...delen('a', naast[0], 3, i => ({kleur:i ? 0 : 1})), ...delen('z', naast[1], 6, i => ({kleur:i ? 0 : 1})), breuk('ba', 105, 212, '1', '3', {grootte:28}), breuk('bz', 295, 212, '1', '6', {grootte:28}), tekst('gr', 200, 222, '>', {grootte:36, nadruk:true})]}
]);

// ---- Ordenen: bijna 0, de helft, bijna 1 ----
const G = {x:30, y:120, b:340};
const px = v => G.x + v * G.b;
const kaartjes = [['4', '7', 90], ['11', '12', 200], ['1', '9', 310]];
const klaarOp = [1, 2, 0];                             // volgorde waarin de kaartjes hun plek krijgen
const kaartje = (k, n) => { const [t, m, x] = kaartjes[k], op = klaarOp[k] < n; return breuk('k' + k, op ? px(t / m) : x, op ? 178 : 44, t, m, {grootte:30, nadruk:klaarOp[k] === n - 1 ? 'teller' : ''}); };
const prik = (k, n) => klaarOp[k] < n ? [{soort:'snede', id:'p' + k, x1:px(kaartjes[k][0] / kaartjes[k][1]), y1:G.y - 14, x2:px(kaartjes[k][0] / kaartjes[k][1]), y2:G.y + 24, nadruk:1, fase:[.5, 1]}] : [];
const vlakBij = n => [{soort:'snede', id:'as', x1:G.x, y1:G.y, x2:G.x + G.b, y2:G.y}, ...[['0', 0], ['helft', .5], ['1', 1]].map(([t, v]) => tekst('w' + t, px(v), G.y - 20, t, {grootte:20})), ...[0, .5, 1].map(v => ({soort:'snede', id:'m' + v, x1:px(v), y1:G.y - 10, x2:px(v), y2:G.y + 10})), ...reeks(3).flatMap(k => [kaartje(k, n), ...prik(k, n)])];
const schatten = animatie('Drie breuken krijgen een plek op de getallenlijn: bij 0, bij de helft en bij 1.', [
 {tekst:'Zet deze drie breuken op volgorde. Schat eerst.', items:vlakBij(0)},
 {tekst:'1/9 is maar 1 van de 9 stukjes. Dat is bijna 0.', items:vlakBij(1)},
 {tekst:'De helft van 7 is 3½. 4/7 is dus iets meer dan de helft.', items:vlakBij(2)},
 {tekst:'Bij 11/12 mis je maar 1 stukje. Dat is bijna 1.', items:vlakBij(3)},
 {tekst:'Je leest de volgorde nu gewoon af.', items:reeks(3).reduce((alles, k) => alles.map(it => it.id === 'k' + k ? {...it, nadruk:''} : it), vlakBij(3))}
]);

// ---- Omzetten: 1 uur en 3 kwartier ----
const klok = [{cx:70, cy:92, straal:62}, {cx:222, cy:92, straal:62}];
const wijzers = klok.flatMap((p, k) => reeks(12).map(u => { const g = u * Math.PI / 6; return {soort:'snede', id:`u${k}-${u}`, x1:p.cx + (p.straal + 2) * Math.sin(g), y1:p.cy - (p.straal + 2) * Math.cos(g), x2:p.cx + (p.straal + (u % 3 ? 5 : 11)) * Math.sin(g), y2:p.cy - (p.straal + (u % 3 ? 5 : 11)) * Math.cos(g)}; }));
const kwart = los => [...wijzers, ...delen('a', klok[0], 4, () => ({kleur:1, rand:los ? 1 : 0})), deel('om', klok[0], 0, 1, {wit:0}), ...delen('b', klok[1], 4, i => ({tint:2, kleur:i < 3 ? 1 : 0}))];
const onder = [tekst('o0', 70, 198, '1 uur', {grootte:20}), tekst('o1', 222, 198, '3 kwartier', {grootte:20})];
const kwartier = animatie('Twee klokken: 1 heel uur en 3 kwartier. Samen zijn dat 7 kwartier.', [
 {tekst:'Een film duurt 1 uur en 3 kwartier. Dat is 1\u00a03/4 uur.', items:[...kwart(false), ...onder, tekst('h', 332, 104, '1', {grootte:40}), breuk('m', 366, 92, '3', '4', {grootte:28})]},
 {tekst:'Snijd het hele uur ook in kwartieren. Dat zijn er 4.', items:[...kwart(false), ...sneden('c', klok[0], 4), ...onder, tekst('h', 332, 104, '1', {grootte:40}), breuk('m', 366, 92, '3', '4', {grootte:28})]},
 {tekst:'Tel alle kwartieren: 4 + 3 = 7.', items:[...kwart(true), ...onder, ...tel('n', klok[0], 4, 4, {tot:.55}), ...tel('q', klok[1], 4, 3, {eerste:5, van:.55, tot:.95}), tekst('s4', 322, 104, '4', {grootte:32, vlak:1, fase:[.5, .6]}), tekst('sp', 346, 104, '+'), tekst('s3', 370, 104, '3', {grootte:32, vlak:2, fase:[.9, 1]})]},
 {tekst:'7 kwartier is 7/4 uur. Dus 1\u00a03/4 = 7/4.', items:[...kwart(true), ...onder, ...tel('n', klok[0], 4, 4, {nieuw:false}), ...tel('q', klok[1], 4, 3, {eerste:5, nieuw:false}), breuk('r', 350, 90, '7', '4', groot)]}
]);

export const ANIMATIES = {
 ...HEEL, ...OPTELLEN, ...REGELS, ...PROCENT, ...DATA, ...GRAFIEK, ...TABEL, ...FIGUUR, ...RUIMTE, ...VLAK, ...MATEN, ...SCHAAL, ...VERHOUDING, ...TAFELS, ...FORMULES, ...MEETBASIS, ...MACHTEN, ...NEGATIEF, ...REKENKOMMA, ...REKENBREUKEN,
 'rk-opgegeten':opgegeten, 'rk-bril':bril, 'rk-reep-op-lijn':reepOpLijn, 'rk-drie-kinderen':drieKinderen, 'rk-doorsnijden':doorsnijden,
 'rk-plakken':plakken, 'rk-meer-mensen':meerMensen, 'rk-schatten':schatten, 'rk-kwartier':kwartier
};
