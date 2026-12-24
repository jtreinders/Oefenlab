// ===== OMGEVING (temperatuur en licht, in te stellen in het paneel rechts) =====
const ENV = { T: 20, lux: 300 };
const vtAt = Tc => 8.617e-5 * (Tc + 273.15);          // thermische spanning kT/q

// ===== PN-OVERGANG (diode-model, Newton-iteratie) =====
// I = Is·(e^(U/nVt) − 1). Rond het werkpunt wordt de diode vervangen door een geleiding g plus een stroombron.
function pnjlim(vnew, vold, vt, vcrit) { // begrenst de stap per iteratie (zoals in SPICE)
  if (vnew > vcrit && Math.abs(vnew - vold) > 2 * vt) {
    if (vold > 0) { const arg = 1 + (vnew - vold) / vt; vnew = arg > 0 ? vold + vt * Math.log(arg) : vcrit; }
    else vnew = vt * Math.log(Math.max(vnew / vt, 1e-30));
  }
  return vnew;
}
const dI = (V, Is, nvt) => Is * (Math.exp(Math.min(V / nvt, 90)) - 1);
function dStamp(S, a, c, Vd, Is, nvt) {
  const e = Math.exp(Math.min(Vd / nvt, 90)), Id = Is * (e - 1), g = Is * e / nvt + 1e-12;
  S.G(a, c, g); S.I(a, c, Id - g * Vd);
}
function dIter(o, key, Vnew, Is, nvt) {
  const vcrit = nvt * Math.log(nvt / (Math.SQRT2 * Is)), old = o[key], v = pnjlim(Vnew, old, nvt, vcrit);
  o[key] = v; return Math.abs(v - old) > 1e-6;
}
const fmtP = P => Math.abs(P) < 1 ? nlNum(P * 1000) + ' mW' : nlNum(P) + ' W';

// ===== PRACTICUMKASTJE (basis) =====
const PRINT = '#2b3440';   // kleur van de opdruk op de kastjes
function leads(ctx, x0, x1, y = -20) { lead(ctx, [[x0, y], [x1, y]]); }
// Busjes standaard op (−50,−20) en (50,−20). Het schemasymbool wordt getekend tussen (−50,0) en (50,0)
// en 20 omhoog geschoven, zodat het in beide weergaven precies tussen de busjes ligt.
class Mod extends El {
  get T() { return [[-50, -20], [50, -20]]; }
  get box() { return VIEW.mode === 'schema' ? this.sbox : this.mbox; }
  get sbox() { return [-50, -40, 50, 0]; }
  get mbox() { return [-62, -44, 62, 42]; }
  get showOpen() { return VIEW.mode === 'schema'; }
  get socks() { return ['yellow', 'yellow']; }
  label() { return ''; }
  part() {}
  sym() {}
  symPaths() { return [{ pts: [[-50, 0], [50, 0]], I: this.I }]; }
  // realistisch: het onderdeel zit óp de printlijn tussen de busjes, dus de elektronen gaan er dwars doorheen
  realPaths() { return [{ pts: [[-50, -20], [50, -20]], I: this.I }]; }
  paths() {
    if (VIEW.mode === 'schema') return this.symPaths().map(p => ({ pts: p.pts.map(q => [q[0], q[1] - 20]), I: p.I }));
    return this.realPaths();
  }
  get pw() { return 30; }   // halve breedte van het onderdeel op de printlijn
  traces(ctx) { line(ctx, [[-50, -20], [-this.pw, -20]], 2.4, PRINT); line(ctx, [[this.pw, -20], [50, -20]], 2.4, PRINT); }
  legend(ctx) { ctx.save(); ctx.translate(0, 7); ctx.scale(0.5, 0.5); this.sym(ctx, 4, false); ctx.restore(); }
  post(x, n) { this.U = x[n[0]] - x[n[1]]; this.I = this.cur ? this.cur(this.U) : 0; }
  draw(ctx) {
    if (VIEW.mode === 'schema') { ctx.save(); ctx.translate(0, -20); this.sym(ctx, SW, true); ctx.restore(); return; }
    const b = this.mbox; moduleBox(ctx, b[0], b[1], b[2] - b[0], b[3] - b[1] - 7);
    this.traces(ctx); this.legend(ctx); this.part(ctx);
    const lab = this.label(); if (lab) text(ctx, lab, 0, b[3] - 16, 9.5, PRINT, 'center', '600');
    this.T.forEach((t, i) => socket(ctx, t[0], t[1], this.socks[i]));
  }
}

// Vaste Norton-bron met eindige uitgangsweerstand: maximaal 30 V aan open klemmen.
class CurrentSource extends Mod {
  constructor(x, y) { super(x, y); this.setpoint = 20; }
  get socks() { return ['black', 'red']; }
  get pw() { return 16; }
  stamp(S, n) {
    S.I(n[0], n[1], this.setpoint / 1000);
    S.G(n[0], n[1], 1 / 1000);
  }
  cur(U) { return this.setpoint / 1000 + U / 1000; }
  value() { return fmtI(this.I); }
  label() { return this.setpoint + ' mA · 1 kΩ parallel'; }
  drawSymbol(ctx, x, y, width = 2.5) {
    oc(ctx, x, y, 16, width);
    line(ctx, [[x - 9, y], [x + 8, y]], width, SCH);
    arrowHead(ctx, x + 8, y, 0, 7, SCH);
  }
  sym(ctx, width) {
    line(ctx, [[-50, 0], [-16, 0]], width, SCH);
    line(ctx, [[16, 0], [50, 0]], width, SCH);
    this.drawSymbol(ctx, 0, 0, width);
  }
  part(ctx) { this.drawSymbol(ctx, 0, -20); }
  edit() { return [{ kind: 'slider', label: 'Broninstelling', min: 0, max: 30, step: 1,
    get: () => this.setpoint, set: value => { this.setpoint = clamp(value, 0, 30); }, fmt: value => value + ' mA' }]; }
  props() { return { setpoint: this.setpoint }; }
}
CurrentSource.prototype.type = 'stroombron'; CurrentSource.prototype.naam = 'Stroombron';

