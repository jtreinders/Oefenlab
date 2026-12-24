/* =====================================================================
   Reactiesnelheidslab – rekenmodel (zonder tekenen, ook te testen met Node)
   Schematisch botsingsmodel: bewegende deeltjes botsen op een vaste stof onderin.
   Een botsing op een deeltje aan de buitenkant kan een reactie geven; er komt dan een gasbelletje vrij.
   Proef 'mg': 2 zuurdeeltjes + 1 metaalatoom (magnesium of ijzer) → metaalion + 1 waterstofmolecuul.
   Proef 'h2o2': 2 H₂O₂ → 2 H₂O + O₂; bruinsteen (katalysator) versnelt dat en raakt niet op.
   Eén getekend deeltje = een hoeveelheid stof; één belletje = een beetje gas. Geen echte aantallen.
   Watermoleculen (oplosmiddel) vullen de vloeistof aan tot een vast aantal deeltjes. Zo zie je bij een
   hoge concentratie méér reagerende deeltjes tussen minder water. Water reageert hier niet.
   Poeder: losse korreltjes die langzaam door de vloeistof zweven. Elke schematische korrel is één bereikbaar modeldeeltje; echte korrels bestaan uit veel atomen.
   ===================================================================== */
export const W = 360, H = 230, BODEM = H - 12;
// v en p zijn kwalitatieve illustratiefactoren, geen werkelijke verhoudingen tussen de deeltjessnelheden.
export const TEMP = {koud: {v: .45, p: .45, t: '10 °C'}, kamer: {v: 1, p: 1, t: '20 °C'}, warm: {v: 2.1, p: 2.1, t: '40 °C'}};
export const STOF = {mg: {p: 1.3, naam: 'magnesium', kleur: '#a9d86e', sym: 'Mg'}, fe: {p: .09, naam: 'ijzer', kleur: '#9aa3ad', sym: 'Fe'}};
export const VLOEISTOF = 66; // aantal bewegende deeltjes in de vloeistof (reagerend + water)
export const R = {a: 6.5, m: 7, k: 7, p: 6, g: 4, w: 4.5, i: 5, z: 6.5};
const GRID = 14; // afstand tussen atomen in de vaste stof

export function standaard() { return {proef: 'mg', stof: 'mg', verdeling: 'lint', conc: 'laag', temp: 'kamer', kat: 'geen'}; }

/* vaste stof als blokjes; poeder = veel kleine blokjes (meer buitenkant) */
/* rooster = 'vierkant' (ijzer) of 'zeshoek' (magnesium: rijen schuiven een half atoom op) */
function vasteStof(kind, blokken, rooster = 'vierkant') {
  const out = []; const n = blokken.length, ruimte = (W - 40) / n;
  blokken.forEach(([bw, bh], i) => { const x0 = 20 + ruimte * (i + .5) - (bw - 1) * GRID / 2;
    for (let gx = 0; gx < bw; gx++) for (let gy = 0; gy < bh; gy++) {
      const zes = rooster === 'zeshoek', sx = zes && gy % 2 ? GRID / 2 : 0, dy = zes ? GRID * .87 : GRID;
      out.push({type: kind, x: x0 + gx * GRID + sx, y: BODEM - 6 - gy * dy, vast: true, ring: 0, gi: i, gx, gy}); } });
  return out;
}
/* poeder: losse korrels verspreid door de onderste twee derde van de vloeistof */
function poeder(kind, n, rng) {
  const out = []; for (let i = 0; i < n; i++) out.push({type: kind, x: 16 + rng() * (W - 32), y: H * .3 + rng() * (BODEM - 10 - H * .3),
    vx: (rng() - .5) * 8, vy: (rng() - .5) * 8, vast: true, zweeft: true, ring: 0, gi: i, gx: 0, gy: 0});
  return out;
}

