import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kandidaten } from '../index.mjs';
import { beoordeel } from '../../bouwronde4s-a/opgave.mjs';
import { orakel } from './orakel.mjs';

const seeds = [0, 1, 42, 0xffffffff, ...Array.from({length: 25}, (_, i) => Math.imul(i + 1, 2654435761) >>> 0)];
for (const maker of kandidaten) for (const variant of maker.vormen) for (let tier = 1; tier <= 5; tier++) {
  test(`${maker.id} · ${variant} · tier ${tier}`, () => {
    for (const seed of seeds) {
      const model = maker.generate(tier, variant, seed);
      assert.deepEqual(model, maker.generate(tier, variant, seed));
      assert.equal(new Set(model.hints).size, 3);
      const vraag = JSON.parse(JSON.stringify(model.vraag));
      const juist = orakel(vraag);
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
  });
}

test('een bezet punt achter het eerste blokje blijft meetellen op de kijklijn', () => {
  const model = kandidaten[1].make(3, 'kijklijn', (_, b) => b);
  const juist = orakel(model.vraag);
  assert.equal(juist.verborgen, 2);
  assert.equal(beoordeel(model, {...juist, verborgen: 0}).correct, false);
});

test('een som van twee dobbelstenen is niet uniform verdeeld', () => {
  const model = kandidaten[3].make(4, 'dobbelsteen', a => a);
  assert.equal(model.vraag.visual.uitkomsten.length, 36);
  const juist = orakel(model.vraag);
  assert.equal(juist.gunstig, 5);
  assert.equal(beoordeel(model, {...juist, totaal: 11, kans: '1/11'}).correct, false);
});
