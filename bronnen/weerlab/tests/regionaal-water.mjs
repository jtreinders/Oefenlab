import {test} from 'node:test';
import assert from 'node:assert/strict';
import {waterDag,waterReeks,VOORRADEN,valideerParameters} from '../kern/regionaal-water.mjs';
import {WATERPROFIELEN,waterProfiel} from '../regionale-profielen.mjs';
// De bestaande snelle ingang neemt ook de regionale A4f-regressies mee.
import './a4f-gevoeligheid.mjs';
const leeg={oppervlak:0,bodem:0,grondwater:0,sneeuw:0};
const nabij=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
test('dag- en reeksbalans voor regio’s en grenscombinaties; voorraden nooit negatief',()=>{
 for(const p of Object.values(WATERPROFIELEN))for(const s of Object.values(p.seizoenen)){
  const r=waterReeks(s.voorraad,s.parameters);nabij(r.balans.residu,0);
  for(const d of r.dagen){nabij(d.balans.residu,0);assert.ok(VOORRADEN.every(k=>d.eind[k]>=0));}
 }
 for(const neerslag of [0,100])for(const potentieel of [0,15])for(const doorlatendheid of [0,100])for(const temperatuur of [-50,0,45])for(const vegetatie of [0,1]){
  const r=waterReeks({oppervlak:10,bodem:150,grondwater:20,sneeuw:100},{neerslag,potentieel,doorlatendheid,temperatuur,vegetatie},60);
  nabij(r.balans.residu,0);for(const d of r.dagen){nabij(d.balans.residu,0);assert.ok(d.eind.bodem<=150);for(const k of VOORRADEN)assert.ok(d.eind[k]>=0);}
 }
});
test('zonder beschikbaar water geen actuele verdamping, ongeacht potentiële vraag',()=>{
 const r=waterDag(leeg,{potentieel:15});nabij(r.flux.verdamping,0);assert.deepEqual(r.eind,leeg);
 const s=waterReeks(waterProfiel('sahara').voorraad,waterProfiel('sahara').parameters);assert.ok(s.totaal.verdamping<=2);assert.equal(s.totaal.neerslag,0);
});
test('infiltratie, afstroming en grondwater zijn interne transfers of expliciete uitvoer',()=>{
 const a=waterDag(leeg,{neerslag:50,potentieel:0,doorlatendheid:0});nabij(a.flux.infiltratie,0);nabij(a.flux.afstroming,40);nabij(a.eind.oppervlak,10);
 const b=waterDag(leeg,{neerslag:50,potentieel:0,doorlatendheid:100});nabij(b.flux.infiltratie,50);nabij(b.flux.afstroming,0);nabij(b.eind.bodem,50);
 const c=waterDag({...leeg,bodem:150,grondwater:10},{neerslag:50,potentieel:0});nabij(c.flux.infiltratie,0);assert.ok(c.flux.percolatie>0&&c.flux.grondwaterstroming>0);
});
test('sneeuw en dooi bewaren water; opwarming kan alleen aanwezige sneeuw smelten',()=>{
 const koud=waterDag(leeg,{neerslag:10,temperatuur:-10});nabij(koud.eind.sneeuw,10);nabij(koud.flux.regen,0);
 const dooi=waterDag(koud.eind,{temperatuur:10,potentieel:0});nabij(dooi.flux.smelt,10);nabij(dooi.balans.residu,0);
 assert.equal(waterDag(leeg,{temperatuur:45}).flux.smelt,0);
});
test('bedekking verandert plantvraag en ET; vochtstress begrenst elk verlies',()=>{
 const voorraad={...leeg,bodem:90};
 const a=waterDag(voorraad,{vegetatie:0,wateraandeel:0}),b=waterDag(voorraad,{vegetatie:1,wateraandeel:0});
 nabij(a.flux.transpiratie,0);nabij(b.flux.bodemverdamping,0);
 nabij(a.flux.verdamping,1.4);nabij(b.flux.verdamping,4);
 const droog=waterDag({...leeg,bodem:6},{vegetatie:1,wateraandeel:0});
 nabij(droog.flux.verdamping,.4);assert.ok(droog.flux.verdamping<=droog.begin.bodem);
 for(const vegetatie of [0,.1,.9,1])for(const bodem of [0,.01,2,60,150]){
  const r=waterDag({...leeg,bodem},{vegetatie,potentieel:15});
  assert.ok(r.flux.verdamping<=r.flux.verdampingsvraag+1e-10);
  assert.ok(r.flux.verdampingsvraag<=r.flux.potentieel+1e-10);nabij(r.balans.residu,0);
 }
});
test('minder bos in Amazone verandert waterverdeling zonder neerslagfeedback',()=>{
 const p=waterProfiel('amazone'),a=waterReeks(p.voorraad,p.parameters),b=waterReeks(p.voorraad,{...p.parameters,vegetatie:0});
 assert.ok(b.totaal.transpiratie<a.totaal.transpiratie);
 assert.ok(b.totaal.verdamping<a.totaal.verdamping);assert.ok(b.eind.bodem>a.eind.bodem);
 assert.ok(b.totaal.afvoer>a.totaal.afvoer);nabij(a.totaal.neerslag,b.totaal.neerslag);
});
test('deterministisch, invoer blijft behouden, 1 mm is één liter per m²',()=>{
 const p=waterProfiel('amazone'),before=JSON.stringify(p),a=waterReeks(p.voorraad,p.parameters);assert.deepEqual(a,waterReeks(p.voorraad,p.parameters));assert.equal(JSON.stringify(p),before);
 nabij(waterDag(leeg,{neerslag:1,potentieel:0,doorlatendheid:0,afvoerfractie:0}).eind.oppervlak,1);
});
test('ongeldige invoer wordt expliciet geweigerd',()=>{
 for(const value of [NaN,Infinity,-1,101,'5',null])assert.throws(()=>waterDag(leeg,{neerslag:value}));
 for(const value of [NaN,Infinity,-1,'5',null])assert.throws(()=>waterDag({...leeg,bodem:value}));
 for(const p of [null,[],{regen:5},{vegetatie:2},{capaciteit:0},{grondfractie:-.1}])assert.throws(()=>valideerParameters(p));
 assert.throws(()=>waterDag({...leeg,bodem:151}));assert.throws(()=>waterDag({...leeg,ijs:4}));assert.throws(()=>waterDag({}));
 for(const d of [0,367,1.5,'30',NaN])assert.throws(()=>waterReeks(leeg,{},d));
 assert.throws(()=>waterProfiel('atlantis'));
});
test('seizoensprofielen: mediterrane zomerdroogte, Canadese opslag en koude ijskap',()=>{
 const reeks=(id,seizoen)=>{const p=waterProfiel(id,seizoen);return waterReeks(p.voorraad,p.parameters);};
 assert.ok(reeks('griekenland','winter').eind.bodem>reeks('griekenland','zomer').eind.bodem);
 const winter=reeks('canada','winter');assert.ok(winter.eind.sneeuw>winter.begin.sneeuw);nabij(winter.totaal.smelt,0);
 const p=waterProfiel('canada','winter'),dooi=waterReeks(p.voorraad,{...p.parameters,temperatuur:5});assert.ok(dooi.totaal.smelt>0);assert.ok(dooi.eind.sneeuw<winter.eind.sneeuw);nabij(dooi.balans.residu,0);
 for(const seizoen of ['zomer','winter']){const g=reeks('groenland',seizoen);for(const d of g.dagen){nabij(d.eind.bodem,0);nabij(d.eind.grondwater,0);nabij(d.flux.infiltratie,0);nabij(d.flux.transpiratie,0);nabij(d.flux.smelt,0);}}
});
