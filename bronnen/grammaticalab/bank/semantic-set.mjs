import {writeFileSync,readFileSync,existsSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {generate,patterns,topics} from '../../../site/nederlands/grammaticalab/engine.mjs';
import {makeRecord,contentHash,emptyBank,assertBank,runValidation} from './model.mjs';
import {semanticQuality,SEMANTIC_VERSION} from '../../../site/nederlands/grammaticalab/scenarios.mjs';
const folder=process.argv[2] || 'semantic-review-v3';
const out=new URL('./'+folder+'/',import.meta.url);
const files=[];
const emit=(name,content)=>files.push([new URL(name,out),Buffer.from(content)]);
const records=[], seen=new Set(), counts=new Map(), patternUsage=new Map();
// Round-robin over 27 onderwerp/niveaucellen; alle constructies binnen niveau rouleren.
for(let i=0;i<100;i++) {
  const level=['1F','2F','3F'][i%3], topic=topics[Math.floor(i/3)%9].id;
  const pool=patterns.filter(p=>p.level===level && (topic!=='mv'||p.frame==='ditransitive') && (topic!=='lv'||p.frame!=='intransitive') && (topic!=='bn'||p.frame!=='intransitive'));
  let record;
  for(let attempt=0;attempt<2000;attempt++) {
    const index=counts.get(level+topic)||0;
    const least=Math.min(...pool.map(p=>patternUsage.get(p.id)||0));
    const eligible=pool.filter(p=>(patternUsage.get(p.id)||0)===least);
    const p=eligible[(index+attempt)%eligible.length];
    const s=generate({seed:904200+i*2000+attempt,patternId:p.id});
    if(seen.has(s.text)|| ['bn','vn'].includes(topic)&&!s.answers[topic].woorden.length) continue;
    if(semanticQuality(s).status!=='rule-pass') throw Error('Semantisch regelprobleem');
    record=makeRecord(s,'2026-11-09T00:00:00.000Z');
    runValidation(record,'2026-11-09T00:00:00.000Z');
    if(!record.checks.passed) throw Error(JSON.stringify(record.checks));
    record.reviewAssignment={topic,level}; counts.set(level+topic,index+1); patternUsage.set(p.id,(patternUsage.get(p.id)||0)+1); break;
  }
  if(!record) throw Error('Onvoldoende dekking '+level+topic);
  records.push(record);seen.add(record.sentence.text);
}
const bank={...emptyBank(),semanticVersion:SEMANTIC_VERSION,records}; assertBank(bank);
emit('candidates.json.gz',gzipSync(JSON.stringify(bank,null,2)+'\n',{level:9}));
const blind=records.map(r=>({id:r.id,text:r.sentence.text,level:r.levels[0],topic:r.reviewAssignment.topic,construction:r.sentence.construction.signature}));
emit('blind.json',JSON.stringify(blind,null,2)+'\n');
const decisions=records.map(r=>({id:r.id,contentHash:contentHash(r),sentence:r.sentence.text,
  grammar:null,meaning:null,naturalness:null,safety:null,answerModelsConfirmed:false,
  provisionalTeacherVerdict:null,formalTeacherApproval:false,reason:'',reviewer:'',at:null}));
emit('teacher-decisions.json',JSON.stringify({schemaVersion:1,batchId:SEMANTIC_VERSION,decisions},null,2)+'\n');
emit('EERSTE-25.md','# Grammaticlab — eerste 25 nieuwe zinnen\n\nBeoordeel grammatica, betekenis en natuurlijkheid afzonderlijk. Voorlopig goed betekent nog geen formele docentgoedkeuring. De koppeling staat in `teacher-decisions.json`; verander ID en contentHash niet.\n\n'+blind.slice(0,25).map((s,i)=>`### ${i+1}. ${s.level} · ${topics.find(t=>t.id===s.topic).name}\n\n**${s.text}**\n\nZins-ID: \`${s.id}\`\n\nGrammatica: … · Betekenis/samenhang: … · Natuurlijkheid: …\n\nVoorlopig oordeel / toelichting: …\n`).join('\n'));
for(const [path,data] of files) if(existsSync(path)&&!readFileSync(path).equals(data)) throw Error('Bestaand beoordelingspakket wijkt af: kies een nieuwe uitvoermap.');
mkdirSync(out,{recursive:true});
for(const [path,data] of files) if(!existsSync(path)) writeFileSync(path,data);
console.log('100 zinnen; bank gevalideerd; 25 leesbare items; geen goedkeuring toegekend.');
