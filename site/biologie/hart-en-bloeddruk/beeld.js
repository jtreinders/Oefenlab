/* Hart en bloeddruk – alle beelden (canvas). De hartdoorsnede komt uit het lab Hart en bloedsomloop (../bloedsomloop/). */
import '../bloedsomloop/bloedsomloop-hart-data.js';
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces } from '../processen.js';
import { HART } from './processen.js';
Object.assign(PROCES, HART);

/* ---------- hartdoorsnede: beeld dat samentrekt, met kleppen erover ---------- */
const D = window.HART_DATA, ROOD = '#c93a2e', BLAUW = '#2f6fd0', AMBER = '#ffc21a';
const beeld = new Image(), slippen = new Image();
/** Wacht tot het hart geladen is (of 4 seconden), zodat het eerste beeld meteen klopt. */
export const geladen = Promise.race([Promise.all([[beeld, 'hart-v3.jpg'], [slippen, 'hart-v3-kleppen.png']].map(([i, f]) => new Promise(r => { i.onload = i.onerror = r; i.src = '../bloedsomloop/' + f; }))), new Promise(r => setTimeout(r, 4000))]);
const KLEP = [[243, 803, 366, 826, 52, .8, -22], [400, 708, 370, 826, -30, .92, 14], [606, 690, 694, 776, 44, .82, -16], [777, 690, 698, 776, -44, .82, 16]];
const GAT = [[478, 580, 43, 33, '#06143a'], [571, 689, 36, 25, '#3d0508']];
// In het beeld ligt de rechterharthelft links. De aortaklep ligt rechts van deze grens, de klep van de longslagader links ervan.
const MIDDEN = 524;
const HW = 795, HH = 1180, X0 = 124, Y0 = 97;
/** Tekent het hart met breedte w; (x, y) is de linkerbovenhoek. st = {hart, slagader, boezem, kamer}. Geeft een functie die beeldpunten omrekent. */
function hart(g, x, y, w, st) {
  const c = g.ctx, k = w / HW, a = st.boezem, v = st.kamer, naar = (px, py) => { const [q, r] = schuif(px, py); return [x + (q - X0) * k, y + (r - Y0) * k]; };
  function schuif(px, py) {
    const gx = (px - D.x0) / D.stap, gy = (py - D.y0) / D.stap; if (gx < 0 || gy < 0 || gx >= D.nx - 1 || gy >= D.ny - 1) return [px, py];
    const i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j, n = (j * D.nx + i) * 2, o = D.nx * 2, mix = (A, e) => (A[n + e] * (1 - fx) + A[n + 2 + e] * fx) * (1 - fy) + (A[n + o + e] * (1 - fx) + A[n + o + 2 + e] * fx) * fy;
    return [px + a * mix(D.boezems, 0) + v * mix(D.kamers, 0), py + a * mix(D.boezems, 1) + v * mix(D.kamers, 1)];
  }
  if (!beeld.naturalWidth) return naar;
  c.drawImage(beeld, x, y, w, w * HH / HW);
  if (a > .01 || v > .01) {
    const N = D.nx, P = [], B = []; for (let i = 0; i < N * D.ny; i++) { const n = i * 2, dx = a * D.boezems[n] + v * D.kamers[n], dy = a * D.boezems[n + 1] + v * D.kamers[n + 1]; P.push([x + ((i % N) * D.stap + dx) * k, y + (Math.floor(i / N) * D.stap + dy) * k]); B.push(Math.abs(dx) + Math.abs(dy) > .35); }
    const drie = (p, q, r, u0, v0, u1, v1, u2, v2) => {
      const den = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0), A = ((q[0] - p[0]) * (v2 - v0) - (r[0] - p[0]) * (v1 - v0)) / den, C = ((r[0] - p[0]) * (u1 - u0) - (q[0] - p[0]) * (u2 - u0)) / den, E = ((q[1] - p[1]) * (v2 - v0) - (r[1] - p[1]) * (v1 - v0)) / den, F = ((r[1] - p[1]) * (u1 - u0) - (q[1] - p[1]) * (u2 - u0)) / den;
      const mx = (p[0] + q[0] + r[0]) / 3, my = (p[1] + q[1] + r[1]) / 3; c.save(); c.beginPath(); [p, q, r].forEach((s, i) => c[i ? 'lineTo' : 'moveTo'](mx + (s[0] - mx) * 1.09, my + (s[1] - my) * 1.09)); c.closePath(); c.clip(); c.transform(A, E, C, F, p[0] - A * u0 - C * v0, p[1] - E * u0 - F * v0); c.drawImage(beeld, 0, 0); c.restore();
    };
    for (let j = 0; j < D.ny - 1; j++) for (let i = 0; i < N - 1; i++) { const q = j * N + i; if (!(B[q] || B[q + 1] || B[q + N] || B[q + N + 1])) continue; const u = i * D.stap, w0 = j * D.stap, s = D.stap; drie(P[q], P[q + 1], P[q + N], u, w0, u + s, w0, u, w0 + s); drie(P[q + 1], P[q + N + 1], P[q + N], u + s, w0, u + s, w0 + s, u, w0 + s); }
  }
  c.save(); c.translate(x, y); c.scale(k, k); c.translate(-X0, -Y0);
  GAT.forEach(([gx, gy, rx, ry, kl], n) => { const hm = n ? st.slagader.links : st.slagader.rechts; if (hm <= .02) return; const p = schuif(gx, gy); c.globalAlpha = Math.min(1, hm * 1.3); c.fillStyle = kl; c.beginPath(); c.ellipse(p[0], p[1], rx, ry, 0, 0, 7); c.fill(); c.globalAlpha = 1; });
  if (slippen.naturalWidth) Object.values(D.slippen).forEach(s => { const h = schuif(...s.schar), hm = s.schar[0] > MIDDEN ? st.slagader.links : st.slagader.rechts; c.save(); c.translate(...h); c.scale(1 - .66 * hm, 1 - .1 * hm); c.drawImage(slippen, s.sx, s.sy, s.w, s.h, s.x - s.schar[0], s.y - s.schar[1], s.w, s.h); c.restore(); });
  KLEP.forEach(([sx, sy, px, py, open, kort, bl], n) => {
    const h = schuif(sx, sy), o = n > 1 ? st.hart.links : st.hart.rechts, r = o * open * Math.PI / 180, f = 1 - (1 - kort) * o, dx = px - sx, dy = py - sy, X = (dx * Math.cos(r) - dy * Math.sin(r)) * f, Y = (dx * Math.sin(r) + dy * Math.cos(r)) * f, l = Math.hypot(X, Y), nx = -Y / l, ny = X / l, bol = bl * (1 - .5 * o), mx = h[0] + X / 2 + nx * bol, my = h[1] + Y / 2 + ny * bol, d = 12;
    c.beginPath(); c.moveTo(h[0] - nx * d, h[1] - ny * d); c.quadraticCurveTo(mx - nx * d * .7, my - ny * d * .7, h[0] + X, h[1] + Y); c.quadraticCurveTo(mx + nx * d * .7, my + ny * d * .7, h[0] + nx * d, h[1] + ny * d); c.closePath(); c.fillStyle = '#fbeee3'; c.strokeStyle = '#8e5a4c'; c.lineWidth = 4; c.fill(); c.stroke();
  });
  c.restore(); return naar;
}
const maat = (S, g, tempo) => S.f ?? (g.t * tempo + (S.begin ?? 0)) % M.DUUR;
const FASE = { diastole: ['Diastole', 'Het hart is ontspannen en vult zich.'], boezems: ['Systole van de boezems', 'De boezems persen bloed in de kamers.'], aanspannen: ['Begin systole van de kamers', 'Alle kleppen zijn dicht. De druk stijgt.'], uitpersen: ['Systole van de kamers', 'De slagaderkleppen zijn open.'], ontspannen: ['De kamers ontspannen', 'Alle kleppen zijn dicht. De druk daalt.'] };

