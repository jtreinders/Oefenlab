/* Planten – tekenbouwstenen (canvas), zonder eigen toestand. g = tekengereedschap uit labschil.js. */
import { klem, F, meng, INK, TAU, ovaal, doorzicht, rond, ran } from '../tekenhulp.js';
export const KG = '#79b356', KD = '#3f7a2c', KL = '#a9d487', ROOS = '#ee86b0', ROOSD = '#b83f74', GEEL = '#f6c62e', AARDE = '#a97a4c', AARDED = '#6d4a28', WORTEL = '#ecd6ab', WORTELD = '#9a7440', LUCHT = '#e8f4fb', BLEEK = '#f0ecc0', BLEEKD = '#b7a95e', TOMAAT = '#df4a34';
export const vorm = (g, P, vul, rand = INK, dik = 1.6) => { const c = g.ctx; c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.lineJoin = 'round'; c.stroke(); } };
/** Vloeiende gesloten vorm. */
export const zacht = (g, P, vul, rand, dik) => vorm(g, rond([...P, P[0]]), vul, rand, dik);
export const op = (g, x, y, s, fn, hoek = 0) => { const c = g.ctx; c.save(); c.translate(x, y); if (hoek) c.rotate(hoek); c.scale(s, s); fn(); c.restore(); };
/** Blad of kroonblad vanuit (x, y) in richting hoek (radialen, 0 = rechts). */
export function blad(g, x, y, l, b, hoek, vul = KG, rand = KD, nerf = true) { if (l < 1.5) return; op(g, x, y, 1, () => { const c = g.ctx; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .25, -b, l * .75, -b * .8, l, 0); c.bezierCurveTo(l * .75, b * .8, l * .25, b, 0, 0); c.fillStyle = vul; c.fill(); c.strokeStyle = rand; c.lineWidth = 1.5; c.stroke(); if (nerf) g.lijn([[l * .06, 0], [l * .86, 0]], rand, 1.1); }, hoek); }
export const grond = (g, y, h = 330 - y) => { g.ctx.fillStyle = AARDE; g.ctx.fillRect(0, y, 460, h); g.lijn([[0, y], [460, y]], AARDED, 2.5); for (let i = 0; i < 26; i++) ovaal(g, ran(i) * 460, y + 12 + ran(i, 2) * (h - 18), 2.5 + ran(i, 3) * 3, 2, '#8c6339', null); };
export const zon = (g, x, y, r = 20) => { g.bol(x, y, r, '#ffc21a', '#e0a51c', 2); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.lijn([[x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5)], [x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12)]], '#e0a51c', 2.5); } };
export const korrel = (g, x, y, r = 4.5) => g.bol(x, y, r, GEEL, '#8a6a08', 1.2);
export const wortels = (g, x, y, l, n = 5, kleur = WORTEL) => { for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, P = rond([[x, y], [x + k * l * .35, y + l * (.45 - Math.abs(k) * .12)], [x + k * l * .8 + 3, y + l * (1 - Math.abs(k) * .4)]]); g.lijn(P, WORTELD, 4.4); g.lijn(P, kleur, 2.6); } };

