/* Materialen kiezen en verbinden – het beeld. Alles geeft svg-tekst terug; waarden en oordelen komen uit kern.js. */
import * as K from './kern.js';
import {INKT, ROOD, GOED, FOUT, f, tekst, lijn, vlak, rond, pad, pijl, klem, tussen, schijn, deel, raakvlak, groep} from '../onderbouw/teken.js';
export const TINT = {vuren: '#ecd2a0', triplex: '#dcb87f', staal: '#9aa7b5', rvs: '#ccd6e0', alu: '#dde3ea', koper: '#d08a5a', pp: '#b9d9b0', pmma: '#d9eef8', glas: '#cfe9ea', gvk: '#f0e6b8', cfk: '#4a5160'};
/** Vlak met de kleur en tekening van een materiaal. */
export function mat(x, y, b, h, id, d = 2.5) {
  let s = vlak(x, y, b, h, TINT[id], 0, 'none'); const n = (stap, g) => { let q = ''; for (let i = stap / 2; i < h; i += stap) q += g(y + i); return q; };
  if (id === 'vuren') s += n(9, q => pad([[x + 2, q], [x + b * .3, q + 2], [x + b * .62, q - 2], [x + b - 2, q]], '#c79a5b', 1.4)) + (b > 60 && h > 24 ? `<ellipse cx="${f(x + b * .7)}" cy="${f(y + h * .45)}" rx="7" ry="4.5" fill="#a87843"/>` : '');
  else if (id === 'triplex') s += n(Math.max(5, h / 5), q => lijn(x, q, x + b, q, '#9c7440', 2));
  else if (id === 'glas' || id === 'pmma') s += pad([[x + b * .2, y + h * .8], [x + b * .45, y + h * .2]], '#fff', 4) + pad([[x + b * .35, y + h * .8], [x + b * .55, y + h * .32]], '#fff', 3);
  else if (id === 'gvk' || id === 'cfk') { const k = id === 'cfk' ? '#79839a' : '#c9b36a'; for (let i = -h; i < b; i += 12) { const a = Math.max(0, i), e = Math.min(b, i + h); if (e > a) s += lijn(x + a, y + a - i, x + e, y + e - i, k, 1.6) + lijn(x + a, y + h - (a - i), x + e, y + h - (e - i), k, 1.6); } }
  else if (id !== 'pp') s += vlak(x + 2, y + Math.max(1, h * .12), b - 4, Math.max(1.5, h * .12), '#fff', 0, 'none', ' opacity=".55"');
  return s + vlak(x, y, b, h, 'none', d);
}
const kop = (x, t) => tekst(x, 28, t, {b: 1, s: 16});
const weegschaal = (x, y, t) => pad([[x - 52, y + 44], [x - 42, y], [x + 42, y], [x + 52, y + 44]], INKT, 2.5, '#e8edf4', true) + vlak(x - 48, y - 9, 96, 9, '#94a3b8', 2) + vlak(x - 36, y + 12, 72, 23, '#fff', 1.5) + tekst(x, y + 29, t, {b: 1});

