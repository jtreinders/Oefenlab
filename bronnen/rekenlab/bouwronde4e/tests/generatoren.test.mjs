import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,publicQuestion,feedback,hint,skills,coverageKeys} from '../index.mjs';
import {solve,answerFromPublic,labelCorrect,read,eq,fraction as F,raw,times,over,plus} from './orakel.mjs';
const N=Number(process.env.REKENLAB_4E_N??625);
if(!Number.isSafeInteger(N)||N<1)throw Error('REKENLAB_4E_N moet positief geheel zijn');
const visible=q=>({...publicQuestion(q),skillId:q.skillId});
const stats={questions:0,choices:0,numeric:0,wrongOptions:0,wrongPatterns:0,notations:0,wrongUnits:0,contextChecks:0,cells:{},uniquePrompts:{},uniqueContents:{}};

test('orakel: handmatig controleerbare ankers en eenheidsgrenzen',()=>{
 const cases=[['rk.m.003','Reken 2,35 m om naar cm.','235'],['rk.m.004','Reken 1,75 kg om naar g.','1750'],['rk.m.005','Reken 0,65 l om naar ml.','650'],['rk.m.006','Reken 2 m² om naar cm².','20000'],['rk.m.006','Reken 1 ha om naar m².','10000'],['rk.m.007','Reken 1 m³ om naar l.','1000'],['rk.m.007','Reken 1 dm³ om naar cm³.','1000'],['rk.m.021','Reken 1,5 uur om naar min.','90'],['rk.m.021','Start: 23:50. Einde: 00:20 op de volgende dag. Hoeveel min duurt dit?','30'],['rk.v.024','Een fietser rijdt met constante snelheid 12 km/uur. De reistijd is 90 s. Hoeveel m wordt afgelegd?','300'],['rk.v.025','noten kost 4 euro per 1 kg. Er zijn geen vaste kosten. Je koopt 250 g. Hoeveel euro betaal je?','1']];
 for(const [skillId,prompt,value] of cases)assert.ok(eq(solve({skillId,prompt}).value,read(value)),prompt);
 assert.equal(labelCorrect({kind:'number',value:F(2),unit:'m²'},'2 m'),false);
 assert.equal(labelCorrect({kind:'number',value:F(2),unit:'m³'},'2 m²'),false);
 assert.equal(labelCorrect({kind:'number',value:F(2),unit:'kg'},'2 l'),false);
});

test('volledige onafhankelijke seedmatrix; alle opties en getalnotaties',()=>{
 const unique={},contents={};
 for(const [id,m] of Object.entries(skills)){
  unique[id]=new Set();contents[id]=new Set();
  for(let tier=1;tier<=5;tier++)for(const variant of m.variants)for(const structure of m.structures){
   const key=`${id}/${tier}/${variant}/${structure}`;let count=0;
   for(let seed=0;seed<N;seed++){
    const params={skillId:id,tier,variant,structure,seed},q=generate(params),p=visible(q),solution=solve(p),answer=answerFromPublic(p,solution),result=feedback(q,answer);
    assert.equal(result.correct,true,key+' seed '+seed+' '+q.prompt);
    assert.deepEqual(q.features.evidenceSkills,[id]);
    assert.equal(q.features.coverageKey,`${variant}:${structure}`);
    assert.equal(q.hints.length,3);assert.ok(q.hints.every(h=>typeof h==='string'&&h.length>15));
    assert.equal(new Set(q.hints).size,3);
    assert.ok(q.answer.explanation.length>20);
    assert.equal(q.generatorVersion,'0.1.0');
    assert.equal(Object.hasOwn(p,'answer'),false);assert.equal(Object.hasOwn(p,'hints'),false);
    assert.equal(Object.hasOwn(p,'features'),false);assert.equal(Object.hasOwn(p,'patterns'),false);
    assert.match(p.questionId,/^4e-[a-f0-9]{16}$/);
    if(q.answer.kind==='choice'){
     stats.choices++;
     for(const option of p.data.options){const expected=labelCorrect(solution,option.label);assert.equal(feedback(q,option.value).correct,expected);if(!expected){stats.wrongOptions++;assert.ok(feedback(q,option.value).feedback.length>15);}}
    }else{
     stats.numeric++;
     assert.ok(eq(read(q.answer.value),solution.value));
     const scaled=`${solution.value.n*7n}/${solution.value.d*7n}`;
     assert.equal(feedback(q,scaled).correct,true);stats.notations++;
     // Alleen eindige decimalen: exact opbouwen, nooit afronden om gelijkheid te claimen.
     const v=solution.value;let d=v.d,k=0;while(d%2n===0n){d/=2n;k++;}let j=0;while(d%5n===0n){d/=5n;j++;}
     if(d===1n){const nPlaces=Math.max(k,j),scale=10n**BigInt(nPlaces),n=v.n*scale/v.d,s=String(n).padStart(nPlaces+1,'0'),decimal=nPlaces?s.slice(0,-nPlaces)+','+s.slice(-nPlaces):s;
      assert.equal(feedback(q,decimal).correct,true);assert.equal(feedback(q,decimal.replace(',','.')).correct,true);stats.notations+=2;
     }
     const wrong=[times(v,F(10)),over(v,F(10)),plus(v,F(1)),over(v,F(60)),times(v,F(1000))].filter(x=>!eq(v,x));
     for(const w of wrong){assert.equal(feedback(q,raw(w)).correct,false);stats.wrongPatterns++;}
     for(const w of q.patterns){assert.equal(feedback(q,w.value).correct,false);assert.ok(feedback(q,w.value).feedback.length>15);stats.wrongPatterns++;}
     for(const u of ['kg','m','l','uur','m²','m³'].filter(x=>x!==solution.unit)){
      assert.equal(feedback(q,answer+' '+u).correct,false);stats.wrongUnits++;
     }
     // Een juiste numerieke waarde krijgt geen score als een suffix de vaste veldvorm schendt.
     assert.equal(feedback(q,answer+' '+solution.unit).correct,false);
     if(id==='rk.v.025'&&solution.unit==='euro')assert.equal((solution.value.n*100n)%solution.value.d,0n,'geen fractie van een cent');
    }
    if(seed<4){
     assert.deepEqual(generate(params),q);
     const other=generate({...params,context:1-(seed%2)});
     assert.equal(other.answer.value,q.answer.value);assert.equal(other.features.contentKey,q.features.contentKey);stats.contextChecks++;
    }
    unique[id].add(p.prompt);contents[id].add(q.features.contentKey);count++;stats.questions++;
   }
   stats.cells[key]=count;
  }
  stats.uniquePrompts[id]=unique[id].size;stats.uniqueContents[id]=contents[id].size;
 }
 assert.equal(stats.questions,Object.values(stats.cells).reduce((a,b)=>a+b,0));
 console.log('4E MASSATEST '+JSON.stringify(stats));
});