/* ---------- doorsnede van een bloem (460 × 330, midden op x = 230) ---------- */
export function bloemsnede(g, { af = 0, dik = 0, korrels = false } = {}) {
  const c = g.ctx;
  g.lijn([[230, 332], [230, 280]], KD, 17); g.lijn([[230, 332], [230, 280]], KG, 13);
  doorzicht(g, 1 - klem(af * 1.5), () => { c.save(); c.translate(0, af * 60); ovaal(g, 230, 138, 92, 108, '#f8c4d9', '#d987ab', 1.5); [-1, 1].forEach(k => { c.beginPath(); c.moveTo(230 + k * 16, 266); c.bezierCurveTo(230 + k * 100, 250, 230 + k * 206, 150, 230 + k * 168, 44); c.bezierCurveTo(230 + k * 150, 12, 230 + k * 96, 40, 230 + k * 78, 92); c.bezierCurveTo(230 + k * 64, 160, 230 + k * 44, 230, 230 + k * 10, 262); c.closePath(); c.fillStyle = ROOS; c.fill(); c.strokeStyle = ROOSD; c.lineWidth = 2.2; c.stroke(); [0, 1, 2].forEach(i => g.lijn(rond([[230 + k * (44 + i * 5), 244 - i * 8], [230 + k * (98 + i * 10), 176 - i * 14], [230 + k * (126 + i * 9), 84 - i * 6]]), '#d2608f', 1.1)); }); c.restore(); });
  [-1, 1].forEach(k => blad(g, 230 + k * 18, 274, 104, 15, k > 0 ? -.08 : Math.PI + .08));
  doorzicht(g, 1 - klem(af * 1.5), () => { c.save(); c.translate(0, af * 40); [-65, -38, 38, 65].forEach(d => { const k = Math.sign(d); g.lijn(rond([[230 + k * 14, 260], [230 + d * .72, 190], [230 + d, 128]]), '#8aa04e', 5); g.lijn(rond([[230 + k * 14, 260], [230 + d * .72, 190], [230 + d, 128]]), '#dbe8a8', 3); ovaal(g, 230 + d, 112, 9.5, 18, GEEL, '#8a6a08', 1.8); g.lijn([[230 + d, 97], [230 + d, 127]], '#8a6a08', 1.4); if (korrels) for (let i = 0; i < 5; i++) korrel(g, 230 + d + (ran(i, d) - .5) * 20, 98 + ran(i, d + 1) * 28, 3); }); c.restore(); });
  ovaal(g, 230, 272, 30, 11, KG, KD, 2);
  const w = 34 + dik * 58, h = 42 + dik * 40, y = 224 - dik * 30;
  doorzicht(g, 1 - klem(dik * 2), () => { g.vak(223, 92, 14, 98, 6, '#bcd98f', KD, 2); ovaal(g, 230, 86, 20, 9, '#d8e79e', KD, 2); });
  return { w, h, y };
}
export function vruchtbeginsel(g, { w, h, y }, rijp = 0) {
  const kl = `rgb(${meng(188, 223, rijp)},${meng(217, 74, rijp)},${meng(143, 52, rijp)})`; ovaal(g, 230, y, w, h, kl, rijp > .5 ? '#8f2415' : KD, 2.4); ovaal(g, 230, y, w * .78, h * .8, rijp ? `rgba(255,${meng(250, 190, rijp)},${meng(226, 160, rijp)},.9)` : '#f4f8df', null);
  [[-.36, -.32], [.36, -.32], [-.36, .28], [.36, .28]].forEach(([a, b], i) => { const x = 230 + a * w, yy = y + b * h, s = .8 + (w - 34) / 80; ovaal(g, x, yy, 8 * s, 10 * s, rijp > .3 ? '#f0d9a0' : '#fff', rijp > .3 ? '#8a6a20' : KD, 1.7); if (rijp < .3) g.bol(x, yy, 3 * s, '#c2410c', null); void i; });
}

