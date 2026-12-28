// ===== GELUID (zoemer, klik van het relais) =====
const AUDIO = { ctx: null, on: true };
function audioCtx() {
  if (!AUDIO.ctx) { try { AUDIO.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AUDIO.ctx = null; } }
  return AUDIO.ctx;
}
window.addEventListener('pointerdown', () => { const c = audioCtx(); if (c && c.state === 'suspended') c.resume(); }, true);
function clickSound() {
  const c = AUDIO.on && audioCtx(); if (!c || c.state !== 'running') return;
  const n = Math.floor(c.sampleRate * 0.025), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const src = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
  f.type = 'bandpass'; f.frequency.value = 2200; g.gain.value = 0.5;
  src.buffer = buf; src.connect(f); f.connect(g); g.connect(c.destination); src.start();
}
El.prototype.dispose = function () {};

// ===== TRANSISTOR (npn, Ebers-Moll-model) =====
const TRANSTYPES = {
  BC547: { naam: 'BC547 (klein signaal)', bf: 200, br: 3, Is: 1e-14, Imax: 0.1, Pmax: 0.5 },
  BD139: { naam: 'BD139 (vermogen)', bf: 80, br: 3, Is: 1e-13, Imax: 1.5, Pmax: 1.25 },
};
class Transistor extends Mod {
  constructor(x, y) { super(x, y); this.kind = 'BC547'; this.vbe = 0; this.vbc = 0; this.burnt = false; this.heat = 0; this.IC = 0; this.IB = 0; }
  get T() { return [[-50, 0], [50, -36], [50, 36]]; }      // B, C, E
  get socks() { return ['yellow', 'yellow', 'yellow']; }
  get sbox() { return [-50, -42, 54, 42]; }
  get mbox() { return [-62, -52, 62, 52]; }
  get P() { return TRANSTYPES[this.kind]; }
  model(vbe, vbc) {
    const vt = vtAt(ENV.T), P = this.P, ee = Math.exp(Math.min(vbe / vt, 90)), ec = Math.exp(Math.min(vbc / vt, 90));
    const fe = P.Is * (ee - 1), fc = P.Is * (ec - 1), gE = P.Is * ee / vt, gC = P.Is * ec / vt;
    return { IC: fe - fc - fc / P.br, IB: fe / P.bf + fc / P.br, a1: gE, a2: -gC - gC / P.br, b1: gE / P.bf, b2: gC / P.br };
  }
  stamp(S, n) {
    if (this.burnt) return;
    const [b, c, e] = n, m = this.model(this.vbe, this.vbc), v1 = this.vbe, v2 = this.vbc;
    // gelineariseerde stromen die de transistor in lopen: collector (IC), basis (IB), emitter (−IC−IB)
    S.add(c, b, m.a1 + m.a2); S.add(c, e, -m.a1); S.add(c, c, -m.a2); S.b[c] -= m.IC - m.a1 * v1 - m.a2 * v2;
    S.add(b, b, m.b1 + m.b2); S.add(b, e, -m.b1); S.add(b, c, -m.b2); S.b[b] -= m.IB - m.b1 * v1 - m.b2 * v2;
    const e1 = -(m.a1 + m.b1), e2 = -(m.a2 + m.b2), IE = -(m.IC + m.IB);
    S.add(e, b, e1 + e2); S.add(e, e, -e1); S.add(e, c, -e2); S.b[e] -= IE - e1 * v1 - e2 * v2;
    S.G(b, e, 1e-12); S.G(b, c, 1e-12);
  }
  iterate(x, n) {
    if (this.burnt) return false;
    const vt = vtAt(ENV.T), Is = this.P.Is;
    const a = dIter(this, 'vbe', x[n[0]] - x[n[2]], Is, vt), b = dIter(this, 'vbc', x[n[0]] - x[n[1]], Is, vt);
    return a || b;
  }
  post(x, n) {
    this.Vce = x[n[1]] - x[n[2]]; this.Vbe = x[n[0]] - x[n[2]];
    if (this.burnt) { this.IC = this.IB = 0; return; }
    const m = this.model(this.Vbe, x[n[0]] - x[n[1]]); this.IC = m.IC; this.IB = m.IB; this.I = this.IC;
  }
  power() { return this.IC * this.Vce + this.IB * this.Vbe; }
  update(dt) {
    const r = Math.max(this.power() / this.P.Pmax, Math.abs(this.IC) / this.P.Imax);
    this.heat += (r - this.heat) * (1 - Math.exp(-dt / 1.5));
    if (this.heat > 2 && !this.burnt) this.burnt = true;
  }
  paths() {
    return [{ pts: [[-50, 0], [-6, 0]], I: this.IB }, { pts: [[50, -36], [16, -36], [16, -20], [-6, -6]], I: this.IC },
      { pts: [[-6, 6], [16, 20], [16, 36], [50, 36]], I: this.IC + this.IB }];
  }
  value() { return this.kind; }
  symbol(ctx, lw, col) {
    line(ctx, [[-50, 0], [-6, 0]], lw, col); line(ctx, [[-6, -15], [-6, 15]], lw * 1.6, col);
    line(ctx, [[-6, -6], [16, -20], [16, -36], [50, -36]], lw, col);
    line(ctx, [[-6, 6], [16, 20], [16, 36], [50, 36]], lw, col);
    arrowHead(ctx, 14, 18.7, Math.atan2(14, 22), 9, col);
  }
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      this.symbol(ctx, SW, SCH);
      for (const [s, x, y] of [['B', -42, -9], ['C', 40, -46], ['E', 40, 46]]) text(ctx, s, x, y, 10, SCH, 'center', '700');
      return;
    }
    moduleBox(ctx, -62, -52, 124, 97);
    this.symbol(ctx, 2.4, PRINT);
    // TO-92/TO-126-behuizing op de plek van het symbool
    const big = this.kind === 'BD139';
    if (big) { rr(ctx, -10, -15, 22, 30, 3); fs(ctx, this.burnt ? '#3a2a22' : '#25282d', 1.8); ctx.beginPath(); ctx.arc(1, -7, 3, 0, 7); ctx.fillStyle = '#8a9096'; ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(-8, -12); ctx.lineTo(6, -12); ctx.arc(6, 0, 12, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-8, 12); ctx.closePath(); fs(ctx, this.burnt ? '#3a2a22' : '#25282d', 1.8); }
    if (this.heat > 1 && !this.burnt) { ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fillStyle = `rgba(255,70,0,${Math.min(.5, (this.heat - 1) * .5)})`; ctx.fill(); }
    for (const [s, x, y] of [['B', -50, -14], ['C', 34, -36], ['E', 34, 36]]) text(ctx, s, x, y, 10, PRINT, 'center', '700');
    text(ctx, this.kind, -30, 34, 9, PRINT, 'center', '700');
    this.T.forEach((t, i) => socket(ctx, t[0], t[1], this.socks[i]));
  }
  edit() {
    return [
      { kind: 'select', label: 'Type', options: Object.entries(TRANSTYPES).map(([k, t]) => [k, t.naam]), get: () => this.kind, set: v => { this.kind = v; this.vbe = this.vbc = 0; } },
      { kind: 'info', text: () => this.burnt ? '' : `npn · stroomversterking ≈ ${this.P.bf} · max. ${nlNum(this.P.Imax)} A` },
      { kind: 'button', label: 'Nieuwe transistor', show: () => this.burnt, click: () => { this.burnt = false; this.heat = 0; this.vbe = this.vbc = 0; } },
      { kind: 'warn', text: () => this.burnt ? 'Doorgebrand: te grote stroom of te veel vermogen!' : this.heat > 1 ? 'Wordt te heet!' : '' },
    ];
  }
  props() { return { kind: this.kind }; }
}
Transistor.prototype.type = 'transistor'; Transistor.prototype.naam = 'Transistor';

