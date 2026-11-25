import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {generate, generatorVersion, publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {defaults, skills, v218Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {verifyBaseline} from '../historie/baseline.mjs';
import {round4uIds, round4uPolicies} from './runtime.mjs';
import {oplossing} from './orakel.mjs';

test('4U voegt zeven vrijgegeven vaardigheden toe aan 2.18.0', () => {
  assert.equal(generatorVersion, '2.19.0');
  assert.equal(Object.keys(v218Variants).length, 102);
  assert.deepEqual(Object.keys(skills).filter(id => !Object.hasOwn(v218Variants, id)).sort(), [...round4uIds].sort());
  assert.ok(!Object.hasOwn(skills, 'rk.m.001'));
  for (const id of round4uIds) {
    assert.throws(() => generate({skillId: id, generatorVersion: '2.18.0'}));
    assert.ok(skills[id].prerequisites.every(prior => Object.hasOwn(skills, prior)));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.18.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('../historie/v218-baseline.json', import.meta.url)));
  assert.deepEqual(v218Variants, fixture.cohort);
  await verifyBaseline(fixture, true);
});

for (const id of round4uIds) {
  test(id + ' controleert ieder zelfstandig antwoordveld en alle tier-vormen', () => {
    const gesignaleerd = new Set();
    for (const variant of skills[id].variants) for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < 24; i++) {
        const vraag = generate({skillId: id, variant, tier, seed: Math.imul(i + 1, 2654435761) >>> 0});
        const open = publicQuestion(vraag);
        assert.equal(open.generatorId, 'rekenlab.opgaven4u');
        for (const key of ['answer', 'feedbackPatterns', 'patterns', 'hint', 'features']) assert.ok(!Object.hasOwn(open, key));
        const antwoord = oplossing(open);
        assert.equal(check(vraag, antwoord).correct, true);
        for (const {id: veld} of open.data.fields) {
          const onvolledig = {...antwoord};
          delete onvolledig[veld];
          const fout = check(vraag, onvolledig);
          assert.equal(fout.correct, false);
          assert.equal(fout.components[veld], false);
        }
        for (const signaal of vraag.features.coverageSignals) gesignaleerd.add(signaal);
      }
    }
    assert.ok(Object.keys(round4uPolicies[id].signalPolicy.signals).every(signaal => gesignaleerd.has(signaal)));
  });

  test(id + ' registreert G1, G2 en vers G3-bewijs via dezelfde sessieroute', () => {
    let practice = new Practice();
    let now = 1000;
    const eerste = practice.start({skillIds: [id], seed: 42, now});
    practice.hint();
    const restored = recover(practice.snapshot());
    assert.equal(restored.warning, null);
    practice = restored.practice;
    const fout = practice.submit(eerste.questionId, {}, now++);
    assert.ok(fout.helped && !fout.correct);
    assert.equal(practice.retry(eerste, oplossing(eerste), now++, '4u-verbetering').correct, true);
    assert.deepEqual(practice.submit(eerste.questionId, oplossing(eerste), now++), fout);
    assert.equal(practice.learner.skills[id].history.length, 1);

    function oefen() {
      if (practice.session.status !== 'active') practice.start({skillIds: [id], seed: now, now});
      const vraag = practice.next(now);
      const resultaat = practice.submit(vraag.questionId, oplossing(vraag), now++);
      assert.ok(resultaat.correct && !resultaat.helped);
      if (practice.session.status === 'completed') assert.ok(validateResult(practice.summary()));
    }
    const staat = practice.learner.skills[id];
    for (let i = 0; i < 100 && !staat.mastered; i++) oefen();
    assert.ok(staat.mastered);
    const eersteBeheersing = practice.learner.firstMastery[id];
    now += 8 * 86_400_000;
    if (practice.session.status === 'active') practice.abort();
    practice.start({skillIds: [id], seed: now, now});
    assert.equal(staat.review.status, 'pending');
    assert.ok(!signalEvidence(staat, defaults, now, staat.review.startedAt).complete);
    for (let i = 0; i < 100 && staat.review.status !== 'passed'; i++) oefen();
    assert.equal(staat.review.status, 'passed');
    assert.deepEqual(practice.learner.firstMastery[id], eersteBeheersing);
  });
}
