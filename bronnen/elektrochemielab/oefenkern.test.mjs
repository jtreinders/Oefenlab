import test from "node:test";
import assert from "node:assert/strict";
import {assessHalfReaction,assessVoltage,voltageSteps,parseVoltage} from "./oefenkern.mjs";
import {halfReaction} from "./redoxkern.mjs";

test("correcte oxidatie- en reductiehalfreacties",()=>{
 for(const [couple,direction] of [["Zn2_Zn","oxidation"],["Cu2_Cu","reduction"]]){
  assert.equal(assessHalfReaction({couple,direction,...halfReaction(couple,direction)}).correct,true);
 }
});
test("verkeerd aantal elektronen wordt afgekeurd",()=>{
 const wrong={left:[{species:"Zn",count:1}],right:[{species:"Zn2",count:1},{species:"electron",count:1}]};
 assert.equal(assessHalfReaction({couple:"Zn2_Zn",direction:"oxidation",...wrong}).correct,false);
});
test("spanningsopgave vereist juiste stappen en voortekens",()=>{
 const model=voltageSteps();
 assert.equal(model.oxidator,"Cu2_Cu");
 assert.equal(model.reductor,"Zn2_Zn");
 assert.equal(model.E0cell,1.10);
 assert.equal(assessVoltage(model).correct,true);
 assert.equal(assessVoltage({...model,E0reductor:0.76}).parts.E0reductor,false);
 assert.equal(assessVoltage({...model,E0cell:0.42}).parts.E0cell,false);
});
test("reductiepotentialen worden bij verwisseling consistent verwerkt",()=>{
 assert.deepEqual(voltageSteps("Cu2_Cu","Zn2_Zn"),voltageSteps("Zn2_Zn","Cu2_Cu"));
});
test("decimale komma, plus/minteken en V zijn toegestaan",()=>{
 assert.deepEqual(parseVoltage("1,10 V"),{valid:true,value:1.1});
 assert.deepEqual(parseVoltage("-0,76"),{valid:true,value:-0.76});
 assert.deepEqual(parseVoltage("+0.34V"),{valid:true,value:0.34});
 for(const input of ["","1,2,3","1/0","1e309","abc","1 V V"]){
  assert.equal(parseVoltage(input).valid,false,input);
 }
});
