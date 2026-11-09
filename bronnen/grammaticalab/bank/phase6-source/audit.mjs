import {gunzipSync} from 'node:zlib';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {reference} from './reference.mjs';
const dir=new URL('./',import.meta.url),b=JSON.parse(gunzipSync(readFileSync(new URL('candidates.json.gz',dir))));
const differences=[],results=[],counts={};
let models=0,wordClasses=0,roles=0;
for(const r of b.records){
 const s=r.sentence,a=reference(s.text),map=ids=>ids.map(i=>s.tokens[i]?.id);
 if(a.tokens.length!==s.tokens.length)throw Error('Tokenisering verschilt '+r.id);
 for(const [i,t]of a.tokens.entries()){
  wordClasses++;
  if(t.text!==s.tokens[i].text||t.pos!==s.tokens[i].pos)differences.push({id:r.id,component:'token:'+i,reference:t,generator:s.tokens[i]});
 }
 const decisions=[];
 for(const [topic,actual]of Object.entries(s.answers)){
  models++;const expected=Object.fromEntries(Object.entries(a.answers[topic]).map(([key,ids])=>[key,map(ids)]));
  const equal=JSON.stringify(expected)===JSON.stringify(actual);
  counts[topic]||={checked:0,match:0,difference:0};counts[topic].checked++;counts[topic][equal?'match':'difference']++;
  if(!equal)differences.push({id:r.id,component:'answer:'+topic,reference:expected,generator:actual});
  decisions.push({topic,status:equal?'match':'difference',reference:expected});
 }
 for(const expected of a.clauses){
  const boundary=map(expected.boundary),actual=s.clauses.find(c=>JSON.stringify(c.tokens)===JSON.stringify(boundary));
  if(!actual){differences.push({id:r.id,component:'clause-boundary',reference:boundary});continue;}
  if(actual.type!==expected.type)differences.push({id:r.id,component:'clause-type',reference:expected.type,generator:actual.type});
  for(const [role,ids]of Object.entries(expected.roles)){
   const stored=r.annotations?.clauses.find(c=>c.id===actual.id)?.roles[role]?.tokenIds??actual[role];
   if(stored===undefined)continue;
   roles++;
   if(JSON.stringify(stored)!==JSON.stringify(map(ids)))differences.push({id:r.id,component:actual.id+':'+role,reference:map(ids),generator:stored});
  }
 }
 results.push({id:r.id,textHash:r.textHash,topicDecisions:decisions});
}
const report={version:'source-independent-text-1',method:'Text only; separate lexeme reference and parser; same author, no blind second reviewer.',records:b.records.length,models,wordClasses,roles,perTopic:counts,uncertainties:[],differences,results};
const text=JSON.stringify(report,null,2)+'\n',url=new URL('answer-audit.json',dir);
if(process.argv.includes('--check')){if(readFileSync(url,'utf8')!==text)throw Error('Audit artefact wijkt af');}
else writeFileSync(url,text);
if(differences.length)throw Error('Antwoordverschillen: '+JSON.stringify(differences.slice(0,3)));
console.log(JSON.stringify({records:b.records.length,models,wordClasses,roles,differences:differences.length}));
// Behoudshashes zijn bewijs van bestaande bestanden, geen nieuwe goedkeuring.
for(const p of JSON.parse(readFileSync(new URL('preserved.json',dir)))){
 const actual=createHash('sha256').update(readFileSync(p.path)).digest('hex');if(actual!==p.sha256)throw Error('Historisch bestand gewijzigd '+p.path);
}
