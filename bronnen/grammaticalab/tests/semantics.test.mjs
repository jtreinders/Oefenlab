import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {generate,patterns,topics} from '../../../site/nederlands/grammaticalab/engine.mjs';
import {scenarios,storylines,verbRoles,semanticQuality,adjectiveFits,SEMANTIC_VERSION} from '../../../site/nederlands/grammaticalab/scenarios.mjs';
import {verbs,nouns,adjectives,accepts} from '../../../site/nederlands/grammaticalab/lexicon/index.mjs';
import {makeRecord,emptyBank,contentHash,runValidation,admission,assertBank} from '../bank/model.mjs';
import {validate} from '../bank/validate.mjs';
import {importTeacherFeedback} from '../bank/teacher-feedback.mjs';
const root=new URL('../bank/',import.meta.url);
test('Alle werkwoorden hebben rollen en selectierestricties; alle scenarioacties passen in grammaticale valentie',()=>{
  assert.deepEqual(Object.keys(verbRoles).sort(),verbs.map(v=>v.lemma).sort());
  const actions=[...scenarios.map(e=>[e.verb,e.agent,e.patient,e.recipient]),...storylines.flatMap(e=>[e.main,e.before,e.overlap,e.next].map(a=>[a[0],...[1,2,3].map(i=>a[i]?[a[i]]:[])]))];
  for(const [vname,sub,obj,rec] of actions){const v=verbs.find(v=>v.lemma===vname);assert(v,vname);
    for(const [values,cats,role] of [[sub,v.subjects,'subject'],[obj,v.objects,'lv'],[rec,v.recipients,'mv']])
      for(const name of values){const n=nouns.find(n=>n.lemma===name);assert(n&&n.roles.includes(role)&&accepts(n,cats),vname+':'+name);}}
});
test('Onnatuurlijke categoriecombinaties blijven uitgesloten',()=>{
  for(const [a,n] of [['rijp','boterham'],['vierkant','fiets'],['lang','schrift'],['pittig','banaan'],['stevig','cadeau']])
    assert(!adjectiveFits(adjectives.find(x=>x.lemma===a),nouns.find(x=>x.lemma===n)));
  const negative=JSON.parse(readFileSync(new URL('semantic-review-v3/independent-negative-examples.json',root)));
  const prior=JSON.parse(gunzipSync(readFileSync(new URL('semantic-review/candidates.json.gz',root))));
  for(const example of negative.examples){
    const old=prior.records.find(r=>r.id===example.id);assert.equal(old.sentence.text,example.text);
    const s=structuredClone(old.sentence);s.semanticPlan.version=SEMANTIC_VERSION;
    assert(semanticQuality(s).errors.includes('plural-patient'),example.text);
  }
});
test('Alle 60 constructies doorlopen aparte grammatica- en semantiekcontrole',()=>{
  for(const p of patterns)for(let i=0;i<5;i++){const s=generate({seed:421+i*60+Number(p.id.slice(1)),patternId:p.id});
    assert(validate(s).passed,s.text);assert.equal(semanticQuality(s).status,'rule-pass',s.text);assert.equal(s.semanticQuality.independent,false);}
});
test('Regressies: willekeurige tweede handeling, deelnemer, tijd, ontbrekende rol en metadata worden geweigerd',()=>{
  const s=generate({seed:101,patternId:'p37'});
  for(const mutate of [s=>s.clauses[1].verb='slapen',s=>s.clauses[1].tense='present',s=>s.semanticPlan.relation='overlap',s=>s.semanticPlan.causalClaim=true,s=>s.clauses[0].lv=[],s=>{const t=s.tokens.find(t=>s.clauses[0].subject.includes(t.id)&&t.pos==='zn');if(t)t.lemma='vogel';else s.semanticPlan.event='unknown';}]){
    const bad=structuredClone(s);mutate(bad);assert.equal(semanticQuality(bad).status,'rejected');}
  assert.equal(semanticQuality(generate({seed:1,patternId:'p1',lexemes:{verb:'lezen',subject:'leerling',object:'boek'}})).status,'rejected');
});
test('100 eindkandidaten spreiden negen onderwerpen, drie niveaus en alle constructies zonder formele goedkeuring',()=>{
  const bank=JSON.parse(gunzipSync(readFileSync(new URL('semantic-review-v3/candidates.json.gz',root))));assertBank(bank);
  assert.equal(bank.records.length,100);assert.equal(new Set(bank.records.map(r=>r.sentence.text)).size,100);
  assert.equal(new Set(bank.records.map(r=>r.constructionId)).size,patterns.length);
  for(const l of ['1F','2F','3F'])for(const t of topics)assert(bank.records.some(r=>r.reviewAssignment.level===l&&r.reviewAssignment.topic===t.id));
  for(const r of bank.records){assert(validate(r.sentence).passed);assert.equal(semanticQuality(r.sentence).status,'rule-pass');assert(!admission(r).teacherApproved);assert(!admission(r).aiApproved);}
});
test('Voorlopige docentfeedback is atomair, idempotent en geeft geen formele goedkeuring',()=>{
  const r=makeRecord(generate({seed:1,patternId:'p1'}));runValidation(r);const bank={...emptyBank(),records:[r]};
  const d={id:r.id,contentHash:contentHash(r),sentence:r.sentence.text,grammar:'approved',meaning:'approved',naturalness:'approved',safety:null,answerModelsConfirmed:false,formalTeacherApproval:false,provisionalTeacherVerdict:'provisional-approved',reason:'Synthetische test, geen echte docentfeedback',reviewer:'test',at:'2026-11-09T00:00:00Z'};
  const before=structuredClone(bank);assert.throws(()=>importTeacherFeedback(bank,{schemaVersion:1,decisions:[d,{...d,id:'unknown'}]}));assert.deepEqual(bank,before);
  assert.equal(importTeacherFeedback(bank,{schemaVersion:1,decisions:[d]}).imported,1);assert(!admission(r).teacherApproved);
  assert.equal(importTeacherFeedback(bank,{schemaVersion:1,decisions:[d]}).imported,0);
  importTeacherFeedback(bank,{schemaVersion:1,decisions:[{...d,at:'2026-11-09T01:00:00Z',provisionalTeacherVerdict:'rejected'}]});assert(admission(r).teacherRejected);assert.equal(r.teacherFeedback.length,2);
  assert.throws(()=>importTeacherFeedback(bank,{schemaVersion:1,decisions:[{...d,formalTeacherApproval:true}]}));
});
test('Bestaande 10000-bank blijft leesbaar en beoordelingen worden niet meegenomen naar nieuwe versies',()=>{
  const bank=JSON.parse(gunzipSync(readFileSync(new URL('kandidaten.json.gz',root))));assertBank(bank);
  assert.equal(bank.records.length,10000);assert.equal(bank.records.reduce((n,r)=>n+(r.aiReviews?.length||0),0),370);
  const next=makeRecord(generate({seed:420,patternId:'p1'}));assert.equal(next.generatorVersion,'grammaticalab-4.0-scenario-nl-3');assert.equal(next.teacherReviews,undefined);delete next.sentence.semanticPlan;assert.equal(admission(next).semantic.status,'rejected');
});
