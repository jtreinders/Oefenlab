import {test} from 'node:test';
import assert from 'node:assert/strict';
import {waterDag,waterTraject,VOORRADEN} from '../kern/regionaal-water.mjs';
import {WATERPROFIELEN} from '../regionale-profielen.mjs';
const som=s=>VOORRADEN.reduce((a,k)=>a+s[k],0);
const nabij=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
// Vastgelegde generator, onafhankelijk van Math.random en van modelimplementatie.
function generator(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};}
test('alle acht profielen: 366 wisselende dagen, externe balans en maandvensters',()=>{
 for(const [id,regio] of Object.entries(WATERPROFIELEN))for(const [seizoen,profiel] of Object.entries(regio.seizoenen)){
  const rnd=generator(20261106),dagen=Array.from({length:366},(_,i)=>({...profiel.parameters,
   neerslag:i<90?0:i<120?100:i%17===0?100:rnd()*10,
   temperatuur:i<90?-50:i<120?45:i<180?0:-50+95*rnd(),
   potentieel:15*rnd(),vegetatie:rnd()}));
  for(const begin of [profiel.voorraad,{oppervlak:0,bodem:0,grondwater:0,sneeuw:0},{oppervlak:100,bodem:150,grondwater:100,sneeuw:1000}]){
   const origineel=structuredClone({begin,dagen}),r=waterTraject(begin,dagen);
   nabij(som(begin)+r.totaal.neerslag,som(r.eind)+r.totaal.verdamping+r.totaal.afvoer);
   for(let offset=0;offset<366;offset+=30){const maand=r.dagen.slice(offset,offset+30);nabij(som(maand[0].begin)+maand.reduce((s,d)=>s+d.flux.neerslag,0),som(maand.at(-1).eind)+maand.reduce((s,d)=>s+d.flux.verdamping+d.flux.afvoer,0));}
   for(const [i,d] of r.dagen.entries()){
    assert.deepEqual(d.begin,i?r.dagen[i-1].eind:begin,`${id}/${seizoen}/${i}`);
    const f=d.flux;
    nabij(som(d.begin)+f.neerslag,som(d.eind)+f.verdamping+f.afvoer);
    assert.ok(f.verdamping<=som(d.begin)+f.neerslag+1e-9);
    assert.ok(f.waterverdamping<=d.begin.oppervlak+f.regen+f.smelt+1e-9);
    assert.ok(f.verdamping<=d.begin.oppervlak+d.begin.bodem+f.regen+f.smelt+1e-9);
    assert.ok(f.verdamping<=f.verdampingsvraag+1e-9&&f.verdampingsvraag<=f.potentieel+1e-9);
    assert.ok(f.smelt<=d.begin.sneeuw+f.sneeuwval+1e-9);
    assert.ok(f.transpiratie+f.bodemverdamping<=d.begin.bodem+f.infiltratie+1e-9);
    assert.ok(VOORRADEN.every(k=>Number.isFinite(d.eind[k])&&d.eind[k]>=0));
    assert.ok(d.eind.bodem<=150);
   }
   assert.deepEqual({begin,dagen},origineel);assert.deepEqual(waterTraject(begin,dagen),r);
   // Onafhankelijke herstart per maand moet dezelfde eindstand opleveren.
   let stand=begin;for(let i=0;i<366;i+=30)stand=waterTraject(stand,dagen.slice(i,i+30)).eind;assert.deepEqual(stand,r.eind);
  }
 }
});
test('verdubbelde identieke proeven en regiowissels lekken geen toestand',()=>{
 const p=Object.values(WATERPROFIELEN).flatMap(r=>Object.values(r.seizoenen));
 const nul=p.map(s=>waterDag(s.voorraad,s.parameters));
 for(let ronde=0;ronde<10;ronde++)for(let i=p.length-1;i>=0;i--)assert.deepEqual(waterDag(p[i].voorraad,p[i].parameters),nul[i]);
});

test('ontbrekende dagobjecten maken geen ongekozen warme standaarddag',()=>{
 const voorraad={oppervlak:0,bodem:0,grondwater:0,sneeuw:100};
 for(const dagen of [[undefined],new Array(1),[{temperatuur:-18},undefined],[null]]){
  assert.throws(()=>waterTraject(voorraad,dagen),TypeError);
  assert.deepEqual(voorraad,{oppervlak:0,bodem:0,grondwater:0,sneeuw:100});
 }
 // Een expliciet leeg object mag nog bewust de gedocumenteerde defaults kiezen.
 assert.equal(waterTraject(voorraad,[{}]).dagen[0].parameters.temperatuur,20);
 assert.equal(waterTraject(voorraad,[{temperatuur:-18}]).totaal.smelt,0);
});
