// Het bewegende beeld naast de grafiek volgt de meetpunten van het lab.
import test from 'node:test';
import assert from 'node:assert/strict';
import { stand, PER_PUNT, TRAAG } from '../../../site/natuurkunde/natuurwetten-modellen/verbandproef.js';
import { DATA, meetpunten } from '../../../site/natuurkunde/natuurwetten-modellen/model.js';
const bijna = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), `${m}: ${a} ≠ ${b}`);
for (const d of DATA) test(d.id, () => {
  const p = meetpunten(d);
  p.forEach(([x, y], i) => { const s = stand(d.id, p, (i + .3) * PER_PUNT); assert.deepEqual([s.i, s.x, s.y], [i, x, y]); });
  assert.equal(stand(d.id, p, p.length * PER_PUNT).i, 0);
  const [x, y] = p[1], op = u => stand(d.id, p, PER_PUNT + u);
  if (d.id === 'slinger') { bijna(op(0).hoek, op(y).hoek, 'na één periode'); bijna(op(y / 2).hoek, -op(0).hoek, 'halve periode'); }
  if (d.id === 'koord') { const s = op(.1); for (const n of [0, .5, 1, 1.5]) assert.ok(Math.abs(s.uitwijking(n * y)) < 1e-9); bijna(s.lengte, 1.5 * y, 'drie buiken'); }
  if (d.id === 'water') bijna(op(0).over(.56), .5, 'halveringsdikte');
  if (d.id === 'val') { bijna(op(x * TRAAG.val).hoogte, y, 'valt h in tijd t'); bijna(op(x * TRAAG.val / 2).hoogte, y / 4, 'halve tijd, kwart van de hoogte'); }
});
