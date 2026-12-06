import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newGame,validateGame,importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {place,store} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {buildLevel} from '../../../site/wiskunde/rekenhuis/house.mjs';
import {outdoorCatalog,outdoorProjects,estateRules} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
import {placeOutdoor,fitsOutdoor,buyParcel,startProject,advanceProject,estateBounds,estateCameraLimits} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {orderedDrawables} from '../../../site/wiskunde/rekenhuis/estate-renderer.mjs';
export function funded(){const s=newGame();for(let n=0;n<1000;n++)reward(s,simulate({relation:'above'}));s.design.mode='own';return s;}
const sports=s=>buyParcel(s,{id:'sport-zone',anchorId:'garden-1',direction:'east',kind:'projects'});
test('de oorspronkelijke tuinartikelen en sportprojecten behouden hun 140 lokale SVG-aanzichten',()=>{
 assert.equal(outdoorCatalog.length,16);
 const baseProjects=['sport-basketball','sport-football','sport-tennis','sport-pool','sport-skate','sport-stand'].map(id=>outdoorProjects.find(p=>p.id===id));
 assert.ok(baseProjects.every(Boolean));
 assert.ok(outdoorCatalog.every(p=>catalog.some(x=>x===p&&x.locations.includes('outdoor'))));let count=0;
 for(const item of [...outdoorCatalog,...baseProjects])for(const views of item.stages?item.stages.map(s=>s.views):[item.visual.views])for(const view of views){const path=new URL('../../../site/wiskunde/rekenhuis/'+view,import.meta.url);assert.ok(existsSync(path));const svg=readFileSync(path,'utf8');assert.match(svg,/viewBox="-512 -240 1024 768"/);assert.doesNotMatch(svg,/<script|(?:href|src)="https?:|@import/);count++;}assert.equal(count,140);
});
test('buiten en binnen zijn strikt gescheiden; plaatsen, draaien, verplaatsen en opbergen',()=>{
 const s=funded();buy(s,'garden-bench','bench');buy(s,'chair','chair');assert.throws(()=>place(s,'bench','room-1',1,1));assert.equal(fitsOutdoor(s,s.inventory[1],10,10,0),false);placeOutdoor(s,'bench',10,10);placeOutdoor(s,'bench',12,10,1);assert.deepEqual(s.inventory[0].placement,{roomId:'outdoors',x:12,y:10,rotation:1});store(s,'bench');assert.equal(s.inventory[0].placement,null);validateGame(s);
});
test('voetafdrukken, huiszone en kavelgrenzen worden onafhankelijk van afbeeldingen bewaakt',()=>{
 const s=funded();buy(s,'garden-shed','shed');buy(s,'garden-flowers','flowers');assert.equal(fitsOutdoor(s,s.inventory[0],19,19,0),false);assert.equal(fitsOutdoor(s,s.inventory[0],0,0,0),false);placeOutdoor(s,'shed',10,10);assert.throws(()=>placeOutdoor(s,'flowers',11,11));const before=exportGame(s);assert.throws(()=>placeOutdoor(s,'shed',18,18));assert.equal(exportGame(s),before);placeOutdoor(s,'flowers',14,12,1);validateGame(s);
});
test('tuinpaden mogen onder gewone tuinmeubels, nooit onder een bouwproject',()=>{
 const s=funded();sports(s);buy(s,'garden-path','path');buy(s,'garden-bench','bench');placeOutdoor(s,'path',12,12);placeOutdoor(s,'bench',12,12);buy(s,'garden-path','sport-path');placeOutdoor(s,'sport-path',21,-3);assert.throws(()=>startProject(s,'sport-pool','blocked',21,-3));store(s,'sport-path');startProject(s,'sport-pool','pool',21,-3);assert.throws(()=>placeOutdoor(s,'sport-path',21,-3));validateGame(s);
});
test('buitenkavel kopen: vier richtingen, prijs, aansluiten, dubbel plan en onvoldoende saldo',()=>{
 const poor=newGame(),before=exportGame(poor);assert.throws(()=>sports(poor),/genoeg munten/);assert.equal(exportGame(poor),before);
 for(const direction of ['east','south','west','north']){const s=funded(),coins=s.coins,id=buyParcel(s,{id:'extension',anchorId:'garden-1',direction,kind:'garden'});assert.equal(id,'extension');assert.equal(s.coins,coins-1500);const saved=exportGame(s);assert.throws(()=>buyParcel(s,{id:'extension',anchorId:'garden-1',direction,kind:'garden'}));assert.equal(exportGame(s),saved);validateGame(s);}
 const s=funded();sports(s);assert.throws(()=>buyParcel(s,{id:'overlap',anchorId:'garden-1',direction:'east',kind:'garden'}));assert.throws(()=>buyParcel(s,{id:'future',anchorId:'garden-1',direction:'south',kind:'zoo'}));
});
test('grote projecten passen alleen op sportgrond en mogen niet over de perceelrand steken',()=>{
 for(const spec of outdoorProjects){const s=funded();sports(s);assert.throws(()=>startProject(s,spec.id,'wrong',8,8));assert.throws(()=>startProject(s,spec.id,'edge',43,19));for(let r=0;r<4;r++){const copy=structuredClone(s);startProject(copy,spec.id,'turn'+r,22,-2,r);validateGame(copy);}}
});
test('ieder project heeft zichtbare betaalde fasen en een afzonderlijke voortgang, zonder dubbele betaling',()=>{
 for(const spec of outdoorProjects){const s=funded();sports(s);const before=s.coins,inventory=structuredClone(s.inventory);startProject(s,spec.id,'project',22,-2);assert.equal(s.coins,before-spec.stages[0].price);assert.deepEqual(s.inventory,inventory);for(let phase=2;phase<=spec.stages.length;phase++){const old=s.coins;advanceProject(s,'project',phase);assert.equal(s.coins,old-spec.stages[phase-1].price);const paid=exportGame(s);assert.throws(()=>advanceProject(s,'project',phase));assert.equal(exportGame(s),paid);}assert.equal(s.coins,before-spec.price);assert.throws(()=>buy(s,spec.id));const restored=importGame(exportGame(s)),paid=exportGame(restored);assert.throws(()=>startProject(restored,spec.id,'project',32,-2));assert.equal(exportGame(restored),paid);validateGame(s);}
});
test('afgewezen fase zonder saldo of met oud actienummer wijzigt geen project',()=>{
 const s=funded();sports(s);startProject(s,'sport-pool','pool',22,-2);while(s.coins>=24)buy(s,'triple');while(s.coins>=4)buy(s,'plant');const before=exportGame(s);assert.throws(()=>advanceProject(s,'pool',2),/genoeg munten/);assert.equal(exportGame(s),before);
 const t=funded();sports(t);startProject(t,'sport-pool','pool',22,-2);const paid=exportGame(t);assert.throws(()=>advanceProject(t,'pool',2,'pool:1'),/al verwerkt/);assert.equal(exportGame(t),paid);
});
test('project verplaatsen en draaien bewaart de bouwfase en reserveert de volledige eindmaat',()=>{
 const s=funded();sports(s);startProject(s,'sport-pool','pool',22,-2);advanceProject(s,'pool',2);const coins=s.coins;placeOutdoor(s,'project:pool',32,0,1);assert.equal(s.coins,coins);assert.equal(s.estate.projects[0].phase,2);buy(s,'garden-path','path');assert.throws(()=>placeOutdoor(s,'path',34,4));validateGame(s);
});
test('huisuitbreiding en tuin houden wederzijds ruimte vrij zonder bestaande functies te blokkeren',()=>{
 const s=funded();buy(s,'garden-shrub','shrub');placeOutdoor(s,'shrub',7,1);const before=exportGame(s);assert.throws(()=>buy(s,'small','room',{anchorId:'room-1',direction:'east'}),/buiten ruimte/);assert.equal(exportGame(s),before);store(s,'shrub');const room=buy(s,'small','room',{anchorId:'room-1',direction:'east'});assert.ok(room);assert.throws(()=>placeOutdoor(s,'shrub',8,1));placeOutdoor(s,'shrub',15,15);buy(s,'small','south',{anchorId:'room-1',direction:'south'});validateGame(s);
});
test('fase 1, 2 en 3 migreren verliesvrij; bovenverdieping, bouwlevel en boosters blijven behouden',()=>{
 for(const file of ['phase1','phase2','phase3']){const old=JSON.parse(readFileSync(new URL('./fixtures/'+file+'.json',import.meta.url),'utf8')),s=importGame(JSON.stringify(old));assert.equal(s.schemaVersion,newGame().schemaVersion);for(const k of ['profile','coins','startCoins','earnedCoins','spentCoins','inventory','boosters','receipts','mastered'])assert.deepEqual(s[k],old[k],k);if(old.schemaVersion===3){assert.deepEqual(s.world,old.world);assert.deepEqual(s.construction,old.construction);assert.equal(buildLevel(s),buildLevel(old));for(const k of Object.keys(old.design))assert.deepEqual(s.design[k],old.design[k]);}assert.deepEqual(importGame(exportGame(s)),s);}
});
test('beschadigde kavels, locaties, fasen, betalingen en camera worden vóór import geweigerd',()=>{
 const s=funded();sports(s);startProject(s,'sport-pool','pool',22,-2);buy(s,'garden-tree','tree');placeOutdoor(s,'tree',12,12);
 for(const mutate of [s=>s.estate.parcels[1].x=21,s=>s.estate.parcels[1].x=68,s=>s.estate.projects[0].phase=4,s=>s.estate.projects[0].placement.x=43,s=>s.estate.receipts.push(s.estate.receipts[0]),s=>s.estate.receipts[0].amount=s.spentCoins+1,s=>s.inventory[0].placement.roomId='room-1',s=>s.design.estate.zoneId='missing',s=>s.design.estate.camera.zoom=99]){const bad=structuredClone(s);mutate(bad);assert.throws(()=>importGame(JSON.stringify(bad)));}assert.deepEqual(importGame(exportGame(s)),s);
});
test('wereldkader en camera groeien mee; dieptevolgorde en grondlagen blijven geometrisch',()=>{
 const s=funded(),before=estateBounds(s,false);sports(s);const after=estateBounds(s,false);assert.ok(after.width>before.width);s.design.estate.focus='all';const limits=estateCameraLimits(s,4);assert.ok(limits.x>1000);const items=[{id:'front',rect:{x:10,y:10,width:2,depth:2}},{id:'back',rect:{x:0,y:0,width:6,depth:6}}];assert.deepEqual(orderedDrawables(items).map(i=>i.id),['back','front']);assert.equal(estateRules.parcelPrice,1500);
});
