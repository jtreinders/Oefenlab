import assert from 'node:assert/strict';
import { MATERIALS, SHAPE_DESCRIPTIONS } from '../src/js/data.js';
import { MATERIAL13, USE13, SAFETY13, PARTS13, EMERGENCY13, evidence13, secure13 } from '../src/js/practicum-data.js';
import { LESSONS13 } from '../src/js/practicum-lessen.js';
import { QUESTIONS, makeRound } from '../src/js/questions.js';
import { renderSVG, flameName } from '../src/js/view2d.js';
assert.equal(MATERIALS.length,12);assert.equal(Object.keys(MATERIAL13).length,12);
for(const m of MATERIALS){assert(MATERIAL13[m.id][0].length>15);const s=renderSVG({kind:'material',material:m.id,hideName:true,practicum13:true});assert(!s.includes(m.name));assert(s.includes(SHAPE_DESCRIPTIONS[m.id]));}
assert.equal(SAFETY13.length,11);assert.equal(EMERGENCY13.length,6);assert.equal(PARTS13.length,5);
for(const [p,answers,why] of USE13){assert(p.length>30&&why.length>30);for(const id of answers)assert(MATERIALS.some(m=>m.id===id));}
assert(USE13.some(x=>x[1].length>1),'meerdere bruikbare keuzes expliciet');
assert(LESSONS13['1.3.1'].length>=13);
const parts=renderSVG({kind:'burner',gas:0,air:0,practicum13:true,parts13:true,hideName:true});
for(const [id,name] of PARTS13){assert(parts.includes(`data-pick="${id}"`));assert(!parts.includes(name));}
const bench=renderSVG({kind:'bench',practicum13:true});for(const id of ['bekerglas','brander','maatcilinder'])assert(bench.includes(`data-pick="${id}"`));
for(const air of [0,19,20,45,69,70,100])assert.equal(flameName(0,air),'Geen vlam');
assert.equal(flameName(50,0),'Geeloranje pauzevlam');assert.equal(flameName(50,45),'Stille blauwe vlam');assert.equal(flameName(50,80),'Ruisende blauwe vlam');
let e=evidence13(null,{id:'a',kind:'name',independent:true});assert(!secure13(e));
e=evidence13(e,{id:'b',kind:'name',independent:true});assert(!secure13(e),'twee gelijksoortige vragen zijn niet genoeg');
e=evidence13(e,{id:'c',kind:'use',independent:false});assert(!secure13(e),'hulp telt niet als bewijs');
e=evidence13(e,{id:'c',kind:'use',independent:true});assert(secure13(e));
e=evidence13(e,{id:'d',kind:'use',independent:false});assert(!secure13(e),'laatste poging blijft zichtbaar');
for(const g of Object.keys(LESSONS13)){const q=QUESTIONS.filter(q=>q.goals.includes(g));assert(q.length>=10);assert(new Set(q.map(q=>q.kind13)).size>=2);}
for(const q of QUESTIONS.filter(q=>q.module==='C'&&q.visual?.kind==='burner'))assert(q.visual.hideName&&q.visual.practicum13);
for(let i=0;i<100;i++){const q=makeRound('C');assert.equal(q.length,6);assert.equal(new Set(q.flatMap(x=>x.goals)).size,4);}
console.log('PASS 1.3: twaalf materialen, elf risico’s, zes middelen, vijf onderdelen, juiste vlamstanden, naamloze SVG en inhoudelijk verschillend zelfstandig bewijs.');
