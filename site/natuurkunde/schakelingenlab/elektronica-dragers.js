/* elektronica-dragers.js – bewegende doorsneden van diode, led, NPN-transistor en NMOS.

   De elektrische waarden komen uit elektronica-model.js. Hier staat hoe elektronen en gaten daarbij bewegen.
   De modellen Npn en Nmos draaien zonder DOM; de pn-overgang van diode en led komt uit ../../gedeeld/halfgeleider.js.
   Afspraken: x loopt van 0 (links) tot 1 (rechts), y van 0 (boven) tot 1 (onder). Elk elektron dat een aansluiting in of uit gaat,
   schuift de elektronen in die draad precies één plaats op. Uitvergroot: het aantal deeltjes, het tempo en de dikte van basis en kanaal.
   Getest met: node --test bronnen/schakelingenlab/tests/dragers.test.mjs */
import { Junctie, tekenJunctie, tekst, elektron, gat, pijl, route, draadElektronen, dobbel, KLEUR as K } from '../../gedeeld/halfgeleider.js';

const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
const naar = (nu, doel, dt, k = 5) => nu + (doel - nu) * Math.min(1, dt * k);

/** Een vrij deeltje beweegt willekeurig binnen het vak [x0, x1, y0, y1]. */
function wandel(d, [x0, x1, y0, y1], dt, rng) {
  d.vx += (rng() - .5) * 1.7 * Math.sqrt(dt) - 2.4 * d.vx * dt; d.vy += (rng() - .5) * 2.6 * Math.sqrt(dt) - 2.4 * d.vy * dt;
  d.x += d.vx * dt; d.y += d.vy * dt;
  if (d.x < x0) { d.x += Math.min(x0 - d.x, dt * .8); d.vx = Math.abs(d.vx); } if (d.x > x1) { d.x -= Math.min(d.x - x1, dt * .8); d.vx = -Math.abs(d.vx); }
  if (d.y < y0) { d.y += Math.min(y0 - d.y, dt * .8); d.vy = Math.abs(d.vy); } if (d.y > y1) { d.y -= Math.min(d.y - y1, dt * .8); d.vy = -Math.abs(d.vy); }
}
const dichtst = (L, maat) => L.reduce((k, d, i) => maat(d) < maat(L[k]) ? i : k, 0);

/* =====================================================================
   NPN: emitter links, dunne basis, collector rechts
   ===================================================================== */
