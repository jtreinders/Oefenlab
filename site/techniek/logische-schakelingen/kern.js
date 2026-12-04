/* Logische schakelingen – rekenkern (geen DOM). Getest in bronnen/tests/logische-schakelingen.test.mjs.
 *
 * - Poorten en een kleine netlijst-simulator (ook systeembordblokken: sensor, comparator, geheugencel, teller).
 * - Booleaanse formules: inlezen, uitrekenen, waarheidstabel, gelijkwaardigheid, omzetten naar een schakeling.
 * - Vereenvoudigen (Quine-McCluskey met kleinste dekking) en Karnaugh-indeling.
 * - Flipflops, tellers en een eenvoudige toestandsmachine.
 */

/* ---------- poorten ---------- */
export const POORT = {
  AND:  {naam: 'EN-poort',   en: 'AND',  iec: '&',  inv: false, min: 2, f: a => a.every(Boolean)},
  OR:   {naam: 'OF-poort',   en: 'OR',   iec: '≥1', inv: false, min: 2, f: a => a.some(Boolean)},
  NOT:  {naam: 'invertor',   en: 'NOT',  iec: '1',  inv: true,  min: 1, f: a => !a[0]},
  NAND: {naam: 'NAND-poort', en: 'NAND', iec: '&',  inv: true,  min: 2, f: a => !a.every(Boolean)},
  NOR:  {naam: 'NOR-poort',  en: 'NOR',  iec: '≥1', inv: true,  min: 2, f: a => !a.some(Boolean)},
  XOR:  {naam: 'XOR-poort',  en: 'XOR',  iec: '=1', inv: false, min: 2, f: a => a.filter(Boolean).length % 2 === 1},
  XNOR: {naam: 'XNOR-poort', en: 'XNOR', iec: '=1', inv: true,  min: 2, f: a => a.filter(Boolean).length % 2 === 0},
};
export const isPoort = t => Object.prototype.hasOwnProperty.call(POORT, t);
/** Uitgang van een poort (0 of 1) bij ingangen (0/1 of true/false). */
export const poort = (t, ins) => POORT[t].f(ins.map(Boolean)) ? 1 : 0;

/* ---------- netlijst ----------
 * Knoop: {id, t, in:[ids], label?}. Soorten t:
 *  'in'     schakelaar of drukknop; waarde uit inp[id] (0/1)
 *  'sensor' analoge spanning in volt uit inp[id]
 *  'comp'   comparator: 1 als spanning(in[0]) > ref (ref in volt, of inp[id+'.ref'])
 *  'puls'   pulsgenerator: waarde uit inp[id] (de klok wordt buiten de kern bijgehouden)
 *  'mem'    geheugencel: in[0] = set, in[1] = reset (reset wint)
 *  'teller' telt opgaande flanken van in[0]; in[1] = reset; waarde = stand (getal)
 *  'bit'    bit k van de teller in[0]
 *  'uit'    led, zoemer of relais: neemt in[0] over
 *  AND, OR, NOT, NAND, NOR, XOR, XNOR
 * st bewaart de toestand van geheugencellen en tellers tussen twee aanroepen.
 */
