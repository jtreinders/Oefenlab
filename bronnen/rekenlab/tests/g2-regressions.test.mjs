import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {prototypeSkills as skills,legacyVariants,tableBands,defaults} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {newLearner,skillState,record,mastery} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {oracle,f,compare,expression} from './oracle-v2.mjs';
const fixture=JSON.parse(readFileSync(new URL('./fixtures/v1-compat.json',import.meta.url)));
const restored=p=>{const s=JSON.parse(JSON.stringify(p.snapshot()));return new Practice(s.learner,s.session);};
let serial=0;
function play(p,n,{ids=['a.mul'],respond=()=>true}={}){const rows=[];for(let i=0;i<n;i++){if(p.session?.status!=='active')p.start({skillIds:ids,seed:Math.imul(++serial,2654435761)>>>0,sessionId:'g2-'+serial,now:1000});const q=generate(p.next(1000));rows.push(p.submit(q.questionId,respond(q,i,p)?oracle(q):'onjuist',1000));}return rows;}

test('G2: 43.000 nieuwe opgaven, onafhankelijk orakel, alle tiers/varianten en gespreide seeds',()=>{
 let count=0;const kinds=new Set(),structures=new Map();
 for(const s of Object.values(skills))for(let tier=1;tier<=5;tier++){
  const content=new Set(),types=new Set();
  for(const variant of s.variants)for(let i=0;i<200;i++){
   const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,p={skillId:s.id,tier,variant,seed,generatorVersion:'2.0.0'},q=generate(p),expected=oracle(q),r=check(q,expected);
   assert.equal(r.correct,true,JSON.stringify({p,prompt:q.prompt,expected,r}));assert.deepEqual(q,generate(p));
   assert.equal(check(q,'onzin').correct,false);assert.equal(q.generatorVersion,'2.0.0');
   for(const pattern of q.patterns)assert.equal(check(q,pattern.value).correct,false,q.prompt+' foutpatroon is correct');
   assert.equal('answer' in publicQuestion(q),false);assert.equal('patterns' in publicQuestion(q),false);
   for(const key of ['contentKey','coverageKey','operations','strategy','steps','conceptualComplexity','representation','variant','contextComplexity','prerequisiteSkills','numberRange'])assert.ok(q.features[key]!==undefined,key+' '+s.id);
   assert.ok(q.features.steps>=1);assert.equal(q.rules.geometricTolerance,.12);assert.deepEqual(generate({...p,features:q.features}),q);
   if(s.id==='a.divide')assert.equal(q.data.product%q.data.a,0);
   if(s.id==='a.remainder'){const d=q.data,whole=Math.floor(d.n/d.divisor),rem=d.n%d.divisor;assert.ok(rem>=0&&rem<d.divisor);assert.equal(d.n,d.divisor*whole+rem);}
   if(s.id==='b.order')assert.equal(new Set(q.data.shown.map(x=>f(x).join('/'))).size,q.data.shown.length);
   if(s.id==='b.order'&&q.features.coverageKey==='same-denominator')assert.equal(new Set(q.data.shown.map(x=>x.split('/')[1])).size,1);
   if(s.id==='b.order'&&q.features.coverageKey==='same-numerator')assert.equal(new Set(q.data.shown.map(x=>x.split('/')[0])).size,1);
   if(s.id==='b.add'||s.id==='b.subtract'){
    const [,a]=q.data.left.split('/').map(Number),[,b]=q.data.right.split('/').map(Number),gcd=(x,y)=>y?gcd(y,x%y):x;
    const expected=a===b?'same':a%b===0||b%a===0?'multiple':gcd(a,b)===1?'coprime':'shared-factor';assert.equal(q.features.coverageKey,expected);
    assert.equal(a===b,variant==='same');
   }
   if(s.id==='b.quantity'&&variant==='context'){assert.equal(f(expected)[1],1n);assert.ok(compare(f(expected),f(q.data.amount))<=0);}
   if(s.id==='b.recognize'){assert.equal(q.data.units,Math.ceil(q.data.n/q.data.d));assert.ok(q.data.n<=q.data.units*q.data.d);}
   kinds.add(q.answer.kind);content.add(q.features.contentKey);types.add(q.features.coverageKey);count++;
  }
  assert.ok(content.size>=(tier>=3?4:2),s.id+' tier '+tier+' onvoldoende inhoud');
  if(tier>=3)assert.ok(types.size>=2,s.id+' tier '+tier+' mist structuren');
  structures.set(s.id+':'+tier,{contents:content.size,structures:types.size});
 }
 assert.equal(count,43000);assert.deepEqual([...kinds].sort(),['number','fraction','remainder','choice','sequence','table','coordinates','graph'].sort());console.log('G2 matrix:',count,'unieke parametersets; nogmaals gegenereerd voor reproduceerbaarheid.');
});

