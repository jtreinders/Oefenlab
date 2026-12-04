import test from 'node:test';
import assert from 'node:assert/strict';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { kandidaten } from './index.mjs';
import uitleg from './uitleg.mjs';

const lees = tekst => [...tekst.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));

function oplossing({ id, variant, prompt, visual, velden }) {
  const cijfers = lees(prompt);
  switch (id) {
    case 'rk.b.014': {
      if (variant === 'tabel-grafiek') {
        const waarden = visual.reeksen[0].punten.map(({ x, y }) => [x, y]);
        const tabel = visual.tafels.filter(({ rows }) => JSON.stringify(rows) === JSON.stringify(waarden));
        assert.equal(tabel.length, 1);
        return tabel[0].caption.at(-1);
      }
      if (variant === 'domein') return velden[0].options.find(optie => lees(optie)[1] === cijfers[0]);
      const [vast, uur] = cijfers;
      const opties = velden[0].options.filter(optie => {
        const bedragen = lees(optie);
        return bedragen[0] === vast && bedragen[1] === uur;
      });
      assert.equal(opties.length, 1);
      return opties[0];
    }
    case 'rk.b.015': {
      const [a, b] = visual.reeksen;
      const intersectie = a.punten.filter(({ y }, i) => y === b.punten[i].y);
      assert.equal(intersectie.length, 1);
      if (variant === 'snijpunt') return intersectie[0].x;
      const index = prompt.includes('vóór') ? 0 : a.punten.length - 1;
      return a.punten[index].y < b.punten[index].y ? a.naam : b.naam;
    }
    case 'rk.b.016':
      if (variant === 'factor') {
        const [[, eerste], [, tweede], [, derde]] = visual.tafels[0].rows;
        const v = tekst => lees(tekst)[0];
        assert.equal(v(derde) / v(tweede), v(tweede) / v(eerste));
        return v(tweede) / v(eerste);
      }
      if (variant === 'beginwaarde') return cijfers[2] / cijfers[0] ** cijfers[1];
      return cijfers[0] * cijfers[1] ** cijfers[2];
    case 'rk.b.017': {
      if (visual) {
        const rijen = visual.tafels[0].rows;
        const k = rijen.find(([x]) => x === 1)[1];
        const match = [['Kwadratisch verband', x => x ** 2], ['Derde-machtsverband', x => x ** 3],
          ['Wortelverband', Math.sqrt]].filter(([, f]) => rijen.every(([x, y]) => y === k * f(x)));
        assert.equal(match.length, 1);
        return match[0][0];
      }
      return cijfers[0] * (variant === 'wortel' ? Math.sqrt(cijfers[1]) : cijfers[1] ** (variant === 'kwadraat' ? 2 : 3));
    }
    case 'rk.b.018': {
      if (variant === 'domein') return 'Delen door nul kan niet.';
      const [[x, y], [a, b]] = visual.tafels[0].rows;
      assert.equal(x * y, a * b);
      return variant === 'product' ? x * y : x * y / cijfers[0];
    }
    case 'rk.b.019': {
      const reeks = visual.reeksen[0].punten;
      const y = reeks.map(p => p.y);
      const toppen = reeks.filter(p => p.y === Math.max(...y));
      const periode = toppen[1].x - toppen[0].x;
      if (variant === 'periode') return periode;
      if (variant === 'amplitude') return (Math.max(...y) - Math.min(...y)) / 2;
      return reeks.find(p => p.x === cijfers[0] % periode).y;
    }
    default:
      assert.fail(id);
  }
}

for (const kandidaat of kandidaten) test(kandidaat.id + ' levert consistente verbanden en feedback', () => {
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
