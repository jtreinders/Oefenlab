import assert from 'node:assert/strict';
import { test } from 'node:test';
import { random } from '../../../site/wiskunde/rekenlab/random.mjs';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { round4tRows, round4tPolicies, makeRound4tQuestion } from './runtime.mjs';
import { oplossing } from './orakel.mjs';

for (const {id, variants} of round4tRows) {
  test(`4T ${id} · tien combinaties en alle bewijssignalen bereikbaar`, () => {
    const maak = (tier, variant, i) => makeRound4tQuestion(id, tier, variant, random(Math.imul(i, 2654435761) >>> 0));
    for (const variant of variants) for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < 16; i++) {
        const model = maak(tier, variant, i);
        const antwoord = oplossing({data: model.data});
        const bron = {...model, skillId: id, rules: {geometricTolerance: 0}};
        assert.equal(check(bron, antwoord).correct, true);
        for (const prop of Object.keys(antwoord)) {
          assert.equal(check(bron, {...antwoord, [prop]: 'onjuist'}).components[prop], false);
        }
      }
    }
    for (const [naam, regel] of Object.entries(round4tPolicies[id].signalPolicy.signals)) {
      const bewijs = new Set();
      for (let i = 0; i < 64; i++) {
        const {features} = maak(regel.tier, regel.variant, i);
        if (features.coverageSignals.includes(naam)) bewijs.add(features.contentKey);
      }
      assert.ok(bewijs.size >= 2, naam);
    }
  });
}
