// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen met breuken": één beginbeeld plus één beeld per stap uit de vakuitleg.
import {MAAT, reeks, beurt, tekst, breuk, deel, delen, sneden, midden, tel, breuksom, metMaat, V1, V2, NADRUK} from './bouwstenen.js';

const beide = bouw => ({strook: bouw(false), taart: bouw(true)});

// ---- Optellen en aftrekken: twee gehelen A en B, en een derde C voor de uitkomst ----
const plekken = rond => rond
 ? {A:{cx:66, cy:70, straal:56}, B:{cx:200, cy:70, straal:56}, C:{cx:334, cy:70, straal:56}, a:[66, 176], b:[200, 176], c:[334, 176]}
 : {A:{x:16, y:8, b:318, h:46}, B:{x:16, y:66, b:318, h:46}, C:{x:16, y:124, b:318, h:46}, a:[368, 33], b:[368, 91], c:[368, 149]};
const maat = rond => ({grootte:rond ? 24 : 20});
// Lege vakjes zijn doorzichtig: anders dekken ze de kleur af als ze vervagen.
const leeg = (id, p, n) => delen(id, p, n, () => ({wit:0}));
const heel = (id, p) => deel(id, p, 0, 1, {wit:0});

// 1/4 + 1/6
const optellen = beide(rond => {
 const {A, B, C, a, b, c} = plekken(rond), G = maat(rond);
 const tekens = rond ? [tekst('t+', 133, 78, '+', {grootte:30}), tekst('t=', 267, 78, '=', {grootte:30})] : [];
 const slot = (extra) => tekst('som', 200, 222, '3/12 + 2/12 = 5/12', {grootte:26, ...extra});
 // Blauw: 3 twaalfden uit A. Oranje: 2 twaalfden uit B.
 const stukA = (p, e = () => ({})) => reeks(3).map(i => deel('a' + i, p, i, 12, {kleur:1, rand:0, ...e(i)}));
 const stukB = (p, vanaf = 0, e = () => ({})) => reeks(2).map(i => deel('b' + i, p, i + vanaf, 12, {kleur:1, tint:2, rand:0, ...e(i)}));
 const vol = {rand:1};
 const grof = [...leeg('ga', A, 4), ...leeg('gb', B, 6)], fijn = [...leeg('fa', A, 12), ...leeg('fb', B, 12)];
 const ba = (t, n, e) => breuk('ba', ...a, t, n, {...G, vlak:1, ...e}), bb = (t, n, e) => breuk('bb', ...b, t, n, {...G, vlak:2, ...e});
 return metMaat([400, 240], [
  {items:[...tekens, ...grof, heel('hc', C), ...stukA(A), ...stukB(B), ba('1', '4'), bb('1', '6')]},
  {duur:1800, items:[...tekens, ...grof, ...stukA(C), ...stukB(C, 3), heel('hc', C), ba('1', '4'), bb('1', '6'), breuk('bc', ...c, '?', '?', G), ...(rond ? [] : [tekst('u', 172, 212, 'Hoeveel is dit samen?', {grootte:22})])]},
  {duur:2600, items:[...tekens, ...grof, heel('hc', C), ...stukA(A, () => ({fase:[0, .25]})), ...stukB(B, 0, () => ({fase:[0, .25]})), ...sneden('sa', A, 12, 4, {}, .3, .65), ...sneden('sb', B, 12, 6, {}, .65, 1), ba('1', '4'), bb('1', '6')]},
  {duur:2600, items:[...tekens, ...fijn, heel('hc', C), ...stukA(A, () => vol), ...stukB(B, 0, () => vol), ...tel('na', A, 12, 3, {van:.1, tot:.5}), ...tel('nb', B, 12, 2, {van:.55, tot:.9}), ba('3', '12', {fase:[.4, .5]}), bb('2', '12', {fase:[.85, .95]})]},
  {duur:2800, items:[...tekens, ...fijn, ...leeg('fc', C, 12), ...stukA(C, i => ({...vol, fase:beurt(i, 5, 0, .8)})), ...stukB(C, 3, i => ({...vol, fase:beurt(i + 3, 5, 0, .8)})), ...tel('nc', C, 12, 5, {van:.15, tot:.95}), ba('3', '12'), bb('2', '12')]},
  {duur:900, items:[...tekens, ...fijn, ...leeg('fc', C, 12), ...stukA(C, () => vol), ...stukB(C, 3, () => vol), ...tel('nc', C, 12, 5, {nieuw:false}), ba('3', '12'), bb('2', '12'), breuk('bc', ...c, '5', '12', {...G, nadruk:'teller'}), ...(rond ? [] : [slot()])]}
 ]);
});

