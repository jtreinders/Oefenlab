// Detailkaart: zonnecel, elektrolyser en brandstofcel (#2151).
import test from 'node:test';
import assert from 'node:assert/strict';
import { binnentekst, celronde } from '../../../site/techniek/duurzame-energielab/binnenin.js';

test('atomen en lading blijven gelijk in elke stap van de elektrolyse', () => {
  for (let f = 0; f < 1; f += 0.01) {
    const r = celronde(f);
    assert.equal(r.water * 2 + r.protonen + r.waterstof * 2, 4, 'waterstofatomen');
    assert.equal(r.water + r.zuurstof * 2, 2, 'zuurstofatomen');
    assert.equal(r.protonen - r.elektronen, 0, 'lading');
  }
});
test('de brandstofcel is dezelfde ronde, andersom', () => {
  assert.equal(celronde(0.1, 1).water, 2); assert.equal(celronde(0.1, -1).waterstof, 2); assert.equal(celronde(0.9, -1).water, 2);
});
test('elke stand heeft een eigen uitleg', () => {
  const z = [{ soort: 'zon', licht: 0 }, { soort: 'zon', licht: 1 }, { soort: 'pem', stand: 'uit' }, { soort: 'pem', stand: 'uit', tank: 1 }, { soort: 'pem', stand: 'splitsen' }, { soort: 'pem', stand: 'stroom', tank: 1 }].map(binnentekst);
  assert.equal(new Set(z).size, z.length);
});