// --- Gloeilamp (niet-ohms: weerstand hangt af van de temperatuur van de gloeidraad) ---
const LS = 1.1;   // vergroting van het lampje
const LAMPGLAS = {
  geel: { naam: 'geel', rgb: [255, 206, 64] }, helder: { naam: 'helder', rgb: [236, 242, 248] },
  rood: { naam: 'rood', rgb: [232, 58, 48] }, groen: { naam: 'groen', rgb: [62, 200, 88] }, blauw: { naam: 'blauw', rgb: [72, 122, 236] },
};
class Lamp extends Mod {
  constructor(x, y) { super(x, y); this.kind = 3; this.Tf = 293; this.burnt = false; this.U = 0; this.glas = 'geel'; }
  get mbox() { return [-62, -134, 62, 42]; }
  get spec() { return CFG.lampTypes[this.kind]; }
  R(T = this.Tf) { const s = this.spec; return (s.u / s.i) * Math.pow(T / 2700, 1.2); }
  stamp(S, n) { if (!this.burnt) S.G(n[0], n[1], 1 / this.R()); }
  cur(U) { return this.burnt ? 0 : U / this.R(); }
  update(dt) {
    const s = this.spec, Pn = s.u * s.i, T0 = 293, Tn = 2700, C = 0.06 * Pn * 0.00132, h = dt / 10;
    for (let i = 0; i < 10; i++) {
      const Pin = this.burnt ? 0 : this.U * this.U / this.R();
      const Pl = Pn * (0.85 * (this.Tf ** 4 - T0 ** 4) / (Tn ** 4 - T0 ** 4) + 0.15 * (this.Tf - T0) / (Tn - T0));
      this.Tf = Math.max(T0, this.Tf + (Pin - Pl) / C * h);
      if (this.Tf > 3250 && !this.burnt) this.burnt = true;
    }
  }
  get glow() { return clamp(Math.pow(Math.max(0, (this.Tf - 900) / 1800), 2.2), 0, 1.6); }
  value() { const s = this.spec; return nlNum(s.u) + ' V – ' + nlNum(s.i) + ' A'; }
  filCol() {
    const t = clamp((this.Tf - 700) / 2200, 0, 1);
    if (t <= 0) return '#555';
    return `rgb(${Math.round(120 + 135 * Math.min(1, t * 2))},${Math.round(40 + 215 * Math.max(0, t * 1.4 - .3))},${Math.round(20 + 200 * Math.max(0, t * 1.6 - .8))})`;
  }
  sym(ctx, lw, schema) {
    const b = this.glow;
    line(ctx, [[-50, 0], [-16, 0]], lw, SCH); line(ctx, [[16, 0], [50, 0]], lw, SCH);
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fillStyle = schema && b > 0.01 ? `rgba(255,225,80,${Math.min(1, b)})` : '#fff'; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.stroke();
    const d = 11.3; line(ctx, [[-d, -d], [d, d]], lw, SCH); line(ctx, [[-d, d], [d, -d]], lw, SCH);
  }
  // realistisch: groot bolvormig lampje met schroefvoet in een fitting op het kastje
  realPaths() { // via voetcontact, steuntjes en gloeidraad (lamp is 1,3× vergroot getekend vanaf de fitting)
    const S = (x, y) => [x * LS, -31 + (y + 31) * LS];
    return [{ pts: [[-50, -20], [-17, -20], S(-6, -50), S(-11, -86), S(11, -86), S(6, -50), [17, -20], [50, -20]], I: this.I }];
  }
  traces(ctx) { line(ctx, [[-50, -20], [-17, -20]], 2.4, PRINT); line(ctx, [[17, -20], [50, -20]], 2.4, PRINT); }
  draw(ctx) {
    if (VIEW.mode === 'schema') { super.draw(ctx); return; }
    moduleBox(ctx, -62, -44, 124, 79); this.traces(ctx); this.legend(ctx); this.part(ctx);
    this.T.forEach((t, i) => socket(ctx, t[0], t[1], this.socks[i]));
  }
  part(ctx) {
    const b = this.burnt ? 0 : this.glow, c = LAMPGLAS[this.glas].rgb, cx = 0, cy = -88, R = 33;
    // gloed en lichtstralen (ook zwak branden moet goed zichtbaar zijn)
    const vis = b > 0.004 ? Math.pow(Math.min(b, 1.4), 0.55) : 0, gx = 0, gy = -31 + (cy + 31) * LS, gR = R * LS;
    if (vis > 0) {
      const RR = gR + 22 + 95 * vis, g = ctx.createRadialGradient(gx, gy, gR * 0.5, gx, gy, RR);
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${Math.min(.95, .9 * vis)})`); g.addColorStop(.4, `rgba(${c[0]},${c[1]},${c[2]},${.42 * vis})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, RR, 0, 7); ctx.fill();
      const n = 14, r1 = gR + 9, r2 = r1 + 10 + 42 * vis;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i - (n - 1) / 2) * (Math.PI * 1.45 / (n - 1));
        line(ctx, [[gx + r1 * Math.cos(a), gy + r1 * Math.sin(a)], [gx + r2 * Math.cos(a), gy + r2 * Math.sin(a)]], 3.2, `rgba(${Math.round(c[0] * .85)},${Math.round(c[1] * .8)},${Math.round(c[2] * .6)},${Math.min(1, 1.2 * vis)})`);
      }
    }
    // fitting op het kastje
    rr(ctx, -19, -33, 38, 17, 5); fs(ctx, '#2a2d33');
    ctx.save(); ctx.translate(0, -31); ctx.scale(LS, LS); ctx.translate(0, 31);
    // schroefvoet
    const gm = ctx.createLinearGradient(-13, 0, 13, 0); gm.addColorStop(0, '#7e858c'); gm.addColorStop(.45, '#eef1f3'); gm.addColorStop(1, '#6f767d');
    rr(ctx, -13, -58, 26, 27, 3); fs(ctx, gm, 1.6);
    for (let i = 0; i < 4; i++) line(ctx, [[-13, -53 + i * 6], [13, -50 + i * 6]], 1.6, 'rgba(70,76,84,.75)');
    // glas
    const lit = Math.min(1, vis), mix = (v, w) => Math.round(v + (w - v) * Math.min(1, vis * 0.7));
    const gg = ctx.createRadialGradient(cx - 10, cy - 12, 3, cx, cy, R + 4);
    if (this.burnt) { gg.addColorStop(0, 'rgba(200,200,200,.7)'); gg.addColorStop(1, 'rgba(120,120,120,.75)'); }
    else {
      gg.addColorStop(0, `rgba(${mix(c[0], 255)},${mix(c[1], 255)},${mix(c[2], 255)},${0.55 + 0.45 * lit})`);
      gg.addColorStop(.7, `rgba(${c[0]},${c[1]},${c[2]},${0.35 + 0.6 * lit})`);
      gg.addColorStop(1, `rgba(${Math.round(c[0] * .75)},${Math.round(c[1] * .75)},${Math.round(c[2] * .75)},${0.5 + 0.45 * lit})`);
    }
    ctx.beginPath(); ctx.moveTo(-12, -57);
    ctx.arc(cx, cy, R, Math.PI - 0.86, 0.86 + 2 * Math.PI); ctx.lineTo(12, -57); ctx.closePath();
    ctx.fillStyle = gg; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OL; ctx.stroke();
    // steuntjes en gloeidraad
    line(ctx, [[-6, -58], [-11, -86]], 1.5, '#6b6f75'); line(ctx, [[6, -58], [11, -86]], 1.5, '#6b6f75');
    const pts = []; for (let i = 0; i <= 12; i++) pts.push([-11 + 22 * i / 12, -86 + (i % 2 ? -3.2 : 0)]);
    if (this.burnt) { line(ctx, pts.slice(0, 5), 1.6, '#333'); line(ctx, pts.slice(8), 1.6, '#333'); }
    else line(ctx, pts, 1.8 + Math.min(1.2, b), this.filCol());
    // glans
    ctx.beginPath(); ctx.ellipse(cx - 13, cy - 13, 7, 11, -0.6, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    ctx.restore();
  }
  edit() {
    return [
      { kind: 'select', label: 'Type lampje', options: CFG.lampTypes.map((s, i) => [i, `${nlNum(s.u)} V – ${nlNum(s.i)} A`]), get: () => this.kind, set: v => { this.kind = +v; } },
      { kind: 'select', label: 'Glas', options: Object.entries(LAMPGLAS).map(([k, g]) => [k, g.naam]), get: () => this.glas, set: v => { this.glas = v; } },
      { kind: 'button', label: 'Nieuw lampje', show: () => this.burnt, click: () => { this.burnt = false; this.Tf = 293; } },
      { kind: 'warn', text: () => this.burnt ? 'Doorgebrand!' : '' },
    ];
  }
  props() { return { kind: this.kind, glas: this.glas }; }
}
Lamp.prototype.type = 'lamp'; Lamp.prototype.naam = 'Gloeilamp';

