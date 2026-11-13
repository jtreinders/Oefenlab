import test from 'node:test';import assert from 'node:assert/strict';
import {styleRoomState,loadStyleRoom,styleKey} from '../../../site/wiskunde/rekenhuis/style-room-model.mjs';import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';import {exportGame,importGame,KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';import {place,store} from '../../../site/wiskunde/rekenhuis/world.mjs';
for(const style of ['cozy-nature','urban-street'])test(style+': complete betaalde kamer, opslagisolatie en oude-dataherstel',()=>{
 const s=styleRoomState(style),ids=s.inventory.map(i=>i.catalogId);assert.deepEqual(ids.toSorted(),catalog.filter(i=>i.style===style).map(i=>i.id).toSorted());assert(s.inventory.every(i=>i.placement));assert.equal(s.spentCoins,ids.reduce((n,id)=>n+catalog.find(i=>i.id===id).price,0));assert.deepEqual(importGame(exportGame(s)),s);
 const reads=[],storage={getItem:k=>{reads.push(k);return exportGame(s)}};assert.deepEqual(loadStyleRoom(storage,style).state,s);assert.deepEqual(reads,[styleKey(style)]);assert(!reads.includes(KEY));
 for(const storage of [{getItem:()=>'{kapot'},{getItem(){throw Error('blocked')}}]){const loaded=loadStyleRoom(storage,style);assert.equal(loaded.writable,false);assert.equal(loaded.state.inventory.length,ids.length)}
 for(const i of s.inventory)store(s,i.id);const id=s.inventory[0].id;place(s,id,'room-1',0,0);assert.throws(()=>place(s,id,'room-1',8,8));assert.equal(s.inventory[0].placement.x,0);
});
