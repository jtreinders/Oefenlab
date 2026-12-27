/* Kringlopen en omslagpunten – alle beelden (canvas). Processen van dichtbij: stikstof.js en koolstof.js. */
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces } from '../processen.js';
import { STIKSTOF, F, meng, ran, klem, INK, ovaal, vlak, label, doorzicht, mol, bacterie } from './stikstof.js';
import { KOOLSTOF } from './koolstof.js';
import { duurzaam } from './duurzaam.js';

/* ---------- beelden laden ---------- */
const P = f => new URL(f, import.meta.url).href, IMG = {};
const LIJST = { boerderij: 'beeld/kringloopboerderij.webp', helder: 'beeld/meer-helder.webp', troebel: 'beeld/meer-troebel.webp', eik: '../ecosysteemlab-beeld/eik.webp', struik: '../ecosysteemlab-beeld/struik.webp', gras: '../ecosysteemlab-beeld/raaigras.webp', vis: '../ecosysteemlab-beeld/kabeljauw.webp', hert: '../ecosysteemlab-beeld/hert.webp' };
export const geladen = Promise.race([Promise.all(Object.entries(LIJST).map(([k, f]) => new Promise(r => { const i = IMG[k] = new Image(); i.onload = i.onerror = r; i.src = P(f); }))), new Promise(r => setTimeout(r, 5000))]);
const beeld = (g, id, x, y, w, h, uitsnede) => { const i = IMG[id]; if (!i?.naturalWidth) return; uitsnede ? g.ctx.drawImage(i, ...uitsnede, x, y, w, h) : g.ctx.drawImage(i, x, y, w, h); };
const rand = (g, w, h) => g.vak(1, 1, w - 2, h - 2, 10, null, g.K.line, 2);
const knip = (g, x, y, w, h, fn) => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(x, y, w, h, 10); c.clip(); fn(); c.restore(); };

/* ---------- aantikken: knooppunten in het schema dat nu in beeld is ---------- */
let SCHEMA = null;
export function raak(px, py, W, H) { if (!SCHEMA) return null; const [w, h] = SCHEMA.vlak, s = Math.min(W / w, H / h), x = (px - (W - w * s) / 2) / s, y = (py - (H - h * s) / 2) / s; let b = null, d = 26; Object.entries(SCHEMA.punten).forEach(([id, [a, c]]) => { const q = Math.hypot(a - x, c - y); if (q < d) { d = q; b = id; } }); return b; }
function loep(g, x, y, n) { g.bol(x, y, 15, '#fff', g.K.vak, 2.6); g.tekst(String(n), x, y + 5.5, { uitlijn: 'center', grootte: 16, kleur: g.K.vak }); g.lijn([[x + 10.5, y + 10.5], [x + 18, y + 18]], g.K.vak, 5); }
const wolk = (g, x, y, s = 1, kl = '#fff') => { [[0, 0, 24], [22, -8, 20], [42, 2, 20], [20, 6, 24]].forEach(([a, b, r]) => ovaal(g, x + a * s, y + b * s, r * s, r * .72 * s, kl, null)); };
/** Stroom met bewegende deeltjes langs punten; dikte d. */
function stroom(g, pt, kl, d, t, { teken, n = 4, tempo = .22, dood } = {}) {
  if (d < .3) return; const L = [0]; pt.slice(1).forEach((p, i) => L.push(L[i] + Math.hypot(p[0] - pt[i][0], p[1] - pt[i][1]))); const tot = L.at(-1), bij = s => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1]); return [meng(pt[i - 1][0], pt[i][0], u), meng(pt[i - 1][1], pt[i][1], u)]; };
  doorzicht(g, dood ? .3 : 1, () => { g.lijn(pt, 'rgba(255,255,255,.75)', d + 5); g.lijn(pt.slice(0, -1).concat([bij(tot - Math.min(12, d + 4))]), kl, d); const a = bij(tot - 14 - d), e = pt.at(-1); g.pijl(...a, ...e, kl, d); });
  if (!dood && teken) for (let i = 0; i < n; i++) teken(...bij(((t * tempo + i / n) % 1) * (tot - 10)));
}
const cbol = g => (x, y) => { g.bol(x, y, 6, '#4a5260', '#fff', 1.6); };