test('G2: 20.000 oude opgaven zijn exact gelijk aan de vóór G2 vastgelegde SHA-256',()=>{
 const hash=createHash('sha256');let count=0;
 for(const s of Object.values(skills))for(let tier=1;tier<=5;tier++)for(const variant of legacyVariants[s.id])for(let seed=0;seed<100;seed++){
  const q=generate({skillId:s.id,tier,variant,seed,generatorVersion:'1.0.0'});hash.update(JSON.stringify(q)+'\n');count++;
 }
 assert.equal(count,fixture.count);assert.equal(hash.digest('hex'),fixture.sha256);
 for(const q of fixture.samples)assert.deepEqual(generate(q),q);
 assert.throws(()=>generate({skillId:'a.mul',generatorVersion:'9.0.0'}),/versie/);
});

test('G2: oude actieve opgaven behouden versie en oude sessie blijft versie 1',()=>{
 for(const snap of fixture.snapshots){
  const s=structuredClone(snap),p=new Practice(s.learner,s.session),before=generate(s.session.pending);
  assert.deepEqual(p.question(),publicQuestion(before));const answer=legacyAnswer(before);
  assert.equal(p.submit(before.questionId,answer,1000).correct,true);assert.equal(p.next().generatorVersion,'1.0.0');
  p.abort();assert.equal(p.start({skillIds:s.session.skillIds,sessionId:'new-'+s.session.sessionId}).generatorVersion,generatorVersion);
 }
 function legacyAnswer(q){if(q.answer.kind==='graph'){const a=q.answer;return {values:a.values,points:a.points,line:[a.points[0],a.points.at(-1)],scale:{...a.bounds,xStep:1,yStep:2}};}return q.answer.denominator?`${q.data.n*q.data.target}/${q.data.target}`:q.answer.value;}
});

test('G2 H: ook het afronden van een oude sessie verleent geen nieuwe claim zonder inhoudsdekking',()=>{
 const snap=structuredClone(fixture.snapshots[0]),s=snap.learner.skills['a.mul'];s.tier=5;
 s.history=Array.from({length:2},(_,i)=>({questionId:'old-repeat-'+i,tier:5,correct:true,helped:false,variant:legacyVariants['a.mul'][i],at:1000}));
 snap.session.pending.tier=5;snap.session.pending.seed=42;
 const p=new Practice(snap.learner,snap.session);
 for(let i=0;i<10;i++){p.next();p.session.pending.seed=42;p.internal=null;const q=generate(p.session.pending);p.submit(q.questionId,q.answer.value,1000);}
 assert.equal(p.summary().completedTen,true);assert.equal(p.summary().allTenCorrect,true);assert.equal(p.learner.skills['a.mul'].mastered,false);assert.deepEqual(p.learner.firstMastery,{});
});

test('G2: bestaande beheersing heeft een begrensde overgang, eerste feit blijft gelijk',()=>{
 const snap=structuredClone(fixture.mastered),p=new Practice(snap.learner,snap.session),first=structuredClone(p.learner.firstMastery);
 assert.equal(p.learner.skills['a.mul'].mastered,true);p.start({skillIds:['a.mul'],sessionId:'upgrade'});
 play(p,1);assert.equal(p.learner.skills['a.mul'].mastered,true);assert.deepEqual(p.learner.firstMastery,first);
 play(p,80);assert.deepEqual(p.learner.firstMastery,first);assert.equal(p.learner.skills['a.mul'].legacyBridge,false);
});

