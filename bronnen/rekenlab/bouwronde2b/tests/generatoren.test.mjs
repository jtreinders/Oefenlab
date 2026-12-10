import {calibratedVersion} from '../../../../site/wiskunde/rekenlab/versions.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate,skills,publicQuestion,feedback,explain,foutpatronen,coverageKeys} from '../index.mjs';
import {check} from '../../../../site/wiskunde/rekenlab/check.mjs';
import {generatorVersion} from '../../../../site/wiskunde/rekenlab/versions.mjs';
import {skills as active} from '../../../../site/wiskunde/rekenlab/skills.mjs';
import {value,same,read,wrong,round} from './orakel.mjs';
import {rounded,parse,text,mul,div,decimal} from '../exact.mjs';
const SEEDS=2000;
for(const skillId of Object.keys(skills))for(let tier=1;tier<=5;tier++)for(const variant of skills[skillId].variants){
 test(`${skillId} tier ${tier} ${variant}: ${SEEDS} seeds`,()=>{
 const content=new Set(),coverage=new Set();
 for(let seed=0;seed<SEEDS;seed++){
 const args={skillId,tier,variant,seed},q=generate(args),o=read(q.prompt);
 assert.ok(same(value(q.answer.value),o.answer),q.prompt);
 assert.ok(check(q,q.answer.value).correct,q.prompt);
 assert.deepEqual(generate(args),q);
 assert.doesNotThrow(()=>JSON.stringify(q));
 assert.ok(coverageKeys[skillId].includes(q.features.coverageKey));assert.equal(q.skillId,skillId);assert.deepEqual(q.features.evidenceSkills,[skillId]);
 assert.equal(q.hints.length,3);assert.equal(new Set(q.hints).size,3);
 assert.ok(q.hints.every(s=>s.length>30&&!/[=]/.test(s)));
 assert.ok(!/\d\.\d|undefined|NaN|Infinity/.test([q.prompt,...q.hints,explain(q)].join(' ')));
 assert.ok(/Rond|exact|ontbrekende factor|Hoeveel|zo eenvoudig mogelijke breuk/.test(q.prompt));
 assert.ok(o.b===undefined||o.b[0]>0n);
 if(o.places===null&&q.answer.kind==='number'&&variant!=='equivalent'){
 let d=o.answer[1];while(d%2n===0n)d/=2n;while(d%5n===0n)d/=5n;
 // Orakelbreuken zijn niet gereduceerd: overtollige factoren mogen in teller zitten.
 assert.equal(o.answer[0]%d,0n);
 }
 const p=publicQuestion(q);
 assert.ok(!('answer' in p)&&!('patterns' in p));assert.ok(!JSON.stringify(p).includes('explanation'));
 assert.ok(!p.answerInstruction.includes('heel getal'));
 assert.deepEqual(p.hints,q.hints);
 const seen=[];
 for(const pattern of q.patterns){
 assert.ok(foutpatronen[pattern.code]);assert.ok(!same(value(pattern.value),o.answer));
 assert.ok(wrong(q.prompt,pattern.code).some(x=>same(x,value(pattern.value))),pattern.code+' '+q.prompt);
 assert.ok(!seen.some(x=>same(x,value(pattern.value))));seen.push(value(pattern.value));
 const c=check(q,pattern.value);assert.equal(c.correct,false);assert.equal(c.candidate,pattern.code);
 assert.equal(feedback(q,pattern.value).candidate,c.candidate);
 assert.ok(feedback(q,pattern.value).hint.length>30);
 }
 assert.ok(q.patterns.length>=1);
 content.add(q.features.contentKey);coverage.add(q.features.coverageKey);
 }
 // Tier 1 benadert zes unieke rationale families: derden en zesden, ook boven 1.
 const minimum=skillId==='rk.g.043'&&tier===1&&variant==='approximate'?6:8;
 assert.ok(content.size>=minimum,`Te weinig inhoud: ${content.size}`);assert.equal(coverage.size,1);
 });
}
test('Afrondingsgrenzen onafhankelijk, direct en exact',()=>{
 for(const [s,p,out] of [['1,004',2,'1'],['1,005',2,'1,01'],['2,675',2,'2,68'],['9,995',2,'10'],['1,449',1,'1,4'],['2/3',2,'0,67'],['1/3',2,'0,33']]){assert.ok(same(round(value(s),p),value(out)));assert.ok(same(value(text(rounded(parse(s),p))),value(out)));}
});
test('Equivalentie, breuknotatie en geen ongeoorloofde benadering',()=>{
 const q=generate({skillId:'rk.g.043',variant:'to-fraction',seed:21,tier:3});
 const [n,d]=q.answer.value.split('/').map(BigInt);
 assert.ok(check(q,`${n*2n}/${d*2n}`).numericCorrect);assert.equal(check(q,`${n*2n}/${d*2n}`).notationCorrect,false);
 assert.equal(feedback(q,'abc').category,'notation');
 for(const skillId of ['rk.g.040','rk.g.041','rk.g.043']){
 const q=generate({skillId,tier:3,seed:9,variant:skills[skillId].variants[0]});
 const a=value(q.answer.value);assert.ok(check(q,`${a[0]*2n}/${a[1]*2n}`).correct);
 assert.ok(!check(q,'0,333').correct);
 }
});
test('Ontwerp én runtime geregistreerd; ongeldige parameters en hoge seeds',()=>{
 assert.ok(calibratedVersion(generatorVersion));
 for(const skillId of Object.keys(skills)){
 assert.ok(active[skillId]);
 for(const tier of [0,6,1.5])assert.throws(()=>generate({skillId,tier}));
 for(const seed of [-1,1.1,2**32,NaN])assert.throws(()=>generate({skillId,seed}));
 for(const seed of [0,2**31,2**32-1])assert.deepEqual(generate({skillId,seed}),generate({skillId,seed}));
 assert.throws(()=>generate({skillId,variant:'onbekend'}));
 }
 assert.throws(()=>generate({skillId:'rk.g.039'}));
});

