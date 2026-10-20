'use strict';
const assert=require('node:assert/strict');
const M=require('../../../site/natuurkunde/krachten/krachten-optellen.js');
const near=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<=eps,`${a} ≠ ${b}`);
for(const [vectors,F,hoek] of [
 [[{F:30,hoek:0},{F:20,hoek:0}],50,0],
 [[{F:20,hoek:180},{F:30,hoek:180}],50,180],
 [[{F:30,hoek:0},{F:20,hoek:180}],10,0],
 [[{F:30,hoek:90},{F:50,hoek:270}],20,270],
 [[{F:30,hoek:90},{F:40,hoek:0}],50,36.86989764584402],
 [[{F:30,hoek:0},{F:30,hoek:180}],0,0]
]){const r=M.sum(vectors);near(r.F,F);near(r.hoek,hoek);assert.equal(r.zero,F===0);}
let seed=20261020;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let generated=0,wrong=0;const kinds=new Set(),quadrants=new Set(),scales=new Set();
for(const mode of ['lijn','schuin','mix'])for(let i=0;i<1000;i++){
 const t=M.make(i,mode,random),s=t.som,r=s.result;
 generated++;kinds.add(s.kind);scales.add(t.schaal);quadrants.add(Math.floor(r.hoek/90)%4);
 let x=0,y=0;s.vectors.forEach(v=>{x+=v.F*Math.cos(v.hoek*Math.PI/180);y+=v.F*Math.sin(v.hoek*Math.PI/180);near(v.F,v.mm/10*t.schaal);});
 near(r.F,Math.hypot(x,y));near(r.mm/10*t.schaal,r.F);
 for(const q of s.vectors.map(v=>v.tip).concat([r.tip,t.punt])){
   assert.ok(q.x>=408-1e-8&&q.x<=792+1e-8&&q.y>=138-1e-8&&q.y<=522+1e-8,JSON.stringify(q));
 }
 assert.ok(r.zero||r.mm>=8-1e-8&&r.mm<=55+1e-8);
 const p={...t.punt,mm:t.mm,hoek:t.hoek};
 s.lijnen=M.expectedLines(t).map(l=>({a:{...l.a},b:{...l.b}}));
 assert.ok(M.assess(t,p,t.F,r.zero).every(c=>c[1]));
 const badF=t.F+(s.schuin?t.schaal*.2:1);
 assert.ok(!M.assess(t,p,badF,r.zero).every(c=>c[1]));wrong++;
 if(!r.zero){
   for(const bad of [{...p,x:p.x+7},{...p,hoek:p.hoek+180},{...p,hoek:p.hoek+5},{...p,mm:p.mm-2},{...p,mm:p.mm+2}]){
     assert.equal(M.assess(t,bad,t.F,false)[2][1],false);wrong++;
   }
   assert.equal(M.assess(t,p,t.F,true)[2][1],false);wrong++;
 }else{assert.equal(M.assess(t,p,0,false)[2][1],false);wrong++;}
 if(s.schuin){
   const correct=s.lijnen;
   for(const bad of [[],[correct[0],correct[0]],[{a:t.punt,b:r.tip}],correct.map(l=>({a:l.a,b:{x:l.a.x+(l.b.x-l.a.x)*.3,y:l.a.y+(l.b.y-l.a.y)*.3}})),correct.map(l=>({a:{x:l.a.x+20,y:l.a.y+20},b:{x:l.b.x+20,y:l.b.y+20}}))]){
     s.lijnen=bad;assert.equal(M.linesGood(t),false);wrong++;
   }
   // Omgekeerd tekenen van een hulplijn is geldig: een lijn heeft geen zin.
   s.lijnen=correct.map(l=>({a:l.b,b:l.a}));assert.equal(M.linesGood(t),true);
 }
}
assert.equal(kinds.size,8);assert.equal(quadrants.size,4);assert.equal(scales.size,5);
console.log(JSON.stringify({generated,wrongChecks:wrong,kinds:[...kinds],quadrants:[...quadrants],scales:[...scales],result:'geslaagd'}));
