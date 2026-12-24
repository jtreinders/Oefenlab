/* DNA kopiëren en lezen – wat gebeurt er echt? Bewegende beelden voor ../processen.js (vlak 460 × 330).
   Donkerblauw = oude streng, oranje = nieuwe streng, rood = RNA-primer. Schematisch, niet op schaal. */
import { klem, F, ran, meng, INK, TAU, ovaal, vlak, label, zweef, doorzicht, pad, rond, maat } from '../tekenhulp.js';
import { compl } from './model.js';

export const OUD = '#2b5fa8', NIEUW = '#e07b1a', RNA = '#c2352b', BASE = { A: '#3f9b57', T: '#d9534a', C: '#4a8fd6', G: '#e3b21c', U: '#b46ad0' };
const ZACHT = '#f6f8fc', SEQ = 'ATGCCGTATTAGCATCGGATTACGCTAGATCCGTTAGCAATCGGCTATGC';
const b = i => SEQ[((i % SEQ.length) + SEQ.length) % SEQ.length];
/** Base als tegel met letter. */
export const tegel = (g, x, y, l, s = 11, o = {}) => { g.vak(x - s, y - s, 2 * s, 2 * s, s * .35, BASE[l], INK, 1.2); g.tekst(l, x, y + s * .5, { uitlijn: 'center', grootte: Math.round(s * 1.35), kleur: l === 'G' ? INK : '#fff', ...o }); };
/** Enzym: rond blok met naam eronder of erin. */
const enzym = (g, x, y, a, h, kl, hoek = 0) => { ovaal(g, x, y, a, h, kl, INK, 1.8, hoek); doorzicht(g, .35, () => ovaal(g, x - a * .3, y - h * .35, a * .4, h * .3, '#fff', null)); };
/** Rij halve treden langs een (rechte) streng: kleur per base. dir = -1 omhoog, 1 omlaag. */
function treden(g, x0, x1, y, dir, anders, h = 13) { const c = g.ctx; c.lineWidth = 4.4; for (let x = Math.ceil(x0 / 9) * 9 + 4; x < x1 - 1; x += 9) { const l = b(Math.round((x - 4) / 9)), k = anders ? compl(l) : l; c.strokeStyle = BASE[k]; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + dir * h); c.stroke(); } }
const streng = (g, x0, x1, y, kl, d = 5) => { if (x1 - x0 > .5) g.lijn([[x0, y], [x1, y]], kl, d); };
const eind = (g, tx, x, y) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: 14, achter: true });
/** Dubbele helix van x0 tot x1. */
export function helix(g, x0, x1, y, A, per, fase = 0, k1 = OUD, k2 = '#6f9bd6', d = 5, trap = true) {
  const c = g.ctx, n = Math.max(2, Math.round((x1 - x0) / 4)), P = s => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, y + s * A * Math.sin((x - x0) / per * TAU + fase)]; }), a = P(1), e = P(-1);
  if (trap) { c.lineWidth = Math.max(1.4, d * .7); const st = per / 10; let i = 0; for (let x = x0 + st / 2; x < x1; x += st, i++) { const s = A * Math.sin((x - x0) / per * TAU + fase); if (Math.abs(s) < A * .14) continue; const l = b(i); c.strokeStyle = BASE[l]; c.beginPath(); c.moveTo(x, y + s); c.lineTo(x, y); c.stroke(); c.strokeStyle = BASE[compl(l)]; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s); c.stroke(); } }
  const voor = (x, s) => Math.cos((x - x0) / per * TAU + fase) * s > 0, stuk = (L, s, kl, v) => { let S = []; const af = () => { g.lijn(S, kl, d); S = []; }; L.forEach(p => { if (voor(p[0], s) === v) S.push(p); else if (S.length) { S.push(p); af(); } }); af(); };
  stuk(a, 1, k1, false); stuk(e, -1, k2, false); stuk(a, 1, k1, true); stuk(e, -1, k2, true);
}