test('G2: overgang is geen permanente vrijstelling voor vrijwel identiek nieuw bewijs',()=>{
 const snap=structuredClone(fixture.mastered),p=new Practice(snap.learner,snap.session),first=structuredClone(p.learner.firstMastery),oldIds=p.learner.skills['a.mul'].history.map(h=>h.questionId);
 for(let i=0;i<12;i++){
  if(p.session.status!=='active')p.start({skillIds:['a.mul'],sessionId:'migration-fixed-'+i});
  p.next();p.session.pending.seed=42;p.internal=null;const q=generate(p.session.pending);p.submit(q.questionId,oracle(q),1000);
  if(i===0)assert.equal(p.learner.skills['a.mul'].mastered,true);
 }
 const s=p.learner.skills['a.mul'];assert.equal(s.mastered,false);assert.equal(s.legacyBridge,false);assert.deepEqual(p.learner.firstMastery,first);
 assert.ok(oldIds.every(id=>s.history.some(h=>h.questionId===id)));
});

test('G2: tafeltiers zijn cumulatief; hogere tiers registreren toepassen/splitsen',()=>{
 for(let tier=2;tier<=4;tier++)assert.ok(tableBands[tier-2].every(x=>tableBands[tier-1].includes(x)));
 assert.ok([3,4].every(x=>tableBands[1].includes(x)));assert.ok([6,8].every(x=>tableBands[2].includes(x)));assert.ok([7,9].every(x=>tableBands[3].includes(x)));
 const seen=new Set();for(let i=0;i<1000;i++){const q=generate({skillId:'a.mul',tier:5,seed:i});seen.add(q.data.a);assert.equal(q.features.strategy,'split-and-scale');assert.ok(q.features.steps>=2);}
 assert.ok([2,3,4,5,6,7,8,9,10].every(x=>seen.has(x)));
});

test('G2: tierdescriptoren begrenzen voorkennis en veranderen meer dan getalgrootte',()=>{
 const structures=new Map();
 for(let seed=0;seed<100;seed++)for(let tier=1;tier<=5;tier++){
  const qty=generate({skillId:'b.quantity',tier,seed});if(tier===1)assert.equal(qty.data.n,1);
  const point=generate({skillId:'c.point',tier,seed});if(tier<3)assert.ok(point.data.wanted.every(p=>p.x>=0&&p.y>=0&&Number.isInteger(p.x)&&Number.isInteger(p.y)));
  for(const id of ['c.formula','c.graph'])for(const variant of skills[id].variants){
   const q=generate({skillId:id,tier,seed,variant});
   if(tier===1){assert.equal(q.features.intercept,0);assert.ok(q.features.slope>0);}
   if(tier===2){assert.ok(q.features.intercept>0&&q.features.slope>0);}
   if(tier===3&&variant==='verband')assert.ok(q.features.intercept<0);
   if(tier===4&&variant==='verband')assert.ok(q.features.slope<0);
   if(tier===5)assert.equal(Math.abs(q.features.slope),.5);
   if(tier>=4)assert.ok(new Set(q.data.xs.slice(1).map((x,i)=>x-q.data.xs[i])).size>1);
   structures.set(id+':'+tier,(structures.get(id+':'+tier)||new Set()).add(JSON.stringify(q.data.xs)));
  }
  const eq=generate({skillId:'b.equivalent',tier,seed});if(tier>=4){assert.ok(eq.features.steps>=2);assert.notEqual(eq.data.target%Number(eq.data.source.split('/')[1]),0);}
 }
 assert.ok(structures.get('c.graph:5').size>=3);
});

