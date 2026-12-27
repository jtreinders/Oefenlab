// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs "Diagrammen" en "Gemiddelde, mediaan en spreiding".
import {MAAT, reeks, beurt, tekst, stip, metMaat, kader, streep, getallenlijn, V1, V2, NADRUK} from './bouwstenen.js';

const vak = (id, x, y, b, h, extra = {}) => ({soort:'stuk', id, x, y, b, h, kleur:1, ...extra});
const zin = (id, t, e = {}) => tekst(id, 200, 228, t, {grootte:22, ...e}), t2 = (id, x, y, t, e = {}) => tekst(id, x, y, t, {grootte:22, ...e});
const lijnstuk = (id, x1, y1, x2, y2, e = {}) => ({soort:'lijnstuk', id, x1, y1, x2, y2, ...e});

// ---- 1 plaatje = 5 broodjes; donderdag 7, dinsdag 8 ----
const beeld = (() => {
 const X = 76, S = 34, B = (d, i, e = {}) => stip(`${d}${i}`, X + i * S, d === 'd' ? 92 : 148, {straal:15, tint:d === 'd' ? 1 : 2, letter:15, ...e}), rij = (d, n, f) => reeks(n).map(i => B(d, i, f?.(i))), kop = [t2('kd', 34, 99, 'do', {grootte:20}), t2('kt', 34, 155, 'di', {grootte:20})], leg = [stip('leg', 130, 38, {straal:15, kleur:.5}), t2('lt', 236, 45, '= 5 broodjes', {grootte:20})];
 return metMaat(MAAT, [
  {items:[...leg, ...kop, ...rij('d', 7), ...rij('t', 8)]},
  {duur:2000, items:[...leg, ...kop, ...rij('d', 7, i => ({t:'5', fase:beurt(i, 7)})), ...rij('t', 8, () => ({kleur:.2})), zin('z1', 'donderdag: 7 × 5 = 35', V1)]},
  {duur:2000, items:[...leg, ...kop, ...rij('d', 7, () => ({t:'5', kleur:.2})), ...rij('t', 8, i => ({t:'5', fase:beurt(i, 8)})), zin('z2', 'dinsdag: 8 × 5 = 40', V2)]},
  {duur:900, items:[...leg, ...kop, ...rij('d', 7, () => ({t:'5'})), ...rij('t', 8, () => ({t:'5'})), zin('z3', '35 + 40 = 75 broodjes', NADRUK)]}
 ]);
})();

// Twee staven met een as die van `nul` tot `max` loopt.
const staven = (nul, max, waarden, {x = 70, y = 186, h = 150, per = 2, b = 54, kleur = .8} = {}) => {
 const Y = v => y - (v - nul) / (max - nul) * h, n = Math.round((max - nul) / per);
 return {Y, items:[streep('ay', x, y, x, y - h - 6), streep('ax', x, y, x + 200, y), ...waarden.map(([v, t], i) => vak('st' + i, x + 28 + i * 90, Y(v), b, y - Y(v), {tint:i + 1, kleur})), ...waarden.map(([v, t], i) => t2('sv' + i, x + 28 + b / 2 + i * 90, Y(v) - 8, String(v), {grootte:20}))], schaal:reeks(n + 1).flatMap(i => [streep('as' + (nul + i * per), x - 5, Y(nul + i * per), x, Y(nul + i * per)), t2('al' + (nul + i * per), x - 22, Y(nul + i * per) + 6, String(nul + i * per), {grootte:16, vet:false})])};
};

// ---- As vanaf 40 of vanaf 0 ----
const eerlijk = (() => {
 const A = staven(40, 50, [[42], [50]]), B = staven(0, 50, [[42], [50]], {per:10}), z = (id, y, t, e = {}) => t2(id, 330, y, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...A.items, ...A.schaal, z('a', 100, 'diagram A')]},
  {duur:1800, items:[...A.items, ...A.schaal, ...reeks(5).map(i => vak('m' + i, 188 + 60, A.Y(40) - (i + 1) * (A.Y(40) - A.Y(42)), 18, A.Y(40) - A.Y(42), {lijn:1.5, kleur:.6, fase:beurt(i, 5)})), z('b', 90, '5 keer'), z('b2', 116, 'zo lang'), zin('z1', 'maar 50 is geen 5 × 42')]},
  {duur:2400, items:[...B.items, ...B.schaal, z('c', 100, 'diagram B'), zin('z2', 'de as begint nu bij 0')]},
  {duur:1200, items:[...B.items, ...B.schaal, lijnstuk('v1', 70, B.Y(42), 270, B.Y(42)), lijnstuk('v2', 70, B.Y(50), 270, B.Y(50)), z('d', 84, 'een klein'), z('d2', 110, 'verschil'), zin('z3', 'B laat de verhouding goed zien', NADRUK)]}
 ]);
})();

