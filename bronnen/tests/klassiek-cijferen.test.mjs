import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cijferwerk, lab} from '../../site/rekenen/klassiek-cijferen.js';

const getal = rij => Number(rij.cellen.slice(1).join(''));

test('lenen over twee nullen laat alle veranderde kolommen op hun plek zien', () => {
  const werk = cijferwerk({soort:'af', a:5002, b:186});
  assert.deepEqual(werk.beelden[1][1].cellen, ['W', 4, 9, 9, 12]);
  assert.equal(werk.stappen[0].antwoord, 12);
  assert.equal(getal(werk.beelden.at(-1).at(-1)), 4816);
});

test('elke deelproductrij bevat de juiste plaatsnullen, ook bij een nulfactor', () => {
  const werk = cijferwerk({soort:'keer', a:208, b:305});
  const af = werk.beelden.at(-1);
  assert.deepEqual(af.slice(3, -1).map(getal), [1040, 0, 62400]);
  assert.deepEqual(af[4].cellen.slice(-1), [0]);
  assert.deepEqual(af[5].cellen.slice(-2), [0, 0]);
  assert.equal(getal(af.at(-1)), 63440);
});

test('het ingevulde resultaat klopt voor grensgevallen en gevarieerde oefensommen', () => {
  const controleer = waarden => {
    const w = cijferwerk(waarden);
    assert.equal(getal(w.beelden.at(-1).at(-1)), w.uitkomst);
    assert.equal(w.beelden.length, w.stappen.length + 1);
    assert(w.beelden.every(b => b.every(r => r.cellen.length === b[0].cellen.length)));
  };
  for (const [soort, a, b] of [['op',9999,9999], ['af',0,0], ['af',1000,1], ['af',123,123], ['keer',9999,999], ['keer',0,900], ['keer',9000,0]]) controleer({soort,a,b});
  for (const les of lab.lessen) for (let i = 0; i < 80; i++) controleer(lab.oefen(les.id, i % 10));
  assert.throws(() => cijferwerk({soort:'af', a:2, b:3}));
});