test('G2: ongebruikte of cosmetische gegevens maken geen nieuwe inhoudssleutel',()=>{
 const seen=new Map();
 for(let seed=0;seed<1000;seed++)for(const variant of skills['a.context'].variants){const q=generate({skillId:'a.context',tier:1,variant,seed}),key=JSON.stringify([q.data.a,q.data.b,q.data.task]);if(seen.has(key))assert.equal(q.features.contentKey,seen.get(key));else seen.set(key,q.features.contentKey);}
 assert.ok(seen.size<2000);
 const p=new Practice();skillState(p.learner,'a.mul').tier=4;let rows=[];
 rows=play(p,80,{respond:q=>q.features.table!==7});
 for(const row of rows.filter(r=>r.features.focusTable)){const replay=generate(row);assert.equal(replay.features.contentKey,row.features.contentKey);assert.equal(replay.features.focusTable,row.features.focusTable);assert.equal(check(replay,oracle(replay)).correct,true);}
 assert.throws(()=>generate({skillId:'a.mul',tier:1,focusTable:7}),/gerichte tafel/);
});

test('G2: volgordepatronen zijn onjuist en slaan op de zichtbare som',()=>{
 let count=0;for(let tier=1;tier<=5;tier++)for(const variant of skills['a.order'].variants)for(let seed=0;seed<500;seed++){
  const q=generate({skillId:'a.order',tier,variant,seed});assert.equal(q.patterns.length,1,q.prompt);
  if(tier===1){assert.notEqual(q.data.c+q.data.a*q.data.b,(q.data.c+q.data.a)*q.data.b);assert.ok(q.prompt.includes(String(q.data.b)));}
  assert.equal(check(q,q.patterns[0].value).correct,false,q.prompt);assert.equal(check(q,q.patterns[0].value).candidate,'order-confusion');assert.equal(check(q,expression(q.data.expression)).correct,true);count++;
 }assert.equal(count,5000);
 const p=new Practice();p.start({skillIds:['a.order'],sessionId:'order-diagnosis'});
 for(let i=0;i<8;i++){const q=generate(p.next());p.submit(q.questionId,q.patterns[0].value);if(i<7)assert.equal(p.next().skillId,'a.order');}
});

test('G2: onbekende factor diagnosticeert geen som van de verborgen en bekende factor',()=>{
 const q=generate({skillId:'a.missing',tier:4,seed:234});
 assert.equal(check(q,String(q.data.product+q.data.a)).candidate,'inverse-addition');
 const hidden=String(q.data.a+q.data.b);if(hidden!==String(q.data.product+q.data.a)&&hidden!==String(q.data.product*q.data.a))assert.equal(check(q,hidden).candidate,null);
});

test('G2: rest nul, volle groepjes, losse rest en extra busje worden onderscheiden',()=>{
 let zero=0,positive=0;const tasks=new Set();
 for(let seed=0;seed<500;seed++)for(const variant of skills['a.remainder'].variants){const q=generate({skillId:'a.remainder',tier:5,variant,seed}),rest=q.data.n%q.data.divisor;tasks.add(q.data.task);rest?positive++:zero++;assert.equal(check(q,oracle(q)).correct,true);if(q.data.task==='containers'&&rest)assert.equal(check(q,String(Math.floor(q.data.n/q.data.divisor))).correct,false);}
 assert.ok(zero&&positive);assert.deepEqual([...tasks].sort(),['containers','leftovers','quotient-remainder']);
});

