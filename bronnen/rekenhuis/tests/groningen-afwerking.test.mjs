import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,importGame,exportGame,validateGame,KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {updateGame,mergeRewardHistory} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {build,selectedRoom} from '../../../site/wiskunde/rekenhuis/house.mjs';
import {groningenIssue,groningenOffer,groningenOwned,buyGroningen,setGroningenActive} from '../../../site/wiskunde/rekenhuis/groningen-finishes.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
const room='room-1';
const sprite=new URL('../../../site/wiskunde/rekenhuis/assets/groningen-stadion.webp',import.meta.url);
const fresh=()=>{const s=newGame();s.design.mode='own';return s;};
const funded=(limit=135)=>{const s=fresh();for(let i=0;s.coins<limit;i++)reward(s,simulate({correct:10,relation:'above',mastery:true,sessionId:'session-'+i}));return s;};
const permutations=xs=>xs.length?xs.flatMap((x,i)=>permutations(xs.filter((_,k)=>i!==k)).map(ys=>[x,...ys])):[[]];
const db=s=>{let value=exportGame(s);return{getItem:()=>value,setItem:(key,v)=>value=v};};
const locks=()=>{let p=Promise.resolve();return{request(k,o,fn){assert.equal(k,'rekenhuis:save:v1');const n=p.then(fn);p=n.catch(()=>{});return n;}};};
test('bestaande save / voorbeelden zonder opt-in krijgen geen enkele clubafwerking',()=>{
 const s=fresh(),text=exportGame(s);assert.deepEqual(importGame(text),s);assert.equal(text.includes('groningenFinishes'),false);
 assert.doesNotMatch(roomShell(selectedRoom(s),s.world),/data-groningen-/);
 const fixture=readFileSync(new URL('./fixtures/phase1.json',import.meta.url),'utf8');
 assert.equal(exportGame(importGame(fixture)).includes('groningenFinishes'),false);
});
test('vier vaste onderdelen: alle 24 koopvolgordes, niet herbetaalbaar, opgeslagen en onafhankelijk',()=>{
 const marker={floor:'floor',wall:'wall',window:'window',badge:'badge'};
 const ids=Object.keys(groningenOffer),perms=permutations(ids);assert.equal(perms.length,24);
 for(const order of perms){
  const s=funded(),before=structuredClone(s),seen=[];
  const balance=()=>before.coins-seen.reduce((a,id)=>a+groningenOffer[id].price,0);
  for(const id of order){
   buyGroningen(s,room,id);seen.push(id);const r=importGame(exportGame(s));assert.equal(r.coins,balance());assert.equal(groningenOwned(selectedRoom(r),id),true);
   assert.throws(()=>buyGroningen(s,room,id),/Al gekocht/);assert.equal(s.coins,balance());
   const drawing=roomShell(selectedRoom(r),r.world);for(const id of ids)assert.equal(drawing.includes('data-groningen-'+marker[id]),seen.includes(id));
  }
  assert.equal(before.coins-s.coins,98);assert.deepEqual(s.inventory,before.inventory);assert.equal(s.world.rooms[0].floorFinish,before.world.rooms[0].floorFinish);
 }
});
test('onvoldoende saldo of verkeerde modus: geen verbruik; schild op rechterwand, raam op linker',()=>{
 const s=fresh(),before=exportGame(s);
 assert.throws(()=>buyGroningen(s,room,'window'),/munt/);assert.equal(exportGame(s),before);
 s.design.mode='cozy-nature';assert.throws(()=>buyGroningen(s,room,'badge'),/eigen Startkamer/);
 const n=funded();assert.throws(()=>buyGroningen(n,'niet-bestaand','badge'),/eigen Startkamer/);
 buyGroningen(n,room,'badge');buyGroningen(n,room,'window');
 const drawing=roomShell(selectedRoom(n),n.world);
 assert.match(drawing,/data-groningen-badge="north"/);assert.match(drawing,/data-groningen-window="west"/);
 assert.equal(readFileSync(sprite).subarray(8,12).toString(),'WEBP');
});
test('bewegende wanddecoratie niet over gekochte installatie; aankoop weigert bestaand obstakel',()=>{
 const s=funded(),poster=buy(s,'wall-art','old-poster');
 place(s,poster,room,2,0,0);
 const before=exportGame(s);assert.match(groningenIssue(s,room,'badge'),/wandplek/);assert.throws(()=>buyGroningen(s,room,'badge'),/wandplek/);
 assert.equal(exportGame(s),before);
 place(s,poster,room,4,0,0);buyGroningen(s,room,'badge');
 assert.equal(fits(s,s.inventory[0],room,2,0,0),false);
 place(s,poster,room,0,1,3);assert.throws(()=>buyGroningen(s,room,'window'),/wandplek/);
 place(s,poster,room,4,0,0);buyGroningen(s,room,'window');
 assert.equal(fits(s,s.inventory[0],room,0,1,3),false);validateGame(s);
});
test('woninguitbreiding blokkeert geen gekocht raam en zoekt een deur buiten het vaste schild',()=>{
 const s=funded(1800);buyGroningen(s,room,'window');buyGroningen(s,room,'badge');
 const before=exportGame(s);assert.throws(()=>build(s,'small',{projectId:'west',anchorId:room,direction:'west'}),/vrije buitenwand/);assert.equal(exportGame(s),before);
 build(s,'small',{projectId:'north',anchorId:room,direction:'north'});assert.equal(s.world.doors.length,1);assert.ok(s.world.doors[0].at+s.world.doors[0].width<=2.22||s.world.doors[0].at>=3.78);validateGame(s);
});
test('oudere backup bewaart latere aankopen en gewone uitgaven zonder herbetaling',()=>{
 const old=funded();const now=structuredClone(old);
 buyGroningen(now,room,'badge');buy(now,'bed','bed-after-backup');const restored=mergeRewardHistory(importGame(exportGame(old)),now);
 const r=selectedRoom(restored);assert.equal(groningenOwned(r,'badge'),true);assert.equal(restored.coins,now.coins);assert.equal(restored.inventory[0].id,'bed-after-backup');
 assert.equal(mergeRewardHistory(restored,now).spentCoins,now.spentCoins);
 const other=structuredClone(old);buyGroningen(other,room,'floor');
 const united=mergeRewardHistory(other,now);
 assert.equal(united.coins,now.coins-groningenOffer.floor.price);assert.equal(groningenOwned(selectedRoom(united),'floor'),true);
 assert.equal(united.inventory.length,1);
});
test('strijdige oude kamerbackup overschrijft een latere vaste aankoop niet',()=>{
 const old=funded(),item=buy(old,'wall-art','poster');place(old,item,room,2,0,0);
 const now=structuredClone(old);place(now,item,room,4,0,0);buyGroningen(now,room,'badge');const before=exportGame(now);
 assert.throws(()=>mergeRewardHistory(old,now),/wandplek is geblokkeerd/);assert.equal(exportGame(now),before);
});
test('transacties via het bestaande save-lock: dubbele klik, verouderde tab en schrijffout',async()=>{
 const s=funded(),storage=db(s),same=locks(),raw=storage.getItem(KEY);
 const perform=expected=>updateGame(storage,next=>({result:buyGroningen(next,room,'floor')}),{locks:same,expected});
 const outcomes=await Promise.allSettled([perform(raw),perform(raw)]);
 assert.equal(outcomes.filter(x=>x.status==='fulfilled').length,1);
 await assert.rejects(perform(undefined),/Al gekocht/);
 const good=storage.getItem(KEY);const broken={getItem:()=>good,setItem(){throw Error('opslag dicht')}};
 await assert.rejects(updateGame(broken,next=>({result:buyGroningen(next,room,'badge')}),{locks:same,expected:good}),/Opslaan kon niet worden bevestigd/);
 const n=importGame(good);assert.equal(n.coins,s.coins-22);assert.equal(groningenOwned(selectedRoom(n),'badge'),false);
});
test('vervalste opslag wordt niet stil gerepareerd',()=>{
 const s=funded();s.world.rooms[0].groningenFinishes={badge:1};assert.throws(()=>exportGame(s),/Ongeldige Groningen-aankoop/);
});
test('raam en schild gratis verwijderen of terugplaatsen; vrijgekomen plek mag gebruikt worden',()=>{
 const s=funded(1800);buyGroningen(s,room,'window');buyGroningen(s,room,'badge');
 const coins=s.coins;
 for(const id of ['badge','window']){
  setGroningenActive(s,room,id,false);
  assert.equal(groningenOwned(selectedRoom(s),id),true);assert.equal(s.coins,coins);
  assert.doesNotMatch(roomShell(selectedRoom(s),s.world),new RegExp('data-groningen-'+id));
  setGroningenActive(s,room,id,true);
  assert.equal(s.coins,coins);assert.match(roomShell(selectedRoom(s),s.world),new RegExp('data-groningen-'+id));
 }
 setGroningenActive(s,room,'badge',false);
 const poster=buy(s,'wall-art','poster-after');place(s,poster,room,2,0,0);
 assert.throws(()=>setGroningenActive(s,room,'badge',true),/wandplek vrij/);
 place(s,poster,room,4,0,0);setGroningenActive(s,room,'badge',true);
 setGroningenActive(s,room,'window',false);
 build(s,'small',{projectId:'west-after',anchorId:room,direction:'west'});
 const after=exportGame(s);assert.throws(()=>setGroningenActive(s,room,'window',true),/vrije buitenwand/);assert.equal(exportGame(s),after);
 assert.equal(groningenOwned(selectedRoom(importGame(after)),'window'),true);
});