test('Gelijke rekenfeiten in kale som en context geven dezelfde inhoudssleutel',()=>{
 for(const skillId of ['rk.g.040','rk.g.041'])for(let tier=1;tier<=5;tier++)for(let seed=0;seed<100;seed++){
 const a=generate({skillId,tier,seed,variant:skillId==='rk.g.040'?'product':'exact'});
 const b=generate({skillId,tier,seed,variant:'context'});
 assert.equal(a.features.contentKey,b.features.contentKey);
 }
});
test('Kernvoorbeelden onafhankelijk nagerekend en specifieke feedback bereikbaar',()=>{
 for(const [a,b,out] of [['4','0,5','2'],['2,5','0,4','1'],['0,06','0,3','0,018'],['12,5','1,2','15']]){
 assert.ok(same(value(text(mul(parse(a),parse(b)))),value(out)));
 }
 let found=false;
 for(let seed=0;seed<2000;seed++){
 const q=generate({skillId:'rk.g.041',tier:2,variant:'exact',seed});
 if(q.prompt.startsWith('Bereken 3 : 0,5.')){
 assert.equal(check(q,'1,5').candidate,'divide-as-multiply');
 assert.match(feedback(q,'1,5').hint,/Hoeveel/);found=true;break;
 }
 }
 assert.ok(found);
});

test('Eindnullen en equivalente exacte invoer behouden hun waarde',()=>{
 let q;
 for(let seed=0;seed<2000;seed++){
 const candidate=generate({skillId:'rk.g.043',tier:1,variant:'to-decimal',seed});
 if(same(value(candidate.answer.value),value('0,5'))){q=candidate;break;}
 }
 assert.ok(q);
 for(const answer of ['0,5','0,50','0.500','1/2','2/4'])assert.ok(check(q,answer).correct);
 assert.ok(!check(q,'0,49').correct);
});

test('Voorbeeldquotiënten en omzettingen met exacte hulpmiddelen',()=>{
 for(const [a,b,out] of [['6,4','2','3,2'],['3','0,5','6'],['1,44','0,12','12'],['5','8','0,625']])assert.ok(same(value(text(div(parse(a),parse(b)))),value(out)));
 for(const [a,out] of [['1/2','0,5'],['3/4','0,75'],['1/8','0,125'],['3/8','0,375']])assert.equal(decimal(parse(a)),out);
 assert.equal(text(parse('0,2')),'1/5');assert.equal(text(parse('0,375')),'3/8');
});

test('Verwisselde factoren blijven hetzelfde rekenfeit',()=>{
 const families=new Map();let repetitions=0;
 for(let seed=0;seed<2000;seed++){
 const q=generate({skillId:'rk.g.040',tier:2,variant:'product',seed});
 const m=/Bereken ([\d,]+) × ([\d,]+)/.exec(q.prompt);
 const key=[m[1],m[2]].sort().join('|');
 if(families.has(key)){assert.equal(q.features.contentKey,families.get(key));repetitions++;}
 else families.set(key,q.features.contentKey);
 }
 assert.ok(repetitions>100);
});
