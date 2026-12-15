import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog,catalogCollections,categories,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {feestfiguren} from '../../../site/wiskunde/rekenhuis/feestfiguren.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {newGame,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {fits,footprint,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {fitsOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';

const site=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
const bron=JSON.parse(readFileSync(new URL('../winkelreferenties/feestfiguren-kalibratie.json',import.meta.url)));

test('drie feestfiguren met oorspronkelijke prijzen, ankers en twaalf transparante beelden',()=>{
 assert.deepEqual(feestfiguren.map(x=>x.price),[38,42,38]);
 assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
 for(const p of feestfiguren){
  assert.equal(product(p.id),p);
  assert.equal(p.style,'seizoenen');assert.ok(catalogCollections[p.style]);
  assert.equal(p.category,'seizoendecoratie');assert.ok(categories[p.category]);
  assert.deepEqual(p.rotations,[0,1,2,3]);
  assert.equal(new Set(p.visual.views).size,4);
  for(const r of p.rotations){
   const f=bron[p.id.slice(6)][r], v=resolveVisual(p,r);
   assert.deepEqual(footprint(p,r),f.footprint);
   assert.deepEqual(v.anchor,f.anchor);
   assert.deepEqual(v.size,f.size);
   assert.equal(v.href,'assets/feestfiguren/'+f.href.split('/').at(-1));
   assert.equal(readFileSync(new URL(v.href,site)).subarray(8,12).toString(),'WEBP');
  }
 }
});

test('feestfiguren zijn gewone aankopen; draaien en herladen kosten geen munten',()=>{
 const seed=newGame();
 while(seed.coins<180)reward(seed,simulate({relation:'above'}));
 const game=structuredClone(seed);
 for(const [x,p] of feestfiguren.entries()){
  const old=game.coins,id=buy(game,p.id,p.id+'-test'), item=game.inventory.find(v=>v.id===id);
  for(const r of p.rotations){
   assert.equal(fitsOutdoor(game,item,9,4,r),false);
   assert.equal(fits(game,item,'room-1',x+1,2,r),true);
   place(game,id,'room-1',x+1,2,r);
   assert.equal(item.placement.rotation,r);
   assert.equal(game.coins,old-p.price);
   assert.deepEqual(importGame(exportGame(game)),game);
  }
 }
 assert.equal(game.coins,seed.coins-118);
 assert.deepEqual(game.boosters,seed.boosters);
});
