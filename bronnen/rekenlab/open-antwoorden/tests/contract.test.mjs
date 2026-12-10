import test from 'node:test';import assert from 'node:assert/strict';import {taskIds,task,assessResponse,taskVersions} from '../assessment.mjs';import {readArchive,writeArchive} from '../archive.mjs';import {createRecord,submit,markHelp,review} from '../../bouwronde4i/review-record.mjs';
const response=(value='2',unit='m')=>({estimate:{value,unit},reference:{id:'persoon',value:'1.8',unit:'m',count:'1.1'},explanation:'Iets hoger dan een persoon. Een andere deur kan een andere maat hebben.'});
test('Open antwoorden: bestaande taaktoleranties, eenheden, referenties en aannamen behouden',()=>{
 const a=assessResponse('schatting-deur',response()),b=assessResponse('schatting-deur',response('200','cm'));assert.deepEqual(a,b);assert.equal(a.evidenceEligible,false);assert.equal(a.reasoning,'manual-review');assert.equal(assessResponse('schatting-deur',response('2','kg')).unit,'wrong-dimension');
 const outside=assessResponse('schatting-deur',{...response('3'),reference:{id:'custom',value:'2.5',unit:'m',count:'1.2'}});assert.equal(outside.number,'outside-model');assert.equal(outside.decision,'review');assert.equal(outside.reference,'manual-review');
 for(const id of taskIds){assert.ok(task(id).rubric);assert.equal(assessResponse(id,{}).evidenceEligible,false);}
});
test('Open antwoorden: lokale overdracht bewaart eerste versie, hulp en versiegebonden feedback',()=>{
 let s=submit(createRecord('schatting-deur',taskVersions['schatting-deur']),response());s=submit(markHelp(s),response('210','cm'));s=review(s,s.attempts[0].id,{aannamen:'bespreken'},'Onderbouw de deurkeuze.');const back=readArchive(writeArchive(s),taskIds);assert.deepEqual(back.attempts,s.attempts);assert.deepEqual(back.events,s.events);assert.equal(back.reviews[0].origin,'import-unverified');assert.equal(back.attempts[0].helped,false);assert.equal(back.attempts[1].helped,true);assert.equal(back.reviews[0].evidenceEligible,false);
 const fake={...s,contractVersion:'1.0'};assert.throws(()=>readArchive(JSON.stringify(fake),taskIds));assert.throws(()=>readArchive(writeArchive(s),['meetplan']));assert.throws(()=>readArchive('x'.repeat(1000001),taskIds));
 const changed=structuredClone(s);changed.reviews[0].attemptId='ander';assert.throws(()=>readArchive(JSON.stringify(changed),taskIds));changed.reviews=[];changed.attempts[1].id='overgeschreven';assert.throws(()=>readArchive(JSON.stringify(changed),taskIds));
});

test('Open antwoorden: gewijzigde taak, beschadigde structuren en vervalste claims krijgen geen status',()=>{
 let s=submit(createRecord('schatting-deur',taskVersions['schatting-deur']),response());
 s=markHelp(s,'Vergelijk met een passende referentiemaat.');s=submit(s,response('210','cm'));
 const raw=()=>structuredClone(s);
 for(const mutate of [x=>x.taskVersion='toekomst',x=>x.contractVersion='local-review-1',x=>x.attempts[1].helped=false,x=>x.attempts[0].response={methode:'andere taak'},x=>x.events[0].afterAttempt=99,x=>x.events=null]){const x=raw();mutate(x);assert.throws(()=>readArchive(JSON.stringify(x),taskIds));}
 for(const bad of ['{','null','[]','{}'])assert.throws(()=>readArchive(bad,taskIds));
 const fake={...s,correct:true,mastered:true,evidenceEligible:true};fake.attempts[0].correct=true;
 const imported=readArchive(JSON.stringify(fake),taskIds);assert.equal('correct' in imported,false);assert.equal('mastered' in imported,false);assert.equal('correct' in imported.attempts[0],false);
 assert.equal(imported.events[0].text,'Vergelijk met een passende referentiemaat.');
 assert.deepEqual(readArchive(writeArchive(imported),taskIds),imported);
});

test('Open antwoorden: ongeldige eenheden uit bestanden veroorzaken geen prototype-eigenschappen of crash',()=>{for(const unit of ['constructor','__proto__','toString','onbekend']){const r=response();r.reference.unit=unit;assert.doesNotThrow(()=>assessResponse('schatting-deur',r));assert.notEqual(assessResponse('schatting-deur',r).reference,'supported');r.estimate.unit=unit;assert.equal(assessResponse('schatting-deur',r).unit,'invalid');}});

// Opslag gebruikt hetzelfde gevalideerde dossiercontract als bestandsoverdracht.
import {writeSnapshot,readSnapshot} from '../storage.mjs';
test('Open antwoorden: herladen bewaart eerste antwoord, hulp, feedback en concept; kapotte opslag wordt geweigerd',()=>{
 let r=submit(createRecord('schatting-deur',taskVersions['schatting-deur']),response());
 r=markHelp(r,'Gebruik een referentiemaat.');
 const records=new Map([[r.taskId,r]]),drafts=new Map([[r.taskId,{value:'210',unit:'cm'}]]);
 const saved=readSnapshot(writeSnapshot(records,drafts,r.taskId));
 assert.deepEqual(saved.records.get(r.taskId).attempts,r.attempts);
 assert.deepEqual(saved.records.get(r.taskId).events,r.events);
 assert.deepEqual(saved.drafts,drafts);
 for(const bad of ['null','{}','{',JSON.stringify({schema:1,active:r.taskId,records:[],drafts:[[r.taskId,{constructor:'x'}]]})])assert.throws(()=>readSnapshot(bad));
});

