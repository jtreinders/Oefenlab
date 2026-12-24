'use strict';
// ===== INSTELLINGEN =====
const CFG = {
  draadWeerstand: 0.005,     // Ω per verbindingssnoer
  schakelaarDicht: 0.005,    // Ω gesloten contact
  gmin: 1e-9,                // S, kleine lek naar 'aarde' zodat losse delen rekenbaar blijven
  snapPx: 14,                // vangafstand in schermpixels voor aansluitingen
  // Analoge meters
  ampBereik: [5, 0.5, 0.05],          // A, volgorde busjes van boven naar beneden
  ampSpanningVol: 0.1,                // V spanningsval bij volle uitslag (bepaalt shuntweerstand)
  voltBereik: [30, 15, 3],            // V
  voltOhmPerVolt: 20000,              // Ω/V gevoeligheid voltmeter
  wijzerFreq: 1.6,                    // Hz eigenfrequentie wijzer
  wijzerDemping: 0.55,                // <1 geeft lichte doorschot
  // Soortelijke weerstand (Ω·m, bij 20 °C) – controleer eventueel met je eigen BINAS-uitgave
  materialen: {
    koper:       { naam: 'koper',       rho: 0.017e-6, kleur: '#c8773a' },
    aluminium:   { naam: 'aluminium',   rho: 0.027e-6, kleur: '#c9ced3' },
    ijzer:       { naam: 'ijzer',       rho: 0.105e-6, kleur: '#7d7f82' },
    constantaan: { naam: 'constantaan', rho: 0.45e-6,  kleur: '#b7a98a' },
    nichroom:    { naam: 'nichroom',    rho: 1.1e-6,   kleur: '#9a9da3' },
  },
  lampTypes: [
    { u: 2.5, i: 0.3 }, { u: 3.5, i: 0.2 }, { u: 6, i: 0.05 }, { u: 6, i: 0.5 }, { u: 12, i: 0.1 },
  ],
};

// ===== HULPFUNCTIES =====
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
let nextId = 1;
function nlNum(v, sig = 3) {
  if (!isFinite(v)) return '∞';
  if (Math.abs(v) < 1e-12) return '0';
  let s = Number(v.toPrecision(sig)).toString();
  if (s.includes('e')) s = v.toExponential(1);
  return s.replace('.', ',');
}
const nlFix = (v, d) => v.toFixed(d).replace('.', ',');
function fmtR(R) {
  if (R >= 1e6) return nlNum(R / 1e6) + ' MΩ';
  if (R >= 1e3) return nlNum(R / 1e3) + ' kΩ';
  return nlNum(R) + ' Ω';
}
function fmtI(I) { return Math.abs(I) < 1 ? nlNum(I * 1000) + ' mA' : nlNum(I) + ' A'; }
function rotv(x, y, r) {
  switch (r & 3) { case 0: return [x, y]; case 1: return [-y, x]; case 2: return [-x, -y]; default: return [y, -x]; }
}
const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
const E12ALL = (() => { const a = []; for (let d = 0; d <= 5; d++) for (const v of E12) a.push(+(v * 10 ** d).toPrecision(3)); a.push(1e6); return a; })();

// ===== REKENHART =====
// Gemodificeerde knooppuntanalyse (MNA). Elk onderdeel 'stempelt' zijn bijdrage in de matrix.
// Niet-lineaire onderdelen (lamp via temperatuur, voeding met stroombegrenzing, later diode/transistor)
// passen hun model aan in iterate(); er wordt herhaald tot niets meer verandert.
class MNA {
  constructor(nNodes, nVars) {
    this.n = nNodes; this.size = nNodes + nVars;
    this.A = new Float64Array(this.size * this.size); this.b = new Float64Array(this.size);
  }
  add(i, j, v) { if (i >= 0 && j >= 0) this.A[i * this.size + j] += v; }
  /** geleiding g tussen knopen a en b */
  G(a, b, g) { this.add(a, a, g); this.add(b, b, g); this.add(a, b, -g); this.add(b, a, -g); }
  /** stroombron: stroom I loopt door het onderdeel van a naar b */
  I(a, b, I) { if (a >= 0) this.b[a] -= I; if (b >= 0) this.b[b] += I; }
  /** spanningsbron E (p = plus, n = min) met inwendige weerstand r; hulpvariabele k = stroom van p door de bron naar n */
  V(p, n, k, E, r) {
    const j = this.n + k;
    this.add(p, j, 1); this.add(n, j, -1); this.add(j, p, 1); this.add(j, n, -1); this.add(j, j, -r);
    this.b[j] += E;
  }
  solve() {
    const N = this.size, A = this.A, b = this.b.slice();
    for (let c = 0; c < N; c++) {
      let piv = c, best = Math.abs(A[c * N + c]);
      for (let r = c + 1; r < N; r++) { const v = Math.abs(A[r * N + c]); if (v > best) { best = v; piv = r; } }
      if (best < 1e-30) { A[c * N + c] = 1e-30; continue; }
      if (piv !== c) {
        for (let k = 0; k < N; k++) { const t = A[c * N + k]; A[c * N + k] = A[piv * N + k]; A[piv * N + k] = t; }
        const t = b[c]; b[c] = b[piv]; b[piv] = t;
      }
      const d = A[c * N + c];
      for (let r = c + 1; r < N; r++) {
        const f = A[r * N + c] / d; if (f === 0) continue;
        for (let k = c; k < N; k++) A[r * N + k] -= f * A[c * N + k];
        b[r] -= f * b[c];
      }
    }
    const x = new Float64Array(N);
    for (let r = N - 1; r >= 0; r--) {
      let s = b[r];
      for (let k = r + 1; k < N; k++) s -= A[r * N + k] * x[k];
      x[r] = s / A[r * N + r];
    }
    return x;
  }
}

