import assert from 'node:assert/strict';
import {test} from 'node:test';
import {simuleer} from '../../../bronnen/weerlab/kern/pakketje.mjs';
import {terreinhoogte} from '../../../bronnen/weerlab/kern/landschap.mjs';
import {SCENARIOS, scenario, adapteer} from './modeladapter.mjs';
import {LAGEN, controleerAsset, controleerWeerasset} from './assets.mjs';
for(const keuze of SCENARIOS)test(keuze.id,()=>{
 const origineel=simuleer(keuze.invoer), kopie=structuredClone(origineel), m=scenario(keuze.id);
 assert.deepEqual(m.samenvatting,origineel.samenvatting);
 assert.deepEqual(m.invoer,origineel.invoer);
 adapteer(origineel);assert.deepEqual(origineel,kopie,'adapter muteert kernresultaat niet');
 for(const [i,p] of m.punten.entries()){
   assert.equal(p.T,origineel.punten[i].T);assert.equal(p.regen,origineel.punten[i].regen);
   assert.equal(p.wolk,p.c>0||p.regen>0);
   assert.equal(p.neerslag,p.regen>0?(p.T<=0?'sneeuw':'regen'):null);
   assert.ok(Math.abs(p.z-terreinhoogte(p.x,m.invoer.berghoogte))<1e-7);
 }
 for(const p of m.profiel)assert.equal(p.h,terreinhoogte(p.x,m.invoer.berghoogte));
 if(keuze.id.endsWith('droog'))assert.equal(m.samenvatting.regenTotaal,0);
 else assert.ok(m.samenvatting.regenTotaal>0);
});
test('ontbrekende assets en onjuist bergprofiel worden geweigerd',()=>{
 const m=scenario('laag-droog');
 for(const l of LAGEN)assert.equal(controleerAsset(undefined,l,m),'ontbreekt');
 const relief=LAGEN.find(l=>l.id==='relief');
 const a={src:'test.webp',alt:'Test',width:1600,height:900,atmosfeerIngebakken:false,berghoogte:3000,profielContract:'weerlab-v1'};
 assert.match(controleerAsset(a,relief,m),/wijkt af/);
 assert.equal(controleerAsset({...a,berghoogte:500},relief,m),'beschikbaar');
 assert.match(controleerAsset({...a,atmosfeerIngebakken:true},relief,m),/ingebakken/);
});
test('adapter behoudt condensaat bij efficiëntie nul en aflandige wind',()=>{
 const r=simuleer({efficientie:0,berghoogte:3000,rvLand:95,wind:'aflandig'});
 const m=adapteer(r);
 assert.ok(m.punten.some(p=>p.c>0&&p.wolk));assert.ok(m.punten.every(p=>p.neerslag===null));
 assert.equal(m.punten[0].x,0);assert.equal(r.punten[0].x,50);
});
test('onbekend scenario wordt geweigerd',()=>assert.throws(()=>scenario('verzonnen'),RangeError));
test('weer gebruikt modelankers en geen vaste panorama-overlay',()=>{
 assert.match(controleerAsset({src:'weer.png'},LAGEN.find(l=>l.id==='weer'),scenario('hoog-vochtig')),/modelgeplaatste/);
 assert.equal(controleerWeerasset(null),false);
 assert.equal(controleerWeerasset({src:'assets/wolk.webp',alt:'Wolk',width:120,height:60}),true);
});

