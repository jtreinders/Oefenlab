/* Hormonen en regelkringen – alle beelden (canvas). */
import { membraan, receptor, poort, deeltje } from '../../gedeeld/celmembraan.js';
import { regelkring, VLAK, blokBij, loep } from '../../gedeeld/regelkring.js';
import { venster, hormoon, proces } from '../processen.js';
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { stresstijd } from './stress.js';
import { cyclus } from './signalen.js';
import { ogtt } from './zwangerschap.js';

export const KRINGEN = {
  glucose: { hoog: { waarde: 'glucose in het bloed', eenheid: 'mmol/L', norm: '5', receptor: 'cellen in de alvleesklier', centrum: 'eilandjes van Langerhans', signaal: 'insuline', effector: 'lever- en spiercellen', gevolg: 'nemen glucose op' }, laag: { signaal: 'glucagon', effector: 'levercellen', gevolg: 'geven glucose af' } },
  calcium: { hoog: { waarde: 'Ca²⁺ in het bloed', eenheid: 'mmol/L', norm: '2,1 tot 2,6', receptor: 'Ca²⁺-receptoren', centrum: 'schildklier', signaal: 'calcitonine', effector: 'bot en nieren', gevolg: 'bot neemt Ca²⁺ op' }, laag: { centrum: 'bijschildklieren', signaal: 'PTH', effector: 'bot, nieren en darm', gevolg: 'meer Ca²⁺ naar het bloed' } },
  water: { hoog: { waarde: 'osmotische waarde van het bloed', norm: '', receptor: 'osmoreceptoren', centrum: 'hypothalamus', signaal: 'meer ADH', effector: 'nieren', gevolg: 'houden water vast' }, laag: { signaal: 'minder ADH', gevolg: 'laten meer water uit' } },
  zuurstof: { hoog: { waarde: 'zuurstof in het bloed', norm: '', receptor: 'cellen in de nier', centrum: 'nieren', signaal: 'minder epo', effector: 'rood beenmerg', gevolg: 'minder rode bloedcellen' }, laag: { signaal: 'meer epo', gevolg: 'meer rode bloedcellen' } },
  bevalling: { hoog: { waarde: 'druk op de baarmoedermond', norm: '', receptor: 'drukreceptoren', centrum: 'hypothalamus', signaal: 'oxytocine', effector: 'baarmoederwand', gevolg: 'sterkere weeën', positief: true }, laag: {} }
};
export const kring = (id, r) => ({ ...KRINGEN[id].hoog, ...(r < 0 ? KRINGEN[id].laag : {}), richting: r });

/* ---------- wat er in elk blok gebeurt (biologie/processen.js) ---------- */
const BLOK = {
  glucose: { hoog: { waarde: 'bloedGlucose', receptor: 'betaMeet', centrum: 'betaAf', effector: 'spier' }, laag: { waarde: 'bloedGlucose', receptor: 'alfaMeet', centrum: 'alfaAf', effector: 'leverAf' } },
  calcium: { hoog: { waarde: 'bloedCa', receptor: 'caMeetHoog', centrum: 'calcitonineAf', effector: 'botOp' }, laag: { waarde: 'bloedCa', receptor: 'caMeetLaag', centrum: 'pthAf', effector: 'botAf' } },
  water: { hoog: { waarde: 'bloedWater', receptor: 'osmo', centrum: 'adhAf', effector: 'nierbuis' } }, zuurstof: { hoog: { waarde: 'bloedO2', receptor: 'nierO2', centrum: 'epoAf', effector: 'beenmerg' } },
  bevalling: { hoog: { waarde: 'druk', receptor: 'druk', centrum: 'oxyAf', effector: 'wee' } }
};
const BOODSCHAP = { glucose: ['insuline', 'glucagon'], calcium: ['calcitonine', 'PTH'], water: ['ADH', 'ADH'], zuurstof: ['epo', 'epo'], bevalling: ['oxytocine', 'oxytocine'] };
const KETEN = { schild: { hypothalamus: 'trhAf', hypofyse: 'tshAf', klier: 'follikel', doel: 'warmte' }, stress: { hypothalamus: 'crhAf', hypofyse: 'acthAf', klier: 'schors', doel: 'leverCortisol' } };
export const blokProces = (id, r, blok) => (r < 0 && BLOK[id].laag || BLOK[id].hoog)[blok];
export const ketenProces = (as, blok) => KETEN[as][blok];
export const hoeveel = v => ({ veel: v > 1.25, weinig: v < .6 });

