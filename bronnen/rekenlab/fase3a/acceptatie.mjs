// Alleen synthetische profielen; geen leerlinggegevens of productwijzigingen.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {skills,decimalIds,prerequisiteFor} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {oracle as baseOracle} from '../tests/oracle-v2.mjs';
import {integerOracle} from '../tests/oracle-integers.mjs';
import {readingOracle} from '../tests/oracle-reading.mjs';
import {oracle as decimalOracle} from '../bouwronde2c/orakel.mjs';

export function oracle(q){
 if(decimalIds.includes(q.skillId))return decimalOracle(q);
 if(['rk.g.002','rk.g.005'].includes(q.skillId))return readingOracle(q);
 return q.skillId.startsWith('rk.')?integerOracle(q):baseOracle(q);
}
const out=new URL('../../../overdracht/rekenlab-fase3a/',import.meta.url);
mkdirSync(out,{recursive:true});
let serial=0;
const now=1792872000000;
function restored(p){return recover(JSON.parse(JSON.stringify(p.snapshot()))).practice;}
function play(p,id,n,choose=()=>({correct:true}),mode='adaptive'){
 const rows=[];
 for(let i=0;i<n;i++){
  if(p.session?.status!=='active')p.start({skillIds:[id],mode,seed:1701+serial,sessionId:`fase3a-${++serial}`,now:now+i});
  const q=generate(p.next(now+i)),c=choose(i,q);
  if(c.hint){p.hint();p=restored(p);assert.equal(p.session.pending.helped,true);}
  const row=p.submit(q.questionId,c.correct?oracle(q):'onjuist',now+i);
  assert.equal(row.correct,c.correct);assert.equal(row.helped,!!c.hint);
  assert.deepEqual(p.submit(q.questionId,'dubbel',now+i),row);
  if(p.session.status==='completed')validateResult(p.summary());rows.push(row);
  if(i%5===4){const before=p.snapshot();p=restored(p);assert.deepEqual(p.snapshot(),before);}
 }
 return {p,rows};
}
const traces=[];
function save(name,id,result){traces.push({profile:name,skillId:id,finalTier:result.p.learner.skills[id].tier,mastered:result.p.learner.skills[id].mastered,rows:result.rows.map(r=>({skillId:r.skillId,tier:r.tier,correct:r.correct,helped:r.helped,relation:r.difficultyRelation,decision:r.adaptation.decision}))});}
assert.equal(Object.keys(skills).length,36);assert.equal(decimalIds.length,8);
for(const id of Object.keys(skills)){
 const basic=play(new Practice(),id,30);assert.equal(basic.p.learner.skills[id].tier,5);assert.equal(basic.p.learner.skills[id].mastered,true);save('basis beheerst',id,basic);
 const assisted=new Practice();skillState(assisted.learner,id).tier=3;
 const hints=play(assisted,id,20,()=>({correct:true,hint:true}));
 assert.equal(hints.p.learner.skills[id].tier,3);assert.equal(hints.p.learner.skills[id].mastered,false);assert.deepEqual(hints.p.learner.firstMastery,{});save('veel hints',id,hints);
 const improve=play(new Practice(),id,30,i=>({correct:i>=3}));assert.equal(improve.p.learner.skills[id].tier,5);save('eerst fouten, daarna beter',id,improve);
 const vmbo=new Practice();skillState(vmbo.learner,id).tier=3;
 const fast=play(vmbo,id,10);assert.equal(fast.p.learner.skills[id].tier,5);assert.equal(fast.rows.findIndex(r=>r.adaptation.decision==='promote'),2);save('snelle vmbo-route vanaf tier 3',id,fast);
 const delayed=new Practice();skillState(delayed.learner,id).tier=4;
 const weak=play(delayed,id,20,()=>({correct:false}));assert.ok(weak.p.learner.skills[id].tier<4);assert.equal(weak.p.learner.skills[id].mastered,false);
 assert.ok(weak.rows.every(r=>r.skillId===id||r.skillId===prerequisiteFor(id,r.adaptation.diagnostic)));save('rekenachterstand',id,weak);
}
// Voorkennis op eigen tier; exact twee zelfstandige successen, dan doelhercheck.
const p=new Practice();skillState(p.learner,'b.add').tier=4;skillState(p.learner,'b.equivalent').tier=2;
let route=play(p,'b.add',3,()=>({correct:false}));
assert.equal(route.p.next(now).skillId,'b.equivalent');
route=play(route.p,'b.add',2);assert.ok(route.rows.every(r=>r.skillId==='b.equivalent'&&r.tier===2));
assert.equal(route.p.next(now).skillId,'b.add');assert.equal(route.p.question().tier,3);
// Een verbeterpoging herschrijft nooit het eerste antwoord of de beloningsexport.
const retry=new Practice();retry.start({skillIds:['rk.g.039'],sessionId:'fase3a-retry',now});
const q=generate(retry.question());retry.submit(q.questionId,'onjuist',now);const first=retry.summary();
assert.equal(retry.retry(publicQuestion(q),oracle(q),now,'retry-1').correct,true);assert.deepEqual(retry.summary(),first);