/* ---------- bloem van opzij, met instelbare kenmerken; (x, y) = onderkant van de bloem ---------- */
export function bloem(g, x, y, o = {}, { s = 1, kleur = ROOS, rand = ROOSD, t = 0 } = {}) {
  op(g, x, y, s, () => {
    const groot = o.kroon !== 'klein', buiten = o.meel === 'buiten', wieg = Math.sin(t * 1.6) * 2;
    if (groot) [-2.75, -.39, -2.3, -.84, -1.57].forEach(a => blad(g, 0, -4, 62, 19, a, kleur, rand)); else [-2.6, -.54, -1.95, -1.19].forEach(a => blad(g, 0, -2, 24, 7, a, KL, KD, false));
    if (buiten) { [-1, 1].forEach(k => { const P = rond([[0, -10], [k * 14, -38], [k * 25, -58]]); g.lijn(P, KD, 2.6); for (let i = 4; i < P.length; i += 2) [-1, 1].forEach(q => g.lijn([P[i], [P[i][0] + q * 8, P[i][1] - 7]], KD, 1.4)); }); [-44, -30, 30, 44].forEach((d, i) => { const e = [d + wieg, 14 + (i % 2) * 10]; g.lijn(rond([[0, -6], [d * .7, -20], e]), '#8aa04e', 2); ovaal(g, e[0], e[1] + 7, 5, 9.5, GEEL, '#8a6a08', 1.4); }); }
    else { [-15, -7, 8, 16].forEach(d => { g.lijn([[d * .3, -8], [d, -36]], '#8aa04e', 2.2); ovaal(g, d, -40, 4.5, 7, GEEL, '#8a6a08', 1.4); }); g.lijn([[0, -6], [0, -48]], KD, 4); ovaal(g, 0, -50, 7, 4, '#d8e79e', KD, 1.6); }
    if (!groot) return void 0; [-1, 1].forEach(k => blad(g, 0, 0, 26, 7, k > 0 ? -.35 : Math.PI + .35, KG, KD, false));
  });
  if (o.lok === 'ja') { const c = g.ctx; c.beginPath(); c.moveTo(x, y - 16 * s); c.quadraticCurveTo(x + 8 * s, y - 2 * s, x, y); c.quadraticCurveTo(x - 8 * s, y - 2 * s, x, y - 16 * s); c.fillStyle = '#ffb21a'; c.fill(); c.strokeStyle = '#a86a00'; c.lineWidth = 1.3; c.stroke(); [-1, 0, 1].forEach(k => { const u = (t * .35 + (k + 1) / 3) % 1; doorzicht(g, Math.sin(u * Math.PI) * .8, () => g.lijn(Array.from({ length: 9 }, (_, i) => [x + k * 24 + Math.sin(i * .9 + t) * 3, y - 74 * s - u * 22 - i * 2.6]), '#a45fc0', 2)); }); }
}
/** Plek van de stempel en van de meeldraden bij bloem(). */
export const plek = (x, y, o, s = 1) => o.meel === 'buiten' ? { stempel: [x - 14 * s, y - 40 * s], meel: [x + 40 * s, y + 24 * s] } : { stempel: [x, y - 54 * s], meel: [x + 12 * s, y - 42 * s] };
export function bij(g, x, y, t, kijk = 1, stuif = 0) {
  op(g, x, y, 1, () => { const v = Math.sin(t * 30) * .35; [-.5, .1].forEach(d => blad(g, -2, -8, 25, 8, -Math.PI / 2 + d * kijk + v, 'rgba(215,232,246,.9)', '#7c93ab', false)); ovaal(g, 0, 0, 18, 12, '#f0b422', INK, 1.8); g.ctx.save(); g.ctx.beginPath(); g.ctx.ellipse(0, 0, 17, 11, 0, 0, TAU); g.ctx.clip(); [-9, 0, 9].forEach(d => { g.ctx.fillStyle = '#4b3010'; g.ctx.fillRect(d - 2.4, -12, 4.8, 24); }); g.ctx.restore(); g.bol(17 * kijk, -2, 8, '#5b3b14', INK, 1.5); g.bol(20 * kijk, -4, 2, '#fff', null); g.lijn([[20 * kijk, -9], [28 * kijk, -16]], INK, 1.6); [-6, 0, 6].forEach(d => g.lijn([[d, 10], [d + 2, 17]], INK, 1.8)); for (let i = 0; i < stuif; i++) korrel(g, -11 + (i * 7) % 24, 9 + (i % 3) * 3.5, 3.4); });
}

