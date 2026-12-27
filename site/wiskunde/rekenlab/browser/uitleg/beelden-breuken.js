// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen, Breuken".
// Per vaardigheid: één beginbeeld plus één beeld per stap uit de vakuitleg.
// Elke reeks laat de handeling zelf zien (besluit JT 27-12-2026, bronnen/uitleghulp/README.md, Animaties in Rekenen):
// een geheel wordt gesneden, stukken schuiven, worden geteld of plakken samen, en de som verandert mee.
// Losse stukken houden in de hele reeks hetzelfde id; dan bewegen ze vanzelf van het ene naar het andere beeld.

import {MAAT, reeks, beurt, tekst, breuk, deel, delen, sneden, tel} from './bouwstenen.js';

/** Bouwt dezelfde reeks met een strook en met een taart. */
const beide = bouw => ({strook: bouw(false), taart: bouw(true)});
const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };

// ---- Breuken herkennen: 3/5 ----
const herkennen = beide(rond => {
 const p = rond ? {cx:115, cy:122, straal:92} : {x:20, y:34, b:360, h:70}, [sx, sy] = rond ? [310, 116] : [200, 170];
 const s = (op = 0, extra = {}) => delen('s', p, 5, i => ({kleur:i < 3 ? 1 : 0, op:i < 3 ? op : 0, ...extra}));
 return metMaat(MAAT, [
  {items:s()},
  {duur:900, items:[...delen('s', p, 5, i => rond ? {kleur:i < 3 ? 1 : 0, op:9} : {kleur:i < 3 ? 1 : 0, x:p.x + i * 75, b:60})]},
  {duur:2600, items:[...s(), ...tel('n', p, 5, 5, {van:.15, tot:.85}), breuk('b', sx, sy, '', '5', {grootte:40, nadruk:'noemer', fase:[.85, 1]})]},
  {duur:2000, items:[...s(rond ? 14 : 16), ...tel('g', p, 5, 3, {op:rond ? 14 : 16, van:.3, tot:.85}), breuk('b', sx, sy, '3', '5', {grootte:40, nadruk:'teller', fase:[.7, 1]})]},
  {duur:900, items:[...s(), breuk('b', sx, sy, '3', '5', {grootte:48})]}
 ]);
});

// ---- Het geheel kiezen: 2/5 wordt 2/4 ----
const geheel = beide(rond => {
 const p = rond ? {cx:115, cy:122, straal:88} : {x:20, y:40, b:360, h:64}, [sx, sy] = rond ? [310, 116] : [200, 172];
 const k = i => i < 2 ? 1 : 0;
 const om = n => rond ? {soort:'kader', id:'k', cx:p.cx, cy:p.cy, straal:p.straal + 14, zicht:n === 5 ? 1 : 0} : {soort:'kader', id:'k', x:p.x - 8, y:p.y - 10, b:p.b * n / 5 + 16, h:p.h + 20};
 // Bij de taart omlijnt de ring de vier stukken die overblijven; het vijfde stuk ligt erbuiten.
 const weg = i => i < 4 ? {kleur:k(i)} : rond ? {kleur:0, op:38, zicht:.35} : {kleur:0, x:p.x + 4 * 72 + 22, b:66, zicht:.35};
 return metMaat(MAAT, [
  {items:delen('s', p, 5, i => ({kleur:k(i)}))},
  {duur:2600, items:[...delen('s', p, 5, i => ({kleur:k(i)})), {...om(5), zicht:1, ...(rond ? {begin:{straal:20, zicht:0}} : {begin:{b:20, zicht:0}}), fase:[0, .3]}, ...tel('n', p, 5, 5, {van:.3, tot:.9}), breuk('b', sx, sy, '', '5', {grootte:40, nadruk:'noemer', fase:[.85, 1]})]},
  {duur:1600, items:[...delen('s', p, 5, i => ({kleur:k(i), op:i < 2 ? 12 : 0})), om(5), ...tel('g', p, 5, 2, {op:12, van:.3, tot:.8}), breuk('b', sx, sy, '2', '5', {grootte:40, nadruk:'teller', fase:[.6, 1]})]},
  {duur:1400, items:[...delen('s', p, 5, weg), ...(rond ? [] : [om(4)]), breuk('b', sx, sy, '2', '?', {grootte:40})]},
  {duur:2200, items:[...delen('s', p, 5, weg), ...(rond ? [] : [om(4)]), ...tel('n', p, 5, 4, {van:.05, tot:.75}), breuk('b', sx, sy, '2', '4', {grootte:48, nadruk:'noemer', fase:[.7, 1]})]}
 ]);
});

