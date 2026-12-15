import {test} from 'node:test';
import assert from 'node:assert/strict';
import {schotWaarde, balUit, inBucket, foutGevolg} from '../../../site/lo/basketbal/regels.mjs';
import {vragen} from '../../../site/lo/basketbal/inhoud.mjs';

const L = 28, W = 15;
const P = ([x, y]) => ({x: x * L, y: y * W});

test('schot: 2 of 3 punten, de lijn telt als 2', () => {
  assert.equal(schotWaarde({x: 24, y: 7.5}), 2);
  assert.equal(schotWaarde({x: 18, y: 7.5}), 3);
  assert.equal(schotWaarde({x: 28 - 1.575 - 6.75, y: 7.5}), 2, 'op de lijn');
  assert.equal(schotWaarde({x: 27, y: .4}), 3, 'hoek');
  assert.equal(schotWaarde({x: 27, y: 1.2}), 2, 'binnen de rechte lijn in de hoek');
});

test('uit: de lijn is uit', () => {
  assert.equal(balUit({x: 10, y: 0}, 'A').voor, 'B');
  assert.equal(balUit({x: 10, y: 1}, 'A').uit, false);
});

test('bucket en fouten', () => {
  assert.ok(inBucket({x: 25, y: 7.5}, 'A') && !inBucket({x: 21, y: 7.5}, 'A'));
  assert.equal(foutGevolg({schot: '2'}).worpen, 2);
  assert.equal(foutGevolg({schot: '3', raak: true}).worpen, 1);
  assert.equal(foutGevolg({teamfouten: 3}).soort, 'inbrengen');
  assert.equal(foutGevolg({teamfouten: 4}).worpen, 2);
});

test('vragen kloppen met de regels', () => {
  for (const q of Object.values(vragen).flat()) {
    if (q.schot) assert.equal(q.opties[0][0], `${schotWaarde(P(q.schot.plek))} punten`, q.vraag);
    if (q.foutVan) assert.ok(q.opties[0][0].toLowerCase().startsWith(foutGevolg(q.foutVan).soort), q.vraag);
    if (q.uit) {
      const bal = P(q.bord.stand.bal);
      const r = balUit(bal, q.uit);
      assert.ok(r.uit && q.opties[0][0] === (r.voor === 'A' ? 'Blauw' : 'Oranje'), q.vraag);
    }
  }
});
