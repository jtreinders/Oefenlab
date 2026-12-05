import {createRoom,side,product,place,fits,project,footprint,drawOrder,getOffer,furnish,ownsFinish,currentViews,themeList,themeFor} from './club-model.mjs';
import {unproject} from './core/world.mjs';
const $=s=>document.querySelector(s),scene=$('#room'),selector=$('#item'),msg=$('#status');
const xy=p=>p.x+','+p.y;
const corners=(x,y,w,d)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([x,y])=>project(x,y));
const path=points=>points.map(xy).join(' ');
const stylePicker=$('#club');
const requested=new URLSearchParams(location.search).get('club');
for(const k of themeList)stylePicker.append(new Option(themeFor(k).name,k));
let key=themeList.includes(requested)?requested:themeList[0];
stylePicker.value=key;
const rooms=new Map();
let selected=null, state, offer, views, arch, metadata;
const shopButtons=new Map();
function openClub(k){
 key=k;metadata=themeFor(k);arch=metadata.arch;views=currentViews(k);offer=getOffer(k);
 if(!rooms.has(k))rooms.set(k,createRoom(k));
 state=rooms.get(k);selected=null;
 $('#club-title').textContent=metadata.name;
 $('#club-summary').textContent=metadata.description;
 const roof=Math.min(arch.left[0][1],arch.left[1][1],arch.right[1][1])-28;
 scene.setAttribute('viewBox','34 '+roof+' 532 '+(369-roof));
 document.title='Rekenhuis · '+metadata.name;
 $('#offers').replaceChildren();shopButtons.clear();
 for(const article of offer){
  const b=document.createElement('button');b.type='button';b.dataset.buy=article.id;
  b.onclick=()=>{const result=furnish(state,article.id);if(!result.ok){msg.textContent=result.reason;return;}
   syncChoices();choose(result.item.kind==='decor'?article.id:'');
   const messages={decor:'Wanddecoratie gekocht: vlak langs de rechterwand.',window:'Stadionraam gekocht: vast aan de buitenwand.','wall-finish':'De wandafwerking is geplaatst; raam en shirt blijven apart.','floor-finish':'De vloer is geplaatst; meubels blijven op hun plek.'};
   msg.textContent=messages[result.item.kind];};
  shopButtons.set(article.id,b);$('#offers').append(b);
 }
 syncChoices();choose('');
}
stylePicker.onchange=()=>openClub(stylePicker.value);
function syncChoices(){
 selector.replaceChildren(new Option('Kies een voorwerp',''),...state.inventory.map(i=>new Option(i.id==='unique'?metadata.extra:i.id==='wall-art'&&key==='groningen'?'FC Groningen-embleem':product(i.catalogId).name,i.id)));
 const value=selected??'';selector.value=value;
 $('#wallet').textContent='Proefsaldo: '+state.shop.balance+' munten';
 for(const article of offer){
   const b=shopButtons.get(article.id),owned=ownsFinish(state.shop,article.id);
   b.textContent=article.name+(owned?' · gekocht':' · koop voor '+article.price+' munten');
   b.disabled=owned||state.shop.balance<article.price;
 }
}
// FC Groningen: een nieuwe architecturale afwerkingslaag, geen wijziging aan raster/raam.
function groningenRight(quad){
 const [topLeft,topRight,bottomRight,bottomLeft]=quad;
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const band=(l,r)=>[mix(topLeft,topRight,l),mix(topLeft,topRight,r),mix(bottomLeft,bottomRight,r),mix(bottomLeft,bottomRight,l)].map(x=>x.join(',')).join(' ');
 const pp=quad.map(x=>x.join(',')).join(' ');
 const p1=mix(topLeft,bottomLeft,.968),p2=mix(topRight,bottomRight,.968);
 return `<defs>
 <linearGradient id="fc-wit" x1="0%" y1="0%" x2="95%" y2="100%"><stop stop-color="#f8efdf"/><stop offset=".50" stop-color="#e6dccb"/><stop offset="1" stop-color="#bdb09d"/></linearGradient>
 <linearGradient id="fc-groen" x1="0%" y1="0%" x2="95%" y2="100%"><stop stop-color="#127744"/><stop offset=".51" stop-color="#076838"/><stop offset="1" stop-color="#0b4e2c"/></linearGradient>
 <pattern id="fc-pleister" patternUnits="userSpaceOnUse" width="13" height="13"><circle cx="2" cy="3" r=".29" fill="#795d43" opacity=".23"/><circle cx="8" cy="9" r=".28" fill="#fffdf3" opacity=".25"/><circle cx="10" cy="2" r=".21" fill="#74563a" opacity=".20"/></pattern>
 </defs><g data-style-wall="fc-groen-wit">
 <polygon points="${pp}" fill="url(#fc-wit)" stroke="#bca987" stroke-width=".58"/>
 <polygon points="${band(.33,.67)}" fill="url(#fc-groen)"/>
 <polygon points="${pp}" fill="url(#fc-pleister)"/>
 <polygon points="${[p1,p2,bottomRight,bottomLeft].map(x=>x.join(',')).join(' ')}" fill="#584c35"/>
 <path d="M${p1.join(',')}L${p2.join(',')}" fill="none" stroke="#95866c" stroke-width=".8" />
 </g>`;
}
function render(){
 const placedFloor=ownsFinish(state.shop,'floor-finish'),placedWall=ownsFinish(state.shop,'wall-finish'),placedWindow=ownsFinish(state.shop,'window');
 const v=poly=>poly.map(([x,y])=>x+','+y).join(' ');
 const pane=v(arch.window), floor=v(arch.floor), left=v(arch.left), right=v(arch.right);const box=arch.box;
 let svg=`<defs><filter id="soft-shadow" x="-80%" y="-120%" width="260%" height="340%"><feGaussianBlur stdDeviation="3"/></filter>
 <clipPath id="window-only"><polygon points="${pane}"/></clipPath>
 <linearGradient id="bare-floor" x2="95%" y2="100%"><stop stop-color="#626774"/><stop offset="1" stop-color="#414857"/></linearGradient>
 <linearGradient id="bare-left" x2="90%" y2="100%"><stop stop-color="#536071"/><stop offset="1" stop-color="#414a59"/></linearGradient>
 <linearGradient id="bare-right" x2="10%" y2="100%"><stop stop-color="#526274"/><stop offset="1" stop-color="#344252"/></linearGradient></defs>
 <image id="terrain" href="${arch.href}" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" pointer-events="none"/>`;
 svg+=`<g data-wall-finish="${placedWall?'placed':'bare'}" pointer-events="none">`;
 if(placedWall&&key==='groningen')svg+=groningenRight(arch.right);
 if(!placedWall)svg+=`<polygon points="${left}" fill="url(#bare-left)" stroke="#4b5565" stroke-width=".8"/><polygon points="${right}" fill="url(#bare-right)" stroke="#4b5565" stroke-width=".8"/>`;
 svg+='</g>';
 if(placedWindow&&!placedWall)svg+=`<use href="#terrain" clip-path="url(#window-only)" pointer-events="none"/>`;
 svg+=`<g data-window="${placedWindow?'open':'closed'}" pointer-events="none">`;
 if(!placedWindow&&placedWall)svg+=`<polygon points="${pane}" fill="${metadata.shutter}" stroke="${metadata.edge}" stroke-width="1.6" stroke-linejoin="round"/>`;
 svg+='</g>';
 svg+=`<g data-floor-finish="${placedFloor?'placed':'bare'}" pointer-events="none">`;
 if(!placedFloor)svg+=`<polygon points="${floor}" fill="url(#bare-floor)" stroke="#424c5e" stroke-width="1.05"/>`;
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
 if(i){$('#tile-x').value=i.placement.x;$('#tile-y').value=i.placement.y;const t=product(i.id);msg.textContent=`${i.id==='unique'?metadata.extra:i.id==='wall-art'&&key==='groningen'?'FC Groningen-embleem':t.name} · stand ${t.rotations.indexOf(i.placement.rotation)+1}/${t.rotations.length} · vak ${i.placement.x}, ${i.placement.y}.`;}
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
$('#reset').onclick=()=>{state=createRoom(key);rooms.set(key,state);selected=null;syncChoices();choose('');};
$('#rotate').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(!i)return;const {x,y,rotation}=i.placement;const item=product(selected);if(item.rotations.length===1)return;const r=item.rotations[(item.rotations.indexOf(rotation)+1)%item.rotations.length];move(x,y,r,true);};
$('#place').onclick=()=>{const i=state.inventory.find(i=>i.id===selected);if(i)move($('#tile-x').valueAsNumber,$('#tile-y').valueAsNumber,i.placement.rotation);};
scene.onclick=e=>{
 const id=e.target.dataset.id;
 if(id&&!selected){choose(id);return;} if(id===selected)return;
 const scr=scene.getScreenCTM();if(!selected||!scr)return;
 const v=new DOMPoint(e.clientX,e.clientY).matrixTransform(scr.inverse()),cell=unproject(v.x,v.y),i=state.inventory.find(i=>i.id===selected);
 move(Math.floor(cell.x),Math.floor(cell.y),i.placement.rotation);
};
openClub(key);