// ===== RELAIS (spoel 5 V, met vrijloopdiode; contacten NO / NC / COM) =====
class Relay extends Mod {
  constructor(x, y) { super(x, y); this.on = false; this.Vd = 0; this.Ic = 0; this.Ik = 0; }
  get T() { return [[-60, -32], [-60, 32], [10, -38], [60, -38], [60, 32]]; }   // +, −, NO, NC, COM
  get socks() { return ['red', 'black', 'yellow', 'yellow', 'yellow']; }
  get sbox() { return [-62, -46, 64, 44]; }
  get mbox() { return [-74, -52, 74, 50]; }
  get Rs() { return 70; }
  stamp(S, n) {
    S.G(n[0], n[1], 1 / this.Rs);
    dStamp(S, n[1], n[0], this.Vd, 1e-9, 1.68 * vtAt(ENV.T));       // vrijloopdiode over de spoel
    S.G(n[4], n[this.on ? 2 : 3], 1 / 0.01);
  }
  iterate(x, n) { return dIter(this, 'Vd', x[n[1]] - x[n[0]], 1e-9, 1.68 * vtAt(ENV.T)); }
  post(x, n) {
    this.U = x[n[0]] - x[n[1]]; this.Ic = this.U / this.Rs; this.Id = dI(-this.U, 1e-9, 1.68 * vtAt(ENV.T));
    this.Ik = (x[n[4]] - x[n[this.on ? 2 : 3]]) / 0.01; this.I = this.Ic;
  }
  power() { return this.U * (this.Ic - this.Id); }
  update() {
    const a = Math.abs(this.Ic);
    if (!this.on && a > 0.054) { this.on = true; clickSound(); }          // aantrekken bij ≈ 3,8 V
    else if (this.on && a < 0.021) { this.on = false; clickSound(); }     // afvallen bij ≈ 1,5 V
  }
  paths() {
    const blade = this.on ? [[40, 10], [24, -14], [24, -38], [10, -38]] : [[40, 10], [56, -14], [56, -38], [60, -38]];
    return [{ pts: [[-60, -32], [-40, -32], [-40, 32], [-60, 32]], I: this.Ic },
      { pts: [[-60, 32], [-22, 32], [-22, -32], [-60, -32]], I: this.Id },
      { pts: [[60, 32], [40, 32], ...blade], I: this.Ik }];
  }
  symbol(ctx, lw, col, schema) {
    // spoel (BINAS: rechthoek met schuine streep) tussen + en −
    line(ctx, [[-60, -32], [-40, -32], [-40, -14]], lw, col); line(ctx, [[-40, 14], [-40, 32], [-60, 32]], lw, col);
    ctx.fillStyle = schema ? '#fff' : 'rgba(255,255,255,.6)'; ctx.fillRect(-48, -14, 16, 28); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.strokeRect(-48, -14, 16, 28);
    line(ctx, [[-48, 14], [-32, -14]], lw * .8, col);
    // vrijloopdiode
    line(ctx, [[-40, -32], [-22, -32], [-22, -8]], lw * .8, col); line(ctx, [[-22, 8], [-22, 32], [-40, 32]], lw * .8, col);
    ctx.save(); ctx.translate(-22, 0); ctx.rotate(-Math.PI / 2); ctx.scale(.6, .6); diodeSym(ctx, lw * 1.4, -12, 10); ctx.restore();
    // contacten
    line(ctx, [[60, 32], [40, 32], [40, 12]], lw, col);
    line(ctx, [[24, -12], [24, -38], [10, -38]], lw, col); line(ctx, [[56, -12], [56, -38], [60, -38]], lw, col);
    line(ctx, [[40, 10], this.on ? [24, -10] : [56, -10]], lw, col);
    oc(ctx, 40, 10, 3.5, lw * .7); oc(ctx, 24, -12, 3.5, lw * .7); oc(ctx, 56, -12, 3.5, lw * .7);
    ctx.setLineDash([4, 3]); line(ctx, [[-32, 0], [this.on ? 33 : 47, 0]], lw * .6, col); ctx.setLineDash([]);
  }
  draw(ctx) {
    const sch = VIEW.mode === 'schema';
    if (sch) {
      this.symbol(ctx, SW, SCH, true);
      text(ctx, 'NO', 20, -46, 9, SCH, 'center', '700'); text(ctx, 'NC', 52, -46, 9, SCH, 'center', '700'); text(ctx, 'COM', 52, 42, 9, SCH, 'center', '700');
      return;
    }
    moduleBox(ctx, -74, -52, 148, 95);
    this.symbol(ctx, 2.4, PRINT, false);
    rr(ctx, -12, -34, 30, 18, 3); fs(ctx, '#202327', 1.8);       // het relais zelf
    text(ctx, '5 V', 3, -25, 7, '#c9ced4', 'center', '700');
    text(ctx, '+5 V DC', -40, -44, 8, PRINT, 'center', '700'); text(ctx, 'NO', -1, -38, 8.5, PRINT, 'right', '700');
    text(ctx, 'NC', 49, -38, 8.5, PRINT, 'right', '700'); text(ctx, 'COM', 40, 41, 8.5, PRINT, 'center', '700');
    text(ctx, 'Max. 8 A', 10, 41, 7.5, PRINT, 'center', '600');
    this.T.forEach((t, i) => socket(ctx, t[0], t[1], this.socks[i]));
  }
  edit() {
    return [
      { kind: 'info', text: () => 'Spoel 5 V (70 Ω): trekt aan bij ≈ 3,8 V, valt af bij ≈ 1,5 V. Contacten COM–NO (maak) en COM–NC (verbreek), max. 8 A.' },
      { kind: 'beeld', maak: () => window.relaisBeeld.svg(), zet: el => window.relaisBeeld.zet(el, this.on, this.Ic) },
      { kind: 'info', text: () => this.on ? 'Relais aangetrokken: COM–NO dicht.' : 'Relais in rust: COM–NC dicht.' },
    ];
  }
}
Relay.prototype.type = 'relais'; Relay.prototype.naam = 'Relais';