const corpus=[];let checked=0;
for(const id of Object.keys(skills))for(let tier=1;tier<=5;tier++){
 for(const variant of skills[id].variants)for(const seed of [0,1,17,20261024,4294967295]){
  const q=generate({skillId:id,tier,variant,seed,generatorVersion:'2.3.0'}),expected=oracle(q),result=check(q,expected);
  assert.equal(result.correct,true,`${id}/${tier}/${variant}/${seed}: ${JSON.stringify(result)}`);
  assert.ok(q.prompt&&q.hint&&result.feedback);assert.equal(check(q,'onjuist').correct,false);checked++;
  if(seed===17)corpus.push({skillId:id,label:skills[id].label,tier,variant,seed,presentation:q.presentation,prompt:publicQuestion(q).prompt,instruction:publicQuestion(q).answerInstruction,hint:q.hint,expected,feedback:result.feedback,data:q.data});
 }
}
writeFileSync(new URL('adaptieve-scenarios.json',out),JSON.stringify({generatorVersion:'2.3.0',synthetic:true,profiles:traces},null,2)+'\n');
writeFileSync(new URL('adaptieve-samenvatting.md',out),'# Synthetische adaptieve profielen\n\nVijf routes per doel. Cel: eindtier / actuele voorlopige beheersing. Geen schoolniveautoekenning. Hints beginnen op tier 3; achterstand op tier 4; snelle vmbo-route op tier 3; overige routes op tier 1. Alle antwoorden en beslissingen staan in adaptieve-scenarios.json.\n\n| Doel | 30 juist | 20 met hint | 3 fout + 27 juist | 10 juist vanaf tier 3 | 20 fout vanaf tier 4 |\n|---|---|---|---|---|---|\n'+Object.keys(skills).map(id=>'| '+id+' | '+traces.filter(t=>t.skillId===id).map(t=>`${t.finalTier} / ${t.mastered?'ja':'nee'}`).join(' | ')+' |').join('\n')+'\n\nDe hint- en achterstandroutes krijgen geen beheersing. Een hogere tier na verbetering betekent niet automatisch beheersing: inhoudsdekking blijft vereist. De snelle route is na tien antwoorden nog geen gevalideerd beheersingsbewijs.\n');
writeFileSync(new URL('opgavensteekproef.json',out),JSON.stringify(corpus,null,2)+'\n');
writeFileSync(new URL('opgavensteekproef.md',out),'# Representatieve opgaven — alle vaardigheden en tiers\n\nSynthetische controlevoorbeelden, seed 17; alle varianten. Antwoorden zijn onafhankelijk berekend. Zie JSON voor figuurdata en volledige feedback. Dit bestand bevat antwoorden en is uitsluitend voor de docent.\n\n'+corpus.map(q=>`## ${q.skillId} · tier ${q.tier} · ${q.variant}\n\n${q.prompt}\n\nInvoer: ${q.instruction}\n\nHint: ${q.hint}\n\nVerwacht: \`${JSON.stringify(q.expected)}\`\n\nFeedback: ${q.feedback}\n`).join('\n'));
console.log(JSON.stringify({profiles:traces.length,answers:traces.reduce((s,t)=>s+t.rows.length,0),checkedGeneratorCases:checked,representativeCases:corpus.length,prerequisiteReturn:true,retryPreservesFirst:true}));