// --- Weerstand ---
const BANDKLEUR = ['#000', '#7b3f12', '#d2261d', '#f07c13', '#f2d01c', '#2e9b3d', '#2d5fd3', '#8a3fb5', '#8e8e8e', '#fff'];
function drawResBody(ctx, x0, y, w, bands, burnt, heat) {
  const g = ctx.createLinearGradient(0, y - 8, 0, y + 8);
  if (burnt) { g.addColorStop(0, '#4a4542'); g.addColorStop(1, '#151312'); } else { g.addColorStop(0, '#f3e2bd'); g.addColorStop(.5, '#dcc092'); g.addColorStop(1, '#b4976a'); }
  rr(ctx, x0, y - 8, w, 16, 7); fs(ctx, g, 1.8);
  if (burnt) { line(ctx, [[x0 + w / 2 - 4, y - 8], [x0 + w / 2 + 2, y], [x0 + w / 2 - 2, y + 8]], 1.5, '#000'); return; }
  if (bands) [0.2, 0.33, 0.46, 0.78].forEach((f, i) => { ctx.fillStyle = bands[i]; ctx.fillRect(x0 + w * f, y - 7.5, 4, 15); });
  if (heat > 1) { rr(ctx, x0, y - 8, w, 16, 7); ctx.fillStyle = `rgba(255,60,0,${Math.min(.6, (heat - 1) * .3)})`; ctx.fill(); }
}
function rectSym(ctx, lw, fill = '#fff') {
  line(ctx, [[-50, 0], [-24, 0]], lw, SCH); line(ctx, [[24, 0], [50, 0]], lw, SCH);
  ctx.fillStyle = fill; ctx.fillRect(-24, -7, 48, 14); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.strokeRect(-24, -7, 48, 14);
}
class Resistor extends Mod {
  constructor(x, y) { super(x, y); this.R = 100; this.Pmax = 5; this.heat = 0; this.burnt = false; }
  stamp(S, n) { if (!this.burnt) S.G(n[0], n[1], 1 / this.R); }
  cur(U) { return this.burnt ? 0 : U / this.R; }
  update(dt) {
    const P = this.U * this.I;
    this.heat += (P / this.Pmax - this.heat) * (1 - Math.exp(-dt / 2));
    if (this.heat > 3 && !this.burnt) this.burnt = true;
    if (this.burnt) this.heat *= Math.exp(-dt / 3);
  }
  value() { return this.geheim ? '? Ω' : fmtR(this.R); }
  label() { return this.geheim ? 'R = ?' : fmtR(this.R); }
  bands() {
    const e = Math.floor(Math.log10(this.R) + 1e-9) - 1, m = Math.round(this.R / 10 ** e);
    return [BANDKLEUR[Math.floor(m / 10) % 10], BANDKLEUR[m % 10], e < 0 ? '#c9a227' : BANDKLEUR[e], '#c9a227'];
  }
  sym(ctx, lw, schema) {
    rectSym(ctx, lw, schema && this.burnt ? '#555' : schema && this.heat > 1 ? `rgba(255,${Math.round(200 - 60 * Math.min(2, this.heat - 1))},150,1)` : '#fff');
  }
  part(ctx) {
    leads(ctx, -34, 34);
    drawResBody(ctx, -22, -20, 44, this.geheim ? null : this.bands(), this.burnt, this.heat);
  }
  edit() {
    if (this.geheim) return [{ kind: 'info', text: () => 'De waarde van deze weerstand is geheim: bepaal hem door te meten.' }, { kind: 'warn', text: () => this.burnt ? 'Doorgebrand: te groot vermogen!' : '' }];
    return [
      { kind: 'slider', label: 'Weerstand', min: 0, max: E12ALL.length - 1, step: 1, get: () => Math.max(0, E12ALL.indexOf(this.R)), set: v => this.R = E12ALL[v], fmt: v => fmtR(E12ALL[v]) },
      { kind: 'select', label: 'Max. vermogen', options: [[0.25, '0,25 W'], [1, '1 W'], [5, '5 W'], [25, '25 W']], get: () => this.Pmax, set: v => this.Pmax = +v },
      { kind: 'button', label: 'Nieuwe weerstand', show: () => this.burnt, click: () => { this.burnt = false; this.heat = 0; } },
      { kind: 'warn', text: () => this.burnt ? 'Doorgebrand: te groot vermogen!' : this.heat > 1 ? 'Wordt te heet!' : '' },
    ];
  }
  props() { return this.geheim ? { R: this.R, Pmax: this.Pmax, geheim: true } : { R: this.R, Pmax: this.Pmax }; }
}
Resistor.prototype.type = 'weerstand'; Resistor.prototype.naam = 'Weerstand';

