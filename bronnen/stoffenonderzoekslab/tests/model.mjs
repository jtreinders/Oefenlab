import assert from 'node:assert/strict';
import * as E from '../engine.mjs';
import {lessons,modules,question,round} from '../data.mjs';
import {cylinderSVG} from '../view2d.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
for(const [v,a,b,out] of [[1,'kg','g',1000],[1000,'g','kg',1],[1,'L','mL',1000],[1000,'mL','L',1],[1,'cm³','mL',1],[1,'dm³','L',1]])close(E.convert(v,a,b),out);
assert.throws(()=>E.convert(1,'kg','L'));
for(const max of [100,200,500])for(const v of [20,40,60])assert.ok(cylinderSVG(v,max).includes(`M180 ${300-v/max*240}H288`),'Afleeslijn exact op de schaalhoogte');
close(E.boxVolume(4,3,2),24);close(E.density(54,20),2.7);close(E.displacement(40,20),60);
assert.equal(E.buoyancy(.78,1),'Drijft');assert.equal(E.buoyancy(1,1),'Zweeft');assert.equal(E.buoyancy(2.7,1),'Zinkt');close(E.immersedFraction(.78,1),.78);
for(const material of Object.values(E.materials))for(const v of [10,20,80])close(E.density(material.rho*v,v),material.rho);
for(const object of ['knikker','steen','metalen voorwerp'])for(const begin of [40,50,60]){
 const s={...E.initial(),object,begin,experiment:true};let previous=begin;
 for(let i=0;i<=100;i++){s.t=i/100;const z=E.immersion(s);assert.ok(z.level+1e-8>=previous);previous=z.level;assert.ok(z.rx<Math.sqrt(10/Math.PI));assert.ok(z.rz<Math.sqrt(10/Math.PI));
  const f=E.clamp((z.level/10-z.center+z.ry)/(2*z.ry),0,1),fraction=object==='metalen voorwerp'?f:3*f*f-2*f*f*f;
  close(z.level,begin+z.volume*fraction);
 }
 close(E.immersion(s).level,begin+E.objectVolume(s));assert.ok(E.immersion(s).center+E.immersion(s).ry<E.immersion(s).level/10);
}
for(const kind of ['suiker','zout'])assert.match(E.filtration(kind).filtrate,/opgeloste/);
assert.equal(E.filtration('zand').residue,'zand');assert.match(E.filtration('thee',true).filtrate,/kleur-/);
const hot=E.thermal(200),cold=E.thermal(20);close(hot.mass,cold.mass);assert.ok(hot.volume>cold.volume&&hot.rho<cold.rho);
assert.equal(Object.keys(lessons).length,18);assert.equal(modules.slice(0,4).flatMap(x=>x.goals).length,18);
const seen=new Set();for(const g of Object.keys(lessons))for(let i=0;i<100;i++){const q=question(g);seen.add(q.type);assert.equal(q.goal,g);assert.ok(q.prompt&&q.explanation&&q.hints.length===2);if(q.options&&q.type!=='order')assert.ok(q.options.includes(q.answer));if(q.unit)assert.ok(Number.isFinite(q.answer));}
for(const type of ['choice','symbol','order','match','number','density'])assert.ok(seen.has(type));
for(let i=0;i<5;i++)assert.equal(round(i).length,i===4?10:6);
console.log('Modeltests geslaagd: eenheden, dichtheid, filtratie, uitzetting, alle 18 leerdoelen, 909 onderdompelposities met volumebehoud.');