test('Open antwoorden: beoordeling volgt alleen de ingediende versie, ook na een correctie en hervatten',()=>{
 const plan=Object.fromEntries(Object.keys(task('meetplan').rubric).map(key=>[key,'Oorspronkelijk plan']));
 for(const [id,first,changed] of [
  ['meetplan',plan,{...plan,methode:'Meten met een ander instrument'}],
  ['schatting-deur',response(),{...response('210','cm'),explanation:'Vergeleken met een eigen maat'}],
 ]){
  const submitted=submit(createRecord(id,taskVersions[id]),first);
  const originalId=submitted.attempts[0].id;
  const reviewed=review(submitted,originalId,{[Object.keys(task(id).rubric)[0]]:'bespreken'},'Bespreek versie 1.');
  const reload=record=>readSnapshot(writeSnapshot(new Map([[id,record]]),new Map(),id)).records.get(id);
  const revised=reload(submit(reload(reviewed),changed));
  assert.deepEqual(revised.attempts.map(a=>a.response),[first,changed]);
  assert.deepEqual(revised.attempts.map(a=>a.helped),[false,true]);
  assert.deepEqual(revised.reviews.map(note=>note.attemptId),[originalId]);
  assert.equal(revised.reviews[0].feedback,'Bespreek versie 1.');
  assert.equal(revised.reviews[0].evidenceEligible,false);
  const repeated=reload(submit(revised,first));
  assert.notEqual(repeated.attempts.at(-1).id,originalId);
  assert.deepEqual(repeated.reviews.map(note=>note.attemptId),[originalId]);
 }
});

import {saveSnapshot,storageKey} from '../storage.mjs';
test('Open antwoorden: een ouder tabblad kan een opgeslagen beoordeling niet overschrijven',()=>{
 const values=new Map();
 const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
 const id='schatting-deur';
 const first=submit(createRecord(id,taskVersions[id]),response());
 const persist=(previous,record)=>saveSnapshot(storage,previous,new Map([[id,record]]),new Map(),id);
 const previous=persist(null,first);
 const reviewed=review(first,first.attempts[0].id,{eenheid:'voldoende'},'Eenheid klopt.');
 const latest=persist(previous,reviewed);
 assert.throws(()=>persist(previous,submit(first,response('210','cm'))),/ander tabblad/);
 assert.equal(storage.getItem(storageKey),latest);
 assert.equal(readSnapshot(latest).records.get(id).reviews[0].feedback,'Eenheid klopt.');
});

test('Eigen meetplan bewaart voorstel, instrument, eenheid, aanpak en toelichting',()=>{
 const id='eigen-meetplan';
 const answer={voorstel:'Lengte van mijn tafel',instrument:'Rolmaat',eenheid:'cm',aanpak:'Van rand tot rand',toelichting:'De rolmaat is lang genoeg en heeft millimeterstreepjes.'};
 assert.deepEqual(Object.keys(task(id).fields),Object.keys(task(id).rubric));
 const submitted=submit(createRecord(id,taskVersions[id]),answer);
 const reviewed=review(submitted,submitted.attempts[0].id,{instrument:'voldoende'},'Past bij het bereik.');
 const restored=readArchive(writeArchive(reviewed),taskIds);
 assert.deepEqual(restored.attempts[0].response,answer);
 assert.equal(restored.reviews[0].attemptId,restored.attempts[0].id);
 assert.equal(assessResponse(id,answer).evidenceEligible,false);
});

test('Vrije schatting controleert alleen de invoer en wacht op docentoordeel',()=>{
 const id='eigen-schatting-deur';
 const free={...response('200','cm'),reference:{id:'Mijn schooltas',value:'40',unit:'cm',count:'5'}};
 const different={...free,estimate:{value:'12',unit:'m'}};
 assert.deepEqual(assessResponse(id,free),{decision:'review',problems:[],evidenceEligible:false});
 assert.deepEqual(assessResponse(id,free),assessResponse(id,different));
 assert.equal(assessResponse(id,{...free,estimate:{value:'200',unit:'kg'}}).decision,'revise');
 assert.equal(assessResponse(id,{...free,reference:{...free.reference,id:''}}).decision,'revise');
 const first=submit(createRecord(id,taskVersions[id]),free);
 const reviewed=review(first,first.attempts[0].id,{referentie:'bespreken'},'Bespreek de tas als referentie.');
 const revised=submit(reviewed,different);
 const restored=readSnapshot(writeSnapshot(new Map([[id,revised]]),new Map(),id)).records.get(id);
 assert.deepEqual(restored.attempts.map(a=>a.response),[free,different]);
 assert.deepEqual(restored.reviews.map(note=>note.attemptId),[first.attempts[0].id]);
});
