/* Grafen en netwerken: elke vraagsoort nagerekend met een andere methode dan het lab (alles proberen), de tekeningen
   (geen kruisingen, geen tak door een knoop, getallen los van elkaar), de voorbeelden uit Uitleg en hulp, en elke animatie.
   Draai: node --test bronnen/tests/grafen-netwerken.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8'), map = 'bronnen/wiskundelab/labs/grafen-netwerken/';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
(0, eval)(lees('site/wiskunde/uitlegbeeld.js'));
const motor = lees('bronnen/wiskundelab/motor.js'), stuk = (a, b) => motor.slice(motor.indexOf(a), motor.indexOf(b));
const laad = opslag => new Function('document', 'lees', 'bewaar', stuk('const esc=', 'const lees=') + stuk('const rnd=', '/* ---------- het beeld') + stuk('function foutBeeld', 'function caption') +
  'let speel=null;const stopSpeel=()=>{};' + lees(map + 'hulp.js') + lees(map + 'lab.js') + `;return {LAB,LEVELS,VRAGEN,WALKS,HULP,UX,X:GNANIM,V,VMAX,leesVrij,vrijStappen,VOORBEELD,metW,kruisingen,zetV:v=>{V=v;},EOPT,graafBeeld};`)({ addEventListener() {} }, (k, f) => opslag ?? f, () => {});
const M = laad(null), A = window.UitlegHulp.animaties, NM = 'ABCDEFGHIJ';

/* ---------- onafhankelijke methoden ---------- */
const matrix = G => { const m = G.p.map(() => G.p.map(() => 0)); G.e.forEach(([a, b]) => { m[a][b]++; m[b][a]++; }); return m; };
const graden = G => matrix(G).map(r => r.reduce((a, b) => a + b, 0));
const stukken = (n, e) => { const m = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j)); e.forEach(([a, b]) => { m[a][b] = m[b][a] = true; }); for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (m[i][k] && m[k][j]) m[i][j] = true; return new Set(m.map(r => r.indexOf(true))).size; };
const floyd = G => { const n = G.p.length, d = G.p.map((_, i) => G.p.map((_, j) => i === j ? 0 : 1e9)); G.e.forEach(([a, b], k) => { d[a][b] = d[b][a] = Math.min(d[a][b], G.w[k]); }); for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]); return d; };
const deel = (l, k) => k === 0 ? [[]] : l.length < k ? [] : [...deel(l.slice(1), k - 1).map(x => [l[0], ...x]), ...deel(l.slice(1), k)];
const goedkoopste = G => { const n = G.p.length; let b = Infinity; for (const s of deel(G.e.map((_, k) => k), n - 1)) { const w = s.reduce((a, k) => a + G.w[k], 0); if (w < b && stukken(n, s.map(k => G.e[k])) === 1) b = w; } return b; };
const volgordes = l => l.length < 2 ? [l] : l.flatMap((x, i) => volgordes([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
const hamKring = G => { const m = matrix(G), n = G.p.length, ga = (v, op, t) => t === n ? m[v][0] > 0 : G.p.some((_, j) => !(op >> j & 1) && m[v][j] && ga(j, op | 1 << j, t + 1)); return ga(0, 1, 1); };
/* Kan elke tak precies één keer? Alles proberen over deelverzamelingen van takken. */
const euler = G => { const n = G.p.length, m = G.e.length, vol = (1 << m) - 1; let kring = false, pad = false; for (let s = 0; s < n; s++) { const zien = new Set(), st = [[s, 0]]; while (st.length) { const [v, op] = st.pop(), sl = op * 16 + v; if (zien.has(sl)) continue; zien.add(sl); if (op === vol) { if (v === s) kring = true; else pad = true; continue; } G.e.forEach(([a, b], k) => { if (!(op >> k & 1)) { if (a === v) st.push([b, op | 1 << k]); if (b === v) st.push([a, op | 1 << k]); } }); } } return kring ? 0 : pad ? 1 : 2; };
/* Kleinste aantal kleuren via alle deelverzamelingen: haal steeds een groep zonder onderlinge takken weg. */
const kleuren = G => { const n = G.p.length, los = Array.from({ length: 1 << n }, (_, m) => G.e.every(([a, b]) => !(m >> a & 1 && m >> b & 1))), k = [0]; for (let m = 1; m < 1 << n; m++) { k[m] = 99; for (let s = m; s; s = (s - 1) & m) if (los[s]) k[m] = Math.min(k[m], k[m ^ s] + 1); } return k.at(-1); };
const cijfer = s => [...s].map(c => NM.indexOf(c)), takken = t => t.split(' ').map(cijfer), heeft = (G, a, b) => G.e.findIndex(([x, y]) => x === a && y === b || x === b && y === a);
const loopt = (G, r) => r.slice(1).every((x, i) => heeft(G, r[i], x) >= 0), lengte = (G, r) => r.slice(1).reduce((s, x, i) => s + G.w[heeft(G, r[i], x)], 0);

/* ---------- meetkunde van een tekening ---------- */
const O = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const raakt = (a, b, c, d) => O(a, b, c) * O(a, b, d) < 0 && O(c, d, a) * O(c, d, b) < 0;
const punt = (q, a, b) => { let m = 1e9; for (let i = 0; i <= 60; i++) m = Math.min(m, D(q, [a[0] + (b[0] - a[0]) * i / 60, a[1] + (b[1] - a[1]) * i / 60])); return m; };
function netjes(G, naam) {
  const p = G.p, mid = G.e.map(([a, b]) => [(p[a][0] + p[b][0]) / 2, (p[a][1] + p[b][1]) / 2]);
  p.forEach((q, i) => { assert.ok(q[0] >= 28 && q[0] <= 452 && q[1] >= 28 && q[1] <= 412, `${naam}: knoop buiten beeld`); for (let j = 0; j < i; j++) assert.ok(D(q, p[j]) >= 74, `${naam}: raakvlakken van knopen overlappen (${D(q, p[j])})`); });
  G.e.forEach(([a, b], k) => { p.forEach((q, i) => { if (i !== a && i !== b) assert.ok(punt(q, p[a], p[b]) > 40, `${naam}: tak door knoop`); if (G.w) assert.ok(D(q, mid[k]) > 44, `${naam}: getal op knoop`); });
    G.e.slice(0, k).forEach(([c, d], j) => { assert.ok(!raakt(p[a], p[b], p[c], p[d]), `${naam}: kruising`); assert.ok(new Set([a, b, c, d]).size > 2, `${naam}: dubbele tak`); assert.ok(D(mid[k], mid[j]) >= (G.w ? 74 : 38), `${naam}: getallen over elkaar`); }); });
}
const NAKIJK = {
  buren: (c, a) => assert.deepEqual(cijfer(a), matrix(c.G)[c.x].flatMap((v, i) => v ? [i] : [])),
  graad: (c, a) => assert.equal(a, 2 * c.G.e.length),
  takkenUitGraden: (c, a) => assert.equal(2 * a, c.d.reduce((x, y) => x + y)),
  gradenKan: (c, a) => { const ja = c.d.reduce((x, y) => x + y) % 2 === 0; assert.equal(a, ja ? 'Ja' : 'Nee'); if (ja) assert.deepEqual(graden(c.G).sort((x, y) => y - x), c.d); },
  volledig: (c, a) => { let t = 0; for (let i = 0; i < c.n; i++) for (let j = 0; j < i; j++) t++; assert.equal(a, t); },
  stukken: (c, a) => assert.equal(a, stukken(c.G.p.length, c.G.e) - 1),
  eulerKan: (c, a) => assert.equal(a, M.EOPT[euler(c.G)]), bruggen: (c, a) => assert.equal(a, M.EOPT[euler(c.G)]),
  eulerLoop: (c, a, s) => { const r = cijfer(a), v = s.velden[0], z = new Set(r.slice(1).map((x, i) => [r[i], x].sort().join())); assert.equal(z.size, c.G.e.length); assert.equal(r.length, z.size + 1); assert.ok(loopt(c.G, r)); if (c.kring) assert.ok(r[0] === c.s && r.at(-1) === c.s);
    const om = [...a].reverse().join(''); assert.ok(v.check(om), 'achterstevoren is ook goed'); assert.ok(v.check(a.toLowerCase().split('').join('-'))); assert.ok(!v.check(a.slice(0, -1)) && !v.check(a + a[0]) && !v.check('')); v.check(a); },
  extraTak: (c, a) => { const G = c.G; let k = 0; for (let laag = [G.e]; ; k++) { if (laag.some(e => { const o = graden({ p: G.p, e }).filter(d => d % 2).length; return o <= (c.kr ? 0 : 2); })) break; laag = laag.flatMap(e => G.p.flatMap((_, i) => G.p.flatMap((_, j) => j > i ? [[...e, [i, j]]] : []))); } assert.equal(a, k); },
  hamLoop: (c, a, s) => { const r = cijfer(a), n = c.G.p.length; assert.ok(loopt(c.G, r)); assert.equal(new Set(r).size, n); assert.equal(r.length, n + (c.kr ? 1 : 0)); if (c.kr) { assert.equal(r[0], r[n]); const g = r.slice(0, -1); assert.ok(s.velden[0].check([...g.slice(2), ...g.slice(0, 2), g[2]].map(i => NM[i]).join('')), 'elk begin mag'); s.velden[0].check(a); } else assert.ok(!hamKring(c.G)); assert.ok(!s.velden[0].check(a.slice(1))); },
  hamKan: (c, a) => assert.equal(a, hamKring(c.G) ? 'Ja' : 'Nee'),
  situatie: (c, a) => assert.equal(a.startsWith('Euler'), /elke straat|elke weg|geen lijn|elke deur|alle buizen/i.test(c.t)),
  handels: (c, a, s) => { const l = volgordes([1, 2, 3]).map(v => [0, ...v, 0]), m = Math.min(...l.map(r => lengte(c.G, r))); assert.equal(lengte(c.G, cijfer(a)), m); for (const r of l) assert.equal(s.velden[0].check(r.map(i => NM[i]).join('')), lengte(c.G, r) === m); s.velden[0].check(a); },
  ritten: (c, a) => { if (c.n > 6) return assert.equal(a, { 7: 360, 8: 2520 }[c.n]); const z = new Set(volgordes(Array.from({ length: c.n - 1 }, (_, i) => i + 1)).map(r => [r.join(), r.slice().reverse().join()].sort()[0])); assert.equal(a, z.size); },
  kortste: (c, a) => assert.equal(a, floyd(c.G)[c.s][c.t]), afstand: (c, a) => assert.equal(a, floyd(c.G)[0][c.t]),
  voorlopig: (c, a, s, q) => { const { G, vast, u, v } = c, H = i => { const e = G.e.map((t, k) => [t, G.w[k]]).filter(([t]) => t.some(x => vast.includes(x)) && t.every(x => vast.includes(x) || x === i)); return floyd({ p: G.p, e: e.map(x => x[0]), w: e.map(x => x[1]) })[0][i]; };
    assert.equal(q.steps[0].velden[0].a, H(v)); const los = G.p.map((_, i) => i).filter(i => !vast.includes(i)).sort((x, y) => H(x) - H(y)); assert.equal(NM.indexOf(a), los[0]); assert.ok(H(los[0]) < H(los[1])); assert.ok(vast.includes(u)); const F = floyd(G)[0]; vast.forEach(i => assert.equal(F[i], H(i))); },
  isBoom: (c, a) => { const n = c.G.p.length, s = stukken(n, c.G.e), m = c.G.e.length; assert.equal(a, s > 1 ? 'Nee, de graaf is niet samenhangend' : m >= n ? 'Nee, er zit een kring in' : 'Ja'); if (s > 1) assert.equal(m, n - s, 'los en toch een kring: twee goede antwoorden'); },
  boomTel: (c, a) => assert.equal(a, c.G.e.length - (c.G.p.length - 1)),
  minBoom: (c, a, s, q) => { const m = goedkoopste(c.G), v = q.steps[1].velden[0], n = c.G.p.length; assert.equal(a, m); for (const d of deel(c.G.e.map((_, k) => k), n - 1)) { const e = d.map(k => c.G.e[k]); assert.equal(v.check(e.map(t => t.map(i => NM[i]).join('')).join(', ')), stukken(n, e) === 1 && d.reduce((x, k) => x + c.G.w[k], 0) === m, 'elke goedkoopste boom telt'); } v.check(v.toon); },
  kruskalStap: (c, a) => { const n = c.G.p.length, s = stukken(n, c.bin.map(k => c.G.e[k])), l = c.G.e.map((_, k) => k).filter(k => stukken(n, [...c.bin, k].map(j => c.G.e[j])) < s).sort((x, y) => c.G.w[x] - c.G.w[y]), t = cijfer(a); assert.equal(heeft(c.G, ...t), l[0]); assert.ok(c.G.e.some((_, k) => !l.includes(k) && !c.bin.includes(k) && c.G.w[k] < c.G.w[l[0]]), 'er is een lokkertje'); },
  primStap: (c, a) => { const b = new Set([c.s, ...c.tk.flatMap(k => c.G.e[k])]), l = c.G.e.map((_, k) => k).filter(k => c.G.e[k].filter(i => b.has(i)).length === 1).sort((x, y) => c.G.w[x] - c.G.w[y]); assert.equal(heeft(c.G, ...cijfer(a)), l[0]); },
  gebieden: (c, a) => assert.equal(a, vullen(c.G)),
  formule: (c, a) => { assert.equal(c.V - c.E + c.F, 2); assert.equal(a, c[c.x]); assert.ok(c.E >= c.V - 1 && c.E <= 3 * c.V - 6); },
  veelvlak: (c, a) => assert.equal(a, c.pr ? c.n + 2 : c.n + 1),
  grens: (c, a) => { assert.ok(c.E <= c.V * (c.V - 1) / 2 && c.V >= 6 && c.E >= 10); assert.equal(a, c.E > 3 * c.V - 6 ? 'Nee, hij is zeker niet vlak' : 'Dat zegt deze regel niet'); },
  nietVlak: (c, a) => assert.ok(['K₅', 'K₆', 'K₃,₃', 'K₃,₄'].includes(a)),
  kleur: (c, a, s, q) => { const k = kleuren(c.G), v = s.velden[0]; assert.equal(q.steps[0].velden[0].a, k); const u = Object.fromEntries([...a.matchAll(/([A-Z])(\d)/g)].map(m => [NM.indexOf(m[1]), +m[2]])); assert.ok(c.G.e.every(([x, y]) => u[x] !== u[y])); assert.equal(new Set(Object.values(u)).size, k);
    assert.ok(v.check(a.replace(/\d/g, d => k + 1 - d)), 'andere kleuren mogen ook'); assert.ok(!v.check(a.replace(/\d/g, 1))); assert.ok(!v.check(a.slice(3))); v.check(a); },
  tweeKleur: (c, a) => assert.equal(a.startsWith('Ja'), kleuren(c.G) <= 2), rooster: (c, a) => assert.equal(a, kleuren(c.G)),
  familie: (c, a) => assert.equal(a, kleuren(c.G))
};
/* Gebieden tellen zonder formule: verf het papier (raster van 4) en tel de vlekken. */
function vullen(G) {
  const W = 121, H = 111, m = new Uint8Array(W * H); G.e.forEach(([a, b]) => { const P = G.p[a], Q = G.p[b], n = Math.ceil(D(P, Q)); for (let i = 0; i <= n; i++) { const x = Math.floor((P[0] + (Q[0] - P[0]) * i / n) / 4), y = Math.floor((P[1] + (Q[1] - P[1]) * i / n) / 4); for (const [dx, dy] of [[0, 0], [1, 0], [0, 1]]) m[(y + dy) * W + x + dx] = 1; } });
  let t = 0; for (let i = 0; i < m.length; i++) if (!m[i]) { let g = 0; const s = [i]; m[i] = 1; while (s.length) { const q = s.pop(); g++; const x = q % W; for (const z of [x ? q - 1 : -1, x < W - 1 ? q + 1 : -1, q - W, q + W]) if (z >= 0 && z < m.length && !m[z]) { m[z] = 1; s.push(z); } } if (g > 12) t++; } return t;
}
const MIS = /NaN|undefined|Infinity|null|\[object|\+ −|− −|<b>/;
const eigen = { nietVlak: 1, familie: 1, bruggen: 1, handels: 1 };
function keurVraag(q, naam) {
  const st = q.steps, laatste = st.at(-1), antw = s => s.type === 'keuze' ? s.opts.find(o => o.ok).t : s.velden[0].check ? s.velden[0].toon : s.velden[0].a;
  assert.ok(st.length >= 1 && st.length <= 4 && !laatste.tussen, naam); NAKIJK[q.chk.soort](q.chk, antw(laatste), laatste, q); if (q.chk.G && !eigen[q.chk.soort]) netjes(q.chk.G, naam);
  const tekst = [q.tag, q.ask, q.big, ...q.cap, q.res, ...(q.tabel ? q.tabel.rijen.flat() : [])];
  st.forEach((s, i) => {
    assert.ok(s.t && s.hint && s.uit, `${naam}: stap ${i + 1} is compleet`); tekst.push(s.t, s.hint, s.uit, s.tip || '');
    if (s.type === 'keuze') { assert.equal(s.opts.filter(o => o.ok).length, 1, naam); assert.equal(new Set(s.opts.map(o => o.t)).size, s.opts.length, naam); assert.ok(s.opts.length >= 2, naam); s.opts.forEach(o => { tekst.push(o.t); if (!o.ok) { assert.ok(o.f, `${naam}: feedback bij ${o.t}`); tekst.push(o.f); } }); }
    else {
      assert.ok(s.tip, naam); for (const v of s.velden) if (v.check) { assert.ok(v.check(v.toon), `${naam}: eigen antwoord`); for (const f of ['', '?', 'Z', 'A', '12']) assert.ok(!v.check(f), `${naam}: ${f}`); v.check(v.toon); } else assert.ok(Number.isInteger(v.a), `${naam}: ${v.l} = ${v.a}`);
      for (const [w, t] of s.diag || []) { assert.notEqual(w, s.velden[0].a, `${naam}: melding bij het goede antwoord`); tekst.push(t); }
      if (s.diagFn) for (const t of s.velden[0].check ? ['A', 'AB', 'BA', 'ABA', 'AC BC', 'A1', 'A1 B1', 'XY', 'ABCDEFG', '3'] : ['0', '1', '2', '5']) tekst.push(s.diagFn(s.velden.map(() => +t), s.velden.map(() => t)) || '');
      if (s.tik) tikken(s, naam);
    }
  });
  tekst.forEach(t => { if (MIS.test(t)) assert.fail(`${naam}: ${t}`); });
  for (let f = 0; f <= st.length; f++) { const b = q.scene(f); if (/NaN|undefined|Infinity|null/.test(b.svg + b.alt)) assert.fail(`${naam}: beeld ${f}`); assert.ok(b.alt); }
}
/* Het voorbeeldantwoord alleen door te tikken: elke knoop of tak is er, en de tekst die ontstaat wordt goedgekeurd. */
function tikken(s, naam) {
  const v = s.velden[0], b = s.tik.beeld(''), er = new Set([...b.svg.matchAll(/data-tik="([^"]+)"/g)].map(m => m[1])); assert.ok(b.groep, naam); let t = '';
  const op = /kleur/.test(v.l) ? [...v.toon.matchAll(/([A-Z])(\d)/g)].flatMap(m => Array(+m[2]).fill(m[1])) : /^tak/.test(v.l) ? v.toon.split(' ') : [...v.toon];
  for (const k of op) { assert.ok(er.has(k), `${naam}: ${k} is niet aan te tikken`); const r = s.tik.op(t, k); assert.ok(!r.m, `${naam}: ${r.m}`); t = r.t; } assert.ok(v.check(t), `${naam}: getikt ${t}`); assert.ok(!/NaN|undefined/.test(s.tik.beeld(t).svg)); v.check(v.toon);
  for (const m of b.svg.matchAll(/class="gn-raak"[^>]* r="([\d.]+)"/g)) assert.ok(+m[1] * 2 * 300 / 480 >= 44, 'raakvlak op een telefoon');
}
test('elke vraagsoort: 120 vragen (per onderdeel minstens 360) nagerekend, nette tekening, geen kapotte tekst of beeld', () => { for (const [naam, f] of Object.entries(M.VRAGEN)) for (let i = 0; i < 120; i++) keurVraag(f(), naam); });
test('elk onderdeel: 300 vragen, en in een ronde van 6 komen minstens drie soorten aan bod', () => {
  assert.equal(M.LEVELS.length, 8); assert.equal(M.LEVELS.at(-1).title, 'Alles door elkaar');
  for (const l of M.LEVELS) { const s = []; for (let i = 0; i < 300; i++) { const q = l.maak(); if (i % 6 === 0) keurVraag(q, l.title); s.push(q.chk.soort); } assert.ok(new Set(s.slice(0, 6)).size >= 3, l.title); }
});
test('een beeld verklapt het antwoord niet voordat de stap klaar is', () => {
  const G1 = '#1d4fd8" stroke-width="8"'; // dikke blauwe tak
  for (let i = 0; i < 60; i++) for (const n of ['vBuren', 'vEulerLoop', 'vHamLoop', 'vHamKan', 'vKortste', 'vMinBoom', 'vIsBoom', 'vBoomTel', 'vTweeKleur', 'vKleur', 'vGebieden', 'vRooster', 'vFamilie']) {
    const q = M.VRAGEN[n](), b = q.scene(0); assert.ok(!b.svg.includes(G1), n); assert.ok(!/#e39bc4|#f4b03c/.test(b.svg), `${n}: gekleurde knoop`); assert.ok(!/Gelopen/.test(b.alt)); }
  for (let i = 0; i < 60; i++) { const q = M.VRAGEN.vKortste(); assert.ok(!/Gelopen/.test(q.scene(1).alt)); const g = M.VRAGEN.vRooster(); assert.ok(!g.scene(0).alt.includes('Takken'), 'de graaf komt pas na het tellen'); const t = M.VRAGEN.vTakkenUitGraden(); assert.ok(!t.scene(1).alt.includes('Takken')); }
});
test('Uitleg: elk voorbeeld nagerekend en teruggevonden in de tekst', () => {
  const u = M.UX, alle = M.WALKS.flatMap(w => w.s), p = id => alle.find(s => s.id === id).p.replace(/<[^>]+>/g, '');
  assert.deepEqual(graden(u.intro).sort((a, b) => b - a), [3, 3, 3, 1, 1, 1]); assert.equal(u.intro.e.length, 6); assert.equal(stukken(6, u.los.e), 2); assert.equal(stukken(6, [...u.los.e, [1, 3]]), 1);
  assert.deepEqual(graden(u.brug), [5, 3, 3, 3]); assert.equal(u.brug.e.length, 7); assert.equal(euler(u.brug), 2); assert.equal(euler(u.huis), 1); assert.equal(euler(u.strik), 0); assert.ok(loopt(u.strik, cijfer('CABCDEC')));
  assert.ok(!hamKring(u.strik)); assert.ok(hamKring(u.ring)); assert.ok(loopt(u.ring, cijfer('ABCFEDA'))); assert.deepEqual(['ABCDA', 'ABDCA', 'ACBDA'].map(r => lengte(u.reis, cijfer(r))), [27, 21, 24]); assert.equal([9, 8, 7, 6, 5, 4, 3].reduce((a, b) => a * b), 181440);
  assert.deepEqual(floyd(u.weg)[0], [0, 5, 3, 11, 15]); assert.equal(lengte(u.weg, cijfer('ACBDE')), 15); assert.equal(lengte(u.weg, cijfer('ACDE')), 15);
  assert.equal(goedkoopste(u.kabel), 22); assert.equal(['AB', 'BE', 'AF', 'DE', 'CD'].reduce((s, t) => s + u.kabel.w[heeft(u.kabel, ...cijfer(t))], 0), 22);
  assert.equal(vullen(u.vlak), 4); assert.equal(5 - 7 + 4, 2); assert.equal(kleuren(u.rooster), 3); assert.ok(u.rooster.e.every(([a, b]) => [1, 2, 3, 1, 3][a] !== [1, 2, 3, 1, 3][b]));
  assert.equal(u.gericht.e.filter(t => t[0] === 0).length, 2); assert.equal(u.gericht.e.filter(t => t[1] === 0).length, 1);
  for (const [id, t] of [['gn-graad', '3, 3, 3, 1, 1 en 1'], ['gn-reiziger', '= 21'], ['gn-kruskal', 'Samen 22'], ['gn-aflezen', '= 15'], ['gn-volledig', '15 takken'], ['gn-hamilton', 'ABCFEDA'], ['gn-kaart', 'publiek domein']]) assert.ok(p(id).includes(t), id);
  for (const k of ['intro', 'los', 'strik', 'weg', 'kabel', 'vlak', 'rooster']) netjes(u[k], k);
  for (const s of alle) { const b = s.sc(); assert.ok(!/NaN|undefined|Infinity|null/.test(b.svg + b.alt), s.id); assert.ok(b.alt); }
});
test('Hulp: elk voorbeeld nagerekend', () => {
  const x = M.X; assert.deepEqual(graden(x.uiteinden), [3, 2, 3, 2]); assert.equal(x.binnen.n * (x.binnen.n - 1) / 2, x.binnen.samen); const L = { p: x.lussen.p, e: [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]] }; assert.ok(loopt(L, x.lussen.een) && loopt(L, x.lussen.twee));
  assert.ok(x.omweg.via.reduce((a, b) => a + b) < x.omweg.recht); const w = { p: x.water.p, e: x.water.e, w: x.water.e.map(t => t[2]) }; assert.deepEqual(floyd({ ...w, e: w.e.map(t => t.slice(0, 2)) })[0], x.water.d);
  const k = { p: x.kabels.p, e: x.kabels.e.map(t => t.slice(0, 2)), w: x.kabels.e.map(t => t[2]) }; assert.equal(goedkoopste(k), 15); for (const [v, e, f] of x.weiland.stand) assert.equal(v - e + f, 2);
  assert.equal(kleuren({ p: Array(4).fill(0), e: x.landen.e }), 3); assert.ok(x.landen.e.every(([a, b]) => x.landen.k[a] !== x.landen.k[b])); assert.equal(100 * 99 / 2, 4950);
  let f = 1; for (let i = 2; i < 20; i++) f *= i; assert.ok(Math.abs(f / 2 / 6e16 - 1) < .02); assert.ok(f / 2 / 1e9 / 31557600 < 2 && f / 2 / 1e9 / 31557600 > 1.8);
});
test('elke uitlegstap heeft hulp of een reden; elke animatie wordt gebruikt en is in orde; elke link bestaat', () => {
  const ids = M.WALKS.flatMap(w => w.s.map(s => s.id)), eigenA = Object.keys(A).filter(k => k.startsWith('gn-')), tekst = JSON.stringify(M.HULP);
  assert.equal(new Set(ids).size, ids.length); assert.deepEqual(Object.keys(M.HULP).filter(k => k !== 'vervolg').sort(), ids.slice().sort());
  for (const id of ids) { const h = M.HULP[id]; assert.ok(h.snap || h.meer || h.geen, id); assert.ok(!(h.geen && (h.snap || h.meer)), id); }
  assert.ok(eigenA.length >= 8); const zinnen = [];
  for (const k of eigenA) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); zinnen.push(...T); try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { e.message = k + ': ' + e.message; throw e; } assert.equal(tekst.split(`data-uh-anim=\\"${k}\\"`).length, 2, `${k} staat in één hulptekst`); }
  assert.equal(new Set(zinnen).size, zinnen.length); for (const [, k] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], k);
  const links = [...ids.flatMap(i => M.HULP[i].voorkennis || []), ...M.HULP.vervolg]; for (const l of links) { assert.ok(l.waarom); if (l.stap) assert.ok(ids.includes(l.stap), l.stap); else assert.ok(existsSync(new URL('../../site/wiskunde/' + l.naar, import.meta.url)), l.naar); }
});
test('Vrij proberen: voorbeelden, algoritmes en kapotte opslag', () => {
  for (const o of ['x', 5, [], {}, { p: [[1, 2]], e: [[0, 3]], w: [1] }, { p: [[1, 2], [3, 'a']], e: [], w: [] }, { p: [], e: [], w: [] }, { p: [[0, 0], [9, 9]], e: [[0, 0]], w: [2] }, { p: [[0, 0], [9, 9]], e: [[0, 1], [1, 0], [0, 1], [0, 1]], w: [2, 2, 2, 2] }]) assert.equal(laad(o).V.naam, 'huis');
  const ok = laad({ naam: 'weg?', p: [[-50, 900], [100, 100]], e: [[0, 1]], w: [20], mode: 'q', toon: 7, van: 9, naar: 1 }).V; assert.deepEqual([ok.p[0], ok.mode, ok.toon, ok.van, ok.naar], [[28, 412], 'loop', 'graden', 0, 1]);
  const graaf = [...Object.values(M.VOORBEELD).map(v => M.metW(v[1])), { p: [[100, 100]], e: [], w: [] }, { p: [[100, 100], [300, 300], [50, 400]], e: [[0, 1]], w: [4] }, M.metW({ p: M.VOORBEELD.kubus[1].p.concat([[240, 30], [240, 220]]), e: Array.from({ length: 10 }, (_, i) => Array.from({ length: i }, (_, j) => [j, i])).flat() })];
  for (const G of graaf) for (const toon of ['graden', 'route', 'kruskal', 'prim', 'kleur']) for (const van of [0, G.p.length - 1]) { M.zetV({ ...G, naam: '', mode: 'loop', toon, van, naar: 0 }); const S = M.vrijStappen(); assert.ok(S.length); for (const [o, k, z] of S) assert.ok(!/NaN|undefined|Infinity|null/.test(k + z + (o.kleur || o.route || o.leeg ? '' : M.graafBeeld(G, o).svg)), k + z);
    if (toon === 'route' && stukken(G.p.length, G.e) === 1) assert.equal(S.at(-1)[1], `Kortste route: ${floyd(G)[van][0]}`); if (toon === 'kruskal' && G.p.length < 8 && G.e.length > 3) assert.equal(S.at(-1)[1], `Totaal: ${goedkoopste(G)}`); if (toon === 'kleur' && G.p.length < 8) assert.ok(S.at(-1)[1].startsWith(String(kleuren(G)))); }
  assert.equal(M.kruisingen(M.VOORBEELD.brug[1]), 0); assert.ok(M.kruisingen(M.VOORBEELD.warboel[1]) > 0); assert.equal(M.kruisingen(M.VOORBEELD.weg[1]), 0); assert.equal(M.kruisingen(M.VOORBEELD.kubus[1]), 0); assert.ok(M.kruisingen(M.VOORBEELD.k5[1]) >= 1); netjes(M.VOORBEELD.weg[1], 'wegennet');
});
test('het gebouwde bestand laadt de tekenhulp en de kaart staat erbij', () => { assert.ok(lees('site/wiskunde/grafen-netwerken.html').includes('src="uitlegbeeld.js"')); assert.ok(existsSync(new URL('../../site/wiskunde/grafen-netwerken-beeld/koningsbergen-1652.jpg', import.meta.url))); });