let SCHEMA = null;   // het schema dat nu in beeld is, voor het aantikken van een blok
/** Welk blok staat op (px, py) in een canvas van W × H? */
export function raak(px, py, W, H) { if (!SCHEMA) return null; const [w, h] = SCHEMA.vlak, s = Math.min(W / w, H / h); return SCHEMA.bij((px - (W - w * s) / 2) / s, (py - (H - h * s) / 2) / s) || null; }

function kringbeeld(g, S) {
  const r = S.r ?? 1, id = S.kring; SCHEMA = S.tik ? { vlak: VLAK, bij: blokBij } : null;
  regelkring(g, { ...kring(id, r), stuk: S.stuk, verberg: S.verberg, positief: id === 'bevalling', tik: S.tik, signaalbeeld: (x, y) => hormoon(g, x, y, BOODSCHAP[id][r < 0 ? 1 : 0], .9), venster: Object.fromEntries(['waarde', 'receptor', 'centrum', 'effector'].map((b, i) => [b, (x, y, w, h) => venster(g, blokProces(id, r, b), x, y, w, h, { r, fase: 2 + i * .8 })])) });
}

const RIJ = [['hypothalamus', 2], ['hypofyse', 142], ['klier', 282]], TW = 226, TH = 104, ASVLAK = [460, 442];
function assenBeeld(g, S) {
  const A = M.ASSEN[S.as || 'schild'], r = M.as(S.stoornis || 'geen'), p = S.stil ? r[0] : r[Math.min(r.length - 1, Math.floor(g.t * 2.2 / .1))], st = S.stoornis || 'geen', as = S.as || 'schild';
  SCHEMA = S.tik ? { vlak: ASVLAK, bij: (x, y) => x > TW + 4 ? null : y > 408 ? 'doel' : RIJ.find(([, yy]) => y >= yy && y <= yy + TH)?.[0] } : null;
  g.kader(...ASVLAK, () => {
    const K = g.K, X = 60, W = [p.rh, p.st, p.e], N = [A.rh, A.st, A.e], soort = [A.rh, A.st, as === 'stress' ? 'cortisol' : 'T4'];
    RIJ.forEach(([id, y], i) => {
      const stuk = (st === 'klier' && i === 2) || (st === 'hypofyse' && i === 1), v = W[i]; g.vak(2, y, TW, TH, 12, stuk ? '#fbe5e4' : '#fff', stuk ? K.rood : K.vak, 2.5); if (stuk) g.ctx.globalAlpha = .35; venster(g, KETEN[as][id], 7, y + 5, TW - 10, 72, { ...(S.vraag ? {} : hoeveel(v)), fase: 5 + i, oy: 48 }); g.ctx.globalAlpha = 1; if (S.tik) loep(g, TW - 14, y + 18);
      g.tekst(id === 'klier' ? A.klier : id, 2 + TW / 2, y + 95, { uitlijn: 'center', grootte: 15 });
      const y1 = y + TH + 1, c = g.ctx; c.save(); c.beginPath(); c.rect(X - 14, y1, 28, 33); c.clip(); g.vak(X - 12, y1 - 6, 24, 50, 0, '#fdeae6', '#b9675d', 2); const n = S.vraag || S.stil ? 1 : Math.max(v > .12 ? 1 : 0, Math.min(4, Math.round(v * 2))); for (let j = 0; j < n; j++) hormoon(g, X + (j % 2 ? 4 : -4) * (n > 1), y1 - 6 + (g.t * 15 + j * 46 / n) % 46, soort[i], .75); c.restore();
      g.tekst(N[i], X + 20, y1 + 23, { grootte: 15, kleur: K.paars });
    });
    if (st === 'tablet') { g.vak(150, 392, 30, 14, 7, '#fff'); g.vak(150, 392, 15, 14, 7, '#f4a9a0'); g.pijl(146, 399, 118, 399, K.rood, 2.5); }
    g.tekst(A.doel, 6, 438, { grootte: 14 });
    g.lijn([[TW + 8, 402], [250, 402], [250, 54]], K.oranje, 3); [54, 194].forEach(y => { g.pijl(250, y, TW + 6, y, K.oranje, 3); g.tekst('−', 262, y + 9, { grootte: 28, kleur: K.oranje }); });
    const b = { y: 374, h: 240 }, Y = v => b.y - Math.min(2.4, v) / 2.4 * b.h; g.lijn([[286, b.y], [456, b.y]], K.ink, 1.5);
    N.forEach((h, i) => { const x = 294 + i * 56, v = W[i]; if (S.vraag) g.tekst('?', x + 20, b.y - 10, { uitlijn: 'center', grootte: 22 }); else g.vak(x, Y(v), 40, b.y - Y(v), 3, ['#c3b1e1', '#8cc4ec', '#a9da8e'][i]); g.tekst(i === 2 && as !== 'stress' ? 'T₃/T₄' : h, x + 20, b.y + 18, { uitlijn: 'center', grootte: 13 }); });
    g.lijn([[286, Y(1)], [456, Y(1)]], K.ink, 1.5, [5, 4]); g.tekst('hoeveelheid in het bloed', 372, 20, { uitlijn: 'center', grootte: 13.5 }); g.lijn([[330, 38], [356, 38]], K.ink, 1.5, [5, 4]); g.tekst('normaal', 362, 42, { grootte: 12.5, kleur: K.soft });
  });
}