export function volgorde(net) {
  const per = new Map(net.map(k => [k.id, k])), klaar = new Set(), uit = [];
  const bezoek = (k, pad = new Set()) => {
    if (klaar.has(k.id)) return;
    if (pad.has(k.id)) throw new Error('kring in de schakeling bij ' + k.id);
    pad.add(k.id);
    for (const i of k.in || []) { const b = per.get(i); if (!b) throw new Error('onbekende ingang ' + i); bezoek(b, pad); }
    pad.delete(k.id); klaar.add(k.id); uit.push(k);
  };
  net.forEach(k => bezoek(k));
  return uit;
}
export function evalueer(net, inp = {}, st = {}) {
  const v = {};
  for (const k of volgorde(net)) {
    const ins = (k.in || []).map(i => v[i]);
    // een onbekend blok ('?') of een onbekende ingang geeft een onbekende uitgang
    if (k.t === '?' || ins.some(x => x === undefined)) { v[k.id] = undefined; continue; }
    if (k.t === 'in' || k.t === 'puls') v[k.id] = inp[k.id] ? 1 : 0;
    else if (k.t === 'sensor') v[k.id] = Number(inp[k.id] ?? 0);
    else if (k.t === 'comp') { const ref = Number(inp[k.id + '.ref'] ?? k.ref ?? 2.5); v[k.id] = ins[0] > ref ? 1 : 0; }
    else if (k.t === 'mem') { const s = st[k.id] || 0; v[k.id] = st[k.id] = ins[1] ? 0 : ins[0] ? 1 : s; }
    else if (k.t === 'teller') {
      const s = st[k.id] || {n: 0, vorig: 0}, mod = k.mod || 16;
      if (ins[1]) s.n = 0; else if (ins[0] && !s.vorig) s.n = (s.n + 1) % mod;
      s.vorig = ins[0]; st[k.id] = s; v[k.id] = s.n;
    }
    else if (k.t === 'bit') v[k.id] = (ins[0] >> k.bit) & 1;
    else if (k.t === 'uit') v[k.id] = ins[0] ? 1 : 0;
    else if (k.t === 'aan') v[k.id] = 1;
    else if (isPoort(k.t)) v[k.id] = poort(k.t, ins);
    else throw new Error('onbekend blok ' + k.t);
  }
  return v;
}

/* ---------- Booleaanse formules ----------
 * AST: {op:'var',n} | {op:'c',v} | {op:'not',a} | {op:'and'|'or'|'xor'|'nand'|'nor', a, b}
 * Invoer mag op veel manieren: ¬A, !A, ~A, A', NIET A, NOT A · A·B, A*B, A&B, AB, A EN B, A AND B
 * A+B, A|B, A OF B, A OR B · A⊕B, A^B, A XOR B · A NAND B, A NOR B · A̅ (streep boven één letter).
 */