// --- Schakelaar ---
class Switch extends Mod {
  constructor(x, y) { super(x, y); this.closed = false; }
  stamp(S, n) { if (this.closed) S.G(n[0], n[1], 1 / CFG.schakelaarDicht); }
  cur(U) { return this.closed ? U / CFG.schakelaarDicht : 0; }
  click() { this.closed = !this.closed; }
  symPaths() { return this.closed ? [{ pts: [[-50, 0], [50, 0]], I: this.I }] : []; }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-26, 0]], lw, SCH); line(ctx, [[26, 0], [50, 0]], lw, SCH);
    line(ctx, [[-19, -2], this.closed ? [19, -2] : [24, -20]], lw, SCH);
    oc(ctx, -22, 0, 4.5, lw * 0.8); oc(ctx, 22, 0, 4.5, lw * 0.8);
  }
  get pw() { return 20; }
  realPaths() { return this.closed ? [{ pts: [[-50, -20], [50, -20]], I: this.I }] : []; }
  part(ctx) { // tuimelschakelaar op de printlijn
    rr(ctx, -20, -31, 40, 22, 5); fs(ctx, '#2b2f35');
    const a = this.closed ? 0.5 : -0.5;
    ctx.save(); ctx.translate(0, -20); ctx.rotate(a); rr(ctx, -4.5, -21, 9, 21, 3); fs(ctx, '#e3e6ea', 1.6); ctx.restore();
    ctx.beginPath(); ctx.arc(0, -20, 5, 0, 7); fs(ctx, '#8d949b', 1.5);
    text(ctx, 'UIT', -30, -36, 8, PRINT, 'center', '700'); text(ctx, 'AAN', 30, -36, 8, PRINT, 'center', '700');
  }
  edit() { return [{ kind: 'button', label: () => this.closed ? 'Openen' : 'Sluiten', click: () => this.click() }]; }
  props() { return { closed: this.closed }; }
}
Switch.prototype.type = 'schakelaar'; Switch.prototype.naam = 'Schakelaar';

// --- Wisselschakelaar (C = gemeenschappelijk links, A rechtsboven, B rechtsonder) ---
class Toggle extends Mod {
  constructor(x, y) { super(x, y); this.st = 0; }
  get T() { return [[-50, -20], [50, -40], [50, 0]]; }
  get socks() { return ['yellow', 'yellow', 'yellow']; }
  get sbox() { return [-50, -52, 50, 10]; }
  get mbox() { return [-62, -56, 62, 44]; }
  stamp(S, n) { S.G(n[0], n[1 + this.st], 1 / CFG.schakelaarDicht); }
  post(x, n) { this.U = x[n[0]] - x[n[1 + this.st]]; this.I = this.U / CFG.schakelaarDicht; }
  click() { this.st = 1 - this.st; }
  symPaths() { const y = this.st ? 20 : -20; return [{ pts: [[-50, 0], [-22, 0], [22, y], [50, y]], I: this.I }]; }
  sym(ctx, lw) {
    const y = this.st ? 20 : -20;
    line(ctx, [[-50, 0], [-26, 0]], lw, SCH); line(ctx, [[26, -20], [50, -20]], lw, SCH); line(ctx, [[26, 20], [50, 20]], lw, SCH);
    line(ctx, [[-19, -1], [22, y - 6]], lw, SCH);
    oc(ctx, -22, 0, 4.5, lw * .8); oc(ctx, 22, -20, 4.5, lw * .8); oc(ctx, 22, 20, 4.5, lw * .8);
    text(ctx, 'A', 36, -30, 9, SCH, 'center', 'bold'); text(ctx, 'B', 36, 31, 9, SCH, 'center', 'bold');
  }
  realPaths() { const y = this.st ? -6 : -34, ys = this.st ? 0 : -40; return [{ pts: [[-50, -20], [-16, -20], [16, y], [30, ys], [50, ys]], I: this.I }]; }
  traces(ctx) {
    line(ctx, [[-50, -20], [-16, -20]], 2.4, PRINT);
    line(ctx, [[16, -34], [30, -40], [50, -40]], 2.4, PRINT); line(ctx, [[16, -6], [30, 0], [50, 0]], 2.4, PRINT);
  }
  legend(ctx) { ctx.save(); ctx.translate(0, 22); ctx.scale(0.42, 0.42); this.sym(ctx, 4, false); ctx.restore(); }
  part(ctx) { // messchakelaar
    post(ctx, 16, -34); post(ctx, 16, -6);
    const y = this.st ? -6 : -34;
    line(ctx, [[-16, -20], [18, y]], 7, OL); line(ctx, [[-16, -20], [18, y]], 4, '#d08a55');
    post(ctx, -16, -20);
    const mx = 2 + (y + 20) * 0.05, my = (-20 + y) / 2;
    ctx.beginPath(); ctx.arc(mx + 4, my, 5, 0, 7); fs(ctx, '#1b1b1b', 1.4);
    text(ctx, 'A', 38, -48, 8.5, PRINT, 'center', '700'); text(ctx, 'B', 38, 9, 8.5, PRINT, 'center', '700');
  }
  edit() { return [{ kind: 'button', label: () => this.st ? 'Naar A' : 'Naar B', click: () => this.click() }]; }
  props() { return { st: this.st }; }
}
Toggle.prototype.type = 'wisselschakelaar'; Toggle.prototype.naam = 'Wisselschakelaar';

// --- Drukknop (maakcontact: alleen dicht zolang je drukt) ---
class PushBtn extends Mod {
  constructor(x, y) { super(x, y); this.closed = false; this.latched = false; }
  get on() { return this.closed || this.latched; }
  stamp(S, n) { if (this.on) S.G(n[0], n[1], 1 / CFG.schakelaarDicht); }
  cur(U) { return this.on ? U / CFG.schakelaarDicht : 0; }
  symPaths() { return this.on ? [{ pts: [[-50, 0], [50, 0]], I: this.I }] : []; }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-26, 0]], lw, SCH); line(ctx, [[26, 0], [50, 0]], lw, SCH);
    const yb = this.on ? -5 : -11;
    line(ctx, [[-25, yb], [25, yb]], lw, SCH); line(ctx, [[0, yb - 3], [0, yb - 17]], lw, SCH); arrowHead(ctx, 0, yb - 2, Math.PI / 2, 7, SCH);
    oc(ctx, -22, 0, 4.5, lw * .8); oc(ctx, 22, 0, 4.5, lw * .8);
  }
  get pw() { return 15; }
  realPaths() { return this.on ? [{ pts: [[-50, -20], [50, -20]], I: this.I }] : []; }
  part(ctx) {
    const d = this.on ? 2.5 : 0;
    ctx.beginPath(); ctx.arc(0, -20, 15, 0, 7); fs(ctx, '#2b2f35');
    const g = ctx.createRadialGradient(-3, -24 + d, 1, 0, -20 + d, 11); g.addColorStop(0, '#ff8a7a'); g.addColorStop(1, '#a3150c');
    ctx.beginPath(); ctx.arc(0, -21 + d, 10.5 - d * 0.5, 0, 7); fs(ctx, g, 1.6);
  }
  edit() { return [{ kind: 'button', label: () => this.latched ? 'Loslaten' : 'Ingedrukt vasthouden', click: () => { this.latched = !this.latched; } }]; }
}
PushBtn.prototype.type = 'drukknop'; PushBtn.prototype.naam = 'Drukknop';

