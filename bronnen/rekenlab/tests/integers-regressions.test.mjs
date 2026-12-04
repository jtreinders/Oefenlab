import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills,integerIds,integerCoverage,prototypeSkills,v2Variants,v21Variants,defaults} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {newLearner,skillState,record,mastery,coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {check,patterns} from '../../../site/wiskunde/rekenlab/check.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {integerOracle} from './oracle-integers.mjs';
import {oracle as oldOracle} from './oracle-v2.mjs';
const oracle=q=>q.skillId.startsWith('rk.')?integerOracle(q):oldOracle(q);
const spec=JSON.parse(readFileSync(new URL('../../../overdracht/rekenlab-fase38/bouwronde1-specificatie.json',import.meta.url)));
const v2=JSON.parse(readFileSync(new URL('./fixtures/v2-compat.json',import.meta.url)));
const copy=p=>recover(JSON.parse(JSON.stringify(p.snapshot()))).practice;
let serial=0;
function answer(p,now=1000,correct=true){const q=generate(p.next(now));return p.submit(q.questionId,correct?oracle(q):'onjuist',now);}
function start(p,ids,seed=17,now=1000){p.start({skillIds:ids,seed,sessionId:'integer-'+(++serial),now});}
function carries(a,b){let carry=0,count=0;while(a||b||carry){const total=a%10+b%10+carry;carry=total>=10?1:0;count+=carry;a=Math.floor(a/10);b=Math.floor(b/10);}return count;}
function borrows(a,b){let borrow=0,count=0;while(a||b){const digit=a%10-b%10-borrow;borrow=digit<0?1:0;count+=borrow;a=Math.floor(a/10);b=Math.floor(b/10);}return count;}

test('1a: precies zes goedgekeurde IDs/varianten/tiers; overige bank niet actief',()=>{
 assert.equal(Object.keys(v21Variants).length,26);assert.equal(Object.keys(skills).length,169);assert.equal(Object.keys(prototypeSkills).length,20);
 assert.deepEqual(integerIds,spec.recommendedFirstRuntimeIds);
 for(const s of spec.skills.filter(s=>s.subround==='1a')){assert.deepEqual(skills[s.centralSkillId].variants,s.variants);assert.deepEqual(skills[s.centralSkillId].tiers,s.tiers.map(t=>t.description));assert.deepEqual(integerCoverage[s.centralSkillId],s.evidence.allowedCoverageKeys);assert.equal(defaults.coveragePolicies[s.centralSkillId].minStructures,s.evidence.minStructures);}
 assert.equal(v21Variants['rk.g.001'],undefined);for(const id of ['rk.g.002','rk.g.005'])assert.ok(skills[id]);
});
test('1a: 12.000 generatorgevallen met onafhankelijk orakel, randen, seedreplay en volledige structuurdekking',()=>{
 let count=0;const kinds=new Set();
 for(const id of integerIds)for(let tier=1;tier<=5;tier++){
  const structures=new Set(),contents=new Set(),forms=new Set();
  for(const variant of skills[id].variants)for(let i=0;i<200;i++){
   const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,params={skillId:id,tier,variant,seed,generatorVersion:'2.1.0'},q=generate(params),expected=integerOracle(q),where=JSON.stringify(params);
   assert.equal(q.generatorVersion,'2.1.0');assert.equal(check(q,expected).correct,true,where+': '+q.prompt+' -> '+expected);
   assert.deepEqual(generate(params),q);assert.deepEqual(generate({...params,features:q.features}),q);
   assert.equal(check(q,'onzin').correct,false);assert.equal('answer' in publicQuestion(q),false);assert.equal('patterns' in publicQuestion(q),false);
   for(const p of q.patterns){assert.ok(patterns[p.code],where+' ontbrekende feedback '+p.code);assert.equal(check(q,p.value).correct,false,where+' foutpatroon '+p.code);}
   assert.ok(integerCoverage[id].includes(q.features.coverageKey),where+' ongekende structuur');
   if(q.answer.kind==='choice'&&q.data.options){assert.ok(q.data.options.some(o=>o.value===expected));assert.equal(new Set(q.data.options.map(o=>o.value)).size,q.data.options.length);}
   if(q.answer.kind==='number'){assert.ok(Number.isInteger(+expected)&&+expected>=0,where);assert.equal(check(q,expected+',0').correct,true);assert.equal(check(q,(+expected+1).toString()).correct,false);}
   const d=q.data;
   if(id==='rk.g.003')assert.ok(d.n===undefined||d.n<10**(tier+1));
   if(id==='rk.g.004'&&d.shown)assert.equal(new Set(d.shown).size,d.shown.length);
   if(id==='rk.g.006'){assert.ok(d.n<=10**(tier+1));assert.equal(+expected%d.unit,0);assert.ok(Math.abs(+expected-d.n)<=d.unit/2);}
   if(['rk.g.007','rk.g.008','rk.g.009'].includes(id)){
    const visible=[d.left,d.right,d.total].filter(x=>x!==null).sort((a,b)=>a-b),shown=q.prompt.match(/\d+/g).map(Number).sort((a,b)=>a-b);assert.deepEqual(shown,visible,where+' tekst/data');
    const left=d.left??+expected,right=d.right??+expected,total=d.total??+expected;
    assert.equal(d.operation==='add'?left+right:left-right,total,where);
    if(id==='rk.g.007')assert.ok(Math.max(left,right,total)<=[5,10,20,20,20][tier-1],where);
    if(id==='rk.g.008'){assert.ok(total>20&&total<=[100,100,1000,10000,100000][tier-1],where);if(q.features.coverageKey==='no-carry')assert.equal(carries(left,right),0);if(q.features.coverageKey==='one-carry')assert.equal(carries(left,right),1);if(q.features.coverageKey==='chain-carry')assert.ok(carries(left,right)>=2);}
    if(id==='rk.g.009'){assert.ok(left>20&&left<=[100,100,1000,10000,100000][tier-1],where);if(q.features.coverageKey==='no-borrow')assert.equal(borrows(left,right),0);if(q.features.coverageKey==='one-borrow')assert.equal(borrows(left,right),1);if(q.features.coverageKey==='zero-chain-borrow')assert.ok(borrows(left,right)>=2);}
   }
   for(const k of ['contentKey','coverageKey','numberRange','operations','strategy','steps','conceptualComplexity','variant','representation','contextComplexity','prerequisiteSkills'])assert.ok(q.features[k]!==undefined,where+' '+k);
   structures.add(q.features.coverageKey);contents.add(q.features.contentKey);forms.add(q.answer.kind);kinds.add(q.answer.kind);count++;
  }
  const plan=spec.skills.find(s=>s.centralSkillId===id).tiers[tier-1];assert.deepEqual([...structures].sort(),[...plan.allowedCoverageKeys].sort(),id+' tier '+tier);
  assert.ok(contents.size>=6,id+' inhoud');
 }
 assert.equal(count,12000);assert.deepEqual([...kinds].sort(),['choice','number','sequence']);
});
test('1a: v2 43.000 historische tuples blijven exact gelijk; actieve oude sessies blijven v2',()=>{
 let count=0;const hash=createHash('sha256');
 for(const s of Object.values(prototypeSkills))for(let tier=1;tier<=5;tier++)for(const variant of v2Variants[s.id])for(let i=0;i<200;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,q=generate({skillId:s.id,tier,variant,seed,generatorVersion:'2.0.0'});hash.update(JSON.stringify(q)+'\n');count++;
 }
 assert.equal(count,v2.count);assert.equal(hash.digest('hex'),v2.sha256);
 for(const q of v2.samples)assert.deepEqual(generate(q),q);
 for(const snapshot of v2.snapshots){let p=recover(snapshot).practice;const before=p.question();assert.equal(before.generatorVersion,'2.0.0');answer(p);p=copy(p);assert.equal(p.next().generatorVersion,'2.0.0');p.abort();start(p,['a.mul']);assert.equal(p.question().generatorVersion,generatorVersion);}
 for(const id of integerIds)for(const version of ['1.0.0','2.0.0','0.1.0','9.9.9'])assert.throws(()=>generate({skillId:id,generatorVersion:version}));
});
test('1a H: herhaalde inhoud, hints, cosmetische keys en een tien-reeks geven geen beheersing',()=>{
 for(const id of integerIds){const learner=newLearner(),s=skillState(learner,id);s.tier=5;
  for(let i=0;i<40;i++){const q=generate({skillId:id,tier:5,variant:skills[id].variants[i%2],seed:42});q.features.contentKey='zelfde-geval';record(learner,q,{correct:true,candidate:null},false,i);}
  assert.equal(s.mastered,false,id);assert.equal(learner.firstMastery[id],undefined);
  s.history=Array.from({length:20},(_,i)=>({tier:5,correct:true,helped:false,variant:skills[id].variants[i%2],generatorVersion:'2.1.0',contentKey:'c'+i,coverageKey:'verhaal'+i}));assert.equal(coverageSatisfied(s),false,id+' cosmetisch');assert.equal(mastery(s),false);
  let p=new Practice();start(p,[id]);for(let i=0;i<10;i++){p.next();p.hint();answer(p);}assert.equal(p.summary().completedTen,true);assert.equal(p.learner.skills[id].mastered,false);assert.deepEqual(p.summary().firstMasteredSkills,[]);
 }
});
test('1a: gemengde sessieseeds bereiken volledig bewijs en bewaren één historisch eerste feit',()=>{
 for(const seed of [17,283,991]){
  let p=new Practice();const seen=Object.fromEntries(integerIds.map(id=>[id,new Set()]));
  for(let i=0;i<360;i++){
   if(p.session?.status!=='active')start(p,integerIds,seed+i);
   const q=p.next();seen[q.skillId].add(q.features.coverageKey);answer(p);if(i%7===0)p=copy(p);
  }
  for(const id of integerIds){assert.deepEqual([...seen[id]].sort(),[...integerCoverage[id]].sort());assert.ok(p.learner.firstMastery[id],id+' seed '+seed+' ontbrekend bewijs');assert.equal(p.learner.skills[id].tier,5);}
  const ledger=structuredClone(p.learner.firstMastery);
  p.abort();for(let i=0;i<60;i++){if(p.session?.status!=='active')start(p,integerIds,seed+i);answer(p,1000,false);}
  for(const id of integerIds)assert.equal(p.learner.skills[id].mastered,false);
  for(let i=0;i<360;i++){if(p.session?.status!=='active')start(p,integerIds,seed+i);answer(p);}
  assert.deepEqual(p.learner.firstMastery,ledger);
 }
});
test('1a G1/G3: ongelijke tiers, begrensde hulp/terugkeer, tien eerste antwoorden en stabiele exports',()=>{
 let p=new Practice();skillState(p.learner,'a.mul').tier=5;skillState(p.learner,'b.add').tier=3;
 start(p,['rk.g.008','a.mul','b.add'],113);const owners=[];
 for(let i=0;i<50;i++){
  if(p.session.status!=='active')start(p,['rk.g.008','a.mul','b.add'],113+i);
  const q=p.next();owners.push(p.session.pending.ownerSkillId);const row=answer(p,1000,q.skillId!=='rk.g.008'&&q.skillId!=='rk.g.007');
  assert.equal(row.skillId,q.skillId);assert.equal(row.difficultyRelation,p.session.results.at(-1).difficultyRelation);
  if(i%3===0)p=copy(p);
 }
 assert.ok(p.learner.skills['rk.g.007']);assert.ok(owners.filter(id=>id==='rk.g.008').length>=15);
 assert.equal(p.learner.skills['a.mul'].tier,5);assert.equal(p.learner.skills['rk.g.008'].tier,1);
 assert.ok(Object.values(p.learner.planner.routes).every(r=>r.attempts<=4));
 p.abort();start(p,integerIds,23);const issued=p.next(),full=generate(issued),before=copy(p).next();assert.deepEqual(issued,before);
 const row=answer(p);assert.deepEqual(p.submit(full.questionId,'fout',2000),row);assert.deepEqual(p.summary(),copy(p).summary());
 const active=p.summary().eventId;p=copy(p);assert.equal(p.summary().eventId,active);
 for(let i=1;i<10;i++)answer(p);
 const summary=p.summary();assert.equal(summary.completedTen,true);assert.equal(summary.results.length,10);assert.deepEqual(p.summary(),summary);assert.deepEqual(copy(p).summary(),summary);assert.ok(validateResult(summary));
});

test('1a: canonieke inhoud negeert presentatie en onbekendpositie; alle kleine getalfamilies bereikbaar',()=>{
 const families=new Set();
 for(let seed=0;seed<10000;seed++){
  for(const id of ['rk.g.007','rk.g.008','rk.g.009','rk.g.006']){
   const [a,b]=skills[id].variants.map(variant=>generate({skillId:id,tier:5,variant,seed}));assert.equal(a.features.contentKey,b.features.contentKey,id+' '+seed);
  }
  const q=generate({skillId:'rk.g.007',tier:5,variant:'direct-fact',seed}),d=q.data,value=+integerOracle(q),left=d.left??value,right=d.right??value;
  const parts=d.operation==='add'?[left,right]:[left-right,right];families.add(parts.sort((a,b)=>a-b).join(','));
 }
 let expected=0;for(let a=0;a<=20;a++)for(let b=a;a+b<=20;b++){assert.ok(families.has([a,b].join(',')),a+' '+b);expected++;}
 assert.equal(families.size,expected);assert.equal(expected,121);
});
test('1a: afrondingsranden en getalnotatie blijven exact via de gebruikte maker/corrector',async()=>{
 const {rondAf}=await import('../getalbegrip/rk-g-006-afronden.mjs');
 const cases=[[0,10,0],[4,10,0],[5,10,10],[6,10,10],[1499,1000,1000],[850,100,900],[999500,1000,1000000]];
 for(const [n,k,want] of cases)assert.equal(rondAf(n,k),want);
 for(const k of [10,100,1000,10000,100000])for(const m of [0,1,9])for(const delta of [-1,0,1]){
  const n=m*k+k/2+delta;assert.equal(rondAf(n,k),delta<0?m*k:(m+1)*k);
 }
 const q=generate({skillId:'rk.g.007',tier:5,seed:8});const expected=integerOracle(q);assert.equal(check(q,Number(expected)*2+'/2').correct,true);
 assert.equal(check(q,'').correct,false);assert.equal(check(q,'0').correct,expected==='0');
});
test('1a: G3-herhaling over sessies en herstel houdt huidig bewijs en eerste feiten gescheiden',()=>{
 for(const id of integerIds){let p=new Practice();
  for(let i=0;i<80;i++){if(p.session?.status!=='active')start(p,[id],i+13);answer(p);}
  assert.equal(p.learner.skills[id].mastered,true,id);const ledger=structuredClone(p.learner.firstMastery);p.abort();
  const due=1000+8*86400000;start(p,[id],81,due);answer(p,due,false);p=copy(p);
  assert.equal(p.learner.skills[id].review.status,'pending');assert.equal(p.learner.skills[id].review.failures,1);
  p.next(due);p.hint();answer(p,due);assert.equal(p.learner.skills[id].review.status,'pending');
  for(let i=0;i<50;i++){if(p.session.status!=='active')start(p,[id],90+i,due);answer(p,due);if(i%7===0)p=copy(p);}
  assert.equal(p.learner.skills[id].review.status,'passed',id);assert.deepEqual(p.learner.firstMastery,ledger);assert.ok(p.learner.skills[id].history.some(h=>h.generatorVersion===generatorVersion));
 }
});
test('1a: alle 26 geselecteerde vaardigheden blijven bereikbaar bij verschillende tiers en herhalingsprioriteit',()=>{
 const p=new Practice(),ids=Object.keys(v21Variants),counts=Object.fromEntries(ids.map(id=>[id,0]));
 ids.forEach((id,i)=>Object.assign(skillState(p.learner,id),{tier:i%5+1,mastered:true,masteredAt:0}));
 for(let i=0;i<130;i++){if(p.session?.status!=='active')start(p,ids,29+i,8*86400000);const q=p.next(8*86400000);counts[q.skillId]++;answer(p,8*86400000);}
 for(const [id,n] of Object.entries(counts))assert.ok(n>=3,id+' wordt verdrongen '+n);
});
test('1a: statische distributie is exact gelijk aan de canonieke bronbestanden',()=>{
 const files=['bouwronde1a/generators.mjs','getalbegrip/gemeenschappelijk.mjs','getalbegrip/rk-g-003-plaatswaarde.mjs','getalbegrip/rk-g-004-vergelijken-ordenen.mjs','getalbegrip/rk-g-006-afronden.mjs','optellen-aftrekken/gemeenschappelijk.mjs'];
 for(const name of files){let source=readFileSync(new URL('../'+name,import.meta.url),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');const dest=name.startsWith('bouwronde1a/')?'generators.mjs':name;
  source=source.replaceAll("'../getalbegrip/","'./getalbegrip/").replaceAll("'../optellen-aftrekken/","'./optellen-aftrekken/").replaceAll("'../../../site/wiskunde/rekenlab/","'../../");
  assert.equal(readFileSync(new URL('../../../site/wiskunde/rekenlab/getallen/'+dest,import.meta.url),'utf8').replace(/\r\n/g,'\n'),'// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.\n'+source);
 }
});

test('1a: alle 231 geordende kleine families in zes antwoordrollen, brute-force unieke oplossing',()=>{
 const seen=new Set();let generated=0;
 for(let seed=0;seed<50000;seed++)for(const variant of skills['rk.g.007'].variants){
  const q=generate({skillId:'rk.g.007',tier:5,variant,seed}),d=q.data,expected=+integerOracle(q),matches=[];
  for(let x=0;x<=20;x++){const left=d.left??x,right=d.right??x,total=d.total??x;if((d.operation==='add'?left+right:left-right)===total)matches.push(x);}
  assert.deepEqual(matches,[expected]);
  let a,b,role=q.features.coverageKey;
  if(d.operation==='add'){a=d.left===null||d.right===null?expected:d.left;b=d.left===null?d.right:d.right===null?d.left:d.right;if(role==='missing-addend')role+=d.left===null?'-left':'-right';}
  else{const left=d.left??expected,right=d.right??expected;a=left-right;b=right;}
  seen.add(role+':'+a+','+b);generated++;
 }
 let families=0;for(let a=0;a<=20;a++)for(let b=0;a+b<=20;b++){families++;for(const role of ['sum','difference','missing-addend-left','missing-addend-right','missing-minuend','missing-subtrahend'])assert.ok(seen.has(role+':'+a+','+b),role+' '+a+','+b);}
 assert.equal(families,231);assert.equal(generated,100000);
});
