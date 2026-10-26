"use strict";
const assert=require("node:assert/strict");
const g=require("./grafieken.js");
for(const [a,b,c,level,count] of [[1,0,1,0,0],[1,0,0,0,1],[1,0,-4,0,2],[-1,0,4,0,2],[2,-4,2,0,1]]){
 const r=g.analyze(a,b,c,level);assert.equal(r.count,count);
 for(const p of r.intersections)assert.ok(Math.abs(a*p.x*p.x+b*p.x+c-level)<1e-9);
 const drawing=g.plot(a,b,c,level);assert.match(drawing.svg,/<svg /);assert.equal(drawing.points.length,161);
}
for(let i=0;i<1000;i++){const n=i/1000;const p=g.generate(()=>n);assert.equal(p.answer,g.analyze(p.coefficients.a,p.coefficients.b,p.coefficients.c,p.level).count);}
assert.throws(()=>g.analyze(0,2,3));
assert.throws(()=>g.plot(1,2,3,0,{width:50,height:10}));
console.log("Grafieken: tests geslaagd.");

// Dwing elke categorie af met een deterministische toevalsbron.
for(const a of [1,-1])for(let category=0;category<3;category++){
 const values=[a===1?0.75:0.25,0.5,0.5,(category+0.1)/3,0.5];
 let index=0;const p=g.generate(()=>values[index++]);
 assert.equal(p.answer,category,'Categorie '+category+' bij a='+a);
}

// Antwoordmarkeringen mogen vóór de controle niet zichtbaar zijn.
const hidden=g.plot(1,0,-4,0);
assert.doesNotMatch(hidden.svg,/class="snijpunt"/);
const revealed=g.plot(1,0,-4,0,{reveal:true,showAxis:true});
assert.equal((revealed.svg.match(/class="snijpunt"/g)||[]).length,2);
assert.match(revealed.svg,/class="symmetrieas"/);
assert.throws(()=>g.plot(1,0,-4,0,{width:0}));
