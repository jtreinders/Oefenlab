// Snelle modeltests voor het Waterlab:  node --test bronnen/waterlab/tests/warmte.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {maakWater, stap, warmte, M, L_S, C_W, smeltpunt, vloeibaar, temperatuurBij, positieBij} from '../../../site/natuurkunde/waterlab/warmte.js';

const verwarm = (S, sec) => { S.gas = true; for (let t = 0; t < sec; t++) stap(S, 1); };

test('ijs warmt op tot 0 °C en blijft 0 °C tot het gesmolten is', () => {
  const S = maakWater('ijs'); verwarm(S, 30);
  assert.equal(S.T, 0); assert.ok(S.ijs > 0 && S.ijs < M);
  verwarm(S, 200); assert.equal(S.ijs, 0); assert.ok(S.T > 0);
});

test('water blijft 100 °C tijdens koken en verdampt', () => {
  const S = maakWater('heet'); verwarm(S, 60);
  assert.equal(S.T, 100); const d = S.damp; verwarm(S, 60);
  assert.equal(S.T, 100); assert.ok(S.damp > d);
});

test('de brander gaat uit als er bijna geen water meer is', () => {
  const S = maakWater('koken'); verwarm(S, 3000);
  assert.equal(S.gas, false); assert.ok(S.droog); assert.ok(vloeibaar(S) >= 29.9);
});

test('zonder brander koelt heet water af naar kamertemperatuur', () => {
  const S = maakWater('heet'); for (let t = 0; t < 20000; t++) stap(S, 1);
  assert.ok(Math.abs(S.T - 20) < 1);
});

test('energie klopt: smelten kost 334 J per gram', () => {
  const S = maakWater('ijs0'); S.ijs = 10; S.T = 0; warmte(S, 5 * L_S);
  assert.ok(Math.abs(S.ijs - 5) < 1e-9); assert.equal(S.T, 0);
  warmte(S, 5 * L_S + 10 * C_W * M); assert.equal(S.ijs, 0); assert.ok(Math.abs(S.T - 10) < 1e-6);
});

test('zout verlaagt het smeltpunt: koudmakend mengsel zakt onder 0 °C', () => {
  const S = maakWater('ijs0'); S.zout = true; assert.equal(smeltpunt(S), -10);
  for (let t = 0; t < 200; t++) stap(S, 1);
  assert.ok(S.T < -5, 'temperatuur zakt onder 0 °C: ' + S.T);
});

test('ijken: lineaire schaal', () => {
  assert.equal(temperatuurBij(120, 20, 220), 50);
  assert.equal(positieBij(25, 20, 220), 70);
  assert.equal(temperatuurBij(0, 20, 220), -10);
});
