// Herbruikbare SVG-kaart. Tekent data; kent geen leerlingopdrachten of regiomodellen.
import {LOCATIES,projecteer} from '../klimaatlocaties.mjs';
import {WERELDDATA as DATA} from './werelddata.mjs';
let volgnummer=0;
export function maakWereldkaart(host,{onSelect=()=>{}}={}) {
 const id=`atlas-${++volgnummer}`,ns='http://www.w3.org/2000/svg';
 const land=DATA.land.map(d=>`<path d="${d}"/>`).join('');
 let raster='';
 for(let lat=-60;lat<=60;lat+=30)raster+=`<path d="M0 ${(90-lat)*4}H1440"/><text x="12" y="${(90-lat)*4-8}">${lat===0?'Evenaar':Math.abs(lat)+'° '+(lat>0?'N':'Z')}</text>`;
 for(let lon=-120;lon<=120;lon+=60)raster+=`<path d="M${(lon+180)*4} 0V720"/>`;
 // Richting waarin de lucht beweegt: passaten naar evenaar/westen,
 // westenwinden naar pool/oosten, polaire oostenwinden naar evenaar/westen.
 let wind='';
 for(const [lat,dx,dy] of [[15,-58,26],[-15,-58,-26],[45,64,-24],[-45,64,24],[72,-50,20],[-72,-50,-20]]){
  for(const lon of [-150,-90,-30,30,90,150]){const p=projecteer([lon,lat]);wind+=`<path d="M${p.x-dx/2} ${p.y-dy/2}l${dx} ${dy}"/>`;}
 }
 host.innerHTML=`<svg xmlns="${ns}" viewBox="0 0 1440 720" tabindex="0" role="group" aria-label="Interactieve wereldkaart. Pijltjes verplaatsen; plus en min zoomen; Home toont de hele wereld.">
 <defs><clipPath id="${id}-land">${land}</clipPath><marker id="${id}-pijl" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#623d28" stroke-width="1.5"/></marker><pattern id="${id}-zee" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".65" fill="#6c9aa7" opacity=".15"/></pattern></defs>
 <rect x="0" y="0" width="1440" height="720" fill="#e5eff0"/><rect width="1440" height="720" fill="url(#${id}-zee)"/>
 <g fill="#eee9d8">${land}</g>
 <image data-map-layer="klimaat" href="beeld/assets/wereld-klimaat.png" width="1440" height="720" clip-path="url(#${id}-land)" preserveAspectRatio="none" style="image-rendering:pixelated"/>
 <image data-map-layer="regen" href="beeld/assets/wereld-neerslag.png" width="1440" height="720" preserveAspectRatio="none" style="image-rendering:pixelated" visibility="hidden"/>
 <g fill="none" stroke="#607b7f" stroke-width=".7" class="atlas-graticule">${raster}</g>
 <g fill="none" stroke="#526b65" stroke-width=".8" stroke-linejoin="round" opacity=".75">${land}</g>
 <g data-map-layer="wind" visibility="hidden"><rect x="0" y="344" width="1440" height="32" fill="#e7bc62" opacity=".4"/><path d="M0 360H1440" stroke="#8a5522" stroke-width="2" stroke-dasharray="9 8"/><g stroke="#623d28" stroke-width="3" marker-end="url(#${id}-pijl)" fill="none">${wind}</g><g font-family="Atkinson Hyperlegible,sans-serif" font-size="16" fill="#482b1e" paint-order="stroke" stroke="#fff9e6" stroke-width="5"><text x="35" y="339">ITCZ · schematische referentie</text><text x="550" y="295">Noordoostpassaat</text><text x="550" y="446">Zuidoostpassaat</text><text x="550" y="155">Westenwinden</text><text x="550" y="592">Westenwinden</text><text x="550" y="58">Polaire oostenwinden</text><text x="550" y="682">Polaire oostenwinden</text></g></g>
 <g class="atlas-ankers">${LOCATIES.map(p=>`<g data-anker="${p.id}"><line stroke="#634a21" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle r="3" fill="#634a21"/></g>`).join('')}</g><g class="atlas-markers">${LOCATIES.map(p=>{const q=projecteer(p.coord);return `<g role="button" tabindex="0" aria-label="${p.groep}: ${p.naam}, ${p.type}" aria-pressed="false" data-location="${p.id}" transform="translate(${q.x} ${q.y})"><title>${p.naam} · ${p.type}</title><rect x="-22" y="-22" width="44" height="44" rx="22" fill="#fff" stroke="#7a5a12" stroke-width="2"/><circle r="16" fill="#7a5a12"/><text text-anchor="middle" y="6" font-family="Atkinson Hyperlegible,sans-serif" font-weight="700" font-size="19" fill="#fff">${p.groep}</text></g>`}).join('')}</g></svg>`;
 const svg=host.querySelector('svg');
 let box={x:0,y:0,w:1440,h:720},selected=null;
 const layers={klimaat:true,regen:false,wind:false};
 function update(){
  if(!host.clientWidth || !host.clientHeight)return;
  const ratio=host.clientWidth/host.clientHeight;
  // Wereld blijft volledig zichtbaar; mobiele kaart bevat meer oceaan boven/onder.
  const h=Math.max(box.h,box.w/ratio),w=Math.max(box.w,box.h*ratio);
  box.x=w>=1440?(1440-w)/2:Math.max(0,Math.min(1440-w,box.x));
  box.y=h>=720?(720-h)/2:Math.max(0,Math.min(720-h,box.y));
  svg.setAttribute('viewBox',`${box.x} ${box.y} ${w} ${h}`);
  const unit=w/host.clientWidth;
  const bezet=[];
  svg.querySelectorAll('[data-location]').forEach(el=>{
   const p=LOCATIES.find(p=>p.id===el.dataset.location),q=projecteer(p.coord);
   let dx=0,dy=0;
   // Alleen de klikbare letter wijkt uit bij overlap; stip en leider houden de echte ligging.
   zoek:for(let r=0;r<=132;r+=22)for(let i=0;i<(r?16:1);i++){
    const a=i*Math.PI/8,tx=Math.cos(a)*r,ty=Math.sin(a)*r;
    if(bezet.every(b=>Math.hypot((q.x-b.x)/unit+tx,(q.y-b.y)/unit+ty)>=46)){dx=tx;dy=ty;break zoek;}
   }
   const x=q.x+dx*unit,y=q.y+dy*unit;bezet.push({x,y});
   el.setAttribute('transform',`translate(${x} ${y}) scale(${unit})`);
   const anker=svg.querySelector(`[data-anker="${p.id}"]`),line=anker.querySelector('line'),dot=anker.querySelector('circle');
   line.setAttribute('x1',q.x);line.setAttribute('y1',q.y);line.setAttribute('x2',x);line.setAttribute('y2',y);
   dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);dot.setAttribute('r',3*unit);
  });
  host.dispatchEvent(new CustomEvent('kaartzoom',{detail:1440/box.w}));
 }
 function actie(a){
  if(a==='reset')box={x:0,y:0,w:1440,h:720};
  else if(a==='in'||a==='uit'){
   const n=Math.max(180,Math.min(1440,box.w*(a==='in'?.7:1/.7))),f=n/box.w;
   box.x+=(box.w-n)/2;box.y+=(box.h-box.h*f)/2;box.w=n;box.h*=f;
  }else {const d=box.w*.16;box.x+=a==='links'?-d:a==='rechts'?d:0;box.y+=a==='boven'?-d:a==='onder'?d:0;}
  update();
 }
 function select(id){selected=id;svg.querySelectorAll('[data-location]').forEach(e=>{const active=e.dataset.location===id;e.setAttribute('aria-pressed',active);e.querySelector('rect').setAttribute('stroke-width',active?'4':'2');});}
 svg.addEventListener('click',e=>{const el=e.target.closest('[data-location]');if(el){select(el.dataset.location);onSelect(el.dataset.location);}});
 svg.addEventListener('keydown',e=>{
  const el=e.target.closest('[data-location]');
  if(el&&['Enter',' '].includes(e.key)){e.preventDefault();select(el.dataset.location);onSelect(el.dataset.location);return;}
  const a={ArrowLeft:'links',ArrowRight:'rechts',ArrowUp:'boven',ArrowDown:'onder','+':'in','=':'in','-':'uit',Home:'reset'}[e.key];
  if(a){e.preventDefault();actie(a);}
 });
 const pointers=new Map();let drag=null,pinch=null;
 svg.addEventListener('pointerdown',e=>{
  if(e.target.closest('[data-location]'))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});svg.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,bx:box.x,by:box.y};
  if(pointers.size===2){const [a,b]=[...pointers.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),box:{...box}};}
 });
 svg.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2&&pinch){const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);const w=Math.max(180,Math.min(1440,pinch.box.w*pinch.d/Math.max(1,d))),f=w/pinch.box.w;box={x:pinch.box.x+(pinch.box.w-w)/2,y:pinch.box.y+(pinch.box.h-pinch.box.h*f)/2,w,h:pinch.box.h*f};}
  else if(drag){const unit=svg.viewBox.baseVal.width/host.clientWidth;box.x=drag.bx-(e.clientX-drag.x)*unit;box.y=drag.by-(e.clientY-drag.y)*unit;}
  update();
 });
 function release(e){pointers.delete(e.pointerId);pinch=null;drag=null;if(pointers.size===1){const p=[...pointers.values()][0];drag={x:p.x,y:p.y,bx:box.x,by:box.y};}}
 svg.addEventListener('pointerup',release);svg.addEventListener('pointercancel',release);
 const observer=new ResizeObserver(update);observer.observe(host);update();
 return {actie,select,
  laag(id,aan){if(!(id in layers))return;layers[id]=aan;svg.querySelector(`[data-map-layer="${id}"]`).setAttribute('visibility',aan?'visible':'hidden');
   // Bij combinatie zijn klimaatzones bovenop neerslag halfdoorzichtig.
   const k=svg.querySelector('[data-map-layer=klimaat]'),r=svg.querySelector('[data-map-layer=regen]');
   if(layers.klimaat&&layers.regen){r.after(k);k.setAttribute('opacity','.55');}else{k.setAttribute('opacity','1');}
  },
  get geselecteerd(){return selected;},destroy(){observer.disconnect();host.replaceChildren();}
 };
}