/* ---------- boonplantje: f van 0 (zaad) tot 1 (twee bladeren). (x, y) = plek van het zaad, dak = hoogte van de grond ---------- */
export function boon(g, x, y, f, { dak = y - 60, bleek = false, zwel = 1 } = {}) {
  const gr = bleek ? BLEEK : KG, gd = bleek ? BLEEKD : KD, w = F(f, .05, .5), st = F(f, .22, .52), bl = F(f, .66, 1), top = dak - (bleek ? 118 : 74) * F(f, .38, 1);
  if (w > 0) { const L = 74 * w, P = rond([[x + 4, y + 4], [x + 2, y + L * .5], [x + 5, y + 4 + L]]); g.lijn(P, WORTELD, 6.4); g.lijn(P, WORTEL, 4); const z = F(f, .4, .9); if (z > 0) [[.35, -1], [.5, 1], [.68, -1], [.8, 1]].forEach(([q, k]) => { const yy = y + 4 + L * q; g.lijn(rond([[x + 3, yy], [x + 3 + k * 16 * z, yy + 9 * z], [x + 3 + k * 30 * z, yy + 14 * z]]), WORTELD, 2.4); }); }
  const kop = [x, meng(y, top, st)], haak = st * (1 - F(f, .6, .78));
  if (st > 0) { const P = haak > .02 ? rond([[x + 3, y + 4], [x + 3, meng(y, kop[1], .6)], [x + 3 - 2 * haak, kop[1] - 6 * haak], [x - 14 * haak, kop[1] - 4 * haak], [x - 18 * haak, kop[1] + 12 * haak]]) : [[x + 3, y + 4], [x, kop[1]]]; g.lijn(P, gd, 7.6); g.lijn(P, gr, 5); }
  const lob = st > 0 ? [kop[0] - 18 * haak, kop[1] + 14 * haak] : [x, y], open = F(f, .66, .86), s = .86 + .2 * zwel;
  if (bl > 0) { g.lijn([[x, kop[1]], [x, kop[1] - 20 * bl]], gd, 4); [-1, 1].forEach(k => blad(g, x, kop[1] - 18 * bl, (bleek ? 20 : 48) * bl, (bleek ? 6 : 17) * bl, k > 0 ? -.35 : Math.PI + .35, gr, gd)); }
  if (open > 0) [-1, 1].forEach(k => ovaal(g, x + k * 12 * open, kop[1] + 4, 13, 7, '#d8c08c', '#7a4a24', 1.8, k * .35)); else ovaal(g, lob[0], lob[1], 19 * s, 12.5 * s, '#a8622f', '#5a3012', 2, .1 + haak);
}

