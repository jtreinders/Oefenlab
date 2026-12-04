import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const getallen = tekst => [...tekst.matchAll(/-?\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));

function verwacht({ vraag }) {
  const { id, variant, visual, prompt } = vraag;
  const [a, b, c, d, e, f] = getallen(prompt);
  switch (id) {
    case 'rk.m.009':
      if (variant === 'aflezen') return visual.onder + visual.streep * visual.stap;
      if (variant === 'verschil') return Math.abs(a - b);
      return a + (prompt.includes('stijgt') ? b : -b);
    case 'rk.m.015':
      if (variant === 'haalbaarheid') {
        return b === (prompt.includes('omtrek') ? 2 * a + 2 * c : a * c) ? 'Ja' : 'Nee';
      }
      return variant === 'omtrek' ? (b - 2 * a) / 2 : b / a;
    case 'rk.m.016': {
      const area = [a * b, c * d];
      const perimeter = [2 * a + 2 * b, 2 * c + 2 * d];
      if (variant === 'tegenvoorbeeld') {
        assert.notEqual(area[0] === area[1], perimeter[0] === perimeter[1]);
        return prompt.includes('dezelfde omtrek') ? 'Hun oppervlakte verschilt.' : 'Hun omtrek verschilt.';
      }
      const [x, y] = variant === 'gelijke-omtrek' ? area : perimeter;
      assert.notEqual(x, y);
      return x > y ? 'A' : 'B';
    }
    case 'rk.m.019':
      if (variant === 'uitslag') {
        assert.deepEqual([visual.l, visual.b, visual.h], [a, b, c]);
        return 2 * a * b + 2 * a * c + 2 * b * c;
      }
      assert.ok(a <= d && b <= e);
      return 2 * c * (a + b) + 2 * (d * e + d * f + e * f);
    case 'rk.m.024': {
      const [start, inkomst, uitgave, extra] = visual.tafels[0].rows.map(rij => Math.round(getallen(rij[2])[0] * 100));
      const saldo = start + inkomst - uitgave - extra;
      return variant === 'saldo' ? saldo / 100 : saldo >= Math.round(a * 100) ? 'Ja' : 'Nee';
    }
    default:
      assert.fail(id);
  }
}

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
