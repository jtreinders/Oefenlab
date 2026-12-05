import {createRoom,views,side,product,place,fits,project,footprint,drawOrder} from './neon-model.mjs';
import {box} from './architectuur.mjs';
import {unproject} from './core/world.mjs';
const $=s=>document.querySelector(s),scene=$('#room'),selector=$('#item'),msg=$('#status');
const xy=p=>p.x+','+p.y;
const corners=(x,y,w,d)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([x,y])=>project(x,y));
const path=points=>points.map(xy).join(' ');
let state=createRoom(), selected=null;
selector.append(new Option('Kies een voorwerp',''),...state.inventory.map(i=>new Option(product(i.catalogId).name,i.id)));
function render(){
 let svg=`<defs><filter id="soft-shadow" x="-80%" y="-120%" width="260%" height="340%"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <image id="terrain" href="assets/room.webp" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" pointer-events="none"/>`;
 if($('#grid').checked)for(let i=1;i<side;i++)svg+=`<path class="gridline" d="M${xy(project(i,0))}L${xy(project(i,side))} M${xy(project(0,i))}L${xy(project(side,i))}"/>`;
 for(const i of drawOrder(state)){
  const {x,y,rotation}=i.placement,item=product(i.catalogId),v=views[i.id][rotation],[w,d]=footprint(item,rotation),p=project(x,y),ps=corners(x,y,w,d);
  if(i.id===selected)svg+=`<polygon class="ring tile-overlay" points="${path(ps)}"/>`;
  if(item.layer==='furniture'){
   const at=project(x+w/2,y+d/2);
   svg+=`<ellipse cx="${at.x}" cy="${at.y+2}" rx="${Math.max(w,d)*15}" ry="${Math.min(w,d)*6}" fill="#151416" opacity=".44" filter="url(#soft-shadow)" pointer-events="none"/>`;
  }
  if(['bed','pc','lamp','desk'].includes(i.id)){
   const c=project(x+w/2,y+d/2);
   const accent={bed:'#ed59ce',pc:'#539ffb',lamp:'#b663ff',desk:'#83bfff'}[i.id];
   svg+=`<ellipse cx="${c.x}" cy="${c.y+2}" rx="${Math.max(w,d)*15}" ry="${Math.min(w,d)*5.5}" fill="${accent}" opacity=".21" filter="url(#soft-shadow)" pointer-events="none"/>`;
  }
  svg+=`<image href="${v.href}" x="${p.x-v.anchor.x}" y="${p.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}" preserveAspectRatio="none" pointer-events="none"/>`;
  const roof=ps.map(p=>({x:p.x,y:p.y-item.height}));if(!selected||i.id===selected)svg+=`<polygon class="hit" data-id="${i.id}" points="${path([roof[0],roof[1],roof[2],ps[2],ps[3],roof[3]])}"/>`;
 }
 scene.innerHTML=svg;
}
function choose(id){
 selected=id||null;selector.value=id||'';
 const i=state.inventory.find(i=>i.id===selected);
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
$('#reset').onclick=()=>{state=createRoom();choose('');};
$('#rotate').onclick=()=>{const {x,y,rotation}=state.inventory.find(i=>i.id===selected).placement;const item=product(selected);const r=item.rotations[(item.rotations.indexOf(rotation)+1)%item.rotations.length];if(item.layer==='wall'&&r!==rotation){if(r===3){move(0,5,r,true);return;}move(2,0,r,true);return;}move(x,y,r,true);};
$('#place').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(i)move($('#tile-x').valueAsNumber,$('#tile-y').valueAsNumber,i.placement.rotation);};
scene.onclick=e=>{
 const id=e.target.dataset.id;
 if(id&&!selected){choose(id);return;} if(id===selected)return;
 const scr=scene.getScreenCTM();if(!selected||!scr)return;
 const v=new DOMPoint(e.clientX,e.clientY).matrixTransform(scr.inverse()),cell=unproject(v.x,v.y),i=state.inventory.find(i=>i.id===selected);
 move(Math.floor(cell.x),Math.floor(cell.y),i.placement.rotation);
};
choose('');
