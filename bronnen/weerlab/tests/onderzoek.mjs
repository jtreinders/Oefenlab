import {test} from 'node:test';import assert from 'node:assert/strict';
import {herstelOnderzoek,berekenOnderzoek,VARIABELEN,variabelenVoor,PROCESSEN,GROEPEN} from '../regionaal-onderzoek.mjs';
import {waterProfiel,WATERPROFIELEN} from '../regionale-profielen.mjs';
test('één variabele verandert, identieke beginvoorraad en onveranderde referentie',()=>{
 for(const id of Object.keys(WATERPROFIELEN))for(const [variabele,v] of Object.entries(variabelenVoor(id))){
  const s=herstelOnderzoek(id,{variabele,waarde:v.max}),p=waterProfiel(id),r=berekenOnderzoek(id,s);
  assert.deepEqual(r.standaard.begin,r.gewijzigd.begin);
  for(const k of Object.keys(r.standaard.dagen[0].parameters))if(k!==variabele)assert.equal(r.standaard.dagen[0].parameters[k],r.gewijzigd.dagen[0].parameters[k]);
  assert.equal(r.gewijzigd.dagen[0].parameters[variabele],v.max/v.factor);
  assert.deepEqual(r.standaard,berekenOnderzoek(id,herstelOnderzoek(id)).standaard);
 }
});
test('herstellen van corrupte of onmogelijke opslag is begrensd en voorspelbaar',()=>{
 for(const raw of [null,{},[],{variabele:'<script>',waarde:'5',dag:-4},{variabele:'neerslag',waarde:Infinity,dag:31},{variabele:'vegetatie',waarde:101}]){
  const s=herstelOnderzoek('amazone',raw);assert.ok(Object.hasOwn(VARIABELEN,s.variabele));assert.ok(Number.isFinite(s.waarde));assert.ok(s.dag>=1&&s.dag<=30);assert.doesNotThrow(()=>berekenOnderzoek('amazone',s));
 }
 const s=herstelOnderzoek('sahara',{variabele:'doorlatendheid',waarde:0,dag:30,pauze:true,lagen:{bodem:false},processen:{regen:false}});
 assert.equal(s.waarde,0);assert.equal(s.dag,30);assert.equal(s.pauze,true);assert.equal(s.lagen.bodem,false);assert.equal(s.processen.regen,false);assert.deepEqual(herstelOnderzoek('sahara',s),s);
});
test('alle procesgroepen en berekende fluxen bestaan; condensatie blijft schematisch',()=>{
 const r=berekenOnderzoek('amazone',herstelOnderzoek('amazone'));
 for(const p of PROCESSEN){assert.ok(Object.hasOwn(GROEPEN,p.groep));if(!p.schematisch)assert.ok(Object.hasOwn(r.gewijzigd.dagen[0].flux,p.id));}
 assert.equal(PROCESSEN.find(p=>p.id==='condensatie').schematisch,true);
});
