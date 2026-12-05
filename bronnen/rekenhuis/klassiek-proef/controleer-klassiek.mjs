import assert from 'node:assert/strict';
import {readFileSync as file} from 'node:fs';
import {createRoom,views,project,product,footprint,fits,place,furnish,ownsFinish,offer} from './klassiek-model.mjs';
import {newFinishShop,buyFinish} from './afwerkingswinkel.mjs';
import {box} from './architectuur.mjs';
import {raamvlak} from './raamvlak.mjs';
import {afwerkingsvlakken as surface} from './afwerkingsvlakken.mjs';
const world=[[300,100],[540,220],[300,340],[60,220]];
assert.deepEqual([[0,0],[6,0],[6,6],[0,6]].map(p=>{const {x,y}=project(...p);return [x,y];}),world);
assert.deepEqual(surface.floor,world);assert.equal(surface.left.length,4);assert.equal(surface.right.length,4);
assert(box.x<60&&box.y<100&&box.y+box.height>340);assert.equal(raamvlak.length,4);
const perms=ids=>ids.length===0?[[]]:ids.flatMap((id,i)=>perms(ids.filter((_,j)=>i!==j)).map(p=>[id,...p]));
const rows=perms(offer.map(a=>a.id));assert.equal(rows.length,24);
for(const row of rows){
 const room=createRoom();const original=JSON.stringify(room.inventory);
 assert.equal(room.shop.balance,120);
 for(const id of row){
  assert(furnish(room,id).ok); assert(ownsFinish(room.shop,id));const paid=room.shop.balance;
  assert(!furnish(room,id).ok);assert.equal(room.shop.balance,paid);
 }
 assert.equal(room.shop.balance,22);assert.equal(room.shop.fixedSlots.size,3);assert.equal(room.inventory.length,9);
 assert.equal(JSON.stringify(room.inventory.filter(i=>i.id!=='wall-art')),original,'Afwerking mag meubels niet verplaatsen');
}
const low=newFinishShop(offer,10);assert(!buyFinish(low,'floor-finish').ok);assert.equal(low.balance,10);
const dup=newFinishShop([offer[0],{...offer[0],id:'second'}],100);assert(buyFinish(dup,'floor-finish').ok);assert(!buyFinish(dup,'second').ok);
const room=createRoom();assert(furnish(room,'wall-art').ok);
const wall=room.inventory.find(i=>i.id==='wall-art');assert(!fits(room,wall,0,2,0));assert(!fits(room,wall,0,0,3));place(room,wall,4,0,0);
for(const opt of offer)assert.equal(opt.rotatable,false);
for(const i of room.inventory){
 const {x,y,rotation}=i.placement;assert(fits(room,i,x,y,rotation),i.id);
 for(const r of product(i.id).rotations){
  const v=views[i.id][r];assert.equal(v.rotation,r);
  const bytes=file(new URL('./'+v.href,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  const [w,d]=footprint(product(i.id),r);
  for(const [x,y] of v.contacts??[])assert(x>0&&x<w&&y>0&&y<d);
 }
}
console.log('Negen ontwerpen, vier vaste vloerhoeken en 24 aankoopvolgordes; saldi, vaste plekken en meubelposities gecontroleerd.');
