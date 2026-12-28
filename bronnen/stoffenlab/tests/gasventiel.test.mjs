// Gascilinder: gas gaat door het ventiel naar binnen en naar buiten, en de drukmeter telt alleen wat er echt in zit.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const bron = fs.readFileSync(new URL('../src/viz.js', import.meta.url), 'utf8');
const klasse = bron.slice(bron.indexOf('class GasBox{'), bron.indexOf('/* ====', bron.indexOf('class GasBox{')));
const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : () => {}, set: (o, k, v) => (o[k] = v, true) });
function maak(reduced, o) {
  const canvas = { getContext: () => ctx, dataset: {}, getBoundingClientRect: () => ({ width: 500, height: 280 }), getAttribute: () => '', setAttribute() {}, hasAttribute: () => true, isConnected: true };
  const GasBox = new Function('window', 'document', 'cssv', 'ball', 'rnd', 'reduced', klasse + ';return GasBox;')({ OefenlabAnimatie: { frame() {} } }, {}, () => '', () => {}, (a, b) => a + Math.random() * (b - a), reduced);
  return new GasBox(canvas, o);
}
test('gas komt een voor een binnen bij het ventiel', () => {
  const g = maak(false, { V: 1, n: 30 }); assert.equal(g.parts.length, 30);
  g.set({ n: 50 }); assert.equal(g.parts.length, 30); g.draw(); assert.equal(g.parts.length, 31);
  const q = g.parts.at(-1), { x0, yB } = g.geom(); assert.ok(q.x - x0 < 15 && Math.abs(q.y - (yB - 24)) < 6); assert.equal(g.kant, 1);
  for (let i = 0; i < 60; i++) g.draw(); assert.equal(g.parts.length, 50);
});
test('gas gaat eruit en daarna sluit het ventiel', () => {
  const g = maak(false, { V: .8, n: 30 }); g.set({ n: 5 }); g.draw(); assert.equal(g.parts.length, 29); assert.equal(g.kant, -1);
  for (let i = 0; i < 80; i++) g.draw(); assert.equal(g.parts.length, 5); assert.equal(g.open, 0);
});
test('zonder beweging klopt het aantal meteen', () => { const g = maak(true, { n: 30 }); g.set({ n: 12 }); assert.equal(g.parts.length, 12); });