// --- Smeltveiligheid (zekering) ---
class Fuse extends Mod {
  constructor(x, y) { super(x, y); this.rating = 1; this.blown = false; this.th = 0; }
  get R() { return clamp(0.1 / this.rating, 0.01, 2); }
  stamp(S, n) { if (!this.blown) S.G(n[0], n[1], 1 / this.R); }
  cur(U) { return this.blown ? 0 : U / this.R; }
  update(dt) {
    this.th += ((this.I / this.rating) ** 2 - this.th) * (1 - Math.exp(-dt / 0.15));
    if (this.th > 1.15 && !this.blown) { this.blown = true; this.th = 0; }
  }
  value() { return nlNum(this.rating) + ' A'; }
  label() { return nlNum(this.rating) + ' A'; }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-22, 0]], lw, SCH); line(ctx, [[22, 0], [50, 0]], lw, SCH);
    ctx.fillStyle = '#fff'; ctx.fillRect(-22, -7, 44, 14); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.strokeRect(-22, -7, 44, 14);
    if (this.blown) { line(ctx, [[-22, 0], [-5, 0]], lw, SCH); line(ctx, [[5, 0], [22, 0]], lw, SCH); } else line(ctx, [[-22, 0], [22, 0]], lw, SCH);
  }
  part(ctx) { // glazen zekering in houder, het smeltdraadje ligt op de printlijn
    const y = -20;
    for (const s of [-1, 1]) { rr(ctx, s * 30 - 5, y - 11, 10, 22, 2); fs(ctx, '#9aa1a8', 1.5); }
    rr(ctx, -24, y - 8, 48, 16, 5); ctx.fillStyle = this.blown ? 'rgba(90,80,70,.6)' : 'rgba(210,232,246,.85)'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = OL; ctx.stroke();
    if (this.blown) { line(ctx, [[-20, y], [-5, y + 1]], 1.2, '#333'); line(ctx, [[6, y - 1], [20, y]], 1.2, '#333'); } else line(ctx, [[-20, y], [20, y]], 1.2, '#4b5560');
    for (const s of [-1, 1]) { const g = ctx.createLinearGradient(0, y - 8, 0, y + 8); g.addColorStop(0, '#eef0f2'); g.addColorStop(1, '#8b9299'); rr(ctx, s * 24 - 6, y - 8.5, 12, 17, 2); fs(ctx, g, 1.5); }
  }
  edit() {
    return [
      { kind: 'select', label: 'Waarde', options: [[0.1, '0,1 A'], [0.2, '0,2 A'], [0.5, '0,5 A'], [1, '1 A'], [2, '2 A'], [5, '5 A']], get: () => this.rating, set: v => this.rating = +v },
      { kind: 'button', label: 'Nieuwe zekering', show: () => this.blown, click: () => { this.blown = false; this.th = 0; } },
      { kind: 'warn', text: () => this.blown ? 'Zekering doorgesmolten!' : '' },
    ];
  }
  props() { return { rating: this.rating }; }
}
Fuse.prototype.type = 'zekering'; Fuse.prototype.naam = 'Zekering';

// --- Condensator (elco) ---
class Capacitor extends Mod {
  constructor(x, y) { super(x, y); this.C = 1000e-6; this.Umax = 16; this.vp = 0; this.U = 0; this.broken = false; this.stress = 0; }
  get socks() { return ['red', 'black']; }
  get G() { return this.C / Sol.dt; }                        // impliciete Euler: i = C·(u − u_vorig)/Δt
  stamp(S, n) {
    if (this.broken) return;
    S.G(n[0], n[1], this.G + 5e-7);                          // 5e-7 S = lekweerstand 2 MΩ
    S.I(n[0], n[1], -this.G * this.vp);
  }
  cur(U) { return this.broken ? 0 : this.G * (U - this.vp) + U * 5e-7; }
  update(dt) {
    if (!this.broken) this.vp = this.U;
    const bad = this.U > 1.25 * this.Umax || this.U < -1.5;
    this.stress = bad ? this.stress + dt : Math.max(0, this.stress - dt);
    if (this.stress > 0.8 && !this.broken) { this.broken = true; this.vp = 0; }
  }
  symPaths() { return [{ pts: [[-50, 0], [-7, 0]], I: this.I }, { pts: [[7, 0], [50, 0]], I: this.I }]; }
  value() { return nlNum(this.C * 1e6) + ' µF'; }
  label() { return nlNum(this.C * 1e6) + ' µF   ' + this.Umax + ' V'; }
  warn() { return this.U < -1 && !this.broken ? 'Condensator verkeerd om aangesloten (+ en −)!' : ''; }
  sym(ctx, lw) {
    line(ctx, [[-50, 0], [-6, 0]], lw, SCH); line(ctx, [[6, 0], [50, 0]], lw, SCH);
    line(ctx, [[-6, -14], [-6, 14]], lw, SCH); line(ctx, [[6, -14], [6, 14]], lw, SCH);
    text(ctx, '+', -15, -13, 12, SCH, 'center', 'bold');
  }
  realPaths() { return [{ pts: [[-50, -20], [-22, -20]], I: this.I }, { pts: [[22, -20], [50, -20]], I: this.I }]; }
  part(ctx) { // liggende elco op de printlijn
    const y = -20;
    leads(ctx, -34, -20); leads(ctx, 20, 34);
    if (this.broken) { rr(ctx, -21, y - 10, 42, 20, 6); fs(ctx, '#3b3027'); text(ctx, 'KAPOT', 0, y, 8, '#ffb199', 'center', '700'); return; }
    const g = ctx.createLinearGradient(0, y - 10, 0, y + 10); g.addColorStop(0, '#6a9be6'); g.addColorStop(.5, '#2f62b8'); g.addColorStop(1, '#1b3f80');
    rr(ctx, -21, y - 10, 42, 20, 6); fs(ctx, g);
    ctx.fillStyle = 'rgba(228,234,246,.92)'; ctx.fillRect(8, y - 9, 7, 18);
    text(ctx, '−', 11.5, y, 9, '#1d3a6b', 'center', '700');
  }
  edit() {
    return [
      { kind: 'select', label: 'Capaciteit', options: [[100e-6, '100 µF'], [470e-6, '470 µF'], [1000e-6, '1000 µF'], [2200e-6, '2200 µF'], [4700e-6, '4700 µF']], get: () => this.C, set: v => this.C = +v },
      { kind: 'button', label: 'Ontladen', show: () => !this.broken, click: () => { this.vp = 0; } },
      { kind: 'button', label: 'Nieuwe condensator', show: () => this.broken, click: () => { this.broken = false; this.stress = 0; this.vp = 0; } },
      { kind: 'info', text: () => this.broken ? '' : 'Elco: max. ' + this.Umax + ' V, let op + en −.' },
      { kind: 'warn', text: () => this.broken ? 'Kapot: te hoge spanning of verkeerd om aangesloten.' : '' },
    ];
  }
  props() { return { C: this.C }; }
}
Capacitor.prototype.type = 'condensator'; Capacitor.prototype.naam = 'Condensator';

