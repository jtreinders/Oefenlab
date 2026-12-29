// Wind en zeilboten. Een zeilboot vaart vrij over het water: hij kruist tegen de wind in, keert voor vaste bruggen en houdt zich aan de vaarregels (BPR 6.04 en 6.17).
// Geen beeld, dus los te testen. Hoeken: 0 = oost, tegen de klok in; het kompas (0 = noord, met de klok mee) alleen in zetWind.
const PI = Math.PI, norm = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a; }, hyp = Math.hypot, klem = (x, a, b) => Math.max(a, Math.min(b, x));
export const ZEIL = { naam: 'zeilboot', len: 6.4, br: 2.1, vmax: 2.7, a: .3, b: .5 };
export const STREEK = ['noord', 'noordoost', 'oost', 'zuidoost', 'zuid', 'zuidwest', 'west', 'noordwest'], KORT = ['N', 'NO', 'O', 'ZO', 'Z', 'ZW', 'W', 'NW'];
export const KRACHT = ['stil', 'zwak', 'zwak', 'matig', 'matig', 'vrij krachtig', 'krachtig']; // benamingen van de schaal van Beaufort
const MS = [0, .9, 2.4, 4.4, 6.7, 9.3, 12.3], ROMP = [0, .75, 1.35, 1.9, 2.3, 2.55, 2.65]; // midden van de windkracht in m/s; vaart met halve wind in m/s
export const HOOG = 46 * PI / 180; // scherper dan dit kan de boot niet aan de wind varen
export const wind = (streek = 5, bft = 3) => ({ streek, bft, ms: MS[bft], uit: norm(PI / 2 - streek * PI / 4) });
// Deel van de vaart met halve wind, naar de hoek met de wind (0 = recht in de wind).
const PUNT = [[0, 0], [30, 0], [40, .45], [46, .66], [60, .84], [90, 1], [120, .98], [150, .8], [180, .66]];
export function vaart(W, h) { const g = Math.abs(norm(h - W.uit)) * 180 / PI; let i = 0; while (i < PUNT.length - 2 && PUNT[i + 1][0] < g) i++; const [a, p] = PUNT[i], [b, q] = PUNT[i + 1]; return ROMP[W.bft] * (p + (q - p) * klem((g - a) / (b - a), 0, 1)); }
// Kleinste afstand als beide boten hun koers en vaart houden: [tijd, afstand].
export function nader(ax, ay, au, av, bx, by, bu, bv) { const x = bx - ax, y = by - ay, u = bu - au, v = bv - av, n = u * u + v * v, t = n < 1e-4 ? 0 : -(x * u + y * v) / n; return [t, hyp(x + u * t, y + v * t)]; }

