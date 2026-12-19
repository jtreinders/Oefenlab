// Snelle modeltests voor de rekenkern zetelverdeling.  node --test bronnen/zetels-verdelen/tests/zetels.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { verdeel, kiesdeler, gekozenMetVoorkeur, heeftMeerderheid, halfrond } from '../../../site/maatschappijleer/zetels-verdelen/zetels.js';

// Voorbeeld uit de Uitleg, met de hand nagerekend (kiesdeler 50.000).
const UITLEG = [2180000, 1640000, 1375000, 980000, 640000, 546000, 95000, 44000];

test('voorbeeld uit de Uitleg klopt met de handberekening', () => {
  const u = verdeel(UITLEG);
  assert.equal(u.totaal, 7500000);
  assert.equal(u.kiesdeler, 50000);
  assert.deepEqual(u.volle, [43, 32, 27, 19, 12, 10, 1, 0]);
  assert.equal(u.restzetels, 6);
  assert.deepEqual(u.stappen.map(s => s.partij), [1, 5, 0, 4, 2, 3]);
  assert.deepEqual(u.zetels, [44, 33, 28, 20, 13, 11, 1, 0]);
  assert.ok(u.stappen.every(s => !s.gelijkspel));
});

// Onafhankelijke controle: grootste gemiddelden = D'Hondt over alle zetels, alleen voor partijen boven de kiesdeler.
function dhondt(stemmen, n) {
  const T = stemmen.reduce((a, b) => a + b, 0);
  const ok = stemmen.map(v => v * n >= T), z = stemmen.map(() => 0);
  for (let k = 0; k < n; k++) {
    let b = -1;
    stemmen.forEach((v, i) => { if (ok[i] && (b < 0 || v / (z[i] + 1) > stemmen[b] / (z[b] + 1))) b = i; });
    z[b]++;
  }
  return z;
}
function rnd(seed) { return () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648; }

test('gelijk aan D\'Hondt en altijd precies 150 zetels (2000 willekeurige uitslagen)', () => {
  const r = rnd(7);
  for (let t = 0; t < 2000; t++) {
    const n = 3 + Math.floor(r() * 14);
    const stemmen = Array.from({ length: n }, () => Math.floor(r() ** 2 * 2500000) + 1000);
    const u = verdeel(stemmen);
    if (u.stappen.some(s => s.gelijkspel)) continue;
    assert.equal(u.zetels.reduce((a, b) => a + b, 0), 150);
    assert.deepEqual(u.zetels, dhondt(stemmen, 150));
    u.gehaald.forEach((g, i) => { if (!g) assert.equal(u.zetels[i], 0); });
    u.zetels.forEach((z, i) => assert.ok(z >= u.volle[i] && z <= u.volle[i] + u.restzetels));
  }
});

test('net onder de kiesdeler: geen zetel, ook geen restzetel', () => {
  const u = verdeel([7425001, 49999, 25000]);   // totaal 7.500.000, kiesdeler 50.000
  assert.equal(u.zetels[1], 0);
  assert.equal(u.zetels[2], 0);
  assert.equal(u.zetels[0], 150);
});

test('kiesdeler met decimalen, voorkeur en meerderheid', () => {
  assert.equal(kiesdeler(10000001).toFixed(2), '66666.67');
  assert.equal(gekozenMetVoorkeur(12499, 50000), false);
  assert.equal(gekozenMetVoorkeur(12500, 50000.1), false);
  assert.equal(gekozenMetVoorkeur(12501, 50000), true);
  assert.equal(gekozenMetVoorkeur(12500, 50000), true);
  assert.equal(heeftMeerderheid(76), true);
  assert.equal(heeftMeerderheid(75), false);
});

test('halfrond heeft 150 stoelen zonder overlap', () => {
  const s = halfrond(150, 400);
  assert.equal(s.length, 150);
  let min = Infinity;
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) min = Math.min(min, Math.hypot(s[i].x - s[j].x, s[i].y - s[j].y));
  assert.ok(min > 12, 'stoelen staan te dicht op elkaar: ' + min.toFixed(1));
});