/* ---------- koolstof: landschap met voorraden ---------- */
export const KSTROMEN = { fotosynthese: [82, 118], afbraak: [28, 210], verbranding: [218, 118], oplossen: [330, 150], kalk: [420, 300], fossiel: [262, 346] };
function landschap(g) {
  const c = g.ctx, v = c.createLinearGradient(0, 0, 0, 200); v.addColorStop(0, '#a9d2f2'); v.addColorStop(1, '#eaf5fd'); c.fillStyle = v; c.fillRect(0, 0, 460, 200);
  const z = c.createLinearGradient(0, 196, 0, 350); z.addColorStop(0, '#8fc9e4'); z.addColorStop(1, '#1f5c86'); c.fillStyle = z; c.fillRect(280, 198, 180, 160);
  vlak(g, '#b7a183', 0, 340, 460, 90); [354, 372, 392, 412].forEach((y, i) => g.lijn(Array.from({ length: 24 }, (_, k) => [k * 20, y + Math.sin(k * .5 + i) * 4]), i % 2 ? '#a48d6d' : '#c7b293', 3));
  c.beginPath(); c.moveTo(0, 196); c.lineTo(268, 196); c.bezierCurveTo(292, 214, 296, 300, 330, 344); c.lineTo(0, 344); c.closePath(); c.fillStyle = '#93693f'; c.fill(); c.strokeStyle = '#6d4b2a'; c.lineWidth = 2; c.stroke(); g.lijn([[0, 196], [266, 196]], '#5f9a3f', 9);
  for (let i = 0; i < 26; i++) ovaal(g, ran(i) * 250 + 8, 214 + ran(i, 7) * 120, 5 + i % 4, 4, '#7b5531', null); c.beginPath(); c.moveTo(326, 340); c.lineTo(460, 346); c.lineTo(460, 362); c.lineTo(330, 356); c.closePath(); c.fillStyle = '#efe9d6'; c.fill();
  c.beginPath(); c.ellipse(150, 384, 92, 22, -.05, 0, 7); c.fillStyle = '#221c17'; c.fill();
  [[-6, 104, 96], [66, 122, 80]].forEach(([x, y, w]) => beeld(g, 'eik', x, y, w, w * .823 + 12)); beeld(g, 'struik', 134, 158, 40, 38); beeld(g, 'hert', 116, 158, 34, 36);
  g.vak(196, 160, 54, 34, 3, '#c98f7a', '#7b4a3a', 2); g.vak(204, 132, 12, 30, 2, '#a9705c', '#7b4a3a', 1.6); g.vak(228, 140, 11, 22, 2, '#a9705c', '#7b4a3a', 1.6); [204, 220, 236].forEach(x => g.vak(x, 170, 9, 9, 1, '#ffe9a8', '#7b4a3a', 1)); g.lijn([[222, 196], [212, 366]], '#3c332b', 5);
}
function voorraad(g, x, y, naam, v, d) { const w = 104; g.vak(x, y, w, d ? 50 : 37, 8, 'rgba(255,255,255,.94)', d ? (d > 0 ? g.K.rood : g.K.blauw) : g.K.line, d ? 2.2 : 1.4); g.tekst(naam, x + w / 2, y + 14, { uitlijn: 'center', grootte: 12, vet: false }); g.tekst(Math.round(v).toLocaleString('nl-NL'), x + w / 2, y + 31, { uitlijn: 'center', grootte: 16 }); if (d) g.tekst(`${d > 0 ? '+' : '−'}${Math.abs(Math.round(d)).toLocaleString('nl-NL')}`, x + w / 2, y + 46, { uitlijn: 'center', grootte: 13, kleur: d > 0 ? g.K.rood : g.K.blauw }); }
function koolstof(g, S) {
  const u = S.uit ?? 9.8, n = S.jaar ? S.jaar * (S.stil ? 1 : F(g.t, .5, 5)) : 0, q = M.verschuif(u, n), t = g.t; SCHEMA = S.tik ? { vlak: [460, 430], punten: KSTROMEN } : null;
  g.kader(460, 430, () => { knip(g, 0, 0, 460, 430, () => {
    landschap(g); const b = cbol(g), kl = '#2f3b52'; if (u) for (let i = 0; i < 6; i++) { const f = (t * .18 + i / 6) % 1; doorzicht(g, (1 - f) * .7, () => ovaal(g, 210 + f * 26 + (i % 2) * 22, 130 - f * 60, 7 + f * 14, 6 + f * 10, '#8a8f99', null)); }
    stroom(g, [[78, 62], [62, 118]], '#2d8a3e', 6, t, { teken: b, n: 2 });
    // Ademhaling van planten en dieren, eten, en dode resten naar de bodem.
    stroom(g, [[108, 126], [112, 60]], '#a8651c', 4, t, { teken: b, n: 2 }); stroom(g, [[136, 158], [140, 60]], '#a8651c', 2.4, t, { teken: b, n: 1 }); stroom(g, [[92, 182], [120, 182]], '#2d8a3e', 2.6, t, { teken: b, n: 1 });
    stroom(g, [[62, 186], [62, 246]], '#6d4b2a', 5, t, { teken: b, n: 2 }); stroom(g, [[82, 196], [82, 246]], '#6d4b2a', 2.4, t, { teken: b, n: 1 }); stroom(g, [[20, 232], [16, 150], [26, 62]], '#a8651c', 6, t, { teken: b, n: 4 }); if (u) stroom(g, [[214, 356], [222, 200], [222, 66]], '#b3261e', 2 + u * .55, t, { teken: b, n: Math.max(2, Math.round(u / 2)) }); stroom(g, [[312, 66], [312, 204]], '#1d5fb8', 6, t, { teken: b, n: 3 }); stroom(g, [[352, 210], [352, 70]], '#5b8fd8', 5, t, { teken: b, n: 3 }); stroom(g, [[444, 262], [444, 344]], '#8d7a4c', 1.8, t, { teken: b, n: 1, tempo: .05 }); stroom(g, [[330, 380], [244, 386]], '#5b4a35', 1.8, t, { teken: b, n: 1, tempo: .05 });
    const m = !!n; if (!S.verberg) { voorraad(g, 178, 6, 'lucht', q.lucht, m && q.lucht - 898); voorraad(g, 96, 206, 'planten', 450 + (m ? (q.land - 2150) * .5 : 0), m && (q.land - 2150) * .5); voorraad(g, 96, 262, 'bodem', 1700 + (m ? (q.land - 2150) * .5 : 0), m && (q.land - 2150) * .5); voorraad(g, 4, 290, 'permafrost', 1400); voorraad(g, 330, 236, 'zee', q.zee, m && q.zee - 37900); voorraad(g, 98, 364, 'fossiel', q.fossiel, m && q.fossiel - 905); } else [['lucht', 230, 30], ['planten', 58, 108], ['bodem', 130, 262], ['zee', 384, 262], ['fossiel', 150, 390]].forEach(([n2, x, y]) => g.tekst(n2, x, y, { uitlijn: 'center', grootte: 15, achter: true }));
    if (S.tik) Object.values(KSTROMEN).forEach(([x, y], i) => loep(g, x, y, i + 1)); if (!S.verberg) g.tekst('miljard ton koolstof (Gt C)', 452, 422, { uitlijn: 'right', grootte: 12, achter: true }); if (u && !S.verberg) g.tekst(`${fmt(u)} per jaar`, 236, 226, { grootte: 13, kleur: '#b3261e', achter: true }); if (m) g.tekst(`na ${Math.round(n)} jaar`, 10, 22, { grootte: 16, achter: true });
  }); rand(g, 460, 430); });
}

