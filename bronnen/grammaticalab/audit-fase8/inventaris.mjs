import fs from 'node:fs';
import p from '../../../site/nederlands/grammaticalab/production.mjs';
import {topics} from '../../../site/nederlands/grammaticalab/catalog.mjs';
import {lessonFor} from '../../../site/nederlands/grammaticalab/lesson-levels.mjs';
import {admitted,defaultQuality} from '../../../site/nederlands/grammaticalab/quality.mjs';
function samplePool(pool,t,ti,level){
 const selected=[0,1,2].map(j=>pool[(ti*7+j*Math.floor(pool.length/3))%pool.length]);
 if(['lv','mv'].includes(t)&&level!=='1F'){
  const present=pool.find(s=>s.answers[t].woorden.length);
  const absent=pool.find(s=>!s.answers[t].woorden.length);
  if(present&&!selected.some(s=>s.answers[t].woorden.length))selected[2]=present;
  if(absent&&!selected.some(s=>!s.answers[t].woorden.length))selected[1]=absent;
 }
 return selected;
}
const cells=topics.flatMap((t,ti)=>['1F','2F','3F'].map(level=>({topic:t.id,name:t.name,level,lesson:lessonFor(t.id,level),capacity:Object.fromEntries(['teacher','ai','experimental'].map(q=>{const ss=p.sentences.filter(s=>s.level===level&&admitted(s,q,t.id));return [q,{sentences:ss.length,fingerprints:new Set(ss.map(s=>s.fingerprint)).size}]})),samples:samplePool(p.sentences.filter(s=>s.level===level&&admitted(s,'ai',t.id)),t.id,ti,level).map(s=>({id:s.id,text:s.text,answers:s.answers,tokens:s.tokens,clauses:s.clauses,targetClause:s.targetClause}))})));
fs.writeFileSync(new URL('inhoud.json',import.meta.url),JSON.stringify({commit:'717086946842fedbbd868703aac5762acf603819',sentences:p.sentences.length,defaultQuality:defaultQuality(p),cells},null,2)+'\n');
console.log('27 inhoudscellen en 81 oefenmodelsteekproeven vastgelegd.');
