// ===== ONDERDELEN =====
const VIEW = { mode: 'real', flow: 'e', labels: true, values: false, power: false };
const NN = () => Sol.nNodes;

// --- tekenhulpjes ---
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function line(ctx, pts, w = 2, col = '#222') {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
function lead(ctx, pts) { // koperen aansluitdraadje (realistisch)
  line(ctx, pts, 8, OL); line(ctx, pts, 4.6, '#C98050');
}
const BUSKLEUR = { red: ['#ff6b5e', '#8f0f0f'], black: ['#6a6a6a', '#111'], yellow: ['#fff47e', '#b39b00'], blue: ['#73b8ff', '#0b4fa8'] };
function socket(ctx, x, y, col = 'red', r = 8) { // 4 mm-busje
  const c = BUSKLEUR[col] || BUSKLEUR.red, g = ctx.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r);
  g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); fs(ctx, g, 1.8);
  ctx.beginPath(); ctx.arc(x, y, r * .42, 0, Math.PI * 2); ctx.fillStyle = '#0b0b0b'; ctx.fill();
}
function screw(ctx, x, y, r = 4) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#9aa0a6'; ctx.fill();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 1; ctx.stroke();
  line(ctx, [[x - r * .7, y], [x + r * .7, y]], 1, '#444');
}
function post(ctx, x, y) { // metalen klempaaltje
  ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); fs(ctx, '#d3d6da', 1.8);
}
function moduleBox(ctx, x, y, w, h) { // grijs practicumkastje met opstaande rand
  rr(ctx, x, y + 7, w, h, 8); fs(ctx, '#aeb3b8', 2);
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f5f6f7'); g.addColorStop(1, '#dfe2e5');
  rr(ctx, x, y, w, h, 8); fs(ctx, g, 2);
}
function dot(ctx, x, y, r = 3.2, col = '#111') { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); }
function text(ctx, s, x, y, size = 11, col = '#111', align = 'center', weight = '') {
  ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function arrowHead(ctx, x, y, ang, s = 6, col = '#111') {
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x - s * Math.cos(ang - .45), y - s * Math.sin(ang - .45));
  ctx.lineTo(x - s * Math.cos(ang + .45), y - s * Math.sin(ang + .45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
const SCH = '#111'; // lijnkleur schema
const SW = 3;        // lijndikte schema
const OL = '#22364D'; // omtreklijn realistische onderdelen
function fs(ctx, fill, lw = 2) { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke(); }
function oc(ctx, x, y, r = 4.5, lw = 2.4) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = SCH; ctx.stroke(); }

// --- basisklasse ---
class El {
  constructor(x = 0, y = 0) { this.id = nextId++; this.x = x; this.y = y; this.ang = 0; this.ph = [0, 0, 0, 0, 0]; this.I = 0; }
  get canRotate() { return true; }
  terms() { return this.T.map(p => this.w(p[0], p[1])); }
  // ang = draaihoek in radialen (vrij te draaien)
  w(lx, ly) { const c = Math.cos(this.ang), s = Math.sin(this.ang); return { x: this.x + c * lx - s * ly, y: this.y + s * lx + c * ly }; }
  l(wx, wy) { const c = Math.cos(this.ang), s = Math.sin(this.ang), dx = wx - this.x, dy = wy - this.y; return { x: c * dx + s * dy, y: -s * dx + c * dy }; }
  hit(wx, wy, tol = 0) { const p = this.l(wx, wy), b = this.box; return p.x >= b[0] - tol && p.x <= b[2] + tol && p.y >= b[1] - tol && p.y <= b[3] + tol; }
  move(dx, dy) { this.x += dx; this.y += dy; }
  worldBox() {
    const b = this.box, c = [this.w(b[0], b[1]), this.w(b[2], b[1]), this.w(b[0], b[3]), this.w(b[2], b[3])];
    return [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  }
  stamp() {} post() {} update() {}
  paths() { return []; }
  value() { return ''; }
  edit() { return []; }
  props() { return {}; }
  warn() { return ''; }
}

// --- Draad ---
class Wire extends El {
  constructor(x, y) { super(); this.a = { x: x - 50, y }; this.b = { x: x + 50, y }; }
  get canRotate() { return false; }
  terms() { return [this.a, this.b]; }
  move(dx, dy) { this.a.x += dx; this.a.y += dy; this.b.x += dx; this.b.y += dy; }
  hit(wx, wy, tol = 0) {
    const ax = this.a.x, ay = this.a.y, bx = this.b.x - ax, by = this.b.y - ay, L2 = bx * bx + by * by || 1;
    const t = clamp(((wx - ax) * bx + (wy - ay) * by) / L2, 0, 1);
    return Math.hypot(wx - ax - t * bx, wy - ay - t * by) < 6 + tol;
  }
  worldBox() { return [Math.min(this.a.x, this.b.x), Math.min(this.a.y, this.b.y), Math.max(this.a.x, this.b.x), Math.max(this.a.y, this.b.y)]; }
  stamp(S, n) { S.G(n[0], n[1], 1 / CFG.draadWeerstand); }
  post(x, n) { this.I = (x[n[0]] - x[n[1]]) / CFG.draadWeerstand; }
  paths() { return [{ pts: [[this.a.x, this.a.y], [this.b.x, this.b.y]], I: this.I, world: true }]; }
  draw(ctx) {
    const p = [[this.a.x, this.a.y], [this.b.x, this.b.y]];
    if (VIEW.mode === 'schema') { line(ctx, p, SW, SCH); return; }
    line(ctx, p, 13, '#5A2E15'); line(ctx, p, 9.5, '#B96B39'); line(ctx, p, 3, 'rgba(244,196,158,.85)');
    for (const q of [this.a, this.b]) { ctx.beginPath(); ctx.arc(q.x, q.y, 6.5, 0, 7); fs(ctx, '#a9aeb4', 1.8); }
  }
  save() { return { type: 'draad', a: { ...this.a }, b: { ...this.b } }; }
}
Wire.prototype.type = 'draad'; Wire.prototype.naam = 'Draad';

// --- Batterij ---
class Battery extends El {
  constructor(x, y) { super(x, y); this.E = 4.5; this.r = 0.5; }
  get T() { return [[-50, 0], [50, 0]]; }       // 0 = min-pool, 1 = plus-pool
  get box() { return [-50, -16, 50, 16]; }
  get nVars() { return 1; }
  stamp(S, n, k) { S.V(n[1], n[0], k, this.E, Math.max(this.r, 1e-3)); }
  post(x, n, k) { this.I = -x[NN() + k]; this.U = x[n[1]] - x[n[0]]; }
  paths() { return [{ pts: [[-50, 0], [50, 0]], I: this.I }]; }
  value() { return nlNum(this.E) + ' V'; }
  warn() { return Math.abs(this.I) > 3 ? 'Kortsluiting! Er loopt een zeer grote stroom door de batterij.' : ''; }
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      line(ctx, [[-50, 0], [-5, 0]], SW, SCH); line(ctx, [[5, 0], [50, 0]], SW, SCH);
      line(ctx, [[-5, -7], [-5, 7]], 5, SCH); line(ctx, [[5, -14], [5, 14]], SW, SCH);
      text(ctx, '+', 14, -12, 12, SCH); return;
    }
    lead(ctx, [[-50, 0], [-40, 0]]); lead(ctx, [[44, 0], [50, 0]]);
    const g = ctx.createLinearGradient(0, -14, 0, 14);
    g.addColorStop(0, '#4b4f55'); g.addColorStop(.35, '#2a2d31'); g.addColorStop(1, '#141517');
    rr(ctx, -42, -14, 78, 28, 5); fs(ctx, g);
    const g2 = ctx.createLinearGradient(0, -14, 0, 14);
    g2.addColorStop(0, '#f6c247'); g2.addColorStop(.4, '#e09a12'); g2.addColorStop(1, '#a8670a');
    rr(ctx, 14, -14, 22, 28, 4); fs(ctx, g2);
    rr(ctx, 36, -6, 8, 12, 2); fs(ctx, '#b9bdc2');
    text(ctx, nlNum(this.E) + ' V', -14, 0, 10, '#f2f2f2', 'center', 'bold');
    text(ctx, '−', -36, 0, 12, '#ddd'); text(ctx, '+', 25, 0, 12, '#3b2500', 'center', 'bold');
  }
  edit() {
    return [
      { kind: 'slider', label: 'Spanning', min: 0.5, max: 12, step: 0.5, get: () => this.E, set: v => this.E = v, fmt: v => nlNum(v) + ' V' },
      { kind: 'slider', label: 'Inwendige weerstand', min: 0, max: 3, step: 0.1, get: () => this.r, set: v => this.r = v, fmt: v => nlFix(v, 1) + ' Ω' },
    ];
  }
  props() { return { E: this.E, r: this.r }; }
}
Battery.prototype.type = 'batterij'; Battery.prototype.naam = 'Batterij';

// --- Spanningsbron (voeding, zoals het practicumapparaat in de klas: alleen het DC-deel) ---
class Supply extends El {
  constructor(x, y) { super(x, y); this.V = 6; this.Ilim = 3; this.cc = false; this.on = true; }
  get canRotate() { return false; }
  get T() { return [[-58, 26], [-6, 26]]; }                       // 0 = − (zwart), 1 = + (rood)
  get box() { return VIEW.mode === 'schema' ? [-68, -30, 4, 34] : [-92, -60, 92, 48]; }
  get nVars() { return 1; }
  stamp(S, n, k) {
    const j = NN() + k;
    if (!this.on) { S.add(j, j, 1); return; }
    if (!this.cc) S.V(n[1], n[0], k, this.V, 0.01);
    else { S.add(j, j, 1); S.I(n[0], n[1], this.Ilim); S.G(n[0], n[1], 1e-6); }
  }
  iterate(x, n, k) {
    if (!this.on) return false;
    if (!this.cc) { const Iout = -x[NN() + k]; if (Iout > this.Ilim * 1.0001) { this.cc = true; return true; } }
    else { const U = x[n[1]] - x[n[0]]; if (U > this.V + 1e-6) { this.cc = false; return true; } }
    return false;
  }
  post(x, n, k) { this.U = x[n[1]] - x[n[0]]; this.I = !this.on ? 0 : this.cc ? this.Ilim : -x[NN() + k]; }
  value() { return this.on ? nlFix(this.V, 1) + ' V' : 'uit'; }
  knobHit(p) { return Math.hypot(p.x + 38, p.y + 14) < 18; }
  switchHit(p) { return p.x > 44 && p.x < 76 && p.y > -44 && p.y < 4; }   // aan/uit-schakelaar
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      const xL = -58, xR = -6, cx = -32;
      line(ctx, [[xL, 26], [xL, 0], [cx - 17, 0]], SW, SCH); line(ctx, [[cx + 17, 0], [xR, 0], [xR, 26]], SW, SCH);
      line(ctx, [[cx - 5, 0], [cx + 5, 0]], SW, SCH);
      for (const x of [cx - 11, cx + 11]) { oc(ctx, x, 0, 6); line(ctx, [[x - 8, 11], [x + 8, -11]], SW, SCH); }
      line(ctx, [[cx - 12, -22], [cx + 12, -22]], 2.2, SCH); ctx.setLineDash([4, 3]); line(ctx, [[cx - 12, -16], [cx + 12, -16]], 2.2, SCH); ctx.setLineDash([]);
      text(ctx, '−', xL - 8, 18, 15, SCH, 'center', '700'); text(ctx, '+', xR + 8, 18, 15, SCH, 'center', '700'); return;
    }
    // behuizing en frontplaat
    rr(ctx, -92, -60, 184, 108, 10); fs(ctx, '#2c3036', 2);
    const g = ctx.createLinearGradient(0, -54, 0, 42); g.addColorStop(0, '#f0f2f4'); g.addColorStop(1, '#dde1e5');
    rr(ctx, -86, -54, 172, 94, 6); fs(ctx, g, 1.5);
    rr(ctx, -80, -46, 160, 80, 5); ctx.lineWidth = 1; ctx.strokeStyle = '#7d8792'; ctx.stroke();
    ctx.fillStyle = '#eceff1'; ctx.fillRect(-74, -51, 96, 9);
    text(ctx, 'Voeding 0–12 V', -26, -46.5, 8, PRINT, 'center', 'italic 700');
    // schaal rond de knop
    const kx = -38, ky = -14;
    for (let v = 0; v <= 12; v += 2) {
      const a = (-135 + 270 * v / 12) * Math.PI / 180;
      dot(ctx, kx + 20 * Math.sin(a), ky - 20 * Math.cos(a), 1.2, PRINT);
      text(ctx, String(v), kx + 28 * Math.sin(a), ky - 28 * Math.cos(a), 7.5, PRINT, 'center', '600');
    }
    const a = (-135 + 270 * this.V / 12) * Math.PI / 180;
    ctx.beginPath(); ctx.arc(kx, ky, 15, 0, 7); fs(ctx, '#202327', 1.8);
    ctx.beginPath(); ctx.arc(kx, ky, 11, 0, 7); ctx.fillStyle = '#34383e'; ctx.fill();
    line(ctx, [[kx + 4 * Math.sin(a), ky - 4 * Math.cos(a)], [kx + 13 * Math.sin(a), ky - 13 * Math.cos(a)]], 2.6, '#ffffff');
    // display
    rr(ctx, 4, -41, 40, 19, 3); fs(ctx, '#1a1110', 1.5);
    text(ctx, this.on ? nlFix(this.V, 1) + ' V' : '', 24, -31.5, 11.5, '#ff4a2e', 'center', '700');
    // DC-busjes
    text(ctx, 'DC', -32, 21, 12, PRINT, 'center', '700');
    line(ctx, [[-40, 30], [-24, 30]], 1.4, PRINT); ctx.setLineDash([2.5, 2]); line(ctx, [[-40, 33.5], [-24, 33.5]], 1.4, PRINT); ctx.setLineDash([]);
    text(ctx, 'Max. 3 A', -32, 40, 6.5, PRINT, 'center', '600');
    text(ctx, '−', -58, 12, 11, PRINT, 'center', '700'); text(ctx, '+', -6, 12, 11, PRINT, 'center', '700');
    socket(ctx, -58, 26, 'black'); socket(ctx, -6, 26, 'red');
    // aan/uit-schakelaar
    rr(ctx, 48, -42, 24, 40, 3); fs(ctx, '#1f2226', 1.6);
    const gl = ctx.createLinearGradient(0, -40, 0, -4);
    gl.addColorStop(0, this.on ? '#ff6a4d' : '#9c2d22'); gl.addColorStop(1, this.on ? '#d4231a' : '#6e1c15');
    rr(ctx, 51, this.on ? -39 : -37, 18, 34, 3); fs(ctx, gl, 1.2);
    text(ctx, this.on ? 'I' : 'O', 60, this.on ? -14 : -30, 9, '#fff', 'center', '700');
    text(ctx, 'Aan/uit', 60, 4, 7, PRINT, 'center', '600');
    // lampje stroombegrenzing (overbelasting)
    ctx.beginPath(); ctx.arc(60, 22, 4.5, 0, 7); fs(ctx, this.on && this.cc ? '#ff3b1f' : '#5b2a24', 1.2);
    text(ctx, 'Overbelast', 60, 33, 6.5, PRINT, 'center', '600');
  }
  edit() {
    return [
      { kind: 'slider', label: 'Spanning', min: 0, max: 12, step: 0.1, get: () => this.V, set: v => this.V = v, fmt: v => nlFix(v, 1) + ' V' },
      { kind: 'slider', label: 'Stroombegrenzing', min: 0.1, max: 3, step: 0.1, get: () => this.Ilim, set: v => this.Ilim = v, fmt: v => nlFix(v, 1) + ' A' },
      { kind: 'button', label: () => this.on ? 'Uitzetten' : 'Aanzetten', click: () => { this.on = !this.on; } },
      { kind: 'warn', text: () => this.on && this.cc ? 'Overbelast: de stroom wordt begrensd, de spanning zakt.' : '' },
    ];
  }
  props() { return { V: this.V, Ilim: this.Ilim, on: this.on }; }
}
Supply.prototype.type = 'voeding'; Supply.prototype.naam = 'Spanningsbron';