const fabriek = (g, x, y, t) => { for (let i = 0; i < 3; i++) { const f = (t * .25 + i / 3) % 1; doorzicht(g, (1 - f) * .6, () => ovaal(g, x + 17 + f * 10, y - 6 - f * 26, 5 + f * 7, 4 + f * 6, '#e4e9f2', null)); } g.vak(x + 12, y - 2, 10, 24, 1, '#a9705c', '#7b4a3a', 1.6); const c = g.ctx; c.beginPath(); c.moveTo(x - 8, y + 34); c.lineTo(x - 8, y + 14); [0, 1, 2].forEach(i => { c.lineTo(x + 6 + i * 14, y + 6); c.lineTo(x + 6 + i * 14, y + 14); }); c.lineTo(x + 50, y + 14); c.lineTo(x + 50, y + 34); c.closePath(); c.fillStyle = '#c98f7a'; c.fill(); c.strokeStyle = '#7b4a3a'; c.lineWidth = 1.8; c.stroke(); };
/* ---------- stikstof: akker en bodem ---------- */
export const NSTROMEN = { binding: [40, 262], ammonificatie: [128, 236], nitrificatie: [212, 346], denitrificatie: [410, 240], opname: [272, 224], uitspoelen: [330, 378], verzuren: [112, 352], fabriek: [330, 34] };
function stikstof(g, S) {
  SCHEMA = S.tik ? { vlak: [460, 430], punten: NSTROMEN } : null; const t = g.t, q = S.q, nat = q && S.nat;
  g.kader(460, 430, () => { knip(g, 0, 0, 460, 430, () => {
    beeld(g, 'boerderij', 0, 0, 460, 190, [0, 60, 1600, 660]); const c = g.ctx, v = c.createLinearGradient(0, 190, 0, 430); v.addColorStop(0, '#7a5230'); v.addColorStop(1, '#c39d6d'); c.fillStyle = v; c.fillRect(0, 186, 460, 244); g.lijn([[0, 188], [460, 188]], '#5f9a3f', 8); for (let i = 0; i < 40; i++) ovaal(g, ran(i) * 460, 200 + ran(i, 7) * 200, 6 + i % 5, 5, i % 2 ? '#8f6439' : '#a37849', null); if (nat) vlak(g, 'rgba(60,110,150,.45)', 0, 192, 460, 210); vlak(g, '#6fa9cc', 0, 402, 460, 28); g.tekst('grondwater', 230, 421, { uitlijn: 'center', grootte: 12.5 });
    [60, 292, 316].forEach((x, k) => { [0, 1, 2].forEach(i => g.lijn([[x, 188], [x + (i - 1) * 9, 206 + i * 8], [x + (i - 1) * 15, 226 + (i % 2) * 14]], '#eadbb4', 3.4)); if (!k) [[52, 212], [66, 224], [46, 232], [76, 214]].forEach(([a, b]) => g.bol(a, b, 5.5, '#eeb9a2', '#a7654a', 1.4)); });
    const d = v2 => q ? Math.max(.4, v2 / 9) : 4, dot = kl => (x, y) => { g.bol(x, y, 6.5, '#3f74d8', '#fff', 1.6); }, st = (pt, kl, dik, o = {}) => stroom(g, pt, kl, dik, t, { teken: dot(), n: q ? Math.max(1, Math.round(dik / 3)) : 2, ...o }), ALLES = !q;
    if (ALLES) { st([[24, 100], [24, 246], [92, 300]], '#6d28d9', 4); st([[392, 40], [356, 72]], '#5e6b80', 4, { n: 1 }); st([[306, 96], [306, 130], [120, 160], [104, 290]], '#5e6b80', 4, { tempo: .12, n: 3 }); fabriek(g, 306, 66, t); st([[150, 196], [118, 290]], '#a8651c', 4); st([[142, 312], [186, 312]], '#c2410c', 4, { n: 1 }); st([[236, 312], [284, 312]], '#c2410c', 4, { n: 1 }); st([[300, 294], [292, 200]], '#2d8a3e', 4); st([[336, 306], [398, 290], [414, 60]], '#b3261e', 4, { n: 3 }); st([[312, 330], [318, 404]], '#1d5fb8', 4); }
    else { st([[56, 60], [56, 250], [140, 306]], S.klaver ? '#6d28d9' : '#aab', S.klaver ? 100 / 9 : .2); st([[150, 96], [170, 286]], '#5e6b80', Math.min(26, S.gift / 14)); st([[252, 292], [262, 176]], '#2d8a3e', q.gewas / 9); st([[312, 296], [392, 268], [404, 70]], '#b3261e', q.lucht / 9); st([[236, 334], [236, 404]], '#1d5fb8', q.uit / 9); }
    const blok = (x, y, tx, kl, w = 62) => { g.vak(x - w / 2, y - 17, w, 34, 9, kl, INK, 1.8); g.tekst(tx, x, y + 6, { uitlijn: 'center', grootte: 17 }); };
    if (ALLES) { blok(110, 312, 'NH₄⁺', '#d7e6fb'); blok(212, 312, 'NO₂⁻', '#fbe3d0'); blok(312, 312, 'NO₃⁻', '#fbd6d2'); blok(414, 34, 'N₂', '#e4e9f2', 50); blok(34, 78, 'N₂', '#e4e9f2', 50); if (!S.tik) g.tekst('eiwit in planten en dieren', 190, 176, { uitlijn: 'center', grootte: 13.5, achter: true }); if (S.tik) Object.entries(NSTROMEN).forEach(([, [x, y]], i) => loep(g, x, y, i + 1)); }
    else { blok(230, 312, 'NH₄⁺ en NO₃⁻ in de bodem', '#fdf3dc', 236); [[`gift ${S.gift}`, 150, 88], [`gewas ${Math.round(q.gewas)}`, 268, 168], [`naar de lucht ${Math.round(q.lucht)}`, 388, 58], [`uitspoeling ${Math.round(q.uit)}`, 236, 392], ...(S.klaver ? [['klaver 100', 58, 54]] : [])].forEach(([x, a, b]) => g.tekst(x, a, b, { uitlijn: 'center', grootte: 14.5, achter: true })); g.tekst('kg N per hectare per jaar', 452, 22, { uitlijn: 'right', grootte: 12, achter: true }); }
  }); rand(g, 460, 430); });
}

