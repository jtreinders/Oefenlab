import {gunzipSync} from 'node:zlib';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {generate,patterns} from '../../../site/nederlands/grammaticalab/engine.mjs';
import {generateExtension,extensionKinds} from '../../../site/nederlands/grammaticalab/extensions.mjs';
import {lessonFor,lessonLevels} from '../../../site/nederlands/grammaticalab/lesson-levels.mjs';
import {checkControl} from '../../../site/nederlands/grammaticalab/theory-modules.mjs';
import {sourceEvents,sourceStorylines,semanticQuality} from '../../../site/nederlands/grammaticalab/scenarios.mjs';
import {nouns,verbs,accepts} from '../../../site/nederlands/grammaticalab/lexicon/index.mjs';
import {makeRecord,emptyBank,runValidation,exportProduction,assertBank} from '../bank/model.mjs';
import {validate} from '../bank/validate.mjs';
import {reference} from '../bank/phase6-source/reference.mjs';
import {proposals} from '../uitbreidingen/voorstellen.mjs';
const dir=new URL('../bank/phase6-source/',import.meta.url),read=name=>JSON.parse(readFileSync(new URL(name,dir)));
const bank=JSON.parse(gunzipSync(readFileSync(new URL('candidates.json.gz',dir))));
test('Bronopdracht: 27 uitlegcellen met twee voorbeelden, niveauopbouw en gerichte foutfeedback',()=>{
 assert.equal(Object.keys(lessonLevels).length,9);
 for(const topic of Object.keys(lessonLevels))for(const level of ['1F','2F','3F']){
  const t=lessonFor(topic,level);assert.equal(t.level,level);assert(t.markedExamples.length>=2&&t.exampleReason);
  assert(t.markedExamples.every(s=>s.includes('[[')&&s.includes(']]')));
  for(let i=0;i<t.control.options.length;i++){const r=checkControl(t,i);assert.equal(r.correct,i===t.control.correct);assert(r.feedback.length>25);}
 }
 assert.throws(()=>lessonFor('pv','klas 3'));assert.throws(()=>lessonFor('unknown'));
});
test('Bronprofiel: alle rollen en woordkeuzes passen in bestaande valentie; 60 constructies blijven geldig',()=>{
 const actions=[...sourceEvents.map(e=>[e.verb,e.agent,e.patient,e.recipient]),...sourceStorylines.flatMap(e=>[e.main,e.before,e.overlap,e.next].map(a=>[a[0],...[1,2,3].map(i=>a[i]?[a[i]]:[])]))];
 for(const [name,agents,objects,recipients]of actions){const v=verbs.find(v=>v.lemma===name);assert(v);
  for(const [values,cats,role]of [[agents,v.subjects,'subject'],[objects,v.objects,'lv'],[recipients,v.recipients,'mv']])for(const name of values){const n=nouns.find(n=>n.lemma===name);assert(n&&n.roles.includes(role)&&accepts(n,cats),name);}
 }
 for(const p of patterns){const s=generate({profile:'source-v1',patternId:p.id,seed:11000+Number(p.id.slice(1))});assert(validate(s).passed,s.text);assert.equal(semanticQuality(s).status,'rule-pass');assert.equal(s.release,'candidate-only');}
 const location=structuredClone(bank.records.find(r=>r.sentence.tokens.some(t=>t.roles.includes('bwb')&&t.pos==='zn')).sentence);
 const place=location.tokens.find(t=>t.roles.includes('bwb')&&t.pos==='zn');place.lemma='haven';
 assert(semanticQuality(location).errors.includes('situation-place'));
 assert.throws(()=>generate({profile:'unknown'}));
});
test('Nieuwe persoonlijke terugverwijzingen vereisen een geldig expliciet antecedent',()=>{
 const r=bank.records.find(r=>r.sentence.tokens.some(t=>t.subtype==='persoonlijk'&&t.antecedent));assert(r);
 for(const change of [t=>delete t.antecedent,t=>t.antecedent='unknown']){const s=structuredClone(r.sentence),t=s.tokens.find(t=>t.subtype==='persoonlijk'&&t.antecedent);change(t);assert.equal(semanticQuality(s).status,'rejected');}
});
test('Kandidaatprofiel komt ook na technische validatie niet in de bestaande leerlingexport',()=>{
 const r=makeRecord(generate({profile:'source-v1',seed:101,patternId:'p1'}));runValidation(r);const b={...emptyBank(),records:[r]};assertBank(b);assert.equal(r.generatorVersion,'grammaticalab-4.0-scenario-nl-4');assert.equal(exportProduction(b).sentences.length,0);
});
test('Wilt krijgt onafhankelijke congruentiecontrole; historische wil blijft geldig',()=>{
 const s=generate({profile:'source-v1',seed:5,patternId:'p14',lexemes:{subject:'vader',pronoun:'jij',object:'boek',verb:'lezen',plain:true}});
 assert(s.text.startsWith('Jij wilt'));assert(validate(s).passed);
 const bad=structuredClone(s);bad.clauses[0].person=1;assert(!validate(bad).passed);
});
test('Alle 200 teksten: onafhankelijke tokenisering, woordsoorten en 2100 antwoordmodellen',()=>{
 let count=0;for(const r of bank.records){const s=r.sentence,ref=reference(s.text);assert.deepEqual(ref.tokens.map(t=>t.text),s.tokens.map(t=>t.text));assert.deepEqual(ref.tokens.map(t=>t.pos),s.tokens.map(t=>t.pos));
  for(const [topic,a]of Object.entries(s.answers)){assert.deepEqual(a,Object.fromEntries(Object.entries(ref.answers[topic]).map(([key,ids])=>[key,ids.map(i=>s.tokens[i].id)])),s.text+'/'+topic);count++;}
 }assert.equal(count,2100);
 // De referentie kan niet worden gestuurd door een gemanipuleerd generatormodel.
 const s=structuredClone(bank.records[0].sentence),expected=reference(s.text).answers;s.answers.pv.woorden=[];assert.notDeepEqual(expected.pv.woorden,s.answers.pv.woorden);assert.throws(()=>reference('De onbekendeblob leest het boek.'));
 const source=readFileSync(new URL('../bank/phase6-source/reference.mjs',import.meta.url),'utf8');assert(!/from\s+['"][^'"]*(engine|answers|annotations|scenarios|lexicon\/)/.test(source));
});
test('Nieuwe uitbreidingen hebben concrete doelen, passend locatiegebruik en volledige rolannotatie',()=>{
 for(const kind of extensionKinds)for(let variant=0;variant<7;variant++){
  const s=generateExtension({kind,variant,edition:'source-v1'});assert.equal(s.release,'review-only');assert(s.clauses.every(c=>Array.isArray(c.pv)&&Array.isArray(c.nwg)));
  if(kind==='beknopt'){assert(!s.text.includes('op tijd te stoppen'));assert(s.clauses[1].lv.length&&s.clauses[1].implicitSubject.length);}
 }
 for(const p of proposals){assert.equal(p.status,'proposal');assert.equal(p.release,false);assert(p.answerSchema&&p.gates.length&&p.examples.length>=2);}
 assert.deepEqual(proposals.map(p=>p.id),['wordvorming','modaliteit']);
});
test('200 nieuwe teksten, alle 27 cellen en 60 constructies; 50 blinde formulieren zonder model of oordelen',()=>{
 assert.equal(bank.records.length,200);assert.equal(new Set(bank.records.map(r=>r.sentence.text)).size,200);
 const summary=read('summary.json');assert.equal(summary.coreConstructions,60);
 for(const l of ['1F','2F','3F'])for(const t of Object.keys(lessonLevels))assert(summary.byTopic[l+':'+t]>0);
 const blind=read('blind-50.json').records,keys=read('antwoorden-50.json').records;assert.equal(blind.length,50);assert.equal(new Set(blind.map(r=>r.id)).size,50);
 for(const r of blind){assert(!r.sentence&&!r.answers&&!r.grammar&&!r.acceptedForFurtherReview);assert(Object.entries(r.teacherReview).every(([k,v])=>v===(k==='comment'?'':null)));assert(keys.some(k=>k.id===r.id&&k.contentHash===r.contentHash));}
 const accepted=read('accepted-for-review.json').ids;for(const r of read('reviews.json').reviews)assert.equal(accepted.includes(r.id),['grammar','meaning','naturalness','answerModels','safety'].every(k=>r[k].status==='pass'));
});
test('(volledig) Historische kandidaten blijven bytegelijk; reproductie en onafhankelijke audit schrijven niets',()=>{
 for(const p of read('preserved.json'))assert.equal(createHash('sha256').update(readFileSync(p.path)).digest('hex'),p.sha256,p.path);
 for(const name of ['generate','audit','review'])execFileSync(process.execPath,[new URL('../bank/phase6-source/'+name+'.mjs',import.meta.url).pathname,'--check']);
});
