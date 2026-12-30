// Verkeersmotor voor een doorlopend wegennet: rijlijnen, voorrangsregels, verkeerslichten, zebrapaden, voetgangers en beoordeling.
// Geen beeld, dus los te testen. Assen: x = oost, y = noord, in meters.
import { Zeilvaart, wind, vaarZeil } from './zeil.js';
import { GELEED, busHoofdweg, busHouding, busVakken } from './busgeometrie.js';
export const SOORT = {
  auto:  { naam: 'auto', len: 4.3, br: 1.8, vmax: 34, a: 2, b: 2.6 },
  bus:   { naam: 'bestelbus', len: 5.4, br: 2.0, vmax: 27, a: 1.6, b: 2.4 },
  truck: { naam: 'vrachtwagen', len: 9.6, br: 2.5, vmax: 22.5, a: .8, b: 2 },
  lijnbus: { naam: 'stadsbus', len: 12, br: 2.55, vmax: 21, a: 1, b: 2 },
  geledebus: { naam: 'gelede stadsbus', len: GELEED.lengte, br: GELEED.breedte, vmax: 18.5, a: .8, b: 2 },
  fiets: { naam: 'fietser', len: 1.8, br: 0.7, vmax: 4.8, a: 1.1, b: 2.2 },
  sloep: { naam: 'sloep', len: 5.8, br: 2.1, vmax: 2.6, a: .35, b: .5 },
  kano:  { naam: 'kano', len: 4.6, br: .8, vmax: 1.3, a: .4, b: .6 },
  rondvaart: { naam: 'rondvaartboot', len: 16, br: 3.6, vmax: 1.7, a: .2, b: .35 },
  vracht: { naam: 'vrachtschip', len: 55, br: 7.2, vmax: 2.2, a: .08, b: .2 },
};
// Fietsvarianten: zelfde regels als een gewone fiets, wel sneller op gang en trapondersteuning tot 25 km/u.
export const VARI = { ebike: { ...SOORT.fiets, naam: 'elektrische fiets', len: 1.9, vmax: 6.6, a: 1.5, top: 7.2, trek: 2.1 }, fatbike: { ...SOORT.fiets, naam: 'fatbike', br: .8, vmax: 6.7, a: 1.8, top: 7.1, trek: 2.6 } };
const BOOT = ['sloep', 'kano', 'rondvaart', 'vracht'];
const PI = Math.PI, norm = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a; }, hyp = Math.hypot;
export function loting(z) { return () => { z |= 0; z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- drukte per soort weg, dag en uur ---------- */
// Rijkswegen en ringen: getelde werkdaggemiddelden van Rijkswaterstaat (w.q, per rijrichting, in honderden). Andere wegen: schatting naar wegsoort, voertuigen per rijrichting per werkdag.
const ETMAAL = { HR: [55000, 50000, 11000, 20000, 11000, 7500, 3000, 1000], RB: [9000, 9000, 9000, 9000, 6000, 3500, 350, 120], ERF: [120, 120, 120, 120, 120, 200, 120, 80], NRB: [1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200] };
// Deel van het etmaal per uur, in procenten. Auto: telling van Rijkswaterstaat (2025). Fiets en lopen: schatting.
const UUR = { werk: [.66, .37, .28, .31, .59, 2.01, 5.25, 7.22, 7.13, 5.78, 5.42, 5.45, 5.94, 6.14, 6.61, 7.35, 7.89, 7.58, 5.32, 3.78, 2.88, 2.45, 2.13, 1.46], week: [1.97, 1.16, .7, .54, .54, .72, 1, 1.38, 2.55, 4.72, 6.46, 7.32, 7.82, 8.28, 8.25, 7.66, 7.25, 6.81, 5.48, 5.2, 4.74, 3.89, 3.17, 2.39],
  fiets: [.4, .2, .1, .1, .2, .7, 2.6, 8.5, 9.8, 5, 4.6, 5, 5.8, 5.8, 6.6, 8.4, 9, 8.6, 5.4, 4.2, 3.4, 2.6, 1.8, 1.2], fietsweek: [1.6, 1.1, .7, .4, .3, .3, .6, 1.4, 3, 5.4, 7.4, 8.4, 8.8, 9, 9, 8.6, 8.2, 7, 5.2, 4.4, 3.4, 2.6, 1.8, 1.4] };
const DAGF = [.96, 1.02, 1.01, 1.03, .98, .8, .66], uurdeel = (l, u) => { u = ((u % 24) + 24) % 24 - .5; const i = Math.floor(u), f = u - i; return l[(i + 24) % 24] * (1 - f) + l[(i + 1) % 24] * f; };
// dag 0 = maandag. Geeft het deel van een werkdag dat per uur langskomt (auto) en de drukte ten opzichte van een gewoon dagdeel (fiets, voet).
export function tijdDrukte(dag, uur) { const we = dag > 4, a = uurdeel(we ? UUR.week : UUR.werk, uur) / 100 * DAGF[dag], f = uurdeel(we ? UUR.fietsweek : UUR.fiets, uur) / 5.8 * (we ? .75 : 1);
  const top = (m, b) => Math.max(0, 1 - Math.abs(uur - m) / b), school = we ? 0 : Math.max(top(8.3, .75), dag === 2 ? top(12.5, .75) : top(14.8, 1)); return { auto: a, fiets: f, school, bus: uur < .7 || uur >= 6 ? (we || uur > 19 || uur < 7 ? .5 : 1) : 0, vracht: we ? .35 : uur < 5 ? 1.8 : 1 }; }

/* ---------- lijn met een punt per halve meter ---------- */
class Lijn {
  constructor() { this.x = []; this.y = []; this.z = []; this.t = []; this.lim = []; this.rest = 0; this.l = null; }
  voeg(q, lim) { // lim = snelheidslimiet op dit stuk
    for (const [x, y, z = 0, t = 0] of q) { if (!this.l) { this.l = [x, y, z]; this.x.push(x); this.y.push(y); this.z.push(z); this.t.push(t); this.lim.push(lim); continue; }
      const [a, b, c] = this.l, d = hyp(x - a, y - b); if (d < 1e-4) continue; let s = 0.5 - this.rest; while (s <= d) { this.x.push(a + (x - a) * s / d); this.y.push(b + (y - b) * s / d); this.z.push(c + (z - c) * s / d); this.t.push(t); this.lim.push(lim); s += 0.5; } this.rest = d - (s - 0.5); this.l = [x, y, z]; }
    return this.len; }
  get len() { return (this.x.length - 1) * 0.5; }
  op(s) { const n = this.x.length - 2, k = Math.max(0, Math.min(n + 1, s * 2)), i = Math.min(n, Math.floor(k)), f = k - i, a = Math.max(0, i - 1), b = Math.min(n + 1, i + 2);
    return { x: this.x[i] + (this.x[i + 1] - this.x[i]) * f, y: this.y[i] + (this.y[i + 1] - this.y[i]) * f, z: this.z[i] + (this.z[i + 1] - this.z[i]) * f, hoek: Math.atan2(this.y[b] - this.y[a], this.x[b] - this.x[a]) }; }
  buig(van) { // remt af voor bochten
    const n = this.x.length; for (let i = Math.max(4, van); i < n - 4; i++) { const a = Math.atan2(this.y[i] - this.y[i - 4], this.x[i] - this.x[i - 4]), b = Math.atan2(this.y[i + 4] - this.y[i], this.x[i + 4] - this.x[i]), k = Math.abs(norm(b - a)) / 2; if (k > .03) this.lim[i] = Math.min(this.lim[i], Math.max(2.6, Math.sqrt(2.3 / k))); }
    for (let i = Math.max(16, van - 12); i < n - 16; i++) if (this.lim[i] > 12) { const a = Math.atan2(this.y[i] - this.y[i - 16], this.x[i] - this.x[i - 16]), b = Math.atan2(this.y[i + 16] - this.y[i], this.x[i + 16] - this.x[i]), k = Math.abs(norm(b - a)) / 8; if (k > .003) this.lim[i] = Math.min(this.lim[i], Math.max(11, Math.sqrt(2.6 / k))); } } // ruime bochten op snelle wegen
}

/* ---------- wegennet ---------- */
export class Net {
  constructor(D, stad = '') { this.scholen = D.school || [];
    // Tijdelijke onderwijsroutebeperking (#2836/#2839), geen wijziging aan wegtoegang of verkeersregels.
    const U = stad === 'utrecht' && !D.water, delen = [[7875,16501,8997,15213,9081],[7923,13798,9067,12477,8951],[7856,12483,8953,11898,8910],[7852,11904,8912,10709,8821],[7865,10710,8820,10327,8813],[7824,14603,9088,13840,9099]];
    // De IDs horen bij deze gecontroleerde kaartversie; na een andere kaartbouw niet stilzwijgend een andere straat uitsluiten.
    this.routeBronOnzeker = U && delen.some(([i,x,y,a,b]) => { const w=D.wegen[i]; return w?.n !== 'Biltstraat' || w.t !== 'RB' || w.p[0] !== x || w.p[1] !== y || w.p.at(-2) !== a || w.p.at(-1) !== b; });
    // Middenweg (#2882): alleen de twee brononderbouwde BUS-delen in het onderwijsplan vermijden.
    // De gewone rijbaan ernaast blijft bestaan. Dit is geen definitief juridisch toegangs- of snelheidsoordeel.
    const A = stad === 'amsterdam' && !D.water, middenweg = [[9554,27039,-21391,27536,-21878],[9584,27547,-21875,28929,-23312]];
    this.middenwegBronOnzeker = A && (D.o?.[0] !== 121500 || D.o?.[1] !== 487000 || middenweg.some(([i,x,y,a,b]) => { const w=D.wegen[i]; return w?.n !== 'Middenweg' || w.t !== 'RB' || w.p[0] !== x || w.p[1] !== y || w.p.at(-2) !== a || w.p.at(-1) !== b; }));
    // Bij onbekende kaartidentiteit geen willekeurige andere weg-ID blokkeren: bied tijdelijk geen autoroute aan.
    this.onzekereAutoroutes = U ? new Set(this.routeBronOnzeker ? D.wegen.keys() : delen.map(d=>d[0])) : A ? new Set(this.middenwegBronOnzeker ? D.wegen.keys() : middenweg.map(d=>d[0])) : null;
    this.middenwegPlanVersie = 1; this.utrechtSnelheid = U;
    this.water = !!D.water; this.toeter = D.toeter || null; this.zetTram(D.tram);
    this.wegen = D.wegen; this.knopen = D.knopen.map(([x, y, t, zeker, ar], id) => ({ id, x, y, t, zeker, ar: ar.map(([e, s, stop, r, tand]) => ({ e, s, stop, rang: ['gelijk', 'hoofd', 'zij'][r], tand })) }));
    this.rij = new Map(); this.vbs = new Map(); this.zn = new Map(); this.vak = new Map();
    this.wegen.forEach((w, i) => { w.i = i; const n = w.p.length / 2; w.x = []; w.y = []; w.c = [0]; for (let j = 0; j < n; j++) { w.x.push(w.p[2 * j] / 10); w.y.push(w.p[2 * j + 1] / 10); if (j) w.c.push(w.c[j - 1] + hyp(w.x[j] - w.x[j - 1], w.y[j] - w.y[j - 1])); }
      w.L = w.c[n - 1]; w.stop = [0, 0]; w.vm = w.t === 'VW' ? (w.sn || 6) / 3.6 * .95 : w.t === 'HR' ? (w.sn >= 70 ? Math.min(27.5, w.sn / 3.6 * .96) : w.L > 120 ? 13 : 11) : w.t === 'ERF' ? 4 : w.t === 'NRB' ? 6 : w.sn ? Math.min(27, w.sn / 3.6 * .96) : !w.fi && w.au ? 11 : 8.3; w.lim = w.t === 'VW' ? w.sn : w.sn || (w.t === 'ERF' ? 15 : w.t === 'FP' ? 0 : 50);
      for (let j = 0; j < n; j += 6) { const k = Math.floor(w.x[j] / 100) + ',' + Math.floor(w.y[j] / 100); if (!this.vak.has(k)) this.vak.set(k, new Set()); this.vak.get(k).add(i); }
      w.zebra = w.z.map(s => { const q = this.punt(w, s); return { w, s, x: q.x, y: q.y, tx: q.tx, ty: q.ty, wie: [] }; }); });
    for (const k of this.knopen) { for (const a of k.ar) { const w = this.wegen[a.e]; w.stop[a.s] = a.stop; const q = this.punt(w, a.s ? w.L - Math.min(16, w.L / 2) : Math.min(16, w.L / 2)), p = this.punt(w, a.s ? w.L - Math.min(3, w.L / 5) : Math.min(3, w.L / 5)); a.h = Math.atan2(q.y - p.y, q.x - p.x); }
      if (k.t === 'licht') { const h0 = (k.ar.find(a => this.wegen[a.e].au && this.wegen[a.e].f <= 5) || k.ar[0]).h; for (const a of k.ar) a.as = Math.abs(Math.sin(a.h - h0)) < .7 ? 0 : 1; k.na = Math.max(...k.ar.map(a => a.as)) + 1; } }
  }
  // Tramsporen: punten om de 2 m, plus een raster om kruisingen snel te vinden.
  zetTram(T) { this.tram = (T || []).map(t => { const o = { x: [], y: [], z: [], L: 0 }; for (let i = 0; i < t.p.length; i += 2) { o.x.push(t.p[i] / 10); o.y.push(t.p[i + 1] / 10); o.z.push((t.z?.[i / 2] || 0) / 10); } o.L = (o.x.length - 1) * 2; return o; }); this.tv = new Map(); this.tram.forEach((t, b) => t.x.forEach((x, i) => { const k = Math.floor(x / 10) + ',' + Math.floor(t.y[i] / 10); if (!this.tv.has(k)) this.tv.set(k, []); this.tv.get(k).push([b, i]); })); }
  // Kruispunten met verkeerslicht op een tramlijn: de tram volgt het licht van de weg waar hij langs rijdt.
  tramLicht(b) { this.tl ??= []; if (this.tl[b]) return this.tl[b]; const T = this.tram[b], uit = []; if (!this.lk) { this.lk = new Map(); for (const k of this.knopen) if (k.t === 'licht') { const q = Math.floor(k.x / 20) + ',' + Math.floor(k.y / 20); if (!this.lk.has(q)) this.lk.set(q, []); this.lk.get(q).push(k); } }
    const dicht = new Map(); T.x.forEach((x, i) => { const y = T.y[i]; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const k of this.lk.get((Math.floor(x / 20) + u) + ',' + (Math.floor(y / 20) + v)) || []) { const d = hyp(k.x - x, k.y - y), o = dicht.get(k); if (d < 14 && (!o || d < o.d)) dicht.set(k, { d, i }); } });
    for (const [k, { i }] of dicht) { const h = this.opSpoor(b, Math.max(0, i * 2 - 14)).hoek; let m = -1, mc = .8; k.ar.forEach((a, j) => { const c = Math.cos(a.h - h - PI); if (this.wegen[a.e].au && c > mc) { mc = c; m = j; } }); if (m >= 0) uit.push({ k, i: m, s: i * 2 - k.ar[m].stop - 2 }); }
    return this.tl[b] = uit; }
  opSpoor(b, s) { const t = this.tram[b], k = Math.max(0, Math.min(t.x.length - 1.001, s / 2)), i = Math.floor(k), f = k - i; return { x: t.x[i] + (t.x[i + 1] - t.x[i]) * f, y: t.y[i] + (t.y[i + 1] - t.y[i]) * f, z: t.z[i] + (t.z[i + 1] - t.z[i]) * f, hoek: Math.atan2(t.y[i + 1] - t.y[i], t.x[i + 1] - t.x[i]) }; }
  punt(w, s) { let i = 0; const n = w.c.length - 2; s = Math.max(0, Math.min(w.L, s)); while (i < n && w.c[i + 1] < s) i++; const d = w.c[i + 1] - w.c[i] || 1, f = (s - w.c[i]) / d; return { x: w.x[i] + (w.x[i + 1] - w.x[i]) * f, y: w.y[i] + (w.y[i + 1] - w.y[i]) * f, tx: (w.x[i + 1] - w.x[i]) / d, ty: (w.y[i + 1] - w.y[i]) / d, z: w.zz ? (w.zz[i] + (w.zz[i + 1] - w.zz[i]) * f) / 10 : 0, t: w.tt ? +w.tt.some(u => s > u[0] - 1 && s < u[1] + 1) : w.tu && s > w.tu[0] * w.L && s < w.tu[1] * w.L ? 1 : 0, h: w.h[Math.min(w.h.length - 1, Math.round(i + f))] / 10 }; }
  // Rijstroken op autowegen (w.bn, zie banen.py): aantal stroken en het midden van de rechterstrook, in meters rechts van de weglijn.
  strook(w, s) { const b = w.bn, m = b.length / 2; if (m < 2) return [b[0], b[1] / 10]; const k = Math.max(0, Math.min(m - 1.001, s / 10)), i = Math.floor(k), f = k - i; return [Math.min(b[2 * i], b[2 * i + 2]), (b[2 * i + 1] * (1 - f) + b[2 * i + 3] * f) / 10]; }
  stroom(w) { return w.st ??= w.q ? w.q * 100 : (ETMAAL[w.t] || ETMAAL.ERF)[Math.min(7, w.f)]; } // motorvoertuigen per rijrichting op een werkdag
  bijSchool(w) { if (w.sch === undefined) { const q = this.punt(w, w.L / 2); w.sch = 0; for (const [x, y] of this.scholen) { const d = hyp(x - q.x, y - q.y); if (d < 320) w.sch = Math.max(w.sch, d < 160 ? 1 : 1 - (d - 160) / 160); } } return w.sch; }
  mag(w, ri, soort) { if (w.t === 'VW') return soort === 'kano' || (soort === 'vracht' ? !!w.gr : !w.kn); if (soort === 'fiets') return !!w.fi && (!w.e || ri === 0 || !!w.ft); return !!w.au && !(w.e && ri === 1); }
  kl(soort) { return this.water ? Math.max(0, BOOT.indexOf(soort)) : soort === 'fiets' ? 1 : 0; }
  opzij(w, ri, f) { if (w.t === 'FP') return w.e ? 0 : Math.min(w.w / 4 + .1, .95); if (f) { const standaard = Math.max(.55, w.w / 2 - .85), ingesteld = w.fietsAfstand?.[ri]; return Number.isFinite(ingesteld) ? Math.max(.55, Math.min(standaard, ingesteld)) : standaard; } if (w.t === 'NRB' || w.e) return w.w > 5 && w.t !== 'NRB' ? .4 : 0; return Math.min((w.fs ? w.wr : w.w) / 4 + .05, 1.75); }
  // Rijlijn van stopstreep tot stopstreep; ri 0 = met de weg mee.
  lijn(i, ri, soort) {
    const f = soort === 'fiets', key = i * 8 + ri * 4 + this.kl(soort); let l = this.rij.get(key); if (l) return l; const w = this.wegen[i], vw = w.t === 'VW', o = vw ? Math.min(w.w / 4, soort === 'vracht' ? 8 : 4.5) : this.opzij(w, ri, f), rd = vw ? SOORT[soort].br / 2 + .7 : f ? .6 : 1.1, m = ri ? -1 : 1; l = [];
    const a = w.stop[0], b = w.L - w.stop[1], n = Math.max(2, Math.ceil((b - a) / 1.5)); for (let j = 0; j <= n; j++) { const q = this.punt(w, a + (b - a) * j / n), z = w.bn && !f && !vw ? this.strook(w, a + (b - a) * j / n)[1] : Math.min(o, Math.max(vw ? .3 : w.w < 4 ? .5 : f ? .85 : .95, q.h - rd)) * m; l.push([q.x + q.ty * z, q.y - q.tx * z, q.z, q.t]); }
    if (l.length > 8) for (let r = 0; r < (vw ? 14 : 4); r++) { const c = l.map(p => [...p]); for (let j = 1; j < l.length - 1; j++) for (const d of [0, 1]) l[j][d] = (c[j - 1][d] + c[j][d] + c[j + 1][d]) / 3; }
    if (ri) l.reverse(); this.rij.set(key, l); return l;
  }
  in(a) { return a.s ? 0 : 1; } uit(a) { return a.s ? 1 : 0; }
  hoek(k, i, j) { return norm(k.ar[j].h - k.ar[i].h - PI); }
  // Knooppunt van alleen hoofdrijbanen zonder lichten of borden: samenvoeging of splitsing van een autoweg of snelweg.
  snelpunt(k) { return k.sp ??= k.ar.length > 2 && k.t !== 'licht' && k.t !== 'rotonde' && k.ar.every(a => this.wegen[a.e].t === 'HR') && k.ar.some(a => this.wegen[a.e].sn >= 70); }
  voegtIn(k, i) { if (!this.snelpunt(k)) return false; const inn = k.ar.map((a, x) => x).filter(x => this.mag(this.wegen[k.ar[x].e], k.ar[x].s ? 0 : 1, 'auto')); if (inn.length < 2 || !inn.includes(i)) return false; const br = x => this.wegen[k.ar[x].e].w; return inn.every(x => x === i || br(x) > br(i) + .5); } // de smalste is de toerit
  voegtUit(k, i, j) { if (!this.snelpunt(k)) return false; const uit = k.ar.map((a, x) => x).filter(x => x !== i && Math.abs(this.hoek(k, i, x)) < 1 && this.mag(this.wegen[k.ar[x].e], k.ar[x].s ? 1 : 0, 'auto')); if (uit.length < 2) return false; const br = x => this.wegen[k.ar[x].e].w; return uit.every(x => x === j || br(x) > br(j) + .5); }
  // Aan welke kant ligt de afrit die je neemt? Leeg als je op de doorgaande rijbaan blijft.
  afrit(k, i, j) { if (!this.snelpunt(k)) return ''; const B = this.wegen[k.ar[j].e].w; if (!k.ar.some((a, x) => x !== i && x !== j && Math.abs(this.hoek(k, i, x)) < 1 && this.mag(this.wegen[a.e], a.s ? 1 : 0, 'auto')) || k.ar.some((a, x) => x !== i && x !== j && Math.abs(this.hoek(k, i, x)) < 1 && this.mag(this.wegen[a.e], a.s ? 1 : 0, 'auto') && this.wegen[a.e].w < B - .5)) return ''; const A = x => { const w = this.wegen[k.ar[x].e], s = k.ar[x].s, m = w.L < 60 ? w.L : 60, q = this.punt(w, s ? w.L - m : m), o = w.x.length - 1, r = this.wegen[k.ar[i].e], h = r.t && k.ar[i].h + PI; return norm(Math.atan2(q.y - (s ? w.y[o] : w.y[0]), q.x - (s ? w.x[o] : w.x[0])) - h); }, z = k.ar.map((a, x) => x).filter(x => x !== i && x !== j && Math.abs(this.hoek(k, i, x)) < 1 && this.mag(this.wegen[k.ar[x].e], k.ar[x].s ? 1 : 0, 'auto')); return A(j) > A(z[0]) ? 'links' : 'rechts'; }
  // Doorgaan op een snelle weg: een samenvoeging, splitsing of een punt waar alleen de weg van nummer wisselt. Daar rem je niet af.
  snel(k, i, j) { const A = this.wegen[k.ar[i].e], B = this.wegen[k.ar[j].e]; return A.vm > 12 && B.vm > 12 && (k.ar.length === 2 || k.ar.every(a => this.wegen[a.e].t === 'HR') && k.t !== 'licht'); }
  richting(k, i, j) { const d = this.hoek(k, i, j); return Math.abs(d) < .66 ? 'rechtdoor' : d > 0 ? 'links' : 'rechts'; }
  keuzes(k, i, soort) { if (this.water && k.ar.length === 1) return [0]; /* keren aan het eind */ const u = []; k.ar.forEach((a, j) => { if (j !== i && this.mag(this.wegen[a.e], this.uit(a), soort) && Math.abs(this.hoek(k, i, j)) < (this.water ? 3 : soort==='geledebus'?1.7:2.5) && (soort!=='geledebus'||busHoofdweg(this.wegen[a.e])&&this.busBocht(k,i,j))) u.push(j); }); return u; }
  // Voorkom dat een lange stijve carrosserie de binnenbocht buiten zijn rijlijn afsnijdt.
  // Een conservatieve 0,55 m afwijking laat marge binnen een brede hoofdwegstrook.
  busPast(L,s){const H=busHouding(L.op(s),L.op(s-GELEED.scharnier),L.op(s-GELEED.lengte));
    if(!Number.isFinite(H.knik)||Math.abs(H.knik)>.94)return false;
    for(const [lengte,h,teken] of [[GELEED.voor,H.voor,1],[GELEED.achter,H.achter,-1]])for(const f of [.25,.5,.75,1]){
      const d=lengte*f*teken,q=L.op(s-GELEED.scharnier+d);
      if(hyp(H.x+Math.cos(h)*d-q.x,H.y+Math.sin(h)*d-q.y)>.55)return false;
    }return true;}
  // Scharnier past alleen als de werkelijke rijlijn voor de hele combinatie ruim genoeg is.
  // Cache per knoop/arm; gewone auto's en fietsen blijven dezelfde routekeuzes gebruiken.
  busBocht(k,i,j){if(k.ar.length>6)return false;const C=this.busBochten??=new Map(),key=k.id*1024+i*64+j;if(C.has(key))return C.get(key);
    const a=k.ar[i],b=k.ar[j],A=this.lijn(a.e,this.in(a),'geledebus'),B=this.lijn(b.e,this.uit(b),'geledebus'),L=new Lijn();
    L.voeg(A,8);const voor=L.len;L.voeg(this.vb(k,i,j,'geledebus').pts,8);const na=L.len;L.voeg(B,8);
    let ok=voor>=20&&L.len-na>=20;for(let s=Math.max(GELEED.lengte,voor-3);ok&&s<=Math.min(L.len,na+GELEED.lengte+3);s+=.5){if(!this.busPast(L,s))ok=false;}
    C.set(key,ok);return ok;}
  // Verbinding over het kruispunt van arm i naar arm j.
  vb(k, i, j, soort) {
    const f = soort === 'fiets', key = k.id * 1024 + i * 64 + j * 4 + this.kl(soort); let v = this.vbs.get(key); if (v) return v;
    const A = this.lijn(k.ar[i].e, this.in(k.ar[i]), soort), B = this.lijn(k.ar[j].e, this.uit(k.ar[j]), soort), p = A.at(-1), q = B[0], u = (a, b) => { const d = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dp = u(A.at(-2), p), dq = u(q, B[1]), h = hyp(q[0] - p[0], q[1] - p[1]) * .37, pts = [];
    for (let t = 0; t <= 24; t++) { const s = t / 24, r = 1 - s, c = [r * r * r, 3 * r * r * s, 3 * r * s * s, s * s * s]; pts.push([0, 1].map(d => c[0] * p[d] + c[1] * (p[d] + dp[d] * h) + c[2] * (q[d] - dq[d] * h) + c[3] * q[d]).concat(p[2] + (q[2] - p[2]) * s)); }
    const z = new Lijn(), len = z.voeg(pts, 9); z.voeg([[q[0] + dq[0] * 3, q[1] + dq[1] * 3]], 9); v = { key, i, j, pts, z, len, ri: this.richting(k, i, j) }; this.vbs.set(key, v); return v;
  }
  zone(a, sa, b, sb) { // waar raken twee verbindingen elkaar? posities tellen vanaf de stopstreep
    const key = a.key + sa[0] + b.key + sb[0]; if (this.zn.has(key)) return this.zn.get(key); let z = null; const w = (SOORT[sa].br + SOORT[sb].br) / 2 + .35;
    if (a.i !== b.i) for (let i = 0; i < a.z.x.length; i++) for (let j = 0; j < b.z.x.length; j++) { const x = a.z.x[i] - b.z.x[j], y = a.z.y[i] - b.z.y[j]; if (x * x + y * y < w * w) { z ??= { a: [i / 2, i / 2], b: [j / 2, j / 2] }; z.a[1] = i / 2; z.b[0] = Math.min(z.b[0], j / 2); z.b[1] = Math.max(z.b[1], j / 2); } }
    this.zn.set(key, z); return z;
  }
  licht(k, i, t) { const G = 12, C = G + 4.5, T = C * k.na, u = (t + k.id * 7.3) % T, f = Math.floor(u / C), r = u - f * C; if (k.ar[i].as !== f) return 'r'; return r < G ? 'g' : r < G + 3 ? 'o' : 'r'; }
  // Ligt hier een weg boven je hoofd (viaduct)? Dan zakt de camera, zodat je niet door het brugdek kijkt.
  boven(x, y, z) { for (const e of this.bij(x, y, 25)) { const w = this.wegen[e]; if (!w.zz) continue; const g = w.w / 2 + 3; for (let i = 0; i < w.x.length - 1; i++) { const ax = w.x[i] - x, ay = w.y[i] - y; if (ax * ax + ay * ay > 900) continue; const h = w.zz[i] / 10 - z; if (h < 3 || h > 9) continue; const dx = w.x[i + 1] - w.x[i], dy = w.y[i + 1] - w.y[i], t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))); if (hyp(ax + dx * t, ay + dy * t) < g) return true; } } return false; }
  bij(x, y, r) { const u = new Set(), n = Math.ceil(r / 100), a = Math.floor(x / 100), b = Math.floor(y / 100); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const e of this.vak.get((a + i) + ',' + (b + j)) || []) u.add(e); return [...u]; }

  /* ---------- regels (RVV 1990): moet a voorrang geven aan b? ---------- */
  // Vaarregels (BPR 6.16 en 6.17): stuurboordwal, groot voor klein, spier voor motor, dan stuurboord.
  volgtWal(k, i, j) { const d = x => (k.ar[x].h - k.ar[i].h + 4 * PI) % (2 * PI), t = d(j); return !k.ar.some((a, n) => n !== i && n !== j && d(n) < t); }
  regelWater(k, a, b, sa, sb) {
    const A = k.ar[a.i], B = k.ar[b.i], g = ((B.h - A.h + 4 * PI) % (2 * PI)) * 180 / PI, ta = this.richting(k, a.i, a.j), tb = this.richting(k, b.i, b.j), uit = (aGaatVoor, reden) => ({ wie: aGaatVoor ? 'b' : 'a', reden });
    if (g < 12 || g > 348) return { wie: null, reden: 'geen' }; if (A.rang !== B.rang) return uit(A.rang === 'hoofd', 'haven');
    const fa = this.volgtWal(k, a.i, a.j), fb = this.volgtWal(k, b.i, b.j); if (fa !== fb) return uit(fa, 'swal'); if (fa) return { wie: null, reden: 'geen' };
    const ga = SOORT[sa].len > 20, gb = SOORT[sb].len > 20; if (ga !== gb) return uit(ga, 'groot'); if ((sa === 'kano') !== (sb === 'kano')) return uit(sa === 'kano', 'spier');
    if (g < 145) return uit(false, 'stuurboord'); if (g > 215) return uit(true, 'stuurboord'); return ta === tb ? { wie: null, reden: 'geen' } : ta === 'links' ? uit(false, 'stuurboord') : tb === 'links' ? uit(true, 'stuurboord') : { wie: null, reden: 'geen' }; }
  // Afstand tot de kant, uit een raster van 1 m (waarden in twaalfde meters).
  zetVeld(F, V) { const n = V.b * V.h; this.veld = { ...V, ix: new Uint16Array(F.buffer, F.byteOffset, n), F: F.subarray(n * 2) }; }
  kant(x, y) { const V = this.veld; if (!V) return 9; const u = x - V.x - .5, v = V.y - y - .5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, T = V.t, f = (p, q) => { const c = Math.floor(p / T), r = Math.floor(q / T); if (c < 0 || r < 0 || c >= V.b || r >= V.h) return 0; const k = V.ix[r * V.b + c]; return k ? V.F[(k - 1) * T * T + (q - r * T) * T + p - c * T] / 12 : 0; }; return f(i, j) * (1 - a) * (1 - b) + f(i + 1, j) * a * (1 - b) + f(i, j + 1) * (1 - a) * b + f(i + 1, j + 1) * a * b; }
  regel(k, a, b, sa, sb) {
    if (a.i === b.i) return { wie: null, reden: 'zelfde' }; if (this.water) return this.regelWater(k, a, b, sa, sb);
    const A = k.ar[a.i], B = k.ar[b.i], rel = (B.h - A.h + 4 * PI) % (2 * PI), g = rel * 180 / PI, ta = this.richting(k, a.i, a.j), tb = this.richting(k, b.i, b.j);
    if (k.t !== 'licht' && A.rang !== B.rang) { const reden = k.t === 'rotonde' ? 'rotonde' : 'haaientanden'; return { wie: A.rang === 'zij' ? 'a' : 'b', reden }; }
    if (g < 30 || g > 330) { if (ta === tb) return { wie: null, reden: 'geen' }; return tb === 'rechtdoor' ? { wie: 'a', reden: 'naast' } : ta === 'rechtdoor' ? { wie: 'b', reden: 'naast' } : { wie: null, reden: 'geen' }; }
    if (g < 145 || g > 215) return k.t === 'licht' ? { wie: null, reden: 'geen' } : g < 145 ? { wie: 'a', reden: 'rechts' } : { wie: 'b', reden: 'rechts' };
    if (ta === tb) return { wie: null, reden: 'geen' }; if (tb === 'rechtdoor') return { wie: 'a', reden: 'afslaan' }; if (ta === 'rechtdoor') return { wie: 'b', reden: 'afslaan' };
    return ta === 'links' ? { wie: 'a', reden: 'bocht' } : { wie: 'b', reden: 'bocht' };
  }

  /* ---------- route zoeken ---------- */
  planFilter(soort) { return soort === 'auto' ? this.onzekereAutoroutes : null; }
  planToegestaan(soort, q) { const v = this.planFilter(soort); return !!q?.length && (!v || q.every(n => !v.has(n >> 1))); }
  snelheidOnzeker(w) { return this.utrechtSnelheid && !!w && (this.routeBronOnzeker || w.i === 7824); }
  route(soort, van, doel, mag = () => true, kort = false, max = 1e9, vermijd = null) { // kortste weg; toestand = weg + rijrichting; doel mag een lijst zijn
    const D = (Array.isArray(doel) ? doel : [doel]).filter(q => !vermijd?.has(q >> 1)); doel = -1;
    if (vermijd?.has(van >> 1) || !D.length) return null;
    const N = this.wegen.length * 2, d = new Float64Array(N).fill(1e9), v = new Int32Array(N).fill(-1), H = [[0, van]]; d[van] = 0;
    while (H.length) { let m = 0; const [c, q] = H[0], l = H.pop(); if (H.length) { H[0] = l; for (;;) { const a = 2 * m + 1; if (a >= H.length) break; const b = a + 1 < H.length && H[a + 1][0] < H[a][0] ? a + 1 : a; if (H[b][0] >= H[m][0]) break; [H[b], H[m]] = [H[m], H[b]]; m = b; } }
      if (c > d[q]) continue; if (c > max) return null; if (D.includes(q) && q !== van) { doel = q; break; } const w = this.wegen[q >> 1], ri = q & 1, k = this.knopen[ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === w.i && a.s === (ri ? 0 : 1)); if (!mag(k)) continue;
      for (const j of this.keuzes(k, i, soort)) { const a = k.ar[j], n = a.e * 2 + this.uit(a); if (vermijd?.has(a.e)) continue; const c2 = kort ? c + this.wegen[a.e].L * (this.wegen[a.e].t === 'ERF' ? 1.3 : 1) + (this.richting(k, i, j) === 'rechtdoor' ? 0 : 3) : c + this.wegen[a.e].L * (this.wegen[a.e].t === 'ERF' ? 2 : this.wegen[a.e].t === 'HR' ? this.hrf ?? 1.6 : 1) + (k.zeker ? -8 : 14) + (this.richting(k, i, j) === 'rechtdoor' ? 0 : 6); const cc = Math.max(c + 1, c2); if (cc < d[n]) { d[n] = cc; v[n] = q; H.push([cc, n]); let x = H.length - 1; while (x) { const p = (x - 1) >> 1; if (H[p][0] <= H[x][0]) break; [H[p], H[x]] = [H[x], H[p]]; x = p; } } } }
    if (doel < 0 || v[doel] < 0) return null; const u = [doel]; while (u[0] !== van) u.unshift(v[u[0]]); return u;
  }
  stappen(r) { return r.slice(0, -1).map((q, n) => { const w = this.wegen[q >> 1], ri = q & 1, k = this.knopen[ri ? w.a : w.b], z = this.wegen[r[n + 1] >> 1]; return { k, i: k.ar.findIndex(a => a.e === w.i && a.s === (ri ? 0 : 1)), j: k.ar.findIndex(a => a.e === z.i && a.s === (r[n + 1] & 1)) }; }); }
  // Welke wegvakken (met rijrichting) hangen samen? b = goed als begin, e = goed als eind, v = allebei.
  bereik(soort, vermijd = null) {
    // Gescheiden caches: de vrije rit/OV behoudt de oorspronkelijke graaf.
    this.ber ??= {}; this.berPlan ??= new WeakMap();
    if (vermijd && !this.berPlan.has(vermijd)) this.berPlan.set(vermijd, {});
    const cache = vermijd ? this.berPlan.get(vermijd) : this.ber; if (cache[soort]) return cache[soort]; const N = this.wegen.length * 2, uit = [], terug = Array.from({ length: N }, () => []);
    for (let q = 0; q < N; q++) { const w = this.wegen[q >> 1], ri = q & 1; uit[q] = []; if (!this.mag(w, ri, soort) || vermijd?.has(w.i)) continue; const k = this.knopen[ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === w.i && a.s === (ri ? 0 : 1)); for (const j of this.keuzes(k, i, soort)) { const a = k.ar[j], n = a.e * 2 + this.uit(a); if (vermijd?.has(a.e)) continue; uit[q].push(n); terug[n].push(q); } }
    const loop = (G, s) => { const S = new Set([s]), l = [s]; while (l.length) for (const n of G[l.pop()]) if (!S.has(n)) { S.add(n); l.push(n); } return S; }; let best = null;
    for (let t = 0; t < 30; t++) { const s = (t * 7919 + 13) % N; if (!uit[s].length || best?.v.has(s)) continue; const e = loop(uit, s), b = loop(terug, s), v = new Set([...e].filter(x => b.has(x))); if (!best || v.size > best.v.size) best = { e, b, v }; if (v.size > N / 3) break; }
    return cache[soort] = best || { e: new Set(), b: new Set(), v: new Set() }; }
  // Dichtstbijzijnde plek op een weg waar dit voertuig kan komen; rol = b(egin), e(ind) of v(ia).
  klik(x, y, soort, max = 120, rol = 'v', vermijd = null) { const goed = this.bereik(soort, vermijd)[rol]; let b = null; for (const w of this.wegen) { if (w.t === 'NRB' || w.t === 'HR' || w.L < 12 || !(goed.has(w.i * 2) || goed.has(w.i * 2 + 1))) continue; if (Math.min(...[0, w.x.length >> 1, w.x.length - 1].map(i => hyp(w.x[i] - x, w.y[i] - y))) > w.L / 2 + max) continue;
      for (let i = 0; i < w.x.length - 1; i++) { const ax = w.x[i], ay = w.y[i], dx = w.x[i + 1] - ax, dy = w.y[i + 1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))), d = hyp(ax + dx * t - x, ay + dy * t - y); if (d < max && (!b || d < b.d)) b = { d, w: w.i, s: w.c[i] + t * (w.c[i + 1] - w.c[i]), x: ax + dx * t, y: ay + dy * t }; } }
    return b; }
  opLijn(w, ri, s) { const vol = w.L - w.stop[0] - w.stop[1]; return Math.max(0, Math.min(vol, ri ? w.L - w.stop[1] - s : s - w.stop[0])); }
  // Eigen route langs aangeklikte punten: begin, tussenpunten, eind.
  eigen(soort, P, vermijd = this.planFilter(soort)) {
    if (P.some(p => vermijd?.has(p.w))) return { mis: P.findIndex(p => vermijd.has(p.w)) };
    const B = this.bereik(soort, vermijd), kan = (p, i) => [0, 1].map(r => p.w * 2 + r).filter(q => (p.ri === undefined || p.ri === (q & 1)) && this.mag(this.wegen[p.w], q & 1, soort) && (i === 0 ? B.b : i === P.length - 1 ? B.e : B.v).has(q)); let best = null, mis = 0;
    for (const a of kan(P[0], 0)) { let q = [a], m = 0; for (let i = 1; i < P.length && q; i++) { const p = P[i], nu = q.at(-1); if (nu >> 1 === p.w) { const w = this.wegen[p.w], v = P[i - 1]; if (v.w === p.w && (nu & 1 ? p.s < v.s : p.s > v.s) && i < P.length - 1) continue; if (v.w !== p.w && i < P.length - 1) continue; }
        const r = this.route(soort, nu, kan(p, i), undefined, true, undefined, vermijd); if (!r) { mis = Math.max(mis, i); q = null; break; } q.push(...r.slice(1)); }
      if (!q || q.length < 2) continue; const f = this.wegen[q[0] >> 1], l = this.wegen[q.at(-1) >> 1], be = this.opLijn(f, q[0] & 1, P[0].s), ei = this.opLijn(l, q.at(-1) & 1, P.at(-1).s); m = q.slice(1, -1).reduce((s, x) => s + this.wegen[x >> 1].L, 0) + f.L - f.stop[0] - f.stop[1] - be + ei; if (!best || m < best.m) best = { q, m, st: this.stappen(q), be, ei }; }
    return best || { mis }; }
  // Kiest een rit binnen een cirkel, met zoveel mogelijk verschillende situaties.
  maakRoute(soort, R, geb, lang, nieuw = null, opt = null) { // opt.keur: eigen beoordeling van een route, voor de rijles
    this.hrf = opt?.hrf; const vermijd = this.planFilter(soort); try { return opt?.anker ? this.lesRit(R, geb, lang, opt, vermijd) : this.zoekRit(soort, R, geb, lang, nieuw, opt, vermijd); } finally { this.hrf = undefined; } }
  // Rijles: ritten door een kruispunt dat bij de les hoort (opt.anker), gekozen op opt.keur. Zoekt hoogstens opt.ms milliseconden.
  lesRit(R, geb, lang, opt, vermijd = this.planFilter('auto')) { const [cx, cy, r] = geb, mag = k => hyp(k.x - cx, k.y - cy) < r, B = this.bereik('auto', vermijd), S = this.wegen.filter(w => !vermijd?.has(w.i) && (w.t === 'RB' || w.t === 'VW') && w.L > 28 && mag({ x: w.x[0], y: w.y[0] })), A = []; let best = null;
    for (const k of this.knopen) if (k.ar.length > 2 && mag(k)) for (let i = 0; i < k.ar.length; i++) { const a = k.ar[i], q = a.e * 2 + (a.s ? 0 : 1); if (!B.v.has(q) || !opt.anker(k, i)) continue; for (const j of this.keuzes(k, i, 'auto')) { const b = k.ar[j], u = b.e * 2 + this.uit(b); if (b.e !== a.e && B.v.has(u)) A.push([k, q, u]); } } if (!A.length) return null;
    this.rooster ??= new Map(); const t0 = performance.now(), ver = lang * .6; let ok = 0;
    for (let p = 0; p < 4000 && ok < 400 && (performance.now() - t0 < opt.ms || !best && performance.now() - t0 < opt.ms * 3); p++) { const [k, q1, q2] = A[Math.floor(R() * A.length)]; let P = this.rooster.get(k); if (!P) { P = S.filter(w => hyp(w.x[0] - k.x, w.y[0] - k.y) < ver && w.i !== q1 >> 1 && w.i !== q2 >> 1); this.rooster.set(k, P); } if (P.length < 4) continue;
      for (let t = 0; t < 4; t++) { const a = P[Math.floor(R() * P.length)], b = P[Math.floor(R() * P.length)], qa = a.i * 2 + (a.e || R() < .5 ? 0 : 1), qb = b.i * 2 + (b.e || R() < .5 ? 0 : 1); if (a === b || !B.b.has(qa) || !B.e.has(qb) || hyp(a.x[0] - b.x[0], a.y[0] - b.y[0]) < lang * .15) continue;
        const u = this.route('auto', qa, q1, mag, false, lang * 2, vermijd), v = u && this.route('auto', q2, qb, mag, false, lang * 2, vermijd); if (!v) continue; const q = [...u, ...v]; if (new Set(q.map(x => x >> 1)).size < q.length) continue; const m = q.reduce((s, x) => s + this.wegen[x >> 1].L, 0); if (m > lang * 1.5 || m < lang * .6) continue; ok++; const st = this.stappen(q), sc = opt.keur(q, st); if (sc !== null && (!best || sc + R() > best.sc)) best = { sc, q, m, st }; } }
    this.rooster.clear(); return best; }
  zoekRit(soort, R, geb, lang, nieuw, opt, vermijd = this.planFilter(soort)) {
    const [cx, cy, r] = geb, mag = k => hyp(k.x - cx, k.y - cy) < r, E = this.wegen.filter(w => !vermijd?.has(w.i) && (w.t === 'RB' || w.t === 'VW' || (soort === 'fiets' && w.t === 'FP')) && w.L > 28 && mag({ x: w.x[0], y: w.y[0] }) && mag({ x: w.x.at(-1), y: w.y.at(-1) })), S = E.filter(w => (w.t === 'RB' || w.t === 'VW') && this.mag(w, 0, soort)); let best = null;
    if (S.length < 2) return null;
    const verw = nieuw ? S.filter(w => hyp(w.x[0] - cx, w.y[0] - cy) > nieuw) : S;
    for (let p = 0, ok = 0; p < (this.water ? 1600 : 260) && ok < 14; p++) { const pool = p % 2 && verw.length > 8 ? verw : S, a = pool[Math.floor(R() * pool.length)], b = S[Math.floor(R() * S.length)], af = hyp(a.x[0] - b.x[0], a.y[0] - b.y[0]); if (a === b || af < lang * .4 || af > lang * .95) continue;
      const ra = a.e || R() < .5 ? 0 : 1, rb = b.e || R() < .5 ? 0 : 1, q = this.route(soort, a.i * 2 + ra, b.i * 2 + rb, mag, false, lang * 2.6 + 200, vermijd); if (!q || q.length < 4) continue; const st = this.stappen(q), m = q.reduce((s, x) => s + this.wegen[x >> 1].L, 0); if (m > lang * 1.6 || m < lang * .6) continue; ok++;
      const set = new Set(st.map(s => s.k.t + s.k.ar[s.i].rang + (s.k.zeker || s.k.t === 'licht'))), z = st.filter(s => s.k.zeker).length, bo = st.filter(s => this.richting(s.k, s.i, s.j) !== 'rechtdoor').length, ze = q.filter(x => this.wegen[x >> 1].z.length).length, vl = st.filter(s => s.k.t === 'licht').length, on = st.filter(s => !s.k.zeker && s.k.t !== 'licht' && s.k.t !== 'geen').length;
      const sc = z * (this.water ? 5 : 1.5) + set.size * 1.5 + Math.min(4, bo) + Math.min(3, ze) * 1.3 + Math.min(2, vl) * 2 - on * 1.1 - Math.abs(m - lang) / lang * 3 + R(); if (!best || sc > best.sc) best = { sc, q, m, st }; }
    return best;
  }
}

