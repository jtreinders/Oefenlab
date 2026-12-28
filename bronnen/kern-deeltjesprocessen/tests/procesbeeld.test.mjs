// Het bewegende beeld klopt met het model: aantallen, eindstand en een verboden proces dat niet doorgaat.
import test from 'node:test';
import assert from 'node:assert/strict';
import { kernOpbouw, procesStand, BOUW } from '../../../site/natuurkunde/kern-deeltjesprocessen/procesbeeld.js';
import * as M from '../../../site/natuurkunde/kern-deeltjesprocessen/model.js';
test('kern: juiste aantallen, eerst los en daarna gebonden', () => {
  for (const k of ['H-2', 'He-4', 'Fe-56', 'U-235']) { const { Z, A } = M.bindingsenergie(k), a = kernOpbouw(Z, A, 0), z = kernOpbouw(Z, A, BOUW);
    assert.equal(z.n.length, A); assert.equal(z.n.filter(q => q.proton).length, Z);
    assert.equal(a.f, 0); assert.ok(a.n.every(q => Math.hypot(q.x, q.y) > 1.4)); assert.ok(Math.abs(z.f - 1) < 1e-9 && z.n.every(q => Math.hypot(q.x, q.y) <= 1)); }
});
test('proces: wat kan gaat door, wat niet kan stopt bij het knooppunt', () => {
  const m = id => M.deeltje(id).m;
  for (const p of M.PROCESSEN) { const ok = M.behoud(p.L, p.R, { kern: p.kern }).ok, s = procesStand(p.L, p.R, ok, 3.5, m); assert.deepEqual(s.deeltjes.map(q => q.id), ok ? p.R : p.L, p.id); assert.equal(s.stop, !ok); }
});