/* ---------- 1. een nucleotide erbij ---------- */
function nucleotide(g, x, y, l, o = {}) { // links: P-suiker-base (kant 1) of gespiegeld (kant -1)
  const k = o.kant || 1, kl = o.kl || OUD; const sx = x + k * 30, bx = x + k * 78; g.lijn([[x, y - 14], [sx, y]], INK, 2.4); g.lijn([[sx, y], [bx, y]], INK, 2.4);
  for (let i = 0; i < (o.p ?? 1); i++) { const q = i ? k * -20 * i : 0; if (i) g.lijn([[x + q + k * 20, y - 14], [x + q, y - 14]], INK, 2.4); g.bol(x + q, y - 14, 10, '#f6d743', INK, 1.4); g.tekst('P', x + q, y - 9, { uitlijn: 'center', grootte: 14 }); }
  const c = g.ctx; c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; c.lineTo(sx + Math.cos(a) * 15, y + 3 + Math.sin(a) * 15); } c.closePath(); c.fillStyle = kl; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); tegel(g, bx, y, l, 13);
}
const NT = 'TACG', RY = i => 62 + i * 68;
function bouwen(g, t, o) {
  vlak(g, ZACHT); const X = 96, Y = 356, c = g.ctx;
  for (let i = 0; i < 4; i++) { if (i) g.lijn([[X + 30, RY(i - 1) + 18], [X, RY(i) - 14]], INK, 2.4); nucleotide(g, X, RY(i), NT[i]); }
  // nieuwe streng rechts loopt andersom: 5' onder, 3' boven; groeit naar boven
  const nw = compl(NT), zet = (i, a, px, py, p) => doorzicht(g, a, () => { c.save(); c.translate(px, py); c.translate(Y, RY(i)); c.rotate(Math.PI); c.translate(-Y, -RY(i)); nucleotideOm(g, Y, RY(i), nw[i], p); c.restore(); });
  const hb = (i, a) => doorzicht(g, a, () => { const n = 'AT'.includes(NT[i]) ? 2 : 3; for (let k = 0; k < n; k++) g.lijn([[X + 93, RY(i) + (k - (n - 1) / 2) * 7], [Y - 93, RY(i) + (k - (n - 1) / 2) * 7]], '#b3261e', 2, [4, 4]); });
  [3, 2].forEach(i => { zet(i, 1, 0, 0, 1); hb(i, 1); }); g.lijn([[Y - 30, RY(3) - 18], [Y, RY(2) + 14]], INK, 2.4);
  const v = F(t, 3.6, 5.8), los = F(t, 7.6, 9.2), vast = F(t, 7.8, 8.4), z = zweef(t, 1, 3 * (1 - v));
  // verkeerde base probeert het eerst
  const mis = F(t, 1.2, 2.4) * (1 - F(t, 2.8, 3.8)); if (mis > .01) { const q = meng(130, 34, mis); c.save(); c.translate(q, meng(-40, 0, mis)); doorzicht(g, Math.min(1, mis * 1.6), () => { c.save(); c.translate(Y, RY(1)); c.rotate(Math.PI); c.translate(-Y, -RY(1)); nucleotideOm(g, Y, RY(1), 'C', 3); c.restore(); }); c.restore(); if (mis > .9 && !o.mini) g.tekst('✗ past niet', 300, RY(1) - 28, { uitlijn: 'center', grootte: 15, kleur: '#b3261e', achter: true }); }
  if (v > .01) { zet(1, v * 1.4, (1 - v) * 110 + z[0], (1 - v) * -60 + z[1], los > 0 ? 1 : 3); hb(1, F(t, 5.6, 6.2)); }
  if (vast > 0) doorzicht(g, vast, () => g.lijn([[Y - 30, RY(2) - 18], [Y, RY(1) + 14]], INK, 2.4));
  if (los > 0) doorzicht(g, 1 - F(t, 9.4, 10.6), () => { const x = Y + 20 + los * 26, y = RY(1) + 14 + los * 10; g.lijn([[x, y], [x + 20, y]], INK, 2.4); [0, 20].forEach(d => { g.bol(x + d, y, 10, '#f6d743', INK, 1.4); g.tekst('P', x + d, y + 5, { uitlijn: 'center', grootte: 14 }); }); if (los < .7) doorzicht(g, .5, () => g.bol(Y, RY(1) + 14, 22 * los + 6, '#ffc21a', null)); });
  const w = F(t, 11, 12.6); if (w > .01) { zet(0, w * 1.4, (1 - w) * 110, (1 - w) * -40, 1); hb(0, F(t, 12.4, 13)); doorzicht(g, F(t, 12.6, 13.2), () => g.lijn([[Y - 30, RY(1) - 18], [Y, RY(0) + 14]], INK, 2.4)); }
  if (o.mini) return; eind(g, "5'", X - 26, 44); eind(g, "3'", X + 34, 306); eind(g, "5'", Y + 2, 314); const top = t < 8.4 ? 2 : t < 13 ? 1 : 0; eind(g, "3' OH", Y - 34, RY(top) - 26); g.tekst('oud', 30, 200, { uitlijn: 'center', grootte: 15, kleur: OUD }); g.tekst('nieuw', 428, 236, { uitlijn: 'center', grootte: 15, kleur: '#a8530a' });
  if (t < 1.2) { label(g, 'fosfaat', 40, 130, X - 6, RY(1) - 18); label(g, 'suiker', 96, 172, X + 30, RY(1) + 8); label(g, 'base', 214, 92, X + 82, RY(1) - 10); }
}
function nucleotideOm(g, x, y, l, p) { // gespiegeld getekend; letter rechtop
  const c = g.ctx, sx = x + 30, bx = x + 78; g.lijn([[x, y - 14], [sx, y]], INK, 2.4); g.lijn([[sx, y], [bx, y]], INK, 2.4); for (let i = 0; i < p; i++) { const q = -20 * i; if (i) g.lijn([[x + q + 20, y - 14], [x + q, y - 14]], INK, 2.4); g.bol(x + q, y - 14, 10, '#f6d743', INK, 1.4); c.save(); c.translate(x + q, y - 14); c.rotate(Math.PI); ruw(g, 'P', 14, INK, 5); c.restore(); }
  c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; c.lineTo(sx + Math.cos(a) * 15, y + 3 + Math.sin(a) * 15); } c.closePath(); c.fillStyle = NIEUW; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); c.save(); c.translate(bx, y); c.rotate(Math.PI); tegelRuw(g, l); c.restore();
}
/* Letter rond (0, 0) in een gedraaid vlak; g.tekst houdt tekst binnen het canvas en verschuift hem dan. */
const ruw = (g, l, gr, kl, dy) => { const c = g.ctx; c.font = `700 ${gr}px "Atkinson Hyperlegible", system-ui, sans-serif`; c.textAlign = 'left'; c.fillStyle = kl; c.fillText(l, -c.measureText(l).width / 2, dy); };
const tegelRuw = (g, l) => { g.vak(-13, -13, 26, 26, 4.5, BASE[l], INK, 1.2); ruw(g, l, 18, l === 'G' ? INK : '#fff', 6.5); };

/* ---------- 2. van helix tot chromosoom ---------- */
const HISTON = '#b98ad6';
function kraal(g, x, y, r, wik, d = 3.4) { ovaal(g, x, y, r, r * .92, HISTON, '#6b3f8c', 1.6); doorzicht(g, .35, () => ovaal(g, x - r * .3, y - r * .35, r * .35, r * .25, '#fff', null)); if (wik > 0) doorzicht(g, wik, () => [-.32, .2].forEach(k => g.lijn(rond([[x - r * 1.02, y + r * (k - .12)], [x, y + r * (k + .2)], [x + r * 1.02, y + r * (k - .12)]]), OUD, d))); }
export function oprollen(g, t, o) {
  vlak(g, ZACHT); const c = g.ctx, beeld = (a, s, fn) => { if (a <= .01) return; c.save(); c.translate(230, 165); c.scale(s, s); c.translate(-230, -165); doorzicht(g, a, fn); c.restore(); };
  const z1 = F(t, 3.4, 5), z2 = F(t, 8, 9.4), z3 = F(t, 12.6, 14.2);
  beeld(1 - z1, meng(1, .18, z1), () => helix(g, -40, 500, 165, 58, 190, t * .5, OUD, '#6f9bd6', 9));
  beeld(z1 * (1 - z2), meng(3.4, 1, z1) * meng(1, .3, z2), () => { const w = F(t, 4.8, 6.6), xs = [40, 135, 230, 325, 420]; g.lijn(rond([[-60, 165], ...xs.flatMap(x => [[x - 42, 172], [x, meng(172, 150, w)], [x + 42, 172]]), [520, 165]]), OUD, 5); xs.forEach((x, i) => { const a = F(t, 4.6 + i * .12, 5.8 + i * .12); doorzicht(g, a, () => { kraal(g, x, meng(60, 165, a), 34, F(t, 5.6 + i * .1, 6.8 + i * .1), 6); if (w > .5) doorzicht(g, (w - .5) * 2, () => ovaal(g, x + 2, 200, 10, 7, '#5d8f6b', INK, 1.3)); }); }); });
  beeld(z2 * (1 - z3), meng(2.6, 1, z2) * meng(1, .26, z3), () => { const v = F(t, 9.2, 11.2); Array.from({ length: 66 }, (_, k) => k - 10).map(i => [i, Math.cos(i * .97)]).sort((p, q) => p[1] - q[1]).forEach(([i, z]) => { const x = meng(230 + (i - 23) * 34, 230 + (i - 23) * 8.6, v), y = 165 + meng(Math.sin(i * 1.1) * 10, Math.sin(i * .97) * 42, v); if (x < -30 || x > 490) return; kraal(g, x, y, meng(15, 15 + z * 2.5, v), 1, 2.6); if (z < 0 && v > 0) doorzicht(g, -z * .3 * v, () => ovaal(g, x, y, 15, 14, INK, null)); }); });
  beeld(z3, meng(2.4, 1, z3), () => chromosoom(g, 230, 165, 1, F(t, 14, 16)));
  if (o.mini) return; if (t < 3.4) { label(g, 'dubbele helix', 230, 50); g.tekst('2 nm breed', 230, 290, { uitlijn: 'center', grootte: 15, achter: true }); } if (t > 6 && t < 8) { label(g, 'acht histonen', 230, 92, 230, 140); label(g, 'DNA', 92, 236, 92, 178); label(g, 'H1-histon', 380, 246, 332, 206); g.tekst('nucleosoom: 11 nm', 230, 304, { uitlijn: 'center', grootte: 15, achter: true }); } if (t > 11 && t < 12.6) { label(g, 'chromatinedraad', 230, 70); g.tekst('30 nm dik', 230, 290, { uitlijn: 'center', grootte: 15, achter: true }); } if (t > 15) { label(g, 'chromosoom', 96, 60, 190, 90); label(g, 'chromatide', 388, 262, 268, 246); g.tekst('1400 nm breed', 96, 300, { uitlijn: 'center', grootte: 15, achter: true }); }
}
/** Verdubbeld chromosoom van opgevouwen draad. */
export function chromosoom(g, x, y, s = 1, dicht = 1, kl = '#7a4fa3') { const c = g.ctx; c.save(); c.translate(x, y); c.scale(s, s); [-1, 1].forEach(k => { const as = rond([[k * 34, -128], [k * 32, -70], [k * 15, -12], [k * 30, 60], [k * 36, 132]]); g.lijn(as, kl, 36); g.lijn(as, '#c9a6e2', 31); const m = maat(as), P = Array.from({ length: 70 }, (_, i) => { const p = m(i / 69), v = (i % 2 ? 1 : -1) * meng(26, 13, dicht); return [p[0] + v, p[1]]; }); g.lijn(P, kl, 2.4); }); g.bol(0, -12, 10, '#5b3b7c', INK, 1.4); c.restore(); }