// ---- Getallenlijn: 3/4 ----
const lijn = {x:30, y:130, b:330};
const as = {soort:'snede', id:'as', x1:lijn.x, y1:lijn.y, x2:lijn.x + lijn.b, y2:lijn.y};
const streep = (i, n, extra = {}) => { const x = lijn.x + i * lijn.b / n; return {soort:'snede', id:'t' + i, x1:x, y1:lijn.y - 12, x2:x, y2:lijn.y + 12, ...extra}; };
const bij = (id, v, t, extra = {}) => tekst(id, lijn.x + v * lijn.b, lijn.y + 40, t, extra);
const ends = [streep(0, 4), streep(4, 4), bij('l0', 0, '0'), bij('l1', 1, '1')];
const streepjes = extra => [1, 2, 3].map((i, k) => streep(i, 4, extra ? {nadruk:1, begin:{y2:lijn.y - 12, zicht:1}, fase:beurt(k, 3)} : {}));
const spring = (v, extra = {}) => ({soort:'springer', id:'p', ...lijn, stukken:4, v, ...extra});
const getallenlijn = metMaat(MAAT, [
 {items:[as, ...ends]},
 {duur:1800, items:[as, ...ends, ...streepjes(true)]},
 {duur:700, items:[as, ...ends, ...streepjes(), spring(0)]},
 {duur:3000, items:[as, ...ends, ...streepjes(), spring(.75), ...[1, 2, 3].map((n, k) => tekst('n' + n, lijn.x + (k + .5) * lijn.b / 4, 68, String(n), {fase:beurt(k, 3)}))]},
 {duur:800, items:[as, ...ends, ...streepjes(), spring(.75), breuk('b', lijn.x + .75 * lijn.b, 194, '3', '4', {grootte:32})]},
 {duur:900, items:[as, ...ends, ...streepjes().filter(s => s.id !== 't2'), spring(.75), breuk('b', lijn.x + .75 * lijn.b, 194, '3', '4', {grootte:32}), breuk('h', lijn.x + .5 * lijn.b, 194, '1', '2', {grootte:26, nadruk:'teller'}), {soort:'snede', id:'t2', x1:lijn.x + .5 * lijn.b, y1:lijn.y - 20, x2:lijn.x + .5 * lijn.b, y2:lijn.y + 20, nadruk:1}]}
]);

