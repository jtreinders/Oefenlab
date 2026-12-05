import assert from 'node:assert/strict';
import {readFileSync as file} from 'node:fs';
import {createRoom,views,project,product,footprint,fits,place,drawOrder} from './tropical-model.mjs';
import {box} from './architectuur.mjs';
const room=createRoom();assert.equal(room.inventory.length,9);
assert.deepEqual([[0,0],[6,0],[6,6],[0,6]].map(p=>project(...p)),[{x:300,y:100},{x:540,y:220},{x:300,y:340},{x:60,y:220}]);
assert(box.x<60&&box.y<100&&box.y+box.height>340);
assert.deepEqual(drawOrder(room).slice(0,2).map(i=>i.id),['wall-art','rug']);
for(const i of room.inventory){
 const {x,y,rotation}=i.placement;assert(fits(room,i,x,y,rotation),i.id);
 assert(!fits(room,i,-1,0,0)&&!fits(room,i,6,0,0)&&!fits(room,i,0,0,4),i.id);
 for(const r of product(i.id).rotations){
  const v=views[i.id][r];assert.equal(v.rotation,r);
  const bytes=file(new URL('./'+v.href,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  assert(v.size.width>1&&v.size.height>1&&Number.isFinite(v.anchor.x)&&Number.isFinite(v.anchor.y));
  const [w,d]=footprint(product(i.id),r);
  for(const [x,y] of v.contacts??[])assert(x>0&&x<w&&y>0&&y<d);
 }
}
const wall=room.inventory.find(i=>i.id==='wall-art');assert(!fits(room,wall,0,2,3));place(room,wall,0,0,3);place(room,wall,3,0,0);
const desk=room.inventory.find(i=>i.id==='desk');assert(!fits(room,desk,0,0,0));place(room,desk,2,4,0);for(const r of [1,2,3,0])place(room,desk,2,4,r);
console.log('Negen Tropical-objecten, 34 toegestane standen, vier hoeken, botsing en raam getest.');
