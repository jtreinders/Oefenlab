import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const context = { window: {} };
runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), context);
const { fig } = context.window.VP;
const beeld = () => fig.verzorging({ thema: 'teelbal' }).svg;

test('een balzak omsluit twee teelballen, met herkenbare hand en één gerichte beweging', () => {
  const svg = beeld();
  for (const id of ['balzak', 'teelbal-links', 'teelbal-rechts', 'bijbal-links', 'bijbal-rechts', 'zaadleiders', 'hand', 'rol']) {
    assert.equal((svg.match(new RegExp('class="vp-vl-' + id + '"', 'g')) || []).length, 1, id);
  }
  assert.match(svg, /één teelbal tegelijk/);
  assert.match(svg, /wijs- en middelvinger/);
  assert.match(svg, /huisarts/);
});

test('SVG-verlopen krijgen unieke ids bij weergave in beide werkvormen', () => {
  const a = beeld(), b = beeld();
  const ids = s => [...s.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids(a).length, 3);
  assert.equal(ids(a).filter(id => ids(b).includes(id)).length, 0);
  assert.ok(ids(a).every(id => a.includes('url(#' + id + ')')));
});

test('wijs- en middelvinger hebben elk twee buiggewrichten tussen drie kootjes', () => {
  const svg = beeld();
  for (const deel of ['wijsvinger', 'middelvinger']) {
    const d = svg.match(new RegExp('class="vp-vl-' + deel + '-gewrichten" d="([^"]+)"'))[1];
    assert.equal((d.match(/M/g) || []).length, 2, deel);
  }
});