// ---- Sector van 72 graden, 150 keuzes ----
const sector = (() => {
 const C = [108, 106], punt = (i, e = {}) => ({soort:'taartpunt', id:'p' + i, cx:C[0], cy:C[1], straal:82, van:i * 72, tot:(i + 1) * 72, tint:i ? 1 : 2, kleur:i ? .25 : 1, ...e}), n = (i, t, e = {}) => { const g = (i * 72 + 36) * Math.PI / 180; return t2(`n${i}-${t}`, C[0] + 52 * Math.sin(g), C[1] - 52 * Math.cos(g) + 7, t, {grootte:18, ...e}); }, z = (id, y, t, e = {}) => t2(id, 300, y, t, e);
 return metMaat(MAAT, [
  {items:[...reeks(5).map(i => punt(i, i ? {rand:0} : {})), {soort:'cirkel', id:'om', cx:C[0], cy:C[1], straal:82, vul:false}, n(0, '72°'), z('q', 110, 'welk deel?')]},
  {duur:2200, items:[...reeks(5).map(i => punt(i, {fase:beurt(i, 5)})), {soort:'cirkel', id:'om', cx:C[0], cy:C[1], straal:82, vul:false}, ...reeks(5).map(i => n(i, '72°', {fase:beurt(i, 5)})), z('a', 96, '360° : 72° = 5'), z('a2', 130, '5 gelijke punten', {grootte:20})]},
  {duur:1400, items:[...reeks(5).map(i => punt(i, i ? {} : {uit:8})), ...reeks(5).map(i => n(i, '20%')), z('b', 96, '72 : 360 = 0,20'), z('b2', 130, '20%', NADRUK)]},
  {duur:1600, items:[...reeks(5).map(i => punt(i, i ? {} : {uit:8})), ...reeks(5).map(i => n(i, '30', {fase:beurt(i, 5)})), z('c', 96, '150 keuzes'), z('c2', 130, '0,20 × 150 = 30', {nadruk:true, grootte:20})]}
 ]);
})();

// ---- Boeken van vier genres ----
const kiezen = (() => {
 const G = [['strip', 40], ['spanning', 30], ['fantasy', 20], ['humor', 10]], K = [1, 2, 3, 1], X = i => 44 + i * 58, H = v => v * 3.2, st = (i, e = {}) => vak('s' + i, X(i), 176 - H(G[i][1]), 42, H(G[i][1]), {tint:K[i], kleur:i === 3 ? .35 : .85, ...e}), nm = [['strip', 0], ['spann.', 1], ['fant.', 2], ['humor', 3]].map(([t, i]) => t2('nm' + i, X(i) + 21, 196, t, {grootte:16}));
 const rijen = G.map(([t, v], i) => [vak('r' + i, 60, 44 + i * 36, 120, 36, {t, letter:18, kleur:.12, lijn:1.5}), vak('w' + i, 180, 44 + i * 36, 60, 36, {t:String(v), letter:18, kleur:0, lijn:1.5})]).flat(), z = (id, y, t, e = {}) => t2(id, 330, y, t, {grootte:18, ...e});
 let nu = 0; const taart = G.map(([, v], i) => { const it = {soort:'taartpunt', id:'t' + i, cx:130, cy:108, straal:80, van:nu * 3.6, tot:(nu + v) * 3.6, tint:K[i], kleur:i === 3 ? .35 : .85, fase:beurt(i, 4)}, g = (nu + v / 2) * 3.6 * Math.PI / 180; nu += v; return [it, t2('tp' + i, 130 + 54 * Math.sin(g), 108 - 54 * Math.cos(g) + 6, v + '%', {grootte:16, fase:beurt(i, 4)})]; }).flat();
 return metMaat(MAAT, [
  {items:[...rijen, z('q', 110, 'welk diagram?')]},
  {duur:900, items:[...rijen, z('a', 96, 'doel:', {}), z('a2', 124, 'vergelijken', NADRUK), zin('z1', 'hoeveel boeken per genre?')]},
  {duur:2000, items:[...reeks(4).map(i => st(i, {begin:{y:176, h:0, zicht:1}, fase:beurt(i, 4)})), ...G.map(([, v], i) => t2('sv' + i, X(i) + 21, 168 - H(v), String(v), {grootte:18, fase:beurt(i, 4)})), ...nm, z('b', 96, 'de langste'), z('b2', 122, 'zie je meteen'), zin('z2', 'aantallen: staafdiagram', NADRUK)]},
  {duur:2000, items:[...taart, z('c', 96, 'samen 100'), z('c2', 122, 'elk een deel'), zin('z3', 'deel van het geheel: cirkeldiagram', NADRUK)]}
 ]);
})();

