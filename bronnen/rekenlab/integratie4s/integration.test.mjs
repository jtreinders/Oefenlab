import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { defaults, skills, v216Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { round4sIds, round4sPolicies } from './runtime.mjs';
import { oplossingen as opnieuw } from './orakel.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';

test('4S voegt acht eigen ontwerpdoelen aan het bestaande cohort toe', () => {
  assert.equal(generatorVersion, '2.17.0');
  assert.equal(Object.keys(v216Variants).length, 86);
  assert.equal(Object.keys(skills).length, 94);
  assert.deepEqual(Object.keys(skills).filter(id => !(id in v216Variants)).sort(), [...round4sIds].sort());
  for (const id of round4sIds) {
    assert.throws(() => generate({ skillId: id, generatorVersion: '2.16.0' }));
    assert.ok(skills[id].prerequisites.every(prior => prior in skills));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.16.0 (volledig)', async () => {
  const baseline = JSON.parse(readFileSync(new URL('../historie/v216-baseline.json', import.meta.url)));
  assert.deepEqual(v216Variants, baseline.cohort);
  await verifyBaseline(baseline, true);
});

for (const skillId of round4sIds) {
  for (const variant of skills[skillId].variants) for (let tier = 1; tier <= 5; tier++) {
    test(`4S ${skillId} ${variant} T${tier} · publiek model en centrale corrector`, () => {
      for (let i = 0; i < 16; i++) {
        const seed = Math.imul(i, 2654435761) >>> 0;
        const q = generate({ skillId, variant, tier, seed });
        const open = publicQuestion(q);
        for (const key of ['answer', 'patterns', 'hint', 'features']) assert.ok(!(key in open));
        for (const veld of open.data.fields) assert.ok(!('value' in veld || 'feedback' in veld));
        for (const antwoord of opnieuw(open)) {
          assert.equal(check(q, antwoord).correct, true, JSON.stringify({ skillId, variant, tier, seed, antwoord }));
          assert.equal(check(q, { ...antwoord, extra: 1 }).correct, false);
          for (const key of Object.keys(antwoord)) {
            const fout = check(q, { ...antwoord, [key]: 'nvt' });
            assert.equal(fout.components[key], false);
            assert.ok(fout.fieldFeedback[key]);
          }
        }
      }
    });
  }

  test(`4S ${skillId} · elk verplicht G2-signaal heeft twee verschillende passende opgaven`, () => {
    for (const [naam, policy] of Object.entries(round4sPolicies[skillId].signalPolicy.signals)) {
      const gevonden = new Set();
      for (let i = 0; i < 32; i++) {
        const q = generate({ skillId, tier: policy.tier, variant: policy.variant, seed: Math.imul(i, 2654435761) >>> 0 });
        if (q.features.coverageSignals.includes(naam)) gevonden.add(q.features.contentKey);
      }
      assert.ok(gevonden.size >= 2, `${skillId} ${naam}`);
    }
  });
}

test('Hulp, hervatting en verbeteren leveren geen zelfstandig eerste bewijs voor 4S', () => {
  const practice = new Practice();
  const vraag = practice.start({ skillIds: ['rk.m.020'], seed: 10, now: 1000 });
  practice.help();
  practice.hint();
  const { practice: hervat, warning } = recover(practice.snapshot());
  assert.equal(warning, null);
  assert.equal(hervat.session.pending.helped, true);
  assert.equal(hervat.session.pending.hintLevel, 1);
  const first = hervat.submit(vraag.questionId, {}, 1001);
  assert.equal(first.correct, false);
  const [antwoord] = opnieuw(vraag);
  assert.equal(hervat.retry(vraag, antwoord, 1002, 'verbetering').correct, true);
  assert.deepEqual(hervat.submit(vraag.questionId, antwoord, 1003), first);
  const staat = hervat.learner.skills[vraag.skillId];
  assert.equal(signalEvidence(staat, defaults, 1003).counts[vraag.variant], 0);
  for (let i = 1; i < 10; i++) {
    const volgende = hervat.next(1003 + i);
    assert.equal(hervat.submit(volgende.questionId, opnieuw(volgende)[0], 1003 + i).correct, true);
  }
  const resultaat = hervat.summary();
  assert.equal(resultaat.contractVersion, '1.0');
  assert.equal(resultaat.completedTen, true);
  assert.ok(validateResult(resultaat));
});

test('4S G3 vraagt verse kloksignalen na eerdere beheersing, met één beheersingsgebeurtenis', () => {
  const day = 86_400_000;
  const p = new Practice();
  const skillId = 'rk.m.020';
  let now = 1000;
  function oefen() {
    if (p.session?.status !== 'active') p.start({ skillIds: [skillId], seed: now, now });
    const q = p.next(now);
    return p.submit(q.questionId, opnieuw(q)[0], now++);
  }
  for (let i = 0; i < 65 && !p.learner.skills[skillId]?.mastered; i++) oefen();
  const staat = p.learner.skills[skillId];
  assert.ok(staat.mastered);
  const beheersing = p.learner.firstMastery[skillId];
  assert.ok(beheersing);
  now += 8 * day;
  if (p.session.status === 'active') p.abort();
  const eerste = p.start({ skillIds: [skillId], seed: now, now });
  const gestart = staat.review;
  assert.equal(gestart.status, 'pending');
  assert.equal(signalEvidence(staat, defaults, now, gestart.startedAt).complete, false);
  p.hint();
  const geholpen = p.submit(eerste.questionId, opnieuw(eerste)[0], now++);
  assert.equal(geholpen.adaptation.review.lastOutcome, 'helped');
  for (let i = 0; i < 30 && staat.review.status !== 'passed'; i++) assert.equal(oefen().correct, true);
  assert.equal(staat.review.status, 'passed');
  assert.ok(staat.review.evidence.every(event => event.at >= gestart.startedAt));
  assert.deepEqual(p.learner.firstMastery[skillId], beheersing);
});
