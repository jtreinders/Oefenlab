import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {RIJEN, getal, verhouding} from '../../../site/aardrijkskunde/wereldcijferslab/landen.js';

const {landen, reeksen, licentie} = JSON.parse(readFileSync(new URL('../../../site/aardrijkskunde/wereldcijferslab/landen.json', import.meta.url)));
const sleutels = RIJEN.flatMap(groep => groep.rijen).flatMap(rij => [rij.id, rij.totaal].filter(Boolean));

test('elke getoonde rij heeft een bronreeks en geldige waarden met peiljaar', () => {
  assert.equal(licentie, 'CC BY 4.0');
  for (const sleutel of sleutels) {
    assert.ok(reeksen[sleutel]?.code, sleutel);
    for (const land of Object.values(landen)) {
      if (!land[sleutel]) continue;
      const [waarde, jaar] = land[sleutel];
      assert.ok(Number.isFinite(waarde) && waarde >= 0 && Number.isInteger(jaar) && jaar >= 2010, `${land.naam} ${sleutel}`);
    }
  }
});

test('totaal en waarde per persoon passen bij elkaar', () => {
  for (const land of Object.values(landen)) {
    const mensen = land.inwoners[0];
    for (const [deel, totaal, factor] of [['bbp', 'bbptotaal', 1], ['co2', 'co2totaal', 1e6], ['zoetwater', 'zoetwatertotaal', 1e9]]) {
      const berekend = land[totaal][0] * factor / mensen;
      assert.ok(Math.abs(berekend - land[deel][0]) <= .2 * land[deel][0] + (deel === 'zoetwater' ? 2 : .1), `${land.naam} ${deel}: ${berekend} ${land[deel][0]}`);
    }
  }
});

test('getallen en verhoudingen in gewone taal', () => {
  assert.equal(getal(18087118, 0), '18,1 miljoen');
  assert.equal(getal(.15, 1), '0,15');
  assert.equal(verhouding(100, 95, 'A', 'B'), 'Bijna gelijk.');
  assert.equal(verhouding(2, 6, 'A', 'B'), 'B: ongeveer 3 keer zo hoog.');
  assert.equal(verhouding(0, 6, 'A', 'B'), '');
});
