// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {validateGroningen} from './groningen-finishes.js';
import {building,houseRules,collections,floorFinishes,wallFinishes,collectieAfwerking,hasAfwerking} from './config.js';
import {fits,doorCells} from './world.js';
import {houseBlocked,OUTSIDE} from './estate.js';
export {doorCells} from './world.js';
export const defaultFinish=style=>({style,floorFinish:style==='hardcore-gaming'?'dark':'oak',wallFinish:style==='hardcore-gaming'?'charcoal':'cream'});
export const startWorld=()=>({plots:[{id:'plot-1'}],floors:[{id:'floor-1',plotId:'plot-1',level:0,name:'Begane grond'}],rooms:[{id:'room-1',floorId:'floor-1',name:'Startkamer',x:0,y:0,width:6,depth:6,...defaultFinish('cozy-nature')}],doors:[],stairs:[]});
export const houseSelection=()=>({floorId:'floor-1',roomId:'room-1',view:'room'});
export const selectedRoom=s=>s.world.rooms.find(r=>r.id===s.design.house.roomId);
export const buildLevel=s=>1+Math.floor(s.earnedCoins/houseRules.levelEvery);
export function houseCameraBounds(world,floorId,zoom){const rooms=world.rooms.filter(r=>r.floorId===floorId),minX=Math.min(...rooms.map(r=>r.x)),minY=Math.min(...rooms.map(r=>r.y)),maxX=Math.max(...rooms.map(r=>r.x+r.width)),maxY=Math.max(...rooms.map(r=>r.y+r.depth)),span=maxX-minX+maxY-minY;return {x:Math.max(220,(40*span+110)*zoom),y:Math.max(180,(20*span+260)*zoom)};}
export const overlaps=(a,b)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.depth&&a.y+a.depth>b.y;
export function sharedEdge(a,b){
 if(a.floorId!==b.floorId)return null;
 if(a.x+a.width===b.x||b.x+b.width===a.x){const start=Math.max(a.y,b.y),end=Math.min(a.y+a.depth,b.y+b.depth);return end>start?{axis:'x',line:Math.max(a.x,b.x),start,end}:null;}
 if(a.y+a.depth===b.y||b.y+b.depth===a.y){const start=Math.max(a.x,b.x),end=Math.min(a.x+a.width,b.x+b.width);return end>start?{axis:'y',line:Math.max(a.y,b.y),start,end}:null;}
 return null;
}
function safeId(id){return typeof id==='string'&&id.length>0&&id.length<=200;}
// Alleen een volledig geldig plan wordt betaald. Herhaald project-ID is nooit een tweede aankoop.
export function planBuild(state,type,{projectId,anchorId,direction='east',connection='door'}={}){
 const spec=building[type],world=state.world;
 if(!Object.hasOwn(building,type)||!spec||!safeId(projectId)||projectId.length>180||!['door','passage'].includes(connection))throw Error('Ongeldig bouwplan.');
 if(state.construction.receipts.some(r=>r.projectId===projectId))throw Error('Dit bouwproject is al betaald. Maak een nieuw bouwplan.');
 if(state.coins<spec.price)throw Error('Je hebt nog niet genoeg munten voor dit bouwplan.');
 if(!Number.isSafeInteger(state.spentCoins+spec.price))throw Error('Muntlimiet bereikt.');
 const roomId='built:'+projectId;
 if(world.rooms.some(r=>r.id===roomId))throw Error('Deze kamer bestaat al.');
 if(type==='floor'){
  if(world.floors.length>=houseRules.maxFloors)throw Error('Het huis heeft het maximale aantal verdiepingen.');
  const previous=[...world.floors].sort((a,b)=>b.level-a.level)[0],level=previous.level+1,floorId='floor:'+projectId,fromRoom=world.rooms.find(r=>r.floorId===previous.id);
  return {floor:{id:floorId,plotId:previous.plotId,level,name:'Verdieping '+level},room:{id:roomId,floorId,name:'Overloop '+level,x:0,y:0,width:spec.width,depth:spec.depth,...defaultFinish(selectedRoom(state).style)},stair:{id:'stair:'+projectId,fromFloorId:previous.id,toFloorId:floorId,fromRoomId:fromRoom.id,toRoomId:roomId}};
 }
 const anchor=world.rooms.find(r=>r.id===anchorId);
 if(!anchor||!['east','south','west','north'].includes(direction))throw Error('Kies een bestaande kamer en een bouwrichting.');
 if(world.rooms.filter(r=>r.floorId===anchor.floorId).length>=houseRules.maxRoomsPerFloor)throw Error('Deze verdieping heeft het maximale aantal kamers.');
 const room={id:roomId,floorId:anchor.floorId,name:spec.name+' '+(world.rooms.length+1),x:anchor.x+(direction==='east'?anchor.width:direction==='west'?-spec.width:0),y:anchor.y+(direction==='south'?anchor.depth:direction==='north'?-spec.depth:0),width:spec.width,depth:spec.depth,...defaultFinish(anchor.style)};
 if(Math.abs(room.x)>houseRules.maxCoordinate||Math.abs(room.y)>houseRules.maxCoordinate||world.rooms.some(r=>r.floorId===room.floorId&&overlaps(r,room)))throw Error('Daar overlappen kamers of ligt de uitbreiding te ver weg. Kies een andere richting.');
 if(state.estate&&world.floors.find(f=>f.id===room.floorId).level===0&&houseBlocked(state,room))throw Error('Maak buiten ruimte vrij voordat je het huis hier uitbreidt.');
 const edge=sharedEdge(anchor,room),width=connection==='passage'?2:1,candidates=[];
 for(let at=edge.start;at+width<=edge.end;at++)candidates.push(at);
 candidates.sort((a,b)=>Math.abs(a+width/2-(edge.start+edge.end)/2)-Math.abs(b+width/2-(edge.start+edge.end)/2));
 let clubIssue='';
 for(const at of candidates){
  const door={id:'door:'+projectId,from:anchor.id,to:room.id,...edge,at,width,kind:connection};delete door.start;delete door.end;
  const future={...state,world:{...world,rooms:[...world.rooms,room],doors:[...world.doors,door]}};
  try{validateGroningen(future);}catch(e){clubIssue=e.message;continue;}
  const cells=doorCells(future.world,anchor.id);
  if(new Set(cells.map(p=>p.x+','+p.y)).size!==cells.length)continue;
  if(state.inventory.every(i=>!i.placement||i.placement.roomId===OUTSIDE||fits(future,i,i.placement.roomId,i.placement.x,i.placement.y,i.placement.rotation)))return {room,door};
 }
 throw Error(clubIssue||'Maak bij de aansluitende wand ruimte vrij voor een deur of doorgang.');
}
export function build(state,type,options){
 const plan=planBuild(state,type,options),price=building[type].price;
 state.coins-=price;state.spentCoins+=price;state.world.rooms.push(plan.room);
 if(plan.floor){state.world.floors.push(plan.floor);state.world.stairs.push(plan.stair);}else state.world.doors.push(plan.door);
 state.construction.receipts.push({projectId:options.projectId,type,price,roomId:plan.room.id,floorId:plan.room.floorId});
 return plan.room.id;
}
export function validateHouse(s){
 const w=s.world,validId=safeId,integer=Number.isSafeInteger;
 if(!w||w.plots?.length!==1||w.plots[0].id!=='plot-1'||!Array.isArray(w.floors)||w.floors.length<1||w.floors.length>houseRules.maxFloors||!Array.isArray(w.rooms)||w.rooms.length<1||w.rooms.length>houseRules.maxFloors*houseRules.maxRoomsPerFloor||!Array.isArray(w.doors)||!Array.isArray(w.stairs))throw Error('Ongeldige huisindeling.');
 for(const list of [w.rooms,w.floors,w.doors,w.stairs])if(new Set(list.map(r=>r.id)).size!==list.length||list.some(r=>!validId(r.id)))throw Error('Dubbele of ongeldige bouw-ID.');
 for(const [index,f]of [...w.floors].sort((a,b)=>a.level-b.level).entries())if(f.level!==index||f.plotId!=='plot-1'||!validId(f.name)||!w.rooms.some(r=>r.floorId===f.id)||w.rooms.filter(r=>r.floorId===f.id).length>houseRules.maxRoomsPerFloor)throw Error('Ongeldige verdieping.');
 const first=w.rooms.find(r=>r.id==='room-1');if(!first||first.floorId!=='floor-1'||first.x!==0||first.y!==0||first.width!==6||first.depth!==6||w.floors.find(f=>f.id==='floor-1')?.level!==0)throw Error('De startkamer ontbreekt.');
 for(const r of w.rooms){
 for(const [field,slot]of [['floorFinish','floor'],['wallFinish','wall'],['windowFinish','window']]){
  const id=r[field],f=collectieAfwerking[id];
  if((field==='windowFinish'&&id!==undefined&&(!f||f.slot!==slot))||(f&&(f.slot!==slot||!hasAfwerking(s,id))))throw Error('Afwerking is hier niet geldig of niet in bezit.');
 }
 if(!validId(r.name)||!w.floors.some(f=>f.id===r.floorId)||![r.x,r.y,r.width,r.depth].every(integer)||Math.abs(r.x)>houseRules.maxCoordinate||Math.abs(r.y)>houseRules.maxCoordinate||r.width<4||r.width>8||r.depth<4||r.depth>8||!Object.hasOwn(collections,r.style)||!Object.hasOwn(floorFinishes,r.floorFinish)||!Object.hasOwn(wallFinishes,r.wallFinish)||w.rooms.some(b=>r!==b&&r.floorId===b.floorId&&overlaps(r,b)))throw Error('Ongeldige kamer of overlappende kamers.');}
 for(const d of w.doors){const a=w.rooms.find(r=>r.id===d.from),b=w.rooms.find(r=>r.id===d.to),e=a&&b&&sharedEdge(a,b);if(!e||d.axis!==e.axis||d.line!==e.line||!integer(d.at)||!['door','passage'].includes(d.kind)||d.width!==(d.kind==='door'?1:2)||d.at<e.start||d.at+d.width>e.end)throw Error('Ongeldige deur of doorgang.');}
 for(const r of w.rooms){const cells=doorCells(w,r.id);if(new Set(cells.map(p=>p.x+','+p.y)).size!==cells.length)throw Error('Deuren overlappen.');}
 for(const f of w.floors){const rooms=w.rooms.filter(r=>r.floorId===f.id),seen=new Set([rooms[0].id]);for(let n=0;n<rooms.length;n++)for(const d of w.doors){if(seen.has(d.from))seen.add(d.to);if(seen.has(d.to))seen.add(d.from);}if(rooms.some(r=>!seen.has(r.id)))throw Error('Een kamer heeft geen doorgang naar de rest.');}
 if(w.stairs.length!==w.floors.length-1||w.doors.length!==w.rooms.length-w.floors.length)throw Error('Een kamer- of trapverbinding ontbreekt of is dubbel.');
 for(const f of w.floors.filter(f=>f.level>0)){const stairs=w.stairs.filter(t=>t.toFloorId===f.id);if(stairs.length!==1)throw Error('Dubbele trapverbinding.');const t=stairs[0],lower=w.floors.find(f=>f.id===t.fromFloorId);if(lower?.level!==f.level-1||!w.rooms.some(r=>r.id===t.fromRoomId&&r.floorId===lower.id)||!w.rooms.some(r=>r.id===t.toRoomId&&r.floorId===f.id))throw Error('Ongeldige trapverbinding.');}
 const h=s.design?.house;if(!h||!['room','house'].includes(h.view)||!w.rooms.some(r=>r.id===h.roomId&&r.floorId===h.floorId))throw Error('Ongeldige kamerselectie.');
 const receipts=s.construction?.receipts;if(!Array.isArray(receipts)||receipts.length!==w.rooms.length-1||new Set(receipts.map(r=>r.projectId)).size!==receipts.length||new Set(receipts.map(r=>r.roomId)).size!==receipts.length)throw Error('Onvolledige of dubbele bouwbetalingen.');
 for(const r of receipts){const spec=building[r.type],room=w.rooms.find(x=>x.id===r.roomId);if(!validId(r.projectId)||!Object.hasOwn(building,r.type)||!spec||!Number.isSafeInteger(r.price)||r.price<=0||r.price>s.spentCoins||!room||room.id!=='built:'+r.projectId||room.floorId!==r.floorId||room.width!==spec.width||room.depth!==spec.depth||(r.type==='floor'?!w.stairs.some(t=>t.toRoomId===room.id):!w.doors.some(d=>d.to===room.id)))throw Error('Ongeldig bouwbewijs.');}
 if(receipts.reduce((n,r)=>n+r.price,0)>s.spentCoins)throw Error('Bouwbetalingen passen niet bij het saldo.');
 return s;
}
