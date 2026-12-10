import {test} from 'node:test';
import assert from 'node:assert/strict';
import {wortelwerk, lab} from '../../site/rekenen/worteltrekken.js';
import {zelfdeAntwoord} from '../../site/rekenen/klassiek-rekenblad.js';

test('hele en decimale kwadraten, inclusief interne en leidende nullen', () => {
  const voorbeelden = [['0',0,'0'], ['2025',0,'45'], ['10201',0,'101'], ['12,25',2,'3,50'], ['0,0009',3,'0,030'], ['7,84',1,'2,8']];
  for (const [getal, plaatsen, verwacht] of voorbeelden) {
    const w = wortelwerk({getal, plaatsen});
    assert.equal(w.uitkomst, verwacht);
    assert.equal(w.exact, true);
  }
  assert.equal(wortelwerk({getal:'4,0001',plaatsen:1}).exact,false);
  assert.equal(wortelwerk({getal:'2',plaatsen:6}).uitkomst,'1,414213');
});

test('de afgekapte wortel blijft tussen exacte kwadraatgrenzen', () => {
  for (let i = 0; i < 1000; i++) {
    const getal = `${(i*7919) % 99999989},${String((i*610327) % 100000000).padStart(8,'0')}`;
    const w = wortelwerk({getal, plaatsen:i % 7});
    assert(w.kwadraat * w.macht <= w.radicandOpSchaal);
    assert(w.hoger * w.macht > w.radicandOpSchaal);
  }
  assert.throws(() => wortelwerk({getal:'-1',plaatsen:2}));
  assert.throws(() => wortelwerk({getal:'2',plaatsen:7}));
});

test('wortelcijfers, komma en bewerkingen delen hetzelfde papier', () => {
  const w = wortelwerk({getal:'102,01',plaatsen:2});
  const eersteFractioneleGroep = w.standen[9];
  const rijen = w.standen.at(-1).rijen;
  assert.equal(eersteFractioneleGroep.rijen[0].komma, 4);
  assert.deepEqual(rijen[0].cellen, ['=', '', 1, '', 0, '', 1, '', 0]);
  assert.deepEqual(rijen[1].cellen, ['√', ' ', '1', '0', '2', '0', '1', '0', '0']);
  for (const v of lab.voorbeelden) assert.equal(wortelwerk(v.waarden).standen.length, wortelwerk(v.waarden).stappen.length + 1);
  assert(zelfdeAntwoord('12.2500','12,25'));
  assert(!zelfdeAntwoord('12,249999','12,25'));
});
