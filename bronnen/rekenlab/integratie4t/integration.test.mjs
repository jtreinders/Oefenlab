import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { defaults, skills, v217Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';
import { round4tIds } from './runtime.mjs';
import { oplossing } from './orakel.mjs';

test('4T registreert uitsluitend de acht doelen naast de 94 bestaande 4S-vaardigheden', () => {
  assert.equal(generatorVersion, '2.18.0');
  assert.equal(Object.keys(v217Variants).length, 94);
  assert.deepEqual(Object.keys(skills).filter(id => !Object.hasOwn(v217Variants, id)).sort(), [...round4tIds].sort());
  for (const id of round4tIds) {
    assert.throws(() => generate({skillId:id,generatorVersion:'2.17.0'}));
    assert.ok(skills[id].prerequisites.every(prior => Object.hasOwn(skills,prior)));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.17.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('../historie/v217-baseline.json',import.meta.url)));
  assert.deepEqual(v217Variants,fixture.cohort);
  await verifyBaseline(fixture, true);
});

for (const skillId of round4tIds) {
  test(`${skillId} · generator en corrector toetsen openbare 4T-gegevens`, () => {
    for (const variant of skills[skillId].variants) for (let tier=1;tier<=5;tier++) for (let j=0;j<8;j++) {
      const q=generate({skillId,variant,tier,seed:Math.imul(j,2654435761)>>>0});
      const open=publicQuestion(q);
      for (const key of ['answer','patterns','hint','features']) assert.ok(!Object.hasOwn(open,key));
      assert.equal(check(q,oplossing(open)).correct,true);
      assert.equal(check(q,null).correct,false);
    }
  });
}

test('4T telt hulp en verbetering afzonderlijk en vraagt vers G3-bewijs', () => {
  const id = 'rk.g.001';
  let p = new Practice();
  let now = 1000;
  const eerste = p.start({skillIds:[id], seed:42, now});
  p.hint();
  const herstel = recover(p.snapshot());
  assert.equal(herstel.warning,null);
  p=herstel.practice;
  const fout=p.submit(eerste.questionId,{},now++);
  assert.equal(fout.helped,true);
  assert.equal(fout.correct,false);
  assert.equal(p.retry(eerste,oplossing(eerste),now++,'4t-verbetering').correct,true);
  assert.deepEqual(p.submit(eerste.questionId,oplossing(eerste),now++),fout);
  assert.equal(p.learner.skills[id].history.length,1);

  function oefen() {
    if (p.session.status!=='active') p.start({skillIds:[id],seed:now,now});
    const vraag=p.next(now);
    const result=p.submit(vraag.questionId,oplossing(vraag),now++);
    if (p.session.status==='completed') assert.ok(validateResult(p.summary()));
    return result;
  }

  for (let i=0;i<65&&!p.learner.skills[id].mastered;i++) assert.ok(oefen().correct);
  const staat=p.learner.skills[id];
  assert.ok(staat.mastered);
  const beheersing=p.learner.firstMastery[id];
  now+=8*86_400_000;
  if (p.session.status==='active') p.abort();
  p.start({skillIds:[id],seed:now,now});
  assert.equal(staat.review.status,'pending');
  assert.ok(!signalEvidence(staat,defaults,now,staat.review.startedAt).complete);
  for (let i=0;i<30&&staat.review.status!=='passed';i++) assert.ok(oefen().correct);
  assert.equal(staat.review.status,'passed');
  assert.deepEqual(p.learner.firstMastery[id],beheersing);
});
