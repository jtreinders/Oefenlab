// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {START,groningenOffer,groningenIssue,groningenOwned,groningenActive,buyGroningen,setGroningenActive,groningenInstallIssue} from './groningen-finishes.js';
import {building,floorFinishes,wallFinishes,collectieAfwerking,hasAfwerking} from './config.js';
import {selectedRoom,planBuild,buildLevel} from './house.js';
import {buy} from './shop.js';
import {hasWestWindow} from './world.js';
import {roomShell} from './room-shell.js';
const $=id=>document.getElementById(id);
export function bindHouseUI({getState,transact,tell,navigate,clear}){
 const club=document.createElement('details');club.id='groningen-afwerking';
 const heading=document.createElement('summary');heading.textContent='FC Groningen-afwerking';
 const intro=document.createElement('p');intro.textContent='Vier losse aankopen voor je eigen Startkamer. Het vaste raam en het eigen groen-witte clubschild komen niet in je meubelinventaris.';
 const showroom=document.createElement('details'),showLabel=document.createElement('summary');showLabel.textContent='Voorbeeld bekijken zonder aankoop';showroom.append(showLabel);showroom.ontoggle=()=>{
  if(!showroom.open||showroom.querySelector('svg'))return;
  const room={id:'preview-groningen',x:0,y:0,width:6,depth:6,style:'cozy-nature',floorFinish:'oak',wallFinish:'cream',groningenFinishes:groningenOffer};
  const image=document.createElementNS('http://www.w3.org/2000/svg','svg');
  image.setAttribute('viewBox','40 -64 520 420');image.setAttribute('width','320');image.setAttribute('style','display:block;max-width:100%;height:auto');
  image.setAttribute('role','img');image.setAttribute('aria-label','Voorbeeld van het clubparket, de groen-witte wand, stadionraam en het eigen Groningen-schild');
  image.innerHTML=roomShell(room,{rooms:[room],doors:[]},'groningen-preview');showroom.append(image);
 };
 const rows=document.createElement('div');club.append(heading,intro,showroom,rows);$('room-finishes').after(club);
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
 for(const [id,field,kind]of [['floor-finish','floorFinish','floor'],['wall-finish','wallFinish','wall']])$(id).onchange=()=>{
  const value=$(id).value;
  transact(s=>{
   const r=selectedRoom(s);
   if(collectieAfwerking[value]&&!hasAfwerking(s,value))throw Error('Koop eerst deze afwerking.');
   if(value==='groningen'&&!groningenOwned(r,kind))throw Error('Koop eerst deze afwerking.');
   if(value!=='groningen')r[field]=value;
   if(groningenOwned(r,kind))setGroningenActive(s,r.id,kind,value==='groningen');
  });
 };
 $('window-finish').onchange=()=>{
  const value=$('window-finish').value;transact(s=>{
   const r=selectedRoom(s);
   if(value&&(!hasAfwerking(s,value)||collectieAfwerking[value]?.slot!=='window'))throw Error('Koop eerst dit uitzicht.');
   if(value&&!hasWestWindow(r,s.world))throw Error('Dit raam heeft een vrije buitenwand nodig.');
   if(value&&groningenActive(r,'window'))setGroningenActive(s,r.id,'window',false);
   if(value)r.windowFinish=value;else delete r.windowFinish;
  });
 };
 function render(){const s=getState(),own=s.design.mode==='own',h=s.design.house,r=selectedRoom(s);$('house-navigation').hidden=!own;$('room-finishes').hidden=!own||h.view==='house';if(!own)$('building-panel').hidden=true;
  club.hidden=!own||s.design.estate.view!=='house'||h.view!=='room'||r.id!==START;
  const activeClub=document.activeElement?.dataset.finish;
  rows.replaceChildren();
  if(!club.hidden)for(const [id,entry]of Object.entries(groningenOffer)){
   const row=document.createElement('p'),label=document.createElement('strong'),button=document.createElement('button'),message=document.createElement('span');
   const owned=groningenOwned(r,id), issue=groningenIssue(s,r.id,id);label.textContent=entry.name;
   button.className='ol-btn-ghost';button.type='button';button.dataset.finish=id;button.dataset.focus='buy:groningen:'+id;
   button.textContent=owned?'Gekocht':('Koop voor '+entry.price+' munten');button.disabled=!!issue;button.setAttribute('aria-label',owned?entry.name+' gekocht':'Koop '+entry.name+' voor '+entry.price+' munten');
   message.textContent=issue?' '+issue:'';message.id='groningen-status-'+id;button.setAttribute('aria-describedby',message.id);
   button.onclick=async()=>{const tx=await transact(next=>buyGroningen(next,r.id,id),{requiresVerifiedStorage:true});if(tx.ok)tell(entry.name+' gekocht voor '+entry.price+' munten. Meteen in je Startkamer aangebracht.');};
   row.append(label,' ',button,message);
   if(owned&&(id==='window'||id==='badge')){
    const active=groningenActive(r,id),swap=document.createElement('button'),why=active?'':groningenInstallIssue(s,r,id);
    swap.className='ol-btn-ghost';swap.type='button';swap.dataset.focus='finish-visible:'+id;swap.textContent=active?'Verwijder uit kamer':'Hang terug (gratis)';swap.disabled=!!why;
    swap.setAttribute('aria-label',(active?'Verwijder ':'Hang terug: ')+entry.name);swap.setAttribute('aria-describedby',message.id);
    swap.onclick=async()=>{const tx=await transact(next=>setGroningenActive(next,r.id,id,!active),{requiresVerifiedStorage:true});if(tx.ok)tell(active?entry.name+' opgeborgen. De aankoop blijft van jou.':entry.name+' gratis teruggeplaatst.');};
    if(why)message.textContent=' In bezit. '+why;row.append(' ',swap);
   }
   rows.append(row);
   if(activeClub===id&&!button.disabled)button.focus({preventScroll:true});
  }
  $('building-level').textContent=`Bouwlevel ${buildLevel(s)} · ${s.earnedCoins.toLocaleString('nl-NL')} verdiend`;
  options($('floor-select'),[...s.world.floors].sort((a,b)=>a.level-b.level).map(f=>[f.id,`${f.name} · ${s.world.rooms.filter(r=>r.floorId===f.id).length} kamer(s)`]),h.floorId);
  options($('house-room-select'),s.world.rooms.filter(r=>r.floorId===h.floorId).map(r=>[r.id,`${r.name} · ${r.width} × ${r.depth}`]),h.roomId);
  $('house-view').textContent=h.view==='house'?'Kamer inrichten':'Huisoverzicht';$('house-view').setAttribute('aria-pressed',String(h.view==='house'));
  $('room-size').textContent=own&&h.view==='house'?`${s.world.rooms.filter(r=>r.floorId===h.floorId).length} kamers op deze verdieping`:`${own?r.width:6} × ${own?r.depth:6} tegels`;
  for(const [id,source,key]of [['floor-finish',floorFinishes,'floor'],['wall-finish',wallFinishes,'wall']]){
   const choices=Object.entries(source).filter(([id])=>!collectieAfwerking[id]||hasAfwerking(s,id));
   if(groningenOwned(r,key))choices.push(['groningen',groningenOffer[key].name]);
   options($(id),choices,groningenActive(r,key)?'groningen':r[key+'Finish']);
  }
  const views=Object.entries(collectieAfwerking).filter(([id,f])=>f.slot==='window'&&hasAfwerking(s,id)).map(([id,f])=>[id,f.name]);
  options($('window-finish'),[['','Standaarduitzicht'],...views],r.windowFinish??'');
  $('window-finish').disabled=!hasWestWindow(r,s.world);$('window-keuze').hidden=!views.length;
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
