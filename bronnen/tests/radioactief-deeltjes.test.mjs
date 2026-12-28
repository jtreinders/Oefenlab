// Radioactief verval: de bewegende deeltjes volgen de natuurkunde (issue #2147).
import test from 'node:test'; import assert from 'node:assert/strict';
const D = await import('../../site/natuurkunde/radioactief-verval/deeltjes.js'), P = await import('../../site/natuurkunde/radioactief-verval/platen.js');
test('per halveringsdikte komt de helft van de fotonen door', () => {
  for (const n of [0, 1, 2, 3]) { let door = 0; for (let i = 0; i < 4000; i++) if (D.diepte(i, .8) >= n * .8) door++; assert.ok(Math.abs(door / 4000 - .5 ** n) < .01, `${n}: ${door / 4000}`); }
});
test('fotonen verdwijnen alleen in het scherm en springen niet', () => {
  const o = { d: 2, dh: 1, sx: 220, px: 34 }; let vorig = null;
  for (let t = 5; t < 12; t += .05) { const nu = new Map(D.fotonen(t, o).map(p => [p.i, p]));
    for (const p of nu.values()) if (p.weg !== undefined) assert.ok(p.x >= 220 && p.x <= 288);
    if (vorig) for (const [i, p] of vorig) { const q = nu.get(i); if (q) assert.ok(q.x - p.x < 8 && q.y === p.y); else assert.ok(p.weg > .8 || p.x > 595, `${i} verdween bij ${p.x}`); }
    vorig = nu; }
});
test('alle platen met beweging tekenen op elk moment geldige getallen', () => {
  for (const [naam, o] of [['afscherming', { d: 10, dh: .2 }], ['afscherming', { d: 0, dh: 1 }], ['doordringend', {}], ['gmMeting', { buis: 'bron' }], ['gmMeting', { buis: 'leeg' }]]) {
    const l = P.leeft(naam, o); for (let t = 0; t < 22; t += .37) assert.doesNotMatch(l(t), /NaN|undefined|Infinity/); assert.match(P[naam](o), /<g data-leeft>/); }
  assert.equal(P.leeft('gmMeting', {}), null); assert.equal(P.leeft('dosis'), null);
});