// ---- Eerlijk verdelen: 3 repen, 8 leerlingen ----
const verdelen = beide(rond => {
 const heel = reeks(3).map(k => rond ? {cx:52 + k * 92, cy:46, straal:40} : {x:20, y:8 + k * 30, b:360, h:24});
 const kind = i => rond ? {x:50 + (i % 4) * 100, y:i < 4 ? 140 : 232} : {x:42.5 + i * 45, y:234};
 const namen = extra => reeks(8).map(i => rond
  ? tekst('k' + i, kind(i).x - 38, kind(i).y - 22, String(i + 1), {grootte:18, ...extra})
  : {soort:'poppetje', id:'k' + i, x:kind(i).x, y:kind(i).y, maat:.9, ...extra});
 const thuis = (k, i, extra = {}) => deel(`s${k}-${i}`, heel[k], i, 8, extra);
 const bijKind = (k, i, extra = {}) => { const q = kind(i); return rond
  ? {soort:'taartpunt', id:`s${k}-${i}`, cx:q.x, cy:q.y, straal:40, van:k * 45, tot:(k + 1) * 45, kleur:1, ...extra}
  : {soort:'stuk', id:`s${k}-${i}`, x:q.x - 22.5, y:190 - k * 26, b:45, h:24, kleur:1, ...extra}; };
 const beeld = klaar => reeks(3).flatMap(k => reeks(8).map(i => k < klaar ? bijKind(k, i, k === klaar - 1 ? {fase:beurt(i, 8)} : {}) : thuis(k, i)));
 // Hele repen waarin de stukken al klaarliggen, nog zonder snijlijn.
 const los = [...beeld(0).map(s => ({...s, rand:0})), ...heel.map((p, k) => deel('h' + k, p, 0, 1, {wit:0}))];
 const [sx, sy] = rond ? [345, 46] : [200, 50];
 // Slot: de drie stukken van leerling 1 in één geheel.
 const slot = rond ? {cx:200, cy:110, straal:88} : {x:20, y:100, b:360, h:56};
 return metMaat([400, 280], [
  {items:[...los, ...namen()]},
  {duur:2400, items:[...los, ...heel.flatMap((p, k) => sneden('c' + k, p, 8, 1, {nadruk:0}, k / 3, (k + 1) / 3)), ...namen()]},
  {duur:2800, items:[...beeld(1), ...namen()]},
  {duur:2800, items:[...beeld(2), ...namen()]},
  {duur:2800, items:[...beeld(3), ...namen(), breuk('b', sx, sy, '3', '8', {grootte:36, fase:[.85, 1]})]},
  {duur:1600, items:[deel('heel', slot, 0, 1, {fase:[0, .4]}), ...delen('leeg', slot, 8, () => ({fase:[0, .4]})), ...reeks(3).map(k => deel(`s${k}-0`, slot, k, 8, {kleur:1, fase:[.3, 1]})), breuk('b', rond ? 345 : 200, rond ? 110 : 215, '3', '8', {grootte:40})]},
  {duur:1600, items:[...heel.flatMap((p, k) => reeks(8).map(i => thuis(k, i, {kleur:1}))), tekst('c1', 200, 170, '8 × 3 stukken = 24 stukken'), tekst('c2', 200, 215, '24 achtsten = 3 hele', {nadruk:true, fase:[.5, 1]})]}
 ]);
});

// ---- Som "a = b" met de keer- of deelstap boven en onder ----
function som(rond, a, b, stap, {boven = 0, onder = 0, nadruk = '', midden: m = [200, 172]} = {}){
 const [x, y] = rond ? [305, 116] : m, d = rond ? 58 : 80;
 const uit = [breuk('a', x - d, y, a[0], a[1], {grootte:34}), breuk('b', x + d, y, b[0], b[1], {grootte:34, nadruk, fase:[.6, 1]})];
 if(boven) uit.push({soort:'pijl', id:'pb', x1:x - d + (rond ? 26 : 32), y1:y - 20, x2:x + d - 28, y2:y - 20}, tekst('tb', x, y - 32, stap, {nadruk:true, grootte:20}));
 if(onder) uit.push({soort:'pijl', id:'po', x1:x - d + (rond ? 26 : 32), y1:y + 22, x2:x + d - 28, y2:y + 22}, tekst('to', x, y + 48, stap, {nadruk:true, grootte:20}));
 uit.push(tekst('is', x, y + 8, '='));
 return uit;
}

// ---- Gelijkwaardig: 1/4 = 3/12 ----
const gelijkwaardig = beide(rond => {
 const p = rond ? {cx:108, cy:122, straal:88} : {x:20, y:28, b:360, h:70};
 const fijn = (f = () => ({})) => delen('f', p, 12, i => ({kleur:i < 3 ? 1 : 0, rand:0, ...f(i)}));
 const grof = delen('g', p, 4, () => ({wit:0}));
 return metMaat(MAAT, [
  {items:[...fijn(), ...grof, ...som(rond, ['1', '4'], ['?', '12'], '× 3')]},
  {duur:3000, items:[...fijn(), ...grof, ...sneden('c', p, 12, 4), ...som(rond, ['1', '4'], ['?', '12'], '× 3')]},
  {duur:700, items:[...fijn(() => ({rand:1})), ...som(rond, ['1', '4'], ['?', '12'], '× 3', {onder:1, nadruk:'noemer'})]},
  {duur:2200, items:[...fijn(i => ({rand:1, op:i < 3 ? 14 : 0, fase:[0, .25]})), ...tel('n', p, 12, 3, {op:14, van:.25, tot:.7}), ...som(rond, ['1', '4'], ['3', '12'], '× 3', {onder:1, boven:1, nadruk:'teller'})]},
  {duur:1400, items:[...fijn(() => ({rand:.35})), ...grof, ...som(rond, ['1', '4'], ['3', '12'], '× 3', {onder:1, boven:1})]}
 ]);
});

