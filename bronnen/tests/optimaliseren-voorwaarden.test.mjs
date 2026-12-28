/* Optimaliseren met voorwaarden: elke vraag los van het lab nagerekend (proberen, rooster, fijne stappen).
   node --test bronnen/tests/optimaliseren-voorwaarden.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { keur } from './animatie-keuring.mjs';
process.env.LAB = 'optimaliseren-voorwaarden'; process.env.AANTAL ||= '5';
const { laadLab } = await import('../wiskundelab/tests/oefenen.test.mjs');
const { W } = laadLab('optimaliseren-voorwaarden'), uit = c => vm.runInContext(c, W);
const M = uit('({LEVELS,VRAGEN,WALKS,HULP,UX,X:OVANIM,GEHEEL:geheelLijst(),halveCirkel,derdeKaart,derdeOpl,optimum,hoeken,NUL,vrijCon,VRIJ0})'), A = W.UitlegHulp.animaties;

/* ---------- eigen rekenhulp ---------- */
const num = t => +String(t).replace('−', '-').replace(',', '.').trim(), bij = (a, b, eps = 1e-6, m = '') => assert.ok(Math.abs(a - b) <= eps, `${m} ${a} is niet ${b}`), gelijk = (a, b, m) => assert.equal(JSON.stringify(a), JSON.stringify(b), m);
const ok = ([a, b, c, op], x, y) => op === '≤' ? a * x + b * y <= c + 1e-7 : a * x + b * y >= c - 1e-7, alle = (con, x, y) => x >= -1e-7 && y >= -1e-7 && con.every(k => ok(k, x, y));
/* Leest ax + by ≤ c uit de tekst van een keuze. */
function leesVw(t) {
  const m = t.replace(/\s/g, '').match(/^(.*?)(≤|≥|<|>)(.*)$/), zij = s => { const r = { x: 0, y: 0, c: 0 }; for (const [, teken, n, l] of s.matchAll(/([+−]?)(\d+(?:,\d+)?)?([xy]?)/g)) { if (!n && !l) continue; const w = (teken === '−' ? -1 : 1) * (n ? num(n) : 1); r[l || 'c'] += w; } return r; };
  const [l, r] = [zij(m[1]), zij(m[3])]; return (x, y) => { const d = (l.x - r.x) * x + (l.y - r.y) * y + l.c - r.c; return { '≤': d <= 1e-7, '≥': d >= -1e-7, '<': d < -1e-7, '>': d > 1e-7 }[m[2]]; };
}
/* Welke punten van een fijn rooster voldoen; 0,37 omdat bij gehele punten twee grenzen soms op hetzelfde neerkomen. */
const patroon = f => { let s = ''; for (let x = 0; x < 60; x++) for (let y = 0; y < 60; y++) s += (f(x, y) ? 1 : 0) + (f(x * .37, y * .37) ? 2 : 0); return s; };
/* Beste waarde op het gebied door langs elke grens te lopen (geen hoekpunten uitrekenen). */
function besteLangsRand(con, z, doel, m = 60) {
  let best = -Infinity; const zie = (x, y) => { if (alle(con, x, y)) best = Math.max(best, doel * (z[0] * x + z[1] * y)); }, L = [...con, [1, 0, 0], [0, 1, 0]];
  for (const [a, b, c] of L) for (const [d, e, f] of L) { const t = a * e - b * d; if (t) zie((c * e - b * f) / t, (a * f - c * d) / t); } // elk snijpunt
  for (let i = 0; i <= m; i++) for (let j = 0; j <= m; j++) zie(i, j); // en alle roosterpunten
  return best === -Infinity ? null : doel * best;
}
const reeel = (p, q) => { // verschillende nulpunten van x³ + px + q: tekenwissels tussen de toppen
  const f = x => x ** 3 + p * x + q, g = p < 0 ? Math.sqrt(-p / 3) : null, K = [-50, ...(g ? [-g, g] : [0]), 50], r = [], nul = x => Math.abs(f(x)) < 1e-7;
  for (let i = 0; i + 1 < K.length; i++) { let [a, b] = [K[i], K[i + 1]]; if (nul(a) || nul(b) || f(a) * f(b) > 0) continue; for (let n = 0; n < 60; n++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } r.push((a + b) / 2); }
  for (const k of K) if (nul(k)) r.push(k); return r.sort((a, b) => a - b);
};
const raakt = (f, a, b) => { let m = Infinity, w = 0; for (let x = a; x <= b + 1e-9; x += .25) if (f(x) < m) [m, w] = [f(x), x]; return [m, w]; }; // kleinste waarde; de toppen liggen op veelvouden van 0,5