test('automatische variant/structuurkeuze bereikt alle verplichte combinaties per tier',()=>{
 for(const [id,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++){
  const reached=new Set();for(let seed=0;seed<2048;seed++)reached.add(generate({skillId:id,tier,seed}).features.coverageKey);
  assert.deepEqual([...reached].sort(),[...coverageKeys[id]].sort(),id+' tier '+tier);
 }
});

test('parameters, hints, afzonderlijke publieke modellen en seedgrenzen',()=>{
 const base={skillId:'rk.m.003'};
 for(const p of [{skillId:'rk.m.999'},{tier:0},{tier:6},{tier:1.5},{seed:-1},{seed:2**32},{seed:NaN},{variant:'onbekend'},{structure:'onbekend'},{context:2}])assert.throws(()=>generate({...base,...p}));
 for(const seed of [0,1,2**31,2**32-1]){const q=generate({...base,seed});assert.deepEqual(q,generate({...base,seed}));for(let l=1;l<=3;l++)assert.equal(hint(q,l),q.hints[l-1]);for(const l of [0,4,1.2])assert.throws(()=>hint(q,l));const p=publicQuestion(q);p.data.unit='gehackt';assert.notEqual(q.data.unit,p.data.unit);}
});

test('ontbrekend kwadraat/kubiek, factorinversie, 100 minuten en onjuiste afronding afwijzen',()=>{
 for(const [id,wrong] of [['rk.m.006','200'],['rk.m.007','20']]){
  const unit=id.endsWith('006')?'m²':'dm³',target=id.endsWith('006')?'cm²':'cm³';
  const synthetic={skillId:id,prompt:`Reken 2 ${unit} om naar ${target}.`};assert.ok(!eq(solve(synthetic).value,read(wrong)));
 }
 for(const id of ['rk.m.006','rk.m.007','rk.m.021'])for(let seed=0;seed<100;seed++){
  const q=generate({skillId:id,tier:5,seed,variant:skills[id].variants[0],structure:skills[id].structures[0]}),p=visible(q),s=solve(p);
  for(const wrong of [over(s.value,F(10)),over(s.value,F(100)),times(s.value,F(100)),plus(s.value,F(1,100))])if(!eq(wrong,s.value))assert.equal(feedback(q,raw(wrong)).correct,false);
 }
});

test('orakel detecteert verminkt privéantwoord en onjuiste keuzelabels',()=>{
 const q=generate({skillId:'rk.m.003',seed:19}),p=visible(q),a=answerFromPublic(p);
 const changed=structuredClone(q);changed.answer.value='999999999';assert.equal(feedback(changed,a).correct,false);
 const c=generate({skillId:'rk.m.006',variant:'fout-herstellen',seed:13});
 const cp=visible(c),s=solve(cp),right=cp.data.options.find(o=>labelCorrect(s,o.label));right.label=right.label.replace('²','³');assert.throws(()=>answerFromPublic(cp));
});


test('gelijkwaardige gemengde breuken, duizendgroepering en afgekapt antwoord',()=>{
 let mixed=0,grouped=0,nonTerminating=0;
 for(const id of ['rk.m.003','rk.m.021','rk.v.024','rk.v.025'])for(let seed=0;seed<300;seed++){
  const q=generate({skillId:id,tier:3,variant:skills[id].variants[0],seed,structure:skills[id].structures[0]}),s=solve(visible(q));if(q.answer.kind!=='number')continue;
  const v=s.value,whole=v.n/v.d,rest=v.n%v.d;
  if(whole>0n&&rest>0n){assert.equal(feedback(q,`${whole} ${rest}/${v.d}`).correct,true);mixed++;}
  if(v.d===1n&&v.n>=1000n){assert.equal(feedback(q,String(v.n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')).correct,true);grouped++;}
 }
 for(let seed=0;seed<100;seed++){
  const q=generate({skillId:'rk.m.021',tier:3,variant:'terugrekenen-en-eindtijd',structure:'eenheden',seed}),s=solve(visible(q)),approx=Number(s.value.n)/Number(s.value.d),truncated=approx.toFixed(2);
  if(!eq(read(truncated),s.value)){assert.equal(feedback(q,truncated).correct,false);nonTerminating++;}
 }
 assert.ok(mixed>0);assert.ok(grouped>0);assert.ok(nonTerminating>0);
});
