/* Bloedsomlooplab (onderbouw) – bewegende beelden op canvas: stelsels, haarvaten, stolling, hemoglobine en gaswisseling.
   De cellen, bloedplaatjes en draden komen uit het bovenbouwlab Haarvaten; de uitleg is eenvoudiger.
   Schematisch en niet op schaal. bloedsomloop-tekeningen.js roept window.BLOEDBEELD.teken(naam, canvas, t, opt) aan. */
import { klem, F, ran, meng, INK, TAU, ovaal, vlak, zweef, doorzicht, rond, maat, pad } from '../tekenhulp.js';
import { rode, plaatje, FIB, WAND } from '../haarvaten/processen.js';

const RIJK = '#c0262d', ARM = '#1d56b3', CRIJK = '#dd3b33', CARM = '#8c2436', O2 = '#2a8fd6', CO2 = '#5d6673', VOED = '#f0b41e', AFVAL = '#8a5a2b', SOFT = '#4f5a6e';
export const MAAT = { stelsels: [460, 640], netwerk: [460, 436], stolling: [460, 372], hemo: [460, 420], gaswisseling: [460, 520] };

/* ---------- tekengereedschap (zelfde vorm als in ../labschil.js) ---------- */
function gereedschap(ctx) {
  const g = { ctx, W: 460, H: 330, K: { ink: INK, soft: SOFT } };
  g.tekst = (t, x, y, o = {}) => {
    const { kleur = INK, grootte = 15, uitlijn = 'left', vet = true, achter = false } = o; ctx.font = `${vet ? 700 : 400} ${grootte}px "Atkinson Hyperlegible", system-ui, sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const w = ctx.measureText(t).width; let xx = uitlijn === 'center' ? x - w / 2 : uitlijn === 'right' ? x - w : x; xx = Math.max(3, Math.min(g.W - w - 3, xx));
    if (achter) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(xx - 3, y - grootte + 1, w + 6, grootte + 5); } ctx.fillStyle = kleur; ctx.fillText(t, xx, y);
  };
  g.bol = (x, y, r, vul, rand = INK, dik = 1.3) => { ctx.beginPath(); ctx.arc(x, y, Math.max(.5, r), 0, TAU); ctx.fillStyle = vul; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.stroke(); } };
  g.lijn = (p, kleur, dik = 2, stippel = [], cap = 'round') => { if (p.length < 2) return; ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = kleur; ctx.lineWidth = dik; ctx.lineJoin = 'round'; ctx.lineCap = cap; ctx.setLineDash(stippel); ctx.stroke(); ctx.setLineDash([]); };
  g.vak = (x, y, w, h, r, vul, rand = INK, dik = 1.4) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (vul) { ctx.fillStyle = vul; ctx.fill(); } if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.stroke(); } };
  g.pijl = (x1, y1, x2, y2, kleur = INK, dik = 3) => { const l = Math.hypot(x2 - x1, y2 - y1); if (l < 4) return; const u = (x2 - x1) / l, v = (y2 - y1) / l, k = Math.min(12, l * .5); g.lijn([[x1, y1], [x2 - u * k * .8, y2 - v * k * .8]], kleur, dik); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - u * k - v * k * .55, y2 - v * k + u * k * .55); ctx.lineTo(x2 - u * k + v * k * .55, y2 - v * k - u * k * .55); ctx.closePath(); ctx.fillStyle = kleur; ctx.fill(); };
  return g;
}
/* zuurstof: twee blauwe bolletjes; koolstofdioxide: drie grijze op een rij */
const zuurstof = (g, x, y, r = 5) => { g.bol(x - r * .6, y, r, O2, '#fff', 1.2); g.bol(x + r * .6, y, r, O2, '#fff', 1.2); };
const kooldioxide = (g, x, y, r = 4.4) => { g.bol(x - r * 1.2, y, r * .85, '#8d96a3', '#fff', 1.1); g.bol(x + r * 1.2, y, r * .85, '#8d96a3', '#fff', 1.1); g.bol(x, y, r, CO2, '#fff', 1.1); };
const voeding = (g, x, y, r = 5) => g.bol(x, y, r, VOED, INK, 1.1), afval = (g, x, y, r = 4.4) => g.vak(x - r, y - r, r * 2, r * 2, 1.5, AFVAL, INK, 1.1);
const inuit = u => Math.min(1, u * 6, (1 - u) * 6);
const mengkleur = (a, b, f) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(meng(v, q[i], klem(f))).toString(16).padStart(2, '0')).join(''); };
/* wand van een haarvat: platte cellen naast elkaar */
const wandcellen = (g, y, h = 14, w = 66, x0 = -20) => { for (let x = x0; x < 480; x += w + 3) { g.vak(x, y, w, h, 6, '#f0b3a5', WAND, 1.5); ovaal(g, x + w / 2, y + h / 2, 10, h * .27, '#a77fbf', INK, .9); } };

/* ---------- beelden uit de eigen beeldbank ---------- */
const IMG = {}, herteken = new Set();
for (const [k, f] of Object.entries({ longen: 'beelden/stelsel-longen.webp', darm: 'beelden/stelsel-darm.webp', hart: 'beelden/stelsel-hart.webp', nieren: '../organen/nieren.webp', spier: '../organen/spier.webp' })) { const i = IMG[k] = new Image(); i.onload = () => herteken.forEach(f2 => f2()); i.src = new URL(f, import.meta.url).href; }
const beeld = (g, k, x, y, w, h) => { const i = IMG[k]; if (!i.naturalWidth) return; const s = Math.min(w / i.naturalWidth, h / i.naturalHeight), W = i.naturalWidth * s, H = i.naturalHeight * s; g.ctx.drawImage(i, x - W / 2, y - H / 2, W, H); };

/* ================= 1. stelsels werken samen ================= */
const RIJ = [['darm', 'dunne darm', 'verteringsstelsel', 262], ['spier', 'spieren', 'spierstelsel', 364], ['nieren', 'nieren', 'maken urine', 466]], XV = 30, XA = 430, PL = 82, PR = 378;
const boog = P => maat(P), lengte = P => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
const KLEIN = [[214, 170], [214, 150], [62, 150], [62, 92], [PL, 92], [PR, 92], [398, 92], [398, 150], [246, 150], [246, 170]];
const GROOT = RIJ.map(r => { const y = r[3] + 80; return [[262, 196], [XA, 196], [XA, y], [PR, y], [PL, y], [XV, y], [XV, 196], [198, 196]]; });
function buis(g, P, kl, w = 15) { g.lijn(P, INK, w + 3, [], 'butt'); g.lijn(P, kl, w, [], 'butt'); }
/** Haarvaten in een orgaan: drie dunne vaatjes tussen x=PL en x=PR op hoogte y. van/naar = kleur links en rechts. */
function net(g, y, links, rechts) { const G = g.ctx.createLinearGradient(PL + 30, 0, PR - 30, 0); G.addColorStop(0, links); G.addColorStop(1, rechts); [-9, 0, 9].forEach(d => { const P = [[PL, y], [PL + 20, y + d], [PR - 20, y + d], [PR, y]]; g.lijn(P, INK, 8); }); [-9, 0, 9].forEach(d => g.lijn([[PL, y], [PL + 20, y + d], [PR - 20, y + d], [PR, y]], G, 5.4)); }
const spreid = (p, y, i) => p[0] > PL + 4 && p[0] < PR - 4 && Math.abs(p[1] - y) < 2 ? [p[0], y + [-9, 0, 9][i % 3] * klem(Math.min(p[0] - PL, PR - p[0]) / 20)] : p;
function stelsels(g, t) {
  vlak(g, '#fbfcfe', 0, 0, 460, 640);
  // vaten: links zuurstofarm (blauw), rechts zuurstofrijk (rood), net als in het grote schema
  const w = '#f7d9d5', b = '#d6e2f6'; buis(g, [[214, 170], [214, 150], [62, 150], [62, 92], [PL, 92]], b); buis(g, [[PR, 92], [398, 92], [398, 150], [246, 150], [246, 170]], w);
  RIJ.forEach(r => { const y = r[3] + 80; buis(g, [[XA, y], [PR, y]], w); buis(g, [[PL, y], [XV, y]], b); }); const yl = RIJ[2][3] + 80; buis(g, [[262, 196], [XA, 196], [XA, yl], [PR, yl]], w); buis(g, [[PL, yl], [XV, yl], [XV, 196], [198, 196]], b); RIJ.forEach(r => { const y = r[3] + 80; g.lijn([[XA + 5, y], [PR, y]], w, 15, [], 'butt'); g.lijn([[PL, y], [XV - 5, y]], b, 15, [], 'butt'); });
  const paneel = (y, h) => g.vak(PL, y, PR - PL, h, 12, '#fff', '#c9d4e5', 2); paneel(6, 108); RIJ.forEach(r => paneel(r[3], 98)); net(g, 92, ARM, RIJK); RIJ.forEach(r => net(g, r[3] + 80, ARM, RIJK));
  g.tekst('longen', PL + 12, 30); g.tekst('ademhalings-', PL + 12, 48, { grootte: 13, vet: false, kleur: SOFT }); g.tekst('stelsel', PL + 12, 64, { grootte: 13, vet: false, kleur: SOFT }); beeld(g, 'longen', 262, 44, 110, 70);
  RIJ.forEach(([k, n, s, y]) => { g.tekst(n, PL + 12, y + 24); g.tekst(s, PL + 12, y + 42, { grootte: 13, vet: false, kleur: SOFT }); beeld(g, k, 282, y + 34, 120, 58); });
  // bloedcellen: rood met zuurstof, donker zonder
  const loop = (P, y, tempo, stap, d0 = 0) => { const L = lengte(P), f = maat(P), n = Math.round(L / stap); for (let i = 0; i < n; i++) { const p = spreid(f((t * tempo + i * L / n + d0) % L / L), y, i), in1 = Math.abs(p[1] - y) < 12, rijk = p[0] > 230; if (p[1] > 172 && p[1] < 200 && p[0] > 196 && p[0] < 264) continue; rode(g, p[0], p[1], in1 && p[0] > PL && p[0] < PR ? .3 : .4, 0, rijk ? CRIJK : CARM); } };
  loop(KLEIN, 92, 42, 46); GROOT.forEach((P, i) => loop(P, RIJ[i][3] + 80, 42, 78, i * 26));
  // stoffen in het plasma, gaan met het bloed mee
  const mee = (P, teken, aan, d0) => { const L = lengte(P), f = maat(P), n = Math.round(L / 104); for (let i = 0; i < n; i++) { const p = f((t * 42 + i * L / n + d0) % L / L); if (aan(p)) teken(g, p[0] + 1, p[1] + (i % 2 ? 4 : -4), 3.2); } }; const M = 230;
  mee(GROOT[0], voeding, p => p[0] < M, 30); mee(GROOT[1], voeding, p => p[0] > M, 30); mee(GROOT[1], afval, p => p[0] < M, 60); mee(GROOT[2], afval, p => p[0] > M, 60);
  // uitwisseling in de organen
  const gaat = (y, omlaag, teken, n, x0, breed, tempo = .28, fase = 0) => { for (let i = 0; i < n; i++) { const u = (t * tempo + i / n + fase) % 1, x = x0 + (i * 37 % breed); doorzicht(g, inuit(u), () => teken(g, x + Math.sin(u * 5 + i) * 2, omlaag ? meng(y - 40, y - 2, u) : meng(y - 2, y - 40, u))); } };
  gaat(92, true, (q, x, y) => zuurstof(q, x, y, 4), 4, 222, 80); gaat(92, false, (q, x, y) => kooldioxide(q, x, y, 3.6), 3, 226, 80, .28, .1);
  gaat(RIJ[0][3] + 80, true, voeding, 5, 232, 96); gaat(RIJ[1][3] + 80, false, (q, x, y) => zuurstof(q, x, y, 4), 3, 280, 60); gaat(RIJ[1][3] + 80, false, voeding, 2, 262, 90, .28, .2); gaat(RIJ[1][3] + 80, true, (q, x, y) => kooldioxide(q, x, y, 3.6), 3, 216, 60, .28, .1); gaat(RIJ[1][3] + 80, true, afval, 2, 226, 50, .28, .3); gaat(RIJ[2][3] + 80, false, afval, 5, 232, 96);
  // hart
  const slag = 1 + .05 * Math.max(0, Math.sin(t * 5)) ** 4; beeld(g, 'hart', 230, 194, 74 * slag, 104 * slag); g.tekst('hart', 292, 238); g.tekst('pompt', 292, 254, { grootte: 13, vet: false, kleur: SOFT });
  // legenda
  [[0, zuurstof, 'zuurstof'], [1, kooldioxide, 'koolstofdioxide'], [2, voeding, 'voedingsstoffen'], [3, afval, 'afvalstoffen']].forEach(([i, f, n]) => { const x = i % 2 ? 236 : 34, y = 592 + Math.floor(i / 2) * 26; f(g, x, y - 5, 5); g.tekst(n, x + 18, y, { grootte: 15, vet: false }); });
}

/* ================= 2. van slagader naar haarvaten naar ader ================= */
export const SNEL = { groot: 120, klein: 62, haar: 15 };
const CAP = Array.from({ length: 12 }, (_, i) => 46 + i * 26), TAKJE = [0, 1, 2].map(k => (CAP[k * 4] + CAP[k * 4 + 3]) / 2), MID = (CAP[0] + CAP[11]) / 2;
const WEG = CAP.map((y, i) => { const a = TAKJE[Math.floor(i / 4)], S = P => rond(P); return { d: [[-14, MID], [52, MID]], t1: S([[52, MID], [78, meng(MID, a, .5)], [104, a], [118, a]]), c: S([[118, a], [136, meng(a, y, .75)], [152, y], [308, y], [324, meng(a, y, .75)], [342, a]]), t2: S([[342, a], [356, a], [382, meng(MID, a, .5)], [408, MID]]), e: [[408, MID], [474, MID]] }; });
const kleurx = x => mengkleur('#f6cdc7', '#cfdcf4', (x - 170) / 120);
function netwerk(g, t) {
  vlak(g, '#fdf6ec', 0, 0, 460, 436); const G = g.ctx.createLinearGradient(150, 0, 310, 0); G.addColorStop(0, '#f8d5d0'); G.addColorStop(1, '#cfdcf4');
  // eerst alle randen, dan alle holtes: zo lopen de vaten zonder naden in elkaar over
  const lagen = [[INK, 4.6], [null, 0]]; lagen.forEach(([kl, r]) => { WEG.forEach((w, i) => { g.lijn(w.c, kl || G, 11 + r, [], 'butt'); if (i % 4 === 0) { g.lijn(w.t1, kl || '#f8d5d0', 25 + r, [], 'butt'); g.lijn(w.t2, kl || '#cfdcf4', 25 + r, [], 'butt'); } }); g.lijn([[-20, MID], [60, MID]], kl || '#f8d5d0', 62 + r, [], 'butt'); g.lijn([[400, MID], [480, MID]], kl || '#cfdcf4', 62 + r, [], 'butt'); });
  // bloedcellen: in de slagader snel, in de haarvaten langzaam en achter elkaar
  const T = [lengte(WEG[0].d) / SNEL.groot, 90 / SNEL.klein, 240 / SNEL.haar, 90 / SNEL.klein, lengte(WEG[0].e) / SNEL.groot], tot = T.reduce((a, b) => a + b), N = 84;
  for (let i = 0; i < N; i++) { const s = (t + i / N * tot) % tot, j = (i * 5) % 12, w = WEG[j], yy = (ran(i) - .5) * 40; let r = s, k = 0; while (k < 4 && r > T[k]) { r -= T[k]; k++; } const u = r / T[k], P = [w.d, w.t1, w.c, w.t2, w.e][k], [x, y] = maat(P)(u), los = k === 0 ? 1 : k === 1 ? 1 - u : k === 3 ? u : k === 4 ? 1 : 0, sm = k === 2 ? 0 : (k === 1 || k === 3 ? (ran(i, 4) - .5) * 12 * Math.sin(u * Math.PI) : 0); rode(g, x, y + yy * los + sm, k === 2 ? .37 : .46, 0, x < 230 ? CRIJK : CARM); }
  // uitwisseling tussen de haarvaten
  for (let i = 0; i < 16; i++) { const u = (t * .3 + ran(i)) % 1, j = i % 11, x = 176 + (i * 41) % 112; doorzicht(g, inuit(u), () => i % 2 ? zuurstof(g, x, meng(CAP[j] + 2, CAP[j] + 14, u), 2.9) : kooldioxide(g, x, meng(CAP[j] + 14, CAP[j] + 2, u), 2.7)); }
  g.tekst('slagader', 6, 24); g.lijn([[26, 32], [26, MID - 20]], INK, 1.3); g.tekst('haarvaten', 230, 24, { uitlijn: 'center' }); g.tekst('ader', 454, 24, { uitlijn: 'right' }); g.lijn([[438, 32], [438, MID - 20]], INK, 1.3);
  g.lijn([[14, 372], [446, 372]], '#c9d4e5', 1.5); g.tekst('snel', 48, 394, { uitlijn: 'center' }); g.pijl(8, 410, 92, 410, RIJK, 5); g.tekst('langzaam', 230, 394, { uitlijn: 'center' }); g.pijl(217, 410, 243, 410, '#6b4fa0', 5); g.tekst('weer sneller', 406, 394, { uitlijn: 'center' }); g.pijl(368, 410, 446, 410, ARM, 5);
}

/* ================= 3. een wondje gaat dicht ================= */
export const STOLTIJD = 4.5;
const HY = 66, VY = 236, VB = 330; // huid, bovenwand en onderwand van het bloedvat
const rand = (y, s, d) => 230 + s * (meng(58, 34, (y - HY) / (VY - HY)) + Math.sin(y * .22 + s) * 2.5) * (1 - d * .22);
export const doelen = Array.from({ length: 30 }, (_, i) => { if (i < 10) { const s = i % 2 ? 1 : -1, y = VY - 8 - Math.floor(i / 2) * 24; return [rand(y, s, 0) - s * 9, y]; } const k = i - 10, r = Math.floor(k / 5), y = VY - 4 - r * 17; return [230 + (k % 5 - 2) * 14 + (r % 2 ? 6 : -4), y]; });
const NET = [[[172, 92], [226, 118], [292, 90]], [[178, 128], [236, 100], [286, 134]], [[186, 158], [228, 176], [276, 150]], [[190, 200], [232, 162], [272, 206]], [[196, 84], [214, 150], [206, 214]], [[262, 82], [246, 150], [258, 216]], [[180, 104], [234, 146], [276, 184]], [[284, 104], [226, 148], [188, 186]]];
function stolling(g, t, o) {
  const eind = o.stap != null, s = eind ? o.stap : Math.min(3, Math.floor(t / STOLTIJD)), u = eind || t >= STOLTIJD * 4 ? 1 : t / STOLTIJD % 1, T = s + u, c = g.ctx;
  const lek = T < 1 ? F(T, .05, .5) : T < 2 ? meng(1, .6, T - 1) : meng(.6, 0, F(T, 2, 2.8)), dicht = F(T, 3.2, 4), korst = F(T, 3.3, 3.95);
  vlak(g, '#eaf4fb', 0, 0, 460, HY);
  // huid in lagen
  vlak(g, '#f3cdb4', 0, HY, 460, 46); vlak(g, '#efb8a4', 0, HY + 46, 460, VY - HY - 46); vlak(g, '#f7dfd2', 0, VB, 460, 60);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) ovaal(g, i * 30 + (r % 2) * 15 - 8, HY + 9 + r * 14, 14, 5.6, r === 0 ? '#ecc09f' : '#f7d8c4', '#c88f74', 1); for (let i = 0; i < 12; i++) g.lijn([[i * 42 - 10, HY + 66 + (i * 31) % 80], [i * 42 + 16, HY + 60 + (i * 31) % 80]], '#dd9c86', 3);
  // bloedvat
  vlak(g, '#fde4dc', 0, VY, 460, VB - VY); wandcellen(g, VB - 2, 15); wandcellen(g, VY - 12, 15);
  // de wond: open tot in het bloedvat
  const L = [], R = []; for (let y = HY - 1; y <= VY + 5; y += 6) { L.push([rand(y, -1, dicht), y]); R.push([rand(y, 1, dicht), y]); } const V = [...L, ...R.slice().reverse()], vorm = () => { c.beginPath(); V.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  vorm(); c.fillStyle = '#fff8f4'; c.fill(); c.save(); vorm(); c.clip(); const vol = T < 1 ? F(T, 0, .45) : 1; vlak(g, '#f3b0a4', 100, meng(VY + 6, HY - 2, vol), 260, 300); c.restore(); g.lijn(L, '#a5362c', 3); g.lijn(R, '#a5362c', 3);
  // bloed op de huid
  if (lek > .02 || T > 1) { const b = F(T, .35, 1) * (1 - F(T, 3.2, 3.8)); if (b > .02) { c.beginPath(); c.ellipse(230, HY, 96 * b, 15 * b, 0, Math.PI, TAU); c.fillStyle = '#c9302c'; c.fill(); c.strokeStyle = '#8e2a24'; c.lineWidth = 1.5; c.stroke(); } }
  // stroming in het vat en door de wond
  for (let i = 0; i < 9; i++) { const f = ((eind ? 2 : t) * .13 + i / 9) % 1; rode(g, f * 540 - 40, 262 + (i * 29) % 50, .95, (ran(i) - .5) * .5); }
  c.save(); c.beginPath(); c.rect(0, 20, 460, VY + 30); c.clip(); for (let i = 0; i < 9; i++) { const f = ((eind ? 0 : t) * .34 + i / 9) % 1, top = HY - 4; if (ran(i, 7) < lek) doorzicht(g, Math.min(1, f * 5, (1 - f) * 5), () => rode(g, 230 + (ran(i) - .5) * 52 + Math.sin(i * 3) * f * 26, meng(VY + 26, top, f), .8, 1.2 + i * .2)); } c.restore();
  // eiwitdraden met gevangen rode bloedcellen (stap 4)
  const NX = ([x, y]) => [230 + (x - 230) * (1 - dicht * .22), y]; if (T > 3) [[212, 112], [246, 132], [220, 160], [250, 100], [236, 186]].forEach(([x, y], i) => doorzicht(g, F(T, 3.05 + i * .06, 3.3 + i * .06), () => rode(g, ...NX([x, y]), .85, i)));
  // bloedplaatjes: rond in het vat, met uitlopers als ze vastplakken
  doelen.forEach((d, i) => { const st = i < 10 ? 1 + i * .06 : 2 + (i - 10) * .03, f = F(T, st, st + .38), a = F(T, st + .3, st + .5), z = zweef(eind ? 0 : t, i, 4), x0 = (ran(i, 2) * 500 + (eind ? 0 : t) * 34) % 500 - 20, y0 = 256 + ran(i, 5) * 60; const p = NX(d), mond = [230 + (p[0] - 230) * .5, VY + 14]; /* eerst naar de opening in het vat, dan omhoog de wond in */ const q = f < .5 ? [meng(x0, mond[0], f * 2), meng(y0, mond[1], f * 2)] : [meng(mond[0], p[0], f * 2 - 1), meng(mond[1], p[1], f * 2 - 1)]; plaatje(g, q[0] + z[0] * (1 - f), q[1] + z[1] * (1 - f), 7.4, a, i); });
  for (let i = 0; i < 6; i++) plaatje(g, ((eind ? 0 : t) * 60 + i * 90) % 540 - 40, 252 + (i * 37) % 68, 6.6, 0, i);
  if (T > 3) NET.forEach((P, i) => { const f = klem((T - 3) * 3.2 - i * .16); if (f > .03) { const Q = Array.from({ length: 15 }, (_, k) => NX(pad(P, k / 14 * f))); g.lijn(Q, INK, 5); g.lijn(Q, FIB, 3); } });
  if (korst > .02) doorzicht(g, korst, () => { const B = 62; c.beginPath(); c.moveTo(230 - B, HY + 4); for (let i = 0; i <= 16; i++) c.lineTo(230 - B + i * B / 8, HY - 5 - Math.sin(i / 16 * Math.PI) * 13 - ran(i, 3) * 5); c.lineTo(230 + B, HY + 4); for (let i = 16; i >= 0; i--) c.lineTo(230 - B * .74 + i * B * .74 / 8, HY + 12 + Math.sin(i / 16 * Math.PI) * 12 + ran(i, 8) * 4); c.closePath(); c.fillStyle = '#7a2a1a'; c.fill(); c.strokeStyle = '#4a170d'; c.lineWidth = 2; c.stroke(); for (let i = 0; i < 7; i++) g.lijn([[182 + i * 16, HY + ran(i) * 8], [190 + i * 16, HY - 6 + ran(i, 2) * 10]], '#a34a33', 2.4); });
  g.tekst('huid', 10, HY + 32, { achter: true }); g.tekst('bloedvat', 10, 290, { achter: true });
  const wijs = (tx, x, y, x2, y2) => { g.lijn([[x < x2 ? x + 4 : x - 4, y - 5], [x2, y2]], INK, 1.4); g.bol(x2, y2, 2.6, INK, null); g.tekst(tx, x, y, { uitlijn: x < x2 ? 'right' : 'left', achter: true }); };
  if (s === 0) wijs('bloed', 334, 40, 258, 58); else if (s === 1) { if (T > 1.5) wijs('bloedplaatje', 312, 176, doelen[1][0], doelen[1][1]); } else if (s === 2) { if (T > 2.5) wijs('prop', 330, 206, 250, 226); } else { wijs('eiwitdraden', 318, 160, 268, 148); wijs('korstje', 330, 40, 272, 60); }
}

/* ================= 4. zuurstof en hemoglobine ================= */
function hb(g, x, y, n, t, r = 22) { // één hemoglobine: vier delen, elk met plaats voor één zuurstof
  const kl = mengkleur(CARM, '#e2463c', n / 4); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => { ovaal(g, x + a * r * .82, y + b * r * .72, r, r * .86, kl, INK, 1.6, a * b * .4); }); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => { const X = x + a * r * .9, Y = y + b * r * .8, f = klem(n - i); g.vak(X - 9, Y - 6.5, 18, 13, 6, 'rgba(255,255,255,.75)', INK, 1); if (f > .02) doorzicht(g, Math.min(1, f * 4), () => zuurstof(g, meng(X + a * 44, X, F(f, 0, 1)), meng(Y + b * 30, Y, F(f, 0, 1)), 4.6)); });
}
function hemo(g, t) {
  vlak(g, '#fbfcfe', 0, 0, 460, 420); const T = 150, B = 226, c = g.ctx;
  // longblaasje, met de open kant naar de luchtweg
  g.vak(12, -30, 200, 164, 70, '#e4f1fb', '#7aa3c8', 9); g.vak(12, -30, 200, 164, 70, null, '#f3c3b8', 5); g.tekst('longblaasje', 112, 24, { uitlijn: 'center' });
  for (let i = 0; i < 4; i++) { const x = 258 + i * 50; g.vak(x, 38, 46, 94, 12, '#f7dcc6', '#b08a6a', 2); ovaal(g, x + 23, 68, 11, 9, '#a77fbf', INK, 1); } g.tekst('cellen in je lichaam', 355, 26, { uitlijn: 'center' });
  const G = c.createLinearGradient(60, 0, 400, 0); G.addColorStop(0, '#d6e2f6'); G.addColorStop(.35, '#f9d6d0'); G.addColorStop(.6, '#f9d6d0'); G.addColorStop(1, '#d6e2f6'); c.fillStyle = G; c.fillRect(0, T, 460, B - T); wandcellen(g, T - 12, 13); wandcellen(g, B, 13);
  for (let i = 0; i < 9; i++) { const z = zweef(t, i, 7); zuurstof(g, 44 + (i * 47) % 140 + z[0], 46 + (i * 29) % 62 + z[1], 4.8); }
  // rode bloedcellen: bij het longblaasje stapt zuurstof in, bij de cellen stapt hij uit
  const W = 560; for (let i = 0; i < 4; i++) { const x = (t * 26 + i * W / 4) % W - 50; let vast = 0; const doos = []; for (let k = 0; k < 4; k++) { const XI = 74 + k * 26, XU = 278 + k * 40, a = klem((x - XI) / 24), b = klem((x - XU) / 26), dx = [-17, 17, -17, 17][k], dy = [-7, -7, 8, 8][k], X = x + dx, Y = 188 + dy; if (a <= 0 || b >= 1) continue; if (a >= 1 && b <= 0) vast++; doos.push([b > 0 ? meng(X, XU + 6, F(b, 0, 1)) : meng(XI, X, F(a, 0, 1)), b > 0 ? meng(Y, 104, F(b, 0, 1)) : meng(112, Y, F(a, 0, 1)), b > 0 ? 1 - F(b, .75, 1) : 1]); } rode(g, x, 188, 2.05, 0, mengkleur(CARM, CRIJK, vast / 3)); doos.forEach(([X, Y, a]) => doorzicht(g, a, () => zuurstof(g, X, Y, 4.8))); }
  g.pijl(176, 256, 284, 256); g.tekst('haarvat', 168, 262, { uitlijn: 'right' });
  // hemoglobine van dichtbij
  const n = (t * .55) % 6, laad = klem(n / 4.4) * 4; [[112, 'in je longen', laad, 'zuurstof gaat vastzitten'], [348, 'bij je cellen', 4 - laad, 'zuurstof laat los']].forEach(([x, k, v, z]) => { g.vak(x - 104, 276, 208, 136, 12, '#fff', '#c9d4e5', 2); g.tekst(k, x, 296, { uitlijn: 'center' }); hb(g, x, 346, v, t); g.tekst(z, x, 402, { uitlijn: 'center', grootte: 14, vet: false }); });
  g.tekst('hemo-', 230, 340, { uitlijn: 'center', grootte: 13, achter: true }); g.tekst('globine', 230, 356, { uitlijn: 'center', grootte: 13, achter: true });
}

/* ================= 5. gaswisseling ================= */
function gaswisseling(g, t) {
  const c = g.ctx; vlak(g, '#fbfcfe', 0, 0, 460, 520);
  const deel = (y0, titel, long) => {
    c.save(); c.beginPath(); c.roundRect(4, y0, 452, 236, 12); c.clip(); c.translate(0, y0); vlak(g, '#fde4dc', 0, 0, 460, 236);
    const bloed = long ? 132 : 40, onder = bloed + 72; // bovenkant en onderkant van het haarvat
    if (long) { vlak(g, '#e4f1fb', 0, 0, 460, 112); g.vak(-10, 108, 480, 9, 4, '#f3c3b8', '#b9675d', 1.4); for (let x = 40; x < 460; x += 130) ovaal(g, x, 112, 15, 4, '#a77fbf', INK, .9); } else { vlak(g, '#fbf3ea', 0, onder, 460, 130); vlak(g, '#fbfcfe', 0, 0, 460, bloed); for (let i = 0; i < 2; i++) { g.vak(i * 232 - 4, onder + 20, 228, 130, 18, '#eab0a0', '#a5564a', 2.4); for (let k = 0; k < 5; k++) g.lijn([[i * 232 + 6, onder + 44 + k * 13], [i * 232 + 214, onder + 44 + k * 13]], '#d98a78', 3, [9, 6]); ovaal(g, i * 232 + 112, onder + 36, 20, 7, '#a77fbf', INK, 1); } }
    const G = c.createLinearGradient(60, 0, 400, 0); G.addColorStop(0, long ? '#d6e2f6' : '#f9d0ca'); G.addColorStop(1, long ? '#f9d0ca' : '#d6e2f6'); c.fillStyle = G; c.fillRect(0, bloed, 460, onder - bloed); wandcellen(g, bloed - 11, 12); wandcellen(g, onder, 12);
    for (let i = 0; i < 5; i++) { const x = (t * 22 + i * 112) % 560 - 50; rode(g, x, bloed + 37, 1.75, 0, mengkleur(long ? CARM : CRIJK, long ? CRIJK : CARM, (x - 130) / 200)); }
    if (long) for (let i = 0; i < 7; i++) { const z = zweef(t, i, 8); zuurstof(g, 40 + (i * 67) % 400 + z[0], 52 + (i * 23) % 40 + z[1], 5.6); }
    const ver = long ? 60 : onder + 72, mid = bloed + 37; for (let i = 0; i < 6; i++) { const u = (t * .2 + i / 6) % 1, x = 70 + (i * 67) % 330 + u * 26; doorzicht(g, inuit(u), () => zuurstof(g, x, long ? meng(ver, mid, F(u, 0, 1)) : meng(mid, ver, F(u, 0, 1)), 5.6)); } for (let i = 0; i < 5; i++) { const u = (t * .2 + i / 5 + .1) % 1, x = 96 + (i * 83) % 320 + u * 20; doorzicht(g, inuit(u), () => kooldioxide(g, x, long ? meng(mid, ver - 20, F(u, 0, 1)) : meng(ver + 16, mid, F(u, 0, 1)), 5.2)); }
    c.restore(); g.vak(4, y0, 452, 236, 12, null, '#c9d4e5', 2); g.tekst(titel, 16, y0 + 24, { achter: true, grootte: 16 }); if (long) { g.tekst('lucht in een longblaasje', 446, y0 + 24, { uitlijn: 'right', achter: true, grootte: 14, vet: false }); g.tekst('haarvat', 16, y0 + 228, { achter: true, grootte: 14, vet: false }); } else { g.tekst('haarvat', 446, y0 + 24, { uitlijn: 'right', achter: true, grootte: 14, vet: false }); g.tekst('spiercellen', 16, y0 + 228, { achter: true, grootte: 14, vet: false }); }
    g.pijl(436, y0 + (long ? 40 : bloed + 86), 436, y0 + (long ? 104 : bloed + 150), O2, 5); g.pijl(414, y0 + (long ? 104 : bloed + 150), 414, y0 + (long ? 40 : bloed + 86), CO2, 5);
  };
  deel(4, 'In je longen', true); deel(248, 'In een spier', false); zuurstof(g, 60, 503, 6); g.tekst('zuurstof', 76, 508, { vet: false }); kooldioxide(g, 220, 503, 5.6); g.tekst('koolstofdioxide', 240, 508, { vet: false });
}

const SCENE = { stelsels, netwerk, stolling, hemo, gaswisseling }, laatst = new WeakMap(), levend = new Set();
function teken(naam, cv, t, opt = {}) {
  laatst.set(cv, [naam, t, opt]); if (!cv.__volgt) { cv.__volgt = true; levend.add(new WeakRef(cv)); new ResizeObserver(() => { const l = laatst.get(cv); if (l) teken(l[0], cv, l[1], l[2]); }).observe(cv); }
  const r = cv.getBoundingClientRect(); if (r.width < 10) return; const d = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'), [w, h] = MAAT[naam], s = Math.min(W / w, H / h), g = gereedschap(c); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(s, 0, 0, s, (W - w * s) / 2, (H - h * s) / 2); g.H = h; c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); SCENE[naam](g, t, opt); c.restore();
}
if (typeof window !== 'undefined') { window.BLOEDBEELD = { teken, MAAT }; (window.BLOEDWACHT || []).forEach(a => teken(...a)); }
const opnieuw = () => levend.forEach(w => { const cv = w.deref(); if (!cv?.isConnected) return levend.delete(w); const l = laatst.get(cv); teken(l[0], cv, l[1], l[2]); }); herteken.add(opnieuw); globalThis.document?.fonts?.ready.then(opnieuw);
export { teken, SCENE };