// ===== ZOEMER (actieve piëzozoemer, met polariteit) =====
class Buzzer extends Mod {
  constructor(x, y) { super(x, y); this.fwd = true; this.loud = 0; this.osc = null; this.gain = null; this.ph2 = 0; }
  get socks() { return ['red', 'black']; }
  get R() { return this.fwd ? 250 : 5e6; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.R); }
  iterate(x, n) { const f = x[n[0]] - x[n[1]] >= 0; if (f !== this.fwd) { this.fwd = f; return true; } return false; }
  cur(U) { return U / this.R; }
  update(dt) {
    this.loud = this.U > 1.5 ? clamp((this.U - 1.5) / 10, 0.08, 1) : 0;
    this.ph2 = (this.ph2 + dt * 6) % 1;
    const c = audioCtx(); if (!c) return;
    if (!this.osc && this.loud > 0 && AUDIO.on && c.state === 'running') {
      this.osc = c.createOscillator(); this.gain = c.createGain(); this.osc.type = 'square'; this.osc.frequency.value = 2700;
      this.gain.gain.value = 0; this.osc.connect(this.gain); this.gain.connect(c.destination); this.osc.start();
    }
    if (this.gain) this.gain.gain.setTargetAtTime(AUDIO.on ? this.loud * 0.05 : 0, c.currentTime, 0.01);
  }
  dispose() { if (this.osc) { try { this.osc.stop(); } catch (e) {} this.osc = null; this.gain = null; } }
  label() { return '3–24 V ⎓'; }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-10, 0]], lw, SCH); line(ctx, [[-10, -12], [-10, 12]], lw, SCH);
    ctx.beginPath(); ctx.moveTo(-3, -12); ctx.arc(-3, 0, 12, -Math.PI / 2, Math.PI / 2); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.stroke();
    line(ctx, [[9, 0], [50, 0]], lw, SCH);
  }
  get pw() { return 17; }
  part(ctx) {
    if (this.loud > 0) for (let k = 0; k < 3; k++) {
      const r = 18 + ((k / 3 + this.ph2) % 1) * 22, a = (1 - ((k / 3 + this.ph2) % 1)) * 0.7 * Math.min(1, this.loud * 2 + .3);
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(0, -20, r, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); ctx.lineWidth = 2; ctx.strokeStyle = `rgba(52,120,192,${a})`; ctx.stroke(); }
    }
    ctx.beginPath(); ctx.arc(0, -20, 15, 0, 7); fs(ctx, '#1f2226', 1.8);
    ctx.beginPath(); ctx.arc(0, -20, 3, 0, 7); ctx.fillStyle = '#555b62'; ctx.fill();
    text(ctx, '+', -10, -30, 8, '#c9ced4', 'center', '700');
  }
  edit() { return [{ kind: 'info', text: () => this.fwd ? 'Zoemt vanaf ongeveer 1,5 V. Let op + en −.' : 'Verkeerd om aangesloten: de zoemer werkt niet.' }]; }
}
Buzzer.prototype.type = 'zoemer'; Buzzer.prototype.naam = 'Zoemer';

