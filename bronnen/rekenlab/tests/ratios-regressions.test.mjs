import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills,ratioIds,v24Variants,coveragePolicies,defaults} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skillState,coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {ratioOracle} from './oracle-ratios.mjs';
const restore=p=>{const r=recover(structuredClone(p.snapshot()));assert.equal(r.warning,null);return r.practice;};
let serial=0;
const start=(p,ids,mode='adaptive',now=1000)=>p.start({skillIds:ids,mode,sessionId:'ratio-test-'+(++serial),seed:Math.imul(serial,2654435761)>>>0,now});
const answer=(p,good=true,now=1000)=>{const q=generate(p.next(now));return p.submit(q.questionId,good?ratioOracle(q):'onjuist',now);};

test('4A historie: 227.500 volledige 2.3.0-opgaven en 36 saves exact gelijk aan actuele main',()=>{
 const f=JSON.parse(readFileSync(new URL('./fixtures/v23-compat.json',import.meta.url))).fixtures[0],digest=createHash('sha256');let count=0;
 for(const [skillId,variants] of Object.entries(f.cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
  digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion:f.version}))+'\n');count++;
 }
 assert.equal(count,f.count);assert.equal(digest.digest('hex'),f.sha256);
 for(const snapshot of f.snapshots){let p=recover(structuredClone(snapshot));assert.equal(p.warning,null);p=p.practice;assert.deepEqual(generate(p.question()),generate(snapshot.session.pending));
  while(p.session.status==='active'){const q=generate(p.next(1000)),a=q.answer;const raw=a.kind==='graph'?{values:a.values,scale:{...q.data.bounds,xStep:1,yStep:1},points:a.points,line:[a.points[0],a.points.at(-1)]}:a.kind==='coordinates'?a.points:a.kind==='table'?a.values:a.kind==='sequence'?a.values.join(';'):a.kind==='remainder'?`${a.quotient} rest ${a.remainder}`:a.denominator?`${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`:a.kind==='fraction'&&a.simplified&&!a.value.includes('/')?a.value+'/1':a.value;
   assert.ok(p.submit(q.questionId,raw,1000).correct,JSON.stringify({skill:q.skillId,kind:a.kind,raw,answer:a}));p=restore(p);
  }
  assert.equal(p.summary().completedTen,true);assert.equal(p.session.generatorVersion,'2.3.0');assert.ok(validateResult(p.summary()));
 }
 for(const version of ['1.0.0','2.0.0','2.1.0','2.2.0','2.3.0'])for(const skillId of ratioIds)assert.throws(()=>generate({skillId,generatorVersion:version}));
});

test('4A runtime: 80.000 exacte vragen, alle vijf tiers en varianten, zonder antwoordlek',()=>{
 assert.equal(Object.keys(v24Variants).length,40);let count=0;
 for(const id of ratioIds)for(let tier=1;tier<=5;tier++){
  const structures=new Set();
  for(const variant of skills[id].variants)for(let seed=0;seed<2000;seed++){
   const q=generate({skillId:id,tier,variant,seed}),p=publicQuestion(q),expected=ratioOracle(q);
   assert.ok(check(q,expected).correct,JSON.stringify({id,tier,variant,seed,expected}));assert.deepEqual(generate(q),q);
   assert.deepEqual(q.features.evidenceSkills,[id]);assert.deepEqual(q.prerequisites,[]);
   for(const key of ['answer','patterns','feedbackPatterns','hints'])assert.equal(key in p,false);
   assert.equal(q.answer.hints.length,3);assert.ok(p.answerInstruction);structures.add(q.features.coverageKey);
   if(id==='rk.v.004'){assert.equal(check(q,q.answer.values[1]).correct,false);assert.equal(check(q,';'+q.answer.values[1]).correct,false);}
   for(const m of q.answer.misconceptions||[]){const raw=q.answer.kind==='sequence'?m.values.join(';'):m.values;const r=check(q,raw);assert.equal(r.correct,false);assert.equal(r.candidate,m.code);assert.ok(r.feedback);}
   count++;
  }
  assert.deepEqual([...structures].sort(),[...coveragePolicies[id].allowedStructures].sort());
 }
 console.log(`Verhoudingen: ${count} runtimevragen onafhankelijk exact gecontroleerd.`);
});

