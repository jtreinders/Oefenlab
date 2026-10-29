import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,publicQuestion,feedback,hint,skills} from '../index.mjs';
import {solve,answers,F,raw,add,div,mul,suitable,equivalent,difference,cmp,decimal} from './orakel.mjs';
const N=625;
const calculation=q=>publicQuestion(q,q.requiresReview?{phase:'calculation'}:{});
test('onafhankelijk orakel: handankers en de NO-GO-tegenvoorbeelden uit #290',()=>{
 const tool=(min,max,step)=>({min:F(min),max:F(max),step:F(step)});
 assert.equal(suitable(tool(0,'0.5','0.01'),F('0.9'),F('1.1'),F('0.01')),false,'paperclip: bereik ontbreekt niet meer');
 assert.equal(suitable(tool(0,5,'0.01'),F('0.9'),F('1.1'),F('0.01')),true);
 for(const resolution of [100,1000])assert.equal(suitable(tool(0,20000,resolution),F(9900),F(10100),F(1)),false,'watermeter: groot bereik is geen precisie');
 assert.equal(suitable(tool(0,20000,1),F(9900),F(10100),F(1)),true);
 assert.equal(suitable(tool(0,1000,1),F(1400),F(1600),F(10)),false,'maatkan 1 l past niet voor 1,5 l in één aflezing');
 assert.equal(suitable(tool(30,3000,1),F(0),F(2000),F(1)),false,'ondergrens telt ook');
 assert.equal(equivalent(200,'cm',2000,'mm'),true);
 assert.equal(equivalent(1,'g',1000,'mg'),true);
 assert.equal(equivalent(10000,'l',10000000,'ml'),true);
 const step=F('0.2'),a=F('12.4'),error=F('0.3'),radius=add(div(step,F(2)),error);
 assert.equal(raw(add(a,radius)),'64/5');assert.equal(raw(add(a,F('-0.4'))),'12');
 for(const [b,expected]of [['10.3',-1],['10.4',0],['10.5',1]])assert.equal(cmp(difference(F(10),F('0.2'),F(b),F('0.2'))[0],F(0)),expected);
 // Gedeelde offset valt weg; niet het afzonderlijk variabele foutmodel gebruiken.
 assert.equal(raw(add(F('13.2'),F('-10.2'))),'3');
});
test('alle 60 tier/vorm/dimensiecellen × 625 seeds; ieder optieoordeel en equivalente numerieke notaties',()=>{
 const stats={executions:0,optionJudgements:0,numericEquivalents:0,decimalNotations:0,cells:{},uniquePrompts:{},uniqueContents:{}};
 for(const [id,s]of Object.entries(skills)){
  const prompts=new Set(),contents=new Set();
  for(let tier=1;tier<=5;tier++)for(const variant of s.variantsByTier[tier-1])for(const structure of s.structures){
   const key=[id,tier,variant,structure].join('/');stats.cells[key]=0;
   for(let k=0;k<N;k++){
    const seed=k%2?Math.imul(k+1,2654435761)>>>0:k,q=generate({skillId:id,tier,variant,structure,seed}),p=calculation(q),solution=solve(p),valid=answers(p,solution);
    assert.equal(valid.length,1,key+' '+seed+' '+q.prompt);
    assert.equal(feedback(q,valid[0]).correct,true,key+' '+seed+' '+valid[0]);assert.ok(feedback(q,valid[0]).feedback.includes(q.answer.explanation));
    if(solution.accept){for(const o of p.data.options){const expected=solution.accept(o.label),got=feedback(q,o.value);assert.equal(got.correct,expected,key+' '+o.label);if(!expected)assert.ok(got.feedback.length>15);stats.optionJudgements++;}}
    else{
     const equivalent=solution.values.map(x=>`${x.n*7n}/${x.d*7n}`).join(';');assert.equal(feedback(q,equivalent).correct,true);stats.numericEquivalents++;
     const decimals=solution.values.map(decimal);if(decimals.every(x=>x!==null)){for(const separator of [',','.']){const input=decimals.map(x=>x.replace(',',separator)).join(';');assert.equal(feedback(q,input).correct,true,key+' '+input);stats.decimalNotations++;}}
     const bad=[...solution.values];bad[0]=add(bad[0],F(1));assert.equal(feedback(q,bad.map(raw).join(';')).correct,false);
    }
    assert.deepEqual(q.features.evidenceSkills,[id]);assert.deepEqual(q.features.prerequisiteSkills,[]);
    assert.equal(q.features.primaryEvidenceEligible,!(id==='rk.m.001'&&tier===5));
    assert.equal(q.evidencePolicy.noSecondaryCredit,true);if(id==='rk.m.010'&&tier===5)assert.ok(q.features.coverageSignals.some(x=>x.startsWith(variant==='verschil'?'difference:':'instrument:')));
    assert.equal(q.hints.length,3);assert.equal(new Set(q.hints).size,3);assert.ok(q.hints.every(x=>x.length>20));
    assert.ok(q.answer.explanation.length>30);assert.ok(!('answer'in p)&&!('hints'in p)&&!('features'in p));
    if(k<3)assert.deepEqual(q,generate({skillId:id,tier,variant,structure,seed}));
    prompts.add(p.prompt);contents.add(q.features.contentKey);stats.executions++;stats.cells[key]++;
   }
  }
  stats.uniquePrompts[id]=prompts.size;stats.uniqueContents[id]=contents.size;
 }
 assert.equal(stats.executions,37500);console.log('4G SEEDMATRIX '+JSON.stringify(stats));
});
test('tierhandelingen verschillen werkelijk en automatische route bereikt alle vormen/dimensies',()=>{
 for(const [id,s]of Object.entries(skills)){
  assert.equal(new Set(s.variantsByTier.flat()).size,10,'geen zelfde taak onder hoger tiernummer');
  for(let tier=1;tier<=5;tier++){
   const reached=new Set();for(let seed=0;seed<2048;seed++){const q=generate({skillId:id,tier,seed});reached.add(q.features.coverageKey);}
   assert.deepEqual([...reached].sort(),s.variantsByTier[tier-1].flatMap(v=>s.structures.map(d=>`${v}:${d}`)).sort());
  }
 }
 const steps=[1,2,3].map(tier=>generate({skillId:'rk.m.010',tier,seed:42}).prompt);
 assert.match(steps[0],/meetschaal/);assert.match(steps[1],/resolutie/);assert.match(steps[2],/totale maximale/);
});
test('kritische tweede controle: modelgrenzen, onderbouwing, gelijke keuzes en antwoordlekken',()=>{
 for(const id of Object.keys(skills))for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variantsByTier[tier-1]){
  const q=generate({skillId:id,tier,variant,seed:71});
  for(let level=1;level<=3;level++)assert.equal(hint(q,level),q.hints[level-1]);
  if(id==='rk.m.001'&&tier>=3&&tier<=4){assert.match(q.prompt,/één aflezing/);assert.match(q.prompt,/geen eis aan totale meetfout/);}
  if(id==='rk.m.001'&&tier===4&&variant==='vergelijk'){const p=calculation(q),ok=p.data.options.filter(x=>solve(p).accept(x.label));assert.match(ok[0].label,/^[ABC] en [ABC]$/);}
  if(id==='rk.m.001'&&tier===5){assert.equal(q.requiresReview,true);assert.equal(publicQuestion(q).answerForm,'open-plan');assert.ok(!publicQuestion(q).prompt.includes('controlegeval'));assert.ok(!('calculationPrompt' in publicQuestion(q)));assert.equal(q.data.review.required,true);const response=feedback(q,answers(calculation(q))[0]);assert.equal(response.correct,true);assert.equal(response.primaryEvidenceEligible,false);assert.match(response.scope,/wacht op docent/);}
  const p=calculation(q),expected=answers(p)[0],broken=structuredClone(q);
  if(broken.answer.kind==='sequence')broken.answer.values[0]='999999';else broken.answer.value='999999';
  assert.equal(feedback(broken,expected).correct,false,'orakel leest geen privéantwoord');
  if(p.data.options){const altered=structuredClone(p);altered.data.options=altered.data.options.map(o=>({...o,label:p.data.options.find(x=>x.value!==expected).label}));assert.equal(answers(altered).length,0,'alleen onjuiste labels detecteren');}
 }
});
test('afzonderlijke primaire bewijssleutel, gelijkheid over antwoordvolgorde, parametergrenzen',()=>{
 for(const id of Object.keys(skills))for(const seed of [0,1,2147483648,4294967295])assert.deepEqual(generate({skillId:id,seed}),generate({skillId:id,seed}));
 for(const params of [{tier:0},{tier:6},{tier:1.5},{seed:-1},{seed:2**32},{seed:NaN},{variant:'verschil'},{structure:'temperatuur'},{skillId:'rk.m.999'}])assert.throws(()=>generate({skillId:'rk.m.001',...params}));
 assert.throws(()=>hint(generate({skillId:'rk.m.001'}),4));
 for(let seed=0;seed<100;seed++){const a=generate({skillId:'rk.m.010',tier:2,variant:'afronden',seed}),b=generate({skillId:'rk.m.010',tier:2,variant:'rapportage',seed});assert.equal(a.features.contentKey,b.features.contentKey,'zelfde afrondinhoud geeft geen nieuw inhoudsbewijs door antwoordvorm');assert.notEqual(a.features.coverageKey,b.features.coverageKey,'zelf rekenen en herkennen blijven apart verplicht');}
 const keys=new Map();for(let seed=0;seed<100;seed++){const q=generate({skillId:'rk.m.001',tier:1,variant:'grootheid',structure:'lengte',seed});if(keys.has(q.prompt))assert.equal(q.features.contentKey,keys.get(q.prompt));keys.set(q.prompt,q.features.contentKey);}
});
test('kritische spreiding: geen vaste instrumentletter of vaste eenheid; halve stappen en zekerheidsgrens',()=>{
 const letters=new Set(),pairs=new Set(),units=new Set(),cardSets=new Set(),conclusions=new Set(),resolutions=new Set(),canonical=new Map();let relabelled=0,halfCases=0,coarserWins=0,fineButInaccurate=0,smallErrorButCoarse=0;
 for(let seed=0;seed<2000;seed++){
  const q=generate({skillId:'rk.m.001',tier:3,variant:'bereik',structure:'lengte',seed}),p=publicQuestion(q);letters.add(p.data.options.find(o=>solve(p).accept(o.label)).label);
  const key=q.features.contentKey;if(canonical.has(key)&&canonical.get(key)!==q.prompt)relabelled++;canonical.set(key,q.prompt);
  const best=publicQuestion(generate({skillId:'rk.m.001',tier:4,variant:'beste',seed})),bestLabel=best.data.options.find(o=>solve(best).accept(o.label)).label;
  const specs=[...best.prompt.matchAll(/([ABC]): bereik [\d,]+–[\d,]+ \w+; resolutie \(kleinste afleesstap\) ([\d,]+)/g)].map(m=>({id:m[1],step:F(m[2])}));const finest=specs.sort((a,b)=>cmp(a.step,b.step))[0];if(!bestLabel.startsWith(finest.id+','))coarserWins++;
  const compare=publicQuestion(generate({skillId:'rk.m.001',tier:4,variant:'vergelijk',seed}));pairs.add(compare.data.options.find(o=>solve(compare).accept(o.label)).label);
  const practical=publicQuestion(generate({skillId:'rk.m.001',tier:2,variant:'praktisch',structure:'lengte',seed}));units.add(practical.data.options.find(o=>solve(practical).accept(o.label)).label);
  const card=publicQuestion(generate({skillId:'rk.m.001',tier:2,variant:'gelijkwaardig',seed}));cardSets.add(card.data.options.find(o=>solve(card).accept(o.label)).label);
  const difference=publicQuestion(generate({skillId:'rk.m.010',tier:5,variant:'verschil',seed})),label=difference.data.options.find(o=>solve(difference).accept(o.label)).label;conclusions.add(label.includes('niet aantoonbaar'));
  const instrument=publicQuestion(generate({skillId:'rk.m.010',tier:5,variant:'instrument',seed})),accepted=instrument.data.options.find(o=>solve(instrument).accept(o.label));
  const readInstrument=label=>{const m=label.match(/bereik 0–([\d,]+) \w+; resolutie ([\d,]+) \w+; aparte foutgrens per aflezing ([\d,]+)/);return {max:F(m[1]),step:F(m[2]),error:F(m[3])};};
  const chosen=readInstrument(accepted.label),target=F(instrument.prompt.match(/en daarna ([\d,]+)/)[1]);
  for(const o of instrument.data.options)if(o!==accepted){const alt=readInstrument(o.label);if(cmp(alt.max,target)>=0){if(cmp(alt.step,chosen.step)<0)fineButInaccurate++;if(cmp(alt.error,chosen.error)<0)smallErrorButCoarse++;}}
  const rounded=publicQuestion(generate({skillId:'rk.m.010',tier:2,variant:'afronden',seed}));resolutions.add(rounded.prompt.match(/resolutie ([\d,]+)/)[1]);
  const values=rounded.prompt.match(/referentiewaarde is ([\d,]+)/)[1],step=rounded.prompt.match(/resolutie ([\d,]+)/)[1],ratio=div(F(values),F(step));if(ratio.d===2n)halfCases++;
 }
 assert.deepEqual([...letters].sort(),['A','B','C']);assert.equal(pairs.size,3);assert.deepEqual([...units].sort(),['cm','m','mm']);assert.equal(cardSets.size,3);assert.equal(conclusions.size,2);assert.equal(resolutions.size,3);assert.ok(relabelled>0,'letters/volgorde maken geen nieuw inhoudsbewijs');assert.ok(halfCases>0);assert.ok(coarserWins>0&&coarserWins<2000,'de fijnste is niet altijd de beste onder de tijdvoorwaarde');assert.ok(fineButInaccurate>0&&smallErrorButCoarse>0,'resolutie en aparte foutgrens moeten echt samen worden afgewogen');
});