export const NPN = { b0: .36, b1: .52, E: 20, C: 22, B: 9 };
/** In beeld vult 1 op de 8 overstekende elektronen een gat in de basis. In een echte transistor is dat ongeveer 1 op β. */
export const VANGST = 8;
export class Npn {
  constructor(o = {}) { Object.assign(this, { ic: 0, ib: 0, u: 5, base: 0, state: 'afsnijding', zaad: 5 }, o); this.reset(); }
  zet(o) { Object.assign(this, o); }
  reset() {
    this.rng = dobbel(this.zaad); this.t = 0; this.klok = 0; this.teller = 0; this.reis = []; this.flits = []; this.gevangen = 0; this.door = 0;
    this.draad = { E: 0, B: 0, C: 0 }; this.doel = { E: 0, B: 0, C: 0 }; this.wBE = this.doelBE; this.wBC = this.doelBC; this.drempel = this.doelDrempel; this.val = this.doelVal;
    this.e = []; for (let i = 0; i < NPN.E; i++) this.e.push(this.nieuw(this.vakE)); this.c = []; for (let i = 0; i < NPN.C; i++) this.c.push(this.nieuw(this.vakC)); this.h = []; for (let i = 0; i < NPN.B; i++) this.h.push(this.nieuw(this.vakB));
  }
  nieuw([a, b, c, d]) { const r = this.rng; return { x: a + r() * (b - a), y: c + r() * (d - c), vx: 0, vy: 0 }; }
  get doelBE() { return .008 + .034 * (1 - klem(this.base / .7)); }                     // grenslaag tussen emitter en basis: smal zodra de basis genoeg plus is
  get doelBC() { return .008 + .024 * Math.sqrt(Math.max(0, this.u - .2)); }             // grenslaag tussen basis en collector: breder bij een grotere Uce
  get doelDrempel() { return .1 + .6 * (1 - klem(this.base / .7)); }
  get doelVal() { return .95 * Math.sqrt(klem(this.u / 12)); }
  get vakE() { return [.015, NPN.b0 - this.wBE - .015, .07, .93]; }
  get vakB() { return [NPN.b0 + this.wBE * .4 + .012, NPN.b1 - this.wBC * .3 - .012, .07, .93]; }
  get vakC() { return [NPN.b1 + this.wBC + .015, .985, .07, .93]; }
  /** Aantal elektronen dat per seconde de emitter verlaat, evenredig met Ic. */
  get tempo() { return this.ic > 0 ? Math.max(.3, 6.5 * Math.min(1, this.ic / .025)) : 0; }
  /** Netto lading in de transistor, in e, ten opzichte van de start. */
  get saldo() { return this.h.length - NPN.B - (this.e.length - NPN.E) - (this.c.length - NPN.C) - this.reis.length; }
  stap(dt) {
    dt = Math.min(dt, .05); this.t += dt; const r = this.rng;
    this.flits = this.flits.filter(f => (f.t += dt) < .7);
    for (const k of ['BE', 'BC']) this['w' + k] = naar(this['w' + k], this['doel' + k], dt, 4); this.drempel = naar(this.drempel, this.doelDrempel, dt, 4); this.val = naar(this.val, this.doelVal, dt, 4);
    this.klok += dt * this.tempo;
    if (this.klok > 1) {
      this.klok = 0; this.teller++; const k = dichtst(this.e, d => -d.x), d = this.e.splice(k, 1)[0], vol = this.state === 'verzadiging';
      this.e.push({ ...this.nieuw(this.vakE), x: .012 }); this.doel.E++;                                        // de min van de bron vult de emitter aan
      this.reis.push({ x: d.x, y: d.y, y0: d.y, t: 0, vx: 0, fase: r() * 6, vang: this.teller % (vol ? 3 : VANGST) === 0 && this.h.length > 3 });
    }
    for (const q of [...this.reis]) {
      q.t += dt;
      if (q.x < NPN.b1 - this.wBC * .3) {                                                                         // door de basis: zwerven, met een kleine voorkeur naar rechts
        q.x += (.17 + .1 * Math.sin(q.t * 11 + q.fase)) * dt; q.y = klem(q.y + .5 * Math.sin(q.t * 7 + q.fase) * dt, .06, .94);
        if (q.vang && q.x > (NPN.b0 + NPN.b1) / 2 - .01) {
          const k = dichtst(this.h, h => Math.hypot(h.x - q.x, (h.y - q.y) * .5)), h = this.h[k], d = Math.hypot(h.x - q.x, h.y - q.y);
          q.x += (h.x - q.x) * Math.min(1, 6 * dt); q.y += (h.y - q.y) * Math.min(1, 6 * dt);
          if (d < .035 || q.t > 3) { this.h.splice(k, 1); this.reis.splice(this.reis.indexOf(q), 1); this.gevangen++; this.flits.push({ x: h.x, y: h.y, t: 0, soort: 'weg' }); this.h.push({ ...this.nieuw(this.vakB), y: .03 }); this.doel.B++; }   // er gaat een elektron via de basisdraad weg: er is weer een gat
        }
      } else {                                                                                                     // de helling naar de collector: het veld trekt het elektron mee
        q.vx += (.35 + 2.6 * this.val) * dt; q.x += Math.max(.25, q.vx) * dt;
        if (q.x > this.vakC[0] + .04) { this.reis.splice(this.reis.indexOf(q), 1); this.door++; this.c.push({ x: q.x, y: q.y, vx: .25, vy: 0 }); this.c.splice(dichtst(this.c, d => -d.x), 1); this.doel.C++; }
      }
    }
    for (const [L, v] of [[this.e, this.vakE], [this.c, this.vakC], [this.h, this.vakB]]) for (const d of L) wandel(d, v, dt, r);
    for (const k of ['E', 'B', 'C']) this.draad[k] = naar(this.draad[k], this.doel[k], dt);
  }
}
/** Energie van een elektron op plek x: emitter laag, basis een heuvel, collector dieper. */
export function npnHoogte(x, s) {
  const op = glad((x - (NPN.b0 - s.wBE - .01)) / (2 * s.wBE + .02)), neer = glad((x - (NPN.b1 - s.wBC * .3 - .01)) / (1.3 * s.wBC + .02));
  return s.drempel * op - (s.drempel + s.val) * neer;
}