/* ---------- meer: overvloeien van helder naar troebel, met de hysteresegrafiek ---------- */
let MEER = { x: .1, pad: [], a: null };
export const herstelMeer = (x = .1) => { MEER = { x, pad: [], a: null }; };
export const meerNu = () => MEER.x;
function kromme(g, A, vol) { const st = [[], [], []]; for (let x = .02; x < 1.32; x += .01) { const a = M.aanvoer(x); if (a > .6) continue; st[x <= M.OMSLAG.x1 ? 0 : x <= M.OMSLAG.x2 ? 1 : 2].push([A.X(a), A.Y(x)]); } if (vol) { g.lijn(st[0], '#1d5fb8', 3.5); g.lijn(st[2], '#6b7a1f', 3.5); g.lijn(st[1], '#9aa5b8', 2.2, [6, 6]); } }
function meer(g, S) {
  SCHEMA = null; let a = S.a ?? .1;
  if (S.film) {                                   // de aanvoer verandert vanzelf: heen (omhoog) of terug (omlaag)
    const heen = S.film === 'heen', D = 17, tt = g.RM || S.stil ? D - .1 : g.t % D, bij = u => heen ? meng(.1, .47, klem((u - 1) / 11)) : meng(.47, .13, klem((u - 1) / 12)); let x = heen ? .1 : 1.08, pad = []; for (let u = 0; u < tt; u += .05) { x = M.stapMeer(x, bij(u), .28); pad.push([bij(u), x]); } a = bij(tt); MEER.x = x; MEER.pad = pad;
  } else if (S.x !== undefined) { MEER.x = S.x; MEER.pad = S.pad || []; } else if (!S.stil) { const k = g.RM ? 900 : 2; for (let i = 0; i < k; i++) MEER.x = M.stapMeer(MEER.x, a, .035); const l = MEER.pad.at(-1); if (!l || Math.abs(l[1] - MEER.x) > .006 || Math.abs(l[0] - a) > .002) MEER.pad.push([a, MEER.x]); if (MEER.pad.length > 1400) MEER.pad.shift(); }
  const x = MEER.x, f = M.troebel(x), t = g.t;
  g.kader(460, 440, () => {
    knip(g, 0, 0, 460, 232, () => { beeld(g, 'helder', 0, -14, 460, 259); doorzicht(g, f, () => beeld(g, 'troebel', 0, -14, 460, 259)); for (let i = 0; i < Math.round(a * 90); i++) { const u = (t * .12 + i * .618034) % 1; g.bol(-6 + u * 470, 126 + ran(i, 7) * 92 + Math.sin(t + i) * 3, 3.4, '#d6568f', '#fff', .8); } }); rand(g, 460, 232); if (!S.vraag) g.tekst(f < .3 ? 'helder' : f < .7 ? 'het verandert' : 'troebel', 452, 24, { uitlijn: 'right', grootte: 17, achter: true });
    const A = g.assen({ x: 46, y: 262, w: 392, h: 128 }, { xmin: 0, xmax: .6, ymin: 0, ymax: 1.3 }); g.tekst('troebel', 40, 274, { uitlijn: 'right', grootte: 12 }); g.tekst('helder', 40, 388, { uitlijn: 'right', grootte: 12 }); g.tekst('aanvoer van fosfaat en nitraat →', 438, 410, { uitlijn: 'right', grootte: 13 });
    kromme(g, A, S.kromme); if (S.punten) [['T1', M.OMSLAG.T1, M.OMSLAG.x1, 1], ['T2', M.OMSLAG.T2, M.OMSLAG.x2, -1]].forEach(([n, q, y, r]) => { const y2 = r > 0 ? 1.0 : .22; g.pijl(A.X(q), A.Y(y), A.X(q), A.Y(y2 + r * .02), g.K.rood, 3); g.bol(A.X(q), A.Y(y), 6, '#fff', g.K.rood, 3); g.lijn([[A.X(q), A.Y(0)], [A.X(q), A.Y(y)]], g.K.rood, 1.2, [3, 4]); g.tekst(n, A.X(q), 426, { uitlijn: 'center', grootte: 15, kleur: g.K.rood }); });
    if (MEER.pad.length > 1) g.lijn(MEER.pad.map(([p, y]) => [A.X(p), A.Y(y)]), '#e08a1c', 3); if (!S.zonder) { g.bol(A.X(a), A.Y(x), 8, '#ffc21a', INK, 2); g.lijn([[A.X(a), A.Y(0)], [A.X(a), A.Y(0) + 7]], INK, 3); }
  });
}
function bal(g, S) {
  SCHEMA = null; const a = S.a ?? .3, L = M.landschap(a, 90, 1.25), E = M.evenwichten(a).filter(e => e.stabiel), doel = S.x !== undefined ? S.x : E.at(S.kant === 'troebel' ? -1 : 0).x;
  const t = g.t, duw = S.duw && !S.stil ? S.duw : 0; let x = doel; if (duw) { x = doel; const T = g.RM ? 99 : t % 9; if (T < 1.6) x = doel + duw * F(T, .6, 1.6); else { x = doel + duw; for (let q = 1.6; q < T; q += .02) x = M.stapMeer(x, a, .05); } }
  g.kader(460, 340, () => { const v = L.map(p => p[1]), lo = Math.min(...v), hi = Math.max(...v.slice(0, 80)), X = q => 20 + q / 1.25 * 420, Y = q => 258 - (q - lo) / Math.max(.02, hi - lo) * 150, pt = L.map(([p, q]) => [X(p), Math.max(40, Y(q))]), c = g.ctx; c.beginPath(); c.moveTo(20, 300); pt.forEach(p => c.lineTo(...p)); c.lineTo(440, 300); c.closePath(); const k = c.createLinearGradient(20, 0, 440, 0); k.addColorStop(0, '#8cc4ec'); k.addColorStop(.5, '#c9d6b0'); k.addColorStop(1, '#8a9a3a'); c.fillStyle = k; c.fill(); g.lijn(pt, INK, 3);
    const y = Y(L[Math.round(klem(x / 1.25) * 90)][1]); g.bol(X(x), y - 17, 16, '#ffc21a', INK, 2.4); g.bol(X(x) - 5, y - 22, 4, 'rgba(255,255,255,.8)', null); if (duw && (g.t % 9) < 1.6 && !g.RM) g.pijl(X(x) - 74, y - 17, X(x) - 22, y - 17, g.K.rood, 5);
    g.tekst('helder water', 24, 326, { grootte: 15 }); g.tekst('troebel water', 436, 326, { uitlijn: 'right', grootte: 15 }); g.tekst(`${E.length} ${E.length > 1 ? 'dalen: twee mogelijke toestanden' : 'dal: één mogelijke toestand'}`, 230, 24, { uitlijn: 'center', grootte: 15, kleur: g.K.vak }); });
}

