/* Afweer – alle beelden (canvas). */
import { loep } from '../../gedeeld/regelkring.js';
import * as M from './model.js';
import { PROCES, proces, venster } from '../processen.js';
import { AFWEER } from './processen.js';
import { ZIEK } from './ziekmakers.js';
import { TESTPROCES, ebv } from './bloedtest.js';
Object.assign(PROCES, AFWEER, ZIEK, TESTPROCES);

const KL = { apc: '#f6b26b', th: '#8cc4ec', tc: '#7a9be0', b: '#a9da8e', plasma: '#6cbf6c', geheugen: '#c3b1e1', macro: '#f6d28b', nk: '#e59ac0', virus: '#d5524a', bact: '#7a9a3a', eigen: '#4a86d8' };
function cel(g, x, y, r, kleur, { kern = true, uit = 0, dof = false } = {}) {
  const c = g.ctx; c.save(); if (dof) c.globalAlpha = .28; c.beginPath();
  for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI, q = r * (1 + uit * Math.max(0, Math.sin(a * 6 + g.t * .5)) ** 3); c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
  c.closePath(); c.fillStyle = kleur; c.fill(); c.strokeStyle = g.K.ink; c.lineWidth = 2; c.stroke(); if (kern) g.bol(x + r * .12, y + r * .08, r * .45, 'rgba(90,50,130,.45)', null); c.restore();
}
const bacterie = (g, x, y, a = 0, s = 1, kleur = KL.bact) => { const c = g.ctx; c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); g.vak(-15, -7, 30, 14, 7, kleur, g.K.ink, 1.6); [[-8, -7], [2, -7], [9, 7], [-3, 7]].forEach(([p, q]) => { c.beginPath(); c.moveTo(p - 3, q); c.lineTo(p + 3, q); c.lineTo(p, q + Math.sign(q) * 5); c.closePath(); c.fillStyle = '#d5524a'; c.fill(); }); c.restore(); };
const virus = (g, x, y, r = 9) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.lijn([[x + r * Math.cos(a), y + r * Math.sin(a)], [x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a)]], '#8e2a24', 2); } g.bol(x, y, r, '#f0a39c', '#8e2a24', 1.6); g.bol(x, y, r * .4, '#8e2a24', null); };
const antistof = (g, x, y, a = 0, s = 1, kleur = '#1d6b9e') => { const c = g.ctx; c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); g.lijn([[0, 14], [0, 2], [-8, -9]], kleur, 4); g.lijn([[0, 2], [8, -9]], kleur, 4); c.restore(); };
const op = (g, a, b) => g.fase(a, b), glad = f => f * f * (3 - 2 * f);