export class Model {
  constructor(opt = standaard(), rng = Math.random) { this.rng = rng; this.reset(opt); }
  reset(opt) {
    this.opt = Object.assign(standaard(), opt); const o = this.opt; this.t = 0; this.gas = 0; this.P = []; this.punten = [[0, 0]];
    if (o.proef === 'mg') {
      this.P.push(...(o.verdeling === 'poeder' ? poeder('m', 9, this.rng) : vasteStof('m', [[3, 3]], o.stof === 'mg' ? 'zeshoek' : 'vierkant')));
      this.totaal = 9; // 9 M vragen 18 zuurdeeltjes: het zuur is altijd in overmaat
      const na = o.conc === 'hoog' ? 44 : 22; for (let i = 0; i < na; i++) this.voeg('a');
      for (let i = na; i < VLOEISTOF; i++) this.voeg('w');
    } else {
      const korrels = o.kat === 'veel' ? 6 : o.kat === 'weinig' ? 2 : 0;
      this.P.push(...vasteStof('k', Array(korrels).fill([2, 1])));
      const np = o.conc === 'hoog' ? 36 : 18; for (let i = 0; i < np; i++) this.voeg('p');
      for (let i = np; i < 54; i++) this.voeg('w');
      this.totaal = np / 2; // 2 H₂O₂ geven 1 O₂
    }
    this.k0 = this.aantal('k');
  }
  voeg(type) { const p = {type, x: 14 + this.rng() * (W - 28), y: 14 + this.rng() * (BODEM - 60), vx: (this.rng() - .5) * 30, vy: (this.rng() - .5) * 30, a: this.rng() * 6.28, va: (this.rng() - .5) * 1.2, ring: 0}; this.P.push(p); return p; }
  aantal(t) { return this.P.filter(p => p.type === t).length; }
  dichtst(t, x, y, niet = null) { let b = null, bd = 1e9; for (const q of this.P) if (q.type === t && q !== niet) { const d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; b = q; } } return b; }
  /* ligt dit atoom aan de buitenkant van zijn blokje (boven, links of rechts vrij)? */
  buiten(m) { const bezet = (gx, gy) => this.P.some(q => q.type === m.type && q.gi === m.gi && q.gx === gx && q.gy === gy);
    return !bezet(m.gx, m.gy + 1) || !bezet(m.gx - 1, m.gy) || !bezet(m.gx + 1, m.gy); }
  klaar() { return this.opt.proef === 'mg' ? this.aantal('m') === 0 || this.aantal('a') < 2 : this.aantal('p') === 0; }
  step(dt) {
    const o = this.opt, T = TEMP[o.temp], vmax = 40 * T.v, rng = this.rng;
    this.t += dt;
    const vast = this.P.filter(p => p.vast);
    for (const p of [...this.P]) {
      p.ring = Math.max(0, p.ring - dt * .4);
      if (p.zweeft) { // poederkorrel: zweeft langzaam en blijft in de vloeistof
        const vz = 9 * T.v; p.vx += (rng() - .5) * 30 * T.v * dt; p.vy += (rng() - .5) * 30 * T.v * dt;
        const v = Math.hypot(p.vx, p.vy); if (v > vz) { p.vx *= vz / v; p.vy *= vz / v; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < 12) { p.x = 12; p.vx = Math.abs(p.vx); } if (p.x > W - 12) { p.x = W - 12; p.vx = -Math.abs(p.vx); }
        if (p.y < H * .25) { p.y = H * .25; p.vy = Math.abs(p.vy); } if (p.y > BODEM - 8) { p.y = BODEM - 8; p.vy = -Math.abs(p.vy); }
        continue; }
      if (p.vast) continue;
      if (p.type === 'g') { p.y -= 34 * dt; p.x += Math.sin(p.y * .08) * .3; if (p.y < 8) this.P.splice(this.P.indexOf(p), 1); continue; }
      p.vx += (rng() - .5) * 90 * T.v * dt; p.vy += (rng() - .5) * 90 * T.v * dt;
      const v = Math.hypot(p.vx, p.vy); if (v > vmax) { p.vx *= vmax / v; p.vy *= vmax / v; }
      if (v < vmax * .5) { p.vx *= 1.05; p.vy *= 1.05; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      if (p.x < 10) { p.x = 10; p.vx = Math.abs(p.vx); } if (p.x > W - 10) { p.x = W - 10; p.vx = -Math.abs(p.vx); }
      if (p.y < 10) { p.y = 10; p.vy = Math.abs(p.vy); } if (p.y > BODEM - 4) { p.y = BODEM - 4; p.vy = -Math.abs(p.vy); }
      // spontane ontleding van waterstofperoxide: heel langzaam
      if (p.type === 'p' && rng() < .004 * T.p * dt) { this.reactie(p, null); continue; }
      for (const m of vast) { const d = Math.hypot(p.x - m.x, p.y - m.y), min = R[p.type] + R[m.type];
        if (d >= min) continue;
        // botsing: terugkaatsen
        const nx = (p.x - m.x) / (d || 1), ny = (p.y - m.y) / (d || 1); p.x = m.x + nx * min; p.y = m.y + ny * min;
        const dot = p.vx * nx + p.vy * ny; if (dot < 0) { p.vx -= 2 * dot * nx; p.vy -= 2 * dot * ny; }
        if (p.type === 'a' && m.type === 'm' && this.buiten(m) && rng() < 1 - Math.exp(-STOF[o.stof].p * T.p)) { this.reactie(p, m); }
        else if (p.type === 'p' && m.type === 'k' && rng() < 1 - Math.exp(-.9 * T.p)) { this.reactie(p, null, m); }
        break; }
    }
    const last = this.punten[this.punten.length - 1];
    if (this.t - last[0] >= .5) this.punten.push([+this.t.toFixed(2), this.gas]);
  }
  reactie(p, m, k = null) {
    const x = m ? m.x : p.x, y = m ? m.y - 8 : p.y;
    if (m) this.P.splice(this.P.indexOf(m), 1);
    if (k) k.ring = 1;
    if (m) { // 2 HZ + M → M²⁺ + 2 Z⁻ + H₂: twee zuurdeeltjes staan hun H af, het metaal gaat als ion in oplossing
      const p2 = this.dichtst('a', x, y); for (const q of [p, p2]) if (q) q.type = 'z';
      const i = this.voeg('i'); i.x = m.x; i.y = m.y - 12; i.vy = -30; i.ring = 1; }
    if (!m) { // 2 H₂O₂ → 2 H₂O + O₂: het dichtstbijzijnde tweede molecuul doet mee
      const p2 = this.dichtst('p', x, y, p); for (const q of [p, p2]) if (q) { q.type = 'w'; q.ring = 1; } }
    const g = {type: 'g', soort: this.opt.proef === 'mg' ? 'h2' : 'o2', x, y, ring: 1, vast: false};
    this.P.push(g); this.gas++;
  }
}

/* snelle doorrekening zonder tekenen: gas na t seconden (voor tests en de 'voorspel'-feedback) */
export function rekenDoor(opt, tot = 60, dt = 1 / 30, rng = Math.random) {
  const m = new Model(opt, rng); while (m.t < tot && !m.klaar()) m.step(dt); while (m.t < tot) { m.t += .5; m.punten.push([+m.t.toFixed(2), m.gas]); }
  return m;
}