/* ---------- wereld rond de speler ---------- */
export class Wereld {
  constructor(net, zaad = 1) { this.n = net; for (const w of net.wegen) for (const z of w.zebra) z.wie.length = 0; this.R = loting(zaad); this.t = this.R() * 40; this.v = []; this.p = []; this.z = []; this.trams = []; this.straks = []; this.nr = 0; this.speler = null; this.voorval = null; this.meld = []; this.druk = { auto: 11, fiets: 16, voet: 26 }; this.vasteDruk = zaad; this.volgend = 0; this.mid = [0, 0]; this.kant = zaad & 1; this.zetTijd(1, 10); }
  // Plek van een voertuig: 'terug' meters achter de voorbumper. Een zelf bestuurd voertuig staat los van de rijlijn.
  pos(v, terug = 0) { if (!v.vrij) { const q = v.L.op(v.s - terug); const u = (v.uit || 0) + (v.bu || 0); if (u) { q.x += Math.sin(q.hoek) * u; q.y -= Math.cos(q.hoek) * u; } return q; } const d = v.S.len / 2 - terug; return { x: v.x + Math.cos(v.h) * d, y: v.y + Math.sin(v.h) * d, z: v.z + v.hel * d, hoek: v.h }; }
  // Wind op het water: windrichting (0 = noord, stappen van 45 graden) en windkracht in Beaufort.
  zetWind(streek, bft) { this.wind = wind(streek, bft); this.zv = this.n.water ? new Zeilvaart(this, this.wind) : null; }
  /* ---------- zelf sturen ---------- */
  maakVrij(v, hulp = true) { const q = v.L.op(v.s - v.S.len / 2); Object.assign(v, { vrij: true, x: q.x, y: q.y, z: q.z, h: q.hoek, hel: 0, sa: 0, hulp, in: { stuur: 0, gas: 0, rem: 0 }, knip: '', d: 0, naast: 0, tel: {}, laat: {}, o: null, kwijt: 0 }); v.v = Math.min(v.v, v.soort === 'fiets' ? 3 : 5); this.kijkOnder(v); return v; }
  // Tegenliggers maken in smalle straten plaats voor wie zelf stuurt.
  wijkUit(dt) { const p = this.speler?.vrij ? this.speler : null, V = this.v; if (this.n.water && !p) return; for (const j of V) j.wijk = 0;
    if (!this.n.water) for (let a = 0; a < V.length; a++) { const A = V[a]; if (A === p) continue; const P = A.nu ??= this.pos(A); for (let b = a + 1; b < V.length; b++) { const B = V[b]; if (B === p) continue; const Q = B.nu ??= this.pos(B), dx = Q.x - P.x, dy = Q.y - P.y; if (dx * dx + dy * dy > 900 || Math.cos(P.hoek - Q.hoek) > -.8 || Math.abs(P.z - Q.z) > 2) continue; // tegenliggers onderling
      const C = Math.cos(P.hoek), D = Math.sin(P.hoek), l = dx * C + dy * D, r = dx * D - dy * C; if (l < -A.S.len - B.S.len || l > 24 || r > .6) continue; const mis = (A.S.br + B.S.br) / 2 + .3 + r + (A.uit || 0) + (B.uit || 0); if (mis > 0 && mis < 3) { const fa = A.soort === 'fiets' ? .6 : B.soort === 'fiets' ? .4 : .5; A.wijk = Math.max(A.wijk, mis * fa); B.wijk = Math.max(B.wijk, mis * (1 - fa)); } } }
    for (const j of V) { if (j === p) continue; let doel = Math.min(1.1, j.wijk); if (p) { const q = j.L.op(j.s - j.S.len / 2), dx = p.x - q.x, dy = p.y - q.y, l = dx * Math.cos(q.hoek) + dy * Math.sin(q.hoek), r = dx * Math.sin(q.hoek) - dy * Math.cos(q.hoek); if (l > -7 && l < 24 && Math.cos(q.hoek - p.h) < -.35 && r < .6 && r > -3) doel = Math.max(doel, Math.min(1.3, (p.S.br + j.S.br) / 2 + .45 + r)); }
      if (!doel && !j.uit) continue; j.uit = (j.uit || 0) + Math.max(-dt * .8, Math.min(dt * 1.1, doel - (j.uit || 0))); if (j.uit < .01) j.uit = 0; } }
  /* ---------- trams ---------- */
  // Zoekt waar het pad een tramspoor kruist; sporen vlak na elkaar vormen een groep.
  spoorCheck(v) { const n = this.n, L = v.L; if (!n.tram.length) return; for (let i = v.trI; i < L.x.length - 1; i++) { const X = L.x[i], Y = L.y[i], a = Math.floor(X / 10), b = Math.floor(Y / 10); for (let u = -1; u <= 1; u++) for (let w = -1; w <= 1; w++) for (const [t, k] of n.tv.get((a + u) + ',' + (b + w)) || []) { const T = n.tram[t], dx = T.x[k] - X, dy = T.y[k] - Y; if (dx * dx + dy * dy > 1.5 || Math.abs(T.z[k] - L.z[i]) > 2.2) continue; const h = Math.atan2(L.y[i + 1] - Y, L.x[i + 1] - X), q = n.opSpoor(t, k * 2).hoek; if (Math.abs(Math.sin(h - q)) < .35) continue; const g = v.trm.at(-1); if (g && i / 2 - g.eind < 11) { const o = g.sp.find(z => z.b === t); g.eind = i / 2; if (!o) g.sp.push({ b: t, ts: k * 2, s: i / 2 }); } else v.trm.push({ s: i / 2, eind: i / 2, sp: [{ b: t, ts: k * 2, s: i / 2 }] }); } } v.trI = Math.max(0, L.x.length - 1); }
  // Komt er een tram aan bij deze overgang? Geeft de tijd in seconden, of null.
  tramBij(g, tot = 7.5) { let e = null; for (const c of g.sp) for (const t of this.trams) { if (t.b !== c.b) continue; const d = c.ts - t.s; if (d < -t.len - 2 || (t.rood && d > 0) || (t.wacht > 7 && d > 2.5)) continue; const u = d <= 2 ? 0 : d / Math.max(3, t.v); if (u < tot && (e === null || u < e)) e = u; } return e; }
  zetTramNeer(b, s) { if (s < 4 || s > this.n.tram[b].L - 20 || this.trams.some(t => t.b === b && Math.abs(t.s - s) < 220)) return false; this.trams.push({ id: ++this.nr, b, s, v: 10, len: 32 }); return true; }
  // Trams in de straat: remmen voor rood licht, voor een voorganger op het spoor en voor een andere tram bij een wissel.
  tramRem(t) {
    const n = this.n, kop = n.opSpoor(t.b, t.s), kijk = Math.min(45, 8 + t.v * t.v / 3), rem = d => -Math.min(4, t.v * t.v / (2 * Math.max(.4, d))); let acc = 9; t.rood = false; t.voor = 0;
    for (const l of n.tramLicht(t.b)) { const d = l.s - t.s; if (d < -1 || d > kijk + 10) continue; const c = n.licht(l.k, l.i, this.t); if (c === 'g' || t.v * t.v / (2 * Math.max(.1, d)) > 3) continue; t.rood = true; acc = Math.min(acc, d < kijk ? rem(d) : 0); if (d < .8) acc = Math.min(acc, -t.v * 4); }
    const punten = []; for (const v of this.v) { if (v.spook) continue; const q = this.pos(v, v.S.len / 2); if (hyp(q.x - kop.x, q.y - kop.y) < kijk + 8 && Math.cos(q.hoek - kop.hoek) > -.3) for (const u of v.S.len > 3 ? [.5, v.S.len / 2, v.S.len - .5] : [v.S.len / 2]) { const p = this.pos(v, u); punten.push([p.x, p.y, p.z, 1.25 + v.S.br / 2]); } }
    for (const o of this.trams) { if (o === t || o.voor === t.id) continue; for (let u = 0; u <= o.len; u += 3) { const p = n.opSpoor(o.b, o.s - u); if (o.b === t.b && o.s < t.s) break; if (hyp(p.x - kop.x, p.y - kop.y) < kijk + 8) punten.push([p.x, p.y, p.z, 1.9, o.id]); } }
    if (punten.length) zoek: for (let d = 1; d <= kijk; d += 1.5) { if (t.s + d > n.tram[t.b].L) break; const p = n.opSpoor(t.b, t.s + d); for (const q of punten) if (Math.abs(p.z - q[2]) < 2 && hyp(p.x - q[0], p.y - q[1]) < (t.wacht > 10 && !t.rood ? (q[4] ? (q[4] > t.id ? 0 : q[3]) : q[3] - .75) : q[3])) { if (q[4]) t.voor = q[4]; acc = Math.min(acc, rem(d - 3)); if (d < 3.5) acc = Math.min(acc, -t.v * 3); break zoek; } }
    return acc; }
  // Hoeveel meter verder rijdt er een tram in dezelfde richting op het pad van dit voertuig?
  tramVoor(v) { let b = null; const a = v.L.op(v.s); for (const t of this.trams) { const q = this.n.opSpoor(t.b, t.s - t.len); if (Math.min(hyp(q.x - a.x, q.y - a.y), hyp(this.n.opSpoor(t.b, t.s).x - a.x, this.n.opSpoor(t.b, t.s).y - a.y)) > 60 || Math.cos(q.hoek - a.hoek) < .5) continue;
      zoek: for (let d = 1; d < 40; d += 2) { if (v.s + d > v.L.len) break; const p = v.L.op(v.s + d); for (let u = t.len; u >= 0; u -= 3) { const o = this.n.opSpoor(t.b, t.s - u); if (Math.abs(o.z - p.z) < 2 && hyp(o.x - p.x, o.y - p.y) < 1.2 + v.S.br / 2) { if (!b || d < b.d) b = { d, v: t.v }; break zoek; } } } }
    return b; }
  tramStap(dt) { const n = this.n; if (!n.tram.length) return; for (const t of this.trams) { const a = n.opSpoor(t.b, t.s), c = n.opSpoor(t.b, t.s + 22); let g = Math.min(t.live ? t.doel : 99, Math.abs(norm(c.hoek - a.hoek)) > .3 ? 5.5 : t.live ? 14 : 11.5), acc = t.v < g ? 1 : -1.2; if (Math.abs(t.v - g) < .15) acc = 0;
      for (const v of this.v) for (const q of v.trm) { if (v.s < q.s - 1.1 || v.s - v.S.len > q.eind + 1.2) continue; for (const c of q.sp) if (c.b === t.b) { const d = c.ts - t.s; if (d > 0 && d < 60) acc = Math.min(acc, -Math.min(4.5, t.v * t.v / (2 * Math.max(.5, d - 5)))); } }
      acc = Math.min(acc, this.tramRem(t)); const nv = Math.max(0, t.v + acc * dt); t.s += (t.v + nv) / 2 * dt; t.v = nv; t.wacht = nv < .2 ? (t.wacht || 0) + dt : 0; }
    this.trams = this.trams.filter(t => !t.weg && t.s < n.tram[t.b].L - 3 && (this.af(n.opSpoor(t.b, t.s - t.len / 2)) < 290) && !(t.wacht > 75 && this.af(n.opSpoor(t.b, t.s - t.len / 2)) > 60)); if (!this.live?.bruikbaar && this.t > (this.tramT ?? 0)) { this.tramT = this.t + 9 + this.R() * 16; const k = [...new Set((() => { const u = []; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) for (const q of n.tv.get((Math.floor(this.mid[0] / 10) + i) + ',' + (Math.floor(this.mid[1] / 10) + j)) || []) u.push(q); return u; })().map(q => q[0]))]; if (k.length) { const b = k[Math.floor(this.R() * k.length)], T = n.tram[b]; let m = 1e9, mi = 0; T.x.forEach((x, i) => { const d = hyp(x - this.mid[0], T.y[i] - this.mid[1]); if (d < m) { m = d; mi = i; } }); this.zetTramNeer(b, Math.max(5, mi * 2 - 190)); } } }
  // Op welke weg staat het voertuig, en hoever ernaast?
  kijkOnder(v) { let b = null, naast = 1e9; const n = this.n; for (const e of n.bij(v.x, v.y, 40)) { const w = n.wegen[e]; let m = null; for (let i = 0; i < w.x.length - 1; i++) { const ax = w.x[i], ay = w.y[i], dx = w.x[i + 1] - ax, dy = w.y[i + 1] - ay, t = Math.max(0, Math.min(1, ((v.x - ax) * dx + (v.y - ay) * dy) / (dx * dx + dy * dy || 1))), d = hyp(ax + dx * t - v.x, ay + dy * t - v.y); if (!m || d < m.d) m = { d, s: w.c[i] + t * (w.c[i + 1] - w.c[i]) }; }
      if (m.d > (n.water ? 45 : 26)) continue; const q = n.punt(w, m.s); if (Math.abs(q.z - v.z) > 2.4) continue; const a = m.s < w.stop[0] ? 0 : m.s > w.L - w.stop[1] ? 1 : -1, k = a < 0 ? null : n.knopen[a ? w.b : w.a], buiten = m.d - Math.max(q.h, w.w / 2 - .3) - .1; let bu = buiten; if (k) bu = Math.min(bu, hyp(k.x - v.x, k.y - v.y) - Math.max(3, Math.max(...k.ar.map(r => r.stop)) - 2.2));
      naast = Math.min(naast, bu); const r = Math.cos(v.h - Math.atan2(q.ty, q.tx)), sc = Math.max(0, buiten) * 3 + m.d * .5 + (n.mag(w, r < 0 ? 1 : 0, v.soort) ? 0 : 2.5) + (1 - Math.abs(r)) * 5; if (!b || sc < b.sc) b = { sc, w, s: m.s, d: m.d, q, cos: r, ri: r < 0 ? 1 : 0, k, buiten, rechts: ((v.x - q.x) * q.ty - (v.y - q.y) * q.tx) * (r < 0 ? -1 : 1) }; }
    v.o = b; v.naast = naast; }
  // Varen: de hendel blijft staan, de boot reageert traag en glijdt door in de bocht.
  vaar(v, dt) {
    const { S } = v, I = v.in, n = this.n, top = 2.9; v.hendel ??= 0; if (I.gas > .05) v.hendel = Math.min(1, v.hendel < 0 ? v.hendel + dt * 1.6 : v.hendel + dt * .42 * I.gas); if (I.rem > .05) v.hendel = Math.max(-.55, v.hendel - dt * (v.hendel > 0 ? 1.1 : .6) * I.rem); if (I.gas <= .05 && I.rem <= .05 && Math.abs(v.hendel) < .05) v.hendel = 0;
    let doel = Math.max(-1, Math.min(1, I.stuur)); const V = Math.abs(v.v);
    // geen stuurhulp op het water: wie het roer loslaat, houdt de koers die de boot dan heeft
    v.sa += Math.max(-dt * 2.6, Math.min(dt * 2.6, doel - v.sa)); const wil = v.hendel * top, oud = v.v; v.v += (wil - v.v) * Math.min(1, dt / (Math.abs(wil) > V && wil * v.v >= 0 ? 4 : wil * v.v < 0 ? 2.2 : 5)); v.acc = (v.v - oud) / dt; v.remt = I.rem > .05; v.wacht = V < .15 ? v.wacht + dt : 0;
    const wr = v.sa * ((v.v < 0 ? -.5 : 1) * .42 * V / (V + .7) + Math.max(0, v.hendel) * .13); v.dr = (v.dr || 0) + (wr - (v.dr || 0)) * Math.min(1, dt / (Math.abs(wr) < .02 ? .45 : .7)); v.zij = ((v.zij || 0) - v.dr * v.v * dt * .8) * Math.exp(-dt / 1.1); v.h = norm(v.h + v.dr * dt);
    const c = Math.cos(v.h), d = Math.sin(v.h); v.x += (c * v.v - d * v.zij) * dt; v.y += (d * v.v + c * v.zij) * dt; if (this.wind) { const m = this.wind.ms * .014 * dt; v.x -= Math.cos(this.wind.uit) * m; v.y -= Math.sin(this.wind.uit) * m; } // een boot verlijert
    if (n.veld) for (const e of [S.len / 2 - .7, 0, .7 - S.len / 2]) { const r = S.br / 2, x = v.x + Math.cos(v.h) * e, y = v.y + Math.sin(v.h) * e, k = n.kant(x, y); if (k >= r) continue; const gx = n.kant(x + .8, y) - n.kant(x - .8, y), gy = n.kant(x, y + .8) - n.kant(x, y - .8), l = hyp(gx, gy); if (l < .02) { v.x += (Math.cos(v.L.op(v.s).hoek)) * dt; continue; } const nx = gx / l, ny = gy / l, in_ = -(Math.cos(v.h) * nx + Math.sin(v.h) * ny) * v.v; v.x += nx * (r - k + .01); v.y += ny * (r - k + .01); v.dr += Math.sign(e) * (Math.cos(v.h) * ny - Math.sin(v.h) * nx) * Math.min(.5, V * .3) * Math.min(1, dt * 20); if (in_ > .45) { this.let('kant', 6); v.v *= .35; v.hendel = Math.min(v.hendel, .3); } else v.v *= Math.exp(-dt * .8); }
    v.tik = (v.tik || 0) + 1; if (v.tik % 4 === 0 || !v.o) this.kijkOnder(v); v.naast = 0; this.volgPlek(v, dt); v.hel = 0;
  }
  rijd(v, dt) { if (v.zeilt) return vaarZeil(this, v, dt); if (this.n.water) return this.vaar(v, dt);
    const { S } = v, fiets = v.soort === 'fiets', I = v.in, top = fiets ? S.top || 6.4 : 40, V = Math.abs(v.v), kmax = Math.min(fiets ? .5 : .235, (fiets ? 3.4 : 6) / Math.max(1, V * V)); let doel = Math.max(-1, Math.min(1, I.stuur));
    if (Math.abs(doel) >= .04) v.hoff = null; else if (v.hulp && v.v > .8 && v.d < 5) { // stuurhulp: volgt de weg op de plek waar je het stuur losliet, in bochten maar half
      const ld = 3.5 + V * .75, sm = v.s - S.len / 2, q = v.L.op(sm + ld), p = v.L.op(sm), dh = norm(v.h - p.hoek), bocht = Math.abs(norm(v.L.op(v.s + ld + 5).hoek - p.hoek));
      if (v.hoff == null) { const o = (v.y - p.y) * Math.cos(p.hoek) - (v.x - p.x) * Math.sin(p.hoek), n = o + Math.sin(dh) * V * .6; v.hoff = Math.abs(o) < .35 && Math.abs(n) < .5 ? 0 : Math.max(-3.2, Math.min(3.2, n)); }
      if (v.naast > -.15 || bocht > .5) v.hoff *= Math.exp(-dt * .8); // van de weg af of een bocht om: rustig terug naar je eigen baan
      const al = norm(Math.atan2(q.y + Math.cos(q.hoek) * v.hoff - v.y, q.x - Math.sin(q.hoek) * v.hoff - v.x) - v.h); if (Math.abs(al) < .9) doel = Math.max(-1, Math.min(1, 2 * Math.sin(al) / ld / kmax)) * (bocht > .4 ? .55 : 1); }
    v.sa += Math.max(-dt * 4.2, Math.min(dt * 4.2, doel - v.sa)); let a = 0; if (I.rem < .05) v.los = Math.abs(v.v) < .3; const ber = Math.max(0, v.naast);
    if (v.achter) { // versnelling in de achteruit: gas rijdt naar achteren, rem remt gewoon
      if (I.rem > .05 || v.v > .1) a = -Math.sign(v.v) * Math.min(V / dt, 7 * Math.max(I.rem, .6)); else if (I.gas > .05) a = -2.2 * I.gas * (1 - V / 3.4); else a = -Math.sign(v.v) * Math.min(V / dt, 1.4); }
    else if (I.rem > .05) { if (v.v > .15) { a = -(fiets ? 3.4 : 7) * I.rem; v.los = false; } else if (!v.los) { v.v = Math.min(0, v.v); } else { // pas achteruit na opnieuw intrappen
      v.v = Math.max(-2.2, Math.min(v.v, .1) - 1.6 * I.rem * dt); } }
    else if (I.gas > .05) a = v.v < -.1 ? 4 : (fiets ? S.trek || 1.5 : 3.4) * I.gas * (1 - v.v / top); else a = -Math.sign(v.v) * Math.min(V / dt, (fiets ? .35 : .7) + V * V * .0025);
    if (ber > .3 && V > 2.5) a -= Math.sign(v.v) * Math.min(6, 1.5 + ber * 1.6); if (v.soort !== 'fiets') a -= v.hel * 3; else a -= v.hel * 5;
    const ox = v.x, oy = v.y, oh = v.h, nv = v.v + a * dt; if (I.rem > .05 && v.v > 0 && nv < 0) v.v = 0; else v.v = nv; v.acc = a; v.remt = I.rem > .05; v.wacht = V < .2 ? v.wacht + dt : 0;
    v.h = norm(v.h + v.sa * kmax * v.v * dt); v.x += Math.cos(v.h) * v.v * dt; v.y += Math.sin(v.h) * v.v * dt; v.tik = (v.tik || 0) + 1; if (v.tik % 3 === 0 || !v.o) this.kijkOnder(v);
    if (v.naast > 6.5 && hyp(v.x - this.mid[0], v.y - this.mid[1]) >= 0 && v.naast > (v.naast0 ?? 0)) { v.x = ox; v.y = oy; v.h = oh; v.v *= .3; } else v.naast0 = v.naast;
    for (const [x, y, r] of this.vast?.(v.x, v.y) || []) for (const e of [S.len / 2 - .4, 0, .4 - S.len / 2]) { const px = v.x + Math.cos(v.h) * e - x, py = v.y + Math.sin(v.h) * e - y, l = hyp(px, py), m = r + S.br / 2; if (l < m && l > .01) { if (V > 1) this.let('geraakt', 5); v.x += px / l * (m - l + .02); v.y += py / l * (m - l + .02); v.v *= .55; } }
    this.volgPlek(v, dt); }
  // Hoever is het voertuig langs de route?
  volgPlek(v, dt) { const { S } = v, wa = this.n.water;
    // plek langs de route bijhouden
    const f = this.pos(v), L = v.L, i0 = Math.max(0, Math.floor(v.s * 2) - 24), i1 = Math.min(L.x.length, i0 + 64); let b = 1e9, bi = i0; for (let i = i0; i < i1; i++) { const d = hyp(L.x[i] - f.x, L.y[i] - f.y) + Math.abs(i / 2 - v.s) * .02; if (d < b) { b = d; bi = i; } }
    v.s = bi / 2; if (bi < L.x.length - 1 && bi > 0) { const tx = L.x[bi + 1] - L.x[bi - 1], ty = L.y[bi + 1] - L.y[bi - 1], l = hyp(tx, ty) || 1; v.s += Math.max(-.5, Math.min(.5, ((f.x - L.x[bi]) * tx + (f.y - L.y[bi]) * ty) / l)); } v.d = b;
    const z = v.d < 6 || !v.o ? L.op(v.s - S.len / 2) : v.o.q, vz = v.z; v.z += (z.z - v.z) * Math.min(1, dt * 12); const st = v.d < 6 ? (L.op(v.s + 1).z - L.op(v.s - S.len - 1).z) / (S.len + 2) : 0; v.hel += (st - v.hel) * Math.min(1, dt * 6);
    if (this.los) { const q = this.pasNu(v); if (!q || v.L.len - v.s < 25) this.vooruit(v); }
    const om = Math.abs(v.v) > .3 && v.v > 0 && Math.cos(v.h - L.op(v.s).hoek) < -.6; // omgekeerd
    if (v.d > (wa ? 15 : this.los ? 5 : 6.5) || om) { v.kwijt += dt; if (v.kwijt > .7 && this.t > (v.zoek || 0)) { v.zoek = this.t + 1.5; if (this.omleiden(v)) v.kwijt = 0; } } else v.kwijt = Math.max(0, v.kwijt - dt * 2);
    if (v.speler) this.kijkRand(v);
  }
  // Rand van de kaart: recht vooruit is geen kaart meer, of de weg houdt op en loopt in het echt buiten de kaart door.
  // Wegen die de rand kruisen zijn weggelaten tot het vorige kruispunt; daarom kijken we vanaf het einde van de weg verder.
  kijkRand(v) { const n = this.n; if (!n.dek || (v.rk = (v.rk || 0) + 1) % 12) return; const V = Math.abs(v.v), kijk = (x, y, h, R, hoeken) => hoeken.some(a => { for (let d = 25; d <= R; d += 25) if (!n.dek(x + Math.cos(h + a) * d, y + Math.sin(h + a) * d)) return true; return false; });
    let rand = !v.achter && kijk(v.x, v.y, v.h, 50, [0]); if (!rand && this.los && !v.achter && Math.cos(v.h - v.L.op(v.s).hoek) > 0 && v.L.len - v.s < Math.max(60, V * 5)) { const w = n.wegen[v.e], k = n.knopen[v.ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === v.e && a.s === (v.ri ? 0 : 1)); if (!n.keuzes(k, i, v.soort).some(j => k.ar[j].e !== v.e)) { const q = v.L.op(v.L.len); rand = kijk(q.x, q.y, q.hoek, w.f <= 5 || w.lim >= 60 ? 600 : 200, [0, -.6, .6]); } }
    if (rand && !v.rand && this.t - (v.randT ?? -99) > 8) { v.randT = this.t; this.meld.push({ soort: 'rand' }); } v.rand = rand; }
  // Achteruit aan of uit; alleen als de auto (bijna) stilstaat.
  schakel() { const v = this.speler; if (!v?.vrij || v.soort !== 'auto') return false; if (Math.abs(v.v) > 1.2) { this.meld.push({ soort: 'schakel' }); return false; } v.achter = !v.achter; v.v = 0; return true; }
  // Andere weg ingeslagen: nieuwe route naar hetzelfde doel.
  // Vrij rijden: de verwachte weg is rechtdoor, of de kant die je aangeeft.
  startLos(soort, x, y, vari = '') { const n = this.n, k = n.klik(x, y, soort, 600), w = n.wegen[k.w], g = n.bereik(soort).v, r0 = this.R() < .5 ? 0 : 1, ri = g.has(k.w * 2 + r0) ? r0 : 1 - r0, v = this.maak(soort, k.w, ri, Math.max(0, n.opLijn(w, ri, k.s) - 6), vari); this.speler = v; v.speler = true; v.s = 3; v.gas = true; this.v.push(v); this.los = true; this.uitslagen = []; this.eindS = 1e9; const q = v.L.op(3); this.mid = [q.x, q.y]; this.maakVrij(v); this.vooruit(v); this.vol(); return v; }
  vooruit(v) { const n = this.n; while (v.pas.length - v.volgPas < 1 || v.L.len - v.s < 25) { const w = n.wegen[v.e], k = n.knopen[v.ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === v.e && a.s === (v.ri ? 0 : 1)), c = n.keuzes(k, i, v.soort).filter(j => k.ar[j].e !== v.e || k.ar.length === 1); if (!c.length) { v.dood = true; break; } const m = v.knip ? c.filter(j => n.richting(k, i, j) === v.knip) : [], j = m[0] ?? c.slice().sort((a, b) => Math.abs(n.hoek(k, i, a)) - Math.abs(n.hoek(k, i, b)))[0]; if (!this.verder(v, j)) break; } }
  // Knipper aan of uit: verwachte richting aanpassen zolang je nog niet op het kruispunt bent.
  knipper(r) { const v = this.speler; v.knip = v.knip === r ? '' : r; v.knipS = undefined; if (!this.los) return; const q = this.pasNu(v), o = v.o; if (q && v.s < q.s0 - 2 && o && !o.k && q.ri !== (v.knip || 'rechtdoor')) this.volgLos(v); }
  volgLos(v) { const o = v.o; if (!o || o.k || !this.n.mag(o.w, o.ri, v.soort)) return false; const q = this.maak(v.soort, o.w.i, o.ri, Math.max(0, this.n.opLijn(o.w, o.ri, o.s) - 14), v.vari); Object.assign(v, { L: q.L, pas: [], zeb: q.zeb, trm: q.trm, trI: q.trI, volgPas: 0, e: q.e, ri: q.ri, eind: q.eind, d: 0, dood: false }); this.vindS(v); this.vooruit(v); return true; }
  vindS(v) { const f = this.pos(v); let b = 1e9; for (let i = 0; i < Math.min(80, v.L.x.length); i++) { const d = hyp(v.L.x[i] - f.x, v.L.y[i] - f.y); if (d < b) { b = d; v.s = i / 2; } } v.vorige = v.s; }
  omleiden(v) { if (this.los) { const o = v.o; if (!o || o.buiten > 1.2 || Math.abs(o.cos) < .6 || o.k) return false; const q = v.pas[v.volgPas] || v.pas.at(-1), zelfde = o.w.i === v.e; if (q && !zelfde && !v.knip && !q.knipklaar && v.s > q.s0 - 4 && q.k.ar.some(a => a.e === o.w.i)) this.let('richting', 6); v.knip = ''; return this.volgLos(v); }
    const o = v.o; if (!o || o.buiten > 1.2 || Math.abs(o.cos) < .6 || o.k || !this.doel || !this.n.mag(o.w, o.ri, v.soort)) return false; const r = this.n.eigen(v.soort, [{ w: o.w.i, s: o.s, ri: o.ri }, ...(this.via?.() || []), this.doel]); if (!r.q || r.m < 12) return false; this.volg(v, r); this.meld.push({ soort: 'route' }); return true; }
  volg(v, r) { const van = Math.max(0, r.be - 14), q = this.maak(v.soort, r.q[0] >> 1, r.q[0] & 1, van, v.vari); for (const s of r.st) this.verder(q, s.j); Object.assign(v, { L: q.L, pas: q.pas, zeb: q.zeb, trm: q.trm, trI: q.trI, volgPas: 0, e: q.e, ri: q.ri, eind: q.eind, d: 0 }); this.vindS(v); this.zetEind(v, r); }
  zetEind(v, r) { if (r.ei !== undefined) { const e = this.n.wegen[r.q.at(-1) >> 1]; this.eindS = Math.max((v.pas.at(-1)?.s1 ?? 0) + 6, v.L.len - (e.L - e.stop[0] - e.stop[1] - r.ei)); } else this.eindS = v.L.len - 6; this.eindS = Math.min(this.eindS, v.L.len - 3); }
  terug() { const v = this.speler, q = v.L.op(v.s - v.S.len / 2); Object.assign(v, { x: q.x, y: q.y, z: q.z, h: q.hoek, v: 0, achter: false, sa: 0, d: 0, naast: 0, naast0: 0, kwijt: 0 }); this.kijkOnder(v); }
  let(reden, pauze = 14, extra = {}) { const p = this.speler; if (p.zeilt && reden === 'richting') return; if (this.t < (p.laat[reden] || -99)) return; p.laat[reden] = this.t + pauze; this.klaar('let', { reden, ...extra }); }
  // Rijgedrag: weghelft, snelheid, richting aangeven, naast de weg.
  rijgedrag(dt) {
    const p = this.speler, o = p.o, q = this.pasNu(p), V = p.v, tel = (n, ja, tot) => { p.tel[n] = ja ? (p.tel[n] || 0) + dt : 0; if (p.tel[n] > tot) { p.tel[n] = 0; return true; } return false; }; if (!o) return;
    if (p.zeilt) return; if (this.n.water) { const vr = !o.k && Math.abs(o.cos) > .8; if (tel('wal', vr && V > .5 && o.rechts < -Math.min(1.6, o.w.w * .1) && !(p.vl?.gap < 16), 3.5)) this.let('wal', 20); if (tel('snel', o.w.lim && V * 3.6 > o.w.lim + .9, 3)) this.let('vaarsnel', 18, { lim: o.w.lim }); if (tel('stil', o.w.n === 'Oudegracht' && Math.abs(V) < .15 && !(q && q.k.ar.length > 2 && q.s0 - p.s < 40) && !(p.vl?.gap < 20), 12)) this.let('stil', 60);
      for (const j of this.v) { if (j === p || j.geteld || this.t < (p.tegenT || 0)) continue; const a = this.pos(j, j.S.len / 2), x = a.x - p.x, y = a.y - p.y; if (Math.cos(a.hoek - p.h) > -.7 || Math.abs(x * Math.cos(p.h) + y * Math.sin(p.h)) > 2 || hyp(x, y) > 14) continue; j.geteld = true; p.tegenT = this.t + 45; if (vr && -x * Math.sin(p.h) + y * Math.cos(p.h) > 0) this.klaar('goed', { reden: 'tegen', wie: 'a' }); } return; } const w = o.w, auto = p.soort !== 'fiets', vrij = !o.k && o.buiten < 0 && Math.abs(o.cos) > .8;
    if (tel('naast', p.naast > (auto ? .9 : 1.5) && V > .8, .9)) this.let('stoep');
    if (tel('spook', vrij && w.e && o.ri === 1 && V > 1 && !(!auto && w.ft), 1.3)) return this.klaar('fout', { reden: 'spook' });
    if (tel('helft', vrij && !w.e && w.t !== 'FP' && w.w > 4.4 && V > 2 && o.rechts < (auto ? -.35 : -.2) && !(p.vl?.gap < 12), 1.6)) this.let('weghelft');
    if (tel('fp', vrij && auto && w.t === 'FP' && V > 1.5, 1.2)) this.let('fietspad');
    if (tel('rb', vrij && !auto && w.t === 'RB' && !w.fi && V > 1.5, 5)) this.let('rijbaan', 40);
    const onzeker = this.n.snelheidOnzeker(w); if (auto && onzeker) p.snelheidOnbeoordeeld = true;
    const lim = w.t === 'FP' || onzeker ? 0 : w.lim; if (tel('snel', auto && vrij && lim && V * 3.6 > lim + 5, 2.6)) this.let('snelheid', 16, { lim });
    if (!this.los && q && q.k.ar.length > 2 && q.ri !== 'rechtdoor' && q.k.t !== 'rotonde' && !q.knipklaar && q.s0 - p.s < 1.5 && p.d < 3) { q.knipklaar = true; if (p.les) p.les.afslag++; const vq = p.pas[p.volgPas - 1]; if (p.knip !== q.ri && !(vq && q.s0 - vq.s1 < 22)) this.let('richting', 6, { ri: q.ri }); } // vlak na een andere bocht is er geen tijd voor
    if (this.les) this.lesgedrag(p, o, q, V, lim, tel);
    if (p.knip && p.knipS !== undefined && p.s > p.knipS + 3) { p.knip = ''; p.knipS = undefined; } if (p.knip && q && q.ri === p.knip && p.s > q.s0) p.knipS = q.s1;
    for (const m of this.p) { const x = m.x - p.x, y = m.y - p.y; if (x * x + y * y > 16 || Math.abs((m.h || 0) - p.z) > 2) continue; const l = x * Math.cos(p.h) + y * Math.sin(p.h), d = -x * Math.sin(p.h) + y * Math.cos(p.h); if (Math.abs(l) < p.S.len / 2 + .2 && Math.abs(d) < p.S.br / 2 + .2 && Math.abs(V) > .6) { m.weg = true; if (m.z) m.z.wie.splice(m.z.wie.indexOf(m), 1); return this.klaar('fout', { reden: 'voetganger' }); } }
  }
  maak(soort, e, ri, s0 = 0, vari = '') { const w = this.n.wegen[e], v = { id: ++this.nr, soort, vari, S: VARI[vari] || SOORT[soort], s: 0, v: 0, acc: 0, wacht: 0, remt: false, pas: [], zeb: [], trm: [], trI: 0, L: new Lijn(), e, ri, laatst: null, volgPas: 0 }; this.weg(v, e, ri, s0); v.v = this.grens(v) * .92; return v; }
  weg(v, e, ri, van = 0) { // weg achter het pad plakken
    const n = this.n, w = n.wegen[e], l = n.lijn(e, ri, v.soort), t0 = v.L.x.length; let q = l; if (van > 0) { let c = 0, i = 1; for (; i < l.length - 1; i++) { const d = hyp(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (c + d > van) break; c += d; } q = l.slice(i); if (q.length < 2) q = l.slice(-2); }
    const a = v.L.x.length ? v.L.len : 0, b = v.L.voeg(q, Math.min(v.S.vmax, v.soort === 'fiets' ? v.S.vmax : w.vm)); v.L.buig(t0 - 4); v.e = e; v.ri = ri; v.eind = b; (v.st ??= []).push([a, b, van, w.bn ? w : null]);
    const vol = Math.max(1, w.L - w.stop[0] - w.stop[1]); if (w.t !== 'FP') for (const z of w.zebra) { const d = ri ? w.L - w.stop[1] - z.s : z.s - w.stop[0], s = b - (vol - d) * ((b - a) / Math.max(1, vol - van)); if (s > a + 1) v.zeb.push({ z, s }); } this.spoorCheck(v); }
  verder(v, j) { // volgende kruising
    const n = this.n, w = n.wegen[v.e], k = n.knopen[v.ri ? w.a : w.b], i = k.ar.findIndex(a => a.e === v.e && a.s === (v.ri ? 0 : 1)); if (j === undefined && v.live && this.live) { j = this.live.keuze(v); if (j === -1) return null; } if (j === undefined) { const c = n.keuzes(k, i, v.soort).filter(j => k.ar[j].e !== v.e || k.ar.length === 1); if (!c.length) return false; const g = c.map(j => { const o = n.wegen[k.ar[j].e], re = n.richting(k, i, j) === 'rechtdoor'; return v.soort === 'fiets' ? (re ? 2 : 1) * (o.t === 'FP' ? 1.6 : 1) : n.water ? (re ? 2 : 1) : n.stroom(o) ** .85 * (re ? 2 : 1) * (v.S.len > 9 && o.f > 5 ? .02 : 1); }); let r = this.R() * g.reduce((a, b) => a + b, 0), m = 0; while (m < g.length - 1 && (r -= g[m]) > 0) m++; j = c[m]; }
    const vb = n.vb(k, i, j, v.soort), s0 = v.L.len, t0 = v.L.x.length; v.L.voeg(vb.pts, n.water ? Math.min(v.S.vmax, w.vm, k.ar.length > 1 ? 9 : .9) : Math.min(v.S.vmax, v.soort !== 'fiets' && vb.ri === 'rechtdoor' && n.snel(k, i, j) ? Math.min(w.vm, n.wegen[k.ar[j].e].vm) : k.t === 'gelijk' && k.ar.length > 2 ? (v.soort === 'fiets' ? (v.vari ? 5 : 4.2) : 5.6) : 9)); v.pas.push({ k, i, j, s0, s1: v.L.len, vb, ri: vb.ri }); v.L.buig(t0 - 4); this.weg(v, k.ar[j].e, n.uit(k.ar[j])); return true; }
  zetSpeler(soort, route, vari = '') { const st = route.st, w0 = this.n.wegen[route.q[0] >> 1], l = this.n.lijn(w0.i, route.q[0] & 1, soort), len = w0.L - w0.stop[0] - w0.stop[1], v = this.maak(soort, w0.i, route.q[0] & 1, route.be === undefined ? Math.max(0, len - 75) : Math.min(route.be, Math.max(0, len - 8)), vari); for (const s of st) this.verder(v, s.j); v.speler = true; v.gas = true; this.zetEind(v, route); { const e = this.n.wegen[route.q.at(-1) >> 1], ri = route.q.at(-1) & 1, d = Math.max(0, this.eindS - (v.pas.at(-1)?.s1 ?? 0)); this.doel = { w: e.i, s: ri ? e.L - e.stop[1] - d : e.stop[0] + d }; } v.s = 2; this.speler = v; this.v.push(v); const q = v.L.op(2); this.mid = [q.x, q.y]; this.uitslagen = []; this.vol(); return v; }
  pasNu(v) { while (v.volgPas < v.pas.length && v.s - v.S.len > v.pas[v.volgPas].s1) v.volgPas++; return v.pas[v.volgPas]; }
  grens(v) { const i0 = Math.floor(v.s * 2), l = v.L.lim; let g = l[Math.min(i0, l.length - 1)] ?? 5; for (let d = 2, st = v.v > 11 ? 5 : 2, e = v.v > 11 ? 260 : 80; d < e; d += st) { const m = l[i0 + d]; if (m === undefined) break; g = Math.min(g, Math.sqrt(m * m + 1.5 * d)); } return Math.min(g * (v.speler || g < 15 ? 1 : .9 + (v.id % 7) * .02), v.S.vmax * (v.speler || v.S.vmax > 21 ? 1 : .88 + (v.id % 7) * .03)); }
  tijd(v, naar) { const d = naar - v.s; if (d <= 0) return 0; const l = v.L.lim, g = Math.max(this.n.water ? .7 : 1.5, Math.min(v.gr ?? this.grens(v), l[Math.min(l.length - 1, Math.floor(naar * 2))] ?? 9)), a = v.S.a; if (v.v >= g) return d / ((v.v + g) / 2); const da = (g * g - v.v * v.v) / (2 * a); return d < da ? (-v.v + Math.sqrt(v.v * v.v + 2 * a * d)) / a : (g - v.v) / a + (d - da) / g; }
  rood(v, p) { return p.k.t === 'licht' && this.n.licht(p.k, p.i, this.t) !== 'g'; }
  // Alle voertuigen die over hetzelfde kruispunt gaan en jouw pad raken.
  raakt(v, p) { const u = []; if (v.bu < -1.7) return u; for (const j of this.v) { if (j === v || j.bu < -1.7) continue; const q = this.pasNu(j); if (!q || q.k !== p.k || q.s0 - j.s > 60) continue; const z = this.n.zone(p.vb, v.soort, q.vb, j.soort); if (!z) continue; u.push({ j, q, z: { a: [z.a[0] + p.s0, z.a[1] + p.s0], b: [z.b[0] + q.s0, z.b[1] + q.s0] }, r: this.n.regel(p.k, p, q, v.soort, j.soort) }); } return u; }
  blokkades(v) {
    const p = this.pasNu(v), uit = []; if (v.spook || !p || p.s0 - v.s > Math.max(38, v.v * v.v / 4)) return uit;
    for (const o of this.raakt(v, p)) { const { j, q, z, r } = o; if (j.spook) continue; if (v.s >= z.a[0] || j.s - j.S.len > z.b[1]) continue; const erin = j.s > z.b[0] && j.s > q.s0;
      if (!erin && this.rood(j, q) && j.s < q.s0 - .1 && !j.speler) continue;
      if (!erin && this.v.some(k => k !== j && k !== v && k.v < .3 && k.s <= (this.pasNu(k)?.s0 ?? -1) + 1 && this.pasNu(k)?.k === q.k && this.pasNu(k).i === q.i && k.pas[k.volgPas].s0 - k.s < q.s0 - j.s)) continue;
      if (v.s > p.s0 + .6 && j.s <= q.s0 && j.v < .3 && !j.speler) continue;
      if (erin && v.wacht > 3 && j.v < .05 && j.wacht < v.wacht && !j.speler && j.s < q.s0 + 3) continue;
      if (erin) { uit.push(o); continue; }
      const tj = this.tijd(j, z.b[0]), ti = this.tijd(v, z.a[0]), ik = this.tijd(v, z.a[1] + v.S.len); if (r.wie === 'b') continue;
      if (j.speler && r.wie === 'a' && q.i === p.i && v.s < z.a[0] && j.s < z.b[1] && j.s - q.s0 > v.s - p.s0 - 9 && j.v > .4) { uit.push(o); continue; } /* niet afsnijden: eerst de speler naast je voor laten gaan */ if (r.wie === null && (ti < tj - .1 || (Math.abs(ti - tj) <= .1 && v.id < j.id))) continue; if (tj > ik + (j.speler ? 1.8 : 1.1)) continue; if (this.tijd(j, z.b[1] + j.S.len) + .6 < ti) continue;
      if (v.wacht > 4 && j.v < .2 && !(j.speler && j.wacht < 5) && (j.speler || j.wacht < v.wacht || (j.wacht === v.wacht && j.id > v.id))) continue; uit.push(o); }
    return uit;
  }
  // Extra beoordeling in de rijles: volgafstand, doorrijden op de autoweg en op snelheid invoegen.
  lesgedrag(p, o, q, V, lim, tel) {
    if (tel('volg', V > 8 && p.vl && p.vl.vj > 3 && p.vl.gap < V * .9, 3.5)) this.let('volg', 20);
    const w = o.w, bocht = (p.L.lim[Math.floor(p.s * 2)] ?? 99) < 15, licht = p.pas.some(x => x.k.t === 'licht' && x.s0 > p.s - 90 && x.s0 - p.s < 220);
    if (tel('langzaam', w.t === 'HR' && w.sn >= 70 && w.L > 250 && !bocht && !licht && this.eindS - p.s > 250 && !(p.vl && p.vl.gap < 60) && V * 3.6 < w.lim * .62, 9)) this.let('langzaam', 25, { lim: w.lim });
    if (q && !q.voeg && p.s > q.s1 - .5) { q.voeg = true; if (this.n.voegtIn(q.k, q.i) && this.n.wegen[q.k.ar[q.i].e].L > 120 && !licht && !(p.vl && p.vl.gap < 30)) { const v = this.n.wegen[q.k.ar[q.j].e]; if (V * 3.6 > (v.sn || 70) * .62) this.klaar('goed', { reden: 'invoegen', wie: 'a' }); else if (V * 3.6 < (v.sn || 70) * .5) this.let('invoeg', 10); } } }
  // Kruisend verkeer telt alleen bij een gedeeld kruispunt; anders is het een viaduct of tunnel.
  samen(a, b) { const f = v => { const i = v.volgPas; return [v.pas[i - 1]?.k, v.pas[i]?.k]; }, A = f(a), B = f(b); return A.some(k => k && B.includes(k)) || A[1] === undefined || B[1] === undefined; }
  voorligger(v) { let best = Infinity, vj = 0; const X = v.L.x, Y = v.L.y, i0 = Math.floor(v.s * 2) + 1, n = X.length, nu = this.pos(v), Z = Math.max(36, v.v * 3.4 + 6), Zi = Math.max(60, (Z - 6) * 2), P = this.pasNu(v);
    for (const j of this.v) { if (j === v || (v.spook && !j.speler)) continue; const J = j.nu ??= this.pos(j); if (j.spook && Math.cos(J.hoek - nu.hoek) < .5) continue; if (Math.abs(J.x - nu.x) > Z + j.S.len || Math.abs(J.y - nu.y) > Z + j.S.len) continue; const dw = Math.cos(J.hoek - nu.hoek), voor = (J.x - nu.x) * Math.cos(nu.hoek) + (J.y - nu.y) * Math.sin(nu.hoek); if (dw > .8 && (voor < -.05 || (voor < .05 && v.id < j.id))) continue; if (dw < -.8 && v.wacht > 2) continue; if (Math.abs(dw) < .8 && !this.samen(v, j)) continue; const w = (v.S.br + j.S.br) / 2 + (j.soort==='geledebus'?.35:0) + (dw < -.8 ? -.2 : v.vrij ? .45 : j.speler && j.soort === 'fiets' && v.soort !== 'fiets' ? .8 : .15); // een fietser haal je alleen in met genoeg ruimte

      for (const deel of j.S.len > 9 ? Array.from({ length: Math.ceil(j.S.len / (j.soort==='geledebus'?2:4)) + 1 }, (_, i) => j.S.len * i / Math.ceil(j.S.len / (j.soort==='geledebus'?2:4))) : [j.S.len, j.S.len / 2, 0]) { const q = this.pos(j, deel); if (v.bu || v.uit) { const o = (v.bu || 0) + (v.uit || 0); q.x -= Math.sin(nu.hoek) * o; q.y += Math.cos(nu.hoek) * o; } if (hyp(q.x - nu.x, q.y - nu.y) > Z || Math.abs(q.z - nu.z) > 5.5) continue;
        for (let i = i0; i < Math.min(n, i0 + Zi); i++) { const dx = X[i] - q.x, dy = Y[i] - q.y; if (dx * dx + dy * dy < w * w && Math.abs(v.L.z[i] - q.z) < 2.2) { const gelijk = Math.cos(q.hoek - v.L.op(i / 2).hoek) > .4, gap = i / 2 - v.s - (gelijk ? 0 : 1.2); if (!gelijk && v.wacht > (v.s > (P?.s0 ?? 1e9) || !P ? 3 : 6) && (j.wacht < v.wacht || (j.wacht === v.wacht && j.id > v.id)) && gap > .3) break; if ((gelijk || gap < 7) && gap < best) { best = gap; vj = gelijk ? j.v : 0; } break; } } } }
    for (const m of this.p) { if (m.st !== 'steekt') continue; if (Math.abs(m.x - nu.x) > 24 || Math.abs(m.y - nu.y) > 24) continue; const w = v.S.br / 2 + .75; for (let i = i0; i < Math.min(n, i0 + 40); i++) { const dx = X[i] - m.x, dy = Y[i] - m.y; if (dx * dx + dy * dy < w * w && Math.abs(v.L.z[i] - m.h) < 2.2) { const g = i / 2 - v.s - .9; if (g < best) { best = g; vj = 0; } break; } } }
    for (const m of this.speler?.zeilt && v !== this.speler ? [...this.z, this.speler] : this.z) { if (Math.abs(m.x - nu.x) > 40 || Math.abs(m.y - nu.y) > 40) continue; const w = v.S.br / 2 + 1.5, C = Math.cos(m.h), D = Math.sin(m.h), T = Math.min(5, hyp(m.x - nu.x, m.y - nu.y) / 3); for (const e of [-2.6, 0, 2.6, 2.6 + m.v * T]) { const x = m.x + C * e, y = m.y + D * e; for (let i = i0; i < Math.min(n, i0 + Zi); i++) { const dx = X[i] - x, dy = Y[i] - y; if (dx * dx + dy * dy < w * w) { const gelijk = Math.cos(m.h - v.L.op(i / 2).hoek) > .6, g = i / 2 - v.s - 1; if (g > -2 && g < best && !(v.wacht > 12 && !gelijk)) { best = g; vj = gelijk ? m.v : 0; } break; } } } }
    return { gap: best, vj }; }
  // Noodrem: ander verkeer remt voor de speler als die een botsing zelf niet meer kan of wil voorkomen, ook als de speler fout zit.
  // Vooruitkijken in stappen van 0,15 s: raken we elkaar als ik doorrijd, en scheelt remmen?
  noodrem(v) { const p = this.speler || this.explorateur; if (!p || v === p) return false; const P = p.nu ??= this.pos(p), A = v.nu ??= this.pos(v), d = hyp(P.x - A.x, P.y - A.y), V = Math.abs(p.v); if (d > 8 + (V + v.v) * 2.4 + v.S.len + p.S.len || Math.abs(P.z - A.z) > 2.5 || (v.v < .05 && V < .3) || !this.samen(p, v) && !p.vrij) return false;
    const wa = this.n.water, T = wa ? 6 : 2.4, dt = wa ? .3 : .15, sp = p.v, straal = v.S.br / 2 + p.S.br / 2 + (wa ? .5 : .2), draai = p.vrij ? Math.max(-1, Math.min(1, (p.sa || 0))) * Math.min(p.soort === 'fiets' ? .5 : .235, (p.soort === 'fiets' ? 3.4 : 6) / Math.max(1, V * V)) * sp : 0;
    const plek = (t) => { if (p.vrij) { const h = p.h + (wa ? 0 : draai * Math.min(t, .8)); return { x: p.x + Math.cos(p.h + (h - p.h) / 2) * sp * t, y: p.y + Math.sin(p.h + (h - p.h) / 2) * sp * t, h }; } const q = p.L.op(p.s + sp * t - p.S.len / 2); return { x: q.x, y: q.y, h: q.hoek }; };
    // raken de voertuigen elkaar als dit voertuig op plek s is en de speler op q? Geeft waar op mijn lengte (0 = voorkant, 1 = achterkant), of -1
    const raak = (s, q) => { const l = v.S.len, m = p.S.len / 2, C = Math.cos(q.h), D = Math.sin(q.h); for (let i = 0, n = Math.max(2, Math.ceil(l / 1.8)); i <= n; i++) { const a = v.L.op(s - l * i / n); if (v.bu) { a.x += Math.sin(a.hoek) * v.bu; a.y -= Math.cos(a.hoek) * v.bu; } const x = a.x - q.x, y = a.y - q.y, u = x * C + y * D, w = -x * D + y * C, du = Math.max(0, Math.abs(u) - m); if (du * du + w * w < straal * straal) return i / n; } return -1; };
    const b = v.S.b * .9, a = v.vl?.gap < 6 ? 0 : v.S.a, top = Math.max(v.v, v.gr ?? v.v), eerst = weg => { for (let t = 0; t <= T; t += dt) { const w = raak(v.s + weg(t), plek(t)); if (w >= 0) return [t, w]; } return [Infinity, -1]; };
    const [t0, w0] = eerst(t => { const ta = a ? Math.min(t, Math.max(0, top - v.v) / a) : 0; return v.v * t + a * ta * (t - ta / 2); }); if (t0 === Infinity) return false; // doorrijden gaat goed
    if (t0 < .01) return w0 < .5 && (P.x - A.x) * Math.cos(A.hoek) + (P.y - A.y) * Math.sin(A.hoek) > -.5;
    const [t1] = eerst(t => { const tr = Math.min(t, v.v / b); return v.v * tr - b * tr * tr / 2; }); if (t1 <= t0 && w0 > .25) return false; // remmen helpt niet
    return V * t0 < V * V / (2 * p.S.b * .75) + V * .25 + 1.5 || (p.vrij && t0 < 1.3); } // anders kan de speler nog zelf stoppen
  // Is deze voetganger al voorbij de baan van dit voertuig?
  voorbij(m, v) { const q = v.L.op((v.zeb.find(q => q.z === m.z) || { s: 0 }).s), [a, b] = m.doel, L = hyp(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return (m.x - q.x) * ux + (m.y - q.y) * uy > v.S.br / 2 + .9; }
  // Ligt een zebrapad niet op de rijlijn van de speler (vlak naast een kruispunt), kijk dan naar de echte plek: niet vlak voor de auto oversteken.
  spelerKomt(m) { const p = this.speler; if (!p || p.zeb.some(q => q.z === m.z) || Math.abs(p.v) < .6 || Math.abs((m.h || 0) - (p.z ?? p.L.op(p.s).z)) > 2.5) return false; const P = this.pos(p), a = m.doel[0], b = m.doel[1], x = (a[0] + b[0]) / 2 - P.x, y = (a[1] + b[1]) / 2 - P.y, l = x * Math.cos(P.hoek) + y * Math.sin(P.hoek), d = Math.abs(-x * Math.sin(P.hoek) + y * Math.cos(P.hoek)); return l > -3 && l < Math.abs(p.v) * 4 + 4 && d < hyp(b[0] - a[0], b[1] - a[1]) / 2 + 2 + l * .3; }
  zebraVol(z, v) { return z.wie.some(m => m.st === 'steekt' ? !this.voorbij(m, v) : m.st === 'wacht'); }
  stap(dt) {
    this.t += dt; const n = this.n; this.live?.stap(this);
    this.straks = this.straks.filter(x => { if (x.op > this.t) return true; if (this.v.some(j => { const a = j.L.op(j.s), b = x.v.L.op(x.v.s); return hyp(a.x - b.x, a.y - b.y) < 7; })) return this.t - x.op < 2; this.v.push(x.v); return false; });
    for (const v of this.v) { v.nu = this.pos(v); const kp = this.pasNu(v); if (!v.speler && v.soort!=='geledebus' && !v.spook && kp && v.s > kp.s0 - 1 && v.wacht > (n.water ? 35 : 11) && !this.rood(v, kp)) v.spook = kp; else if (v.spook && kp !== v.spook) v.spook = null; // knoop op het kruispunt lost zichzelf op
      v.gr = this.grens(v); if (!v.speler) while (v.L.len - v.s < 60 && !v.dood) { const q = this.verder(v); if (q === null) break; if (!q) v.dood = true; } }
    for (const v of this.v) { if (v.vrij) { v.vl = this.voorligger(v); continue; } const { S } = v, g = v.gr, vl = v.speler && v.gas ? this.voorligger(v) : this.voorligger(v); v.vl = vl; let acc = v.v > g ? -Math.min(S.b, (v.v - g) * 2.5) : S.a * (1 - (v.v / g) ** 4);
      if (vl.gap < 30 || vl.gap < v.v * 3.4) { const d = (v.soort === 'fiets' ? .8 : 1.5) + Math.max(0, v.v * (v.v > 15 ? 1.1 : .7) + v.v * (v.v - vl.vj) / (2 * Math.sqrt(S.a * S.b))); if (!v.speler || vl.vj > 0 || vl.gap > 0) if (!v.speler || vl.vj > .01) acc = Math.min(acc, S.a * (1 - (v.v / g) ** 4 - (d / Math.max(.1, vl.gap)) ** 2)); else if (vl.gap < 1.2) acc = Math.min(acc, -v.v * 4); }
      if (v.speler) { if (!v.gas) acc = v.v > 0 ? Math.min(acc, -S.b * 1.15) : 0; }
      else { const p = this.pasNu(v), stop = punt => { const gap = punt - v.s; if (gap < .25) acc = Math.min(acc, -6); else if (v.v * v.v / (2 * gap) > (n.water ? S.b * .7 : .9) || gap < (n.water ? .8 : 2.5)) acc = Math.min(acc, -v.v * v.v / (2 * gap) * 1.08); else acc = Math.min(acc, .4); };
        v.blok = this.blokkades(v); for (const b of v.blok) stop(v.s <= p.s0 ? Math.min(p.s0, b.z.a[0]) - .2 : b.z.a[0] - .3);
        if (p && v.s < p.s0 && p.s0 - v.s < Math.max(40, v.v * v.v / 3.2) && this.rood(v, p) && !(n.licht(p.k, p.i, this.t) === 'o' && v.v * v.v / (2 * (p.s0 - v.s + .01)) > 3)) stop(p.s0 - .3);
        for (const g of v.trm) { const d = g.s - 2.2 - v.s; if (d < -.3 || d > 45) continue; if (v.v * v.v / (2 * Math.max(.05, d)) < 5 && this.tramBij(g) !== null) stop(g.s - 2.3); }
        if (this.trams.length) { const t = this.tramVoor(v); if (t) stop(v.s + t.d - 2 + t.v * t.v / 6); }
        for (const z of v.zeb) { const d = z.s - 2.3 - v.s; if (d < -.3 || d > 30) continue; if (v.v * v.v / (2 * Math.max(.05, d)) < 5 && this.zebraVol(z.z, v)) stop(z.s - 2.4); } }
      if (!v.speler && this.noodrem(v)) { acc = Math.min(acc, -S.b * 1.15); v.nood = this.t; }
      v.acc = Math.max(-7, acc); }
    for (const v of this.v) { if (v.vrij) { v.vorige = v.s; this.rijd(v, dt); v.nu = null; continue; } v.vorige = v.s; const nv = Math.max(0, v.v + v.acc * dt); v.s += (v.v + nv) / 2 * dt; v.v = nv; v.remt = v.acc < -.6 || nv < .1; v.wacht = nv < .2 || (v.wacht && nv < 1.2) ? v.wacht + dt : 0; v.nu = null; }
    for (const v of this.v) if (!v.vrij && !v.speler) this.stroken(v, dt); this.zv?.stap(dt); this.tramStap(dt); this.wijkUit(dt); for (const m of this.p) this.loop(m, dt);
    if (this.speler) { const q = this.pos(this.speler); this.mid = [q.x, q.y]; this.beoordeel(dt); this.regie(); }
    this.v = this.v.filter(v => v.speler || !v.weg && (v.s < v.L.len - 1 && v.wacht < 90 && this.af(v.L.op(v.s)) < 185 * this.wijd())); for (const m of this.p) if (this.af(m) > 125) { m.weg = true; m.z?.wie.splice(m.z.wie.indexOf(m), 1); } this.p = this.p.filter(m => !m.weg); if (this.t > this.volgend) { this.volgend = this.t + .3; for (let i = 0; i < 4; i++) this.vul(); }
  }
  zetDruk(f) { this.druk = { auto: Math.round(11 * f), fiets: Math.round(16 * f), voet: Math.round(26 * (f > 1 ? 1.4 : f)) }; this.kans = f < .7 ? .45 : 1; }
  // Hoeveel verkeer hoort hier op dit tijdstip? Aantal voertuigen = voertuigen per uur x lengte / snelheid, per weg opgeteld.
  telBuurt() { const n = this.n, tf = this.tf, wd = this.wijd(), E = n.bij(...this.mid, 165 * wd), ga = [], gf = []; let ta = 0, tb = 0, som = 0, fl = 0, sch = 0; const stuk = new Map();
    for (const e of E) { const w = n.wegen[e], S = tf.school * n.bijSchool(w); sch = Math.max(sch, S); let a = 0, b = 0, L = w.L; if (L > 60) { let s0 = 1e9, s1 = 0; for (let s = 5; s < w.L; s += 15) { const q = n.punt(w, s); if (hyp(q.x - this.mid[0], q.y - this.mid[1]) < 175 * wd) { s0 = Math.min(s0, s); s1 = s; } } L = Math.max(0, s1 - s0); stuk.set(e, [s0, s1]); } if (!L) { ga.push(ta); gf.push(tb); continue; }
      if (w.au && w.t !== 'NRB') { a = Math.min(1700, n.stroom(w) * tf.auto * (1 + S * 1.2)) * L / 3600 / w.vm * (w.e ? 1 : 2) + (w.f > 5 ? L * .0011 * Math.min(1, tf.auto / .05) : 0); som += a; } if (w.fi) { b = L * (w.t === 'FP' ? 2 : 1) * (1 + S * 3); fl += L; } ga.push(ta += a); gf.push(tb += b); }
    return { x: this.mid[0], y: this.mid[1], E, stuk, ga, gf, ta, tf: tb, school: sch, auto: Math.max(tf.auto > .02 ? 5 : 1, Math.min(26, som * 1.1)), fiets: Math.min(1.7, tf.fiets * (.35 + .65 * Math.min(1, fl / 1500)) * (1 + sch * .7)) }; }
  // Snelwegen: een deel van de auto's rijdt links van de rechterstrook. Bij te weinig stroken schuiven ze terug als er plek is.
  kiesBaan(v, w) { if (!w.bn || v.S.len > 9 || v.soort === 'fiets') return; const n = Math.max(...w.bn.filter((_, i) => i % 2 === 0)), r = this.R(); v.baan = n > 3 && r < .12 ? 2 : n > 1 && r < .42 ? 1 : 0; }
  stroken(v, dt) { if (!v.baan && !v.bu) return; let k = v.baan || 0; while (v.st.length > 1 && v.st[0][1] < v.s - 30) v.st.shift();
    for (const [a, b, van, w] of v.st) { if (b < v.s - 4 || a > v.s + 45) continue; if (!w) { k = 0; break; } for (const s of [Math.max(a, v.s), Math.min(b, v.s + 45)]) k = Math.min(k, this.n.strook(w, w.stop[0] + van + s - a)[0] - 1); }
    const doel = -3.4 * Math.max(0, k), d = doel - (v.bu || 0); if (Math.abs(d) < .02) { v.bu = doel; return; }
    const A = v.nu ??= this.pos(v), C = Math.cos(A.hoek), D = Math.sin(A.hoek), kant = Math.sign(d); if (Math.abs(d) > .5) for (const j of this.v) { if (j === v) continue; const J = j.nu ??= this.pos(j), x = J.x - A.x, y = J.y - A.y, l = x * C + y * D, u = (x * D - y * C) * kant; if (l > -9 - Math.max(0, j.v - v.v) * 2 && l < j.S.len + 5 && u > 1 && u < 4.6 && Math.abs(J.z - A.z) < 3) return; }
    v.bu = (v.bu || 0) + kant * Math.min(Math.abs(d), dt * Math.min(1, v.v / 8)); }
  wijd() { const v = this.speler?.v || 0; return 1 + Math.max(0, Math.min(1, (v - 13) / 12)) * .55; } // bij hoge snelheid verder vooruit verkeer neerzetten
  af(q) { return hyp(q.x - this.mid[0], q.y - this.mid[1]); }
  vol() { for (let i = 0; i < 90; i++) this.vul(true); if (this.zv && this.n.veld) for (let i = 0; i < 60; i++) this.zv.vul(true); }
  fietsVari() { const r = this.R(); return r < .32 ? 'ebike' : r < .44 ? 'fatbike' : ''; }
  vulWater(begin) { if (this.leeg) return; const R = this.R, E = this.n.bij(...this.mid, 230); if (!E.length) return; const nk = this.v.filter(v => v.soort === 'kano').length, nb = this.v.length - nk, f = this.druk.auto / 11;
    for (const k of [0, 1]) { if (k ? nk >= 4 * f : nb >= 7 * f) continue; const w = this.n.wegen[E[Math.floor(R() * E.length)]], ri = R() < .5 ? 0 : 1, soort = k ? 'kano' : w.gr && R() < .25 ? 'vracht' : R() < .25 ? 'rondvaart' : 'sloep', vol = w.L - w.stop[0] - w.stop[1]; if (vol < 16 || !this.n.mag(w, ri, soort)) continue; const v = this.maak(soort, w.i, ri, R() * (vol - 12)), q = v.L.op(0), af = this.af(q); if (af > 178 || af < (begin ? 32 : 95)) continue;
      if (this.v.some(j => { const a = j.L.op(j.s); return hyp(a.x - q.x, a.y - q.y) < 12 + v.S.len + j.S.len; })) continue; this.v.push(v); } }
  zetTijd(dag, uur) { this.tijdv = { dag, uur }; this.tf = tijdDrukte(dag, uur); this.buurt = null; }
  // Reserveer hooguit één stadsbus binnen het al berekende aantal auto's.
  // Alleen bij gewoon gesimuleerd OV en op voldoende lange hoofdwegen.
  geledeNeer(begin,B,wd) {
    if(!this.geledeBussen||this.live||!this.tf.bus||this.v.some(v=>v.soort==='geledebus'||v.soort==='lijnbus'))return false;
    if(!begin&&this.t<(this.busProbe??0))return false;
    this.busProbe=this.t+6;
    const n=this.n,L=GELEED.lengte,minAf=(begin?35:85)*wd+L,maxAf=175*wd;
    const C=B.E.map(i=>n.wegen[i]).filter(w=>busHoofdweg(w)&&w.L-w.stop[0]-w.stop[1]>40);
    for(const w of C){const vol=w.L-w.stop[0]-w.stop[1];for(const ri of [0,1]){
      if(!n.mag(w,ri,'geledebus'))continue;const k=n.knopen[ri?w.a:w.b],i=k.ar.findIndex(a=>a.e===w.i&&a.s===(ri?0:1));if(!n.keuzes(k,i,'geledebus').length)continue;
      for(const front of [L+4,vol*.45,vol*.7,vol-5]){if(front<L+1||front>vol-3)continue;
        const q=n.punt(w,ri?w.L-w.stop[1]-front:w.stop[0]+front),af=this.af(q);if(af<minAf||af>maxAf)continue;
        if(this.v.some(o=>hyp(this.pos(o).x-q.x,this.pos(o).y-q.y)<L+o.S.len+6))continue;
        const v=this.maak('geledebus',w.i,ri,front-L);v.s=L+.5;if(v.L.len<v.s+2||this.v.some(o=>this.botst(v,o)))continue;
        let ok=true;for(let at=L;at<=v.L.len;at+=.5){if(!n.busPast(v.L,at)){ok=false;break;}}if(!ok)continue;
        this.v.push(v);return true;
      }
    }}return false;
  }
  vul(begin) { if (this.n.water) return this.vulWater(begin); // houdt straten gevuld, op afstand van de speler
    const R = this.R, n = this.n, tf = this.tf, f0 = this.druk.auto / 11, wd = this.wijd(); if (!(this.buurt && hyp(this.buurt.x - this.mid[0], this.buurt.y - this.mid[1]) < 40)) this.buurt = this.telBuurt(); const B = this.buurt, E = B.E; if (!E.length) return;
    const na = this.v.filter(v => v.soort !== 'fiets').length, nf = this.v.length - na, kies = (l, tot) => { let r = R() * tot, a = 0, b = l.length - 1; while (a < b) { const m = a + b >> 1; if (l[m] < r) a = m + 1; else b = m; } return n.wegen[E[a]]; };
    for (const f of [0, 1]) { if (f ? nf >= this.druk.fiets * B.fiets : na >= B.auto * f0) continue; if(!f&&this.geledeNeer(begin,B,wd))continue; const w = f ? kies(B.gf, B.tf) : kies(B.ga, B.ta), ri = w.e && !f || R() < .5 ? 0 : 1; let soort = 'fiets';
      if (!f) { const r = R(), vr = (w.qv ? w.qv / 100 : w.f < 4 ? .08 : w.f < 6 ? .05 : .015) * tf.vracht, lb = !this.live?.bruikbaar && w.f < 6 && w.f > 2 && w.w > 5.5 ? .045 * tf.bus : 0; soort = r < vr ? (w.f < 6 ? 'truck' : 'bus') : r < vr + lb ? 'lijnbus' : r < vr + lb + .13 ? 'bus' : 'auto'; }
      if (w.t === 'NRB' || w.L - w.stop[0] - w.stop[1] < 16 || !n.mag(w, ri, soort)) continue;
      const vol = w.L - w.stop[0] - w.stop[1], ln = SOORT[soort].len, st = B.stuk.get(w.i), [a0, a1] = st ? (ri ? [w.L - st[1], w.L - st[0]] : st) : [0, vol], d = Math.max(0, Math.min(vol - (ln > 9 ? ln + 8 : 12), a0 + R() * (a1 - a0) - (ln > 9 ? ln : 0))); if (ln > 9 && vol < ln + 10) continue;
      { const kop = d + (ln > 9 ? ln : 0), q = n.punt(w, ri ? w.L - w.stop[1] - kop : w.stop[0] + kop), af = this.af(q); if (af > 178 * wd || af < (begin ? 24 : 81 * wd) + ln) continue; } // eerst goedkoop kijken
      const v = this.maak(soort, w.i, ri, d, f ? this.fietsVari() : ''); if (ln > 9) v.s = ln + .5; if (!f) { this.kiesBaan(v, w); if (v.baan) { v.bu = -3.4 * Math.min(v.baan, n.strook(w, w.stop[0] + d)[0] - 1); if (!v.bu) v.bu = 0; } } const q = v.L.op(v.s), af = this.af(q); if (af > 175 * wd || af < (begin ? 28 : 85 * wd) + v.S.len) continue; if (this.v.some(j => { const a = j.L.op(j.s); return Math.abs((j.bu || 0) - (v.bu || 0)) < 2 && hyp(a.x - q.x, a.y - q.y) < 6 + Math.max(4, v.S.len, j.S.len) + (w.f < 4 ? 6 : 0); })) continue; this.v.push(v); }
    if (this.p.length < this.druk.voet * Math.min(1.5, .06 + .94 * tf.fiets) * (1 + B.school * .8)) { const w = this.n.wegen[E[Math.floor(R() * E.length)]], sd = R() < .5 ? 0 : 1; if (w.s[sd] && w.t !== 'NRB' && w.L > 24) { const m = { id: ++this.nr, w, sd, s: w.stop[0] + R() * (w.L - w.stop[0] - w.stop[1]), ri: R() < .5 ? 1 : -1, v: 1.15 + R() * .45, st: 'loopt', x: 0, y: 0, hoek: 0, stap: R() * 6 }; this.plek(m); if (this.af(m) < 115 && this.af(m) > (begin ? 6 : 55)) { this.p.push(m); if (R() < .3) { const g = { ...m, id: ++this.nr, s: m.s + .1, naast: .75, stap: R() * 6 }; this.plek(g); this.p.push(g); } } } }
  }
  /* ---------- voetgangers ---------- */
  plek(m) { const q = this.n.punt(m.w, m.s), o = (m.w.s[m.sd] + (m.naast || 0)) * (m.sd ? -1 : 1); m.h = q.z; m.x = q.x - q.ty * o; m.y = q.y + q.tx * o; m.hoek = Math.atan2(q.ty * m.ri, q.tx * m.ri); }
  loop(m, dt) {
    m.loopt = true; if ((m.st === 'loopt' || m.st === 'terug' || m.st === 'naar') && this.wijk(m, dt)) { m.loopt = false; return; }
    if (m.st === 'loopt') { const s = m.s, w = m.w; m.s += m.ri * m.v * dt; this.plek(m); for (const z of w.zebra) if ((s - z.s) * (m.s - z.s) <= 0 && m.kwam !== z) { m.kwam = z; if (this.R() < .65) { m.st = 'naar'; m.z = z; z.wie.push(m); const h = w.w / 2, k = m.sd ? -1 : 1, e = (m.naast || 0) * .8 - .3; m.doel = [[z.x - z.ty * k * (h + .35) + z.tx * e, z.y + z.tx * k * (h + .35) + z.ty * e], [z.x + z.ty * k * (h + .35) + z.tx * e, z.y - z.tx * k * (h + .35) + z.ty * e]]; return; } }
      const a = m.ri < 0 ? w.stop[0] : w.L - w.stop[1]; if (m.ri < 0 ? m.s < a : m.s > a) this.hoekOm(m); return; }
    if (m.st === 'wacht') { m.loopt = false; m.tw += dt; const vrij = !this.v.some(v => { const z = v.zeb.find(q => q.z === m.z); if (!z) return false; const d = z.s - 1.9 - v.s; if (d < -v.S.len - 2) return false; if (d < 0) return true; return d < 42 && v.v > .6 && d / v.v < 3.6 && (v.speler || v.v * v.v / (2 * d) > 1.6); }); if (m.tw > .5 && vrij && !this.spelerKomt(m)) m.st = 'steekt'; return; }
    if (m.st === 'steekt') { const [a, b] = m.doel; if (this.ga(m, b, dt, m.v * 1.08)) { m.z.wie.splice(m.z.wie.indexOf(m), 1); m.sd = 1 - m.sd; m.s = m.z.s + m.ri * .2; m.z = null; if (!m.w.s[m.sd]) m.weg = true; m.st = 'terug'; const n = { ...m }; this.plek(n); m.doel = [[n.x, n.y]]; } return; }
    if (this.ga(m, m.doel[0], dt, m.v)) { if (m.st === 'naar') { m.st = 'wacht'; m.tw = 0; m.hoek = Math.atan2(m.doel[1][1] - m.doel[0][1], m.doel[1][0] - m.doel[0][0]);  } else { m.st = 'loopt'; } }
  }
  // Voetganger buiten een zebrapad wacht even als de speler vlak langs komt.
  wijk(m, dt) { const p = this.speler, V = Math.abs(p?.v ?? 0); if (V < .6) return false; const q = p.nu ??= this.pos(p); if (hyp(m.x - q.x, m.y - q.y) > 3 + V * 5 || Math.abs(m.h - q.z) > 2) return false;
    const half = p.S.br / 2 + .25; let b = 1e9, u = 0; if (p.d < 2.5 && p.v > 0) { const L = p.L, i0 = Math.max(0, Math.floor((p.s - p.S.len) * 2)), i1 = Math.min(L.x.length, i0 + Math.ceil((V * 5 + p.S.len) * 2)); for (let i = i0; i < i1; i++) { const d = hyp(L.x[i] - m.x, L.y[i] - m.y); if (d < b) { b = d; u = i / 2 - p.s; } } } else { const C = Math.cos(q.hoek), D = Math.sin(q.hoek), x = m.x - q.x, y = m.y - q.y; u = (x * C + y * D) * Math.sign(p.v); b = Math.abs(-x * D + y * C); if (u < -p.S.len - .5) return false; }
    if (b <= half + 1.2 && m.st === 'terug' && u > 0 && u / V < 4) { const g = p.L.op(p.s + u), C = Math.cos(g.hoek), D = Math.sin(g.hoek), w = -(m.x - g.x) * D + (m.y - g.y) * C; if (!(this.t - (m.opzijT ?? -9) < 5)) m.opzij = w >= 0 ? 1 : -1; m.opzijT = this.t; m.x -= D * m.opzij * dt * 2; m.y += C * m.opzij * dt * 2; return true; }
    if (b <= half + (this.t - (m.opzijT ?? -9) < 5 ? 1.4 : 1.2) && m.st === 'loopt' && u > 0 && u / V < 4) { // loopt op de baan van de speler: stap opzij
      const o = m.naast || 0, C = Math.cos(q.hoek), D = Math.sin(q.hoek), dist = n => { m.naast = n; this.plek(m); if (p.d >= 2.5) return Math.abs(-(m.x - q.x) * D + (m.y - q.y) * C); let e = 1e9; for (let i = Math.max(0, Math.floor(p.s * 2)); i < Math.min(p.L.x.length, (p.s + u + 4) * 2); i++) e = Math.min(e, hyp(p.L.x[i] - m.x, p.L.y[i] - m.y)); return e; }, a = dist(o + .3), c = dist(o - .3); if (!(this.t - (m.opzijT ?? -9) < 5)) m.opzij = a >= c ? 1 : -1; m.opzijT = this.t; m.naast = o + m.opzij * dt * 2; this.plek(m); return true; }
    return b > half && b < half + 2.3 && u / V < (b + half) / m.v + .7; }
  ga(m, d, dt, v) { const x = d[0] - m.x, y = d[1] - m.y, l = hyp(x, y); if (l < v * dt + .02) { m.x = d[0]; m.y = d[1]; return true; } m.x += x / l * v * dt; m.y += y / l * v * dt; m.hoek = Math.atan2(y, x); return false; }
  hoekOm(m) { const w = m.w, s = m.ri < 0 ? 0 : 1, k = this.n.knopen[s ? w.b : w.a], i = k.ar.findIndex(a => a.e === w.i && a.s === s), N = k.ar.length, links = (m.sd === 0) === (s === 0); // links gezien vanaf het kruispunt
    for (let q = 1; q < N; q++) { const j = (i + (links ? q : N - q)) % N, a = k.ar[j], z = this.n.wegen[a.e], sd = links ? (a.s ? 0 : 1) : (a.s ? 1 : 0); if (z.t === 'FP') continue; if (!z.s[sd] || z.t === 'NRB' || z.L < z.stop[0] + z.stop[1] + 6) break; const n = { ...m, w: z, sd, s: a.s ? z.L - z.stop[1] - .1 : z.stop[0] + .1, ri: a.s ? -1 : 1 }; this.plek(n); if (hyp(n.x - m.x, n.y - m.y) > 26) break; m.w = z; m.sd = sd; m.s = n.s; m.ri = n.ri; m.kwam = null; m.st = 'terug'; m.doel = [[n.x, n.y]]; return; }
    m.ri *= -1; m.s += m.ri * .3; m.kwam = null; }

  /* ---------- regie: zorgt dat er bij kruispunten ook echt iets te beslissen valt ---------- */
  regie() { const p = this.speler, q = this.pasNu(p);
    for (const z of p.zeb) { const d = z.s - p.s; if (z.regie || d > 46 || d < 20) continue; z.regie = true; const Z = z.z, w = Z.w; if (Z.wie.length || this.R() > .75) continue; const sd = this.R() < .5 ? 0 : 1; if (!w.s[0] || !w.s[1]) continue; const k = sd ? -1 : 1, h = w.w / 2 + .35, T = d / Math.max(2, p.v), v = 1.25, m = { id: ++this.nr, w, sd, ri: this.R() < .5 ? 1 : -1, s: 0, v, st: 'naar', x: 0, y: 0, hoek: 0, stap: 0, z: Z, kwam: Z, naast: 0 }; m.s = Z.s - m.ri * Math.max(.5, Math.min(6, (T - 2.2) * v)); this.plek(m); m.doel = [[Z.x - Z.ty * k * h, Z.y + Z.tx * k * h], [Z.x + Z.ty * k * h, Z.y - Z.tx * k * h]]; Z.wie.push(m); this.p.push(m); } const wa = this.n.water; if (!q || q.regie || !q.k.zeker || q.s0 - p.s > (p.soort === 'fiets' ? 36 : 52) || q.s0 - p.s < 14) return; q.regie = true; const wens = this.wens?.(q); if (!wens && this.R() > .88 * (this.kans ?? 1)) return; const opt = [];
    q.k.ar.forEach((a, i) => { if (i === q.i) return; for (const so of wa ? BOOT : ['auto', 'fiets']) { if (!this.n.mag(this.n.wegen[a.e], this.n.in(a), so)) continue; for (const j of this.n.keuzes(q.k, i, so)) { const z = this.n.zone(q.vb, p.soort, this.n.vb(q.k, i, j, so), so); if (!z) continue; const r = this.n.regel(q.k, q, { i, j }, p.soort, so); if (r.wie) opt.push({ i, j, so, z, r }); } } });
    if (!opt.length) return; const wil = wens?.wie || ((this.kant = !this.kant) ? 'a' : 'b'), o2 = opt.filter(o => o.r.wie === wil), o3 = wens ? o2.filter(o => o.r.reden === wens.reden) : [], O = o3.length ? o3 : o2.length ? o2 : opt, o = O[Math.floor(this.R() * O.length)], a = q.k.ar[o.i], w = this.n.wegen[a.e], len = w.L - w.stop[0] - w.stop[1], T = this.tijd(p, q.s0 + o.z.a[0]) + this.R() * .7 - .25;
    const va = o.so === 'fiets' ? this.fietsVari() : '', vm = wa ? Math.min(w.vm, SOORT[o.so].vmax) : o.so === 'fiets' ? (va ? 6.1 : 4.5) : Math.min(w.vm, 8), D = Math.max(6, T * vm * .9 - o.z.b[0]), v = this.maak(o.so === 'auto' && this.R() < .2 ? 'bus' : o.so, a.e, this.n.in(a), Math.max(0, len - D), va); this.verder(v, o.j); const t = this.tijd(v, v.pas[0].s0 + o.z.b[0]); v.hoofdrol = true; const x = v.L.op(0); if (this.v.some(j => { const b = j.L.op(j.s); return hyp(b.x - x.x, b.y - x.y) < 8; })) return; if (T - t > .1) this.straks.push({ op: this.t + T - t, v }); else this.v.push(v); }

  /* ---------- beoordeling ---------- */
  hoeken(v) { const c = this.pos(v, v.S.len / 2), l = v.S.len / 2, b = v.S.br / 2, C = Math.cos(c.hoek), D = Math.sin(c.hoek); return [[l, b], [l, -b], [-l, -b], [-l, b]].map(([p, q]) => [c.x + p * C - q * D, c.y + p * D + q * C]); }
  busHouding(v){return busHouding(this.pos(v),this.pos(v,GELEED.scharnier),this.pos(v,GELEED.lengte));}
  botst(a, b) { const p = this.pos(a), q = this.pos(b); const R = Math.max(9, a.S.len + b.S.len); if (Math.abs(p.x - q.x) > R || Math.abs(p.y - q.y) > R || Math.abs(p.z - q.z) > 2.2) return false; if(a.soort==='geledebus'||b.soort==='geledebus'){const polys=v=>v.soort==='geledebus'?busVakken(this.busHouding(v)).map(q=>q.poly):[this.hoeken(v)];const raak=(A,B)=>{for(const P of [A,B])for(let i=0;i<2;i++){const nx=P[i+1][1]-P[i][1],ny=P[i][0]-P[i+1][0],pr=Q=>Q.map(q=>q[0]*nx+q[1]*ny),x=pr(A),y=pr(B);if(Math.max(...x)<Math.min(...y)||Math.max(...y)<Math.min(...x))return false;}return true;};return polys(a).some(A=>polys(b).some(B=>raak(A,B)));} const A = this.hoeken(a), B = this.hoeken(b); for (const P of [A, B]) for (let i = 0; i < 2; i++) { const nx = P[i + 1][1] - P[i][1], ny = P[i][0] - P[i + 1][0], pr = Q => Q.map(q => q[0] * nx + q[1] * ny), x = pr(A), y = pr(B); if (Math.max(...x) < Math.min(...y) || Math.max(...y) < Math.min(...x)) return false; } return true; }
  klaar(soort, extra = {}) { const u = { soort, v: Math.abs(this.speler?.v || 0), ...extra }; this.uitslagen.push(u); this.meld.push(u); if (soort === 'fout') this.voorval = u; }
  beoordeel(dt) {
    const p = this.speler; if (this.voorval) return; if (p.vrij) { this.rijgedrag(dt); if (this.voorval) return; } if (this.n.toeter && !p.toetKlaar) { const a = this.pos(p), d = hyp(a.x - this.n.toeter[0], a.y - this.n.toeter[1]); if (d < 60 && this.t - (p.toet ?? -99) < 1) { p.toetKlaar = true; this.klaar('goed', { reden: 'toeter', wie: 'a' }); } else if (d < 27) { p.toetKlaar = true; this.klaar('let', { reden: 'toeter' }); } } const q = this.pasNu(p), over = (s) => p.vorige < s && p.s >= s;
    for (const z of p.zeb) if (z.z.wie.length && Math.abs(z.s - p.s) < 34) { for (const m of z.z.wie) if ((m.st === 'steekt' && !this.voorbij(m, p)) || (m.st === 'wacht' && m.tw > .3)) { if (!m.eis && z.s - 1.7 - p.s > p.v * p.v / 5 + p.v * .9) m.eis = p.id; if (m.eis) z.gezien = true; } if (over(z.s - 1.7)) { const m = z.z.wie.find(m => m.eis && ((m.st === 'steekt' && !this.voorbij(m, p)) || m.st === 'wacht')); z.klaar = true; if (m) return this.klaar('fout', { reden: 'zebra' }); } } else if (z.gezien && !z.klaar && p.s > z.s) { z.klaar = true; }
    for (const z of p.zeb) if (z.gezien && p.s > z.s && !z.gemeld) { z.gemeld = true; this.klaar('goed', { reden: 'zebra', wie: 'a' }); }
    for (const j of this.v) if (j !== p && !j.spook && this.botst(p, j) && this.samen(p, j) && (p.vrij || Math.cos(p.L.op(p.s).hoek - j.L.op(j.s).hoek) > -.85)) { const a = this.pos(p), b = this.pos(j); if (Math.abs(p.v) < .5 || (b.x - a.x) * Math.cos(a.hoek) + (b.y - a.y) * Math.sin(a.hoek) < 0) { if (!p.vrij || Math.abs(p.v) < .5 || p.v > 0) { j.weg = true; continue; } } /* van achteren of opzij aangereden: niet jouw fout */ if (p.vrij && Math.cos(a.hoek - b.hoek) < -.6 && p.o && p.o.rechts > .15 && !p.o.k) { j.weg = true; continue; } const J = this.pasNu(j), r = q && J && J.k === q.k ? this.n.regel(q.k, q, J, p.soort, j.soort) : { wie: null }; j.weg = true; return this.klaar('fout', { reden: p.vrij && p.v < -.2 ? 'achteruit' : Math.cos(a.hoek - b.hoek) > .7 ? 'afstand' : 'botsing', j, r }); }
    for (const g of p.trm) { const d = g.s - p.s; if (d < -45 || d > 60) continue; const e = this.tramBij(g, 6); if (e !== null && d > 1) { if (g.eis === undefined) g.eis = d - 1 > p.v * p.v / 5 + p.v * .8; if (p.v < 1 && d < 9) g.wachtte = true; } else if (d > 1) g.eis = undefined; if (over(g.s - 1) && e !== null && e < 3.6 && g.eis && !g.klaar) { g.klaar = true; return this.klaar('fout', { reden: 'tram' }); } if (g.wachtte && !g.klaar && p.s > g.eind + 2) { g.klaar = true; this.klaar('goed', { reden: 'tram', wie: 'a' }); }
      if (!g.regie && d < 62 && d > 30 && this.R() < 1) { g.regie = true; if (!this.live?.bruikbaar && this.R() < .6 && this.tramBij(g, 12) === null) { const c = g.sp[Math.floor(this.R() * g.sp.length)]; this.zetTramNeer(c.b, c.ts - (d / Math.max(3, p.v) + 1.5) * 10.5); } } }
    for (const t of this.trams) { const m = this.pos(p, p.S.len / 2); if (Math.abs(p.v) < .3 && t.v < .3) continue; for (let u = 0; u < t.len; u += 2.4) { const c = this.n.opSpoor(t.b, t.s - u); if (Math.abs(c.x - m.x) + Math.abs(c.y - m.y) > 12) continue; if (hyp(c.x - m.x, c.y - m.y) < 1.25 + p.S.br / 2 + (p.S.len > 3 ? Math.abs(Math.sin(c.hoek - m.hoek)) < .45 ? -.15 : .5 : 0) && Math.abs(c.z - m.z) < 2) { this.trams = this.trams.filter(x => x !== t); for (const g of p.trm) if (Math.abs(g.s - p.s) < 12) g.klaar = true; if (u < 3 && t.v > Math.abs(p.v) && Math.cos(c.hoek - m.hoek) > .8 && !p.trm.some(g => Math.abs(g.s - p.s) < 12)) break; /* van achteren aangereden: niet jouw fout */ if (u > 3 && Math.cos(c.hoek - m.hoek) > .8 && p.v > t.v && (c.x - m.x) * Math.cos(m.hoek) + (c.y - m.y) * Math.sin(m.hoek) > 1) return this.klaar('fout', { reden: 'afstand', j: { soort: 'tram', S: { br: 2.4 } } }); return this.klaar('fout', { reden: 'tram' }); } } }
    if (!q || p.zeilt) return; const c = q.k.t === 'licht' ? this.n.licht(q.k, q.i, this.t) : null;
    if (c && c !== 'g') q.rs ??= q.s0 - p.s > p.v * p.v / 5 + p.v * .7; else if (c) q.rs = undefined; // was er nog ruimte om te stoppen?
    if (c && over(q.s0 + 1)) { if (c === 'r' && q.rs) return this.klaar('fout', { reden: 'rood' }); if (q.wachtte) q.res = { reden: 'rood', wie: 'a' }; } if (c && c !== 'g' && p.v < .5 && q.s0 - p.s < 8) q.wachtte = true;
    const TW = this.n.water ? 2.4 : 1; if (q.s0 - p.s < 12 && p.s < q.s0 + 1) q.w4 = Math.max(q.w4 || 0, p.wacht);
    if (over(q.s0 + .3)) q.binnen = this.t; if (over(q.s0 + .3)) q.let = new Set(this.raakt(p, q).filter(({ j, z, r }) => r.wie === 'a' && !(this.n.water && q.w4 > 4 && j.v < .25) && (j.s > z.b[0] || this.tijd(j, z.b[0]) < this.tijd(p, z.a[1] + p.S.len) + .6)).map(o => o.j.id));
    let moet = c && c !== 'g' || p.trm.some(g => g.s > p.s - 2 && g.s - p.s < 14 && this.tramBij(g, 9) !== null);
    for (const { j, q: J, z, r } of this.raakt(p, q)) { if (j.spook || j.s - j.S.len > z.b[1] || (this.rood(j, J) && j.s < J.s0)) continue; const tj = this.tijd(j, z.b[0]);
      if (r.wie && q.k.zeker && q.s0 - p.s < 25 && tj < 5 * TW && p.s < z.a[0] && (!q.res || (r.wie === 'a' && q.res.wie === 'b'))) q.res = { reden: r.reden, wie: r.wie, j };
      if (over(z.a[0]) && r.wie === 'a' && !(p.v < 3.2 && p.acc < -1 && j.s < q.s0 - 3) && q.k.zeker && (!q.let || q.let.has(j.id)) && !(j.v < .2 && j.wacht > 4) && !(j.v < .4 && j.s < J.s0 + 1 && this.t - (q.binnen ?? this.t) > 2.5) && (j.s > z.b[0] || tj < this.tijd(p, z.a[1] + p.S.len) + .3)) return this.klaar('fout', { reden: r.reden, j });
      if (j.s > z.b[0] || r.wie !== 'b' && tj < 6 * TW) moet = true; }
    if (!moet && q.k.zeker && p.v < .4 && q.s0 - p.s < 9 && p.s < q.s1 && p.vl?.gap > 4 && !p.zeb.some(z => z.z.wie.length && Math.abs(z.s - p.s) < 9)) q.aarzel = (q.aarzel || 0) + dt;
    if (p.s > q.s1 && !q.gemeld) { q.gemeld = true; if (q.res) this.klaar(q.aarzel > (this.n.water ? 5 : 2.5) ? 'half' : 'goed', q.res); }
  }
  // Na een fout: weg vrijmaken en doorrijden.
  herstel() { const p = this.speler, q = this.pasNu(p); this.voorval = null; for (const g of p.trm) if (Math.abs(g.s - p.s) < 12) g.klaar = true; this.trams = this.trams.filter(t => this.af(this.n.opSpoor(t.b, t.s)) > 60 && this.af(this.n.opSpoor(t.b, t.s - t.len)) > 40); if (q) { q.gemeld = true; q.regie = true; } for (const z of p.zeb) if (Math.abs(z.s - p.s) < 6) { z.gemeld = z.klaar = true; } this.v = this.v.filter(j => j === p || (this.af(j.L.op(j.s)) > 26)); this.z = this.z.filter(j => this.af(j) > 20); this.p = this.p.filter(m => { if (this.af(m) > 9 || m.st !== 'steekt') return true; m.z?.wie.splice(m.z.wie.indexOf(m), 1); return false; }); p.gas = true; if (p.zeilt) { p.v = .5; p.wacht = 0; } else if (p.vrij) { if (p.d > 2 || p.o?.ri === 1 && p.o?.w.e) this.terug(); p.v = 0; p.achter = false; p.tel = {}; p.hendel = 0; p.zij = p.dr = 0; } }
  aankomst() { const p = this.speler; return !this.los && p.s > this.eindS - (p.vrij ? 2 : 0) && (!p.vrij || p.d < (this.n.water ? 16 : 9)); }
  // Voorbeeldige bestuurder, voor automatische proefritten.
  piloot() { const p = this.speler, q = this.pasNu(p), rem = s => s - .4 - p.s < p.v * p.v / (2 * p.S.b) + .3 && s - p.s > -.5; let st = false; const tv = this.trams.length && !this.n.water && this.tramVoor(p); if (tv && tv.d < 3 + p.v * 1.2 + Math.max(0, p.v * p.v - tv.v * tv.v) / 5) st = true; if (q) { for (const b of this.blokkades(p)) if (rem(p.s <= q.s0 ? Math.min(q.s0, b.z.a[0]) : b.z.a[0])) st = true; if (p.s < q.s0 && this.rood(p, q) && rem(q.s0)) st = true; } for (const z of p.zeb) if (z.s - 2 > p.s && this.zebraVol(z.z, p) && rem(z.s - 2.2)) st = true; for (const g of p.trm) if (g.s - 1.5 > p.s && this.tramBij(g, 8) !== null && rem(g.s - 2.2)) st = true; if (p.vl && p.vl.vj < .05 && p.vl.gap < p.v * p.v / (2 * p.S.b) + 1.6) st = true; p.gas = !st;
    if (p.vrij && this.n.water) { const V = p.v, ld = 5 + V * 2.2, c = p.L.op(p.s - p.S.len / 2 + ld), al = norm(Math.atan2(c.y - p.y, c.x - p.x) - p.h); p.in.stuur = Math.max(-1, Math.min(1, al * 2.4)); p.in.gas = p.in.rem = 0; for (const b of this.blokkades(p)) { const s = p.s <= q.s0 ? Math.min(q.s0, b.z.a[0]) : b.z.a[0]; if (s - 1.5 - p.s < V * V / .5 + V * 1.2 && s > p.s - .5) st = true; } if (p.vl && (p.vl.gap < 2 + V * 2.5 && p.vl.vj < V || p.vl.gap < 2)) st = true; p.hendel = st ? (V > .12 ? -.35 : 0) : Math.min(p.gr ?? 1.2, p.L.lim[Math.floor(p.s * 2)] ?? 1.2, 2.4) / 2.9 * (Math.abs(al) > .5 ? .7 : 1); if (this.n.toeter && hyp(p.x - this.n.toeter[0], p.y - this.n.toeter[1]) < 40) p.toet = this.t; return; }
    if (p.vrij) { const V = Math.abs(p.v), ld = 3 + V * .6, sm = p.s - p.S.len / 2, c = p.L.op(sm + ld), al = norm(Math.atan2(c.y - p.y, c.x - p.x) - p.h), km = Math.min(p.soort === 'fiets' ? .5 : .235, (p.soort === 'fiets' ? 3.4 : 6) / Math.max(1, V * V)), g = Math.min(p.gr ?? 3, p.soort === 'fiets' ? p.S.vmax * .96 : 27.5); p.in.stuur = Math.max(-1, Math.min(1, 2 * Math.sin(al) / ld / km)); if (p.vl && p.vl.gap < 2.2 + V * .9 + Math.max(0, V * V - p.vl.vj ** 2) / 5) st = true; p.in.gas = !st && V < g ? 1 : 0; p.in.rem = st ? (V > .1 ? .75 : 0) : V > g + .5 ? .5 : 0; if (st && V < .3) { p.v = 0; p.in.rem = 0; } if (q && q.s0 - p.s < 28 && q.ri !== 'rechtdoor') p.knip = q.ri; } }
}
