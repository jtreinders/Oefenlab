// Storingsdiagnoselab: het beeld toont een storing als de leerling hem zelf inbouwt, maar verraadt hem niet in Oefenen.
import test from 'node:test';
import assert from 'node:assert/strict';
import {systems} from '../../site/techniek/storingsdiagnoselab/scenarios.js';

// Net genoeg DOM om de tekening als tekst op te vangen.
const maak=()=>({innerHTML:'',setAttribute(){},setAttributeNS(){},append(){},appendChild(){},addEventListener(){},classList:{add(){}},style:{},dataset:{}});
let laatste;
globalThis.document??={createElementNS:()=>laatste=maak(),createElement:maak,createTextNode:maak};
const {machine}=await import('../../site/techniek/storingsdiagnoselab/beeld.js');
const teken=(id,oorzaak,open,t=1.6,gemeten=[])=>{
  const s=systems.find(x=>x.id===id), c=oorzaak?s.cases.find(k=>k.cause===oorzaak):{values:s.normal,cause:'',animation:{},normal:s.normal};
  assert.ok(c,oorzaak); laatste=null; const teken=machine(maak(),()=>{});
  teken(s,c.values,t,{repaired:false,current:c,history:gemeten.map(k=>({id:k,value:c.values[k]}))},false,open);
  assert.ok(!/NaN|undefined/.test(laatste.innerHTML),`${id}: ${oorzaak}`); return laatste.innerHTML;
};
test('elke storing van elk systeem is te tekenen', () => {
  for (const s of systems) for (const c of s.cases) for (const t of [0,.7,3]) for (const open of [true,false]) teken(s.id,c.cause,open,t);
});
test('een open schakelaar is in Oefenen pas na de meting te zien', () => {
  const kijk=(open,gemeten)=>teken('elektrisch','Schakelaar sluit niet',open,1,gemeten).match(/data-schakelaar="(\w+)"/)[1];
  assert.equal(kijk(true),'open'); assert.equal(kijk(false),'dicht'); assert.equal(kijk(false,['switch']),'open');
});
test('PLC-lampjes volgen het model en zijn een vraagteken zolang niets is gemeten', () => {
  const lamp=(o,open,t)=>Object.fromEntries([...teken('plc',o,open,t).matchAll(/data-lamp="(\w+):([^"]+)"/g)].map(m=>[m[1],m[2]]));
  assert.equal(lamp('',true,1.6).IN,'aan'); assert.equal(lamp('',true,.4).IN,'uit','de timer loopt nog');
  assert.equal(lamp('Productsignaal komt niet binnen',true,1.6).I2,'uit'); assert.equal(lamp('Productsignaal komt niet binnen',false,1.6).I2,'?');
});
