import {calibratedVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills,decimalIds,coveragePolicies,defaults,measureIds} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover,validateSummary} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skillState,coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {oracle} from '../bouwronde2c/orakel.mjs';
const fixture=JSON.parse(readFileSync(new URL('./fixtures/v22-compat.json',import.meta.url)));
const restore=p=>{const r=recover(JSON.parse(JSON.stringify(p.snapshot())));assert.equal(r.warning,null);return r.practice;};
let serial=0;
function start(p,ids=decimalIds,now=1000,seed=123){return p.start({skillIds:ids,sessionId:'decimal-'+(++serial),seed,now});}
function answer(p,good=true,now=1000){const q=generate(p.next(now));return p.submit(q.questionId,good?oracle(q):'onjuist',now);}

test('2c historie: 492.500 volledige opgaven en 14 actieve saves exact gelijk aan main vóór integratie',()=>{
 let total=0;
 for(const f of fixture.fixtures){
  const digest=createHash('sha256');let count=0;
  for(const [skillId,variants] of Object.entries(f.cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
   const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
   digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion:f.version}))+'\n');count++;
  }
  assert.equal(count,f.count);total+=count;assert.equal(digest.digest('hex'),f.sha256,f.version);
  for(const q of f.samples)assert.deepEqual(generate(q),q);
  for(const s of f.snapshots){const p=recover(structuredClone(s));assert.equal(p.warning,null);const expected=generate(s.session.pending);assert.deepEqual(generate(p.practice.question()),expected);const hint=p.practice.session.pending.hintLevel;p.practice.hint();if(hint!==undefined)assert.equal(p.practice.session.pending.hintLevel,Math.min(2,hint+1));answerOld(p.practice);assert.equal(restore(p.practice).next().generatorVersion,f.version);}
  for(const skillId of decimalIds)assert.throws(()=>generate({skillId,generatorVersion:f.version}));
 }
 assert.equal(total,492500);
});
function answerOld(p){const q=generate(p.question()),a=q.answer;return p.submit(q.questionId,a.kind==='graph'?{values:a.values,scale:{...q.data.bounds,xStep:1,yStep:1},points:a.points,line:[a.points[0],a.points.at(-1)]}:a.kind==='sequence'?a.values.join(';'):a.value??'onjuist',1000);}

test('2c: 80.000 geïntegreerde vragen; alle 160 tier/variantcombinaties via onafhankelijk exact orakel',()=>{
 assert.equal(Object.keys(skills).length,169);assert.ok(calibratedVersion(generatorVersion));let count=0;
 for(const id of decimalIds)for(let tier=1;tier<=5;tier++){
  const structures=new Set();
  for(const variant of skills[id].variants)for(let i=0;i<500;i++){
   const args={skillId:id,tier,variant,seed:Math.imul(i+1,2654435761)>>>0},q=generate(args),expected=oracle(q),p=publicQuestion(q);
   assert.ok(check(q,expected).correct,JSON.stringify({args,prompt:q.prompt,expected,result:check(q,expected)}));
   assert.deepEqual(generate(args),q);assert.doesNotThrow(()=>JSON.stringify(q));
   for(const key of ['answer','patterns','feedbackPatterns','hints','explanation'])assert.equal(key in p,false,key);
   for(const key of ['numberRange','operations','strategy','steps','conceptualComplexity','contextComplexity'])assert.ok(q.features[key]!==undefined,id+' '+key);
   assert.equal(q.answer.hints.length,3);assert.equal(new Set(q.answer.hints).size,3);assert.ok(p.answerForm&&p.answerInstruction);
   assert.ok(!/\d\.\d|undefined|NaN/.test([p.prompt,p.answerInstruction,...q.answer.hints,q.answer.explanation,...(p.data.options||[]).map(o=>o.label)].join(' ')));
   for(const wrong of q.patterns){const r=check(q,wrong.value);assert.equal(r.correct,false);assert.ok(r.candidate);assert.doesNotMatch(r.feedback,/undefined/);}
   if(q.data.task==='place'){assert.equal(q.answer.kind,'number');assert.equal(p.answerForm,'line-position');assert.equal(p.data.options,undefined);assert.equal(p.data.letters,undefined);}
   structures.add(q.features.coverageKey);count++;
  }
  if(tier>=3)assert.deepEqual([...structures].sort(),[...coveragePolicies[id].allowedStructures].sort(),id+' tier '+tier);
 }
 assert.equal(count,80000);console.log(`Geïntegreerd exact orakel: ${count} vragen; 40 vaardigheid/tiers; 160 variant/tiers.`);
});