/* ---------- één hartslag: hart, druk en ecg ---------- */
const LIJN = [['kamer', ROOD, []], ['slagader', '#7a2d8f', [9, 5]], ['boezem', '#1d7a3f', [2, 5]]];
function drukgrafiek(g, b, S, t) {
  const rechts = S.helft === 'rechts', ym = rechts ? 5 : 24, A = g.assen(b, { xmin: 0, xmax: .8, ymin: 0, ymax: ym, xt: S.groot ? [0, .2, .4, .6, .8] : [], yt: rechts ? [0, 1, 2, 3, 4, 5] : [0, 4, 8, 12, 16, 20, 24], yl: 'druk (kPa)', xl: S.groot ? 'tijd (s)' : '' });
  LIJN.forEach(([k, kl, st]) => { const p = []; for (let i = 0; i <= 160; i++) p.push([A.X(i / 200), A.Y(M.druk(i / 200, S.helft, S.storing)[k])]); g.lijn(p, kl, 2.6, st); });
  if (t !== null) { g.lijn([[A.X(t), b.y], [A.X(t), b.y + b.h]], g.K.ink, 1.5); LIJN.forEach(([k, kl]) => g.bol(A.X(t), A.Y(M.druk(t, S.helft, S.storing)[k]), 4, kl, '#fff')); }
  return A;
}
function kleppenbalk(g, b, y, S) {
  const X = t => b.x + t / .8 * b.w, vak = (yy, van, tot, n) => { g.vak(b.x, yy, b.w, 15, 3, '#e1e5ec', null); van.forEach((v, i) => g.vak(X(v), yy, X(tot[i]) - X(v), 15, 3, '#9ad0ab', null)); g.tekst(n, b.x + 4, yy + 12, { grootte: 11.5 }); };
  vak(y, [0, M.OK], [M.SK, .8], 'hartkleppen'); vak(y + 18, [M.OA], [M.SA], 'slagaderkleppen');
  // Een klepgebrek zit in de linkerharthelft: lekken als de klep dicht hoort te zijn, of te weinig opening.
  if (S.helft === 'rechts') return;
  const lek = (yy, van, tot) => { g.vak(X(van), yy, X(tot) - X(van), 15, 3, '#f3c98b', null); if (X(tot) - X(van) > 30) g.tekst('lekt', (X(van) + X(tot)) / 2, yy + 12, { uitlijn: 'center', grootte: 11.5 }); };
  if (S.storing === 'mitralis') lek(y, M.SK, M.OK);
  if (S.storing === 'lek') { lek(y + 18, M.SA, .8); g.vak(X(0), y + 18, X(M.OA) - X(0), 15, 3, '#f3c98b', null); g.tekst('slagaderkleppen', b.x + 4, y + 30, { grootte: 11.5 }); }
  if (S.storing === 'stenose') g.tekst('te nauw', X(M.SA) + 5, y + 30, { grootte: 11.5 });
}
function cyclus(g, S) {
  const t = maat(S, g, .11), st = M.stand(t, S.storing), f = M.fase(t);
  g.kader(460, 404, () => {
    const naar = hart(g, 2, 8, 178, st), b = { x: 222, y: 26, w: 230, h: 178 };
    if (S.storing === 'lek' && f === 'diastole') { const [x, y] = naar(571, 700); g.pijl(x, y - 8, x + 16, y + 44, AMBER, 5); }
    if (S.storing === 'mitralis' && f === 'uitpersen') { const [x, y] = naar(700, 790); g.pijl(x, y + 12, x, y - 40, AMBER, 5); }
    if (f === 'uitpersen') [[478, 640, 478, 500, '#fff'], [571, 760, 571, 640, '#fff']].forEach(([a, e, c, d, k]) => g.pijl(...naar(a, e), ...naar(c, d), k, 3));
    if (f === 'boezems' || f === 'diastole') [[330, 700, 350, 900], [698, 650, 700, 880]].forEach(p => g.pijl(...naar(p[0], p[1]), ...naar(p[2], p[3]), '#fff', 3));
    drukgrafiek(g, b, S, t); kleppenbalk(g, b, 212, S);
    const e = { x: 222, y: 262, w: 230, h: 66 }, X = u => e.x + u / .8 * e.w, Y = v => e.y + 48 - v * 50; g.tekst('ecg', e.x - 34, e.y + 40, { grootte: 13 }); g.lijn([[e.x, e.y + 66], [e.x + e.w, e.y + 66]], g.K.line, 1); g.lijn(Array.from({ length: 200 }, (_, i) => [X(i / 250), Y(M.ecg(i / 250))]), g.K.ink, 2); g.lijn([[X(t), e.y - 4], [X(t), e.y + 66]], g.K.ink, 1.5); g.bol(X(t), Y(M.ecg(t)), 4, AMBER);
    [['harttoon 1', M.SK], ['harttoon 2', M.SA]].forEach(([n, m]) => { const aan = t > m - .01 && t < m + .07; g.tekst(n, X(m), e.y + 82, { uitlijn: 'center', grootte: aan ? 14 : 12, kleur: aan ? g.K.oranje : g.K.soft }); });
    if (S.vraag) return;
    g.vak(4, 356, 452, 46, 8, g.K.wash, null); g.tekst(FASE[f][0], 14, 376, { grootte: 16, kleur: g.K.vak }); g.tekst(FASE[f][1], 14, 394, { grootte: 13.5, vet: false });
  });
}
/* ---------- drukgrafiek groot, met letters voor vragen ---------- */
function druk(g, S) {
  g.kader(460, 392, () => {
    const b = { x: 46, y: 28, w: 404, h: S.volume ? 190 : 270 }, A = drukgrafiek(g, b, { ...S, groot: !S.volume }, S.stil ? null : maat(S, g, .11));
    if (S.balk) kleppenbalk(g, { x: 46, w: 404 }, 344, S);
    if (S.volume) { const c = { x: 46, y: 258, w: 404, h: 96 }, V = g.assen(c, { xmin: 0, xmax: .8, ymin: 0, ymax: 150, xt: [0, .2, .4, .6, .8], yt: [0, 50, 100, 150], yl: 'volume linkerkamer (mL)', xl: 'tijd (s)' }); g.lijn(Array.from({ length: 161 }, (_, i) => [V.X(i / 200), V.Y(M.volume(i / 200))]), g.K.oranje, 2.8); }
    (S.letters || []).forEach(([l, t]) => { g.lijn([[A.X(t), b.y], [A.X(t), b.y + b.h]], g.K.ink, 1.5, [5, 4]); g.bol(A.X(t), b.y + 2, 11, '#fff', g.K.ink, 1.8); g.tekst(l, A.X(t), b.y + 7, { uitlijn: 'center', grootte: 14 }); });
  });
}