// ===== MAGNEET en REEDCONTACT =====
class Magnet extends El {
  get T() { return []; }
  get box() { return [-46, -13, 46, 13]; }
  stamp() {} post() {}
  power() { return null; }
  draw(ctx) {
    const sch = VIEW.mode === 'schema';
    rr(ctx, -45, -12, 45, 24, 3); fs(ctx, sch ? '#f1b8b2' : '#d93a2b', 2);
    rr(ctx, 0, -12, 45, 24, 3); fs(ctx, sch ? '#bfe3c6' : '#2f9e55', 2);
    text(ctx, 'N', -22, 1, 14, '#fff', 'center', '700'); text(ctx, 'Z', 22, 1, 14, '#fff', 'center', '700');
    if (sch) { text(ctx, 'N', -22, 1, 14, SCH, 'center', '700'); text(ctx, 'Z', 22, 1, 14, SCH, 'center', '700'); }
  }
  edit() { return [{ kind: 'info', text: () => 'Sleep de magneet naar een reedcontact.' }]; }
}
Magnet.prototype.type = 'magneet'; Magnet.prototype.naam = 'Magneet';

class Reed extends Mod {
  constructor(x, y) { super(x, y); this.closed = false; }
  stamp(S, n) { if (this.closed) S.G(n[0], n[1], 1 / 0.05); }
  cur(U) { return this.closed ? U / 0.05 : 0; }
  realPaths() { return this.closed ? [{ pts: [[-50, -20], [50, -20]], I: this.I }] : []; }
  symPaths() { return this.closed ? [{ pts: [[-50, 0], [50, 0]], I: this.I }] : []; }
  update() { // dichtbij een magneet sluiten de tongetjes (met hysterese)
    const c = this.w(0, -20); let d = 1e9;
    for (const m of Circuit.elements) if (m instanceof Magnet) d = Math.min(d, Math.hypot(m.x - c.x, m.y - c.y));
    if (!this.closed && d < 85) this.closed = true; else if (this.closed && d > 105) this.closed = false;
  }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-22, 0]], lw, SCH); line(ctx, [[22, 0], [50, 0]], lw, SCH);
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw * .8; ctx.strokeStyle = SCH; ctx.stroke();
    line(ctx, [[-16, 2], this.closed ? [16, 2] : [14, -6]], lw, SCH);
  }
  get pw() { return 27; }
  part(ctx) {
    rr(ctx, -27, -28, 54, 16, 7); ctx.fillStyle = 'rgba(214,234,246,.85)'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = OL; ctx.stroke();
    const g = this.closed ? 0 : 2.5;
    line(ctx, [[-27, -20], [4, -20 - g]], 2.2, '#8b8f94'); line(ctx, [[-4, -20 + g], [27, -20]], 2.2, '#8b8f94');
  }
  edit() { return [{ kind: 'info', text: () => this.closed ? 'Gesloten door het magneetveld.' : 'Open. Breng een magneet in de buurt.' }]; }
}
Reed.prototype.type = 'reedcontact'; Reed.prototype.naam = 'Reedcontact';

