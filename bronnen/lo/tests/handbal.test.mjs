import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inDoelgebied, binnenNegen, balUit, vrijeWorp, afstandTotDoel} from '../../../site/lo/handbal/regels.mjs';
import {vragen} from '../../../site/lo/handbal/inhoud.mjs';
import {bordVoor} from '../../../site/lo/handbal/bord.mjs';

const L = 40, W = 20;
const naam = {A: 'blauw', B: 'oranje'};

test('doelgebied en 9 meter', () => {
  assert.ok(inDoelgebied({x: 35, y: 10}, 'B') && !inDoelgebied({x: 33, y: 10}, 'B'));
  assert.ok(inDoelgebied({x: 36.5, y: 4.5}, 'B'), 'rond de paal');
  assert.ok(binnenNegen({x: 33, y: 10}, 'B') && !binnenNegen({x: 30, y: 10}, 'B'));
});

test('bal uit: inworp, uitworp, inworp in de hoek, doelpunt', () => {
  assert.equal(balUit({x: 20, y: -1}, 'A').hervatting, 'inworp');
  assert.equal(balUit({x: 41, y: 4}, 'A').hervatting, 'uitworp');
  assert.equal(balUit({x: 41, y: 4}, 'B').hervatting, 'inworp in de hoek');
  assert.equal(balUit({x: 41, y: 4}, 'Bk').hervatting, 'uitworp');
  assert.equal(balUit({x: 41, y: 10}, 'B').hervatting, 'doelpunt');
});

test('vrije worp binnen 9 meter gaat naar de stippellijn', () => {
  const r = vrijeWorp({x: 34, y: 10}, 'B');
  assert.ok(Math.abs(afstandTotDoel(r.plek, 'B') - 9) < 1e-6);
  assert.equal(vrijeWorp({x: 25, y: 10}, 'B').plek.x, 25);
  assert.equal(vrijeWorp({x: 34, y: 10}, 'B', true).hervatting, '7-meterworp');
});

test('vragen kloppen met de regels', () => {
  for (const q of Object.values(vragen).flat()) {
    if (q.uit) {
      const r = balUit(bordVoor(q.bord).bal, q.uit);
      assert.ok(q.opties[0][0].toLowerCase().startsWith(`${r.hervatting} voor ${naam[r.voor]}`), q.vraag);
    }
    if (q.vw) {
      const [x, y] = q.vw.plek, r = vrijeWorp({x: x * L, y: y * W}, q.vw.door, q.vw.kans);
      assert.ok(q.opties[0][0].toLowerCase().startsWith(r.hervatting.replace(' vanaf de 9 meter', '')), q.vraag);
    }
  }
});
