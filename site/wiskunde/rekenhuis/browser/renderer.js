// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {objectHitPolygon} from './hit-geometry.js';
import {resolveVisual} from './visual-resolver.js';
import {product} from './config.js';
import {footprint,project,fits} from './world.js';
import {roomShell,presentationRoom} from './room-shell.js';
const ns='http://www.w3.org/2000/svg';
const points=coordinates=>coordinates.map(([x,y])=>`${x},${y}`).join(' ');
export function floorPolygon(x,y,w=1,d=1){return points([[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([a,b])=>{const p=project(a,b);return [p.x,p.y];}));}
export function assetView(item,rotation,frame=0){return item.visual.animation?.frames?.[frame]?.[rotation]??item.visual.views[rotation];}
export function thumbnail(item,rotation=0,profile='standard',visualOptions={}){
 const [w,d]=footprint(item,rotation),v=resolveVisual(item,rotation,profile,visualOptions);
 let x=-40*d-18,y=-item.height-18,right=40*w+18,bottom=20*(w+d)+18;
 // Bijgesneden profielen kunnen een eigen schaduwmarge hebben. Oude kaarten blijven gelijk.
 if(v.anchor!==item.visual.anchor||v.size!==item.visual.size){x=Math.min(x,-v.anchor.x-4);y=Math.min(y,-v.anchor.y-4);right=Math.max(right,v.size.width-v.anchor.x+4);bottom=Math.max(bottom,v.size.height-v.anchor.y+4);}
 return `<svg viewBox="${x} ${y} ${right-x} ${bottom-y}" aria-hidden="true"><image preserveAspectRatio="none" href="${v.href}" x="${-v.anchor.x}" y="${-v.anchor.y}" width="${v.size.width}" height="${v.size.height}"/></svg>`;
}
// Een gedeeltelijke dieptevolgorde op basis van LOGISCHE voetafdrukken, niet SVG-pixels.
export function orderedInstances(inventory){
 const placed=inventory.filter(i=>i.placement);
 const layer=i=>({wall:0,floor:1,furniture:2}[product(i.catalogId).layer]??2);
 const furniture=placed.filter(i=>layer(i)===2),edges=new Map(furniture.map(i=>[i.id,[]])),counts=new Map(furniture.map(i=>[i.id,0]));
 for(const a of furniture)for(const b of furniture){if(a===b)continue;const p=a.placement,q=b.placement,[w,d]=footprint(product(a.catalogId),p.rotation),[bw,bd]=footprint(product(b.catalogId),q.rotation);
  if((p.x+w<=q.x&&p.y<q.y+bd)||(p.y+d<=q.y&&p.x<q.x+bw)){edges.get(a.id).push(b);counts.set(b.id,counts.get(b.id)+1);}
 }
 const compare=(a,b)=>(a.placement.x+a.placement.y)-(b.placement.x+b.placement.y)||a.id.localeCompare(b.id);
 const ready=furniture.filter(i=>counts.get(i.id)===0).sort(compare),sorted=[];
 while(ready.length){const item=ready.shift();sorted.push(item);for(const next of edges.get(item.id)){counts.set(next.id,counts.get(next.id)-1);if(counts.get(next.id)===0){ready.push(next);ready.sort(compare);}}}
 // Alleen bij ongeldige/cyclische invoer is deze deterministische terugval nodig.
 const seen=new Set(sorted.map(i=>i.id));
 return [...placed.filter(i=>layer(i)<2).sort((a,b)=>layer(a)-layer(b)||compare(a,b)),...sorted,...furniture.filter(i=>!seen.has(i.id)).sort(compare)];
}
function roomSvg(style){
 const dark=style==='hardcore-gaming',wall=dark?'#41464a':'#e6dfce',side=dark?'#30363b':'#f0eade',floor=dark?'#696763':'#c6a27b',ink=dark?'#151b20':'#8c6b4d';
 let boards='';
 for(let row=0;row<15;row++){const y=row*.4,a=project(0,y),b=project(6,y);boards+=`<path d="M${a.x} ${a.y} L${b.x} ${b.y}" stroke="${ink}" stroke-opacity=".3" stroke-width=".65"/>`;
  for(let n=0;n<3;n++){const x=.2+((row*1.7+n*2)%5.8),p=project(x,y),q=project(x,Math.min(6,y+.4));boards+=`<path d="M${p.x} ${p.y}L${q.x} ${q.y}" stroke="${ink}" stroke-opacity=".25" stroke-width=".7"/>`;}
  for(let line=1;line<4;line++){const a=project(.05,y+line*.08),b=project(5.95,y+line*.08);boards+=`<path d="M${a.x} ${a.y} Q${(a.x+b.x)/2+9} ${(a.y+b.y)/2-2} ${b.x} ${b.y}" fill="none" stroke="${dark?'#d1c9ba':'#f1d5ac'}" stroke-opacity=".25" stroke-width=".5"/>`;}
 }
 return `<defs>
  <linearGradient id="room-wall" x2="1" y2="1"><stop stop-color="${wall}"/><stop offset="1" stop-color="${side}"/></linearGradient>
  <linearGradient id="window-sky" x2="0" y2="1"><stop stop-color="${dark?'#adc0c9':'#c9e4dc'}"/><stop offset="1" stop-color="#f6eee0"/></linearGradient>
  <linearGradient id="floor-shade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#4d3324" stop-opacity=".15"/></linearGradient>
  <clipPath id="floor-clip"><polygon points="300,100 540,220 300,340 60,220"/></clipPath>
  <clipPath id="window-clip"><path d="M263 -2 L164 47 L164 126 L263 77 Z"/></clipPath>
 </defs>
 <ellipse cx="302" cy="282" rx="246" ry="96" fill="#132334" opacity=".06"/>
 <path d="M60 220L300 340L540 220V235L300 355L60 235Z" fill="${dark?'#272d32':'#9a7654'}"/>
 <path d="M300 -45L60 75V220L300 100Z" fill="url(#room-wall)" stroke="${dark?'#23292e':'#d9d0be'}"/>
 <path d="M300 -45L540 75V220L300 100Z" fill="${side}" stroke="${dark?'#23292e':'#d9d0be'}"/>
 ${dark?'<path d="M302 -30L530 84M310 73L530 183" stroke="#8e2728" stroke-width="3"/><path d="M310 0L530 110" stroke="#596168" stroke-width=".8"/>':'<path d="M310 58L530 168M310 70L530 180M310 82L530 192" stroke="#d2c9b8" stroke-width=".6"/>'}
 <path d="M263 -2L164 47V126L263 77Z" fill="#fff" stroke="${dark?'#242b30':'#faf7ef'}" stroke-width="12" stroke-linejoin="round"/>
 <g clip-path="url(#window-clip)"><rect x="158" y="-8" width="110" height="150" fill="url(#window-sky)"/><circle cx="243" cy="19" r="13" fill="#fff6cf"/><path d="M150 85Q195 32 224 65T280 51V150H150Z" fill="#abc0a4"/><path d="M150 107Q196 67 222 99T280 80V155H150Z" fill="#6e9275"/><path d="M177 107V75m-7 5l7-15 7 8m60 42V75m-9 14l9-24 10 13" stroke="#436c59" stroke-width="5" fill="none"/></g>
 <path d="M214 23V101M164 87L263 38" stroke="${dark?'#3b444b':'#fffdf4'}" stroke-width="4"/><path d="M158 130L265 77L275 82L167 136Z" fill="${dark?'#677078':'#c7b597'}"/>
 <polygon points="300,100 540,220 300,340 60,220" fill="${floor}"/>
 <g clip-path="url(#floor-clip)">${boards}<polygon points="300,100 540,220 300,340 60,220" fill="url(#floor-shade)"/><path d="M169 138L272 87L444 258L343 309Z" fill="${dark?'#fff':'#fff3c9'}" opacity=".09"/></g>
 <path d="M63 215L300 96L537 215" fill="none" stroke="${dark?'#69747b':'#faf7ed'}" stroke-width="7"/><path d="M63 216L300 98L537 216" fill="none" stroke="${dark?'#20272d':'#c4b699'}" stroke-width="1"/>
 <path d="M300 -44L60 76M300 -44L540 76" stroke="${dark?'#717a7f':'#fffaf0'}" stroke-width="4"/>
 <path d="M300 341L540 221" stroke="${dark?'#8b9295':'#e2c5a1'}" stroke-width="2"/>`;
}
export function renderScene(svg,board,{style,roomId='room-1',selected=null,rotation=0,preview=null,camera,showGrid=false,cell={x:0,y:0},paused=false,profile='standard',vector=false,visualResolver=resolveVisual,architectureResolver=null}={}){
 const active=document.activeElement?.getAttribute('data-instance');
 const activeTile=document.activeElement?.closest('svg')===svg&&document.activeElement.dataset.x!==undefined?{x:document.activeElement.dataset.x,y:document.activeElement.dataset.y}:null;
 const room=board.world.rooms.find(r=>r.id===roomId),w=room.width,d=room.depth;
 svg.setAttribute('viewBox',`${300-d*40-100} -95 ${40*(w+d)+200} ${20*(w+d)+280}`);
 const urban=profile==='urban-trial'&&['cozy-nature','urban-street'].includes(style);
 const architecture=architectureResolver?architectureResolver(room,board.world,'room',profile):profile==='gaming-trial'&&style==='hardcore-gaming'||urban||profile==='cozy-trial'&&style==='cozy-nature'
  ?roomShell(presentationRoom(room,profile,style),board.world,'room',profile)
  :room.x===undefined?roomSvg(style):roomShell(room,board.world);
 svg.innerHTML=`<g id="scene" transform="translate(${camera.x} ${camera.y}) translate(300 160) scale(${camera.zoom}) translate(-300 -160)">${architecture}<g id="tiles"></g><g id="objects"></g><g id="placement-preview" pointer-events="none"></g></g>`;
 const scene=svg.querySelector('#scene');
 scene.classList.toggle('animations-paused',paused);
 const make=(tag,attrs,parent)=>{const el=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el;};
 const tiles=svg.querySelector('#tiles'),instance=board.inventory.find(i=>i.id===selected);
 for(let y=0;y<d;y++)for(let x=0;x<w;x++){
  const valid=instance&&fits(board,instance,roomId,x,y,rotation);
  make('polygon',{points:floorPolygon(x,y),class:`tile${showGrid?' grid-visible':''}${showGrid&&instance?(valid?' can-place':' cannot-place'):''}`,role:'button',tabindex:x===cell.x&&y===cell.y?'0':'-1','aria-label':`Vloertegel ${x+1}, ${y+1}`,'data-x':x,'data-y':y},tiles);
 }
 const objects=svg.querySelector('#objects');
 for(const i of orderedInstances(board.inventory.filter(i=>i.placement?.roomId===roomId))){
  const item=product(i.catalogId),p=i.placement,v=visualResolver(item,p.rotation,profile,{vector}),origin=project(p.x,p.y),[w,d]=footprint(item,p.rotation),h=item.height;
  const g=make('g',{'data-instance':i.id,'data-catalog':i.catalogId,class:'furniture'+(selected===i.id?' selected':'')+(i.powered===false?' powered-off':' powered-on'),role:'button',tabindex:'0','aria-label':`${item.name}, kolom ${p.x+1}, rij ${p.y+1}. Kies om te verplaatsen.`, 'aria-pressed':String(selected===i.id)},objects);
  const a=project(p.x,p.y),b=project(p.x+w,p.y),c=project(p.x+w,p.y+d),e=project(p.x,p.y+d);
  make('polygon',{points:objectHitPolygon(item,p),class:'object-hit'},g);
  make('polygon',{points:floorPolygon(p.x,p.y,w,d),class:'selection-ring'},g);
  if(item.visual.animation?.kind==='light')make('ellipse',{cx:(a.x+c.x)/2,cy:(a.y+c.y)/2,rx:42,ry:21,class:'light-glow',fill:profile==='gaming-trial'&&style==='hardcore-gaming'?'#ff3947':style==='hardcore-gaming'?'#f5fcff':'#ffe3a0'},g);

  make('image',{preserveAspectRatio:'none',href:v.href,x:origin.x-v.anchor.x,y:origin.y-v.anchor.y,width:v.size.width,height:v.size.height,'pointer-events':'none',class:'object-image'},g);
  if(profile==='gaming-trial'&&item.id==='gaming-led'){const center=project(p.x+.5,p.y+.5);for(const width of [12,5,1.5])make('path',{d:`M${center.x} ${center.y-10}V${center.y-102}`,fill:'none',stroke:width===1.5?'#ffd0d5':'#ff3947','stroke-width':width,class:'light-glow'},g);}
 }
 if(instance&&preview){const item=product(instance.catalogId),v=visualResolver(item,rotation,profile,{vector}),[w,d]=footprint(item,rotation),origin=project(preview.x,preview.y),group=svg.querySelector('#placement-preview');
  make('polygon',{points:floorPolygon(preview.x,preview.y,w,d),class:'ghost-base '+(preview.valid?'is-valid':'is-invalid')},group);
  make('image',{preserveAspectRatio:'none',href:v.href,x:origin.x-v.anchor.x,y:origin.y-v.anchor.y,width:v.size.width,height:v.size.height,opacity:'.52'},group);
  const center=project(preview.x+w/2,preview.y+d/2);const label=make('text',{x:center.x,y:center.y+5,'text-anchor':'middle',class:'placement-symbol'},group);label.textContent=preview.valid?'✓':'×';
 }
 if(active) [...svg.querySelectorAll('[data-instance]')].find(el=>el.dataset.instance===active)?.focus({preventScroll:true});
 else if(activeTile)svg.querySelector(`[data-x="${activeTile.x}"][data-y="${activeTile.y}"]`)?.focus({preventScroll:true});
}
