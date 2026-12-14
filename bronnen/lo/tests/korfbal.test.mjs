// Korfbal: spelregels als rekenregels en de inhoud die daarop leunt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verdedigd, doelpuntTelt, balUit, sanctie, vakwissel, geslacht, paalVan, puntVan, inAanvalsvak} from '../../../site/lo/korfbal/regels.mjs';
import {vragen, kaarten} from '../../../site/lo/korfbal/inhoud.mjs';
import {bordVoor} from '../../../site/lo/korfbal/bord.mjs';

const zoek = (m, tekst) => vragen[m].find(q => q.vraag.includes(tekst));

test('veld: palen op een zesde, strafworppunt 2,5 m ervoor', () => {
  assert.deepEqual(paalVan('A'), {x: 40 - 40 / 6, y: 10});
  assert.ok(Math.abs(paalVan('A').x - puntVan('A').x - 2.5) < 1e-9);
  assert.ok(puntVan('B').x > paalVan('B').x, 'links ligt het punt rechts van de paal');
  assert.ok(inAanvalsvak({x: 25, y: 5}, 'A') && !inAanvalsvak({x: 15, y: 5}, 'A'));
});

test('geslacht: 1, 2, 5, 6 dames; 3, 4, 7, 8 heren', () => {
  assert.deepEqual(['A1', 'A2', 'A3', 'A4', 'B5', 'B6', 'B7', 'B8'].map(geslacht), ['D', 'D', 'H', 'H', 'D', 'D', 'H', 'H']);
});

test('verdedigd: alle vier de voorwaarden en hetzelfde geslacht', () => {
  const a = {A1: {x: 28, y: 7}, B1: {x: 28.6, y: 7.5}, B3: {x: 28.6, y: 7.5}};
  assert.equal(verdedigd(a, 'A1', 'B1').verdedigd, true);
  assert.equal(verdedigd(a, 'A1', 'B3').verdedigd, false, 'heer tegen dame');
  assert.equal(verdedigd(a, 'A1', 'B1', {actief: false}).verdedigd, false);
  assert.equal(verdedigd(a, 'A1', 'B1', {kijkt: false}).verdedigd, false);
  assert.equal(verdedigd({...a, B1: {x: 27.4, y: 6.5}}, 'A1', 'B1').verdedigd, false, 'achter de schutter');
  assert.equal(verdedigd({...a, B1: {x: 30, y: 8}}, 'A1', 'B1').verdedigd, false, 'verder dan een armlengte');
});

test('doelpunt, bal uit, straf en vakwissel', () => {
  assert.equal(doelpuntTelt({plek: {x: 30, y: 9}}).telt, true);
  assert.equal(doelpuntTelt({plek: {x: 15, y: 9}}).telt, false);
  assert.equal(doelpuntTelt({plek: {x: 30, y: 9}, uit: 'uitworp'}).telt, false);
  assert.equal(doelpuntTelt({plek: {x: 30, y: 9}, verdedigd: true}).telt, false);
  assert.equal(balUit({x: 20, y: 20}, 'A').uit, true, 'de lijn is uit');
  assert.equal(balUit({x: 20, y: 19.9}, 'A').uit, false);
  assert.equal(balUit({x: 20, y: 21}, 'A').voor, 'B');
  assert.equal(sanctie({door: 'aanval', zwaar: true, kans: true}).soort, 'spelhervatting');
  assert.equal(sanctie({door: 'verdediging'}).soort, 'spelhervatting');
  assert.equal(sanctie({door: 'verdediging', zwaar: true}).soort, 'vrije worp');
  assert.equal(sanctie({door: 'verdediging', kans: true}).soort, 'strafworp');
  assert.equal(sanctie({door: 'verdediging', balBijAnder: true}).soort, 'doorspelen');
  assert.deepEqual([1, 2, 3, 4].map(vakwissel), [false, true, false, true]);
});

test('borden passen bij wat de vraag zegt', () => {
  const q1 = zoek('verdedigd', 'Klik op de oranje speler die haar kan verdedigen');
  assert.deepEqual(q1.goed, ['B2']);
  assert.ok(verdedigd(bordVoor(q1.bord), 'A2', 'B2').verdedigd);
  const q2 = zoek('verdedigd', 'binnen armlengte voor blauw 1');
  assert.ok(verdedigd(bordVoor(q2.bord), 'A1', 'B1').verdedigd);
  const q3 = zoek('samenspelen', 'schutter die vrij staat');
  assert.deepEqual(q3.goed(bordVoor(q3.bord)), ['A2']);
  const k = kaarten.verdedigd[0];
  assert.ok(verdedigd(bordVoor(k.bord), 'A1', 'B1').verdedigd, 'uitlegbord verdedigd');
});

test('elk vak heeft twee dames en twee heren per team in het hele-veldbord', () => {
  const q = zoek('spel', 'Hoeveel spelers');
  const ids = Object.keys(bordVoor(q.bord)).filter(id => id !== 'bal');
  for (const t of ['A', 'B']) for (const rechts of [true, false]) {
    const vak = ids.filter(id => id[0] === t && (bordVoor(q.bord)[id].x > 20) === rechts);
    assert.deepEqual(vak.map(geslacht).sort(), ['D', 'D', 'H', 'H'], `${t} ${rechts ? 'rechts' : 'links'}`);
  }
});
