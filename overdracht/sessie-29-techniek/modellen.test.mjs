import assert from 'node:assert/strict';
import { modellen } from '../../site/techniek/bouwtechnieklab/proeven.js';
import { voegProevenToe } from '../../site/techniek/bouwtechnieklab/proeflessen.js';
import { balkModel } from '../../site/techniek/bouwtechnieklab/model.js';
const modules = {},
  vragen = {};
voegProevenToe(modules, vragen, {});
const meet = (id, p = {}) => Object.values(modellen[id]({ ...modules[id].start, ...p }).waarden);
const nabij = (a, b, tol = 1e-7) => assert.ok(Math.abs(a - b) < tol, a + ' ≠ ' + b);
for (const [id, m] of Object.entries(modules)) {
  assert.equal(vragen[id].length, 6);
  for (const v of vragen[id]) assert.equal(['0', '1'].filter(v.toets).length, 1);
  for (const [k, r] of Object.entries(m.velden)) {
    for (const x of [r.min, r.max]) {
      const proef = modellen[id]({ ...m.start, [k]: x });
      assert.ok(!/NaN|Infinity|undefined/.test(JSON.stringify(proef)));
      assert.ok(Object.values(proef.waarden).every(Number.isFinite));
    }
  }
}
for (const x of [0, 2, 3, 6]) {
  const [A, B] = meet('afdracht', { x });
  nabij(A + B, 60);
  nabij(B * 6, 60 * x);
}
nabij(meet('afdracht')[3], 8);
const balk = balkModel({ L: 6, P: 60, positie: 50, q: 0, steun: 'twee', b: 100, h: 200, materiaal: 'staal' });
nabij(balk.maxM, 90);
nabij(balk.dwars(3, true) - balk.dwars(3), 60);
nabij(Math.abs(balk.w[40]), (60000 * 6000 ** 3) / (48 * 210000 * balk.I), 0.02);
nabij(meet('as', { d: 20 })[1], (16 * 50000) / (Math.PI * 20 ** 3));
nabij(meet('as', { d: 20 })[0] / meet('as', { d: 40 })[0], 16);
const [, , breedte, piek] = meet('as');
nabij((Math.PI * breedte * piek * 20) / 4, 1000);
nabij(meet('gat', { t: 90 })[0], 120);
nabij(meet('gat')[2], -20);
nabij(meet('staaf', { P: 0 })[2], -48);
nabij(meet('staaf', { P: 0, slot: 0 })[1], 0.24);
const [u, w, s, r, e] = meet('staaf', { T: 0, A: 400 });
nabij(200 * s - 400 * r, 10000);
nabij(e * 1e-6 * 200000, s);
nabij(u, (500 * 10000) / (600 * 200000));
nabij(w, 0);
nabij(meet('kolom', { L: 2 })[0] / meet('kolom', { L: 4 })[0], 4);
const fn = meet('kolom')[1];
nabij(meet('kolom', { f: fn * Math.SQRT2 })[3], 1);
nabij(meet('kolom', { m: 100 })[1] * Math.SQRT2, fn);
nabij(meet('dijk', { P: 0, t: 32 })[2], 1);
nabij(meet('dijk')[3], 0.5);
assert.deepEqual(meet('montage').slice(0, 3), [10, 70, 45]);
