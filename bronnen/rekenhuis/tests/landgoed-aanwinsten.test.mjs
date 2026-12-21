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
import {bridgePond,fitsOutdoor,placeOutdoor,rotateOutdoor,storeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {orderedDrawables} from '../../../site/wiskunde/rekenhuis/estate-renderer.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';

const site=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
const prices=new Map(JSON.parse(readFileSync(new URL('../balans/landgoed-prijsvoorstel.json',import.meta.url))).voorgesteldeNieuwePrijzen.map(p=>[p.id,p.voorstel]));
const aliases={'estate-garage':'garage','estate-car-blue':'auto-blauw'};
const key=id=>'voorstel:'+(aliases[id]??id.replace(/^(landgoed-|estate-car-)/,''));
const typeAt=(file)=>readFileSync(new URL(file,site)).subarray(8,12).toString();

test('landgoed: nieuwe producten volgen prijsvoorstel en bestaande koopcatalogus houdt unieke ID’s',()=>{
 assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
 assert.equal(landgoedAanwinsten.length,39);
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
 while(seed.coins<650)reward(seed,simulate({relation:'above'}));
 for(const item of landgoedAanwinsten)for(const r of item.rotations){
  const viz=resolveVisual(item,r);
  assert.equal(viz,item.visual.exact[r]);
  assert.equal(typeAt(viz.href),'WEBP');
  assert.ok(viz.size.width>0&&viz.size.height>0&&Number.isFinite(viz.anchor.x)&&Number.isFinite(viz.anchor.y));
  const game=structuredClone(seed),id=buy(game,item.id,'test-id');
  assert.equal(game.coins,seed.coins-item.price);
  if(item.spansPond){
   const pond=buy(game,'garden-pond','test-vijver');
   placeOutdoor(game,pond,10,9);
   placeOutdoor(game,id,...(r%2?[10,8]:[9,9]),r);
  }
  else if(item.locations.includes('outdoor'))placeOutdoor(game,id,9,4,r);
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

test('lange boogbrug: vier draairichtingen, vrije steunpunten, één brug per vijver en opslagherstel',()=>{
 const variant=product('landgoed-lange-boogbrug');
 assert.deepEqual([variant.width,variant.depth,variant.spansPond],[5,2,true]);
 const seed=newGame();
 const add=(game,id,catalogId)=>{
  const instance={id,catalogId,placement:null};
  game.inventory.push(instance);
  return instance;
 };
 const pond=add(seed,'vijver','garden-pond');
 placeOutdoor(seed,pond.id,10,9);
 const short=add(seed,'korte-brug','landgoed-tuinbrug');
 assert.equal(fitsOutdoor(seed,short,9,9),false);
 placeOutdoor(seed,short.id,14,9);
 const before=exportGame(seed);
  for(const rotation of [0,1,2,3]){
   const game=importGame(before);
   const vertical=rotation%2===1;
   const [x,y]=vertical?[10,8]:[9,9];
   const bridge=add(game,'houten-brug',variant.id);
   const duplicate=add(game,'tweede-brug',variant.id);
   assert.equal(fitsOutdoor(game,bridge,15,15,rotation),false);
   assert.equal(fitsOutdoor(game,bridge,x+1,y+1,rotation),false);
   const feet=vertical?[[x,y],[x+1,y],[x,y+4],[x+1,y+4]]:[[x,y],[x,y+1],[x+4,y],[x+4,y+1]];
   const obstacle=add(game,'struik','garden-shrub');
   for(const [footX,footY] of feet){
    placeOutdoor(game,obstacle.id,footX,footY);
    assert.equal(fitsOutdoor(game,bridge,x,y,rotation),false);
   }
   storeOutdoor(game,obstacle.id);
   const otherPond=add(game,'andere-vijver','garden-pond');
   placeOutdoor(game,otherPond.id,...(vertical?[10,6]:[7,9]));
   assert.equal(fitsOutdoor(game,bridge,x,y,rotation),false);
   storeOutdoor(game,otherPond.id);
   const path=add(game,'pad','garden-path');
   placeOutdoor(game,path.id,x,y);
   placeOutdoor(game,bridge.id,x,y,rotation);
   assert.equal(bridgePond(game.inventory,bridge)?.id,pond.id);
   assert.equal(fitsOutdoor(game,duplicate,x,y,rotation),false);
   const nextX=vertical?9:10,nextY=vertical?9:8,nextRotation=(rotation+1)%4;
   assert.equal(fitsOutdoor(game,duplicate,nextX,nextY,nextRotation),false);
   assert.throws(()=>placeOutdoor(game,pond.id,12,13));
   assert.throws(()=>storeOutdoor(game,pond.id),/brug eerst/);
   assert.throws(()=>placeOutdoor(game,bridge.id,x,y,nextRotation));
   placeOutdoor(game,obstacle.id,nextX,nextY);
   const beforeRotation={...bridge.placement};
   assert.throws(()=>rotateOutdoor(game,bridge.id,nextRotation));
   assert.deepEqual(bridge.placement,beforeRotation);
   storeOutdoor(game,obstacle.id);
   rotateOutdoor(game,bridge.id,nextRotation);
   assert.deepEqual(bridge.placement,{...beforeRotation,x:nextX,y:nextY,rotation:nextRotation});
   rotateOutdoor(game,bridge.id,(rotation+2)%4);
   assert.deepEqual(importGame(exportGame(game)),game);
   const crossing={x,y,width:vertical?2:5,depth:vertical?5:2};
   const drawables=[
    {id:bridge.id,rect:crossing,above:bridgePond(game.inventory,bridge).id},
    {id:pond.id,rect:{x:10,y:9,width:3,depth:3}},
   ];
   assert.deepEqual(orderedDrawables(drawables).map(i=>i.id),[pond.id,bridge.id]);
   if(!vertical){
    drawables.push({id:'rand',rect:{x:x-3,y:y+2,width:4,depth:1}});
    const order=orderedDrawables(drawables).map(i=>i.id);
    assert.ok(order.indexOf(pond.id)<order.indexOf(bridge.id));
   }
   storeOutdoor(game,bridge.id);
   storeOutdoor(game,pond.id);
   assert.deepEqual(importGame(exportGame(game)),game);
   assert.equal(game.coins,seed.coins);
   assert.deepEqual(game.inventory.find(i=>i.id===short.id),short);
  }
 assert.equal(exportGame(importGame(before)),before);
});
