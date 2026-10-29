import {test} from 'node:test';
import assert from 'node:assert/strict';
import {landPunt,contourY,PROJECTIE,rivierRoute,modelPunt} from '../beeld/relief.mjs';
import {GEMATIGD,zoneMengsel,vegetatieKeuze} from '../beeld/klimaatprofielen.mjs';
import {simuleer} from '../kern/pakketje.mjs';
test('Alle 31 instelbare hoogtes: top en ondergrond blijven op hun eigen schaal',()=>{
 for(let h=0;h<=3000;h+=100){
  const top=landPunt(PROJECTIE.topX,contourY(PROJECTIE.topX),h);
  assert.ok(Math.abs(top.z-h)<1e-7);
  assert.equal(landPunt(950,760,h).y,760,'dieptevlak beweegt niet mee met hoogte');
  for(let x=400;x<1600;x+=25)for(let t=0;t<=1;t+=.1){
   const y=contourY(x)+(760-contourY(x))*t,p=landPunt(x,y,h);
   assert.ok(Number.isFinite(p.y)&&p.z>=0&&p.z<=h+1e-7);
  }
 }
});
test('Rivier blijft aangesloten en stroomt bij alle hoogtes naar lagere delen',()=>{
 for(let h=0;h<=3000;h+=100){
  const route=rivierRoute(h);let vorig=Infinity;
  for(const p of route){assert.ok(p.z<=vorig+1e-8);vorig=p.z;assert.ok(Number.isFinite(p.beeld.x)&&Number.isFinite(p.beeld.y));}
  assert.equal(route.at(-1).z,0);
  assert.deepEqual(route.at(-1).beeld,{x:480,y:812});
  if(h>0)assert.ok(route[0].z>route.at(-1).z);
 }
});
test('Ecotonen zijn gemengd, continu en per profiel configureerbaar',()=>{
 let vorig=null;
 for(let z=0;z<=3000;z+=10){
  const mix=zoneMengsel(z);assert.ok(Math.abs(mix.reduce((a,m)=>a+m.gewicht,0)-1)<1e-12);
  assert.ok(mix.filter(m=>m.gewicht>.05).length>=2,'geen harde zoneband');
  if(vorig)assert.ok(mix.every((m,i)=>Math.abs(m.gewicht-vorig[i].gewicht)<.025));
  vorig=mix;
 }
 const eigen={zones:[{id:'voorbeeld',midden:0,breedte:100,dichtheid:.1,soorten:[4]}]};
 assert.equal(vegetatieKeuze(500,.3,.4,eigen).zone,'voorbeeld');
 assert.ok(vegetatieKeuze(500,1,.4).dichtheid<vegetatieKeuze(500,0,.4).dichtheid);
 assert.notEqual(zoneMengsel(0).sort((a,b)=>b.gewicht-a.gewicht)[0].zone.id,zoneMengsel(3000).sort((a,b)=>b.gewicht-a.gewicht)[0].zone.id);
 assert.ok(Object.isFrozen(GEMATIGD.zones));
});
test('Perspectiefprojectie behoudt modelwaarden en is in beide richtingen geldig',()=>{
 for(const wind of ['aanlandig','aflandig']){
  const r=simuleer({wind,berghoogte:3000,rv:95,rvLand:95}),kopie=structuredClone(r);
  for(const p of r.punten){const q=modelPunt(p);assert.ok(q.x>=0&&q.x<=1600);assert.ok(Number.isFinite(q.y));}
  assert.deepEqual(r,kopie);
  const top=modelPunt({x:26,z:3000});assert.ok(Math.abs(top.y-contourY(PROJECTIE.topX))<1e-7);
 }
});