/* ---------- prikkelgeleiding ---------- */
const BAAN = { boven: [[262, 470], [330, 540], [380, 620], [418, 705]], opzij: [[262, 470], [430, 455], [580, 470], [720, 500]], his: [[418, 705], [500, 745], [548, 800], [585, 900], [625, 1010]], links: [[625, 1010], [690, 1100], [765, 1135], [825, 1060], [838, 940], [822, 830]], rechts: [[625, 1010], [560, 1075], [440, 1025], [320, 930], [262, 850]] };
const deelpad = (p, f) => { if (f <= 0) return [p[0]]; const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), tot = L.reduce((a, b) => a + b) * Math.min(1, f); let r = tot; const uit = [p[0]]; for (let i = 0; i < L.length; i++) { if (r >= L[i]) { uit.push(p[i + 1]); r -= L[i]; } else { const u = r / L[i]; uit.push([p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u]); break; } } return uit; };
const TEMPO = .45;
function geleiding(g, S) {
  const id = S.ritme || 'normaal', t = S.f ?? (g.t * (S.tempo ?? TEMPO) + (S.begin ?? 0)), s = M.sinds(t, id), k = M.RITMES[id].kort || 1, fib = id === 'boezemfib', kf = id === 'kamerfib';
  const h = (u, a, b) => u <= a || u >= b ? 0 : Math.sin((u - a) / (b - a) * Math.PI), st = { boezem: fib || kf ? .12 + .1 * Math.sin(t * 40) : h(s.P, .01, .16 * k + .02), kamer: kf ? .12 + .1 * Math.sin(t * 34) : h(s.R, .02, .4 * k), hart: s.R > .015 && s.R < .355 * k ? 0 : 1, slagader: s.R > .065 * k && s.R < .31 * k ? 1 : 0 }; if (kf) { st.slagader = 0; st.hart = .5; }
  g.kader(460, 404, () => {
    const w = 176, x = 96, y = 6, naar = hart(g, x, y, w, st), P = p => p.map(q => naar(...q)), licht = (p, f, dik = 5) => { const q = P(deelpad(p, f)); if (f > 0) { g.lijn(q, '#16233b', dik + 3); g.lijn(q, AMBER, dik); } }, rust = p => { g.lijn(P(p), '#16233b', 4.5); g.lijn(P(p), '#d9e2ef', 2.5); };
    Object.values(BAAN).forEach(rust);
    const vk = Math.min(1, s.P / .08), av = s.P / k; if (s.P < .2 * k) { licht(BAAN.boven, vk); licht(BAAN.opzij, vk); }
    const uit = s.R < .12 * k ? 1 : 0, u = s.R; if (uit) { licht(BAAN.his, Math.min(1, u / .03)); licht(BAAN.links, (u - .02) / .05); licht(BAAN.rechts, (u - .02) / .05); }
    if (fib) for (let i = 0; i < 6; i++) { const q = naar(250 + (i * 97) % 130 + (i > 2 ? 380 : 0) + Math.sin(t * 9 + i) * 14, 520 + (i * 61) % 130 + Math.cos(t * 8 + i * 2) * 14); g.bol(q[0], q[1], 4, AMBER); }
    if (kf) for (let i = 0; i < 9; i++) { const q = naar((i < 5 ? 660 : 380) + (i * 53) % 130 + Math.sin(t * 9 + i) * 18, 830 + (i * 71) % 190 + Math.cos(t * 8 + i * 2) * 18); g.bol(q[0], q[1], 4, AMBER); }
    const knoop = (p, aan, stuk) => { const q = naar(...p); g.bol(q[0], q[1], 8, aan ? AMBER : '#d9e2ef', g.K.ink, 2); if (stuk) { g.lijn([[q[0] - 9, q[1] - 9], [q[0] + 9, q[1] + 9]], g.K.rood, 4); g.lijn([[q[0] + 9, q[1] - 9], [q[0] - 9, q[1] + 9]], g.K.rood, 4); } return q; };
    const sk = knoop(BAAN.boven[0], s.P < .06, id === 'sinus'), avk = knoop(BAAN.his[0], (av > .07 && av < .16) || s.R < .02, id === 'blok');
    if (S.nummers || S.namen !== false) { const n = S.nummers, L = [[sk, 4, 106, n ? '1' : 'sinusknoop', 'left'], [avk, 4, 176, n ? '2' : 'AV-knoop', 'left'], [naar(570, 860), 296, 96, n ? '3' : 'bundel van His', 'left'], [naar(838, 960), 296, 196, n ? '4' : 'purkinjevezels', 'left']]; L.forEach(([p, lx, ly, tx], i) => { const ex = i < 2 ? (n ? 24 : i ? 62 : 78) : 292; g.lijn([[ex, ly - 5], p], '#fff', 4); g.lijn([[ex, ly - 5], p], g.K.ink, 1.5); if (n) { g.bol(i < 2 ? 14 : 304, ly - 5, 12, '#fff', g.K.ink, 2); g.tekst(tx, i < 2 ? 14 : 304, ly, { uitlijn: 'center', grootte: 15 }); } else g.tekst(tx, lx, ly, { grootte: 13.5 }); }); }
    strookje(g, { x: 8, y: 290, w: 444, h: 88 }, id, t, S);
  });
}
/** ecg-strook van 4 s; in het lopende beeld schuift een venster mee. */
function strookje(g, b, id, t, S) {
  const c = g.ctx, n = 4, X = u => b.x + u / n * b.w, Y = v => b.y + b.h * .72 - v * b.h * .62, begin = S.stil ? (S.f0 ?? 0) : Math.max(0, t - 3);
  c.fillStyle = '#fff7f6'; c.fillRect(b.x, b.y, b.w, b.h); for (let i = 0; i <= n * 5; i++) g.lijn([[X(i / 5), b.y], [X(i / 5), b.y + b.h]], i % 5 ? '#f6dcd9' : '#e6b3ae', i % 5 ? 1 : 1.5); for (let i = 0; i <= 4; i++) g.lijn([[b.x, b.y + b.h * i / 4], [b.x + b.w, b.y + b.h * i / 4]], '#f6dcd9', 1);
  const p = []; for (let i = 0; i <= 800; i++) { const u = i / 200; if (!S.stil && begin + u > t) break; p.push([X(u), Y(M.ecg(begin + u, id))]); } g.lijn(p, g.K.ink, 2); if (!S.stil && p.length) g.bol(...p.at(-1), 4.5, AMBER);
  g.lijn([[X(3), b.y + b.h + 5], [X(4), b.y + b.h + 5]], g.K.ink, 2); g.tekst('1 seconde', X(3.5), b.y + b.h + 20, { uitlijn: 'center', grootte: 13 });
  if (S.toppen) [['P', .07, .13], ['QRS', .22, .85], ['T', .43, .24]].forEach(([l, u, v]) => g.tekst(l, X(u + .8), Y(v) - 7, { uitlijn: 'center', grootte: 14, kleur: g.K.oranje }));
}
function strook(g, S) {
  const L = S.lijst || [S.ritme || 'normaal']; g.kader(460, 40 + L.length * 122, () => L.forEach((id, i) => { const y = 30 + i * 122; g.tekst(S.letters ? 'ABC'[i] : S.vraag ? 'ecg' : M.RITMES[id].naam, 8, y - 8, { grootte: 15 }); strookje(g, { x: 8, y, w: 444, h: 78 }, id, 0, { ...S, stil: true, toppen: S.toppen && i === 0 }); }));
}