const WOORD = {NIET: 'not', NOT: 'not', EN: 'and', AND: 'and', OF: 'or', OR: 'or', XOR: 'xor', XOF: 'xor', NAND: 'nand', NOR: 'nor'};
function tokens(s) {
  const t = []; let i = 0;
  s = String(s).normalize('NFD');
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '̅' || c === '̄') { t.push({k: 'post'}); i++; continue; } // streep boven de vorige letter
    if (/[A-Za-z]/.test(c)) {
      let j = i; while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
      const w = s.slice(i, j), W = w.toUpperCase();
      if (WOORD[W] && (w.length > 1)) t.push({k: WOORD[W] === 'not' ? 'not' : 'bin', op: WOORD[W]});
      else for (const ch of w) t.push({k: 'var', n: ch.toUpperCase()});
      i = j; continue;
    }
    if (c === '0' || c === '1') { t.push({k: 'c', v: +c}); i++; continue; }
    if ('¬!~'.includes(c)) { t.push({k: 'not'}); i++; continue; }
    if ("'’′".includes(c)) { t.push({k: 'post'}); i++; continue; }
    if ('·*&.∧⋅•×'.includes(c)) { t.push({k: 'bin', op: 'and'}); i++; continue; }
    if ('+|∨'.includes(c)) { t.push({k: 'bin', op: 'or'}); i++; continue; }
    if ('⊕^'.includes(c)) { t.push({k: 'bin', op: 'xor'}); i++; continue; }
    if (c === '(' || c === ')') { t.push({k: c}); i++; continue; }
    throw new Error(`Dit teken ken ik niet: ${c}`);
  }
  return t;
}
const PRIO = {or: 1, nor: 1, xor: 2, and: 3, nand: 3};
export function leesFormule(s) {
  const t = tokens(s); let p = 0;
  if (!t.length) throw new Error('Typ een formule.');
  const kijk = () => t[p];
  function atoom() {
    const x = t[p++];
    if (!x) throw new Error('De formule houdt te vroeg op.');
    let r;
    if (x.k === 'not') r = {op: 'not', a: atoom()};
    else if (x.k === 'var') r = {op: 'var', n: x.n};
    else if (x.k === 'c') r = {op: 'c', v: x.v};
    else if (x.k === '(') { r = expr(0); if (t[p++]?.k !== ')') throw new Error('Er mist een haakje sluiten.'); }
    else throw new Error('Hier verwacht ik een letter, NIET of een haakje.');
    while (kijk()?.k === 'post') { p++; r = {op: 'not', a: r}; }
    return r;
  }
  function expr(min) {
    let l = atoom();
    for (;;) {
      const x = kijk();
      let op = null;
      if (x?.k === 'bin') op = x.op;
      else if (x && (x.k === 'var' || x.k === 'c' || x.k === '(' || x.k === 'not')) op = 'and'; // AB = A·B
      if (!op || PRIO[op] < min) return l;
      if (x.k === 'bin') p++;
      const r = expr(PRIO[op] + 1);
      l = {op, a: l, b: r};
    }
  }
  const r = expr(0);
  if (p < t.length) throw new Error(t[p].k === ')' ? 'Er staat een haakje sluiten te veel.' : 'Ik snap het einde van de formule niet.');
  return r;
}
export function waarde(a, env) {
  switch (a.op) {
    case 'var': return env[a.n] ? 1 : 0;
    case 'c': return a.v;
    case 'not': return waarde(a.a, env) ? 0 : 1;
    case 'and': return waarde(a.a, env) & waarde(a.b, env);
    case 'or': return waarde(a.a, env) | waarde(a.b, env);
    case 'xor': return waarde(a.a, env) ^ waarde(a.b, env);
    case 'nand': return 1 - (waarde(a.a, env) & waarde(a.b, env));
    case 'nor': return 1 - (waarde(a.a, env) | waarde(a.b, env));
  }
  throw new Error('onbekende bewerking');
}
export function letters(a, s = new Set()) {
  if (a.op === 'var') s.add(a.n);
  if (a.a) letters(a.a, s); if (a.b) letters(a.b, s);
  return [...s].sort();
}
/** Rijen van de waarheidstabel: A is de hoogste bit, dus 00, 01, 10, 11. */
export function omgevingen(vars) {
  const n = vars.length, r = [];
  for (let m = 0; m < (1 << n); m++) { const e = {}; vars.forEach((x, i) => e[x] = (m >> (n - 1 - i)) & 1); r.push(e); }
  return r;
}
export const tabel = (a, vars = letters(a)) => omgevingen(vars).map(e => waarde(a, e));
export function gelijk(a, b) {
  const v = [...new Set([...letters(a), ...letters(b)])].sort();
  return omgevingen(v).every(e => waarde(a, e) === waarde(b, e));
}
export function aantalLetters(a) { return a.op === 'var' ? 1 : (a.a ? aantalLetters(a.a) : 0) + (a.b ? aantalLetters(a.b) : 0); }
/** Formule als tekst. stijl 'nl': ¬ · + ⊕ ; NAND/NOR als ¬(…). */
export function schrijf(a, ouder = 0) {
  const P = {or: 1, xor: 2, and: 3};
  switch (a.op) {
    case 'var': return a.n;
    case 'c': return String(a.v);
    case 'not': { const x = schrijf(a.a, 4); return '¬' + x; }
    case 'nand': return '¬(' + schrijf({op: 'and', a: a.a, b: a.b}) + ')';
    case 'nor': return '¬(' + schrijf({op: 'or', a: a.a, b: a.b}) + ')';
  }
  const sym = {and: '·', or: ' + ', xor: ' ⊕ '}[a.op], pr = P[a.op];
  const s = schrijf(a.a, pr) + sym + schrijf(a.b, pr);
  return pr < ouder ? '(' + s + ')' : s;
}

