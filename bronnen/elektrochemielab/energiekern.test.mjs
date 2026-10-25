import test from "node:test";
import assert from "node:assert/strict";
import {convertEnergy,specificEnergy,volumetricEnergy,efficiency,chainEfficiency,assessCalculation,parseDutchNumber,CASES} from "./energiekern.mjs";
test("energieomzettingen",()=>{assert.equal(convertEnergy(1,"kWh","MJ"),3.6);assert.equal(convertEnergy(3600,"J","Wh"),1);});
test("energiedichtheid per massa en volume",()=>{
 assert.equal(specificEnergy({energy:2.5,energyUnit:"MJ",mass:5}),0.5);
 assert.equal(specificEnergy({energy:3600,energyUnit:"J",mass:1,outputUnit:"Wh/kg"}),1);
 assert.equal(volumetricEnergy({energy:12,energyUnit:"MJ",volume:4}),3);
});
test("rendement en ketenrendement",()=>{
 assert.equal(efficiency({useful:130,input:200}),0.65);
 assert.ok(Math.abs(chainEfficiency([0.65,0.45])-0.2925)<1e-12);
 assert.throws(()=>efficiency({useful:110,input:100}),RangeError);
 assert.throws(()=>chainEfficiency([0.9,1.1]),RangeError);
});
test("invoer en beoordelingsmarge",()=>{
 assert.equal(parseDutchNumber("29,25"),29.25);
 assert.equal(parseDutchNumber("1,2,3"),null);
 assert.equal(assessCalculation(29.25,29.25).correct,true);
 assert.equal(assessCalculation(30,29.25).correct,false);
});
test("ongeldige energie- en massa-invoer",()=>{
 assert.throws(()=>specificEnergy({energy:2,mass:0}),RangeError);
 assert.throws(()=>convertEnergy(-1,"J","MJ"),RangeError);
 assert.throws(()=>volumetricEnergy({energy:1,volume:-1}),RangeError);
});
test("voorbeelduitwerkingen",()=>{
 assert.equal(CASES.length,5);
 assert.equal(new Set(CASES.map(x=>x.id)).size,CASES.length);
});
