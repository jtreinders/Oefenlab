import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const lees = tekst => [...tekst.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));
const afronden = aantal => Number(aantal.toFixed(1));
const trig = [
  ['overstaande', 'schuine', 'Sinus', Math.sin, Math.asin],
  ['aanliggende', 'schuine', 'Cosinus', Math.cos, Math.acos],
  ['overstaande', 'aanliggende', 'Tangens', Math.tan, Math.atan],
];

function oplossing({ id, variant, prompt, visual }) {
  const [a, b, c] = lees(prompt);
  switch (id) {
    case 'rk.m.037':
      if (variant === 'rechte-hoek') {
        assert.ok(a + b > c);
        return a ** 2 + b ** 2 === c ** 2 ? 'Ja' : 'Nee';
      }
      assert.equal(visual.soort, 'rechthoekige-driehoek');
      return Math.sqrt(variant === 'schuine-zijde' ? a ** 2 + b ** 2 : a ** 2 - b ** 2);
    case 'rk.m.038': {
      const [boven, onder, naam, direct, inverse] = trig.find(([boven, onder]) =>
        prompt.includes(boven + ' zijde') && prompt.includes(onder + ' zijde')) ?? trig.find(([boven, onder]) =>
        prompt.includes(boven + ' en de ' + onder + ' zijde'));
      assert.ok(boven && onder);
      if (variant === 'verhouding') return naam;
      assert.ok(visual.verhouding.every(n => n > 0));
      assert.ok(Math.abs(Math.hypot(...visual.verhouding) - 1) < 1e-10);
      return afronden(variant === 'zijde' ? direct(a * Math.PI / 180) * b : inverse(a / b) * 180 / Math.PI);
    }
    case 'rk.m.040': {
      const r = prompt.includes('diameter van') ? a / 2 : a;
      const volume = variant === 'bol' ? 4 * Math.PI * r ** 3 / 3 : Math.PI * r * r * b;
      return afronden(variant === 'kegel' ? volume / 3 : volume);
    }
    case 'rk.m.041':
      if (variant === 'conventie') return b === 1024 ? 'Binair (1024 per stap)' : 'Decimaal (1000 per stap)';
      {
        const [, groot, gevraagd] = prompt.match(/^In dit systeem is 1 (\w+) .+ Hoeveel (\w+) is/);
        return gevraagd === groot ? c / b : c * b;
      }
    default:
      assert.fail(id);
  }
}

for (const kandidaat of kandidaten) test(kandidaat.id + ' geeft correcte modellen en foutfeedback', () => {
  assert.ok(uitleg[kandidaat.id].voorbeeld);
  for (let tier = 1; tier <= 5; tier++) for (const vorm of kandidaat.vormen) {
    const taken = new Set();
    for (let i = 1; i <= 30; i++) {
      const model = kandidaat.generate(tier, vorm, Math.imul(i, 2654435761) >>> 0);
      const waarde = oplossing(model.vraag);
      assert.deepEqual(model.oplossingen, [{ waarde }]);
      assert.ok(model.hints[0] && model.uitleg);
      assert.ok(beoordeel(model, { waarde }).correct);
      const fout = typeof waarde === 'number' ? waarde + 1 : model.vraag.velden[0].options.find(optie => optie !== waarde);
      const oordeel = beoordeel(model, { waarde: fout });
      assert.equal(oordeel.correct, false);
      assert.ok(oordeel.feedback.waarde);
      taken.add(model.vraag.prompt);
    }
    assert.ok(taken.size >= (vorm === 'verhouding' ? 3 : 4));
  }
});