/* ---------- proeven ---------- u loopt van 0 tot 1 terwijl de proef bezig is */
const doe = {
  buigen(id, x, u) { const d = K.buiging(id) * 1.7 * u, Q = Array.from({length: 17}, (_, i) => -1 + i / 8), Y = q => 130 + (1 - q * q) * d; return vlak(x - 98, 137, 18, 90, '#cbb893') + vlak(x + 80, 137, 18, 90, '#cbb893') + lijn(x - 106, 228, x + 106, 228, INKT, 3) + lijn(x - 80, 137, x + 80, 137, ROOD, 1.6, ' stroke-dasharray="6 5"') + pad([...Q.map(q => [x + q * 100, Y(q)]), ...Q.map(q => [x - q * 100, Y(q) + 7])], INKT, 2, TINT[id], true) + vlak(x - 24, 96 + d, 48, 34, '#8393a8') + tekst(x, 118 + d, '500 g', {s: 14, b: 1}); },
  wegen(id, x, u) { return mat(x - 38, 96 - 40 * (1 - u), 76, 76, id) + weegschaal(x, 182, u > .95 ? K.PROEF.wegen.w(id) : '…'); },
  stroom(id, x, u, t = 0) { const g = K.MAT[id].stroom, aan = g && u > .5; const P = [[x - 70, 200], [x - 70, 90], [x + 70, 90], [x + 70, 200], [x - 70, 200]]; let s = pad(P, INKT, 3); if (aan) for (let i = 0; i < 9; i++) { const w = ((i / 9 + t * .09) % 1) * 500, q = w < 110 ? [x - 70, 200 - w] : w < 250 ? [x - 70 + w - 110, 90] : w < 360 ? [x + 70, 90 + w - 250] : [x + 70 - (w - 360), 200]; s += rond(...q, 4.5, '#f4b03c', 1, '#8a5a00'); } s += mat(x - 42, 184, 84, 32, id); s += vlak(x - 84, 128, 28, 44, '#e8edf4') + vlak(x - 77, 121, 14, 7, INKT, 0) + tekst(x - 70, 156, '+', {b: 1, s: 18}); return s + rond(x, 88, 21, aan ? '#ffe27a' : '#eef1f5', 3) + lijn(x - 13, 75, x + 13, 101, INKT, 2.5) + lijn(x + 13, 75, x - 13, 101, INKT, 2.5) + (aan ? [-60, -30, 0, 30, 60].map(a => { const h = (a - 90) * Math.PI / 180; return lijn(x + 27 * Math.cos(h), 88 + 27 * Math.sin(h), x + 38 * Math.cos(h), 88 + 38 * Math.sin(h), '#c98a1b', 3); }).join('') : ''); },
  warmte(id, x, u) { const T = 20 + (K.lepel(id) - 20) * u, m = Math.sqrt(40 / (K.MAT[id].lab * .005)), P = q => [x - 14 + q * 60, 176 - q * 100]; let s = `<path d="M${x - 62} 150H${x + 34}V206q0 18 -18 18H${x - 44}q-18 0 -18 -18Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + vlak(x - 60, 160, 92, 44, '#f3b9a4', 0) + tekst(x - 14, 246, 'water 80 °C', {s: 14});
    for (let i = 0; i < 12; i++) { const h = Math.cosh(m * .12 * (1 - (i + .5) / 12)) / Math.cosh(m * .12), w = klem((Math.max(h, 0) * u)), a = P(i / 12), b = P((i + 1) / 12), c = [[210, 218, 228], [217, 83, 48]].reduce((p, q) => p.map((v, j) => Math.round(v + (q[j] - v) * w))); s += lijn(...a, ...b, INKT, 13) + lijn(...a, ...b, `rgb(${c})`, 9); }
    const e = P(1); return s + pijl(e[0] + 34, e[1] - 4, e[0] + 9, e[1], INKT, 2.5) + tekst(e[0] + 16, e[1] - 13, komma0(T) + ' °C', {b: 1, a: 'middle'}); },
  vallen(id, x, u) { const v = Math.min(1, u * 2) ** 2, y = 60 + 132 * v, kapot = K.MAT[id].bros && u > .5, k = tussen(u, .5, .8), op = K.MAT[id].bros || u < .5 ? 0 : Math.sin(Math.min(1, (u - .5) * 3) * Math.PI) * 16; let s = vlak(x - 100, 212, 200, 16, '#b9b2a6') + lijn(x - 50, 212, x - 50, 228, INKT, 1.5) + lijn(x + 40, 212, x + 40, 228, INKT, 1.5); if (!kapot) return s + mat(x - 40, y - op, 80, 18, id) + (u < .5 ? pijl(x, y - 40, x, y - 8, INKT, 3) : ''); const D = [[-46, 0, 26, -8], [-14, -5, 24, 12], [16, -2, 22, -16], [44, 2, 18, 9]]; return s + D.map(([dx, dy, b, h]) => groep(x + dx * k * 1.25, 201 + dy * k, `<g transform="rotate(${f(h * k * 1.5)})">${pad([[-b / 2, -8], [b / 2, -5], [b / 2 - 5, 9], [-b / 2 + 3, 8]], INKT, 2, TINT[id], true)}</g>`)).join(''); },
  buiten(id, x, u) { const M = K.MAT[id], roest = id === 'staal', rot = id === 'vuren'; let s = lijn(x - 100, 214, x + 100, 214, '#6f8f5e', 6) + mat(x - 60, 138, 120, 72, id); const k = tussen(u, .2, 1); if (roest) s += [[-40, 14, 17], [-8, 40, 22], [30, 18, 15], [42, 54, 16], [-34, 56, 14], [8, 12, 11]].map(([a, b, r]) => rond(x + a, 138 + b, r * k * .95, '#a8562c', 0, 'none', ' opacity=".85"')).join(''); else if (rot) s += vlak(x - 60, 138, 120, 72, '#6d7468', 0, 'none', ` opacity="${f(k * .55)}"`) + [[-44, 60, 12], [-10, 64, 10], [36, 60, 13], [48, 12, 8]].map(([a, b, r]) => rond(x + a, 138 + b, r * k, '#4c4a3a', 0, 'none', ' opacity=".8"')).join(''); else if (id !== 'rvs' && id !== 'glas') s += vlak(x - 60, 138, 120, 72, id === 'koper' ? '#6fa08a' : '#8d949c', 0, 'none', ` opacity="${f(k * (id === 'koper' ? .5 : .28))}"`); s += vlak(x - 60, 138, 120, 72, 'none', 2.5);
    s += rond(x - 62, 74, 17, '#f4c84a', 2, ROOD) + `<path d="M${x + 10} 90a16 16 0 0 1 4 -31a22 22 0 0 1 42 4a14 14 0 0 1 2 27Z" fill="#dfe6ee" stroke="${INKT}" stroke-width="2"/>`; for (let i = 0; i < 5; i++) { const w = (i * .37 + u * 5) % 1; s += lijn(x + 12 + i * 10, 96 + w * 32, x + 9 + i * 10, 104 + w * 32, '#3f7fb8', 2.5); } return s + tekst(x, 240, u < .98 ? `maand ${Math.max(1, Math.round(u * 12))}` : '', {s: 14}); }
};
const komma0 = v => String(Math.round(v));
const DUUR = {buigen: 1.4, wegen: 1.2, stroom: 1, warmte: 4, vallen: 1.6, buiten: 5};
export function proef(B, t) { const n = B.ids.length, u = klem(t / DUUR[B.proef]); return B.ids.map((id, i) => { const x = n === 1 ? 240 : 122 + i * 236; return kop(x, K.Naam(id)) + doe[B.proef](id, x, u, t) + (u >= 1 && !B.dicht ? vlak(x - 78, 262, 156, 42, '#f3f6fb', 1.5, '#c9d3e0') + tekst(x, 279, K.PROEF[B.proef].kop, {s: 14}) + tekst(x, 298, K.PROEF[B.proef].w(id), {b: 1, s: 16}) : ''); }).join('') + (n > 1 ? lijn(240, 40, 240, 306, '#c9d3e0', 1.5) : ''); }

/* ---------- producten ---------- getekend rond (120, 120), in de kleur van het gekozen materiaal */
const TEK = {
  pan: k => `<path d="M42 92V146q0 16 16 16H164q16 0 16 -16V92Z" fill="#eef1f5" stroke="${INKT}" stroke-width="3"/><path d="M44 146q0 16 14 16H164q14 0 14 -16Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + lijn(180, 100, 228, 92, '#64748b', 9) + [70, 111, 152].map(x => pad([[x, 188], [x - 5, 178], [x + 4, 172]], '#d9694a', 3)).join(''),
  steel: k => `<path d="M12 98V140q0 14 14 14H110q14 0 14 -14V98Z" fill="#dfe5ec" stroke="${INKT}" stroke-width="3"/>` + pad([[124, 104], [226, 84], [228, 100], [124, 122]], INKT, 3, k, true),
  ruit: k => vlak(46, 40, 150, 140, '#fff', 3) + vlak(58, 52, 126, 116, k, 2.5) + lijn(121, 52, 121, 168, INKT, 6) + vlak(36, 180, 170, 10, '#d9dee6', 2.5),
  draad: k => pad([[18, 150], [60, 80], [110, 150], [160, 84], [196, 112]], INKT, 20) + pad([[18, 150], [60, 80], [110, 150], [160, 84], [196, 112]], '#4a78b5', 15) + pad([[190, 107], [230, 137]], INKT, 11) + pad([[190, 107], [230, 137]], k, 7),
  frame: k => rond(52, 146, 40, 'none', 5) + rond(194, 146, 40, 'none', 5) + [['52 146', '104 146'], ['104 146', '86 74'], ['52 146', '88 84'], ['86 84', '166 76'], ['104 146', '170 88'], ['163 62', '194 146']].map(([a, b]) => `<path d="M${a}L${b}" stroke="${INKT}" stroke-width="12" stroke-linecap="round"/>`).join('') + [['52 146', '104 146'], ['104 146', '86 74'], ['52 146', '88 84'], ['86 84', '166 76'], ['104 146', '170 88'], ['163 62', '194 146']].map(([a, b]) => `<path d="M${a}L${b}" stroke="${k}" stroke-width="8" stroke-linecap="round"/>`).join('') + lijn(72, 70, 100, 70, INKT, 7) + lijn(163, 60, 182, 54, INKT, 5),
  bord: k => vlak(115, 116, 11, 86, '#94a3b8') + rond(120, 78, 50, k, 3) + rond(120, 78, 42, '#fff', 9, FOUT) + lijn(60, 202, 180, 202, INKT, 3),
  trommel: k => `<path d="M36 104H204V152q0 14 -14 14H50q-14 0 -14 -14Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + `<rect x="30" y="86" width="180" height="22" rx="8" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + vlak(108, 100, 24, 20, '#fff', 2.5),
  mes: k => `<path d="M96 104H224q-8 32 -46 34H96Z" fill="${k}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + `<rect x="18" y="100" width="80" height="28" rx="9" fill="#5b6270" stroke="${INKT}" stroke-width="3"/>`,
  spijker: k => pad([[112, 46], [128, 46], [128, 164], [120, 186], [112, 164]], INKT, 3, k, true) + vlak(98, 34, 44, 12, k, 3),
  boot: k => `<path d="M20 108H222q-10 50 -46 50H62q-32 0 -42 -50Z" fill="${k}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + vlak(70, 100, 26, 8, '#cbb893', 2) + vlak(136, 100, 26, 8, '#cbb893', 2) + pad([[6, 150], [36, 144], [66, 150], [96, 144], [126, 150], [156, 144], [186, 150], [216, 144], [236, 149]], '#3f7fb8', 4),
  huisje: k => vlak(66, 92, 108, 92, k, 3) + pad([[50, 96], [120, 42], [190, 96]], INKT, 3, k, true) + rond(120, 124, 17, INKT, 0) + lijn(120, 154, 120, 172, INKT, 5)
};
const GROEPEN = [['hout', 'vuren'], ['metaal', 'staal'], ['kunststof', 'pp'], ['glas', 'glas'], ['composiet', 'cfk']];

/* ---------- verbindingen ---------- doorsnede; u: 0 = begin, 1 = klaar. kr: 'trek' of 'schuif', w: 0 tot 1 */
const X = 205, Y1 = 118, Y2 = 170;   // midden van de verbinding, naad en onderkant van het onderste deel
export function verbinding(id, u, kr = '', w = 0) {
  const V = K.VERB[id], houdt = V[kr], d = kr === 'trek' ? -(houdt ? 3 : 46) * w : 0, sx = kr === 'schuif' ? (houdt ? 3 : 40) * w : 0, los = kr && !houdt; const op = s => groep(sx, d, s); let s = '';
  const plaat = (y, h, m, tint) => mat(X - 150, y, 300, h, m).replace(TINT[m], tint || TINT[m]);
  if (id === 'schroef' || id === 'spijker') {
    const b = plaat(Y1 - 42, 42, 'vuren'), o = plaat(Y1, 78, 'vuren', '#dcbd85'), z = -92 * (1 - klem(u * 1.15)), L = 104, x = X; s += o;
    const lijf = id === 'schroef' ? pad([[x - 15, Y1 - 44], [x + 15, Y1 - 44], [x + 6, Y1 - 32], [x + 6, Y1 + 44], [x, Y1 + 60], [x - 6, Y1 + 44], [x - 6, Y1 - 32]], INKT, 2.5, '#cdd5de', true) + Array.from({length: 11}, (_, i) => { const y = Y1 - 24 + i * 7.4, v = (u < 1 ? (u * 6 % 1) * 7.4 : 0); return lijn(x - 10, y + 5 - v * .4, x + 10, y - v * .4, INKT, 2.6); }).join('') + lijn(x - 6, Y1 - 42, x + 6, Y1 - 42, INKT, 3)
      : pad([[x - 4, Y1 - 42], [x + 4, Y1 - 42], [x + 4, Y1 + 46], [x, Y1 + 60], [x - 4, Y1 + 46]], INKT, 2.5, '#cdd5de', true) + vlak(x - 13, Y1 - 47, 26, 6, '#cdd5de', 2.5);
    const gereed = u < 1 ? (id === 'schroef' ? vlak(x - 5, Y1 - 82 + z, 10, 38, '#94a3b8') + vlak(x - 13, Y1 - 124 + z, 26, 42, '#d9694a') : (() => { const h = Math.abs(Math.sin(u * Math.PI * 4)) * 26; return vlak(x - 24, Y1 - 78 + z - h, 48, 28, '#7d8899') + vlak(x + 24, Y1 - 70 + z - h, 74, 11, '#cbb893'); })()) : '';
    // bij trekken blijft de schroefdraad in het onderste hout; een spijker glijdt mee omhoog
    s += op(b) + groep(sx, (los ? d : houdt && kr === 'trek' ? 0 : 0) + z, lijf + '') + (u < 1 ? gereed : '');
    if (los) s += pad([[x - 4, Y1 + 46 + d], [x - 4, Y1 + 46], [x, Y1 + 60], [x + 4, Y1 + 46], [x + 4, Y1 + 46 + d]], INKT, 1.6, '#6b4c25', true);
    return s;
  }
  if (id === 'lijm') {
    const a = klem(u * 1.6), k = klem(u * 2.2 - 1.1), gat = 48 * (1 - k); s += plaat(Y1 + 4, 60, 'vuren', '#dcbd85') + vlak(X - 150, Y1 - 2, 300 * a, 7, '#f1c232', 1.5, ROOD);
    if (los) return s + `<g transform="rotate(${f(9 * w)} ${X + 150} ${Y1})">${plaat(Y1 - 46, 44, 'vuren')}</g>` + Array.from({length: 5}, (_, i) => lijn(X - 60 + i * 30, Y1 - (22 - i * 4) * w, X - 60 + i * 30, Y1 + 1, '#d3a017', 3)).join('');
    s += groep(sx, -gat, plaat(Y1 - 46, 44, 'vuren')); return s + (k > .9 && !kr ? [X - 96, X + 96].map(x => pad([[x, Y1 - 62], [x + 26, Y1 - 62], [x + 26, Y1 + 80], [x, Y1 + 80]], INKT, 7) + pijl(x, Y1 - 78, x, Y1 - 47, INKT, 5) + pijl(x, Y1 + 96, x, Y1 + 65, INKT, 5)).join('') : '');
  }
  if (id === 'klink') {
    const a = klem(u * 2.4), k = klem(u * 2.2 - 1.05), pen = k * 34, br = 9 + 11 * k, kort = 15 * k, z = -64 * (1 - a), klaar = u >= 1; s += plaat(Y1, 20, 'alu', '#b9c5d3') + op(plaat(Y1 - 20, 20, 'alu')) + vlak(X - 9, Y1 - 20, 18, 40, '#fff', 0);
    s += groep(sx * .5, z, pad([[X - 20, Y1 - 21], [X + 20, Y1 - 21], [X + 13, Y1 - 31], [X - 13, Y1 - 31]], INKT, 2.5, '#94a3b8', true) + pad([[X - 9, Y1 - 21], [X + 9, Y1 - 21], [X + 9, Y1 + 20], [X + br, Y1 + 27], [X + br, Y1 + 42 - kort], [X + 7, Y1 + 50 - kort], [X - 7, Y1 + 50 - kort], [X - br, Y1 + 42 - kort], [X - br, Y1 + 27], [X - 9, Y1 + 20]], INKT, 2.5, '#94a3b8', true)
      + vlak(X - 3, klaar ? Y1 - 24 : Y1 - 78 - pen, 6, klaar ? 60 : 124, '#e8edf4', 2) + rond(X, Y1 + 50 - kort, 7, '#e8edf4', 2.5) + (!klaar ? vlak(X - 22, Y1 - 62, 44, 28, '#d9694a', 2.5) + (k > 0 ? pijl(X + 44, Y1 - 46, X + 44, Y1 - 82, INKT, 4) : '') : ''));
    return s;
  }
  if (id === 'solderen') {
    const h = klem(u * 2.2), v = klem(u * 2 - .9), los2 = los ? d * .8 : 0; s += vlak(X - 110, Y1 + 22, 220, 26, '#7fae86', 2.5) + vlak(X - 48, Y1 + 12, 96, 10, TINT.koper, 2.5);
    s += pad([[X - 40 - 22 * v, Y1 + 12], [X - 22, Y1 + 4 - 12 * v], [X - 9, Y1 + 11 - 34 * v], [X + 9, Y1 + 11 - 34 * v], [X + 22, Y1 + 4 - 12 * v], [X + 40 + 22 * v, Y1 + 12]].map(([a, b]) => [klem(a, X - 46, X + 46), b]), INKT, 2, v > 0 ? (u < .95 ? '#f1d9a0' : '#c5ccd6') : 'none', true).replace(/stroke="#16233b"/, v > 0 ? 'stroke="#16233b"' : 'stroke="none"');
    s += groep(sx, los2, pad([[X, Y1 + 11], [X, Y1 - 60], [X - 120, Y1 - 66]], INKT, 11) + pad([[X, Y1 + 11], [X, Y1 - 60]], TINT.koper, 7) + pad([[X, Y1 - 46], [X, Y1 - 60], [X - 120, Y1 - 66]], '#4a78b5', 11));
    if (los) s += pad([[X - 9, Y1 - 6], [X - 4, Y1 + 2], [X + 2, Y1 - 5], [X + 9, Y1 + 1]], INKT, 2.5);
    if (u < .92) s += groep(70 * (1 - h), -40 * (1 - h), pad([[X + 12, Y1 + 6], [X + 44, Y1 - 26], [X + 54, Y1 - 16], [X + 22, Y1 + 12]], INKT, 2.5, '#d08a5a', true) + pad([[X + 46, Y1 - 26], [X + 108, Y1 - 84], [X + 122, Y1 - 68], [X + 56, Y1 - 14]], INKT, 2.5, '#4a5160', true)) + (h >= 1 ? lijn(X - 14, Y1 + 2, X - 104, Y1 - 28, '#8d98a8', 5) : '');
    return s;
  }
  // lassen: twee staalplaten kant tegen kant; het smeltbad loopt niet in de naad maar vult hem in de doorsnede
  const h = klem(u * 1.5), mix = (a, b, q) => a.map((v, i) => Math.round(v + (b[i] - v) * q)), koel = klem(u * 3 - 2), kl = `rgb(${mix([255, 176, 58], [138, 150, 165], koel)})`;
  const pl = (l, dx) => groep(dx, 0, pad(l ? [[X - 150, Y1 - 24], [X - 24, Y1 - 24], [X - 5, Y1 + 24], [X - 150, Y1 + 24]] : [[X + 150, Y1 - 24], [X + 24, Y1 - 24], [X + 5, Y1 + 24], [X + 150, Y1 + 24]], INKT, 2.5, TINT.staal, true)); const t2 = kr === 'trek' ? 3 * w : 0;
  s += pl(1, -t2) + pl(0, t2); if (h > 0) { const y = Y1 + 24 - 56 * h, q = 5 + 19 * h; s += pad([[X - 7, Y1 + 27], [X + 7, Y1 + 27], [X + q + 5, Y1 + 24 - 48 * h], [X + q * .5, y - 2], [X, y - 5 * h], [X - q * .5, y - 2], [X - q - 5, Y1 + 24 - 48 * h]], INKT, 2.5, kl, true); if (u >= 1) s += [0, 1, 2].map(i => `<path d="M${X - 14 - i * 1} ${Y1 - 18 + i * 14}q14 8 ${28 + i * -3} 0" fill="none" stroke="#5d6878" stroke-width="1.8"/>`).join(''); }
  if (u < .66) { s += pad([[X + 4, Y1 - 30 - 20 * h], [X + 46, Y1 - 92], [X + 58, Y1 - 84], [X + 12, Y1 - 26 - 20 * h]], INKT, 2.5, '#4a5160', true) + [[-20, -26], [-28, -8], [-8, -38], [30, -12]].map(([a, b], i) => lijn(X + a * .4, Y1 - 10 - 24 * h + b * .3, X + a, Y1 - 10 - 24 * h + b, '#f4b03c', 3)).join(''); }
  return s;
}
const krachten = (id, kr, w) => kr === 'trek' ? (id === 'lassen' ? pijl(52, 118, 14, 118, FOUT, 7) + pijl(358, 118, 396, 118, FOUT, 7) : id === 'lijm' ? pijl(70, 62, 70, 18, FOUT, 7) : id === 'solderen' ? pijl(130, 44, 130, 8, FOUT, 7) : pijl(94, 66, 94, 20, FOUT, 7) + pijl(316, 66, 316, 20, FOUT, 7) + pijl(94, 204, 94, 238, FOUT, 7) + pijl(316, 204, 316, 238, FOUT, 7)) : id === 'lassen' ? pijl(96, 84, 96, 60, FOUT, 7) + pijl(316, 150, 316, 180, FOUT, 7) : id === 'solderen' ? pijl(78, 80, 36, 80, FOUT, 7) : pijl(362, Y1 - 21, 402, Y1 - 21, FOUT, 7) + pijl(50, Y1 + 30, 12, Y1 + 30, FOUT, 7);
const VERBDEEL = {
  schroef: {kop: ['Verzonken kop', 'De kop trekt het bovenste deel naar beneden.', [185, 66, 40, 22]], draad: ['Schroefdraad', 'De scherpe randen snijden in het hout en zitten daarin vast.', [185, 122, 40, 60]]},
  spijker: {kop: ['Kop', 'De kop houdt het bovenste deel tegen.', [185, 64, 40, 18]], pen: ['Gladde pen', 'Het hout klemt eromheen. Alleen wrijving houdt hem vast.', [185, 100, 40, 80]]},
  lijm: {laag: ['Lijmlaag', 'De lijm trekt in de poriën van het hout en wordt daar hard.', [55, 108, 300, 20]], hout: ['Lijmvlak', 'Hoe groter het vlak, hoe sterker de verbinding.', [55, 134, 300, 40]]},
  klink: {kop: ['Kop', 'Deze kant kun je zien. Hier zet je de tang op.', [180, 84, 50, 18]], bol: ['Dikke achterkant', 'De pen trok dit deel in elkaar. Het past niet meer door het gat.', [178, 142, 54, 28]], pen: ['Rest van de pen', 'De lange pen is afgebroken. Een stukje blijft in de nagel.', [192, 104, 26, 36]]},
  solderen: {tin: ['Soldeertin', 'Het tin is gesmolten geweest en weer hard. Het geleidt stroom.', [158, 98, 94, 30]], draad: ['Koperdraad', 'De draad smelt niet. Hij moet wel heet zijn, anders hecht het tin niet.', [190, 60, 30, 34]], plaat: ['Koperen contact', 'Ook dit deel verwarm je met de bout.', [96, 130, 220, 36]]},
  lassen: {naad: ['Lasnaad', 'Hier zijn de randen en het toevoegmetaal samengesmolten.', [174, 82, 62, 66]], links: ['Staalplaat', 'De rand is schuin geslepen. Zo komt de las tot onderin.', [56, 94, 112, 48]]}
};

export function teken(B) {
  if (B.scene === 'groepen') return {vast: GROEPEN.map(([g, id], i) => { const x = 18 + (i % 3) * 154 + (i > 2 ? 77 : 0), y = 24 + (i > 2 ? 152 : 0), aan = B.aan === g; return mat(x, y, 136, 92, id, aan ? 6 : 2.5) + tekst(x + 68, y + 116, (aan ? '✓ ' : '') + K.GROEP[g], {b: 1, s: 16, k: aan ? GOED : INKT}); }).join(''), label: 'Vijf groepen materialen: hout, metaal, kunststof, glas en composiet.' + (B.aan ? ` Gekozen: ${B.aan}.` : '')};
  if (B.scene === 'staal') { const M = K.MAT[B.id]; return {vast: mat(120, 40, 240, 150, B.id, 3) + tekst(240, 224, B.dicht ? 'welk materiaal?' : K.Naam(B.id), {b: 1, s: 19}) + (B.dicht ? '' : tekst(240, 250, M.kort || '', {s: 15}) + tekst(240, 276, K.GROEP[M.groep], {s: 15})), label: B.dicht ? 'Een proefplaatje van een materiaal.' : `Proefplaatje van ${M.naam}.`}; }
  if (B.scene === 'proef') { const T = DUUR[B.proef], label = `${K.PROEF[B.proef].t} ${B.ids.map(id => K.Naam(id) + (B.dicht ? '' : ': ' + K.PROEF[B.proef].kop + ' ' + K.PROEF[B.proef].w(id))).join('. ')}.`; return {vast: '', los: t => proef(B, t), eind: T + .1, label}; }
  if (B.scene === 'product') {
    const P = K.PRODUCT[B.prod], k = B.mat ? K.keur(B.prod, B.mat) : null; let s = groep(0, 24, TEK[B.prod](B.mat ? TINT[B.mat] : '#fff')) + tekst(120, 246, P.naam, {b: 1, s: 16}) + (B.mat ? tekst(120, 268, 'van ' + K.MAT[B.mat].naam, {s: 15}) : '');
    P.eisen.forEach(([t], i) => { const y = 44 + i * 47, o = k?.L[i].ok, w = t.length > 24 ? [t.slice(0, t.lastIndexOf(' ', 24)), t.slice(t.lastIndexOf(' ', 24) + 1)] : [t]; s += vlak(252, y - 20, 218, 41, !k ? '#fff' : o ? '#edf7f0' : '#fdf0ee', 1.5, !k ? '#c9d3e0' : o ? GOED : FOUT) + tekst(268, y + 6, !k ? '?' : o ? '✓' : '✗', {b: 1, s: 18, k: !k ? INKT : o ? GOED : FOUT}) + w.map((q, j) => tekst(284, y + 5 + (j - (w.length - 1) / 2) * 16, q, {a: 'start', s: 14})).join(''); });
    if (k) s += tekst(361, 300, k.goed ? 'alle eisen gehaald' : `${k.fout.length} ${k.fout.length === 1 ? 'eis' : 'eisen'} niet gehaald`, {b: 1, s: 16, k: k.goed ? GOED : FOUT});
    return {vast: s, label: `${P.naam}${B.mat ? ' van ' + K.MAT[B.mat].naam : ''}. Eisen: ${P.eisen.map(([t], i) => t + (k ? k.L[i].ok ? ' (gehaald)' : ' (niet gehaald)' : '')).join(', ')}.`};
  }
  if (B.scene === 'keuzes') return {vast: K.VIDS.map((id, i) => { const x = i % 3 * 158 + 4, y = i < 3 ? 14 : 170; return `<g transform="translate(${x} ${y}) scale(.4)">${verbinding(id, 1)}</g>` + tekst(x + 80, y + 122, K.VERB[id].naam, {b: 1, s: 15}); }).join(''), label: 'Zes verbindingen in doorsnede: ' + K.VIDS.map(v => K.VERB[v].naam.toLowerCase()).join(', ') + '.'};
  // verbinding: maken (animatie), stil, of onder een kracht
  const V = K.VERB[B.id], D = VERBDEEL[B.id], naam = B.naam ? tekst(240, 304, V.naam, {b: 1, s: 18}) : '', in_ = s => `<g transform="translate(35 30)">${s}</g>`, label = `Doorsnede van twee delen${B.naam ? '. ' + V.naam : ''}.`;
  if (B.kracht) { const h = V[B.kracht]; return {vast: '', los: t => { const w = tussen(t % 5, .4, 2); return in_(verbinding(B.id, 1, B.kracht, w) + krachten(B.id, B.kracht, w)) + naam + (w > .9 ? tekst(240, 325, h ? 'houdt' : 'laat los', {b: 1, s: 16, k: h ? GOED : FOUT}) : ''); }, eind: 3, label: label + (h ? ' De verbinding houdt.' : ' De verbinding laat los.')}; }
  if (B.stil) return {vast: in_(verbinding(B.id, 1)) + naam, boven: in_(Object.entries(D).map(([n, [t, , [x, y, b, h]]]) => deel(n, B.naam ? t : 'Onderdeel van de verbinding', '', raakvlak(x, y, b, h))).join('')), delen: Object.fromEntries(Object.entries(D).map(([n, [a, b]]) => [n, [a, b]])), label};
  return {vast: '', los: t => in_(verbinding(B.id, klem(t % 9 / 5))) + naam, eind: 6, label: label + ' ' + V.wat};
}