/* ---------- heide: hei of gras ---------- */
const struikhei = (g, x, y, s) => { [-1.1, -.5, 0, .5, 1.1].forEach((d, i) => { g.lijn([[x, y], [x + d * 13 * s, y - (25 - Math.abs(d) * 6) * s]], '#5a6b3a', 2.4); for (let k = 0; k < 4; k++) g.bol(x + d * (6 + k * 2.6) * s + (k % 2 ? 2 : -2), y - (12 + k * 5 - Math.abs(d) * 3) * s, 3 * s, i % 2 ? '#b05fa8' : '#c983c0', null); }); };
function heide(g, S) {
  SCHEMA = null; const o = { n: S.n ?? 20, plag: S.plag || 0, n2: S.n2 ?? S.n ?? 20, van: S.van ?? 99 }, L = M.heide(o), j = S.jaar ?? (S.stil ? 40 : Math.min(40, g.t * 3.6)), i = Math.floor(j), q = L[Math.min(40, i)], t = g.t;
  g.kader(460, 430, () => { knip(g, 0, 0, 460, 236, () => {
    vlak(g, '#cfe6f8'); wolk(g, 60 + t * 3 % 460, 34, .9); wolk(g, 300 + t * 2 % 200, 50, .7); vlak(g, '#a9bd84', 0, 92, 460, 30); vlak(g, '#8d7a50', 0, 118, 460, 70); vlak(g, '#c9b48c', 0, 186, 460, 50); g.tekst('bodem', 10, 226, { grootte: 13 });
    const kaal = o.plag && i >= o.plag && i < o.plag + 3; if (kaal) vlak(g, '#d9c69c', 0, 118, 460, 68); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) { const m = r * 12 + k, x = 20 + k * 39 + (r % 2) * 18, y = 138 + r * 22, dr = (m * .61803) % 1, gr = q.gras > dr * .98 + .02; if (kaal) { if (m % 3 === 0) struikhei(g, x, y, .35); } else if (gr) beeld(g, 'gras', x - 22, y - 44, 44, 45); else struikhei(g, x, y, 1); }
    for (let k = 0; k < Math.round((i >= o.van ? o.n2 : o.n) * .7); k++) { const u = (t * .3 + k * .754878) % 1; g.bol(ran(k) * 460, u * 128, 4, '#3f74d8', '#fff', 1); } for (let k = 0; k < q.bodem * 4; k++) g.bol(60 + ran(k) * 390, 196 + ran(k, 7) * 34, 4, '#3f74d8', '#fff', 1);
  }); rand(g, 460, 236); g.tekst(`jaar ${i}`, 452, 22, { uitlijn: 'right', grootte: 17, achter: true });
    const A = g.assen({ x: 46, y: 266, w: 392, h: 124 }, { xmin: 0, xmax: 40, ymin: 0, ymax: 100, xt: [0, 10, 20, 30, 40], yt: [0, 50, 100], xl: 'tijd (jaar)', yl: 'gras (% van de bedekking)' }); if (!S.vraag) g.lijn(L.slice(0, i + 1).map(p => [A.X(p.j), A.Y(p.gras * 100)]), '#5f8f2f', 3.5); if (o.plag) { g.lijn([[A.X(o.plag), 266], [A.X(o.plag), 390]], g.K.oranje, 2, [5, 4]); g.tekst('plaggen', A.X(o.plag) + 5, 280, { grootte: 12, kleur: g.K.oranje }); } if (o.van < 99) { g.lijn([[A.X(o.van), 266], [A.X(o.van), 390]], g.K.blauw, 2, [5, 4]); g.tekst('minder stikstof', A.X(o.van) + 5, 300, { grootte: 12, kleur: g.K.blauw }); } });
}

/* ---------- rif: verbleken en herstellen ---------- */
const meng3 = (a, b, f) => `rgb(${a.map((v, i) => Math.round(meng(v, b[i], f))).join(',')})`;
function tak(g, x, y, h, hoek, d, kl, kl2) { if (d < 1) return; const x2 = x + Math.sin(hoek) * h, y2 = y - Math.cos(hoek) * h; g.lijn([[x, y], [x2, y2]], kl2, d * 4 + 5); g.lijn([[x, y], [x2, y2]], kl, d * 4 + 1.5); tak(g, x2, y2, h * .74, hoek - .42, d - 1, kl, kl2); tak(g, x2, y2, h * .74, hoek + .38, d - 1, kl, kl2); }
function rif(g, S) {
  SCHEMA = null; const L = M.koraal(S.warm ?? 1, S.weken ?? 6), w = S.week ?? (S.stil ? 40 : Math.min(40, g.t * 3.6)), i = Math.floor(w), q = L[Math.min(40, i)], t = g.t, H = [[196, 134, 74], [222, 160, 70], [178, 112, 120], [150, 140, 70], [206, 122, 96]];
  g.kader(460, 440, () => { knip(g, 0, 0, 460, 236, () => {
    const c = g.ctx, v = c.createLinearGradient(0, 0, 0, 236); v.addColorStop(0, q.t > 0 ? '#9fdcd8' : '#8fd4ea'); v.addColorStop(1, '#2f86ad'); c.fillStyle = v; c.fillRect(0, 0, 460, 236); vlak(g, '#e8dcbc', 0, 214, 460, 22);
    [[52, 46], [140, 54], [230, 50], [320, 56], [408, 46]].forEach(([x, h], k) => { const dood = q.leeft < .5, kl = dood ? '#8d8f7c' : meng3([250, 250, 244], H[k], klem(q.algen)); tak(g, x, 218, h, Math.sin(k) * .12, 4, kl, dood ? '#5f6253' : q.algen < .3 ? '#b9b7a4' : '#6b4a28'); if (dood) for (let m = 0; m < 9; m++) { const wx = x - 40 + m * 10; g.lijn(Array.from({ length: 6 }, (_, z) => [wx + Math.sin(z + t + m) * 4, 218 - z * (7 + m % 4 * 3)]), '#5f8a34', 5); } });
    if (q.leeft > .5) for (let k = 0; k < Math.round(12 * (.3 + .7 * q.algen)); k++) { const x = ((k * 83 + t * 22 * (k % 2 ? 1 : -1)) % 480 + 480) % 480 - 10, y = 30 + ran(k, 7) * 120, s = k % 2 ? 1 : -1; ovaal(g, x, y, 10, 6, ['#ffc21a', '#e8643c', '#3f74d8'][k % 3], INK, 1.2); g.lijn([[x - s * 9, y], [x - s * 16, y - 5], [x - s * 16, y + 5], [x - s * 9, y]], INK, 2); }
    if (q.algen > .05 && q.algen < .95 && q.som >= 4) for (let k = 0; k < 24; k++) { const u = (t * .3 + k * .37) % 1; g.bol(30 + ran(k) * 400, 170 - u * 150, 3.6, '#7a8f2a', null); }
  }); rand(g, 460, 236); if (!S.vraag) g.tekst(q.leeft < .5 ? 'dood koraal met wieren' : q.algen < .4 ? 'verbleekt' : q.som >= 4 ? 'verbleking begint' : q.algen < .95 ? 'herstelt' : 'gezond', 452, 24, { uitlijn: 'right', grootte: 17, achter: true }); g.tekst(`week ${i}`, 10, 24, { grootte: 17, achter: true });
    const A = g.assen({ x: 46, y: 270, w: 392, h: 124 }, { xmin: 0, xmax: 40, ymin: 0, ymax: 16, xt: [0, 10, 20, 30, 40], yt: [0, 4, 8, 12, 16], xl: 'tijd (weken)', yl: 'opgetelde hitte (°C × weken)' }); [[4, 'kans op verbleking', g.K.oranje], [8, 'kans op sterfte', g.K.rood]].forEach(([y, tx, kl]) => { g.lijn([[46, A.Y(y)], [438, A.Y(y)]], kl, 2, [6, 5]); g.tekst(tx, 434, A.Y(y) - 5, { uitlijn: 'right', grootte: 12, kleur: kl }); }); if (!S.vraag) g.lijn(L.slice(0, i + 1).map(p => [A.X(p.w), A.Y(Math.min(16, p.som))]), '#16233b', 3.5); });
}

