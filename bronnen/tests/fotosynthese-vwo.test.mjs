/* Fotosynthese van dichtbij: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/fotosynthese-vwo/model.js';
import { LEVELS } from '../../site/biologie/fotosynthese-vwo/vragen.js';
import { FOTO } from '../../site/biologie/fotosynthese-vwo/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('beperkende factor: de laagste grens telt en stijgt nooit door een andere factor', () => { assert.deepEqual(M.beperkend(20, 800, 25), ['licht']); assert.deepEqual(M.beperkend(90, 300, 25), ['co2']); assert.deepEqual(M.beperkend(90, 1000, 9), ['temperatuur']); for (let L = 0; L < 100; L += 5) assert.ok(M.bruto(L + 5, 400, 20) >= M.bruto(L, 400, 20)); assert.equal(M.bruto(0, 400, 20), 0); assert.ok(M.bruto(100, 1200, 30) <= M.MAX && M.warm(30) === 1 && M.warm(45) === 0); });
test('compensatiepunt: netto is nul', () => { for (const T of [10, 20, 28]) assert.ok(Math.abs(M.netto(M.compensatie(T), 800, T)) < 1e-9); assert.ok(M.dag(5.5).b < 3 && M.dag(6).b > 3 && M.dag(2).b === 0); });
test('aantallen volgens Binas 69C', () => { assert.deepEqual(M.perCO2(6), { atp: 18, nadph: 12, g3p: 2, glucose: 1 }); assert.deepEqual(M.licht(2), { fotonen: 8, elektronen: 4, water: 2, o2: 1 }); });
test('pigmenten: blauw en rood wel, groen niet', () => { assert.ok(M.vangt(430) > 60 && M.vangt(660) > 60 && M.vangt(550) < 10); const f = k => M.PIGMENT[k][2]; assert.ok(f('a')(430) > f('b')(430) && f('c')(480) > f('b')(480) && f('c')(480) > f('a')(480) && f('c')(660) < 1 && f('a')(660) > f('b')(660)); assert.equal(M.kleurnaam(550), 'groen'); });
test('storing: zonder elektronenstroom geen O₂ en geen NADPH', () => { for (const [k, u] of Object.entries(M.UITVAL)) assert.equal(u.o2, u.nadph, k); assert.equal(M.UITVAL.lek.atp, 0); assert.equal(M.beste('heet'), 'C4'); assert.equal(M.beste('koel'), 'C3'); assert.equal(M.beste('droog'), 'CAM'); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(FOTO)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(FOTO), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/fotosynthese-vwo/beeld.js'), I = await import('../../site/biologie/fotosynthese-vwo/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: FOTO }) > 60);
});
test('voedingselementen en bloemkleur', () => { for (const [k, v] of Object.entries(M.VOEDING)) if (k) assert.ok(v.n && v.als && v.voor && v.zie && ['macro', 'micro'].includes(v.soort), k); assert.equal(new Set(Object.values(M.VOEDING).map(v => v.zie)).size, 7); const rgb = p => M.anthocyaan(p).match(/\d+/g).map(Number); assert.ok(rgb(3)[0] > rgb(3)[2] && rgb(7)[2] > rgb(7)[0]); });
