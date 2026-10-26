import test from "node:test";
import assert from "node:assert/strict";
import {PEM,SYSTEMS,electrodeRoles,classifySystem,assessSystem,checkElectrodeRoles,EXERCISES} from "./energiebronnen.mjs";

test("correcte verschillen tussen primaire cel, accu en brandstofcel",()=>{
 assert.equal(classifySystem({rechargeable:false,continuousFuel:false}),"primary");
 assert.equal(classifySystem({rechargeable:true,continuousFuel:false}),"secondary");
 assert.equal(classifySystem({rechargeable:false,continuousFuel:true}),"fuelCell");
 assert.equal(assessSystem("secondary",{rechargeable:true,continuousFuel:false}).correct,true);
 assert.equal(assessSystem("primary",{rechargeable:true,continuousFuel:false}).correct,false);
 assert.equal(SYSTEMS.fuelCell.fuelSuppliedContinuously,true);
});
test("anode is altijd oxidatie en kathode altijd reductie",()=>{
 for(const mode of ["discharge","charge"]){
  const r=electrodeRoles(mode);
  assert.equal(r.anode.process,"oxidation");
  assert.equal(r.cathode.process,"reduction");
  assert.equal(checkElectrodeRoles(mode,{
   anodeProcess:r.anode.process,cathodeProcess:r.cathode.process,
   anodePolarity:r.anode.polarity,cathodePolarity:r.cathode.polarity
  }).correct,true);
 }
});
test("polariteit wisselt tussen ontladen en elektrolytisch opladen",()=>{
 assert.equal(electrodeRoles("discharge").anode.polarity,"negative");
 assert.equal(electrodeRoles("discharge").cathode.polarity,"positive");
 assert.equal(electrodeRoles("charge").anode.polarity,"positive");
 assert.equal(electrodeRoles("charge").cathode.polarity,"negative");
});
test("waterstofbrandstofcel verbruikt H2 en O2 en transporteert H+ via membraan",()=>{
 assert.match(PEM.total,/2 H₂.*O₂.*2 H₂O/);
 assert.equal(PEM.anode.type,"oxidation");
 assert.equal(PEM.cathode.type,"reduction");
 assert.equal(PEM.protonPath,"membrane");
 assert.equal(PEM.electronPath,"external-circuit");
});
test("onbekende en hybride configuraties expliciet niet ondersteund",()=>{
 assert.throws(()=>classifySystem({rechargeable:true,continuousFuel:true}),RangeError);
 assert.throws(()=>classifySystem({rechargeable:"ja",continuousFuel:false}),TypeError);
 assert.throws(()=>electrodeRoles("recharging"),RangeError);
});
test("alle oefenidentificaties zijn uniek",()=>{
 assert.equal(new Set(EXERCISES.map(x=>x.id)).size,EXERCISES.length);
});