/* ---------- Amazone: regen doorgeven ---------- */
function amazone(g, S) {
  SCHEMA = null; const q = M.amazone(S.kap ?? 0), t = g.t, B = 54, X = i => 340 - i * B;
  g.kader(460, 330, () => { knip(g, 0, 0, 460, 330, () => {
    vlak(g, '#d5eaf9'); vlak(g, '#4b8fb8', 394, 226, 66, 60); vlak(g, '#a97c4b', 0, 226, 394, 60); vlak(g, '#8d6539', 0, 262, 460, 68);
    q.soort.forEach((s, i) => { const x = X(i); vlak(g, s === 'bos' ? '#5f9a3f' : s === 'kaal' ? '#d2ab6d' : '#c9b04a', x, 220, B, 10); if (s === 'bos') { beeld(g, 'eik', x - 4, 160, 40, 64); beeld(g, 'eik', x + 20, 154, 40, 70); } else if (s === 'savanne') { beeld(g, 'gras', x + 2, 198, 26, 26); beeld(g, 'gras', x + 28, 200, 24, 24); if (i % 2) beeld(g, 'eik', x + 14, 184, 30, 38); } else [8, 24, 40].forEach(d => g.vak(x + d, 212, 8, 10, 2, '#9c774b', '#5a3a1e', 1.2));
      const r = q.regen[i], dr = Math.round(r / 2.4); wolk(g, x + 8, 66, .3 + r / 48, r < M.DROOG ? '#eef2f6' : '#b9c6d6'); for (let k = 0; k < dr; k++) { const u = (t * .9 + k * .37 + i * .2) % 1, y = 84 + u * 80; g.lijn([[x + 5 + ran(k) * 44, y], [x + 5 + ran(k) * 44, y + 8]], '#2f78b8', 2.2); }
      const n = s === 'bos' ? 3 : 1; for (let k = 0; k < n; k++) { const u = (t * .3 + k / n + i * .13) % 1; doorzicht(g, 1 - u * .8, () => g.lijn(Array.from({ length: 8 }, (_, z) => [x + 14 + k * 14 + Math.sin(z * .9 + t * 2) * 3, 206 - u * 96 - z * 3]), '#fff', 3)); } g.tekst(String(Math.round(r)), x + B / 2, 252, { uitlijn: 'center', grootte: 14, kleur: r < M.DROOG ? g.K.rood : INK, achter: true }); });
    [0, 1, 2].forEach(k => { const u = (t * .2 + k / 3) % 1; g.pijl(452 - u * 60, 40 + k * 12, 424 - u * 60, 40 + k * 12, '#4b8fb8', 3); }); g.tekst('oceaan', 427, 254, { uitlijn: 'center', grootte: 13, kleur: '#fff' }); g.tekst('wind', 440, 28, { uitlijn: 'center', grootte: 13 }); g.tekst('regen per strook. Rood: te weinig voor regenwoud.', 10, 318, { grootte: 13.5, kleur: '#fff' });
  }); rand(g, 460, 330); });
}

/* ---------- vissen ---------- */
function visserij(g, S) {
  SCHEMA = null; const L = M.vis(S.vangst ?? .1, 50, S.stop ?? 99), j = S.stil ? 50 : Math.min(50, g.t * 4.5), i = Math.floor(j), N = L[i].N, t = g.t;
  g.kader(460, 430, () => { knip(g, 0, 0, 460, 236, () => { const c = g.ctx, v = c.createLinearGradient(0, 40, 0, 236); v.addColorStop(0, '#9fd3ea'); v.addColorStop(1, '#2d6f95'); vlak(g, '#e3f2fb'); c.fillStyle = v; c.fillRect(0, 44, 460, 200); for (let k = 0; k < Math.round(N * 30); k++) { const s = k % 2 ? 1 : -1, x = ((k * 97 + t * (16 + k % 5 * 4) * s) % 540 + 540) % 540 - 50, y = 66 + ran(k, 7) * 140; c.save(); c.translate(x, y); c.scale(-s, 1); beeld(g, 'vis', -26, -11, 52, 22); c.restore(); }
    if (L[i].v > 0) { const x = 330 + Math.sin(t * .4) * 12; c.beginPath(); c.moveTo(x - 46, 34); c.lineTo(x + 50, 34); c.lineTo(x + 36, 54); c.lineTo(x - 34, 54); c.closePath(); c.fillStyle = '#b3261e'; c.fill(); g.vak(x - 6, 14, 28, 20, 3, '#fff', INK, 1.6); const h = 40 + L[i].v * 420; g.lijn([[x - 40, 46], [x - 90, 60 + h * .4], [x - 120, 60 + h]], INK, 1.6); g.lijn([[x - 40, 46], [x - 150, 62]], INK, 1.6); for (let k = 0; k < 7; k++) g.lijn([[x - 150 + k * 5, 62 + k * h / 7], [x - 76 - k * 6, 62 + k * h / 9]], 'rgba(22,35,59,.55)', 1.2); } }); rand(g, 460, 236); g.tekst(`jaar ${i}`, 452, 24, { uitlijn: 'right', grootte: 17, achter: true });
    const A = g.assen({ x: 46, y: 266, w: 392, h: 124 }, { xmin: 0, xmax: 50, ymin: 0, ymax: 100, xt: [0, 10, 20, 30, 40, 50], yt: [0, 50, 100], xl: 'tijd (jaar)', yl: 'populatie (% van het maximum)' }); if (!S.vraag) g.lijn(L.slice(0, i + 1).map(p => [A.X(p.j), A.Y(p.N * 100)]), '#1d5fb8', 3.5); });
}

/* ---------- broeikasgassen: 1 kg gas vergeleken met CO2 ---------- */
function gwp(g, S) {
  SCHEMA = null; const n = Object.entries(M.GWP); g.kader(460, 330, () => { const X = [16, 86, 196]; n.forEach(([id, v], k) => { const x = X[k]; mol(g, id === 'CO2' ? 'CO2' : id === 'CH4' ? 'CH4' : 'N2O', x + 24, 32, { s: 1.15 }); const m = S.vraag ? 0 : Math.round(v * (S.stil ? 1 : F(g.t, .3 + k * .6, 1.6 + k * 1.2))), kol = k < 2 ? 4 : 21; for (let i = 0; i < m; i++) g.vak(x + (i % kol) * 12, 292 - Math.floor(i / kol) * 12 - 12, 10.5, 10.5, 2, ['#4a5260', '#2d8a3e', '#b3261e'][k], null); g.lijn([[x - 4, 294], [x + kol * 12, 294]], INK, 1.6); g.tekst(S.vraag ? '?' : `${v} ×`, x + 24, 318, { uitlijn: 'center', grootte: 17 }); }); });
}

