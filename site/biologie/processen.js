/* =====================================================================
   processen.js – wat gebeurt er echt in een orgaan of cel?
   Bewegende doorsneden voor de bovenbouwlabs biologie. ES-module zonder eigen
   toestand; g = tekengereedschap uit labschil.js. Alles wordt getekend in een
   vlak van 460 × 330: bovenaan het bloed, daaronder de cel.

     PROCES[id] = { l: duur in s, org, naam, s: [[begin, zin], …], teken(g, t, o) }
     proces(g, S)            groot, met orgaan en uitleg per stap (S.id, S.r, S.stap)
     venster(g, id, x, y, w, h, o)   klein, voor in een schema
     laadOrganen()           wacht tot de orgaantekeningen er zijn
   Schematisch en niet op schaal. Orgaantekeningen: TogoTV, zie ORGANEN.
   ===================================================================== */
import { deeltje, receptor } from '../gedeeld/celmembraan.js';

const klem = x => Math.max(0, Math.min(1, x));
const F = (t, a, b) => { const x = klem((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const meng = (a, b, f) => a + (b - a) * f, TAU = Math.PI * 2;
const INK = '#16233b';

/* ---------- orgaantekeningen ---------- */
const togo = (f, naam, wie, nr) => ({ f: new URL(`organen/${f}.webp`, import.meta.url).href, naam, titel: naam[0].toUpperCase() + naam.slice(1) + ' (tekening)', maker: `${wie}, TogoTV © DBCLS`, licentie: 'CC BY 4.0', licentieUrl: 'https://creativecommons.org/licenses/by/4.0/', bewerking: 'verkleind', bron: `https://doi.org/10.7875/togopic.${nr}` });
export const ORGANEN = {
  alvleesklier: togo('alvleesklier', 'alvleesklier', '@riv7', '2014.21'), lever: togo('lever', 'lever', '@riv7', '2014.7'), nieren: togo('nieren', 'nieren', '@riv7', '2014.16'),
  hersenen: togo('hersenen', 'hersenen', 'erico', '2021.023'), hypofyse: togo('hypofyse', 'hypofyse', '@riv7', '2014.33'), schildklier: togo('schildklier', 'schildklier', '@riv7', '2014.4'),
  bijnier: togo('bijnier', 'bijnier', '@riv7', '2014.28'), bot: togo('bot', 'bot', '@riv7', '2014.8'), baarmoeder: togo('baarmoeder', 'baarmoeder', '@riv7', '2014.11'), spier: togo('spier', 'spier', '@riv7', '2014.9')
};
const IMG = {};
export function laadOrganen() {
  const klaar = Promise.all(Object.entries(ORGANEN).map(([k, o]) => new Promise(r => { const i = IMG[k] = new Image(); i.onload = i.onerror = r; i.src = o.f; })));
  return Promise.race([klaar, new Promise(r => setTimeout(r, 4000))]);
}
export function orgaan(g, id, x, y, w, h) { const i = IMG[id]; if (!i?.naturalWidth) return; const s = Math.min(w / i.naturalWidth, h / i.naturalHeight); g.ctx.drawImage(i, x + (w - i.naturalWidth * s) / 2, y + (h - i.naturalHeight * s) / 2, i.naturalWidth * s, i.naturalHeight * s); }

/* ---------- bouwstenen ---------- */
const ovaal = (g, x, y, a, b, vul, rand = INK, dik = 1.3, hoek = 0) => { const c = g.ctx; c.beginPath(); c.ellipse(x, y, Math.max(.5, a), Math.max(.5, b), hoek, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
function rodecel(g, x, y, s = 1, kleur = '#d9483f') { ovaal(g, x, y, 18 * s, 12 * s, kleur, '#8e2a24', 1.4); ovaal(g, x, y + s, 9 * s, 5 * s, 'rgba(110,20,16,.32)', null); }
function wand(g, y) { for (let x = -40; x < 470; x += 92) { g.vak(x, y, 88, 9, 4, '#f3b3ab', '#b9675d', 1.2); ovaal(g, x + 44, y + 4.5, 13, 3.6, '#a0524a', null); } }
/** Haarvat bovenin beeld, y van 0 tot 80. */
function vat(g, t, { h = 70, n = 4, kleur } = {}) { const c = g.ctx; c.fillStyle = '#fdeae6'; c.fillRect(0, 0, 460, h); for (let i = 0; i < n; i++) rodecel(g, ((i * 560 / n + t * 30) % 560) - 50, 16 + (i * 29) % Math.max(20, h - 32), .95, kleur); wand(g, h); }
const weefsel = g => { g.ctx.fillStyle = '#fbf6ec'; g.ctx.fillRect(0, 0, 460, 330); };
function cel(g, x, y, w, h, kleur = '#fdf6df', r = 26) { g.vak(x, y, w, h, r, kleur, '#c99a3c', 8); g.vak(x, y, w, h, r, null, '#fff1c4', 3); }
function kern(g, x, y, r = 36, aan = 0) {
  ovaal(g, x, y, r * 1.15, r, '#ead9f4', '#8a5a9e', 2.5); const L = d => Array.from({ length: 25 }, (_, i) => [x - r * .8 + i * r * 1.6 / 24, y + Math.sin(i * .75 + d) * r * .24]);
  g.lijn(L(0), '#6d28d9', 2.2); g.lijn(L(Math.PI), '#b79ae0', 2.2); if (aan) g.lijn(L(0).slice(8, 8 + Math.round(aan * 9)), '#f0901e', 5);
}
function mito(g, x, y, s = 1, act = 0, t = 0) {
  if (act) { ovaal(g, x, y, 35 * s + Math.sin(t * 5) * 2, 23 * s + Math.sin(t * 5) * 2, `rgba(245,150,40,${.35 * act})`, null); }
  ovaal(g, x, y, 28 * s, 16 * s, '#e58a6d', '#8e3f2a', 1.8); g.lijn(Array.from({ length: 11 }, (_, i) => [x + (-20 + i * 4) * s, y + (i % 2 ? -8 : 8) * s * (1 - Math.abs(i - 5) / 8)]), '#fbd9c6', 2.6 * s);
}
const HK = { insuline: '#4aa8dc', glucagon: '#e58a2e', PTH: '#8e5bd0', calcitonine: '#2a9d8f', ADH: '#3f7fd6', epo: '#d6568f', oxytocine: '#d6568f', TRH: '#8e5bd0', TSH: '#4aa8dc', CRH: '#8e5bd0', ACTH: '#4aa8dc', signaal: '#7a8a2e', adrenaline: '#d6336c', noradrenaline: '#1f9e8f' };
export function hormoon(g, x, y, soort, s = 1) {
  if (soort === 'cortisol') { const z = (cx, cy, n, r, d = 0) => { const c = g.ctx; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(cx + r * Math.cos(i * TAU / n + d), cy + r * Math.sin(i * TAU / n + d)); c.closePath(); c.fillStyle = '#f4a23a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.1; c.stroke(); }; z(x - 9 * s, y + 3 * s, 6, 5.5 * s, Math.PI / 6); z(x, y + 3 * s, 6, 5.5 * s, Math.PI / 6); z(x + 5 * s, y - 5 * s, 6, 5.5 * s, Math.PI / 6); z(x + 13 * s, y - 5 * s, 5, 4.8 * s); return; }
  if (soort === 'T4') { g.lijn([[x - 6 * s, y], [x + 6 * s, y]], INK, 2); [-6, 6].forEach(d => { g.bol(x + d * s, y, 5 * s, '#a9da8e'); g.bol(x + d * 1.7 * s, y - 5 * s, 3 * s, '#6d28d9', null); g.bol(x + d * 1.7 * s, y + 5 * s, 3 * s, '#6d28d9', null); }); return; }
  g.vak(x - 9 * s, y - 5.5 * s, 18 * s, 11 * s, 5.5 * s, HK[soort] || '#4aa8dc', INK, 1.2);
}
function blaasje(g, x, y, soort, r = 15) { g.bol(x, y, r, '#fff', '#c99a3c', 3); [[-5, -4], [5, -3], [0, 6]].forEach(([a, b]) => hormoon(g, x + a * r / 15, y + b * r / 15, soort, .5 * r / 15)); }
/** Poort in een liggend membraan op hoogte y. */
function kanaal(g, x, y, open, kleur, stop) { const d = open ? 7 : 1.5; g.ctx.fillStyle = '#fffdf6'; g.ctx.fillRect(x - d, y - 9, d * 2, 18); [-1, 1].forEach(s => g.vak(s < 0 ? x - d - 9 : x + d, y - 13, 9, 26, 4, kleur, INK, 1.3)); if (stop) g.bol(x, y + 17, 6, '#f0b41e'); }
const messenger = (g, t, x, y, a, n = 12, bw = 170, bh = 90) => { for (let k = 0; k < n; k++) { const f = F(t, a + k * .1, a + 1.6 + k * .1); if (f > .02) g.bol(x + f * (((k * 53) % bw) - bw / 2) + Math.sin(t * 2 + k) * 3, y + f * (14 + (k * 37) % bh) + Math.cos(t * 2 + k) * 3, 4.5, '#f0b41e'); } };
const label = (g, o, tx, x, y, x2, y2, u = 'center') => { if (o.mini) return; if (x2 !== undefined) g.lijn([[x, y - 4], [x2, y2]], INK, 1.2); g.tekst(tx, x, y, { uitlijn: u, grootte: 13, achter: true }); };
/** Blaasjes gaan naar het membraan (y = 104), versmelten en geven hormoon af aan het bloed. */
function afgifte(g, t, soort, t0, { n = 4, x0 = 230, y0 = 226, tempo = .6 } = {}) {
  const xs = [96, 186, 276, 366, 140, 320];
  for (let i = 0; i < 6; i++) {
    const rx = x0 - 66 + (i % 3) * 38, ry = y0 + Math.floor(i / 3) * 34, tt = t - t0 - i * tempo; if (i >= n || tt < 0) { blaasje(g, rx + Math.sin(t + i) * 2, ry + Math.cos(t * .8 + i) * 2, soort); continue; }
    const f = F(tt, 0, 1.7), x = meng(rx, xs[i], f), y = meng(ry, 122, f);
    if (tt < 1.8) { blaasje(g, x, y, soort); continue; }
    const p = F(tt, 1.8, 2.8), c = g.ctx; c.beginPath(); c.arc(x, 104 + 17 * (1 - p), 15, -.5 + p * .5, Math.PI + .5 - p * .5); c.strokeStyle = '#c99a3c'; c.lineWidth = 6 * (1 - p) + .1; if (p < .95) c.stroke(); if (p < .9) { c.fillStyle = '#fbf6ec'; c.fillRect(x - 10, 98, 20, 12); }
    for (let k = 0; k < 3; k++) { const q = F(tt, 1.9 + k * .25, 4 + k * .3), dr = Math.max(0, tt - 4 - k * .3) * 30; hormoon(g, x + (k - 1) * 12 * (1 + q) + dr, meng(114, 18 + k * 17, q), soort, .8); }
  }
}
const glu = (g, x, y, r = 8) => deeltje(g, x, y, 'glucose', r), ca = (g, x, y, r = 9) => deeltje(g, x, y, 'Ca', r);
const zweef = (t, i) => [Math.sin(t * .9 + i * 2.1) * 4, Math.cos(t * .8 + i * 1.7) * 4];
/* Bouwstenen die een lab ook in eigen processen gebruikt (bijv. hormonen/stress.js). */
export { vat, weefsel, cel, kern, blaasje, afgifte, kanaal, glu, ca };

/* ---------- bloed: de waarde zelf ---------- */
function bloedbeeld(g, t, r, tekenStof, aantal) {
  const c = g.ctx; c.fillStyle = '#fdeae6'; c.fillRect(0, 0, 460, 330); wand(g, 0); wand(g, 321);
  for (let i = 0; i < 8; i++) rodecel(g, ((i * 137 + t * 38) % 560) - 50, 52 + (i * 83) % 226, 1.5, tekenStof.rood?.(r));
  if (tekenStof.los) for (let i = 0; i < aantal; i++) tekenStof.los(((i * 97 + t * 38) % 500) - 20, 34 + (i * 61) % 262, i);
}
/* ---------- zenuwcel die hormoon afgeeft ---------- */
function zenuwcel(g, t, soort, { t0 = 6, n = 4, doel = 'bloed' } = {}, o = {}) {
  weefsel(g); vat(g, t); const as = [[96, 250], [160, 262], [230, 244], [288, 190], [330, 138]], c = g.ctx;
  [[-1, .2], [-.8, -.9], [.1, -1.1], [-.6, .9], [.5, .9]].forEach(([a, b]) => g.lijn([[84, 244], [84 + a * 52, 244 + b * 46], [84 + a * 72 + 6, 244 + b * 52 - 8]], '#c99a3c', 9)); [[-1, .2], [-.8, -.9], [.1, -1.1], [-.6, .9], [.5, .9]].forEach(([a, b]) => g.lijn([[84, 244], [84 + a * 52, 244 + b * 46], [84 + a * 72 + 6, 244 + b * 52 - 8]], '#fdf6df', 5));
  g.lijn(as, '#c99a3c', 24); ovaal(g, 330, 126, 62, 24, '#fdf6df', '#c99a3c', 5); g.lijn(as, '#fdf6df', 17); ovaal(g, 84, 244, 44, 38, '#fdf6df', '#c99a3c', 5); ovaal(g, 96, 247, 24, 14, '#fdf6df', null); ovaal(g, 330, 126, 58, 20, '#fdf6df', null); kern(g, 78, 242, 19, 1);
  const pad = f => { const u = Math.min(.999, f) * 4, i = Math.floor(u); return [meng(as[i][0], as[i + 1][0], u - i), meng(as[i][1], as[i + 1][1], u - i)]; };
  for (let i = 0; i < 5; i++) { const f = klem((t - i * .55) / 5); if (f > 0 && f < 1) { const [x, y] = pad(f); blaasje(g, x, y, soort, 9); } }
  if (t > t0 - 1.6 && t < t0 + 3) for (let k = 0; k < 3; k++) { const f = (t - t0 + 1.6 - k * .9) / 1.1; if (f > 0 && f < 1) { const [x, y] = pad(f); c.globalAlpha = .55; g.bol(x, y, 17, '#ffc21a', null); c.globalAlpha = 1; } }
  for (let i = 0; i < 5; i++) { const x = 288 + i * 21, tt = t - t0 - i * .45; if (i >= n || tt < 0) { if (t > i * .55 + 5 || t < .01 || i > 2 || t0 < 4) blaasje(g, x, 128, soort, 9); continue; } if (tt < .8) blaasje(g, x, meng(128, 112, F(tt, 0, .8)), soort, 9); for (let k = 0; k < 2; k++) { const q = F(tt, .8 + k * .3, 2.8 + k * .3), dr = Math.max(0, tt - 2.8 - k * .3) * 30; if (tt > .8) hormoon(g, x + dr + k * 9, meng(104, 20 + (i * 13 + k * 21) % 40, q), soort, .8); } }
  label(g, o, 'cellichaam', 84, 318); label(g, o, 'axon', 232, 284, 228, 256); label(g, o, 'uiteinde', 408, 170, 372, 140); void doel;
}
const kliercel = (g, t, o, kl = '#fdf6df') => { weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, kl); };
function klierAf(soort, start, kleur) { return (g, t, o) => { kliercel(g, t, o, kleur); kern(g, 366, 264, 34); afgifte(g, t, soort, start.t0, { n: o.weinig ? 1 : 5, x0: 200 }); start.fn?.(g, t, o); }; }

export const PROCES = {
  /* ===== de waarde in het bloed ===== */
  bloedGlucose: { l: 14, org: null, naam: 'bloed', s: o => [[0, o.r > 0 ? 'Er is veel glucose in het bloed, bijvoorbeeld na een maaltijd.' : 'Er is weinig glucose in het bloed, bijvoorbeeld na lang sporten.']], teken: (g, t, o) => bloedbeeld(g, t, o.r, { los: (x, y) => glu(g, x, y, 12) }, o.r > 0 ? 20 : 4) },
  bloedCa: { l: 14, org: null, naam: 'bloed', s: o => [[0, o.r > 0 ? 'Er zijn veel calciumionen in het bloed.' : 'Er zijn weinig calciumionen in het bloed.']], teken: (g, t, o) => bloedbeeld(g, t, o.r, { los: (x, y) => ca(g, x, y, 13) }, o.r > 0 ? 20 : 4) },
  bloedWater: { l: 14, org: null, naam: 'bloed', s: o => [[0, o.r > 0 ? 'Het bloed bevat veel opgeloste deeltjes en weinig water, bijvoorbeeld als je dorst hebt.' : 'Het bloed bevat veel water en weinig opgeloste deeltjes, bijvoorbeeld na veel drinken.']], teken: (g, t, o) => bloedbeeld(g, t, o.r, { los: (x, y, i) => deeltje(g, x, y, i % 4 < (o.r > 0 ? 3 : 1) ? (i % 2 ? 'Na' : 'Cl') : 'water', 12) }, 24) },
  bloedO2: { l: 14, org: null, naam: 'bloed', s: o => [[0, o.r > 0 ? 'De rode bloedcellen vervoeren veel zuurstof.' : 'Er is weinig zuurstof in het bloed, bijvoorbeeld hoog in de bergen.']], teken: (g, t, o) => { bloedbeeld(g, t, o.r, { rood: r => r > 0 ? '#e0463c' : '#8c3a55' }, 0); for (let i = 0; i < (o.r > 0 ? 8 : 2); i++) { const x = ((i * (o.r > 0 ? 137 : 411) + t * 38) % 560) - 50, y = 52 + (i * (o.r > 0 ? 83 : 249)) % 226; [0, 1, 2, 3].forEach(k => { const h = k * TAU / 4 + i * .7, a = Math.cos(h) * 17, b = Math.sin(h) * 11; g.bol(x + a - 3, y + b, 4.5, '#fff', '#b3261e'); g.bol(x + a + 3, y + b, 4.5, '#fff', '#b3261e'); }); } } },

  /* ===== glucose ===== */
  betaMeet: { l: 15, org: 'alvleesklier', naam: 'bètacel', s: [[0, 'Glucose gaat via een transporteiwit de bètacel in.'], [3.5, 'Mitochondriën verbranden glucose. Er komt veel ATP.'], [7.5, 'ATP sluit de K⁺-poorten. De binnenkant van de cel wordt minder negatief.'], [11.2, 'Daardoor gaan er Ca²⁺-poorten open.']], teken(g, t, o) {
    kliercel(g, t, o); kern(g, 392, 278, 28); const dicht = t > 8.4, caOpen = t > 11.6; kanaal(g, 96, 104, true, '#8cc4ec'); kanaal(g, 236, 104, !dicht, '#f3c069', dicht); kanaal(g, 360, 104, caOpen, '#a9da8e');
    for (let i = 0; i < 9; i++) { const f = klem((t - i * .75) / 3.4); if (f <= 0) glu(g, 30 + i * 24 + zweef(t, i)[0], 92 - (i % 2) * 24 + zweef(t, i)[1] * .6); else if (f < 1) glu(g, meng(meng(30 + i * 24, 96, klem(f * 3)), 130, klem(f * 1.5 - .5)), f < .33 ? 84 : meng(84, 236, (f - .33) / .67)); }
    mito(g, 140, 246, 1.5, F(t, 2.5, 4), t); mito(g, 214, 292, 1.1, F(t, 4, 5), t);
    for (let i = 0; i < 7; i++) { const f = F(t, 4 + i * .45, 6.4 + i * .45); if (f > 0) { const x = meng(150, i === 0 ? 236 : 190 + (i * 41) % 130, f), y = meng(240, i === 0 ? 132 : 160 + (i * 29) % 80, f); if (i || t < 8.3) g.vak(x - 16, y - 8, 32, 16, 8, '#f0b41e', INK, 1.1), g.tekst('ATP', x, y + 4, { uitlijn: 'center', grootte: 11 }); } }
    for (let i = 0; i < 5; i++) { const f = ((t * .3 + i / 5) % 1); if (!dicht) deeltje(g, 236 + Math.sin(i) * 3, meng(190, 86, f), 'K', 9); else deeltje(g, 200 + i * 19 + zweef(t, i)[0], 158 + (i % 2) * 22, 'K', 9); }
    for (let i = 0; i < 6; i++) { const f = caOpen ? klem((t - 11.6 - i * .4) / 2.4) : 0; ca(g, meng(322 + i * 18 + zweef(t, i)[0], 360 + (i - 2.5) * 16, f), f ? meng(90, 200 + (i % 3) * 22, f) : 90 - (i % 2) * 20); }
    label(g, o, 'glucose', 44, 134); label(g, o, 'K⁺-poort', 292, 136); label(g, o, 'Ca²⁺-poort', 398, 142); label(g, o, 'mitochondrion', 140, 286);
  } },
  betaAf: { l: 12, org: 'alvleesklier', naam: 'bètacel', s: [[0, 'Ca²⁺ stroomt de bètacel in.'], [2.8, 'Blaasjes met insuline gaan naar het celmembraan.'], [5.6, 'De blaasjes versmelten ermee. De insuline komt vrij.'], [8.6, 'Insuline gaat het haarvat in en reist mee met het bloed.']], teken(g, t, o) { klierAf('insuline', { t0: 2.4 })(g, t, o); kanaal(g, 414, 104, true, '#a9da8e'); for (let i = 0; i < 8; i++) { const f = klem((t - i * .3) / 2.2); if (f < 1 || i < 8) ca(g, meng(414, 250 + (i * 47) % 160, f), f < .01 ? 88 : meng(90, 176 + (i * 23) % 60, f), 8); } if (t < 3.2) label(g, o, 'insuline', 60, 196, 130, 220); label(g, o, 'Ca²⁺', 440, 142, 420, 112, 'right'); } },
  spier: { l: 15, org: 'spier', naam: 'spiercel', s: [[0, 'Insuline bindt aan een receptor op de spiercel.'], [3, 'Blaasjes met glucosepoortjes versmelten met het celmembraan.'], [6.8, 'Glucose stroomt door de poortjes naar binnen.'], [11, 'De cel rijgt glucose aan elkaar tot glycogeen.']], teken(g, t, o) {
    weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, '#fbe4dc'); for (let y = 290; y < 330; y += 13) g.lijn([[24, y], [436, y]], '#e7a797', 5); kern(g, 60, 262, 24);
    [70, 118].forEach((x, i) => { receptor(g, { x, y: 101, bezet: t > 2 + i * .5 }); hormoon(g, x, meng(30, 84, F(t, .3 + i * .5, 2 + i * .5)), 'insuline'); }); if (t > 2.2 && t < 5) [0, 1, 2].forEach(i => { const f = (t - 2.2 - i * .3) / 1.4; if (f > 0 && f < 1) g.bol(meng(94, 210 + i * 60, f), meng(118, 210, f), 5, '#f0b41e'); });
    [210, 292, 374].forEach((x, i) => { const f = F(t, 3.4 + i * .5, 5.4 + i * .5); if (f < 1) { const y = meng(212, 118, f); g.bol(x, y, 17, '#fff', '#c99a3c', 3); g.vak(x - 9, y - 8, 7, 16, 3, '#8cc4ec'); g.vak(x + 2, y - 8, 7, 16, 3, '#8cc4ec'); } else kanaal(g, x, 104, true, '#8cc4ec'); });
    const keten = []; for (let i = 0; i < 12; i++) { const s = 6.6 + i * .42, f = klem((t - s) / 2.2), px = [210, 292, 374][i % 3], q = F(t, 11 + i * .22, 12 + i * .22), kx = 150 + i * 23, ky = 262 + Math.sin(i * .9) * 14; const x = f ? meng(meng(px, 130 + (i * 71) % 290, f), kx, q) : 160 + (i * 67) % 280 + zweef(t, i)[0], y = f ? meng(meng(92, 170 + (i * 37) % 60, f), ky, q) : 90 - (i % 3) * 22; if (q > .9) keten.push([kx, ky]); glu(g, x, y, 9); }
    if (keten.length > 1) { g.lijn(keten, INK, 3); keten.forEach(p => glu(g, ...p, 9)); }
    label(g, o, 'insuline', 40, 140, 66, 104, 'left'); label(g, o, 'glucosepoortje', 382, 150); if (t > 11.5) label(g, o, 'glycogeen', 270, 300);
  } },
  alfaMeet: { l: 10, org: 'alvleesklier', naam: 'alfacel', s: [[0, 'Er is weinig glucose in het bloed.'], [3, 'Er gaat ook weinig glucose de alfacel in.'], [6, 'De alfacel wordt nu actief. Hoe dat precies gaat, is nog niet helemaal bekend.']], teken(g, t, o) { kliercel(g, t, o, '#fdf0dc'); kern(g, 380, 262, 32); kanaal(g, 120, 104, true, '#8cc4ec'); [[0, 40], [3, 330]].forEach(([s, x], i) => { const f = klem((t - s) / 4); glu(g, f < .4 ? meng(x, 120, f / .4) : 120 + (f - .4) * 40, f < .4 ? 84 : meng(84, 220, (f - .4) / .6), 9); }); mito(g, 176, 266, 1.3); for (let i = 0; i < 6; i++) blaasje(g, 230 + (i % 3) * 38, 180 + Math.floor(i / 3) * 40 + Math.sin(t * (t > 6 ? 5 : 1) + i) * (t > 6 ? 4 : 1), 'glucagon'); label(g, o, 'weinig glucose', 66, 150); label(g, o, 'blaasjes met glucagon', 270, 262); } },
  alfaAf: { l: 11, org: 'alvleesklier', naam: 'alfacel', s: [[0, 'Blaasjes met glucagon gaan naar het celmembraan.'], [3.4, 'Ze versmelten ermee. Glucagon komt vrij.'], [7, 'Het bloed brengt glucagon naar de lever.']], teken: klierAf('glucagon', { t0: .4 }, '#fdf0dc') },
  leverAf: { l: 15, org: 'lever', naam: 'levercel', s: [[0, 'Glucagon bindt aan een receptor op de levercel.'], [3, 'In de cel ontstaat second messenger. Die zet enzymen aan.'], [6.4, 'Enzymen knippen glucose van de glycogeenketen af.'], [10, 'Glucose gaat door poortjes naar het bloed.']], teken(g, t, o) {
    weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, '#f8e3d0'); kern(g, 60, 270, 26); [80, 130].forEach((x, i) => { receptor(g, { x, y: 101, bezet: t > 2 + i * .4 }); hormoon(g, x, meng(26, 84, F(t, .3 + i * .4, 2 + i * .4)), 'glucagon'); }); messenger(g, t, 130, 116, 2.8, 12, 180, 80); [300, 380].forEach(x => kanaal(g, x, 104, true, '#8cc4ec'));
    const n = 14; for (let i = n - 1; i >= 0; i--) { const kx = 130 + i * 21, ky = 268 + Math.sin(i * .9) * 14, s = 6.4 + (n - 1 - i) * .42, a = klem((t - s) / 1.4), b = klem((t - s - 1.4) / 2), px = i % 2 ? 300 : 380; if (a === 0 && i) g.lijn([[kx, ky], [130 + (i - 1) * 21, 268 + Math.sin((i - 1) * .9) * 14]], INK, 3); glu(g, a ? (b ? meng(px, px + 20, b) + Math.max(0, t - s - 3.4) * 30 : meng(kx, px, a)) : kx, a ? (b ? meng(136, 24 + (i * 17) % 36, b) : meng(ky, 136, a)) : ky, 9); }
    const k = Math.min(n - 1, Math.max(0, (t - 6.2) / .42)), ex = 130 + (n - 1 - k) * 21; if (t > 4.6) { const c = g.ctx, m = .25 + .2 * Math.sin(t * 9); c.beginPath(); c.moveTo(ex + 18, 246); c.arc(ex + 18, 246, 17, Math.PI * .75 + m, Math.PI * .75 - m + TAU); c.closePath(); c.fillStyle = '#7fc97f'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); }
    label(g, o, 'glucagon', 34, 140, 74, 104, 'left'); if (t < 11) label(g, o, 'glycogeen', 230, 310); if (t > 4.6 && t < 10) label(g, o, 'enzym', Math.min(420, ex + 46), 226);
  } },

  /* ===== calcium ===== */
  caMeetLaag: { l: 12, org: 'schildklier', naam: 'cel van een bijschildklier', s: [[0, 'Bij genoeg Ca²⁺ zitten de receptoren vol. Dat remt de afgifte van PTH.'], [4.5, 'Nu daalt de hoeveelheid Ca²⁺. De receptoren raken leeg.'], [8, 'De rem valt weg. De blaasjes met PTH mogen naar buiten.']], teken(g, t, o) { kliercel(g, t, o, '#f3ecfb'); kern(g, 380, 262, 32); for (let i = 0; i < 8; i++) { g.ctx.globalAlpha = i < 2 ? 1 : 1 - F(t, 3.6 + i * .15, 5 + i * .2); ca(g, ((i * 67 + t * 30) % 500) - 20, 18 + (i * 23) % 38, 9); g.ctx.globalAlpha = 1; } [80, 160, 240, 320].forEach((x, i) => { const los = t > 4.6 + i * .7; receptor(g, { x, y: 101, bezet: !los }); const f = F(t, 4.6 + i * .7, 7 + i * .7); ca(g, x + f * 170, meng(86, 26 + i * 9, f), 9); if (!los) { g.lijn([[x, 114], [x, 150]], '#b3261e', 3); g.lijn([[x - 9, 150], [x + 9, 150]], '#b3261e', 3); } }); for (let i = 0; i < 6; i++) { const w = t > 8 ? F(t, 8 + i * .2, 10.5 + i * .2) * 60 : 0; blaasje(g, 120 + (i % 3) * 76, 196 + Math.floor(i / 3) * 44 - w, 'PTH'); } label(g, o, t < 5 ? 'remming' : 'receptor leeg', 420, 140, 330, 108, 'right'); } },
  pthAf: { l: 11, org: 'schildklier', naam: 'cel van een bijschildklier', s: [[0, 'Blaasjes met PTH gaan naar het celmembraan.'], [3.4, 'Ze versmelten ermee. PTH komt vrij.'], [7, 'Het bloed brengt PTH naar bot en nieren.']], teken: klierAf('PTH', { t0: .4 }, '#f3ecfb') },
  botAf: { l: 16, org: 'bot', naam: 'bot', s: [[0, 'PTH bindt aan een osteoblast.'], [3.2, 'Die geeft een signaalstof af. Een osteoclast wordt daardoor actief.'], [6.8, 'De osteoclast maakt zuur (H⁺). Het lost het botmineraal op.'], [11, 'Ca²⁺ komt vrij en gaat naar het bloed.']], teken: (g, t, o) => botbeeld(g, t, o, 'af') },
  caMeetHoog: { l: 9, org: 'schildklier', naam: 'C-cel in de schildklier', s: [[0, 'Er is veel Ca²⁺ in het bloed. Het bindt aan receptoren op de C-cellen.'], [4.5, 'Dat zet de cel aan tot afgifte van calcitonine.']], teken(g, t, o) { kliercel(g, t, o, '#e8f6f3'); kern(g, 380, 262, 32); for (let i = 0; i < 9; i++) ca(g, ((i * 61 + t * 30) % 500) - 20, 18 + (i * 23) % 40, 9); [80, 160, 240, 320].forEach((x, i) => { const s = .5 + i * .7; receptor(g, { x, y: 101, bezet: t > s + 1.4 }); ca(g, meng(x - 50, x, F(t, s, s + 1.4)), meng(34, 86, F(t, s, s + 1.4)), 9); }); if (t > 4) messenger(g, t, 200, 114, 4, 12, 260, 60); for (let i = 0; i < 6; i++) blaasje(g, 120 + (i % 3) * 76, 210 + Math.floor(i / 3) * 42 - F(t, 6 + i * .2, 8.5 + i * .2) * 50, 'calcitonine'); } },
  calcitonineAf: { l: 11, org: 'schildklier', naam: 'C-cel in de schildklier', s: [[0, 'Blaasjes met calcitonine gaan naar het celmembraan.'], [3.4, 'Ze versmelten ermee. Calcitonine komt vrij.'], [7, 'Het bloed brengt calcitonine naar het bot.']], teken: klierAf('calcitonine', { t0: .4 }, '#e8f6f3') },
  botOp: { l: 14, org: 'bot', naam: 'bot', s: [[0, 'Calcitonine bindt aan de osteoclast.'], [3.4, 'De osteoclast laat los en stopt met afbreken.'], [7.4, 'Osteoblasten bouwen door. Ca²⁺ wordt vastgelegd in nieuw bot.']], teken: (g, t, o) => botbeeld(g, t, o, 'op') },

  /* ===== water ===== */
  osmo: { l: 13, org: 'hersenen', naam: 'osmoreceptor in de hypothalamus', s: o => o.r > 0 ? [[0, 'Buiten de cel zijn veel opgeloste deeltjes. Water gaat door osmose de cel uit.'], [4, 'De cel krimpt.'], [6.6, 'Daardoor gaan poorten in het membraan open. Na⁺ stroomt naar binnen.'], [9.4, 'De cel stuurt meer impulsen.']] : [[0, 'Buiten de cel is veel water. Water gaat door osmose de cel in.'], [4, 'De cel zwelt op.'], [6.6, 'De poorten in het membraan blijven dicht.'], [9.4, 'De cel stuurt minder impulsen.']], teken(g, t, o) {
    const h = o.r > 0; g.ctx.fillStyle = h ? '#f1f5fb' : '#e6f2fc'; g.ctx.fillRect(0, 0, 460, 330); for (let i = 0; i < (h ? 26 : 8); i++) { const x = 20 + (i * 83) % 420, y = 18 + (i * 47) % 300; if (Math.hypot((x - 190) / 1.35, y - 165) > 116 && !(x > 280 && Math.abs(y - 165) < 34)) deeltje(g, x + zweef(t, i)[0], y + zweef(t, i)[1], i % 2 ? 'Na' : 'Cl', 10); }
    const s = 1 + (h ? -.24 : .1) * F(t, 1.5, 6), rx = 122 * s, ry = 96 * s, c = g.ctx; g.lijn([[190, 165], [470, 165]], '#c99a3c', 30); ovaal(g, 190, 165, rx, ry, '#fdf6df', '#c99a3c', 8); g.lijn([[210, 165], [470, 165]], '#fdf6df', 22); kern(g, 180, 172, 34);
    if (!o.mini && h) { ovaal(g, 190, 165, 122, 96, null, '#9aa5b8', 1.5); }
    for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + .3; if (Math.abs(Math.sin(a)) < .3 && Math.cos(a) > 0) continue; const f = (t * .35 + i / 10) % 1; if (t > 7) continue; const r = h ? meng(.75, 1.4, f) : meng(1.45, .8, f); deeltje(g, 190 + Math.cos(a) * rx * r, 165 + Math.sin(a) * ry * r, 'water', 11); }
    const open = h && t > 6.8; [-2.2, -.9].forEach((a, j) => { const x = 190 + Math.cos(a) * rx, y = 165 + Math.sin(a) * ry; c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2); kanaal(g, 0, 0, open, '#a9da8e'); c.restore(); if (open) for (let i = 0; i < 3; i++) { const f = (t * .5 + i / 3) % 1, r = meng(1.35, .6, f); deeltje(g, 190 + Math.cos(a) * rx * r, 165 + Math.sin(a) * ry * r, 'Na', 10); } void j; });
    const tempo = t > 9 ? (h ? .55 : 3) : 1.4; const f = (t % tempo) / Math.min(tempo, 1.1); for (let k = 0; k < 3; k++) { const q = f - k * tempo / 1.1; const p = h && t > 9 ? ((t * 1.1 + k / 2) % 1) : k ? 2 : q; if (p >= 0 && p < 1) { c.globalAlpha = .7; g.bol(meng(300, 460, p), 165, 14, '#ffc21a', null); c.globalAlpha = 1; } }
    label(g, o, 'axon', 390, 204); if (open) label(g, o, 'poort open', 190, 24);
  } },
  adhAf: { l: 13, org: 'hersenen', naam: 'zenuwcel van hypothalamus naar hypofyse', s: o => [[0, 'ADH wordt gemaakt in het cellichaam, in de hypothalamus.'], [2.6, 'Blaasjes met ADH gaan door het axon naar de achterkwab van de hypofyse.'], [5.4, o.r > 0 ? 'Bij elke impuls versmelten blaasjes. Er komt veel ADH vrij.' : 'Er komen weinig impulsen. Er komt weinig ADH vrij.'], [9, 'ADH gaat het bloed in, op weg naar de nieren.']], teken: (g, t, o) => zenuwcel(g, t, 'ADH', { n: o.r > 0 ? 5 : 1 }, o) },
  nierbuis: { l: 15, org: 'nieren', naam: 'cel van een verzamelbuisje', s: o => o.r > 0 ? [[0, 'ADH komt uit het bloed en bindt aan een receptor op de niercel.'], [3, 'In de cel ontstaat second messenger.'], [5.4, 'Blaasjes met waterpoortjes versmelten met het membraan bij de voorurine.'], [8.8, 'Water gaat uit de voorurine terug naar het bloed.']] : [[0, 'Er is weinig ADH in het bloed. De receptoren zijn leeg.'], [3.6, 'De cel haalt waterpoortjes uit het membraan terug.'], [8, 'Het water blijft in het buisje. Je plast veel en licht gekleurde urine.']], teken(g, t, o) {
    const h = o.r > 0, c = g.ctx; c.fillStyle = '#fdf3c4'; c.fillRect(0, 0, 460, 90); cel(g, -20, 86, 236, 150, '#eef4fb', 14); cel(g, 224, 86, 256, 150, '#eef4fb', 14); c.fillStyle = '#fdeae6'; c.fillRect(0, 262, 460, 68); wand(g, 254); for (let i = 0; i < 4; i++) rodecel(g, ((i * 140 + t * 30) % 560) - 50, 292 + (i * 17) % 24, .95); kern(g, 60, 168, 24); kern(g, 420, 168, 24);
    const X = [110, 164, 284, 338]; [60, 400].forEach((x, i) => { c.save(); c.translate(x, 238); c.scale(1, -1); receptor(g, { x: 0, y: 0, bezet: h && t > 2.2 }); c.restore(); if (h) hormoon(g, x, meng(310, 256, F(t, .4 + i * .3, 2.2)), 'ADH'); });
    if (h && t > 2.8) for (let k = 0; k < 16; k++) { const f = F(t, 2.8 + k * .08, 4.6 + k * .08), l = k % 2; g.bol(meng(l ? 60 : 400, l ? 80 + (k * 31) % 120 : 260 + (k * 37) % 130, f), meng(224, 130 + (k * 23) % 84, f), 4, '#f0b41e'); }
    X.forEach((x, i) => { const f = h ? F(t, 5.2 + i * .4, 7.2 + i * .4) : 1 - F(t, 3.6 + i * .5, 5.8 + i * .5); if (f > .98) kanaal(g, x, 86, true, '#4a86d8'); else { const y = meng(166, 100, f); g.bol(x, y, 15, '#fff', '#c99a3c', 3); g.vak(x - 8, y - 7, 6, 14, 3, '#4a86d8'); g.vak(x + 2, y - 7, 6, 14, 3, '#4a86d8'); } if (f > .98 && (!h || t > 8)) for (let k = 0; k < 4; k++) { const q = h ? klem((t - 8 - i * .2 - k * 1.4) / 3) : klem((t - k * 1.1) / 3); if (q > 0 && q < 1) deeltje(g, x + Math.sin(q * 6 + i) * 6, meng(70, 288, q), 'water', 11); } });
    for (let i = 0; i < 14; i++) deeltje(g, ((i * 47 + t * 14) % 480) - 10, 14 + (i * 19) % 48, i % 5 === 4 ? 'ureum' : 'water', 11);
    label(g, o, 'voorurine', 8, 62, undefined, undefined, 'left'); label(g, o, 'bloed', 8, 324, undefined, undefined, 'left'); label(g, o, 'waterpoortje', 224, 128);
  } },

  /* ===== zuurstof ===== */
  nierO2: { l: 13, org: 'nieren', naam: 'cel in de nier', s: o => o.r > 0 ? [[0, 'Het bloed brengt veel zuurstof naar de niercel.'], [3.4, 'Met zuurstof breekt de cel een regeleiwit steeds af.'], [8, 'Het gen voor epo staat daardoor bijna uit.']] : [[0, 'Het bloed brengt weinig zuurstof naar de niercel.'], [3.4, 'Zonder zuurstof wordt een regeleiwit niet afgebroken. Er komt steeds meer van.'], [8, 'Het regeleiwit gaat de kern in en zet het gen voor epo aan.']], teken(g, t, o) {
    const h = o.r > 0; weefsel(g); vat(g, t, { kleur: h ? '#e0463c' : '#8c3a55' }); cel(g, 14, 104, 432, 260, '#eef4fb'); kern(g, 330, 226, 54, h ? 0 : F(t, 10, 11.5)); const o2 = (x, y) => { g.bol(x - 5, y, 6, '#fff', '#b3261e', 2); g.bol(x + 5, y, 6, '#fff', '#b3261e', 2); };
    for (let i = 0; i < (h ? 8 : 1); i++) { const f = (t * .22 + i / 8) % 1; o2(60 + (i * 53) % 330, meng(40, 170 + (i * 31) % 90, f)); }
    for (let i = 0; i < 7; i++) { const s = 1.5 + i * .8, x = 60 + (i * 47) % 170, y = 160 + (i * 41) % 120; if (h) { const f = (t * .35 + i / 7) % 1; g.ctx.globalAlpha = 1 - f; for (let k = 0; k < 4; k++) g.bol(x + (k % 2 ? 1 : -1) * (5 + f * 16), y + (k < 2 ? -1 : 1) * (4 + f * 12), 6, '#7fc97f'); g.ctx.globalAlpha = 1; } else if (t > s) { const f = i < 3 ? F(t, 8 + i * .4, 10 + i * .4) : 0; const X = meng(x, 310 + i * 20, f), Y = meng(y, 210, f); [[-5, -4], [5, -4], [-5, 5], [5, 5]].forEach(([a, b]) => g.bol(X + a, Y + b, 7, '#7fc97f')); } }
    label(g, o, 'regeleiwit', 130, 316); label(g, o, h ? 'gen voor epo: uit' : 'gen voor epo', 330, 304);
  } },
  epoAf: { l: 13, org: 'nieren', naam: 'cel in de nier', s: o => o.r > 0 ? [[0, 'Het gen voor epo wordt weinig afgelezen.'], [5, 'Er gaat maar weinig epo naar het bloed.']] : [[0, 'Het gen voor epo wordt afgelezen. Er ontstaat mRNA.'], [3.6, 'Ribosomen maken met het mRNA het eiwit epo.'], [7.4, 'Epo gaat het bloed in, op weg naar het rode beenmerg.']], teken(g, t, o) {
    const h = o.r > 0; weefsel(g); vat(g, t, { kleur: h ? undefined : '#8c3a55' }); cel(g, 14, 104, 432, 260, '#eef4fb'); kern(g, 350, 240, 52, h ? .2 : 1); const n = h ? 1 : 3;
    for (let j = 0; j < n; j++) { const f = F(t, .4 + j * .7, 3 + j * .7), x = meng(350, 100 + j * 76, f), y = meng(236, 250 - j * 12, f); g.lijn(Array.from({ length: 9 }, (_, i) => [x - 28 + i * 7, y + Math.sin(i * 1.2) * 4]), '#e0691a', 3.5); if (t > 3.4 + j * .5) { const q = ((t - 3.4 - j * .5) * .5) % 1, rx = x - 26 + q * 52; ovaal(g, rx, y + 6, 13, 8, '#c9a37a'); ovaal(g, rx, y - 7, 10, 7, '#d8b48c'); } }
    for (let i = 0; i < (h ? 1 : 7); i++) { const s = 4.6 + i * .8, f = F(t, s, s + 2.8); if (t > s) hormoon(g, meng(100 + (i % 3) * 76, 70 + (i * 61) % 300, f) + Math.max(0, t - s - 2.8) * 30, meng(228, 20 + (i * 19) % 42, f), 'epo'); }
    label(g, o, 'mRNA', 350, 318, 350, 296); if (t > 4) label(g, o, 'ribosoom', 70, 296, 90, 262);
  } },
  beenmerg: { l: 16, org: 'bot', naam: 'rood beenmerg', s: o => o.r > 0 ? [[0, 'Er komt weinig epo aan in het rode beenmerg.'], [4, 'Een deel van de voorlopercellen sterft af.'], [9, 'Er komen minder nieuwe rode bloedcellen in het bloed.']] : [[0, 'Epo bindt aan voorlopercellen in het rode beenmerg.'], [3.2, 'Deze cellen blijven leven en delen vaker.'], [7, 'Ze vullen zich met hemoglobine. Daarna stoten ze hun kern uit.'], [11.4, 'De nieuwe rode bloedcellen gaan het bloed in.']], teken(g, t, o) {
    const h = o.r > 0, c = g.ctx; c.fillStyle = '#fbe9e4'; c.fillRect(0, 0, 460, 330); vat(g, t, { n: 3 }); [[30, 300, 34], [430, 310, 40], [250, 326, 30]].forEach(([x, y, r]) => g.bol(x, y, r, '#fdf3cf', '#e0c26a', 2));
    const n = h ? 2 : 6, rood = F(t, 7, 9.4), kl = `rgb(${Math.round(meng(150, 217, rood))},${Math.round(meng(130, 72, rood))},${Math.round(meng(200, 63, rood))})`;
    const start = [[110, 200], [230, 220], [350, 200]], eind = [[80, 170], [140, 232], [206, 168], [262, 246], [330, 170], [392, 232]];
    for (let i = 0; i < 6; i++) { const m = Math.floor(i / 2), d = F(t, 3.6 + m * .3, 6 + m * .3), leeft = !h || m === 0, sterf = h && !leeft ? F(t, 4 + m, 7.5 + m) : 0; if (h && i % 2 && m === 0 && d < .02) continue; const x = meng(start[m][0], eind[i][0], d), y = meng(start[m][1], eind[i][1], d), uit = F(t, 9.4 + (i % 3) * .25, 11 + (i % 3) * .25), weg = F(t, 11.6 + i * .25, 14 + i * .25);
      if (h && !leeft && i % 2) continue; c.globalAlpha = 1 - sterf; if (sterf > .1) for (let k = 0; k < 6; k++) g.bol(x + Math.cos(k) * 26 * sterf, y + Math.sin(k * 1.7) * 22 * sterf, 6, '#b9add6'); if (!leeft && sterf > .5) { c.globalAlpha = 1; continue; }
      const X = x + weg * 60, Y = meng(y, 34 + (i % 3) * 8, weg); if (uit > .5) rodecel(g, X, Y, meng(1.25, .95, uit)); else g.bol(X, Y, 24, kl, INK, 1.6); if (uit < 1) { g.bol(X + uit * 34, Y + uit * 26, meng(14, 9, Math.max(rood, uit)), '#5b3a94', INK, 1.2); } c.globalAlpha = 1; }
    if (!h || t < 5) (h ? [0] : [0, 1, 2]).forEach(m => { const f = F(t, .3 + m * .4, 2.6 + m * .4); if (t < 7) hormoon(g, start[m][0] - 60 * (1 - f), meng(30, start[m][1] - 28, f), 'epo'); });
    label(g, o, 'vetcel', 430, 316); if (t > 9.8 && t < 12 && !h) label(g, o, 'kern wordt uitgestoten', 230, 312);
  } },

  /* ===== bevalling ===== */
  druk: { l: 12, heel: true, org: 'baarmoeder', naam: 'baarmoeder', s: [[0, 'Het hoofdje van de baby drukt op de baarmoedermond.'], [4, 'De wand rekt uit. Rekreceptoren in de wand worden geprikkeld.'], [8, 'Zenuwen sturen impulsen naar de hypothalamus.']], teken: (g, t, o) => baarmoeder(g, t, o, false) },
  oxyAf: { l: 13, org: 'hersenen', naam: 'zenuwcel van hypothalamus naar hypofyse', s: [[0, 'Oxytocine wordt gemaakt in de hypothalamus.'], [2.6, 'Blaasjes gaan door het axon naar de achterkwab van de hypofyse.'], [5.4, 'Bij elke impuls versmelten blaasjes. Oxytocine komt vrij.'], [9, 'Het bloed brengt oxytocine naar de baarmoeder.']], teken: (g, t, o) => zenuwcel(g, t, 'oxytocine', { n: 5 }, o) },
  wee: { l: 15, heel: true, org: 'baarmoeder', naam: 'spiercel in de baarmoederwand', s: [[0, 'Oxytocine bindt aan spiercellen in de baarmoederwand.'], [3.2, 'In de cel komt Ca²⁺ vrij.'], [5.8, 'Eiwitdraden schuiven langs elkaar. De cel wordt korter.'], [10, 'Alle spiercellen trekken samen: een wee. De baby drukt harder op de baarmoedermond.']], teken(g, t, o) {
    if (t > 10) return baarmoeder(g, t - 10, o, true); weefsel(g); vat(g, t); const k = 1 - .3 * F(t, 6, 9), c = g.ctx, w = 206 * k, dik = 62 / Math.sqrt(k); c.beginPath(); c.moveTo(230 - w, 212); c.quadraticCurveTo(230, 212 - dik * 2.1, 230 + w, 212); c.quadraticCurveTo(230, 212 + dik * 2.1, 230 - w, 212); c.fillStyle = '#f6c6bd'; c.fill(); c.strokeStyle = '#c99a3c'; c.lineWidth = 7; c.stroke();
    [-30, 0, 30].forEach((dy, i) => { const L = 150 * k; g.lijn([[230 - L, 212 + dy], [230 - L * .15 * k, 212 + dy]], '#e0691a', 4); g.lijn([[230 + L, 212 + dy], [230 + L * .15 * k, 212 + dy]], '#e0691a', 4); g.lijn([[230 - 62, 218 + dy], [230 + 62, 218 + dy]], '#8e2a4f', 6); void i; }); ovaal(g, 230, 264, 34, 9, '#ead9f4', '#8a5a9e', 2);
    [170, 290].forEach((x, i) => { const y = 212 - dik * (1.02 - .22); receptor(g, { x: 230 + (x - 230) * k, y: y + 4, bezet: t > 2.2 }); hormoon(g, 230 + (x - 230) * k, meng(26, y - 12, F(t, .3 + i * .4, 2.2 + i * .2)), 'oxytocine'); });
    if (t > 3.2) for (let i = 0; i < 10; i++) { const f = F(t, 3.2 + i * .1, 5 + i * .1); ca(g, 230 + ((i * 59) % 240 - 120) * k * f, meng(262, 178 + (i * 29) % 72, f), 9); }
    label(g, o, 'eiwitdraden', 60, 306, 150, 232); label(g, o, 'Ca²⁺', 400, 306, 300, 236);
  } },

  /* ===== hypothalamus, hypofyse en klier ===== */
  trhAf: { l: 13, org: 'hersenen', naam: 'zenuwcel in de hypothalamus', s: [[0, 'Een zenuwcel in de hypothalamus maakt TRH.'], [2.6, 'Blaasjes met TRH gaan door het axon.'], [5.4, 'Bij een impuls komt TRH vrij in een klein bloedvat.'], [9, 'Dat bloedvat loopt meteen door naar de voorkwab van de hypofyse.']], teken: (g, t, o) => zenuwcel(g, t, 'TRH', { n: o.veel ? 5 : o.weinig ? 1 : 3 }, o) },
  crhAf: { l: 13, org: 'hersenen', naam: 'zenuwcel in de hypothalamus', s: [[0, 'Een zenuwcel in de hypothalamus maakt CRH.'], [2.6, 'Blaasjes met CRH gaan door het axon.'], [5.4, 'Bij stress komt CRH vrij in een klein bloedvat.'], [9, 'Dat bloedvat loopt meteen door naar de voorkwab van de hypofyse.']], teken: (g, t, o) => zenuwcel(g, t, 'CRH', { n: o.veel ? 5 : o.weinig ? 1 : 3 }, o) },
  tshAf: hypofysecel('TRH', 'TSH', 'de schildklier'), acthAf: hypofysecel('CRH', 'ACTH', 'de bijnierschors'),
  follikel: { l: 17, org: 'schildklier', naam: 'follikel in de schildklier', s: [[0, 'TSH bindt aan een cel van de schildklier.'], [3, 'De cel neemt jodium op uit het bloed.'], [6.6, 'In het follikel wordt jodium vastgemaakt aan een groot eiwit.'], [11, 'De cel knipt T₃ en T₄ van het eiwit los. Ze gaan naar het bloed.']], teken(g, t, o) {
    weefsel(g); vat(g, t); const c = g.ctx; c.fillStyle = '#f7d9e4'; c.fillRect(0, 214, 460, 116); [0, 1, 2, 3].forEach(i => { cel(g, 8 + i * 113, 104, 104, 112, '#fdf6df', 12); kern(g, 60 + i * 113, 178, 17); }); [34, 260].forEach((x, i) => { receptor(g, { x, y: 101, bezet: t > 2 }); hormoon(g, x, meng(26, 84, F(t, .3 + i * .3, 2)), 'TSH'); });
    const eiwit = Array.from({ length: 60 }, (_, i) => [14 + i * 7.4, 272 + Math.sin(i * .45) * 26]); g.lijn(eiwit, '#a8577e', 5); const plek = i => eiwit[4 + i * 6];
    for (let i = 0; i < 9; i++) { const a = F(t, 3 + i * .3, 5.4 + i * .3), b = F(t, 6.4 + i * .3, 8.4 + i * .3), [px, py] = plek(i), x = meng(40 + i * 48, px, b), y = a < 1 ? meng(30 + (i % 3) * 14, 234, a) : meng(234, py, b), los = i % 3 === 0 ? F(t, 11 + i * .3, 14 + i * .3) : 0; if (los > 0) hormoon(g, x + los * 10 + Math.max(0, t - 14 - i * .3) * 30, meng(py, 30 + i * 4, los), 'T4'); else g.bol(x, y, 6.5, '#6d28d9', '#fff', 1.4); }
    label(g, o, 'eiwit in het follikel', 230, 324); if (t < 5) label(g, o, 'jodium', 440, 96, 404, 34, 'right'); if (t > 12) label(g, o, 'T₃ en T₄', 90, 96);
  } },
  warmte: { l: 15, org: 'spier', naam: 'lichaamscel', s: [[0, 'T₃ en T₄ gaan de lichaamscel in, tot in de kern.'], [3.6, 'Daar zetten ze genen aan.'], [6.6, 'De cel maakt meer mitochondriën. Die verbranden meer brandstof.'], [10.6, 'Daarbij komt meer warmte vrij.']], teken(g, t, o) {
    weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, `rgb(253,${Math.round(meng(246, 222, F(t, 9, 13)))},${Math.round(meng(223, 190, F(t, 9, 13)))})`); kern(g, 110, 222, 46, F(t, 3.6, 5.4)); [0, 1].forEach(i => hormoon(g, meng(150 + i * 60, 96 + i * 32, F(t, .3 + i * .4, 3 + i * .4)), meng(30, 204 + i * 20, F(t, .3 + i * .4, 3 + i * .4)), 'T4'));
    [[230, 160, 0], [330, 236, 0], [240, 262, 6.6], [330, 160, 7.2], [408, 190, 7.8], [410, 286, 8.4]].forEach(([x, y, s]) => { const f = s ? F(t, s, s + 1) : 1; if (f > .05) mito(g, x, y, 1.15 * f, F(t, 8.6, 10.6), t); }); if (t > 10) for (let i = 0; i < 6; i++) { const f = (t * .4 + i / 6) % 1, x = 60 + i * 68; g.ctx.globalAlpha = 1 - f; g.lijn(Array.from({ length: 10 }, (_, k) => [x + Math.sin(k * .9 + t * 3) * 6, 150 - f * 60 - k * 5]), '#e0691a', 4); g.ctx.globalAlpha = 1; }
    label(g, o, 'mitochondrion', 330, 316); if (t > 3.6) label(g, o, 'gen aan', 110, 294);
  } },
  schors: { l: 14, org: 'bijnier', naam: 'cel in de bijnierschors', s: [[0, 'ACTH bindt aan een cel van de bijnierschors.'], [3.4, 'De cel maakt cortisol uit cholesterol. Dat ligt klaar in vetdruppels.'], [8, 'Cortisol is hydrofoob. Het gaat zonder blaasjes door het membraan naar het bloed.']], teken(g, t, o) {
    weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, '#fdf1d6'); kern(g, 380, 260, 32); [80, 140].forEach((x, i) => { receptor(g, { x, y: 101, bezet: t > 2 }); hormoon(g, x, meng(26, 84, F(t, .3 + i * .3, 2)), 'ACTH'); }); messenger(g, t, 110, 116, 2.4, 10, 150, 60); [[90, 240, 30], [150, 278, 24], [60, 296, 20]].forEach(([x, y, r], i) => g.bol(x, y, r * (1 - .35 * F(t, 4 + i, 10 + i)), '#fbe08a', '#c99a06', 2)); mito(g, 236, 258, 1.7, F(t, 3.6, 5), t);
    for (let i = 0; i < 7; i++) { const s = 4 + i * .8, a = F(t, s, s + 1.6), b = F(t, s + 1.6, s + 4.4); if (!a) continue; if (b === 0) { g.bol(meng(100, 230, a), 254, 7, '#fbe08a', '#c99a06', 1.5); } else hormoon(g, meng(250, 150 + (i * 67) % 260, b) + Math.max(0, t - s - 4.4) * 30, meng(250, 22 + (i * 17) % 36, b), 'cortisol'); }
    label(g, o, 'vetdruppel met cholesterol', 100, 324); if (t > 6) label(g, o, 'cortisol', 330, 160);
  } },
  leverCortisol: { l: 14, org: 'lever', naam: 'levercel', s: [[0, 'Cortisol gaat door het membraan en bindt aan een receptor in de cel.'], [4, 'Samen zetten ze in de kern genen aan voor enzymen.'], [8, 'Met die enzymen maakt de lever glucose, onder andere uit aminozuren.']], teken(g, t, o) {
    weefsel(g); vat(g, t); cel(g, 14, 104, 432, 260, '#f8e3d0'); kern(g, 110, 236, 50, F(t, 5.4, 7)); const a = F(t, .3, 2.6), b = F(t, 3, 5), x = meng(meng(180, 210, a), 110, b), y = meng(meng(26, 176, a), 222, b); receptor(g, { x: meng(210, 110, b), y: meng(196, 236, b), bezet: a > .95 }); hormoon(g, x, y, 'cortisol'); [330, 400].forEach(q => kanaal(g, q, 104, true, '#8cc4ec'));
    if (t > 7) [0, 1].forEach(i => { ovaal(g, 270 + i * 90, 222 + i * 24, 26 * F(t, 7, 8), 18 * F(t, 7, 8), '#7fc97f'); }); for (let i = 0; i < 9; i++) { const s = 8 + i * .5, f = F(t, s, s + 1), u = F(t, s + 1, s + 3), e = i % 2, ex = 270 + e * 90, ey = 222 + e * 24; if (t < 7) break; if (u > 0) glu(g, meng(ex, e ? 400 : 330, u) + Math.max(0, t - s - 3) * 30, meng(ey, 28 + (i * 13) % 32, u), 9); else g.vak(meng(210 + (i * 43) % 220, ex, f) - 6, meng(300 - (i % 2) * 14, ey, f) - 6, 12, 12, 3, '#c9b6e4', INK, 1.2); }
    if (t > 7) { label(g, o, 'aminozuren', 330, 322); label(g, o, 'enzym', 206, 212); }
  } }
};
function hypofysecel(rh, st, doel) {
  return { l: 13, org: 'hypofyse', naam: 'cel in de voorkwab van de hypofyse', s: [[0, `${rh} bindt aan een receptor op de hypofysecel.`], [3, 'In de cel ontstaat second messenger.'], [5.2, `Blaasjes met ${st} versmelten met het celmembraan.`], [9, `Het bloed brengt ${st} naar ${doel}.`]], teken(g, t, o) { kliercel(g, t, o, '#f9e3e6'); kern(g, 366, 264, 34); afgifte(g, t, st, 4.4, { n: o.veel ? 6 : o.weinig ? 1 : 4, x0: 230 }); [36, 424].forEach((x, i) => { receptor(g, { x, y: 101, bezet: t > 2 }); hormoon(g, x, meng(24, 84, F(t, .3 + i * .3, 2)), rh); messenger(g, t, x + (i ? -30 : 30), 114, 2.6, 7, 80, 60); }); label(g, o, rh, 54, 150, 40, 104); label(g, o, st, 300, 236, 250, 240); } };
}
/* ---------- bot: afbreken en opbouwen ---------- */
function botbeeld(g, t, o, wat) {
  const af = wat === 'af', c = g.ctx; weefsel(g); vat(g, t); const act = af ? F(t, 5, 7) : 1 - F(t, 3.4, 5), put = af ? 26 * F(t, 7, 14) + 6 : 26 - 22 * F(t, 7.6, 13), rand = x => 236 + put * Math.exp(-(((x - 320) / 62) ** 4));
  c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= 460; x += 6) c.lineTo(x, rand(x)); c.lineTo(460, 330); c.closePath(); c.fillStyle = '#efe2c4'; c.fill(); c.strokeStyle = '#a58a52'; c.lineWidth = 2.5; c.stroke(); for (let i = 0; i < 24; i++) { const x = 16 + (i * 41) % 436, y = 292 + (i * 17) % 34; ca(g, x, y, 7); } [[120, 300], [230, 306]].forEach(([x, y]) => { ovaal(g, x, y, 16, 7, '#d99a7c', '#8e5a3f', 1.4); });
  // osteoblasten schuiven bij opbouw naar het gat
  const sx = af ? 0 : 226 * F(t, 6, 8);
  [40, 92, 144].forEach((q, i) => { const x = q + sx; g.vak(x - 24, 190, 48, 42, 12, '#f2b8a0', '#a5583c', 2.2); ovaal(g, x, 212, 11, 9, '#7a4b9c', null); if (af) { receptor(g, { x, y: 190, bezet: t > 2 }); hormoon(g, x, meng(28, 174, F(t, .3 + i * .3, 2.2 + i * .1)), 'PTH'); } });
  // osteoclast
  const oy = af ? 0 : -26 * F(t, 3.4, 5.4) - 30 * F(t, 5.4, 7); c.globalAlpha = af ? 1 : 1 - .8 * F(t, 5.6, 7.4); c.beginPath(); c.moveTo(252, 224 + oy); c.bezierCurveTo(244, 140 + oy, 396, 140 + oy, 388, 224 + oy); const top = rand(320) - 6 + oy; for (let i = 0; i <= 8; i++) { const x = 382 - i * 15.5; c.lineTo(x, (i % 2 ? top - 14 * act - 4 : meng(top - 12, top + 2, act))); } c.closePath(); c.fillStyle = act > .5 ? '#f3b562' : '#ecd3ad'; c.fill(); c.strokeStyle = '#a5651c'; c.lineWidth = 2.4; c.stroke(); [[290, 186], [318, 178], [346, 190], [318, 202]].forEach(([x, y]) => ovaal(g, x, y + oy, 11, 9, '#8e3a6e', '#5a1f45', 1.2)); if (af) c.globalAlpha = 1;
  if (af) { if (t > 3) for (let i = 0; i < 6; i++) { const f = F(t, 3 + i * .25, 5 + i * .25); if (f < .98 && f > 0) g.bol(meng(166, 256, f), 200 + (i % 3) * 10, 6, '#7a8a2e'); } if (t > 6.8) { for (let i = 0; i < 6; i++) { const f = (t * .5 + i / 6) % 1; deeltje(g, 274 + i * 18, meng(top - 4, rand(320) + 6, f), 'H', 9); } for (let i = 0; i < 9; i++) { const s = 8 + i * .7, f = F(t, s, s + 3); if (t > s) ca(g, meng(290 + (i * 23) % 60, i % 2 ? 236 : 410, Math.min(1, f * 1.6)) + Math.max(0, t - s - 3) * 30, meng(rand(320), 26 + (i * 13) % 34, f), 9); } } }
  else { [290, 350].forEach((x, i) => { receptor(g, { x, y: 166 + oy, bezet: t > 2.2 }); hormoon(g, x, meng(28, 148, F(t, .3 + i * .4, 2.4)) + oy, 'calcitonine'); }); c.globalAlpha = 1; if (t > 7) for (let i = 0; i < 9; i++) { const s = 7 + i * .55, f = F(t, s, s + 2.4); ca(g, meng(40 + i * 44, 270 + (i * 29) % 100, f), t < s ? 30 + (i % 3) * 12 : meng(30 + (i % 3) * 12, rand(320) + 10, f), 9); } else for (let i = 0; i < 9; i++) ca(g, ((40 + i * 44 + t * 4) % 460), 30 + (i % 3) * 12, 9); }
  label(g, o, 'osteoblasten', 92 + sx, af ? 144 : 178); if (af || t < 5.6) label(g, o, 'osteoclast', 424, 160, 384, 190); label(g, o, 'bot', 24, 322);
}
/* ---------- baarmoeder met baby (schematisch) ---------- */
function baarmoeder(g, t, o, wee) {
  const c = g.ctx, k = wee ? F(t, .3, 1.8) * (1 - .5 * F(t, 3, 4.6)) : F(t, .5, 4), d = k * 14, open = 12 + k * 18, dik = 20 + (wee ? k * 9 : 0); c.fillStyle = '#fdf1ee'; c.fillRect(0, 0, 460, 330);
  const vorm = r => { c.beginPath(); c.moveTo(230 - open, 326); c.bezierCurveTo(230 - open - 6, 288, 110 - r, 270, 108 - r, 160); c.bezierCurveTo(106 - r, 60 - r, 180, 22 - r, 230, 22 - r); c.bezierCurveTo(280, 22 - r, 354 + r, 60 - r, 352 + r, 160); c.bezierCurveTo(350 + r, 270, 236 + open, 288, 230 + open, 326); }; vorm(0); c.closePath(); c.fillStyle = '#fde3dd'; c.fill(); vorm(dik / 2); c.strokeStyle = '#d7776a'; c.lineWidth = dik; c.stroke(); vorm(dik / 2); c.strokeStyle = '#e89a8e'; c.lineWidth = dik * .3; c.stroke();
  const y = d; ovaal(g, 236, 122 + y, 74, 66, '#f2c1a4', '#b07a58', 2.4); [[190, 74, 226, 60, 268, 78], [186, 92, 214, 84, 250, 96]].forEach(b => { c.beginPath(); c.moveTo(b[0], b[1] + y); c.quadraticCurveTo(b[2], b[3] + y, b[4], b[5] + y); c.strokeStyle = '#b07a58'; c.lineWidth = 17; c.lineCap = 'round'; c.stroke(); c.strokeStyle = '#f2c1a4'; c.lineWidth = 13; c.stroke(); }); g.lijn([[204, 150 + y], [184, 176 + y], [206, 194 + y]], '#b07a58', 15); g.lijn([[204, 150 + y], [184, 176 + y], [206, 194 + y]], '#f2c1a4', 11);
  ovaal(g, 230, 232 + y, 47, 53, '#f2c1a4', '#b07a58', 2.4); g.lijn([[196, 236 + y], [207, 240 + y]], '#7a4f35', 2.2); ovaal(g, 256, 230 + y, 6, 10, '#e5ab8b', '#b07a58', 1.5);
  g.pijl(230, 272 + y, 230, 314 + y * .6, '#c2410c', 5); [-1, 1].forEach(s => { const x = 230 + s * (open + 26), p = !wee && t > 4; for (let i = 0; i < 3; i++) g.bol(x + s * i * 13, 296 - i * 9, 6, p ? '#ffc21a' : '#fff', INK, 1.6); g.lijn([[x + s * 36, 272], [s > 0 ? 420 : 40, 240], [s > 0 ? 430 : 30, 0]], '#c99a3c', 5); if (!wee && t > 7.6) for (let i = 0; i < 4; i++) { const f = (t * .6 + i / 4) % 1; g.bol(meng(s > 0 ? 422 : 38, s > 0 ? 430 : 30, f), meng(240, 0, f), 7, '#ffc21a'); } });
  if (wee) [[92, 110, 128, 124], [368, 110, 332, 124], [92, 200, 126, 194], [368, 200, 334, 194], [230, 2, 230, 34]].forEach(p => { if (k > .2) g.pijl(...p, '#c2410c', 5); }); label(g, o, wee ? 'spierwand trekt samen' : 'zenuw', wee ? 86 : 60, wee ? 60 : 130); label(g, o, 'baarmoedermond', 372, 322);
}

