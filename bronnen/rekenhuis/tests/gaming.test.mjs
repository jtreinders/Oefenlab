import {gamingAssets} from '../../../site/wiskunde/rekenhuis/gaming-assets.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {gamingReviewState,loadGamingExample,GAMING_KEY} from '../../../site/wiskunde/rekenhuis/gaming-review.mjs';
import {newGame,importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {place,store,fits} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {roomShell,presentationRoom} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
import {orderedInstances} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
const old=JSON.parse(readFileSync(new URL('../../../overdracht/rekenhuis-hardcore-gaming-2-0/contracten.json',import.meta.url)));
test('Gaming: bestaande productcontracten en voorbeelden blijven intact',()=>{
 for(const record of old.existing){const p=product(record.id);for(const key of ['price','width','depth','layer','rotations'])assert.deepEqual(p[key],record[key],record.id+' '+key);}
 for(const [style,items]of Object.entries(newGame().design.examples)){assert.equal(items.length,20);assert.ok(items.every(i=>!product(i.catalogId).trial));}
 const s=importGame(readFileSync(new URL('./fixtures/phase5.json',import.meta.url),'utf8'));assert.deepEqual(importGame(exportGame(s)),s);
});
test('Gaming: twaalf reproduceerbare modellen, standaard en andere collecties afgeschermd',()=>{
 execFileSync(process.execPath,['bronnen/rekenhuis/assets/generate-gaming.mjs','--check']);
 const manifest=JSON.parse(readFileSync(new URL('../../../site/wiskunde/rekenhuis/assets/gaming-trial/illustrations.json',import.meta.url)));
 assert.equal(Object.keys(manifest.models).length,12);
 for(const p of catalog)for(const r of p.rotations){const view=resolveVisual(p,r,'gaming-trial');if(p.style!=='hardcore-gaming')assert.deepEqual(view,resolveVisual(p,r));else{if(['gaming-chair','gaming-sofa'].includes(p.id)){assert.equal(view.href,`assets/gaming-hybrid/${p.id}-${r}.webp`);assert.ok(readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+view.href,import.meta.url)).length>1000);assert.equal(resolveVisual(p,r,'gaming-trial',{vector:true}).href,`assets/gaming-trial/${p.id}-${r}.svg`);continue;}if(gamingAssets[p.id]){assert.equal(view.href,gamingAssets[p.id][r].href);assert.ok(readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+view.href,import.meta.url)).length>1000);assert.equal(resolveVisual(p,r,'gaming-trial',{vector:true}).href,`assets/gaming-trial/${p.id}-${r}.svg`);continue;}assert.equal(view.href,`assets/gaming-trial/${p.id}-${r}.svg`);const svg=readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+view.href,import.meta.url),'utf8');assert.doesNotMatch(svg,/<script|<image|NaN|undefined|(?:href|src)="https?:/);}}
 for(const style of ['cozy-nature','urban-street']){const r={id:'r',x:0,y:0,width:6,depth:6,style};assert.equal(roomShell(r,{rooms:[r]},'a','gaming-trial'),roomShell(r,{rooms:[r]},'a'));}
});
test('Gaming: alle artikelen kopen/draaien/opbergen, vloerlaag en export/import',()=>{
 for(const p of catalog.filter(p=>p.style==='hardcore-gaming')){
  const s=newGame();reward(s,simulate());const coins=s.coins,id=buy(s,p.id);assert.equal(s.coins,coins-p.price);
  for(const r of p.rotations){place(s,id,'room-1',0,0,r);assert.deepEqual(importGame(exportGame(s)),s);store(s,id);}
 }
 const s=newGame();reward(s,simulate());const rug=buy(s,'gaming-rug'),bed=buy(s,'gaming-bed');place(s,rug,'room-1',1,1);place(s,bed,'room-1',1,1);assert.equal(orderedInstances(s.inventory)[0].id,rug);
 const rug2=buy(s,'gaming-rug');assert.equal(fits(s,s.inventory.find(i=>i.id===rug2),'room-1',1,1,0),false);
});
test('Gaming: proefkamer en foutopslag raken gewone saves niet',()=>{
 const original={id:'r',width:6,depth:6};const presented=presentationRoom(original,'gaming-trial','hardcore-gaming');assert.equal(presented.wallFinish,'charcoal');assert.equal(original.wallFinish,undefined);
 const s=gamingReviewState();assert.equal(s.inventory.length,12);assert.deepEqual(importGame(exportGame(s)),s);
 const room=s.world.rooms.find(r=>r.id===s.design.house.roomId);assert.deepEqual([room.width,room.depth],[6,8]);
 const read=[];const storage={getItem(k){read.push(k);return null;}};assert.equal(loadGamingExample(storage).writable,true);assert.deepEqual(read,[GAMING_KEY]);
 const bad={getItem:()=>'{broken'};assert.equal(loadGamingExample(bad).writable,false);assert.equal(bad.getItem(),'{broken');
 const blocked={getItem(){throw Error('blocked')}};assert.equal(loadGamingExample(blocked).writable,false);
});