// 3/4 − 1/6
const aftrekken = beide(rond => {
 const {A, B, a, b} = plekken(rond), G = maat(rond);
 const c = rond ? [334, 84] : null;
 const stukA = (e = () => ({})) => reeks(9).map(i => deel('a' + i, A, i, 12, {kleur:1, rand:0, ...e(i)}));
 const stukB = (e = {}) => reeks(2).map(i => deel('b' + i, B, i, 12, {kleur:1, tint:2, rand:0, ...e}));
 const tekens = rond ? [tekst('t+', 133, 78, '−', {grootte:30})] : [];
 const vol = {rand:1}, grof = [...leeg('ga', A, 4), ...leeg('gb', B, 6)], fijn = [...leeg('fa', A, 12), ...leeg('fb', B, 12)];
 const ba = (t, n, e) => breuk('ba', ...a, t, n, {...G, vlak:1, ...e}), bb = (t, n, e) => breuk('bb', ...b, t, n, {...G, vlak:2, ...e});
 // De twee blauwe stukken gaan naar de lege plekken van B: zo zie je dat er precies 1/6 af gaat.
 const naarB = i => i < 7 ? vol : {...deel('a' + i, B, i - 7, 12, {kleur:1, tint:2}), rand:1};
 const uit = extra => rond ? breuk('bc', ...c, '7', '12', {grootte:40, ...extra}) : tekst('som', 172, 196, '9/12 − 2/12 = 7/12', {grootte:28, ...extra});
 const bleek = {zicht:.3};
 return metMaat([400, 240], [
  {items:[...tekens, ...grof, ...stukA(), ...stukB(), ba('3', '4'), bb('1', '6')]},
  {duur:2400, items:[...tekens, ...grof, ...stukA(), ...stukB(), ...sneden('sa', A, 12, 4, {}, 0, .5), ...sneden('sb', B, 12, 6, {}, .5, 1), ba('3', '4'), bb('1', '6')]},
  {duur:3000, items:[...tekens, ...fijn, ...stukA(() => vol), ...stukB(vol), ...tel('na', A, 12, 9, {van:.05, tot:.65}), ...tel('nb', B, 12, 2, {van:.7, tot:.9}), ba('9', '12', {fase:[.55, .65]}), bb('2', '12', {fase:[.85, .95]})]},
  {duur:900, items:[...tekens, ...fijn, ...stukA(i => i < 7 ? vol : {...vol, tint:2, op:rond ? 10 : 0}), ...stukB({...vol, ...bleek}), ba('9', '12'), bb('2', '12')]},
  {duur:2200, items:[...tekens, ...fijn, ...stukA(i => i < 7 ? vol : {...naarB(i), op:0}).map((it, i) => i < 7 ? it : {...it, ...naarB(i), uit:0, fase:beurt(8 - i, 2)}), ba('9', '12'), bb('2', '12')]},
  {duur:2200, items:[...tekens, ...fijn, ...stukA(() => vol).map((it, i) => i < 7 ? it : {...it, ...naarB(i), uit:0}), ...tel('nc', A, 12, 7, {van:0, tot:.75}), ba('9', '12'), bb('2', '12'), uit({...(rond ? {nadruk:'teller'} : NADRUK), fase:[.75, 1]})]}
 ]);
});