/* ---------- barrières ---------- */
function barriere(g, S) {
  g.kader(460, 340, () => {
    const K = g.K, c = g.ctx, slijm = S.soort === 'slijmvlies', wond = S.wond, t = S.stil ? 0 : g.t;
    if (slijm) {
      c.fillStyle = '#e9f3fb'; c.fillRect(0, 0, 460, 130); c.fillStyle = 'rgba(190,215,120,.55)'; c.fillRect(0, 130, 460, 46);
      for (let i = 0; i < 12; i++) { const x = i * 40; g.vak(x + 1, 206, 38, 78, 5, i % 4 === 2 ? '#d6e6a8' : '#fbd9c8', K.ink, 1.5); g.bol(x + 20, 256, 9, 'rgba(90,50,130,.45)', null); if (i % 4 !== 2) for (let j = 0; j < 5; j++) { const w = Math.sin(t * 4 - i * .7 - j * .2) * 7; g.lijn([[x + 6 + j * 7, 206], [x + 6 + j * 7 + w * .4, 192], [x + 6 + j * 7 + w, 180]], '#a86a4a', 2); } }
      for (let i = 0; i < 6; i++) { const f = (t * .06 + i / 6) % 1; bacterie(g, 480 - f * 520, 150 + (i % 3) * 9, i, .8); } if (!S.vraag) { g.tekst('slijm', 8, 124, { grootte: 14 }); g.pijl(300, 112, 200, 112, K.vak, 3); g.tekst('naar de keel', 310, 117, { grootte: 14, kleur: K.vak }); g.tekst('trilharen', 8, 306, { grootte: 14 }); g.tekst('slijmcel', 82, 306, { grootte: 14 }); }
      return;
    }
    c.fillStyle = '#fbe3d2'; c.fillRect(0, 110, 460, 90); c.fillStyle = '#f3b9a4'; c.fillRect(0, 200, 460, 140);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) { const x = i * 36 - r * 18; if (wond && x > 170 && x < 270) continue; g.vak(x, 104 + r * 12, 35, 11, 3, '#e8cba9', '#b08a62', 1); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 14; i++) { const x = i * 36 - (r % 2) * 18; if (wond && x > 176 - r * 0 && x < 262) continue; g.vak(x + 1, 131 + r * 23, 33, 21, 6, r === 2 ? '#f7c9a9' : '#fbd9c0', '#b08a62', 1.2); g.bol(x + 17, 142 + r * 23, 4.5, 'rgba(90,50,130,.45)', null); }
    for (let i = 0; i < 3; i++) g.bol(70 + i * 160, 262, 22, '#e98a80', '#a83a33', 2);
    for (let i = 0; i < 9; i++) { const door = wond && i % 3 === 1, x = door ? 205 + (i * 7) % 30 : 30 + i * 50, f = (t * .16 + i * .23) % 1; bacterie(g, x + Math.sin(t + i) * 5, door ? 40 + f * 215 : 62 + Math.abs(Math.sin(t * .8 + i)) * 24, i, .9); }
    if (!S.vraag) { g.tekst('hoornlaag', 8, 96, { grootte: 14, achter: true }); g.tekst('opperhuid', 8, 196, { grootte: 14, achter: true }); g.tekst('lederhuid met bloedvaten', 8, 326, { grootte: 14 }); if (wond) g.tekst('wond', 220, 96, { uitlijn: 'center', grootte: 15, kleur: K.rood, achter: true }); }
  });
}

/* ---------- processen van dichtbij (processen.js): bij een vraag alleen de eerste stap, zonder tekst ---------- */
const dicht = (g, S, id) => { SCHEMA = null; proces(g, { ...S, id, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }); };
const aangeboren = (g, S) => dicht(g, S, S.wat || 'macrofaag'), allergie = (g, S) => dicht(g, S, S.contact === 2 ? 'histamine' : 'ige'), los = (g, S) => dicht(g, S, S.id);

/* ---------- MHC en antigenen ---------- */
function mhc(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, soort = S.cel || 'gezond', apc = soort === 'apc', cx = 230, cy = 175; cel(g, cx, cy, 100, apc ? KL.apc : '#f3d3c6', { uit: apc ? .12 : 0 });
    if (soort === 'virus') [[190, 215], [262, 232], [205, 130]].forEach(([x, y]) => virus(g, x, y, 8)); if (apc) { g.bol(180, 215, 24, '#fff6dc', K.ink, 1.5); bacterie(g, 180, 215, .6, .8); }
    const f = S.stil ? 1 : (g.t * .3) % 3.4, n = 7; for (let i = 0; i < n; i++) {
      const a = -Math.PI + .25 + i * (Math.PI * 2) / n, u = Math.cos(a), v = Math.sin(a), vreemd = soort === 'virus' ? i % 2 === 0 : apc, x = cx + u * 104, y = cy + v * 104;
      g.lijn([[x, y], [x + u * 20, y + v * 20]], apc ? '#8a5a1a' : '#4a5a7a', 5); g.lijn([[x + u * 20 - v * 8, y + v * 20 + u * 8], [x + u * 20 + v * 8, y + v * 20 - u * 8]], apc ? '#8a5a1a' : '#4a5a7a', 5);
      const q = Math.min(1, Math.max(0, f - i * .05)), r = g.meng(40, 132, q); const px = cx + u * r, py = cy + v * r; if (S.vraag) g.tekst('?', x + u * 34, y + v * 34 + 5, { uitlijn: 'center', grootte: 16 }); else if (vreemd) { const c = g.ctx; c.beginPath(); c.moveTo(px, py - 7); c.lineTo(px + 7, py + 6); c.lineTo(px - 7, py + 6); c.closePath(); c.fillStyle = '#d5524a'; c.fill(); c.strokeStyle = K.ink; c.lineWidth = 1.2; c.stroke(); } else g.bol(px, py, 6, KL.eigen);
    }
    g.tekst(apc ? 'macrofaag of dendritische cel' : 'lichaamscel', cx, 22, { uitlijn: 'center', grootte: 16 }); if (!S.vraag) g.tekst({ gezond: 'MHC-I toont eigen eiwit: geen reactie.', virus: 'MHC-I toont ook viruseiwit: de cel is besmet.', apc: 'MHC-II toont stukjes van de indringer.' }[soort], cx, 322, { uitlijn: 'center', grootte: 15, kleur: K.vak });
  });
}

