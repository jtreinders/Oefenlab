import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
const restore=p=>{const r=recover(structuredClone(p.snapshot()));assert.equal(r.warning,null);return r.practice;};

test('4D historie: 282.500 volledige 2.6.0-opgaven en 47 saves exact gelijk aan actuele main',()=>{
 const f=JSON.parse(readFileSync(new URL('./fixtures/v26-compat.json',import.meta.url))).fixtures[0],digest=createHash('sha256');let count=0;
 for(const [skillId,variants] of Object.entries(f.cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
  digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion:f.version}))+'\n');count++;
 }
 assert.equal(count,f.count);assert.equal(digest.digest('hex'),f.sha256);
 for(const snapshot of f.snapshots){let p=recover(structuredClone(snapshot));assert.equal(p.warning,null);p=p.practice;assert.deepEqual(generate(p.question()),generate(snapshot.session.pending));
  while(p.session.status==='active'){const q=generate(p.next(1000)),a=q.answer;const raw=a.kind==='graph'?{values:a.values,scale:{...q.data.bounds,xStep:1,yStep:1},points:a.points,line:[a.points[0],a.points.at(-1)]}:a.kind==='coordinates'?a.points:a.kind==='table'?a.values:a.kind==='sequence'?a.values.join(';'):a.kind==='remainder'?`${a.quotient} rest ${a.remainder}`:a.denominator?`${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`:a.kind==='fraction'&&a.simplified&&!a.value.includes('/')?a.value+'/1':a.value;
   assert.ok(p.submit(q.questionId,raw,1000).correct,JSON.stringify({skill:q.skillId,kind:a.kind,raw,answer:a}));p=restore(p);
  }
  assert.equal(p.summary().completedTen,true);assert.equal(p.session.generatorVersion,'2.6.0');assert.ok(validateResult(p.summary()));
 }
});
