import {test} from 'node:test';import assert from 'node:assert/strict';
import {herstelOnderzoek,berekenOnderzoek,VARIABELEN,variabelenVoor,PROCESSEN,GROEPEN} from '../regionaal-onderzoek.mjs';
import {waterProfiel,WATERPROFIELEN} from '../regionale-profielen.mjs';
test('één variabele verandert, identieke beginvoorraad en onveranderde referentie',()=>{
 for(const id of Object.keys(WATERPROFIELEN))for(const [variabele,v] of Object.entries(variabelenVoor(id))){
  const s=herstelOnderzoek(id,{variabele,waarde:v.max}),p=waterProfiel(id),r=berekenOnderzoek(id,s);
  if(variabele==='beginbodem'){assert.equal(r.gewijzigd.begin.bodem,v.max);for(const k of ['oppervlak','grondwater','sneeuw'])assert.equal(r.standaard.begin[k],r.gewijzigd.begin[k]);}else assert.deepEqual(r.standaard.begin,r.gewijzigd.begin);
  for(const k of Object.keys(r.standaard.dagen[0].parameters))if(k!==variabele)assert.equal(r.standaard.dagen[0].parameters[k],r.gewijzigd.dagen[0].parameters[k]);
  if(variabele!=='beginbodem')assert.equal(r.gewijzigd.dagen[0].parameters[variabele],v.max/v.factor);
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

test('dag, pauze en filters hergebruiken een onveranderlijke dagreeks; begrensde cache',()=>{
 const s=herstelOnderzoek('amazone'),a=berekenOnderzoek('amazone',s);
 assert.equal(a,berekenOnderzoek('amazone',{...s,dag:30,pauze:true,lagen:{bodem:false}}));
 assert.throws(()=>{a.gewijzigd.eind.bodem=0;});
 for(let waarde=20;waarde<40;waarde++)berekenOnderzoek('amazone',{...s,waarde});
 assert.notEqual(a,berekenOnderzoek('amazone',s));
});

test('referentiereeks wordt gedeeld over variabelen; standaardkeuze rekent geen dubbele reeks',()=>{
 const a=berekenOnderzoek('amazone',herstelOnderzoek('amazone'));
 const b=berekenOnderzoek('amazone',herstelOnderzoek('amazone',{variabele:'vegetatie',waarde:20}));
 assert.equal(a.standaard,a.gewijzigd);assert.equal(a.standaard,b.standaard);
});
// Pijlen: elke regio wijst naar het eigen landschap, met een soort per proces en een dikte die meeloopt met het water.
{const {PROCESSEN,EIGEN_ROUTES,SOORTEN,soortVan,pijlDikte}=await import('../regionaal-onderzoek.mjs');const {strict:eis}=await import('node:assert');
 for(const p of PROCESSEN)eis.ok(SOORTEN[soortVan(p.id)],p.id);
 for(const [id,r] of Object.entries(EIGEN_ROUTES))for(const [k,pad] of Object.entries(r)){eis.ok(PROCESSEN.some(p=>p.id===k),id+' '+k);const n=pad.match(/-?[\d.]+/g).map(Number);n.forEach((v,i)=>eis.ok(v>=0&&v<=(i%2?900:1600),id+' '+k));}
 eis.ok(pijlDikte(0)<pijlDikte(3)&&pijlDikte(3)<pijlDikte(12)&&pijlDikte(500)===pijlDikte(100));
 console.log('Regiopijlen: routes, soorten en dikte kloppen');}
