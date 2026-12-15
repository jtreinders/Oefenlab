// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {resolveVisual} from './visual-resolver.js';
import {product} from './config.js';
import {areaTypes} from './estate-config.js';
import {outdoorItems,estateBounds,homeRooms,intersects,fitsOutdoor,bridgePond} from './estate.js';
import {project,footprint} from './world.js';
import {floorPolygon} from './renderer.js';
import {gevelSvg} from './landgoed-gevel.js';
import {grasDefinities} from './landgoed-gras.js';
import {floorContent} from './house-renderer.js';
import {placementLocked,parkingCar} from './parkeren.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pts=ps=>ps.map(p=>p.join(',')).join(' ');
export function estateViewBox(s){const r=estateBounds(s),corners=[[r.x,r.y],[r.x+r.width,r.y],[r.x+r.width,r.y+r.depth],[r.x,r.y+r.depth]].map(([x,y])=>project(x,y));const x=Math.min(...corners.map(p=>p.x))-100,y=Math.min(...corners.map(p=>p.y))-210;return {x,y,width:Math.max(...corners.map(p=>p.x))-x+100,height:Math.max(...corners.map(p=>p.y))-y+120};}
export function orderedDrawables(items){
 const edges=new Map(items.map(a=>[a,[]])),counts=new Map(items.map(a=>[a,0]));
 for(const a of items)for(const b of items){if(a===b)continue;const p=a.rect,q=b.rect;if(b.above===a.id||(p.x+p.width<=q.x&&p.y<q.y+q.depth)||(p.y+p.depth<=q.y&&p.x<q.x+q.width)){edges.get(a).push(b);counts.set(b,counts.get(b)+1);}}
 const compare=(a,b)=>a.rect.x+a.rect.y-b.rect.x-b.rect.y||a.id.localeCompare(b.id),ready=items.filter(a=>!counts.get(a)).sort(compare),result=[];
 while(ready.length){const a=ready.shift();result.push(a);for(const b of edges.get(a)){counts.set(b,counts.get(b)-1);if(!counts.get(b)){ready.push(b);ready.sort(compare);}}}
 const seen=new Set(result),remaining=items.filter(a=>!seen.has(a)).sort(compare);
 for(const a of remaining){
  if(seen.has(a))continue;
  // Belendende voorwerpen kunnen een kring maken in de dieptevolgorde.
  // Teken ook dan eerst het water waar een brug overheen ligt.
  if(a.above){
   const base=remaining.find(b=>b.id===a.above);
   if(base&&!seen.has(base)){result.push(base);seen.add(base);}
  }
  result.push(a);seen.add(a);
 }
 return result;
}
function image(item,p,phase,opacity=1,profile='standard',zonderDak=false){const o=project(p.x,p.y),v=resolveVisual(item,p.rotation,profile,{phase});if(zonderDak&&item.id==='sport-stand'&&phase===3)v.href=`assets/landgoed/tribune-open-${p.rotation}.webp`;return `<image preserveAspectRatio="none" class="object-image" href="${v.href}" x="${o.x-v.anchor.x}" y="${o.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}" opacity="${opacity}" pointer-events="none"/>`;}
function instanceSvg(i,selected,profile,zonderDak,s){const item=product(i.catalogId),p=i.placement,[w,d]=footprint(item,p.rotation),a=project(p.x,p.y),b=project(p.x+w,p.y),c=project(p.x+w,p.y+d),e=project(p.x,p.y+d),h=item.height;
 const occupied=parkingCar(s,i.id);
 const parcel=s.estate.parcels.find(z=>p.x>=z.x&&p.x<z.x+z.width&&p.y>=z.y&&p.y<z.y+z.depth);
 const location=parcel?`, ${esc(parcel.name)}, kolom ${p.x-parcel.x+1}, rij ${p.y-parcel.y+1}`:'';
 const phase=i.projectId?`, bouwfase ${i.phase} van ${item.stages.length}: ${esc(item.stages[i.phase-1].name)}`:'';
 const label=esc(item.name)+location+phase+(occupied?', bezet. Kies voor parkeerbediening':'. Kies om te verplaatsen');
 let out=`<g ${occupied?'data-garage-bezet="true" ':''}data-instance="${esc(i.id)}" data-catalog="${item.id}" class="furniture${selected===i.id?' selected':''}${i.powered===false?' powered-off':' powered-on'}" role="button" tabindex="0" aria-pressed="${selected===i.id}" aria-label="${label}"><polygon class="object-hit" points="${pts([[a.x,a.y-h],[b.x,b.y-h],[c.x,c.y-h],[c.x,c.y],[e.x,e.y],[e.x,e.y-h]])}"/><polygon class="selection-ring" points="${floorPolygon(p.x,p.y,w,d)}"/>`;
 if(item.visual.animation)out+=`<ellipse class="light-glow" cx="${(a.x+c.x)/2}" cy="${(a.y+c.y)/2}" rx="32" ry="16" fill="#ffe2a0"/>`;
 out+=image(item,p,i.phase??1,1,profile,zonderDak);if(i.projectId)out+=`<text class="project-phase" x="${c.x}" y="${c.y+10}" text-anchor="middle">${i.phase}/${item.stages.length} · ${esc(item.stages[i.phase-1].name)}</text>`;return out+'</g>';
}
export function renderEstate(svg,s,{camera,selected=null,rotation=0,preview=null,cell={x:0,y:0},draft=null,panMode=false,profile='standard',gevel=false,zonderTribunedak=false}={}){
 const active=document.activeElement,focus=active?.dataset.instance,tile=active?.closest('svg')===svg&&active.dataset.x!==undefined?{x:active.dataset.x,y:active.dataset.y}:null,box=estateViewBox(s),r=estateBounds(s),zone=s.estate.parcels.find(p=>p.id===s.design.estate.zoneId),items=outdoorItems(s),chosen=items.find(i=>i.id===selected)??draft;
 svg.setAttribute('viewBox',`${box.x} ${box.y} ${box.width} ${box.height}`);
 const buitenPalet=profile==='standard';
 let content=`<defs><pattern id="estate-grass" width="79" height="53" patternUnits="userSpaceOnUse"><rect width="79" height="53" fill="${profile==='cozy-trial'?'#58ad32':'#b7c999'}"/><path d="M5 13l1-2 2 3m24 11l1-3 2 4m27-21l1-2 1 3M16 43l2-3 1 4m32 2l1-2 2 3M73 31l1-2 2 2M39 8l1-2 1 3" fill="none" stroke="${profile==='cozy-trial'?'#83cc45':'#90a477'}" stroke-width=".5" opacity=".5"/></pattern>${buitenPalet?grasDefinities:''}</defs>`;
 for(const p of s.estate.parcels){
  const center=project(p.x+p.width/2,p.y+.6),polygon=floorPolygon(p.x,p.y,p.width,p.depth);
  content+=`<polygon points="${polygon}" fill="url(#${buitenPalet?'landgoed-gras':'estate-grass'})" class="parcel-boundary${p.id===zone.id?' current':''}" data-parcel="${esc(p.id)}"/>`;
  if(buitenPalet)content+=`<polygon points="${polygon}" fill="url(#grasstructuur)" pointer-events="none" aria-hidden="true"/>`;
  content+=`<text class="parcel-label" x="${center.x}" y="${center.y}" text-anchor="middle">${esc(p.name)} · ${esc(areaTypes[p.kind].name)}</text>`;
 }
 // Slechts één werkzone krijgt tegelknoppen, ook als het hele perceel zichtbaar is.
 const show=!!chosen&&!panMode&&!placementLocked(s,chosen.id);
 for(let y=zone.y;y<zone.y+zone.depth;y++)for(let x=zone.x;x<zone.x+zone.width;x++){const valid=show&&fitsOutdoor(s,chosen,x,y,rotation);content+=`<polygon points="${floorPolygon(x,y)}" class="tile${show?' grid-visible '+(valid?'can-place':'cannot-place'):''}" role="button" tabindex="${x===cell.x&&y===cell.y?'0':'-1'}" aria-label="Buitentegel ${x-zone.x+1}, ${y-zone.y+1}" data-x="${x}" data-y="${y}"/>`;}
 const visible={x:r.x-3,y:r.y-3,width:r.width+6,depth:r.depth+6},drawables=[],ground=[];
 for(const i of items.filter(i=>i.placement)){const item=product(i.catalogId),p=i.placement,[width,depth]=footprint(item,p.rotation),rect={x:p.x,y:p.y,width,depth};if(s.design.estate.focus==='zone'&&!intersects(visible,rect))continue;const entry={id:i.id,rect,above:bridgePond(items,i)?.id,svg:instanceSvg(i,selected,profile,zonderTribunedak,s)};(item.layer==='floor'?ground:drawables).push(entry);}
 const homes=homeRooms(s),minX=Math.min(...homes.map(r=>r.x)),minY=Math.min(...homes.map(r=>r.y)),maxX=Math.max(...homes.map(r=>r.x+r.width)),maxY=Math.max(...homes.map(r=>r.y+r.depth)),homeRect={x:minX,y:minY,width:maxX-minX,depth:maxY-minY};
 if(s.design.estate.focus==='all'||intersects(visible,homeRect)){const groundFloor=s.world.floors.find(f=>f.level===0),homeState={...s,design:{...s.design,house:{...s.design.house,floorId:groundFloor.id}}};drawables.push({id:'home',rect:homeRect,svg:gevel?gevelSvg(homes):floorContent(homeState,'estate-home',profile)});}
 content+=ground.map(i=>i.svg).join('')+orderedDrawables(drawables).map(i=>i.svg).join('');
 if(chosen&&preview&&!placementLocked(s,chosen.id)){const item=product(chosen.catalogId),[w,d]=footprint(item,rotation),p={x:preview.x,y:preview.y,rotation},c=project(p.x+w/2,p.y+d/2);content+=`<g pointer-events="none"><polygon class="ghost-base ${preview.valid?'is-valid':'is-invalid'}" points="${floorPolygon(p.x,p.y,w,d)}"/>${image(item,p,chosen.phase??1,.5,profile)}<text class="placement-symbol" x="${c.x}" y="${c.y+5}" text-anchor="middle">${preview.valid?'✓':'×'}</text></g>`;}
 svg.innerHTML=`<g id="scene" class="${s.design.paused||document.hidden?'animations-paused':''}" transform="translate(${camera.x} ${camera.y}) translate(300 160) scale(${camera.zoom}) translate(-300 -160)">${content}</g>`;
 if(focus)[...svg.querySelectorAll('[data-instance]')].find(el=>el.dataset.instance===focus)?.focus({preventScroll:true});else if(tile)svg.querySelector(`[data-x="${tile.x}"][data-y="${tile.y}"]`)?.focus({preventScroll:true});
}
