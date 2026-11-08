import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newAtelier,mount,storeAtelier,placeAtelier,rotateAtelier,exportAtelier,importAtelier,deskId,validateAtelier} from '../../../site/wiskunde/rekenhuis/gaming-atelier-model.mjs';
const monitor='gaming-2:gaming-monitors',headset='gaming-2:gaming-headset';
test('Gaming-atelier: relationele proef behoudt eigendom, rotatie, opslag en export',()=>{
 const a=newAtelier(),before=a.game.inventory.map(i=>[i.id,i.catalogId]),coins=a.game.coins;
 mount(a,monitor);mount(a,headset);mount(a,monitor);assert.equal(a.mounts.length,2);
 for(let r=0;r<4;r++){rotateAtelier(a,monitor);rotateAtelier(a,deskId);assert.deepEqual(importAtelier(exportAtelier(a)),a);}
 assert.equal(a.mounts.find(m=>m.childId===monitor).rotation,0);
 placeAtelier(a,deskId,3,1,0);assert.equal(a.mounts.length,2);
 assert.throws(()=>placeAtelier(a,monitor,3,1));assert.equal(a.mounts.length,2);
 storeAtelier(a,deskId);assert.equal(a.mounts.length,0);
 for(const id of [monitor,headset,deskId])assert.equal(a.game.inventory.find(i=>i.id===id).placement,null);
 placeAtelier(a,deskId,3,0);mount(a,monitor);storeAtelier(a,monitor);assert.equal(a.mounts.length,0);
 placeAtelier(a,monitor,3,1);assert.ok(a.game.inventory.find(i=>i.id===monitor).placement);
 assert.deepEqual(a.game.inventory.map(i=>[i.id,i.catalogId]),before);assert.equal(a.game.coins,coins);validateAtelier(a);
});
test('Gaming-atelier: corrupte relaties worden geweigerd; oude save opent zonder migratie',()=>{
 const a=newAtelier();mount(a,monitor);const raw=exportAtelier(a),bad=JSON.parse(raw);bad.mounts.push(bad.mounts[0]);assert.throws(()=>importAtelier(JSON.stringify(bad)));
 const floating=JSON.parse(raw);floating.game.inventory.find(i=>i.id===deskId).placement=null;assert.throws(()=>importAtelier(JSON.stringify(floating)));
 const old=readFileSync(new URL('./fixtures/phase5.json',import.meta.url),'utf8');const loaded=importAtelier(old);assert.deepEqual(loaded.mounts,[]);validateAtelier(loaded);
});