// --- Diode (silicium, type 1N4007) ---
function diodeSym(ctx, lw, x0 = -12, x1 = 10) {
  ctx.beginPath(); ctx.moveTo(x0, -11); ctx.lineTo(x1, 0); ctx.lineTo(x0, 11); ctx.closePath();
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.lineJoin = 'round'; ctx.stroke();
  line(ctx, [[x0, 0], [x1, 0]], lw, SCH); line(ctx, [[x1, -11], [x1, 11]], lw, SCH);
}
class Diode extends Mod {
  constructor(x, y) { super(x, y); this.Vd = 0; this.burnt = false; this.stress = 0; }
  get socks() { return ['red', 'black']; }
  get Is() { return 1e-9 * Math.pow(2, (ENV.T - 20) / 8); }   // Is verdubbelt per ~8 °C → ca. −2 mV/K
  get nvt() { return 1.68 * vtAt(ENV.T); }
  stamp(S, n) { if (!this.burnt) dStamp(S, n[0], n[1], this.Vd, this.Is, this.nvt); }
  iterate(x, n) { return this.burnt ? false : dIter(this, 'Vd', x[n[0]] - x[n[1]], this.Is, this.nvt); }
  cur(U) { return this.burnt ? 0 : dI(U, this.Is, this.nvt); }
  update(dt) {
    this.stress = this.I > 1.5 ? this.stress + dt : Math.max(0, this.stress - dt);
    if (this.stress > 0.5 && !this.burnt) this.burnt = true;
  }
  label() { return 'max. 1 A'; }
  sym(ctx, lw) { line(ctx, [[-50, 0], [-12, 0]], lw, SCH); line(ctx, [[10, 0], [50, 0]], lw, SCH); diodeSym(ctx, lw); }
  part(ctx) {
    leads(ctx, -34, 34);
    rr(ctx, -16, -27, 32, 14, 6); fs(ctx, this.burnt ? '#3a2a22' : '#1f2124', 1.8);
    ctx.fillStyle = '#c9ced4'; ctx.fillRect(8, -26.5, 4, 13);
  }
  edit() {
    return [
      { kind: 'info', text: () => this.burnt ? '' : 'Rode bus = anode (+), zwarte bus = kathode (−). Gevoelig voor temperatuur.' },
      { kind: 'button', label: 'Nieuwe diode', show: () => this.burnt, click: () => { this.burnt = false; this.stress = 0; this.Vd = 0; } },
      { kind: 'warn', text: () => this.burnt ? 'Doorgebrand: stroom te groot!' : '' },
    ];
  }
}
Diode.prototype.type = 'diode'; Diode.prototype.naam = 'Diode';

