import {calibratedVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,v219CoveragePolicies,v219SkillDefinitions,defaults,v210Variants,v211Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {answer} from './antwoord.mjs';
import {foundationIds} from './runtime.mjs';

test('4M: registry, policies en oude cohortgrenzen',()=>{
  const historical=JSON.parse(readFileSync(new URL('./registry-2100.json',import.meta.url)));
  assert.ok(calibratedVersion(generatorVersion));
  assert.equal(Object.keys(skills).length,169);
  assert.deepEqual(v210Variants,Object.fromEntries(Object.values(historical.skills).map(s=>[s.id,s.variants])));
  for(const [id,skill] of Object.entries(historical.skills))assert.deepEqual(v219SkillDefinitions[id],skill);
  for(const [id,policy] of Object.entries(historical.coveragePolicies))assert.deepEqual(v219CoveragePolicies[id],policy);
  for(const id of foundationIds){
    assert.deepEqual(skills[id].prerequisites,[]);
    for(const version of ['1.0.0',...Array.from({length:11},(_,i)=>`2.${i}.0`)]){
      assert.throws(()=>generate({skillId:id,generatorVersion:version}));
    }
  }
});

for(const id of foundationIds)test(`4M ${id}: zichtbaar orakel, gelijkwaardigheid en verplichte velden in alle vormen`,()=>{
  const positions=new Set();
  for(let tier=1;tier<=5;tier++)for(const variant of v211Variants[id])for(let seed=0;seed<32;seed++){
    const q=generate({skillId:id,tier,variant,seed}),p=publicQuestion(q),raw=answer(p);
    assert.deepEqual(generate(p),q);
    for(const key of ['answer','patterns','features','hint'])assert.equal(key in p,false);
    assert.equal(check(q,raw).correct,true,p.prompt);
    const values=raw.split(';');
    const equivalent=values.map(value=>String(2*Number(value))+'/2').join(';');
    assert.equal(check(q,equivalent).correct,true,p.prompt);
    for(let i=0;i<values.length;i++)for(const wrong of ['', '9999', 'ongeldig']){
      const altered=[...values];altered[i]=wrong;
      const result=check(q,altered.join(';'));
      assert.equal(result.correct,false);
      assert.equal(result.components[p.data.fields[i].id],false);
      assert.ok(result.feedback.includes(p.data.fields[i].label));
      assert.equal(result.candidate,null);
    }
    if(id==='rk.g.010'&&values[0]!==values[1]){
      assert.equal(check(q,[values[1],values[0],...values.slice(2)].join(';')).correct,p.data.labels[0]==='Eerste factor');
    }
    if(id==='rk.g.013'){
      positions.add(values[0]);
      assert.equal(check(q,[String(3-Number(values[0])),...values.slice(1)].join(';')).correct,false);
    }
    if(id==='rk.g.044'&&variant==='volgorde')assert.equal(check(q,[...values].reverse().join(';')).correct,false);
    if(id==='rk.g.045'&&tier===4&&variant==='aftrekken')assert.match(p.prompt,/− \(−/);
    if(id==='rk.g.046'&&tier<5&&variant==='delen')assert.doesNotMatch(p.prompt,/÷ 0/);
  }
  if(id==='rk.g.013')assert.deepEqual(positions,new Set(['1','2']));
});

test('4M delen: beide betekenissen, eerste antwoord, terugval, hervatten en verse herhaling',()=>{
  const id='rk.g.013';
  let p=new Practice(),time=1000;
  let nextSerial=0;
  function next(){
    if(p.session?.status==='active')p.next(time);
    else p.start({skillIds:[id],sessionId:`4m-${nextSerial++}`,now:time,seed:time});
    return p.question();
  }
  function submit(q,raw=answer(q)){
    return p.submit(q.questionId,raw,time++);
  }
  let q=next(),raw=answer(q);
  assert.equal(submit(q,'').correct,false);
  const first=structuredClone(p.session.results[0]);
  assert.equal(p.retry(q,raw,time++).correct,true);
  assert.deepEqual(p.session.results[0],first);
  q=next();p.hint();assert.equal(submit(q).helped,true);
  const getState=()=>p.learner.skills[id];
  assert.equal(signalEvidence(getState(),defaults,time).complete,false);
  for(let i=0;i<48;i++)submit(next());
  assert.equal(getState().mastered,true);
  assert.equal(getState().tier,5);
  const fact=structuredClone(p.learner.firstMastery[id]);
  assert.ok(fact);
  assert.ok(validateResult(p.summary()));
  assert.equal(signalEvidence({...getState(),signalLedger:{verdelen:getState().signalLedger.verdelen}},defaults,time).complete,false);
  for(let i=0;i<3;i++)submit(next(),'');
  assert.equal(getState().tier,4);
  assert.equal(getState().mastered,false);
  p=recover(p.snapshot()).practice;
  for(let i=0;i<40;i++)submit(next());
  assert.equal(getState().mastered,true);
  assert.deepEqual(p.learner.firstMastery[id],fact);
  q=next();
  time+=8*86400000;
  assert.equal(submit(q).correct,true);
  assert.equal(getState().review.status,'pending');
  assert.equal(signalEvidence(getState(),defaults,time,getState().review.startedAt).complete,false);
  for(let i=0;i<18;i++)submit(next());
  assert.equal(getState().review.status,'passed');
  assert.deepEqual(p.learner.firstMastery[id],fact);
});

test('4M: 2.10.0-vraagmodellen en 69 hervatte historische sessies (volledig)',async()=>{
  await import('./controleer-2100.mjs');
});

test('4M: volgorde, teken en nul kunnen niet uit een vaste antwoordpositie worden afgeleid',()=>{
  const seeds=Array.from({length:64},(_,i)=>i);
  for(const variant of skills['rk.g.046'].variants){
    const zeroPositions=new Set(),signs=new Set();
    for(const seed of seeds){
      const q=publicQuestion(generate({skillId:'rk.g.046',tier:4,variant,seed}));
      const values=answer(q).split(';').map(Number);
      assert.equal(values.filter(v=>v===0).length,1);
      zeroPositions.add(values.indexOf(0));
      signs.add(Math.sign(values.find(v=>v!==0)));
      assert.doesNotMatch(q.prompt,/÷ 0\b/);
    }
    assert.deepEqual(zeroPositions,new Set([0,1]));
    assert.deepEqual(signs,new Set([-1,1]));
  }
  for(const variant of skills['rk.g.045'].variants){
    const starts=new Set(),ends=new Set();
    for(const seed of seeds){
      const q=publicQuestion(generate({skillId:'rk.g.045',tier:3,variant,seed}));
      const start=Number(q.prompt.match(/−?\d+/)[0].replace('−','-')),end=Number(answer(q));
      assert.ok(start*end<0);
      starts.add(Math.sign(start));ends.add(Math.sign(end));
    }
    assert.deepEqual(starts,new Set([-1,1]));
    assert.deepEqual(ends,new Set([-1,1]));
  }
  const opposites=new Set();
  for(const seed of seeds){
    const q=publicQuestion(generate({skillId:'rk.g.044',tier:3,variant:'positie',seed}));
    const [opposite,distance]=answer(q).split(';').map(Number);
    assert.equal(distance,Math.abs(opposite));
    opposites.add(Math.sign(opposite));
  }
  assert.deepEqual(opposites,new Set([-1,1]));
});