/* ---------- 3. DNA uit cellen halen ---------- */
function isoleren(g, t, o) {
  vlak(g, '#eef6fb'); const c = g.ctx, stuk = F(t, 3.2, 5.4), prot = F(t, 6.4, 8.8), alc = F(t, 10, 12); g.vak(120, 16, 220, 280, 34, '#fff', '#7f9bb5', 4);  c.save(); c.beginPath(); c.roundRect(123, 19, 214, 274, 31); c.clip(); vlak(g, '#e6f1f8', 120, 60, 220, 250); if (alc > 0) doorzicht(g, alc, () => vlak(g, '#fdf6e3', 120, 60, 220, 92 * alc));
  [[190, 130], [270, 200], [188, 248]].forEach(([x, y], k) => { for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, q = 34 + stuk * (16 + ran(i, k) * 44), [zx, zy] = zweef(t, i + k, 3 * stuk); doorzicht(g, 1 - F(t, 5, 7) * .75, () => { const px = x + Math.cos(a) * q + zx, py = y + Math.sin(a) * q + zy; g.bol(px, py, 3.6, '#f0b13c', '#8a5a00', .8); }); } const dx = meng(x, 230, alc), dy = meng(y, 118 + k * 8, alc), r = meng(15, meng(26, 34, alc), stuk); doorzicht(g, 1 - stuk, () => ovaal(g, x, y, 18, 18, '#e9d6f3', '#7a4fa3', 2)); const L = rond(Array.from({ length: 13 }, (_, i) => { const a = i * 1.9 + k; return [dx + Math.cos(a) * r * (.35 + ran(i, k + 4) * .65), dy + Math.sin(a) * r * (.3 + ran(i, k + 8) * .5)]; })); g.lijn(L, OUD, 2.6); for (let i = 0; i < 9; i++) { const p = pad(L, (i + .5) / 9), w = F(t, 6.6 + i * .2, 7.6 + i * .2); doorzicht(g, 1 - w, () => g.bol(p[0] + w * 10, p[1] + w * 12, 4.2, HISTON, '#6b3f8c', 1)); } });
  if (t > 6) for (let i = 0; i < 5; i++) { const [zx, zy] = zweef(t * 1.3, i, 12); doorzicht(g, F(t, 6, 6.8) * (1 - F(t, 9.2, 10)), () => { const x = 160 + i * 34 + zx, y = 110 + (i * 67) % 130 + zy; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 9, .5, TAU - .5); c.closePath(); c.fillStyle = '#4c9a6a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); }); } c.restore();
  if (o.mini) return; if (t < 3.2) { label(g, 'wangcel', 60, 110, 158, 126); label(g, 'celkern', 400, 190, 286, 200); } if (t > 3.4 && t < 6.2) label(g, 'zeep breekt membranen', 230, 320); if (t > 6.4 && t < 9.6) { label(g, 'eiwitsplitsend enzym', 230, 320); label(g, 'histon', 400, 150, 282, 192); } if (t > 11.4) { label(g, 'DNA-vlokken', 400, 90, 262, 120); label(g, 'alcohol', 60, 90, 132, 90); }
}

/* ---------- 4. startpunten ---------- */
function start(g, t, o) {
  vlak(g, ZACHT); const C = [[96, 1], [236, 5.2], [372, 5.6]], uit = F(t, 11, 13), s = x => { let m = 0; C.forEach(([cx, ta]) => { const w = Math.max(0, t - ta) * 15; const q = w - Math.abs(x - cx); if (q > 0) m = Math.max(m, Math.min(1, Math.sqrt(q / 26))); }); return m; }, X = Array.from({ length: 106 }, (_, i) => 20 + i * 4);
  const y0 = 165, A = meng(44, 74, uit), up = x => y0 - 7 - s(x) * A, dn = x => y0 + 7 + s(x) * A;
  const nw = (f, k) => { let L = []; const af = () => { if (L.length > 1) g.lijn(L, NIEUW, 5); L = []; }; X.forEach(x => { if (s(x) > .55) L.push([x, f(x) + k * 15]); else af(); }); af(); };
  X.filter((_, i) => i % 3 === 0).forEach((x, i) => { const v = s(x), l = b(i); if (v < .04) { g.lijn([[x, up(x)], [x, dn(x)]], BASE[l], 3); return; } g.lijn([[x, up(x)], [x, up(x) + (v > .55 ? 15 : 9)]], BASE[l], 3); g.lijn([[x, dn(x)], [x, dn(x) - (v > .55 ? 15 : 9)]], BASE[compl(l)], 3); });
  g.lijn(X.map(x => [x, up(x)]), OUD, 5); g.lijn(X.map(x => [x, dn(x)]), OUD, 5); nw(up, 1); nw(dn, -1);
  if (t < 11) C.forEach(([cx, ta]) => { const w = (t - ta) * 15; if (w > 4) [-1, 1].forEach(k => { const x = cx + k * w, a = C.some(([q, tb]) => q !== cx && Math.abs(x - q) < (t - tb) * 15) || x < 18 || x > 442 ? 0 : 1; if (a) enzym(g, x, y0, 13, 17, '#8fc1a0'); }); });
  if (o.mini) return; if (t < 2.6) label(g, 'startpunt', 96, 100, 96, 150); if (t > 3 && t < 5.2) { label(g, 'helicase', 210, 100, 96 + (t - 1) * 15, 150); label(g, 'replicatievork', 60, 262, 96 - (t - 1) * 15 + 8, 178); } if (t > 7.4 && t < 10.6) label(g, 'nieuw DNA', 236, 268, 236, 204); if (t > 13) { g.tekst('molecuul 1', 230, 58, { uitlijn: 'center', grootte: 15, achter: true }); g.tekst('molecuul 2', 230, 284, { uitlijn: 'center', grootte: 15, achter: true }); }
}

/* ---------- 5. de replicatievork ---------- */
const R = [[118, 4.4, 7], [226, 10.2, 11], [304, 14, 14.7]], P = 26, SNEL = 44, YB = 70, YO = 262;
export function vork(g, t, o = {}) {
  const mis = o.mist || ''; vlak(g, ZACHT); const xf = mis === 'helicase' ? 130 : Math.min(425, 130 + 19 * Math.max(0, t - 1)), heeft = k => mis !== k && mis !== 'helicase', pr = heeft('primase'), pol = pr && heeft('polymerase'), lig = pol && heeft('ligase');
  const boog = (y, y2) => rond([[xf - 66, y], [xf - 44, y], [xf - 18, meng(y, y2, .72)], [xf, y2]]);
  // oude strengen
  treden(g, 14, xf - 58, YB, 1, false); treden(g, 14, xf - 58, YO, -1, true); treden(g, xf + 4, 458, 152, 1, false, 14); treden(g, xf + 4, 458, 180, -1, true, 14);
  g.lijn([[8, YB], [xf - 66, YB], ...boog(YB, 152), [470, 152]], OUD, 5.5); g.lijn([[8, YO], [xf - 66, YO], ...boog(YO, 180), [470, 180]], OUD, 5.5);
  // leidende streng
  const pa = F(t, 3.6, 4.6), lx = pol ? Math.min(xf - 70, 46 + Math.max(0, t - 6.4) * 62) : 46;
  if (pr) { streng(g, 20, 20 + P * pa, 98, RNA, 6); treden(g, 20, 20 + P * pa, 98, -1, true); if (lx > 47) { treden(g, 46, lx, 98, -1, true); streng(g, 46, lx, 98, NIEUW, 5.5); } }
  // volgende streng
  if (pr) R.forEach(([r, tp, ts], k) => { const a = F(t, tp, tp + .7); if (a <= 0) return; const doel = k ? R[k - 1][0] : 12, l = pol ? Math.max(doel, r - P - Math.max(0, t - ts) * SNEL) : r - P, weg = pol && k < 2 ? F(t, 16.8 + k * .3, 18.2 + k * .3) : 0; treden(g, r - P * a, r, 234, 1, false); if (l < r - P) { treden(g, l, r - P, 234, 1, false); streng(g, l, r - P, 234, NIEUW, 5.5); } streng(g, r - P * a, r - P * weg, 234, RNA, 6); if (weg > 0) streng(g, r - P * weg, r, 234, NIEUW, 5.5);
    if (weg > .02 && weg < .98) enzym(g, r - P * weg, 240, 15, 17, '#a9d08e'); const klaar = lig ? F(t, 19.4 + k * .8, 20 + k * .8) : 0; if (k < 2 && pol && weg >= 1 && klaar < 1) { g.lijn([[r - P, 225], [r - P, 243]], ZACHT, 5); } if (k < 2 && lig) { const h = F(t, 18.8 + k * .8, 19.3 + k * .8) * (1 - F(t, 20.4 + k * .8, 21 + k * .8)); doorzicht(g, h, () => { enzym(g, r - P, 232, 17, 13, '#e8a0bf'); if (klaar > 0 && klaar < 1) doorzicht(g, .6, () => g.bol(r - P, 232, 24, '#ffc21a', null)); }); }
    if (pol && t > ts - .4 && l > doel) doorzicht(g, F(t, ts - .4, ts), () => enzym(g, l + 6, 244, 20, 24, '#a9d08e')); });
  if (pol && t > 6) doorzicht(g, F(t, 6, 6.4), () => enzym(g, lx + 2, 88, 20, 24, '#a9d08e'));
  // primase
  if (heeft('primase')) { [[20 + P * pa, 92, F(t, 3.3, 3.7) * (1 - F(t, 4.7, 5.2))], ...R.map(([r, tp]) => [r - P * F(t, tp, tp + .7), 240, F(t, tp - .4, tp) * (1 - F(t, tp + .8, tp + 1.2))])].forEach(([x, y, a]) => doorzicht(g, a, () => enzym(g, x, y, 14, 14, '#e9a6a0'))); }
  if (mis !== 'helicase') { const c = g.ctx; c.save(); c.translate(xf, 166); enzym(g, 0, 0, 19, 27, '#8fc1a0'); for (let i = 0; i < 3; i++) { const q = ((t * .9 + i / 3) % 1) * 2 - 1; doorzicht(g, .5 * (1 - Math.abs(q)), () => ovaal(g, 0, q * 24, 17 * Math.sqrt(1 - q * q), 3, null, INK, 1.4)); } c.restore(); }
  if (o.mini) return; eind(g, "3'", 14, 58); eind(g, "5'", 14, 286); if (xf < 418) { eind(g, "5'", 446, 140); eind(g, "3'", 446, 204); }
  if (mis !== 'helicase' && t < 6) label(g, 'helicase', xf + 4, 118); if (heeft('primase') && t > 3.6 && t < 6.2) label(g, 'primase', 78, 128, 40, 104); if (pr && t > 5 && t < 6.6) label(g, 'RNA-primer', 176, 206, 110, 230); if (pol && t > 6.8 && t < 10) label(g, 'DNA-polymerase', Math.max(84, lx - 20), 36, lx, 66); if (pol && t > 8.4 && t < 16.4) g.tekst('leidende streng →', 24, 126, { grootte: 14, kleur: '#a8530a', achter: true }); if (pol && t > 11.8 && t < 16.4) { g.tekst('← volgende streng', 24, 214, { grootte: 14, kleur: '#a8530a', achter: true }); label(g, 'Okazaki-fragment', 180, 308, 172, 268); } if (pol && t > 16.8 && t < 18.8) label(g, 'RNA eruit, DNA erin', 190, 206); if (lig && t > 18.8 && t < 21.4) label(g, 'ligase', 150, 206, 130, 224); if (mis === 'ligase' && t > 18.8) label(g, 'breuk', 146, 206, 94, 226); if (mis === 'ligase' && t > 18.8) label(g, 'breuk', 250, 206, 202, 226);
}

/* ---------- 6. half oud, half nieuw ---------- */
const ZWAAR = '#5b2d86', LICHTN = '#f0a030';
const paarStreng = (g, x, y, k1, k2) => { for (let i = 0; i < 9; i++) g.lijn([[x - 5, y - 32 + i * 8], [x + 5, y - 32 + i * 8]], '#9aa5b8', 2); g.lijn([[x - 7, y - 36], [x - 7, y + 36]], k1, 6); g.lijn([[x + 7, y - 36], [x + 7, y + 36]], k2, 6); };
function semi(g, t, o) {
  vlak(g, ZACHT); const d1 = F(t, 3.4, 5.4), d2 = F(t, 8, 10), Z = ZWAAR, L = LICHTN; g.vak(0, 0, 340, 330, 0, t < 3.2 ? '#f1eaf6' : '#fdf5e4', null);
  if (d2 < .02) { const s = d1 * 70; if (d1 < .35) { paarStreng(g, 170, 165, Z, Z); } if (d1 >= .35) { paarStreng(g, 170 - s, 165, Z, L); paarStreng(g, 170 + s, 165, L, Z); } else if (d1 > 0) doorzicht(g, d1 * 2, () => { g.lijn([[172 - d1 * 20, 129], [172 - d1 * 20, 201]], L, 4); }); }
  else { [[100, [Z, L], [L, L]], [240, [L, L], [L, Z]]].forEach(([x, a, c], k) => { const s = d2 * 34; paarStreng(g, x - s, 165, ...(k ? a : a)); paarStreng(g, x + s, 165, ...c); }); }
  g.lijn([[340, 0], [340, 330]], '#c9d4e5', 2); g.vak(378, 60, 44, 214, 20, '#eaf3fb', '#7f9bb5', 3); const band = (y, a, kl) => doorzicht(g, a, () => g.vak(382, y - 6, 36, 12, 3, kl, INK, 1)); const yz = 230, yh = 182, yl = 134; band(yz, 1 - d1, Z); band(yh, d1 * (d2 > 0 ? 1 - d2 * .3 : 1), '#a8674f'); band(yl, d2, L);
  if (o.mini) return; g.tekst('centrifuge', 400, 48, { uitlijn: 'center', grootte: 14 }); [['zwaar', yz], ['half', yh], ['licht', yl]].forEach(([n, y]) => g.tekst(n, 372, y + 5, { uitlijn: 'right', grootte: 13, vet: false, achter: true })); g.tekst(t < 3.2 ? 'bacteriën in zwaar stikstof' : 'bacteriën in licht stikstof', 170, 30, { uitlijn: 'center', grootte: 15 }); if (t > 6 && t < 7.8) label(g, 'oud', 54, 262, 92, 206); if (t > 6 && t < 7.8) label(g, 'nieuw', 150, 262, 108, 206);
}

/* ---------- 7. mtDNA komt van de moeder ---------- */
const mito = (g, x, y, kl, h = 0, s = 1) => { const c = g.ctx; c.save(); c.translate(x, y); c.rotate(h); c.scale(s, s); ovaal(g, 0, 0, 21, 11, '#f7d9c6', '#a5603a', 1.8); g.lijn(rond([[-15, -5], [-10, 5], [-5, -5]]), '#c98a66', 1.6); ovaal(g, 6, 0, 6, 5, null, kl, 2.8); c.restore(); };
function moeder(g, t, o) {
  vlak(g, '#fbf3f5'); const x = 280, y = 170, in1 = F(t, .6, 4), kern = F(t, 4.6, 7), afb = F(t, 7.4, 9.6), klein = F(t, 10.6, 12.4), c = g.ctx; c.save(); c.translate(meng(0, 100, klein), meng(0, 0, klein)); c.scale(meng(1, .5, klein), meng(1, .5, klein)); c.translate(0, meng(0, -14, klein)); ovaal(g, x, y, 136, 130, '#fdf1e2', '#c98a5a', 5); for (let i = 0; i < 13; i++) { const a = i / 13 * TAU + .3, r = 78 + ran(i, 3) * 28, [zx, zy] = zweef(t, i, 3); mito(g, x + Math.cos(a) * r + zx, y + Math.sin(a) * r * .95 + zy, '#c2185b', a + 1); }
  g.bol(x + 6, y, 32, '#f3dcef', '#8c4a86', 2.4); chromosoom(g, x + 14, y - 2, .13, 1, '#c2185b'); const sx = meng(30, x - 128, in1), kx = meng(sx, x - 12, kern), kleur = '#1d5fb8'; doorzicht(g, 1 - F(t, 5, 7), () => { g.lijn(rond(Array.from({ length: 9 }, (_, i) => [sx - 22 - i * 14, y + Math.sin(i * 1.1 - t * 9) * (3 + i)])), '#7f9bb5', 4); }); doorzicht(g, 1 - F(t, 4.4, 5.2), () => ovaal(g, sx, y, 19, 12, '#cfe0f5', '#3d6190', 2)); [0, 1].forEach(i => doorzicht(g, 1 - afb, () => mito(g, meng(sx - 26 - i * 8, x - 96 + i * 12, F(t, 4.2, 6.4)), y + (i ? 5 : -5) + F(t, 4.2, 6.4) * (i ? 26 : 8), kleur, .2, .5))); chromosoom(g, kx, y, .1, 1, kleur); c.restore();
  if (klein > .5) doorzicht(g, (klein - .5) * 2, () => [['zoon', 100, 296], ['dochter', 360, 296]].forEach(([n, px, py]) => { g.lijn([[240, 148], [px, py - 64]], '#7f9bb5', 2.4); g.bol(px, py - 50, 13, '#f3cdb0', INK, 1.6); g.vak(px - 19, py - 36, 38, 34, 12, '#dfe8f3', INK, 1.6); mito(g, px, py - 18, '#c2185b', 0, .8); if (!o.mini) g.tekst(n, px + 28, py - 14, { grootte: 15, achter: true }); }));
  if (o.mini) return; if (t < 4.2) { label(g, 'eicel', 400, 34, 360, 70); label(g, 'zaadcel', 60, 110, meng(30, 152, in1), 156); } if (t > 5 && t < 7.2) label(g, 'kern van de zaadcel', 116, 60, kx, y - 18); if (t > 7.4 && t < 10) label(g, 'afgebroken', 92, 244, x - 96, y + 30); if (t > 2 && t < 10) label(g, 'mtDNA van de moeder', 350, 316);
}

/* ---------- 8. één ronde PCR ---------- */
const thermo = (g, x, y, T) => { g.vak(x - 9, y, 18, 170, 9, '#fff', '#7f9bb5', 2.4); const h = (T - 40) / 60 * 150; g.vak(x - 5, y + 164 - h, 10, h, 4, T > 85 ? '#c2352b' : T > 65 ? '#e07b1a' : '#4a8fd6', null); g.bol(x, y + 176, 15, T > 85 ? '#c2352b' : T > 65 ? '#e07b1a' : '#4a8fd6', '#7f9bb5', 2.4); };
const PT = [[0, 25], [1, 94], [4.4, 94], [5.6, 55], [8.6, 55], [9.6, 72], [30, 72]];
export const temp = (t, L = PT) => { let i = 1; while (i < L.length - 1 && L[i][0] < t) i++; return meng(L[i - 1][1], L[i][1], klem((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0]))); };
function pcr(g, t, o) {
  vlak(g, ZACHT); const weg = F(t, 14.4, 15.4); doorzicht(g, 1 - weg, () => {
    const op = F(t, 1.6, 4), y1 = meng(151, 84, op), y2 = meng(179, 246, op), x0 = 14, x1 = 366, pa = 92, pb = 292, hy = F(t, 5.8, 7.6), g1 = Math.min(x1, pa + 30 + Math.max(0, t - 9.8) * 62), g2 = Math.max(x0, pb - 30 - Math.max(0, t - 9.8) * 62); const doel = (y, h) => doorzicht(g, .28, () => g.vak(pa, y, pb - pa, h, 5, '#ffc21a', null)); doel(y1 - 8, 26); doel(y2 - 18, 26);
    treden(g, x0, x1, y1, 1, false); treden(g, x0, x1, y2, -1, true); streng(g, x0, x1, y1, OUD, 5.5); streng(g, x0, x1, y2, OUD, 5.5);
    const zx = (1 - hy) * 40, zy = (1 - hy) * 46; if (hy > .02) { doorzicht(g, hy * 1.4, () => { streng(g, pa + zx, pa + 30 + zx, y1 + 28 + zy, '#8a4ab8', 6.5); treden(g, pa, pa + 30, y1 + 28, -1, true); streng(g, pb - 30 - zx, pb - zx, y2 - 28 - zy, '#8a4ab8', 6.5); treden(g, pb - 30, pb, y2 - 28, 1, false); }); }
    if (g1 > pa + 31) { treden(g, pa + 30, g1, y1 + 28, -1, true); streng(g, pa + 30, g1, y1 + 28, NIEUW, 5.5); treden(g, g2, pb - 30, y2 - 28, 1, false); streng(g, g2, pb - 30, y2 - 28, NIEUW, 5.5); } if (t > 9.2) doorzicht(g, F(t, 9.2, 9.8) * (1 - F(t, 14, 14.4)), () => { enzym(g, Math.min(g1, x1 - 4), y1 + 18, 19, 23, '#a9d08e'); enzym(g, Math.max(g2, x0 + 4), y2 - 18, 19, 23, '#a9d08e'); });
    if (o.mini) return; eind(g, "3'", 14, y1 - 12); eind(g, "5'", 362, y1 - 12); eind(g, "5'", 14, y2 + 24); eind(g, "3'", 362, y2 + 24); if (t < 1.8) label(g, 'dit stuk wil je kopiëren', 192, 120); if (hy > .9 && t < 9.4) { label(g, 'primer', 108, y1 + 62, 108, y1 + 36); label(g, 'primer', 276, y2 - 50, 276, y2 - 36); } if (t > 10 && t < 13.6) label(g, 'Taq-polymerase', 192, 166); });
  if (weg > 0) doorzicht(g, weg, () => { const n = t < 16.6 ? 1 : t < 17.8 ? 2 : t < 19 ? 3 : 4, N = 2 ** n, kol = n > 2 ? 4 : 2, rij = Math.ceil(N / kol); for (let i = 0; i < N; i++) { const x = 190 + ((i % kol) - (kol - 1) / 2) * 84, y = 165 + (Math.floor(i / kol) - (rij - 1) / 2) * 44; g.lijn([[x - 32, y - 5], [x + 32, y - 5]], i === 0 ? OUD : NIEUW, 5); g.lijn([[x - 32, y + 5], [x + 32, y + 5]], i === N - 1 ? OUD : NIEUW, 5); } if (!o.mini) g.tekst(`na ronde ${n}: ${N} stuks`, 190, 40, { uitlijn: 'center', grootte: 18, achter: true }); });
  const T = t > 15 ? 72 + 20 * Math.sin((t - 15) * 5) * F(t, 15, 16) : temp(t); thermo(g, 420, 70, T); if (!o.mini) g.tekst(`${Math.round(T)} °C`, 420, 54, { uitlijn: 'center', grootte: 17, achter: true });
}