// --- LED op kastje met voorschakelweerstand 1,5 kΩ (busjes: + rood, − zwart, U_D blauw) ---
const LEDKLEUR = {
  rood: { Vf: 2.0, nvt: 0.08, col: [255, 40, 30] }, geel: { Vf: 2.1, nvt: 0.08, col: [255, 200, 20] },
  groen: { Vf: 2.2, nvt: 0.08, col: [40, 220, 70] }, blauw: { Vf: 3.1, nvt: 0.1, col: [50, 110, 255] }, wit: { Vf: 3.2, nvt: 0.1, col: [240, 245, 255] },
};
class LED extends Mod {
  constructor(x, y) { super(x, y); this.kleur = 'rood'; this.Vd = 0; this.burnt = false; this.stress = 0; this.Rv = 1500; this.IL = 0; this.IR = 0; }
  get T() { return [[-50, -20], [50, -20], [-50, 22]]; }       // 0 = +, 1 = −, 2 = U_D (tussen weerstand en LED)
  get socks() { return ['red', 'black', 'blue']; }
  get sbox() { return [-50, -40, 50, 28]; }
  get mbox() { return [-62, -44, 62, 44]; }
  get k() { return LEDKLEUR[this.kleur]; }
  get vis() { const b = this.burnt ? 0 : this.IL / 0.02; return b > 0.004 ? clamp(Math.pow(b, 0.45), 0.25, 1.15) : 0; }   // zichtbaar vanaf ≈0,1 mA
  get Is() { return 0.02 / Math.exp(this.k.Vf / this.k.nvt); }
  stamp(S, n) { S.G(n[0], n[2], 1 / this.Rv); if (!this.burnt) dStamp(S, n[2], n[1], this.Vd, this.Is, this.k.nvt); }
  iterate(x, n) { return this.burnt ? false : dIter(this, 'Vd', x[n[2]] - x[n[1]], this.Is, this.k.nvt); }
  post(x, n) {
    this.U = x[n[0]] - x[n[1]]; this.UD = x[n[2]] - x[n[1]];
    this.IR = (x[n[0]] - x[n[2]]) / this.Rv; this.IL = this.burnt ? 0 : dI(this.UD, this.Is, this.k.nvt); this.I = this.IR;
  }
  power() { return this.IR * this.IR * this.Rv + this.UD * this.IL; }
  update(dt) {
    this.stress = this.IL > 0.06 ? this.stress + dt : Math.max(0, this.stress - dt);
    if (this.stress > 0.3 && !this.burnt) this.burnt = true;
  }
  symPaths() { return [{ pts: [[-50, 0], [6, 0]], I: this.IR }, { pts: [[6, 0], [50, 0]], I: this.IL }, { pts: [[6, 0], [6, 42], [-50, 42]], I: this.IR - this.IL }]; }
  value() { return this.kleur + ', 1,5 kΩ'; }
  sym(ctx, lw, schema) {
    if (schema && this.vis > 0) { const c = this.k.col, g = ctx.createRadialGradient(22, 0, 3, 22, 0, 30 + 25 * this.vis); g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},.85)`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(22, 0, 30 + 25 * this.vis, 0, 7); ctx.fill(); }
    line(ctx, [[-50, 0], [-36, 0]], lw, SCH); line(ctx, [[-10, 0], [12, 0]], lw, SCH); line(ctx, [[32, 0], [50, 0]], lw, SCH);
    ctx.fillStyle = '#fff'; ctx.fillRect(-36, -6, 26, 12); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.strokeRect(-36, -6, 26, 12);
    diodeSym(ctx, lw, 12, 32);
    for (const dx of [0, 8]) { line(ctx, [[18 + dx, -11], [24 + dx, -18]], lw * .7, SCH); arrowHead(ctx, 26 + dx, -20.5, -0.86, 6, SCH); }
    line(ctx, [[6, 0], [6, 42], [-50, 42]], lw, SCH); dot(ctx, 6, 0, lw * 1.4);
    if (!schema) { text(ctx, '1,5 kΩ', -23, 13, 8, SCH, 'center', 'bold'); text(ctx, '+', -50, -15, 11, SCH, 'center', 'bold'); text(ctx, 'U', -38, 28, 9, SCH, 'center', 'bold'); text(ctx, 'D', -33, 31, 7, SCH, 'center', 'bold'); }
  }
  // realistisch (zoals het kastje in de klas): weerstand en LED liggen op de printlijn
  realPaths() { return [{ pts: [[-50, -20], [0, -20]], I: this.IR }, { pts: [[0, -20], [50, -20]], I: this.IL }, { pts: [[0, -20], [0, 22], [-50, 22]], I: this.IR - this.IL }]; }
  traces(ctx) {
    line(ctx, [[-50, -20], [-36, -20]], 2.4, PRINT); line(ctx, [[-8, -20], [11, -20]], 2.4, PRINT); line(ctx, [[29, -20], [50, -20]], 2.4, PRINT);
    line(ctx, [[0, -20], [0, 22], [-50, 22]], 2.4, PRINT); dot(ctx, 0, -20, 3.4, PRINT);
    ctx.strokeStyle = PRINT; ctx.lineWidth = 1.6; ctx.strokeRect(-38, -28, 32, 16);
  }
  legend(ctx) {
    ctx.save(); ctx.translate(22, 4); ctx.scale(0.55, 0.55); ctx.translate(-22, 0);
    diodeSym(ctx, 3.2, 12, 32); for (const dx of [0, 8]) { line(ctx, [[18 + dx, -11], [24 + dx, -18]], 2.4, SCH); arrowHead(ctx, 26 + dx, -20.5, -0.86, 7, SCH); }
    ctx.restore();
    text(ctx, '1,5 kΩ', -22, -5, 8, PRINT, 'center', '700'); text(ctx, '+', -50, -34, 11, PRINT, 'center', '700');
    text(ctx, 'U', -36, 34, 9, PRINT, 'center', '700'); text(ctx, 'D', -30, 37, 7, PRINT, 'center', '700');
    text(ctx, 'Max. 20 mA', 28, 30, 8, PRINT, 'center', '700');
  }
  part(ctx) {
    leads(ctx, -34, -10); drawResBody(ctx, -32, -20, 22, ['#7b3f12', '#2e9b3d', '#d2261d', '#c9a227'], false, 0);
    const c = this.k.col, x = 20, y = -20, vis = this.vis;
    if (vis > 0) {
      const R = 22 + 62 * vis, g = ctx.createRadialGradient(x, y, 4, x, y, R);
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${Math.min(.95, .5 + .5 * vis)})`); g.addColorStop(.45, `rgba(${c[0]},${c[1]},${c[2]},${.35 * vis + .1})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 + 0.3, r1 = 15, r2 = 21 + 26 * vis;
        line(ctx, [[x + r1 * Math.cos(a), y + r1 * Math.sin(a)], [x + r2 * Math.cos(a), y + r2 * Math.sin(a)]], 2.6, `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, .35 + vis)})`);
      }
    }
    ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); fs(ctx, '#d9dde1', 1.5);
    ctx.beginPath(); ctx.arc(x, y, 9.5, 0, 7);
    if (this.burnt) fs(ctx, '#4a3a33', 1.5);
    else if (vis > 0) { const g = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 10); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, `rgb(${c[0]},${c[1]},${c[2]})`); g.addColorStop(1, `rgb(${Math.round(c[0] * .7)},${Math.round(c[1] * .7)},${Math.round(c[2] * .7)})`); fs(ctx, g, 1.5); }
    else fs(ctx, `rgb(${Math.round(c[0] * .38)},${Math.round(c[1] * .38)},${Math.round(c[2] * .38)})`, 1.5);
    ctx.beginPath(); ctx.arc(x - 3, y - 3, 2.6, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  }
  edit() {
    return [
      { kind: 'select', label: 'Kleur', options: Object.keys(LEDKLEUR).map(k => [k, k]), get: () => this.kleur, set: v => { this.kleur = v; this.Vd = 0; } },
      { kind: 'info', text: () => this.burnt ? '' : 'Met + en − is de voorschakelweerstand ingebouwd. U_D (blauw) zit direct op de LED: pas op!' },
      { kind: 'button', label: 'Nieuwe LED', show: () => this.burnt, click: () => { this.burnt = false; this.stress = 0; this.Vd = 0; } },
      { kind: 'warn', text: () => this.burnt ? 'LED doorgebrand: stroom veel te groot!' : '' },
    ];
  }
  props() { return { kleur: this.kleur }; }
}
LED.prototype.type = 'led'; LED.prototype.naam = 'LED';

// --- Sensoren: LDR, NTC, PTC ---
function sensorArrows(ctx, lw) { // twee lichtpijlen naar het onderdeel toe
  for (const dx of [0, 10]) { line(ctx, [[-20 + dx, -21], [-12 + dx, -12]], lw * .7, SCH); arrowHead(ctx, -10 + dx, -9.5, 0.84, 6, SCH); }
}
function thermoLine(ctx, lw, sign) { // schuine lijn met voetje (BINAS) + ±t°
  line(ctx, [[-36, 14], [-26, 14], [26, -14]], lw * .8, SCH);
  text(ctx, (sign < 0 ? '−' : '+') + 't°', 35, 12, 10, SCH, 'left', 'bold');
}
class Thermal extends Mod {  // gemeenschappelijk: eigen temperatuur volgt de omgeving (met eigen opwarming)
  constructor(x, y) { super(x, y); this.Tc = ENV.T; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.R()); }
  cur(U) { return U / this.R(); }
  update(dt) {
    const P = this.U * this.I, Tss = ENV.T + P / this.delta;
    this.Tc += (Tss - this.Tc) * (1 - Math.exp(-dt / this.tau));
  }
  value() { return fmtR(this.R()); }
}
class NTC extends Thermal {
  constructor(x, y) { super(x, y); this.R25 = 10000; }
  get delta() { return 0.002; } get tau() { return 6; }     // 2 mW/K, tijdconstante 6 s
  R(T = this.Tc) { return this.R25 * Math.exp(3950 * (1 / (T + 273.15) - 1 / 298.15)); }
  sym(ctx, lw) { rectSym(ctx, lw); thermoLine(ctx, lw, -1); }
  label() { return 'NTC ' + fmtR(this.R25); }
  part(ctx) {
    leads(ctx, -34, -7); leads(ctx, 7, 34);
    ctx.beginPath(); ctx.ellipse(0, -20, 10, 8, 0, 0, 7); fs(ctx, '#1d3b2a', 1.6);
  }
  edit() { return [
    { kind: 'select', label: 'R bij 25 °C', options: [[4700, '4,7 kΩ'], [10000, '10 kΩ'], [47000, '47 kΩ']], get: () => this.R25, set: v => this.R25 = +v },
    { kind: 'info', text: () => 'Temperatuur instellen bij Omgeving (rechts).' }]; }
  props() { return { R25: this.R25 }; }
}
NTC.prototype.type = 'ntc'; NTC.prototype.naam = 'NTC';
class PTC extends Thermal {
  constructor(x, y) { super(x, y); this.R25 = 100; this.Tsw = 80; }
  get delta() { return 0.008; } get tau() { return 8; }
  R(T = this.Tc) { return Math.min(this.R25 * 1e4, this.R25 * (0.85 + 0.15 * Math.exp(-(T - 25) / 40)) * (1 + Math.pow(10, (T - this.Tsw) / 8))); }
  sym(ctx, lw) { rectSym(ctx, lw); thermoLine(ctx, lw, 1); }
  label() { return 'PTC ' + fmtR(this.R25) + ' · ' + this.Tsw + ' °C'; }
  part(ctx) {
    leads(ctx, -34, -9); leads(ctx, 9, 34);
    ctx.beginPath(); ctx.arc(0, -20, 12, 0, 7); fs(ctx, '#d8c9a3', 1.6); text(ctx, 'PTC', 0, -20, 6.5, '#5a4a2a', 'center', '700');
  }
  edit() { return [
    { kind: 'select', label: 'R bij 25 °C', options: [[50, '50 Ω'], [100, '100 Ω'], [470, '470 Ω']], get: () => this.R25, set: v => this.R25 = +v },
    { kind: 'select', label: 'Schakeltemperatuur', options: [[60, '60 °C'], [80, '80 °C'], [100, '100 °C']], get: () => this.Tsw, set: v => this.Tsw = +v },
    { kind: 'info', text: () => 'Temperatuur instellen bij Omgeving (rechts).' }]; }
  props() { return { R25: this.R25, Tsw: this.Tsw }; }
}
PTC.prototype.type = 'ptc'; PTC.prototype.naam = 'PTC';
class LDR extends Mod {
  constructor(x, y) { super(x, y); this.Rs = 15000; this.Rl = this.Rs; }
  Rtarget() { return clamp(this.Rs * Math.pow(Math.max(ENV.lux, 0.01) / 10, -0.7), 100, 2e6); }
  R() { return this.Rl; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.Rl); }
  cur(U) { return U / this.Rl; }
  update(dt) { // reageert snel op meer licht, trager op donker
    const t = this.Rtarget(), tau = t > this.Rl ? 0.4 : 0.05;
    this.Rl = Math.exp(Math.log(this.Rl) + (Math.log(t) - Math.log(this.Rl)) * (1 - Math.exp(-dt / tau)));
  }
  value() { return fmtR(this.Rl); }
  sym(ctx, lw) { rectSym(ctx, lw); sensorArrows(ctx, lw); }
  label() { return 'LDR'; }
  part(ctx) {
    leads(ctx, -34, -10); leads(ctx, 10, 34);
    ctx.beginPath(); ctx.arc(0, -20, 12.5, 0, 7); fs(ctx, '#f1ede4', 1.6);
    const z = []; for (let i = 0; i <= 6; i++) { const y = -28 + i * 2.7; if (i % 2) { z.push([7, y]); z.push([-7, y]); } else { z.push([-7, y]); z.push([7, y]); } }
    line(ctx, z, 1.4, '#c45a18');
  }
  edit() { return [{ kind: 'info', text: () => 'Lichtsterkte instellen bij Omgeving (rechts).' }]; }
}
LDR.prototype.type = 'ldr'; LDR.prototype.naam = 'LDR';

// --- Zonnecel (2 cellen in serie op kastje; busjes − zwart boven, + rood onder) ---
class Solar extends Mod {
  constructor(x, y) { super(x, y); this.Vd = 0; }
  get T() { return [[-44, 18], [-44, -18]]; }                 // 0 = +, 1 = −
  get socks() { return ['red', 'black']; }
  get sbox() { return [-56, -30, 10, 30]; }
  get mbox() { return [-62, -44, 62, 44]; }
  get Iph() { return 0.4 * ENV.lux / 100000; }              // 0,4 A bij volle zon (≈100 000 lux)
  get nvt() { return 2 * 1.3 * vtAt(ENV.T); }
  get Is() { return 1e-7 * Math.pow(2, (ENV.T - 25) / 10); }
  stamp(S, n) {
    S.I(n[1], n[0], this.Iph);                               // fotostroom: binnen de cel van − naar +
    dStamp(S, n[0], n[1], this.Vd, this.Is, this.nvt);
    S.G(n[0], n[1], 1 / 2000);   // parallelweerstand (lek) 2 kΩ
  }
  iterate(x, n) { return dIter(this, 'Vd', x[n[0]] - x[n[1]], this.Is, this.nvt); }
  cur(U) { return dI(U, this.Is, this.nvt) + U / 2000 - this.Iph; }
  paths() { return [{ pts: [[-44, 18], [-30, 18], [-30, -18], [-44, -18]], I: this.I }]; }
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      line(ctx, [[-44, 18], [-30, 18], [-30, 5]], SW, SCH); line(ctx, [[-30, -4], [-30, -18], [-44, -18]], SW, SCH);
      line(ctx, [[-42, 5], [-18, 5]], SW, SCH); line(ctx, [[-36, -4], [-24, -4]], 5.5, SCH);
      text(ctx, '+', -14, 12, 12, SCH, 'center', 'bold');
      for (const d of [0, 10]) { line(ctx, [[2 + d, -22 + d], [-10 + d, -10 + d]], 2, SCH); arrowHead(ctx, -12 + d, -8 + d, 2.36, 6, SCH); }
      return;
    }
    moduleBox(ctx, -62, -44, 124, 81);
    rr(ctx, -26, -38, 82, 70, 3); fs(ctx, '#20242a', 1.8);
    for (const x0 of [-22, 16]) {
      const g = ctx.createLinearGradient(x0, -34, x0 + 36, 28); g.addColorStop(0, '#2c3f66'); g.addColorStop(1, '#16233d');
      ctx.fillStyle = g; ctx.fillRect(x0, -34, 36, 62);
      for (let i = 1; i < 6; i++) line(ctx, [[x0, -34 + i * 10.3], [x0 + 36, -34 + i * 10.3]], 0.6, 'rgba(160,180,210,.45)');
      line(ctx, [[x0 + 18, -34], [x0 + 18, 28]], 0.8, 'rgba(190,200,220,.6)');
    }
    const s = clamp(Math.log10(Math.max(ENV.lux, 1)) / 5, 0, 1);
    ctx.fillStyle = `rgba(255,255,255,${0.05 + 0.18 * s})`; ctx.fillRect(-22, -34, 74, 20);
    socket(ctx, -44, 18, 'red'); socket(ctx, -44, -18, 'black');
  }
  edit() { return [{ kind: 'info', text: () => 'Lichtsterkte instellen bij Omgeving (rechts). Volle zon ≈ 100 000 lux.' }]; }
}
Solar.prototype.type = 'zonnecel'; Solar.prototype.naam = 'Zonnecel';