// ===== ELEKTROMOTOR (gelijkstroom, met tegen-emk) =====
// U = I·R + k·ω ;  J·dω/dt = k·I − b·ω − wrijving − belasting
class Motor extends Mod {
  constructor(x, y) { super(x, y); this.w_ = 0; this.load = 0; this.vis = 0; }
  get socks() { return ['red', 'black']; }
  get nVars() { return 1; }
  get Ra() { return 3; } get km() { return 0.005; }
  stamp(S, n, k) { S.V(n[0], n[1], k, this.km * this.w_, this.Ra); }
  post(x, n, k) { this.U = x[n[0]] - x[n[1]]; this.I = x[NN() + k]; }
  update(dt) {
    const J = 1.25e-6, b = 5.5e-7, ts = 2e-4, N = 10, h = dt / N;
    for (let i = 0; i < N; i++) {
      const Tm = this.km * this.I, Tl = this.load * 0.006;
      if (Math.abs(this.w_) < 0.5 && Math.abs(Tm) <= ts + Tl) { this.w_ = 0; continue; }
      const dir = this.w_ !== 0 ? Math.sign(this.w_) : Math.sign(Tm);
      this.w_ += (Tm - b * this.w_ - (ts + Tl) * dir) / J * h;
    }
    this.vis = (this.vis + clamp(this.w_ * 0.05, -40, 40) * dt) % (2 * Math.PI);
  }
  get rpm() { return Math.abs(this.w_) * 60 / (2 * Math.PI); }
  legend() {}
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-16, 0]], lw, SCH); line(ctx, [[16, 0], [50, 0]], lw, SCH);
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.stroke();
    text(ctx, 'M', 0, 1, 16, SCH, 'center', '700');
  }
  get pw() { return 24; }
  part(ctx) {
    const g = ctx.createLinearGradient(0, -32, 0, -8); g.addColorStop(0, '#eef0f2'); g.addColorStop(.5, '#b4bac0'); g.addColorStop(1, '#7c838a');
    rr(ctx, -24, -32, 40, 24, 5); fs(ctx, g, 1.8);
    rr(ctx, 16, -26, 6, 12, 2); fs(ctx, '#3a3f45', 1.4);
    // schijf met wieken (draait mee)
    const cx = 30, cy = 14;
    line(ctx, [[19, -20], [cx, cy]], 3, '#7c838a');
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, 7); fs(ctx, '#f6f7f8', 1.6);
    for (let k = 0; k < 3; k++) {
      const a = this.vis + k * 2 * Math.PI / 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 14, a - 0.35, a + 0.35); ctx.closePath(); ctx.fillStyle = k ? '#3478C0' : '#e0261b'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 7); fs(ctx, '#444', 1);
    ctx.save(); ctx.translate(-30, 14); ctx.scale(.5, .5); this.sym(ctx, 4); ctx.restore();
  }
  value() { return Math.round(this.rpm) + ' omw/min'; }
  edit() {
    return [
      { kind: 'slider', label: 'Afremmen', min: 0, max: 1, step: 0.05, get: () => this.load, set: v => this.load = v, fmt: v => Math.round(v * 100) + ' %' },
      { kind: 'info', text: () => 'Toerental: ' + Math.round(this.rpm) + ' omw/min' },
    ];
  }
  props() { return { load: this.load }; }
}
Motor.prototype.type = 'motor'; Motor.prototype.naam = 'Elektromotor';
Motor.prototype.power = function () { return this.U * this.I; };

// ===== DIGITALE METERS (eenvoudig, zoals bij PhET) =====
// Stroommeter: in serie, bijna geen weerstand (0,001 Ω). Spanningsmeter: parallel, 10 MΩ.
class DigiMeter extends El {
  get T() { return [[-50, 0], [50, 0]]; }
  get box() { return VIEW.mode === 'schema' ? [-50, -20, 50, 40] : [-50, -24, 50, 24]; }
  get showOpen() { return true; }
  get R() { return this.isA ? 0.001 : 1e7; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.R); }
  post(x, n) { this.U = x[n[0]] - x[n[1]]; this.I = this.U / this.R; }
  power() { return null; }
  get reading() { return this.isA ? this.I : this.U; }
  disp() {
    const v = this.reading, a = Math.abs(v);
    if (!this._n || this._n.some(n => Sol.nodeCount[n] < 2)) return '—';
    const s = a < 9.995 ? nlFix(v, 2) : nlFix(v, 1);
    return (this.isA && a < 1 ? nlFix(v, 3) : s) + (this.isA ? ' A' : ' V');
  }
  paths() { // de elektronen verdwijnen onder de behuizing (het display blijft leesbaar)
    return VIEW.mode === 'schema' ? [{ pts: [[-50, 0], [-17, 0]], I: this.I }, { pts: [[17, 0], [50, 0]], I: this.I }]
      : [{ pts: [[-50, 0], [-38, 0]], I: this.I }, { pts: [[38, 0], [50, 0]], I: this.I }];
  }
  draw(ctx) {
    const u = this.isA ? 'A' : 'V';
    if (VIEW.mode === 'schema') {
      line(ctx, [[-50, 0], [-17, 0]], SW, SCH); line(ctx, [[17, 0], [50, 0]], SW, SCH);
      ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = SW; ctx.strokeStyle = SCH; ctx.stroke();
      text(ctx, u, 0, 1, 17, SCH, 'center', '700');
      rr(ctx, -30, 22, 60, 17, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = '#9aa6b2'; ctx.stroke();
      text(ctx, this.disp(), 0, 31, 10.5, SCH, 'center', '700');
      return;
    }
    // eindplaatjes waar de stroom doorheen gaat
    for (const s of [-1, 1]) { rr(ctx, s * 50 - (s > 0 ? 14 : 0), -12, 14, 24, 3); fs(ctx, this.isA ? '#c9ced4' : (s < 0 ? '#d93a2b' : '#2b2f35'), 1.6); }
    rr(ctx, -38, -24, 76, 48, 8); fs(ctx, '#F3AD35', 2);
    text(ctx, this.isA ? 'Stroom' : 'Spanning', 0, -13, 10, '#213B5B', 'center', '700');
    rr(ctx, -30, -4, 60, 21, 5); fs(ctx, '#ffffff', 1.6);
    text(ctx, this.disp(), 0, 7, 12, '#14212d', 'center', '700');
    text(ctx, '+', -43, 1, 11, this.isA ? '#c0221a' : '#fff', 'center', '700'); text(ctx, '−', 43, 0, 11, this.isA ? '#14212d' : '#fff', 'center', '700');
  }
  edit() {
    return [{ kind: 'info', text: () => this.isA
      ? 'Digitale stroommeter: in serie zetten. Stroom van + naar − door de meter geeft een positief getal; andersom een min-teken.'
      : 'Digitale spanningsmeter: parallel zetten, rood = +, zwart = −.' }];
  }
}
class DigiAmp extends DigiMeter {} DigiAmp.prototype.isA = true; DigiAmp.prototype.type = 'dstroom'; DigiAmp.prototype.naam = 'Stroommeter (digitaal)';
class DigiVolt extends DigiMeter {} DigiVolt.prototype.isA = false; DigiVolt.prototype.type = 'dspanning'; DigiVolt.prototype.naam = 'Spanningsmeter (digitaal)';