/* ---------- per vraagsoort ---------- */
const NAKIJK = {
  voorwaarde: (c, a, s) => { const g = patroon((x, y) => ok([c.a, c.b, c.c, c.op], x, y)); for (const o of s.opts) assert.equal(patroon(leesVw(o.t)) === g, !!o.ok, o.t); },
  verhouding: (c, a, s, q) => { assert.ok(patroon(leesVw(a)) === patroon(uitVerhaal(q.ask)), q.ask); const p = s.opts.map(o => patroon(leesVw(o.t))); assert.equal(new Set(p).size, p.length); },
  voldoet: (c, a) => { const w = [c.k1, c.k2].map(k => ok(k, c.x, c.y)); assert.equal(a.startsWith('Ja'), w[0] && w[1], a); },
  stelsel: (c, a, s, q) => { assert.ok(a.includes('x ≥ 0') && a.includes('y ≥ 0')); const g = a.split(',')[0]; assert.ok(patroon(leesVw(g)) === patroon((x, y) => ok([c.a, c.b, c.c, /minstens/.test(q.ask) ? '≥' : '≤'], x, y)), g); },
  kant: (c, a) => { assert.equal(ok(c.k, ...c.A), a === 'A'); assert.equal(ok(c.k, ...c.B), a === 'B'); },
  assen: (c, [x, y]) => { assert.equal(c.a * x, c.c); assert.equal(c.b * y, c.c); },
  snijpunt: (c, [x, y]) => { assert.equal(c.a * x + c.b * y, c.c); assert.equal(c.d * x + c.e * y, c.f); assert.notEqual(c.a * c.e, c.b * c.d); },
  gebied: (c, a, s, q) => { const [x, y] = q.cap[1].match(/\((\d+), (\d+)\)/).slice(1).map(Number); for (const o of s.opts) assert.equal(o.t.split(' en ').every(t => leesVw(t)(x, y)), !!o.ok, o.t); },
  inGebied: (c, a, s) => { for (const o of s.opts) assert.equal(alle([c.k1, c.k2], ...o.t.replace(/[()]/g, '').split(/[,;] /).map(num)), !!o.ok, o.t); },
  lp: (c, [x, y]) => { assert.ok(alle(c.con, x, y)); const b = besteLangsRand(c.con, c.z, c.ge ? -1 : 1, 24); bij(c.z[0] * x + c.z[1] * y, b); let n = 0; for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) if (alle(c.con, i, j) && Math.abs(c.z[0] * i + c.z[1] * j - b) < 1e-9) n++; assert.equal(n, 1, 'één beste punt'); },
  uitersten: (c, [mn, mx]) => { bij(mn, besteLangsRand(c.con, c.z, -1, 24)); bij(mx, besteLangsRand(c.con, c.z, 1, 24)); },
  isolijn: (c, [x, y]) => { const Z = c.a * c.p + c.b * c.q; assert.equal(c.a * x, Z); assert.equal(c.b * y, Z); },
  schuif: (c, a) => { const [x, y] = a.match(/\((\d+), (\d+)\)/).slice(1).map(Number); assert.ok(alle(c.con, x, y)); bij(c.z[0] * x + c.z[1] * y, besteLangsRand(c.con, c.z, 1, 24)); },
  zijde: (c, [a]) => { const z = [a, c.b], w = P => z[0] * P[0] + z[1] * P[1]; assert.equal(w(c.P), w(c.Q)); assert.ok(alle(c.con, ...c.P) && alle(c.con, ...c.Q)); bij(w(c.P), besteLangsRand(c.con, z, 1, 24)); },
  geheel: (c, [Z], s, q) => { let m = -1, n = 0, p; for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if (alle(c.con, i, j)) { const w = c.z[0] * i + c.z[1] * j; if (w > m) [m, n, p] = [w, 1, [i, j]]; else if (w === m) n++; } assert.equal(Z, m); assert.equal(n, 1); assert.equal(q.steps[0].opts.find(o => o.ok).t, `(${p.join(', ')})`); assert.ok(q.big.length); },
  soort: (c, a) => { const L = R => besteLangsRand([...c.con, [1, 1, R, '≤']], c.z, c.doel, 0), b1 = L(200), b2 = L(400);
    if (b1 === null) return assert.match(a, /leeg/); if (Math.abs(b1 - b2) > 1e-6) return assert.match(a, /steeds beter/);
    const P = new Set(), V = [...c.con, [1, 1, 200, '≤']], G = [...V, [1, 0, 0], [0, 1, 0]]; for (const [d, e, f] of G) for (const [g, h, i] of G) { const t = d * h - e * g; if (!t) continue; const x = (f * h - e * i) / t, y = (d * i - f * g) / t; if (alle(V, x, y) && Math.abs(c.z[0] * x + c.z[1] * y - b1) < 1e-6) P.add(`${(x + 1e-9).toFixed(4)},${(y + 1e-9).toFixed(4)}`); } assert.match(a, P.size > 1 ? /hele zijde/ : /^Eén punt/); },
  gemiddelden: (c, [r, m]) => { assert.equal(r - c.a, c.b - r); assert.equal(m * m, c.a * c.b); assert.ok(m <= r); },
  muur: (c, [A]) => { let m = 0; for (let x = 0; x <= c.l / 2; x += .5) m = Math.max(m, x * (c.l - 2 * x)); assert.equal(A, m); },
  som: (c, [A]) => { let m = 0; for (let x = 0; x <= c.S; x += .5) m = Math.max(m, x * (c.S - x)); assert.equal(A, m); },
  product: (c, w, s, q) => { let m = Infinity; for (let x = .5; x <= 60; x += .5) m = Math.min(m, x + c.P / x); bij(w.at(-1), /omtrek/i.test(q.big + q.ask) ? 2 * m : m); },
  functie: (c, w) => { let m = Infinity; for (let x = .25; x <= 60; x += .25) m = Math.min(m, c.a * x + c.b / x); bij(w.at(-1), m); },
  cauchyMax: (c, [m]) => { let b = 0; for (let i = 0; i < 3600; i++) b = Math.max(b, Math.sqrt(c.R) * (c.a * Math.cos(i * Math.PI / 1800) + c.b * Math.sin(i * Math.PI / 1800))); assert.ok(m >= b - 1e-9 && m - b < m * 2e-6 + 1e-6, `${m} ${b}`); },
  cauchyMin: (c, [m]) => { let b = Infinity; for (let x = 0; x <= c.c / c.a; x += .005) b = Math.min(b, x * x + ((c.c - c.a * x) / c.b) ** 2); assert.ok(b >= m - 1e-9 && b - m < 1e-3, `${m} ${b}`); },
  driehoek: (c, w) => { const G = []; for (let z = 1; z < 60; z++) if (z < c.a + c.b && c.a < z + c.b && c.b < z + c.a) G.push(z); gelijk([...w], [G[0], G.at(-1)]); },
  raak: (c, [k]) => { const [m, x] = raakt(x => x * x + c.b * x + c.c - c.m * x - k, -20, 20); bij(m, 0, 1e-9); assert.ok(Number.isFinite(x)); },
  raakRc: (c, w) => { assert.equal(new Set(w).size, 2); for (const m of w) bij(raakt(x => x * x + c.c - m * x - c.k, -20, 20)[0], 0, 1e-9); },
  aantal: (c, a) => { const [m] = raakt(x => x * x + c.b * x + c.c - c.m * x - c.k, -20, 20); assert.match(a, m > 1e-9 ? /^geen/ : m < -1e-9 ? /^twee/ : /^één/); },
  param: (c, w) => { assert.equal(new Set(w).size, 2); for (const p of w) { const x = -p / (2 * c.a); bij(c.a * x * x + p * x + c.c, 0, 1e-9); for (const d of [-1, -.1, .1, 1]) assert.ok(c.a * (x + d) ** 2 + p * (x + d) + c.c > 0); } },
  altijd: (c, a, s) => { const waar = p => { const [m] = raakt(x => x * x + p * x + c.c, -20, 20); return c.strikt ? m > 1e-9 : m > -1e-9; }, D = t => { const g = [...t.matchAll(/−?\d+/g)].map(m => num(m[0])); return p => t.includes(' of ') ? (t.includes('≤') ? p <= g[0] || p >= g[1] : p < g[0] || p > g[1]) : g.length === 1 ? (t.includes('≤') ? p <= g[0] : p < g[0]) : t.includes('≤') ? p >= g[0] && p <= g[1] : p > g[0] && p < g[1]; };
    for (const o of s.opts) { let zelfde = true; for (let p = -20; p <= 20; p++) if (D(o.t)(p) !== waar(p)) zelfde = false; assert.equal(zelfde, !!o.ok, o.t); } },
  bereik: (c, [lo, hi], s, q) => { const f = x => (c.m * x * x + c.a * x + c.m * c.C2) / (x * x + c.C2); let a = Infinity, b = -Infinity; for (let i = -4000; i <= 4000; i++) { a = Math.min(a, f(i / 40)); b = Math.max(b, f(i / 40)); } bij(lo, a, 1e-9); bij(hi, b, 1e-9);
    const y = c.m + .3, D = c.a ** 2 - 4 * (c.m - y) * c.C2 * (c.m - y), eigen = t => { const g = t.replace(/\s/g, '').match(/^D=(\d+)([−+])(\d*)\(/); return +g[1] + (g[2] === '−' ? -1 : 1) * (g[3] ? +g[3] : 1) * .09; }; for (const o of q.steps[0].opts) assert.equal(Math.abs(eigen(o.t) - D) < 1e-9, !!o.ok, o.t); },
  derde: (c, a) => { const r = reeel(c.p, c.q), n = r.length; assert.match(a, n === 3 ? /^drie/ : n === 2 ? /^twee/ : c.p === 0 && c.q === 0 ? /drie keer$/ : /één keer$/); },
  grensP: (c, [p]) => { assert.equal(reeel(p, c.q).length, 2); assert.equal(reeel(p - .1, c.q).length, 3); assert.equal(reeel(p + .1, c.q).length, 1); },
  grensQ: (c, w) => { assert.equal(new Set(w).size, 2); for (const q of w) { assert.equal(reeel(c.p, q).length, 2); assert.equal(reeel(c.p, q * .99).length, 3); assert.equal(reeel(c.p, q * 1.01).length, 1); } },
  teken: (c, a) => assert.equal(a, { 3: 'D > 0', 2: 'D = 0', 1: 'D < 0' }[reeel(c.p, c.q).length]),
  wortels: (c, [D]) => { const r = reeel(c.p, c.q); assert.equal(r.length, 3); assert.ok(r.some(x => Math.abs(x - c.r) < 1e-6) && r.some(x => Math.abs(x - c.s) < 1e-6)); assert.equal(D, -4 * c.p ** 3 - 27 * c.q ** 2); bij(D, ((r[0] - r[1]) * (r[0] - r[2]) * (r[1] - r[2])) ** 2, 1e-2); },
  dubbel: (c, [d, a]) => { const f = x => x ** 3 + c.p * x + c.q; assert.equal(f(d), 0); assert.equal(3 * d * d + c.p, 0, 'raakt'); assert.equal(f(a), 0); assert.notEqual(a, d); },
};
/* De bedoeling uit de zin zelf: "minstens 3 keer zoveel honden als katten" of "hoogstens 3 peren meer dan appels". */
function uitVerhaal(z) { const k = +z.match(/(?:minstens|hoogstens) (\d+)/)[1], min = z.includes('minstens'), g = z.includes('keer zoveel') ? x => k * x : x => x + k; return (x, y) => min ? y >= g(x) - 1e-7 : y <= g(x) + 1e-7; }
const MIS = /NaN|undefined|Infinity|null|\[object|\+ −|− −|\+ -|--/;
function keurVraag(q, naam) {
  const st = q.steps, laatste = st.at(-1), antw = s => s.type === 'keuze' ? s.opts.find(o => o.ok).t : s.velden.map(v => v.a);
  assert.ok(st.length && st.length <= 4 && !laatste.tussen, naam); assert.ok(NAKIJK[q.chk.soort], q.chk.soort);
  try { NAKIJK[q.chk.soort](q.chk, antw(laatste), laatste, q); } catch (e) { e.message = `${naam} ${JSON.stringify(q.chk)}: ${e.message}`; throw e; }
  const tekst = [q.tag, q.ask, q.big, ...q.cap, q.res];
  for (const s of st) {
    assert.ok(s.t && s.hint && s.uit, `${naam}: stap is compleet`); tekst.push(s.t, s.hint, s.uit, s.tip || '');
    if (s.type === 'keuze') { assert.equal(s.opts.filter(o => o.ok).length, 1, naam); assert.ok(s.opts.length >= 2); assert.equal(new Set(s.opts.map(o => o.t)).size, s.opts.length, naam); for (const o of s.opts) { tekst.push(o.t); if (!o.ok) { assert.ok(o.f, `${naam}: feedback bij ${o.t}`); tekst.push(o.f); } } }
    else { const w = s.velden.map(v => v.a); w.forEach(v => assert.ok(Number.isFinite(v), naam)); for (const [v, t] of s.diag || []) { assert.notEqual(v, w[0], `${naam}: melding bij het goede antwoord`); tekst.push(t); }
      if (s.diagFn) { for (const v of [w.slice().reverse(), w.map(x => -x), w.map(() => 0), w.map(() => 1), w.map(x => x + 1), w.map(() => 7)]) if (v.join() !== w.join()) tekst.push(s.diagFn(v, v.map(String)) || ''); } }
  }
  for (const t of tekst) assert.ok(!MIS.test(t), `${naam}: ${t}`);
}
function keurBeeld(q, naam) { for (let f = 0; f <= q.steps.length; f++) { const b = q.scene(f); assert.ok(b.alt && !/NaN|undefined|Infinity|null/.test(b.svg + b.alt), `${naam}: beeld ${f}`); } }

test('elke vraagsoort: 120 vragen los nagerekend', () => { for (const [naam, f] of Object.entries(M.VRAGEN)) for (let i = 0; i < 120; i++) { const q = f(); keurVraag(q, naam); if (i < 25) keurBeeld(q, naam); } });
test('elk onderdeel: 300 vragen, en een ronde wisselt van soort', () => {
  assert.equal(M.LEVELS.length, 8); assert.equal(M.LEVELS.at(-1).title, 'Alles door elkaar');
  for (const l of M.LEVELS) { const s = []; for (let i = 0; i < 300; i++) { const q = l.maak(); keurVraag(q, l.title); s.push(q.tag); if (i < 10) keurBeeld(q, l.title); } assert.ok(new Set(s.slice(0, 6)).size >= 3, l.title); }
});
test('beeld en onderschrift verklappen het laatste antwoord niet', () => {
  const GEEN = { vSnijpunt: q => { const [x, y] = q.steps.at(-1).velden.map(v => v.a); return `(${x}, ${y})`; }, vIsolijn: q => `(${q.steps[1].velden[0].a}, 0)`, vAssen: q => `(${q.steps[0].velden[0].a}, 0)`, vDubbel: () => 'D = 0', vGeheel: q => `Z = ${q.steps[1].velden[0].a}`, vVasteSom: q => String(q.steps[1].velden[0].a) + ' m²' };
  for (const [naam, f] of Object.entries(GEEN)) for (let i = 0; i < 80; i++) { const q = M.VRAGEN[naam](), b = q.scene(0); assert.ok(!(b.svg + b.alt + q.cap.join(' ')).includes(f(q)), `${naam}: ${f(q)}`); }
});
test('Uitleg: elk voorbeeld nagerekend en teruggevonden in de tekst', () => {
  const u = M.UX, st = M.WALKS.flatMap(w => w.s), p = id => st.find(s => s.id === id).p.replace(/<[^>]+>/g, '');
  bij(besteLangsRand(u.con, u.z, 1), u.best); assert.ok(u.con.every(([a, b, c]) => a * u.hoek[0] + b * u.hoek[1] === c)); assert.equal(3 * 5 + 5 * 6, 45); bij(besteLangsRand(u.con, u.zijde.slice(0, 2), 1), u.zijde[2]); assert.equal(4 * 0 + 10 * 8, 80); assert.equal(4 * 5 + 10 * 6, 80);
  gelijk([[0, 0], [0, 8], [5, 6], [11, 0]].map(([x, y]) => 3 * x + 5 * y), [0, 40, 45, 33]); assert.equal(3 * 4 + 5 * 3, 27); assert.equal(3 + 25, 28); assert.equal(2 * 15 + 5 * 7, 65);
  bij(besteLangsRand(u.min.con, u.min.z, -1), u.min.w); gelijk([[0, 9], [2, 3], [8, 0]].map(([x, y]) => 4 * x + 3 * y), [27, 17, 32]);
  let m = 0, n; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (alle(u.geheel.con, i, j) && 3 * i + 4 * j > m) [m, n] = [3 * i + 4 * j, [i, j]]; assert.equal(m, u.geheel.w); gelijk(n, u.geheel.I); bij(besteLangsRand(u.geheel.con, u.geheel.z, 1), 17.5); assert.equal(3 * 2 + 4 * 2, 14);
  assert.equal(besteLangsRand(u.leeg, [1, 1], 1), null); assert.equal((4 + 16) / 2, 10); assert.equal(Math.sqrt(64), 8); assert.equal(u.cauchy.a * 1 + u.cauchy.b * 2, u.cauchy.w); assert.equal(1 + 4, u.cauchy.r2);
  let L = 0; for (let y = 0; y <= 4; y += .25) L = Math.max(L, (8 - 2 * y) * y); assert.equal(L, u.lagrange.c); for (let x = -9; x < 9; x += .5) assert.ok(x * x - 2 * x + 3 >= 2 * x - 1); assert.equal(4 - 4 + 3, 2 * 2 - 1);
  const f = x => (x * x - x + 1) / (x * x + x + 1); for (let x = -40; x < 40; x += .01) assert.ok(f(x) <= 3 + 1e-9 && f(x) >= 1 / 3 - 1e-9); assert.equal(f(-1), 3); bij(f(1), 1 / 3); for (const y of [0, .5, 2, 5]) bij((1 + y) ** 2 - 4 * (1 - y) ** 2, (3 - y) * (3 * y - 1));
  assert.equal(4 * 125 - 27 * 4, u.derde.D); assert.equal(reeel(-5, 2).length, 3); assert.equal(reeel(-3, 2).length, 2); for (const x of [-3, 0, .5, 2]) bij(x ** 3 - 3 * x + 2, (x - 1) ** 2 * (x + 2));
  assert.equal(4 * 216 - 27 * 16, 432); assert.equal(-4 * 64 - 27 * 36, -1228); let g = 9; for (let x = -5; x < 5; x += .25) g = Math.min(g, x * x + 4 + 9 / (x * x + 4)); assert.equal(g, 6.25);
  for (let x = -9; x < 9; x++) for (let y = -9; y < 9; y++) assert.equal(x - 2 * y <= 6, y >= .5 * x - 3);
  for (const [id, t] of [['ov-hoek', '45'], ['ov-min', '17'], ['ov-geheel', '17,5'], ['ov-gem', '10'], ['ov-som', '14'], ['ov-raak', 'k = −1'], ['ov-d3', '392'], ['ov-f-d3', '432'], ['ov-f-gelijk', '6,25'], ['ov-drie', 'drie keer']]) assert.ok(p(id).includes(t), id);
  for (const s of st) { const b = s.sc(); assert.ok(b.alt && !/NaN|undefined|Infinity|null/.test(b.svg + b.alt), s.id); }
});
test('Hulp: elk voorbeeld nagerekend', () => {
  const x = M.X, Z = (z, p) => z[0] * p[0] + z[1] * p[1]; assert.equal(2 * x.planken.k + 5 * x.planken.b, x.planken.som); gelijk([[2, 6], [3, 7]].map(p => Z([2, 5], p)), [x.planken.extra[2], x.planken.extra[5]]); assert.equal(x.min.x + x.min.y, 11); assert.equal(6 + 2 * 4, 14);
  for (const o of [x.wandel, x.lineaal]) assert.equal(Math.max(...o.hoeken.map(p => Z(o.z, p))), o === x.wandel ? 14 : x.lineaal.w); gelijk(x.wandel.hoeken.map(p => Z(x.wandel.z, p)), x.wandel.w); bij(besteLangsRand(x.lineaal.con.map(k => [...k, '≤']), x.lineaal.z, 1), 13); assert.equal(2 + 2 * 3, 8); assert.equal(2 + 3, 5);
  const best = z => { const w = x.plat.hoeken.map(p => Z(z, p)), m = Math.max(...w); return w.flatMap((v, i) => v === m ? [i] : []); }; gelijk([[1, 1], [2, 3], [1, 2], [1, 3]].map(best), [[2], [2], [1, 2], [1]]);
  let mx = 0; for (let t = -9; t < 9; t += .25) mx = Math.max(mx, x.scan.a * t / (t * t + x.scan.c)); assert.equal(mx, x.scan.hi); assert.equal(-mx, x.scan.lo); x.water.q.forEach((q, i) => assert.equal(reeel(-3, q).length, [1, 2, 3, 1][i])); x.samen.q.forEach((q, i) => assert.equal(reeel(x.samen.p, q).length, [3, 3, 2, 1][i])); for (const [a, b] of x.meubels.rijen) assert.equal(b, 3 * a); gelijk(x.spiegel.van.map(v => -v), x.spiegel.naar);
  gelijk(x.cirkel.stand.map(a => Math.sqrt(a * (10 - a))).map(v => +v.toFixed(3)), [3, 4.583, 5]); assert.equal((5 + 2) ** 2 - 4 * 10, (5 - 2) ** 2); gelijk(x.touw.vormen.map(([a, b]) => [2 * (a + b), a * b]), [[20, 9], [20, 21], [20, 25]]); gelijk(x.deeg.vormen.map(([a, b]) => [a * b, a + b]), [[16, 10], [16, 8], [16, 10]]);
  for (const [k, n] of [[2, 2], [.5, 2], [-.25, 1], [-1.5, 0]]) assert.equal(1 + 4 * k > 0 ? 2 : 1 + 4 * k === 0 ? 1 : 0, n);
});
test('elke uitlegstap heeft hulp of een reden; elke animatie wordt één keer gebruikt en is in orde; elke link bestaat', () => {
  const ids = M.WALKS.flatMap(w => w.s.map(s => s.id)), eigen = Object.keys(A).filter(k => k.startsWith('ov-')), tekst = JSON.stringify(M.HULP), zinnen = [];
  assert.equal(new Set(ids).size, ids.length); gelijk(Object.keys(M.HULP).filter(k => k !== 'vervolg').sort(), ids.slice().sort());
  for (const id of ids) { const h = M.HULP[id]; assert.ok(h.snap || h.meer || h.geen, id); assert.ok(!(h.geen && (h.snap || h.meer)), id); }
  assert.ok(eigen.length >= 20);
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); zinnen.push(...T); try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { e.message = `${k}: ${e.message}`; throw e; } assert.equal(tekst.split(`data-uh-anim=\\"${k}\\"`).length, 2, `${k} één keer gebruikt`); }
  assert.equal(new Set(zinnen).size, zinnen.length); for (const [, k] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], k);
  for (const l of [...ids.flatMap(i => [...(M.HULP[i].voorkennis || [])]), ...M.HULP.vervolg]) { assert.ok(l.waarom); if (l.stap) assert.ok(ids.includes(l.stap), l.stap); else assert.ok(existsSync(new URL('../../site/wiskunde/' + l.naar.split(/[?#]/)[0], import.meta.url)), l.naar); }
});
test('Vrij proberen: kapotte opslag geeft een geldige stand en de uitersten hebben een beeld', () => {
  for (const o of ['5', '"x"', '[]', 'null', '{"mode":"weg","a1":-4,"b2":99,"za":0,"zb":0,"o1":"?","s":1,"a":50,"p":-99,"q":"a","doel":7}', '{"a1":null,"x":1e9,"y":-3}']) {
    W.__o = JSON.parse(o); const v = uit("(()=>{bewaar('vrij',__o);return leesVrij();})()");
    assert.ok(['gebied', 'gemiddelde', 'derde'].includes(v.mode)); for (const k of ['a1', 'b1', 'a2', 'b2']) assert.ok(Number.isInteger(v[k]) && v[k] >= 1 && v[k] <= 13); assert.ok(v.za || v.zb); assert.ok(v.a >= 0 && v.a <= v.s && v.p >= -6 && v.p <= 3 && v.q >= -6 && v.q <= 6 && v.x >= 0 && v.x <= 14 && v.y >= 0); assert.ok(['≤', '≥'].includes(v.o1) && Math.abs(v.doel) === 1);
  }
  for (const [a, b] of [[0, 2], [2, 0], [1, 1], [0, 20], [10, 10], [19.5, .5]]) assert.ok(!/NaN|undefined|Infinity/.test(M.halveCirkel(a, b, { toonR: true, toonH: true, handle: true }).svg));
  for (let p = -6; p <= 3; p += .5) for (let q = -6; q <= 6; q += .5) { const e = reeel(p, q), l = M.derdeOpl(p, q); assert.equal(l.length, e.length, `${p} ${q}`); [...l].map(o => o.x).sort((a, b) => a - b).forEach((x, i) => bij(x, e[i], 1e-4)); assert.ok(!/NaN|undefined|Infinity/.test(M.derdeKaart(p, q).svg)); }
  for (let i = 0; i < 400; i++) { const r = n => 1 + Math.floor(Math.random() * n), con = [0, 1].map(() => [r(13), r(13), r(60), Math.random() < .5 ? '≤' : '≥']), z = [r(9), r(9) - 1], d = Math.random() < .5 ? 1 : -1, o = M.optimum([...con, ...M.NUL], z, d); NAKIJK.soort({ con, z, doel: d }, { leeg: 'leeg', onbegrensd: 'steeds beter', punt: 'Eén punt', zijde: 'hele zijde' }[o.soort]); }
});
test('het gebouwde bestand laadt grafiek en tekenhulp', () => { const h = readFileSync(new URL('../../site/wiskunde/optimaliseren-voorwaarden.html', import.meta.url), 'utf8'); assert.ok(h.includes('uitlegbeeld.js') && h.includes('grafiek.js')); });
