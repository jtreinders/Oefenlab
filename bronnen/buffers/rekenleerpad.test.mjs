import test from 'node:test';import assert from 'node:assert/strict';import {makeQuestion,checkAnswer,parseAnswer} from './rekenleerpad.mjs';
for(const level of [1,2,3])test(`niveau ${level}: 400 vragen`,()=>{for(let i=0;i<400;i++){const q=makeQuestion(level,()=>((i*73+17)%401)/401);assert.ok(Number.isFinite(q.answer)&&q.answer>0);assert.ok(checkAnswer(q,String(q.answer)).ok);assert.equal(q.steps.at(-1)[2],'answer')}});
test('notatie invoer',()=>{assert.equal(parseAnswer('1,5e-5'),.000015);assert.ok(Math.abs(parseAnswer('1,5 × 10^-5')-.000015)<1e-17);assert.ok(Number.isNaN(parseAnswer('')))});
test('verkeerde exponent afgekeurd',()=>{const q=makeQuestion(1,()=>.3);assert.ok(!checkAnswer(q,String(q.answer*10)).ok)});