/* Formule → schakeling (netlijst). Ketens van dezelfde poort worden één poort met meer ingangen. */
export function naarSchakeling(a) {
  const net = [], vars = letters(a); let n = 0;
  vars.forEach(x => net.push({id: x, t: 'in', label: x}));
  const plat = (x, op) => (x.op === op ? [...plat(x.a, op), ...plat(x.b, op)] : [x]);
  function bouw(x) {
    if (x.op === 'var') return x.n;
    if (x.op === 'c') { const id = 'k' + (n++); net.push({id, t: x.v ? 'aan' : 'in', in: [], label: String(x.v)}); return id; }
    let t, kinderen;
    if (x.op === 'not') {
      if (x.a.op === 'and' || x.a.op === 'or') { t = x.a.op === 'and' ? 'NAND' : 'NOR'; kinderen = plat(x.a, x.a.op); }
      else { t = 'NOT'; kinderen = [x.a]; }
    } else if (x.op === 'nand' || x.op === 'nor') { t = x.op.toUpperCase(); kinderen = [x.a, x.b]; }
    else { t = x.op.toUpperCase(); kinderen = plat(x, x.op); }
    const ins = kinderen.map(bouw), id = 'g' + (n++);
    net.push({id, t, in: ins});
    return id;
  }
  const top = bouw(a);
  net.push({id: 'Q', t: 'uit', in: [top], label: 'Q'});
  return net;
}

/* ---------- vereenvoudigen ---------- */
const telBits = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
/** Implicant {m: masker van de bits die meetellen, w: waarde}. Geeft de priemimplicanten. */
export function priemImplicanten(n, enen, dc = []) {
  const vol = (1 << n) - 1;
  let groep = [...new Set([...enen, ...dc])].map(x => ({m: vol, w: x}));
  const priem = [];
  while (groep.length) {
    const nieuw = new Map(), gebruikt = new Set();
    for (let i = 0; i < groep.length; i++) for (let j = i + 1; j < groep.length; j++) {
      const p = groep[i], q = groep[j];
      if (p.m !== q.m) continue;
      const d = p.w ^ q.w;
      if (telBits(d) !== 1) continue;
      const r = {m: p.m & ~d, w: p.w & ~d};
      nieuw.set(r.m + ':' + r.w, r); gebruikt.add(i); gebruikt.add(j);
    }
    groep.forEach((p, i) => { if (!gebruikt.has(i)) priem.push(p); });
    groep = [...nieuw.values()];
  }
  const uniek = new Map(priem.map(p => [p.m + ':' + p.w, p]));
  return [...uniek.values()];
}
const dekt = (p, x) => (x & p.m) === p.w;
/** Kleinste som van producten: zo min mogelijk termen, daarna zo min mogelijk letters. */
export function vereenvoudig(n, enen, dc = []) {
  if (!enen.length) return [];
  const pr = priemImplicanten(n, enen, dc).filter(p => enen.some(x => dekt(p, x)));
  let beste = null;
  const kosten = s => s.length * 100 + s.reduce((t, p) => t + telBits(p.m), 0);
  const k = pr.length;
  for (let grootte = 1; grootte <= k && !beste; grootte++) {
    const kies = (start, gekozen) => {
      if (gekozen.length === grootte) {
        if (enen.every(x => gekozen.some(p => dekt(p, x)))) if (!beste || kosten(gekozen) < kosten(beste)) beste = [...gekozen];
        return;
      }
      for (let i = start; i < k; i++) { gekozen.push(pr[i]); kies(i + 1, gekozen); gekozen.pop(); }
    };
    kies(0, []);
  }
  return beste.sort((p, q) => q.m - p.m || q.w - p.w);
}
export function termTekst(p, vars) {
  const n = vars.length, d = [];
  for (let i = 0; i < n; i++) { const bit = 1 << (n - 1 - i); if (p.m & bit) d.push((p.w & bit ? '' : '¬') + vars[i]); }
  return d.length ? d.join('·') : '1';
}
export function somTekst(imp, vars) { return imp.length ? imp.map(p => termTekst(p, vars)).join(' + ') : '0'; }
/** Mintermen (rijnummers met uitkomst 1) van een formule. */
export function mintermen(a, vars = letters(a)) { return tabel(a, vars).flatMap((w, i) => (w ? [i] : [])); }

