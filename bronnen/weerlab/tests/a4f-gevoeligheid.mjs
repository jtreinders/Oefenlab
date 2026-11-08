// Reproduceerbare A4f-proeven; geen kalibratie en geen wijziging van de kern.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {WATERPROFIELEN} from '../regionale-profielen.mjs';
import {PARAMETERS, GRENZEN, VOORRADEN, waterTraject, waterDag} from '../kern/regionaal-water.mjs';
import {simuleerJaar, DAGEN} from '../kern/sneeuw.mjs';

const root=new URL('../../../',import.meta.url);
const out=new URL('overdracht/weerlab/fase-a4f/',root);
const nasa=JSON.parse(readFileSync(new URL('overdracht/weerlab/fase-a4e/bronnen/nasa-samenvatting.json',root)));
const som=s=>VOORRADEN.reduce((a,k)=>a+s[k],0),tol=1e-8;
const hash=p=>createHash('sha256').update(readFileSync(new URL(p,root))).digest('hex');
const rijen=[];
let stappen=0,maxResidu=0;
function proef(regio,seizoen,naam,begin,parameters,traject=null){
 const invoer=traject??Array.from({length:30},()=>parameters);
 const origineel=JSON.stringify({begin,invoer});
 const r=waterTraject(begin,invoer);
 assert.equal(JSON.stringify({begin,invoer}),origineel,'invoer onveranderd');
 assert.deepEqual(r,waterTraject(begin,invoer),'deterministisch');
 let vorige=begin;
 for(const d of r.dagen){
  stappen++;
  assert.deepEqual(d.begin,vorige,'voorraad wordt doorgegeven');
  const f=d.flux,delta=som(d.eind)-som(d.begin);
  const residu=d.parameters.neerslag-f.verdamping-f.afstroming-f.grondwaterstroming-delta;
  maxResidu=Math.max(maxResidu,Math.abs(residu));
  assert.ok(Math.abs(residu)<tol,'extern berekende dagbalans');
  for(const s of Object.values(d.eind))assert.ok(Number.isFinite(s)&&s>=0,'niet-negatieve eindvoorraad');
  assert.ok(d.eind.bodem<=d.parameters.capaciteit+tol);
  assert.ok(f.verdamping<=f.verdampingsvraag+tol);
  assert.ok(f.verdamping<=som(d.begin)+d.parameters.neerslag+tol);
  assert.ok(f.smelt<=d.begin.sneeuw+f.sneeuwval+tol);
  vorige=d.eind;
 }
 const delta=som(r.eind)-som(begin),residu=r.totaal.neerslag-r.totaal.verdamping-r.totaal.afvoer-delta;
 assert.ok(Math.abs(residu)<tol,'extern berekende reeksbalans');
 maxResidu=Math.max(maxResidu,Math.abs(residu));
 const rij={regio,seizoen,proef:naam,dagen:invoer.length,parameters,begin,eind:r.eind,
  totaal:r.totaal,deltaVoorraad:delta,residu};
 // Een traject is expliciet opgeslagen, zodat geen verborgen warme dagen bestaan.
 if(traject)rij.traject=traject;
 rijen.push(rij);return rij;
}
for(const [regio,{seizoenen}] of Object.entries(WATERPROFIELEN)){
 for(const [seizoen,p] of Object.entries(seizoenen)){
  const parameters={...PARAMETERS,...p.parameters};
  proef(regio,seizoen,'referentie',p.voorraad,parameters);
  // Afzonderlijke variabelen: +/-25%, plus beide kernlimieten.
  // Capaciteit wordt apart getest met geldige beginbodem, dus geen verborgen clamp.
  for(const [k,[lo,hi]] of Object.entries(GRENZEN)){
   if(k==='capaciteit')continue;
   for(const v of [...new Set([lo,Math.max(lo,parameters[k]*.75),Math.min(hi,parameters[k]*1.25),hi])]){
    if(v===parameters[k])continue;
    proef(regio,seizoen,`${k}=${v}`,p.voorraad,{...parameters,[k]:v});
   }
  }
  for(const c of [75,150,300]){
   const begin={...p.voorraad,bodem:Math.min(p.voorraad.bodem,c)};
   proef(regio,seizoen,`capaciteit=${c};beginbodem=${begin.bodem}`,begin,{...parameters,capaciteit:c});
  }
  for(const v of [0,75,150])proef(regio,seizoen,`beginbodem=${v}`,{...p.voorraad,bodem:v},parameters);
  for(const v of [0,100,300])proef(regio,seizoen,`beginsneeuw=${v}`,{...p.voorraad,sneeuw:v},parameters);
  // Volledige 2x2x2x2 combinatie: P, vraag, doorlatendheid en beginbodem.
  for(const neerslag of [0,20])for(const potentieel of [0,10])for(const doorlatendheid of [0,100])for(const bodem of [0,150]){
   proef(regio,seizoen,`combinatie:P${neerslag};ET${potentieel};K${doorlatendheid};S${bodem}`,
    {...p.voorraad,bodem},{...parameters,neerslag,potentieel,doorlatendheid});
  }
  // Beide fasegrenzen en de smeltgrens, inclusief kleine stap links/rechts.
  for(const temperatuur of [-2.001,-2,-1.999,-.001,0,.001,3.999,4,4.001]){
   proef(regio,seizoen,`fase:T=${temperatuur}`,{...p.voorraad,sneeuw:100},{...parameters,temperatuur});
  }
  if(regio==='canada'||regio==='groenland'){
   for(const dooidag of [1,15,30]){
    const dagen=Array.from({length:30},(_,i)=>({...parameters,temperatuur:i+1>=dooidag?5:-10}));
    proef(regio,seizoen,`dooi:vanaf=${dooidag}`,p.voorraad,parameters,dagen);
   }
  }
 }
}

