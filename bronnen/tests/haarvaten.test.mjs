/* Haarvaten, lymfe en stolling: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/haarvaten/model.js';
import { LEVELS } from '../../site/biologie/haarvaten/vragen.js';
import { VATEN } from '../../site/biologie/haarvaten/processen.js';
import { VATEN as MEER } from '../../site/biologie/haarvaten/vaten.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('gezond: 20 L eruit, 18 L terug, 2 L lymfe', () => { const q = M.filter(); for (const [a, b] of [[q.uit, 20], [q.terug, 18], [q.lymfe, 2], [q.blijft, 0], [q.nfd1, 1.3], [q.nfd2, -1]]) assert.ok(Math.abs(a - b) < .02, `${a} ${b}`); });
test('elke oorzaak geeft oedeem en de balans klopt', () => { for (const [k, x] of Object.entries(M.OORZAAK)) { const q = M.filter(x.o); assert.ok(Math.abs(q.uit - q.terug - q.lymfe - q.blijft) < 1e-9, k); assert.ok(k === 'gewoon' ? q.blijft < .01 : q.blijft > 1 && q.blijft < 15, `${k} ${q.blijft}`); } for (let a = 4; a <= 5.4; a += .2) for (let b = 1.6; b <= 3.6; b += .2) for (let c = 2; c <= 4; c += .2) { const q = M.filter({ bd1: a, bd2: b, cod: c }); assert.ok([q.uit, q.terug, q.lymfe, q.blijft].every(v => Number.isFinite(v) && v >= -1e-9)); } });
test('takken: dezelfde stroom door een groter oppervlak', () => { for (const [n, a] of [[1, 1], [8, .5], [12, .1]]) { const q = M.tak(n, a); assert.ok(Math.abs(q.A * q.v - 1) < 1e-12); } });
test('stolling: iedere storing geeft meer bloedverlies', () => { const g = M.verlies('gewoon'); for (const w of Object.keys(M.PATIENT)) { if (w !== 'gewoon') assert.ok(M.verlies(w) > 1.5 * g, w); for (let t = 0; t <= 20; t += .5) { const q = M.wond(t, w); assert.ok([q.prop, q.fib, q.lek].every(v => v >= 0 && v <= 1)); } } assert.ok(M.wond(5, 'hemofilie').prop > .9 && M.wond(15, 'hemofilie').prop < .4 && M.wond(20, 'gewoon').lek < .05); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries({ ...VATEN, ...MEER })) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging({ ...VATEN, ...MEER }), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/haarvaten/beeld.js'), I = await import('../../site/biologie/haarvaten/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: { ...VATEN, ...MEER } }) > 60);
});