function glucose(g, S) {
  const lijnen = S.lijnen || [{ wie: 'gezond' }], kl = [g.K.vak, g.K.oranje, g.K.paars, g.K.blauw], i = S.alles ? 300 : Math.min(300, Math.round(g.t * 55));
  const b = { x: 46, y: 30, w: g.W - 62, h: g.H - 74 }, { X, Y } = g.assen(b, { xmin: 0, xmax: 300, ymin: 0, ymax: 20, xt: [0, 60, 120, 180, 240, 300], yt: [0, 5, 10, 15, 20], xl: 'tijd (minuten)', yl: 'glucose in het bloed (mmol/L)' });
  g.ctx.fillStyle = 'rgba(21,128,61,.10)'; g.ctx.fillRect(b.x, Y(8), b.w, Y(4) - Y(8)); g.tekst('normaal', b.x + b.w - 4, Y(4) - 5, { uitlijn: 'right', grootte: 12, kleur: g.K.groen });
  g.lijn([[X(30), b.y], [X(30), b.y + b.h]], g.K.soft, 1.2, [4, 4]); g.tekst('maaltijd', X(30) + 4, b.y + 14, { grootte: 12, kleur: g.K.soft });
  if (lijnen.some(l => l.sport)) { g.ctx.fillStyle = 'rgba(29,79,216,.10)'; g.ctx.fillRect(X(120), b.y, X(180) - X(120), b.h); g.tekst('sporten', X(122), b.y + 30, { grootte: 12, kleur: g.K.blauw }); }
  lijnen.forEach((l, k) => { const r = M.glucose(l), j = S.stil ? 25 : i; g.lijn(r.slice(0, j + 1).map(p => [X(p.t), Y(Math.min(20, p.G))]), kl[k], 3.2, k % 2 ? [9, 5] : []); if (S.vraag) return; const p = r[j]; g.bol(X(p.t), Y(p.G), 5, kl[k]); });
}

