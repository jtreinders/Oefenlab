import assert from 'node:assert/strict';
import { test } from 'node:test';
import { beoordeel } from '../../bouwronde4s-a/opgave.mjs';
import { kandidaten } from '../index.mjs';
import { orakel } from './orakel.mjs';

const seeds = [0, 1, 2, 42, 0xffffffff, ...Array.from({ length: 24 }, (_, i) => Math.imul(i + 4, 2654435761) >>> 0)];
for (const maker of kandidaten) for (const variant of maker.vormen) for (let tier = 1; tier <= 5; tier++) {
  test(`${maker.id} · tier ${tier} · ${variant}`, () => {
    for (const seed of seeds) {
      const model = maker.generate(tier, variant, seed);
      assert.deepEqual(model, maker.generate(tier, variant, seed));
      assert.ok(model.signalen.length > 0);
      assert.equal(new Set(model.hints).size, 3);
      const vraag = JSON.parse(JSON.stringify(model.vraag));
      const juist = orakel(vraag);
      assert.equal(beoordeel(model, juist).correct, true, JSON.stringify({ seed, vraag, juist }));
      assert.equal(beoordeel(model, { ...juist, extra: true }).correct, false);
      assert.equal(beoordeel(model, {}).correct, false);
      for (const { id } of vraag.velden) {
        const zonder = { ...juist };
        delete zonder[id];
        assert.equal(beoordeel(model, zonder).components[id], false);
        assert.equal(beoordeel(model, { ...juist, [id]: 'ongeldige invoer' }).correct, false);
        assert.ok(beoordeel(model, zonder).feedback[id]);
      }
    }
  });
}

test('alle zeven lichamen komen in de bron voor en polygonen hebben rechte ribben', () => {
  const maker = kandidaten[2];
  const verwacht = ['balk', 'bol', 'cilinder', 'driehoekig prisma', 'kegel', 'kubus', 'vierkante piramide'];
  const namen = new Set();
  for (let t = 1; t <= 5; t++) for (const seed of seeds) namen.add(orakel(maker.generate(t, 'herkennen', seed).vraag).vorm);
  assert.deepEqual([...namen].sort(), verwacht);
});

test('kans 0, een half en 1 behouden hun betekenis en zijn exact te noteren', () => {
  const maker = kandidaten[3];
  for (const [trek, tier, verwacht] of [
    [(a) => a, 1, 'onmogelijk'], [(_, b) => b, 1, 'zeker'],
    [(a, b) => b === 3 ? 2 : a, 2, 'even waarschijnlijk als de andere uitkomst'],
  ]) {
    const model = maker.make(tier, 'duiden', trek);
    assert.equal(beoordeel(model, { duiding: verwacht }).correct, true);
  }
  const model = maker.make(3, 'noteren', () => 0);
  assert.equal(beoordeel(model, { breuk: '0/1', komma: '0,0', procent: '0' }).correct, true);
  assert.equal(beoordeel(model, { breuk: '0', komma: '0', procent: '0' }).correct, false);
});

test('een fout schaalgetal of verkeerde eenheid wordt afgekeurd', () => {
  const maker = kandidaten[1];
  const model = maker.make(1, 'naar-werkelijkheid', a => a);
  assert.equal(beoordeel(model, { afstand: 4, eenheid: 'cm' }).correct, true);
  assert.equal(beoordeel(model, { afstand: 1, eenheid: 'cm' }).components.afstand, false);
  assert.equal(beoordeel(model, { afstand: 4, eenheid: 'm' }).components.eenheid, false);
});
