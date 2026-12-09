import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cijferrest, proevenwerk, lab} from '../../site/rekenen/getalproeven.js';

test('cijfersom en wisselsom geven dezelfde resten als gewone deling', () => {
  for (let n = -99573; n < 99574; n += 37) {
    for (const m of [9,11]) assert.equal(cijferrest(n,m).rest, ((n % m) + m) % m);
  }
  assert.deepEqual(cijferrest(190, 11), {som:-8, rest:3});
});

test('vier soorten foute uitkomsten en een juiste vergelijking', () => {
  const verwacht = [[false,false], [true,false], [false,true], [true,true], [true,true]];
  lab.voorbeelden.forEach(({waarden}, i) => {
    const werk = proevenwerk(waarden);
    assert.deepEqual(Object.values(werk.uitslagen), verwacht[i]);
    assert.equal(werk.exact, i === 4);
  });
});

test('negatieve uitkomsten en de grenzen van de deling', () => {
  assert.equal(proevenwerk({soort:'af', a:1,b:13,c:-12}).exact,true);
  assert.equal(proevenwerk({soort:'deel', a:8,b:3,c:2}).exact,false);
  assert.equal(proevenwerk({soort:'deel', a:0,b:999999,c:999999999999}).exact,false);
  assert.throws(() => proevenwerk({soort:'deel', a:1,b:0,c:0}));
  assert.throws(() => proevenwerk({soort:'op', a:1,b:2,c:''}));
});