/* ---------- successie ---------- */
function successie(g, S) {
  SCHEMA = null; const b = !!S.beheer, j = S.jaar ?? (S.stil ? 100 : Math.min(100, g.t * 8)), q = M.successie(j, b), t = g.t; g.kader(460, 330, () => { knip(g, 0, 0, 460, 330, () => { vlak(g, '#d5eaf9'); wolk(g, 70 + t * 3 % 300, 40, 1); vlak(g, '#e6d3a3', 0, 236, 460, 94); vlak(g, `rgba(110,80,50,${.15 + .7 * j / 100 * (b ? .25 : 1)})`, 0, 240, 460, 4 + 26 * j / 100 * (b ? .3 : 1));
    for (let k = 0; k < 9; k++) { const h = q.bos * (60 + (k * 37) % 40) * 1.7; if (h > 8) beeld(g, 'eik', -30 + k * 54, 242 - h, h * 1.05, h); } for (let k = 0; k < 11; k++) { const h = q.struik * (30 + (k * 17) % 24); if (h > 5) beeld(g, 'struik', 4 + k * 42, 246 - h, h * 1.1, h); } for (let k = 0; k < 16; k++) if ((k * .618) % 1 < q.heide) struikhei(g, 18 + k * 28, 252, .95); for (let k = 0; k < 18; k++) { const h = q.gras * (24 + k % 5 * 4); if (h > 4) beeld(g, 'gras', 2 + k * 26, 254 - h, h, h); }
    if (b && j > 6) [0, 1].forEach(k => { const x = 110 + k * 190 + Math.sin(t * .4 + k) * 30, c = g.ctx; [[-16, 0], [-6, 0], [10, 0], [18, 0]].forEach(([d]) => g.lijn([[x + d, 268], [x + d, 284]], '#3c332b', 4)); ovaal(g, x, 258, 28, 17, '#f4f1e6', '#8d8672', 2); [[-14, -8], [0, -12], [14, -8], [-8, 6], [10, 6]].forEach(([p, r]) => ovaal(g, x + p, 258 + r, 10, 7, '#fffef8', '#cfc8b2', 1.2)); ovaal(g, x + 33, 252, 10, 8, '#4a4036', '#2b241d', 1.5); }); }); rand(g, 460, 330); g.tekst(`jaar ${Math.round(j)}`, 452, 24, { uitlijn: 'right', grootte: 17, achter: true }); if (!S.vraag) g.tekst(b ? 'schapen eten jonge bomen op' : j < 8 ? 'pioniers op kaal zand' : j < 45 ? 'gras, hei en struiken' : j < 80 ? 'jong bos' : 'bos: climax', 10, 316, { grootte: 16 }); });
}

/* ---------- boerderij met en zonder gesloten kringloop ---------- */
function boerderij(g, S) {
  SCHEMA = null; const k = !!S.kring, t = g.t, n = (x, y) => g.bol(x, y, 6.5, '#3f74d8', '#fff', 1.6), st = (p, kl, d, o = {}) => stroom(g, p, kl, d, t, { teken: n, n: 3, tempo: .16, ...o }), L = (tx, x, y) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: 14, achter: true });
  g.kader(460, 330, () => { knip(g, 0, 0, 460, 330, () => { beeld(g, 'boerderij', -64, 0, 588, 330); st([[-4, 128], [70, 118]], '#a8651c', k ? 2.5 : 13); L(k ? 'weinig veevoer kopen' : 'veel veevoer kopen', 82, 150); if (!k) { st([[464, 176], [400, 200]], '#5e6b80', 12); L('kunstmest', 406, 166); } st([[128, 64], [150, 10]], '#b3261e', k ? 2.5 : 10); L('NH₃ naar de lucht', 92, 24); st([[190, 214], [96, 262]], '#1d5fb8', k ? 2.5 : 10); L('uitspoeling', 74, 290);
    if (k) { st([[196, 92], [262, 70], [344, 82]], '#7a5230', 7); L('mest en resten', 262, 58); st([[388, 108], [410, 180]], '#2d8a3e', 7); L('mest voor het land', 372, 134); st([[340, 214], [230, 176], [176, 116]], '#c99a06', 7); L('veevoer van eigen land', 290, 206); st([[416, 66], [448, 34]], '#e0701c', 5); L('biogas', 420, 26); } else { st([[196, 110], [250, 170]], '#7a5230', 7); L('mest', 238, 144); st([[330, 230], [300, 300]], '#c99a06', 7); L('oogst verkopen', 300, 316); } }); rand(g, 460, 330); });
}

