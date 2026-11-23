import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kandidaten } from '../index.mjs';
import { beoordeel } from '../../bouwronde4s-a/opgave.mjs';
import { oplossingen } from './orakel.mjs';

const seeds = [0, 1, 42, 0xffffffff, ...Array.from({length: 25}, (_, i) => Math.imul(i + 1, 2654435761) >>> 0)];
for (const maker of kandidaten) for (const variant of maker.vormen) for (let tier = 1; tier <= 5; tier++) {
  test(`${maker.id} · ${variant} · tier ${tier}`, () => {
    for (const seed of seeds) {
      const model = maker.generate(tier, variant, seed);
      assert.deepEqual(model, maker.generate(tier, variant, seed));
      assert.equal(new Set(model.hints).size, 3);
      const vraag = JSON.parse(JSON.stringify(model.vraag));
      const alternatieven = oplossingen(vraag);
      for (const juist of alternatieven) {
        assert.equal(beoordeel(model, juist).correct, true, JSON.stringify({ seed, vraag, juist }));
        assert.equal(beoordeel(model, {...juist, extra: true}).correct, false);
        for (const { id } of vraag.velden) {
          const zonder = {...juist};
          delete zonder[id];
          assert.equal(beoordeel(model, zonder).correct, false);
          assert.ok(beoordeel(model, zonder).feedback[id]);
          assert.equal(beoordeel(model, {...juist, [id]: '???'}).correct, false);
        }
      }
    }
  });
}
