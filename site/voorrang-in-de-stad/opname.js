// Neemt de laatste seconden van een rit op: om terug te kijken en om vanaf een moment vóór de fout opnieuw te proberen.
const BEELDEN = 18, SECONDEN = 7, STANDEN = 10, norm = h => Math.atan2(Math.sin(h), Math.cos(h));

// Kopie van de verkeerssituatie. Wegen, kruispunten en vaste gegevens blijven gedeeld, al het andere wordt gekopieerd.
const GEDEELD = new Set(['S', 'k', 'w', 'vb', 'sp', 'kwam', 'b']);
function kopieer(o, vast, al, sleutel) {
  if (o === null || typeof o !== 'object' || vast.has(o)) return o; if (sleutel && GEDEELD.has(sleutel)) return o; if (al.has(o)) return al.get(o);
  if (Array.isArray(o)) { if (typeof o[0] === 'number') { const r = o.slice(); al.set(o, r); return r; } const r = []; al.set(o, r); for (const x of o) r.push(kopieer(x, vast, al)); return r; }
  if (o instanceof Set) { const r = new Set(o); al.set(o, r); return r; } if (o instanceof Map) return o;
  const r = Object.create(Object.getPrototypeOf(o)); al.set(o, r); for (const s of Object.keys(o)) r[s] = s === 'nu' ? null : s === 'blok' ? [] : kopieer(o[s], vast, al, s); return r; }

export class Opname {
  constructor(w) { this.w = w; this.f = []; this.s = []; this.nf = this.ns = -1; const n = w.n; if (!n.vastgoed) { n.vastgoed = new WeakSet([...n.wegen, ...n.knopen]); for (const e of n.wegen) for (const z of e.zebra) n.vastgoed.add(z); } }
  // Aanroepen na elke rekenstap.
  neem() { const w = this.w; if (!w.speler || w.voorval) return; if (w.t >= this.nf) { this.nf = w.t + 1 / BEELDEN; this.f.push(this.beeld()); if (this.f.length > BEELDEN * SECONDEN) this.f.shift(); } if (w.t >= this.ns) { this.ns = w.t + 1; this.s.push(this.stand()); if (this.s.length > STANDEN) this.s.shift(); } }
  beeld() { const w = this.w, plat = v => { const a = w.pos(v), b = w.pos(v, v.S.len); return { v, a: [a.x, a.y, a.z, a.hoek], b: [b.x, b.y, b.z, b.hoek], q: v.v, sa: v.sa, remt: v.remt, knip: v.knip, volgPas: v.volgPas, s: v.s, giek: v.giek, los: v.los }; }; return { t: w.t, v: w.v.filter(v => w.af(w.pos(v)) < 90).map(plat), z: w.z.filter(v => w.af(v) < 120).map(v => ({ ...plat(v), giek: v.giek, los: v.los })), p: w.p.filter(m => w.af(m) < 60).map(m => ({ m, x: m.x, y: m.y, h: m.h, hoek: m.hoek, st: m.st, loopt: m.loopt })), trams: w.trams.map(t => ({ t, s: t.s })), mid: [...w.mid] }; }
  slot() { this.f.push(this.beeld()); } // het moment van de fout zelf
  stand() { const w = this.w, al = new Map(), vast = w.n.vastgoed, r = {}; for (const s of ['t', 'v', 'p', 'z', 'trams', 'straks', 'nr', 'speler', 'volgend', 'mid', 'kant', 'uitslagen', 'eindS', 'doel']) r[s] = kopieer(w[s], vast, al); return r; }
  // Zet de rit terug, ongeveer `terug` seconden vóór nu.
  herstel(terug = 6) { const w = this.w; let i = this.s.length - 1; while (i > 0 && w.t - this.s[i].t < terug) i--; const st = this.s[i]; if (!st) return false; for (const m of w.p) if (m.z?.wie) m.z.wie.length = 0;
    const al = new Map(); for (const s of Object.keys(st)) w[s] = kopieer(st[s], w.n.vastgoed, al); for (const m of w.p) if (m.z?.wie && !m.z.wie.includes(m)) m.z.wie.push(m);
    w.voorval = null; w.buurt = null; w.meld.length = 0; this.s.length = i + 1; this.f.length = 0; this.nf = this.ns = -1; return true; }
  get duur() { return this.f.length ? this.f.at(-1).t - this.f[0].t : 0; }
  // Een wereld die alleen getekend kan worden, op tijdstip u (seconden vanaf het begin van de opname).
  op(u) { const f = this.f, t = f[0].t + u; let i = 0; while (i < f.length - 2 && f[i + 1].t < t) i++; const A = f[i], B = f[Math.min(i + 1, f.length - 1)], g = B.t > A.t ? Math.max(0, Math.min(1, (t - A.t) / (B.t - A.t))) : 0, m = (a, b) => a + (b - a) * g, H = (a, b) => a + norm(b - a) * g, zoek = (L, k, o) => L.find(q => q[k] === o);
    const plek = (a, b) => ({ x: m(a[0], b[0]), y: m(a[1], b[1]), z: m(a[2], b[2]), hoek: H(a[3], b[3]) });
    const v = A.v.map(q => { const r = zoek(B.v, 'v', q.v) || q; return Object.assign(Object.create(q.v), { v: q.q, sa: q.sa, remt: q.remt, knip: q.knip, volgPas: q.volgPas, s: q.s, ...(q.v.zeilt ? { giek: m(q.giek, r.giek), los: q.los } : {}), voor: plek(q.a, r.a), achter_: plek(q.b, r.b) }); });
    const z = A.z.map(q => { const r = zoek(B.z, 'v', q.v) || q; return Object.assign(Object.create(q.v), { v: q.q, giek: m(q.giek, r.giek), los: q.los, voor: plek(q.a, r.a), achter_: plek(q.b, r.b) }); });
    const p = A.p.map(q => { const r = zoek(B.p, 'm', q.m) || q; return Object.assign(Object.create(q.m), { x: m(q.x, r.x), y: m(q.y, r.y), h: q.h, hoek: q.hoek, st: q.st, loopt: q.loopt, stap: t * q.m.v * 4.1 }); });
    return { t, v, p, z, wind: this.w.wind, trams: A.trams.map(q => { const r = zoek(B.trams, 't', q.t) || q; return Object.assign(Object.create(q.t), { s: m(q.s, r.s) }); }), mid: A.mid, speler: v.find(q => q.speler), pos: (q, terug = 0) => terug ? q.achter_ : q.voor }; }
  spoor(v) { return this.f.map(f => f.v.find(q => q.v === v) || f.z.find(q => q.v === v)).filter(Boolean).map(q => [(q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2, (q.a[2] + q.b[2]) / 2]); }
}