function cel(g, S) {
  g.kader(460, 360, () => {
    const K = g.K, st = S.soort === 'steroid', T = Math.min(g.t, 10), F = (a, z) => Math.max(0, Math.min(1, (T - a) / (z - a)));
    membraan(g, { x: 0, y: 84, w: 460, h: 40 }); g.tekst('bloed en weefselvloeistof', 8, 22, { grootte: 13, kleur: K.soft }); g.tekst('grondplasma', 8, 150, { grootte: 13, kleur: K.soft });
    g.bol(330, 262, 74, '#efe3f5', '#8a5a9e', 2.5); g.tekst('celkern', 330, 352, { uitlijn: 'center', grootte: 14 });
    // kernporie: hier verlaat het mRNA de kern
    g.vak(254, 226, 14, 20, 0, '#fff'); g.vak(252, 219, 18, 8, 3, '#8a5a9e'); g.vak(252, 245, 18, 8, 3, '#8a5a9e');
    for (let i = 0; i < 26; i++) { const x = 282 + i * 3.8; g.bol(x, 262 + Math.sin(i * .7) * 9, 2.4, '#6d28d9', null); g.bol(x, 262 - Math.sin(i * .7) * 9, 2.4, '#b79ae0', null); }
    const hor = (x, y) => st ? g.vak(x - 9, y - 7, 18, 14, 3, '#f4a23a') : g.vak(x - 11, y - 7, 22, 14, 7, '#4aa8dc');
    if (st) {
      const y = g.meng(48, 190, F(.5, 2.6)), x = g.meng(130, 150, F(.5, 2.6)), x2 = g.meng(x, 300, F(3.2, 5.2)), y2 = g.meng(y, 238, F(3.2, 5.2));
      const rx = g.meng(150, 300, F(3.2, 5.2)), ry = g.meng(204, 252, F(3.2, 5.2)); receptor(g, { x: rx, y: ry, bezet: T > 2.6 }); hor(x2, T > 2.6 ? ry - 13 : y2);
      if (!S.vraag) g.tekst(T < 2.6 ? '1. Het hormoon gaat door het membraan.' : T < 5.2 ? '2. Het bindt aan een receptor in de cel.' : '3. Een gen gaat aan: de cel maakt een eiwit.', 8, 176 - 10, { grootte: 15, kleur: K.vak, achter: true, max: 220 });
    } else {
      receptor(g, { x: 130, y: 84, bezet: T > 1.8 }); g.vak(122, 84, 16, 44, 4, '#a9da8e'); hor(130, g.meng(34, 70, F(.4, 1.8)));
      if (T > 2) for (let k = 0; k < 12; k++) { const f = F(2 + k * .12, 4 + k * .12); if (f > 0 && f < 1.01) g.bol(130 + f * (40 + k * 11) * (k % 3 ? 1 : .4), 132 + f * (30 + (k * 37) % 90), 4.5, '#f0b41e'); }
      if (!S.vraag) g.tekst(T < 1.8 ? '1. Het hormoon bindt buiten aan het membraan.' : T < 4.6 ? '2. In de cel ontstaat veel second messenger.' : '3. Die zet enzymen of genen aan.', 8, 190, { grootte: 15, kleur: K.vak, achter: true, max: 200 });
    }
    if (T > 5.2) { const f = F(5.2, 7.4); g.lijn([[330, 236], [g.meng(330, 226, f), g.meng(236, 236, f)]], K.oranje, 3); g.tekst('mRNA', 238, 222, { uitlijn: 'center', grootte: 13, kleur: K.oranje, achter: true }); if (T > 7.4) { g.bol(200, 250, 11, '#c9a37a'); g.bol(200, 238, 8, '#c9a37a'); [0, 1, 2, 3, 4].forEach(i => { if (F(7.4 + i * .3, 7.8 + i * .3) > .5) g.bol(180 - i * 10, 258 + Math.sin(i) * 6, 6, '#7fc97f'); }); g.tekst('eiwit', 150, 290, { uitlijn: 'center', grootte: 14 }); } }
  });
}

