// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {building,floorFinishes,wallFinishes} from './config.js';
import {selectedRoom,planBuild,buildLevel} from './house.js';
import {buy} from './shop.js';
const $=id=>document.getElementById(id);
export function bindHouseUI({getState,transact,tell,navigate,clear}){
 let planId=crypto.randomUUID(),built=false;
 const resetPlan=()=>{planId=crypto.randomUUID();built=false;render();};
 function options(el,items,value){el.replaceChildren(...items.map(([id,label])=>{const o=document.createElement('option');o.value=id;o.textContent=label;return o;}));el.value=value;}
 options($('floor-finish'),Object.entries(floorFinishes),'oak');options($('wall-finish'),Object.entries(wallFinishes),'cream');
 options($('build-type'),Object.entries(building).map(([id,spec])=>[id,`${spec.name} · ${spec.price.toLocaleString('nl-NL')} munten`]),'small');
 $('floor-select').onchange=()=>{const room=getState().world.rooms.find(r=>r.floorId===$('floor-select').value);navigate(room.id,'house');};
 $('house-room-select').onchange=()=>navigate($('house-room-select').value);
 $('house-view').onclick=()=>{const s=getState();navigate(s.design.house.roomId,s.design.house.view==='house'?'room':'house');};
 $('open-build').onclick=()=>{const panel=$('building-panel');panel.hidden=!panel.hidden;$('open-build').setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.scrollIntoView({block:'nearest'});};
 for(const id of ['build-type','build-direction','build-connection'])$(id).onchange=resetPlan;
 $('new-plan').onclick=resetPlan;
 $('build-form').onsubmit=async e=>{e.preventDefault();if(built)return;const s=getState(),type=$('build-type').value,request={projectId:planId,anchorId:s.design.house.roomId,direction:$('build-direction').value,connection:$('build-connection').value};
  if(s.design.mode!=='own'){tell('Bouwen kan alleen in je eigen huis.',true);return;}
  try{planBuild(s,type,request);}catch(err){tell(err.message,true);return;}
  clear();const tx=await transact(next=>{const id=buy(next,type,planId,request),room=next.world.rooms.find(r=>r.id===id);next.design.house={roomId:id,floorId:room.floorId,view:'house'};next.design.cameras.own={x:0,y:0,zoom:1};return id;});
  if(tx.ok){built=true;render();tell(`${building[type].name} gebouwd voor ${building[type].price.toLocaleString('nl-NL')} munten. Kies een kamer in het overzicht om die in te richten.`);}
 };
 for(const [id,field]of [['floor-finish','floorFinish'],['wall-finish','wallFinish']])$(id).onchange=()=>{const value=$(id).value;transact(s=>{selectedRoom(s)[field]=value;});};
 function render(){const s=getState(),own=s.design.mode==='own',h=s.design.house,r=selectedRoom(s);$('house-navigation').hidden=!own;$('room-finishes').hidden=!own||h.view==='house';if(!own)$('building-panel').hidden=true;
  $('building-level').textContent=`Bouwlevel ${buildLevel(s)} · ${s.earnedCoins.toLocaleString('nl-NL')} verdiend`;
  options($('floor-select'),[...s.world.floors].sort((a,b)=>a.level-b.level).map(f=>[f.id,`${f.name} · ${s.world.rooms.filter(r=>r.floorId===f.id).length} kamer(s)`]),h.floorId);
  options($('house-room-select'),s.world.rooms.filter(r=>r.floorId===h.floorId).map(r=>[r.id,`${r.name} · ${r.width} × ${r.depth}`]),h.roomId);
  $('house-view').textContent=h.view==='house'?'Kamer inrichten':'Huisoverzicht';$('house-view').setAttribute('aria-pressed',String(h.view==='house'));
  $('room-size').textContent=own&&h.view==='house'?`${s.world.rooms.filter(r=>r.floorId===h.floorId).length} kamers op deze verdieping`:`${own?r.width:6} × ${own?r.depth:6} tegels`;
  $('floor-finish').value=r.floorFinish;$('wall-finish').value=r.wallFinish;
  $('tile-x').max=own?r.width:6;$('tile-y').max=own?r.depth:6;
  const type=$('build-type').value,spec=building[type],request={projectId:planId,anchorId:r.id,direction:$('build-direction').value,connection:$('build-connection').value};
  $('build-direction').disabled=type==='floor';$('build-connection').disabled=type==='floor';
  $('build-description').textContent=type==='floor'?`Een nieuwe verdieping met een lege overloop van ${spec.width} × ${spec.depth} en een trapverbinding. Bestaande kamers blijven staan.`:`${spec.width} × ${spec.depth} tegels naast ${r.name}. De deur of doorgang wordt automatisch op een vrije plek in de gedeelde wand gemaakt.`;
  let issue='';if(!built)try{planBuild(s,type,request);}catch(e){issue=e.message;}
  $('build-price').textContent=built?'✓ Dit bouwplan is uitgevoerd.':issue||`${spec.price.toLocaleString('nl-NL')} munten · er wordt één keer betaald.`;
  $('build-buy').disabled=built||!!issue||!own;$('build-buy').textContent=built?'Gebouwd':`Bouw voor ${spec.price.toLocaleString('nl-NL')} munten`;
  const links=s.world.doors.filter(d=>d.from===r.id||d.to===r.id).map(d=>{const to=s.world.rooms.find(x=>x.id===(d.from===r.id?d.to:d.from));return `${d.kind==='door'?'Deur':'Doorgang'} naar ${to.name}`;});
  const stairs=s.world.stairs.filter(t=>t.fromRoomId===r.id||t.toRoomId===r.id).map(t=>'Trap naar '+s.world.floors.find(f=>f.id===(t.fromRoomId===r.id?t.toFloorId:t.fromFloorId)).name);
  $('room-connections').textContent=[...links,...stairs].join(' · ')||'Startkamer. Bouw een kamer om een verbinding toe te voegen.';
 }
 return {render,resetPlan};
}
