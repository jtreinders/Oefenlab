import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newGame,validateGame,migrateGame,importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {catalog,collections,styles,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {workspace} from '../../../site/wiskunde/rekenhuis/presets.mjs';
import {place,store,fits,project,unproject} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {orderedInstances,assetView,thumbnail} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
import {boundedCamera} from '../../../site/wiskunde/rekenhuis/gestures.mjs';
const fixture=JSON.parse(readFileSync(new URL('./fixtures/phase1.json',import.meta.url),'utf8'));
test('fase 1 migreren: alle financiële gegevens, ID’s, posities en actieve booster identiek',()=>{
 const old=structuredClone(fixture),s=migrateGame(old);assert.equal(s.schemaVersion,newGame().schemaVersion);assert.equal(s.design.mode,'own');
 for(const key of Object.keys(old).filter(k=>!['schemaVersion','world'].includes(k)))assert.deepEqual(s[key],old[key],key);
 for(const key of ['plots','floors','rooms'])for(const record of old.world[key])for(const field of Object.keys(record))assert.deepEqual(s.world[key].find(r=>r.id===record.id)[field],record[field]);
 assert.deepEqual(old,fixture);assert.deepEqual(importGame(exportGame(s)),s);assert.throws(()=>migrateGame({...old,coins:1}));
});
test('bestaande collecties blijven compleet; catalogus-ID’s en lokale SVG-aanzichten zijn geldig',()=>{
 assert.equal(catalog.filter(i=>i.assetVersion===2&&Object.hasOwn(collections,i.style)).length,20);assert.equal(new Set(catalog.map(i=>i.id)).size,catalog.length);assert.ok(styles.includes('urban-street'));
 for(const style of Object.keys(collections))assert.equal(catalog.filter(p=>p.assetVersion===2&&p.style===style).length,10);
 for(const item of catalog.filter(i=>i.assetVersion===2&&i.locations.includes('indoor'))){assert.equal(item.visual.views.length,4);for(let r=0;r<4;r++){const file=new URL('../../../site/wiskunde/rekenhuis/'+assetView(item,r),import.meta.url);assert.ok(existsSync(file));const svg=readFileSync(file,'utf8');assert.match(svg,/viewBox="-160 -180 320 320"/);assert.doesNotMatch(svg,/<script|(?:href|src)="https?:|@import/);}}
});
test('beide voorbeelden zijn geldig en daadwerkelijk bewerkbaar; geleende meubels geven geen muntwaarde',()=>{
 const s=newGame(),money=JSON.stringify([s.coins,s.earnedCoins,s.spentCoins,s.inventory,s.receipts,s.boosters]);
 for(const style of Object.keys(collections)){s.design.mode=style;const w=workspace(s);assert.equal(w.inventory.filter(i=>i.placement).length,10);for(const i of w.inventory.filter(i=>i.placement)){const p=i.placement;assert.ok(fits(w,i,p.roomId,p.x,p.y,p.rotation));}
  const item=w.inventory.find(i=>i.catalogId==='plant');store(w,item.id);place(w,item.id,'room-1',5,5);validateGame(s);
 }
 assert.equal(JSON.stringify([s.coins,s.earnedCoins,s.spentCoins,s.inventory,s.receipts,s.boosters]),money);assert.deepEqual(importGame(exportGame(s)),s);
});
test('vloerkleed, meubels en wandlagen: mengen mag, botsingen binnen een laag niet',()=>{
 const s=newGame();s.inventory=[{id:'rug',catalogId:'rug',placement:null},{id:'chair',catalogId:'chair',placement:null},{id:'gaming',catalogId:'gaming-chair',placement:null},{id:'art',catalogId:'wall-art',placement:null}];
 place(s,'rug','room-1',1,1);place(s,'chair','room-1',1,1);assert.throws(()=>place(s,'gaming','room-1',1,1));place(s,'gaming','room-1',2,1);
 assert.throws(()=>place(s,'art','room-1',2,2));place(s,'art','room-1',1,0,0);assert.throws(()=>place(s,'art','room-1',0,0,1));place(s,'art','room-1',0,1,3);validateGame(s);
});
test('renderer tekent achterste meubels vóór voorste meubels en gronddecoratie onder meubels',()=>{
 const i=[{id:'front',catalogId:'chair',placement:{x:2,y:1,rotation:0}},{id:'back',catalogId:'desk',placement:{x:0,y:0,rotation:0}},{id:'rug',catalogId:'rug',placement:{x:1,y:1,rotation:0}}],before=structuredClone(i),ordered=orderedInstances(i).map(i=>i.id);
 assert.ok(ordered.indexOf('back')<ordered.indexOf('front'));assert.ok(ordered.indexOf('rug')<ordered.indexOf('front'));assert.deepEqual(i,before);
});
test('isometrische omrekening en begrensde camera zijn onafhankelijk van afbeeldingen',()=>{
 for(let x=0;x<=6;x+=.5)for(let y=0;y<=6;y+=.5){const p=project(x,y),q=unproject(p.x,p.y);assert.ok(Math.abs(q.x-x)<1e-9);assert.ok(Math.abs(q.y-y)<1e-9);}
 assert.deepEqual(boundedCamera({x:1000,y:-1000,zoom:10}),{x:220,y:-180,zoom:2.5});assert.equal(boundedCamera({x:0,y:0,zoom:0}).zoom,.7);
 const changed={...product('chair'),visual:{...product('chair').visual,anchor:{x:87,y:123},size:{width:240,height:280}}};assert.match(thumbnail(changed),/x="-87" y="-123" width="240" height="280"/);
});
test('beschadigde ontwerpkeuze of camera wordt vóór import afgewezen',()=>{
 for(const change of [s=>s.design.mode='missing',s=>s.design.cameras.own.zoom=999,s=>s.design.examples['cozy-nature'][0].placement.x=8]){const s=newGame();change(s);assert.throws(()=>importGame(JSON.stringify(s)));}
});