/* ---------- de keten: zes blokken, elk met wat de cel doet ---------- */
const TW = 192, TH = 122, VLAK = [460, 424], BLOK = { apc: [2, 16], th: [266, 16], b: [2, 156], tc: [266, 156], geheugen: [2, 298], plasma: [266, 298] };
export const CELPROCES = { apc: 'dendriet', th: 'helper', b: 'bcel', tc: 'killer', geheugen: 'geheugen', plasma: 'plasma' };
const NAAM = { apc: 'dendritische cel', th: 'T-helpercel', tc: 'cytotoxische T-cel', b: 'B-cel', plasma: 'plasmacel', geheugen: 'geheugencellen' }, NR = { apc: 1, th: 2, tc: 3, b: 4, plasma: 5, geheugen: 6 };
let SCHEMA = null;
/** Welk blok staat op (px, py) in een canvas van W × H? */
export function raak(px, py, W, H) { if (!SCHEMA) return null; const s = Math.min(W / VLAK[0], H / VLAK[1]), x = (px - (W - VLAK[0] * s) / 2) / s, y = (py - (H - VLAK[1] * s) / 2) / s; return Object.keys(BLOK).find(k => x >= BLOK[k][0] && x <= BLOK[k][0] + TW && y >= BLOK[k][1] && y <= BLOK[k][1] + TH) || null; }
/** Pijlen tussen de blokken: van, naar, punten. */
const PIJL = [['apc', 'th', [[198, 66], [262, 66]]], ['th', 'tc', [[362, 140], [362, 154]]], ['th', 'b', [[264, 112], [198, 176]]], ['b', 'plasma', [[196, 262], [264, 318]]], ['b', 'geheugen', [[98, 280], [98, 296]]], ['tc', 'geheugen', [[264, 262], [196, 318]]]];
function route(g, S) {
  const a = M.keten(S.uit || ''), dichtbij = !S.vraag && !S.nummers; if (!dichtbij) Object.keys(a).forEach(k => { a[k] = true; }); SCHEMA = S.tik ? BLOK : null;
  g.kader(...VLAK, () => {
    const K = g.K, c = g.ctx; PIJL.forEach(([p, q, L]) => { c.globalAlpha = a[p] && a[q] ? 1 : .22; g.pijl(...L[0], ...L[1], K.vak, 4); c.globalAlpha = 1; });
    Object.entries(BLOK).forEach(([k, [x, y]], i) => {
      const uit = S.uit === k; c.globalAlpha = a[k] ? 1 : .35; g.vak(x, y, TW, TH, 12, uit ? '#fbe5e4' : '#fff', uit ? K.rood : K.vak, 2.5);
      if (dichtbij) { venster(g, CELPROCES[k], x + 5, y + 5, TW - 10, 90, { oy: k === 'plasma' ? 0 : 52, fase: 3 + i * 1.7 }); g.tekst(NAAM[k], x + TW / 2, y + 114, { uitlijn: 'center', grootte: 15 }); if (S.tik) loep(g, x + TW - 18, y + 20); }
      else { cel(g, x + TW / 2, y + 60, 34, KL[k], { uit: k === 'apc' ? .22 : 0 }); g.bol(x + TW / 2, y + 60, 15, '#fff', K.ink, 2); g.tekst(String(NR[k]), x + TW / 2, y + 66, { uitlijn: 'center', grootte: 17 }); }
      c.globalAlpha = 1; if (uit) { const X = x + TW / 2, Y = y + 48; g.lijn([[X - 28, Y - 28], [X + 28, Y + 28]], K.rood, 6); g.lijn([[X + 28, Y - 28], [X - 28, Y + 28]], K.rood, 6); }
    });
    if (S.uit && dichtbij) g.tekst(!a.tc && !a.b ? 'beide takken vallen weg' : !a.tc ? 'besmette cellen blijven leven' : 'geen antistoffen', 230, 12, { uitlijn: 'center', grootte: 14, kleur: K.rood });
  });
}

