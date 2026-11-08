import test from 'node:test';
import assert from 'node:assert/strict';
import {RETRO_KEY,retroTrialState,loadRetroTrial} from '../../../site/wiskunde/rekenhuis/retro-review.mjs';
import {KEY,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {place,store,footprint} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {updateGame} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
const locks={request:async(_name,_options,fn)=>fn()};
test('proef laadt en schrijft uitsluitend eigen sleutel; echte economie en herladen',async()=>{
 const original='gewone leerlinggegevens',values=new Map([[KEY,original]]),reads=[],writes=[];
 const storage={getItem:k=>{reads.push(k);return values.get(k)??null;},setItem:(k,v)=>{writes.push(k);values.set(k,v);}};
 const loaded=loadRetroTrial(storage);assert(loaded.writable);assert.deepEqual(reads,[RETRO_KEY]);
 assert.equal(loaded.state.inventory.length,3);assert.equal(loaded.state.coins,loaded.state.startCoins+loaded.state.earnedCoins-loaded.state.spentCoins);
 const tx=await updateGame(storage,s=>{place(s,'retro-example:desk','room-1',3,0,1);return {};},{initial:loaded.state,key:RETRO_KEY,locks});
 assert.deepEqual(writes,[RETRO_KEY]);assert.equal(values.get(KEY),original);
 assert.deepEqual(loadRetroTrial(storage).state.inventory,tx.state.inventory);
});
test('vier logische rotaties, botsingen, randen en opbergen gebruiken echte spelregels',()=>{
 const s=retroTrialState();
 for(const i of s.inventory){
  const p=product(i.catalogId);store(s,i.id);
  for(let r=0;r<4;r++){place(s,i.id,'room-1',0,0,r);assert.deepEqual(footprint(p,r),r%2?[p.depth,p.width]:[p.width,p.depth]);assert.equal(importGame(exportGame(s)).inventory.find(n=>n.id===i.id).placement.rotation,r);}
  assert.throws(()=>place(s,i.id,'room-1',6,6,0));store(s,i.id);
 }
 place(s,s.inventory[0].id,'room-1',0,0,0);
 assert.throws(()=>place(s,s.inventory[1].id,'room-1',0,0,0));
});
test('profiel wijzigt alleen beelden; reguliere resolver en kamers blijven gelijk',()=>{
 const s=retroTrialState(),room=s.world.rooms[0],before=exportGame(s);
 for(const i of s.inventory)for(let r=0;r<4;r++){
  const item=product(i.catalogId),standard=resolveVisual(item,r),trial=resolveVisual(item,r,'retro-trial');
  assert.equal(standard.href,item.visual.views[r]);assert.match(trial.href,/assets\/retro-trial\/.+\.webp$/);
  assert(trial.anchor.x>0&&trial.anchor.y>0&&trial.anchor.y<trial.size.height);
 }
 assert.match(roomShell(room,s.world,'test','retro-trial'),/walnut.webp/);
 assert.doesNotMatch(roomShell(room,s.world),/retro-trial/);assert.equal(exportGame(s),before);
});
test('beschadigde of geblokkeerde opslag blijft intact en levert een valide vensterproef',()=>{
 for(const storage of [{getItem:()=>'{kapot',setItem(){assert.fail('mag niet schrijven');}},{getItem(){throw Error('geblokkeerd');},setItem(){assert.fail('mag niet schrijven');}}]){
  const loaded=loadRetroTrial(storage);assert.equal(loaded.writable,false);assert.equal(importGame(exportGame(loaded.state)).inventory.length,3);
 }
});
