import test from 'node:test';
import assert from 'node:assert/strict';
import {evenwicht,START,KW,KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';
import {verstoring} from './bloed-verstoring.mjs';
import {verzadiging} from './hemoglobine.mjs';
import {STAPPEN,isGoed} from './bloed-oefenen.mjs';
test('onafhankelijke balans, pH en concentraties over hele CO₂-regelaar',()=>{
 const h0=10**-7.4, sid=START.bicarbonaat+KW/h0-h0;
 for(let i=0;i<=60;i++){
  const extra=i*.0005,s=evenwicht(extra),q=verstoring(extra);
  assert.ok(Math.abs(s.co2+s.b-START.totaal-extra)<1e-14);
  assert.ok(Math.abs(s.b+s.oh-s.h-sid)<1e-13);
  assert.ok(Math.abs(s.h*s.oh/KW-1)<1e-12);
  assert.ok(Math.abs(-Math.log10(s.h)-s.pH)<1e-12);
  const independentPH=6.1+Math.log10(s.b/s.co2);
  assert.ok(Math.abs(independentPH-s.pH)<1e-12);
  assert.ok(Math.abs(s.h*s.b/s.co2/KZ_SCHIJNBAAR-1)<1e-12);
  assert.ok(Math.abs(q.directQ-(h0*START.bicarbonaat/(START.opgelostCO2+extra)))<1e-18);
  assert.ok(Math.abs(q.eindQ/KZ_SCHIJNBAAR-1)<1e-12);
  if(i) assert.ok(q.directQ<KZ_SCHIJNBAAR);
 }
});
test('Hb P50, verzadiging en Bohr-effect onafhankelijk van bicarbonaat-Kz',()=>{
 for(const ph of [6.8,7.1,7.4,7.6]){
  const p50=verzadiging(40,ph).p50;
  assert.ok(Math.abs(verzadiging(p50,ph).fractie-.5)<1e-14);
  for(const po of [5,20,40,80,100]) assert.ok(verzadiging(po,ph).fractie>verzadiging(po-5,ph).fractie);
 }
 assert.ok(verzadiging(40,7.1).fractie<verzadiging(40,7.4).fractie);
});
test('alle oefenkeuzes: uitsluitend bedoeld antwoord correct',()=>{
 STAPPEN.forEach((s,i)=>s.opties.forEach((_,j)=>assert.equal(isGoed(i,j),j===s.goed)));
 for(const i of [-1,5,NaN,.5])assert.equal(isGoed(i,0),false);
});
