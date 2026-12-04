import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

function verwacht({ vraag }) {
  const { id, variant, visual, prompt } = vraag;
  const [gegeven] = [...prompt.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));
  switch (id) {
    case 'rk.m.027': {
      const stand = variant === 'meten' ? visual.waarde : gegeven;
      assert.ok(stand > 0 && stand < 180 && stand % visual.stap === 0);
      assert.equal(Object.hasOwn(visual, 'waarde'), variant === 'meten');
      return stand;
    }
    case 'rk.m.028': {
      const volledig = variant === 'rond-punt' ? 360 : 180;
      const ontbreekt = volledig - visual.bekend.reduce((a, b) => a + b);
      assert.ok(ontbreekt > 0 && ontbreekt < volledig);
      return ontbreekt;
    }
    case 'rk.m.029':
      if (variant === 'herkennen') return visual.deel;
      return prompt.includes('diameter van') ? gegeven / 2 : 2 * gegeven;
    case 'rk.m.039': {
      const diameter = prompt.includes('diameter van') ? gegeven : 2 * gegeven;
      const exact = variant === 'omtrek' ? Math.PI * diameter : Math.PI * diameter * diameter / 4;
      const factor = prompt.includes('één decimaal') ? 10 : 100;
      return Math.round(exact * factor) / factor;
    }
    default:
      assert.fail(id);
  }
}

for (const kandidaat of kandidaten) test(kandidaat.id + ' levert varieerbare en controleerbare meetkunde', () => {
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
