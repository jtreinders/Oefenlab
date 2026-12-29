// Live-stand: echte bussen en trams op de kaart (bron: OVapi, open OV-gegevens).
// Speel gebufferd tussen bekende posities; de werkelijke feedcadans bepaalt de achterstand.
// De bus zelf rijdt gewoon mee in de verkeersmotor: hij remt voor jou en houdt zich aan voorrang en verkeerslichten.
const hyp = Math.hypot, klem = (x, a, b) => Math.max(a, Math.min(b, x));
const POLL = 20000, MIN_ACHTER = 115; // seconden; geen voorspelling voorbij bekende posities

// WGS84 naar Rijksdriehoek (benadering van Schreutelkamp en Strang van Hees), nauwkeurig tot ongeveer een halve meter.
const RX = [[0, 1, 190094.945], [1, 1, -11832.228], [2, 1, -114.221], [0, 3, -32.391], [1, 0, -.705], [3, 1, -2.34], [1, 3, -.608], [0, 2, -.008], [2, 3, .148]];
const RY = [[1, 0, 309056.544], [0, 2, 3638.893], [2, 0, 73.077], [1, 2, -157.984], [3, 0, 59.788], [0, 1, .433], [2, 2, -6.439], [1, 1, -.032], [0, 4, .092], [1, 4, -.054]];
export function rd(la, lo) { const a = .36 * (la - 52.1551744), b = .36 * (lo - 5.38720621); let x = 155000, y = 463000; for (const [p, q, k] of RX) x += k * a ** p * b ** q; for (const [p, q, k] of RY) y += k * a ** p * b ** q; return [x, y]; }