// --- Schuifweerstand (3 aansluitingen: A, B = uiteinden, S = loper) ---
class Rheostat extends El {
  constructor(x, y) { super(x, y); this.Rt = 100; this.pos = 0.5; }
  get T() { return [[-80, 14], [80, 14], [-80, -30]]; }
  get box() { return [-84, -38, 84, 22]; }
  get R1() { return this.Rt * this.pos + 0.01; }
  get R2() { return this.Rt * (1 - this.pos) + 0.01; }
  stamp(S, n) { S.G(n[0], n[2], 1 / this.R1); S.G(n[2], n[1], 1 / this.R2); }
  post(x, n) { this.I1 = (x[n[0]] - x[n[2]]) / this.R1; this.I2 = (x[n[2]] - x[n[1]]) / this.R2; this.I = this.I1; }
  get sx() { return -60 + 120 * this.pos; }
  knobHit(p) { return Math.abs(p.x - this.sx) < 13 && p.y > -34 && p.y < 10; }
  paths() {
    const sx = this.sx;
    if (VIEW.mode === 'schema') {
      const s2 = -45 + 90 * this.pos;
      return [{ pts: [[-80, 14], [-80, 4], [s2, 4]], I: this.I1 }, { pts: [[s2, 4], [80, 4], [80, 14]], I: this.I2 },
        { pts: [[s2, 4], [s2, -22], [-80, -22], [-80, -30]], I: this.I1 - this.I2 }];
    }
    return [{ pts: [[-80, 14], [-66, 4], [sx, 4]], I: this.I1 }, { pts: [[sx, 4], [66, 4], [80, 14]], I: this.I2 },
      { pts: [[sx, 4], [sx, -22], [-80, -22], [-80, -30]], I: this.I1 - this.I2 }];
  }
  value() { return fmtR(this.Rt); }
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      const s2 = -45 + 90 * this.pos;
      line(ctx, [[-80, 14], [-80, 4], [-45, 4]], SW, SCH); line(ctx, [[45, 4], [80, 4], [80, 14]], SW, SCH);
      ctx.fillStyle = '#fff'; ctx.fillRect(-45, -3, 90, 14); ctx.lineWidth = SW; ctx.strokeStyle = SCH; ctx.strokeRect(-45, -3, 90, 14);
      line(ctx, [[-80, -30], [-80, -22], [s2, -22], [s2, -10]], SW, SCH); arrowHead(ctx, s2, -4, Math.PI / 2, 9, SCH);
      return;
    }
    // buis met wikkeling
    const g = ctx.createLinearGradient(0, -8, 0, 14); g.addColorStop(0, '#f0ece2'); g.addColorStop(1, '#bdb6a4');
    rr(ctx, -70, -8, 140, 22, 9); fs(ctx, g);
    for (let x = -64; x <= 64; x += 3.2) line(ctx, [[x, -7], [x + 1.6, 13]], 1.3, '#b0743f');
    // beugels
    for (const s of [-1, 1]) { rr(ctx, s * 76 - 4, -30, 8, 46, 2); fs(ctx, '#5e6670'); }
    // rail
    rr(ctx, -74, -25, 148, 6, 2); fs(ctx, '#9ea6ae');
    lead(ctx, [[-80, 14], [-66, 4]]); lead(ctx, [[66, 4], [80, 14]]);
    // loper
    const sx = this.sx;
    rr(ctx, sx - 9, -32, 18, 14, 3); fs(ctx, '#222');
    rr(ctx, sx - 3, -20, 6, 26, 2); ctx.fillStyle = '#c0c4c8'; ctx.fill();
    rr(ctx, sx - 6, -37, 12, 7, 3); fs(ctx, '#d23a2a');
    socket(ctx, -80, 14, 'black', 6.5); socket(ctx, 80, 14, 'black', 6.5); socket(ctx, -80, -30, 'red', 6.5);
    text(ctx, 'A', -80, 30, 9, '#333', 'center', 'bold'); text(ctx, 'B', 80, 30, 9, '#333', 'center', 'bold'); text(ctx, 'S', -92, -30, 9, '#333', 'center', 'bold');
  }
  edit() {
    return [
      { kind: 'select', label: 'Totale weerstand', options: [[10, '10 Ω'], [33, '33 Ω'], [100, '100 Ω'], [330, '330 Ω'], [1000, '1 kΩ']], get: () => this.Rt, set: v => this.Rt = +v },
      { kind: 'slider', label: 'Stand loper', min: 0, max: 1, step: 0.01, get: () => this.pos, set: v => this.pos = v, fmt: v => 'R(AS) = ' + fmtR(this.Rt * v) },
    ];
  }
  props() { return { Rt: this.Rt, pos: this.pos }; }
}
Rheostat.prototype.type = 'schuifweerstand'; Rheostat.prototype.naam = 'Schuifweerstand';