// ---- 4 keer 2 3/5 liter: 40 vijfden uit de hele liters (blauw) en 12 losse vijfden (oranje) ----
const herhalen = beide(rond => {
 const R = 25, W = 17, H = 28;
 // Eén keer is een rij van 13 vijfden: twee hele en 3/5.
 const vak = (rij, k) => rond ? {cx:32 + k * 55, cy:32 + rij * 57, straal:R} : {x:16 + k * 94, y:8 + rij * 38, b:5 * W, h:H};
 // Bij het opnieuw verdelen: 11 gehelen, 4 per rij (taart: 4 per rij, links).
 const klaar = k => rond ? {cx:32 + (k % 4) * 55, cy:32 + Math.floor(k / 4) * 57, straal:R} : {x:10 + (k % 4) * 97, y:8 + Math.floor(k / 4) * 38, b:5 * W, h:H};
 // Eén keer, groot getekend.
 const ruim = k => rond ? {cx:70 + k * 130, cy:70, straal:58} : {x:14 + k * 126, y:30, b:120, h:66};
 const een = extra => [...reeks(13).map(i => deel(`s0-${i}`, ruim(Math.floor(i / 5)), i % 5, 5, {kleur:1, tint:i < 10 ? 1 : 2, ...extra(i)})), ...reeks(3).map(k => deel(`o0-${k}`, ruim(k), 0, 1, {wit:0}))];
 const stuk = (rij, i, e = {}) => deel(`s${rij}-${i}`, vak(rij, Math.floor(i / 5)), i % 5, 5, {kleur:1, tint:i < 10 ? 1 : 2, ...e});
 const om = (rij, e = {}) => reeks(3).map(k => deel(`o${rij}-${k}`, vak(rij, k), 0, 1, {wit:0, ...e}));
 const S = rond ? [312, 100] : [200, 198], T = [200, rond ? 200 : 190];
 const groepen = n => reeks(n).flatMap(r => [...reeks(13).map(i => stuk(r, i)), ...om(r)]);
 const doel = (rij, i) => i < 10 ? [rij * 2 + Math.floor(i / 5), i % 5] : [8 + Math.floor((rij * 3 + i - 10) / 5), (rij * 3 + i - 10) % 5];
 const verdeeld = (fase, rand = () => 1) => reeks(4).flatMap(r => reeks(13).map(i => { const [k, p] = doel(r, i); return deel(`s${r}-${i}`, klaar(k), p, 5, {kleur:1, tint:i < 10 ? 1 : 2, rand:rand(k), ...(fase ? {fase:i < 10 ? [0, .4] : beurt(r * 3 + i - 10, 12, .4, 1)} : {})}); }));
 const randen = fase => reeks(11).map(k => deel('w' + k, klaar(k), 0, 1, {wit:0, ...(fase ? {fase:[.3, .5]} : {})}));
 const cijfers = reeks(10).map(k => { const p = klaar(k); return tekst('w#' + k, rond ? p.cx : p.x + p.b / 2, rond ? p.cy + 7 : p.y + 21, String(k + 1), {grootte:20, fase:beurt(k, 10, 0, .7)}); });
 const g = rond ? 24 : 28, som = (d, e = {}) => breuksom(d, {x:S[0], y:S[1], grootte:g, ...e}), somT = d => som(d, {x:T[0], y:T[1], grootte:30});
 return metMaat([400, 240], [
  {items:[...een(i => ({rand:i < 10 ? 0 : 1})), ...somT([['k', '4 ×'], ['h', '2'], ['b', ['3', '5'], V2]])]},
  {duur:2400, items:[...een(i => ({rand:i < 10 ? 0 : 1})), ...sneden('c0', ruim(0), 5, 1, {}, 0, .5), ...sneden('c1', ruim(1), 5, 1, {}, .5, 1), ...somT([['k', '4 ×'], ['h', '2'], ['b', ['3', '5'], V2]])]},
  {duur:3000, items:[...een(() => ({rand:1})), ...reeks(13).map(i => { const [x, y] = midden(ruim(Math.floor(i / 5)), i % 5, 5); return tekst('t' + i, x, y, String(i + 1), {grootte:18, fase:beurt(i, 13, 0, .85)}); }), ...somT([['h', '2'], ['b', ['3', '5'], V2], ['i', '='], ['v', ['13', '5'], {nadruk:'teller', fase:[.85, 1]}]])]},
  {duur:2800, items:[...reeks(4).flatMap(r => [...reeks(13).map(i => stuk(r, i, r ? {begin:{[rond ? 'cy' : 'y']:rond ? 32 : 8, zicht:0}, fase:beurt(r - 1, 3, .35, 1)} : {fase:[0, .35]})), ...om(r, {fase:r ? beurt(r - 1, 3, .35, 1) : [0, .35]})]), ...som([['k2', '4 ×'], ['b2', ['13', '5']], ['i2', '='], ['u', ['52', '5'], {nadruk:'teller', fase:[.85, 1]}]])]},
  {duur:4200, items:[...verdeeld(true), ...randen(true), ...som([['u', ['52', '5']]])]},
  {duur:2600, items:[...verdeeld(false, k => k < 10 ? .15 : 1), ...randen(), ...cijfers, ...som([['u', ['52', '5']], ['i', '='], ['h', '10', {nadruk:true, fase:[.7, .85]}], ['b', ['2', '5'], {nadruk:'teller', fase:[.8, 1]}]])]}
 ]);
});

