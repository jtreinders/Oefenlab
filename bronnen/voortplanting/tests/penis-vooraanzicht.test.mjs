import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const context = { window: {} };
runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), context);
const { fig } = context.window.VP;
const beeld = () => fig.verzorging({ thema: 'penis' }).svg;

test('links bedekt de voorhuid de eikel, rechts zijn eikel en plasbuisopening zichtbaar', () => {
  const svg = beeld();
  const [, met, zonder] = svg.split(/<g class="vp-voor-(met|zonder)" transform/g).filter((_, i) => i % 2 === 0);
  assert.match(met, /class="vp-voor-voorhuid"/);
  assert.doesNotMatch(met, /class="vp-voor-eikel"/);
  assert.match(zonder, /class="vp-voor-eikel"/);
  assert.match(zonder, /class="vp-voor-plasopening"/);
  assert.doesNotMatch(zonder, /class="vp-voor-voorhuid"/);
  assert.match(svg, /lauw water, zonder zeep/);
  assert.match(svg, /smegma/);
});

test('SVG-verlopen van de twee vooraanzichten botsen niet tussen werkvormen', () => {
  const ids = s => [...s.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const a = beeld(), b = beeld();
  assert.equal(ids(a).length, 5);
  assert.equal(ids(a).filter(id => ids(b).includes(id)).length, 0);
  assert.ok(ids(a).every(id => a.includes('url(#' + id + ')')));
});