/* ---------- bloeddruk meten ---------- */
/** Afgelegde weg van het bloed in de arm. Bij een dichtgedrukte slagader staat het bloed vóór de manchet stil. */
const MEET = { weg: 0, t: null };
function meten(g, S) {
  const p = M.PERSONEN[S.wie || 'A'], t = S.stil ? .13 : g.t * .8, nu = M.golf(t, p), m = S.manchet ?? 22, open = nu > m ? Math.min(1, .35 + (nu - m) / 5) : 0, h = M.hoor(m, p), vrij = m <= p.onder;
  if (!S.stil) { const dt = MEET.t == null ? 0 : Math.max(0, Math.min(.1, g.t - MEET.t)); MEET.t = g.t; MEET.weg += dt * (vrij ? 46 : open ? 110 * open : 0); }
  g.kader(460, 404, () => {
    const K = g.K, c = g.ctx;
    // wijzerplaat
    g.bol(74, 78, 62, '#fff', K.ink, 3); for (let i = 0; i <= 24; i++) { const a = Math.PI * (.75 + 1.5 * i / 24), r = i % 4 ? 54 : 49; g.lijn([[74 + 58 * Math.cos(a), 78 + 58 * Math.sin(a)], [74 + r * Math.cos(a), 78 + r * Math.sin(a)]], K.ink, i % 4 ? 1 : 2); if (i % 4 === 0) g.tekst(String(i), 74 + 38 * Math.cos(a), 82 + 38 * Math.sin(a), { uitlijn: 'center', grootte: 13 }); }
    const a = Math.PI * (.75 + 1.5 * Math.min(24, m) / 24); g.lijn([[74, 78], [74 + 46 * Math.cos(a), 78 + 46 * Math.sin(a)]], K.rood, 3); g.bol(74, 78, 5, K.ink); g.tekst('kPa', 74, 122, { uitlijn: 'center', grootte: 13 }); g.tekst(`manchet ${fmt(m)} kPa`, 74, 160, { uitlijn: 'center', grootte: 14 }); g.tekst(`${Math.round(M.mmHg(m))} mmHg`, 74, 176, { uitlijn: 'center', grootte: 13, vet: false });
    // arm in de lengte: manchet, slagader
    const y0 = 92; c.fillStyle = '#f1c9ab'; c.fillRect(164, 24, 292, 136); g.lijn([[164, 24], [456, 24]], '#b98463', 2); g.lijn([[164, 160], [456, 160]], '#b98463', 2);
    const druk = Math.min(1, m / 22) * 20; g.vak(236, 8, 100, 20 + druk, 6, '#7da7d9'); g.vak(236, 156 - druk, 100, 20 + druk, 6, '#7da7d9'); g.tekst('manchet', 286, 22, { uitlijn: 'center', grootte: 13 });
    const r = x => { const u = Math.max(0, 1 - Math.abs(x - 286) / 62), s = u > .35 ? 1 : u / .35, vol = 13 + (nu - p.onder) / (p.boven - p.onder) * 2; return Math.max(1.2, vol * (1 - s) + s * (vrij ? vol : 13 * open)); }, bv = [], on = []; for (let x = 164; x <= 456; x += 4) { bv.push([x, y0 - r(x)]); on.push([x, y0 + r(x)]); }
    c.beginPath(); [...bv, ...on.reverse()].forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.closePath(); c.fillStyle = '#e2544a'; c.fill(); g.lijn(bv, '#8e2a24', 3); g.lijn(on, '#8e2a24', 3);
    if (!S.stil) for (let i = 0; i < 12; i++) { const x = 168 + ((i * 24 + MEET.weg) % 284); if (r(x) < 3) continue; g.bol(x, y0 + Math.sin(i * 2.4) * r(x) * .5, Math.min(4, r(x) * .5), '#8e2a24', null); }
    g.tekst('slagader in de arm', 172, 128, { grootte: 13 }); g.lijn([[400, 112], [400, 150], [430, 186]], K.ink, 4); g.bol(400, 111, 9, '#c9d4e5', K.ink, 2);
    const klop = h === 'kloppen' && nu > m; g.tekst(S.vraag && !S.geluid ? '' : h === 'kloppen' ? (klop ? 'klop!' : '. . .') : 'stil', 446, 206, { uitlijn: 'right', grootte: klop ? 24 : 16, kleur: klop ? K.oranje : K.soft });
    // grafiek
    const A = g.assen({ x: 46, y: 226, w: 404, h: 138 }, { xmin: 0, xmax: 4, ymin: 0, ymax: 24, xt: [], yt: [0, 8, 16, 24], yl: 'druk (kPa)', xl: 'tijd' });
    if (S.golf) g.lijn(Array.from({ length: 201 }, (_, i) => [A.X(i / 50), A.Y(M.golf(Math.max(0, Math.floor((t - 3.2) / .8)) * .8 + i / 50, p))]), ROOD, 2.6); g.lijn([[46, A.Y(m)], [450, A.Y(m)]], '#3b6fb0', 3, [9, 5]); g.tekst('manchet', 446, A.Y(m) - 6, { uitlijn: 'right', grootte: 13, kleur: '#2a5a96', achter: true });
    if (!S.golf && !S.vraag) g.tekst('De bloeddruk is verborgen. Luister en lees af.', 248, 352, { uitlijn: 'center', grootte: 14, kleur: K.soft, achter: true });
  });
}

