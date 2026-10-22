import test from 'node:test';
import assert from 'node:assert/strict';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
const q=(answer,extra={})=>({answer,rules:{geometricTolerance:.12},generatorVersion:'2.2.0',hint:'Controleer je berekening.',...extra});
test('10 : 5: concrete diagnose, zonder gewijzigde score of kandidaat',()=>{
 const task=q({kind:'remainder',quotient:2,remainder:0,divisor:5});
 for(const [raw,category,fragment] of [['2','incomplete','Vul in: 2 rest 0'],['2 rest 0','correct','Goed'],['3 rest 0','partial','Je rest klopt'],['1 rest 5','calculation','nog een hele groep'],['2 rest 1','partial','hele groepen goed'],['2 rest','incomplete','Schrijf ook de rest'],['?', 'notation','notatie niet'],['','incomplete','nog'],['3','calculation','volle groepen'],['3 rest 1','calculation','daarna']]){
  const r=check(task,raw);assert.equal(r.category,category);assert.equal(r.correct,raw==='2 rest 0');assert.equal(r.candidate,null);if(raw!=='')assert.ok(r.feedback.includes(fragment),r.feedback);assert.equal(r.hint,r.feedback.slice(2));
 }
 const r=check(q({kind:'remainder',quotient:2,remainder:1,divisor:5}),'2');assert.equal(r.category,'incomplete');assert.match(r.feedback,/Bereken wat overblijft/);assert.doesNotMatch(r.feedback,/Vul in/);
});
test('bestaande foutpatronen sturen feedback in alle rekenmodules',()=>{
 for(const code of ['truncate','carry-forgotten','borrow-not-reduced','table-neighbour','numerator-denominator-add','scale-reading','notation-thousands-point']){
  const r=check(q({kind:'number',value:'10'},{patterns:[{value:'9',code}]}),'9');assert.equal(r.candidate,code);assert.doesNotMatch(r.feedback,/Nog niet helemaal/);assert.equal(r.category,code.startsWith('notation')?'notation':'calculation');
 }
});
test('getal, breuk en keuze: leeg, notatie en rekenfout',()=>{
 for(const kind of ['number','fraction','choice'])assert.equal(check(q({kind,value:'2'}),'').category,'incomplete');
 assert.equal(check(q({kind:'number',value:'2'}),'twee').category,'notation');
 assert.equal(check(q({kind:'number',value:'2'}),'3').category,'calculation');
 const r=check(q({kind:'fraction',value:'1/2',simplified:true}),'2/4');assert.equal(r.numericCorrect,true);assert.equal(r.correct,false);assert.match(r.feedback,/Vereenvoudig/);
 assert.match(check(q({kind:'fraction',value:'1/2',denominator:8}),'1/2').feedback,/noemer 8/);
});
test('tabel en reeks: ontbrekend, onleesbaar, gedeeltelijk en fout',()=>{
 for(const kind of ['table','sequence'])for(const [xs,category] of [[['1',''],'incomplete'],[['1','?'],'notation'],[['1','3'],'partial'],[['3','4'],'calculation'],[['1','2'],'correct']]){
  assert.equal(check(q({kind,values:['1','2']}),kind==='sequence'?xs.join(';'):xs).category,category);
 }
});
test('grafiek: behoud juiste onderdelen en benoem eerstvolgende stap',()=>{
 const task=q({kind:'graph',values:['1','2'],points:[{x:0,y:1},{x:1,y:2}],m:1,b:1,interval:[0,1]});
 const r=check(task,{values:['1','2'],points:[],line:[],scale:{xMin:0,xMax:2,yMin:0,yMax:3,xStep:1,yStep:1}});
 assert.equal(r.category,'partial');assert.match(r.feedback,/Dit klopt al: tabelwaarden, schaalverdeling/);assert.match(r.hint,/elk paar/);
 assert.equal(check(task,{}).category,'incomplete');
 assert.equal(check(q({kind:'coordinates',points:[{x:0,y:1}]}),[]).category,'incomplete');
});
test('verbeteren en gerichte hints veranderen eerste bewijs en contract niet',()=>{
 const p=new Practice();p.start({skillIds:['a.remainder'],seed:42});const publicQ=p.question(),full=generate(p.session.pending);
 p.submit(publicQ.questionId,'?');const before=structuredClone(p.learner),summary=p.summary();
 const correct=`${full.answer.quotient} rest ${full.answer.remainder}`;
 assert.equal(p.retry(publicQ,correct).correct,true);assert.deepEqual(p.learner,before);assert.deepEqual(p.summary(),summary);assert.equal(summary.contractVersion,'1.0');assert.equal(summary.results[0].correct,false);
});
test('fout antwoord onthult geen gegenereerde uitwerking',()=>{
 const task=q({kind:'number',value:'200',explanation:'Het antwoord is 200.'});
 assert.doesNotMatch(check(task,'10').feedback,/200/);
 assert.match(check(task,'200').feedback,/Uitleg:/);
 const notation=check(q({kind:'number',value:'2000'}),'2.000');
 assert.equal(notation.candidate,'notation-thousands-point');assert.equal(notation.category,'notation');
});
