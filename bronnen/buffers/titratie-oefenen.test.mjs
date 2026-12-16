import test from 'node:test';import assert from 'node:assert/strict';
import {maakRonde,beoordeel,leesGetal} from './titratie-oefenen.mjs';
import {titrate,comparison} from './titratie.mjs';
import {STAPPEN,BUFFER} from './titratie-uitleg.mjs';
const zaad=s=>()=>((s=(s*16807)%2147483647)-1)/2147483646;
test('elke ronde: goede antwoorden worden goed gerekend, herkende fouten niet',()=>{
 for(let s=1;s<400;s++)for(const v of maakRonde(zaad(s))){
  if(v.soort==='open')continue;
  if(v.soort==='keuze'){v.opties.forEach((_,i)=>{const r=beoordeel(v,i);assert.equal(r.ok,i===v.goed);assert.ok(r.tekst);});continue;}
  assert.ok(beoordeel(v,v.toon).ok,v.titel+' '+v.toon);assert.ok(beoordeel(v,String(v.antwoord)).ok);
  for(const [w] of v.fouten)if(Math.abs(w-v.antwoord)>v.tol)assert.equal(beoordeel(v,String(w)).ok,false);
 }
});
test('verhouding, pH en halverwege kloppen met het titratiemodel',()=>{
 for(let s=1;s<200;s++){const r=maakRonde(zaad(s)),q=r.find(v=>v.titel==='De verhouding'),g=r.find(v=>v.titel==='Gebruik de grafiek'),b=r.find(v=>v.titel==='Bereken de pH');
  const m=titrate(q.proef.c,q.proef.van);assert.ok(Math.abs(m.ratio-q.antwoord)<.01*q.antwoord);
  assert.ok(Math.abs(titrate(g.proef.c,g.antwoord).pH-4.76)<.02);
  const n=b.vraag.match(/is er ([\d,]+) mmol.*?en ([\d,]+) mmol/).slice(1).map(x=>Number(x.replace(',','.')));assert.ok(Math.abs(4.76+Math.log10(n[1]/n[0])-b.antwoord)<.01);}
});
test('getallen in de uitleg kloppen met het model',()=>{
 const pH=v=>titrate(BUFFER,v).pH.toFixed(2).replace('.',',');
 assert.equal(pH(0),'4,76');assert.ok(STAPPEN[3].f.includes('pH = '+pH(5)));assert.ok(STAPPEN[4].f.includes('pH '+pH(20)));
 assert.ok(STAPPEN[5].f.includes('25 mL: pH '+pH(25))&&STAPPEN[5].f.includes('26 mL: pH '+pH(26)));
 assert.ok(Math.abs(titrate(comparison(BUFFER),25).pH-4.76)<.005);
});
test('getallen lezen',()=>{assert.equal(leesGetal(' 4,94 '),4.94);assert.equal(leesGetal('12,5 mL'),12.5);assert.equal(leesGetal(''),null);assert.equal(leesGetal('abc'),null);});
