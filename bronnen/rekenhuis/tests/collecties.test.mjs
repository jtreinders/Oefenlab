import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog,catalogCollections,collectieAfwerking,voorbeeldCollecties,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {newGame,validateGame,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {place,fits,occupied} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
import {mergeRewardHistory} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
function setup(){const s=newGame();s.design.mode='own';while(s.coins<120)reward(s,simulate({correct:10,relation:'above'}));return s;}
test('22 stijlbeelden, bewaarde collectie-groepen, unieke ID’s en geldige SVG-fragmenten',()=>{
 assert.equal(Object.values(voorbeeldCollecties).filter(g=>g.preview).length,22);
 for(const [id,g] of Object.entries(voorbeeldCollecties))assert.equal(catalogCollections[id],g.title,id);
 assert.equal(new Set(catalog.map(i=>i.id)).size,catalog.length);
 const root=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url),cache=new Map();
 for(const p of catalog.filter(i=>i.assetVersion===7)){
  assert.ok(catalogCollections[p.style]);
  for(const r of p.rotations){
   const v=p.visual.exact?.[r]??{href:p.visual.views[r]},[file,id]=v.href.split('#');
   if(!cache.has(file))cache.set(file,readFileSync(new URL(file,root),'utf8'));
   assert.ok(id&&cache.get(file).includes('<view id="'+id+'"'),v.href);
  }
  if(p.layer==='wall')assert.ok(p.rotations.every(x=>x===0||x===3));
 }
});
test('ieder stijlproefobject kan worden gekocht, opgeslagen en volgens zijn draaistanden worden geplaatst',()=>{
 for(const item of catalog.filter(i=>i.assetVersion===7&&i.visual.exact)){
  const s=setup();const i=buy(s,item.id),instance=s.inventory.at(-1),room='room-1';
  for(const r of item.rotations){
   const coords=Array.from({length:36},(_,n)=>[n%6,Math.floor(n/6)]).find(([x,y])=>fits(s,instance,room,x,y,r));
   assert.ok(coords,item.id+' moet in ten minste één plek passen');
   place(s,i,room,...coords,r);
   assert.equal(importGame(exportGame(s)).inventory[0].placement.rotation,r,item.id);
  }
 }
});
test('vloer, wand en vast raam zijn aparte aankopen; niet dubbel betalen, plaatsen of gratis installeren',()=>{
 for(const [id,f] of Object.entries(collectieAfwerking)){
  const s=setup(),room=s.world.rooms[0],slot=f.slot+'Finish';
  const base=exportGame(s);room[slot]=id;assert.throws(()=>validateGame(s),/Afwerking/);
  const a=importGame(base),before=a.coins;const ticket=buy(a,id);assert.equal(a.coins,before-f.price);
  assert.throws(()=>buy(a,id),/al van jou/);assert.equal(a.coins,before-f.price);
  assert.throws(()=>place(a,ticket,'room-1',0,0));a.world.rooms[0][slot]=id;
  const text=roomShell(a.world.rooms[0],a.world);
  assert.ok(text.includes(id),id);
  assert.equal(importGame(exportGame(a)).world.rooms[0][slot],id);
  const recovered=mergeRewardHistory(importGame(base),a);
  assert.ok(recovered.inventory.some(i=>i.catalogId===id));
 }
});
test('L-bureau reserveert drie vakken; de open hoek blijft werkelijk vrij',()=>{
 const s=setup();const id='hardcore-gaming--hoekbureau',p=product(id),corner=buy(s,id),other=buy(s,'plant');const instance=s.inventory.find(i=>i.id===other);
 for(const r of p.rotations){
  instance.placement=null;place(s,corner,'room-1',2,2,r);
  const cells=occupied(p,r,2,2);assert.equal(cells.length,3);
  assert.equal([[2,2],[2,3],[3,2],[3,3]].filter(([x,y])=>fits(s,instance,'room-1',x,y,0)).length,1);
 }
 validateGame(s);
});