test('2c afronden: zes echte structuren in ieder venster van twintig, zonder lager tieraanbod',()=>{
 let windows=0;
 for(let tier=3;tier<=5;tier++)for(let seed=0;seed<100;seed++){
  let p=new Practice();skillState(p.learner,'rk.g.038').tier=tier;const keys=[];
  for(let i=0;i<30;i++){
   if(p.session?.status!=='active')start(p,['rk.g.038'],1000,seed);
   const q=p.next(1000);assert.ok(q.tier>=tier);keys.push(q.features.coverageKey);answer(p);p=restore(p);
   if(i>=19){assert.equal(new Set(keys.slice(-20)).size,6);windows++;}
  }
 }
 assert.equal(windows,3300);console.log(`Afronddekking: ${windows}/${windows} vensters van 20, tiers 3–5.`);
});

test('2c G1/G2/G3: eigen bewijs, tier 1–5, hints/verbeteringen, herstel en één historisch eerste feit',()=>{
 for(const id of decimalIds){
  let p=new Practice();start(p,[id]);assert.equal(p.learner.skills[id].history.length,0);assert.equal(p.learner.skills[id].mastered,false);
  const q=p.question();const hints=[p.hint()];p=restore(p);hints.push(p.hint(),p.hint());assert.equal(new Set(hints).size,3);
  answer(p,false);const before=structuredClone(p.learner);assert.ok(p.retry(q,oracle(generate(q)),1000,'verbeter').correct);assert.deepEqual(p.learner,before);assert.equal(p.session.results[0].correct,false);assert.equal(p.session.results[0].helped,true);
  p.abort();const seen=new Set();
  for(let i=0;i<250;i++){if(p.session?.status!=='active')start(p,[id],1000,700+i);seen.add(p.next(1000).tier);answer(p);if(i%9===0)p=restore(p);}
  assert.deepEqual([...seen].sort(),[1,2,3,4,5]);const state=p.learner.skills[id];assert.ok(state.mastered,id);assert.ok(coverageSatisfied(state,defaults));
  const ledger=structuredClone(p.learner.firstMastery);assert.deepEqual(Object.keys(ledger),[id]);assert.deepEqual(Object.keys(p.learner.skills),[id]);p.abort();
  for(let i=0;i<10;i++){if(p.session.status!=='active')start(p,[id]);answer(p,false);}assert.equal(state.mastered,false);p.abort();
  for(let i=0;i<160;i++){if(p.session.status!=='active')start(p,[id],1000,800+i);answer(p);}
  assert.deepEqual(p.learner.firstMastery,ledger);p.abort();const later=1000+8*86400000;
  for(let i=0;i<30;i++){if(p.session.status!=='active')start(p,[id],later,900+i);answer(p,true,later);if(i===1)p=restore(p);}
  assert.equal(p.learner.skills[id].review.status,'passed');assert.deepEqual(p.learner.firstMastery,ledger);
 }
});

test('2c G2: één structuur, hintbewijs of lager-tierbewijs geeft geen beheersing',()=>{
 for(const id of decimalIds){
  const p=new Practice(),state=skillState(p.learner,id);state.tier=5;state.evidenceVersion=2;
  for(const helped of [false,true]){
   state.history=Array.from({length:20},(_,i)=>({tier:5,correct:true,helped,variant:skills[id].variants[i%skills[id].variants.length],coverageKey:coveragePolicies[id].allowedStructures[0],contentKey:'anders-'+i}));
   assert.equal(coverageSatisfied(state,defaults),false);
  }
  state.history=coveragePolicies[id].allowedStructures.flatMap((key,i)=>Array.from({length:4},(_,j)=>({tier:4,correct:true,helped:false,coverageKey:key,contentKey:i+'-'+j})));assert.equal(coverageSatisfied(state,defaults),false);
 }
});

