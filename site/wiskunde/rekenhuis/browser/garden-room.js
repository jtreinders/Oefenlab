// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {GARDEN_PRODUCTION_KEY,gardenProductionState,loadProductionGarden} from './garden-room-model.js';
import {renderEstate} from './estate-renderer.js';import {placeOutdoor,fitsOutdoor} from './estate.js';import {resolveVisual} from './visual-resolver.js';import {product} from './config.js';import {store,unproject,project,footprint} from './world.js';import {exportGame,importGame} from './storage.js';
const $=id=>document.getElementById(id),style='garden',key=GARDEN_PRODUCTION_KEY,profile='cozy-trial';
const {assets}=await import('./production-garden.js');
let storage;try{storage=localStorage}catch{}
const place=(s,id,room,x,y,r)=>placeOutdoor(s,id,x,y,r),fits=(s,i,room,x,y,r)=>fitsOutdoor(s,i,x,y,r);
const loaded=loadProductionGarden(storage);let game=loaded.state,writable=loaded.writable,selected='',drag=null,skipClick=false;
const visual=(item,r,p,opts)=>$('compare').checked?resolveVisual(item,r,p,opts):assets[item.id]?.[r]??resolveVisual(item,r,p,opts);
function tell(text){$('status').textContent=text;}
function persist(){if(!writable){tell('Opslag is geblokkeerd of beschadigd. Deze vensterproef blijft speelbaar. Exporteer je kamer om haar te bewaren.');return;}try{storage.setItem(key,exportGame(game))}catch{writable=false;tell('Opslaan lukt niet. Exporteer je kamer om haar te bewaren.')}}
function render(){
 renderEstate($('world'),game,{profile,selected,camera:{x:0,y:0,zoom:1},visualResolver:visual,showHouse:false});$('world').setAttribute('viewBox','160 100 950 650');
 $('world').querySelector('.parcel-label')?.remove();
 if(!$('compare').checked){
  const ns='http://www.w3.org/2000/svg',defs=document.createElementNS(ns,'defs');defs.innerHTML='<filter id="production-contact" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="2.5"/></filter>';$('world').prepend(defs);
  for(const i of game.inventory.filter(i=>i.placement&&product(i.catalogId).layer==='furniture'&&assets[i.catalogId]?.[i.placement.rotation].href.includes('garden-production'))){const p=i.placement,[w,d]=footprint(product(i.catalogId),p.rotation),q=project(p.x+w/2,p.y+d/2),g=$('world').querySelector(`[data-instance="${i.id}"]`),shadow=document.createElementNS(ns,'ellipse');for(const [k,v]of Object.entries({cx:q.x,cy:q.y+5,rx:20*(w+d)-7,ry:7*(w+d)-3,fill:'#493b24',opacity:'.23',filter:'url(#production-contact)','pointer-events':'none'}))shadow.setAttribute(k,v);g.insertBefore(shadow,g.querySelector('.object-image'))}
 }

 $('item').replaceChildren(...game.inventory.map(i=>{const o=document.createElement('option');o.value=i.id;o.textContent=product(i.catalogId).name+(i.placement?' · geplaatst':' · opgeborgen');return o}));$('item').value=selected;
 persist();
}
function act(fn){try{fn();tell('Je kamer is aangepast.');render()}catch(e){tell(e.message)}}
const instance=()=>game.inventory.find(i=>i.id===selected);
$('item').onchange=()=>{selected=$('item').value;render()};$('compare').onchange=render;
$('rotate').onclick=()=>act(()=>{const i=instance();if(!i?.placement)throw Error('Plaats het voorwerp eerst.');const p=i.placement,allowed=product(i.catalogId).rotations;const r=allowed[(allowed.indexOf(p.rotation)+1)%allowed.length];let x=p.x,y=p.y;
 if(product(i.catalogId).layer==='wall'&&!fits(game,i,'room-1',x,y,r)){let found=false;for(let t=0;t<6;t++){const nx=r===3?0:t,ny=r===3?t:0;if(fits(game,i,'room-1',nx,ny,r)){x=nx;y=ny;found=true;break}}if(!found)throw Error('Maak eerst ruimte op de andere wand.');}place(game,i.id,'room-1',x,y,r)});
$('store').onclick=()=>act(()=>store(game,selected));$('place').onclick=()=>act(()=>place(game,selected,'room-1',+$('x').value-1,+$('y').value-1,instance()?.placement?.rotation??0));$('cancel').onclick=()=>{selected='';render()};
$('reset').onclick=()=>act(()=>{game=gardenProductionState();selected=''});
$('world').addEventListener('click',e=>{if(skipClick){skipClick=false;return;}const g=e.target.closest('[data-instance]'),tile=e.target.closest('[data-x]');if(g){selected=g.dataset.instance;render()}else if(tile&&selected)act(()=>place(game,selected,'room-1',+tile.dataset.x,+tile.dataset.y,instance()?.placement?.rotation??0));else{selected='';render()}});
$('world').addEventListener('keydown',e=>{const g=e.target.closest('[data-instance]');if(g&&['Enter',' '].includes(e.key)){e.preventDefault();selected=g.dataset.instance;render()}});
$('world').addEventListener('pointerdown',e=>{const g=e.target.closest('[data-instance]');if(g){drag={id:g.dataset.instance,x:e.clientX,y:e.clientY};$('world').setPointerCapture(e.pointerId)}});
$('world').addEventListener('pointercancel',()=>drag=null);
$('world').addEventListener('pointerup',e=>{if(!drag)return;const start=drag;drag=null;if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<8){selected=start.id;skipClick=true;render();return;}skipClick=true;selected=start.id;const pt=$('world').createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform($('world').querySelector('#scene').getScreenCTM().inverse()),t=unproject(q.x,q.y);act(()=>place(game,selected,'room-1',Math.floor(t.x),Math.floor(t.y),instance()?.placement?.rotation??0))});
$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([exportGame(game)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=style+'-proefkamer.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('import').onchange=async()=>{try{const next=importGame(await $('import').files[0].text());if(next.profile.id!=='production-'+style)throw Error('Kies een export van deze voorbeeldkamer.');game=next;selected='';render();tell('Kamer geïmporteerd.')}catch(e){tell(e.message)}finally{$('import').value=''}};
for(const i of game.inventory){const card=document.createElement('section');card.className='card';const title=document.createElement('h2');title.textContent=product(i.catalogId).name;card.append(title);const row=document.createElement('div');row.className='views';for(let r=0;r<4;r++){const v=assets[i.catalogId]?.[r]??resolveVisual(product(i.catalogId),r,profile),img=document.createElement('img');img.src=v.href;img.alt=product(i.catalogId).name+', richting '+r;row.append(img)}card.append(row);$('overview').append(card)}
render();
