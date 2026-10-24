"use strict";
const assert=require("node:assert/strict");
const exact=require("./exact.js");
const equal=[
 ["√8","2√2"],
 ["sqrt(8)","2*sqrt(2)"],
 ["(1+√5)/2","1/2+√5/2"],
 ["-1+√2","√2-1"],
 ["√12/2","√3"],
 ["√0","0"],
 ["-2/4","-1/2"],
 ["(2+2√3)/4","(1+√3)/2"]
];
for(const [a,b] of equal)assert.equal(exact.equivalent(a,b),true,a+" = "+b);
const unequal=[["√2","1.41421356237"],["√2","√3"],["√8","√6"],["1/2","2"],["-√2","√2"]];
for(const [a,b] of unequal)assert.equal(exact.equivalent(a,b),false,a+" ≠ "+b);
assert.equal(exact.compareSets(["√8","-√8"],["-2√2","2√2"]),true);
assert.equal(exact.compareSets(["1"],["1","1"]),false);
assert.equal(exact.compareSets(["0"],[""]),false);
for(const bad of ["", "1/0", "Math.sqrt(2)", "alert(1)", "sqrt(-1)", "1+", "(1+2", "2**3"]){
 assert.throws(()=>exact.parse(bad),undefined,"Moet weigeren: "+bad);
}
console.log("Exacte antwoordcontrole: basistests geslaagd.");
