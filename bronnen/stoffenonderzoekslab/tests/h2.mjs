import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {question,round,lessons,categories,shuffledOrder,situations} from '../data.mjs';
import {parseNumber,acceptsNumber,mastery,recordPractice} from '../practice.mjs';
import * as E from '../engine.mjs';
import {cylinderSVG} from '../view2d.mjs';
let cases=0;
for(const goal of Object.keys(lessons)){
 const variants=[0,1,2].map(v=>question(goal,v));
 assert.equal(new Set(variants.map(q=>q.variant)).size,3);
 assert.equal(new Set(variants.map(q=>q.prompt)).size,3);
 assert.deepEqual(new Set(variants.map(q=>q.category)),new Set(categories));
 assert.ok(situations[goal]&&lessons[goal].text&&lessons[goal].question);
 let g={tries:1,correct:1,independent:1};
 assert.equal(mastery(g).sufficient,false,'Oude telling is geen bewijs van vraagvariatie');
 recordPractice(g,variants[0],{ok:true,helped:false,first:true});
 recordPractice(g,variants[0],{ok:true,helped:false,first:true});assert.equal(mastery(g).sufficient,false);
 recordPractice(g,variants[1],{ok:true,helped:true,first:true});assert.equal(mastery(g).sufficient,false);
 recordPractice(g,variants[1],{ok:false,helped:false,first:true});
 recordPractice(g,variants[1],{ok:true,helped:true,first:false});assert.equal(mastery(g).sufficient,false);
 recordPractice(g,variants[1],{ok:true,helped:false,first:true});assert.equal(mastery(g).sufficient,true);
 recordPractice(g,variants[2],{ok:false,helped:false,first:true});assert.equal(mastery(g).sufficient,false);
 recordPractice(g,variants[2],{ok:true,helped:true,first:false});assert.equal(mastery(g).sufficient,false);
 recordPractice(g,variants[0],{ok:true,helped:false,first:true});assert.equal(mastery(g).sufficient,true);
 assert.equal(g.independent,1,'Bestaande telling blijft intact');cases++;
}
for(let i=0;i<1000;i++){
 const answer=['Water toevoegen','Extraheren','Filteren'],order=shuffledOrder(answer);
 assert.notDeepEqual(order,answer);assert.deepEqual([...order].sort(),[...answer].sort());assert.equal(new Set(order).size,3);
 const q=question('2.2.3',0);if(q.type==='order'){assert.notDeepEqual(q.options,q.answer);assert.deepEqual([...q.options].sort(),[...q.answer].sort());}
 for(let m=0;m<5;m++){const r=round(m);assert.equal(r.length,m===4?10:6);assert.equal(new Set(r.map(q=>q.variant)).size,r.length);if(m<4)for(const g of (await import('../data.mjs')).modules[m].goals)assert.ok(r.some(q=>q.goal===g));}
}
for(const value of ['', ' ', '2 g', '1,2.3', 'Infinity', '0x10','1e3'])assert.ok(Number.isNaN(parseNumber(value)));
assert.equal(parseNumber(' 2,70 '),2.7);assert.equal(parseNumber('2.70'),2.7);
assert.equal(acceptsNumber(-1,1),false);assert.equal(acceptsNumber(NaN,1),false);
for(const v of [2.7,2.7049,2.6951])assert.equal(acceptsNumber(v,2.7,{decimals:2}),true);
for(const v of [2.69,2.71,27])assert.equal(acceptsNumber(v,2.7,{decimals:2}),false);
assert.equal(acceptsNumber(24.001,24),false);
assert.equal(acceptsNumber(39.1,40,{measurementStep:2}),true);assert.equal(acceptsNumber(38.9,40,{measurementStep:2}),false);
for(const max of [100,200,500])for(const level of [0,max/2,max]){
 const y=300-level/max*240;
 assert.ok(cylinderSVG(level,max,-1).includes(`cx="104" cy="${y+45}"`),'Te laag kijken tekent het oog onder de meniscus');
 assert.ok(cylinderSVG(level,max,1).includes(`cx="104" cy="${y-45}"`),'Te hoog kijken tekent het oog boven de meniscus');
 assert.ok(cylinderSVG(level,max,1).includes(`L218 ${y}L288`),'Kijklijn loopt door de onderkant van de meniscus');
}
for(const liquid of [10,40,100]){
 const s={...E.initial(),mode:'scale',liquid};assert.equal(E.measurements(s).scale,65);
 s.tare=65;assert.equal(E.measurements(s).scale,0);s.load='glas met vloeistof';assert.equal(E.measurements(s).scale,liquid);
 s.tare=0;assert.equal(E.measurements(s).scale,65+liquid);
 s.load='vast voorwerp';assert.equal(E.measurements(s).scale,E.materials[s.material].rho*s.volume);
}
const massUnits=['g','kg'],volumeUnits=['mL','L','cm³','dm³'];
for(const units of [massUnits,volumeUnits])for(const a of units)for(const b of units)assert.ok(Math.abs(E.convert(E.convert(123,a,b),b,a)-123)<1e-10);
const catalog=JSON.parse(readFileSync(new URL('../../../site/img/catalogus/afbeeldingen.json',import.meta.url)));
for(const id of ['veiligheidsbril','bekerglas-vergelijking','maatcilinder-vergelijking']){
 const a=catalog.find(x=>x.id===id);assert.equal(a.status,'goedgekeurd');assert.ok(existsSync(new URL('../../../site/'+a.pad,import.meta.url)));
}
for(const f of ['data.mjs','app.mjs','index.html']){
 const src=readFileSync(new URL('../'+f,import.meta.url),'utf8');assert.doesNotMatch(src,/nova\s*max|malmberg|boekpagina/i);
}
console.log(`PASS H2: ${cases} doelen × drie denkhandelingen, variatie, 1000 husselingen/rondes, zelfstandig bewijs, getalinvoer, afrondmarges, massa/tarra, eenheden en goedgekeurde beelden`);
