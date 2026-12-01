import test from 'node:test';
import assert from 'node:assert/strict';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {newLearner,skillState,record,mastery} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';

// Hier gaat het om planning en bewijs, niet om opnieuw de rekenorakels testen.
function answer(q){const a=q.answer;if(a.denominator){const [n,d=1]=a.value.split('/').map(Number);return `${n*a.denominator/d}/${a.denominator}`;}return a.value;}
function restore(p){const s=JSON.parse(JSON.stringify(p.snapshot()));return new Practice(s.learner,s.session);}
let serial=0;
function play(p,n,{ids=['a.mul'],mode='adaptive',respond=()=>({correct:true}),at=1000}={}){
 const rows=[];
 for(let i=0;i<n;i++){
  if(p.session?.status!=='active')p.start({skillIds:ids,mode,seed:Math.imul(++serial,2654435761)>>>0,sessionId:`g1-${serial}`,now:at});
  const q=generate(p.next(at)),choice=respond(q,i,p);
  if(choice.hint)p.hint();
  const row=p.submit(q.questionId,choice.correct?answer(q):'onjuist',at);
  assert.deepEqual(p.submit(q.questionId,'dubbel'),row);
  rows.push(row);
 }
 return rows;
}

test('G1: 1.200 zelfstandige successen houden variatie en beheersing, ook na hervatten',()=>{
 let p=new Practice();const rows=[];
 for(let i=0;i<12;i++){rows.push(...play(p,100));p=restore(p);}
 assert.equal(rows.length,1200);
 for(let i=100;i<rows.length;i+=20)assert.equal(new Set(rows.slice(i,i+20).map(r=>r.variant)).size,2);
 assert.ok(rows.slice(40).every(r=>r.adaptation.decision!=='promote'&&r.tier===5));
 assert.equal(p.learner.skills['a.mul'].history.length,100);
 assert.equal(p.learner.skills['a.mul'].mastered,true);
 assert.equal(rows.filter(r=>r.adaptation.firstMastery).length,1);
});

test('G1: oude historie van honderd antwoorden kiest na migratie de volgende variant',()=>{
 const learner=newLearner(),s=skillState(learner,'a.mul');
 s.history=Array.from({length:100},()=>({variant:'direct'}));
 const p=new Practice(learner);p.start({skillIds:['a.mul'],sessionId:'old-history'});
 assert.equal(p.question().variant,'context');
 const restored=restore(p);assert.deepEqual(restored.question(),p.question());
 play(restored,1);assert.equal(restored.next().variant,'direct');
});

test('G1: ondersteuningsmodus bouwt via zelfstandige herchecks op tot tier 5',()=>{
 let p=new Practice();const rows=[];
 for(let i=0;i<12;i++){rows.push(...play(p,10,{mode:'support'}));p=restore(p);}
 assert.ok(rows.some(r=>r.difficultyRelation==='below'));
 assert.ok(rows.some(r=>r.tier===5&&r.difficultyRelation==='appropriate'));
 assert.equal(p.learner.skills['a.mul'].tier,5);
 assert.equal(p.learner.skills['a.mul'].mastered,true);
 assert.ok(rows.filter(r=>r.adaptation.decision==='promote').every(r=>r.difficultyRelation==='appropriate'));
});

test('G1: hints bewijzen geen voorkennis of geslaagde zelfstandige hercheck',()=>{
 const p=new Practice();skillState(p.learner,'a.mul').tier=4;
 const rows=play(p,30,{mode:'support',respond:()=>({correct:true,hint:true})});
 assert.ok(rows.every(r=>[3,4].includes(r.tier)&&r.helped));assert.ok(rows.some(r=>r.tier===4));assert.equal(p.learner.skills['a.mul'].tier,4);
 assert.equal(p.learner.skills['a.mul'].mastered,false);
 play(p,2,{mode:'support'});assert.equal(p.next().tier,4);
 const q=p.question();p.hint();p.submit(q.questionId,answer(generate(q)),1000);
 assert.equal(p.next().tier,3);
});

