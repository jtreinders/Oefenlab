"use strict";
const assert=require("node:assert/strict");
const lab=require("./generator.js");
const rng=()=>0.42;
for(const kind of lab.METHODS){
 const p=lab.create(kind,rng);
 assert.equal(p.kind,kind);
 const {a,b,c}=p.coefficients;
 assert.notEqual(a,0);
 for(const x of p.solution.roots)assert.ok(Math.abs(a*x*x+b*x+c)<1e-7);
 assert.equal(lab.evaluate(p,kind,p.solution.roots).correct,true);
 assert.equal(lab.evaluate(p,kind,[999]).correct,false);
 assert.equal(lab.evaluate(p,kind,p.solution.roots.slice().reverse()).correct,true);
}
assert.deepEqual(lab.solve(1,0,1).roots,[]);
assert.deepEqual(lab.solve(1,2,1).roots,[-1]);
assert.deepEqual(lab.solve(1,-3,2).roots,[1,2]);
const mixed=lab.generateMixed(20,rng);
assert.equal(mixed.length,20);
assert.deepEqual(mixed.slice(0,4).map(x=>x.kind),lab.METHODS);
const p=lab.create("worteltrekken",rng);
assert.equal(lab.evaluate(p,"abc-formule",p.solution.roots).correct,true);
assert.equal(lab.evaluate(p,"abc-formule",p.solution.roots).efficient,false);
console.log("Methodekeuze: basistests geslaagd.");
