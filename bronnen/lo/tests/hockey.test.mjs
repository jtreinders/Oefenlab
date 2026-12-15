import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inCirkel, in23, doelpuntTelt, balUit, straf} from '../../../site/lo/hockey/regels.mjs';
import {vragen} from '../../../site/lo/hockey/inhoud.mjs';
import {bordVoor} from '../../../site/lo/hockey/bord.mjs';

const L = 91.4, W = 55;
const naam = {A: 'blauw', B: 'oranje'};

test('cirkel, 23 meter en doelpunt', () => {
  assert.ok(inCirkel({x: 80, y: 27.5}, 'B') && !inCirkel({x: 75, y: 27.5}, 'B'));
  assert.ok(in23({x: 70, y: 5}, 'B') && !in23({x: 60, y: 5}, 'B'));
  assert.equal(doelpuntTelt({x: 85, y: 27}).telt, true);
  assert.equal(doelpuntTelt({x: 70, y: 27}).telt, false);
});

test('bal uit en straffen', () => {
  assert.equal(balUit({x: 40, y: -1}, 'A').hervatting, 'inslaan');
  assert.equal(balUit({x: 92, y: 10}, 'A').hervatting, 'vrije slag');
  assert.equal(balUit({x: 92, y: 10}, 'B').hervatting, 'lange corner');
  assert.equal(balUit({x: 92, y: 10}, 'B', true).hervatting, 'strafcorner');
  assert.equal(straf({x: 85, y: 25}, 'B').hervatting, 'strafcorner');
  assert.equal(straf({x: 85, y: 25}, 'B', {doelVoorkomen: true}).hervatting, 'strafbal');
  assert.equal(straf({x: 72, y: 10}, 'B').hervatting, 'vrije slag');
  assert.equal(straf({x: 72, y: 10}, 'B', {opzet: true}).hervatting, 'strafcorner');
  // FIH 12.4 en 12.5 (#1596): opzettelijk in de cirkel is alleen een strafbal tegen een speler die de bal heeft of kan spelen.
  assert.equal(straf({x: 85, y: 25}, 'B', {opzet: true, metBal: true}).hervatting, 'strafbal');
  assert.equal(straf({x: 85, y: 25}, 'B', {opzet: true, metBal: false}).hervatting, 'strafcorner');
  assert.equal(straf({x: 85, y: 25}, 'B', {opzet: true}).hervatting, 'strafcorner');
});

test('vragen kloppen met de regels', () => {
  for (const q of Object.values(vragen).flat()) {
    if (q.telt) { const [x, y] = q.telt.plek; assert.equal(q.opties[0][0].startsWith('Ja'), doelpuntTelt({x: x * L, y: y * W}).telt, q.vraag); }
    if (q.uit) { const r = balUit(bordVoor(q.bord).bal, q.uit, !!q.opzet); assert.ok(q.opties[0][0].toLowerCase().startsWith(`${r.hervatting} voor ${naam[r.voor]}`), q.vraag); }
    if (q.straf) { const [x, y] = q.straf.plek, r = straf({x: x * L, y: y * W}, q.straf.door, q.straf); assert.ok(q.opties[0][0].toLowerCase().startsWith(r.hervatting), q.vraag); }
  }
});