// Vergelijk uitsluitend de maandklimatologie uit A4e; geen dagweer namaken.
const klimaat=[];
for(const [regio,{seizoenen}] of Object.entries(WATERPROFIELEN)){
 const bron=nasa.results.find(r=>r.id===regio);
 for(const [seizoen,p] of Object.entries(seizoenen)){
  const maanden=seizoen==='zomer'?[5,6,7]:seizoen==='winter'?[11,0,1]:Array.from({length:12},(_,i)=>i);
  const band=k=>{const a=maanden.map(i=>bron.monthly_means[k][i]);return [Math.min(...a),Math.max(...a)];};
  klimaat.push({regio,seizoen,coord:bron.coord,periode:nasa.period,maanden:maanden.map(m=>m+1),
   soort:'bereik van maandnormalen; geen onzekerheidsinterval',temperatuurBand:band('T2M'),neerslagBand:band('PRECTOTCORR'),
   modelTemperatuur:p.parameters.temperatuur,modelNeerslag:p.parameters.neerslag});
 }
}
// De bestaande maandkern heeft wel een instelbare graaddagfactor; de dagkern niet.
const sneeuwMaand=[];
for(const regio of ['canada','groenland']){
 const bron=nasa.results.find(r=>r.id===regio);
 const t=bron.monthly_means.T2M,p=bron.monthly_means.PRECTOTCORR.map((v,i)=>v*DAGEN[i]);
 for(const ddf of [0,2,3,6])for(const verschil of [0,2,5]){
  const r=simuleerJaar(t,p,{ddf,verschil});
  for(const m of r.maanden){assert.ok(m.voorraad>=0);assert.ok(Math.abs(m.neerslag-m.water-(m.voorraad-m.beginvoorraad))<tol);}
  assert.ok(Math.abs(r.balans.residu)<tol);
  sneeuwMaand.push({regio,ddf,verschil,begin:r.maanden[0].beginvoorraad,eind:r.maanden.at(-1).voorraad,
   balans:r.balans,samenvatting:r.samenvatting,maanden:r.maanden});
 }
}

test('A4f: regionale matrix sluit extern op dag/reeks, bewaart aanbod, voorraad en invoer',()=>{
 assert.equal(klimaat.length,8);assert.ok(stappen>15000);assert.ok(maxResidu<tol);
});
test('A4f: verdampingsvraag kan watertekort niet opheffen',()=>{
 const droog={oppervlak:0,bodem:0,grondwater:0,sneeuw:0};
 assert.equal(waterDag(droog,{potentieel:15}).flux.verdamping,0);
 const nat={...droog,bodem:100};
 assert.ok(waterDag(nat,{potentieel:8}).flux.verdamping>waterDag(nat,{potentieel:2}).flux.verdamping);
});
test('A4f: temperatuur verandert zonder sneeuw de opgelegde ET niet',()=>{
 const begin={oppervlak:0,bodem:100,grondwater:0,sneeuw:0};
 assert.equal(waterDag(begin,{temperatuur:10}).flux.verdamping,waterDag(begin,{temperatuur:30}).flux.verdamping);
});
test('A4f: fasegrenzen continu; smelt begrensd en voorraad na dooi behouden',()=>{
 const begin={oppervlak:0,bodem:0,grondwater:0,sneeuw:100};
 for(const t of [-2,0,4]){
  const a=waterDag(begin,{temperatuur:t-1e-6,neerslag:1}),b=waterDag(begin,{temperatuur:t+1e-6,neerslag:1});
  assert.ok(Math.abs(a.eind.sneeuw-b.eind.sneeuw)<1e-4);
 }
 const r=waterTraject(begin,Array.from({length:30},()=>({temperatuur:5,potentieel:0})));
 assert.equal(r.eind.sneeuw,0);assert.equal(r.totaal.smelt,100);
});

const resultaat={schema:1,periode:'30 expliciete modeldagen; maandproeven apart',eenheden:{flux:'mm per proef',voorraad:'mm waterequivalent',temperatuur:'°C'},
 herkomst:Object.fromEntries(['bronnen/weerlab/kern/regionaal-water.mjs','bronnen/weerlab/kern/sneeuw.mjs','bronnen/weerlab/regionale-profielen.mjs','overdracht/weerlab/fase-a4e/bronnen/nasa-samenvatting.json'].map(p=>[p,hash(p)])),
 samenvatting:{proeven:rijen.length,dagstappen:stappen,maxExternResidu:maxResidu,tolerantie:tol,maandproeven:sneeuwMaand.length},klimaat,proeven:rijen,sneeuwMaand};
// Eén regel per proef houdt de ruwe tabel compact en afzonderlijk diffbaar.
const tekst='{\n'+Object.entries(resultaat).map(([k,v])=>JSON.stringify(k)+':'+(Array.isArray(v)?'[\n'+v.map(x=>JSON.stringify(x)).join(',\n')+'\n]':JSON.stringify(v))).join(',\n')+'\n}\n';
if(process.argv.includes('--write')){mkdirSync(out,{recursive:true});writeFileSync(new URL('resultaten.json',out),tekst);}
if(process.argv.includes('--check'))assert.equal(readFileSync(new URL('resultaten.json',out),'utf8'),tekst,'ruwe resultaten actueel');
console.log(JSON.stringify(resultaat.samenvatting));
