/* Spieren – alle beelden (canvas). */
import * as M from './model.js';
import { PROCES, proces } from '../processen.js';
import { SPIEREN, ACT, MYO, actine, kop, cyclus, sarcomeer, spier, armbeeld, weefsel, atp } from './processen.js';
import { blokje, raakBlok, raakCel, verloop } from './bindweefsel.js';
import { deeltje } from '../../gedeeld/celmembraan.js';
import { klem, F, ran, INK, TAU, meng, ovaal, vlak, zweef, doorzicht } from '../tekenhulp.js';
import { fmt } from '../labkern.js';
Object.assign(PROCES, SPIEREN);
const mid = (g, tx, x, y, s = 14, kl) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: kl });
const balk = (g, y, h) => g.vak(0, y, 460, h, 8, g.K.wash, null);

/* ---------- sarcomeer uitrekken en verkorten (tikbaar) ---------- */
const SP = 150, CY = 118;
export const DELEN = { A: ['A-band', 'Zo lang als het myosine. Hij blijft altijd even lang.'], I: ['I-band', 'Alleen actine, aan beide kanten van een Z-lijn. Wordt korter.'], H: ['H-band', 'Alleen myosine, in het midden. Wordt korter en kan verdwijnen.'], Z: ['Z-lijn', 'Hier zit het actine vast. Twee Z-lijnen begrenzen een sarcomeer.'], M: ['M-lijn', 'Het midden van het sarcomeer. Hier zit het myosine vast.'] };
export const raakDeel = (x, y, L) => { const u = Math.abs(x - 230), w = L * SP / 2, a = M.A * SP / 2, h = M.banden(L).H * SP / 2; if (y < 20 || y > 300) return null; if (y > 226) return u < Math.max(h, 24) && y > 256 ? 'H' : u < a && y < 256 ? 'A' : u > a ? 'I' : null; return Math.abs(u - w) < 13 ? 'Z' : u < 8 ? 'M' : u < h ? 'H' : u < a ? 'A' : u < w ? 'I' : null; };
function sarc(g, S) {
  const L = S.L ?? 2.6, B = M.banden(L), w = L * SP / 2, a = M.A * SP / 2, h = B.H * SP / 2, d = S.deel, K = g.K; g.kader(460, 404, () => {
    const licht = (x0, x1, k) => { if (d === k && !S.vraag && x1 > x0) g.vak(x0, 16, x1 - x0, 204, 4, '#fff0b8', null); }; licht(230 - a, 230 + a, 'A'); licht(230 - w, 230 - a, 'I'); licht(230 + a, 230 + w, 'I'); licht(230 - h, 230 + h, 'H'); licht(230 - w - 9, 230 - w + 9, 'Z'); licht(230 + w - 9, 230 + w + 9, 'Z'); licht(222, 238, 'M'); sarcomeer(g, 230, CY, L, SP, 5, { h: 37, fijn: 1 });
    const lijn = (x0, x1, y, kl, tx, k) => { if (x1 - x0 > 2) g.lijn([[x0, y], [x1, y]], kl, d === k ? 9 : 6); if (tx) mid(g, tx, (x0 + x1) / 2, y + 19, 14, kl); }, q = v => S.vraag ? '' : ` ${fmt(v)}`; lijn(230 - a, 230 + a, 236, MYO, `A-band${q(B.A)}`, 'A'); [-1, 1].forEach(s => lijn(...[230 + s * a, 230 + s * w].sort((x, y) => x - y), 236, '#b3261e', '½ I', 'I')); lijn(230 - h, 230 + h, 272, '#8a5a00', B.H > 0 ? `H-band${q(B.H)}` : 'geen H-band', 'H');
    balk(g, 310, 92); if (S.vraag) return g.tekst(S.zin || 'Een sarcomeer van Z-lijn tot Z-lijn.', 14, 360, { grootte: 16, max: 430 }); g.tekst(`sarcomeer ${fmt(L)} µm  ·  I-band ${fmt(B.I)} µm`, 14, 334, { grootte: 16, kleur: K.vak }); if (d) g.tekst(`${DELEN[d][0]}: ${DELEN[d][1][0].toLowerCase()}${DELEN[d][1].slice(1)}`, 14, 360, { grootte: 14, vet: false, max: 436 }); else g.tekst('Tik op een band of lijn. De getallen zijn in µm.', 14, 360, { grootte: 14, vet: false }); });
}