test('G2: herkenbare breukfouten zijn vermoedens, met taakgebonden vervolg',()=>{
 function find(id,predicate,variant=skills[id].variants[0]){for(let seed=0;seed<2000;seed++){const q=generate({skillId:id,tier:3,variant,seed});if(predicate(q))return q;}throw Error(id);}
 const q=find('b.add',q=>check(q,q.patterns.find(p=>p.code==='numerator-denominator-add')?.value).candidate==='numerator-denominator-add'),wrongAdd=q.patterns.find(p=>p.code==='numerator-denominator-add').value;
 const p=new Practice();p.start({skillIds:['b.add'],sessionId:'fractions'});
 for(let i=0;i<2;i++){const pending={...q,questionId:'fractions:q'+(i+1)};p.session.pending={...pending,helped:false,difficultyRelation:'appropriate',ownerSkillId:'b.add',routePhase:null};p.internal=null;const row=p.submit(pending.questionId,wrongAdd);assert.equal(!!row.adaptation.diagnostic,i===1);if(i===1)assert.match(row.feedback,/vermoeden/);}
 assert.equal(p.next().skillId,'b.equivalent');
 const simple=generate({skillId:'b.simplify',tier:3,seed:4});assert.equal(check(simple,`${simple.data.n}/${simple.data.d}`).numericCorrect,true);assert.equal(check(simple,`${simple.data.n}/${simple.data.d}`).candidate,'not-simplified');
 for(const id of ['b.add','b.subtract']){const sample=find(id,q=>check(q,q.patterns.find(p=>p.code==='common-denominator')?.value).candidate==='common-denominator','different');assert.equal(check(sample,sample.patterns.find(p=>p.code==='common-denominator').value).candidate,'common-denominator');}
 let found=false;for(let seed=0;seed<100;seed++){const q=generate({skillId:'b.compare',tier:3,variant:'same-numerator',seed});if(q.patterns.length){assert.equal(check(q,q.patterns[0].value).candidate,'denominator-order');found=true;}}assert.equal(found,true);
 const qty=find('b.quantity',q=>q.data.n>1);assert.equal(check(qty,String(qty.data.amount/qty.data.d)).candidate,'quantity-divide-only');
});

test('G2: 1/2 + 1/4 = 2/6 leidt pas na een tweede verwante fout tot een vermoeden',()=>{
 let first,second;
 for(let seed=0;seed<2000;seed++){
  const q=generate({skillId:'b.add',tier:2,variant:'different',seed});
  if(q.data.left==='1/2'&&q.data.right==='1/4')first??=q;
  else{const wrong=q.patterns.find(p=>p.code==='numerator-denominator-add');if(wrong&&check(q,wrong.value).candidate==='numerator-denominator-add')second??=q;}
  if(first&&second)break;
 }
 assert.ok(first&&second);const p=new Practice();skillState(p.learner,'b.add').tier=2;p.start({skillIds:['b.add'],sessionId:'literal-fraction'});
 for(const [i,q] of [first,second].entries()){
  p.next();Object.assign(p.session.pending,{skillId:q.skillId,tier:q.tier,seed:q.seed,variant:q.variant,generatorVersion:q.generatorVersion});p.internal=null;
  const pending=p.question(),wrong=i===0?'2/6':q.patterns.find(x=>x.code==='numerator-denominator-add').value,row=p.submit(pending.questionId,wrong);
  assert.equal(row.correct,false);assert.equal(row.adaptation.diagnostic,i===0?null:'numerator-denominator-add');
 }
 assert.equal(p.next().skillId,'b.equivalent');assert.match(p.session.results[1].feedback,/vermoeden/);
});

test('G2: additie wisselt operandvolgorde en equivalente antwoorden blijven geldig',()=>{
 let smallerFirst=0,largerFirst=0;
 for(let seed=0;seed<500;seed++){const q=generate({skillId:'b.add',tier:4,variant:'different',seed}),c=compare(f(q.data.left),f(q.data.right));if(c<0)smallerFirst++;if(c>0)largerFirst++;const value=f(oracle(q));assert.equal(check(q,`${value[0]*3n}/${value[1]*3n}`).correct,true);}
 assert.ok(smallerFirst>100&&largerFirst>100);
 const q=generate({skillId:'b.equivalent',tier:4,variant:'expand',seed:42});assert.equal(check(q,oracle(q)).correct,true);assert.equal(check(q,`${q.data.n}/${q.data.d}`).numericCorrect,true);assert.equal(check(q,`${q.data.n}/${q.data.d}`).notationCorrect,false);
});

