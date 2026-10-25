import test from "node:test";
import assert from "node:assert/strict";
import {STEPS,CASE,chainResult,carbonImpact,compareScenarios,assessArgument} from "./transitiekern.mjs";
test("lesroute heeft zes stappen",()=>assert.equal(STEPS.length,6));
test("omzettingsketen",()=>{assert.ok(Math.abs(chainResult([.65,.45])-.2925)<1e-12);assert.throws(()=>chainResult([1.1]),RangeError)});
test("uitstootberekening",()=>{assert.equal(carbonImpact({activity:100,emissionFactor:.2}),20);assert.throws(()=>carbonImpact({activity:-1,emissionFactor:1}),RangeError)});
test("scenario's met dezelfde energie-input",()=>{
 const r=compareScenarios(CASE.scenarioA,CASE.scenarioB);
 assert.equal(r.a.efficiency,.6);assert.equal(r.b.efficiency,.45);
 assert.ok(Math.abs(r.a.emissionsPerUsefulMJ-8/60)<1e-12);
 assert.throws(()=>compareScenarios({energyInputMJ:10,usefulEnergyMJ:11,emissionsKg:0},CASE.scenarioA),RangeError);
});
test("argumentrubric: aanwezigheid, geen inhoudelijk oordeel",()=>{
 const ok=assessArgument({application:"Personenvervoer van 30 km",criteria:["rendement","uitstoot"],conclusion:"Route B veroorzaakt in de gegeven casus minder uitstoot per MJ nuttige energie.",uncertainty:"De voorbeeldgegevens zijn fictief."});
 assert.equal(ok.complete,true);
 assert.equal(assessArgument({application:"",criteria:[],conclusion:"",uncertainty:""}).complete,false);
});
