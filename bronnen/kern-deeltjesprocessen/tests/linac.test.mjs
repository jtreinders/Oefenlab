// Lineaire versneller: gelijke tijd per buis, vloeiende snelheid door de spleet en nooit sneller dan het licht.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as M from '../../../site/natuurkunde/kern-deeltjesprocessen/model.js';

const html = readFileSync(new URL('../../../site/natuurkunde/kern-deeltjesprocessen/index.html', import.meta.url), 'utf8');
const bron = html.match(/function linacPlan[\s\S]*?(?=function tekenLinac)/)[0];
const { linacPlan, linacOp } = new Function('M', `${bron}; return { linacPlan, linacOp };`)(M);

for (const [id, U, n] of [['p', 1e5, 6], ['e-', 1.6e6, 14], ['p', 1e4, 2]]) {
  test(`${id}, ${U} V, ${n} spleten`, () => {
    const plan = linacPlan(M.GELADEN[id], U, n, 600), buizen = plan.delen.filter(d => d.soort === 'buis');
    assert.equal(buizen.length, n + 1);
    assert.ok(buizen.every((d, i) => d.duur === buizen[0].duur && (!i || d.L > buizen[i - 1].L)));
    let vorig = linacOp(plan, 0);
    for (let t = 0; t <= plan.duur; t += 0.005) {
      const nu = linacOp(plan, t);
      assert.ok(nu.x >= vorig.x - 1e-9 && nu.x - vorig.x <= 0.0051 * Math.max(nu.u, vorig.u) + 1e-6, 'geen sprong');
      assert.ok(nu.u >= vorig.u - 1e-9);
      vorig = nu;
    }
    assert.ok(Math.abs(linacOp(plan, plan.duur).x - 600) < 1e-6);
    assert.equal(linacOp(plan, plan.duur).spleten, n);
  });
}
test('een snel elektron krijgt buizen die nauwelijks langer worden', () => {
  assert.ok(linacPlan(M.GELADEN['e-'], 1.6e6, 14, 600).traag && !linacPlan(M.GELADEN.p, 1e5, 6, 600).traag);
});
