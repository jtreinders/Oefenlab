import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog,catalogCollections,categories,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {winkelreferenties} from '../../../site/wiskunde/rekenhuis/winkelreferenties.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {newGame,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {fits,footprint,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {fitsOutdoor,placeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';

const site=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);

test('winkelreferenties: unieke artikelen, vier echte assets en vindbare collecties',()=>{
 assert.equal(winkelreferenties.length,6);
 assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
 for(const p of winkelreferenties){
  assert.equal(product(p.id),p);
  assert.ok(catalogCollections[p.style]);
  assert.ok(categories[p.category]);
  assert.ok(p.price>=22&&p.price<=52);
  assert.deepEqual(p.rotations,[0,1,2,3]);
  assert.equal(new Set(p.visual.views).size,4);
  for(const r of p.rotations){
   const viz=resolveVisual(p,r);
   assert.equal(viz,p.visual.exact[r]);
   assert.equal(readFileSync(new URL(viz.href,site)).subarray(8,12).toString(),'WEBP');
   const [w,d]=footprint(p,r),middle=viz.anchor.y+(w+d)*10;
   assert.ok(Number.isFinite(viz.anchor.x)&&Number.isFinite(viz.anchor.y));
   assert.ok(middle>=0&&middle<=viz.size.height+10,[p.id,r,middle,viz.size.height]);
   assert.ok(viz.size.width<=(w+d)*40+2);
  }
 }
});

test('winkelreferenties: kopen, plaatsen, draaien en herladen zonder dubbel betalen',()=>{
 const seed=newGame();
 while(seed.coins<250)reward(seed,simulate({relation:'above'}));
 for(const p of winkelreferenties){
  const game=structuredClone(seed), id=buy(game,p.id,p.id+'-test');
  const item=game.inventory.find(i=>i.id===id);
  assert.equal(game.coins,seed.coins-p.price);
  for(const r of p.rotations){
   if(p.locations.includes('outdoor')){
    assert.equal(fits(game,item,'room-1',2,1,r),false);
    assert.ok(fitsOutdoor(game,item,9,4,r));
    placeOutdoor(game,id,9,4,r);
   }else{
    assert.equal(fitsOutdoor(game,item,9,4,r),false);
    assert.ok(fits(game,item,'room-1',2,1,r));
    place(game,id,'room-1',2,1,r);
   }
   assert.equal(item.placement.rotation,r);
   assert.equal(game.coins,seed.coins-p.price);
   assert.deepEqual(importGame(exportGame(game)),game);
  }
 }
});
