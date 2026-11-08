import {renderScene} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
const NS='http://www.w3.org/2000/svg';
const variants=[{id:'svg',name:'Bestaande SVG',path:r=>`reference/svg-${r}.svg`},{id:'webp',name:'WebP uit PR #390',path:r=>`reference/webp-${r}.webp`},{id:'blender',name:'Blender → WebP',path:r=>`renders/chair-${r}-640.webp`}];
const board={world:{rooms:[{id:'room-1',width:6,depth:6}],doors:[]},inventory:[{id:'pilot-chair',catalogId:'gaming-chair',placement:{roomId:'room-1',x:2,y:2,rotation:0}}]};
let rotation=0;const cards=document.querySelector('#cards');
for(const [i,v] of variants.entries()){
 const article=document.createElement('article');article.dataset.variant=v.id;article.innerHTML=`<h2>Beeld ${i+1} <span class="name">· ${v.name}</span></h2><svg class="room" role="img" aria-label="Stoel in dezelfde kamer"></svg><p class="capt">Detail, gelijke schaal</p><svg class="detail" viewBox="-65 -105 130 155" role="img" aria-label="Stoel in detail"><image x="-160" y="-180" width="320" height="320"/></svg>`;cards.append(article);
}
function render(){
 const t=performance.now();board.inventory[0].placement.rotation=rotation;
 for(const v of variants){
  const card=cards.querySelector(`[data-variant=${v.id}]`);const room=card.querySelector('.room');
  renderScene(room,board,{style:'hardcore-gaming',camera:{x:0,y:0,zoom:1.2}});
  for(const el of room.querySelectorAll('[tabindex]')){el.removeAttribute('tabindex');el.removeAttribute('role');}
  // Only the newly created research DOM is adapted; the shared renderer/catalog is untouched.
  for(const image of room.querySelectorAll('image'))image.setAttribute('href',v.path(rotation));
  card.querySelector('.detail image').setAttribute('href',v.path(rotation));
 }
 document.querySelector('#rotation').value=String(rotation);document.querySelector('#status').textContent=`${rotation*90}°`;
 return performance.now()-t;
}
document.querySelector('#rotate').onclick=()=>{rotation=(rotation+1)%4;render();};document.querySelector('#rotation').onchange=e=>{rotation=Number(e.target.value);render();};
document.querySelector('#blind').onclick=e=>{const yes=document.body.classList.toggle('blind');e.currentTarget.setAttribute('aria-pressed',yes);};
for(let r=0;r<4;r++)document.querySelector('#views').insertAdjacentHTML('beforeend',`<svg viewBox="-65 -105 130 155" role="img" aria-label="Blender ${r*90} graden"><image href="renders/chair-${r}-640.webp" x="-160" y="-180" width="320" height="320"/></svg>`);
window.pilot={render,variants,get rotation(){return rotation;},setRotation:r=>{rotation=r;return render();}};render();window.pilotReady=true;
