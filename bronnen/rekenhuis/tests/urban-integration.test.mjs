import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';

test('Urban heeft negen afzonderlijke artikelen met vier aanzichten',()=>{
 const items=catalog.filter(item=>item.style==='urban-street'&&!item.finish);
 assert.equal(items.length,9);
 for(const item of items){assert.equal(item.visual.views.length,4);assert.deepEqual(item.rotations,item.layer==='wall'?[0,3]:[0,1,2,3]);}
 assert.equal(product('desk').style,'cozy-nature');
});

test('Urban-proef wijzigt uitsluitend de visuele kamerschil',()=>{
 const room={id:'room-1',style:'urban-street',width:6,depth:6,wallFinish:'cream',floorFinish:'oak'};
 const world={rooms:[room],doors:[]};
 const standard=roomShell(room,world,'test','standard');
 const urban=roomShell(room,world,'test','urban-trial');
 assert.notEqual(standard,urban);
 assert.match(urban,/urban-floor/);
 assert.equal(room.style,'urban-street');
});

import {collections} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {newGame,importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {place,store} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {readFileSync} from 'node:fs';

test('Urban krijgt een winkelcollectie zonder opgeslagen voorbeelden te veranderen',()=>{
 assert.deepEqual(Object.keys(collections),['cozy-nature','hardcore-gaming']);
 const old=JSON.parse(readFileSync(new URL('./fixtures/phase5.json',import.meta.url)));
 const restored=importGame(JSON.stringify(old));
 for(const key of ['inventory','coins','spentCoins','earnedCoins','design'])assert.deepEqual(restored[key],old[key],key);
 const fresh=newGame();
 for(const style of Object.keys(collections)){
  assert.equal(fresh.design.examples[style].length,20);
  assert.ok(fresh.design.examples[style].every(i=>!i.catalogId.startsWith('urban-')));
 }
 assert.deepEqual(importGame(exportGame(restored)),restored);
});

test('Urban aankopen, alle draaiingen, botsing, verplaatsen en export/import behouden saldo en bezit',()=>{
 const s=newGame();reward(s,simulate());const start=s.coins;
 const a=buy(s,'urban-desk','urban-owned'),b=buy(s,'urban-shelf','urban-other');
 assert.equal(s.coins,start-30);
 place(s,a,'room-1',1,1,0);assert.throws(()=>place(s,b,'room-1',1,1,0));
 for(const r of [1,2,3,0]){place(s,a,'room-1',2,2,r);assert.deepEqual(importGame(exportGame(s)),s);}
 store(s,a);assert.equal(s.inventory[0].placement,null);
 place(s,a,'room-1',4,4,0);assert.deepEqual(importGame(exportGame(s)),s);
});

test('Urban-materiaal blijft proefgebonden; Gaming en Cozy-schillen blijven gelijk',()=>{
 for(const style of Object.keys(collections)){
  const room={id:'r',style,width:6,depth:6,x:0,y:0,floorId:'f',floorFinish:'oak',wallFinish:'cream'};
  const world={rooms:[room],doors:[]};
  assert.equal(roomShell(room,world,'r','urban-trial'),roomShell(room,world,'r','standard'));
 }
 const room={id:'r',style:'urban-street',width:4,depth:4,x:0,y:0,floorId:'f'};
 const world={rooms:[room],doors:[{from:'r',to:'next',axis:'y',line:0,at:1,width:1,kind:'door'}]};
 const shell=roomShell(room,world,'r','urban-trial');
 assert.match(shell,/#ad513c/);assert.match(shell,/#858789/);assert.match(shell,/#39434a/);assert.match(shell,/#9c6744/);
 assert.match(shell,/urban-north-1-91/);assert.match(shell,/door-threshold/);
 assert.ok(shell.indexOf('class="door-threshold"')>shell.indexOf('urban-daylight'),'Deurdrempel blijft zichtbaar boven de Urban-planken.');
 assert.doesNotMatch(shell,/NaN|undefined/);
});

import {fits,project} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {orderedInstances} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
test('Ronde 2: prijzen, voetafdruk, vier rotaties en vloerlaag blijven stabiel',()=>{
 const s=newGame();for(let n=0;n<3;n++)reward(s,simulate());
 const start=s.coins;
 const ids=['urban-bed','urban-chair','urban-rug'];
 const owned=ids.map((id,n)=>buy(s,id,`round2-${n}`));
 assert.equal(s.coins,start-35);
 for(const [n,id]of ids.entries()){
  const p=product(id);assert.deepEqual([p.price,p.width,p.depth],[[18,1,2],[9,1,1],[8,3,2]][n]);
  for(const r of [0,1,2,3]){place(s,owned[n],'room-1',1,1,r);assert.deepEqual(importGame(exportGame(s)),s);store(s,owned[n]);}
 }
 place(s,owned[2],'room-1',1,1,0);
 place(s,owned[0],'room-1',1,1,0);
 assert.equal(fits(s,s.inventory[1],'room-1',1,1,0),false);
 place(s,owned[1],'room-1',3,1,0);
 const secondRug=buy(s,'urban-rug','round2-second-rug');
 assert.equal(fits(s,s.inventory.find(i=>i.id===secondRug),'room-1',1,1,0),false);
 assert.equal(product('urban-rug').layer,'floor');
 assert.equal(orderedInstances(s.inventory)[0].catalogId,'urban-rug');
 assert.deepEqual(importGame(exportGame(s)),s);
});

import {objectHitPolygon} from '../../../site/wiskunde/rekenhuis/hit-geometry.mjs';
test('Ronde 3: decoratie gebruikt ondersteunde vloer-, wand- en lichtregels',()=>{
 const s=newGame();for(let n=0;n<4;n++)reward(s,simulate());
 const start=s.coins,skate=buy(s,'urban-skateboard','skate'),poster=buy(s,'urban-sport-poster','poster'),lamp=buy(s,'urban-floor-lamp','light');
 assert.equal(s.coins,start-28);
 for(const r of [0,1,2,3]){place(s,skate,'room-1',2,2,r);place(s,lamp,'room-1',4,4,r);assert.deepEqual(importGame(exportGame(s)),s);}
 assert.throws(()=>place(s,poster,'room-1',2,2,0));
 assert.throws(()=>place(s,poster,'room-1',0,0,1));
 place(s,poster,'room-1',2,0,0);place(s,poster,'room-1',0,4,3);
 assert.equal(product('urban-skateboard').layer,'furniture');
 assert.equal(product('urban-sport-poster').layer,'wall');
 assert.equal(product('urban-floor-lamp').visual.animation.kind,'light');
 const hit=objectHitPolygon(product('urban-sport-poster'),{x:0,y:4,rotation:3}).split(' ').map(p=>p.split(',').map(Number));
 const floorCenter=project(.025,5),center=hit.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);
 assert.ok(Math.abs(center[0]-floorCenter.x)<.001);
 assert.ok(Math.abs(center[1]-(floorCenter.y-82))<.001);
 assert.ok(hit.every(p=>p[1]<floorCenter.y),'De poster raakt de vloer niet.');
 for(const [id,expected]of [['urban-skateboard',[7,1,1,12]],['urban-sport-poster',[10,2,1,115]],['urban-floor-lamp',[11,1,1,124]]]){
  const p=product(id);assert.deepEqual([p.price,p.width,p.depth,p.height],expected);
 }
 assert.deepEqual(importGame(exportGame(s)),s);
});

import {URBAN_DEMO_KEY,urbanLayout,urbanReviewState,loadUrbanExample} from '../../../site/wiskunde/rekenhuis/urban-review.mjs';
import {KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {updateGame} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
test('Urban-voorbeeld past in 6×6 en gebruikt uitsluitend eigen opslag, ook bij herstel',async()=>{
 const normal=exportGame(newGame()),values=new Map([[KEY,normal]]),reads=[];
 const storage={getItem:key=>{reads.push(key);return values.get(key)??null;},setItem:(key,value)=>values.set(key,value)};
 const loaded=loadUrbanExample(storage);assert.equal(loaded.writable,true);
 assert.deepEqual(new Set(reads),new Set([URBAN_DEMO_KEY]));
 assert.equal(loaded.state.inventory.filter(i=>i.placement).length,9);
 assert.equal(urbanLayout.length,9);
 for(const i of loaded.state.inventory){const p=i.placement;assert.ok(fits(loaded.state,i,p.roomId,p.x,p.y,p.rotation),i.catalogId);}
 assert.deepEqual(importGame(exportGame(loaded.state)),loaded.state);
 const locks={request:(_key,_opts,fn)=>fn()};
 const saved=await updateGame(storage,()=>({}),{key:URBAN_DEMO_KEY,expected:null,initial:loaded.state,locks});
 assert.equal(values.get(KEY),normal);
 assert.deepEqual(loadUrbanExample(storage).state,saved.state);
 values.set(URBAN_DEMO_KEY,'beschadigd');assert.equal(loadUrbanExample(storage).writable,false);
 assert.equal(values.get(URBAN_DEMO_KEY),'beschadigd');assert.equal(values.get(KEY),normal);
 assert.equal(loadUrbanExample({getItem(){throw Error('blocked');}}).writable,false);
 assert.equal(urbanReviewState().inventory.length,9);
});

test('Urban-daglicht komt alleen uit een werkelijk aanwezig raam',()=>{
 const room={id:'r',style:'urban-street',width:6,depth:6,x:0,y:0,floorId:'f',floorFinish:'oak',wallFinish:'cream'};
 assert.match(roomShell(room,{rooms:[room],doors:[]},'r','urban-trial'),/urban-daylight/);
 const door={from:'r',to:'next',axis:'x',line:0,at:1,width:1,kind:'door'};
 assert.doesNotMatch(roomShell(room,{rooms:[room],doors:[door]},'r','urban-trial'),/urban-daylight/);
 const neighbour={...room,id:'west',x:-4,width:4};
 assert.doesNotMatch(roomShell(room,{rooms:[room,neighbour],doors:[]},'r','urban-trial'),/urban-daylight/);
});

test('Nieuwe Urban-poster houdt het raam vrij; bestaande wanddecoratie blijft geldig',()=>{
 const s=newGame();reward(s,simulate());const poster=buy(s,'urban-sport-poster','window-poster');
 const i=s.inventory.find(i=>i.id===poster);
 assert.equal(fits(s,i,'room-1',0,0,3),false);
 assert.equal(fits(s,i,'room-1',0,3,3),false);
 place(s,poster,'room-1',0,4,3);assert.deepEqual(importGame(exportGame(s)),s);
 const legacy=buy(s,'wall-art','legacy-wall');place(s,legacy,'room-1',0,0,3);
 assert.deepEqual(importGame(exportGame(s)),s);
 place(s,poster,'room-1',1,0,0);
 const west={...s.world.rooms[0],id:'west',x:-4,width:4};s.world.rooms.push(west);
 assert.ok(fits(s,i,'room-1',0,2,3),'Zonder westelijk raam is de wand bruikbaar.');
});

import {presentationRoom} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
import {floorContent} from '../../../site/wiskunde/rekenhuis/house-renderer.mjs';
test('Urban-presentatie is gelijk in kamer en huis, zonder opgeslagen stijlen te wijzigen',()=>{
 const s=urbanReviewState(),before=exportGame(s),room=s.world.rooms[0];
 assert.equal(room.style,'cozy-nature');
 assert.match(roomShell(presentationRoom(room,'urban-trial'),s.world,'room','urban-trial'),/-urban-floor"/);
 assert.match(floorContent(s,'house','urban-trial'),/-urban-floor"/);
 assert.doesNotMatch(floorContent(s),/-urban-floor"/);
 assert.equal(exportGame(s),before);
 for(const style of ['hardcore-gaming','scandinavian','japandi']){
  const r={...room,style};assert.equal(presentationRoom(r,'urban-trial').style,style);
  const world={...s.world,rooms:[r]};
  assert.equal(floorContent({...s,world,inventory:[]},'h','urban-trial'),floorContent({...s,world,inventory:[]},'h','standard'));
 }
 const old=importGame(readFileSync(new URL('./fixtures/phase5.json',import.meta.url),'utf8'));
 const snapshot=exportGame(old);floorContent(old,'old','urban-trial');assert.equal(exportGame(old),snapshot);
 assert.equal(urbanReviewState().world.rooms[0].width,6);
 assert.equal(urbanReviewState().world.rooms[0].depth,6);
});

test('Huisoverzicht combineert Urban-proefschil en Gaming zonder andere kamers te veranderen',()=>{
 const s=urbanReviewState();
 s.world.rooms.push({...s.world.rooms[0],id:'gaming',x:6,style:'hardcore-gaming',floorFinish:'dark',wallFinish:'charcoal'});
 const before=JSON.stringify(s),html=floorContent(s,'mixed','urban-trial');
 const [urban,gaming]=html.split('data-rendered-room="gaming"');
 assert.match(urban,/-urban-floor"/);assert.doesNotMatch(gaming,/-urban-floor"/);
 assert.match(gaming,/#41464a/);assert.equal(JSON.stringify(s),before);
});

import {URBAN_ATELIER_KEY,urbanAtelierLayout,urbanAtelierState,loadUrbanAtelier} from '../../../site/wiskunde/rekenhuis/urban-review.mjs';
import {doorCells,hasWestWindow} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {building} from '../../../site/wiskunde/rekenhuis/config.mjs';
test('Ateliermatrix: betaalde 6×8-kamer, negen losse artikelen, raam en deur vrij',()=>{
 const s=urbanAtelierState(),room=s.world.rooms.find(r=>r.id===s.design.house.roomId);
 assert.deepEqual([room.width,room.depth,room.x,room.y],[6,8,0,6]);
 assert.deepEqual([s.world.rooms[0].width,s.world.rooms[0].depth],[6,6]);
 assert.equal(s.profile.id,'urban-atelier-v1');assert.equal(building.large.price,1500);
 assert.equal(s.construction.receipts[0].price,1500);assert.equal(s.spentCoins,1613);
 assert.equal(s.inventory.length,9);assert.equal(urbanAtelierLayout.length,9);
 assert.deepEqual(new Set(s.inventory.map(i=>i.catalogId)),new Set(urbanLayout.map(([type])=>type)));
 assert.deepEqual(doorCells(s.world,room.id),[{x:2,y:0}]);assert.ok(hasWestWindow(room,s.world));
 for(const i of s.inventory){const p=i.placement;assert.equal(p.roomId,room.id);assert.ok(fits(s,i,p.roomId,p.x,p.y,p.rotation),i.catalogId);}
 const poster=s.inventory.find(i=>i.catalogId==='urban-sport-poster');
 assert.equal(fits(s,poster,room.id,2,0,0),false,'De deur blijft beschermd.');
 assert.equal(fits(s,poster,room.id,0,1,3),false,'Het raam blijft beschermd.');
 const chair=s.inventory.find(i=>i.catalogId==='urban-chair');
 assert.equal(fits(s,chair,room.id,0,3,0),false,'Bureau en stoel botsen.');
 assert.equal(fits(s,chair,room.id,2,0,0),false,'Geen meubel op de deurtegel.');
 assert.equal((floorContent(s,'atelier','urban-trial').match(/id="atelier-\d-urban-floor"/g)||[]).length,2);
 assert.deepEqual(importGame(exportGame(s)),s);
});
test('Atelieropslag is geïsoleerd van eigen spel en aangepast 6×6-voorbeeld; bestaande saves blijven intact',async()=>{
 const original=urbanReviewState();store(original,original.inventory[0].id);
 const normal=exportGame(newGame()),demo=exportGame(original),values=new Map([[KEY,normal],[URBAN_DEMO_KEY,demo]]),reads=[];
 const storage={getItem:key=>{reads.push(key);return values.get(key)??null;},setItem:(key,value)=>values.set(key,value)};
 const loaded=loadUrbanAtelier(storage);assert.ok(loaded.writable);assert.deepEqual(new Set(reads),new Set([URBAN_ATELIER_KEY]));
 const locks={request:(_key,_opts,fn)=>fn()};
 const saved=await updateGame(storage,s=>{store(s,s.inventory[0].id);return {};},{key:URBAN_ATELIER_KEY,expected:null,initial:loaded.state,locks});
 assert.deepEqual(loadUrbanAtelier(storage).state,saved.state);assert.equal(saved.state.inventory[0].placement,null);
 assert.equal(values.get(KEY),normal);assert.equal(values.get(URBAN_DEMO_KEY),demo);
 assert.deepEqual(loadUrbanExample(storage).state,original);
 values.set(URBAN_ATELIER_KEY,'beschadigd');assert.equal(loadUrbanAtelier(storage).writable,false);
 assert.equal(values.get(URBAN_ATELIER_KEY),'beschadigd');assert.equal(values.get(KEY),normal);assert.equal(values.get(URBAN_DEMO_KEY),demo);
 assert.equal(loadUrbanAtelier({getItem(){throw Error('blocked');}}).writable,false);
});