// Dezelfde modelstempels leveren per onderdeel de stromen voor de knooppuntcontrole.
class AuditedMNA extends MNA {
  constructor(nNodes, nVars) {
    super(nNodes, nVars);
    this.parts = [];
    this.entries = null;
  }
  stampPart(element) {
    const coefficients = [], inputs = [], links = [];
    this.entries = { coefficients, inputs, links };
    element.stamp(this, element._n, element._k);
    this.parts.push({ element, coefficients, inputs, links });
    this.entries = null;
  }
  add(row, col, value) {
    super.add(row, col, value);
    if (this.entries && row >= 0 && row < this.n && col >= 0) {
      this.entries.coefficients.push([row, col, value]);
    }
  }
  G(a, b, value) {
    super.G(a, b, value);
    if (value !== 0 && a >= 0 && b >= 0 && a !== b) this.entries.links.push({ a, b });
  }
  V(a, b, index, emf, resistance) {
    super.V(a, b, index, emf, resistance);
    if (a >= 0 && b >= 0 && a !== b) this.entries.links.push({ a, b });
  }
  I(a, b, amps) {
    super.I(a, b, amps);
    if (a >= 0) this.entries.inputs.push([a, amps]);
    if (b >= 0) this.entries.inputs.push([b, -amps]);
  }
}
function nodeBalance(parts, solution, nNodes, numericalLeak) {
  const sums = Array.from({ length: nNodes }, (_, id) => ({
    id, volts: solution[id], currents: [], leakage: solution[id] * numericalLeak, residual: solution[id] * numericalLeak
  }));
  const edges = [];
  for (const { element, coefficients, inputs, links } of parts) {
    const terminalCurrents = new Map();
    for (const [row, col, value] of coefficients) {
      terminalCurrents.set(row, (terminalCurrents.get(row) ?? 0) + value * solution[col]);
    }
    for (const [row, value] of inputs) {
      terminalCurrents.set(row, (terminalCurrents.get(row) ?? 0) + value);
    }
    for (const [row, amps] of terminalCurrents) {
      sums[row].currents.push({ name: element.naam || element.type || 'Onderdeel', amps });
      sums[row].residual += amps;
    }
    const name = element.naam || element.type || 'Onderdeel';
    for (const link of links) edges.push({ ...link, name });
  }
  return { sums, edges };
}

function firstMesh(edges, nodes) {
  const forest = nodes.map(() => []);
  for (const { a, b, name } of edges) {
    const previous = new Map([[b, null]]);
    const queue = [b];
    for (const current of queue) {
      if (current === a) break;
      for (const next of forest[current]) {
        if (previous.has(next.to)) continue;
        previous.set(next.to, { from: current, name: next.name });
        queue.push(next.to);
      }
    }
    if (!previous.has(a)) {
      forest[a].push({ to: b, name });
      forest[b].push({ to: a, name });
      continue;
    }
    const mesh = [];
    for (let to = a; to !== b;) {
      const { from, name: branch } = previous.get(to);
      mesh.unshift({ from, to, name: branch, volts: nodes[to].volts - nodes[from].volts });
      to = from;
    }
    return [{ from: a, to: b, name, volts: nodes[b].volts - nodes[a].volts }, ...mesh];
  }
  return [];
}

const Sol = { x: null, nNodes: 0, nodeCount: [], dt: 1 / 60 };

function connectivity(elements) {
  const T = [];
  for (const e of elements) {
    e._t = e.terms(); e._n = new Array(e._t.length);
    e._t.forEach((p, i) => T.push({ e, i, x: p.x, y: p.y }));
  }
  const par = T.map((_, i) => i);
  const find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const dx = T[i].x - T[j].x, dy = T[i].y - T[j].y;
    if (dx * dx + dy * dy < 0.25) { const a = find(i), b = find(j); if (a !== b) par[a] = b; }
  }
  const map = new Map(); let n = 0; const count = [];
  T.forEach((t, i) => {
    const r = find(i); if (!map.has(r)) { map.set(r, n++); count.push(0); }
    const id = map.get(r); t.e._n[t.i] = id; count[id]++;
  });
  return { nNodes: n, count };
}

function solveCircuit(dt = 1 / 60) {
  Sol.dt = Math.max(dt, 1e-3);   // tijdstap voor condensatoren (impliciete Euler)
  const els = Circuit.elements;
  const { nNodes, count } = connectivity(els);
  let nv = 0; for (const e of els) { e._k = nv; nv += e.nVars || 0; }
  let x = null, audited;
  Sol.nNodes = nNodes;
  for (let it = 0; it < 100; it++) {
    const S = Sol.auditRequested ? new AuditedMNA(nNodes, nv) : new MNA(nNodes, nv);
    for (const e of els) {
      if (Sol.auditRequested) S.stampPart(e);
      else e.stamp(S, e._n, e._k);
    }
    audited = S.parts;
    for (let i = 0; i < nNodes; i++) S.add(i, i, CFG.gmin);
    x = S.solve();
    let changed = false;
    for (const e of els) if (e.iterate && e.iterate(x, e._n, e._k)) changed = true;
    if (!changed) break;
  }
  if (audited) {
    Sol.audit = nodeBalance(audited, x, nNodes, CFG.gmin);
    Sol.auditRequested = false;
  }
  Sol.x = x; Sol.nNodes = nNodes; Sol.nodeCount = count;
  for (const e of els) { e.post(x, e._n, e._k); e._v = e._n.map(i => x[i]); }
}