/* ---------- weergave ---------- */
export const stappen = (id, o = {}) => { const s = PROCES[id].s; return typeof s === 'function' ? s(o) : s; };
const lijm = (g, fn, x, y, w, h, vh, oy = 0, heel = false) => { const c = g.ctx, W = g.W, H = g.H, s = heel ? h / 330 : w / 460; c.save(); c.beginPath(); c.roundRect(x, y, w, h, 10); c.clip(); if (heel) { c.fillStyle = '#fdf1ee'; c.fillRect(x, y, w, h); } c.translate(x + (w - 460 * s) / 2, y); c.scale(s, s); c.translate(0, -oy); g.W = 460; g.H = vh; try { fn(); } finally { g.W = W; g.H = H; c.restore(); } };
export function venster(g, id, x, y, w, h, o = {}) { const p = PROCES[id], t = g.S?.stil ? p.l * .62 : (g.t + (o.fase || 0)) % p.l; lijm(g, () => p.teken(g, t, { ...o, mini: true }), x, y, w, h, 460 * h / w, o.oy, p.heel); }
export function proces(g, S) {
  const p = PROCES[S.id], st = stappen(S.id, S), n = st.length, vast = S.stap > 0 && S.stap <= n ? S.stap - 1 : -1; let t;
  if (vast >= 0) { const a = st[vast][0], b = st[vast + 1]?.[0] ?? p.l; t = g.RM || S.stil ? b - .05 : Math.min(b - .02, a + (g.t % (b - a + 1.2))); } else t = g.RM || S.stil ? p.l - .3 : g.t % p.l;
  const nu = st.findLastIndex(q => t >= q[0]);
  g.kader(460, 428, () => {
    lijm(g, () => p.teken(g, t, S), 0, 0, 460, 330, 330); g.vak(1, 1, 458, 328, 10, null, g.K.line, 2);
    if (S.vraag) return; const x = p.org ? 86 : 10; if (p.org) orgaan(g, p.org, 4, 340, 72, 60);
    g.tekst(p.naam, x, 352, { grootte: 13, kleur: g.K.soft }); if (n > 1) st.forEach((_, i) => g.bol(448 - (n - 1 - i) * 15, 347, 5, i === nu ? g.K.vak : i < nu ? '#9ad0ab' : '#fff', g.K.vak, 1.5));
    g.tekst(`${n > 1 ? `${nu + 1}. ` : ''}${st[nu][1]}`, x, 375, { grootte: 17, max: 460 - x - 8 });
  });
}