// --- Weerstandsdraad: R = ρ·ℓ / A ---
class ResWire extends El {
  constructor(x, y) { super(x, y); this.mat = 'constantaan'; this.L = 1; this.d = 0.3; }
  get T() { return [[-50, 0], [50, 0]]; }
  get box() { return [-50, -16, 50, 14]; }
  get R() { const A = Math.PI * (this.d * 1e-3) ** 2 / 4; return CFG.materialen[this.mat].rho * this.L / A + 1e-4; }
  stamp(S, n) { S.G(n[0], n[1], 1 / this.R); }
  post(x, n) { this.U = x[n[0]] - x[n[1]]; this.I = this.U / this.R; }
  paths() { return [{ pts: [[-50, 0], [-38, -4], [38, -4], [50, 0]], I: this.I }]; }
  value() { return `${CFG.materialen[this.mat].naam}, ${nlNum(this.L)} m, ⌀ ${nlNum(this.d)} mm`; }
  draw(ctx) {
    if (VIEW.mode === 'schema') {
      line(ctx, [[-50, 0], [-24, 0]], SW, SCH); line(ctx, [[24, 0], [50, 0]], SW, SCH);
      ctx.fillStyle = '#fff'; ctx.fillRect(-24, -7, 48, 14); ctx.lineWidth = SW; ctx.strokeStyle = SCH; ctx.strokeRect(-24, -7, 48, 14);
      return;
    }
    const g = ctx.createLinearGradient(0, -12, 0, 12); g.addColorStop(0, '#e2c08c'); g.addColorStop(1, '#b08a55');
    rr(ctx, -46, -12, 92, 22, 4); fs(ctx, g);
    for (let x = -36; x <= 36; x += 9) line(ctx, [[x, 5], [x, 9]], 1, '#6b5131');
    lead(ctx, [[-50, 0], [-38, -4]]); lead(ctx, [[38, -4], [50, 0]]);
    line(ctx, [[-38, -4], [38, -4]], clamp(0.6 + this.d * 3, 0.8, 3.5), CFG.materialen[this.mat].kleur);
    post(ctx, -38, -4); post(ctx, 38, -4);
  }
  edit() {
    return [
      { kind: 'select', label: 'Materiaal', options: Object.entries(CFG.materialen).map(([k, m]) => [k, m.naam]), get: () => this.mat, set: v => this.mat = v },
      { kind: 'slider', label: 'Lengte', min: 0.1, max: 2, step: 0.05, get: () => this.L, set: v => this.L = v, fmt: v => nlFix(v, 2) + ' m' },
      { kind: 'slider', label: 'Diameter', min: 0.1, max: 1, step: 0.05, get: () => this.d, set: v => this.d = v, fmt: v => nlFix(v, 2) + ' mm' },
      { kind: 'info', text: () => 'R = ' + fmtR(this.R) },
    ];
  }
  props() { return { mat: this.mat, L: this.L, d: this.d }; }
}
ResWire.prototype.type = 'weerstandsdraad'; ResWire.prototype.naam = 'Weerstandsdraad';

