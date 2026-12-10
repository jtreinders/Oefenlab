import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { defaults, skills, v217Variants, v218Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';
import { round4tIds } from './runtime.mjs';
import { oplossing } from './orakel.mjs';

test('4T registreert uitsluitend de acht doelen naast de 94 bestaande 4S-vaardigheden', () => {
  assert.equal(Object.keys(v217Variants).length, 94);
  assert.deepEqual(Object.keys(v218Variants).filter(id => !Object.hasOwn(v217Variants, id)).sort(), [...round4tIds].sort());
  for (const id of round4tIds) {
    assert.throws(() => generate({skillId:id,generatorVersion:'2.17.0'}));
    assert.ok(skills[id].prerequisites.every(prior => Object.hasOwn(skills,prior)));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.17.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('../historie/v217-baseline.json',import.meta.url)));
  assert.deepEqual(v217Variants,fixture.cohort);
  await verifyBaseline(fixture, '2.18.0');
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

test('Meetgrafieken wijzen verwisselde eenheden en tellen zonder schaal afzonderlijk aan',()=>{
 const seen=new Set();
 for(const tier of [1,3,5])for(let seed=0;seed<12;seed++){
  const q=generate({skillId:'rk.b.005',variant:'as-lezen',tier,seed});
  const goed=oplossing(publicQuestion(q));
  seen.add(goed.xeenheid);
  const v=q.data.round4t.visual;
  assert.ok(check(q,goed).correct);
  const fout=check(q,{...goed,xeenheid:goed.yeenheid,yeenheid:goed.xeenheid,ypunt:String(v.punt[1])});
  assert.equal(fout.correct,false);
  assert.equal(fout.components.xgrootheid,true);
  assert.equal(fout.components.ygrootheid,true);
  assert.match(fout.fieldFeedback.xeenheid,/eenheid van de andere as/);
  assert.match(fout.fieldFeedback.yeenheid,/eenheid van de andere as/);
  assert.match(fout.fieldFeedback.ypunt,/telt de roosterstappen/);
  assert.equal(goed.ypunt,goed.ypuntB);
  assert.ok(q.features.coverageSignals.includes('asgrootheden-en-eenheden'));
 }
 assert.ok(seen.size>1);
});

test('De corrector bewaart onafhankelijk bewijs voor grootheden en eenheden op assen',()=>{
 const p=new Practice();
 p.start({skillIds:['rk.b.005'],scope:['rk.b.005'],seed:42,now:1000});
 const signal='asgrootheden-en-eenheden';
 let sawReading=false;
 for(let i=0;i<10;i++){
  const q=p.next(1000+i);
  const goed=oplossing(q);
  const firstReading=q.variant==='as-lezen'&&!sawReading;
  if(firstReading){
   sawReading=true;
   const bad={...goed,xeenheid:goed.yeenheid,yeenheid:goed.xeenheid};
   assert.equal(p.submit(q.questionId,bad,1000+i).correct,false);
   assert.equal(p.retry(q,goed,1000+i,'grafiekverbetering').correct,true);
   assert.equal(p.learner.skills['rk.b.005'].signalLedger?.[signal]?.length??0,0);
  }else assert.ok(p.submit(q.questionId,goed,1000+i).correct);
 }
 assert.ok(p.learner.skills['rk.b.005'].signalLedger[signal].length>0);
 assert.ok(validateResult(p.summary()));
});

test('Grafiekopgaven uit generator 2.28.0 behouden hun eerdere vragen',()=>{
 const hash=createHash('sha256');
 for(const variant of ['as-lezen','as-kiezen'])for(const tier of [1,3,5]){
  hash.update(JSON.stringify(generate({skillId:'rk.b.005',variant,tier,seed:123456789,generatorVersion:'2.28.0'}))+'\n');
 }
 assert.equal(hash.digest('hex'),'5a15dc30258a6a8a83706334edd0771215f9920f0a74216c4c11490a103b802e');
});
