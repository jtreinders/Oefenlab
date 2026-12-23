/* Hormonen en regelkringen – alle beelden (canvas). */
import { membraan, receptor, poort, deeltje } from '../../gedeeld/celmembraan.js';
import { regelkring } from '../../gedeeld/regelkring.js';
import * as M from './model.js';
import { fmt } from '../labkern.js';

export const KRINGEN = {
  glucose: { hoog: { waarde: 'glucose in het bloed', eenheid: 'mmol/L', norm: '5', receptor: 'cellen in de alvleesklier', centrum: 'eilandjes van Langerhans', signaal: 'insuline', effector: 'lever- en spiercellen', gevolg: 'nemen glucose op' }, laag: { signaal: 'glucagon', effector: 'levercellen', gevolg: 'geven glucose af' } },
  calcium: { hoog: { waarde: 'Ca²⁺ in het bloed', eenheid: 'mmol/L', norm: '2,1 tot 2,6', receptor: 'Ca²⁺-receptoren', centrum: 'schildklier', signaal: 'calcitonine', effector: 'bot en nieren', gevolg: 'bot neemt Ca²⁺ op' }, laag: { centrum: 'bijschildklieren', signaal: 'PTH', effector: 'bot, nieren en darm', gevolg: 'meer Ca²⁺ naar het bloed' } },
  water: { hoog: { waarde: 'osmotische waarde van het bloed', norm: '', receptor: 'osmoreceptoren', centrum: 'hypothalamus', signaal: 'meer ADH', effector: 'nieren', gevolg: 'houden water vast' }, laag: { signaal: 'minder ADH', gevolg: 'laten meer water uit' } },
  zuurstof: { hoog: { waarde: 'zuurstof in het bloed', norm: '', receptor: 'cellen in de nier', centrum: 'nieren', signaal: 'minder epo', effector: 'rood beenmerg', gevolg: 'minder rode bloedcellen' }, laag: { signaal: 'meer epo', gevolg: 'meer rode bloedcellen' } },
  bevalling: { hoog: { waarde: 'druk op de baarmoedermond', norm: '', receptor: 'drukreceptoren', centrum: 'hypothalamus', signaal: 'oxytocine', effector: 'baarmoederwand', gevolg: 'sterkere weeën', positief: true }, laag: {} }
};
export const kring = (id, r) => ({ ...KRINGEN[id].hoog, ...(r < 0 ? KRINGEN[id].laag : {}), richting: r });

function assenBeeld(g, S) {
  const A = M.ASSEN[S.as || 'schild'], r = M.as(S.stoornis || 'geen'), p = S.stil ? r[0] : r[Math.min(r.length - 1, Math.floor(g.t * 2.2 / .1))], st = S.stoornis || 'geen';
  g.kader(460, 380, () => {
    const K = g.K, X = 130, rij = [['hypothalamus', 50, A.rh, p.rh], ['hypofyse', 160, A.st, p.st], [A.klier, 270, A.e, p.e]];
    rij.forEach(([n, y, h, v], i) => {
      const stuk = (st === 'klier' && i === 2) || (st === 'hypofyse' && i === 1);
      g.vak(X - 78, y - 24, 156, 48, 10, stuk ? '#fbe5e4' : '#fff', stuk ? K.rood : K.vak, 2.5); g.tekst(n, X, y + 6, { uitlijn: 'center', grootte: 16 });
      const yy = i < 2 ? y + 86 : 336; g.pijl(X, y + 26, X, yy - 2, K.vak, 2 + Math.min(6, v * 2)); g.tekst(h, X + 12, y + 58, { grootte: 15, kleur: K.paars, achter: true });
      if (!S.stil) for (let j = 0; j < Math.min(7, Math.round(v * 3)); j++) g.bol(X, g.meng(y + 28, yy - 8, (g.t * .5 + j / Math.max(1, Math.round(v * 3))) % 1), 4.5, '#b79ae0');
    });
    if (st === 'tablet') { g.vak(24, 324, 30, 15, 7, '#fff'); g.vak(24, 324, 15, 15, 7, '#f4a9a0'); g.pijl(58, 331, 100, 331, K.rood, 2.5); }
    g.tekst(A.doel, X + 10, 362, { uitlijn: 'center', grootte: 13, max: 250 });
    // terugkoppeling
    g.lijn([[216, 318], [238, 318], [238, 50], [216, 50]], K.oranje, 2.5); g.pijl(238, 50, 212, 50, K.oranje); g.pijl(238, 160, 212, 160, K.oranje); g.tekst('−', 247, 58, { grootte: 26, kleur: K.oranje }); g.tekst('−', 247, 168, { grootte: 26, kleur: K.oranje });
    // staven
    const b = { y: 296, h: 210 }, Y = v => b.y - Math.min(2.4, v) / 2.4 * b.h; g.lijn([[286, b.y], [450, b.y]], K.ink, 1.5);
    g.lijn([[286, Y(1)], [450, Y(1)]], K.soft, 1.5, [5, 4]); 
    rij.forEach(([, , h, v], i) => { const x = 294 + i * 54; if (S.vraag) { g.tekst('?', x + 19, b.y - 10, { uitlijn: 'center', grootte: 20 }); } else g.vak(x, Y(v), 38, b.y - Y(v), 3, ['#c3b1e1', '#8cc4ec', '#a9da8e'][i]); g.tekst(i === 2 && h.length > 6 && S.as !== 'stress' ? 'T₃/T₄' : h, x + 19, b.y + 18, { uitlijn: 'center', grootte: 13 }); });
    g.lijn([[286, Y(1)], [450, Y(1)]], K.ink, 1.5, [5, 4]); g.tekst('hoeveelheid in het bloed', 368, 44, { uitlijn: 'center', grootte: 13 }); g.lijn([[320, 62], [346, 62]], K.ink, 1.5, [5, 4]); g.tekst('normaal', 352, 66, { grootte: 12, kleur: K.soft });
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
    if (T > 5.2) { const f = F(5.2, 7.4); g.lijn([[330, 236], [g.meng(330, 226, f), g.meng(236, 236, f)]], K.oranje, 3); if (T > 7.4) { g.bol(200, 250, 11, '#c9a37a'); g.bol(200, 238, 8, '#c9a37a'); [0, 1, 2, 3, 4].forEach(i => { if (F(7.4 + i * .3, 7.8 + i * .3) > .5) g.bol(180 - i * 10, 258 + Math.sin(i) * 6, 6, '#7fc97f'); }); g.tekst('eiwit', 150, 290, { uitlijn: 'center', grootte: 14 }); } }
  });
}

