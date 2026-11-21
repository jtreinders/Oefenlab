// Bevroren volledige vraagmodellen en echte hervatting; geen fixture herschrijven.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {solve as fractionAnswer} from '../integratie4n/orakel.mjs';
import {publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {answer} from '../integratie4l/antwoord.mjs';
import {answer as foundationAnswer} from "../integratie4m/antwoord.mjs";
let total=0,saves=0;
const raw=q=>{const a=q.answer;return a.kind==='composite'?a.parts.map(part=>part.value??'').join(';'):a.kind==='graph'?{values:a.values,scale:{...q.data.bounds,xStep:1,yStep:1},points:a.points,line:[a.points[0],a.points.at(-1)]}:a.kind==='coordinates'?a.points:a.kind==='table'?a.values:a.kind==='sequence'?a.values.join(';'):a.kind==='remainder'?`${a.quotient} rest ${a.remainder}`:a.denominator?`${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`:a.kind==='fraction'&&a.simplified&&!a.value.includes('/')?a.value+'/1':a.value;};
for(const f of JSON.parse(readFileSync(new URL('./v212-baseline.json',import.meta.url))).fixtures){
 const digest=createHash('sha256');let count=0;
 for(const [skillId,variants]of Object.entries(f.cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
  digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion:f.version}))+'\n');count++;
 }
 assert.equal(count,f.count);assert.equal(digest.digest('hex'),f.sha256);total+=count;
 for(const snapshot of f.snapshots){let r=recover(structuredClone(snapshot));assert.equal(r.warning,null);let p=r.practice;
  while(p.session.status==='active'){
   const q=generate(p.next(1000));if(q.data.scale)p.representation('sequential');assert.ok(p.submit(q.questionId,q.data.fraction4n?fractionAnswer(publicQuestion(q)).join(';'):q.data.arithmetic4j?answer(q):q.data.foundation4m?foundationAnswer(q):raw(q),1000).correct,q.skillId);
   r=recover(p.snapshot());assert.equal(r.warning,null);p=r.practice;
  }
  assert.equal(p.summary().completedTen,true);assert.equal(p.session.generatorVersion,f.version);assert.ok(validateResult(p.summary()));saves++;
 }
 console.log(JSON.stringify({version:f.version,count,saves:f.snapshots.length,exact:true}));
}
console.log(JSON.stringify({total,saves,exact:true}));
