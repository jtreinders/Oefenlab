import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LOCATIES,projecteer,GROEPEN} from '../klimaatlocaties.mjs';
import {klimaatBij,neerslagBij} from '../klimaatdata.mjs';
import {WERELDDATA as DATA} from '../beeld/werelddata.mjs';
import {VRAGEN,NIVEAUS} from '../didactiek/wereld.mjs';
test('vijf geografische locaties, één voorbeeld per hoofdgroep, echt bronraster',()=>{
 assert.deepEqual(LOCATIES.map(p=>p.groep),['A','B','C','D','E']);
 const vakken=[[-75,-50,-10,5],[0,30,18,30],[20,29,35,42],[-120,-90,50,65],[-60,-25,65,82]];
 for(const [i,p] of LOCATIES.entries()){
  const [w,o,z,n]=vakken[i];assert.ok(p.coord[0]>w&&p.coord[0]<o&&p.coord[1]>z&&p.coord[1]<n);
  const {x,y}=projecteer(p.coord);
  const opLand=DATA.land.some(d=>{
   let binnen=false;
   for(const r of d.split('M').slice(1)){
    const punten=r.replace('Z','').split('L').map(p=>p.split(',').map(Number));
    for(let i=0,j=punten.length-1;i<punten.length;j=i++){
     const [a,b]=punten[i],[c,e]=punten[j];
     if((b>y)!==(e>y)&&x<(c-a)*(y-b)/(e-b)+a)binnen=!binnen;
    }
   }return binnen;
  });
  assert.ok(opLand,`${p.id} ligt op land in Natural Earth`);
  assert.equal(klimaatBij(p.coord),p.type);assert.equal(p.type[0],p.groep);
  assert.equal(p.model.status,'niet-geimplementeerd');assert.ok(p.model.nodig.length>=3);
  assert.equal(p.landschap.status,'nog-te-valideren');
 }
});
test('neerslagraster juist georiënteerd, realistische contrasten en eindige waarden',()=>{
 assert.equal(DATA.regen.length,72);assert.equal(DATA.regen[0].length,144);
 for(const row of DATA.regen)for(const v of row)assert.ok(Number.isFinite(v)&&v>=0&&v<15000);
 const p=Object.fromEntries(LOCATIES.map(p=>[p.id,neerslagBij(p.coord)]));
 assert.ok(p.amazone>1800&&p.amazone<4000);assert.ok(p.sahara<100);
 assert.ok(p.griekenland>250&&p.griekenland<1100);assert.ok(p.canada>100&&p.canada<800);
 assert.ok(p.groenland<500);assert.ok(p.amazone>p.sahara*10);
 // Onafhankelijke klimaatreferenties bewaken lengte-/breedte-omkering.
 assert.equal(klimaatBij([30,0])[0],'A');assert.equal(klimaatBij([10,25])[0],'B');assert.equal(klimaatBij([0,-85]),'EF');
});
test('projectie en volledige classificatie behouden, geen decoratieve zonebanden',()=>{
 assert.deepEqual(projecteer([0,0]),{x:720,y:360});assert.deepEqual(projecteer([-180,90]),{x:0,y:0});
 assert.equal(DATA.koppenRLE.filter((_,i)=>i%2===0).reduce((s,n)=>s+n,0),720*360);
 assert.equal(DATA.typen.length,31);assert.equal(GROEPEN.length,5);
 assert.ok(DATA.land.length>100);assert.ok(DATA.land.every(d=>d.startsWith('M')&&d.endsWith('Z')));
 for(const hash of Object.values(DATA.bronHashes))assert.match(hash,/^[a-f0-9]{64}$/);
});
test('alle drie niveaus hebben inhoudelijke vragen en geldig feedbackcontract',()=>{
 for(const niveau of Object.keys(NIVEAUS))assert.ok(VRAGEN.filter(v=>v.niveau===niveau).length>=2);
 for(const v of VRAGEN){assert.ok(v.goed>=0&&v.goed<v.opties.length);assert.ok(v.hint&&v.uitleg);}
});
test('nieuwe assets en modules zijn exact uit bron gebouwd',()=>{
 for(const p of ['beeld/assets/wereld-klimaat.png','beeld/assets/wereld-neerslag.png'])assert.deepEqual(readFileSync(new URL('../'+p,import.meta.url)),readFileSync(new URL('../../../site/aardrijkskunde/weerlab/'+p,import.meta.url)));
});
