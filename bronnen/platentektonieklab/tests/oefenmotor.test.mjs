import test from 'node:test';
import assert from 'node:assert/strict';
import { leesGetal, getalGoed, trekRonde } from '../../../site/aardrijkskunde/oefenmotor.mjs';

test('getallen lezen met komma, punt en minteken', () => {
  assert.equal(leesGetal('12,5'), 12.5);
  assert.equal(leesGetal(' 1.500 '), 1500);
  assert.equal(leesGetal('−3'), -3);
  assert.equal(leesGetal('abc'), null);
  assert.ok(getalGoed(99, 100) && !getalGoed(90, 100));
});

test('een ronde herhaalt geen vragen en begint niet met de laatste vraag', () => {
  const pool = Array.from({ length: 10 }, (_, i) => ({ id: 'q' + i }));
  for (let k = 0; k < 200; k++) {
    const een = trekRonde(pool, 6, [], null);
    assert.equal(new Set(een.map(q => q.id)).size, 6);
    const twee = trekRonde(pool, 6, een.map(q => q.id), een.at(-1).id);
    assert.notEqual(twee[0].id, een.at(-1).id);
    assert.ok(twee.filter(q => een.some(e => e.id === q.id)).length <= 2);
  }
});

test('keuzes met letters staan op volgorde, andere keuzes blijven compleet', async () => {
  const {keuzeVolgorde} = await import('../../../site/aardrijkskunde/oefenmotor.mjs');
  for (let i = 0; i < 20; i++) assert.deepEqual(keuzeVolgorde(['Bad B', 'Bad C', 'Bad A']), ['Bad A', 'Bad B', 'Bad C']);
  const gewoon = ['het water', 'de cel', 'vitamine C'];
  assert.deepEqual([...keuzeVolgorde(gewoon)].sort(), [...gewoon].sort());
  const eerste = new Set(Array.from({length: 60}, () => keuzeVolgorde(gewoon)[0]));
  assert.ok(eerste.size > 1, 'gewone keuzes worden gehusseld');
});
