// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {ATELIER_KEY,deskId,newAtelier,mount,storeAtelier,placeAtelier,rotateAtelier,exportAtelier,importAtelier} from './gaming-atelier-model.js';
import {renderScene,thumbnail} from './renderer.js';
import {product} from './config.js';
import {project,place,store} from './world.js';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
let atelier,selected='gaming-2:gaming-monitors',light=true;
try{atelier=importAtelier(localStorage.getItem(ATELIER_KEY)||'null');}catch{atelier=newAtelier();mount(atelier,selected);mount(atelier,'gaming-2:gaming-headset');}
function message(s){$('status').textContent=s;}
function persist(){try{localStorage.setItem(ATELIER_KEY,exportAtelier(atelier));}catch{message('Opslaan lukt niet. Exporteer je atelier om het te bewaren.');}}
function image(parent,attrs){const el=document.createElementNS(ns,'image');for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el;}
function render(){
 const game=atelier.game,roomId=game.design.house.roomId;
 renderScene($('world'),game,{style:'hardcore-gaming',roomId,profile:'gaming-trial',selected,camera:{x:0,y:0,zoom:1},paused:true,vector:$('illustration').value==='svg'});
 if($('illustration').value==='hybrid')for(const i of game.inventory.filter(i=>i.placement&&['gaming-chair','gaming-sofa'].includes(i.catalogId))){const el=$('world').querySelector(`[data-instance="${i.id}"] .object-image`);if(el)el.setAttribute('href',`assets/gaming-hybrid/${i.catalogId}-${i.placement.rotation}.webp`);}
 for(const m of atelier.mounts){
  const parent=game.inventory.find(i=>i.id===m.parentId),child=game.inventory.find(i=>i.id===m.childId),p=parent.placement,origin=project(p.x,p.y);
  const g=$('world').querySelector(`[data-instance="${parent.id}"]`),node=document.createElementNS(ns,'g');
  node.setAttribute('data-instance',child.id);node.setAttribute('data-mounted','true');node.setAttribute('role','button');node.setAttribute('tabindex','0');node.setAttribute('aria-label',product(child.catalogId).name+' op bureau');node.setAttribute('aria-pressed',String(selected===child.id));
  // Every view shares the parent's local 2×1 origin and height 64.
  // Rotating equipment turns the whole local desktop rig; still stays on its host.
  image(node,{href:`assets/gaming-trial/${child.catalogId}-mounted-${p.rotation}-${m.rotation}.svg`,x:origin.x-160,y:origin.y-180,width:320,height:320,'pointer-events':'none'});
  if(selected===child.id){node.setAttribute('style','filter:drop-shadow(0 0 1px #2b8cfa)');}
  const turn=(x,y,z)=>{[x,y]=p.rotation===0?[x,y]:p.rotation===1?[1-y,x]:p.rotation===2?[2-x,1-y]:[y,2-x];const q=project(p.x+x,p.y+y);return [q.x,q.y-z];};
  // Derive a compact click/touch surface instead of the transparent 320px image.
  const bounds=child.catalogId==='gaming-headset'?[1.4,.2,64,1.85,.7,103]:[.02,.25,87,1.98,.65,123];
  const corners=[];for(const x of [bounds[0],bounds[3]])for(const y of [bounds[1],bounds[4]])for(const z of [bounds[2],bounds[5]])corners.push(turn(x,y,z));
  const xs=corners.map(q=>q[0]),ys=corners.map(q=>q[1]),hit=document.createElementNS(ns,'rect');
  for(const [k,v]of Object.entries({x:Math.min(...xs),y:Math.min(...ys),width:Math.max(...xs)-Math.min(...xs),height:Math.max(...ys)-Math.min(...ys),fill:'transparent','pointer-events':'all',class:'mounted-hit'}))hit.setAttribute(k,v);
  node.append(hit);g.append(node);
 }
 if(!light)$('world').querySelectorAll('.light-glow').forEach(el=>el.style.opacity=0);
 $('item').replaceChildren(...game.inventory.map(i=>{const o=document.createElement('option');o.value=i.id;o.textContent=product(i.catalogId).name+(atelier.mounts.some(m=>m.childId===i.id)?' · op bureau':i.placement?' · geplaatst':' · opgeborgen');return o;}));$('item').value=selected;
 persist();
}
function act(fn){try{fn();message('Opstelling bewaard in dit atelier.');render();}catch(e){message(e.message);}}
$('item').onchange=()=>{selected=$('item').value;render();};
$('world').addEventListener('click',e=>{const g=e.target.closest('[data-instance]');if(g){selected=g.dataset.instance;render();}else{selected='';render();}});
$('world').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('[data-instance]');if(g){e.preventDefault();selected=g.dataset.instance;render();}}});
$('mount').onclick=()=>act(()=>mount(atelier,selected));$('rotate').onclick=()=>act(()=>rotateAtelier(atelier,selected));$('store').onclick=()=>act(()=>storeAtelier(atelier,selected));$('place').onclick=()=>act(()=>placeAtelier(atelier,selected,+$('x').value-1,+$('y').value-1,0));
$('illustration').onchange=render;$('light').onclick=()=>{light=!light;render();};
function composition(b){
 atelier=newAtelier();
 // Temporary valid layouts; never write the existing gaming example key.
 if(b){const game=atelier.game,room=game.design.house.roomId;for(const i of game.inventory)store(game,i.id);
 const rows=[['gaming-desk',3,0,0],['gaming-monitors',3,1,0],['gaming-chair',3,2,0],['gaming-pc',5,1,0],['gaming-headset',1,3,0],['gaming-cabinet',0,6,1],['gaming-led',5,0,0],['gaming-sofa',3,6,3],['gaming-bed',0,3,0],['gaming-rug',2,3,0],['gaming-wall-art',3,0,0],['gaming-rig',0,0,0]];
 for(const [id,x,y,r]of rows)place(game,'gaming-2:'+id,room,x,y,r);
 }
 mount(atelier,'gaming-2:gaming-monitors');mount(atelier,'gaming-2:gaming-headset');selected=deskId;
}
$('variant-a').onclick=()=>act(()=>composition(false));$('variant-b').onclick=()=>act(()=>composition(true));$('reset').onclick=()=>act(()=>composition(false));
$('export').onclick=()=>act(()=>{const url=URL.createObjectURL(new Blob([exportAtelier(atelier)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='gaming-atelier.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('import').onchange=async()=>{try{const raw=await $('import').files[0].text(),candidate=importAtelier(raw);atelier=candidate;selected=atelier.game.inventory[0]?.id??'';render();message('Atelier geïmporteerd.');}catch(e){message(e.message);}finally{$('import').value='';}};
for(const id of ['gaming-chair','gaming-sofa'])for(const type of ['svg','webp']){const c=document.createElement('section');c.className='card';const title=document.createElement('h2');title.textContent=id+' · '+type;c.append(title);const frames=document.createElement('div');frames.style='display:flex';for(let r=0;r<4;r++){const box=document.createElement('div');box.style='width:25%';box.innerHTML=thumbnail(product(id),r,'gaming-trial',{vector:type==='svg'});if(type==='webp')box.querySelector('image').setAttribute('href',`assets/gaming-hybrid/${id}-${r}.webp`);frames.append(box);}c.append(frames);$('ab').append(c);}
render();