/* ---------- antistoffen ---------- */
const BRUG = [[0, 1], [0, 2], [2, 1], [1, 3], [2, 3], [4, 0], [4, 2], [2, 5], [5, 3]];
function antistoffen(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, past = S.past !== false, f = S.stil ? 0 : glad(op(g, .6, 3)), virusjes = S.op === 'virus', P = [[150, 120], [250, 105], [205, 190], [310, 180], [120, 215], [270, 250]];
    const plekje = ([x, y], d) => [g.meng(210, x, d), g.meng(180, y, d)];
    P.forEach(([x, y], i) => { const d = past ? 1 - f * .28 : 1, X = g.meng(210, x, d) + (past ? 0 : Math.sin(g.t + i) * 9), Y = g.meng(180, y, d) + (past ? 0 : Math.cos(g.t * 1.1 + i) * 9); virusjes ? virus(g, X, Y, 13) : bacterie(g, X, Y, i * 1.1, 1.25); });
    for (let i = 0; i < 9; i++) { const a = i * .7, R = past ? g.meng(150, 46 + (i % 3) * 20, f) : 118 + Math.sin(g.t * .8 + i) * 24, X = 210 + Math.cos(a) * R * 1.15, Y = 180 + Math.sin(a) * R * .85;
      if (past) { // Elke antistof houdt met zijn twee armen twee buren vast.
        const [p, q] = BRUG[i].map(k => plekje(P[k], 1 - f * .28)), h = Math.atan2(q[1] - p[1], q[0] - p[0]), X0 = 210 + Math.cos(a) * 165, Y0 = 180 + Math.sin(a) * 125, L = Math.hypot(q[0] - p[0], q[1] - p[1]), b = g.meng(13, L / 2 - 15, f), hoek = h + (1 - f) * (a + 1), c = g.ctx;
        c.save(); c.translate(g.meng(X0, (p[0] + q[0]) / 2, f), g.meng(Y0, (p[1] + q[1]) / 2, f)); c.rotate(hoek); g.lijn([[-b, 0], [0, 11], [b, 0]], '#1d6b9e', 6); g.lijn([[0, 11], [0, 27]], '#1d6b9e', 6); c.restore(); continue; }
      antistof(g, X, Y, a - Math.PI / 2 + (past ? f : g.t * .5), 1.25, past ? '#1d6b9e' : '#9a6a1a'); }
    if (past && f === 1 && !S.vraag) { const h = glad(op(g, 3.4, 5.4)); cel(g, g.meng(520, 372, h), 176, 74, KL.macro, { uit: .16 }); g.tekst('macrofaag', g.meng(520, 384, h), 268, { uitlijn: 'center', grootte: 14 }); }
    if (!S.vraag) g.tekst(!past ? 'De antistof past niet op dit antigeen. Er gebeurt niets.' : virusjes ? 'Bedekt met antistoffen kan een virus geen cel meer binnen.' : 'Eén antistof bindt twee antigenen. De bacteriën klonteren.', 230, 322, { uitlijn: 'center', grootte: 15, kleur: K.vak, max: 440 });
  });
}

