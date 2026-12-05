import assert from 'node:assert/strict';
import {readFileSync as file} from 'node:fs';
import {themeList,themeFor,createRoom,product,fits,furnish,currentViews,getOffer,footprint} from './club-model.mjs';
assert.deepEqual(themeList,['groningen','heerenveen','ajax','feyenoord']);
const order=['floor-finish','wall-finish','window','wall-art'];
const perms=ids=>ids.length===0?[[]]:ids.flatMap((id,i)=>perms(ids.filter((_,j)=>i!==j)).map(p=>[id,...p]));
const rows=perms(order);
const av=[[300,100],[540,220],[300,340],[60,220]];
for(const k of themeList){
 const theme=themeFor(k);const arch=theme.arch;assert.deepEqual(arch.floor,av);assert.equal(arch.window.length,4);
 assert(getOffer(k).every(a=>a.rotatable===false));
 for(const row of rows){
  const s=createRoom(k);const pos=JSON.stringify(s.inventory);
  for(const id of row){assert(furnish(s,id).ok);const cash=s.shop.balance;assert(!furnish(s,id).ok);assert.equal(s.shop.balance,cash);}
  assert.equal(s.shop.balance,22);assert.equal(s.shop.fixedSlots.size,3);assert.equal(s.inventory.length,9);
  assert.equal(JSON.stringify(s.inventory.filter(i=>i.id!=='wall-art')),pos);
 }
 const s=createRoom(k);assert(furnish(s,'wall-art').ok);
 for(const i of s.inventory){
  const q=i.placement;assert(fits(s,i,q.x,q.y,q.rotation));
  for(const r of product(i.id).rotations){
   const x=currentViews(k)[i.id][r];assert.equal(x.rotation,r);
   const asset=file(new URL('./'+x.href,import.meta.url));assert.equal(asset.subarray(8,12).toString(),'WEBP');
   const [w,d]=footprint(product(i.id),r);
   for(const [x0,y0] of x.contacts??[])assert(x0>0&&x0<w&&y0>0&&y0<d);
  }
  if(i.id==='wall-art'){assert(!fits(s,i,0,2,3));assert(!fits(s,i,0,2,0));}
 }
 console.log(theme.name+': negen objecten, vier hoeken, 24 koopvolgordes en vaste wand getest.');
}
