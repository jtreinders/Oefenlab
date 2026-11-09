import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generateExtension,extensionKinds,extensionAnswer,validateExtension,checkExtension} from '../../../site/nederlands/grammaticalab/extensions.mjs';
import {theory} from '../../../site/nederlands/grammaticalab/theory.mjs';
import {extensionTheory,checkControl} from '../../../site/nederlands/grammaticalab/theory-modules.mjs';
import {reference} from '../bank/phase6/reference.mjs';
test('120 uitbreidingen: alle rollen in iedere deelzin tegen tekstgerichte referentie',()=>{
 for(const kind of extensionKinds)for(let variant=0;variant<15;variant++){
  const s=generateExtension({kind,variant}),ref=reference(s);
  for(const c of s.clauses)for(const [role,expected]of Object.entries(ref[c.id]))assert.deepEqual(c[role],expected,`${s.id}/${c.id}/${role}`);
  for(const c of s.clauses) {
   for(const role of ['pv','wg','lv','mv','nwg','vv','bwb','bvb'])assert.deepEqual(extensionAnswer(s,role,c.id),{woorden:ref[c.id][role]});
   assert.deepEqual(extensionAnswer(s,'og',c.id),{onderwerp:ref[c.id].subject,gezegde:ref[c.id].nwg.length?ref[c.id].nwg:ref[c.id].wg});
  }
  // Woordsoorten vanuit tekst en bovenstaande rolreferentie, zonder generatorlexicon.
  const verbIds=new Set(Object.values(ref).flatMap(c=>[...c.pv,...c.wg]));
  const expectedPOS=t=> /^[,.]$/.test(t.text)?'punct':['de','het'].includes(t.text.toLowerCase())?'lw':t.text==='die'?'vn':t.text==='tevreden'?'bn':verbIds.has(t.id)?'ww':['terwijl','omdat','en','om'].includes(t.text)?'vw':['op','in','door'].includes(t.text)?'vz':t.text==='vandaag'?'bw':t.text==='te'?'infinitiefmarkeerder':'zn';
  for(const topic of ['zn','lw','bn','vn'])assert.deepEqual(extensionAnswer(s,topic),{woorden:s.tokens.filter(t=>expectedPOS(t)===topic).map(t=>t.id)});
  for(const topic of s.supportedTopics){
   const a=extensionAnswer(s,topic);assert(checkExtension(a,a).correct);
   const wrong=structuredClone(a);Object.values(wrong)[0].push('foreign');assert(!checkExtension(a,wrong).correct);
   for(const key of Object.keys(a))if(a[key].length){const missing=structuredClone(a);missing[key].pop();assert(!checkExtension(a,missing).correct);}
   const other=s.tokens.find(t=>t.pos!=='punct'&&!Object.values(a).flat().includes(t.id));
   if(other){const extra=structuredClone(a);Object.values(extra)[0].push(other.id);assert(!checkExtension(a,extra).correct);}
  }
 }
});
test('Cruciale ontledingen: passief, naamwoordelijk, beknopt en ingebedde bijzin',()=>{
 const passive=generateExtension({kind:'actief-passief'});assert.equal(passive.answers.lv.woorden.length,0);assert.equal(passive.answers.wg.woorden.length,2);
 const nominal=generateExtension({kind:'naamwoordelijk'});assert.equal(nominal.answers.wg.woorden.length,0);assert.equal(nominal.answers.nwg.woorden.length,2);assert.deepEqual(nominal.answers.og.gezegde,nominal.answers.nwg.woorden);
 const reduced=generateExtension({kind:'beknopt'});assert.deepEqual(extensionAnswer(reduced,'pv','reduced'),{woorden:[]});assert.deepEqual(reduced.clauses[1].implicitSubject,reduced.clauses[0].subject);
 const relative=generateExtension({kind:'betrekkelijk'});assert.equal(relative.answers.og.onderwerp.length,5);assert.equal(relative.tokens.find(t=>t.text==='die').subtype,'betrekkelijk');
 const prep=generateExtension({kind:'voorzetsel-bepaling'});assert.equal(prep.answers.vv.woorden.length,2);assert.equal(prep.answers.bwb.woorden.length,3);
});
test('Ongeldige annotaties en onbekende constructies worden geweigerd',()=>{
 assert.throws(()=>generateExtension({kind:'unknown'}));assert.throws(()=>generateExtension({variant:15}));
 for(const mutate of [s=>s.tokens[0].id=s.tokens[1].id,s=>s.clauses[0].pv=[],s=>s.answers.lv.woorden=['unknown'],s=>s.tokens[0].antecedent='unknown']){
  const s=generateExtension();mutate(s);assert.throws(()=>validateExtension(s));
 }
 const s=generateExtension({kind:'beknopt'});s.clauses[1].implicitSubject=[];assert.throws(()=>validateExtension(s));
});
test('17 uitlegmodules met markeringen, feedback voor elk alternatief en herkenningsmethode',()=>{
 for(const t of Object.values({...theory,...extensionTheory})){
  assert(t.definition&&t.strategy.length&&t.mistakes&&t.exceptions);assert(t.markedExamples.length>=2&&t.markedExamples.length<=4);
  assert(t.markedExamples.every(x=>x.includes('[[')&&x.includes(']]')));
  t.control.options.forEach((_,i)=>assert.equal(checkControl(t,i).correct,i===t.control.correct));assert.throws(()=>checkControl(t,-1));
 }
});
test('Historische bestanden bytegelijk en 200 unieke review-only kandidaten',()=>{
 const dir=new URL('../bank/phase6/',import.meta.url);
 for(const p of JSON.parse(readFileSync(new URL('preserved.json',dir))))assert.equal(createHash('sha256').update(readFileSync(p.path)).digest('hex'),p.sha256);
 const b=JSON.parse(readFileSync(new URL('candidates.json',dir)));assert.equal(b.records.length,200);assert.equal(new Set(b.records.map(r=>r.sentence.text)).size,200);assert.equal(b.release,'review-only');
});
test('Vijf afzonderlijke kwaliteitsoordelen, twijfel uitgesloten en 50 echte geselecteerde kandidaten',()=>{
 const dir=new URL('../bank/phase6/',import.meta.url),all=JSON.parse(readFileSync(new URL('reviews.json',dir))).reviews;
 const accepted=JSON.parse(readFileSync(new URL('accepted-for-review.json',dir))).ids;
 const selected=JSON.parse(readFileSync(new URL('selected-50.json',dir))).records;
 assert.equal(all.length,200);assert.equal(selected.length,50);assert.equal(new Set(selected.map(r=>r.id)).size,50);
 for(const r of all){assert.deepEqual(Object.keys(r.judgments),['grammar','meaning','naturalness','answerModels','safety']);assert.equal(accepted.includes(r.id),Object.values(r.judgments).every(j=>j.status==='pass'));assert.equal(r.teacherDecision,null);assert.equal(r.release,false);}
 for(const r of selected){assert(all.some(x=>x.id===r.id&&x.textHash===r.textHash));assert(Object.entries(r.teacherReview).every(([key,v])=>v===(key==='comment'?'':null)));}
 assert(selected.some(r=>!r.contentAccepted));
});
