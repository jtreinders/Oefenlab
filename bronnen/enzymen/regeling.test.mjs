// Allosterie en eindproductremming. Draaien: node --test bronnen/enzymen/regeling.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lees = f => import('data:text/javascript;base64,' + Buffer.from(readFileSync(new URL('../../site/scheikunde/enzymen/' + f, import.meta.url), 'utf8')).toString('base64'));
const G = await lees('regeling.js'), K = await lees('enzymkern.js');

test('schakelaar: niets verspringt binnen een ronde en het beeld is altijd te tekenen', () => {
  for (const m of Object.keys(G.MODI)) { assert.equal(G.MODI[m].fasen.length, 4); let v = null; for (let t = 0; t < 4; t += .005) { const q = G.toestand(m, t), s = G.schakelSVG(m, t).s; assert.ok(!/NaN|undefined/.test(s)); if (v && v.fase === q.fase) for (const k of ['s', 'r']) assert.ok(Math.hypot(q[k][0] - v[k][0], q[k][1] - v[k][1]) < 14, `${m} ${k} ${t}`); if (v) assert.ok(Math.abs(q.open - v.open) < .1, `${m} open ${t}`); v = q; } }
  assert.equal(G.toestand('remmer', 2.9).open, 0); assert.equal(G.toestand('activator', .5).open, 0); assert.equal(G.toestand('activator', 3.4).open, 1); assert.equal(G.toestand('competitief', 1.5).open, 1);
});
test('keten: met terugkoppeling blijft P begrensd, zonder niet', () => {
  const met = G.ketenLoop({ rem: true, verbruik: 1 }, 120).P, zonder = G.ketenLoop({ rem: false, verbruik: 1 }, 120).P, veel = G.ketenLoop({ rem: true, verbruik: 3 }, 120).P;
  assert.ok(met > 10 && met < 18, met); assert.ok(zonder > 200); assert.ok(veel < met); assert.ok(G.vrijDeel(20) < G.vrijDeel(5)); assert.equal(G.vrijDeel(20, false), 1);
});
test('keten: na extra P herstelt de hoeveelheid zich', () => { const o = { rem: true, verbruik: 1 }, k = G.ketenLoop(o, 120), a = k.P; k.P += 10; G.ketenLoop(o, 120, k); assert.ok(Math.abs(k.P - a) < .5); });
test('keten: een kapot enzym laat zijn substraat ophopen', () => { const a = G.ketenLoop({ rem: true, verbruik: 1, e2: false }, 60), b = G.ketenLoop({ rem: true, verbruik: 1, e3: false }, 60); assert.ok(a.A > 100 && a.B < 1 && a.P < 1); assert.ok(b.B > 100 && b.A < 20 && b.P < 1); assert.ok(!/NaN|undefined/.test(G.ketenSVG(a, { rem: true, verbruik: 1, e2: false }))); });
test('nieuwe vragen komen voor en verwijzen naar een bestaand beeld', () => { const r = K.maakToeval(5), z = new Set(); for (let i = 0; i < 300; i++) { const v = K.maakVraag(6, r); z.add(v.tag); if (v.beeld.soort === 'schakelaar') assert.ok(G.MODI[v.beeld.modus]); } assert.deepEqual([...z].sort(), ['allosterie', 'cofactor', 'keten', 'penicilline', 'remmer']); assert.ok(K.EXAMENS.some(e => e.id === 'isoleucine')); });
test('cofactor: zonder metaalion geen product; penicilline blijft in het actieve centrum', () => { for (let t = 0; t < 3; t += .05) assert.equal(G.toestand('cofactor', t).p, 0, `cofactor ${t}`); assert.equal(G.toestand('cofactor', 3.9).p, 1); assert.deepEqual(G.toestand('cofactor', 3.9).r, G.toestand('cofactor', 2.5).r); assert.equal(G.toestand('penicilline', .9).p, 1); for (let t = 1.1; t < 4; t += .05) assert.equal(G.toestand('penicilline', t).p, 0, `penicilline ${t}`); assert.deepEqual(G.toestand('penicilline', 3.9).r, G.toestand('penicilline', 2.5).r); });