/* =====================================================================
   NMOS: source links, drain rechts, gate erboven
   ===================================================================== */
export const NMOS = { s: [.05, .30], d: [.70, .95], diep: .36, S: 11, D: 11, H: 30 };
export const boor = Array.from({ length: 44 }, (_, i) => ({ x: (i % 11 + .5) / 11, y: .1 + Math.floor(i / 11) * .24 })).filter(q => !(q.y < NMOS.diep + .06 && (q.x < NMOS.s[1] + .02 || q.x > NMOS.d[0] - .02)));
export class Nmos {
  constructor(o = {}) { Object.assign(this, { vgs: 0, vds: 5, id: 0, overdrive: 0, threshold: 2, zaad: 8 }, o); this.reset(); }
  zet(o) { Object.assign(this, o); }
  reset() {
    this.rng = dobbel(this.zaad); this.t = 0; this.wacht = 0; this.k = []; this.door = 0; this.draad = { S: 0, D: 0 }; this.doel = { S: 0, D: 0 }; this.leeg = this.doelLeeg;
    const vak = this.vakken; this.s = Array.from({ length: NMOS.S }, () => this.nieuw(vak.s)); this.d = Array.from({ length: NMOS.D }, () => this.nieuw(vak.d));
    this.h = Array.from({ length: NMOS.H }, () => this.nieuw([.03, .97, NMOS.diep + .1, .95]));
  }
  nieuw([a, b, c, d]) { const r = this.rng; return { x: a + r() * (b - a), y: c + r() * (d - c), vx: 0, vy: 0 }; }
  get vakken() { return { s: [NMOS.s[0] + .02, NMOS.s[1] - .02, .06, NMOS.diep - .05], d: [NMOS.d[0] + .02, NMOS.d[1] - .02, .06, NMOS.diep - .05] }; }
  /** Diepte van het gebied zonder gaten onder de gate. Boven de drempel groeit het niet verder: dan komen er elektronen bij. */
  get doelLeeg() { return .4 * Math.sqrt(klem(this.vgs / this.threshold)); }
  /** Aantal elektronen in het kanaal, evenredig met Ugs − Udrempel. */
  get kanaalDoel() { return this.overdrive > 0 ? Math.min(14, 2 + Math.round(this.overdrive * 2.6)) : 0; }
  /** Dikte van het kanaal (0–1) bij de source en bij de drain. Bij een grote Uds knijpt het bij de drain dicht. */
  get dikte() { return [klem(this.overdrive / 5), klem((this.overdrive - this.vds) / 5)]; }
  get lading() { return Math.round(this.vgs * 1.4); }
  get saldo() { return this.s.length + this.d.length + this.k.length - NMOS.S - NMOS.D; }   // extra elektronen in het silicium
  stap(dt) {
    dt = Math.min(dt, .05); this.t += dt; const r = this.rng, n = this.kanaalDoel, [a, b] = [NMOS.s[1] - .02, NMOS.d[0] + .02];
    this.leeg = naar(this.leeg, this.doelLeeg, dt, 6); this.wacht += dt;
    const v = n ? .1 + .5 * klem(this.id / .02) : 0;                                                             // sneller bij meer stroom
    if (this.k.length < n && this.wacht > .5 * (b - a) / Math.max(.2, v) / n * (this.k.length < n * .6 ? .3 : 1)) {   // de source levert elektronen aan het kanaal
      this.wacht = 0; const q = this.s.splice(dichtst(this.s, d => Math.hypot(d.x - a, d.y)), 1)[0]; this.k.push({ x: q.x, y: q.y, fase: r() * 6 }); this.s.push({ ...this.nieuw(this.vakken.s), y: .02 }); this.doel.S++;
    }
    for (const q of [...this.k]) {
      if (!n) { q.x += (q.x < .5 ? -1 : 1) * .45 * dt; if (q.x < a || q.x > b) { this.k.splice(this.k.indexOf(q), 1); const links = q.x < .5, L = links ? this.s : this.d; L.push({ x: klem(q.x, .1, .9), y: .08, vx: 0, vy: .1 }); L.splice(dichtst(L, d => d.y), 1); links ? this.doel.S-- : this.doel.D++; } continue; }   // geen kanaal: terug naar source of drain
      const f = klem((q.x - a) / (b - a)), dik = this.dikte, diep = .035 + .05 * (dik[0] + (dik[1] - dik[0]) * f); q.x += v * (1 + .6 * f) * dt; q.y = naar(q.y, diep * (.75 + .35 * Math.sin(q.fase + this.t * 5)), dt, 7);
      if (q.x > b + .02) { this.k.splice(this.k.indexOf(q), 1); this.door++; this.d.push({ x: q.x, y: Math.max(.06, q.y), vx: .15, vy: .1 }); this.d.splice(dichtst(this.d, d => d.y - (d.x > .8 ? .05 : 0)), 1); this.doel.D++; }
    }
    const vak = this.vakken; for (const d of this.s) wandel(d, vak.s, dt, r); for (const d of this.d) wandel(d, vak.d, dt, r);
    for (const d of this.h) { wandel(d, [.02, .98, .03, .96], dt, r); const w = this.weg(d.x); if (d.y < w) { d.y += Math.min(w - d.y, dt * .9); d.vy = Math.abs(d.vy); } }
    for (const k of ['S', 'D']) this.draad[k] = naar(this.draad[k], this.doel[k], dt);
  }
  /** Tot deze diepte zijn er geen gaten: onder source en drain ligt een grenslaag, onder de gate drijft het veld ze weg. */
  weg(x) { const put = NMOS.diep + .07, s = klem((NMOS.s[1] + .05 - x) / .05), d = klem((x - NMOS.d[0] + .05) / .05); return Math.max(put * Math.max(s, d), this.leeg + .03); }
}