/* ---------- Ca²⁺ en ATP aan of uit (tikbaar) ---------- */
export const raakKnop = (x, y) => y > 262 && y < 318 ? x > 20 && x < 220 ? 'ca' : x > 240 && x < 440 ? 'atp' : null : null;
function knop(g, S) {
  const { ca = true, at = true } = S, w = M.toestand(ca, at), K = g.K, t = S.stil ? 9 : g.t; g.kader(460, 404, () => {
    vlak(g, '#fbeeea', 0, 0, 460, 252); const lo = w === 'trekt' && !S.vraag, sch = lo ? -(t * 16) % 154 : 0; actine(g, 0, 460, 62, sch, ca ? 1 : 0); g.vak(0, 202, 460, 36, 5, MYO, INK, 1.8); [66, 166, 266, 366].forEach((x, i) => { if (S.vraag) return kop(g, x, 204, 16, 96); if (w === 'rust') return kop(g, x, 204, 18, 98 + 3 * Math.sin(t * 2 + i)); if (!lo) return kop(g, x, 204, -16, 124); const q = cyclus(((t / 5) + i * .27) % 1); kop(g, x, 204, q.d * .85, meng(98, 124, q.vast)); });
    if (ca) for (let i = 0; i < 5; i++) { const [a, b] = zweef(t, i, 6); deeltje(g, 40 + i * 96 + a, 18 + (i % 2) * 6 + b, 'Ca', 10); } if (at) for (let i = 0; i < 4; i++) { const [a, b] = zweef(t, i + 6, 6); atp(g, 24 + i * 104 + a + 92, 176 + b - (i % 2) * 14); }
    [['Ca²⁺', ca, 20], ['ATP', at, 240]].forEach(([n, aan, x]) => { g.vak(x, 264, 200, 50, 25, aan ? '#d9f0de' : '#eceff4', aan ? '#2f7a2f' : '#8b95a5', 2.4); g.bol(aan ? x + 174 : x + 26, 289, 17, aan ? '#2f7a2f' : '#8b95a5', INK, 1.4); mid(g, `${n}: ${aan ? 'wel' : 'geen'}`, x + 100, 296, 18); }); balk(g, 324, 78); if (S.vraag) return g.tekst('Wat doen de myosinekoppen nu?', 14, 368, { grootte: 17 }); g.tekst(M.TOESTAND[w][0][0].toUpperCase() + M.TOESTAND[w][0].slice(1), 14, 350, { grootte: 18, kleur: w === 'trekt' ? '#2f7a2f' : w === 'rust' ? INK : K.rood }); g.tekst(M.TOESTAND[w][1], 14, 374, { grootte: 14, vet: false, max: 436 }); });
}

/* ---------- impulsen per seconde ---------- */
function prikkel(g, S) {
  const f = S.f ?? 5, P = M.reeks(f, 0, 800), sr = M.soort(f), ms = S.stil || S.vraag ? 1150 : (g.t * 260) % 1500, nu = Math.min(1150, ms), X = m => 44 + m / 1150 * 288, Y = s => 262 - s * 50; g.kader(460, 404, () => {
    vlak(g, '#f7f9fc', 0, 0, 460, 306); g.lijn([[44, 24], [44, 262], [336, 262]], INK, 2); g.tekst('spanning', 50, 20, { grootte: 14 }); g.tekst('tijd', 334, 298, { uitlijn: 'right', grootte: 14 }); g.tekst('impulsen', 44, 298, { grootte: 14, kleur: '#8a5a00' }); const L = []; for (let m = 0; m <= nu; m += 4) L.push([X(m), Y(M.spanning(m, P))]); if (L.length > 1) g.lijn(L, '#c2352b', 3.4); P.forEach(p => { if (p <= nu) g.lijn([[X(p), 270], [X(p), 282]], '#e08a00', 2.4); }); const s = M.spanning(S.vraag ? 0 : nu, P), l = 190 - s * 14; g.vak(376, 6, 60, 12, 3, '#9aa5b8', INK, 1.4); spier(g, [406, 18], [406, 18 + l], 15 + s * 2.6); g.vak(384, 18 + l, 44, 38, 5, '#55627a', INK, 1.6);
    balk(g, 314, 88); if (S.vraag) return g.tekst('Kijk naar de vorm van de lijn.', 14, 364, { grootte: 16 }); g.tekst(M.SOORT[sr][0][0].toUpperCase() + M.SOORT[sr][0].slice(1), 14, 344, { grootte: 19, kleur: g.K.vak }); g.tekst(M.SOORT[sr][1], 14, 372, { grootte: 14, vet: false, max: 436 }); });
}

