import {test} from 'node:test';import assert from 'node:assert/strict';
import {waterTraject,waterReeks} from '../kern/regionaal-water.mjs';
import {berekenDooi} from '../seizoensproef.mjs';
const leeg={oppervlak:0,bodem:0,grondwater:0,sneeuw:0};
test('winter-dooi draagt alle voorraden over zonder reset, sluit per dag en als reeks',()=>{
 for(const id of ['canada','groenland'])for(const dag of [1,16,30]){
  const r=berekenDooi(id,dag),b=r.gewijzigd;
  assert.deepEqual(b.begin,r.standaard.begin);assert.equal(b.totaal.neerslag,r.standaard.totaal.neerslag);
  assert.ok(Math.abs(b.balans.residu)<1e-8);
  for(const [i,d] of b.dagen.entries()){
   assert.ok(Math.abs(d.balans.residu)<1e-8);for(const n of Object.values(d.eind))assert.ok(n>=0);
   if(i)assert.deepEqual(d.begin,b.dagen[i-1].eind);
   if(i+1<dag){assert.equal(d.flux.smelt,0);assert.equal(d.flux.regen,0);}
   else assert.ok(d.parameters.temperatuur>0);
  }
  assert.ok(b.dagen[dag-1].flux.smelt>0);
  assert.ok(b.dagen[dag-1].flux.afvoer>r.standaard.dagen[dag-1].flux.afvoer);
  if(id==='groenland'){assert.equal(b.eind.bodem,0);assert.equal(b.eind.grondwater,0);}
 }
});
test('variabele daginvoer: vriespunt, droge/natte puls, uitputting en reproduceerbaarheid',()=>{
 const dagen=[{neerslag:100,temperatuur:-50},{temperatuur:0},{temperatuur:45,neerslag:100},{temperatuur:45,potentieel:15},{temperatuur:45,potentieel:15}];
 const r=waterTraject(leeg,dagen);assert.deepEqual(r,waterTraject(leeg,dagen));
 assert.equal(r.dagen[0].flux.smelt,0);assert.equal(r.dagen[1].flux.smelt,0);assert.equal(r.dagen.at(-1).flux.smelt,0);
 assert.ok(Math.abs(r.balans.residu)<1e-8);
 assert.deepEqual(waterReeks(leeg,{neerslag:5},2),waterTraject(leeg,[{neerslag:5},{neerslag:5}]));
 for(const value of [[],null,[{} ,null],Array(367).fill({})])assert.throws(()=>waterTraject(leeg,value));
 for(const value of [0,31,1.5,NaN])assert.throws(()=>berekenDooi('canada',value));assert.throws(()=>berekenDooi('amazone'));
});
