import {calibratedVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {generate, generatorVersion, publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {defaults, skills, v220SkillDefinitions, v219Variants, coveragePolicies} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {answerFor, verifyBaseline} from '../historie/baseline.mjs';
import {round4vIds, round4vVariants, round4vPolicies} from './runtime.mjs';
import {oplossingen} from './orakel.mjs';

test('4V voegt zes vaardigheden toe en breidt twee bestaande vormen uit', () => {
  assert.ok(calibratedVersion(generatorVersion));
  assert.equal(Object.keys(v219Variants).length, 109);
  assert.equal(Object.keys(v220SkillDefinitions).length, 115);
  assert.deepEqual(round4vIds.filter(id => Object.hasOwn(v219Variants, id)).sort(), ['rk.g.010', 'rk.g.014']);
  assert.deepEqual(Object.keys(v220SkillDefinitions).filter(id => !Object.hasOwn(v219Variants, id)).sort(),
    round4vIds.filter(id => !Object.hasOwn(v219Variants, id)).sort());
  assert.ok(!Object.hasOwn(v220SkillDefinitions, 'rk.m.001'));
  for (const id of round4vIds) {
    assert.deepEqual(skills[id].variants, [...v219Variants[id] ?? [], ...round4vVariants[id]]);
    for (const variant of round4vVariants[id]) assert.throws(() => generate({skillId: id, variant, generatorVersion: '2.19.0'}));
    assert.ok(skills[id].prerequisites.every(prior => Object.hasOwn(skills, prior)));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.19.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('../historie/v219-baseline.json', import.meta.url)));
  assert.deepEqual(v219Variants, fixture.cohort);
  await verifyBaseline(fixture, true);
});

for (const id of round4vIds) {
  test(id + ' controleert ieder zelfstandig antwoordveld en alle tier-vormen', () => {
    const gesignaleerd = new Set();
    for (const variant of round4vVariants[id]) for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < 24; i++) {
        const vraag = generate({skillId: id, variant, tier, seed: Math.imul(i + 1, 2654435761) >>> 0});
        const open = publicQuestion(vraag);
        assert.equal(open.generatorId, 'rekenlab.opgaven4v');
        for (const key of ['answer', 'feedbackPatterns', 'patterns', 'hint', 'features']) assert.ok(!Object.hasOwn(open, key));
        const geldig = oplossingen(open);
        assert.ok(geldig.length > 0);
        for (const antwoord of geldig) assert.equal(check(vraag, antwoord).correct, true);
        const [antwoord] = geldig;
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
    assert.ok(Object.keys(round4vPolicies[id].signalPolicy.signals).every(signaal => gesignaleerd.has(signaal)));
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
    assert.equal(practice.retry(eerste, answerFor(generate(eerste)), now++, '4v-verbetering').correct, true);
    assert.deepEqual(practice.submit(eerste.questionId, answerFor(generate(eerste)), now++), fout);
    assert.equal(practice.learner.skills[id].history.length, 1);

    function oefen() {
      if (practice.session.status !== 'active') practice.start({skillIds: [id], seed: now, now});
      const vraag = practice.next(now);
      const resultaat = practice.submit(vraag.questionId, answerFor(generate(vraag)), now++);
      assert.ok(resultaat.correct && !resultaat.helped);
      if (practice.session.status === 'completed') assert.ok(validateResult(practice.summary()));
    }
    const staat = practice.learner.skills[id];
    for (let i = 0; i < 100 && !staat.mastered; i++) oefen();
    assert.ok(staat.mastered);
    const bewijs = signalEvidence(staat, defaults, now);
    assert.ok(bewijs.complete);
    for (const signaal of Object.keys(round4vPolicies[id].signalPolicy.signals)) {
      assert.ok(!bewijs.missing.includes(signaal));
      assert.ok(Object.hasOwn(coveragePolicies[id].signalPolicy.signals, signaal));
    }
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

for (const id of ['rk.g.010', 'rk.g.014']) {
  test(id + ' behoudt het eerste 4U-feit bij de start van een 4V-reeks', () => {
    let old = new Practice();
    let now = 1000;
    for (let i = 0; i < 100 && !old.learner.skills[id]?.mastered; i++) {
      if (old.session?.status !== 'active') {
        old.start({skillIds: [id], seed: now, now});
        const snapshot = old.snapshot();
        Object.assign(snapshot.session, {generatorVersion: '2.19.0', pending: null});
        old = new Practice(snapshot.learner, snapshot.session);
      }
      const vraag = generate(old.next(now));
      assert.equal(v219Variants[id].includes(vraag.variant), true);
      assert.ok(old.submit(vraag.questionId, answerFor(vraag), now++).correct);
    }
    assert.ok(old.learner.skills[id].mastered);
    const eersteFeit = structuredClone(old.learner.firstMastery[id]);
    assert.ok(eersteFeit);

    const restored = recover(old.snapshot());
    assert.equal(restored.warning, null);
    const upgraded = restored.practice;
    upgraded.start({skillIds: [id], seed: now, now});
    assert.equal(upgraded.session.generatorVersion, generatorVersion);
    const staat = upgraded.learner.skills[id];
    const oudeBewijs = signalEvidence(staat, defaults, now);
    for (const signaal of Object.keys(round4vPolicies[id].signalPolicy.signals)) {
      assert.ok(oudeBewijs.missing.includes(signaal));
      assert.equal(oudeBewijs.counts[signaal], 0);
    }
    for (let i = 0; i < 100; i++) {
      if (upgraded.session.status !== 'active') upgraded.start({skillIds: [id], seed: now, now});
      const vraag = generate(upgraded.next(now));
      const resultaat = upgraded.submit(vraag.questionId, answerFor(vraag), now++);
      assert.ok(resultaat.correct);
      assert.equal(resultaat.adaptation.firstMastery, null);
      if (staat.mastered && signalEvidence(staat, defaults, now).complete) break;
    }
    assert.ok(staat.mastered);
    assert.ok(signalEvidence(staat, defaults, now).complete);
    assert.deepEqual(upgraded.learner.firstMastery[id], eersteFeit);
  });
}