// --- Analoge meters ---
const METER = {
  amp: { title: 'AMP.', unit: 'A', ranges: CFG.ampBereik, labels: ['5', '0,5', '0,05', '0'], div: 50,
    rows: [['0', '1', '2', '3', '4', '5'], ['0', '0,1', '0,2', '0,3', '0,4', '0,5'], ['0', '0,01', '0,02', '0,03', '0,04', '0,05']] },
  volt: { title: 'VOLT', unit: 'V', ranges: CFG.voltBereik, labels: ['30', '15', '3', '0'], div: 30,
    rows: [['0', '10', '20', '30'], ['0', '5', '10', '15'], ['0', '1', '2', '3']] },
};
class Meter extends El {
  constructor(x, y, kind) { super(x, y); this.kind = kind; this.th = 0; this.vel = 0; this.defl = 0; this.blown = false; this.ov = 0; this.Ik = [0, 0, 0]; }
  get canRotate() { return false; }
  get M() { return METER[this.kind]; }
  get T() { return [[93, -38], [93, -12], [93, 14], [93, 40]]; }
  get box() { return [-112, -64, 112, 64]; }
  Rk(k) { const fs = this.M.ranges[k]; return this.kind === 'amp' ? CFG.ampSpanningVol / fs : fs * CFG.voltOhmPerVolt; }
  stamp(S, n) { if (this.blown) return; for (let k = 0; k < 3; k++) S.G(n[k], n[3], 1 / this.Rk(k)); }
  post(x, n) {
    let d = 0;
    for (let k = 0; k < 3; k++) { this.Ik[k] = this.blown ? 0 : (x[n[k]] - x[n[3]]) / this.Rk(k); d += this.Ik[k] * this.Rk(k) / (this.kind === 'amp' ? CFG.ampSpanningVol : this.M.ranges[k]); }
    this.defl = d; this.I = this.Ik[0] + this.Ik[1] + this.Ik[2];
  }
  update(dt) {
    const w = 2 * Math.PI * CFG.wijzerFreq, z = CFG.wijzerDemping, N = 12, h = dt / N;
    for (let i = 0; i < N; i++) {
      this.vel += (w * w * (this.defl - this.th) - 2 * z * w * this.vel) * h; this.th += this.vel * h;
      if (this.th > 1.06) { this.th = 1.06; this.vel *= -0.25; }
      if (this.th < -0.045) { this.th = -0.045; this.vel *= -0.25; }
    }
    if (this.kind === 'amp') {
      this.ov += (this.defl * this.defl - this.ov) * (1 - Math.exp(-dt / 0.3));
      if (this.ov > 9 && !this.blown) { this.blown = true; this.ov = 0; }
    }
  }
  value() { return ''; }
  activeRange() { // het bereik-busje waar een draad op zit
    for (let k = 0; k < 3; k++) if (this._n && Sol.nodeCount[this._n[k]] > 1) return k;
    return 0;
  }
  drawSchema(ctx) {
    const M = this.M, k0 = this.activeRange(), cx = 10;
    // kleine wijzerplaat voor het aflezen (alleen het gebruikte bereik)
    rr(ctx, -106, -42, 84, 68, 6); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#9aa6b2'; ctx.stroke();
    const px = -64, py = 20, A0 = -50 * Math.PI / 180, A1 = 50 * Math.PI / 180;
    const P = (r, f) => { const a = A0 + (A1 - A0) * f; return [px + r * Math.sin(a), py - r * Math.cos(a)]; };
    ctx.beginPath(); ctx.arc(px, py, 36, -Math.PI / 2 + A0, -Math.PI / 2 + A1); ctx.lineWidth = 1.2; ctx.strokeStyle = '#111'; ctx.stroke();
    for (let i = 0; i <= 10; i++) line(ctx, [P(36, i / 10), P(i % 5 ? 40 : 43, i / 10)], 1, '#111');
    const fs_ = M.ranges[k0], lab = v => nlNum(v);
    [[0, '0'], [0.5, lab(fs_ / 2)], [1, lab(fs_)]].forEach(([f, t]) => { const q = P(51, f); text(ctx, t, q[0], q[1], 8, '#111'); });
    const a = A0 + (A1 - A0) * this.th;
    line(ctx, [[px, py], [px + 44 * Math.sin(a), py - 44 * Math.cos(a)]], 1.8, '#c0221a'); dot(ctx, px, py, 2.5);
    text(ctx, M.unit, px, py - 14, 9, '#111', 'center', 'bold');
    // symbool volgens BINAS
    line(ctx, [[cx, 24], [cx, 40], [87, 40]], SW, SCH);
    for (let k = 0; k < 3; k++) {
      const y = this.T[k][1], act = k === k0;
      line(ctx, [[cx + 24, 0], [62, y], [87, y]], act ? SW : 1.4, act ? SCH : '#9aa6b2');
      text(ctx, M.labels[k], 74, y - 9, 9, act ? '#111' : '#7d8894', 'center', 'bold');
    }
    text(ctx, '0', 74, 31, 9, '#111', 'center', 'bold');
    ctx.beginPath(); ctx.arc(cx, 0, 24, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = SW; ctx.strokeStyle = SCH; ctx.stroke();
    text(ctx, M.unit, cx, 1, 24, SCH, 'center', 'bold');
    for (let k = 0; k < 4; k++) oc(ctx, 93, this.T[k][1], 5);
  }
  draw(ctx) {
    if (VIEW.mode === 'schema') { this.drawSchema(ctx); return; }
    const M = this.M;
    // kast
    const g = ctx.createLinearGradient(0, -64, 0, 64); g.addColorStop(0, '#F5B64A'); g.addColorStop(1, '#EBA634');
    rr(ctx, -112, -64, 224, 128, 6); fs(ctx, g, 2.6);
    // venster
    const wx = -102, wy = -56, ww = 132, wh = 76;
    rr(ctx, wx - 3, wy - 3, ww + 6, wh + 6, 4); ctx.fillStyle = '#6d6f73'; ctx.fill();
    rr(ctx, wx, wy, ww, wh, 3); ctx.fillStyle = '#f8f9f7'; ctx.fill();
    screw(ctx, wx - 7, -18, 3.3); screw(ctx, wx + ww + 7, -18, 3.3);
    const px = wx + ww / 2, py = wy + wh + 10;
    ctx.save(); rr(ctx, wx, wy, ww, wh, 3); ctx.clip();
    // schaalboog en streepjes
    const A0 = -50 * Math.PI / 180, A1 = 50 * Math.PI / 180;
    const P = (r, f) => { const a = A0 + (A1 - A0) * f; return [px + r * Math.sin(a), py - r * Math.cos(a)]; };
    ctx.beginPath(); ctx.arc(px, py, 64, -Math.PI / 2 + A0, -Math.PI / 2 + A1); ctx.lineWidth = 1; ctx.strokeStyle = '#111'; ctx.stroke();
    for (let i = 0; i <= M.div; i++) {
      const f = i / M.div, big = i % 10 === 0, mid = i % 5 === 0;
      line(ctx, [P(64, f), P(big ? 73 : mid ? 70 : 67.5, f)], big ? 1.2 : 0.8, '#111');
    }
    const rads = [78, 55, 44], sizes = [8.5, 7, 6.2];
    M.rows.forEach((row, ri) => row.forEach((s, i) => { const q = P(rads[ri], i / (row.length - 1)); text(ctx, s, q[0], q[1], sizes[ri], '#111'); }));
    text(ctx, M.unit, px, py - 26, 10, '#111');
    // wijzer
    const a = A0 + (A1 - A0) * this.th, L = 82;
    ctx.beginPath(); ctx.moveTo(px - 1.6 * Math.cos(a), py - 1.6 * Math.sin(a)); ctx.lineTo(px + L * Math.sin(a), py - L * Math.cos(a));
    ctx.lineTo(px + 1.6 * Math.cos(a), py + 1.6 * Math.sin(a)); ctx.closePath(); ctx.fillStyle = '#151515'; ctx.fill();
    ctx.restore();
    // tekst en busjes
    text(ctx, M.title, 46, -54, 10, '#111', 'left', 'bold');
    M.labels.forEach((s, k) => { text(ctx, s, 78, this.T[k][1], 11, '#111', 'right', 'bold'); socket(ctx, 93, this.T[k][1], k === 3 ? 'black' : 'red', 8); });
    text(ctx, M.unit, -10, 43, 34, '#111', 'center', 'bold');
    screw(ctx, -60, 44, 3.3);
    text(ctx, '=', 18, 44, 13, '#111', 'center', 'bold');
    rr(ctx, 28, 38, 16, 11, 2); ctx.fillStyle = '#1d1d1d'; ctx.fill(); rr(ctx, 29, 39, 7, 9, 1.5); ctx.fillStyle = '#555'; ctx.fill();
    text(ctx, '~', 53, 43, 13, '#111', 'center', 'bold');
    if (this.blown) { rr(ctx, -100, -2, 128, 18, 3); ctx.fillStyle = 'rgba(190,30,20,.9)'; ctx.fill(); text(ctx, 'ZEKERING DEFECT', -36, 7, 9.5, '#fff', 'center', 'bold'); }
  }
  edit() {
    const out = [{ kind: 'info', text: () => this.kind === 'amp'
      ? 'Sluit aan op 0 (−) en één bereik (+). Inwendige weerstand: 0,02 Ω / 0,2 Ω / 2 Ω.'
      : 'Sluit aan op 0 (−) en één bereik (+). Inwendige weerstand: 20 kΩ per volt.' }];
    if (this.kind === 'amp') {
      out.push({ kind: 'button', label: 'Zekering vervangen', show: () => this.blown, click: () => { this.blown = false; this.ov = 0; } });
      out.push({ kind: 'warn', text: () => this.blown ? 'Meterzekering doorgebrand: veel te grote stroom voor dit bereik!' : '' });
    }
    out.push({ kind: 'warn', text: () => this.th >= 1.05 ? 'Wijzer slaat uit tegen de aanslag: kies een groter bereik.' : this.th <= -0.04 ? 'Wijzer slaat naar links: + en − zijn verwisseld.' : '' });
    return out;
  }
  save() { return { type: this.type, x: this.x, y: this.y, ang: 0 }; }
}
class AmpMeter extends Meter { constructor(x, y) { super(x, y, 'amp'); } }
AmpMeter.prototype.type = 'ampmeter'; AmpMeter.prototype.naam = 'Stroommeter';
class VoltMeter extends Meter { constructor(x, y) { super(x, y, 'volt'); } }
VoltMeter.prototype.type = 'voltmeter'; VoltMeter.prototype.naam = 'Spanningsmeter';

// Gereedschapskist: volgorde en (eventueel) andere naam in de lijst
