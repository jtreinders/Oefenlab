import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills,readingIds,readingCoverage,v21Variants,v22Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check,patterns} from '../../../site/wiskunde/rekenlab/check.mjs';
import {parse,text} from '../../../site/wiskunde/rekenlab/rational.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {newLearner,record,skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {readingOracle} from './oracle-reading.mjs';import {integerOracle} from './oracle-integers.mjs';import {oracle as prototypeOracle} from './oracle-v2.mjs';
import {getalnaam} from '../getalbegrip/getalnamen.mjs';import {leesNaam} from '../getalbegrip/tests/orakel.mjs';
const old=JSON.parse(readFileSync(new URL('./fixtures/v21-compat.json',import.meta.url)));
const oracle=q=>readingIds.includes(q.skillId)?readingOracle(q):q.skillId.startsWith('rk.')?integerOracle(q):prototypeOracle(q);
const spec=JSON.parse(readFileSync(new URL('../../../overdracht/rekenlab-fase38/bouwronde1-specificatie.json',import.meta.url)));
let serial=0;const copy=p=>recover(JSON.parse(JSON.stringify(p.snapshot())));
const start=(p,ids,seed=9,now=1000)=>p.start({skillIds:ids,seed,sessionId:'reading-'+(++serial),now});
const answer=(p,ok=true,now=1000)=>{const q=p.next(now);return p.submit(q.questionId,ok?oracle(q):'onjuist',now);};
function assertPublic(q){
 const p=publicQuestion(q);for(const k of ['answer','patterns','hints','explanation','numbers','content','structure'])assert.equal(k in p,false,k);
 if(q.skillId==='rk.g.002')assert.deepEqual(Object.keys(p.data).sort(),p.variant==='word-to-number'?['words']:['n','options']);
 else{assert.deepEqual(Object.keys(p.data).sort(),['description','intervals','labels','marker','task']);for(const k of ['start','step','end','value','solution','answerIndex'])assert.equal(k in p.data,false,k);}
 assert.ok(q.answer.explanation);assert.equal(q.answer.hints.length,3);
}
test('1b: 10.000 cases, alle tiers/varianten, onafhankelijk orakel, afbakening en privé-antwoorden',()=>{
 let count=0;const cases=new Map();let sameCases=0;
 assert.equal(Object.keys(v22Variants).length,28);assert.deepEqual(readingIds,['rk.g.002','rk.g.005']);assert.equal(v22Variants['rk.g.001'],undefined);
 for(const id of readingIds){const plan=spec.skills.find(s=>s.centralSkillId===id);assert.deepEqual(skills[id].variants,plan.variants);assert.deepEqual(skills[id].tiers,plan.tiers.map(t=>t.description));
 for(let tier=1;tier<=5;tier++){
  const keys=new Set(),contents=new Set();
  for(const variant of skills[id].variants)for(let i=0;i<500;i++){
   const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,params={skillId:id,tier,variant,seed},q=generate(params),expected=readingOracle(q),where=JSON.stringify(params);
   assert.equal(q.generatorVersion,generatorVersion);assert.equal(check(q,expected).correct,true,where);assert.equal(check(q,'fout').correct,false);assert.deepEqual(generate(params),q);assertPublic(q);
   for(const p of q.patterns){assert.ok(patterns[p.code],where+' feedback '+p.code);assert.equal(check(q,p.value).correct,false,where+' juist foutpatroon '+p.code);}
   if(id==='rk.g.002'){
    const n=q.data.words?leesNaam(q.data.words):q.data.n;assert.ok(n>=0&&n<=[20,99,999,9999,999999][tier-1]);
    if(q.features.coverageKey==='small-name')assert.ok(n<=20);else if(q.features.coverageKey==='reversed-tens')assert.ok(n>20&&n<100&&n%10!==0);else assert.ok(n>=100);
    if(q.data.options){assert.equal(new Set(q.data.options.map(o=>o.value)).size,q.data.options.length);assert.equal(new Set(q.data.options.map(o=>o.label)).size,q.data.options.length);assert.equal(q.data.options.filter(o=>leesNaam(o.label)===n).length,1);assert.ok(q.data.options.every(o=>leesNaam(o.label)<=[20,99,999,9999,999999][tier-1]));}
   }else{
    const d=q.data,known=Object.entries(d.labels).filter(([,v])=>v!=='?').map(([i,v])=>[+i,v]),[[i1,v1],[i2,v2]]=known,step=(v2-v1)/(i2-i1),begin=v1-i1*step,end=begin+d.intervals*step;
    assert.ok(d.intervals<=21&&d.intervals>=2);assert.ok(Number.isInteger(step)&&step>0);assert.ok(begin>=0&&end<=[20,100,1000,10000,1000000][tier-1]);if(tier>=3)assert.ok(begin>0);
    assert.ok(known.every(([i,v])=>v===begin+i*step));if(tier===1)assert.equal(step,1);if(tier<=2){assert.equal(d.labels[0],begin);assert.equal(d.labels[d.intervals],end);}
    const k=d.task==='step'?'step':d.task==='mark'?d.marker:+Object.entries(d.labels).find(([,v])=>v==='?')[0];
    const canonical=JSON.stringify([begin,step,d.intervals,k]);if(cases.has(canonical)){sameCases++;assert.equal(q.features.contentKey,cases.get(canonical));}else cases.set(canonical,q.features.contentKey);
    assert.ok(d.description.includes(String(d.intervals)));for(const [i] of known)assert.ok(d.description.includes('streepje '+i));
   }
   keys.add(q.features.coverageKey);contents.add(q.features.contentKey);count++;
  }
  const wanted=id==='rk.g.002'?tier===1?['small-name']:tier===2?['small-name','reversed-tens']:readingCoverage[id]:tier<=2?['read-mark','missing-label']:readingCoverage[id];assert.deepEqual([...keys].sort(),[...wanted].sort());assert.ok(contents.size>=6);
 }}assert.equal(count,10000);assert.ok(sameCases>100);
});
test('1b: woordvormen tegen vaste referenties; dezelfde waarde is geen nieuwe inhoud in andere presentatie',()=>{
 const references={0:'nul',1:'één',12:'twaalf',21:'eenentwintig',23:'drieëntwintig',43:'drieënveertig',101:'honderdeen',1006:'duizend zes',4002:'vierduizend twee',12006:'twaalfduizend zes',100000:'honderdduizend',381000:'driehonderdeenentachtigduizend'};
 for(const [n,w] of Object.entries(references)){assert.equal(getalnaam(+n),w);assert.equal(leesNaam(w),+n);}
 for(let seed=0;seed<1000;seed++){const a=generate({skillId:'rk.g.002',tier:5,variant:'word-to-number',seed}),b=generate({skillId:'rk.g.002',tier:5,variant:'number-to-name-choice',seed});assert.equal(+readingOracle(a),b.data.n);assert.equal(a.features.contentKey,b.features.contentKey);}
});
test('1b: spaties strikt als duizendtalscheiding; breuken en decimaalpunt behouden hun betekenis',()=>{
 const values={'12 006':'12006','1 234 567':'1234567','1\u00a0234':'1234','1\u202f234\u202f567':'1234567','-12 006':'-12006','1 234,5':'2469/2','1 1/2':'3/2','-1 1/2':'-3/2','1,25':'5/4','12.006':'6003/500','1 234/567':'89/63'};
 for(const [input,want] of Object.entries(values))assert.equal(text(parse(input)),want,input);
 for(const bad of ['12 34','1 23 456','12  006','1\t234','1\n234','1 000 00','12 006abc','9'.repeat(81)])assert.equal(parse(bad),null,bad);
 const groupedChoice=generate({skillId:'rk.g.006',tier:5,variant:'choose-rounded',seed:8});const groupedValue=groupedChoice.answer.value.replace(/\B(?=(\d{3})+(?!\d))/g,' ');assert.equal(check(groupedChoice,groupedValue).correct,true);
 const q={answer:{kind:'number',value:'12006'},patterns:[],rules:{geometricTolerance:.12}};assert.equal(check(q,'12.006').correct,false);assert.equal(check(q,'12.006').candidate,'notation-thousands-point');
 for(const id of readingIds)for(let seed=0;seed<200;seed++){const q=generate({skillId:id,tier:5,variant:skills[id].variants[0],seed}),expected=readingOracle(q);assert.equal(check(q,expected.replace(/\B(?=(\d{3})+(?!\d))/g,' ')).correct,true);}
});
test('1b: 55.000 oude 2.1-tuples blijven exact gelijk; 2.2 houdt alle bestaande vraaginhoud gelijk',()=>{
 const digest=createHash('sha256');let count=0;
 for(const id of Object.keys(v21Variants))for(let tier=1;tier<=5;tier++)for(const variant of v21Variants[id])for(let i=0;i<200;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,p={skillId:id,tier,variant,seed,generatorVersion:'2.1.0'},q=generate(p);digest.update(JSON.stringify(q)+'\n');count++;
  if(i<50){const current=generate({...p,generatorVersion:'2.2.0'});assert.deepEqual({...q,questionId:current.questionId,generatorVersion:'2.2.0'},current);}
 }
 assert.equal(count,old.count);assert.equal(count,55000);assert.equal(digest.digest('hex'),old.sha256);for(const q of old.samples)assert.deepEqual(generate(q),q);
 for(const s of old.snapshots){const r=recover(s);assert.equal(r.warning,null);const p=r.practice;assert.equal(p.question().generatorVersion,'2.1.0');answer(p);const restored=copy(p);assert.equal(restored.warning,null);assert.equal(restored.practice.next().generatorVersion,'2.1.0');p.abort();start(p,['rk.g.002']);assert.equal(p.question().generatorVersion,generatorVersion);}
 for(const id of readingIds)for(const version of ['1.0.0','2.0.0','2.1.0','0.1.0','9.9.9'])assert.throws(()=>generate({skillId:id,generatorVersion:version}));
});
test('1b: hintlagen/telhulp zijn ondersteuning; uitleg pas na beoordeling en hervatten behoudt hintniveau',()=>{
 for(const id of readingIds){let p=new Practice();start(p,[id],8);const issued=p.question();assert.equal('answer' in issued,false);const hints=[p.hint()];p=copy(p).practice;hints.push(p.hint(),p.hint(),p.hint());assert.equal(hints[2],hints[3]);assert.ok(new Set(hints).size>=2);assert.equal(p.session.pending.helped,true);assert.equal(p.session.pending.hintLevel,2);
  const result=answer(p);assert.equal(result.helped,true);assert.ok(result.feedback.includes('Uitleg:'));assert.ok(result.correct);assert.equal(result.adaptation.firstMastery,null);assert.equal(p.session.results.length,1);
  const history=structuredClone(p.learner);assert.equal(p.retry(issued,'fout',1000,'retry-reading').correct,false);assert.deepEqual(p.learner,history);
  p.next();p.help();p=copy(p).practice;const row=answer(p);assert.equal(row.helped,true);assert.equal(p.session.results.length,2);
 }
});
test('1b H: dezelfde inhoud en succes met hulp leveren geen voortijdige beheersing',()=>{
 for(const id of readingIds){const learner=newLearner(),s=skillState(learner,id);s.tier=5;
  for(let i=0;i<40;i++){const q=generate({skillId:id,tier:5,variant:skills[id].variants[i%2],seed:11});record(learner,q,{correct:true,candidate:null},false,i);}
  assert.equal(s.mastered,false);assert.equal(learner.firstMastery[id],undefined);
  const p=new Practice();start(p,[id]);for(let i=0;i<10;i++){p.next();p.help();answer(p);}assert.equal(p.summary().completedTen,true);assert.deepEqual(p.summary().firstMasteredSkills,[]);
 }
});
test('1b: gemengde nieuwe/26 oude skills, onderbrekingen, verlies/herwinnen, herhaling en eerste feiten',()=>{
 for(const seed of [17,283,991]){let p=new Practice();
  for(let i=0;i<120;i++){if(p.session?.status!=='active')start(p,readingIds,seed+i);answer(p);if(i%7===0){const r=copy(p);assert.equal(r.warning,null);p=r.practice;}}
  for(const id of readingIds)assert.ok(p.learner.firstMastery[id],id+' '+seed);
  const ledger=structuredClone(p.learner.firstMastery);p.abort();
  for(let i=0;i<30;i++){if(p.session.status!=='active')start(p,readingIds,seed+i);answer(p,false);}for(const id of readingIds)assert.equal(p.learner.skills[id].mastered,false);
  for(let i=0;i<120;i++){if(p.session.status!=='active')start(p,readingIds,seed+i);answer(p);}
  assert.deepEqual(p.learner.firstMastery,ledger);p.abort();const due=1000+8*86400000;
  for(let i=0;i<60;i++){if(p.session.status!=='active')start(p,readingIds,seed+i,due);answer(p,true,due);}
  for(const id of readingIds)assert.equal(p.learner.skills[id].review.status,'passed');assert.deepEqual(p.learner.firstMastery,ledger);
 }
 let p=new Practice(),ids=Object.keys(v22Variants),seen=new Set();skillState(p.learner,'a.mul').tier=5;skillState(p.learner,'rk.g.002').tier=1;
 for(let i=0;i<140;i++){if(p.session?.status!=='active')start(p,ids,15+i);const q=p.next();seen.add(q.skillId);const row=answer(p,q.skillId!=='rk.g.002');if(q.skillId==='rk.g.002')assert.equal(row.skillId,'rk.g.002');if(i%9===0)p=copy(p).practice;}
 assert.equal(seen.size,28);assert.equal(p.learner.skills['a.mul'].tier,5);assert.equal(p.learner.skills['rk.g.002'].tier,1);
 p.abort();start(p,['rk.g.002','rk.g.005','rk.g.008','b.add']);const q=p.question();const first=answer(p);assert.deepEqual(p.submit(q.questionId,'anders'),first);const active=p.summary();assert.deepEqual(copy(p).practice.summary(),active);for(let i=1;i<10;i++)answer(p);const summary=p.summary();assert.ok(validateResult(summary));assert.equal(summary.completedTen,true);assert.equal(summary.results.length,10);assert.deepEqual(p.summary(),summary);assert.deepEqual(copy(p).practice.summary(),summary);
});
test('1b: tien nieuwe bronbestanden blijven exact gelijk aan statische distributie',()=>{
 const files=['bouwronde1b/generators.mjs','getalbegrip/getalnamen.mjs','getalbegrip/rk-g-002-lezen-schrijven.mjs','getalbegrip/rk-g-005-getallenlijn.mjs'];
 for(const name of files){let s=readFileSync(new URL('../'+name,import.meta.url),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');const dest=name.startsWith('bouwronde1b/')?'reading.mjs':name;s=s.replaceAll("'../getalbegrip/","'./getalbegrip/").replaceAll("'../optellen-aftrekken/","'./optellen-aftrekken/").replaceAll("'../../../site/wiskunde/rekenlab/","'../../");assert.equal(readFileSync(new URL('../../../site/wiskunde/rekenlab/getallen/'+dest,import.meta.url),'utf8').replace(/\r\n/g,'\n'),'// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.\n'+s);}
});
