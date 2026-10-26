import test from 'node:test';
import assert from 'node:assert/strict';
// Oude rekenorakels controleren versie 1; toestand/sessies oefenen de actuele kern.
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {generate as generateLegacy,generatorVersion} from '../../../site/wiskunde/rekenlab/generators-v1.mjs';
import {oracle as currentOracle} from './oracle-v2.mjs';
import {skills as currentSkills,legacyVariants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {newLearner,skillState,record,mastery,due,relation} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {parse,equal,text} from '../../../site/wiskunde/rekenlab/rational.mjs';
const skills=Object.fromEntries(Object.entries(currentSkills).filter(([id])=>legacyVariants[id]).map(([id,s])=>[id,{...s,variants:legacyVariants[id]}]));
// Onafhankelijk testorakel: geen productrekenfuncties voor de verwachte uitkomst.
function fraction(s){const [n,d='1']=s.split('/');return [BigInt(n),BigInt(d)];}
function fop(a,b,sign){const [n,d]=fraction(a),[m,e]=fraction(b);return `${n*e+BigInt(sign)*m*d}/${d*e}`;}
function oracle(q){const id=q.skillId,d=q.data,v=q.variant;
 if(['2.0.0','2.1.0'].includes(q.generatorVersion))return currentOracle(q);
 if(id==='a.mul')return String(d.a*d.b);
 if(['a.divide','a.missing'].includes(id))return String(d.b);
 if(id==='a.remainder')return `${Math.floor(d.n/d.divisor)} rest ${d.n%d.divisor}`;
 if(id==='a.context')return String(v==='multiply'?d.a*d.b:d.b);
 if(id==='a.order')return String(v==='product-first'?d.c+d.a*d.b:(d.c+d.a)*d.b);
 if(id==='b.recognize')return `${d.n}/${d.d}`;
 if(id==='b.equivalent')return v==='missing'?q.prompt.match(/\?\/(\d+)/)[1]*d.n/d.d+'':`${q.prompt.match(/noemer (\d+)/)[1]*d.n/d.d}/${q.prompt.match(/noemer (\d+)/)[1]}`;
 if(id==='b.simplify'){const raw=q.prompt.match(/(\d+)\/(\d+)/);let n=+raw[1],den=+raw[2],a=n,b=den;while(b)[a,b]=[b,a%b];return `${n/a}/${den/a}`;}
 if(id==='b.compare'){const delta=d.n*d.d2-d.n2*d.d;return delta<0?'<':delta>0?'>':'=';}
 if(id==='b.order'){const values=[`1/${d.d}`,`${d.d-1}/${d.d}`,`${d.d+1}/${d.d}`];return (v==='ascending'?values:values.reverse()).join(';');}
 if(id==='b.add'||id==='b.subtract')return fop(d.left,d.right,id==='b.add'?1:-1);
 if(id==='b.quantity')return String(d.n*d.amount/d.d);
 if(id==='c.read'){const index=+q.prompt.match(/(?:x = |dag )(\d+)/)[1];return String(d.ys[index]);}
 if(id==='c.fill'){const known=d.ys.map((y,i)=>({y,i})).filter(p=>p.y!==null),slope=(known[1].y-known[0].y)/(known[1].i-known[0].i);return String(known[0].y+(d.missing-known[0].i)*slope);}
 if(id==='c.point')return structuredClone(d.wanted);
 if(id==='c.formula'||id==='c.graph'){const [,m,b]=q.prompt.match(/y = (-?\d+) × x \+ (\d+)/),values=d.xs.map(x=>String(+m*x+ +b));if(id==='c.formula')return values;return {values,scale:{...d.bounds,xStep:.5,yStep:2},points:d.xs.map((x,i)=>({x,y:+values[i]})),line:[{x:0,y:+b},{x:3,y:3* +m+ +b}]};}
 if(id==='c.interpret')return String(v==='value'?d.shown.find(p=>p.x===2).y:d.shown[1].y-d.shown[0].y);
 throw Error(id);
}
test('20.000 opgaven: onafhankelijk orakel, alle tiers/varianten, herhaalbaarheid en antwoordvormen',()=>{
 let count=0;for(const skill of Object.values(skills))for(let tier=1;tier<=5;tier++)for(const variant of skill.variants)for(let seed=0;seed<100;seed++){
  const p={skillId:skill.id,tier,variant,seed},q=generateLegacy(p),expected=oracle(q),result=check(q,expected);
  assert.equal(result.correct,true,JSON.stringify({p,expected,result}));assert.deepEqual(q,generateLegacy(p));assert.equal(q.generatorVersion,generatorVersion);
  assert.equal('answer' in publicQuestion(q),false);assert.equal('patterns' in publicQuestion(q),false);
  assert.equal(check(q,'onzin').correct,false);count++;
  if(skill.id==='a.divide')assert.equal(q.data.a*q.data.b%q.data.a,0);
  if(skill.id==='a.remainder')assert.ok(q.answer.remainder>0&&q.answer.remainder<q.answer.divisor);
  if(q.answer.kind==='fraction')assert.equal(equal(parse(expected),parse(q.answer.value)),true);
 }assert.equal(count,20000);
});
test('exacte rationale invoer, equivalente breuken en notatie zijn afzonderlijk',()=>{
 assert.equal(text(parse('-1 1/2')),'-3/2');assert.equal(text(parse('0,125')),'1/8');assert.equal(equal(parse('900719925474099/7'),parse('900719925474099/7')),true);
 for(const x of ['','1/0','NaN','Infinity','1e3','1/2/3','1 9/2',{},null])assert.equal(parse(x),null);
 const q={answer:{kind:'fraction',value:'3/4'},rules:{geometricTolerance:.12}};
 assert.equal(check(q,'6/8').correct,true);assert.equal(check({...q,answer:{...q.answer,simplified:true}},'6/8').numericCorrect,true);assert.equal(check({...q,answer:{...q.answer,simplified:true}},'6/8').correct,false);
 assert.equal(check({...q,answer:{kind:'number',value:'0.125'}},'0,125').correct,true);
 assert.equal(check({...q,answer:{kind:'remainder',quotient:3,remainder:1,divisor:4}},'3 rest 1').correct,true);
 assert.equal(check({...q,answer:{kind:'remainder',quotient:3,remainder:1,divisor:4}},'3.25').correct,false);
});
test('grafiek: waarden, schaal, unieke punten en hele lijn apart beoordelen',()=>{
 const q=generateLegacy({skillId:'c.graph',tier:3,seed:12}),good=oracle(q);assert.equal(check(q,good).correct,true);
 const alt=structuredClone(good);alt.scale={xMin:-2,xMax:5,yMin:-10,yMax:30,xStep:2,yStep:5};assert.equal(check(q,alt).correct,true);
 for(const part of ['values','scale','points','line']){const bad=structuredClone(good);if(part==='scale')bad.scale.yStep=0;else if(part==='values')bad.values[0]='99';else if(part==='points')bad.points[0].y+=1;else bad.line[1].y+=1;const result=check(q,bad);assert.equal(result.correct,false);assert.equal(result.components[part],false);}
 const swapped=structuredClone(good);swapped.points.reverse();assert.equal(check(q,swapped).correct,true);
 for(const line of [[{x:1,y:2},{x:1,y:4}],[{x:0,y:0},{x:.001,y:0}],[],[{x:NaN,y:0},{x:3,y:1}]])assert.equal(check(q,{...good,line}).correct,false);
 assert.equal(check(q,null).correct,false);
});
function response(learner,id,ok,helped=false,at=1000,candidate=null){const s=skillState(learner,id),q=generate({skillId:id,tier:s.tier,seed:s.history.length+1,variant:skills[id].variants[s.history.length%2]});return record(learner,q,{correct:ok,candidate},helped,at);}
test('adaptiviteit: stabiel, per vaardigheid, hints, herhaling en drempels',()=>{
 const learner=newLearner();response(learner,'a.mul',false);assert.equal(learner.skills['a.mul'].tier,1);
 for(let i=0;i<40;i++)response(learner,'a.mul',true,false,1000+i);assert.equal(learner.skills['a.mul'].tier,5);assert.equal(learner.skills['a.mul'].mastered,true);assert.equal(Object.keys(learner.firstMastery).length,1);
 const ceiling=newLearner();skillState(ceiling,'a.mul').tier=5;response(ceiling,'a.mul',true);response(ceiling,'a.mul',true);assert.equal(response(ceiling,'a.mul',true).decision,'consolidate');
 assert.equal(skillState(learner,'b.add').tier,1);assert.equal(skillState(learner,'b.add').mastered,false);
 const hint=newLearner();for(let i=0;i<40;i++)response(hint,'a.mul',true,true);assert.equal(hint.skills['a.mul'].tier,1);assert.equal(hint.skills['a.mul'].mastered,false);
 const mixed=newLearner();for(let i=0;i<40;i++)response(mixed,'b.add',i%2===0);assert.equal(mixed.skills['b.add'].tier,1);
 const s=learner.skills['a.mul'],before=s.tier;response(learner,'a.mul',false);assert.equal(s.tier,before);response(learner,'a.mul',false);response(learner,'a.mul',false);assert.equal(s.tier,before-1);
 const reviewer=newLearner();for(let i=0;i<40;i++)response(reviewer,'a.mul',true,false,1000);const rs=reviewer.skills['a.mul'];const reviewAt=1000+8*86400000;assert.equal(due(rs,reviewAt),true);response(reviewer,'a.mul',false,false,reviewAt);assert.equal(due(rs,reviewAt),true);for(let i=0;i<3;i++)response(reviewer,'a.mul',true,false,reviewAt);assert.equal(due(rs,reviewAt),false);
 const sample={tier:3,history:Array.from({length:12},(_,i)=>({tier:3,correct:i!==0,helped:false,variant:i%2?'direct':'context'}))};assert.equal(mastery(sample),true);sample.history[1].correct=false;assert.equal(mastery(sample),false);assert.equal(mastery({...sample,history:sample.history.slice(0,10)}),false);
 const fading=newLearner();for(let i=0;i<40;i++)response(fading,'a.mul',true);const first=fading.firstMastery['a.mul'].eventId;for(let i=0;i<12;i++)response(fading,'a.mul',false);assert.equal(fading.skills['a.mul'].mastered,false);
 // Herleren moet ook de daadwerkelijk gevonden tafelhiaten oefenen; veertig
 // willekeurige directe record-aanroepen bewijzen dat in G2 niet automatisch.
 const relearn=new Practice(fading);let attempts=0;
 while(!fading.skills['a.mul'].mastered&&attempts<200){if(relearn.session?.status!=='active')relearn.start({skillIds:['a.mul'],sessionId:'relearn-'+attempts,seed:123+attempts});const q=generate(relearn.next());relearn.submit(q.questionId,oracle(q),1000);attempts++;}
 assert.equal(fading.skills['a.mul'].mastered,true);assert.equal(fading.firstMastery['a.mul'].eventId,first);
});
test('sessie: tien antwoorden, gemengd, afbreken, hints, export en idempotentie',()=>{
 const p=new Practice();p.start({skillIds:['a.mul','b.add','c.graph'],sessionId:'mixed',seed:9});const seen=new Set();
 for(let i=0;i<10;i++){const pub=p.next(),q=generate(pub);seen.add(q.skillId);const result=p.submit(q.questionId,oracle(q));assert.equal(result.correct,true);assert.equal(result.difficultyRelation,'appropriate');assert.deepEqual(p.submit(q.questionId,'fout'),result);if(i<9)assert.equal(p.session.status,'active');}
 assert.equal(p.session.results.length,10);assert.equal(seen.size,3);assert.equal(p.summary().completedTen,true);assert.equal(p.summary().allTenCorrect,true);assert.equal(p.next(),null);assert.doesNotThrow(()=>JSON.stringify(p.summary()));
 const stopped=new Practice();stopped.start({skillIds:['a.divide'],sessionId:'abort'});const pub=stopped.question();stopped.hint();stopped.submit(pub.questionId,oracle(generate(pub)));assert.equal(stopped.session.results[0].helped,true);stopped.abort();assert.equal(stopped.summary().completedTen,false);assert.equal(stopped.summary().status,'aborted');assert.equal(stopped.summary().results.length,1);
 const support=new Practice();support.start({skillIds:['a.mul'],mode:'support',sessionId:'below'});skillState(support.learner,'a.mul').tier=3;support.session.pending=null;support.internal=null;const question=support.next();support.submit(question.questionId,oracle(generate(question)));assert.equal(support.session.results[0].difficultyRelation,'below');
});
test('voorvaardigheid en terugkeer; vermoeden pas na herhaling; herstel pending',()=>{
 const p=new Practice();p.start({skillIds:['b.add'],sessionId:'support'});
 for(let i=0;i<3;i++){const q=p.next();p.submit(q.questionId,'fout');}
 assert.equal(p.next().skillId,'b.equivalent');
 for(let i=0;i<2;i++){const q=p.next();p.submit(q.questionId,oracle(generate(q)));}
 assert.equal(p.next().skillId,'b.add');
 const original=p.question(),restored=new Practice(p.snapshot().learner,p.snapshot().session);assert.deepEqual(restored.question(),original);
 const l=newLearner();assert.equal(response(l,'a.mul',false,false,1,'table-neighbour').diagnostic,null);assert.equal(response(l,'a.mul',false,false,2,'table-neighbour').diagnostic,'table-neighbour');
});
test('eerste beheersing komt over sessies en herhaalde verwerking slechts één keer',()=>{
 const p=new Practice();let events=[];
 for(let session=0;session<5;session++){
  p.start({skillIds:['a.mul'],sessionId:'mastery'+session});
  for(let i=0;i<10;i++){const q=p.next(),answer=oracle(generate(q));p.submit(q.questionId,answer);p.submit(q.questionId,answer);}
  events.push(...p.summary().firstMasteredSkills);
 }
 assert.equal(events.length,1);assert.equal(p.learner.skills['a.mul'].mastered,true);const snap=p.snapshot();assert.equal(new Practice(snap.learner,snap.session).summary().eventId,p.summary().eventId);
});
test('versiegrens, relatie bij uitgifte en ondersteuning over een sessiegrens',()=>{
 assert.throws(()=>generate({skillId:'a.mul',seed:1,generatorVersion:'0.0.0'}),/versie/);
 assert.equal(relation(2,3),'below');assert.equal(relation(3,3),'appropriate');assert.equal(relation(4,3),'above');
 const p=new Practice();p.start({skillIds:['b.add'],sessionId:'support-boundary'});
 for(let i=0;i<10;i++){const q=p.next();p.submit(q.questionId,i<7?oracle(generate(q)):'fout');}
 assert.equal(p.session.status,'completed');p.start({skillIds:['b.add'],sessionId:'support-after'});assert.equal(p.question().skillId,'b.equivalent');
 for(let i=0;i<2;i++){const q=p.next();p.submit(q.questionId,oracle(generate(q)));}assert.equal(p.next().skillId,'b.add');
 const captured=p.session.pending.difficultyRelation;skillState(p.learner,'b.add').tier=5;const q=p.question();const row=p.submit(q.questionId,oracle(generate(q)));assert.equal(row.difficultyRelation,captured);
 const before=JSON.stringify(p.learner);p.retry(q,oracle(generate(q)));assert.equal(JSON.stringify(p.learner),before);
});