// ---- Vereenvoudigen: 36/32 = 9/8 ----
const vereenvoudigen = (() => {
 const rij = [{x:20, y:12, b:360, h:42}, {x:20, y:72, b:360, h:42}];
 const kleur = (k, g) => k === 0 || g < 1 ? 1 : 0;
 const groep = (los, extra = {}) => rij.flatMap((p, k) => reeks(8).map(g => ({soort:'stuk', id:`g${k}-${g}`, x:p.x + g * 45 + los, y:p.y, b:45 - 2 * los, h:p.h, kleur:kleur(k, g), ...extra})));
 const streepjes = (los, vol = 1) => rij.flatMap((p, k) => reeks(8).flatMap(g => [1, 2, 3].map(i => { const x = p.x + g * 45 + los + i * (45 - 2 * los) / 4; return {soort:'snede', id:`c${k}-${g}-${i}`, x1:x, x2:x, y1:p.y, y2:p.y + p.h * vol, zicht:vol ? 1 : 0}; })));
 const m = {midden:[200, 180]};
 return metMaat(MAAT, [
  {items:[...groep(0), ...streepjes(0), breuk('a', 120, 180, '36', '32', {grootte:34})]},
  {duur:1600, items:[...groep(4), ...streepjes(4), breuk('a', 120, 180, '36', '32', {grootte:34}), tekst('to', 200, 188, 'groepjes van 4', {nadruk:true, grootte:20, anker:'start'})]},
  {duur:1800, items:[...groep(4), ...streepjes(4, 0), breuk('a', 120, 180, '36', '32', {grootte:34})]},
  {duur:2400, items:[...groep(0), ...rij.flatMap((p, k) => reeks(k ? 1 : 8).map(g => tekst(`n${k * 8 + g}`, p.x + (g + .5) * 45, p.y + 29, String(k * 8 + g + 1), {fase:beurt(k * 8 + g, 9, 0, .6)}))), ...som(false, ['36', '32'], ['9', '8'], ': 4', {boven:1, onder:1, ...m})]},
  {duur:900, items:[...groep(0), breuk('b', 200, 180, '9', '8', {grootte:46})]}
 ]);
})();