test('G1: lagere tiers leveren geen doel-tier-beheersing of promotie',()=>{
 const learner=newLearner(),s=skillState(learner,'a.mul');s.tier=4;
 for(let i=0;i<30;i++)record(learner,generate({skillId:'a.mul',tier:3,variant:skills['a.mul'].variants[i%2],seed:i}),{correct:true,candidate:null},false,1000);
 assert.equal(s.tier,4);assert.equal(s.mastered,false);assert.equal(mastery(s),false);
 assert.deepEqual(learner.firstMastery,{});
});

test('G1: voorvaardigheid keert na twee zelfstandige successen terug op eigen niveau',()=>{
 const p=new Practice();skillState(p.learner,'b.add').tier=4;skillState(p.learner,'b.equivalent').tier=2;
 play(p,3,{ids:['b.add'],respond:()=>({correct:false})});
 const before=structuredClone(p.learner.skills['b.add']);
 const rows=play(p,2,{ids:['b.add']});assert.ok(rows.every(r=>r.skillId==='b.equivalent'));
 assert.deepEqual(p.learner.skills['b.add'],before);
 const q=p.next();assert.equal(q.skillId,'b.add');assert.equal(q.tier,3);assert.equal(p.session.pending.difficultyRelation,'appropriate');
 const restored=restore(p);assert.deepEqual(restored.question(),q);
 const row=play(restored,1,{ids:['b.add']})[0];assert.equal(row.skillId,'b.add');
 assert.equal(restored.learner.planner.routes['b.add'],undefined);
});

test('G1: blijvend falende voorvaardigheid is begrensd en veroorzaakt geen recursieve keten',()=>{
 const p=new Practice();const rows=play(p,160,{ids:['b.add'],respond:()=>({correct:false})});
 assert.ok(rows.every(r=>['b.add','b.equivalent'].includes(r.skillId)));
 let run=0,original=0;for(const r of rows){if(r.skillId==='b.add'){run=0;original++;}else{run++;assert.ok(run<=4);}}
 assert.ok(original>=40);assert.equal(p.learner.skills['b.add'].mastered,false);
});

test('G1: hints op voorvaardigheid tellen niet als succes; na begrensde hulp toch hercheck',()=>{
 const p=new Practice();play(p,3,{ids:['b.add'],respond:()=>({correct:false})});
 play(p,2,{ids:['b.add'],respond:()=>({correct:true,hint:true})});
 assert.equal(p.next().skillId,'b.equivalent');
 play(p,2,{ids:['b.add'],respond:()=>({correct:true,hint:true})});
 assert.equal(p.next().skillId,'b.add');
});

test('G1: routes en hercheck over reeksgrens, afbreken, selectie wisselen en hervatten',()=>{
 let p=new Practice();play(p,7,{ids:['b.add']});play(p,3,{ids:['b.add'],respond:()=>({correct:false})});
 assert.equal(p.summary().completedTen,true);p=restore(p);
 play(p,1,{ids:['b.add']});assert.equal(p.session.results[0].skillId,'b.equivalent');
 p.abort();const aborted=p.summary();assert.equal(aborted.completedTen,false);assert.equal(aborted.results.length,1);
 p=restore(p);play(p,10,{ids:['a.mul']});
 p.start({skillIds:['b.add'],sessionId:'return-after-other-selection'});assert.equal(p.question().skillId,'b.equivalent');
 p=restore(p);play(p,1,{ids:['b.add']});
 const returned=p.next();assert.equal(returned.skillId,'b.add');
 p.abort();p=restore(p);p.start({skillIds:['b.add'],sessionId:'return-after-abort'});
 assert.equal(p.question().skillId,'b.add');
});

