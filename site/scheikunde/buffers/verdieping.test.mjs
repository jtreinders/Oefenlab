import assert from 'node:assert/strict';
import {cases,grade,parseNum} from './verdieping.mjs';
assert.equal(cases.length,4);
assert.equal(cases.reduce((n,c)=>n+c.steps.length,0),13);
for(const c of cases){assert.ok(c.story.length>20);for(const s of c.steps){assert.ok(Number.isFinite(s.answer));assert.ok(grade(s.answer,String(s.answer).replace('.',','),s.unit).ok);assert.ok(!grade(s.answer,String(s.answer*1.3),s.unit).ok)}}
assert.ok(Math.abs(parseNum('3,6 × 10^-5')-.000036)<1e-12);
assert.ok(Math.abs(parseNum('6,31e-5')-0.0000631)<1e-12);
console.log('Verdieping: 13 stappen en notatie gecontroleerd.');