// ---- 98 en 102 bezoekers, as vanaf 96 ----
const kritisch = (() => {
 const A = staven(96, 104, [[98], [102]], {per:2}), B = staven(0, 104, [[98], [102]], {per:20}), z = (id, y, t, e = {}) => t2(id, 332, y, t, {grootte:20, ...e});
 return metMaat(MAAT, [
  {items:[...A.items, ...A.schaal, z('q', 100, 'veel drukker?')]},
  {duur:1000, items:[...A.items, ...A.schaal, z('a', 84, '98', V1), z('a2', 120, '102', V2), zin('z1', 'lees de echte getallen')]},
  {duur:1600, items:[...A.items, ...A.schaal, kader('k', 34, A.Y(96) - 14, 30, 24), ...reeks(3).map(i => vak('m' + i, 248, A.Y(96) - (i + 1) * (A.Y(96) - A.Y(98)), 16, A.Y(96) - A.Y(98), {lijn:1.5, kleur:.6, fase:beurt(i, 3)})), z('b', 84, 'lijkt 3 keer'), z('b2', 110, 'zo hoog'), zin('z2', 'want de as begint bij 96')]},
  {duur:2400, items:[...B.items, ...B.schaal, z('c', 84, 'as vanaf 0'), z('c2', 114, 'bijna gelijk', NADRUK), zin('z3', 'echt verschil: 102 − 98 = 4')]}
 ]);
})();

// ---- Gemiddeld 9 op 5 dagen: 10, 7, 11, 9 en ? ----
const gemiddelde = (() => {
 const s = 14, W = [10, 7, 11, 9, 8], X = i => 34 + i * 54, Y = k => 186 - (k + 1) * s, blok = (i, k, e = {}) => vak(`b${i}-${k}`, X(i), Y(k), 40, s, {lijn:1, kleur:.7, ...e}), kol = (i, n, f) => reeks(n).map(k => blok(i, k, f?.(k))), dag = reeks(5).map(i => t2('d' + i, X(i) + 20, 206, String(i + 1), {grootte:17, vet:false})), lijn9 = lijnstuk('l9', 24, 186 - 9 * s, 300, 186 - 9 * s), z = (id, y, t, e = {}) => t2(id, 346, y, t, {grootte:20, ...e});
 // Hoe de blokken boven de 9 verhuizen: 1 van dag 1 en 2 van dag 3 vullen dag 2 en dag 5.
 const plek = {'0-9':[1, 7], '2-9':[1, 8], '2-10':[4, 8]};
 return metMaat(MAAT, [
  {items:[...reeks(4).flatMap(i => kol(i, W[i])), vak('q', X(4), Y(8), 40, 9 * s, {kleur:0, t:'?', letter:28}), lijn9, ...dag, z('g', 66, 'gem. 9')]},
  {duur:2000, items:[...reeks(5).flatMap(i => reeks(9).map(k => vak(`v${i}-${k}`, X(i), Y(k), 40, s, {tint:3, lijn:1, kleur:.5, fase:beurt(i, 5)}))), lijn9, ...dag, z('a', 100, '5 × 9'), z('a2', 128, '= 45', {vlak:3}), zin('z1', 'zoveel zijn het er samen')]},
  {duur:1600, items:[...reeks(4).flatMap(i => kol(i, W[i])), ...reeks(4).map(i => t2('w' + i, X(i) + 20, Y(W[i] - 1) - 6, String(W[i]), {grootte:18})), vak('q', X(4), Y(8), 40, 9 * s, {kleur:0, t:'?', letter:28, zicht:.4}), ...dag, z('b', 100, 'bekend:'), z('b2', 128, '37', V1), zin('z2', '10 + 7 + 11 + 9 = 37')]},
  {duur:1600, items:[...reeks(4).flatMap(i => kol(i, W[i])), ...kol(4, 8, k => ({tint:2, fase:beurt(k, 8)})), ...dag, z('c', 100, '45 − 37'), z('c2', 128, '= 8', V2), zin('z3', 'dag 5: 8 appels', NADRUK)]},
  {duur:2200, items:[...reeks(5).flatMap(i => kol(i, W[i], k => { const p = plek[`${i}-${k}`]; return {tint:i === 4 ? 2 : 1, ...(p ? {x:X(p[0]), y:Y(p[1]), kleur:1} : {})}; })), lijn9, ...dag, z('d', 100, 'overal 9'), zin('z4', 'controle: eerlijk verdeeld is het 9', {grootte:20})]}
 ]);
})();