test('G2: andere notatie is niet automatisch een vermoeden van onvolledig vereenvoudigen',()=>{
 const q={generatorVersion:'2.0.0',prompt:'Vereenvoudig 2/4. Schrijf als teller/noemer.',answer:{kind:'fraction',value:'1/2',simplified:true},rules:{geometricTolerance:.12}};
 assert.equal(check(q,'2/4').candidate,'not-simplified');assert.equal(check(q,'0,5').numericCorrect,true);assert.equal(check(q,'0,5').notationCorrect,false);assert.equal(check(q,'0,5').candidate,null);assert.equal(check(q,'1/2').correct,true);
});

test('G2: negatieve/decimale coördinaten en constructie over het echte x-interval',()=>{
 let negatives=0,decimals=0;for(let seed=0;seed<100;seed++){const q=generate({skillId:'c.point',tier:5,seed}),points=oracle(q);if(points.some(p=>p.x<0||p.y<0))negatives++;if(points.some(p=>!Number.isInteger(p.x)||!Number.isInteger(p.y)))decimals++;assert.equal(check(q,points).correct,true);assert.equal(check(q,points.map(p=>({...p,x:p.x+1}))).correct,false);}
 assert.ok(negatives&&decimals);
 const q=generate({skillId:'c.graph',tier:5,seed:123}),good=oracle(q);assert.equal(check(q,good).correct,true);
 const alt=structuredClone(good);alt.scale={xMin:-4,xMax:5,yMin:q.data.bounds.yMin-2,yMax:q.data.bounds.yMax+2,xStep:.5,yStep:2};assert.equal(check(q,alt).correct,true);
 const bad=structuredClone(good);bad.line=bad.line.map(p=>({...p,y:p.y+.05*(p.x-1)}));assert.equal(check(q,bad).components.line,false);assert.equal(q.rules.geometricTolerance,.12);
 const tuples=new Set();for(let seed=0;seed<20;seed++)tuples.add(JSON.stringify(generate({skillId:'c.graph',tier:4,seed}).data.xs));assert.ok(tuples.size>1);
});

test('G2 H: één tafelfeit in twee presentaties bewijst geen beheersing',()=>{
 const p=new Practice();skillState(p.learner,'a.mul').tier=5;const keys=new Set(),variants=new Set();
 for(let i=0;i<40;i++){if(p.session?.status!=='active')p.start({skillIds:['a.mul'],sessionId:'same-'+i});p.next();p.session.pending.seed=42;p.internal=null;const q=generate(p.session.pending);keys.add(q.features.contentKey);variants.add(q.variant);p.submit(q.questionId,oracle(q),1000);}
 assert.equal(keys.size,1);assert.equal(variants.size,2);assert.equal(p.learner.skills['a.mul'].mastered,false);assert.deepEqual(p.learner.firstMastery,{});
});

test('G2 H: inhoudsbeleid geldt per vaardigheid en is configureerbaar',()=>{
 for(const id of Object.keys(skills)){
  // Unit-invariant: verschillende presentatielabels mogen nooit één identiek
  // inhoudsgeval met identieke structuur alsnog als brede dekking laten tellen.
  const s={skillId:id,tier:5,evidenceVersion:2,history:Array.from({length:20},(_,i)=>({tier:5,correct:true,helped:false,variant:skills[id].variants[i%skills[id].variants.length],contentKey:'same-math',coverageKey:'same-structure'}))};
  assert.equal(mastery(s),false,id);
 }
 const p=new Practice(undefined,null,{coveragePolicies:{...defaults.coveragePolicies,'a.mul':{minContents:1,minStructures:1}}});skillState(p.learner,'a.mul').tier=5;
 for(let i=0;i<12;i++){if(p.session?.status!=='active')p.start({skillIds:['a.mul'],sessionId:'config-'+i});p.next();p.session.pending.seed=42;p.internal=null;const q=generate(p.session.pending);p.submit(q.questionId,oracle(q),1000);}
 assert.equal(p.learner.skills['a.mul'].mastered,true);
});