/* ---------- motorische eenheden inschakelen (tikbaar) ---------- */
const KL = ['#2f8f4e', '#e07b1a', '#7a4fc0', '#c2352b'], NY = i => 38 + i * 68;
export const raakEenheid = (x, y) => { const i = Math.round((y - 38) / 68); return x < 150 && i >= 0 && i < 4 && Math.abs(y - NY(i)) < 32 ? String(i + 1) : null; };
const WAARDE = Array.from({ length: 60 }, (_, i) => ran(i)), HOORT = WAARDE.map(v => WAARDE.filter(w => w < v).length).map(v => v < 4 ? 0 : v < 12 ? 1 : v < 28 ? 2 : 3);
function eenheden(g, S) {
  const n = S.n ?? 1, K = g.K, t = S.stil ? 0 : g.t; g.kader(460, 404, () => { vlak(g, '#f7f9fc', 0, 0, 460, 300); M.EENHEID.forEach((v, i) => { const y = NY(i), aan = i < n, r = 13 + i * 3; g.lijn([[62, y], [236, 150]], aan ? KL[i] : '#b8c1ce', 3 + i); [[-1, -1], [-1.1, .8], [.3, -1.5], [.3, 1.5]].forEach(([a, b]) => g.lijn([[62, y], [62 + a * r * 1.3, y + b * r]], aan ? KL[i] : '#b8c1ce', 4)); g.bol(62, y, r, aan ? KL[i] : '#d5dbe4', INK, 1.8); mid(g, S.vraag && S.verberg ? '?' : String(v), 62, y + 5, 14, aan ? '#fff' : INK); if (aan && !S.vraag) { const f = (t * .9 + i * .25) % 1; g.bol(meng(66 + r, 236, f), meng(y, 150, f), 7, '#ffc21a', INK, 1.2); } });
    ovaal(g, 344, 150, 110, 136, '#f6e4cf', INK, 2.4); for (let k = 0; k < 60; k++) { const r = 12.6 * Math.sqrt(k + .5), a = k * 2.4, e = HOORT[k], aan = e < n; g.bol(344 + Math.cos(a) * r, 150 + Math.sin(a) * r * 1.24, 9.6 + (aan && !S.stil ? Math.sin(t * 5) * .6 : 0), aan ? KL[e] : '#ecd9d4', INK, 1.1); } const k = M.vezels(n); g.vak(14, 306, 300, 24, 6, '#fff', INK, 1.6); if (!S.vraag) { g.vak(14, 306, 300 * k / 60, 24, 6, '#e0574b', null); g.tekst(`${k} van 60 vezels`, 324, 323, { grootte: 14 }); } balk(g, 344, 58); g.tekst(S.vraag ? 'Het getal is het aantal spiervezels per eenheid.' : 'Tik op een zenuwcel. Kleinere eenheden doen altijd eerst mee.', 14, 379, { grootte: 14, vet: false, max: 436 }); void K; });
}

/* ---------- arm buigen en strekken ---------- */
function armproef(g, S) {
  const h = S.hoek ?? 60, w = S.wie || 'bi', A = M.arm(h), m0 = M.arm(5), m1 = M.arm(130), pct = (v, a, b) => klem((v - Math.min(a, b)) / Math.abs(a - b)); g.kader(460, 404, () => { vlak(g, '#f7f9fc', 0, 0, 460, 330); armbeeld(g, h, S.vraag && !S.toon ? {} : { bi: w === 'bi', tri: w === 'tri' }); if (S.vraag) { balk(g, 338, 64); return g.tekst(S.zin || 'Welke spier trekt samen?', 14, 376, { grootte: 16 }); }
    [['buigspier', A.bi, pct(A.bi, m0.bi, m1.bi), w === 'bi'], ['strekspier', A.tri, pct(A.tri, m0.tri, m1.tri), w === 'tri']].forEach(([n, , p, aan], i) => { const y = 236 + i * 44; g.tekst(`${n}${aan ? ' trekt' : ''}`, 316, y, { grootte: 14, kleur: aan ? g.K.rood : INK }); g.vak(316, y + 7, 134, 16, 5, '#fff', INK, 1.3); g.vak(316, y + 7, 30 + 104 * p, 16, 5, aan ? '#e0463c' : '#d99a92', null); }); balk(g, 338, 64); g.tekst(w === 'bi' ? 'De buigspier verkort. De strekspier wordt uitgerekt.' : 'De strekspier verkort. De buigspier wordt uitgerekt.', 14, 366, { grootte: 15 }); g.tekst('De balk is de lengte van de spier.', 14, 389, { grootte: 14, vet: false }); });
}