/* ---------- 9. door de gel ---------- */
const VEZEL = Array.from({ length: 46 }, (_, i) => { const x = 250 + ran(i, 1) * 200, y = 20 + ran(i, 2) * 290, a = ran(i, 5) * 3.1; return [[x, y], [x + Math.cos(a) * 52, y + Math.sin(a) * 52]]; });
const worm = (g, x, y, n, t, kl) => g.lijn(rond(Array.from({ length: n }, (_, i) => [x + Math.sin(t * 2.6 - i * .9) * 9, y - i * 11])), kl, 6);
function gel(g, t, o) {
  vlak(g, '#eef2f7'); const aan = F(t, 2.8, 3.6), loop = Math.max(0, t - 3.2), kleur = F(t, 12, 13.2); g.vak(18, 24, 176, 282, 8, kleur > .5 ? '#1c2340' : '#d9e8f2', '#7f9bb5', 3); [46, 86, 126, 166].forEach(x => g.vak(x - 13, 38, 26, 8, 2, '#5f7388', null));
  const S = [[900, 700, 500, 300, 200, 100], [600, 200], [400], [600, 400, 200]], af = bp => 58 + Math.min(1, loop / 9) * 262 * (1.62 - .42 * Math.log10(bp) - .32) * .98; S.forEach((L, k) => L.forEach(bp => { const y = af(bp); doorzicht(g, kleur > 0 ? 1 : .4, () => g.vak(33 + k * 40, y - 3, 26, 6, 2, kleur > .3 ? '#9dff8a' : OUD, null)); }));
  g.vak(236, 14, 214, 302, 14, '#fbfdff', '#7f9bb5', 3); const c = g.ctx; c.save(); c.beginPath(); c.roundRect(238, 16, 210, 298, 12); c.clip(); VEZEL.forEach(p => g.lijn(p, '#b9c8d6', 3)); const lus = (v, L) => ((loop * v) % L) - 60; [[276, 3, 62, 0], [330, 6, 34, 40], [402, 11, 17, 90]].forEach(([x, n, v, s]) => { const y = lus(v, 460) + (loop > 0 ? s : 20 + s); doorzicht(g, Math.min(1, (y + 60) / 40, (400 - y) / 40), () => worm(g, x, y, n, t * (aan > .5 ? 1 : .3), OUD)); }); c.restore();
  if (aan > .3) doorzicht(g, aan, () => { g.bol(106, 14, 11, '#1d4fd8', INK, 1.2); g.tekst('−', 106, 20, { uitlijn: 'center', grootte: 18, kleur: '#fff' }); g.bol(106, 316, 11, '#c2352b', INK, 1.2); g.tekst('+', 106, 322, { uitlijn: 'center', grootte: 18, kleur: '#fff' }); });
  if (o.mini) return; if (t < 3) label(g, 'putje met DNA', 118, 84, 126, 48); if (t < 12) { label(g, 'kort', 276, 300); label(g, 'lang', 402, 300); } label(g, 'gel, sterk vergroot', 343, 36); if (t > 12.6) label(g, 'bandjes', 106, 200);
}

