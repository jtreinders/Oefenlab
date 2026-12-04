import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const lees = tekst => [...tekst.matchAll(/-?\d+/g)].map(([n]) => Number(n));
const vergelijkingsdelen = tekst => tekst.match(/(\d*)x(?: ([+−]) (\d+))? = (?:(\d*)x(?: ([+−]) (\d+))?|(-?\d+))/);
const teken = (s, n) => n ? Number(n) * (s === '−' ? -1 : 1) : 0;

function oplossing({ id, variant, prompt, visual, velden }) {
  const cijfers = lees(prompt);
  switch (id) {
    case 'rk.b.033':
      if (variant === 'figuur') return visual.basis + visual.stap * (cijfers[0] - 1);
      if (variant === 'getalrij') return 2 * cijfers[3] - cijfers[2];
      return cijfers[1] === 2 * cijfers[0] ? 'Ja' : 'Nee';
    case 'rk.b.034': {
      const [start, grens, stap, voorstel] = cijfers;
      let eind = start, aantal = 0;
      while (eind < grens) {
        eind += stap;
        aantal++;
      }
      if (variant === 'doorlopen') return eind;
      if (variant === 'stopvoorwaarde') return aantal;
      return voorstel === eind ? 'Ja' : 'Nee';
    }
    case 'rk.b.035': {
      const [, av, s, bv, cv, t, dv, anders] = vergelijkingsdelen(variant === 'controleren' ? prompt.split('een oplossing van ')[1] : prompt);
      const a = Number(av || 1), b = teken(s, bv);
      const c = anders === undefined ? Number(cv || 1) : 0;
      const d = anders === undefined ? teken(t, dv) : Number(anders);
      if (variant === 'oplossen') return (d - b) / (a - c);
      if (variant === 'controleren') return a * cijfers[0] + b === c * cijfers[0] + d ? 'Ja' : 'Nee';
      return velden[0].options.find(optie => optie.startsWith(b > 0 ? 'Trek aan beide' : 'Tel aan beide'));
    }
    case 'rk.b.036': {
      if (variant === 'onbekende') return velden[0].options.find(optie => optie.startsWith('Het aantal'));
      const [vast, per, totaal] = cijfers;
      if (variant === 'opstellen') return { factor: per, vast, totaal };
      return `${per}x + ${vast} = ${totaal}`;
    }
    default:
      assert.fail(id);
  }
}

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
