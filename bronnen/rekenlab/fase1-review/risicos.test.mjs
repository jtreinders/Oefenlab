import test from 'node:test';
import assert from 'node:assert/strict';
import {make} from '../bouwronde4h/meetprecisie.mjs';
import {feedback} from '../bouwronde4h/index.mjs';
import {generate,assess} from '../bouwronde4i/instrumenten.mjs';
const rng=values=>(low,high)=>{const x=values.shift();assert.ok(x>=low&&x<=high);return x;};
test('Fase 1: handankers halve stap, halve open grens en rakende verschilbanden',()=>{
 // 1,25 op stap 0,1 -> 1,3; equivalente breuk blijft correct.
 const rounded=make(2,'afronden',rng([0,12,1,5]),'lengte');
 assert.ok(feedback(rounded,{lower:'1.2',upper:'1.3',reported:'13/10'}).correct);
 assert.equal(feedback(rounded,{lower:'1.2',upper:'1.3',reported:'1.2'}).correct,false);
 // [1,15;1,25) plus [-0,05;0,05] -> [1,10;1,30).
 const combined=make(4,'combineren',rng([0,12,1]),'lengte');
 const interval={rounding:'1/20',low:'11/10',high:'13/10',closed:'nee'};
 assert.ok(feedback(combined,interval).correct);assert.equal(feedback(combined,{...interval,closed:'ja'}).correct,false);
 // A=1,2±0,05 en B=1,3±0,05 raken elkaar bij 1,25: verschil [0;0,2].
 const difference=make(5,'verschil',rng([0,12,1,2]),'lengte');
 const touching={minB:'1.25',maxA:'1.25',low:'0',high:'0.2',certain:'nee'};
 assert.ok(feedback(difference,touching).correct);assert.equal(feedback(difference,{...touching,certain:'ja'}).correct,false);
});
test('Fase 1: bovenmarge alleen bewijst geen bereik; alle beslissingen blijven vereist',()=>{
 const q=generate({seed:17,variant:'beste'});
 // Doel 13–26, stap maximaal 4: A 14–31 mist onderbereik, B 0–25 mist bovenbereik.
 const answer={AlowerMargin:'-1',BlowerMargin:'13',ClowerMargin:'13',ArangeMargin:'5',AresolutionMargin:'0',Arange:'nee',Aresolution:'ja',Asuitable:'nee',Abest:'nee',BrangeMargin:'-1',BresolutionMargin:'2',Brange:'nee',Bresolution:'ja',Bsuitable:'nee',Bbest:'nee',CrangeMargin:'18',CresolutionMargin:'2',Crange:'ja',Cresolution:'ja',Csuitable:'ja',Cbest:'ja'};
 assert.ok(assess(q,answer).correct);assert.equal(assess(q,{...answer,Arange:'ja'}).correct,false);
 assert.equal(assess(q,{Cbest:'ja'}).correct,false);
});