// ---- Vergelijken: 3/4 en 5/8 ----
const vergelijken = beide(rond => {
 const a = rond ? {cx:100, cy:86, straal:76} : {x:20, y:14, b:300, h:52}, b = rond ? {cx:300, cy:86, straal:76} : {x:20, y:112, b:300, h:52};
 const pa = rond ? [100, 204] : [360, 40], pb = rond ? [300, 204] : [360, 138];
 const fijn = (extra = () => ({})) => delen('f', a, 8, i => ({kleur:i < 6 ? 1 : 0, rand:0, ...extra(i)})), grof = delen('g', a, 4, () => ({wit:0}));
 const onder = (extra = () => ({})) => delen('o', b, 8, i => ({tint:2, kleur:i < 5 ? 1 : 0, ...extra(i)}));
 const ba = (t, n, e) => breuk('a', ...pa, t, n, {grootte:rond ? 24 : 26, ...e, vlak:1, nadruk:''}), bb = e => breuk('b', ...pb, '5', '8', {grootte:rond ? 24 : 26, ...e, vlak:2, nadruk:''});
 const teken = rond ? [200, 208] : [200, 215];
 const plek6 = deel('extra', a, 5, 8);
 const om = rond ? {soort:'taartpunt', id:'extra', cx:a.cx, cy:a.cy, straal:a.straal, van:225, tot:270, uit:14, kleur:1} : {...plek6, y:a.y, kleur:1};
 return metMaat(MAAT, [
  {items:[...fijn(), ...grof, ...onder(), ba('3', '4'), bb()]},
  {duur:900, items:[...fijn(i => rond && i < 2 ? {kleur:0} : {}), ...grof, ...onder(i => rond && !i ? {kleur:0} : {}), rond ? deel('m1', a, 0, 4, {op:8, kleur:1, begin:{uit:0, zicht:1}}) : {soort:'kader', id:'m1', x:a.x - 4, y:a.y - 6, b:a.b / 4 + 8, h:a.h + 12}, rond ? deel('m2', b, 0, 8, {op:8, tint:2, kleur:1, begin:{uit:0, zicht:1}}) : {soort:'kader', id:'m2', x:b.x - 4, y:b.y - 6, b:b.b / 8 + 8, h:b.h + 12}, ba('3', '4', {nadruk:'noemer'}), bb({nadruk:'noemer'})]},
  {duur:2200, items:[...fijn(), ...grof, ...sneden('c', a, 8, 4, {}, 0, .8), ...onder(), ba('6', '8', {fase:[.7, 1]}), bb()]},
  {duur:3200, items:[...fijn(() => ({rand:1, fase:[0, .1]})), ...onder(), ...tel('x', a, 8, 6, {van:.05, tot:.5}), ...tel('y', b, 8, 5, {van:.55, tot:.95}), ba('6', '8', {nadruk:'teller'}), bb({nadruk:'teller'})]},
  {duur:1600, items:[...fijn(i => ({rand:1, ...(rond && i === 5 ? {kleur:0} : {})})), ...onder(), {...om, begin:{uit:0, zicht:1}}, ...(rond ? [] : [{soort:'kader', id:'ex', x:a.x + 5 * a.b / 8 - 3, y:a.y - 6, b:a.b / 8 + 6, h:a.h + 12}, {soort:'lijnstuk', id:'h', x1:a.x + 5 * a.b / 8, x2:a.x + 5 * a.b / 8, y1:a.y, y2:b.y + b.h}]), ba('6', '8'), bb(), tekst('t', ...teken, rond ? '>' : '1 stuk meer', {nadruk:true, grootte:rond ? 40 : 22, fase:[.5, 1]})]},
  {duur:900, items:[...fijn(() => ({rand:0})), ...grof, ...onder(), ba('3', '4'), bb(), tekst('t', ...teken, rond ? '>' : '3/4 > 5/8', {nadruk:true, grootte:rond ? 40 : 26})]}
 ]);
});

// ---- Ordenen: 7/6, 7/8 en 7/5 ----
const ordenen = (() => {
 const heel = 220, x0 = 58, n = [6, 8, 5];                        // volgorde van de opgave
 const rij = {begin:[0, 1, 2], klaar:[1, 0, 2]};                    // plek van 7/6, 7/8 en 7/5
 const balk = (k, plek, aantal, extra = () => ({})) => reeks(aantal).map(i => ({soort:'stuk', id:`s${k}-${i}`, x:x0 + i * heel / n[k], y:16 + plek * 66, b:heel / n[k], h:46, kleur:1, ...extra(i)}));
 const naam = (k, plek, e = {}) => breuk('b' + k, 26, 16 + plek * 66 + 24, '7', String(n[k]), {grootte:24, ...e});
 const alle = (volg, aantal, extra, e) => [0, 1, 2].flatMap(k => [naam(k, volg[k], e), ...balk(k, volg[k], aantal, extra)]);
 const een = [{soort:'lijnstuk', id:'een', x1:x0 + heel, x2:x0 + heel, y1:6, y2:212}, tekst('een1', x0 + heel, 234, '1 hele', {grootte:20})];
 return metMaat(MAAT, [
  {items:[0, 1, 2].map(k => naam(k, k))},
  {duur:900, items:alle(rij.begin, 1, () => ({begin:{b:0, zicht:1}}))},
  {duur:2800, items:alle(rij.begin, 7, i => ({begin:{x:x0 + (i - 1) * 30, zicht:0}, fase:beurt(i, 7)}), {nadruk:'teller'})},
  {duur:1800, items:alle(rij.klaar, 7)},
  {duur:900, items:[...alle(rij.klaar, 7), ...een]}
 ]);
})();