// Water waar een zeilboot past: breed genoeg. Een vaste brug (w.br, in meters langs de lijn) is een grens, want de mast is te hoog.
const MIN = 20, past = w => w.t === 'VW' && w.w >= MIN;
export const vrijStuk = (w, s) => { const g = [-1e3, ...(w.br || []), w.L + 1e3]; for (let i = 0; i < g.length; i += 2) if (s >= g[i] && s <= g[i + 1]) return [Math.max(0, g[i]), Math.min(w.L, g[i + 1]), g[i] > -1, g[i + 1] < w.L + 1]; return null; };
function langs(w, x, y) { let b = 1e9, s = 0; for (let i = 0; i < w.x.length - 1; i++) { const ax = w.x[i], ay = w.y[i], dx = w.x[i + 1] - ax, dy = w.y[i + 1] - ay, t = klem(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = hyp(ax + dx * t - x, ay + dy * t - y); if (d < b) { b = d; s = w.c[i] + t * (w.c[i + 1] - w.c[i]); } } return s; }

export class Zeilvaart {
  constructor(wereld, W) { this.wereld = wereld; this.W = W; this.volgend = 0; }
  // Nieuwe zeilboot in de buurt, buiten beeld.
  vul(begin) { if (this.wereld.leeg) return; const w = this.wereld, n = w.n, R = w.R; if (!this.W.bft || w.z.length >= (w.druk.auto < 8 ? 2 : w.druk.auto > 14 ? 4 : 3)) return; const E = n.bij(...w.mid, 220).filter(e => past(n.wegen[e])); if (!E.length) return;
    const e = E[Math.floor(R() * E.length)], g = n.wegen[e], s = R() * g.L, st = vrijStuk(g, s); if (!st || (st[2] && s - st[0] < 22) || (st[3] && st[1] - s < 22) || (st[2] && st[3] && st[1] - st[0] < 90)) return;
    const q = n.punt(g, s), af = w.af(q); if (af > 185 || af < (begin ? 38 : 100)) return; const a = Math.atan2(q.ty, q.tx), ri = R() < .5 ? 0 : 1, h = norm(a + (ri ? PI : 0));
    if (n.kant(q.x, q.y) < 6 || [...w.v, ...w.z].some(j => { const p = w.pos(j); return hyp(p.x - q.x, p.y - q.y) < 18 + j.S.len; })) return;
    const v = { id: ++w.nr, soort: 'zeil', S: ZEIL, vrij: true, x: q.x, y: q.y, z: q.z, h, hel: 0, v: 0, e, ri, s, boeg: norm(h - this.W.uit) > 0 ? 1 : -1, om: w.t, dr: 0, wacht: 0, sa: 0, giek: 0, pas: [], volgPas: 0 }; v.h = this.koers(v).h; v.v = vaart(this.W, v.h); w.z.push(v); }
  // Gewenste koers: langs het water, of kruisend als dat te dicht tegen de wind in is.
  koers(v) { const n = this.wereld.n, g = n.wegen[v.e], m = v.ri ? -1 : 1, q = n.punt(g, v.s + m * 15), o = Math.min(g.w * .22, 7), over = Math.max(0, v.ri ? 15 - v.s : v.s + 15 - g.L), tx = q.x + m * q.tx * over + m * q.ty * o, ty = q.y + m * q.ty * over - m * q.tx * o, hc = Math.atan2(ty - v.y, tx - v.x), a = norm(hc - this.W.uit);
    if (Math.abs(a) >= HOOG + (v.kruis ? .1 : 0)) { v.boeg = a > 0 ? 1 : -1; return { h: hc, kruis: false }; } return { h: norm(this.W.uit + v.boeg * HOOG), kruis: true }; }
  // Verder op het net: volgende water, of omkeren bij een brug, smal water of het einde.
  verder(v) { const n = this.wereld.n; let g = n.wegen[v.e]; v.s = langs(g, v.x, v.y); const st = vrijStuk(g, v.s), t = this.wereld.t; if (st && t - (v.gekeerd ?? -99) > 6) { const d = v.ri ? v.s - st[0] : st[1] - v.s; if ((v.ri ? st[2] : st[3]) && d < 20) { v.ri = 1 - v.ri; v.gekeerd = t; return; } }
    if (v.ri ? v.s > 3 : v.s < g.L - 3) return; const k = n.knopen[v.ri ? g.a : g.b], i = k.ar.findIndex(a => a.e === v.e && a.s === (v.ri ? 0 : 1)); let b = -1, bh = 1.3; k.ar.forEach((a, j) => { const o = n.wegen[a.e]; if (j === i || !past(o)) return; const s = a.s ? o.L - 1 : 1, u = vrijStuk(o, s); if (!u || (a.s ? u[2] && u[1] - u[0] < 45 : u[3] && u[1] - u[0] < 45)) return; const h = Math.abs(n.hoek(k, i, j)); if (h < bh) { bh = h; b = j; } });
    if (b < 0) { if (t - (v.gekeerd ?? -99) > 6) { v.ri = 1 - v.ri; v.gekeerd = t; } return; } v.e = k.ar[b].e; v.ri = k.ar[b].s ? 1 : 0; v.s = v.ri ? n.wegen[v.e].L : 0; }
  stap(dt) { const w = this.wereld, n = w.n, W = this.W; if (!n.veld) return; if (w.t > this.volgend) { this.volgend = w.t + .5; this.vul(); }
    for (const v of w.z) { this.verder(v); const k = this.koers(v); v.kruis = k.kruis; let h = k.h, los = 0; const C = Math.cos(v.h), D = Math.sin(v.h), ver = 5 + v.v * 3.2, vk = n.kant(v.x + C * ver, v.y + D * ver);
      if (v.kruis && vk < 3 && w.t - v.om > 5) { v.boeg = -v.boeg; v.om = w.t; h = norm(W.uit + v.boeg * HOOG); } // overstag voor de kant
      else if (!v.kruis && vk < 2.4) { const gx = n.kant(v.x + 1.5, v.y) - n.kant(v.x - 1.5, v.y), gy = n.kant(v.x, v.y + 1.5) - n.kant(v.x, v.y - 1.5); if (hyp(gx, gy) > .05) h = norm(v.h + klem(norm(Math.atan2(gy, gx) - v.h), -.8, .8)); }
      // andere boten: wie stuurboordwal volgt, gaat voor; dan laat de zeilboot de schoot vieren of gaat hij overstag
      v.ruimte = false; for (const j of [...w.v, ...w.z]) { if (j === v || (j === w.speler && j.vrij && v.eis)) continue; const p = w.pos(j, j.S.len / 2), d = hyp(p.x - v.x, p.y - v.y); if (d > 50 + j.S.len) continue; const V = j.v, [t, a] = nader(v.x, v.y, C * v.v, D * v.v, p.x, p.y, Math.cos(p.hoek) * V, Math.sin(p.hoek) * V), r = (j.S.br + ZEIL.br) / 2 + 1.6 + j.S.len * .3; if (t < -.5 || t > 9 || a > r) continue;
        if (j.zeilt && Math.cos(j.h - v.h) > .7 && (p.x - v.x) * C + (p.y - v.y) * D < 0) continue; // wie oploopt, blijft zelf vrij
        if (j.soort === 'zeil' || j.zeilt && !this.wal(j)) { if (v.boeg === j.boeg ? (p.x - v.x) * Math.cos(W.uit) + (p.y - v.y) * Math.sin(W.uit) > 0 : v.boeg > 0) continue; } // zeil over bakboord gaat voor; bij dezelfde boeg de boot aan lij
        if (j.zeilt) { v.wijk = w.t; continue; }
        v.ruimte = true; if (v.kruis && t > 2.5 && w.t - v.om > 5) { v.boeg = -v.boeg; v.om = w.t; h = norm(W.uit + v.boeg * HOOG); } else { los = 1; const zij = C * (p.y - v.y) - D * (p.x - v.x) > 0 ? -1 : 1; if (d < 22) h = norm(v.h + zij * .7); } }
      // voorrang geven aan een zeilende speler: opzij blijven en achter die boot langs, niet ervoor stilvallen
      const P = w.speler; if (P?.zeilt && w.t - (v.wijk ?? -99) < 9) { const x = P.x - v.x, y = P.y - v.y, d = hyp(x, y), vr = -(x * Math.cos(P.h) + y * Math.sin(P.h)); if (d > 45 || vr < -4) { v.wijk = -99; v.wz = 0; } else { v.ruimte = true; const c = Math.cos(P.h), e = Math.sin(P.h), k = c * -y + e * x, mik = q => Math.atan2(y + c * q * 9 - e * 3, x - e * q * 9 - c * 3), kan = q => Math.abs(norm(mik(q) - W.uit)) > HOOG - .2; let zij = v.wz || (Math.abs(k) < 2.5 ? (kan(-1) ? -1 : 1) : Math.sign(k)); if (!kan(zij) && Math.abs(k) < 5 && kan(-zij)) zij = -zij; v.wz = zij; h = mik(zij); const g = norm(h - W.uit); if (Math.abs(g) < HOOG) h = norm(W.uit + (Math.abs(g) > .25 ? Math.sign(g) : norm(v.h - W.uit) > 0 ? 1 : -1) * HOOG); } }
      if (v.nood && w.t < v.nood) los = 1;
      const wil = klem(norm(h - v.h) * 1.3, -.5, .5) * (.45 + .55 * Math.min(1, v.v / 1.1)); v.dr += (wil - v.dr) * Math.min(1, dt / .5); v.sa = v.dr; v.h = norm(v.h + v.dr * dt); const doel = vaart(W, v.h) * (los ? .12 : 1); v.v += (doel - v.v) * Math.min(1, dt / (doel > v.v ? 3 : los ? 1.6 : 4)); v.los = los; v.wacht = v.v < .15 ? v.wacht + dt : 0;
      v.x += Math.cos(v.h) * v.v * dt; v.y += Math.sin(v.h) * v.v * dt; for (const e of [2.4, -2.4]) { const x = v.x + Math.cos(v.h) * e, y = v.y + Math.sin(v.h) * e, r = ZEIL.br / 2 + .1, m = n.kant(x, y); if (m >= r) continue; const gx = n.kant(x + .8, y) - n.kant(x - .8, y), gy = n.kant(x, y + .8) - n.kant(x, y - .8), l = hyp(gx, gy); if (l > .02) { v.x += gx / l * (r - m + .01); v.y += gy / l * (r - m + .01); v.v *= Math.exp(-dt); v.dr += Math.sign(e) * (Math.cos(v.h) * gy - Math.sin(v.h) * gx) / l * Math.min(1, dt * 12) * .4; } }
      const g = norm(v.h - W.uit), stand = -Math.sign(g || 1) * klem(Math.abs(g) - .55, .12, 1.4); v.giek += (stand - v.giek) * Math.min(1, dt * 1.8); }
    w.z = w.z.filter(v => !v.weg && w.af(v) < 200 && v.wacht < 60); if (w.speler?.vrij) this.speler(w.speler); }
  // Houdt de speler stuurboordwal? Dan gaat hij voor, ook op een zeilboot.
  wal(p) { const o = p.o; return !!o && !o.k && Math.abs(o.cos) > .85 && o.rechts >= o.w.w * .2; }
  // Zeil tegen zeil: over bakboord gaat voor; bij dezelfde boeg gaat de boot aan lij voor. Gaat a voor op b?
  zeilVoor(a, b) { return a.boeg !== b.boeg ? a.boeg > 0 : (b.x - a.x) * Math.cos(this.W.uit) + (b.y - a.y) * Math.sin(this.W.uit) > 0; }
  // Ontmoeting tussen de speler (kleine motorboot) en een zeilboot, buiten de kruispunten om.
  speler(p) { const w = this.wereld; if (w.voorval) return; const C = Math.cos(p.h), D = Math.sin(p.h);
    for (const v of w.z) { const x = v.x - p.x, y = v.y - p.y, d = hyp(x, y), [t, a] = nader(p.x, p.y, C * p.v, D * p.v, v.x, v.y, Math.cos(v.h) * v.v, Math.sin(v.h) * v.v), voor = x * C + y * D > -1;
      if (!v.eis) { if (w.t < (v.rust || 0) || d < 9 || d > 48 || t < 1 || t > 11 || a > 3.4 || !voor || Math.abs(p.v) < .4 || w.t - v.om < 2.5) continue; if (this.wal(p)) { v.walT = w.t; continue; } if (p.zeilt && this.zeilVoor(p, v)) continue; v.eis = { t: w.t, h: p.h, V: p.v, boeg: v.boeg }; continue; }
      if (v.boeg !== v.eis.boeg || this.wal(p)) { v.eis = null; v.rust = w.t + 4; continue; } // de zeilboot moest zelf overstag, of de speler vaart nu langs stuurboordwal
      if (t < 2.6 && t > -.3 && a < 2.6 && d < 14 && p.v > .5) { const lang = w.t - v.eis.t > 4; v.eis = null; if (Math.cos(p.h - v.h) < .7) v.nood = w.t + 5; v.rust = w.t + 25; if (lang) return w.klaar('fout', { reden: p.zeilt ? 'boeg' : 'zeil', j: v }); continue; }
      if (t < -.8 || d > 55) { const deed = Math.abs(norm(p.h - v.eis.h)) > .12 || p.v < v.eis.V - .3; v.eis = null; v.rust = w.t + 25; if (deed && d < 40) w.klaar('goed', { reden: p.zeilt ? 'boeg' : 'zeil', wie: 'a', j: v }); } }
    for (const v of w.z) if (v.walT && !v.eis) { const d = hyp(v.x - p.x, v.y - p.y); if (w.t - v.walT > 14 || d > 60) v.walT = 0; else if (d < 16 && (v.x - p.x) * C + (v.y - p.y) * D < 0) { v.walT = 0; v.rust = w.t + 25; w.klaar('goed', { reden: 'zeil', wie: 'b', j: v }); } }
    for (const v of w.z) if (w.botst(p, v)) { const x = v.x - p.x, y = v.y - p.y; v.weg = true; if (p.v < .3 || x * C + y * D < 0) continue; return w.klaar('fout', { reden: Math.cos(p.h - v.h) > .7 ? 'afstand' : 'botsing', j: v, r: p.zeilt && Math.cos(p.h - v.h) > .7 ? { wie: 'a', reden: 'geen' } : this.wal(p) || p.zeilt && this.zeilVoor(p, v) ? { wie: 'b', reden: 'zeil' } : { wie: 'a', reden: p.zeilt ? 'boeg' : 'zeil' } }); } }
}

/* ---------- zelf zeilen ---------- */
// Beste stand van de giek bij een hoek met de wind; te ver gevierd klappert het zeil, te strak remt het.
const giekStand = g => klem(g - .55, .12, 1.4), RUIM = s => .12 + 1.28 * s;
export function zeilStand(W, h, schoot) { const g = Math.abs(norm(h - W.uit)), max = RUIM(schoot), giek = Math.min(max, g), d = giek - giekStand(g); return { g, giek, d, klapt: g < .6 || g - max < .16, kracht: !W.bft || g - max < .02 ? 0 : d > 0 ? Math.max(0, 1 - d / .42) : 1 - .6 * Math.min(1, -d / .9) }; }
// Roer (stuur), schoot aanhalen (gas) en vieren (rem). Het roer werkt pas goed als de boot vaart heeft.
export function vaarZeil(w, v, dt) { const W = w.wind, I = v.in, n = w.n; v.schoot = klem((v.schoot ?? .5) + (I.rem - I.gas) * dt * .45, 0, 1); if (v.auto) { const g = Math.abs(norm(v.h - W.uit)); v.schoot += (g > 2.75 && Math.abs(v.dr || 0) > .04 ? .3 - v.schoot : klem((giekStand(g) - .12) / 1.28, 0, 1) - v.schoot) * Math.min(1, dt * 1.5); }
  const z = zeilStand(W, v.h, v.schoot), V = v.v; v.stand = z; v.los = z.klapt && W.bft > 0; const doel = vaart(W, v.h) * z.kracht; v.v += (doel - V) * Math.min(1, dt / (doel > V ? 3 : 5.5)); v.acc = (v.v - V) / dt; v.wacht = v.v < .15 ? v.wacht + dt : 0;
  v.sa += klem(klem(I.stuur, -1, 1) - v.sa, -dt * 2.6, dt * 2.6); const wr = v.sa * (.14 + .42 * v.v / (v.v + .7)); v.dr = (v.dr || 0) + (wr - (v.dr || 0)) * Math.min(1, dt / .5); v.h = norm(v.h + v.dr * dt);
  const lij = W.ms * .016 * Math.abs(Math.sin(z.g)), C = Math.cos(v.h), D = Math.sin(v.h), ox = v.x, oy = v.y; v.x += (C * v.v - Math.cos(W.uit) * lij) * dt; v.y += (D * v.v - Math.sin(W.uit) * lij) * dt;
  const g = norm(v.h - W.uit), b = g > 0 ? 1 : -1; if (b !== v.boeg) { if (v.boeg) { const gijp = Math.abs(g) > PI / 2; v.draai = { soort: gijp ? 'gijp' : 'overstag', t: w.t, v: v.v, hard: gijp && z.giek > .75 && W.bft > 2 }; } v.boeg = b; } v.giek = (v.giek ?? 0) + (-b * z.giek - (v.giek ?? 0)) * Math.min(1, dt * (v.draai?.hard && w.t - v.draai.t < 1 ? 7 : 2.4));
  for (const e of [2.4, 0, -2.4]) { const x = v.x + C * e, y = v.y + D * e, r = v.S.br / 2, k = n.kant(x, y); if (k >= r) continue; const gx = n.kant(x + .8, y) - n.kant(x - .8, y), gy = n.kant(x, y + .8) - n.kant(x, y - .8), l = hyp(gx, gy); if (l < .02) continue; const nx = gx / l, ny = gy / l; v.x += nx * (r - k + .01); v.y += ny * (r - k + .01); v.dr += Math.sign(e) * (C * ny - D * nx) * Math.min(1, dt * 9); if (-(C * nx + D * ny) * v.v > .45) { w.let('kant', 6); v.v *= .4; } else v.v *= Math.exp(-dt * .5); }
  v.tik = (v.tik || 0) + 1; if (v.tik % 4 === 0 || !v.o) w.kijkOnder(v); const o = v.o; if (o?.w.br?.length) { const s = o.s, m = o.cos > 0 ? 1 : -1; for (let i = 0; i < o.w.br.length; i += 2) { const a = o.w.br[i] - 5, c = o.w.br[i + 1] + 5; if (s > a && s < c) { const q = n.punt(o.w, s), t = s - a < c - s ? -1 : 1; v.x += q.tx * t * dt * 1.2; v.y += q.ty * t * dt * 1.2; v.v *= Math.exp(-dt * 2.5); w.let('brug', 9); } } }
  if (o) v.z += (o.q.z - v.z) * Math.min(1, dt * 6); v.hel = 0; v.naast = 0; w.volgPlek(v, dt); }

// Lang, recht en breed water zonder bruggen, om op te leren zeilen: punten om de 10 m.
export function zeilwater(n) { if (n.zeilwater) return n.zeilwater; let b = null; for (const w0 of n.wegen) for (const r0 of [0, 1]) { if (w0.t !== 'VW' || w0.w < 28 || w0.L < 20) continue; const P = []; let w = w0, ri = r0, br = 1e9; const al = new Set();
    lus: while (w && !al.has(w.i)) { al.add(w.i); for (let s = 0; s <= w.L; s += 10) { const p = ri ? w.L - s : s; if (w.br?.some((x, i) => i % 2 === 0 && p > x - 25 && p < w.br[i + 1] + 25)) break lus; const q = n.punt(w, p); if (n.kant(q.x, q.y) < 12) break lus; br = Math.min(br, w.w); P.push([q.x, q.y]); if (P.length > 45) break lus; } const k = n.knopen[ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === w.i && a.s === (ri ? 0 : 1)); let m = .35, j = -1; k.ar.forEach((a, x) => { const h = Math.abs(n.hoek(k, i, x)); if (x !== i && n.wegen[a.e].w >= 28 && h < m) { m = h; j = x; } }); if (j < 0) break; w = n.wegen[k.ar[j].e]; ri = k.ar[j].s ? 1 : 0; }
    if (P.length < 12 || ![P[1], P[P.length >> 1]].every(p => n.klik(p[0], p[1], 'sloep', 25))) continue; let lang = P.length; const recht = l => { const [a, c] = [P[0], P[l - 1]], d = hyp(c[0] - a[0], c[1] - a[1]); return P.slice(0, l).every(p => Math.abs((p[0] - a[0]) * (c[1] - a[1]) - (p[1] - a[1]) * (c[0] - a[0])) / d < 5); }; while (lang > 12 && !recht(lang)) lang--; const sc = Math.min(lang, 34) * Math.min(br, 50); if (!b || sc > b.sc) b = { sc, P: P.slice(0, lang), br }; } return n.zeilwater = b; }