/* ---------- 10. sequencen met ddNTP's ---------- */
const DOEL = 'TACGGATC', NW = compl(DOEL), PIEK = { A: '#3f9b57', T: '#d9534a', C: '#4a8fd6', G: '#c99a06' };
function rij(g, x, y, s, n, stop, d = 26, h = 10) { for (let i = 0; i < n; i++) tegel(g, x + i * d, y, s[i], h); if (stop) { ovaal(g, x + (n - 1) * d, y, h + 5, h + 5, null, PIEK[s[n - 1]], 3.4); } }
function sanger(g, t, o) {
  vlak(g, ZACHT); const c = g.ctx, a = 1 - F(t, 8.2, 9); doorzicht(g, a, () => { const n = Math.min(5, Math.floor(Math.max(0, t - .8) / 1.1)); streng(g, 40, 420, 210, OUD, 6); for (let i = 0; i < 8; i++) tegel(g, 142 + i * 34, 192, DOEL[i], 13); streng(g, 40, 118, 138, '#8a4ab8', 6); g.lijn([[118, 138], [142 + Math.max(0, n - 1) * 34, 138]], n ? NIEUW : ZACHT, 6); for (let i = 0; i < n; i++) tegel(g, 142 + i * 34, 158, NW[i], 13); if (n < 5) { const u = ((t - .8) / 1.1) % 1, x = 142 + n * 34; if (t > .8) doorzicht(g, Math.min(1, u * 2), () => { const q = F(u, .1, .95); if (n === 4) ovaal(g, meng(x + 60, x, q), meng(60, 158, q), 20, 20, null, PIEK[NW[4]], 4); tegel(g, meng(x + 60, x, q), meng(60, 158, q), NW[n], 13); }); } else { ovaal(g, 142 + 4 * 34, 158, 20, 20, null, PIEK[NW[4]], 4); if (t > 6.6 && t < 8) { const u = F((t - 6.6) % 1.4, 0, .7), w = F((t - 6.6) % 1.4, .7, 1.4), x = 142 + 5 * 34, y = meng(60, 128, u - w); tegel(g, x + 14, y, NW[5], 13); if (!o.mini) g.tekst('✗', x + 14, 150, { uitlijn: 'center', grootte: 20, kleur: '#b3261e' }); } } if (o.mini) return; label(g, 'primer', 76, 116, 76, 134); label(g, 'streng die je leest', 230, 246); if (t > 6.4) label(g, 'ddNTP: geen OH, dus stop', 250, 40, 278, 136); });
  const v = F(t, 8.6, 9.6); if (v > .01) { const los = Math.max(0, t - 12), uit = F(t, 16.4, 17.2); doorzicht(g, v * (1 - uit * .75), () => { for (let i = 0; i < 8; i++) { const n = [4, 1, 6, 3, 8, 2, 5, 7][i], s = F(t, 11.6, 13), y = meng(34 + i * 33, 34 + (8 - n) * 33, s); g.lijn([[14, y + 13], [40 + (n - 1) * 18, y + 13]], NIEUW, 3); rij(g, 40, y, NW, n, true, 18, 8); } }); void los; if (t > 13) { doorzicht(g, F(t, 13, 13.6), () => { g.vak(236, 40, 212, 176, 10, '#fff', '#7f9bb5', 2.4); const kn = Math.min(8, Math.max(0, (t - 13.6) * 1.9)), X = i => 256 + i * 25; for (let i = 0; i < 8; i++) { const f = klem(kn - i); if (f <= 0) continue; const P = Array.from({ length: 17 }, (_, k) => { const q = (k - 8) / 8; return [X(i) + q * 14, 176 - f * (74 + ran(i, 7) * 26) * Math.exp(-q * q * 5)]; }); g.lijn(P, PIEK[NW[i]], 3.4); if (f > .7) g.tekst(NW[i], X(i), 202, { uitlijn: 'center', grootte: 17, kleur: PIEK[NW[i]] }); } g.lijn([[244, 178], [440, 178]], INK, 1.4); }); } }
  if (o.mini) return; if (t > 9.8 && t < 13) label(g, 'van elke lengte stukken', 340, 160); if (t > 13.4) { label(g, 'kort eerst', 130, 316); g.tekst('wat de detector ziet', 342, 32, { uitlijn: 'center', grootte: 14, achter: true }); } if (t > 18) { g.tekst(`gelezen: 5' ${NW} 3'`, 342, 246, { uitlijn: 'center', grootte: 14, achter: true }); g.tekst(`dus het DNA: 3' ${DOEL} 5'`, 342, 272, { uitlijn: 'center', grootte: 14, achter: true }); }
  void c;
}

