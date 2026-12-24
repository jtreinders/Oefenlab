/* Gaswisseling en hemoglobine – alle beelden (canvas). */
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { regelkring, VLAK, blokBij } from '../../gedeeld/regelkring.js';
import { PROCES, proces, venster } from '../processen.js';
import { GAS, borst, BLOED } from './processen.js';
import { klem, F, ran, meng, INK, ovaal, vlak, zweef, doorzicht, pad } from '../tekenhulp.js';
import { mol } from '../kringlopen/stikstof.js';
Object.assign(PROCES, GAS);
const o2 = (g, x, y, s = .6) => mol(g, 'O2', x, y, { s, tx: false }), co2 = (g, x, y, s = .6) => mol(g, 'CO2', x, y, { s, tx: false }), letter = (g, l, x, y) => { g.bol(x, y, 12, '#fff', g.K.ink, 2); g.tekst(l, x, y + 5.5, { uitlijn: 'center', grootte: 15 }); };

/* ---------- borstkas met druk en volume ---------- */
function adem(g, S) {
  const diep = !!S.diep, T = diep ? 6.4 : 5, f = S.f ?? (g.t / T) % 1, a = M.adem(f, diep);
  g.kader(460, 404, () => {
    const K = g.K; borst(g, 0, 6, .98, { vul: diep ? a.vul : a.vul * .4, inn: a.fase === 'in' && !S.vraag ? 1 : 0, uit: a.fase === 'uit' && !S.vraag ? 1 : 0, diep: diep ? 1 : 0 });
    if (Math.abs(a.stroom) > .05) for (let i = 0; i < (diep ? 6 : 3); i++) { const u = (g.t * (diep ? 1.6 : .9) + i / (diep ? 6 : 3)) % 1, uit = a.fase === 'uit'; doorzicht(g, Math.min(1, u * 5, (1 - u) * 5), () => (uit ? co2 : o2)(g, 117.6 + (i % 2) * 4 - 2, meng(4, 104, uit ? 1 - u : u), .48)); }
    const v0 = diep ? 1 : 2, v1 = diep ? 6 : 3.2, d = diep ? 1 : .2, B = [[24, 'longvolume (L)', v0, v1, x => x.V, K.vak, diep ? [2, 4, 6] : [2.4, 2.9]], [152, 'druk in de longen (kPa)', -d, d, x => x.long, '#c2410c', [-d, 0, d]], [280, 'druk tussen de vliezen (kPa)', diep ? -2.2 : -1.1, 0, x => x.vlies, '#1d5fb8', diep ? [-2, -1, 0] : [-1, -.5, 0]]];
    B.forEach(([y, n, lo, hi, w, kl, yt]) => { const A = g.assen({ x: 286, y: y + 10, w: 168, h: 78 }, { xmin: 0, xmax: 1, ymin: lo, ymax: hi, xt: [], yt }); g.tekst(n, 252, y, { grootte: 13 }); g.lijn(Array.from({ length: 101 }, (_, i) => [A.X(i / 100), A.Y(w(M.adem(i / 100, diep)))]), kl, 2.6); g.lijn([[A.X(f), y + 10], [A.X(f), y + 88]], INK, 1.3); g.bol(A.X(f), A.Y(w(a)), 5, kl); });
    if (S.vraag) return; const tx = { in: diep ? 'Diep inademen: alle inademingsspieren trekken krachtig samen.' : 'Inademen: middenrif en buitenste tussenribspieren trekken samen.', uit: diep ? 'Diep uitademen: buikspieren en binnenste tussenribspieren helpen mee.' : 'Rustig uitademen: de spieren ontspannen. De borstkas zakt.', rust: 'Even rust. De druk in de longen is gelijk aan die buiten.' }[a.fase];
    g.vak(4, 322, 236, 76, 8, K.wash, null); g.tekst(tx, 12, 342, { grootte: 14, max: 222 });
  });
}
/* ---------- respirogram ---------- */
const KLV = { vt: '#8fd0a8', ir: '#a9cdec', er: '#f6cf8e', rest: '#d8d3e6', vc: '#8fd0a8', tot: '#c9d4e5' };
function spiro(g, S) {
  const wie = S.wie || 'man', G = M.grenzen(wie), p = M.PERSONEN[wie], K = g.K;
  g.kader(460, 404, () => {
    const b = { x: 40, y: 26, w: 330, h: 330 }, A = g.assen(b, { xmin: 0, xmax: 30, ymin: 0, ymax: 6.5, xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 1, 2, 3, 4, 5, 6], xl: 'tijd (s)', yl: 'longvolume (L)' });
    const toon = S.vol && S.vol !== 'alle' ? [S.vol] : S.vol === 'alle' ? ['rest', 'er', 'vt', 'ir'] : []; toon.forEach(v => { const [o, h] = G[v]; g.ctx.globalAlpha = .62; g.vak(b.x, A.Y(h), b.w, A.Y(o) - A.Y(h), 0, KLV[v], null); g.ctx.globalAlpha = 1; });
    const t = S.stil ? 30 : Math.min(30, g.t * 2.4), P = []; for (let q = 0; q <= t; q += .1) P.push([A.X(q), A.Y(M.respirogram(q, wie))]); if (P.length > 1) g.lijn(P, K.ink, 3); if (!S.stil && P.length) g.bol(...P.at(-1), 5, '#c2410c');
    const haak = (v, x, tx, l) => { const [o, h] = G[v], y0 = A.Y(o), y1 = A.Y(h); g.lijn([[x - 5, y1], [x, y1], [x, y0], [x - 5, y0]], K.ink, 2); if (l) letter(g, l, x + 16, (y0 + y1) / 2); else { g.tekst(tx, x + 6, (y0 + y1) / 2 - 1, { grootte: 12.5, max: 82 }); } };
    if (S.letters) S.letters.forEach(([l, v], i) => haak(v, 380 + (i % 2) * 36, '', l)); else toon.forEach(v => haak(v, 376, v === 'er' ? 'uitademings- reserve' : v === 'ir' ? 'inademings- reserve' : v === 'tot' ? 'totale long- capaciteit' : M.VOLUMES[v]));
    if (!S.vraag) { if (toon.length === 1) g.tekst(`${fmt(G[S.vol][1] - G[S.vol][0], 2)} L`, 382, A.Y((G[S.vol][0] + G[S.vol][1]) / 2) + (S.vol === 'vt' ? 36 : 52), { grootte: 19, kleur: K.vak }); g.tekst(p.n, b.x + b.w, 18, { uitlijn: 'right', grootte: 14, kleur: K.soft }); }
  });
}
/* ---------- dode ruimte ---------- */
function dode(g, S) {
  const vt = S.teug ?? .5, sn = S.snorkel ?? 0, D = M.dodeRuimte + sn, f = S.freq ?? 14, K = g.K, T = 4.4, u = S.f ?? (g.t / T) % 1, inn = u < .46, v = vt * (inn ? F(u, 0, .44) : 1 - F(u, .5, .94)), vers = Math.max(0, vt - D);
  g.kader(460, 404, () => {
    // buis: lengte hoort bij het volume; schone lucht = blauw, gebruikte lucht = oranje
    const NIEUW = '#7cc0ea', OUD = '#f2b58a', L = 150, Ls = sn / .15 * 92, top = 212 - L, y0 = top - Math.min(Ls, 58), yx = 212, x = 118, deel = q => meng(y0, yx, q), front = inn ? klem(v / D) : 1 - klem((vt - v) / D), bl = inn ? front : front;
    if (sn) { g.lijn([[x + 86, y0 - 4], [x + 86, top + 2], [x + 16, top + 14]], INK, 21); }
    const buis = sn ? [[x + 86, y0 - 2], [x + 86, top + 2], [x + 14, top + 14], [x, top + 30], [x, yx + 12]] : [[x, top], [x, yx + 12]], LL = buis.slice(1).map((q, i) => Math.hypot(q[0] - buis[i][0], q[1] - buis[i][1])), tot = LL.reduce((a, b) => a + b), punt = q => { let r = q * tot, i = 0; while (i < LL.length - 1 && r > LL[i]) r -= LL[i++]; const w = Math.min(1, r / LL[i]); return [buis[i][0] + (buis[i + 1][0] - buis[i][0]) * w, buis[i][1] + (buis[i + 1][1] - buis[i][1]) * w]; }, stuk = (a, b) => Array.from({ length: 25 }, (_, i) => punt(a + (b - a) * i / 24));
    // hoofd en romp
    const c = g.ctx; c.beginPath(); c.moveTo(x - 30, 176); c.bezierCurveTo(x - 60, 190, x - 108, 180, x - 112, 220); c.lineTo(x - 112, 400); c.lineTo(x + 112, 400); c.lineTo(x + 112, 220); c.bezierCurveTo(x + 108, 180, x + 60, 190, x + 30, 176); c.lineTo(x + 28, 150); c.bezierCurveTo(x + 60, 140, x + 56, 66, x, 62); c.bezierCurveTo(x - 58, 66, x - 58, 140, x - 28, 150); c.closePath(); c.fillStyle = '#f6dcc9'; c.fill(); c.strokeStyle = '#b98a6d'; c.lineWidth = 2; c.stroke();
    g.lijn(stuk(0, 1), INK, 20); g.lijn(stuk(0, 1), OUD, 15); if (bl > .01) g.lijn(stuk(0, bl), NIEUW, 15);
    // longen: grootte volgt het volume, blauw deel is verse lucht
    const r = 58 + v * 26, inl = Math.max(0, v - D), oud = 2.4, fr = inl / (oud + v) * 3.4; [-1, 1].forEach(s => { c.save(); c.beginPath(); c.ellipse(x + s * 50, 306, 40 + v * 10, r + 14, s * .1, 0, 7); c.fillStyle = OUD; c.fill(); c.clip(); g.ctx.fillStyle = NIEUW; c.beginPath(); c.arc(x + s * 14, 238, 120 * Math.sqrt(Math.max(0, fr)), 0, 7); c.fill(); c.restore(); c.beginPath(); c.ellipse(x + s * 50, 306, 40 + v * 10, r + 14, s * .1, 0, 7); c.strokeStyle = '#a0524a'; c.lineWidth = 3; c.stroke(); g.lijn([[x, 218], [x + s * 32, 244]], INK, 13); g.lijn([[x, 218], [x + s * 32, 244]], front >= 1 || inl > 0 ? (bl >= 1 ? NIEUW : OUD) : OUD, 9); });
    if (Math.abs(u - .47) > .05 && u < .95) { const [px, py] = punt(0); g.pijl(px, inn ? py - 34 : py - 6, px, inn ? py - 6 : py - 34, K.blauw, 4); }
    g.tekst(inn ? 'inademen' : 'uitademen', 6, 20, { grootte: 16, kleur: K.vak }); if (!S.vraag && sn) g.tekst('snorkel', x + 102, 34, { grootte: 14 });
    // rechts: één teug verdeeld
    const bx = 296, h = 210, s = h / .9, by = 262; g.tekst('één ademteug', bx + 32, 40, { uitlijn: 'center', grootte: 15 }); g.vak(bx, by - vt * s, 64, vt * s, 4, NIEUW, INK, 2); const dd = Math.min(vt, D); g.vak(bx, by - dd * s, 64, dd * s, 4, OUD, INK, 2);
    if (S.vraag) { g.tekst('?', bx + 32, by - vt * s / 2, { uitlijn: 'center', grootte: 26 }); return; }
    g.tekst(`${fmt(vers, 3)} L`, bx + 72, by - dd * s - vers * s / 2 + 2, { grootte: 16, kleur: K.blauw }); g.tekst('naar longblaasjes', bx + 72, by - dd * s - vers * s / 2 + 18, { grootte: 12.5, max: 86 }); g.tekst(`${fmt(dd, 3)} L`, bx + 72, by - dd * s / 2 - 2, { grootte: 16, kleur: '#a8501a' }); g.tekst('dode ruimte', bx + 72, by - dd * s / 2 + 13, { grootte: 12.5 });
    g.vak(258, 292, 198, 104, 8, K.wash, null); g.tekst('per minuut', 268, 312, { grootte: 14 }); g.tekst(`ingeademd: ${fmt(vt * f, 3)} L`, 268, 336, { grootte: 14, vet: false }); g.tekst('in de longblaasjes:', 268, 360, { grootte: 14, vet: false }); g.tekst(`${fmt(vers * f, 3)} L`, 268, 385, { grootte: 21, kleur: K.vak });
  });
}
/* ---------- wet van Fick ---------- */
function fick(g, S) {
  const L = S.long ? M.LONGEN[S.long] : { A: S.A ?? 1, dx: S.dx ?? 1, dc: S.dc ?? 1 }, n = M.fick(L), K = g.K, t = S.stil ? 1 : g.t;
  g.kader(460, 404, () => {
    const c = g.ctx, X0 = 10, W = 300, d = 16 * L.dx, y1 = 168, y2 = y1 + d, br = W * L.A, m = X0 + W / 2, a = m - br / 2, b = m + br / 2; g.vak(X0, 26, W, 290, 10, '#e6e9ef', null); c.save(); c.beginPath(); c.roundRect(X0, 26, W, 290, 10); c.clip();
    vlak(g, '#eaf5fb', X0, 26, W, y1 - 26); vlak(g, '#e9ebf0', X0, y1, W, 150); vlak(g, '#fdeae0', a, y2, br, 316 - y2); vlak(g, L.dx > 1.05 ? '#f0dc8e' : '#a9cdec', a, y1, br, Math.max(4, d - 12)); vlak(g, '#f3b9ab', a, y2 - 12, br, 12); g.lijn([[a, y1], [b, y1]], '#7f97ba', 1.5); g.lijn([[a, y2], [b, y2]], '#a0524a', 2.5); g.lijn([[a, y1], [a, 316]], '#8a93a5', 2.5); g.lijn([[b, y1], [b, 316]], '#8a93a5', 2.5);
    for (let i = 0; i < 6; i++) { const x = a - 24 + ((t * 26 + i * (br + 48) / 6) % (br + 48)); if (x > a && x < b) ovaal(g, x, 292, 15, 10, BLOED(klem((x - a) / br * 1.3 * Math.min(1, n + .15))), INK, 1.2); }
    const lucht = Math.round(8 + 22 * L.dc); for (let i = 0; i < lucht; i++) { const z = zweef(t * 1.3, i, 8); o2(g, X0 + 16 + ran(i) * (W - 32) + z[0], 44 + ran(i, 1) * 100 + z[1] * .8, .5); }
    const N = Math.max(1, Math.round(14 * L.A * L.dc)); for (let i = 0; i < N; i++) { const u = (t * .34 / Math.sqrt(L.dx) + i * .618) % 1; doorzicht(g, Math.min(1, u * 6, (1 - u) * 6), () => o2(g, a + 14 + ((i + .5) / N) * (br - 28), meng(y1 - 26, y2 + 74, u), .56)); } c.restore(); g.vak(X0, 26, W, 290, 10, null, INK, 2);
    g.tekst('lucht', X0 + 8, 44, { grootte: 13.5, achter: true }); g.tekst('bloed', m, 312, { uitlijn: 'center', grootte: 13.5, achter: true }); if (L.A < .95) g.tekst('hier zijn geen longblaasjes meer', a > 90 ? X0 + 6 : X0 + 6, 240, { grootte: 12.5, max: Math.max(60, a - X0 - 10), kleur: K.soft });
    g.vak(332, 26, 118, 290, 8, '#fff', INK, 1.6); const yb = 306, Y = q => yb - q * 190; g.lijn([[336, Y(1)], [446, Y(1)]], K.soft, 1.6, [5, 4]); g.tekst('gezond', 391, Y(1) - 6, { uitlijn: 'center', grootte: 12.5, kleur: K.soft }); g.tekst('O₂ per seconde', 391, 46, { uitlijn: 'center', grootte: 13.5 });
    if (S.vraag) g.tekst('?', 391, 220, { uitlijn: 'center', grootte: 40 }); else { g.vak(362, Y(Math.min(1.25, n)), 58, Math.max(2, yb - Y(Math.min(1.25, n))), 5, n > .7 ? '#8fd0a8' : n > .45 ? '#f0c45a' : '#e88a6d'); g.tekst(`${Math.round(n * 100)}%`, 391, 74, { uitlijn: 'center', grootte: 21, kleur: K.vak }); }
    const delen = [['A', 'oppervlak', L.A], ['Δc', 'verschil', L.dc], ['Δx', 'afstand', L.dx]]; delen.forEach(([s, w, q], i) => { const x = 10 + i * 148, anders = Math.abs(q - 1) > .04 && !S.vraag; g.vak(x, 332, 144, 62, 8, anders ? '#fdeee0' : K.wash, anders ? '#c2410c' : null, 2); g.tekst(s, x + 12, 360, { grootte: 21, kleur: anders ? '#c2410c' : K.vak }); g.tekst(w, x + 52, 354, { grootte: 14 }); g.tekst(S.vraag ? '' : anders ? `× ${fmt(q, 2)}` : 'normaal', x + 52, 374, { grootte: 14, vet: false }); });
  });
}
/* ---------- diffusie langs het longblaasje ---------- */
function diff(g, S) {
  const s = { teug: S.teug ?? .5, frequentie: S.freq ?? 14, luchtdruk: S.lucht ?? 101 }, v = M.ventilatie(s), dikte = S.dikte ?? 1, duur = S.duur ?? .75, K = g.K, t = S.stil ? duur : (g.t * .19) % (duur + .12), nu = M.diffusie(Math.min(t, duur), v, dikte);
  g.kader(460, 404, () => {
    const c = g.ctx; vlak(g, '#fdf6f3', 0, 0, 460, 148); c.beginPath(); c.moveTo(60, -6); c.bezierCurveTo(40, 80, 120, 96, 230, 96); c.bezierCurveTo(340, 96, 420, 80, 400, -6); c.closePath(); c.fillStyle = '#eaf5fb'; c.fill(); c.strokeStyle = '#b9675d'; c.lineWidth = 3 + dikte * 2; c.stroke(); const V = [[-20, 118], [40, 104], [90, 116], [230, 120], [370, 116], [420, 104], [480, 118]], lijn = Array.from({ length: 61 }, (_, i) => pad(V, i / 60)); g.lijn(lijn, '#a0524a', 36); g.lijn(lijn, '#fdeae0', 30);
    const f = klem(t / duur); for (let i = -1; i < 2; i++) { const q = f + i * .62; if (q < -.6 || q > 1.55) continue; const p = pad(V, .36 + .28 * q), d = M.diffusie(klem(q) * duur, v, dikte); ovaal(g, p[0], p[1], 19, 11, BLOED(M.verzadiging(d.po2, 3.8) / 100 * 1.1 - .12), i ? '#8a5a5a' : INK, i ? 1.2 : 2.6); ovaal(g, p[0], p[1] + 1, 8, 4, 'rgba(30,10,20,.26)', null); }
    // Gasdeeltjes door de wand: hoe groter het drukverschil op die plek en hoe dunner de wand, hoe meer er oversteken. Is het verschil weg, dan stopt het netto.
    for (let i = 0; i < 11; i++) { const u = .37 + i * .026, p = pad(V, u), d = M.diffusie(klem((u - .36) / .28) * duur, v, dikte), fO = klem((v.aO2 - d.po2) / 6 / dikte), fC = klem((d.pco2 - v.aCO2) / .8 / dikte), w = (g.t * .55 + i * .37) % 1, a = Math.sin(w * Math.PI);
      c.globalAlpha = a * fO; if (fO > .06) g.bol(p[0] - 4, p[1] - 44 + 44 * w, 3.6, '#d93a2e', '#fff', 1); c.globalAlpha = a * fC; if (fC > .06) g.bol(p[0] + 9, p[1] - 44 * w, 3.4, '#4a5260', '#fff', 1); c.globalAlpha = 1; }
    for (let i = 0; i < 7; i++) { const z = zweef(g.t, i, 7); o2(g, 100 + i * 42 + z[0], 26 + (i % 3) * 18 + z[1], .56); } g.tekst('longblaasje', 230, 20, { uitlijn: 'center', grootte: 13.5, achter: true });
    const A = g.assen({ x: 42, y: 178, w: 410, h: 186 }, { xmin: 0, xmax: .8, ymin: 0, ymax: 16, xt: [0, .2, .4, .6, .8], yt: [0, 4, 8, 12, 16], xl: 'tijd in het haarvat (s)', yl: 'partiële druk in het bloed (kPa)' }), rij = k => Array.from({ length: 81 }, (_, i) => [A.X(i / 100), A.Y(Math.min(16, M.diffusie(i / 100, v, dikte)[k]))]);
    [[v.aO2, '#c93a2e'], [v.aCO2, '#4a5260']].forEach(([q, kl]) => g.lijn([[42, A.Y(Math.min(16, q))], [452, A.Y(Math.min(16, q))]], kl, 1.5, [6, 5])); g.lijn(rij('po2'), '#c93a2e', 3); g.lijn(rij('pco2'), '#4a5260', 3); g.lijn([[A.X(duur), 178], [A.X(duur), 364]], K.soft, 1.5, [3, 4]);
    [['po2', '#c93a2e'], ['pco2', '#4a5260']].forEach(([k, kl]) => g.bol(A.X(Math.min(t, duur)), A.Y(Math.min(16, nu[k])), 6, kl, '#fff')); if (!S.vraag) { g.tekst(`pO₂ ${fmt(nu.po2, 3)}`, A.X(.79), A.Y(M.diffusie(.79, v, dikte).po2) + 20, { uitlijn: 'right', grootte: 14, kleur: '#c93a2e', achter: true }); g.tekst(`pCO₂ ${fmt(nu.pco2, 2)}`, A.X(.79), A.Y(M.diffusie(.79, v, dikte).pco2) - 8, { uitlijn: 'right', grootte: 14, kleur: '#4a5260', achter: true }); }
  });
}
/* ---------- verzadigingskrommen ---------- */
export const HBKL = ['#c93a2e', '#1d5fb8', '#15803d', '#6d28d9'];
export const reeks = f => Object.keys(M.KROMMEN[f].k).sort((a, b) => f === 'soort' ? 0 : a - b);
function hb(g, S) {
  const fac = S.factor || 'co2', keuze = String(S.keuze ?? M.KROMMEN[fac].ref), long = S.long ?? 12.6, w = S.weefsel ?? 5.3, k = M.kromme(fac, keuze), q = M.afgifte({ factor: fac, keuze, long, weefsel: w, gram: S.gram }), K = g.K, R = reeks(fac);
  g.kader(460, 404, () => {
    const A = g.assen({ x: 42, y: 26, w: 410, h: 308 }, { xmin: 0, xmax: 14, ymin: 0, ymax: 100, xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [0, 20, 40, 60, 80, 100], xl: 'pO₂ (kPa)', yl: 'O₂-verzadiging (%)' }); if (S.fijn) for (let i = 1; i < 14; i++) for (const d of [0, .5]) if (i % 2 || d) g.lijn([[A.X(i + d), 26], [A.X(i + d), 334]], '#eef1f7', 1); if (S.fijn) for (let i = 5; i < 100; i += 5) if (i % 20) g.lijn([[42, A.Y(i)], [452, A.Y(i)]], '#eef1f7', 1);
    const teken = (id, dik, a) => { const z = M.kromme(fac, id); g.ctx.globalAlpha = a; g.lijn(Array.from({ length: 141 }, (_, i) => [A.X(i / 10), A.Y(z.S(i / 10))]), HBKL[R.indexOf(id)], dik); g.ctx.globalAlpha = 1; }; const alles = S.alles || S.letters; R.forEach(id => { if (S.letters && !S.letters.some(l => l[1] === id)) return; if (id !== keuze && (alles || id === M.KROMMEN[fac].ref)) teken(id, 2.2, alles ? .95 : .4); }); teken(keuze, 3.8, 1);
    if (S.letters) { S.letters.forEach(([l, id], i) => { const z = M.kromme(fac, id), y = [72, 52, 34, 20][i % 4]; let p = 0; while (z.S(p) < y) p += .05; letter(g, l, A.X(p), A.Y(y)); }); return; }
    if (alles) R.forEach((id, i) => { g.lijn([[300, 236 + i * 21], [324, 236 + i * 21]], HBKL[i], 3.5); g.tekst(M.kromme(fac, id).n, 330, 241 + i * 21, { grootte: 13.5, achter: true }); });
    if (S.punten === false) return; if (keuze === 'mb') { const p = [A.X(w), A.Y(q.Sw)]; g.lijn([p, [p[0], 334]], '#15803d', 1.6, [5, 4]); g.bol(...p, 7, '#15803d', '#fff', 2); if (!S.vraag) { g.tekst(`myoglobine ${Math.round(q.Sw)}%`, p[0] + 12, p[1] + 22, { grootte: 14, achter: true }); g.tekst(`hemoglobine ${Math.round(M.kromme('soort', 'volw').S(w))}%`, A.X(w) + 12, A.Y(M.kromme('soort', 'volw').S(w)) + 22, { grootte: 14, achter: true }); g.bol(A.X(w), A.Y(M.kromme('soort', 'volw').S(w)), 6, HBKL[0], '#fff', 2); } return; } const p1 = [A.X(long), A.Y(q.Sl)], p2 = [A.X(w), A.Y(q.Sw)], kl = HBKL[R.indexOf(keuze)];
    if (!S.vraag) { g.lijn([p1, [60, p1[1]]], K.soft, 1.4, [4, 4]); g.lijn([p2, [60, p2[1]]], K.soft, 1.4, [4, 4]); g.pijl(60, p1[1], 60, p2[1], '#c2410c', 4); g.tekst(`${fmt(q.mL, 3)} mL O₂ per liter bloed`, 68, (p1[1] + p2[1]) / 2 + 5, { grootte: 14, kleur: '#c2410c', achter: true }); }
    [[p1, 'longen', q.Sl, -14], [p2, 'weefsel', q.Sw, 20]].forEach(([p, n, s, dy], i) => { g.lijn([p, [p[0], 334]], i ? '#1d5fb8' : '#c93a2e', 1.6, [5, 4]); g.bol(...p, 7, i ? '#1d5fb8' : '#c93a2e', '#fff', 2); g.tekst(n, p[0] + (i ? 12 : 0), i ? p[1] + 20 : p[1] - 14, { uitlijn: i ? 'left' : 'center', grootte: 14, achter: true }); if (!S.vraag) g.tekst(`${Math.round(s)}%`, p[0] + (i ? 12 : 0), i ? p[1] + 37 : p[1] + 24, { uitlijn: i ? 'left' : 'center', grootte: 14, achter: true }); });
    // buisjes: hoe vol is het hemoglobine
    if (!S.vraag) { [[q.Sl, 'longen'], [q.Sw, 'weefsel']].forEach(([s, n], j) => { for (let i = 0; i < 10; i++) g.bol(96 + j * 226 + i * 13, 388, 5.4, i < Math.round(s / 10) ? '#d93a2e' : '#fff', INK, 1.2); g.tekst(n, 88 + j * 226, 393, { uitlijn: 'right', grootte: 13 }); }); }
  });
}
/* ---------- regeling in de tijd ---------- */
const cache = new Map(), reg = w => { if (!cache.has(w)) cache.set(w, M.regeling(w)); return cache.get(w); };
function regel(g, S) {
  const r = reg(S.wat || 'rust'), K = g.K, t = S.stil ? 6 : Math.min(6, g.t * .5), P = r.punten.filter(p => p.t <= t);
  g.kader(460, 404, () => {
    const as = (y, h, mx, yt, yl, xl) => g.assen({ x: 42, y, w: 410, h }, { xmin: 0, xmax: 6, ymin: 0, ymax: mx, xt: xl ? [0, 1, 2, 3, 4, 5, 6] : [], yt, yl, xl: xl ? 'tijd (min)' : '' });
    const V = as(26, 84, 24, [0, 10, 20], 'lucht in de longblaasjes (L/min)'), C = as(142, 92, 8, [0, 2, 4, 6, 8], 'pCO₂ in het bloed (kPa)'), O = as(266, 100, 20, [0, 5, 10, 15, 20], 'pO₂ in het bloed (kPa)', true);
    g.lijn([[42, C.Y(M.NORM)], [452, C.Y(M.NORM)]], K.vak, 1.6, [6, 4]); if (/inhouden|hyper/.test(S.wat)) { g.lijn([[42, C.Y(M.DRANG)], [452, C.Y(M.DRANG)]], '#c2410c', 1.8, [6, 4]); g.tekst('ademdrang te sterk', 448, C.Y(M.DRANG) - 4, { uitlijn: 'right', grootte: 12, kleur: '#c2410c' }); vlak(g, 'rgba(179,38,30,.12)', 42, O.Y(M.BEWUSTELOOS), 410, O.Y(0) - O.Y(M.BEWUSTELOOS)); g.tekst('bewusteloos', 448, O.Y(1), { uitlijn: 'right', grootte: 12.5, kleur: K.rood }); }
    if (P.length > 1) { g.lijn(P.map(p => [V.X(p.t), V.Y(Math.min(24, p.V))]), K.blauw, 2.8); g.lijn(P.map(p => [C.X(p.t), C.Y(p.c)]), '#4a5260', 2.8); g.lijn(P.map(p => [O.X(p.t), O.Y(p.o)]), '#c93a2e', 2.8); const l = P.at(-1); g.bol(V.X(l.t), V.Y(Math.min(24, l.V)), 5, K.blauw, '#fff'); g.bol(C.X(l.t), C.Y(l.c), 5, '#4a5260', '#fff'); g.bol(O.X(l.t), O.Y(l.o), 5, '#c93a2e', '#fff'); }
    if (S.vraag) return; if (r.drang && t > r.drang) { g.lijn([[C.X(r.drang), 142], [C.X(r.drang), 366]], '#c2410c', 1.8); g.tekst('je móét ademen', C.X(r.drang) + 6, 284, { grootte: 14, kleur: '#c2410c', achter: true }); } if (r.weg && t > r.weg) { g.lijn([[C.X(r.weg), 142], [C.X(r.weg), 366]], K.rood, 2.2); g.tekst('bewusteloos, vóór de ademdrang', 62, 336, { grootte: 14, kleur: K.rood, achter: true }); }
  });
}
/* ---------- regelkring ---------- */
let SCHEMA = false;
export const BLOK = { waarde: 'bloedCO2', receptor: 'chemo', centrum: 'centrum', effector: 'spieren' };
export const KRING = { waarde: 'pCO₂ van het bloed', receptor: 'chemoreceptoren', centrum: 'ademcentrum', signaal: 'meer impulsen', effector: 'ademhalingsspieren', gevolg: 'meer CO₂ uitgeademd', richting: 1 };
export function raak(px, py, W, H) { if (!SCHEMA) return null; const [w, h] = VLAK, s = Math.min(W / w, H / h); return blokBij((px - (W - w * s) / 2) / s, (py - (H - h * s) / 2) / s) || null; }
function kring(g, S) { SCHEMA = !!S.tik; regelkring(g, { ...KRING, zenuw: true, tik: S.tik, verberg: S.verberg, venster: Object.fromEntries(Object.entries(BLOK).map(([k, id], i) => [k, (x, y, w, h) => venster(g, id, x, y, w, h, { fase: 2 + i * .8, oy: k === 'effector' ? 60 : k === 'centrum' ? 70 : 0 })])) }); }
const weg = f => (g, S) => { SCHEMA = false; f(g, S); };
export const SCENES = { adem: weg(adem), spiro: weg(spiro), dode: weg(dode), fick: weg(fick), diff: weg(diff), hb: weg(hb), regel: weg(regel), kring, proces: weg((g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag })) };
