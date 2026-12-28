import test from 'node:test';
import assert from 'node:assert/strict';
import {afstand, naarMeter, rechte, FILMS} from '../../site/natuurkunde/videometen/model.js';
const bijna = (a, b, d = 1e-6) => assert.ok(Math.abs(a - b) < d, `${a} ≠ ${b}`);
const meet = F => naarMeter(Array.from({length: F.n}, (_, i) => { const p = F.plaats(i / F.fps); return {i, x: p.x * F.pxm, y: 340 - p.y * F.pxm}; }), F.pxm, F.fps);
test('meten in de voorbeeldfilms geeft de ingestelde waarden terug', () => {
  const w = meet(FILMS.worp).slice(1, -1), c = meet(FILMS.kar).slice(1, -1);
  bijna(rechte(w.map(q => [q.t, q.vx])).a, 0); bijna(w[3].vx, 2.4); bijna(rechte(w.map(q => [q.t, q.vy])).a, -9.81); bijna(rechte(c.map(q => [q.t, q.vx])).a, 1.2);
});
test('de voorbeelden blijven in beeld (640 bij 360)', () => { for (const F of Object.values(FILMS)) for (let i = 0; i < F.n; i++) { const p = F.plaats(i / F.fps); assert.ok(p.x * F.pxm < 630 && p.y * F.pxm > 5 && p.y * F.pxm < 335, `${F.naam} ${i}`); } });
test('punten mogen in elke volgorde en overgeslagen beeldjes tellen mee', () => {
  const M = naarMeter([{i: 4, x: 40, y: 0}, {i: 0, x: 0, y: 0}, {i: 2, x: 10, y: 0}], 10, 2); assert.deepEqual(M.map(q => q.t), [0, 1, 2]); bijna(M[1].vx, 2); assert.equal(M[0].vx, undefined);
  assert.equal(naarMeter([], 10, 25).length, 0); assert.equal(naarMeter([{i: 0, x: 1, y: 1}], 0, 25).length, 0); bijna(afstand({x: 0, y: 0}, {x: 3, y: 4}), 5); assert.equal(rechte([[1, 1], [1, 2]]), null);
});