test('G1: oude opgeslagen hulproute en terugkeermarkering blijven bruikbaar',()=>{
 const learner=newLearner();learner.supportRoute={original:'b.add',prerequisite:'b.equivalent',correct:1};
 let p=new Practice(learner);p.start({skillIds:['b.add'],sessionId:'legacy-route'});
 assert.equal(p.question().skillId,'b.equivalent');play(p,1,{ids:['b.add']});assert.equal(p.next().skillId,'b.add');
 const legacy=newLearner();legacy.returnTo='b.add';p=new Practice(legacy);
 p.start({skillIds:['b.add'],sessionId:'legacy-return'});assert.equal(p.question().skillId,'b.add');
 // Ook een oude actieve opgave zonder ownerSkillId/routePhase moet hervatten.
 const old=new Practice();old.start({skillIds:['b.add'],sessionId:'legacy-pending'});
 for(let i=0;i<3;i++){const q=old.next();old.submit(q.questionId,'onjuist');}
 old.next();const snap=old.snapshot();delete snap.learner.planner;
 snap.learner.supportRoute={original:'b.add',prerequisite:'b.equivalent',correct:1};
 snap.session.support=snap.learner.supportRoute;delete snap.session.pending.ownerSkillId;delete snap.session.pending.routePhase;
 p=new Practice(snap.learner,snap.session);play(p,1,{ids:['b.add']});assert.equal(p.next().skillId,'b.add');
});

test('G1: twee verschillende hulproutes overschrijven elkaar niet',()=>{
 let p=new Practice();play(p,6,{ids:['b.add','c.fill'],respond:()=>({correct:false})});
 assert.deepEqual(Object.keys(p.learner.planner.routes).sort(),['b.add','c.fill']);
 p=restore(p);const rows=play(p,8,{ids:['b.add','c.fill']});
 assert.equal(rows.filter(r=>r.skillId==='b.equivalent').length,2);
 assert.equal(rows.filter(r=>r.skillId==='c.read').length,2);
 const returned=rows.filter(r=>['b.add','c.fill'].includes(r.skillId));
 assert.deepEqual([...new Set(returned.map(r=>r.skillId))].sort(),['b.add','c.fill']);
 assert.deepEqual(p.learner.planner.routes,{});
});

test('G1: afgebroken lagere-tier-opgave verbruikt geen succes of hercheck',()=>{
 let p=new Practice();skillState(p.learner,'a.mul').tier=4;
 play(p,1,{mode:'support'});const pending=p.next(),before=structuredClone(p.learner.planner.scaffolds['a.mul']);
 p=restore(p);assert.deepEqual(p.question(),pending);assert.deepEqual(p.learner.planner.scaffolds['a.mul'],before);
 p.abort();p=restore(p);play(p,1,{mode:'support'});
 assert.equal(p.next().tier,4);assert.equal(p.learner.skills['a.mul'].tier,4);
});

test('G1: sterke tafels en blijvend zwakke breuken krijgen beide opgaven in iedere reeks',()=>{
 let p=new Practice();play(p,40);const strong=structuredClone(p.learner.skills['a.mul']);const rows=[];
 for(let session=0;session<12;session++){
  const part=play(p,10,{ids:['a.mul','b.add'],respond:q=>({correct:q.skillId==='a.mul'})});
  assert.ok(part.some(r=>r.skillId==='a.mul'));assert.ok(part.some(r=>r.skillId==='b.add'));
  assert.equal(p.summary().completedTen,true);assert.equal(p.summary().allTenCorrect,false);
  assert.equal(p.summary().results.length,10);assert.equal(new Set(p.summary().results.map(r=>r.questionId)).size,10);
  rows.push(...part);p=restore(p);
 }
 assert.equal(p.learner.skills['a.mul'].tier,strong.tier);assert.equal(p.learner.skills['a.mul'].mastered,true);
 assert.equal(p.learner.skills['b.add'].mastered,false);
 assert.ok(rows.every(r=>r.skillId!=='b.recognize'));
 assert.ok(Object.values(p.learner.skills).every(s=>s.history.every(h=>h.tier>=1&&h.tier<=5)));
});