/* =====================================================================
   TEKENEN
   ===================================================================== */
const ion = (c, x, y, z, plus, bloot) => { c.globalAlpha = bloot ? 1 : .25; c.fillStyle = plus ? K.rood : K.blauw; if (bloot) c.fillRect(x - z, y - z, 2 * z, 2 * z); else { c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.strokeRect(x - z, y - z, 2 * z, 2 * z); } c.strokeStyle = bloot ? '#fff' : c.fillStyle; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x - z * .55, y); c.lineTo(x + z * .55, y); if (plus) { c.moveTo(x, y - z * .55); c.lineTo(x, y + z * .55); } c.stroke(); c.globalAlpha = 1; };
const pool = (c, x, y, t, kleur) => { c.beginPath(); c.arc(x, y, 11, 0, 7); c.fillStyle = kleur; c.fill(); tekst(c, t, x, y + 6, { g: 18, kleur: '#fff', lijn: 'center' }); };
const flitsen = (c, L, X, Y) => { for (const f of L) { c.globalAlpha = 1 - f.t / .7; c.beginPath(); c.arc(X(f.x), Y(f.y), 9 * (.5 + f.t * 2.2), 0, 7); c.lineWidth = 2.5; c.strokeStyle = K.vak; c.stroke(); c.globalAlpha = 1; } };

