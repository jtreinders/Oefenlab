import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const getallen = tekst => [...tekst.matchAll(/-?\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));

function oplossing({ id, variant, prompt, visual, velden }) {
  const [a, b, c, d, e] = getallen(prompt);
  switch (id) {
    case 'rk.m.034': {
      if (variant === 'spiegelen') {
        return prompt.includes('x =') ? { x: c - (a - c), y: b } : { x: a, y: c - (b - c) };
      }
      const [links, rechts, top] = visual.punten.map(punt => punt.positie);
      const midden = links.map((x, i) => (x + rechts[i]) / 2);
      return { as: midden[0] === top[0] ? 'x = ' + top[0] : 'y = ' + top[1] };
    }
    case 'rk.m.035':
      if (variant === 'verschuiven') return { x: a + c, y: b + d };
      {
        const hoek = (prompt.includes('tegen de klok') ? e : -e) * Math.PI / 180;
        return {
          x: c + Math.round((a - c) * Math.cos(hoek) - (b - d) * Math.sin(hoek)),
          y: d + Math.round((a - c) * Math.sin(hoek) + (b - d) * Math.cos(hoek)),
        };
      }
    case 'rk.m.036':
      if (variant === 'vervorming-beoordelen') return { beeld: a * d === b * c ? 'Ja' : 'Nee' };
      {
        const passend = velden[0].options.filter(optie => {
          const [x, y] = getallen(optie);
          return a * y === b * x;
        });
        assert.equal(passend.length, 1);
        return { beeld: passend[0] };
      }
    case 'rk.m.042':
      if (variant === 'maakbaarheid') return { mogelijk: a + b > c ? 'Ja' : 'Nee' };
      {
        const richting = prompt.match(/ligt (links|rechts|boven|onder) van B/)[1];
        const stap = { links: [-e, 0], rechts: [e, 0], boven: [0, e], onder: [0, -e] }[richting];
        assert.equal((c - a) * stap[0] + (d - b) * stap[1], 0);
        return { x: c + stap[0], y: d + stap[1] };
      }
    default:
      assert.fail(id);
  }
}

for (const kandidaat of kandidaten) test(kandidaat.id + ' is gevarieerd en controleerbaar', () => {
  assert.ok(uitleg[kandidaat.id].voorbeeld);
  for (let tier = 1; tier <= 5; tier++) for (const vorm of kandidaat.vormen) {
    const taken = new Set();
    for (let i = 1; i <= 30; i++) {
      const model = kandidaat.generate(tier, vorm, Math.imul(i, 2654435761) >>> 0);
      const juist = oplossing(model.vraag);
      assert.deepEqual(model.oplossingen, [juist]);
      assert.ok(model.hints[0] && model.uitleg);
      assert.ok(beoordeel(model, juist).correct);
      const fout = { ...juist };
      const { id, options } = model.vraag.velden[0];
      fout[id] = options ? options.find(waarde => waarde !== juist[id]) : juist[id] + 1;
      const oordeel = beoordeel(model, fout);
      assert.equal(oordeel.correct, false);
      assert.ok(oordeel.feedback[id]);
      taken.add(model.vraag.prompt);
    }
    assert.ok(taken.size >= 4);
  }
});