/* ---------- hele planten ---------- */
/** Tomatenplant: (x, y) op de grond, f = grootte 0–1. */
export function tomatenplant(g, x, y, { f = 1, bloei = true, vrucht = true, slap = 0 } = {}) {
  const T = [[x, y], [x - 2, y - 62 * f], [x + 3, y - 120 * f], [x, y - 168 * f]]; g.lijn(rond(T), KD, 9 * f + 1); g.lijn(rond(T), KG, 6 * f + .5);
  [[-1, 52, 78], [1, 74, 84], [-1, 104, 74], [1, 128, 62]].forEach(([k, h, l], i) => { const a = (k > 0 ? 0 : Math.PI) - k * (.42 - slap), bx = x, by = y - h * f, e = [bx + Math.cos(a) * l * .5 * f, by + Math.sin(a) * l * .5 * f]; g.lijn([[bx, by], e], KD, 2.6); blad(g, ...e, l * .72 * f, 15 * f, a); blad(g, ...e, 30 * f, 9 * f, a - .9); blad(g, ...e, 30 * f, 9 * f, a + .9); void i; });
  if (bloei) { g.lijn([[x, y - 166 * f], [x, y - 184 * f]], KD, 3); for (let i = 0; i < 6; i++) blad(g, x, y - 188 * f, 21 * f, 7 * f, i / 6 * TAU, '#ffe04d', '#a87f00', false); g.bol(x, y - 188 * f, 6 * f, '#e79a14', '#8a5a00', 1.4); }
  if (vrucht) { g.lijn(rond([[x + 2, y - 116 * f], [x + 50 * f, y - 124 * f], [x + 74 * f, y - 102 * f]]), KD, 2.6); tomaat(g, x + 74 * f, y - 86 * f, 15 * f); }
}
export function tomaat(g, x, y, r) { g.bol(x, y, r, TOMAAT, '#8f2415', 1.8); for (let i = 0; i < 5; i++) blad(g, x, y - r * .86, r * .8, r * .2, Math.PI * (i / 4), KG, KD, false); }
/** Eenvoudige bloem op een steel, voor een rij planten. */
export function steelbloem(g, x, y, h, kleur, { bladeren = true, r = 13 } = {}) { g.lijn(rond([[x, y], [x + 2, y - h * .5], [x, y - h]]), KD, 3.4); if (bladeren) { blad(g, x, y - h * .25, 24, 7, -.5); blad(g, x, y - h * .4, 24, 7, Math.PI + .5); } for (let i = 0; i < 6; i++) blad(g, x, y - h, r, r * .42, i / 6 * TAU, kleur, INK, false); g.bol(x, y - h, r * .36, GEEL, '#8a6a08', 1.2); }
/** Tulp met de voet op (x, y); o = open. */
export function tulp(g, x, y, h, f = 1, kleur = '#e2483d') { if (f <= .02) return; const top = y - h * f; g.lijn([[x, y], [x, top]], KD, 6); g.lijn([[x, y], [x, top]], KG, 3.6); blad(g, x, y, h * .8 * f, 9, -1.95); blad(g, x, y, h * .74 * f, 9, -1.2); if (f > .45) { const s = F(f, .45, 1); [-.35, .35, 0].forEach(a => blad(g, x, top + 4, 46 * s, 15 * s, -Math.PI / 2 + a, kleur, '#8a1f18', false)); } }
export function bol(g, x, y, r, { vol = 1, spruit = 0 } = {}) { if (spruit > 0) blad(g, x, y - r * .9, r * spruit, r * .24, -Math.PI / 2, KL, KD, false); const P = [[x, y - r * 1.25], [x + r * .55, y - r * .7], [x + r, y + r * .15], [x + r * .5, y + r * .82], [x - r * .5, y + r * .82], [x - r, y + r * .15], [x - r * .55, y - r * .7]]; zacht(g, P, '#c98a4a', '#6d4218', 2.2); op(g, x, y + r * .06, .84, () => { zacht(g, P.map(([a, b]) => [a - x, b - y]), meng(0, 1, vol) > .5 ? '#fdf6df' : '#e2d2ae', '#b08a50', 1.5); [.72, .44].forEach(q => zacht(g, P.map(([a, b]) => [(a - x) * q, (b - y) * q + r * .06]), null, '#c7a86c', 1.6)); }); ovaal(g, x, y + r * .82, r * .42, r * .13, '#d6b277', '#6d4218', 1.5); }
export const knol = (g, x, y, r, kl = '#d9b16a') => { zacht(g, [[x - r, y], [x - r * .5, y - r * .66], [x + r * .5, y - r * .62], [x + r, y + r * .06], [x + r * .45, y + r * .66], [x - r * .55, y + r * .62]], kl, '#7a5624', 2); if (r > 9) [[-.4, -.2], [.2, -.3], [.5, .2], [-.1, .3]].forEach(([a, b]) => g.lijn([[x + a * r - 2.5, y + b * r], [x + a * r + 2.5, y + b * r]], '#8a6430', 1.8)); };
export function boom(g, x, y, s, { blad: b = 1, den = false, kleur = KG } = {}) { op(g, x, y, s, () => { if (den) { g.vak(-7, -40, 14, 42, 2, '#8a5a34', '#4d2f18', 1.8); [[62, -30, -84], [50, -66, -118], [36, -102, -152]].forEach(([w, o, t]) => vorm(g, [[-w, o], [0, t], [w, o]], '#3f7f52', '#1f4a30', 2)); return; } g.vak(-8, -98, 16, 100, 3, '#8a5a34', '#4d2f18', 1.8); [[0, -70, 0, -140], [0, -82, -44, -120], [0, -82, 44, -122], [-22, -100, -26, -144], [22, -101, 28, -146], [0, -112, 14, -154]].forEach(([a, c, d, e]) => g.lijn([[a, c], [d, e]], '#6d4526', 5)); if (b > .02) [[-36, -122, 34], [36, -122, 34], [0, -148, 38], [-18, -108, 32], [20, -108, 32]].forEach(([a, c, r]) => g.bol(a, c, r * Math.sqrt(b), kleur, KD, 1.6)); }); }
