// Elektronen in Schakelingen bouwen en Practicum: binnen één schakeling is de snelheid evenredig met de stroom.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const naam of ['schakelingenlab', 'practicum']) {
  const html = readFileSync(new URL(`../../site/natuurkunde/schakelingenlab/${naam}.html`, import.meta.url), 'utf8');
  const bron = html.match(/function stepFlow\(dt\) \{[\s\S]*?\n\}\n/)[0];
  const stap = stromen => {
    const Circuit = { elements: stromen.map(I => ({ ph: [0], paths: () => [{ I }] })) };
    new Function('Circuit', 'SPACING', `${bron}; stepFlow(0.001);`)(Circuit, 18);
    return Circuit.elements.map(e => e.ph[0]);
  };
  test(`${naam}: halve stroom in een tak is halve snelheid`, () => {
    const [hoofd, tak, derde] = stap([0.96, 0.48, 0.32]);
    assert.ok(Math.abs(hoofd / tak - 2) < 1e-9 && Math.abs(hoofd / derde - 3) < 1e-9);
  });
  test(`${naam}: meer stroom geeft in dezelfde schakeling meer snelheid, zonder stroom staat alles stil`, () => {
    assert.ok(stap([0.2])[0] < stap([0.4])[0] && stap([0.4])[0] < stap([4])[0]);
    assert.deepEqual(stap([0, 0]), [0, 0]);
  });
}
