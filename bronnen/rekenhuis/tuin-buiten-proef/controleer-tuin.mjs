import assert from 'node:assert/strict';
import {readFileSync as file} from 'node:fs';
import {createGarden,views,parcel,project,product,footprint,fitsOutdoor,placeOutdoor,drawOrder} from './tuin-model.mjs';
assert.deepEqual(parcel,[{x:300,y:100},{x:780,y:340},{x:300,y:580},{x:-180,y:340}]);
for(const [x,y] of [[0,0],[12,0],[12,12],[0,12],[4,7]])assert.deepEqual(project(x,y),{x:300+x*40-y*40,y:100+x*20+y*20});
const state=createGarden();assert.equal(state.inventory.length,16);
assert.equal(drawOrder(state)[0].id,'garden-path');
for(const i of state.inventory){
 const {x,y,rotation}=i.placement;assert(fitsOutdoor(state,i,x,y,rotation),i.id);
 assert(!fitsOutdoor(state,i,-1,0,0)&&!fitsOutdoor(state,i,12,0,0)&&!fitsOutdoor(state,i,0,0,4),i.id);
 for(const r of product(i.id).rotations){
  const v=views[i.id][r]; assert.equal(v.rotation,r);
  const bytes=file(new URL('./'+v.href,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  assert(v.size.width>1&&v.size.height>1&&Number.isFinite(v.anchor.x)&&Number.isFinite(v.anchor.y));
  const [w,d]=footprint(product(i.id),r);
  for(const [x,y] of v.contacts??[])assert(x>0&&x<w&&y>0&&y<d);
 }
}
const table=state.inventory.find(i=>i.id==='garden-table');
assert(!fitsOutdoor(state,table,0,0,0)); assert.throws(()=>placeOutdoor(state,table.id,0,0,0));
const p={...table.placement};assert.deepEqual(table.placement,p);
for(let r=1;r<5;r++)placeOutdoor(state,table.id,5,7,r%4);
placeOutdoor(state,table.id,6,9,0);
assert.deepEqual(table.placement,{roomId:'outdoors',x:6,y:9,rotation:0});
assert.equal(file(new URL('./assets/terrein.webp',import.meta.url)).subarray(8,12).toString(),'WEBP');
console.log('16 objecten, 64 sprites, vier hoekankers, vloerdiepte, botsing en kavelgrens gecontroleerd.');
