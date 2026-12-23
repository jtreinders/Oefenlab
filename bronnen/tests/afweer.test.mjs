/* Afweer: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/afweer/model.js';
import { LEVELS } from '../../site/biologie/afweer/vragen.js';
import { controleerLab } from './biologie-lab.mjs';

const na = o => M.respons(o).filter(p => p.t >= M.TWEEDE), ziek = o => Math.max(...na(o).map(p => p.ziek)) > .5, top = o => Math.max(...na(o).map(M.totaal));
test('alleen geheugen tegen dezelfde ziekteverwekker beschermt in week 20', () => {
  for (const voor of ['infectie', 'vaccin']) { assert.ok(!ziek({ voor })); assert.ok(ziek({ voor, ander: true })); assert.ok(top({ voor }) > top({ voor: 'niets' }) + 1); }
  assert.ok(ziek({ voor: 'niets' }) && ziek({ voor: 'antiserum' })); assert.ok(M.respons({ voor: 'antiserum' })[0].oud > 2 && M.respons({ voor: 'vaccin' }).every(p => p.t > 19 || p.ziek === 0));
});
test('antibioticum selecteert, maar maakt niet resistent', () => { assert.ok(M.resistentie().at(-1) > .95); assert.ok(M.resistentie({ antibioticum: false }).at(-1) < .01); assert.equal(M.resistentie({ start: 0 }).at(-1), 0); assert.equal(M.groei(1, 120), 64); });
test('zonder T-helpercel vallen beide takken weg', () => { const a = M.keten('th'); assert.ok(!a.tc && !a.b && !a.plasma && a.apc); assert.ok(M.keten('tc').plasma && !M.keten('b').plasma && M.keten('b').tc); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
