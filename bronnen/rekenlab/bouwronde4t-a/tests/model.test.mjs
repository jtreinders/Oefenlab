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

test('nul is een zelfstandig antwoord en verschilt van lege invoer', () => {
  for (const variant of kandidaten[0].vormen) {
    const leeg = kandidaten[0].make(1, variant, a => a);
    assert.equal(beoordeel(leeg, {aantal: 0}).correct, true);
    assert.equal(beoordeel(leeg, {aantal: ''}).correct, false);
  }
});

test('bij een niet-eenheidsbreuk verschilt één deel van de gevraagde hoeveelheid', () => {
  const opgave = kandidaten[3].make(5, 'losse-voorwerpen', a => a);
  const juist = orakel(opgave.vraag);
  assert.equal(beoordeel(opgave, juist).correct, true);
  assert.equal(beoordeel(opgave, {...juist, deel: juist.eendeel}).components.deel, false);
});
