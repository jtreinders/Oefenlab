/* De vinger op de rij (Amfolyten, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from '../amfolyten/vinger.mjs';
import { keur, tel } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(V, { rol: 'zuur' }); keur(V, { rol: 'base' }); });
test('Kz gebruikt de stap erna, Kb de stap ervoor', () => {
  const z = V.reken({ rol: 'zuur' }), b = V.reken({ rol: 'base' });
  assert.deepEqual([z.p, z.naar, V.wet(z.waarde)], [9, 'X²⁻', '1,0 × 10⁻⁹']); assert.deepEqual([b.p, b.naar, V.wet(b.waarde)], [4, 'H₂X', '1,0 × 10⁻¹⁰']);
  assert.ok(V.beeld(1, { rol: 'zuur' }).svg.includes('data-pkz="1" data-aan')); assert.ok(V.beeld(1, { rol: 'base' }).svg.includes('data-pkz="0" data-aan'));
});
test('de uitkomst komt pas aan het eind', () => { for (const rol of ['zuur', 'base']) { assert.equal(tel(V.beeld(2 / 3, { rol }).svg, 'data-uitkomst'), 0); assert.equal(tel(V.beeld(1, { rol }).svg, 'data-uitkomst'), 1); } });
