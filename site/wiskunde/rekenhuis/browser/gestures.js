// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {unproject} from './world.js';
export const boundedCamera=(c,limits={x:220,y:180})=>({x:Math.max(-limits.x,Math.min(limits.x,c.x)),y:Math.max(-limits.y,Math.min(limits.y,c.y)),zoom:Math.max(limits.minZoom??.7,Math.min(limits.maxZoom??2.5,c.zoom))});
// Raakknoppen reageren op loslaten, ook als de browser na slepen geen compatibiliteitsklik maakt.
// Hertekenen kan een andere knop onder de vinger zetten: onderdruk de nakomende
// native touchklik ongeacht het doel. Een nieuwe aanraking wist deze onderdrukking.
// Toetsenbord- en muisklikken blijven normaal.
export function bindTouchActions(container){
 const starts=new Map();let handled=null;
 container.addEventListener('pointerdown',e=>{const button=e.target.closest('button');if(e.pointerType==='touch'&&e.isPrimary)handled=null;if(e.pointerType==='touch'&&e.isPrimary&&button&&!button.disabled)starts.set(e.pointerId,{button,x:e.clientX,y:e.clientY});},true);
 container.addEventListener('pointercancel',e=>starts.delete(e.pointerId),true);
 container.addEventListener('pointerup',e=>{const start=starts.get(e.pointerId);starts.delete(e.pointerId);if(!start||start.button!==e.target.closest('button')||start.button.disabled||Math.hypot(e.clientX-start.x,e.clientY-start.y)>8)return;e.preventDefault();handled={until:performance.now()+600};start.button.click();},true);
 container.addEventListener('click',e=>{const fromTouch=e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents;if(e.isTrusted&&fromTouch&&e.detail>0&&handled&&performance.now()<handled.until){e.preventDefault();e.stopImmediatePropagation();}},true);
}
export function bindGestures(svg,api){
 const clamp=c=>api.boundCamera?api.boundCamera(c):boundedCamera(c);
 const zoomClamp=z=>{const r=api.zoomRange?.()??{min:.7,max:2.5};return Math.max(r.min,Math.min(r.max,z));};
 const pointers=new Map();let gesture=null;
 function point(event,scene=false){const p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const matrix=(scene?svg.querySelector('#scene'):svg).getScreenCTM();return p.matrixTransform(matrix.inverse());}
 function logical(event){const p=point(event,true);return unproject(p.x,p.y);}
 function startPinch(){const [a,b]=[...pointers.values()],mid={clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2},p=point(mid),c=api.camera();gesture={kind:'pinch',distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)),camera:{...c},anchor:{x:(p.x-300-c.x)/c.zoom+300,y:(p.y-160-c.y)/c.zoom+160}};api.preview(null);}
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.pointerType==='mouse')return;e.preventDefault();pointers.set(e.pointerId,e);svg.setPointerCapture(e.pointerId);
  if(pointers.size===2){startPinch();return;}
  if(pointers.size>2)return;
  const hit=e.target.closest('[data-instance]')?.dataset.instance,root=point(e);
  if(hit&&!api.panMode()){api.select(hit);const p=api.placement(hit);gesture={kind:'object',hit,initial:logical(e),placement:{...p},start:e,moved:false};}
  else gesture={kind:'floor',initial:root,camera:{...api.camera()},start:e,moved:false,tile:e.target.closest('[data-x]')?.dataset,roomId:e.target.closest('[data-house-room]')?.dataset.houseRoom};
 });
 svg.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId)){if(api.selected()&&!api.panMode()){const p=logical(e);api.preview({x:Math.floor(p.x),y:Math.floor(p.y)});}return;}
  pointers.set(e.pointerId,e);if(!gesture)return;
  if(gesture.kind==='pinch'&&pointers.size>=2){const [a,b]=[...pointers.values()],mid=point({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2}),z=zoomClamp(gesture.camera.zoom*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/gesture.distance);api.setCamera(clamp({zoom:z,x:mid.x-300-(gesture.anchor.x-300)*z,y:mid.y-160-(gesture.anchor.y-160)*z}));return;}
  if(!['object','floor'].includes(gesture.kind))return;
  if(Math.hypot(e.clientX-gesture.start.clientX,e.clientY-gesture.start.clientY)>6)gesture.moved=true;
  if(!gesture.moved)return;
  if(gesture.kind==='object'){const p=logical(e);api.preview({x:Math.round(gesture.placement.x+p.x-gesture.initial.x),y:Math.round(gesture.placement.y+p.y-gesture.initial.y)});}
  else{const p=point(e);api.setCamera(clamp({...gesture.camera,x:gesture.camera.x+p.x-gesture.initial.x,y:gesture.camera.y+p.y-gesture.initial.y}));}
 });
 function end(e,cancelled=false){
  if(!pointers.has(e.pointerId))return;const g=gesture;pointers.delete(e.pointerId);if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);
  if(g?.kind==='pinch'){gesture={kind:'ignore'};if(!pointers.size)api.cameraDone();return;}
  if(pointers.size)return;
  if(!cancelled&&g?.kind==='object'&&g.moved)api.drop();
  else if(!cancelled&&g?.kind==='floor'&&!g.moved&&g.roomId)api.openRoom(g.roomId);
  else if(!cancelled&&g?.kind==='floor'&&!g.moved&&!api.panMode()&&g.tile)api.choose(Number(g.tile.x),Number(g.tile.y));
  else if(g?.moved||g?.kind==='ignore')api.cameraDone();
  gesture=null;api.preview(null);
 }
 svg.addEventListener('pointerup',e=>end(e));svg.addEventListener('pointercancel',e=>end(e,true));
 svg.addEventListener('pointerleave',()=>{if(!pointers.size)api.preview(null);});
 svg.addEventListener('wheel',e=>{e.preventDefault();const old=api.camera(),p=point(e),zoom=zoomClamp(old.zoom*Math.exp(-e.deltaY*.0015)),anchor={x:(p.x-300-old.x)/old.zoom,y:(p.y-160-old.y)/old.zoom};api.setCamera(clamp({zoom,x:p.x-300-anchor.x*zoom,y:p.y-160-anchor.y*zoom}));api.cameraDone();},{passive:false});
}
