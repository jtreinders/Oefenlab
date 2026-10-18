import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { LESSONS11, PHENOMENA11, PRODUCTS11, report11 } from '../src/js/nieuw-vak.js';
import { QUESTIONS, makeRound } from '../src/js/questions.js';
const catalog=JSON.parse(await readFile(new URL('../../../site/img/catalogus/afbeeldingen.json',import.meta.url)));
const ids=new Set(Object.values(LESSONS11).flat().map(l=>l.image).filter(Boolean));
assert.deepEqual([...ids].sort(),['fietsband-oppompen','oordopjes-en-luidspreker','smartphone-bellen','materialen-overzicht','aggregatietoestanden-water'].sort());
for(const id of ids)assert.equal(catalog.find(a=>a.id===id).status,'goedgekeurd',id);
for(const [goal,lessons] of Object.entries(LESSONS11)) {
 assert(lessons.length>=2);
 assert(lessons.every(l=>l.text.length>80&&l.think&&l.reason&&l.example));
 assert(QUESTIONS.filter(q=>q.goals.includes(goal)).length>=9);
}
for(let i=0;i<500;i++) {
 const round=makeRound('A');
 for(const goal of Object.keys(LESSONS11))assert.equal(round.filter(q=>q.goals.includes(goal)).length,2);
}
assert(PHENOMENA11.filter(x=>x.image==='smartphone-bellen').some(x=>x.answer==='Biologie'));
assert(PHENOMENA11.filter(x=>x.image==='smartphone-bellen').some(x=>x.answer==='Natuurkunde'));
assert(PRODUCTS11.filter(p=>Object.keys(p.choices).length>1).length>=4);
assert(PRODUCTS11.find(p=>p.part.includes('binnenkant')).choices.koper);
assert(PRODUCTS11.find(p=>p.part.includes('buitenkant')).choices.kunststof);
const report=report11(Object.keys(LESSONS11).flatMap((goal,i)=>[true,i!==1].map(independent=>({goals:[goal],independent}))));
assert.equal(report.reduce((n,r)=>n+r.independent,0),5);
assert.equal(report[1].secure,false);assert.equal(report[1].independent,1);
assert.equal(report[0].secure,true);
assert.equal(report11([]).some(r=>r.secure),false);
console.log('PASS 1.1: 5 goedgekeurde IDs, uitleg/denkstappen, 500 gebalanceerde rondes, meerdere materiaalkeuzes en feedback bij 5/6.');