function insuline(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, w = S.wie || 'gezond', T = Math.min(g.t, 9), n = w === 'type1' ? 0 : 3, werkt = w !== 'type1' && (w === 'type2' ? 1 : 3), open = T > 4.6 ? werkt || 0 : 0;
    membraan(g, { x: 0, y: 120, w: 460, h: 40 }); g.tekst('bloed', 8, 22, { grootte: 14, kleur: K.soft }); g.tekst('spiercel', 8, 316, { grootte: 14, kleur: K.soft });
    [70, 130, 190].forEach((x, i) => { const goed = w !== 'type2' || i === 0; receptor(g, { x, y: 120, bezet: n && T > 1.6 && goed, kleur: goed ? '#a9da8e' : '#d5dae3' }); if (n) g.vak(x - 10, g.meng(50, goed ? 98 : 84, Math.min(1, T / 1.6)) - 6, 20, 12, 6, '#4aa8dc'); if (goed && n && T > 1.8 && T < 3.8) g.bol(g.meng(x, 300, (T - 1.8) / 2), g.meng(165, 230, (T - 1.8) / 2), 5, '#f0b41e'); });
    [290, 350, 410].forEach((x, i) => { // Het blaasje gaat naar het membraan, versmelt en laat zijn poortje daar achter.
      const mee = i < werkt, op = z => { const f = Math.max(0, Math.min(1, z)); return f * f * (3 - 2 * f); }, reis = mee ? op((T - 2.4 - i * .3) / 1.6) : 0, los = mee ? op((T - 4 - i * .3) / .6) : 0, o = mee && los === 1; if (o) { poort(g, { x, y: 120, h: 40, stand: 'open', kleur: '#8cc4ec' }); for (let j = 0; j < 3; j++) deeltje(g, x, g.meng(96, 250, (g.t * .45 + j / 3) % 1), 'glucose', 8); } else { const y = g.meng(220, 172, reis), c = g.ctx; if (los < 1) { c.save(); c.translate(x, y - los * 14); c.scale(1 + los * .5, 1 - los * .6); g.bol(0, 0, 20, '#fff'); c.restore(); } if (los > 0) { c.fillStyle = '#fff'; c.fillRect(x - 12 * los, 118, 24 * los, 46); } const py = g.meng(y - 14, 124, los); g.vak(x - 8 - los * 6, py, 5 + los * 8, 14 + los * 32, 2, '#8cc4ec'); g.vak(x + 3, py, 5 + los * 8, 14 + los * 32, 2, '#8cc4ec'); } });
    for (let i = 0; i < 9 - open * 2; i++) deeltje(g, 268 + (i % 5) * 40 + Math.sin(g.t + i) * 4, 40 + Math.floor(i / 5) * 32 + Math.cos(g.t * .8 + i) * 4, 'glucose', 8);
    if (!S.vraag) g.tekst(w === 'type1' ? 'Er is geen insuline. De poortjes blijven in de cel.' : w === 'type2' ? 'Er is insuline, maar de receptoren reageren slecht.' : 'Insuline brengt glucosepoortjes naar het membraan.', 230, 290, { uitlijn: 'center', grootte: 15, kleur: K.vak, achter: true, max: 330 });
  });
}

function terug(g, S) {
  const b = { x: 46, y: 30, w: g.W - 62, h: g.H - 74 }, pos = S.soort === 'positief', { X, Y } = g.assen(b, { xmin: 0, xmax: 12, ymin: 0, ymax: pos ? 12 : 2.4, xt: [0, 2, 4, 6, 8, 10, 12], yt: pos ? [0, 5, 10] : [0, 1, 2], xl: 'tijd (uur)', yl: pos ? 'oxytocine (relatief)' : 'hormoon (relatief)' });
  const r = pos ? M.oxytocine() : Array.from({ length: 241 }, (_, i) => { const t = i * .05; return { t, x: 1 + (t > 2 ? .9 * Math.exp(-(t - 2) / 1.3) * Math.cos((t - 2) * 1.5) : 0) }; }), n = Math.min(r.length - 1, Math.round(g.t * 40));
  g.lijn(r.slice(0, n + 1).map(p => [X(p.t), Y(p.x)]), g.K.vak, 3.2);
  if (!pos) { g.lijn([[b.x, Y(1)], [b.x + b.w, Y(1)]], g.K.soft, 1.5, [6, 5]); g.tekst('norm', b.x + b.w - 4, Y(1) - 5, { uitlijn: 'right', grootte: 12, kleur: g.K.soft }); }
  else if (n > 200 && !S.vraag) g.tekst('geboorte', X(10) - 6, Y(11), { uitlijn: 'right', grootte: 14, kleur: g.K.vak });
}