// ---- Vermenigvuldigen als vlak: 2/3 van 3/4, en daarna 1 1/2 × 2/3 ----
const vermenigvuldigen = (() => {
 const X = 20, Y = 26, Z = 180, sx = 304;
 const hok = (id, k, r, K, R, b, e = {}) => ({soort:'stuk', id, x:X + k * b / K, y:Y + r * Z / R, b:b / K, h:Z / R, ...e});
 // 12 hokjes: k = kolom (kwarten), r = rij (derden)
 const twaalf = f => reeks(12).map(i => hok('h' + i, i % 4, Math.floor(i / 4), 4, 3, Z, f(i % 4, Math.floor(i / 4), i)));
 const boven = e => reeks(3).map(k => tekst('k' + k, X + (k + .5) * Z / 4, Y - 7, String(k + 1), {grootte:18, ...e?.(k)}));
 const links = e => reeks(2).map(r => tekst('r' + r, 10, Y + (r + .5) * Z / 3 + 6, String(r + 1), {grootte:18, ...e?.(r)}));
 const som = (d, y = 60, grootte = 30) => breuksom(d, {x:sx, y, grootte});
 // Deel 2: drie halven naast elkaar, samen 1 1/2. Een heel is 2 kolommen breed en 3 rijen hoog.
 const W = 60, H = 44, x2 = 16, y2 = 40;
 const zes = f => reeks(9).map(i => { const k = i % 3, r = Math.floor(i / 3); return {soort:'stuk', id:'z' + i, x:x2 + k * W + (k > 1 ? 12 : 0), y:y2 + r * H, b:W, h:H, kleur:1, ...f(k, r)}; });
 const helen = [{soort:'stuk', id:'e0', x:x2, y:y2, b:2 * W, h:3 * H, wit:0, lijn:3}, {soort:'stuk', id:'e1', x:x2 + 2 * W + 12, y:y2, b:W, h:3 * H, wit:0, lijn:3}];
 const som2 = (d, y = 60) => breuksom(d, {x:sx, y, grootte:28});
 return metMaat(MAAT, [
  {items:[{soort:'stuk', id:'heel', x:X, y:Y, b:Z, h:Z, wit:0, lijn:3}, ...som([['a', ['2', '3']], ['k', '×'], ['b', ['3', '4']]])]},
  {duur:2200, items:[...twaalf(k => ({kleur:k < 3 ? 1 : 0, rand:0, fase:beurt(Math.min(k, 2), 3, .4, 1)})), ...sneden('c', {x:X, y:Y, b:Z, h:Z}, 4, 1, {nadruk:0}, 0, .4), {soort:'stuk', id:'heel', x:X, y:Y, b:Z, h:Z, wit:0, lijn:3}, ...boven(k => ({fase:beurt(k, 3, .4, 1)})), ...som([['a', ['2', '3']], ['k', '×'], ['b', ['3', '4'], V1]])]},
  {duur:2600, items:[...twaalf((k, r) => ({kleur:k < 3 ? 1 : 0, tint:k < 3 && r < 2 ? 2 : 1, rand:1, fase:r < 2 ? beurt(r, 2, .4, 1) : [.1, .3]})), ...reeks(2).map(r => ({soort:'snede', id:'d' + r, x1:X, x2:X + Z, y1:Y + (r + 1) * Z / 3, y2:Y + (r + 1) * Z / 3, nadruk:1, begin:{x2:X, zicht:1}, fase:beurt(r, 2, 0, .35)})), {soort:'stuk', id:'heel', x:X, y:Y, b:Z, h:Z, wit:0, lijn:3}, ...boven(), ...links(r => ({fase:beurt(r, 2, .4, 1)})), ...som([['a', ['2', '3'], V2], ['k', '×'], ['b', ['3', '4'], V1]])]},
  {duur:3200, items:[...twaalf((k, r) => ({kleur:k < 3 ? 1 : 0, tint:k < 3 && r < 2 ? 2 : 1, rand:1})), {soort:'stuk', id:'heel', x:X, y:Y, b:Z, h:Z, wit:0, lijn:3}, ...reeks(6).map(i => tekst('n' + i, X + (i % 3 + .5) * Z / 4, Y + (Math.floor(i / 3) + .5) * Z / 3 + 8, String(i + 1), {fase:beurt(i, 6, 0, .6)})), ...som([['a', ['2', '3'], V2], ['k', '×'], ['b', ['3', '4'], V1]]), ...breuksom([['i', '='], ['u', ['6', '12'], {fase:[.6, .8]}]], {x:sx, y:140, grootte:30})]},
  {duur:1600, items:[...reeks(12).map(i => { const k = i % 4, r = Math.floor(i / 4), vol = k < 3 && r < 2; const p = vol && k === 2 ? [r, 2] : [k, r]; return hok('h' + i, p[0], vol && k === 2 ? 2 : p[1], 4, 3, Z, {kleur:vol ? 1 : 0, tint:2, rand:1, zicht:!vol && k < 2 ? 0 : 1}); }), {soort:'snede', id:'half', x1:X + Z / 2, x2:X + Z / 2, y1:Y - 6, y2:Y + Z + 6, nadruk:1, fase:[.7, 1]}, {soort:'stuk', id:'heel', x:X, y:Y, b:Z, h:Z, wit:0, lijn:3}, ...som([['a', ['2', '3']], ['k', '×'], ['b', ['3', '4']]]), ...breuksom([['i3', '='], ['u3', ['6', '12']], ['i2', '='], ['v', ['1', '2'], {nadruk:'teller', fase:[.7, 1]}]], {x:sx, y:140, grootte:30})]},
  {duur:2000, items:[...zes(() => ({rand:0, fase:[.45, .7]})), ...helen.map(h => ({...h, fase:[.45, .7]})), {soort:'snede', id:'mid', x1:x2 + W, x2:x2 + W, y1:y2, y2:y2 + 3 * H, nadruk:1, begin:{y2:y2, zicht:0}, fase:[.7, .85]}, ...reeks(3).map(k => tekst('q' + k, x2 + (k + .5) * W + (k > 1 ? 12 : 0), y2 + 3 * H + 26, String(k + 1), {fase:beurt(k, 3, .6, 1)})), ...som2([['gh', '1'], ['ga', ['1', '2']], ['gi', '='], ['gu', ['3', '2'], {...V1, fase:[.8, 1]}]])]},
  {duur:2400, items:[...zes((k, r) => ({rand:1, tint:r < 2 ? 2 : 1, fase:r < 2 ? beurt(r, 2, .4, 1) : [.1, .3]})), ...helen, ...reeks(2).map(r => ({soort:'snede', id:'d' + r, x1:x2, x2:x2 + 3 * W + 12, y1:y2 + (r + 1) * H, y2:y2 + (r + 1) * H, nadruk:1, begin:{x2, zicht:1}, fase:beurt(r, 2, 0, .35)})), tekst('o', 110, 206, '6 stukken van 1/6', {grootte:20, vlak:2, fase:[.8, 1]}), ...som2([['qa', ['3', '2'], V1], ['qk', '×'], ['qu', ['2', '3'], V2]])]},
  {duur:2000, items:[...reeks(9).map(i => { const k = i % 3, r = Math.floor(i / 3), onder = r === 2, schuif = k === 2 && r < 2; return {soort:'stuk', id:'z' + i, x:schuif ? x2 + r * W : x2 + k * W + (k > 1 ? 12 : 0), y:schuif ? y2 + 2 * H : y2 + r * H, b:W, h:H, kleur:1, tint:r < 2 ? 2 : 1, zicht:onder ? 0 : 1, fase:onder ? [0, .3] : beurt(r, 2, .3, 1)}; }), helen[0], {...helen[1], zicht:.25}, ...som2([['qa', ['3', '2'], V1], ['qk', '×'], ['qu', ['2', '3'], V2]]), ...breuksom([['i', '='], ['v', ['6', '6'], {fase:[.7, .9]}], ['i2', '='], ['w', '1', {nadruk:true, fase:[.8, 1]}]], {x:sx, y:140, grootte:30})]}
 ]);
})();