// ===== VOORWERPEN TESTEN (geleider of isolator?) =====
// Alledaagse voorwerpen die je in een stroomkring zet. De weerstanden zijn ruwe schattingen van de orde van grootte
// (stukje van een paar centimeter tussen twee krokodillenklemmen). Ze tonen het verschil geleider / matige geleider / isolator.
const VOORWERPEN = {
  v_munt:      { naam: 'Munt',           R: 0.002 },  // koper-nikkellegering
  v_paperclip: { naam: 'Paperclip',      R: 0.03 },   // staaldraad
  v_folie:     { naam: 'Aluminiumfolie', R: 0.01 },
  v_stift:     { naam: 'Potloodstift',   R: 15 },     // grafiet (en klei): geleidt, maar matig; lampje brandt zwak
  v_gum:       { naam: 'Gum',            R: 1e12 },
  v_liniaal:   { naam: 'Plastic liniaal', R: 1e14 },
};
class Voorwerp extends El {
  get T() { return [[-50, 0], [50, 0]]; }
  get box() { return [-50, -18, 50, 18]; }
  get R() { return VOORWERPEN[this.type].R; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.R); }
  post(x, n) { this.U = x[n[0]] - x[n[1]]; this.I = this.U / this.R; }
  paths() { return [{ pts: [[-50, 0], [50, 0]], I: this.I }]; }
  value() { return this.R >= 1e9 ? 'R heel groot' : 'R ≈ ' + fmtR(this.R); }
  get halfW() { return { v_munt: 15, v_gum: 23 }[this.type] || 31; }   // waar de klem het voorwerp vastpakt
  clip(ctx, s) { // krokodillenklem aan één kant
    const x = s * this.halfW;
    if (VIEW.mode === 'schema') { line(ctx, [[s * 50, 0], [x, 0]], SW, SCH); return; }
    lead(ctx, [[s * 50, 0], [x + s * 4, 0]]);
    rr(ctx, x + (s > 0 ? -2 : -8), -5, 10, 10, 2); fs(ctx, '#b9bdc2', 1.4);
  }
  draw(ctx) {
    this.clip(ctx, -1); this.clip(ctx, 1);
    const t = this.type;
    if (t === 'v_munt') {
      const g = ctx.createRadialGradient(-5, -5, 2, 0, 0, 17); g.addColorStop(0, '#ffe58a'); g.addColorStop(1, '#c7962a');
      ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); fs(ctx, g, 1.8);
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(120,80,10,.6)'; ctx.stroke();
      text(ctx, '€', 0, 1, 12, '#7a5410', 'center', '700');
    } else if (t === 'v_paperclip') {
      ctx.beginPath();
      ctx.moveTo(-14, 6); ctx.lineTo(24, 6); ctx.arc(24, 0, 6, Math.PI / 2, -Math.PI / 2, true); ctx.lineTo(-24, -6);
      ctx.arc(-24, 1, 7, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(18, 8 - 0); ctx.moveTo(-28, -0.5);
      ctx.lineWidth = 2.6; ctx.strokeStyle = '#7d8590'; ctx.lineCap = 'round'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(16, 2); ctx.arc(16, -1, 3, Math.PI / 2, -Math.PI / 2, true); ctx.lineTo(-8, -4);
      ctx.lineWidth = 2.6; ctx.stroke();
    } else if (t === 'v_folie') {
      ctx.beginPath(); ctx.moveTo(-30, -7);
      for (let x = -30; x <= 30; x += 6) ctx.lineTo(x, -7 + (x / 6 % 2 ? 2 : -1));
      for (let x = 30; x >= -30; x -= 6) ctx.lineTo(x, 7 + (x / 6 % 2 ? -1 : 2));
      ctx.closePath();
      const g = ctx.createLinearGradient(0, -9, 0, 9); g.addColorStop(0, '#f4f6f8'); g.addColorStop(.5, '#b9c0c8'); g.addColorStop(1, '#e8ebee'); fs(ctx, g, 1.4);
      for (let x = -24; x <= 24; x += 12) line(ctx, [[x, -5], [x + 4, 5]], 1, 'rgba(255,255,255,.8)');
    } else if (t === 'v_stift') {
      const g = ctx.createLinearGradient(0, -4, 0, 4); g.addColorStop(0, '#8b9096'); g.addColorStop(.4, '#4a4e54'); g.addColorStop(1, '#2c2f33');
      rr(ctx, -32, -3.5, 64, 7, 3); fs(ctx, g, 1.2);
    } else if (t === 'v_gum') {
      rr(ctx, -24, -12, 48, 24, 4); fs(ctx, '#f6b3c4', 1.8);
      rr(ctx, 0, -12, 24, 24, 4); fs(ctx, '#7fa8de', 1.8);
    } else if (t === 'v_liniaal') {
      rr(ctx, -32, -11, 64, 22, 2); fs(ctx, 'rgba(186,220,245,.85)', 1.6);
      for (let x = -28; x <= 28; x += 4) line(ctx, [[x, -11], [x, x % 20 === 0 ? -3 : -7]], 1, '#22364D');
    }
  }
  edit() { return [{ kind: 'info', text: () => 'Zet dit voorwerp in een stroomkring met een lampje. Brandt het lampje fel, zwak of niet?' }]; }
}
for (const [type, v] of Object.entries(VOORWERPEN)) {
  const Cls = class extends Voorwerp {}; Cls.prototype.type = type; Cls.prototype.naam = v.naam; VOORWERPEN[type].Cls = Cls;
}

