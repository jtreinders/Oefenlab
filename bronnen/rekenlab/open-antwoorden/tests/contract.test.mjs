import test from 'node:test';import assert from 'node:assert/strict';import {taskIds,task,assessResponse} from '../assessment.mjs';import {readArchive,writeArchive} from '../archive.mjs';import {createRecord,submit,markHelp,review} from '../../bouwronde4i/review-record.mjs';
const response=(value='2',unit='m')=>({estimate:{value,unit},reference:{id:'persoon',value:'1.8',unit:'m',count:'1.1'},explanation:'Iets hoger dan een persoon. Een andere deur kan een andere maat hebben.'});
test('Open antwoorden: bestaande taaktoleranties, eenheden, referenties en aannamen behouden',()=>{
 const a=assessResponse('schatting-deur',response()),b=assessResponse('schatting-deur',response('200','cm'));assert.deepEqual(a,b);assert.equal(a.evidenceEligible,false);assert.equal(a.reasoning,'manual-review');assert.equal(assessResponse('schatting-deur',response('2','kg')).unit,'wrong-dimension');
 const outside=assessResponse('schatting-deur',{...response('3'),reference:{id:'custom',value:'2.5',unit:'m',count:'1.2'}});assert.equal(outside.number,'outside-model');assert.equal(outside.decision,'review');assert.equal(outside.reference,'manual-review');
 for(const id of taskIds){assert.ok(task(id).rubric);assert.equal(assessResponse(id,{}).evidenceEligible,false);}
});
test('Open antwoorden: lokale overdracht bewaart eerste versie, hulp en versiegebonden feedback',()=>{
 let s=submit(createRecord('schatting-deur'),response());s=submit(markHelp(s),response('210','cm'));s=review(s,s.attempts[0].id,{aannamen:'bespreken'},'Onderbouw de deurkeuze.');const back=readArchive(writeArchive(s),taskIds);assert.deepEqual(back,s);assert.equal(back.attempts[0].helped,false);assert.equal(back.attempts[1].helped,true);assert.equal(back.reviews[0].evidenceEligible,false);
 const fake={...s,contractVersion:'1.0'};assert.throws(()=>readArchive(JSON.stringify(fake),taskIds));assert.throws(()=>readArchive(writeArchive(s),['meetplan']));assert.throws(()=>readArchive('x'.repeat(1000001),taskIds));
 const changed=structuredClone(s);changed.reviews[0].attemptId='ander';assert.throws(()=>readArchive(JSON.stringify(changed),taskIds));changed.reviews=[];changed.attempts[1].id='overgeschreven';assert.throws(()=>readArchive(JSON.stringify(changed),taskIds));
});
