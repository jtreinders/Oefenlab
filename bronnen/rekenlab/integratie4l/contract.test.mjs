import test from 'node:test';
import assert from 'node:assert/strict';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
const question=parts=>({skillId:'contract',generatorVersion:'2.9.0',rules:{geometricTolerance:.12},data:{},answer:{kind:'composite',parts}});
test('4L antwoordcontract: notatie per afzonderlijk veld, nulrest en ongeldige invoer',()=>{
 const q=question([{id:'heel',kind:'number',value:'2'},{id:'breuk',kind:'fraction',value:'5/3',denominator:6}]);
 assert.equal(check(q,'2;10/6').correct,true);
 const bad=check(q,'2;5/3');assert.equal(bad.numericCorrect,true);assert.equal(bad.notationCorrect,false);assert.equal(bad.components.breuk,false);
 for(const raw of [';10/6','2;','2;1/0','2;NaN','2;10/6;0',{},null])assert.equal(check(q,raw).correct,false);
 const rest=question([{id:'teken',kind:'number',value:'-1'},{id:'gehelen',kind:'number',value:'2'},{id:'rest',kind:'fraction',value:'1/2',simplified:true,proper:true}]);
 assert.equal(check(rest,'-1;2;1/2').correct,true);
 for(const raw of ['-1;2;2/4','1;-2;1/2','-1;2;-1/2','-1;2;1 1/2'])assert.equal(check(rest,raw).correct,false);
 const zero=question([{id:'rest',kind:'fraction',value:'0',simplified:true,proper:true}]);
 assert.equal(check(zero,'0/1').correct,true);for(const raw of ['0','0/2','','1/1','-1/2'])assert.equal(check(zero,raw).correct,false);
});
test('4L antwoordcontract: gemengd minteken en bestaande numerieke reeksen blijven gelijk',()=>{
 const q=question([]);q.answer={kind:'fraction',value:'-5/2'};
 assert.equal(check(q,'-2 1/2').correct,true);assert.equal(check(q,'-3/2').correct,false);
 q.answer={kind:'sequence',values:['2','5/3','-5/2']};
 assert.equal(check(q,'4/2;10/6;-2 1/2').correct,true);
 for(const raw of ['2;5/3','2;;-5/2','2;5/3;2 1/2'])assert.equal(check(q,raw).correct,false);
});
