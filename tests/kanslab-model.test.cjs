// Kanslab: tests voor de kansmodellen, zonder browser of externe dependencies.
// Gebruik: node tests/kanslab-model.test.cjs
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../site/wiskunde/kanslab/index.html'),'utf8');
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'Kanslab inline-script ontbreekt');
const model=script.slice(0,script.indexOf('function controls()'));
assert.ok(model.includes('function simulate('),'Modelcode ontbreekt');
const ctx=vm.createContext({Math,document:{querySelector(){return null},querySelectorAll(){return []}},console});
vm.runInContext(model,ctx);
const theory=(exp,s)=>Array.from(vm.runInContext('theory('+JSON.stringify(exp)+','+JSON.stringify(s)+')',ctx));
const sim=(exp,s)=>vm.runInContext('simulate('+JSON.stringify(exp)+','+JSON.stringify(s)+')',ctx);
const approx=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps,`${a} verschilt van ${b}`);
let checks=0;
for(const p of [0,10,50,90,100]){
 const a=theory('coin',{p});approx(a.reduce((x,y)=>x+y,0),1);approx(a[1],p/100);checks++;
 for(const rows of [5,8,12]){const g=theory('galton',{p,rows});assert.equal(g.length,rows+1);approx(g.reduce((x,y)=>x+y,0),1);if(p===0)assert.equal(g[0],1);if(p===100)assert.equal(g[rows],1);checks++}
}
for(const k of [1,2,3]){const d=theory('dice',{k});assert.equal(d.length,5*k+1);approx(d.reduce((x,y)=>x+y,0),1);if(k===2){approx(d[0],1/36);approx(d[5],6/36);approx(d[10],1/36)}checks++}
for(const [exp,s] of [['coin',{p:50,n:10000}],['dice',{k:3,n:10000}],['galton',{p:40,rows:12,n:10000}],['coin',{p:0,n:100}],['coin',{p:100,n:100}]]){
 const d=sim(exp,s);assert.equal(d.counts.reduce((a,b)=>a+b,0),s.n);assert.ok(d.counts.every(x=>Number.isInteger(x)&&x>=0));if(exp==='coin')assert.equal(d.trace.length,s.n);checks++;
}
console.log('Kanslab: '+checks+' modelcontroles geslaagd.');
