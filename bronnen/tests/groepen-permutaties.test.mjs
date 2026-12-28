/* Groepen en permutaties: elke vraagsoort nagerekend met een andere methode dan het lab (matrices op coördinaten, domweg proberen), de voorbeelden uit Uitleg en hulp, en elke animatie.
   Afspraken die hier onafhankelijk worden nagegaan: a ∘ b = eerst b, dan a; draaien tegen de klok in; assen en plekken liggen vast in het vlak.
   Draai: node --test bronnen/tests/groepen-permutaties.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8'), map = 'bronnen/wiskundelab/labs/groepen-permutaties/';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
(0, eval)(lees('site/wiskunde/uitlegbeeld.js'));
const motor = lees('bronnen/wiskundelab/motor.js'), stuk = (a, b) => motor.slice(motor.indexOf(a), motor.indexOf(b));
const nep = { addEventListener() {}, querySelectorAll: () => [], setAttribute() {}, querySelector: () => null };
const laad = opslag => new Function('document', 'lees', 'bewaar', 'svg', '$', 'TAB', stuk('const esc=', 'const lees=') + stuk('const rnd=', '/* ---------- het beeld') + stuk('function foutBeeld', 'function caption') +
  'let speel=null;const stopSpeel=()=>{};' + lees(map + 'hulp.js') + lees(map + 'lab.js') + ';return {LAB,LEVELS,VRAGEN,WALKS,HULP,UX,X:GPANIM,V,VORM,VGROEP,D3,D4,KLEIN,S3,zn,mat,mmul,permSvg,kruis,leesKring,onderG,klassen,tabel};')(nep, (k, f) => opslag ?? f, () => {}, nep, () => null, 'vrij');
const M = laad(null), A = window.UitlegHulp.animaties;

/* ---------- onafhankelijke meetkunde: hoekpunten als coördinaten, bewegingen als matrices ---------- */
const G = Math.PI / 180, punten = l => l.map(h => [Math.cos(h * G), Math.sin(h * G)]);
const FIG = { driehoek: punten([90, 210, 330]), vierkant: punten([135, 225, 315, 45]), rechthoek: [[-1, .62], [-1, -.62], [1, -.62], [1, .62]], vijfhoek: punten([90, 162, 234, 306, 18]), zeshoek: punten([90, 150, 210, 270, 330, 30]) };
const draai = h => { const c = Math.cos(h * G), s = Math.sin(h * G); return ([x, y]) => [c * x - s * y, s * x + c * y]; };
const spiegel = h => { const c = Math.cos(2 * h * G), s = Math.sin(2 * h * G); return ([x, y]) => [c * x + s * y, s * x - c * y]; };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
/* De beweging achter een naam, uit de tekst die de leerling leest. Assen: h ligt, v staat, d₁ door plek 1 en 3, sₖ door plek k (oneven) of om de 180/n graden. */
function beweging(v, nm) {
  const n = FIG[v].length, st = v === 'rechthoek' ? 180 : 360 / n;
  if (nm === 'e') return draai(0); if (nm[0] === 'r') return draai(st * (nm[1] ? SUP.indexOf(nm[1]) : 1));
  if (nm[0] === 's') { const k = SUB.indexOf(nm[1]) - 1; return spiegel(n % 2 ? 90 + k * 360 / n : 90 + k * 180 / n); }
  return spiegel({ h: 0, v: 90, 'd₁': 135, 'd₂': 45 }[nm]);
}
const plekken = (v, ...bs) => FIG[v].map(p => { for (const b of bs) p = b(p); const i = FIG[v].findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6); assert.ok(i >= 0, 'past weer op de figuur'); return i; });   // bs in volgorde van uitvoeren
const naamVan = (v, p) => M.VORM[v].els.find(e => e.p.join() === p.join()).nm, kort = t => t.split(' (')[0];
const stapVoorStap = (n, ...ps) => Array.from({ length: n }, (_, i) => { for (const p of ps) i = p[i]; return i; });     // ps in volgorde van uitvoeren
const herhaal = (p, stop) => { let k = 0, q = p.map((_, i) => i); do { q = q.map(x => p[x]); k++; } while (!stop(q)); return k; };
const leesK = (t, n) => { const p = Array.from({ length: n }, (_, i) => i); for (const [, b] of t.matchAll(/\(([^)]*)\)/g)) { const k = b.trim().split(/\s+/).map(x => x - 1); k.forEach((x, i) => p[x] = k[(i + 1) % k.length]); } return p; };
const inversies = p => p.reduce((s, x, i) => s + p.slice(i + 1).filter(y => y < x).length, 0);
const deler = (a, b) => { for (let d = Math.min(a, b); ; d--) if (a % d === 0 && b % d === 0) return d; };
const alle = n => n === 0 ? [[]] : alle(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
/* Groepen opnieuw gemaakt: namen met een eigen product. */
const EIGEN = { 'symmetrieën van de driehoek': 'driehoek', 'symmetrieën van het vierkant': 'vierkant' };
function maal(g, a, b) {
  if (EIGEN[g]) return naamVan(EIGEN[g], plekken(EIGEN[g], beweging(EIGEN[g], b), beweging(EIGEN[g], a)));
  if (g === 'S₃') { const p = stapVoorStap(3, leesK(b, 3), leesK(a, 3)); return M.S3.nm.find(x => leesK(x, 3).join() === p.join()); }
  const n = +[...g.slice(1)].map(c => SUB.indexOf(c)).join(''); return String((+a + +b) % n);
}
const leesSet = t => t.replace(/[{}]/g, '').split(', ');
const sluit = (g, gen, e) => { const H = new Set([e, ...gen]); for (let m = 0; m !== H.size;) { m = H.size; for (const a of [...H]) for (const b of [...H]) H.add(maal(g, a, b)); } return H; };
const zelfdeSet = (a, b) => a.length === b.length && new Set([...a, ...b]).size === a.length;
const REGEL = ['Ja', 'gesloten', 'associatief', 'neutraal', 'inverse'];
/* Eerste regel die misgaat: eindige verzamelingen helemaal, oneindige met een proef op een stuk van de getallenlijn. */
function eersteFout(l, op, zit, zoek = l) {
  for (const a of l) for (const b of l) if (!zit(op(a, b))) return 1;
  for (const a of l) for (const b of l) for (const c of l) if (Math.abs(op(op(a, b), c) - op(a, op(b, c))) > 1e-9) return 2;
  const e = zoek.find(e => l.every(a => Math.abs(op(a, e) - a) < 1e-9 && Math.abs(op(e, a) - a) < 1e-9)); if (e === undefined) return 3;
  return l.every(a => zoek.some(b => Math.abs(op(a, b) - e) < 1e-9)) ? 0 : 4;
}
const reeks = (a, b, s = 1) => { const u = []; for (let i = a; i <= b; i += s) u.push(i); return u; }, plus = (a, b) => a + b, keer = (a, b) => a * b, INF = {
  'Z+': [reeks(-5, 5), plus, Number.isInteger], '2Z+': [reeks(-6, 6, 2), plus, x => x % 2 === 0], 'odd+': [reeks(-5, 5, 2), plus, x => Math.abs(x % 2) === 1], 'Z-': [reeks(-5, 5), (a, b) => a - b, Number.isInteger],
  'N1+': [reeks(1, 8), plus, x => x >= 1], 'N0+': [reeks(0, 8), plus, x => x >= 0], 'N1*': [reeks(1, 8), keer, x => x >= 1], 'Q*': [[1 / 3, .5, 2 / 3, 1, 1.5, 2, 3], keer, x => x > 0] };
const eindig = d => d.t === 'plus' ? [d.l, (a, b) => (a + b) % d.n, x => d.l.includes(x)] : d.t === 'keer' ? [d.l, (a, b) => a * b % d.n, x => d.l.includes(x)] : null;

/* Past de figuur? Probeer 5040 hoeken in een rondje. Een as komt daarbij twee keer langs. */
const geteld = new Map();
function telPassend(pts) {
  const sl = JSON.stringify(pts); if (geteld.has(sl)) return geteld.get(sl);
  const k = f => { let u = 0; for (let h = 0; h < 5040; h++) { const b = f(h / 14); if (pts.every(p => { const q = b(p); return pts.some(z => Math.abs(z[0] - q[0]) + Math.abs(z[1] - q[1]) < 1e-6); })) u++; } return u; };
  const r = [k(draai), k(spiegel) / 2]; geteld.set(sl, r); return r;
}
const NAKIJK = {
  tel: (c, a) => { const [d, s] = telPassend(c.pts); assert.equal(d, c.d); assert.equal(s, c.s); assert.equal(a, d + s); },
  hoek: (c, a) => { let h = 0; const st = [...Array(720).keys()].slice(1).find(x => x * c.n % 720 === 0) / 2; for (let i = 0; i < c.k; i++) h += st * 2; assert.equal(a, h / (st * 2) * 360 / c.n); },
  welke: (c, a, s) => { for (const o of s.opts) assert.equal(plekken(c.v, beweging(c.v, kort(o.t))).join() === c.p.join(), o.ok, o.t); },
  na: (c, a, s, q) => { const [, an, bn] = q.big.match(/is (\S+) ∘ (\S+)\?/), p = plekken(c.v, beweging(c.v, bn), beweging(c.v, an)); for (const o of s.opts) assert.equal(plekken(c.v, beweging(c.v, kort(o.t))).join() === p.join(), o.ok, `${q.big} ${o.t}`);
    assert.equal(q.steps[0].velden[0].a, plekken(c.v, beweging(c.v, bn))[c.h] + 1); assert.equal(q.steps[1].velden[0].a, p[c.h] + 1); },
  punt: (c, a) => { let x = c.k; x = c.t[x]; x = c.s[x]; assert.equal(a, x + 1); },
  samen: (c, a, s) => assert.deepEqual(s.velden.map(v => v.a - 1), stapVoorStap(c.t.length, c.t, c.s)),
  invP: (c, a, s) => { const q = s.velden.map(v => v.a - 1); c.p.forEach((x, i) => assert.equal(q[x], i)); },
  volgordes: (c, a) => assert.equal(a, alle(c.n).filter(p => !c.vast || p[0] === 0).length),
  naarKring: (c, a, s) => { assert.deepEqual(leesK(a, c.p.length), c.p); assert.ok(s.velden[0].check(a)); assert.ok(!s.velden[0].check('(1 2')); assert.equal(new Set((a.match(/\d/g) || [])).size, (a.match(/\d/g) || []).length); },
  vanKring: (c, a) => assert.equal(a, leesK(c.s, c.n)[c.i] + 1),
  ordeP: (c, a) => assert.equal(a, herhaal(c.p, q => q.every((x, i) => x === i))),
  even: (c, a, s, q) => { assert.equal(a, inversies(c.p) % 2 ? 'oneven' : 'even'); const p = c.p.slice(); let k = 0; for (let i = 0; i < p.length; i++) while (p[i] !== i) { const j = p[i];[p[i], p[j]] = [p[j], p[i]]; k++; } assert.equal(q.steps[1].velden[0].a, k); },
  kringMaal: (c, a, s, q) => { const [, l, r] = q.big.match(/Schrijf (.+) ∘ (.+) met/); assert.deepEqual(leesK(a, 4), stapVoorStap(4, leesK(r, 4), leesK(l, 4))); assert.equal(q.steps[0].velden[0].a, leesK(a, 4)[0] + 1); },
  isGroep: (c, a, s, q) => { let r; if (c.def.t === 'sym') { const L = c.def.l.map(i => M.VORM[c.def.v].els[i].nm); const uit = L.flatMap(x => L.map(y => naamVan(c.def.v, plekken(c.def.v, beweging(c.def.v, y), beweging(c.def.v, x))))); r = uit.every(x => L.includes(x)) ? 0 : 1; if (!r) assert.ok(L.includes('e')); }
    else if (c.def.t === 'inf') { const [l, op, zit] = INF[c.def.nm]; r = eersteFout(l, op, zit); } else r = eersteFout(...eindig(c.def)); assert.equal(r, c.r, q.big); assert.ok(a.includes(REGEL[r]), `${q.big}: ${a}`); assert.equal(q.steps[0].opts.find(o => o.ok).t, r === 1 ? 'Nee' : 'Ja'); },
  invMod: (c, a) => assert.deepEqual([...Array(c.n).keys()].filter(x => (c.keer ? c.a * x % c.n === 1 : (c.a + x) % c.n === 0)), [a]),
  nieuw: (c, a, s, q) => { const f = (x, y) => x + y + c.k, e = q.steps[1].velden[0].a; assert.equal(q.steps[0].velden[0].a, f(c.x, c.y)); for (let x = -9; x < 9; x++) assert.equal(f(x, e), x); assert.equal(f(c.a, a), e); assert.equal(f(a, c.a), e); },
  terug: (c, a, s, q) => { const [, bn, an] = q.ask.match(/eerst (\S+) \(.*en dan (\S+) \(/); for (const o of s.opts) { const [, x, y] = o.t.match(/eerst (\S+), dan (\S+)/); assert.equal(plekken(c.v, ...[bn, an, x, y].map(z => beweging(c.v, z))).every((p, i) => p === i), o.ok, `${q.big} ${o.t}`); } for (const o of q.steps[0].opts) assert.equal(plekken(c.v, beweging(c.v, an), beweging(c.v, kort(o.t))).every((p, i) => p === i), o.ok); },
  lees: (c, a, s, q) => { const [, x, y, z] = q.big.match(/Bereken \((.+?) ∘ (.+?)\) ∘ (.+)\.$/) || []; const m = q.big.startsWith('Bereken ((') ? q.big.match(/Bereken \((\([^)]*\)) ∘ (\([^)]*\))\) ∘ (\([^)]*\))\./).slice(1) : [x, y, z]; assert.equal(q.steps[0].opts.find(o => o.ok).t, maal(c.g, m[0], m[1])); assert.equal(a, maal(c.g, maal(c.g, m[0], m[1]), m[2])); },
  leeg: (c, a) => { const nm = ['e', 'a', 'b', 'c', 'd', 'f'], n = c.T0.length, kan = [...Array(n).keys()].filter(x => !c.T0[c.i].includes(x) && c.T0.every(r => r[c.j] !== x)); assert.deepEqual(kan.map(x => nm[x]), [a]); },
  ordePlus: (c, a) => { let x = c.a, k = 1; while (x % c.n) { x += c.a; k++; } assert.equal(a, k); },
  ordeKeer: (c, a) => { let k = 1; while (BigInt(c.a) ** BigInt(k) % BigInt(c.n) !== 1n) k++; assert.equal(a, k); },
  ordeSym: (c, a, s, q) => { const nm = q.big.match(/orde van (\S+)/)[1], b = beweging(c.v, nm), l = [b]; while (!plekken(c.v, ...l).every((x, i) => x === i)) l.push(b); assert.equal(a, l.length); },
  abelsGroep: (c, a, s) => { const mag = { 'de draaiingen van een vijfhoek': 1, 'ℤ₈ met optellen': 1, 'de symmetrieën van een rechthoek': 1, '1 tot en met 6, vermenigvuldigen modulo 7': 1, 'ℤ₁₂ met optellen': 1, 'de draaiingen van een zeshoek': 1 }; for (const o of s.opts) assert.equal(!!mag[o.t], o.ok); },
  abelsPaar: (c, a, s) => { for (const o of s.opts) { const [x, y] = o.t.split(' en '); assert.equal(maal(c.g, x, y) !== maal(c.g, y, x), o.ok, o.t); } },
  voort: (c, a, s) => { for (const o of s.opts) { const z = new Set(); for (let i = 0; i < c.n; i++) z.add(+o.t * i % c.n); assert.equal(z.size === c.n, o.ok); } },
  verz: (c, a, s, q) => { const z = new Set(); for (let i = 0; i < c.n; i++) z.add(String(c.a * i % c.n)); assert.ok(zelfdeSet(leesSet(a), [...z])); assert.equal(q.steps[0].velden[0].a, z.size); },
  isOnder: (c, a, s) => { const e = c.g.startsWith('ℤ') ? '0' : 'e'; for (const o of s.opts) { const l = leesSet(o.t); assert.equal(l.includes(e) && l.every(x => l.every(y => l.includes(maal(c.g, x, y)))), o.ok, `${c.g} ${o.t}`); } },
  aantalOnder: (c, a) => { const z = new Set(); for (let i = 0; i < c.n; i++) for (let j = 0; j < c.n; j++) { const H = new Set(); for (let x = 0; x < c.n; x++) for (let y = 0; y < c.n; y += Math.max(1, c.n >> 2)) H.add((i * x + j * y) % c.n); let m = 0; while (m !== H.size) { m = H.size; for (const p of [...H]) for (const g of [i, j]) H.add((p + g) % c.n); } z.add([...H].sort((p, q) => p - q).join()); } assert.equal(a, z.size); },
  paar: (c, a, s, q) => { const [, x, y] = q.big.match(/⟨(\S+), (\S+)⟩/), g = Object.keys(EIGEN).find(k => EIGEN[k] === c.v); assert.equal(a, sluit(g, [x, y], 'e').size); assert.equal(q.steps[0].opts.find(o => o.ok).t, maal(g, x, y)); },
  nevenZ: (c, a, s, q) => { const H = leesSet(q.big.match(/\{.*?\}/)[0]), g = H.map(h => String((+h + c.a) % c.n)); for (const o of s.opts) assert.equal(zelfdeSet(leesSet(o.t), g), o.ok, o.t); },
  nevenS: (c, a, s, q) => { const H = leesSet(q.big.match(/\{.*?\}/)[0]), x = q.big.match(/is (\S+) ∘ H/)[1]; for (const o of s.opts) assert.equal(zelfdeSet(leesSet(o.t), H.map(h => maal(c.g, x, h))), o.ok, o.t); assert.equal(q.steps[0].opts.find(o => o.ok).t, maal(c.g, x, H[1])); },
  index: (c, a) => assert.equal(a * c.m, c.n),
  kanNiet: (c, a, s) => { for (const o of s.opts) assert.equal(!Number.isInteger(c.n / +o.t), o.ok); },
  zeker: (c, a, s) => { assert.equal(c.n % c.m, 0); assert.ok([[12, 6], [24, 12], [60, 30], [60, 20], [60, 15]].some(p => p.join() === [c.n, c.m].join())); for (const o of s.opts.filter(o => !o.ok)) assert.match(o.t, /^(Er is een ondergroep van orde|De groep is abels|Er is een element van orde)/); const m = a.match(/geen ondergroep van orde (\d+)/); if (m) assert.ok(c.n % m[1]); },
  ordeDeel: (c, a) => { const l = []; for (let d = 2; d <= c.k; d++) if (c.n % d === 0 && c.k % d === 0) l.push(d); assert.deepEqual(l, [a]); },
};
const MIS = /NaN|undefined|Infinity|null|\[object|\+ −|− −|<b>/;
function keurVraag(q, naam) {
  const st = q.steps, laatste = st.at(-1), antw = s => s.type === 'keuze' ? s.opts.find(o => o.ok).t : s.velden[0].check ? s.velden[0].toon : s.velden[0].a;
  assert.ok(st.length >= 1 && st.length <= 4 && !laatste.tussen, naam); NAKIJK[q.chk.soort](q.chk, antw(laatste), laatste, q);
  const tekst = [q.tag, q.ask, q.big, ...q.cap, q.res];
  st.forEach((s, i) => {
    if (!(s.t && s.hint && s.uit)) assert.fail(`${naam}: stap ${i + 1} is niet compleet`); tekst.push(s.t, s.hint, s.uit, s.tip || '');
    if (s.type === 'keuze') { assert.equal(s.opts.filter(o => o.ok).length, 1, naam); assert.equal(new Set(s.opts.map(o => o.t)).size, s.opts.length, naam); assert.ok(s.opts.length >= 2); s.opts.forEach(o => { tekst.push(o.t); if (!o.ok) { assert.ok(o.f, `${naam}: feedback bij ${o.t}`); tekst.push(o.f); } }); }
    else { assert.ok(s.tip, naam); for (const v of s.velden) if (v.check) assert.ok(v.check(v.toon)); else assert.ok(Number.isInteger(v.a), `${naam}: ${v.l} = ${v.a}`);
      for (const [w, t] of s.diag || []) { if (w === s.velden[0].a) assert.fail(`${naam}: melding bij het goede antwoord`); tekst.push(t); }
      if (s.diagFn) for (const w of [1, 2, 3]) if (!s.velden[0].check?.(['', '(1 2)', '(3 4)', '(1 3 2)'][w])) tekst.push(s.diagFn(s.velden.map((_, k) => (k + w) % s.velden.length + 1), s.velden.map(() => ['x', '(1 2)', '(3 4)', '(1 3 2)'][w])) || ''); }
  });
  for (const t of tekst) if (MIS.test(t)) assert.fail(`${naam}: ${t}`);
  for (let f = 0; f <= st.length; f++) { const b = q.scene(f), k = b.svg + b.alt; if (!b.alt || k.includes('NaN') || k.includes('undefined') || k.includes('Infinity')) assert.fail(`${naam}: beeld ${f}`); }
}
test('elke vraagsoort: 200 vragen nagerekend, geen kapotte tekst of beeld', () => { for (const [naam, f] of Object.entries(M.VRAGEN)) for (let i = 0; i < (naam === 'vTel' || naam === 'vVolgordes' ? 60 : 200); i++) keurVraag(f(), naam); });
test('elk onderdeel: 300 vragen, en in een ronde van 6 komen minstens drie soorten aan bod', () => {
  assert.equal(M.LEVELS.length, 8); assert.equal(M.LEVELS.at(-1).title, 'Alles door elkaar');
  for (const l of M.LEVELS) { const s = []; for (let i = 0; i < 300; i++) { const q = l.maak(); if (i % 3 || !['tel', 'volgordes'].includes(q.chk.soort)) keurVraag(q, l.title); s.push(q.tag); } assert.ok(new Set(s.slice(0, 6)).size >= 3, l.title); }
});
test('een beeld verklapt het laatste antwoord niet voordat de stap klaar is', () => {
  const V = M.VRAGEN;
  for (let i = 0; i < 150; i++) for (const [f, re] of [['vNa', q => `∘ ${q.big.match(/∘ (\S+)\?/)[1]} = `], ['vWelke', q => q.steps[0].opts.find(o => o.ok).t], ['vSamen', () => 'onderaan'], ['vOmkeer', () => 'σ⁻¹ '], ['vNaarKring', q => q.steps[1].velden[0].toon], ['vOrdeP', () => 'keer is alles terug'], ['vEven', () => 'verwissel'], ['vKringMaal', q => `>${q.steps[1].velden[0].toon}<`], ['vOrdeEl', q => `orde ${q.steps[1].velden[0].a}`], ['vVoort', () => 'komt overal'], ['vVerz', () => 'elementen'], ['vIsOnder', () => 'url('], ['vAantalOnder', () => 'delers van'], ['vNevenZ', q => q.steps[1].opts.find(o => o.ok).t], ['vNevenS', q => q.steps[1].opts.find(o => o.ok).t], ['vAantalNeven', () => 'bakjes'], ['vTel', q => ` = ${q.steps[2].velden[0].a}<`]]) {
    const q = V[f](); for (let fa = 0; fa < q.steps.length; fa++) { const b = q.scene(fa), w = re(q); if (!(f === 'vEven' && fa === 2) && (b.svg + b.alt).includes(w)) assert.fail(`${f} fase ${fa}: ${w}`); }
  }
  for (let i = 0; i < 60; i++) { const q = V.vLeeg(); for (let fa = 0; fa < 2; fa++) assert.ok(q.scene(fa).alt.includes('vraagteken')); }
});
test('de beelden volgen de afspraak: matrices van het lab en tekst op het scherm geven dezelfde ligging', () => {
  for (const [v, F] of Object.entries(FIG)) { const L = M.VORM[v]; L.pts.forEach((p, i) => assert.ok(Math.abs(Math.atan2(p[1], p[0]) - Math.atan2(F[i][1], F[i][0])) < 1e-9));
    for (const e of L.els) { const m = M.mat(e), q = L.pts.map(([x, y]) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y]).map(p => L.pts.findIndex(z => Math.hypot(z[0] - p[0], z[1] - p[1]) < 1e-6)); assert.deepEqual(q, e.p); assert.deepEqual(plekken(v, beweging(v, e.nm)), e.p, `${v} ${e.nm}`); }
    for (const a of L.els) for (const b of L.els) { const m = M.mmul(M.mat(a), M.mat(b)), q = L.pts.map(([x, y]) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y]).map(p => L.pts.findIndex(z => Math.hypot(z[0] - p[0], z[1] - p[1]) < 1e-6)); assert.deepEqual(q, plekken(v, beweging(v, b.nm), beweging(v, a.nm))); } }
  for (const g of [M.D3, M.D4, M.S3, M.zn(5), M.zn(12)]) g.t.forEach((r, i) => r.forEach((x, j) => assert.equal(g.nm[x], maal(g.naam, g.nm[i], g.nm[j]), `${g.nm[i]} ∘ ${g.nm[j]}`)));
  const R = M.VORM.rechthoek; R.els.forEach((a, i) => R.els.forEach((b, j) => assert.equal(R.els[M.KLEIN.t[i][j]].nm, naamVan('rechthoek', plekken('rechthoek', beweging('rechthoek', b.nm), beweging('rechthoek', a.nm))), 'Klein is de rechthoek')));
});
test('kringinvoer: spaties, komma’s, vaste punten en een andere start mogen; onzin niet', () => {
  const g = [4, 2, 1, 0, 3, 5]; for (const t of ['(1 5 4)(2 3)', '(154)(23)', '(3,2) (4 1 5)', '(1 5 4)(2 3)(6)']) assert.deepEqual(M.leesKring(t, 6), g, t);
  for (const t of ['', '1 5 4', '(1 5 4', '(1 1 2)', '(1 7)', '(1 2)(2 3)', 'abc']) assert.equal(M.leesKring(t, 6), null, t); assert.deepEqual(M.leesKring('e', 3), [0, 1, 2]);
});
const A4 = alle(4).filter(p => inversies(p) % 2 === 0);
test('Uitleg: elk voorbeeld nagerekend en teruggevonden in de tekst', () => {
  const u = M.UX, st = M.WALKS.flatMap(w => w.s), p = id => st.find(s => s.id === id).p.replace(/<[^>]+>/g, ''), D = 'symmetrieën van de driehoek';
  assert.equal(maal(D, 'r', 's₁'), 's₃'); assert.equal(maal(D, 's₁', 'r'), 's₂'); assert.deepEqual(u.na.slice(1), ['r', 's₁', 's₃', 's₂']); assert.equal(maal(D, 's₃', 'r'), 's₁'); assert.ok(p('gp-tabel').includes('s₃ ∘ r = s₁')); assert.ok(p('gp-na').includes('r ∘ s₁ = s₃'));
  const v = l => l.map(x => x - 1); assert.deepEqual(stapVoorStap(4, v(u.samenT), v(u.samenS)), v(u.samen)); assert.equal(stapVoorStap(4, v(u.samenS), v(u.samenT))[0], 1); assert.ok(p('gp-samen').includes('1 met τ naar 2, en 2 gaat met σ naar 4'));
  assert.deepEqual(stapVoorStap(4, v(u.inv), v(u.invQ)), [0, 1, 2, 3]); assert.equal(alle(4).length, 24); assert.deepEqual(leesK(u.kringT, 6), v(u.kring)); assert.equal(herhaal(leesK(u.ordeT, 7), q => q.every((x, i) => x === i)), 12);
  assert.equal(inversies(leesK(u.evenT, 5)) % 2, 1); assert.equal(eersteFout(...eindig({ t: 'keer', l: [1, 2, 3, 4, 5], n: 6 })), 1); assert.equal(eersteFout(...eindig({ t: 'keer', l: [1, 2, 3, 4], n: 5 })), 0); assert.equal(6 % 5, 1);
  assert.ok(sluit(D, ['r'], 'e').size === 3 && maal(D, 's₁', 's₂')[0] === 'r'); assert.deepEqual([...sluit('ℤ₁₀', ['4'], '0')].map(Number).sort(), u.cyc[2]); assert.equal(M.onderG(M.zn(12)).length, 6);
  assert.deepEqual(M.klassen(M.zn(12), [0, 4, 8]), u.kl.slice(2)); assert.equal(herhaal(leesK('(1 2)(3 4 5 6)', 6), q => q.every((x, i) => x === i)), 4); assert.equal(inversies(leesK('(1 2 3)', 3)) % 2, 0);
  for (const s of st) { const b = s.sc(); assert.ok(!/NaN|undefined|Infinity|null/.test(b.svg + b.alt), s.id); assert.ok(b.alt); }
});
test('A₄: 12 elementen, ondergroepen van orde 1, 2, 3, 4 en 12, en geen van orde 6', () => {
  assert.equal(A4.length, 12); const op = (a, b) => b.map(x => a[x]).join(), nm = A4.map(p => p.join()), pl = nm.map((_, i) => nm.map((_, j) => nm.indexOf(op(A4[i], A4[j])))), e = nm.indexOf('0,1,2,3'), or = new Set();
  for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) for (let k = 0; k < 12; k++) { const H = new Set([e, i, j, k]); for (let m = 0; m !== H.size;) { m = H.size; for (const a of [...H]) for (const b of [...H]) H.add(pl[a][b]); } or.add(H.size); }
  assert.deepEqual([...or].sort((a, b) => a - b), [1, 2, 3, 4, 12]); assert.equal(A4.filter(p => p.filter((x, i) => x === i).length === 1).length, M.X.vol.drie);
});
test('Hulp: elk voorbeeld nagerekend', () => {
  const x = M.X, D = 'symmetrieën van de driehoek', V4 = 'symmetrieën van het vierkant'; assert.equal(x.keuzes[0] * x.keuzes[1], x.keuzes[2]); assert.equal(maal(D, x.volgorde.links[1], x.volgorde.links[0]), x.volgorde.links[2]); assert.equal(maal(D, x.volgorde.rechts[1], x.volgorde.rechts[0]), x.volgorde.rechts[2]);
  assert.equal(new Set(x.stoelen).size, 4); assert.equal(x.knikker.t[0], x.knikker.pad[1]); assert.equal(x.knikker.s[x.knikker.pad[1] - 1], x.knikker.pad[2]); assert.equal(alle(3).length, x.plank[3]); assert.deepEqual(leesK('(1 3 4)(2 5)', 5).map(v => v + 1), x.lootjes);
  assert.equal(herhaal([1, 0, 3, 4, 2], q => q.every((v, i) => v === i)), x.molens[2]); assert.equal(inversies(leesK('(1 2 3)', 3)) % 2, x.kaarten.wissels % 2); assert.equal((x.kluis.a + x.kluis.b + x.kluis.terug * -1) % 10, 0); assert.equal(x.hek.a * x.hek.b % x.hek.n, 0); assert.equal(20 % 6, 2);
  assert.deepEqual(['e', 'r', 'r²', 's₁', 's₂', 's₃'].map(n => maal(D, 'r', n)), x.rijtje.rij); assert.equal(sluit('ℤ₆', ['3'], '0').size, 2); assert.equal(x.eieren.H * x.eieren.dozen, x.eieren.n); assert.equal(x.reep.n % x.reep.fout, x.reep.rest);
  assert.equal(plekken('driehoek', beweging('driehoek', 'r')).indexOf(0) + 1, x.as.hoekOpPlek1);
  // teksten onder de knoppen
  assert.deepEqual(leesK('(1 4 5)(2 3)', 5).map((_, i) => leesK('(1 5 4)(2 3)', 5)[leesK('(1 4 5)(2 3)', 5)[i]]), [0, 1, 2, 3, 4]); assert.deepEqual(stapVoorStap(3, leesK('(2 3)', 3), leesK('(1 2)', 3)), leesK('(1 2 3)', 3)); assert.deepEqual(stapVoorStap(3, leesK('(1 2)', 3), leesK('(2 3)', 3)), leesK('(1 3 2)', 3));
  const L = n => Math.max(...alle(n).map(p => herhaal(p, q => q.every((v, i) => v === i)))); assert.equal(L(7), 12); let r = [...Array(52).keys()], k = 0; do { r = r.map((_, i) => r[i % 2 ? 26 + (i - 1) / 2 : i / 2]); k++; } while (!r.every((v, i) => v === i)); assert.equal(k, 8); let f = 1n; for (let i = 1n; i <= 52n; i++) f *= i; assert.equal(String(f).length, 68);
  assert.deepEqual([1, 3, 5, 7].map(v => v * v % 8), [1, 1, 1, 1]); assert.equal(sluit('ℤ₁₂', ['3'], '0').size, 4); assert.equal(sluit('ℤ₁₂', ['5'], '0').size, 12); assert.equal(sluit(D, ['r', 's₁'], 'e').size, 6);
  assert.deepEqual(M.onderG(M.D4).map(H => H.length), [1, 2, 2, 2, 2, 2, 4, 4, 4, 8]); assert.equal(M.onderG(M.D3).filter(H => H.length === 2).length, 3); assert.equal(M.onderG(M.zn(10)).length, 4); assert.deepEqual([maal(D, 'r', 's₁'), maal(D, 's₁', 'r')], ['s₃', 's₂']); assert.deepEqual(stapVoorStap(3, leesK('(1 3 2)', 3), leesK('(1 3 2)', 3)), leesK('(1 2 3)', 3));
  assert.ok(V4);
});
test('elke uitlegstap heeft hulp of een reden; elke animatie wordt gebruikt en is in orde; elke link bestaat', () => {
  const ids = M.WALKS.flatMap(w => w.s.map(s => s.id)), eigen = Object.keys(A).filter(k => k.startsWith('gp-')), tekst = JSON.stringify(M.HULP);
  assert.equal(new Set(ids).size, ids.length); assert.deepEqual(Object.keys(M.HULP).filter(k => k !== 'vervolg').sort(), ids.slice().sort());
  for (const id of ids) { const h = M.HULP[id]; assert.ok(h.snap || h.meer || h.geen, id); assert.ok(!(h.geen && (h.snap || h.meer)), id); }
  assert.ok(eigen.length >= 8); const zinnen = [];
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); zinnen.push(...T); try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { e.message = k + ': ' + e.message; throw e; } assert.equal(tekst.split(`data-uh-anim=\\"${k}\\"`).length, 2, `${k} staat in één hulptekst`); }
  assert.equal(new Set(zinnen).size, zinnen.length); for (const [, k] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], k);
  const links = [...ids.flatMap(i => M.HULP[i].voorkennis || []), ...M.HULP.vervolg]; for (const l of links) { assert.ok(l.waarom); if (l.stap) assert.ok(ids.includes(l.stap), l.stap); else assert.ok(existsSync(new URL('../../site/wiskunde/' + l.naar, import.meta.url)), l.naar); }
});
test('Vrij proberen: kapotte of oude opslag geeft een geldige stand; kruisingen en verwisselingen hebben hetzelfde teken', () => {
  for (const o of ['x', 5, [], { mode: 'weg', vorm: 'toString', rij: ['r', 'q', 4], perm: [0, 0, 1], keer: 99, groep: 'constructor', n: 500, gen: [1, 77, 'a'], cel: [9, 9] }, { vorm: 'rechthoek', rij: ['r²', 'h'], perm: [1, 0, 2], keer: 9, groep: 'z', n: 2, gen: [1, 1], cel: [1, 5] }]) { const { V } = laad(o), g = M.VGROEP[V.groep](V.n); assert.ok(['figuur', 'perm', 'tabel'].includes(V.mode)); assert.ok(V.rij.every(x => M.VORM[V.vorm].els.some(e => e.nm === x))); assert.equal(new Set(V.perm).size, V.perm.length); assert.ok(V.n >= 2 && V.n <= 12); assert.ok(V.cel.every(c => c >= 0 && c < g.n) && V.gen.every(c => c >= 0 && c < g.n)); assert.ok(V.keer >= 1 && V.keer <= herhaal(V.perm, q => q.every((x, i) => x === i))); }
  for (const p of alle(5)) { assert.equal(M.kruis(p), inversies(p)); assert.ok(!/NaN|undefined/.test(M.permSvg(p))); }
  for (const p of [[0, 1, 2], [1, 2, 3, 4, 5, 6, 7, 0], [1, 0, 3, 2, 5, 4, 7, 6]]) assert.ok(!/NaN|undefined/.test(M.permSvg(p)));
  for (const g of [M.D3, M.D4, M.KLEIN, M.S3, M.zn(2), M.zn(12)]) for (const H of M.onderG(g)) { const k = M.klassen(g, H); assert.equal(k.flat().length, g.n); assert.equal(new Set(k.flat()).size, g.n); assert.ok(k.every(x => x.length === H.length)); }
});
test('het gebouwde bestand laadt de tekenhulp', () => assert.ok(lees('site/wiskunde/groepen-permutaties.html').includes('src="uitlegbeeld.js"')));
