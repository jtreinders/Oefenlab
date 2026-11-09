import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {generate,patterns,topics} from '../../../../site/nederlands/grammaticalab/engine.mjs';
import {generateExtension,extensionKinds} from '../../../../site/nederlands/grammaticalab/extensions.mjs';
import {makeRecord,runValidation,contentHash} from '../model.mjs';
import {inspectSafety} from '../../../../site/nederlands/grammaticalab/safety.mjs';
const root=new URL('../',import.meta.url),out=new URL('./',import.meta.url);
export const sha=x=>createHash('sha256').update(typeof x==='string'||ArrayBuffer.isView(x)?x:JSON.stringify(x)).digest('hex');
const historicalTexts=new Set(),preserved=[];
function collect(url){
 for(const f of readdirSync(url,{withFileTypes:true})){
  const u=new URL(f.name+(f.isDirectory()?'/':''),url);
  if(f.name==='phase6-source')continue;
  if(f.isDirectory())collect(u);
  else if(/^(candidates|kandidaten)\.json(\.gz)?$/.test(f.name)){
   const bytes=readFileSync(u),b=JSON.parse(f.name.endsWith('.gz')?gunzipSync(bytes):bytes);
   for(const r of b.records||[])historicalTexts.add((r.sentence||r).text);
   preserved.push({path:u.pathname.split('/workspace/Oefenlab/')[1],sha256:sha(bytes)});
  }
 }
}
collect(root);
const records=[],used=new Set(historicalTexts),at='2026-11-09T18:30:00.000Z';
for(const level of ['1F','2F','3F']){
 const pool=patterns.filter(p=>p.level===level);
 for(let i=0;i<50;i++){
  const p=pool[i%pool.length],topic=topics[i%topics.length].id;
  let made;
  for(let attempt=0;attempt<1000;attempt++){
   const seed=9200000+['1F','2F','3F'].indexOf(level)*100000+i*1000+attempt;
   const sentence=generate({profile:'source-v1',seed,patternId:p.id});
   if(used.has(sentence.text)||attempt<100&&['bn','vn'].includes(topic)&&!sentence.answers[topic].woorden.length)continue;
   const r=makeRecord(sentence,at);runValidation(r,at);
   if(!r.checks.passed||r.semanticChecks.status!=='rule-pass'||!inspectSafety(r.sentence.text).rulesPassed)continue;
   made={id:r.id,contentHash:contentHash(r),textHash:sha(r.sentence.text),source:'core-source-v1',parameters:{profile:'source-v1',patternId:p.id,seed},generatorVersion:r.generatorVersion,seed,generatedAt:at,reviewAssignment:{level,topic:(!['bn','vn'].includes(topic)||sentence.answers[topic].woorden.length)?topic:'pv'},sentence:r.sentence,annotations:r.annotations,checks:r.checks,safety:inspectSafety(r.sentence.text),release:false};break;
  }
  if(!made)throw Error('Geen kandidaat voor '+level+':'+topic+':'+p.id);
  records.push(made);used.add(made.sentence.text);
 }
}
for(let i=0;i<50;i++){
 const kind=extensionKinds[i%extensionKinds.length],variant=Math.floor(i/extensionKinds.length);
 const s=generateExtension({kind,variant,edition:'source-v1'});
 if(used.has(s.text))throw Error('Reeds bestaande uitbreiding: '+s.text);
 const id='glx-'+sha([s.version,s.text]).slice(0,32),mapping=new Map(s.tokens.map((t,i)=>[t.id,`${id}:${i}`]));
 const remap=x=>typeof x==='string'?mapping.get(x)||x:Array.isArray(x)?x.map(remap):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,remap(v)])):x;
 const sentence=remap(s);sentence.id=id;
 records.push({id,contentHash:sha(sentence),textHash:sha(sentence.text),source:'extension-source-v1',parameters:{kind,variant,edition:'source-v1'},generatorVersion:s.version,generatedAt:at,reviewAssignment:{level:s.level,topic:kind},sentence,safety:inspectSafety(s.text),release:false});used.add(s.text);
}
const write=(name,x)=>{const json=JSON.stringify(x,null,2)+'\n',text=name.endsWith('.gz')?gzipSync(json,{level:9}):Buffer.from(json),url=new URL(name,out);if(process.argv.includes('--check')){if(!readFileSync(url).equals(text))throw Error('Afwijkend artefact '+name);}else writeFileSync(url,text);};
for(const r of records)r.artifactHash=sha(r.sentence);
write('candidates.json.gz',{schemaVersion:'phase6-source-1',sources:'bronbriefing-2026-11-09',historicalTextCount:historicalTexts.size,release:false,records});
write('preserved.json',preserved.sort((a,b)=>a.path.localeCompare(b.path)));
console.log(records.map((r,i)=>`${i+1}\t${r.reviewAssignment.topic}\t${r.sentence.text}`).join('\n'));