/* Karnaugh-indeling (Gray-code): rijen en kolommen met hun labels en het rijnummer per vakje. */
const GRAY = [[0], [0, 1], [0, 1, 3, 2]];
export function karnaugh(n) {
  const rb = n >> 1, kb = n - rb; // 2 → 1|1, 3 → 1|2, 4 → 2|2
  const rijen = (rb === 1 ? [0, 1] : GRAY[2]), kols = (kb === 1 ? [0, 1] : GRAY[2]);
  const lab = (x, b) => x.toString(2).padStart(b, '0');
  return {rb, kb, rijen: rijen.map(x => lab(x, rb)), kols: kols.map(x => lab(x, kb)),
    vak: (r, c) => (rijen[r] << kb) | kols[c]};
}

/* ---------- flipflops, tellers, toestanden ---------- */
export const FLIPFLOP = {
  D:  {naam: 'D-flipflop',  ingangen: ['D'], regel: {D: 'Q wordt gelijk aan D.'}},
  T:  {naam: 'T-flipflop',  ingangen: ['T'], regel: {T: 'T = 1: Q klapt om. T = 0: Q blijft.'}},
  JK: {naam: 'JK-flipflop', ingangen: ['J', 'K'], regel: {JK: 'J=0,K=0: vasthouden · J=1,K=0: Q=1 · J=0,K=1: Q=0 · J=1,K=1: omklappen.'}},
  SR: {naam: 'SR-latch',    ingangen: ['S', 'R'], regel: {SR: 'S=1: Q=1 · R=1: Q=0 · beide 0: vasthouden · beide 1: verboden.'}},
};
/** Wat er gebeurt bij een klokflank: 'vast', 'set', 'reset', 'om' of 'verboden'. */
export function ffActie(t, x) {
  if (t === 'D') return x.D ? 'set' : 'reset';
  if (t === 'T') return x.T ? 'om' : 'vast';
  const [a, b] = t === 'JK' ? [x.J, x.K] : [x.S, x.R];
  if (a && b) return t === 'JK' ? 'om' : 'verboden';
  return a ? 'set' : b ? 'reset' : 'vast';
}
export function ffVolgende(t, q, x) {
  const a = ffActie(t, x);
  return a === 'set' ? 1 : a === 'reset' ? 0 : a === 'om' ? 1 - q : q;
}
export const ACTIE_TEKST = {vast: 'Q blijft hetzelfde', set: 'Q wordt 1', reset: 'Q wordt 0', om: 'Q klapt om', verboden: 'verboden toestand'};

export function tellerStap(stand, {mod = 8, op = true} = {}) { return op ? (stand + 1) % mod : (stand - 1 + mod) % mod; }
export function tellerNa(start, pulsen, opt) { let s = start; for (let i = 0; i < pulsen; i++) s = tellerStap(s, opt); return s; }
export const bin = (x, b) => (x >>> 0).toString(2).padStart(b, '0');
export const hex = x => x.toString(16).toUpperCase();

/** Toestandsmachine: {toestanden:[namen], over:{naam:{0:naam,1:naam}}, uit:{naam:0/1}}. */
export function fsmNa(fsm, start, invoer) { let s = start; for (const x of invoer) s = fsm.over[s][x]; return s; }

/* ---------- normaliseren van invoer ---------- */
export function leesGetal(s, grondtal = 10) {
  const t = String(s).trim().replace(/\s+/g, '').replace(/^0[bx]/i, '').replace(/[₂₁₀₆]+$/, '');
  if (!t) return NaN;
  const ok = {2: /^[01]+$/, 10: /^\d+$/, 16: /^[0-9a-f]+$/i}[grondtal];
  return ok.test(t) ? parseInt(t, grondtal) : NaN;
}