function insuline(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, w = S.wie || 'gezond', T = Math.min(g.t, 9), n = w === 'type1' ? 0 : 3, werkt = w !== 'type1' && (w === 'type2' ? 1 : 3), open = T > 3.6 ? werkt || 0 : 0;
    membraan(g, { x: 0, y: 120, w: 460, h: 40 }); g.tekst('bloed', 8, 22, { grootte: 14, kleur: K.soft }); g.tekst('spiercel', 8, 316, { grootte: 14, kleur: K.soft });
    [70, 130, 190].forEach((x, i) => { const goed = w !== 'type2' || i === 0; receptor(g, { x, y: 120, bezet: n && T > 1.6 && goed, kleur: goed ? '#a9da8e' : '#d5dae3' }); if (n) g.vak(x - 10, g.meng(50, goed ? 98 : 84, Math.min(1, T / 1.6)) - 6, 20, 12, 6, '#4aa8dc'); if (goed && n && T > 1.8 && T < 3.8) g.bol(g.meng(x, 300, (T - 1.8) / 2), g.meng(165, 230, (T - 1.8) / 2), 5, '#f0b41e'); });
    [290, 350, 410].forEach((x, i) => { const o = i < open; if (o) { poort(g, { x, y: 120, h: 40, stand: 'open', kleur: '#8cc4ec' }); for (let j = 0; j < 3; j++) deeltje(g, x, g.meng(96, 250, (g.t * .45 + j / 3) % 1), 'glucose', 8); } else { g.bol(x, 220, 20, '#fff'); g.vak(x - 8, 206, 5, 14, 2, '#8cc4ec'); g.vak(x + 3, 206, 5, 14, 2, '#8cc4ec'); } });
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
  c.restore(); g.vak(W * .08, 20, W * .84, h - 10, 18, null, g.K.ink, 2.5);
  const b = { x: 46, y: h + 44, w: W - 62, h: H - h - 82 }, { X, Y } = g.assen(b, { xmin: 0, xmax: 20, ymin: 30, ymax: 105, xt: [0, 5, 10, 15, 20], yt: b.h > 60 ? [40, 60, 80, 100] : [40, 100], xl: 'tijd (jaren)', yl: 'botmassa (%)' });
  g.lijn(r.filter(p => p.j <= j).map(p => [X(p.j), Y(p.m)]), g.K.vak, 3); if (!S.vraag) g.tekst(`${fmt(Math.round(m))}%`, b.x + b.w - 4, b.y + 14, { uitlijn: 'right', grootte: 16, kleur: g.K.vak });
}
export const SCENES = { kring: (g, S) => regelkring(g, { ...kring(S.kring, S.r ?? 1), stuk: S.stuk, verberg: S.verberg, positief: S.kring === 'bevalling' }), as: assenBeeld, glucose, cel, insuline, terug, bot };
