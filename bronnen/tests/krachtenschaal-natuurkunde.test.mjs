// Krachtenschaal (#1723): het lijntje staat voor 1, 2 of 5 × 10^n newton en is op elk scherm goed leesbaar (24-60 eenheden).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const lees = p => readFileSync(new URL('../../site/natuurkunde/' + p, import.meta.url), 'utf8');
const pak = (bron, naam) => { const i = bron.indexOf('function ' + naam + '('); let d = 0, j = bron.indexOf('{', i); for (;; j++) { if (bron[j] === '{') d++; if (bron[j] === '}' && !--d) break; } return bron.slice(i, j + 1); };
for (const p of ['kracht-en-beweging/app.js', 'drijvenlab/index.html', 'gravitatielab/index.html']) test(p + ': rond getal en leesbare lengte', () => {
  const f = new Function(pak(lees(p), 'schaalLijn') + ';return schaalLijn;')();
  for (let e = -6; e < 6; e += .013) {
    const px = 10 ** e, r = f(px), n = r.n ?? r.N;
    assert.ok(r.px >= 23.9 && r.px <= 60.001, `${px}: ${r.px}`);
    assert.ok(Math.abs(r.px - n * px) < 1e-6);
    assert.match(n.toExponential(), /^[125]e/);
  }
});
test('hefbomen: open opgave krijgt geen schaal, bekende krachten wel', () => {
  const b = lees('hefbomen-katrollen.html');
  assert.match(b, /masker=mode==='practice'&&!solved,sch=masker\?null/);
  const f = new Function('const SCHAALLIJN=40;' + pak(b, 'krachtSchaal') + ';return krachtSchaal;')();
  for (const F of [5, 25, 100, 105, 300, 1600]) { const s = f([F, F / 4], 100); assert.ok(F * s.px <= 100.001 && F * s.px >= 39.9); assert.equal(s.px * s.N, 40); }
  assert.equal(f([0], 100), null);
});