export function tekenNpn(c, W, H, s) {
  const m = W < 460 ? 30 : 52, w = W - 2 * m, y0 = 62, h = (H - y0) * .43, X = x => m + x * w, Y = y => y0 + y * h, r = W < 460 ? 4 : 5, yo = y0 + h / 2;
  // draden met elektronen; de pijl van de stroom staat in het schema erboven
  const loopt = s.ic > 0, dE = [[4, H * .02 + 30], [4, yo], [X(0), yo]], dC = [[X(1), yo], [W - 4, yo], [W - 4, H * .02 + 30]], xb = X((NPN.b0 + NPN.b1) / 2), dB = [[xb, Y(0)], [xb, 24]];
  for (const [p, d, n] of [[dE, s.draad.E, 5], [dC, s.draad.C, 5], [dB, s.draad.B, 2]]) { route(c, p); draadElektronen(c, p, d, n, loopt); }
  // de drie lagen
  c.fillStyle = K.n; c.fillRect(X(0), Y(0), w, h); c.fillStyle = K.p; c.fillRect(X(NPN.b0), Y(0), X(NPN.b1) - X(NPN.b0), h);
  c.fillStyle = K.leeg; for (const [a, b] of [[NPN.b0 - s.wBE, NPN.b0 + s.wBE * .4], [NPN.b1 - s.wBC * .3, NPN.b1 + s.wBC]]) c.fillRect(X(a), Y(0), X(b) - X(a), h);
  c.strokeStyle = K.inkt; c.lineWidth = 2; c.strokeRect(X(0), Y(0), w, h); for (const b of [NPN.b0, NPN.b1]) { c.beginPath(); c.moveTo(X(b), Y(0)); c.lineTo(X(b), Y(1)); c.stroke(); }
  const z = Math.min(6.5, w / 75);
  for (let r_ = 0; r_ < 4; r_++) { const y = Y((r_ + .5) / 4);
    for (let k = 0; k < 26; k++) { const x = (k + .5) / 26, basis = x > NPN.b0 && x < NPN.b1, bloot = basis ? x < NPN.b0 + s.wBE * .4 || x > NPN.b1 - s.wBC * .3 : (x < NPN.b0 && x > NPN.b0 - s.wBE) || (x > NPN.b1 && x < NPN.b1 + s.wBC); if (k % 2 === r_ % 2 || bloot) ion(c, X(x), y, z, !basis, bloot); } }
  for (const d of s.h) gat(c, X(d.x), Y(d.y), r); for (const d of [...s.e, ...s.c]) elektron(c, X(d.x), Y(d.y), r); for (const d of s.reis) elektron(c, X(d.x), Y(d.y), r * 1.3);
  flitsen(c, s.flits, X, Y);
  pool(c, 13, 20, '−', K.blauw); pool(c, W - 13, 20, '+', K.rood); if (s.base > .05) pool(c, xb, 14, '+', K.rood); else { c.fillStyle = '#fff'; c.strokeStyle = K.inkt; c.beginPath(); c.arc(xb, 14, 11, 0, 7); c.fill(); c.stroke(); tekst(c, '0', xb, 19, { g: 14, lijn: 'center' }); }
  const g = W < 460 ? 12 : 13; tekst(c, 'emitter (n)', X(.01), y0 - 8, { g, kleur: K.blauw }); tekst(c, 'basis (p)', xb + 16, 34, { g, kleur: K.rood }); tekst(c, 'collector (n)', X(.99), y0 - 8, { g, kleur: K.blauw, lijn: 'right' });
  // het energielandschap: dezelfde elektronen, nu op hoogte
  const b0 = Y(1) + 26, bh = H - b0 - 14, eV = bh / 2.05, E = x => b0 + .85 * eV - npnHoogte(x, s) * eV;
  c.beginPath(); for (let i = 0; i <= 120; i++) c.lineTo(X(i / 120), E(i / 120)); c.lineTo(X(1), H - 4); c.lineTo(X(0), H - 4); c.closePath(); c.fillStyle = '#e6ebf3'; c.fill();
  c.beginPath(); for (let i = 0; i <= 120; i++) c.lineTo(X(i / 120), E(i / 120)); c.strokeStyle = K.inkt; c.lineWidth = 2.5; c.stroke();
  tekst(c, 'energie van een elektron', X(0) + 8, H - 12, { g, vet: false });
  [...s.e, ...s.c].forEach((d, i) => elektron(c, X(d.x), E(d.x) - r - 2 - (i % 3) * 3.5, r * .85)); for (const d of s.reis) elektron(c, X(d.x), E(d.x) - r * 1.3 - 2, r * 1.25);
  if (s.drempel > .3) tekst(c, 'heuvel te hoog', xb, E((NPN.b0 + NPN.b1) / 2) - 12, { g, kleur: K.vak, lijn: 'center', achter: true });
  else if (s.val > .25) tekst(c, 'helling naar de collector', X(.985), E(1) - 34, { g, kleur: K.vak, lijn: 'right', achter: true });
  else tekst(c, 'geen helling meer', X(.985), E(1) - 34, { g, kleur: K.vak, lijn: 'right', achter: true });
}

