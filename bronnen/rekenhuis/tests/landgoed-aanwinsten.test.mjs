import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog,catalogCollections,categories,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {landgoedAanwinsten} from '../../../site/wiskunde/rekenhuis/landgoed-aanwinsten.mjs';
import {newGame,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {placeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';

const site=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
const prices=new Map(JSON.parse(readFileSync(new URL('../balans/landgoed-prijsvoorstel.json',import.meta.url))).voorgesteldeNieuwePrijzen.map(p=>[p.id,p.voorstel]));
const aliases={'estate-garage':'garage','estate-car-blue':'auto-blauw'};
const key=id=>'voorstel:'+(aliases[id]??id.replace(/^(landgoed-|estate-car-)/,''));
const typeAt=(file)=>readFileSync(new URL(file,site)).subarray(8,12).toString();

test('landgoed: nieuwe producten volgen prijsvoorstel en bestaande koopcatalogus houdt unieke ID’s',()=>{
 assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
 assert.equal(landgoedAanwinsten.length,38);
 for(const p of landgoedAanwinsten){
  assert.equal(product(p.id),p);
  assert.equal(p.price,prices.get(key(p.id)),p.id);
  assert.ok(catalogCollections[p.style]);
  assert.ok(categories[p.category]);
  assert.equal(p.locations.length,1);
 }
});

test('landgoed: koop, plaats en herstel elke nieuwe koopwaar met exact bijbehorend beeld',()=>{
 const seed=newGame();
 while(seed.coins<400)reward(seed,simulate({relation:'above'}));
 for(const item of landgoedAanwinsten)for(const r of item.rotations){
  const viz=resolveVisual(item,r);
  assert.equal(viz,item.visual.exact[r]);
  assert.equal(typeAt(viz.href),'WEBP');
  assert.ok(viz.size.width>0&&viz.size.height>0&&Number.isFinite(viz.anchor.x)&&Number.isFinite(viz.anchor.y));
  const game=structuredClone(seed),id=buy(game,item.id,'test-id');
  assert.equal(game.coins,seed.coins-item.price);
  if(item.locations.includes('outdoor'))placeOutdoor(game,id,9,4,r);
  else if(item.layer==='wall'){
   assert.deepEqual(item.rotations,[0,3]);
   if(r===3){
    assert.equal(fits(game,game.inventory.at(-1),'room-1',0,1,r),false);
    place(game,id,'room-1',0,4,r);
   }else{
    assert.equal(fits(game,game.inventory.at(-1),'room-1',0,1,r),false);
    place(game,id,'room-1',2,0,r);
   }
  }else place(game,id,'room-1',2,1,r);
  assert.deepEqual(importGame(exportGame(game)),game);
 }
});