/* ---------- druk, snelheid en oppervlak langs de vaten ---------- */
const mengkleur = f => { const a = [47, 111, 208], b = [201, 58, 46]; return `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * Math.max(0, Math.min(1, f)))).join(',')})`; };
/** Reistijd langs de vaten: deel van de tijd → plek u (0 aorta, 1 holle ader). */
const REIS = (() => { const n = 400, som = [0]; for (let i = 0; i < n; i++) som.push(som[i] + 1 / Math.max(.05, M.langs((i + .5) / n).snelheid) ** .4); return som.map(v => v / som[n]); })();
export const uBij = f => { let a = 0, b = REIS.length - 1; while (b - a > 1) { const m = (a + b) >> 1; REIS[m] <= f ? a = m : b = m; } return (a + (f - REIS[a]) / (REIS[b] - REIS[a])) / (REIS.length - 1); };
/** Hoogte van baan j (0–8) op plek u, langs dezelfde bochten als de getekende vaten. */
const yBij = (u0, j) => { const u = Math.min(u0, 1 - u0), T = [30, 74, 118], F = [14, 30, 46, 58, 74, 90, 102, 118, 134], tak = Math.floor(j / 3), bocht = (a, b, p, q) => { const x = (u - a) / (b - a); let lo = 0, hi = 1; for (let k = 0; k < 12; k++) { const s = (lo + hi) / 2; 1.5 * s * (1 - s) + s ** 3 < x ? lo = s : hi = s; } const s = (lo + hi) / 2; return p + (q - p) * (3 * s * s - 2 * s ** 3); };
  return u < .22 ? 74 + (j % 3 - 1) * 5 : u < .39 ? bocht(.22, .39, 74, T[tak]) : u < .475 ? bocht(.39, .475, T[tak], F[j]) : F[j]; };
function vaten(g, S) {
  const w = S.wat || 'druk', s = S.plek ?? .1;
  g.kader(460, 392, () => {
    const b = { x: 46, y: 172, w: 404, h: 170 }, X = u => b.x + u * b.w, K = g.K, buis = (van, naar, d, kl) => { const c = g.ctx; c.beginPath(); c.moveTo(X(van[0]), van[1]); const m = (X(van[0]) + X(naar[0])) / 2; c.bezierCurveTo(m, van[1], m, naar[1], X(naar[0]), naar[1]); c.strokeStyle = kl; c.lineWidth = d; c.lineCap = 'round'; c.stroke(); };
    const T = [30, 74, 118], F = [14, 30, 46, 58, 74, 90, 102, 118, 134];
    [[0, .22, .39, .475, 1], [1, .785, .62, .535, 0]].forEach(([u0, u1, u2, u3, f]) => { T.forEach((y, i) => { F.slice(i * 3, i * 3 + 3).forEach(z => buis([u2, y], [u3, z], 4, mengkleur(f * .8 + .1))); buis([u1, 74], [u2, y], 9, mengkleur(f)); }); buis([u0, 74], [u1, 74], 22, mengkleur(f)); });
    F.forEach(y => { for (let i = 0; i < 6; i++) g.lijn([[X(.475 + i * .01), y], [X(.485 + i * .01), y]], mengkleur(.9 - i * .16), 2.5); });
    const cfg = { druk: [18, [0, 4, 8, 12, 16], 'bloeddruk (kPa)'], snelheid: [110, [0, 25, 50, 75, 100], 'snelheid (% van de aorta)'], oppervlak: [5000, [0, 1000, 2000, 3000, 4000, 5000], 'totale doorsnede (cm²)'] }[w];
    const A = g.assen(b, { xmin: 0, xmax: 1, ymin: 0, ymax: cfg[0], xt: [], yt: [], yl: cfg[2] }); cfg[1].forEach(v => { g.lijn([[b.x, A.Y(v)], [b.x + b.w, A.Y(v)]], '#e6ebf3', 1); g.tekst(String(v), b.x - 6, A.Y(v) + 4, { uitlijn: 'right', grootte: 12, vet: false, kleur: K.soft }); });
    // Bloedcellen: hun tempo volgt de snelheid in het model. Het verschil is verkleind, anders staan ze in de haarvaten bijna stil.
    if (!S.stil) for (let i = 0; i < 45; i++) { const u = uBij((g.t * .07 + i * .618) % 1), y = yBij(u, i % 9); g.bol(X(u), y, u > .39 && u < .62 ? 2.6 : 4, u < .505 ? '#8e1f1a' : '#1c3f86', '#fff', 1); }
    if (!S.nummers) g.tekst('verschil in snelheid is verkleind getekend', X(1), 388, { uitlijn: 'right', grootte: 11.5, vet: false, kleur: K.soft });
    M.VATEN.slice(1).forEach(v => g.lijn([[X(v[1]), 146], [X(v[1]), b.y + b.h]], '#aab6c8', 1, [3, 4]));
    const n = Array.from({ length: 201 }, (_, i) => i / 200);
    if (w === 'druk') { g.lijn(n.map(u => [X(u), A.Y(M.langs(u).hoog)]), '#e6a19b', 1.5, [5, 4]); g.lijn(n.map(u => [X(u), A.Y(M.langs(u).laag)]), '#e6a19b', 1.5, [5, 4]); const t = S.stil ? 0 : g.t; g.lijn(Array.from({ length: 501 }, (_, i) => { const u = i / 500, l = M.langs(u), f = M.golf(((u * 14 - t * .9) % 1 + 1) % 1 * .8, { boven: 1, onder: 0 }); return [X(u), A.Y(l.laag + (l.hoog - l.laag) * f)]; }), ROOD, 2.6); }
    else g.lijn(n.map(u => [X(u), A.Y(M.langs(u)[w])]), w === 'snelheid' ? K.blauw : K.oranje, 3);
    const namen = [['aorta', .11], ['slagaders', .305], ['haarvaten', .505], ['aders', .70], ['holle ader', .89]]; if (!S.nummers) namen.forEach(([a, u], i) => g.tekst(a, X(u), 360 + (i === 2 ? 14 : 0), { uitlijn: 'center', grootte: 13 }));
    if (S.nummers) return; if (S.wijs !== false) { g.lijn([[X(s), 4], [X(s), b.y + b.h]], K.ink, 2); g.bol(X(s), 74, 6, AMBER); const l = M.langs(s), tx = w === 'druk' ? (l.hoog - l.laag > .3 ? `${fmt(l.hoog, 2)} en ${fmt(l.laag, 2)} kPa` : `${fmt((l.hoog + l.laag) / 2, 2)} kPa`) : w === 'snelheid' ? `${fmt(l.snelheid, 2)}%` : `${fmt(l.oppervlak, 2)} cm²`; g.tekst(tx, X(s), 13, { uitlijn: 'center', grootte: 15, achter: true, kleur: K.vak }); }
  });
}