test('G1: herhaling krijgt voorrang zonder de overige geselecteerde vaardigheden te verdringen',()=>{
 const p=new Practice();play(p,40);const at=1000+8*86400000;
 const rows=play(p,60,{ids:['a.mul','b.recognize','c.read'],at,respond:q=>({correct:true,hint:q.skillId==='a.mul'})});
 const count=id=>rows.filter(r=>r.skillId===id).length;
 assert.ok(count('a.mul')>count('b.recognize'));
 for(const id of ['a.mul','b.recognize','c.read'])for(let i=0;i<rows.length;i+=10)assert.ok(rows.slice(i,i+10).some(r=>r.skillId===id));
});

test('G1: tien één-opgave-afbrekingen beginnen niet telkens bij dezelfde vaardigheid',()=>{
 let p=new Practice();const rows=[];
 for(let i=0;i<12;i++){rows.push(...play(p,1,{ids:['a.mul','b.recognize','c.read']}));p.abort();p=restore(p);}
 for(const id of ['a.mul','b.recognize','c.read'])assert.equal(rows.filter(r=>r.skillId===id).length,4);
 assert.equal(p.summary().completedTen,false);assert.equal(p.summary().events.some(e=>e.type==='session.completed'),false);
});

test('G1: twintig gekozen vaardigheden blijven bereikbaar bij blijvend noodzakelijke herhaling',()=>{
 // Alleen deze planner-stresstest stelt consolidatie uit, zodat de due-bonus
 // 240 antwoorden lang actief blijft. Dit is geen nieuwe productdrempel.
 const p=new Practice(undefined,null,{promoteStreak:100000,reviewSuccesses:100000}),ids=Object.keys(skills).filter(id=>!id.startsWith('rk.')),owners=[];
 const s=skillState(p.learner,'a.mul');s.mastered=true;s.masteredAt=1000;s.tier=5;
 // Geldige reeds bestaande beheersing heeft altijd een historisch eerste feit.
 p.learner.firstMastery['a.mul']={eventId:'g1-existing-first',skillId:'a.mul',at:1000};
 s.history=Array.from({length:20},(_,i)=>({tier:5,correct:true,helped:false,variant:skills['a.mul'].variants[i%2]}));
 const rows=play(p,240,{ids,at:1000+8*86400000,respond:(q,i,p)=>{assert.equal(s.mastered,true);owners.push(p.session.pending.ownerSkillId);return {correct:q.skillId==='a.mul'};}});
 assert.equal(new Set(rows.map(r=>r.questionId)).size,240);assert.equal(s.reviewPassedAt,null);assert.equal(s.mastered,true);
 for(const id of ids){
  const indices=[-1,...owners.flatMap((owner,i)=>owner===id?[i]:[]),owners.length];
  assert.ok(indices.length>2,id);
  assert.ok(indices.slice(1).every((index,i)=>index-indices[i]<=2*ids.length+2),id+' wacht te lang');
 }
});

test('een rekenonderdeel hervat binnen zijn vaste set en bewaart de gewone hulproute',()=>{
 const practice=new Practice();
 practice.learner.planner.routes['b.add']={
  original:'b.add',prerequisite:'b.equivalent',correct:0,attempts:0,phase:'practice'
 };
 const first=practice.start({skillIds:['b.add'],scope:['b.add','rk.g.025']});
 assert.equal(first.skillId,'b.add');
 const resumed=new Practice(practice.snapshot().learner,practice.snapshot().session);
 resumed.submit(first.questionId,'onjuist');
 assert.equal(resumed.next().skillId,'b.add');
 assert.equal(resumed.learner.planner.routes['b.add'].prerequisite,'b.equivalent');
 assert.equal(resumed.start({skillIds:['b.add']}).skillId,'b.equivalent');
});
