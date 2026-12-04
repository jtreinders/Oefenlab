import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { grafiekKandidaten, statistiekKandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const lees = tekst => [...tekst.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));

function oplossing({ id, variant, prompt, visual, velden }) {
  const cijfers = lees(prompt);
  switch (id) {
    case 'rk.b.022': {
      const punten = visual.reeksen[0].punten;
      const zoek = x => punten.find(p => p.x === x)?.y;
      if (variant === 'meting') return zoek(cijfers[0]);
      if (variant === 'verloop') return zoek(cijfers[1]) - zoek(cijfers[0]);
      assert.ok(zoek(cijfers[0]) === undefined);
      return 'De lijn geeft daar een schatting.';
    }
    case 'rk.b.023': {
      const sector = visual.sectoren.find(s => prompt.includes(s.label));
      assert.equal(visual.sectoren.reduce((a, s) => a + s.aandeel, 0), 100);
      assert.ok(sector.aandeel > 0);
      if (variant === 'aandeel') return sector.aandeel;
      return sector.aandeel * (variant === 'aantal' ? cijfers[0] : 360) / 100;
    }
    case 'rk.b.024':
      if (variant === 'ongeschikt') return velden[0].options.find(optie => optie !== 'Tabel');
      if (/minuut|uur/.test(prompt)) return 'Lijndiagram';
      if (/aandeel|welk deel/.test(prompt)) return 'Cirkeldiagram';
      return /exacte/.test(prompt) ? 'Tabel' : 'Staafdiagram';
    case 'rk.b.025': {
      if (variant === 'asafsnijding') {
        assert.ok(visual.min > 0);
        return visual.waarden[1][1] - visual.waarden[0][1];
      }
      if (variant === 'causaliteit') return 'Het tweede aantal is hoger. De oorzaak volgt niet uit deze gegevens.';
      const [[, n, a], [, m, b]] = visual.tafels[0].rows;
      const op = prompt.includes('percentage') ? [lees(a)[0], lees(b)[0]] : [n * lees(a)[0], m * lees(b)[0]];
      return op[0] === op[1] ? 'Evenveel' : op[0] > op[1] ? 'Groep A' : 'Groep B';
    }
    case 'rk.b.027': {
      const waarnemingen = visual.tafels[0].rows.flatMap(rij => Array(rij.at(-1)).fill(rij.at(-2)));
      return Math.round(100 * waarnemingen.reduce((a, b) => a + b) / waarnemingen.length) / 100;
    }
    case 'rk.b.029': {
      const kolom = i => visual.tafels[0].rows.map(rij => rij[i]).sort((a, b) => a - b);
      const a = kolom(1), b = kolom(2);
      const breedte = r => r.at(-1) - r[0];
      if (variant === 'spreidingsbreedte') return breedte(prompt.includes('reeks A') ? a : b);
      assert.equal(a[2], b[2]);
      assert.ok(breedte(a) > breedte(b));
      return 'Dezelfde mediaan, maar A heeft een grotere spreidingsbreedte.';
    }
    default:
      assert.fail(id);
  }
}

for (const kandidaat of [...grafiekKandidaten, ...statistiekKandidaten]) test(kandidaat.id + ' levert juiste uitkomsten en verschillende datasets', () => {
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
      taken.add(JSON.stringify([model.vraag.prompt, model.vraag.visual]));
    }
    assert.ok(taken.size >= 4);
  }
});