/* ---------- rust en inspanning ---------- */
const OK = ['#c93a2e', '#c99a06', '#8a5a2b', '#6d28d9', '#d98a6a', '#8e2a24', '#9aa5b8'];
function sport(g, S) {
  const q = M.inspanning(S.x ?? 0, S.getraind), K = g.K, t = S.stil ? 0 : g.t;
  g.kader(460, 404, () => {
    const per = 60 / q.f, f = (t / per) % 1, kl = Math.max(0, Math.sin(Math.min(1, f / .45) * Math.PI)); hart(g, 10 + kl * 2, 6 + kl * 3, 92 - kl * 4, { boezem: 0, kamer: kl, hart: kl > .1 ? 0 : 1, slagader: kl > .3 ? 1 : 0 });
    if (!S.vraag) { [[`${Math.round(q.f)}`, 'slagen per minuut'], [`${Math.round(q.slag)} mL`, 'slagvolume'], [`${fmt(q.hmv, 2)} L`, 'hartminuutvolume']].forEach(([a, b], i) => { const x = 178 + i * 108; g.tekst(a, x, 60, { uitlijn: 'center', grootte: 23, kleur: i === 2 ? K.vak : K.ink }); g.tekst(b, x, 82, { uitlijn: 'center', grootte: 12.5, vet: false }); if (i < 2) g.tekst(i ? '=' : '×', x + 54, 60, { uitlijn: 'center', grootte: 20, kleur: K.soft }); }); }
    else g.tekst(S.kop || 'Verdeling van het bloed', 280, 66, { uitlijn: 'center', grootte: 16 });
    g.tekst('orgaan', 8, 164, { grootte: 12.5, kleur: K.soft }); g.tekst('liter per minuut', 106, 164, { grootte: 12.5, kleur: K.soft }); g.tekst('deel', 452, 164, { uitlijn: 'right', grootte: 12.5, kleur: K.soft });
    q.deel.forEach((d, i) => { const y = 174 + i * 32, w = d.L / 24 * 290; g.tekst(d.n, 8, y + 18, { grootte: 14 }); g.vak(104, y + 3, Math.max(2, w), 21, 3, OK[i]); g.tekst(S.vraag && S.verberg ? '?' : `${fmt(d.L, 2)} L`, 110 + w, y + 19, { grootte: 13.5 }); g.tekst(`${fmt(d.p, 2)}%`, 452, y + 19, { uitlijn: 'right', grootte: 13.5, vet: false }); });
  });
}

