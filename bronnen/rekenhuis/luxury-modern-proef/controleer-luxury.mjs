import assert from 'node:assert/strict';
import {readFileSync as file} from 'node:fs';
import {createRoom,views,project,product,footprint,fits,place,furnish,ownsFinish,offer} from './luxury-model.mjs';
import {newFinishShop,buyFinish} from './afwerkingswinkel.mjs';
import {box} from './architectuur.mjs';
import {raamvlak} from './raamvlak.mjs';
assert.deepEqual([[0,0],[6,0],[6,6],[0,6]].map(p=>project(...p)),[{x:300,y:100},{x:540,y:220},{x:300,y:340},{x:60,y:220}]);
assert(box.x<60&&box.y<100&&box.y+box.height>340);assert.equal(raamvlak.length,4);
const room=createRoom();assert.equal(room.inventory.length,8);assert.equal(room.shop.balance,70);assert.equal(room.shop.fixedSlots.size,0);
assert(!ownsFinish(room.shop,'window'));assert(!room.inventory.some(i=>i.id==='wall-art'));
assert(furnish(room,'window').ok);assert.equal(room.shop.balance,38);assert(ownsFinish(room.shop,'window'));assert.equal(room.shop.fixedSlots.get('west-stadsraam'),'window');
assert(!furnish(room,'window').ok);assert.equal(room.shop.balance,38);assert.equal(room.inventory.length,8);
assert(furnish(room,'wall-art').ok);assert.equal(room.shop.balance,20);assert(!furnish(room,'wall-art').ok);
assert(newFinishShop(offer,10));const low=newFinishShop(offer,10);assert(!buyFinish(low,'window').ok);assert.equal(low.balance,10);
const dup=newFinishShop([offer[0],{...offer[0],id:'second'}],100);assert(buyFinish(dup,'window').ok);assert(!buyFinish(dup,'second').ok);
assert.equal(room.inventory.length,9);assert.equal(createRoom().shop.balance,70);
const wall=room.inventory.find(i=>i.id==='wall-art');assert(!fits(room,wall,0,2,0));assert(!fits(room,wall,0,0,3));place(room,wall,2,0,0);
assert.equal(offer[0].rotatable,false);assert.equal(offer[1].rotatable,false);
for(const i of room.inventory){
 const {x,y,rotation}=i.placement;assert(fits(room,i,x,y,rotation),i.id);
 for(const r of product(i.id).rotations){
  const v=views[i.id][r];assert.equal(v.rotation,r);
  const bytes=file(new URL('./'+v.href,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  const [w,d]=footprint(product(i.id),r);
  for(const [x,y] of v.contacts??[])assert(x>0&&x<w&&y>0&&y<d);
 }
}
console.log('Negen ontwerpen, vier hoeken, proefmunten, vaste raam- en decoratieplekken getest.');
