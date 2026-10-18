import assert from 'node:assert/strict';
import { LINE, lineCheck, readNumber, temperatureData, report12, evidence12, secure12 } from '../src/js/onderzoek-model.js';
import { QUESTIONS, makeRound, correct } from '../src/js/questions.js';
import { LESSONS12 } from '../src/js/onderzoek-lessen.js';
assert.equal((LINE.end-LINE.start)/LINE.perCm,8);
assert.equal(80*LINE.perCm/10,LINE.end-LINE.start,'80 kleine stappen zijn 8 cm');
for(const row of [0,1]) {
 const y=LINE.rows[row]+4;
 for(const v of ['8','8,0','7.85','8.15'])assert.equal(lineCheck(v,160,y,row),'ok');
 for(const v of ['7.84','8.16','0','-8','','8 cm','Infinity'])assert.notEqual(lineCheck(v,160,y,row),'ok');
 assert.equal(lineCheck('8',172,y,row),'zero');
 assert.equal(lineCheck('8',160,LINE.rows[1-row]+4,row),'row');
}
assert(Number.isNaN(readNumber('')));assert.equal(readNumber(' 25,0 '),25);
for(let t=22;t<=28;t++) {
 const d=temperatureData(t);assert(d.leftBefore<t && t<d.rightBefore);assert.equal(d.water,t);
 assert.match(d.leftFeeling,/warmer/);assert.match(d.rightFeeling,/kouder/);
}
assert.throws(()=>temperatureData(36));
assert.equal(report12([{goals:['1.2.1'],independent:true},{goals:['1.2.1'],independent:false}])[0].independent,1);
let evidence=evidence12(undefined,{id:'a',independent:true});assert(!secure12(evidence));
evidence=evidence12(evidence,{id:'a',independent:true});assert(!secure12(evidence),'dezelfde vraag herhalen levert geen nieuw bewijs');
evidence=evidence12(evidence,{id:'b',independent:false});assert(!secure12(evidence),'hulp levert geen zelfstandig bewijs');
evidence=evidence12(evidence,{id:'b',independent:true});assert(secure12(evidence));
evidence=evidence12(evidence,{id:'c',independent:false});assert(!secure12(evidence),'laatste poging met hulp blijft oefenadvies geven');
assert(!secure12({total:50,independent:50}),'oude statistieken hebben geen herleidbare vraag-ID');
for(const g of Object.keys(LESSONS12)) {
 assert(LESSONS12[g].length>=2);
 assert(QUESTIONS.filter(q=>q.goals.includes(g)).length>=6);
}
assert.deepEqual([...new Set(QUESTIONS.filter(q=>q.module==='B').map(q=>q.type))].sort(),['choice','match','number','order']);
for(let i=0;i<100;i++) {
 const qs=makeRound('B');assert.equal(qs.length,6);assert.equal(new Set(qs.flatMap(q=>q.goals)).size,4);
 for(const q of qs)assert(correct(q,q.answer));
}
console.log('PASS 1.2: geometrie, nul/rij/afleestolerantie, komma, zeven temperaturen, zelfstandig bewijs, vier vraagtypen en alle doelen.');