/* ---------- twee processen met foto als achtergrond ---------- */
const alg = (g, x, y, r) => { g.bol(x, y, r, '#7fa52f', '#4d6b14', 1); };
Object.assign(PROCES, STIKSTOF, KOOLSTOF, {
  eutro: { l: 26, naam: 'een sloot of ondiep meer', s: [[0, 'Mest spoelt uit naar het water: nitraat en fosfaat.'], [4, 'Algen groeien snel. Dit heet algenbloei.'], [8, 'De algen houden het licht tegen. Waterplanten krijgen te weinig.'], [12, 'Waterplanten en algen sterven en zakken naar de bodem.'], [16, 'Bacteriën breken alles af. Zij gebruiken daarbij zuurstof.'], [21, 'Er is bijna geen zuurstof meer. Vissen stikken.']], teken(g, t, o) {
    const f = F(t, 9, 14), c = g.ctx; beeld(g, 'helder', -64, 0, 588, 330); doorzicht(g, f, () => beeld(g, 'troebel', -64, 0, 588, 330)); const y0 = 157;
    for (let k = 0; k < 22; k++) { const s = k * .24, u = F(t, s, s + 3.4), op = F(t, 4 + (k % 8) * .4, 6 + (k % 8) * .4); if (u > 0 && op < 1) doorzicht(g, 1 - op, () => g.bol(meng(-10, 60 + ran(k) * 390, u), meng(130, y0 + 14 + ran(k, 7) * 130, u), 5, k % 2 ? '#d6568f' : '#3f74d8', '#fff', 1.2)); }
    const A = Math.round(150 * F(t, 4, 10)); for (let k = 0; k < A; k++) { const val = Math.max(0, t - 12.5 - (k % 9) * .5), y = y0 + 6 + ran(k, 7) * meng(120, 50, F(t, 6, 10)) + (k % 3 === 0 ? val * val * 6 : 0); if (y < 306) alg(g, ran(k) * 470 + Math.sin(t + k) * 3, y, 3.6); }
    if (t > 7) [0, 1, 2, 3].forEach(k => { const x = 90 + k * 100, e = t < 8 ? 300 : 192; g.lijn([[x, 0], [x - 16, meng(300, 196, F(t, 8, 9.6))]], 'rgba(255,214,60,.75)', 9); }); if (!o.mini && t > 8 && t < 12) label(g, 'te donker', 350, 290);
    const O = Math.round(22 * (1 - F(t, 16, 21.5))); for (let k = 0; k < O; k++) mol(g, 'O2', 34 + (k * 5 % 11) * 40 + ran(k) * 18, y0 + 22 + Math.floor(k / 11) * 62 + ran(k, 7) * 50 + Math.sin(t + k) * 3, { s: .72, tx: k % 6 === 0 }); if (t > 15.4) for (let k = 0; k < 9; k++) bacterie(g, 30 + k * 50 + Math.sin(t * 2 + k) * 6, 306 + (k % 2) * 9, 34 * F(t, 15.4, 17.5) + 1, 15 * F(t, 15.4, 17.5) + 1, '#e0a060', t);
    if (t > 21) [[150, 226], [330, 210]].forEach(([x, y], i) => { const u = F(t, 21.4 + i * .5, 24.4 + i * .5), d = i ? -1 : 1; c.save(); c.translate(x, meng(y, y0 + 4, u)); c.rotate(Math.PI * F(t, 21.4 + i * .5, 22.8 + i * .5)); c.scale(d, 1); beeld(g, 'vis', -42, -18, 84, 36); c.restore(); });
  } },
  dodezone: { l: 21, naam: 'de zee bij een riviermonding in de zomer', s: [[0, 'Een rivier brengt voedingsstoffen van akkers naar zee.'], [3.5, 'Zoet, warm water drijft op zout, koud water. Ze mengen bijna niet.'], [7, 'Bovenin ontstaat algenbloei. Dode algen zakken naar beneden.'], [11, 'Bacteriën op de bodem breken ze af en gebruiken zuurstof.'], [15, 'Van boven komt geen nieuwe zuurstof. Er ontstaat een dode zone.'], [18, 'Vissen zwemmen weg. Dieren die vastzitten, gaan dood.']], teken(g, t, o) {
    const c = g.ctx; vlak(g, '#dceefa', 0, 0, 460, 60); vlak(g, '#8fcbe0', 0, 60, 460, 100); const leeg = F(t, 11, 16); vlak(g, '#3f7fa8', 0, 160, 460, 140); doorzicht(g, leeg * .8, () => vlak(g, '#3a4350', 0, 160, 460, 140)); vlak(g, '#c7b083', 0, 298, 460, 32); c.beginPath(); c.moveTo(0, 40); c.lineTo(70, 46); c.lineTo(110, 66); c.bezierCurveTo(130, 160, 90, 240, 60, 330); c.lineTo(0, 330); c.closePath(); c.fillStyle = '#a5824f'; c.fill(); g.lijn([[0, 44], [66, 48], [112, 68]], '#6fa9cc', 13); if (t > 3) g.lijn([[112, 160], [460, 160]], '#fff', 2.4, [9, 8]); 
    for (let k = 0; k < 24; k++) { const s = k * .2, u = F(t, s, s + 4), op = F(t, 7 + (k % 6) * .3, 9 + (k % 6) * .3); if (u > 0 && op < 1) doorzicht(g, 1 - op, () => g.bol(meng(0, 130 + ran(k) * 310, u), meng(42, 74 + ran(k, 7) * 70, u), 5, k % 2 ? '#d6568f' : '#3f74d8', '#fff', 1.2)); }
    for (let k = 0; k < Math.round(90 * F(t, 6.4, 9.5)); k++) { const val = k % 2 ? Math.max(0, t - 8.6 - (k % 11) * .35) : 0, y = 68 + ran(k, 7) * 40 + val * 34; if (y < 296) alg(g, 120 + ran(k) * 340, y, 3.6); }
    for (let k = 0; k < 20; k++) { const on = k % 2, m = k >> 1, x = 138 + (m * 3 % 10) * 31 + ran(k) * 12, y = on ? 182 + ran(k, 7) * 92 : 78 + ran(k, 7) * 66, v = on ? 1 - F(t, 11.4 + k * .16, 13 + k * .16) : 1; if (v > 0) doorzicht(g, v, () => mol(g, 'O2', x, y + Math.sin(t + k) * 2, { s: .75, tx: k % 7 === 1 })); }
    if (t > 10.4) for (let k = 0; k < 7; k++) bacterie(g, 120 + k * 50, 300 + (k % 2) * 8, 34 * F(t, 10.4, 12) + 1, 15 * F(t, 10.4, 12) + 1, '#e0a060', t); [[200, 220], [300, 250], [380, 214]].forEach(([x, y], i) => { const u = F(t, 16 + i * .4, 19.4 + i * .4); beeld(g, 'vis', x + u * 320 - 32 + Math.sin(t + i) * 6, meng(y, 110, u) - 14, 64, 27); }); [[150, 292], [250, 294], [350, 292]].forEach(([x, y], i) => { const d = F(t, 18.4 + i * .3, 20); doorzicht(g, 1 - d * .4, () => [-1, 1].forEach(s => ovaal(g, x + s * (4 + d * 7), y - 4, 12, 7, d > .5 ? '#d8d2c2' : '#3b4a78', INK, 1.4, s * (.5 + d * .5)))); }); if (!o.mini && t > 15) label(g, 'bijna geen zuurstof', 270, 226); if (!o.mini && t > 3) { label(g, 'warm en zoet', 402, 84); label(g, 'koud en zout', 402, 184); }
  } }
});
const DZ = duurzaam({ beeld, knip, rand, stroom, struikhei }); Object.assign(PROCES, DZ.PROCES);
export const DUURZAAM = DZ.PROCES;
export const PROC = Object.keys({ ...STIKSTOF, ...KOOLSTOF });
const dicht = (g, S) => { SCHEMA = null; proces(g, S); };
export const SCENES = { koolstof, stikstof, meer, bal, heide, rif, amazone, vis: visserij, gwp, successie, boerderij, proces: dicht, ...Object.fromEntries(Object.entries(DZ.SCENES).map(([k, f]) => [k, (g, S) => { SCHEMA = null; f(g, S); }])) };
