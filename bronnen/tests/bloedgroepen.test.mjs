/* Bloedgroepen en transplantatie: regels, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/bloedgroepen/model.js';
import { LEVELS } from '../../site/biologie/bloedgroepen/vragen.js';
import { BLOEDGROEP } from '../../site/biologie/bloedgroepen/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

const alle = M.GROEPEN.flatMap(g => [true, false].map(d => ({ g, d })));
test('niemand heeft antistoffen tegen eigen antigeen en eigen bloed past altijd', () => { for (const x of alle) { for (const k of ['A', 'B']) assert.notEqual(M.antigenen(x.g)[k], M.antistoffen(x.g)[k]); assert.ok(M.past(x, x).ok && M.past(x, x, 'plasma').ok); } });
test('transfusieregels', () => {
  const kan = (d, o, s) => M.past(d, o, s).ok; for (const o of alle) { assert.ok(kan({ g: '0', d: false }, o)); assert.ok(kan(o, { g: 'AB', d: true })); assert.ok(kan({ g: 'AB', d: true }, o, 'plasma')); assert.ok(kan(o, { g: '0', d: true }, 'plasma')); }
  assert.ok(!kan({ g: 'A', d: true }, { g: 'B', d: true }) && !kan({ g: 'A', d: true }, { g: '0', d: true }) && !kan({ g: '0', d: true }, { g: '0', d: false })); assert.equal(alle.filter(d => kan(d, { g: '0', d: false })).length, 1);
});
test('verdeling telt op tot 100', () => { assert.ok(Math.abs(M.som(M.NL) - 100) < 1e-9); assert.equal(M.som(M.geschikt({ g: 'AB', d: true })), M.som(M.NL)); });
test('overerving', () => { assert.deepEqual(M.kruis('A0', 'B0').kans, { AB: 25, A: 25, B: 25, 0: 25 }); assert.deepEqual(M.kruis('AB', '00').kans, { A: 50, B: 50 }); assert.deepEqual(M.kruis('00', '00').kans, { 0: 100 }); for (const m of M.TYPEN) for (const v of M.TYPEN) { const q = M.kruis(m, v); assert.equal(Object.values(q.kans).reduce((a, b) => a + b), 100); q.kinderen.forEach(k => assert.ok(M.TYPEN.includes(k), k)); } });
test('HLA: een kwart gelijk, half, een kwart niet', () => { for (let i = 0; i < 4; i++) assert.deepEqual([0, 1, 2, 3].map(j => M.gelijk(i, j)).sort(), [0, 1, 1, 2]); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(BLOEDGROEP)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(BLOEDGROEP), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/bloedgroepen/beeld.js'), I = await import('../../site/biologie/bloedgroepen/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: BLOEDGROEP }) > 60);
});