/* ---------- 11. korte herhalingen (STR) ---------- */
function str(g, t, o) {
  vlak(g, ZACHT); const N = [5, 8], y = [70, 150], pcrA = F(t, 4, 5.4), naar = F(t, 8, 10); const blok = (x, yy, n, h = 18, w = 30, kl = '#e8c14a') => { for (let i = 0; i < n; i++) { g.vak(x + i * w, yy - h / 2, w - 2, h, 4, kl, INK, 1.2); if (w > 24) g.tekst('GATA', x + i * w + w / 2 - 1, yy + 4, { uitlijn: 'center', grootte: 10.5 }); } };
  doorzicht(g, 1 - naar * .7, () => N.forEach((n, k) => { g.lijn([[14, y[k]], [446, y[k]]], k ? '#c2185b' : OUD, 8); blok(92, y[k], n); const e = 92 + n * 30, a = pcrA; doorzicht(g, a, () => { g.lijn([[56, y[k] + 20], [88, y[k] + 20]], '#8a4ab8', 6); g.lijn([[e + 2, y[k] - 20], [e + 34, y[k] - 20]], '#8a4ab8', 6); }); }));
  const kop = F(t, 5.8, 7.4); if (kop > .01) N.forEach((n, k) => { for (let i = 0; i < 3; i++) { const x0 = meng(56, 330, naar), y0 = meng(y[k], 210 + k * 0 + i * 22, kop), w = 64 + n * 30; if (naar < .98) doorzicht(g, kop * (1 - F(t, 9, 10)), () => { const s = meng(1, .3, naar); g.vak(x0 + (k ? 160 : 0) * (1 - naar), y0 + (k ? 0 : 0), w * .5 * s, 12, 4, k ? '#e79ab9' : '#9bbce6', INK, 1); }); } });
  if (t > 8.4) doorzicht(g, F(t, 8.4, 9.4), () => { g.vak(300, 190, 140, 128, 8, '#1c2340', '#7f9bb5', 3); const l = F(t, 9.6, 12); for (let r = 4; r <= 10; r++) { const yy = 200 + l * (112 - (r - 4) * 15); g.vak(322, yy - 2, 30, 4, 2, '#7f9bb5', null); if (l > .95 && !o.mini) g.tekst(String(r), 312, yy + 4, { uitlijn: 'center', grootte: 11, kleur: '#fff' }); } N.forEach((n, k) => { const yy = 200 + l * (112 - (n - 4) * 15); g.vak(382, yy - 3, 34, 6, 2, k ? '#ff9ac4' : '#9fd0ff', null); }); });
  if (o.mini) return; if (t < 4) { label(g, 'van de vader: 5 keer', 350, 44, 262, 62); label(g, 'van de moeder: 8 keer', 330, 194, 320, 162); } if (t > 5 && t < 8) label(g, 'primer', 40, 116, 66, 92); if (t > 6.6 && t < 8.4) label(g, 'kort en lang stuk', 200, 290); if (t > 12) label(g, 'profiel: 5/8', 200, 262, 378, 262);
}

