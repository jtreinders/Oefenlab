import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,defaults,v29Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {mastery} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {arithmeticIds,arithmeticPolicies} from './runtime.mjs';
import {solveVisible} from './orakel.mjs';
import {answer} from './antwoord.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
test('4L: bronhashes uit #419 horen bij de aangesloten canonieke makers; historisch cohort afgesloten',()=>{
 const review=JSON.parse(readFileSync(new URL('../bouwronde4j-review/review.json',import.meta.url)));
 for(const [file,expected]of Object.entries(review.sourceHashes))assert.equal(hash(readFileSync(new URL('../bouwronde4j/'+file,import.meta.url))),expected,file);
 assert.equal(review.overall.source,'GO');assert.equal(review.overall.production,'NO-GO');
 assert.equal(Object.keys(skills).length,Object.keys(v29Variants).length+arithmeticIds.length);assert.equal(generatorVersion,'2.10.0');
 for(const id of arithmeticIds)for(const version of ['1.0.0','2.0.0','2.1.0','2.2.0','2.3.0','2.4.0','2.5.0','2.6.0','2.7.0','2.8.0','2.9.0'])assert.throws(()=>generate({skillId:id,generatorVersion:version}));
 for(const id of arithmeticIds)for(const prerequisite of skills[id].prerequisites)assert.ok(skills[prerequisite]);
});
for(const id of arithmeticIds)test(`4L: ${id}, 5 tiers × 2 vormen, zichtbaar orakel en elk verplicht veld`,()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants)for(const seed of [0,17,187,0xffffffff]){
  const q=generate({skillId:id,tier,variant,seed}),p=publicQuestion(q),raw=answer(q),values=raw.split(';');
  assert.equal(check(q,raw).correct,true,JSON.stringify({id,tier,variant,seed,raw}));
  assert.deepEqual(generate(p),q);assert.equal(q.answer.hints.length,3);
  for(const name of ['answer','patterns','expected','solution','hints','features','hint'])assert.equal(name in p,false,name);
  for(let i=0;i<values.length;i++)for(const wrong of ['', '99999997','ongeldig']){
   const bad=[...values];bad[i]=wrong;const r=check(q,bad.join(';'));assert.equal(r.correct,false);assert.equal(r.components[p.data.fields[i].id],false);assert.ok(r.feedback.includes(p.data.fields[i].label));
  }
  assert.equal(check(q,raw+';0').correct,false);
  if(id!=='rk.g.026')for(let i=0;i<values.length;i++)if(values[i].includes('/')){const xs=[...values],[n,d]=xs[i].split('/').map(BigInt);xs[i]=`${2n*n}/${2n*d}`;assert.equal(check(q,xs.join(';')).correct,true);}
 }
});
test('4L: equivalente verkeerde noemer en onvereenvoudigde rest falen in echte hervatte sessies',()=>{
 for(const variant of skills['rk.g.026'].variants){
  let p=new Practice();p.start({skillIds:['rk.g.026'],sessionId:variant,now:1000});Object.assign(p.session.pending,{tier:4,variant,seed:17});p.internal=null;
  p=recover(p.snapshot()).practice;const q=generate(p.question()),good=answer(q),xs=good.split(';');
  if(variant==='naar-breuk'){const [n,d]=xs[0].split('/').map(BigInt);xs[0]=`${n*2n}/${d*2n}`;}else{const [n,d]=xs[2].split('/').map(BigInt);xs[2]=`${n*2n}/${d*2n}`;}
  const result=check(q,xs.join(';'));assert.equal(result.correct,false);assert.deepEqual(Object.fromEntries(Object.keys(result).map(k=>[k,p.submit(q.questionId,xs.join(';'),1001)[k]])),result);
  const first=structuredClone(p.session.results[0]);assert.equal(p.retry(q,good,1002,'fix').correct,true);assert.deepEqual(p.session.results[0],first);assert.equal(p.session.improvements[0].helped,true);assert.equal(signalEvidence(p.learner.skills[q.skillId],defaults,1002).complete,false);
 }
});
function respond(p,now,wrong=false,help=false){
 const q=generate(p.question());if(q.data.scale)p.representation('sequential');if(help)p.hint();
 return p.submit(q.questionId,wrong?'onjuist':arithmeticIds.includes(q.skillId)?answer(q):q.answer.value,now);
}
function walk(p,id,n,now=1000,mixed=false){
 for(let i=0;i<n;i++){if(!p.session||p.session.status!=='active')p.start({skillIds:mixed?[id,'a.mul']:[id],sessionId:`${id}:${now}:${i}`,now:now+i});else p.next(now+i);respond(p,now+i);}
 return p;
}
for(const id of arithmeticIds)test(`4L bewijs ${id}: verse G3, terugval, verval, gemengde selectie, hervatten en één eerste feit`,()=>{
 let p=walk(new Practice(),id,160),state=p.learner.skills[id];
 assert.equal(state.tier,5);assert.equal(state.mastered,true,JSON.stringify(signalEvidence(state,defaults,1200)));
 const fact=structuredClone(p.learner.firstMastery[id]);assert.ok(fact);assert.ok(validateResult(p.summary()));
 p=recover(p.snapshot()).practice;assert.equal(p.learner.skills[id].mastered,true);
 const later=8*86400000+10000;assert.equal(signalEvidence(state,defaults,later).complete,false);walk(p,id,180,later,true);
 state=p.learner.skills[id];assert.equal(state.review.status,'passed');assert.equal(state.mastered,true);assert.deepEqual(p.learner.firstMastery[id],fact);
 for(let i=0;i<3;i++){if(p.session.status!=='active')p.start({skillIds:[id],sessionId:`fall:${id}:${i}`,now:later+1000+i});else p.next(later+1000+i);if(p.question().skillId!==id){respond(p,later+1000+i);i--;continue;}respond(p,later+1000+i,true);}
 assert.equal(p.learner.skills[id].mastered,false);assert.equal(p.learner.skills[id].tier,4);assert.deepEqual(p.learner.firstMastery[id],fact);
 p.abort();p=recover(p.snapshot()).practice;walk(p,id,160,later+2000);assert.equal(p.learner.skills[id].mastered,true);assert.deepEqual(p.learner.firstMastery[id],fact);
});
test('4L bewijs: hoge antwoorden bewijzen geen lagere handelingen; lage antwoorden bewijzen geen hoge prestatie',()=>{
 for(const id of arithmeticIds){
  const policy=arithmeticPolicies[id].signalPolicy;
  const events=Object.entries(policy.signals).flatMap(([key,rule])=>[1,2].map(n=>({questionId:key+n,first:true,primaryEvidenceEligible:true,tier:rule.tier,at:1000,variant:rule.variant,correct:true,helped:false,contentKey:key+n,coverageKey:rule.variant,coverageSignals:[key]})));
  const state={skillId:id,tier:5,evidenceVersion:2,lastPractice:1000,history:events};
  assert.equal(mastery({...state,history:events.filter(h=>h.tier===5)}),false);
  assert.equal(mastery({...state,history:events.filter(h=>h.tier<5)}),false);
  for(const change of [{helped:true},{first:false},{primaryEvidenceEligible:false},{at:1001}])assert.equal(signalEvidence({...state,history:events.map(h=>({...h,...change}))},defaults,1000).complete,false);
  assert.equal(signalEvidence(state,defaults,1000,1001).complete,false);
  assert.equal(signalEvidence(state,defaults,1000+7*86400000).complete,true);
  assert.equal(signalEvidence(state,defaults,1001+7*86400000).complete,false);
 }
});
test('4L: bevroren 2.9.0-vraagmodellen en hervatte historische sessies (volledig)',async()=>{await import('./controleer-290.mjs');});