// ---- 4 lopers van 12 en 6 lopers van 15 ----
const gewogen = (() => {
 const X = i => 24 + i * 28, H = v => v * 9, kol = (i, v, e = {}) => vak('k' + i, X(i), 180 - H(v), 25, H(v), {tint:i < 4 ? 1 : 2, kleur:.75, lijn:1.5, t:String(v), letter:14, ...e}), alle = f => reeks(10).map(i => kol(i, i < 4 ? 12 : 15, f?.(i))), z = (id, y, t, e = {}) => t2(id, 350, y, t, {grootte:18, ...e}), voet = [t2('v1', 80, 200, '4 lopers', {grootte:17}), t2('v2', 220, 200, '6 lopers', {grootte:17})];
 return metMaat(MAAT, [
  {items:[...alle(), ...voet]},
  {duur:1200, items:[...alle(i => i > 3 ? {zicht:.2} : {}), ...voet, z('a', 96, '4 × 12'), z('a2', 124, '= 48', {vlak:1, grootte:22}), zin('z1', 'groep 1 samen: 48 minuten')]},
  {duur:1200, items:[...alle(i => i < 4 ? {zicht:.2} : {}), ...voet, z('b', 96, '6 × 15'), z('b2', 124, '= 90', {vlak:2, grootte:22}), zin('z2', 'groep 2 samen: 90 minuten')]},
  {duur:2200, items:[...reeks(10).map(i => kol(i, i < 4 ? 12 : 13.8, {t:''})), ...reeks(4).map(i => vak('e' + i, X(i), 180 - H(13.8), 25, H(1.8), {tint:2, kleur:.75, lijn:1.5, begin:{x:X(4 + i * 1.5), y:180 - H(15), h:H(1.2), zicht:0}})), lijnstuk('g', 16, 180 - H(13.8), 310, 180 - H(13.8)), ...voet, z('c', 88, '48 + 90'), z('c2', 112, '= 138'), zin('z3', '138 : 10 = 13,8 minuten', NADRUK)]}
 ]);
})();

// ---- 3, 8, 5, 10, 7, 4: op volgorde en dan het midden ----
const mediaan = (() => {
 const R = [3, 8, 5, 10, 7, 4], S = [...R].sort((a, b) => a - b), X = i => 36 + i * 56, kaart = (v, i, y, e = {}) => vak('k' + v, X(i), y, 48, 58, {t:String(v), letter:24, kleur:.3, ...e});
 return metMaat(MAAT, [
  {items:[...R.map((v, i) => kaart(v, i, 80)), zin('z', 'wat is de middelste?')]},
  {duur:2600, items:[...S.map((v, i) => kaart(v, i, 80)), zin('z1', 'eerst op volgorde', NADRUK)]},
  {duur:2400, items:[...S.map((v, i) => kaart(v, i, 80, i === 2 || i === 3 ? {tint:2, kleur:1} : {kleur:.06, zicht:.5, fase:beurt(Math.min(i, 5 - i), 2)})), kader('m', X(2) - 6, 72, 116, 74, {fase:[.7, 1]}), t2('l', 88, 170, '2 links', {grootte:18}), t2('r', 312, 170, '2 rechts', {grootte:18}), zin('z2', 'de twee middelste: 5 en 7')]},
  {duur:1400, items:[...S.map((v, i) => kaart(v, i, 80, i === 2 || i === 3 ? {tint:2, kleur:1} : {kleur:.06, zicht:.5})), stip('md', 200, 172, {straal:22, tint:3, t:'6', letter:24}), lijnstuk('ml', 200, 66, 200, 148), zin('z3', '(5 + 7) : 2 = 6', NADRUK)]}
 ]);
})();

