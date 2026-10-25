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
test("volgorde, toestandsaanduidingen en verdubbelde reacties",()=>{
 for(const [kind,raw] of [["anode","H2(g) -> 2 e- + 2 H+(aq)"],["cathode","8 e- + 2 O2 + 8 H+ -> 4 H2O(l)"],["total","2 O₂ + 4 H₂ → 4 H₂O"],["anode","H2 -> H+ + e- + H+ + e-"]])assert.equal(assessFreePEMReaction(kind,raw).correct,true,raw);
});
test("ontbrekende deeltjes, verkeerde coëfficiënten en omkering",()=>{
 for(const [kind,raw,reason] of [["total","H2 + O2 -> H2O","atoms"],["anode","H2 -> 2 H+","charge"],["cathode","O2 + 4 e- -> 2 H2O","atoms"],["total","2 H2O -> 2 H2 + O2","reaction"],["total","2 H2 + O2 + 2 e- -> 2 H2O + 2 e-","reaction"],["anode","0 H2 -> 2 H+ + 2 e-","syntax"],["anode","99999999999999999 H2 -> H+","syntax"]])assert.equal(assessFreePEMReaction(kind,raw).reason,reason,raw);
});
