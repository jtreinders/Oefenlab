import {test} from 'node:test';import assert from 'node:assert/strict';
import {vergelijkWater} from '../regionaal-vergelijken.mjs';
import {WATERPROFIELEN} from '../regionale-profielen.mjs';
import {herstelOnderzoek} from '../regionaal-onderzoek.mjs';
test('alle regioparen gebruiken onafhankelijke voorraden en een sluitende 30-daagse balans',()=>{
 for(const a of Object.keys(WATERPROFIELEN))for(const b of Object.keys(WATERPROFIELEN)){
  const r=vergelijkWater(a,{},b,{});for(const x of [r.links,r.rechts]){assert.equal(x.reeks.dagen.length,30);assert.ok(Math.abs(x.reeks.balans.residu)<1e-8);}
  assert.deepEqual(r.links.reeks,vergelijkWater(a,{},a,{}).links.reeks);
 }
});
test('wijzigingen rechts laten links en zijn beginvoorraad intact',()=>{
 const a=herstelOnderzoek('amazone'),b=herstelOnderzoek('sahara'),r=vergelijkWater('amazone',a,'sahara',b),nieuw=vergelijkWater('amazone',a,'sahara',{...b,waarde:50});
 assert.deepEqual(r.links,nieuw.links);assert.deepEqual(r.rechts.reeks.begin,nieuw.rechts.reeks.begin);assert.ok(nieuw.rechts.reeks.totaal.afvoer>r.rechts.reeks.totaal.afvoer);
});