// ---- Delen: hoe vaak past 1/8 in 3/4? ----
const delenDoor = beide(rond => {
 const A = rond ? {cx:82, cy:84, straal:72} : {x:20, y:14, b:360, h:52}, B = rond ? {cx:262, cy:84, straal:72} : {x:20, y:88, b:360, h:52};
 const los = {...deel('p0', B, 0, 8, {kleur:1, tint:2}), ...(rond ? {uit:0} : {})};
 const drie = [...delen('dr', A, 4, i => ({kleur:i < 3 ? 1 : 0}))], omB = deel('ob', B, 0, 1, {wit:0});
 const p = (i, e = {}) => deel('p' + i, B, i, 8, {kleur:1, tint:2, ...e});
 const start = rond ? {van:0, tot:45, zicht:0} : {x:B.x, zicht:0};
 const som = (d, e = {}) => breuksom(d, {x:200, y:200, grootte:28, ...e});
 return metMaat(MAAT, [
  {items:[...drie, los, ...som([['a', ['3', '4'], V1], ['k', ':'], ['b', ['1', '8'], V2]])]},
  {duur:3000, items:[...drie, omB, p(0), ...reeks(7).map(i => p(i + 1, {begin:start, fase:beurt(i, 7)})), ...tel('n', B, 8, 8, {van:0, tot:1}), ...som([['h', '1'], ['k1', ':'], ['b1', ['1', '8'], V2], ['i1', '='], ['u1', '8', {nadruk:true, fase:[.9, 1]}]])]},
  {duur:2000, items:[...drie, omB, ...reeks(8).map(i => p(i, i > 5 ? {zicht:.2, fase:beurt(7 - i, 2, 0, .6)} : {})), ...(rond ? [] : [{soort:'lijnstuk', id:'l', x1:290, x2:290, y1:8, y2:148}]), ...som([['a', ['3', '4'], V1], ['k', ':'], ['b', ['1', '8'], V2], ['i', '='], ['a2', ['3', '4'], V1], ['m2', '×'], ['u', '8']])]},
  {duur:2400, items:[...drie, omB, ...reeks(6).map(i => p(i)), ...tel('q', B, 8, 6, {van:0, tot:.7}), ...som([['a3', ['3', '4'], V1], ['m3', '×'], ['u3', '8'], ['i3', '='], ['v', ['24', '4'], {fase:[.6, .8]}], ['i4', '='], ['w', '6', {nadruk:true, fase:[.8, 1]}]])]},
  {duur:2200, items:[...drie, ...reeks(6).map(i => deel('p' + i, A, i, 8, {kleur:1, tint:2, fase:beurt(i, 6)})), omB, ...som([['x', '6 ×'], ['b4', ['1', '8'], V2], ['i5', '='], ['v4', ['6', '8']], ['i6', '='], ['a4', ['3', '4'], V1]])]}
 ]);
});

export default {
 'b.add': optellen,
 'b.subtract': aftrekken,
 'rk.g.033': herhalen,
 'rk.g.034': vermenigvuldigen,
 'rk.g.035': delenDoor
};