// ---- Gemengd en onecht: 2 3/5 = 13/5 en 17/5 = 3 2/5 ----
const omzetten = beide(rond => {
 const vak = k => rond ? {cx:52 + k * 98, cy:50, straal:44} : {x:16, y:8 + k * 36, b:250, h:30};
 const los = i => rond ? {cx:14 + (i % 9) * 41 + (i > 8 ? 20 : 0), cy:i < 9 ? 150 : 206} : {x:14 + (i % 7) * 54, y:158 + Math.floor(i / 7) * 38};
 const thuis = (i, extra = {}) => deel('v' + i, vak(Math.floor(i / 5)), i % 5, 5, {kleur:1, ...extra});
 const hoop = i => rond ? {soort:'taartpunt', id:'v' + i, ...los(i), straal:44, van:0, tot:72, kleur:1} : {soort:'stuk', id:'v' + i, ...los(i), b:50, h:30, kleur:1};
 const leeg = (k, extra = {}) => deel('h' + k, vak(k), 0, 1, {wit:0, ...extra});
 const s = rond ? [200, 175] : [348, 70], cijfer = (k, t, e = {}) => rond ? tekst('c' + k, vak(k).cx, 124, t, {grootte:22, nadruk:true, ...e}) : tekst('c' + k, 278, vak(k).y + 23, t, {grootte:20, nadruk:true, anker:'start', ...e});
 const gem = (id, x, y, h, t, n) => [tekst(id + 'h', x - 18, y + 12, h, {grootte:38}), breuk(id, x + 18, y, t, n, {grootte:28})];
 // Hele pizza's in kleur 1, de 3 losse vijfden in kleur 2.
 const g3 = f => reeks(13).map(i => thuis(i, {tint:i < 10 ? 1 : 2, ...f(i)}));
 return metMaat([400, rond ? 290 : 270], [
  {items:[...g3(i => ({rand:i < 10 ? 0 : 1})), ...[0, 1, 2].map(k => leeg(k)), ...gem('m', ...s, '2', '3', '5')]},
  {duur:2400, items:[...g3(i => ({rand:i < 10 ? 0 : 1})), ...[0, 1, 2].map(k => leeg(k)), ...sneden('c0', vak(0), 5, 1, {}, 0, .5), ...sneden('c1', vak(1), 5, 1, {}, .5, 1), ...gem('m', ...s, '2', '3', '5')]},
  {duur:2400, items:[...g3(() => ({rand:1})), ...[0, 1, 2].map(k => leeg(k)), cijfer(0, '5', {nadruk:false, vlak:1, fase:[.1, .3]}), cijfer(1, '5', {nadruk:false, vlak:1, fase:[.4, .6]}), cijfer(2, '3', {nadruk:false, vlak:2, fase:[.7, .9]}), breuk('r', ...s, '13', '5', {grootte:40, fase:[.8, 1]})]},
  {duur:1600, items:[...reeks(17).map(hoop), breuk('r', ...(rond ? [200, 244] : [348, 70]), '17', '5', {grootte:rond ? 34 : 40})]},
  {duur:4200, items:[...reeks(17).map(i => thuis(i, {tint:i < 15 ? 1 : 2, fase:beurt(i, 17)})), ...[0, 1, 2, 3].map(k => leeg(k, {fase:[0, .1]})), ...[0, 1, 2].map(k => cijfer(k, String(k + 1), {fase:[(k * 5 + 5) / 17 - .02, (k * 5 + 5) / 17 + .04]})), breuk('r', ...(rond ? [200, 244] : [348, 70]), '17', '5', {grootte:rond ? 34 : 40, fase:[0, .1]})]},
  {duur:1200, items:[...reeks(17).map(i => thuis(i, {tint:i < 15 ? 1 : 2, rand:i < 15 ? .3 : 1})), ...[0, 1, 2, 3].map(k => leeg(k)), ...[0, 1, 2].map(k => cijfer(k, String(k + 1))), ...gem('m', ...(rond ? [200, 244] : [348, 70]), '3', '2', '5')]}
 ]);
});

export default {
 'b.recognize': herkennen,
 'rk.g.024': geheel,
 'rk.g.025': getallenlijn,
 'rk.g.054': verdelen,
 'b.equivalent': gelijkwaardig,
 'b.simplify': vereenvoudigen,
 'b.compare': vergelijken,
 'b.order': ordenen,
 'rk.g.026': omzetten
};