export const DNA = {
  bouwen: { l: 15.6, naam: 'een nucleotide erbij', s: [[0, 'Een nucleotide heeft een fosfaat, een suiker en een base. Een base die niet past, laat weer los.'], [3.6, 'Tegenover A past T. Waterstofbruggen houden ze vast.'], [7.6, 'Twee fosfaten laten los. Dat levert de energie voor de binding aan de 3\'-kant.'], [11, 'Zo groeit een nieuwe streng altijd van 5\' naar 3\'.']], teken: bouwen },
  oprollen: { l: 18.4, naam: 'van DNA tot chromosoom', s: [[0, 'DNA is een dubbele helix: twee strengen om elkaar heen.'], [3.4, 'Het DNA wikkelt om acht histonen. Dat heet een nucleosoom.'], [8, 'De nucleosomen vormen samen een dikke chromatinedraad.'], [12.6, 'Vóór een celdeling rolt de draad verder op. Nu zie je het chromosoom met een microscoop.']], teken: oprollen },
  isoleren: { l: 15, naam: 'DNA uit cellen halen', s: [[0, 'Wangcellen in een buisje. Het DNA zit in de celkern.'], [3.2, 'Zeep breekt de membranen. Het DNA komt vrij.'], [6.4, 'Een enzym breekt de eiwitten af, ook de histonen.'], [10, 'In koude alcohol klontert het DNA. Je ziet witte vlokken.']], teken: isoleren },
  start: { l: 16.4, naam: 'waar het kopiëren begint', s: [[0, 'Bij een startpunt gaat het DNA open.'], [2.8, 'Er ontstaan twee replicatievorken. Ze gaan elk een andere kant op.'], [5.6, 'Er zijn veel startpunten tegelijk. Dat scheelt heel veel tijd.'], [11, 'Er zijn nu twee gelijke moleculen. Elk heeft één oude en één nieuwe streng.']], teken: start },
  vork: { l: 22.6, naam: 'replicatievork', s: [[0, 'Helicase verbreekt de waterstofbruggen en ritst het DNA open.'], [3.4, 'Primase maakt een kort stukje RNA: de primer.'], [6.2, 'DNA-polymerase bouwt verder vanaf de primer. De leidende streng volgt de vork.'], [10, 'De andere streng groeit van de vork af, in stukken: Okazaki-fragmenten.'], [16.6, 'Een ander DNA-polymerase vervangt het RNA door DNA.'], [18.8, 'Ligase plakt de stukken aan elkaar.']], teken: vork },
  semi: { l: 13, naam: 'half oud, half nieuw', s: [[0, 'Bacteriën groeien met zwaar stikstof. Al hun DNA is zwaar.'], [3.2, 'Na één deling in licht stikstof heeft elk molecuul één oude en één nieuwe streng.'], [8, 'Na twee delingen is de helft van de moleculen helemaal licht.']], teken: semi },
  moeder: { l: 15.4, naam: 'mtDNA erf je van je moeder', s: [[0, 'Een eicel heeft veel mitochondriën, elk met eigen DNA: het mtDNA.'], [4.4, 'De kern van de zaadcel gaat naar binnen.'], [7.4, 'Mitochondriën van de zaadcel worden afgebroken.'], [10.6, 'Zonen en dochters hebben dus het mtDNA van hun moeder.']], teken: moeder },
  pcr: { l: 20.6, naam: 'een ronde PCR', s: [[0, 'Bij 94 °C breken de waterstofbruggen. De strengen gaan uit elkaar.'], [4.6, 'Bij ongeveer 55 °C binden de primers. Ze passen op de randen van het gezochte stuk.'], [9.2, 'Bij 72 °C bouwt Taq-polymerase vanaf elke primer een nieuwe streng.'], [14.4, 'Daarna begint het opnieuw. Elke ronde verdubbelt het aantal stukken.']], teken: pcr },
  gel: { l: 15.6, naam: 'DNA door een gel', s: [[0, 'In elk putje zit DNA. Een gel is een netwerk van vezels.'], [2.8, 'De stroom gaat aan. DNA is negatief en gaat naar de pluspool.'], [6.6, 'Korte stukken glippen makkelijk door het netwerk. Lange stukken blijven achter.'], [12, 'Een kleurstof laat de bandjes zien. Eén bandje is veel DNA van dezelfde lengte.']], teken: gel },
  sanger: { l: 20.6, naam: 'DNA lezen: sequencen', s: [[0, 'DNA-polymerase kopieert de streng. Er doen ook een paar ddNTP\'s mee.'], [6.2, 'Een ddNTP heeft geen OH aan de 3\'-kant. De keten stopt.'], [8.6, 'Dat gebeurt telkens op een andere plek. Zo ontstaan stukken van elke lengte.'], [11.6, 'Elektroforese zet ze op volgorde. De kleur vertelt welke base de laatste is.'], [17.4, 'Zo lees je de volgorde, van kort naar lang.']], teken: sanger },
  str: { l: 15, naam: 'korte herhalingen tellen', s: [[0, 'Een STR is een kort stukje dat zich herhaalt. Hier 5 keer en 8 keer.'], [4, 'Primers binden links en rechts van de herhaling. PCR maakt veel kopieën.'], [8, 'Meer herhalingen geeft een langer stuk. Dat blijft hoger in de gel.'], [12, 'Deze persoon heeft voor deze plek 5/8.']], teken: str }
};