export class Live {
  constructor(net, nul, stad, haal = u => fetch(u, { cache: 'no-store' }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); })) {
    this.n = net; this.nul = nul; this.stad = stad; this.haal = haal; this.r = new Map(); this.best = {}; this.rij = []; this.lijnen = null; this.laatst = 0; this.scheef = 0; this.eerst = 0; this.fout = 0; this.aan = false; this.cadans = 60; this.vertraging = MIN_ACHTER; this.geschikt = 0; this.bronAantal = 0; this.afspeelT = null; this.nu = () => Date.now() / 1000; }

  /* ---------- ophalen ---------- */
  start() { if (this.aan) return; this.aan = true; this.poll(); }
  stop() { this.aan = false; clearTimeout(this.wekker); clearTimeout(this.wk); }
  async poll() {
    clearTimeout(this.wekker); if (!this.aan) return;
    if (typeof document === 'undefined' || !document.hidden) try {
      if (!this.lijnen) try { this.lijnen = await this.haal('lijnen.json'); } catch { this.lijnen = {}; }
      const d = await this.haal(`live.php?stad=${this.stad}&na=${this.laatst}`); this.neem(d); this.fout = 0;
    } catch { this.fout++; }
    if (this.aan) this.wekker = setTimeout(() => this.poll(), this.fout ? POLL * Math.min(6, 1 + this.fout) : klem(this.laatst + this.cadans + 5 - this.nu() - this.scheef, 12, 62) * 1000); this.klaar?.(); }
  neem(d) { if (!Number.isFinite(d.nu) || !Array.isArray(d.m)) throw Error('Ongeldige live-stand'); this.scheef = d.nu - this.nu(); Object.assign(this.best, d.b); const vers = d.m.filter(m => m.t > this.laatst).sort((a,b) => a.t-b.t);
    if (vers.length) {
      // De openbare standen kwamen ook om de 120s; een vaste 115s laat het spel daardoor geregeld voor de data uitlopen.
      const tijden = [...(this.laatst ? [this.laatst] : []), ...vers.map(m => m.t)];
      const gaps = tijden.slice(1).map((t,i) => t-tijden[i]).filter(g => g>=10 && g<=180);
      if (gaps.length) this.cadans = Math.max(...gaps);
      const leeftijden = vers.flatMap(m => m.v.map(v => m.t-v[3])).filter(a => a>=0 && a<=120).sort((a,b) => a-b);
      const leeftijd = leeftijden[Math.floor(.95 * (leeftijden.length-1))] || 0;
      // Niet versnellen of terugspoelen als het interval verandert. Reserve voor verlate voertuigberichten en ophalen.
      this.vertraging = Math.max(this.vertraging, klem(this.cadans + leeftijd + 30, MIN_ACHTER, 270));
      this.bronAantal = vers.at(-1).v.length;
    }
    for (const m of vers) { if (m.t - this.laatst > 400) { this.r.clear(); this.rij = []; this.eerst = 0; this.geschikt = 0; } this.laatst = m.t; this.eerst ||= m.t; for (const v of m.v) this.rij.push([m.t, v]); this.rij.push([m.t, null]); }
    if (this.inEens) this.werk(1e9); else this.werk(5); }
  // Verwerken in kleine stukjes, zodat het beeld niet hapert.
  werk(ms) { clearTimeout(this.wk); const t0 = performance.now(); while (this.rij.length && performance.now() - t0 < ms) { const [t, v] = this.rij.shift(); if (v) this.plek(t, ...v); else for (const [id, r] of this.r) if (t - r.gezien > 240) { this.r.delete(id); delete this.best[id]; } } if (this.rij.length) this.wk = setTimeout(() => this.werk(5), 25); else { this.geschikt = [...this.r.values()].filter(r => r.pts.length > 1).length; this.klaar?.(); } }
  // Echte vertraagde afspeelklok; nooit terug in tijd als de buffer groeit.
  get t() { const t = this.nu() + this.scheef - this.vertraging; return this.eerst ? (this.afspeelT = Math.max(this.afspeelT ?? -Infinity, t)) : t; }
  get achterstand() { return Math.max(0, this.nu() + this.scheef - this.t); }
  get wacht() { return this.eerst ? Math.max(0, Math.ceil(this.eerst - this.t)) : 70; }
  get verouderd() { return !this.laatst || this.nu() + this.scheef - this.laatst > Math.max(180, 2 * this.cadans + 30) || this.t > this.laatst; }
  get bruikbaar() { if (this.verouderd || !this.geschikt || this.wacht > 0) return false; const t = this.t; for (const r of this.r.values()) if (r.pts.length > 1 && t >= r.pts[0].t && t <= r.pts.at(-1).t + 150) return true; return false; }

  /* ---------- plekken op de weg leggen ---------- */
  plek(nu, id, la, lo, t) {
    const [ov, ln] = id.split(':'), L = this.lijnen?.[ov]?.[ln] ?? '', s = /^[TMB]/.test(L) ? L[0] : ''; if (s === 'M' || s === 'B') return; // metro en veerboot rijden niet op straat
    const [X, Y] = rd(la, lo), x = X - this.nul[0], y = Y - this.nul[1]; let r = this.r.get(id); if (!r) this.r.set(id, r = { id, nr: ++this.tel || (this.tel = 1), soort: s ? 'tram' : 'lijnbus', lijn: s ? L.slice(1) : L, pts: [], gezien: 0, vt: 0 });
    r.gezien = nu; if (t <= r.vt) return; const dt = t - r.vt, eerder = r.xy; r.vt = t; r.xy = [x, y]; if (r.soort === 'tram') this.tram(r, x, y, t); else this.bus(r, x, y, t, dt, eerder); }
  // Mogelijke plekken voor een bus: weg met rijrichting, afstand langs de weg en hoe ver ernaast.
  buurt(x, y) { const n = this.n, u = []; for (const e of n.bij(x, y, 100)) { const w = n.wegen[e]; if (w.t === 'NRB') continue; const m = [0, 1].filter(q => n.mag(w, q, 'lijnbus')); if (!m.length) continue; let b = null;
      for (let i = 0; i < w.x.length - 1; i++) { const ax = w.x[i], ay = w.y[i], dx = w.x[i + 1] - ax, dy = w.y[i + 1] - ay, k = klem(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = hyp(ax + dx * k - x, ay + dy * k - y); if (!b || d < b.d) b = { d, s: w.c[i] + k * (w.c[i + 1] - w.c[i]) }; }
      if (b.d < 30) for (const ri of m) u.push({ q: e * 2 + ri, s: ri ? w.L - b.s : b.s, d: b.d }); } return u.sort((a, b) => a.d - b.d).slice(0, 8); }
  // Kortste wegen vanaf een plek naar alle kandidaten, tot een grens in meters.
  wegen(van, naar, max) { const n = this.n, D = new Map([[van.q, -van.s]]), V = new Map(), H = [[-van.s, van.q]], uit = [], doel = new Set(naar.map(k => k.q)); for (const k of naar) if (k.q === van.q && k.s >= van.s - 6) uit.push({ k, m: Math.max(0, k.s - van.s), q: [van.q] });
    const af = new Set(); while (H.length) { let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [c, q] = H[b]; H[b] = H.at(-1); H.pop(); if (af.has(q)) continue; af.add(q); if (c > max) break; if (q !== van.q && doel.has(q)) for (const k of naar) if (k.q === q && c + k.s <= max) { const p = [q]; while (p[0] !== van.q) p.unshift(V.get(p[0])); uit.push({ k, m: c + k.s, q: p }); }
      const w = n.wegen[q >> 1], ri = q & 1, K = n.knopen[ri ? w.a : w.b], i = K.ar.findIndex(a => a.e === w.i && a.s === (ri ? 0 : 1)); for (const j of n.keuzes(K, i, 'lijnbus')) { const a = K.ar[j], z = a.e * 2 + n.uit(a), d = c + w.L; if (a.e === w.i || d >= (D.get(z) ?? 1e9)) continue; D.set(z, d); V.set(z, q); H.push([d, z]); } }
    return uit; }
  bus(r, x, y, t, dt, eerder) {
    const ver = eerder ? hyp(x - eerder[0], y - eerder[1]) : 0, P = r.pts.at(-1); if (eerder && ver < 9 && (P || r.kop)) { if (P) P.t < t && r.pts.push({ t, m: P.m }); r.stil = (r.stil || 0) + dt; return; } r.stil = 0;
    const K = this.buurt(x, y), kop = r.kop; r.kop = K; if (!K.length || !kop?.length || dt > 200 || ver > dt * 30) { this.nieuw(r); return; }
    let b = null; for (const a of kop) for (const w of this.wegen(a, K, Math.max(200, ver * 1.7 + 160))) { const k = w.m + 4 * (a.d + w.k.d) - (r.eind && a.q === r.eind.q ? 60 : 0) + (w.m < ver * .6 ? 200 : 0); if (!b || k < b.k) b = { k, a, w }; }
    if (!b || b.w.m > dt * 27) { this.nieuw(r); return; }
    const vorig = t - dt; if (!r.pts.length || r.eind.q !== b.a.q) { this.nieuw(r); r.van = b.a.s; r.pts = [{ t: vorig, m: 0 }]; r.q = [b.a.q]; }
    r.q.push(...b.w.q.slice(1)); r.pts.push({ t, m: r.pts.at(-1).m + b.w.m }); r.eind = b.w.k; if (r.pts.length > 30) r.pts.splice(0, 10); }
  nieuw(r) { r.pts = []; r.q = []; r.eind = null; r.van = 0; r.serie = (r.serie || 0) + 1; }
  // Trams: de spoorlijnen in het spel hebben een vaste richting; kies de lijn waar de vorige en de nieuwe plek allebei op liggen.
  spoor(x, y) { const n = this.n, u = new Map(); if (!n.tv) return u; const a = Math.floor(x / 10), b = Math.floor(y / 10); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (const [t, k] of n.tv.get((a + i) + ',' + (b + j)) || []) { const T = n.tram[t], d = hyp(T.x[k] - x, T.y[k] - y); if (d < 16 && !(u.get(t)?.d < d)) u.set(t, { s: k * 2, d }); } return u; }
  tram(r, x, y, t) { const nu = this.spoor(x, y), oud = r.sp, T0 = r.st; r.sp = nu; r.st = t; const P = r.pts.at(-1), z = nu.get(r.b); if (P && z && z.s >= P.m - 12 && z.s - P.m < (t - P.t) * 24 + 30) { r.pts.push({ t, m: Math.max(P.m, z.s) }); if (r.pts.length > 30) r.pts.splice(0, 10); return; }
    let b = null; if (oud && t - T0 < 200) for (const [k, q] of nu) { const o = oud.get(k), m = o && q.s - o.s; if (!o || m < 6 || m > (t - T0) * 24) continue; const c = (q.d + o.d) * 40 - Math.min(1500, this.n.tram[k].L - q.s); if (!b || c < b.c) b = { c, k, o: o.s, q: q.s }; }
    if (b) { r.b = b.k; r.serie = (r.serie || 0) + 1; r.pts = [{ t: T0, m: b.o }, { t, m: b.q }]; } else if (P && oud) { /* staat stil of ligt even naast het spoor */ if (z && Math.abs(z.s - P.m) < 40) r.pts.push({ t, m: P.m }); else { r.pts = []; r.serie = (r.serie || 0) + 1; } } }

  // Waar hoort dit voertuig op tijd t? Geeft meters langs de route en de snelheid, of null.
  op(r, t) { const p = r.pts, n = p.length; if (n < 2 || t < p[0].t || t > p[n - 1].t + 150) return null; if (t >= p[n - 1].t) return { m: p[n - 1].m, v: 0, op: true }; let i = n - 2; while (p[i].t > t) i--; const a = p[i], b = p[i + 1], f = (t - a.t) / (b.t - a.t); return { m: a.m + (b.m - a.m) * f, v: (b.m - a.m) / (b.t - a.t) }; }
  // Meters langs de busroute naar een plek op de kaart: index in de route, afstand langs de weg en coördinaten.
  opWeg(r, m) { m += r.van; for (let i = 0; i < r.q.length; i++) { const w = this.n.wegen[r.q[i] >> 1]; if (m <= w.L || i === r.q.length - 1) { const s = klem(m, 0, w.L), p = this.n.punt(w, r.q[i] & 1 ? w.L - s : s); return { i, s, w, ri: r.q[i] & 1, x: p.x, y: p.y, h: p.z }; } m -= w.L; } return null; }
  waar(r, t = this.t) { const o = this.op(r, t); if (!o) return null; const p = r.soort === 'tram' ? this.n.opSpoor(r.b, o.m) : this.opWeg(r, o.m); return p && { x: p.x, y: p.y, z: p.h ?? p.z ?? 0, v: o.v, m: o.m, p }; }
  lijst(t = this.t) { const u = []; for (const r of this.r.values()) { const p = this.waar(r, t); if (p) u.push({ r, ...p }); } return u; }

  /* ---------- meerijden in de verkeersmotor ---------- */
  // Volgende weg voor een live bus: nummer van de aansluiting, -1 = nog niet bekend, undefined = geen live bus meer.
  keuze(v) { const r = this.r.get(v.live); if (!r || r.serie !== v.serie) return undefined; const i = v.pi + 1; if (i >= r.q.length) return -1; const w = this.n.wegen[v.e], k = this.n.knopen[v.ri ? w.a : w.b], q = r.q[i], j = k.ar.findIndex(a => a.e === q >> 1 && this.n.uit(a) === (q & 1)); if (j < 0) return undefined; v.pi = i; return j; }
  // Meters langs de route waar deze bus nu echt is.
  gereden(r, v, w) { const q = w.pos(v); let b = null, m = -r.van; for (let i = 0; i <= Math.min(v.pi, r.q.length - 1); i++) { const W = this.n.wegen[r.q[i] >> 1]; if (i >= v.pi - 9) for (let k = 0; k < W.x.length - 1; k++) { const ax = W.x[k], ay = W.y[k], dx = W.x[k + 1] - ax, dy = W.y[k + 1] - ay, f = klem(((q.x - ax) * dx + (q.y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = hyp(ax + dx * f - q.x, ay + dy * f - q.y), s = W.c[k] + f * (W.c[k + 1] - W.c[k]); if (!b || d < b.d - .01) b = { d, m: m + (r.q[i] & 1 ? W.L - s : s) }; } m += W.L; } return b?.m ?? 0; }
  stap(w) { if (!this.bruikbaar) { for (const v of w.v) if (v.live) v.weg = true; for (const v of w.trams) if (v.live) v.weg = true; w.liveVol = false; return; } // elke tik; het rekenwerk vier keer per seconde
    for (const v of w.v) if (v.live && v.halt) { v.wacht = Math.min(v.wacht, 1.5); v.uit = Math.min(2.3, (v.uit || 0) + (v.halt > 25 ? .02 : 0)); } if (w.t < (w.liveT ?? 0)) return; const dt = .25; w.liveT = w.t + dt; const t = this.t, er = new Map(), wd = w.wijd(), begin = !w.liveVol; w.liveVol = this.r.size > 0;
    for (const v of w.v) if (v.live) { const r = this.r.get(v.live); if (!r || r.serie !== v.serie) { v.live = null; v.halt = 0; v.S = { ...v.S, vmax: v.vm0 }; continue; } er.set(r.id, v); const o = this.op(r, t); if (!o) { this.tempo(v, 0, dt); continue; } const m = this.gereden(r, v, w), d = o.m - m; v.achter_m = d; if (v.L.len - v.s < 5) { this.tempo(v, 0, dt); continue; } if (Math.abs(d) > 350 && w.af(w.pos(v)) > 95) { v.weg = true; continue; } this.tempo(v, d < 1 && o.v < .5 ? 0 : klem(o.v + d / 7, d > 3 ? 1.5 : 0, v.vm0), dt); }
    for (const s of w.trams) if (s.live) { const r = this.r.get(s.live); if (!r) { s.live = null; s.doel = undefined; continue; } if (r.serie !== s.serie) { const p = this.n.opSpoor(s.b, s.s), q = r.pts.length ? this.spoor(p.x, p.y).get(r.b) : null; if (!q || q.d > 2.5 || Math.cos(this.n.opSpoor(r.b, q.s).hoek - p.hoek) < .9) { if (r.pts.length) { s.live = null; s.doel = undefined; } else s.doel = 0; if (s.live) er.set(r.id, s); continue; } s.b = r.b; s.s = q.s; s.serie = r.serie; } er.set(r.id, s); const o = this.op(r, t); if (!o) { s.doel = 0; continue; } const d = o.m - s.s; if (Math.abs(d) > 400 && w.af(this.n.opSpoor(s.b, s.s)) > 110) { s.weg = true; continue; } s.doel = d < 1 && o.v < .5 ? 0 : klem(o.v + d / 7, d > 3 ? 1.5 : 0, 14); if (!s.doel) s.wacht = Math.min(s.wacht || 0, 2); }
    for (const r of this.r.values()) { if (er.has(r.id) || r.pts.length < 2) continue; const p = this.waar(r, t); if (!p) continue; const af = hyp(p.x - w.mid[0], p.y - w.mid[1]); if (r.soort === 'tram') { if (af > 250 || !begin && af < 95 * wd) continue; this.zetTram(w, r, p); } else { if (af > 170 * wd || af < (begin ? 30 : 85 * wd)) continue; this.zetBus(w, r, p); } } }
  tempo(v, g, dt) { v.S.vmax = Math.max(.05, g / .88); v.halt = g < .05 ? (v.halt || 0) + dt : 0; }
  zetTram(w, r, p) { const s = Math.max(5, p.m); if (s > this.n.tram[r.b].L - 20 || w.trams.some(o => { const q = this.n.opSpoor(o.b, o.s); return hyp(q.x - p.x, q.y - p.y) < 42; })) return; w.trams.push({ id: ++w.nr, b: r.b, s, v: Math.min(10, p.v), len: 32, live: r.id, serie: r.serie, lijn: r.lijn, doel: p.v }); }
  zetBus(w, r, p) { const b = this.opWeg(r, Math.max(-r.van, p.m - 13)); if (!b) return; const v = w.maak('lijnbus', b.w.i, b.ri, Math.max(0, Math.min(this.n.opLijn(b.w, b.ri, b.ri ? b.w.L - b.s : b.s), b.w.L - b.w.stop[0] - b.w.stop[1] - 2))); Object.assign(v, { live: r.id, serie: r.serie, lijn: r.lijn, pi: b.i, vm0: v.S.vmax, S: { ...v.S } });
    for (let i = 0; i < 12 && v.L.len < 45; i++) { const j = this.keuze(v); if (j === undefined || j < 0) break; w.verder(v, j); } if (v.L.len < 14) return; v.s = 12.5; v.v = Math.min(v.v, p.v + 1);
    const q = v.L.op(v.s), a = v.L.op(.5); if (w.v.some(j => { const k = w.pos(j), l = w.pos(j, j.S.len); return [q, a].some(z => hyp(k.x - z.x, k.y - z.y) < 8 || hyp(l.x - z.x, l.y - z.y) < 8); })) return; w.v.push(v); }

  /* ---------- beeld ---------- */
  // Lijnnummer en bestemming op het display van de bus of tram zelf. Van ver weg is dat niet te lezen; dan staat het nummer er groot boven.
  borden(beeld, w, THREE) {
    const doek = (tekst, W, H, vul) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'); vul(q); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const led = (lijn, best) => doek(lijn, 768, 128, q => { q.fillStyle = '#07090b'; q.fillRect(0, 0, 768, 128); q.fillStyle = '#ffb52e'; q.textBaseline = 'middle'; q.font = '700 104px Overpass,sans-serif'; const m = lijn ? Math.min(210, q.measureText(lijn).width) : 0; if (!best) { q.textAlign = 'center'; q.fillText(lijn, 384, 72, 720); return; } q.textAlign = 'left'; if (lijn) q.fillText(lijn, 22, 72, 210); const x = 22 + (m ? m + 34 : 0); let g = 84; q.font = `700 ${g}px Overpass,sans-serif`; while (g > 52 && q.measureText(best).width > 746 - x) q.font = `700 ${g -= 4}px Overpass,sans-serif`; q.fillText(best, x, 72, 746 - x); });
    const zet = (g, o, tram) => { if (!g || !o.live) return; const u = g.userData, best = this.best[o.live] || '', lijn = o.lijn || ''; if (!lijn && !best) return;
      if (u.ledT !== lijn + best) { u.ledT = lijn + best; const t = led(lijn, best); if (u.led) { u.led.map.dispose(); u.led.map = t; u.led.needsUpdate = true; } else { u.led = new THREE.MeshBasicMaterial({ map: t, toneMapped: false }); const h = tram ? u.deel[0] : g, bord = (b, x, y, z, draai) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, b / 6), u.led); m.position.set(x, y, z); m.rotation.y = draai; h.add(m); }; if (tram) { bord(2, 3.27, 2.74, 0, Math.PI / 2); for (const k of [1, -1]) bord(1.5, .2, 2.72, k * 1.335, k > 0 ? 0 : Math.PI); } else { bord(2.1, 5.905, 2.76, 0, Math.PI / 2); bord(1.3, 3.55, 2.68, 1.3, 0); bord(1.3, -5.99, 2.72, 0, -Math.PI / 2); } } }
      if (!lijn) return; const P = u.m || g.position, ver = P.distanceToSquared(beeld.c.position) > 1200; let s = u.lijnb; if (!s && ver) { s = u.lijnb = new THREE.Sprite(new THREE.SpriteMaterial({ map: doek(lijn, 128, 64, q => { q.fillStyle = '#14202c'; q.fillRect(0, 0, 128, 64); q.fillStyle = '#ffc81f'; q.font = '700 46px Overpass,sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(lijn, 64, 36, 116); }), toneMapped: false })); s.scale.set(2.4, 1.2, 1); g.add(s); } if (!s) return; s.visible = ver; if (u.m) s.position.copy(u.m).y += 4.7; else s.position.set(0, 4.3, 0); };
    const W = w.decor || w; for (const v of W.v) if (v.live) zet(beeld.auto.get(W === w ? v.id : 'd' + v.id), v, false); for (const t of W.trams) if (t.live) zet(beeld.auto.get('t' + t.id), t, true); }
  // Stippen op de kaart in het menu.
  stippen(g, X, Y, bij = () => true) { if (!this.bruikbaar) return; for (const p of this.lijst()) { if (!bij(p.x, p.y)) continue; g.beginPath(); g.arc(X(p.x), Y(p.y), 4.5, 0, 7); g.fillStyle = p.r.soort === 'tram' ? '#6a3fa0' : '#0a7d4f'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); } }
}
