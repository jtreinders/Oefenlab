/* Zenuwstelsel en reflexen: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/zenuwstelsel/model.js';
import { LEVELS } from '../../site/biologie/zenuwstelsel/vragen.js';
import { STELSEL } from '../../site/biologie/zenuwstelsel/processen.js';
import { BELONING } from '../../site/biologie/zenuwstelsel/beloning.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('knippen: de reflex heeft gevoels- en bewegingszenuw nodig, geen hersenen', () => { const k = M.KNIP; assert.ok(!k.sens.schop && !k.mot.schop && k.boven.schop); assert.ok(k.mot.voel && !k.sens.voel && !k.boven.voel); assert.ok(k.sens.wil && !k.mot.wil && !k.boven.wil); });
test('uitval: boven de kruising de andere kant, eronder dezelfde kant', () => {
  assert.deepEqual(M.uitval('schors', 'links'), { 'arm-links': false, 'been-links': false, 'arm-rechts': true, 'been-rechts': true });
  assert.deepEqual(M.uitval('borst', 'links'), { 'arm-links': false, 'been-links': true, 'arm-rechts': false, 'been-rechts': false });
  assert.ok(Object.values(M.uitval('nek', 'beide')).every(Boolean)); assert.match(M.uitvalZin('schors', 'links'), /rechterarm en rechterbeen/); assert.match(M.uitvalZin('nek', 'rechts'), /rechterarm/); assert.match(M.uitvalZin('borst', 'beide'), /beide benen/);
});
test('rust en actie werken tegengesteld', () => { const r = M.autonoom(0), a = M.autonoom(1); assert.ok(r.hart === 60 && a.hart === 180 && r.pupil < a.pupil && r.lucht < a.lucht && r.darm > a.darm && r.speeksel > a.speeksel); assert.equal(M.autonoom(0, 'para').hart, 100); assert.equal(M.autonoom(1, 'ortho').hart, 100); assert.ok(Math.abs(M.tijd(1, 50, 1) - 20.5) < 1e-9); assert.equal(M.SCHORS.reduce((s, x) => s + x[1], 0), 100); });
test('bewegen: eerst premotorcortex, dan motorische schors; remcellen en houding hebben een eigen beeld', () => { const z = STELSEL.route.s.map(x => x[1]), i = z.findIndex(x => /premotorcortex/.test(x)), j = z.findIndex(x => /motorische schors geeft het bevel/.test(x)); assert.ok(i > 0 && j === i + 1); assert.equal(STELSEL.route.s[2][0], 6, 'stap 3 (herkennen) blijft op zijn plek'); assert.match(STELSEL.ganglia.s[2][1], /rem valt weg/i); assert.match(STELSEL.houding.s[2][1], /hersenstam/); assert.ok(M.GEBIED.premotor && M.GEBIED.motor); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(STELSEL)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging({ ...STELSEL, ...BELONING }), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/zenuwstelsel/beeld.js'), I = await import('../../site/biologie/zenuwstelsel/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: { ...STELSEL, ...BELONING } }) > 60);
});