// ===== SPANNINGSMETER MET MEETPENNEN =====
// Ideale spanningsmeter (geen stroom). De rode en de zwarte meetpen raak je los tegen een aansluiting of een draad.
// Er hoeft niets aangesloten te worden: handig om snel te meten. U = V(rood) − V(zwart).
class ProbeMeter extends El {
  constructor(x, y) { super(x, y); this.pr = { x: x - 60, y: y + 80 }; this.pk = { x: x + 60, y: y + 80 }; this.U = null; }
  get T() { return []; }
  get box() { return [-38, -26, 38, 26]; }
  get canRotate() { return false; }
  get onTop() { return true; }
  power() { return null; }
  probes() { return [{ key: 'pr', p: this.pr, kleur: '#d93a2b' }, { key: 'pk', p: this.pk, kleur: '#2b2f35' }]; }
  // het kastje verschuiven: pennen die nergens tegenaan zitten gaan mee, pennen op de schakeling blijven staan
  move(dx, dy) { this.x += dx; this.y += dy; for (const q of [this.pr, this.pk]) if (voltageAt(q) == null) { q.x += dx; q.y += dy; } }
  update() { const a = voltageAt(this.pr), b = voltageAt(this.pk); this.U = a == null || b == null ? null : a - b; }
  get reading() { return this.U == null ? 0 : this.U; }
  disp() { if (this.U == null) return '—'; const a = Math.abs(this.U); return (a < 9.995 ? nlFix(this.U, 2) : nlFix(this.U, 1)) + ' V'; }
  value() { return ''; }
  draw(ctx) {
    // snoertjes naar de pennen (in wereldcoördinaten, het kastje draait niet)
    for (const [k, pen] of [[-1, this.pr], [1, this.pk]]) {
      const sx = k * 22, sy = 26, ex = pen.x - this.x, ey = pen.y - this.y;
      // de pen wijst schuin naar beneden-binnen op het punt dat hij aanraakt; het snoer komt van boven
      const ang = Math.atan2(ey - sy, ex - sx), hx = ex - 52 * Math.cos(ang), hy = ey - 52 * Math.sin(ang);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx, sy + 50, hx - 30 * Math.cos(ang), hy - 30 * Math.sin(ang), hx, hy);
      ctx.lineWidth = 3; ctx.strokeStyle = k < 0 ? '#c0221a' : '#1d1f22'; ctx.lineCap = 'round'; ctx.stroke();
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang);
      rr(ctx, -52, -6, 38, 12, 5); fs(ctx, k < 0 ? '#d93a2b' : '#2b2f35', 1.6);
      rr(ctx, -18, -4.5, 6, 9, 2); fs(ctx, k < 0 ? '#a51c12' : '#111', 1.2);
      ctx.beginPath(); ctx.moveTo(-12, -2.2); ctx.lineTo(0, 0); ctx.lineTo(-12, 2.2); ctx.closePath(); fs(ctx, '#c4c9ce', 1);
      ctx.restore();
    }
    if (VIEW.mode === 'schema') {
      ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = SW; ctx.strokeStyle = SCH; ctx.stroke();
      text(ctx, 'V', 0, 1, 17, SCH, 'center', '700');
      rr(ctx, -30, -44, 60, 17, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = '#9aa6b2'; ctx.stroke();
      text(ctx, this.disp(), 0, -35, 10.5, SCH, 'center', '700');
      return;
    }
    rr(ctx, -38, -26, 76, 52, 8); fs(ctx, '#F3AD35', 2);
    text(ctx, 'Spanning', 0, -15, 10, '#213B5B', 'center', '700');
    rr(ctx, -30, -6, 60, 21, 5); fs(ctx, '#ffffff', 1.6);
    text(ctx, this.disp(), 0, 5, 12, '#14212d', 'center', '700');
    ctx.beginPath(); ctx.arc(-22, 21, 3.5, 0, 7); ctx.fillStyle = '#c0221a'; ctx.fill();
    ctx.beginPath(); ctx.arc(22, 21, 3.5, 0, 7); ctx.fillStyle = '#1d1f22'; ctx.fill();
  }
  edit() {
    return [{ kind: 'info', text: () => this.U == null
      ? 'Sleep de rode en de zwarte meetpen tegen een aansluiting of een draad.'
      : 'Rode pen = +, zwarte pen = −. De meter meet de spanning tussen de twee punten.' }];
  }
  props() { return { pr: { ...this.pr }, pk: { ...this.pk } }; }
}
ProbeMeter.prototype.type = 'meetpennen'; ProbeMeter.prototype.naam = 'Spanningsmeter met meetpennen';
// spanning van het knooppunt op plek p: een aansluiting in de buurt, of een draad waar de pen op ligt
function voltageAt(p) {
  if (!Sol.x) return null;
  const els = Circuit.elements, tol = CFG.snapPx / cam.s;
  let best = null, bd = tol;
  for (const e of els) (e._t || []).forEach((t, i) => { const d = Math.hypot(p.x - t.x, p.y - t.y); if (d < bd) { bd = d; best = Sol.x[e._n[i]]; } });
  if (best != null) return best;
  for (let i = els.length - 1; i >= 0; i--) {
    const w = els[i]; if (!(w instanceof Wire) || !w.hit(p.x, p.y, 4 / cam.s)) continue;
    const L = Math.hypot(w.b.x - w.a.x, w.b.y - w.a.y) || 1, f = clamp(Math.hypot(p.x - w.a.x, p.y - w.a.y) / L, 0, 1);
    return Sol.x[w._n[0]] * (1 - f) + Sol.x[w._n[1]] * f;
  }
  return null;
}