test('4A G1/G2/G3: doorstroming, hintstatus, verbeteringen, herstel en één primair beheersingsfeit',()=>{
 for(const id of ratioIds){let p=new Practice();start(p,[id]);const first=p.question();const hints=[p.hint()];p=restore(p);hints.push(p.hint(),p.hint());assert.equal(new Set(hints).size,3);
  answer(p,false);const before=structuredClone(p.learner);assert.ok(p.retry(first,ratioOracle(generate(first)),1000,'verbeter').correct);assert.deepEqual(p.learner,before);assert.equal(p.session.results[0].helped,true);p.abort();
  const tiers=new Set();
  for(let i=0;i<180;i++){if(p.session?.status!=='active')start(p,[id]);tiers.add(p.next(1000).tier);answer(p);if(i%9===0)p=restore(p);}
  assert.deepEqual([...tiers],[1,2,3,4,5]);assert.ok(p.learner.skills[id].mastered,id);const ledger=structuredClone(p.learner.firstMastery);assert.deepEqual(Object.keys(ledger),[id]);assert.deepEqual(Object.keys(p.learner.skills),[id]);p.abort();
  for(let i=0;i<10;i++){if(p.session?.status!=='active')start(p,[id]);answer(p,false);}assert.equal(p.learner.skills[id].mastered,false);p.abort();
  for(let i=0;i<100;i++){if(p.session?.status!=='active')start(p,[id]);answer(p);}
  assert.deepEqual(p.learner.firstMastery,ledger);p.abort();const later=1000+8*86400000;
  for(let i=0;i<30;i++){if(p.session?.status!=='active')start(p,[id],'adaptive',later);answer(p,true,later);if(i===1)p=restore(p);}
  assert.equal(p.learner.skills[id].review.status,'passed');assert.deepEqual(p.learner.firstMastery,ledger);
 }
});

test('4A ondersteuning en inhoudelijk bewijs: lager niveau, hints en één structuur zijn onvoldoende',()=>{
 for(const id of ratioIds){const p=new Practice(),state=skillState(p.learner,id);state.tier=4;start(p,[id],'support');
  for(let i=0;i<2;i++){assert.equal(p.next(1000).tier,3);answer(p);}assert.equal(p.next(1000).tier,4);assert.equal(p.session.pending.helped,false);
  p.hint();answer(p);assert.equal(p.next(1000).tier,3);p.abort();
  state.tier=5;state.evidenceVersion=2;
  for(const helped of [false,true]){state.history=Array.from({length:20},(_,i)=>({tier:5,correct:true,helped,variant:skills[id].variants[i%2],coverageKey:coveragePolicies[id].allowedStructures[0],contentKey:'uniek-'+i}));assert.equal(coverageSatisfied(state,defaults),false);}
  state.history=Array.from({length:20},(_,i)=>({tier:4,correct:true,helped:false,variant:skills[id].variants[i%2],coverageKey:coveragePolicies[id].allowedStructures[i%2],contentKey:'uniek-'+i}));assert.equal(coverageSatisfied(state,defaults),false);
 }
});

test('4A gemengde reeks: tien eerste antwoorden, idempotent, contract 1.0 en geen b.quantity-credit',()=>{
 let p=new Practice();start(p,ratioIds);for(let i=0;i<10;i++){const q=p.next(1000);p=restore(p);const row=answer(p);assert.deepEqual(p.submit(q.questionId,'ander antwoord',1000),row);}
 const s=p.summary();assert.ok(validateResult(s));assert.equal(s.completedTen,true);assert.equal(s.allTenCorrect,true);assert.deepEqual(restore(p).summary(),s);
 for(const id of ratioIds)assert.equal(p.learner.skills[id].history.length,s.results.filter(r=>r.skillId===id).length);
 assert.equal(p.learner.skills['b.quantity'],undefined);
});

test('4A herhaalde conceptuele fout: concrete feedback en geen verzonnen voorkennisroute',()=>{
 for(const id of ratioIds){const p=new Practice();start(p,[id]);
  for(let i=0;i<4;i++){
   const pending=p.next(1000);p.session.pending.variant=skills[id].variants[0];p.internal=null;
   const q=generate(p.session.pending),m=q.answer.misconceptions?.[0],pattern=q.patterns?.[0];
   const raw=m?(q.answer.kind==='sequence'?m.values.join(';'):m.values):pattern.value;
   const row=p.submit(pending.questionId,raw,1000);assert.equal(row.correct,false);assert.doesNotMatch(row.feedback,/undefined/);
   assert.equal(Object.keys(p.learner.planner.routes).length,0);
  }
 }
});
