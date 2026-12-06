import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { catalog, product } from '../../../site/wiskunde/rekenhuis/config.mjs';
import { footprint, place } from '../../../site/wiskunde/rekenhuis/world.mjs';
import { buy } from '../../../site/wiskunde/rekenhuis/shop.mjs';
import { exportGame, importGame, newGame } from '../../../site/wiskunde/rekenhuis/storage.mjs';
import { resolveVisual } from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';

const expected={
 'urban-desk':[16,2,1], 'urban-shelf':[14,2,1], 'urban-sofa':[20,2,1],
 'urban-bed':[18,1,2], 'urban-chair':[9,1,1], 'urban-rug':[8,3,2,'floor'],
 'urban-skateboard':[7,1,1], 'urban-sport-poster':[10,2,1,'wall'], 'urban-floor-lamp':[11,1,1],
};
const root=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
test('Urban Standard updates 34 legal views without changing purchases or trial profiles',()=>{
 assert.equal(catalog.filter(x=>x.style==='urban-street'&&x.assetVersion===2).length,9);
 let count=0;
 for(const [id,[price,w,d,layer='furniture']] of Object.entries(expected)){
  const item=product(id);
  assert.deepEqual([item.price,item.width,item.depth,item.layer],[price,w,d,layer]);
  assert.deepEqual(item.rotations,layer==='wall'?[0,3]:[0,1,2,3]);
  const hashes=new Set();
  for(const r of item.rotations){
   assert.deepEqual(footprint(item,r),r%2?[d,w]:[w,d]);
   const v=resolveVisual(item,r);
   assert.equal(v.href,`assets/production-refresh/${id}-${r}.webp`);
   assert.ok(Number.isFinite(v.anchor.x)&&Number.isFinite(v.anchor.y)&&v.size.width>0&&v.size.height>0);
   const img=readFileSync(new URL(v.href,root));assert.equal(img.subarray(8,12).toString(),'WEBP');
   hashes.add(createHash('sha256').update(img).digest('hex'));
   assert.deepEqual(resolveVisual(item,r,'urban-trial'),v);
   assert.equal(resolveVisual(item,r,'urban-trial',{legacy:true}).href,item.visual.views[r]);
   assert.equal(resolveVisual(item,r,'cozy-trial').href,item.visual.views[r]);
   count++;
  }
  assert.equal(hashes.size,item.rotations.length,id);
 }
 assert.equal(count,34);
 assert.equal(product('urban-sport-poster').avoidWindows,true);
});
test('existing Urban purchase, position, rotation and coins survive round trip',()=>{
 const state=newGame(),roomId=state.world.rooms[0].id;
 buy(state,'urban-chair','urban-existing-chair');
 const item=state.inventory.find(x=>x.catalogId==='urban-chair');
 assert.ok(item);
 place(state,item.id,roomId,2,2,3);
 const old=exportGame(state), decoded=importGame(old);
 assert.deepEqual(decoded.inventory.find(x=>x.id===item.id).placement,item.placement);
 assert.equal(decoded.spentCoins,9);
 assert.equal(resolveVisual(product(item.catalogId),item.placement.rotation).href,'assets/production-refresh/urban-chair-3.webp');
 assert.equal(exportGame(decoded),old);
});
