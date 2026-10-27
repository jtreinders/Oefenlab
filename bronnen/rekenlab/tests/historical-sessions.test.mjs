import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
// This checks storage/replay contracts. Arithmetic is checked separately by independent oracles.
function answer(q){
 const a=q.answer;
 if(a.kind==='graph')return {values:a.values,scale:{...q.data.bounds,xStep:1,yStep:1},points:a.points,line:[a.points[0],a.points.at(-1)]};
 if(a.kind==='coordinates')return a.points;
 if(a.kind==='table')return a.values;
 if(a.kind==='sequence')return a.values.join(';');
 if(a.kind==='remainder')return `${a.quotient} rest ${a.remainder}`;
 if(a.denominator)return `${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`;
 if(a.kind==='fraction'&&a.simplified&&!a.value.includes('/'))return a.value+'/1';
 return a.value;
}
for(const name of ['v1','v2','v21','v22','v23','v24','v25']){
 const fixture=JSON.parse(readFileSync(new URL(`./fixtures/${name}-compat.json`,import.meta.url)));
 test(`4C volledige historische sessies: ${name}, herstel na ieder antwoord en contract 1.0`,()=>{
  let count=0;
  for(const f of fixture.fixtures||[fixture])for(const snapshot of f.snapshots){
   let result=recover(structuredClone(snapshot));assert.equal(result.warning,null);let p=result.practice;
   const version=p.question().generatorVersion;
   while(p.session.status==='active'){
    const pending=structuredClone(p.next(1000)),q=generate(pending);
    assert.equal(q.generatorVersion,version);
    const row=p.submit(q.questionId,answer(q),1000);assert.equal(row.correct,true,JSON.stringify({name,skill:q.skillId,kind:q.answer.kind}));
    const saved=p.snapshot();result=recover(structuredClone(saved));assert.equal(result.warning,null);p=result.practice;
    assert.deepEqual(p.summary(),recover(structuredClone(saved)).practice.summary());
    assert.deepEqual(p.submit(q.questionId,'onjuist',1000),row);
   }
   const summary=p.summary();assert.equal(summary.completedTen,true);assert.equal(summary.results.length,10);assert.ok(validateResult(summary));
   assert.ok(summary.results.every(r=>r.generatorVersion===version));count++;
  }
  console.log(`${name}: ${count} historische saves volledig afgerond`);
 });
}