// ---- Twee reeksen met dezelfde mediaan ----
const spreiding = (() => {
 const A = [5, 6, 8, 9, 22], B = [6, 7, 8, 9, 10], L = getallenlijn({x:44, b:330, y:176, min:4, max:24, per:4, kort:1, grootte:16}), P = L.pos, pa = (e = () => ({})) => A.map((v, i) => stip('a' + i, P(v), 66, {straal:8, ...e(i)})), pb = (e = () => ({})) => B.map((v, i) => stip('b' + i, P(v), 126, {straal:8, tint:2, ...e(i)})), naam = [t2('na', 22, 73, 'A', V1), t2('nb', 22, 133, 'B', V2)], maat = (id, a, b, y, tint) => ({soort:'lijn', id, x1:P(a), x2:P(b), y1:y, y2:y, tint, dik:5, begin:{x2:P(a), zicht:1}});
 return metMaat(MAAT, [
  {items:[...L.items, ...pa(), ...pb(), ...naam]},
  {duur:1600, items:[...L.items, maat('ma', 5, 22, 66, 1), ...pa(), ...pb(() => ({zicht:.25})), ...naam, t2('sa', P(15), 54, '17', {grootte:20, vlak:1}), zin('z1', 'A: 22 − 5 = 17')]},
  {duur:1600, items:[...L.items, {...maat('ma', 5, 22, 66, 1), begin:undefined, zicht:.3}, maat('mb', 6, 10, 126, 2), ...pa(() => ({zicht:.3})), ...pb(), ...naam, t2('sb', P(12.2), 132, '4', {grootte:20, vlak:2}), zin('z2', 'B: 10 − 6 = 4')]},
  {duur:1400, items:[...L.items, ...pa(i => i === 2 ? {straal:12, tint:3} : {}), ...pb(i => i === 2 ? {straal:12, tint:3} : {}), ...naam, lijnstuk('m8', P(8), 40, P(8), 176), t2('t8', P(8), 30, 'mediaan 8', {grootte:18}), t2('ver', P(16), 104, 'A ligt verder uit elkaar', {grootte:17}), zin('z3', 'zelfde midden, andere spreiding', NADRUK)]}
 ]);
})();

// ---- 18 van de 25 leerlingen van 1A ----
const conclusie = (() => {
 const kl = (i, e = {}) => stip('l' + i, 42 + (i % 5) * 24, 56 + Math.floor(i / 5) * 24, {straal:9, tint:i < 18 ? 1 : 2, ...e}), rest = (e = {}) => reeks(63).map(i => stip('r' + i, 196 + (i % 9) * 21, 50 + Math.floor(i / 9) * 21, {straal:7, kleur:0, ...e})), om = kader('k', 26, 38, 128, 132), naam = t2('n1', 90, 28, 'klas 1A', {grootte:18});
 return metMaat(MAAT, [
  {items:[...reeks(25).map(i => kl(i)), t2('a', 280, 90, '18 op de fiets', {grootte:20, vlak:1}), t2('b', 280, 126, '7 anders', {grootte:20, vlak:2})]},
  {duur:1200, items:[...reeks(25).map(i => kl(i)), om, naam, t2('c', 280, 84, '1 klas', {grootte:20}), t2('c2', 280, 110, '1 dag: maandag', {grootte:20}), t2('c3', 280, 136, '25 antwoorden', {grootte:20})]},
  {duur:1200, items:[...reeks(25).map(i => kl(i)), om, naam, t2('d', 280, 84, 'mag wel:', NADRUK), t2('d2', 280, 114, '18 van de 25', {grootte:20}), t2('d3', 280, 138, 'van 1A, op maandag', {grootte:18})]},
  {duur:1600, items:[...reeks(25).map(i => kl(i)), om, naam, ...rest(), t2('n2', 280, 28, 'rest van de school', {grootte:18}), t2('q', 280, 122, '?', {grootte:54, nadruk:true}), zin('z3', 'over de rest weet je niets')]}
 ]);
})();

export default {'rk.b.020': beeld, 'rk.b.021': eerlijk, 'rk.b.023': sector, 'rk.b.024': kiezen, 'rk.b.025': kritisch, 'rk.b.026': gemiddelde, 'rk.b.027': gewogen, 'rk.b.028': mediaan, 'rk.b.029': spreiding, 'rk.b.039': conclusie};
