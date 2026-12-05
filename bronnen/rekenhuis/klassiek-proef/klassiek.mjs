import {createRoom,views,side,product,place,fits,project,footprint,drawOrder,offer,furnish,ownsFinish} from './klassiek-model.mjs';
import {box} from './architectuur.mjs';
import {raamvlak} from './raamvlak.mjs';
import {afwerkingsvlakken} from './afwerkingsvlakken.mjs';
import {unproject} from './core/world.mjs';
const $=s=>document.querySelector(s),scene=$('#room'),selector=$('#item'),msg=$('#status');
const xy=p=>p.x+','+p.y;
const corners=(x,y,w,d)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([x,y])=>project(x,y));
const path=points=>points.map(xy).join(' ');
let state=createRoom(), selected=null;
const shopButtons=new Map();
for(const article of offer){
 const b=document.createElement('button');b.type='button';b.dataset.buy=article.id;
 b.onclick=()=>{const result=furnish(state,article.id);if(!result.ok){msg.textContent=result.reason;return;}
 syncChoices(); choose(result.item.kind==='decor'?article.id:'');
 const messages={decor:'Schilderij gekocht. Je kunt die langs de rechterwand verplaatsen.',window:'Raam gekocht: vast in de linker buitenwand.','wall-finish':'De lambrisering is geplaatst; raam en schilderij blijven apart.','floor-finish':'Het visgraatparket is geplaatst; meubels blijven op hun plek.'};
 msg.textContent=messages[result.item.kind];};
 shopButtons.set(article.id,b);$('#offers').append(b);
}
function syncChoices(){
 selector.replaceChildren(new Option('Kies een voorwerp',''),...state.inventory.map(i=>new Option(product(i.catalogId).name,i.id)));
 const value=selected??'';selector.value=value;
 $('#wallet').textContent='Proefsaldo: '+state.shop.balance+' munten';
 for(const article of offer){
   const b=shopButtons.get(article.id),owned=ownsFinish(state.shop,article.id);
   b.textContent=article.name+(owned?' · gekocht':' · koop voor '+article.price+' munten');
   b.disabled=owned||state.shop.balance<article.price;
 }
}
syncChoices();
function render(){
 const placedFloor=ownsFinish(state.shop,'floor-finish'),placedWall=ownsFinish(state.shop,'wall-finish'),placedWindow=ownsFinish(state.shop,'window');
 const v=poly=>poly.map(([x,y])=>x+','+y).join(' ');
 const pane=v(raamvlak), floor=v(afwerkingsvlakken.floor), left=v(afwerkingsvlakken.left), right=v(afwerkingsvlakken.right);
 let svg=`<defs><filter id="soft-shadow" x="-80%" y="-120%" width="260%" height="340%"><feGaussianBlur stdDeviation="3"/></filter>
 <clipPath id="window-only"><polygon points="${pane}"/></clipPath>
 <linearGradient id="bare-floor" x2="95%" y2="100%"><stop stop-color="#706355"/><stop offset="1" stop-color="#51473f"/></linearGradient>
 <linearGradient id="bare-left" x2="90%" y2="100%"><stop stop-color="#8c7f69"/><stop offset="1" stop-color="#71624f"/></linearGradient>
 <linearGradient id="bare-right" x2="10%" y2="100%"><stop stop-color="#817660"/><stop offset="1" stop-color="#655642"/></linearGradient></defs>
 <image id="terrain" href="assets/room.webp" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" pointer-events="none"/>`;
 svg+=`<g data-wall-finish="${placedWall?'placed':'bare'}" pointer-events="none">`;
 if(!placedWall)svg+=`<polygon points="${left}" fill="url(#bare-left)" stroke="#544b3e" stroke-width=".8"/><polygon points="${right}" fill="url(#bare-right)" stroke="#544b3e" stroke-width=".8"/>`;
 svg+='</g>';
 if(placedWindow&&!placedWall)svg+=`<use href="#terrain" clip-path="url(#window-only)" pointer-events="none"/>`;
 svg+=`<g data-window="${placedWindow?'open':'closed'}" pointer-events="none">`;
 if(!placedWindow&&placedWall)svg+=`<polygon points="${pane}" fill="#beae92" stroke="#9a805e" stroke-width="1.6" stroke-linejoin="round"/>`;
 svg+='</g>';
 svg+=`<g data-floor-finish="${placedFloor?'placed':'bare'}" pointer-events="none">`;
 if(!placedFloor)svg+=`<polygon points="${floor}" fill="url(#bare-floor)" stroke="#534638" stroke-width="1.05"/>`;
 svg+='</g>';
 if($('#grid').checked)for(let i=1;i<side;i++)svg+=`<path class="gridline" d="M${xy(project(i,0))}L${xy(project(i,side))} M${xy(project(0,i))}L${xy(project(side,i))}"/>`;
 for(const i of drawOrder(state)){
  const {x,y,rotation}=i.placement,item=product(i.catalogId),v=views[i.id][rotation],[w,d]=footprint(item,rotation),p=project(x,y),ps=corners(x,y,w,d);
  if(i.id===selected)svg+=`<polygon class="ring tile-overlay" points="${path(ps)}"/>`;
  if(item.layer==='furniture'){
   const at=project(x+w/2,y+d/2);
   svg+=`<ellipse cx="${at.x}" cy="${at.y+2}" rx="${Math.max(w,d)*15}" ry="${Math.min(w,d)*6}" fill="#151416" opacity=".44" filter="url(#soft-shadow)" pointer-events="none"/>`;
  }
  if(i.id==='lamp'){
   const c=project(x+w/2,y+d/2);
   svg+=`<ellipse cx="${c.x}" cy="${c.y-1}" rx="18" ry="7" fill="#e1b573" opacity=".22" filter="url(#soft-shadow)" pointer-events="none"/>`;
  }
  svg+=`<image href="${v.href}" x="${p.x-v.anchor.x}" y="${p.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}" preserveAspectRatio="none" pointer-events="none"/>`;
  const roof=ps.map(p=>({x:p.x,y:p.y-item.height}));if(!selected||i.id===selected)svg+=`<polygon class="hit" data-id="${i.id}" points="${path([roof[0],roof[1],roof[2],ps[2],ps[3],roof[3]])}"/>`;
 }
 scene.innerHTML=svg;
}
function choose(id){
 selected=id||null;selector.value=id||'';
 const i=state.inventory.find(i=>i.id===selected);
 $('#rotate').hidden=Boolean(i&&product(i.id).rotations.length===1);
 for(const id of ['#rotate','#place','#tile-x','#tile-y'])$(id).disabled=!i;
 if(i){$('#tile-x').value=i.placement.x;$('#tile-y').value=i.placement.y;const t=product(i.id);msg.textContent=`${t.name} · stand ${t.rotations.indexOf(i.placement.rotation)+1}/${t.rotations.length} · vak ${i.placement.x}, ${i.placement.y}.`;}
 else{ $('#tile-x').value='';$('#tile-y').value='';msg.textContent='Kies een voorwerp via de lijst of klik erop.';}
 render();
}
function move(x,y,r,rotating=false){
 const i=state.inventory.find(i=>i.id===selected);if(!i)return;
 if(!fits(state,i,x,y,r)){msg.textContent=rotating?'Hier is geen ruimte om te draaien. Verplaats het meubel eerst.':'Hier past dit voorwerp niet: kies een vrij vak binnen de kamer.';return;}
 place(state,i,x,y,r);choose(selected);
}
selector.onchange=()=>choose(selector.value);
$('#grid').onchange=render;
$('#reset').onclick=()=>{state=createRoom();selected=null;syncChoices();choose('');};
$('#rotate').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(!i)return;const {x,y,rotation}=i.placement;const item=product(selected);if(item.rotations.length===1)return;const r=item.rotations[(item.rotations.indexOf(rotation)+1)%item.rotations.length];move(x,y,r,true);};
$('#place').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(i)move($('#tile-x').valueAsNumber,$('#tile-y').valueAsNumber,i.placement.rotation);};
scene.onclick=e=>{
 const id=e.target.dataset.id;
 if(id&&!selected){choose(id);return;} if(id===selected)return;
 const scr=scene.getScreenCTM();if(!selected||!scr)return;
 const v=new DOMPoint(e.clientX,e.clientY).matrixTransform(scr.inverse()),cell=unproject(v.x,v.y),i=state.inventory.find(i=>i.id===selected);
 move(Math.floor(cell.x),Math.floor(cell.y),i.placement.rotation);
};
choose('');