test('2c gemengde tien: contract 1.0, stabiele exports, hervatten en afzonderlijke bewijsregistratie',()=>{
 let p=new Practice();start(p,decimalIds);const ids=new Set();
 for(let i=0;i<10;i++){const q=p.next(1000);ids.add(q.skillId);const issued=structuredClone(p.session.pending);p=restore(p);assert.deepEqual(p.session.pending,issued);answer(p);assert.equal(validateSummary(p.summary()).contractVersion,'1.0');}
 assert.equal(ids.size,8);const s=p.summary();assert.ok(validateResult(s));assert.equal(s.allTenCorrect,true);assert.equal(s.completedTen,true);assert.deepEqual(restore(p).summary(),s);assert.deepEqual(p.summary(),s);
 for(const id of decimalIds)assert.equal(p.learner.skills[id].history.length,s.results.filter(r=>r.skillId===id).length);
});

test('2c G1: alle actieve doelen blijven bereikbaar met sterk verschillende tiers en onderbrekingen',async()=>{
 const {orakels:round4xA}=await import('../bouwronde4x-a/orakel.mjs');
 const {orakels:round4xB}=await import('../bouwronde4x-b/orakel.mjs');
 const {orakels:round4xC}=await import('../bouwronde4y-a/orakel.mjs');
 const {orakels:round4xD}=await import('../bouwronde4y-b/orakel.mjs');
 const {verwacht:meetkundeA}=await import('../bouwronde4z-a/orakel.mjs');
 const {verwacht:meetkundeB}=await import('../bouwronde4z-b/orakel.mjs');
 const {kandidaten:meetkundePakketA}=await import('../bouwronde4z-a/index.mjs');
 const meetkundeAIds=new Set(meetkundePakketA.map(kandidaat=>kandidaat.id));
 const meetkundeOracle=q=>({
  waarde:(meetkundeAIds.has(q.skillId)?meetkundeA:meetkundeB)({
   vraag:{id:q.skillId,variant:q.variant,prompt:q.prompt,visual:q.data.meetbeeld??q.data.round4xVisual},
  }),
 });
 const {oplossing:ruimteA}=await import('../bouwronde5a-a/orakel.mjs');
 const {oplossing:ruimteB}=await import('../bouwronde5a-b/orakel.mjs');
 const {kandidaten:ruimtePakketA}=await import('../bouwronde5a-a/index.mjs');
 const ruimteAIds=new Set(ruimtePakketA.map(kandidaat=>kandidaat.id));
 const ruimteOracle=q=>{
  const antwoord=(ruimteAIds.has(q.skillId)?ruimteA:ruimteB)({
   id:q.skillId,variant:q.variant,prompt:q.prompt,visual:q.data.meetbeeld,velden:q.data.fields,
  });
  return typeof antwoord==='object'?antwoord:{waarde:antwoord};
 };
 const {oplossing:dataA}=await import('../bouwronde5b-a/orakel.mjs');
 const {oplossing:dataB}=await import('../bouwronde5b-b/orakel.mjs');
 const {kandidaten:dataPakketA}=await import('../bouwronde5b-a/index.mjs');
 const dataAIds=new Set(dataPakketA.map(kandidaat=>kandidaat.id));
 const dataOracle=q=>({
  waarde:(dataAIds.has(q.skillId)?dataA:dataB)({
   id:q.skillId,variant:q.variant,prompt:q.prompt,visual:q.data.verbandbeeld??q.data.round4xVisual,velden:q.data.fields,
  }),
 });
 const {oplossing:meetOracle}=await import('../integratie5d/orakel.mjs');
 const {oplossing:algebraA}=await import('../bouwronde5c-a/orakel.mjs');
 const {oplossing:algebraB}=await import('../bouwronde5c-b/orakel.mjs');
 const {kandidaten:algebraPakketA}=await import('../bouwronde5c-a/index.mjs');
 const algebraAIds=new Set(algebraPakketA.map(kandidaat=>kandidaat.id));
 const algebraOracle=q=>{
  const antwoord=(algebraAIds.has(q.skillId)?algebraA:algebraB)({
   id:q.skillId,variant:q.variant,prompt:q.prompt,visual:q.data.modelbeeld,velden:q.data.fields,
  });
  return typeof antwoord==='object'?antwoord:{waarde:antwoord};
 };
 const round4xOracles={...round4xA,...round4xB,...round4xC,...round4xD};
 const {oplossing:round4vOracle}=await import('../integratie4v/orakel.mjs');
 const {oplossing:round4uOracle}=await import('../integratie4u/orakel.mjs');
 const {oplossing:round4tOracle}=await import('../integratie4t/orakel.mjs');
 const {oplossingen:round4sOracle}=await import('../integratie4s/orakel.mjs');
 const {solve:statisticsOracle}=await import('../integratie4q/antwoord.mjs');
 const {answerFor}=await import('../historie/baseline.mjs');
 const {solve:round4oOracle}=await import('../integratie4o/orakel.mjs');
 const {solve:fractionOracle}=await import('../integratie4n/orakel.mjs');
 const {answer:foundationOracle}=await import('../integratie4m/antwoord.mjs');
 const {answer:arithmeticOracle}=await import('../integratie4l/antwoord.mjs');
 const {solve}=await import('../bouwronde4h/tests/orakel.mjs');
 const precisionOracle=q=>{const p=publicQuestion(q),a=solve({...p,fields:p.data.fields});return p.data.fields.map(f=>f.kind==='decision'?(a[f.id]==='ja'?'1':'0'):a[f.id]).join(';');};
 const {answerFromPublic:measureOracle}=await import('../bouwronde4e/tests/orakel.mjs');
 const {ratioOracle}=await import('./oracle-ratios.mjs');
 const {integerOracle}=await import('./oracle-integers.mjs');
 const {readingOracle}=await import('./oracle-reading.mjs');
 const {oracle:prototypeOracle}=await import('./oracle-v2.mjs');
 const ids=Object.keys(skills),seen=new Set();let p=new Practice();
 skillState(p.learner,'a.mul').tier=5;
 for(let i=0;i<180;i++){
  if(p.session?.status!=='active')start(p,ids,1000,500+i);
  const q=generate(p.next(1000));seen.add(q.skillId);
  if(q.data.scale)p.representation('sequential');
  const expected=q.generatorId==='rekenlab.opgaven5d'?meetOracle(publicQuestion(q)):q.generatorId==='rekenlab.opgaven5c'?algebraOracle(publicQuestion(q)):q.generatorId==='rekenlab.opgaven5b'?dataOracle(publicQuestion(q)):q.generatorId==='rekenlab.opgaven5a'?ruimteOracle(publicQuestion(q)):q.generatorId==='rekenlab.opgaven4z'?meetkundeOracle(publicQuestion(q)):round4xOracles[q.skillId]?round4xOracles[q.skillId]({...publicQuestion(q),visual:structuredClone(q.data.round4xVisual)}):q.data.round4v?round4vOracle(publicQuestion(q)):q.data.round4u?round4uOracle(publicQuestion(q)):q.data.round4t?round4tOracle(publicQuestion(q)):q.data.round4s?round4sOracle(publicQuestion(q))[0]:q.presentation==='statistics-4q'?statisticsOracle(publicQuestion(q)):q.answer.kind==='fields'?answerFor(q):q.data.fraction4o?round4oOracle(publicQuestion(q)).join(';'):q.data.fraction4n?fractionOracle(publicQuestion(q)).join(';'):q.data.foundation4m?foundationOracle(q):q.data.arithmetic4j?arithmeticOracle(q):q.skillId==='rk.m.010'?precisionOracle(q):measureIds.includes(q.skillId)?measureOracle(publicQuestion(q)):q.skillId.startsWith('rk.v.')?ratioOracle(q):decimalIds.includes(q.skillId)?oracle(q):['rk.g.002','rk.g.005'].includes(q.skillId)?readingOracle(q):q.skillId.startsWith('rk.')?integerOracle(q):prototypeOracle(q);
  p.submit(q.questionId,q.skillId==='rk.g.036'?'onjuist':expected,1000);
  if(i%11===0)p=restore(p);
 }
 assert.deepEqual([...seen].sort(),ids.sort());assert.equal(p.learner.skills['rk.g.036'].tier,1);assert.equal(p.learner.skills['a.mul'].tier,5);
 assert.equal(p.learner.firstMastery['rk.g.036'],undefined);
});