/* ---------- voor en na de geboorte ---------- */
function geboorte(g, S) {
  const voor = S.voor !== false, V = M.GEBOORTE[voor ? 'voor' : 'na'], K = g.K, t = S.stil ? 0 : g.t, fo = voor || S.open === 'foramen', du = voor || S.open === 'ductus', kl = f => mengkleur((f - .4) / .56);
  g.kader(460, 456, () => {
    const vat = (p, f, d = 15) => { g.lijn(p, K.ink, d + 4); g.lijn(p, kl(f), d); }, stip = (p, n, v, f) => { if (S.stil) return; const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), T = L.reduce((a, b) => a + b); for (let i = 0; i < n; i++) { let r = ((t * v + i / n) % 1) * T, j = 0; while (j < L.length - 1 && r > L[j]) r -= L[j++]; const u = Math.min(1, r / L[j]); g.bol(p[j][0] + (p[j + 1][0] - p[j][0]) * u, p[j][1] + (p[j + 1][1] - p[j][1]) * u, 3.6, '#fff', K.ink, 1); } };
    const holle = [[200, 352], [60, 352], [60, 150], [130, 150]], lsl = [[130, 238], [94, 238], [94, 34], [166, 34]], la = [[294, 34], [366, 34], [366, 150], [330, 150]], ao = [[330, 238], [410, 238], [410, 352], [340, 352]], db = [[94, 238], [94, 296], [410, 296]], na = [[410, 352], [410, 414], [340, 414]], nv = [[200, 414], [60, 414], [60, 352]];
    vat(holle, V.holleader); if (du) vat(db, voor ? V.long * .4 + V.rechts * .6 : .97, 12); vat(lsl, V.rechts, voor ? 8 : 15); vat(la, V.long, voor ? 8 : 15); vat(ao, V.aorta); if (voor) { vat(na, V.aorta, 11); vat(nv, V.placenta, 11); }
    g.vak(120, 112, 220, 172, 22, '#f0b9ae', K.ink, 2);
    g.vak(130, 122, 92, 58, 8, kl(V.rechts), K.ink, 2.2); g.vak(238, 122, 92, 58, 8, kl(V.links), K.ink, 2.2); g.vak(130, 196, 92, 78, 8, kl(V.rechts), K.ink, 2.2); g.vak(238, 196, 92, 78, 8, kl(V.links), K.ink, 2.2);
    [[176, 146, 'rechter-'], [176, 162, 'boezem'], [284, 146, 'linker-'], [284, 162, 'boezem'], [176, 240, 'rechter-'], [176, 256, 'kamer'], [284, 240, 'linker-'], [284, 256, 'kamer']].forEach(([x, y, n]) => g.tekst(n, x, y, { uitlijn: 'center', grootte: 13, kleur: '#fff' }));
    [176, 284].forEach((x, i) => { g.ctx.fillStyle = kl(i ? V.links : V.rechts); g.ctx.fillRect(x - 16, 178, 32, 20); g.pijl(x, 176, x, 200, '#fff', 3); });
    if (fo) { g.ctx.fillStyle = kl(voor ? .61 : .9); g.ctx.fillRect(220, 126, 20, voor ? 14 : 8); voor && g.pijl(212, 133, 250, 133, '#fff', 3); if (!voor) { g.pijl(248, 130, 212, 130, '#fff', 2.5); } }
    g.vak(166, 10, 128, 48, 16, voor ? '#e7d5dc' : '#ffd9d3', K.ink, 2); g.tekst(voor ? 'longen (dicht)' : 'longen', 230, 39, { uitlijn: 'center', grootte: 14 });
    g.vak(200, 332, 140, 40, 14, '#f6e3d3', K.ink, 2); g.tekst('lichaam', 270, 357, { uitlijn: 'center', grootte: 14 }); if (voor) { g.vak(200, 394, 140, 40, 14, '#f3b7b0', K.ink, 2); g.tekst('placenta', 270, 419, { uitlijn: 'center', grootte: 14 }); }
    stip(holle, 6, .12); stip(lsl, voor ? 2 : 5, voor ? .07 : .15); stip(la, voor ? 2 : 5, voor ? .07 : .15); stip(ao, 5, .18); if (voor) { stip(db, 5, .12); stip(na, 3, .18); stip(nv, 4, .12); } else if (S.open === 'ductus') stip([...db].reverse(), 5, .1);
    // door de boezems en kamers
    stip([[130, 132], [196, 132], [196, 224], [130, 224]], 4, .2); stip([[330, 132], [264, 132], [264, 224], [330, 224]], 4, .2); if (voor) stip([[196, 133], [264, 133]], 2, .3); else if (S.open === 'foramen') stip([[264, 130], [196, 130]], 2, .3);
    if (S.vraag) { if (fo) letter(g, 'A', 230, 104); if (du) letter(g, 'B', 250, 296); return; }
    if (voor || S.open === 'foramen') { g.lijn([[230, 128], [230, 98]], K.ink, 1.5); g.tekst('foramen ovale', 230, 92, { uitlijn: 'center', grootte: 14, achter: true, kleur: K.oranje }); } if (du) g.tekst('ductus Botalli', 252, 316, { uitlijn: 'center', grootte: 14, kleur: K.oranje, achter: true });
    [['holle ader', 6, 226], ['aorta', 418, 226]].forEach(([n, x, y]) => g.tekst(n, x, y, { grootte: 13, achter: true })); g.tekst('longslagader', 6, 22, { grootte: 13 }); g.tekst('longader', 374, 22, { grootte: 13 }); if (voor) { g.tekst('navelstrengader', 52, 446, { grootte: 13 }); g.tekst('navelstrengslagaders', 452, 446, { uitlijn: 'right', grootte: 13 }); }
  });
}
const letter = (g, l, x, y) => { g.bol(x, y, 13, '#fff', g.K.ink, 2); g.tekst(l, x, y + 6, { uitlijn: 'center', grootte: 16 }); };

