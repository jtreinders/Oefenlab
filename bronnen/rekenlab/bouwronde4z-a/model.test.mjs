import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

import { verwacht } from './orakel.mjs';

for (const kandidaat of kandidaten) test(kandidaat.id + ' heeft gevarieerde opgaven, juiste uitkomsten en feedback', () => {
  assert.ok(uitleg[kandidaat.id].voorbeeld);
  for (let tier = 1; tier <= 5; tier++) for (const vorm of kandidaat.vormen) {
    const taken = new Set();
    for (let i = 1; i <= 30; i++) {
      const model = kandidaat.generate(tier, vorm, Math.imul(i, 2654435761) >>> 0);
      taken.add(JSON.stringify([model.vraag.prompt, model.vraag.visual]));
      const waarde = verwacht(model);
      assert.deepEqual(model.oplossingen, [{ waarde }]);
      assert.ok(model.hints[0] && model.uitleg);
      assert.ok(beoordeel(model, { waarde }).correct);
      const fout = typeof waarde === 'number' ? waarde + 1 : model.vraag.velden[0].options.find(optie => optie !== waarde);
      const oordeel = beoordeel(model, { waarde: fout });
      assert.equal(oordeel.correct, false);
      assert.ok(oordeel.feedback.waarde);
    }
    assert.ok(taken.size >= 4, kandidaat.id + ' ' + vorm);
  }
});
