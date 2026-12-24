// Het beeld volgt het model (audit animaties, #2152).
import test from 'node:test';
import assert from 'node:assert/strict';
import { duikPunt, duikAfstand } from '../../../site/aardrijkskunde/platentektonieklab/beeld.js';
import { modules } from '../../../site/aardrijkskunde/platentektonieklab/inhoud.js';

const teken = (id, time, extra = {}) => {
  const m = modules.find(x => x.id === id), p = { ...Object.fromEntries(m.fields.map(f => [f.id, f.value])), ...extra };
  return m.view(p, { time }, (x, d = 1) => Number(x).toFixed(d)).svg;
};

test('de duikende plaat heeft na de bocht precies de gekozen hoek', () => {
  for (const dip of [15, 38, 65]) {
    const [x0, y0] = duikPunt(120, dip), [x1, y1] = duikPunt(180, dip);
    assert.ok(Math.abs(Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI - dip) < 1e-9);
    assert.ok(Math.abs(duikPunt(duikAfstand(178, dip), dip)[1] - 178) < 1e-9);
  }
});
test('de vulkaan ontstaat pas als de plaat diep genoeg is', () => {
  assert.ok(teken('andes', 0).includes('nog geen magma') && teken('andes', 3).includes('nog geen magma'));
  assert.ok(teken('andes', 6).includes('vulkanische boog') && !teken('andes', 0).includes('vulkanische boog'));
});
test('San Andreas: de Pacifische plaat links gaat naar het noorden', () => {
  const svg = teken('san-andreas', 6), y = [...svg.matchAll(/M(?:35|308),([\d.]+) H/g)].map(m => Number(m[1]));
  assert.ok(y[0] < 202 && y[1] > 202);
  assert.ok(svg.includes('Pacifische plaat') && svg.includes('noord'));
});
test('golven van een aardbeving blijven onder het aardoppervlak', () => {
  assert.match(teken('aardbeving', 16), /clipPath id="grond"><rect x="14" y="102"[\s\S]*clip-path="url\(#grond\)"><circle/);
});
