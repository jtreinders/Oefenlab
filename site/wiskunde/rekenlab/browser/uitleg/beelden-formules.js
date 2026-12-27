// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Formules en lineaire verbanden" en "Vergelijkingen en modellen".
import {MAAT, reeks, beurt, tekst, somrij, stip, metMaat, kader, streep, assenstelsel, tabel, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const PUNTEN = [[2, 10], [3, 13], [5, 19], [8, 28]];

// ---- y = 3 × x + 4 invullen: x rijtjes van 3 en nog 4 ----
const invullen = (() => {
 const drie = (k, r, e = {}) => stip(`a${k}-${r}`, 44 + k * 26, 86 + r * 24, {straal:10, ...e}), vier = r => stip('vier' + r, 300 + (r % 2) * 26, 86 + Math.floor(r / 2) * 24, {straal:10, tint:2});
 const groep = (n, oud) => reeks(n).flatMap(k => reeks(3).map(r => drie(k, r, k >= oud ? {begin:{y:56 + r * 24, zicht:0}, fase:beurt(k - oud, n - oud, 0, .7)} : {})));
 const tab = (klaar, nu) => tabel('t', 72, 168, [['x', ...PUNTEN.map(p => p[0])], ['y', ...PUNTEN.map((p, i) => i < klaar ? p[1] : '')]], {kop:40, cel:54, f:(r, k) => k && k - 1 === nu ? {kleur:.35, tint:r ? 1 : 1} : {}});
 const som = (n, u, nieuw) => somrij([['y' + n, 'y ='], ['a' + n, `3 × ${n}`, V1], ['p' + n, '+'], ['b' + n, '4', V2], ['u' + n, `= ${u}`, {nadruk:true, ...(nieuw ? {fase:[.75, 1]} : {})}]], {y:44, grootte:28});
 const plus = tekst('plus', 270, 118, '+', {grootte:28});
 return metMaat(MAAT, [
  {items:[...somrij([['y0', 'y ='], ['a0', '3 × x', V1], ['p0', '+'], ['b0', '4', V2]], {y:44, grootte:28}), ...tab(0)]},
  {duur:1800, items:[...somrij([['y2', 'y ='], ['a2', '3 × 2', V1], ['p2', '+'], ['b2', '4', V2]], {y:44, grootte:28}), ...groep(2, 0), ...tab(0, 0), tekst('o', 160, 118, '3 × 2 = 6', {grootte:22, fase:[.7, 1]})]},
  {duur:1400, items:[...somrij([['y2', 'y ='], ['a2', '3 × 2', V1], ['p2', '+'], ['b2', '4', V2], ['u2', '= 10', NADRUK]], {y:44, grootte:28}), ...groep(2, 9), plus, ...reeks(4).map(r => ({...vier(r), fase:beurt(r, 4)})), ...tab(1, 0)]},
  {duur:1400, items:[...som(3, 13, true), ...groep(3, 2), plus, ...reeks(4).map(vier), ...tab(2, 1)]},
  {duur:1800, items:[...som(5, 19, true), ...groep(5, 3), plus, ...reeks(4).map(vier), ...tab(3, 2)]},
  {duur:2200, items:[...som(8, 28, true), ...groep(8, 5), plus, ...reeks(4).map(vier), ...tab(4, 3)]}
 ]);
})();

// ---- Grafiek tekenen: opzij, omhoog, punt; daarna de lijn ----
const tekenen = (() => {
 const G = assenstelsel({x:156, y:16, b:220, h:168, maxx:9, maxy:30, stapy:5, xnaam:'', ynaam:''}), {X, Y} = G;
 const tab = (klaar, nu) => tabel('t', 10, 24, [['x', 'y'], ...PUNTEN.map((p, i) => [p[0], i < klaar ? p[1] : ''])], {kop:46, cel:52, h:36, f:(r, k) => ({kleur:r === 0 ? .35 : r - 1 === nu ? .35 : 0, tint:r && r - 1 === nu ? 2 : 1})});
 const route = (i, van = 0, tot = 1, vaag = false) => { const [px, py] = PUNTEN[i], w = (tot - van) / 3; return [
  streep('r' + i, X(0), Y(0), X(px), Y(0), {nadruk:1, groei:true, fase:[van, van + w]}), streep('o' + i, X(px), Y(0), X(px), Y(py), {nadruk:1, begin:{y2:Y(0), zicht:0}, fase:[van + w, van + 2 * w]}), G.punt('p' + i, px, py, {tint:2, fase:[van + 2 * w, tot]})]; };
 const punt = i => G.punt('p' + i, ...PUNTEN[i], {tint:2});
 return metMaat(MAAT, [
  {items:tab(0)},
  {duur:1800, items:tab(4).map((it, n) => n > 1 && it.id.endsWith('-1') ? {...it, fase:beurt(+it.id[1] - 1, 4)} : it)},
  {duur:1200, items:[...tab(4), ...G.items, kader('top', 54, 164, 58, 44), tekst('o', 266, 232, 'y-as: stappen van 5, tot 30', {grootte:18})]},
  {duur:2800, items:[...tab(4, 0), ...G.items, ...route(0), tekst('o1', 266, 232, '2 opzij, dan 10 omhoog', {grootte:20})]},
  {duur:4500, items:[...tab(4), ...G.items, punt(0), ...reeks(3).flatMap(k => route(k + 1, k / 3, (k + 1) / 3).slice(0, 2).map(it => ({...it, id:'v' + it.id, zicht:.35, begin:{...it.begin, zicht:0}}))), ...reeks(3).map(k => ({...punt(k + 1), fase:[(k + .7) / 3, (k + 1) / 3]}))]},
  {duur:1600, items:[...tab(4), ...G.items, G.lijn('lijn', [0, 4], [26 / 3, 30], {groei:true}), ...reeks(4).map(punt), tekst('o3', 266, 232, 'alle punten op één lijn', {grootte:20, nadruk:true, fase:[.7, 1]})]}
 ]);
})();

// ---- y = 2,5 × x² − 6 bij x = 4: vierkanten van 16 hokjes ----
const kwadraat = (() => {
 const C = 22, Y = 76, X0 = 24, plek = i => { const v = Math.floor(i / 16), n = i % 16; return v < 2 ? {x:X0 + v * 108 + (n % 4) * C, y:Y + Math.floor(n / 4) * C} : {x:X0 + 216 + (n % 2) * C, y:Y + Math.floor(n / 2) * C}; };
 const hok = (i, e = {}) => vak('h' + i, plek(i).x, plek(i).y, C, C, {lijn:1, ...e});
 const som = (d) => somrij(d, {y:42, grootte:28}), zin = (id, t, e = {}) => tekst(id, 200, 214, t, {grootte:26, ...e});
 const weg = i => ({x:318 + ((i - 34) % 3) * 26, y:112 + Math.floor((i - 34) / 3) * 26});
 return metMaat(MAAT, [
  {items:[...som([['y', 'y = 2,5 ×'], ['x', 'x²', V1], ['m', '−'], ['z', '6', V2]]), zin('o0', 'x = 4')]},
  {duur:1200, items:[...som([['y1', 'y = 2,5 ×'], ['x1', '4²', V1], ['m1', '−'], ['z1', '6', V2]]), zin('o1', 'Zet 4 op de plek van x')]},
  {duur:2000, items:[...som([['y1', 'y = 2,5 ×'], ['x1', '4²', V1], ['m1', '−'], ['z1', '6', V2]]), ...reeks(16).map(i => hok(i, {fase:beurt(i, 16)})), zin('o2', '4 rijen van 4 = 16', NADRUK)]},
  {duur:2000, items:[...som([['y3', 'y ='], ['x3', '2,5 × 16', V1], ['m3', '−'], ['z3', '6', V2]]), ...reeks(40).map(i => hok(i, i > 15 ? {begin:{x:plek(i % 16).x, zicht:0}, fase:i < 32 ? [0, .5] : [.5, 1]} : {})), zin('o3', '16 + 16 + 8 = 40', NADRUK)]},
  {duur:2000, items:[...som([['y4', 'y ='], ['x4', '40', V1], ['m4', '−'], ['z4', '6', V2]]), ...reeks(40).map(i => i < 34 ? hok(i) : hok(i, {...weg(i), tint:2, fase:beurt(39 - i, 6)})), zin('o4', 'haal er 6 af')]},
  {duur:900, items:[...som([['y5', 'y ='], ['x5', '34', NADRUK]]), ...reeks(34).map(i => hok(i)), zin('o5', '16 + 16 + 2 = 34')]}
 ]);
})();

// ---- Regel opstellen: 4 uur kost 20 euro, 8 uur kost 36 euro ----
const opstellen = (() => {
 const G = assenstelsel({x:52, y:28, b:210, h:166, maxx:9, maxy:40, stapy:10, xnaam:'uur', ynaam:'€'}), {X, Y} = G;
 const P = [G.punt('p4', 4, 20, {straal:8}), G.punt('p8', 8, 36, {straal:8})];
 const trede = (id, u, e = {}) => [streep('h' + id, X(u), Y(4 + 4 * u), X(u + 1), Y(4 + 4 * u), {nadruk:1, ...e}), streep('v' + id, X(u + 1), Y(4 + 4 * u), X(u + 1), Y(8 + 4 * u), {nadruk:1, ...e})];
 const zij = (id, y, t, e = {}) => tekst(id, 333, y, t, {grootte:18, ...e});
 return metMaat(MAAT, [
  {items:[...G.items]},
  {duur:1600, items:[...G.items, {...P[0], fase:[0, .5]}, {...P[1], fase:[.5, 1]}, zij('a', 70, '4 u: € 20', {fase:[0, .5]}), zij('b', 100, '8 u: € 36', {fase:[.5, 1]})]},
  {duur:2000, items:[...G.items, streep('dx', X(4), Y(20), X(8), Y(20), {groei:true, nadruk:1, fase:[0, .5]}), {soort:'lijn', id:'dy', x1:X(8), y1:Y(20), x2:X(8), y2:Y(36), tint:2, begin:{y2:Y(20), zicht:0}, fase:[.5, 1]}, ...P, zij('dx1', 70, '4 uur erbij', {fase:[.3, .5]}), zij('dy1', 100, '€ 16 erbij', {vlak:2, fase:[.8, 1]})]},
  {duur:2600, items:[...G.items, ...reeks(4).flatMap(k => trede(k + 4, k + 4, {fase:beurt(k, 4)})), ...P, zij('q1', 70, '16 : 4 = 4'), zij('q2', 100, '€ 4 per uur', {vlak:1, fase:[.8, 1]})]},
  {duur:2800, items:[...G.items, ...reeks(4).flatMap(k => trede(k + 4, k + 4, {nadruk:0, zicht:.4})), ...reeks(4).flatMap(k => trede(k, k, {fase:beurt(3 - k, 4)})), ...P, G.punt('p0', 0, 4, {straal:8, tint:2, fase:[.9, 1]}), zij('r1', 70, '20 − 4 × 4'), zij('r2', 100, '= € 4 vast', {vlak:2, fase:[.85, 1]})]},
  {duur:1600, items:[...G.items, G.lijn('lijn', [0, 4], [9, 40], {groei:true}), ...P, G.punt('p0', 0, 4, {straal:8, tint:2}), ...somrij([['s1', 'y ='], ['s2', '4x', V1], ['s3', '+'], ['s4', '4', V2]], {x:332, y:70, grootte:22, ruimte:.3}), zij('c1', 118, 'bij 8 uur:', {grootte:18}), zij('c2', 144, '4 × 8 + 4', {grootte:20}), zij('c3', 170, '= 36', {nadruk:true})]}
 ]);
})();

// ---- Parkeren: verhaal, formule, tabel en grafiek ----
const parkeren = (() => {
 const G = assenstelsel({x:234, y:26, b:134, h:166, maxx:4, maxy:12, stapy:2, xnaam:'', ynaam:'K (€)'});
 const F = somrij([['k', 'K ='], ['b', '2', V2], ['p', '+'], ['a', '3 × t', V1]], {x:104, y:50, grootte:26});
 const tab = (n, nu) => tabel('t', 14, 76, [['t', 0, 1, 2], ['K', ...[2, 5, 8].map((v, i) => i < n ? v : '')]], {kop:36, cel:46, f:(r, k) => k && k - 1 === nu ? {kleur:.35} : {}});
 const munt = (u, i, e = {}) => u < 0 ? stip('v' + i, 24 + i * 20, 184, {straal:9, tint:2, ...e}) : stip(`m${u}-${i}`, 74 + u * 70 + i * 20, 184, {straal:9, ...e});
 const vast = [munt(-1, 0), munt(-1, 1)], uur = (u, f) => reeks(3).map(i => munt(u, i, f ? {begin:{y:226, zicht:0}, fase:beurt(i, 3)} : {}));
 const nl = tekst('nt', 301, 230, 't in uren', {grootte:16, vet:false});
 return metMaat(MAAT, [
  {items:[tekst('v1', 200, 70, '€ 2 bij binnenkomst', {grootte:26, vlak:2}), tekst('v2', 200, 124, '€ 3 per uur', {grootte:26, vlak:1})]},
  {duur:1400, items:F.map(it => ({...it, x:it.x + 96, y:100, grootte:34}))},
  {duur:1600, items:[...F, ...tab(1, 0), ...vast, ...G.items, nl, G.punt('q0', 0, 2, {tint:2, fase:[.6, 1]})]},
  {duur:1600, items:[...F, ...tab(2, 1), ...vast, ...uur(0, true), ...G.items, nl, G.lijn('l1', [0, 2], [1, 5], {groei:true}), G.punt('q0', 0, 2, {tint:2}), G.punt('q1', 1, 5, {fase:[.8, 1]})]},
  {duur:1600, items:[...F, ...tab(3, 2), ...vast, ...uur(0), ...uur(1, true), ...G.items, nl, G.lijn('l1', [0, 2], [1, 5]), G.lijn('l2', [1, 5], [2, 8], {groei:true}), G.punt('q0', 0, 2, {tint:2}), G.punt('q1', 1, 5), G.punt('q2', 2, 8, {fase:[.8, 1]})]},
  {duur:1200, items:[...F, ...tab(3), ...vast, ...uur(0), ...uur(1), ...G.items, nl, G.lijn('l1', [0, 2], [1, 5]), G.lijn('l2', [1, 5], [2, 8]), G.lijn('l3', [2, 8], [10 / 3, 12], {groei:true}), G.punt('q0', 0, 2, {tint:2}), G.punt('q1', 1, 5), G.punt('q2', 2, 8), tekst('neg', 110, 232, 'start bij t = 0', {grootte:20, nadruk:true})]}
 ]);
})();

// ---- Twee tarieven: A = 2 per uur, B = 3 en 1 per uur ----
const tarieven = (() => {
 const G = assenstelsel({x:44, y:26, b:176, h:168, maxx:6, maxy:12, stapy:2, xnaam:'', ynaam:'€'});
 const a = u => [u, 2 * u], b = u => [u, 3 + u], nl = tekst('nt', 132, 230, 'uren', {grootte:16, vet:false});
 const kaart = [tekst('ka', 316, 40, 'A: 2 per uur', {grootte:16, vlak:1}), tekst('kb', 316, 72, 'B: 3 + 1 per uur', {grootte:16, vlak:2})];
 const stand = (u, e = {}) => [tekst('su' + u, 324, 116, u ? `na ${u} uur` : 'bij de start', {grootte:18}), ...somrij([['sa' + u, `A ${2 * u}`, V1], ['sb' + u, `B ${3 + u}`, V2]], {x:324, y:152, grootte:24, ruimte:.8})].map(it => ({...it, ...e}));
 const tot = u => [G.lijn('la', a(0), a(u)), G.lijn('lb', b(0), b(u)), G.punt('pa', ...a(u)), G.punt('pb', ...b(u), {tint:2})].map(it => it.id === 'lb' ? {...it, tint:2} : it);
 const op = (id, t) => tekst(id, 324, 194, t, {grootte:18, nadruk:true, fase:[.7, 1]});
 return metMaat(MAAT, [
  {items:[...G.items, nl, ...kaart]},
  {duur:900, items:[...G.items, nl, ...kaart, G.punt('pa', 0, 0), G.punt('pb', 0, 3, {tint:2}), G.lijn('la', [0, 0], [0, 0]), {...G.lijn('lb', [0, 3], [0, 3]), tint:2}, ...stand(0)]},
  {duur:1600, items:[...G.items, nl, ...kaart, ...tot(1), ...stand(1), op('o1', 'A is goedkoper')]},
  {duur:2200, items:[...G.items, nl, ...kaart, ...tot(3), ...stand(3), {soort:'kader', id:'k', cx:G.X(3), cy:G.Y(6), straal:16, fase:[.8, 1]}, op('o2', 'even duur')]},
  {duur:2200, items:[...G.items, nl, ...kaart, ...tot(5), ...stand(5), {soort:'kader', id:'k', cx:G.X(3), cy:G.Y(6), straal:16}, op('o3', 'B is goedkoper')]},
  {duur:900, items:[...G.items, nl, ...kaart, {soort:'lijnstuk', id:'grens', x1:G.X(3), x2:G.X(3), y1:G.Y(0), y2:G.Y(12)}, ...tot(5), {soort:'kader', id:'k', cx:G.X(3), cy:G.Y(6), straal:16}, tekst('e1', 324, 130, 'tot 3 uur: A', {grootte:18, vlak:1}), tekst('e2', 324, 172, 'na 3 uur: B', {grootte:18, vlak:2})]}
 ]);
})();

// ---- De balans: 3x + 4 = 19 ----
const balans = (() => {
 const arm = [streep('arm', 40, 164, 360, 164), streep('poot', 200, 164, 200, 196), streep('voet', 166, 196, 234, 196), streep('sl', 16, 156, 184, 156), streep('sr', 216, 156, 384, 156)];
 const doos = (i, e = {}) => vak('x' + i, 20 + i * 38, 120, 34, 34, {t:'x', letter:22, ...e}), L = i => ({x:146 + (i % 2) * 22, y:124 + Math.floor(i / 2) * 22});
 const links = (i, e = {}) => stip('l' + i, L(i).x, L(i).y, {straal:9, tint:2, ...e}), R = i => ({x:230 + (i % 7) * 22, y:146 - Math.floor(i / 7) * 22});
 const rechts = (i, p, e = {}) => stip('r' + i, p.x, p.y, {straal:9, tint:2, ...e}), G = i => { const g = Math.floor(i / 5), n = i % 5; return {x:230 + g * 54 + (n % 2) * 21, y:146 - Math.floor(n / 2) * 21}; };
 const rij = i => ({x:26 + i * 38 , y:150 - 0}), som = d => somrij(d, {y:42, grootte:32}), op = (id, t, e = {}) => tekst(id, 200, 230, t, {grootte:22, ...e});
 const inDoos = i => { const g = Math.floor(i / 5), n = i % 5; return {x:28 + g * 38 + [0, 18, 9, 0, 18][n], y:128 + [0, 0, 9, 18, 18][n]}; };
 return metMaat(MAAT, [
  {items:[...som([['a', '3x', V1], ['p', '+'], ['b', '4', V2], ['i', '='], ['c', '19', V2]]), ...arm, ...reeks(3).map(i => doos(i)), ...reeks(4).map(i => links(i)), ...reeks(19).map(i => rechts(i, R(i)))]},
  {duur:2000, items:[...som([['a', '3x', V1], ['p', '+'], ['b', '4', V2], ['i', '='], ['c', '19', V2]]), ...arm, ...reeks(3).map(i => doos(i)), ...reeks(4).map(i => links(i, {y:L(i).y - 62, zicht:.3, fase:beurt(i, 4)})), ...reeks(19).map(i => i < 15 ? rechts(i, R(i)) : rechts(i, {x:R(i).x, y:R(i).y - 40}, {zicht:.3, fase:beurt(i - 15, 4)})), op('o1', 'links 4 eraf, rechts 4 eraf')]},
  {duur:900, items:[...som([['a2', '3x', V1], ['i2', '='], ['c2', '15', V2]]), ...arm, ...reeks(3).map(i => doos(i)), ...reeks(15).map(i => rechts(i, R(i)))]},
  {duur:2000, items:[...som([['a2', '3x', V1], ['i2', '='], ['c2', '15', V2]]), ...arm, ...reeks(3).map(i => doos(i)), ...reeks(15).map(i => rechts(i, G(i), {fase:beurt(Math.floor(i / 5), 3)})), ...reeks(3).map(g => kader('g' + g, 218 + g * 54, 90, 46, 68, {fase:[(g + .7) / 3, (g + 1) / 3]})), op('o3', 'verdeel in 3 gelijke groepen')]},
  {duur:1200, items:[...som([['a4', 'x', V1], ['i4', '='], ['c4', '5', V2]]), ...arm, doos(0), ...reeks(2).map(i => doos(i + 1, {zicht:.25})), ...reeks(15).map(i => rechts(i, G(i), i > 4 ? {zicht:.25} : {})), op('o4', 'één doos weegt evenveel als 5')]},
  {duur:2600, items:[...somrij([['a5', '3 × 5', V1], ['p5', '+'], ['b5', '4', V2], ['i5', '= 19', NADRUK]], {y:42, grootte:32}), ...arm, ...reeks(3).map(i => doos(i, {t:'5', begin:{t:'x', zicht:1}})), ...reeks(4).map(i => links(i, {fase:[.2, .6]})), ...reeks(19).map(i => rechts(i, R(i), {fase:[.2, .7]})), op('o5', 'controle: links en rechts 19')]}
 ]);
})();

// ---- Een kajak huren: 7 + 4x = 27 ----
const kajak = (() => {
 const S = 12, X = 38, Y = 70, vast = (e = {}) => vak('v', X, Y, 7 * S, 44, {tint:2, t:'7', letter:22, ...e});
 const uur = (i, e = {}) => vak('u' + i, X + 7 * S + i * 4 * S, Y, 4 * S, 44, {t:'4', letter:22, ...e});
 const som = d => somrij(d, {y:42, grootte:28}), betaald = (e = {}) => vak('b', X, Y + 58, 27 * S, 44, {kleur:0, t:'27', letter:22, lijn:2.5, ...e}), zin = (id, t, e = {}) => tekst(id, 200, 214, t, {grootte:22, ...e});
 const uren = (n, f) => reeks(n).map(i => tekst('n' + i, X + 7 * S + (i + .5) * 4 * S, 148, String(i + 1), {grootte:20, ...(f ? {fase:beurt(i, n)} : {})}));
 return metMaat(MAAT, [
  {items:[tekst('z1', 200, 74, '€ 7 vooraf', {grootte:26, vlak:2}), tekst('z2', 200, 124, '€ 4 per uur', {grootte:26, vlak:1}), tekst('z3', 200, 174, 'betaald: € 27', {grootte:26})]},
  {duur:900, items:[tekst('k', 200, 110, 'x = aantal uren', {grootte:32, vlak:1}), zin('o1', 'dat weet je nog niet')]},
  {duur:1000, items:[...som([['a', '7', V2]]), vast({begin:{b:0, zicht:1}}), zin('o2', 'dit betaal je altijd')]},
  {duur:2400, items:[...som([['a', '7', V2], ['p', '+'], ['c', '4 × x', V1]]), vast(), ...reeks(3).map(i => uur(i, {begin:{b:0, zicht:0}, fase:beurt(i, 3)})), ...uren(3, true), tekst('dots', X + 20 * S, 100, '…', {grootte:28, fase:[.9, 1]}), zin('o3', 'elk uur komt er 4 bij')]},
  {duur:1600, items:[...som([['a', '7', V2], ['p', '+'], ['c', '4x', V1], ['i', '= 27']]), vast(), ...reeks(3).map(i => uur(i)), uur(3, {b:8 * S, kleur:.25, t:'?', fase:[.5, 1]}), betaald({begin:{b:0, zicht:1}, fase:[0, .6]}), zin('o4', 'samen precies zo lang als 27')]},
  {duur:2000, items:[...som([['a5', '4x', V1], ['i5', '= 27 − 7 = 20']]), vast({zicht:.3}), ...reeks(5).map(i => uur(i, i > 2 ? {fase:beurt(i - 3, 2)} : {})), betaald({x:X + 7 * S, b:20 * S, t:'20', fase:[0, .5]}), zin('o5', '20 is 5 keer 4, dus x = 5 uur', {nadruk:true, fase:[.7, 1]})]}
 ]);
})();

// ---- Een vat van 40 liter, 5 liter per minuut ----
const vat = (() => {
 const G = assenstelsel({x:180, y:26, b:196, h:166, maxx:12, stapx:2, maxy:60, stapy:10, xnaam:'', ynaam:'liter'});
 const bak = (l, e = {}) => ({soort:'vat', id:'vat', x:70, y:192, b:88, h:126, v:l / 40, ...e}), nl = tekst('nt', 278, 230, 'minuten', {grootte:16, vet:false});
 const kraan = [vak('kr', 20, 28, 42, 12, {kleur:0}), vak('kr2', 54, 28, 12, 20, {kleur:0})], straal = {soort:'lijn', id:'st', x1:60, x2:60, y1:50, y2:190, dik:6};
 const stand = (id, t) => tekst(id, 70, 222, t, {grootte:20}), max = {soort:'lijnstuk', id:'max', x1:G.X(0), x2:G.X(12), y1:G.Y(40), y2:G.Y(40)};
 return metMaat(MAAT, [
  {items:[bak(0), ...kraan, ...G.items, nl, stand('s0', '0 min')]},
  {duur:2000, items:[straal, bak(20), ...kraan, ...G.items, nl, G.lijn('l', [0, 0], [4, 20], {groei:true}), G.punt('p', 4, 20, {begin:{x:G.X(0), y:G.Y(0), zicht:1}}), stand('s4', '4 min: 20 L')]},
  {duur:2000, items:[straal, bak(40), ...kraan, ...G.items, nl, max, G.lijn('l', [0, 0], [8, 40]), G.punt('p', 8, 40), stand('s8', '8 min: vol')]},
  {duur:2000, items:[straal, bak(40), ...kraan, ...reeks(2).map(k => ({soort:'lijn', id:'over' + k, x1:k ? 118 : 22, x2:k ? 126 : 14, y1:66, y2:190, dik:4, begin:{y2:66, zicht:1}, fase:[.2, .6]})), ...G.items, nl, max, G.lijn('l', [0, 0], [8, 40]), {...G.lijn('m', [8, 40], [10, 50], {groei:true}), tint:2, stippel:1}, G.punt('p', 8, 40), G.punt('q', 10, 50, {tint:2, fase:[.8, 1]}), tekst('f', G.X(10) - 6, G.Y(50) - 16, '50?', {grootte:20, vlak:2, fase:[.8, 1]}), stand('s10', '10 min: over')]},
  {duur:1600, items:[bak(40), ...G.items, nl, max, G.lijn('l', [0, 0], [8, 40]), G.lijn('n', [8, 40], [12, 40], {groei:true}), {...G.lijn('m', [8, 40], [10, 50]), tint:2, stippel:1, zicht:.35}, G.punt('p', 8, 40), stand('s12', 'altijd 40 L')]},
  {duur:900, items:[bak(40), ...G.items, nl, max, G.lijn('l', [0, 0], [8, 40]), G.lijn('n', [8, 40], [12, 40]), {soort:'lijnstuk', id:'grens', x1:G.X(8), x2:G.X(8), y1:G.Y(0), y2:G.Y(60)}, G.punt('p', 8, 40), tekst('g1', G.X(3.6), G.Y(50), '5 × t klopt', {grootte:18, vlak:1}), tekst('g2', G.X(10.2), G.Y(50), 'niet meer', {grootte:16, vlak:2}), stand('s13', 'max. 40 L')]}
 ]);
})();

// ---- 3(x + 2) is 3x + 6 en niet 3x + 2 ----
const gelijkwaardig = (() => {
 const doos = (id, x, y, e = {}) => vak(id, x, y, 40, 34, {t:'x', letter:22, ...e}), een = (id, x, y, e = {}) => stip(id, x, y, {straal:12, tint:2, t:'1', letter:14, ...e});
 const zak = (k, e = {}) => kader('z' + k, 16 + k * 126, 66, 116, 56, e), som = (d, y = 40) => somrij(d, {y, grootte:28});
 const inZak = e => reeks(3).flatMap(k => [doos('d' + k, 24 + k * 126, 77, e?.(k)), een(`a${k}-0`, 84 + k * 126, 94, e?.(k)), een(`a${k}-1`, 112 + k * 126, 94, e?.(k))]);
 const los = (y, n, id, leeg) => [...reeks(3).map(k => doos(id + 'd' + k, 98 + k * 46, y, leeg ? {t:'0', kleur:0, zicht:.5} : {})), ...reeks(n).map(i => een(id + 'e' + i, 252 + i * 26, y + 17))];
 const A = [tekst('la', 50, 100, '3(x + 2)', {grootte:20})], B = [tekst('lb', 50, 168, '3x + 2', {grootte:20})];
 return metMaat(MAAT, [
  {items:som([['a', '3(x + 2)']])},
  {duur:1800, items:[...som([['a', '3(x + 2)']]), ...inZak(k => ({fase:beurt(k, 3)})), ...reeks(3).map(k => zak(k, {fase:beurt(k, 3)})), tekst('o', 200, 170, '3 keer (x en 2)', {grootte:24, fase:[.7, 1]})]},
  {duur:2200, items:[...som([['b1', '3x', V1], ['b2', '+'], ['b3', '6', V2]]), ...reeks(3).flatMap(k => [doos('d' + k, 60 + k * 46, 77, {fase:[0, .5]}), een(`a${k}-0`, 222 + k * 52, 94, {fase:[.4, 1]}), een(`a${k}-1`, 248 + k * 52, 94, {fase:[.4, 1]})]), tekst('o2', 200, 170, '3 dozen en 6 losse', {grootte:24})]},
  {duur:1400, items:[...som([['c1', 'Is dat 3x + 2?']]), ...A, ...los(83, 6, 'p'), ...B, ...los(151, 2, 'q').map((it, i) => ({...it, fase:beurt(i, 5)})), tekst('o3', 200, 224, 'onder ontbreken er 4', {grootte:22, nadruk:true, fase:[.8, 1]})]},
  {duur:1600, items:[...som([['c2', 'Vul x = 0 in']]), ...A, ...los(83, 6, 'p', true), ...B, ...los(151, 2, 'q', true), tekst('o4', 200, 224, 'boven 6, onder 2: niet gelijk', {grootte:22, nadruk:true, fase:[.6, 1]})]}
 ]);
})();

export default {'c.formula': invullen, 'c.graph': tekenen, 'rk.b.008': kwadraat, 'rk.b.009': opstellen, 'rk.b.014': parkeren, 'rk.b.015': tarieven, 'rk.b.035': balans, 'rk.b.036': kajak, 'rk.b.037': vat, 'rk.b.038': gelijkwaardig};