// ===== GEREEDSCHAPSKIST =====
const GROUPS_BASIS = [
  ['', ['draad']],
  ['Bronnen', ['batterij']],
  ['Lampjes en weerstanden', ['lamp', 'weerstand']],
  ['Schakelen', ['schakelaar']],
  ['Voorwerpen testen', Object.keys(VOORWERPEN)],
  ['Meters', ['meetpennen', 'dstroom', 'dspanning']],
];
const GROUPS = [
  ['', ['draad']],
  ['Bronnen', ['batterij', 'voeding', 'stroombron', 'zonnecel']],
  ['Weerstanden en lampjes', ['lamp', 'weerstand', 'schuifweerstand', 'weerstandsdraad']],
  ['Schakelen en beveiligen', ['schakelaar', 'wisselschakelaar', 'drukknop', 'reedcontact', 'magneet', 'zekering']],
  ['Halfgeleiders en sensoren', ['diode', 'led', 'transistor', 'ldr', 'ntc', 'ptc', 'condensator']],
  ['Sturen en uitvoer', ['relais', 'zoemer', 'motor']],
  ['Voorwerpen testen', Object.keys(VOORWERPEN)],
  ['Meters', ['ampmeter', 'voltmeter', 'dstroom', 'dspanning', 'meetpennen']],
];
const TYPES = [
  ['draad', Wire], ['batterij', Battery], ['voeding', Supply], ['stroombron', CurrentSource], ['zonnecel', Solar], ['lamp', Lamp], ['weerstand', Resistor],
  ['schuifweerstand', Rheostat], ['weerstandsdraad', ResWire], ['schakelaar', Switch], ['wisselschakelaar', Toggle],
  ['drukknop', PushBtn], ['reedcontact', Reed], ['magneet', Magnet], ['zekering', Fuse], ['diode', Diode], ['led', LED],
  ['transistor', Transistor], ['ldr', LDR], ['ntc', NTC], ['ptc', PTC], ['condensator', Capacitor],
  ['relais', Relay], ['zoemer', Buzzer], ['motor', Motor], ['ampmeter', AmpMeter], ['voltmeter', VoltMeter], ['dstroom', DigiAmp], ['dspanning', DigiVolt],
  ['meetpennen', ProbeMeter], ...Object.entries(VOORWERPEN).map(([t, v]) => [t, v.Cls]),
];
const TYPEMAP = Object.fromEntries(TYPES);
