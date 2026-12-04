import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const lees = tekst => Number(tekst.replace(',', '.'));

test('rk.m.008: gevarieerde schalen en exacte aflezing', () => {
  const [kandidaat] = kandidaten;
  assert.ok(uitleg[kandidaat.id].voorbeeld);
  for (let tier = 1; tier <= 5; tier++) for (const vorm of kandidaat.vormen) {
    const taken = new Set();
    for (let i = 1; i <= 30; i++) {
      const model = kandidaat.generate(tier, vorm, Math.imul(i, 2654435761) >>> 0);
      const { schaal, verbergStart } = model.vraag.visual;
      const stap = verbergStart ? lees(schaal.stap) : (lees(schaal.end) - lees(schaal.start)) / schaal.count;
      const start = lees(schaal.end) - schaal.count * stap;
      assert.equal(Object.hasOwn(schaal,'start'), !verbergStart);
      assert.notEqual(schaal.mark, schaal.count / 2);
      assert.ok(stap > 0 && schaal.mark > 0 && schaal.mark < schaal.count);
      assert.equal(verbergStart, vorm === 'startwaarde');
      const berekend = vorm === 'schaalstap' ? stap : vorm === 'startwaarde' ? start : start + stap * schaal.mark;
      const waarde = Number(berekend.toFixed(3));
      assert.deepEqual(model.oplossingen, [{ waarde }]);
      assert.ok(model.hints[0] && model.uitleg);
      assert.ok(beoordeel(model, { waarde }).correct);
      const oordeel = beoordeel(model, { waarde: waarde + 1 });
      assert.equal(oordeel.correct, false);
      assert.ok(oordeel.feedback.waarde);
      taken.add(JSON.stringify([model.vraag.prompt,model.vraag.visual]));
    }
    assert.ok(taken.size >= 4);
  }
});
