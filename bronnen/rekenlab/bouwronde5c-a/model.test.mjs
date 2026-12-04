import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

import { oplossing } from './orakel.mjs';

for (const kandidaat of kandidaten) test(kandidaat.id + ' levert controleerbare algebra en patronen', () => {
  assert.ok(uitleg[kandidaat.id].voorbeeld);
  for (let tier = 1; tier <= 5; tier++) for (const vorm of kandidaat.vormen) {
    const taken = new Set();
    for (let i = 1; i <= 30; i++) {
      const model = kandidaat.generate(tier, vorm, Math.imul(i, 2654435761) >>> 0);
      const oplossingModel = oplossing(model.vraag);
      const juist = typeof oplossingModel === 'object' ? oplossingModel : { waarde: oplossingModel };
      assert.deepEqual(model.oplossingen, [juist]);
      assert.ok(model.hints[0] && model.uitleg);
      assert.ok(beoordeel(model, juist).correct);
      const { id, options } = model.vraag.velden[0];
      const fout = options ? options.find(optie => optie !== juist[id]) : juist[id] + 1;
      const oordeel = beoordeel(model, { ...juist, [id]: fout });
      assert.equal(oordeel.correct, false);
      assert.ok(oordeel.feedback[id]);
      taken.add(JSON.stringify([model.vraag.prompt, model.vraag.visual]));
    }
    assert.ok(taken.size >= 4);
  }
});
