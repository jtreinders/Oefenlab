// Beeldafspraken uit de animatie-audit (#2152): rivier en IR-bindingen.
import test from 'node:test';
import assert from 'node:assert/strict';
import {vloei, bochten, stroomsnelheid} from '../../site/aardrijkskunde/verdieping/beeld.js';
import {rivier} from '../../site/aardrijkskunde/verdieping/model.js';
import * as K from '../../site/hoger-onderwijs/spectroscopie/kern.js';

test('rivier: meer water en een steilere helling geven een snellere stroom in beeld', () => {
  const v = o => { const i = {debiet: 500, sediment: 50, helling: 100, zone: 'midden', ...o}; return stroomsnelheid(rivier(i), i); };
  assert.ok(v({debiet: 900}) > v({}) && v({helling: 150}) > v({}) && v({zone: 'boven'}) > v({}) && v({}) > v({zone: 'beneden'}));
});

test('rivier: de stroming volgt de getekende lijn en de buitenbocht ligt aan de bolle kant', () => {
  const P = [[0, 0], [100, 0], [160, 60], [100, 120], [0, 120]], V = vloei(P);
  assert.deepEqual(V[0], P[0]); assert.deepEqual(V.at(-1), P.at(-1));
  for (const b of bochten(P)) assert.ok(b.x + b.nx * b.buiten * 30 > b.x || Math.abs(b.y - 60) > 30, 'buiten wijst van het midden af');
});

test('IR: bij elke band van elk molecuul hoort minstens één binding van de goede soort', () => {
  for (const {id} of K.MOLECULEN) {
    const m = K.molecuul(id);
    for (const b of K.ir(m)) {
      const L = K.irBindingen(m, b.id); assert.ok(L.length, `${id}: ${b.id}`);
      const soort = {oh: 'HO', ch: 'CH', cc: 'CC', c: null, ri: 'CC', co: 'CO'}[b.id.split('_')[0].slice(0, 2)];
      if (soort) for (const k of L) assert.equal([m.bindingen[k].a, m.bindingen[k].b].map(i => m.atomen[i].e).sort().join(''), [...soort].sort().join(''), `${id}: ${b.id}`);
    }
  }
});

test('Landijs: de lagen in de stuwwal hellen naar het ijs toe en de heuvel blijft na het smelten', async () => {
  const { stand, maaiveld, stuwwal } = await import('../../site/aardrijkskunde/hoe-nederland-ontstond/stuwwal.js');
  assert.equal(stand(0).hoogte, 0); assert.equal(stand(0).helling, 0);
  assert.equal(stand(.6).hoogte, stand(1).hoogte); assert.equal(stand(1).ijs, 0); assert.ok(stand(1).rand < stand(.6).rand);
  assert.ok(stand(1).helling > 20 && stand(1).helling < 60);
  const top = Math.min(...Array.from({ length: 30 }, (_, i) => maaiveld(300 + i * 10, 1)));
  assert.ok(top < maaiveld(850, 1) && maaiveld(20, 1) > maaiveld(850, 1), 'heuvel hoger, dal lager dan het vlakke land');
  // elke breuklijn loopt van linksonder (bij het ijs) naar rechtsboven
  const lijnen = [...stuwwal(1, 0).matchAll(/M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)" stroke="[^"]+" stroke-width="3"/g)].map(m => m.slice(1).map(Number));
  assert.ok(lijnen.length > 5); for (const [x1, y1, x2, y2] of lijnen) assert.ok(x2 > x1 && y2 < y1);
  for (let p = 0; p <= 1; p += .05) assert.doesNotMatch(stuwwal(p, 1), /NaN|undefined/);
});
