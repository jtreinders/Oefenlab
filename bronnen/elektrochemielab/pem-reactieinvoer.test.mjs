import test from "node:test";
import assert from "node:assert/strict";
import {parsePEMReaction,assessFreePEMReaction} from "./pem-reactieinvoer.mjs";
test("correcte PEM-reacties inclusief alternatieve evenredige coëfficiënten",()=>{
 for(const [kind,raw] of [["anode","H2 -> 2 H+ + 2 e-"],["anode","2 H₂ → 4 H⁺ + 4 e⁻"],["cathode","O2 + 4 H+ + 4 e- -> 2 H2O"],["total","2 H2 + O2 -> 2 H2O"]]){
 assert.equal(assessFreePEMReaction(kind,raw).correct,true,raw);
 }
});
test("deeltjesbalans en lading worden onafhankelijk gecontroleerd",()=>{
 assert.equal(assessFreePEMReaction("anode","H2 -> H+ + e-").reason,"atoms");
 assert.equal(assessFreePEMReaction("anode","H2 -> 2 H+ + e-").reason,"charge");
 assert.equal(assessFreePEMReaction("anode","2 H+ + 2 e- -> H2").reason,"reaction");
});
test("incorrecte syntax en onbekende stoffen worden afgewezen",()=>{
 assert.equal(assessFreePEMReaction("anode","waterstof -> proton").reason,"syntax");
 assert.throws(()=>assessFreePEMReaction("onbekend","H2 -> 2 H+ + 2 e-"),RangeError);
 assert.deepEqual(parsePEMReaction("H₂ → 2 H⁺ + 2 e⁻").left,[{name:"H2",count:1}]);
});
