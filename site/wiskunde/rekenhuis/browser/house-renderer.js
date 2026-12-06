// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {resolveVisual} from './visual-resolver.js';
import {product} from './config.js';
import {project,footprint} from './world.js';
import {orderedInstances,floorPolygon} from './renderer.js';
import {roomShell,presentationRoom} from './room-shell.js';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function floorBounds(world,floorId){
 const rooms=world.rooms.filter(r=>r.floorId===floorId),points=rooms.flatMap(r=>[[r.x,r.y],[r.x+r.width,r.y],[r.x+r.width,r.y+r.depth],[r.x,r.y+r.depth]].map(([x,y])=>project(x,y)));
 const left=Math.min(...points.map(p=>p.x))-55,top=Math.min(...points.map(p=>p.y))-185,right=Math.max(...points.map(p=>p.x))+55,bottom=Math.max(...points.map(p=>p.y))+75;
 return {x:left,y:top,width:right-left,height:bottom-top};
}
export function floorContent(state,prefix='house',profile='standard'){
 const {floorId,roomId}=state.design.house,rooms=state.world.rooms.filter(r=>r.floorId===floorId).sort((a,b)=>(a.x+a.y)-(b.x+b.y));
 let content='';
 for(const [index,r]of rooms.entries()){
  const dx=(r.x-r.y)*40,dy=(r.x+r.y)*20,inventory=state.inventory.filter(i=>i.placement?.roomId===r.id);
  content+=`<g transform="translate(${dx} ${dy})" class="house-room" data-rendered-room="${escape(r.id)}">${roomShell(presentationRoom(r,profile),state.world,prefix+'-'+index,profile)}`;
  for(const i of orderedInstances(inventory)){const item=product(i.catalogId),p=i.placement,o=project(p.x,p.y),v=resolveVisual(item,p.rotation,profile);content+=`<image preserveAspectRatio="none" href="${v.href}" x="${o.x-v.anchor.x}" y="${o.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}" pointer-events="none"/>`;}
  content+=`</g>`;
 }
 for(const r of rooms){const dx=(r.x-r.y)*40,dy=(r.x+r.y)*20,center=project(r.width/2,r.depth/2),stairs=state.world.stairs.some(t=>t.fromRoomId===r.id||t.toRoomId===r.id);
  content+=`<g transform="translate(${dx} ${dy})" data-house-room="${escape(r.id)}" role="button" tabindex="0" aria-label="Richt ${escape(r.name)} in, ${r.width} bij ${r.depth} tegels"><polygon points="${floorPolygon(0,0,r.width,r.depth)}" class="house-hit${r.id===roomId?' current':''}"/><g pointer-events="none"><rect x="${center.x-70}" y="${center.y-15}" width="140" height="${stairs?49:31}" rx="8" fill="#fffffff0"/><text x="${center.x}" y="${center.y+5}" text-anchor="middle" class="house-label">${escape(r.name)}</text>${stairs?`<text x="${center.x}" y="${center.y+24}" text-anchor="middle" class="house-stairs">↕ Trapverbinding</text>`:''}</g></g>`;
 }
 return content;
}
export function renderHouse(svg,state,camera,profile='standard'){
 const active=document.activeElement?.dataset.houseRoom,b=floorBounds(state.world,state.design.house.floorId);
 svg.setAttribute('viewBox',`${b.x} ${b.y} ${b.width} ${b.height}`);
 svg.innerHTML=`<g id="scene" transform="translate(${camera.x} ${camera.y}) translate(300 160) scale(${camera.zoom}) translate(-300 -160)">${floorContent(state,'house',profile)}</g>`;
 if(active)[...svg.querySelectorAll('[data-house-room]')].find(el=>el.dataset.houseRoom===active)?.focus({preventScroll:true});
}
