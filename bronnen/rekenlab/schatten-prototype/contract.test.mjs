import test from 'node:test';
import assert from 'node:assert/strict';
import {assess,validateTask,newAttemptState,revealHint,submit} from './contract.mjs';
import {tasks} from './tasks.mjs';
const response=(value,unit,reference={id:'custom',value:'1',unit,count:'1'})=>({estimate:{value,unit},reference,explanation:'Mijn eigen vergelijking; inhoud vraagt docentbeoordeling.'});
test('handankers: equivalente eenheden, meerdere redelijke antwoorden, geen tekstscore',()=>{
 for(const [id,value,unit] of [['deur','200','cm'],['deur','2.1','m'],['tafel','1500','mm'],['water','500','g'],['water','0,55','kg'],['kan','100','cl'],['kan','1000','ml'],['gang','9','m'],['gang','780','cm']]){
  const r=assess(tasks.find(t=>t.id===id),response(value,unit));
  assert.equal(r.number,'reasonable');assert.equal(r.reasoning,'manual-review');assert.equal(r.decision,'review');assert.equal(r.evidenceEligible,false);
 }
 const a=response('2','m');a.explanation='Bananen hebben gelijk';
 assert.equal(assess(tasks[0],a).reasoning,'manual-review');
});
test('onafhankelijk integerorakel: taakbanden, grenzen en SI-equivalentie',()=>{
 // Eigen millimeter/gram/milliliterankers, geen maker- of correctorimports.
 const fixtures=[['deur',1800,2300,['m','cm','mm'],[1000,10,1]],['tafel',1350,1650,['m','cm','mm'],[1000,10,1]],['water',400,600,['kg','g'],[1000,1]],['kan',800,1200,['l','cl','ml'],[1000,10,1]],['gang',7200,9600,['m','cm','mm'],[1000,10,1]]];
 let checks=0;
 for(const [id,lo,hi,us,scale] of fixtures){const task=tasks.find(t=>t.id===id);
  for(let n=Math.max(1,lo-50);n<=hi+50;n++)for(let i=0;i<us.length;i++){
   const actual=assess(task,response(String(n/scale[i]),us[i]));
   assert.equal(actual.number,n>=lo&&n<=hi?'reasonable':'outside-model',`${id} ${n} ${us[i]}`);checks++;
  }
 }
 console.log('Onafhankelijke schattingsgrenzen/SI',checks);
});
test('gesloten en open grenzen exact, ook veel decimalen en onjuiste dimensies',()=>{
 const t=structuredClone(tasks[0]);t.bands=[{low:'1.8',high:'2.3',lowClosed:false,highClosed:false}];
 for(const x of ['1.8','2.3'])assert.equal(assess(t,response(x,'m')).number,'outside-model');
 assert.equal(assess(t,response('1.800000000001','m')).number,'reasonable');
 assert.equal(assess(t,response('2.299999999999','m')).number,'reasonable');
 assert.equal(assess(t,response('2.300000000001','m')).number,'outside-model');
 for(const unit of ['kg','l','m²','unknown']){const r=assess(t,response('2',unit));assert.notEqual(r.unit,'compatible');assert.equal(r.decision,'revise');}
});
test('ongeldige invoer wordt niet stilzwijgend omgerekend of afgerond',()=>{
 for(const raw of ['',0,NaN,Infinity,null,{},'-1','0','1e3','1/2','2 m','1,2.3','9'.repeat(1000),'<script>','2\n3'])assert.equal(assess(tasks[0],response(raw,'m')).number,'invalid');
 assert.equal(assess(tasks[0],null).number,'invalid');
 const noText=response('2','m');noText.explanation='';assert.equal(assess(tasks[0],noText).decision,'revise');
});
test('referentie en coherentie afzonderlijk; buitenband met alternatief gaat naar review',()=>{
 const t=tasks[4],r=response('9','m',{id:'groot',value:'75',unit:'cm',count:'12'});
 assert.equal(assess(t,r).reference,'supported');assert.equal(assess(t,r).coherence,'consistent');
 r.estimate.value='7.8';r.reference={id:'kleiner',value:'0.65',unit:'m',count:'12'};
 assert.equal(assess(t,r).number,'reasonable');assert.equal(assess(t,r).reference,'supported');assert.equal(assess(t,r).coherence,'consistent');
 r.estimate.value='6';r.reference={id:'custom',value:'0.5',unit:'m',count:'12'};
 assert.equal(assess(t,r).number,'outside-model');assert.equal(assess(t,r).decision,'review');
 r.reference={id:'groot',value:'75',unit:'kg',count:'12'};assert.equal(assess(t,r).reference,'invalid');
 r.reference={id:'groot',value:'0.75',unit:'m',count:'12'};assert.equal(assess(t,r).coherence,'review');
});
test('eerste antwoord en hintstatus blijven behouden na verbeteringen; geen muntcontract',()=>{
 const task=tasks[0],r=response('3','m'),empty=newAttemptState(task.id);
 const first=submit(empty,task,r);r.estimate.value='2';
 const changed=submit(revealHint(first),task,r);
 assert.equal(empty.first,null);assert.equal(first.attempts.length,1);
 assert.equal(changed.first.response.estimate.value,'3');assert.equal(changed.first.hintUsed,false);
 assert.equal(changed.attempts[1].hintUsed,true);assert.equal(changed.attempts.length,2);
 assert.equal(changed.first.assessment.evidenceEligible,false);
 assert.throws(()=>submit(changed,tasks[1],r));
 assert.equal(submit(revealHint(empty),task,r).first.hintUsed,true);
});
test('taakcontract weigert ongeldige grenzen, referenties en dimensies',()=>{
 for(const t of tasks)assert.equal(validateTask(t),true);
 for(const patch of [{bands:[]},{references:[]},{dimension:'tijd'},{coherenceAbsolute:'-1'},{bands:[{low:'3',high:'2',lowClosed:true,highClosed:true}]}])assert.throws(()=>validateTask({...tasks[0],...patch}));
 const t=structuredClone(tasks[0]);t.references.push(t.references[0]);assert.throws(()=>validateTask(t));
});