/* ---------- zwaartekracht: mens en giraffe met hart, slagader en hersenen op de goede plek ---------- */
const plaatje = f => { const i = new Image(); i.src = 'foto/' + f; return i; }, MENS = plaatje('mens.svg'), GIRAF = plaatje('giraf.svg'), DRINKT = plaatje('drinken.webp');
/** Plek van hart, hersenen en slagader in elk plaatje (deel van breedte en hoogte). */
const LIJF = {
  mens: { b: MENS, v: 512 / 1536, hart: [.53, .283], hoofd: [.5, .067], weg: [[.53, .283], [.5, .22], [.5, .15], [.5, .067]] },
  giraf: { b: GIRAF, v: 1326 / 1536, hart: [.60, .53], hoofd: [.885, .085], weg: [[.6, .53], [.625, .44], [.7, .34], [.785, .2], [.84, .105], [.885, .085]] },
  drinkt: { b: DRINKT, v: 1024 / 972, hart: [.575, .425], hoofd: [.325, .605], weg: [[.575, .425], [.53, .37], [.46, .43], [.4, .5], [.325, .605]] }
};
function hoogte(g, S) {
  const wie = S.hart !== undefined ? 'staan' : S.wie || 'staan', q = S.hart !== undefined ? S : M.HOUDING[wie], n = S.g ?? 1, h = q.h, p = M.hoofd(q.hart, h, n), K = g.K, c = g.ctx, t = S.stil ? 0 : g.t, lig = h === 0, L = LIJF[wie === 'giraf' || wie === 'drinkt' ? wie : 'mens'];
  g.kader(460, 392, () => {
    const foto = wie === 'drinkt', H = foto ? 280 : lig ? 400 : 356, B = H * L.v, x0 = foto ? 82 : lig ? 30 : wie === 'giraf' ? 0 : 44, y0 = foto ? 4 : 22, plek = ([u, v]) => lig ? [x0 + v * H, 150 + (1 - u) * B - B / 2] : [x0 + u * B, y0 + v * H];
    const tint = w => { const f = Math.max(0, Math.min(1, w / 27)); return `rgb(${Math.round(250 - 60 * f)},${Math.round(214 - 176 * f)},${Math.round(205 - 175 * f)})`; };
    if (L.b.naturalWidth) { c.save(); if (foto) { c.beginPath(); c.roundRect(x0, y0, B, H, 10); c.clip(); c.drawImage(L.b, x0, y0, B, H); } else if (lig) { c.translate(x0, 150 + B / 2); c.rotate(-Math.PI / 2); c.drawImage(L.b, 0, 0, B, H); } else c.drawImage(L.b, x0, y0, B, H); c.restore(); }
    if (lig) g.vak(24, 150 + B / 2 + 2, 412, 10, 4, '#c9d4e5', K.ink, 1.5); else if (!foto) g.lijn([[0, y0 + H], [wie === 'giraf' ? 310 : 230, y0 + H]], K.ink, 2);
    const P = L.weg.map(plek), dik = foto ? 9 : wie === 'giraf' ? 8 : 7, F = P.slice(1).map((e, i) => Math.hypot(e[0] - P[i][0], e[1] - P[i][1])), T = F.reduce((a, b) => a + b), op = u => { let r = u * T, i = 0; while (i < F.length - 1 && r > F[i]) r -= F[i++]; const w = Math.min(1, r / F[i]); return [P[i][0] + (P[i + 1][0] - P[i][0]) * w, P[i][1] + (P[i + 1][1] - P[i][1]) * w]; }, hart_ = plek(L.hart), top = plek(L.hoofd);
    g.lijn(P, K.ink, dik + 4); for (let i = 0; i < 30; i++) { const a = op(i / 30), b = op((i + 1) / 30), deel = lig ? 0 : (hart_[1] - a[1]) / (hart_[1] - top[1]) * h; g.lijn([a, b], tint(M.hoofd(q.hart, deel, n)), dik); }
    if (p > 0) for (let i = 0; i < 5; i++) { const u = S.stil ? i / 5 : (t * .3 + i / 5) % 1; g.bol(...op(u), 3.4, '#fff', K.ink, 1); } else if (!S.stil) for (let i = 0; i < 3; i++) { const u = Math.abs(((t * .35 + i / 3) % 1) - .5) * .8 * Math.max(.2, q.hart / (10.3 * n * h)); g.bol(...op(u), 3.4, '#fff', K.ink, 1); }
    const kl = S.stil ? 0 : Math.max(0, Math.sin(t * 7)); c.save(); c.translate(...hart_); c.scale(1 - kl * .12, 1 - kl * .12); c.rotate(-.3); const s = wie === 'giraf' || foto ? 1.25 : 1; c.beginPath(); c.moveTo(0, 15 * s); c.bezierCurveTo(-20 * s, 3 * s, -14 * s, -13 * s, 0, -6 * s); c.bezierCurveTo(14 * s, -13 * s, 20 * s, 3 * s, 0, 15 * s); c.closePath(); c.fillStyle = '#c8322a'; c.fill(); c.strokeStyle = K.ink; c.lineWidth = 2; c.stroke(); c.restore();
    const [a, b, hk] = wie === 'giraf' ? [11, 7, .3] : foto ? [13, 9, 1] : [12, 10, 0]; c.beginPath(); c.ellipse(...top, a, b, hk, 0, 7); c.fillStyle = p > 0 ? tint(p) : '#f4f4f8'; c.fill(); c.strokeStyle = K.ink; c.lineWidth = 2; c.stroke();
    // hoogteverschil
    if (!lig) { const mx = foto ? 118 : wie === 'giraf' ? 306 : 196; [hart_, top].forEach(e => g.lijn([[e[0] + (foto ? -14 : 16), e[1]], [mx, e[1]]], foto ? '#fff' : K.ink, 1.6, [5, 4])); const mid = (hart_[1] + top[1]) / 2, r = Math.sign(top[1] - hart_[1]); g.pijl(mx, mid, mx, top[1], foto ? '#fff' : K.ink, 2.4); g.pijl(mx, mid, mx, hart_[1], foto ? '#fff' : K.ink, 2.4); g.tekst(`${fmt(Math.abs(h))} m`, mx + (foto ? 0 : 6), mid + 5 + (foto ? 0 : 0), { uitlijn: foto ? 'center' : 'left', grootte: 15, achter: true }); }
    const tx = foto ? 385 : lig ? top[0] + 4 : wie === 'giraf' ? 340 : 262, ty = foto ? top[1] + 4 : lig ? 60 : top[1] + 6, links = lig || foto ? 'center' : 'left', wijd = foto || wie === 'giraf' ? 120 : 190;
    const blok = (x, y, kop, groot, klein, kleur, uit = links) => { g.tekst(kop, x, y - 18, { uitlijn: uit, grootte: 13, kleur: K.soft }); g.tekst(groot, x, y + 4, { uitlijn: uit, grootte: 20, kleur }); if (klein) g.tekst(klein, x, y + 22, { uitlijn: uit, grootte: 13.5, max: wijd }); };
    const waarde = S.vraag ? '? kPa' : p > 0 ? `${fmt(p, 3)} kPa` : 'geen druk', oordeel = S.vraag ? '' : p < 6 ? 'te weinig bloed' : p > 30 ? 'hoge druk' : 'genoeg druk', rood = p < 6 && !S.vraag ? K.rood : K.vak;
    if (foto) { blok(150, 322, 'hersenen', waarde, oordeel, rood); blok(310, 322, 'bij het hart', `${fmt(q.hart, 3)} kPa`, '', K.ink); }
    else if (lig) { blok(70, 60, 'hersenen', waarde, oordeel, rood); blok(230, 60, 'bij het hart', `${fmt(q.hart, 3)} kPa`, '', K.ink); }
    else { blok(tx, Math.max(40, ty), 'hersenen', waarde, oordeel, rood); blok(tx, hart_[1] + 10, 'bij het hart', `${fmt(q.hart, 3)} kPa`, '', K.ink); }
    if (n > 1) { const gx = foto || lig ? 416 : 420, gy = foto ? 300 : lig ? 268 : 230; g.pijl(gx, gy, gx, gy + 12 + 20 * n / (foto ? 2 : 1), K.oranje, 6); g.tekst(`${fmt(n)} × g`, gx, gy - 8, { uitlijn: 'center', grootte: 17, kleur: K.oranje }); }
  });
}
export const SCENES = { cyclus, druk, geleiding, strook, meten, vaten, sport, geboorte, hoogte, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