export function tekenNmos(c, W, H, s) {
  const m = W < 460 ? 12 : 34, w = W - 2 * m, y0 = 104, h = H - y0 - 10, X = x => m + x * w, Y = y => y0 + y * h, r = W < 460 ? 4 : 5, g = W < 460 ? 12 : 13, loopt = s.id > 1e-5;
  const xs = X((NMOS.s[0] + NMOS.s[1]) / 2) - 8, xd = X((NMOS.d[0] + NMOS.d[1]) / 2) + 8, xg = X(.5);
  for (const [p, d, n] of [[[[xs, 32], [xs, Y(0)]], s.draad.S, 4], [[[xd, Y(0)], [xd, 32]], s.draad.D, 4], [[[xg, y0 - 40], [xg, 24]], s.vgs * 1.4, 2]]) { route(c, p); draadElektronen(c, p, d, n, true); }
  // silicium
  c.fillStyle = K.p; c.fillRect(X(0), Y(0), w, h);
  c.fillStyle = K.leeg; c.beginPath(); c.moveTo(X(0), Y(0)); for (let i = 0; i <= 80; i++) c.lineTo(X(i / 80), Y(s.weg(i / 80))); c.lineTo(X(1), Y(0)); c.fill();
  const z = Math.min(6.5, w / 75); for (const q of boor) ion(c, X(q.x), Y(q.y), z, false, q.y < s.weg(q.x));
  c.fillStyle = K.n; c.strokeStyle = K.inkt; c.lineWidth = 2; for (const [a, b] of [NMOS.s, NMOS.d]) { c.beginPath(); c.roundRect(X(a), Y(0), X(b) - X(a), NMOS.diep * h, [0, 0, 12, 12]); c.fill(); c.stroke(); }
  // het kanaal: een wig die bij de drain smaller is
  const [k0, k1] = s.dikte, a = NMOS.s[1], b = NMOS.d[0]; if (s.overdrive > 0) { c.beginPath(); c.moveTo(X(a), Y(0)); c.lineTo(X(b), Y(0)); c.lineTo(X(b), Y(.015 + .12 * k1)); c.lineTo(X(a), Y(.03 + .12 * k0)); c.fillStyle = '#9dbcf7'; c.fill(); }
  c.strokeRect(X(0), Y(0), w, h);
  // oxide en gate, met plusladingen en veld
  const gx = X(a - .03), gw = X(b + .03) - gx; c.fillStyle = '#fff'; c.fillRect(gx, y0 - 17, gw, 17); c.strokeRect(gx, y0 - 17, gw, 17); c.fillStyle = '#c3ccda'; c.fillRect(gx, y0 - 40, gw, 23); c.strokeRect(gx, y0 - 40, gw, 23);
  const n = s.lading; for (let i = 0; i < n; i++) ion(c, gx + gw * (i + .5) / n, y0 - 28, Math.min(z, gw / n / 2 - 1), true, true);
  if (s.vgs > .15) { c.globalAlpha = klem(s.vgs / 5, .25); for (let i = 0; i < 5; i++) { const x = X(a + (b - a) * (i + .5) / 5); pijl(c, x, y0 + 1, x, Y(Math.max(.12, s.leeg)) , K.veld, 1 + 1.5 * klem(s.vgs / 6)); } c.globalAlpha = 1; }
  for (const d of s.h) gat(c, X(d.x), Y(d.y), r); for (const d of [...s.s, ...s.d]) elektron(c, X(d.x), Y(d.y), r); for (const d of s.k) elektron(c, X(d.x), Y(d.y), r * 1.2);
  pool(c, xs, 20, '−', K.blauw); pool(c, xd, 20, '+', K.rood); if (s.vgs > .15) pool(c, xg, 14, '+', K.rood); else { c.fillStyle = '#fff'; c.beginPath(); c.arc(xg, 14, 11, 0, 7); c.fill(); c.stroke(); tekst(c, '0', xg, 19, { g: 14, lijn: 'center' }); }
  tekst(c, 'source (n)', xs + 14, 48, { g, kleur: K.blauw }); tekst(c, 'drain (n)', xd - 14, 48, { g, kleur: K.blauw, lijn: 'right' }); tekst(c, 'gate', xg + 14, 48, { g }); 
  tekst(c, 'isolerend laagje', xg, y0 - 4, { g: 12, vet: false, lijn: 'center' }); tekst(c, 'p-type silicium', X(.5), H - 18, { g, kleur: K.rood, lijn: 'center', achter: true });
  tekst(c, s.overdrive > 0 ? 'kanaal met elektronen' : s.vgs > .15 ? 'nog geen kanaal' : 'geen veld, geen kanaal', X(.5), Y(NMOS.diep + .2), { g, kleur: s.overdrive > 0 ? K.blauw : K.vak, lijn: 'center', achter: true });
}

