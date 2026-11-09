import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {relative,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {generate,series} from '../../../site/nederlands/grammaticalab/engine.mjs';
import {inventory} from '../../../site/nederlands/grammaticalab/annotations.mjs';
import {semanticQuality,objectAntecedent} from '../../../site/nederlands/grammaticalab/scenarios.mjs';
import {inspectSafety} from '../../../site/nederlands/grammaticalab/safety.mjs';
import {makeRecord,contentHash,assertBank,emptyBank,LEXICON} from '../bank/model.mjs';
import {validate} from '../bank/validate.mjs';
import {reference,rows} from '../bank/answer-review-v5/reference.mjs';
const folder=new URL('../bank/answer-review-v5/',import.meta.url);
const results=JSON.parse(gunzipSync(readFileSync(new URL('results.json.gz',folder))));
test('Fase 5: 100 expliciete referenties, 900 onderwerpmodellen en volledige inventaris controleerbaar',()=>{
  assert.equal(rows().length,100);assert.equal(results.decisions.length,100);
  assert.equal(results.decisions.flatMap(d=>d.topics).length,900);
  for(const d of results.decisions){assert(d.topics.every(t=>t.status==='correct'&&t.release));assert(d.components.every(c=>c.release&&!c.uncertainties.length));assert(d.clauseBindingConfirmed&&d.structureConfirmed);}
  assert.equal(results.counts['clause:bwb'].corrected,25);
  execFileSync(process.execPath,[new URL('../bank/answer-review-v5/audit.mjs',import.meta.url).pathname,'--check']);
});
test('Referentie onderscheidt hoofdzin-PV, bijzin-PV, gescheiden gezegde en ontvanger',()=>{
  const d=results.decisions[2],a=reference(d.text,rows()[2]);
  const text=ids=>ids.map(i=>a.tokens[i].text.toLowerCase());
  assert.deepEqual(text(a.topics.pv.woorden),['hebt']);
  assert.deepEqual(text(a.topics.wg.woorden),['hebt','gekocht']);
  assert.deepEqual(text(a.clauses[1].roles.pv),['heeft']);
  assert.deepEqual(text(a.clauses[1].roles.mv),['jou']);
  assert(!a.topics.pv.woorden.includes(a.clauses[1].roles.pv[0]));
});
test('Correctie tijdsbijzin behoudt oude payload en lokale grenzen; nieuwe generatie krijgt volledige BWB',()=>{
  const old=JSON.parse(gunzipSync(readFileSync(new URL('../bank/semantic-review-v3/candidates.json.gz',import.meta.url)))).records[8].sentence;
  const before=JSON.stringify(old),legacy=inventory(old),full=inventory(old,{subordinateAdverbials:true});
  assert.equal(JSON.stringify(old),before);
  const main=a=>a.clauses.find(c=>c.id==='hoofdzin');
  assert.equal(main(legacy).roles.bwb.state,'absent');
  assert.deepEqual(main(full).roles.bwb.tokenIds,old.clauses[0].tokens);
  assert.deepEqual(main(full).boundary,main(legacy).boundary);
  const next=generate({seed:1,patternId:'p39'});
  assert.equal(main(inventory(next)).roles.bwb.state,'present');
});
test('Historische banken, docentbesluiten, reviews en leerlingexport blijven bytegelijk',()=>{
  for(const f of results.preserved)assert.equal(createHash('sha256').update(readFileSync(new URL(f.path,folder))).digest('hex'),f.sha256,f.path);
  const old=JSON.parse(gunzipSync(readFileSync(new URL('../bank/kandidaten.json.gz',import.meta.url))));
  assertBank(old);assert.equal(old.records.length,10000);
  assert.equal(old.records.reduce((n,r)=>n+(r.aiReviews?.length||0),0),370);
  assert.notEqual(old.lexiconVersion,LEXICON);
});
test('Die/dat verwijzen naar één voorwerp en behouden hun woordsoort, rol, veiligheid en opgeslagen antecedent',()=>{
  for(const [seed,patternId]of [[1,'p39'],[7,'p40']]){
    const s=generate({seed,patternId}),r=makeRecord(s),t=r.sentence.tokens.find(t=>t.subtype==='aanwijzend');
    assert(t);assert.equal(t.pos,'vn');assert.equal(t.function,'lv');assert(t.antecedent.startsWith(r.id+':'));
    assert(validate(r.sentence).passed);assert.equal(semanticQuality(r.sentence).status,'rule-pass');assert(inspectSafety(r.sentence.text).rulesPassed);
    assertBank({...emptyBank(),records:[r]});
    assert.equal(r.teacherReviews,undefined);assert.equal(r.aiReviews,undefined);
  }
});
test('Verkeerd, ontbrekend of dubbelzinnig antecedent wordt afgewezen',()=>{
  for(const mutate of [t=>delete t.antecedent,t=>t.antecedent=t.id,t=>t.text='dat']){
    const s=generate({seed:1,patternId:'p39'}),t=s.tokens.find(t=>t.subtype==='aanwijzend');mutate(t);
    assert(!validate(s).passed);assert.equal(semanticQuality(s).status,'rejected');
  }
  const candidates=[{id:'a',pos:'zn',lemma:'auto',number:'sg',categories:['vehicle','solid']},{id:'b',pos:'zn',lemma:'bus',number:'sg',categories:['vehicle','solid']}];
  assert.equal(objectAntecedent(candidates,'auto','sg'),null);
  assert.equal(objectAntecedent(candidates,'boek','sg'),null);
});
test('Docentfeedback: geen willekeurige karaktereigenschappen, beschadigd cadeau of ingewikkelde uitnodiging',()=>{
  for(let seed=1;seed<=100;seed++){
    const s=generate({seed,level:'3F'});
    assert(!s.tokens.some(t=>t.pos==='bn'&&['vriendelijk','behulpzaam','geduldig','beschadigd','ingewikkeld','bijzonder'].includes(t.lemma)));
    assert(validate(s).passed,s.text);assert.equal(semanticQuality(s).status,'rule-pass',s.text);
  }
  for(const level of ['1F','2F','3F'])assert.equal(series({seed:42,level,topic:'bn',count:30}).length,30);
});
test('Nevenschikking legt volgorde vast met daarna en correcte inversie zonder verzwegen zinsdelen',()=>{
  const s=generate({seed:1,patternId:'p40'});
  assert.equal(s.text,'Jij hebt de nieuwe jas gekocht en daarna heb jij die gedragen.');
  const c=s.clauses[1];assert.equal(c.order,'inversion');
  assert.equal(c.pv.length,1);assert.equal(c.subject.length,1);assert.equal(c.wg.length,2);
  assert(validate(s).passed);assert.equal(semanticQuality(s).status,'rule-pass');
  const old=results.decisions[11];assert.notEqual(contentHash(makeRecord(s)),old.contentHash);
});

test('Nieuw beoordelingspakket behoudt 100 kandidaten en alle 60 constructies zonder oude bestanden te vervangen',()=>{
  const out=mkdtempSync(join(tmpdir(),'grammaticlab-phase5-'));
  try {
    const bankDir=new URL('../bank/',import.meta.url).pathname;
    execFileSync(process.execPath,[new URL('../bank/semantic-set.mjs',import.meta.url).pathname,relative(bankDir,out)]);
    const b=JSON.parse(gunzipSync(readFileSync(join(out,'candidates.json.gz'))));
    assert.equal(b.records.length,100);assert.equal(new Set(b.records.map(r=>r.constructionId)).size,60);
    assert(b.records.every(r=>r.generatorVersion==='grammaticalab-4.0-scenario-nl-3'&&!r.teacherReviews&&!r.aiReviews));
  } finally {rmSync(out,{recursive:true,force:true});}
});