function bot(g, S) {
  const r = M.bot(S), j = Math.min(20, g.t * 4), m = r[Math.floor(j)].m, W = g.W, H = g.H, h = H * .52, c = g.ctx;
  c.save(); c.beginPath(); c.roundRect(W * .08, 20, W * .84, h - 10, 18); c.clip(); c.fillStyle = '#f0dfc0'; c.fillRect(0, 0, W, h + 20);
  const gat = .55 + (100 - m) / 65 * .75, st = Math.max(26, W / 13); for (let y = 0, q = 0; y < h + st; y += st * .86, q++) for (let x = W * .06; x < W; x += st) g.bol(x + (q % 2) * st / 2 + Math.sin(q * 7 + x) * 3, y + 24, st * .34 * gat * (1 + .18 * Math.sin(x * 3 + q * 5)), '#8d5a4a', null);
  // Op de balkjes werken twee soorten cellen: osteoclasten (groot, rood) breken bot af, osteoblasten (klein, blauw) bouwen het op.
  // Hoeveel je er ziet, volgt uit de afbraak en de opbouw in het model.
  const af = 1 + (S.pth ? 1.1 : 0) + (S.oestrogeen === false ? .7 : 0), op = 1 + (S.beweging === false ? -.35 : 0), kr = Math.max(.7, Math.min(1.25, W / 560));
  const nAf = Math.round(af * 3), nOp = Math.round(op * 7), yv = 20 + (h - 10) * .5;
  for (let i = 0; i < nAf; i++) { const x = W * (.15 + .7 * ((i * .37 + .08) % 1)), y = 44 + (h - 60) * ((i * .53 + .2) % 1), hap = (g.t * .8 + i * .31) % 1, rr = 15 * kr;
    c.beginPath(); for (let k = 0; k <= 26; k++) { const a = k / 26 * Math.PI * 2, q = rr * (1 + (Math.sin(a) > .3 ? .16 * Math.sin(a * 9 + g.t * 5) : .03)); c[k ? 'lineTo' : 'moveTo'](x + q * 1.25 * Math.cos(a), y + q * .8 * Math.sin(a)); } c.closePath(); c.fillStyle = '#d9534f'; c.fill(); c.strokeStyle = '#7a1f1d'; c.lineWidth = 1.5; c.stroke();
    for (const d of [-8, 0, 8]) g.bol(x + d * kr, y - 2 * kr, 2.8 * kr, '#5a1513', null);
    for (let k = 0; k < 3; k++) { const u = (hap + k / 3) % 1; g.bol(x + (k - 1) * 9 * kr, y + (12 + 16 * u) * kr, 2.6 * kr * (1 - u * .5), '#fff6df', '#a8834a'); } }
  for (let i = 0; i < nOp; i++) { const x = W * (.12 + .76 * ((i * .211 + .02) % 1)), y = 38 + (h - 52) * ((i * .39 + .55) % 1), u = (g.t * .5 + i * .27) % 1;
    c.fillStyle = '#4b86c4'; c.strokeStyle = '#1f4a78'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(x - 7 * kr, y - 6 * kr, 14 * kr, 11 * kr, 4); c.fill(); c.stroke(); g.bol(x, y - kr, 2.5 * kr, '#1b3a5e', null);
    c.fillStyle = '#e2c48a'; c.fillRect(x - 8 * kr, y + 6 * kr, 16 * kr * u, 3.5 * kr); }
  c.restore(); g.vak(W * .08, 20, W * .84, h - 10, 18, null, g.K.ink, 2.5);
  if (!S.vraag) { g.tekst('● osteoclast: afbraak', W * .08, h + 26, { uitlijn: 'left', grootte: 13, kleur: '#a12b27' }); g.tekst('■ osteoblast: opbouw', W * .92, h + 26, { uitlijn: 'right', grootte: 13, kleur: '#1f5a92' }); }
  const b = { x: 46, y: h + 44, w: W - 62, h: H - h - 82 }, { X, Y } = g.assen(b, { xmin: 0, xmax: 20, ymin: 30, ymax: 105, xt: [0, 5, 10, 15, 20], yt: b.h > 60 ? [40, 60, 80, 100] : [40, 100], xl: 'tijd (jaren)', yl: 'botmassa (%)' });
  g.lijn(r.filter(p => p.j <= j).map(p => [X(p.j), Y(p.m)]), g.K.vak, 3); if (!S.vraag) g.tekst(`${fmt(Math.round(m))}%`, b.x + b.w - 4, b.y + 14, { uitlijn: 'right', grootte: 16, kleur: g.K.vak });
}
export const SCENES = { kring: kringbeeld, as: assenBeeld, proces, glucose, cel, insuline, terug, bot, stresstijd, cyclus, ogtt };