/* ---------- hoeveelheid antistoffen ---------- */
function titer(g, S) {
  const r = M.respons(S), b = { x: 50, y: 28, w: g.W - 64, h: g.H - 128 }, { X, Y } = g.assen(b, { xmin: 0, xmax: 32, ymin: 0, ymax: 5, xt: [0, 10, 20, 30], yt: [], xl: 'tijd (weken)', yl: 'antistoffen in het bloed' }), n = S.vraag ? 199 : S.stil ? r.length - 1 : Math.min(r.length - 1, Math.floor(g.t * 45));
  [0, 1, 2, 3, 4].forEach(v => { g.lijn([[b.x, Y(v)], [b.x + b.w, Y(v)]], '#e6ebf3', 1); g.tekst(v ? `10${'⁰¹²³⁴'[v]}` : '1', b.x - 6, Y(v) + 4, { uitlijn: 'right', grootte: 12, kleur: g.K.soft }); });
  g.lijn([[X(M.TWEEDE), b.y], [X(M.TWEEDE), b.y + b.h]], g.K.rood, 1.5, [5, 4]); g.tekst('besmetting', X(M.TWEEDE) - 5, b.y + 14, { uitlijn: 'right', grootte: 12, kleur: g.K.rood });
  const d = r.slice(0, n + 1); g.lijn(d.map(p => [X(p.t), Y(p.oud)]), g.K.blauw, 3.4); if (S.ander || S.voor === 'niets' || S.voor === 'antiserum') g.lijn(d.filter(p => p.t >= M.TWEEDE).map(p => [X(p.t), Y(p.nieuw)]), g.K.oranje, 3.4, [9, 5]);
  const yb = g.H - 14, h = 34; g.tekst('ziek', b.x - 6, yb - 8, { uitlijn: 'right', grootte: 12, kleur: g.K.rood }); g.ctx.beginPath(); g.ctx.moveTo(X(0), yb); d.forEach(p => g.ctx.lineTo(X(p.t), yb - p.ziek * h)); g.ctx.lineTo(X(d.at(-1).t), yb); g.ctx.closePath(); g.ctx.fillStyle = '#f3b9b4'; g.ctx.fill(); g.lijn([[b.x, yb], [b.x + b.w, yb]], g.K.ink, 1.2);
}

/* ---------- resistentie ---------- */
function resistent(g, S) {
  const q = M.resistentie({ antibioticum: S.antibioticum !== false, start: S.start ?? .02 }), i = S.vraag ? 0 : S.stil ? 12 : Math.min(12, Math.floor(g.t * 1.3)), K = g.K;
  g.kader(460, 370, () => {
    g.vak(14, 30, 212, 212, 106, '#fdf8e8', K.ink, 2.5); let k = 0; const N = 90, rood = Math.round(q[i] * N); for (let j = 0; j < N; j++) { const r = 94 * Math.sqrt((j + .5) / N), a = j * 2.39996; bacterie(g, 120 + r * Math.cos(a), 136 + r * Math.sin(a), j, .52, (j * 37) % N < rood ? '#c0392b' : '#8bbf4a'); k++; }
    g.tekst(`generatie ${i}`, 120, 264, { uitlijn: 'center', grootte: 15 }); bacterie(g, 34, 292, 0, .7, '#8bbf4a'); g.tekst('gevoelig', 52, 297, { grootte: 14 }); bacterie(g, 34, 318, 0, .7, '#c0392b'); g.tekst('resistent', 52, 323, { grootte: 14 });
    const { X, Y } = g.assen({ x: 286, y: 46, w: 160, h: 196 }, { xmin: 0, xmax: 12, ymin: 0, ymax: 100, xt: [0, 4, 8, 12], yt: [0, 50, 100], xl: 'generatie', yl: 'resistent (%)' }); if (S.vraag) return; g.lijn(q.slice(0, i + 1).map((p, j) => [X(j), Y(p * 100)]), K.rood, 3.4); g.bol(X(i), Y(q[i] * 100), 5, K.rood);
    g.tekst(`${Math.round(q[i] * 100)}%`, 440, 300, { uitlijn: 'right', grootte: 26, kleur: K.rood }); g.tekst(S.antibioticum === false ? 'zonder antibioticum' : 'met antibioticum', 440, 324, { uitlijn: 'right', grootte: 14 });
  });
}

export const SCENES = { barriere, aangeboren, mhc, route, antistoffen, titer, resistent, allergie, proces: los, ebv };