/* =====================================================================
   KOPPELING MET DE PROEVEN
   ===================================================================== */
export const LEDLICHT = { rood: '#d92d20', groen: '#17803d', blauw: '#2453d6' };
/** Spanning voor de getekende overgang: in doorlaat volgt hij de berekende stroom, in sper de berekende junctiespanning. */
export const junctieU = r => r.u <= 0 ? r.u : klem(.75 + .06 * Math.log(Math.max(1e-12, r.i) / .006), 0, .75);
export const heeftDragers = id => id === 'diode' || id === 'led' || id === 'bjt' || id === 'mosfet';
export function maakDragers(id) { return id === 'bjt' ? new Npn() : id === 'mosfet' ? new Nmos() : new Junctie({ soort: id }); }
export function zetDragers(id, sim, a, r) {
  if (id === 'bjt') sim.zet({ ic: r.ic, ib: r.ib, u: r.u, state: r.state, base: a.base });
  else if (id === 'mosfet') sim.zet({ vgs: r.vgs, vds: r.vds, id: r.id, overdrive: r.overdrive, threshold: a.threshold });
  else sim.zet({ U: junctieU(r), kleur: LEDLICHT[a.colour] });
}
export function tekenDragers(id, c, W, H, sim) {
  c.clearRect(0, 0, W, H);
  if (id === 'bjt') tekenNpn(c, W, H, sim); else if (id === 'mosfet') tekenNmos(c, W, H, sim); else tekenJunctie(c, W, H, sim, { onder: 'banden', kleur: sim.kleur });
}
/** Wat je ziet, in woorden; ook voor de schermlezer. */
export function vertelDragers(id, r) {
  if (id === 'bjt') return { afsnijding: 'De basis is een heuvel voor elektronen. De heuvel is te hoog: er loopt geen stroom.',
    actief: 'De heuvel is laag. Elektronen steken de dunne basis over en rollen naar de collector. Soms vult een elektron een gat in de basis.',
    verzadiging: 'Er gaan zo veel elektronen door dat de collectorspanning bijna op is. Meer basisstroom geeft geen extra collectorstroom.' }[r.state];
  if (id === 'mosfet') return r.overdrive > 0 ? r.vds > r.overdrive ? 'Het veld van de gate trekt elektronen naar boven. Ze vormen een kanaal. Bij de drain is het kanaal dichtgeknepen, maar elektronen worden daar door het veld overgetrokken.' : 'Het veld van de gate trekt elektronen naar boven. Ze vormen een kanaal van source naar drain.'
    : r.vgs > .15 ? 'Het veld van de gate duwt de gaten weg. Er zijn nog te weinig elektronen voor een kanaal.' : 'Er is geen veld. Tussen source en drain zitten alleen gaten: er loopt geen stroom.';
  if (r.u < -.05) return 'Sperrichting: elektronen en gaten worden weggetrokken van de grens. De grenslaag is breed en er loopt geen stroom.';
  if (r.i > 2e-4) return id === 'led' ? 'Elektronen vullen gaten bij de grens. Bij een deel daarvan komt een foton vrij.' : 'Doorlaatrichting: de drempel is laag. Elektronen steken over en vullen gaten.';
  return 'De spanning is te klein. De drempel is nog te hoog voor de elektronen.';
}
