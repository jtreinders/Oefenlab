import test from 'node:test';
import assert from 'node:assert/strict';
import {makeQuestion,checkAnswer} from './rekenleerpad.mjs';
function fixed(v){return ()=>v;}
test('samenstellen: beide types worden gegenereerd en geaccepteerd',()=>{
 for(const [type,sel] of [['buffer_samenstellen_base',.84],['buffer_samenstellen_zuur',.98]]){
  const q=makeQuestion(3,fixed(sel));assert.equal(q.type,type);assert.equal(q.unit,'mmol');
  assert.ok(q.answer>0);assert.ok(checkAnswer(q,String(q.answer)).ok);
  assert.ok(!checkAnswer(q,String(q.answer*2)).ok);
  assert.equal(q.steps.at(-1)[2],'answer');
 }
});
test('niveaus 1 en 2 bevatten geen buffer-samenstellen',()=>{
 for(const level of [1,2])for(let i=0;i<100;i++)assert.ok(!makeQuestion(level,fixed(i/100)).type.startsWith('buffer_samenstellen'));
});
test('samenstellen: hoeveelheid bij n totaal klopt over alle combinaties',()=>{
 for(let i=0;i<100;i++)for(const selection of [.84,.98]){
  let count=0;const rng=()=>{count++;return count===1?selection:((i*31+count*17)%101)/101};
  const q=makeQuestion(3,rng);assert.ok(Number.isFinite(q.answer));assert.ok(q.answer>0);assert.ok(checkAnswer(q,String(q.answer)).ok);
 }
});