/* ---------- dwarsdoorsnede met kleuring (tikbaar) ---------- */
const VX = i => 48 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 26 - 8, VY = i => 44 + Math.floor(i / 6) * 66;
export const raakVezel = (x, y) => { for (let i = 0; i < 24; i++) if (Math.hypot(x - VX(i), y - VY(i)) < 33) return M.DOORSNEDE[i]; return null; };
const VK = { S: '#8a2f2a', F: '#f1c4ba' };
function doorsnede(g, S) {
  const s = S.s || M.DOORSNEDE, k = S.k; g.kader(460, 404, () => { vlak(g, '#fbf3ea', 0, 0, 460, 292); [...s].forEach((x, i) => { const cx = VX(i), cy = VY(i), P = Array.from({ length: 6 }, (_, q) => { const a = q / 6 * TAU + .5 + (i % 3) * .1; return [cx + Math.cos(a) * 35, cy + Math.sin(a) * 33]; }), c = g.ctx; c.beginPath(); P.forEach(p => c.lineTo(...p)); c.closePath(); c.fillStyle = VK[x]; c.fill(); c.strokeStyle = !S.vraag && k === x ? '#ffb300' : INK; c.lineWidth = !S.vraag && k === x ? 5 : 1.8; c.stroke(); (x === 'S' ? [0, 1, 2, 3] : [0]).forEach(q => { const a = q / 4 * TAU + .5; g.bol(cx + Math.cos(a) * 31, cy + Math.sin(a) * 29, 4, '#e0281e', INK, .8); }); });
    balk(g, 300, 102); if (S.vraag) return g.tekst(S.zin || 'Donker: langzame vezel. Licht: snelle vezel. Rode stip: haarvat.', 14, 346, { grootte: 15, max: 430 }); if (!k) return g.tekst('Tik op een vezel.', 14, 350, { grootte: 16 }); g.tekst(k === 'S' ? 'Langzame vezel (type I)' : 'Snelle vezel (type II)', 14, 326, { grootte: 18, kleur: g.K.vak }); g.tekst(k === 'S' ? 'Donker gekleurd: veel mitochondriën. Veel myoglobine en haarvaten. Wordt bijna niet moe.' : 'Licht gekleurd: weinig mitochondriën. Splitst ATP snel en levert veel kracht. Wordt snel moe.', 14, 350, { grootte: 14, vet: false, max: 436 }); });
}

/* ---------- spierweefsel herkennen ---------- */
function weefsels(g, S) { const c = g.ctx, t = S.stil ? 1 : g.t; g.kader(460, 200, () => { vlak(g, '#fff', 0, 0, 460, 200); c.save(); c.translate(14, 34); c.scale(1.5, 1.5); weefsel(g, S.k, 2, 8, 284, t); c.restore(); }); }

/* ---------- trekken en drukken aan bindweefsel (tikbaar) ---------- */
export const raakBind = (s, x, y) => x > 8 && x < 118 && y > 26 && y < 250 ? { ac: y < 138 ? 'trek' : 'druk' } : raakBlok(x - 24, y) ? { kijk: raakCel(s, x - 24, y) ? 'cel' : 'stof' } : null;
function bind(g, S) {
  const s = S.s || 'pees', W = M.BIND[s], ac = S.ac || 'los', i = M.ACTIE.indexOf(ac), k = ac === 'los' ? 0 : ac === 'trek' ? 1 : -1, v = k * (S.stil ? 1 : verloop(g.t % 6)); g.kader(460, 404, () => {
    vlak(g, '#f7f9fc', 0, 0, 460, 274); if (S.vraag) { g.ctx.save(); g.ctx.translate(-32, 0); blokje(g, s, v, g.t); g.ctx.restore(); balk(g, 282, 120); return g.tekst(S.zin || 'Een stukje bindweefsel, sterk vergroot.', 14, 330, { grootte: 16, max: 430 }); }
    g.ctx.save(); g.ctx.translate(S.kijk ? 24 : -32, 0); blokje(g, s, v, g.t, { licht: S.kijk }); g.ctx.restore();
    if (S.kijk) [['trek', 30, 1], ['druk', 144, -1]].forEach(([n, y, r]) => { const aan = ac === n; g.vak(12, y, 100, 100, 14, aan ? '#ffe3b0' : '#fff', INK, aan ? 3 : 1.6); [-1, 1].forEach(q => { const a = y + 40 + q * (r > 0 ? 8 : 30), b = y + 40 + q * (r > 0 ? 30 : 8); g.pijl(62, a, 62, b, '#b3261e', 5); }); mid(g, r > 0 ? 'trekken' : 'drukken', 62, y + 92, 15); });
    balk(g, 282, 120); g.tekst(W.naam[0].toUpperCase() + W.naam.slice(1), 14, 306, { grootte: 18, kleur: g.K.vak }); [['stof', 'Tussencelstof', 330], ['cel', 'Cellen', 368]].forEach(([q, n, y]) => { if (S.kijk === q) g.vak(6, y - 16, 448, 36, 6, '#ffe3b0', null); g.tekst(n, 14, y, { grootte: 14 }); g.tekst(W[q][i], 14, y + 16, { grootte: 14, vet: false, max: 436 }); }); });
}
void F; void ACT; void doorzicht;
export const SCENES = { sarc, knop, prikkel, eenheden, armproef, doorsnede, weefsels, bind, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
