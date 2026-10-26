import test from "node:test";
import assert from "node:assert/strict";
import {
 SPECIES,COUPLES,balance,halfReaction,checkHalfReaction,galvanicCell,
 daniellCell,circuitState,formatVoltage
} from "./redoxkern.mjs";

test("Daniellcel: elektroden, bronspanning en beide richtingen",()=>{
 const c=daniellCell();
 assert.equal(c.anode.couple,"Zn2_Zn");
 assert.equal(c.cathode.couple,"Cu2_Cu");
 assert.equal(c.anode.polarity,"negative");
 assert.equal(c.cathode.polarity,"positive");
 assert.equal(c.electronFlow,"anode-to-cathode");
 assert.equal(c.conventionalCurrent,"cathode-to-anode");
 assert.ok(Math.abs(c.E0-1.10)<1e-10);
 assert.equal(formatVoltage(c.E0),"1,10 V");
 assert.ok(balance(c.total).valid);
});

test("halfreacties zijn exact in atomen en lading in evenwicht",()=>{
 for(const id of Object.keys(COUPLES)){
   for(const direction of ["oxidation","reduction"]){
     const reaction=halfReaction(id,direction);
     assert.ok(balance(reaction).valid);
     assert.ok(checkHalfReaction(reaction,id,direction).correct);
   }
 }
});

test("verkeerde halfreactie krijgt inhoudelijke foutmelding",()=>{
 const wrong={left:[{species:"Zn",count:1}],right:[{species:"Zn2",count:1},{species:"electron",count:1}]};
 assert.equal(balance(wrong).atoms,true);
 assert.equal(balance(wrong).charge,false);
 assert.match(checkHalfReaction(wrong,"Zn2_Zn","oxidation").feedback,/lading/i);
});

test("elektronen op verkeerde zijde worden afgekeurd",()=>{
 const wrong=halfReaction("Zn2_Zn","reduction");
 assert.equal(checkHalfReaction(wrong,"Zn2_Zn","oxidation").correct,false);
});

test("termen in andere volgorde zijn equivalent",()=>{
 const rx={left:[{species:"electron",count:2},{species:"Cu2",count:1}],right:[{species:"Cu",count:1}]};
 assert.equal(checkHalfReaction(rx,"Cu2_Cu","reduction").correct,true);
});

test("geen schijnbare stroom zonder complete schakeling",()=>{
 assert.equal(circuitState().continuousCurrent,false);
 assert.equal(circuitState({wireConnected:true}).continuousCurrent,false);
 assert.equal(circuitState({bridgeConnected:true}).continuousCurrent,false);
 assert.equal(circuitState({wireConnected:true,bridgeConnected:true}).continuousCurrent,true);
 assert.equal(circuitState({wireConnected:true,bridgeConnected:true}).ionPath,"salt-bridge");
});

test("zoutbrug en electrodeveranderingen zijn didactisch correct",()=>{
 const c=daniellCell();
 assert.equal(c.bridge.anionsToward,"anode");
 assert.equal(c.bridge.cationsToward,"cathode");
 assert.equal(c.change.zincElectrodeMass,"decreases");
 assert.equal(c.change.copperElectrodeMass,"increases");
 assert.equal(c.change.copperIonConcentration,"decreases");
});

test("uitkomsten onafhankelijk van aanlevervolgorde van koppels",()=>{
 assert.equal(galvanicCell("Cu2_Cu","Zn2_Zn").E0,galvanicCell("Zn2_Zn","Cu2_Cu").E0);
});

test("ongeldige data worden niet geaccepteerd",()=>{
 assert.throws(()=>halfReaction("Fe3_Fe","oxidation"),RangeError);
 assert.throws(()=>halfReaction("Zn2_Zn","unknown"),RangeError);
 assert.throws(()=>galvanicCell("Zn2_Zn","Zn2_Zn"),RangeError);
 assert.throws(()=>balance({left:[{species:"Zn",count:0}],right:[{species:"Zn",count:1}]}),TypeError);
 assert.throws(()=>balance({left:[{species:"ghost",count:1}],right:[{species:"Zn",count:1}]}),TypeError);
 assert.throws(()=>circuitState({wireConnected:"ja"}),TypeError);
 assert.throws(()=>formatVoltage(Infinity),TypeError);
});

test("exports zijn niet wijzigbaar",()=>{
 assert.equal(Object.isFrozen(SPECIES),true);
 assert.equal(Object.isFrozen(COUPLES.Zn2_Zn),true);
});
