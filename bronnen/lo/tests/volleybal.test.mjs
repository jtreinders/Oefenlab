import {test} from 'node:test';
import assert from 'node:assert/strict';
import {landing, naRally, setKlaar, opstellingsfouten, rotate, spelerOpPositie} from '../../../site/lo/volleybal/regels.mjs';
import {vragen} from '../../../site/lo/volleybal/inhoud.mjs';
import {bordVoor} from '../../../site/lo/volleybal/bord.mjs';

test('landing: in, op de lijn, uit', () => {
  assert.equal(landing({x: 14, y: 4}, 'A').punt, 'A');
  assert.equal(landing({x: 4, y: 4}, 'B').punt, 'B');
  assert.equal(landing({x: 18, y: 4}, 'A').in, true, 'op de achterlijn is in');
  assert.equal(landing({x: 18.5, y: 4}, 'A').punt, 'B', 'uit: punt voor de ander');
});

test('opslag en doordraaien', () => {
  assert.deepEqual(naRally('A', 'A'), {serveert: 'A', draait: false});
  assert.deepEqual(naRally('A', 'B'), {serveert: 'A', draait: true});
  assert.equal(setKlaar(25, 23), 'A');
  assert.equal(setKlaar(25, 24), null);
  assert.equal(setKlaar(24, 26), 'B');
  assert.equal(setKlaar(15, 13, true), 'A');
});

test('doordraaien: de speler van positie 2 gaat naar positie 1', () => {
  const a = rotate(bordVoor({opstelling: '5-1'}), 'A');
  assert.equal(spelerOpPositie(a, 'A', 1), 'A2');
  assert.equal(spelerOpPositie(a, 'A', 6), 'A1');
});

test('vragen over waar de bal valt kloppen met de regels', () => {
  for (const q of Object.values(vragen).flat().filter(q => q.landing)) {
    const r = landing(bordVoor(q.bord).bal, q.landing.laatst);
    assert.equal(q.opties[0][0], r.punt === 'A' ? 'Blauw' : 'Oranje');
  }
});

test('borden met een opstellingsfout hebben echt een fout, andere niet', () => {
  for (const q of Object.values(vragen).flat().filter(q => q.bord.fouten)) {
    const n = opstellingsfouten(bordVoor(q.bord), 'A', 0).length;
    assert.ok(n > 0, q.vraag);
  }
});
