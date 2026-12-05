import {createGarden,views,parcel,side,product,placeOutdoor,fitsOutdoor,project,footprint,drawOrder} from './tuin-model.mjs';
import {unproject} from './core/world.mjs';
const $=s=>document.querySelector(s),scene=$('#garden'),selector=$('#item'),msg=$('#status');
const xy=p=>p.x+','+p.y;
const corners=(x,y,w,d)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([x,y])=>project(x,y));
const path=points=>points.map(xy).join(' ');
let state=createGarden(), selected=null;
selector.append(new Option('Kies een voorwerp',''),...state.inventory.map(i=>new Option(product(i.catalogId).name,i.id)));
const hex='#203d31';
function render(){
 const [a,b,c,d]=parcel;
 let svg=`<defs><radialGradient id="achtergrond"><stop stop-color="#4c6850"/><stop offset="1" stop-color="${hex}"/></radialGradient></defs>
 <rect x="-214" y="-64" width="1028" height="686" rx="14" fill="url(#achtergrond)"/>
 <ellipse cx="300" cy="369" rx="486" ry="196" fill="#192d24" opacity=".27"/>
 <polygon points="${path([d,c,{x:c.x,y:c.y+13},{x:d.x,y:d.y+13}])}" fill="#564327"/>
 <polygon points="${path([b,c,{x:c.x,y:c.y+13},{x:b.x,y:b.y+13}])}" fill="#706044"/>
 <polygon points="${path(parcel)}" fill="#708d47"/>
 <image id="terrain" href="assets/terrein.webp" width="960" height="960" preserveAspectRatio="none" transform="matrix(.5 .25 -.5 .25 ${a.x} ${a.y})" pointer-events="none"/>
 <polygon points="${path(parcel)}" fill="none" stroke="#71964f" stroke-opacity=".7" stroke-width="2" pointer-events="none"/>`;
 if($('#grid').checked)for(let i=1;i<side;i++)svg+=`<path class="gridline" d="M${xy(project(i,0))}L${xy(project(i,side))} M${xy(project(0,i))}L${xy(project(side,i))}"/>`;
 for(const i of drawOrder(state)){
  const {x,y,rotation}=i.placement,item=product(i.catalogId),v=views[i.id][rotation],[w,d]=footprint(item,rotation),p=project(x,y),ps=corners(x,y,w,d);
  if(i.id===selected)svg+=`<polygon class="ring tile-overlay" points="${path(ps)}"/>`;
  svg+=`<image href="${v.href}" x="${p.x-v.anchor.x}" y="${p.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}" preserveAspectRatio="none" pointer-events="none"/>`;
  const roof=ps.map(p=>({x:p.x,y:p.y-item.height}));if(!selected||i.id===selected)svg+=`<polygon class="hit" data-id="${i.id}" points="${path([roof[0],roof[1],roof[2],ps[2],ps[3],roof[3]])}"/>`;
 }
 scene.innerHTML=svg;
}
function choose(id){
 selected=id||null;selector.value=id||'';
 const i=state.inventory.find(i=>i.id===selected);
 for(const id of ['#rotate','#place','#tile-x','#tile-y'])$(id).disabled=!i;
 if(i){$('#tile-x').value=i.placement.x;$('#tile-y').value=i.placement.y;msg.textContent=`${product(i.id).name} · stand ${i.placement.rotation+1}/4 · vak ${i.placement.x}, ${i.placement.y}.`;}
 else{ $('#tile-x').value='';$('#tile-y').value='';msg.textContent='Kies een voorwerp via de lijst of klik erop.';}
 render();
}
function move(x,y,r,rotating=false){
 const i=state.inventory.find(i=>i.id===selected);if(!i)return;
 if(!fitsOutdoor(state,i,x,y,r)){msg.textContent=rotating?'Hier is geen ruimte om te draaien. Verplaats het voorwerp eerst.':'Hier past dit voorwerp niet: kies een vrij vak binnen de tuin.';return;}
 placeOutdoor(state,selected,x,y,r);choose(selected);
}
selector.onchange=()=>choose(selector.value);
$('#grid').onchange=render;
$('#reset').onclick=()=>{state=createGarden();choose('');};
$('#rotate').onclick=()=>{const {x,y,rotation}=state.inventory.find(i=>i.id===selected).placement;move(x,y,(rotation+1)%4,true);};
$('#place').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(i)move($('#tile-x').valueAsNumber,$('#tile-y').valueAsNumber,i.placement.rotation);};
scene.onclick=e=>{
 const id=e.target.dataset.id;
 if(id&&!selected){choose(id);return;} if(id===selected)return;
 const scr=scene.getScreenCTM();if(!selected||!scr)return;
 const v=new DOMPoint(e.clientX,e.clientY).matrixTransform(scr.inverse()),cell=unproject(v.x,v.y),i=state.inventory.find(i=>i.id===selected);
 move(Math.floor(cell.x),Math.floor(cell.y),i.placement.rotation);
};
choose('');