test('G2 D: tafel-7-hiaten blijven gericht bereikbaar, zonder andere doelen te verdringen',()=>{
 let p=new Practice();skillState(p.learner,'a.mul').tier=4;let wrong=0,focused=0;const firstEvents=[];
 const rows=play(p,160,{ids:['a.mul','b.add'],respond:(q,i,p)=>{const wrong7=q.skillId==='a.mul'&&q.features.table===7;if(wrong7)wrong++;if(q.features.focusTable===7){focused++;assert.ok(q.tier<=4);}return !wrong7;}});
 assert.ok(wrong>=4&&focused>=2);assert.equal(p.learner.skills['a.mul'].tableEvidence[7].suspected,true);assert.equal(p.learner.skills['a.mul'].mastered,false);
 assert.ok(rows.slice(-20).some(r=>r.skillId==='b.add'));assert.ok(rows.slice(-20).some(r=>r.features.focusTable===7));
 firstEvents.push(...rows.flatMap(r=>r.adaptation.firstMastery?[r.adaptation.firstMastery]:[]));p=restored(p);
 const success=play(p,160,{ids:['a.mul','b.add']});firstEvents.push(...success.flatMap(r=>r.adaptation.firstMastery?[r.adaptation.firstMastery]:[]));
 assert.equal(p.learner.skills['a.mul'].tableEvidence[7].suspected,false);assert.equal(p.learner.skills['a.mul'].mastered,true);
 const ids=firstEvents.map(e=>e.skillId);assert.equal(new Set(ids).size,ids.length);
});

test('G2 D: gerichte basisherhaling vervangt geen G1-voorvaardigheidshercheck op eigen niveau',()=>{
 const p=new Practice();const s=skillState(p.learner,'a.mul');s.tier=5;s.tableTurn=2;
 s.tableEvidence={2:{recent:[{correct:false},{correct:false}],suspected:true,successes:0,facts:[],tier:1,lastReviewed:2}};
 skillState(p.learner,'a.divide').tier=4;
 play(p,3,{ids:['a.divide'],respond:()=>false});const q=p.next();
 assert.equal(q.skillId,'a.mul');assert.equal(q.tier,5);assert.equal(q.features.focusTable,null);
});

test('G2: iedere vaardigheid kan met echt gevarieerde opgaven beheersing aantonen',()=>{
 for(const id of Object.keys(skills)){
  const p=new Practice(),s=skillState(p.learner,id),pool=[],contents=new Set(),types=new Set(),variants=new Set(),policy=defaults.coveragePolicies[id];s.tier=5;
  outer:for(let seed=0;seed<500;seed++)for(const variant of skills[id].variants){
   const q=generate({skillId:id,tier:5,variant,seed});
   if(contents.size<policy.minContents&&!contents.has(q.features.contentKey)||types.size<policy.minStructures&&!types.has(q.features.coverageKey)||variants.size<2&&!variants.has(variant)){
    pool.push(q);contents.add(q.features.contentKey);types.add(q.features.coverageKey);variants.add(variant);
   }
   if(contents.size>=policy.minContents&&types.size>=policy.minStructures&&variants.size>=2)break outer;
  }
  assert.ok(pool.length<=12,id+' geen haalbaar bewijsvenster');
  for(let i=0;i<12;i++){const q={...pool[i%pool.length],questionId:id+':proof'+i};record(p.learner,q,check(q,oracle(q)),false,1000);}
  assert.equal(s.mastered,true,id);assert.equal(Object.keys(p.learner.firstMastery).length,1,id);
 }
});

test('G2: uitvoer blijft door de bestaande ongewijzigde Rekenhuis-validator geaccepteerd',()=>{
 const p=new Practice();play(p,10,{ids:['a.mul','b.add','c.read']});const s=p.summary();assert.equal(s.contractVersion,'1.0');assert.equal(s.results.length,10);assert.equal(validateResult(s),s);
 assert.deepEqual(Object.keys(s).sort(),['contractVersion','sessionId','eventId','status','completedTen','allTenCorrect','results','firstMasteredSkills','events'].sort());
 assert.ok(s.results.every(r=>!('planner' in r)&&r.features.contentKey&&r.generatorVersion===generatorVersion));
});
