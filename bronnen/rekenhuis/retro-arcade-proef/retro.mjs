import {renderScene} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
import {project,unproject,footprint,fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';

const roomId='retro-proef';
const defaults=[
 ['sofa','sofa',0,2,1], ['desk','desk',3,0,0], ['pc','gaming-pc',4,1,1]
];
const names={sofa:'Bank',desk:'Bureau',pc:'Pc'};
const graphics={
 sofa:{width:116,sizes:[[468,360],[465,359],[457,342],[457,342]]},
 desk:{width:109,sizes:[[437,417],[436,418],[433,423],[433,423]]},
 pc:{width:39,sizes:[[400,620],[376,620],[395,620],[443,620]]}
};
const pcHeight=61;
const paths=Object.fromEntries(defaults.map(([id,catalog])=>[catalog,id]));
const initial=()=>({world:{rooms:[{id:roomId,width:6,depth:6}]},inventory:defaults.map(([id,catalogId,x,y,rotation])=>({id,catalogId,placement:{roomId,x,y,rotation}}))});
const svg=document.querySelector('#room'), status=document.querySelector('#status'), rotate=document.querySelector('#rotate'), gridButton=document.querySelector('#grid');
let board=initial(), selected=null, grid=false, cell={x:0,y:0}, drag=null, ghost=null;
const viewFor=(item,r)=>{
 const k=paths[item.id],g=graphics[k],wh=g.sizes[r],[w,d]=footprint(item,r);
 const h=k==='pc'?pcHeight:g.width*wh[1]/wh[0], width=k==='pc'?pcHeight*wh[0]/wh[1]:g.width;
 return {href:'assets/'+k+'-'+r+'.webp',size:{width,height:h},anchor:{x:width/2-20*(w-d),y:h-20*(w+d)+3}};
};
const instance=()=>board.inventory.find(a=>a.id===selected);
const say=t=>status.textContent=t;
const shadows=()=>board.inventory.map(({id,catalogId,placement:{x,y,rotation}})=>{
 const [w,d]=footprint(product(catalogId),rotation),u=project(x+w/2,y+d/2);
 return '<ellipse cx="'+u.x+'" cy="'+(u.y+2)+'" rx="'+(id==='pc'?20:43)+'" ry="'+(id==='pc'?8:13)+'" transform="rotate('+(id==='pc'?0:rotation%2?-26.56:26.56)+' '+u.x+' '+(u.y+2)+')" fill="#2c160e" opacity=".53" filter="url(#shadow)" pointer-events="none"/>';
}).join('');
const shell=()=>'<defs><filter id="shadow" x="-60%" y="-90%" width="220%" height="280%"><feGaussianBlur stdDeviation="3.1"/></filter></defs><image href="assets/room.webp" x="17.1" y="-144.7" width="565.8" height="565.8" pointer-events="none"/>'+shadows();
function draw(){
 const i=instance();
 renderScene(svg,board,{roomId,style:'retro',selected,rotation:i?.placement.rotation??0,camera:{x:0,y:0,zoom:1},showGrid:grid,cell,visualResolver:viewFor,architectureResolver:shell,preview:ghost});
 svg.setAttribute('viewBox','44 -99 512 457');
 rotate.disabled=!i;
 gridButton.setAttribute('aria-pressed',String(grid));
 for(const b of document.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',String(b.dataset.pick===selected));
}
function choose(id){
 selected=id;
 const p=instance().placement;cell={x:p.x,y:p.y};
 say(names[id]+' gekozen. Tik op een vrije tegel of kies Draaien.');
 draw();
}
function move(x,y){
 const i=instance();if(!i){say('Kies eerst een meubel.');return false;}
 const r=i.placement.rotation;
 if(!fits(board,i,roomId,x,y,r)){say('Daar past '+names[i.id].toLowerCase()+' niet. Kies een lege plek binnen de kamer.');draw();return false;}
 place(board,i.id,roomId,x,y,r);cell={x,y};say(names[i.id]+' verplaatst naar kolom '+(x+1)+', rij '+(y+1)+'.');draw();return true;
}
rotate.addEventListener('click',()=>{
 const i=instance();if(!i)return;
 const {x,y,rotation}=i.placement,r=(rotation+1)%4;
 if(!fits(board,i,roomId,x,y,r)){say('Hier is te weinig ruimte om te draaien. Verplaats het meubel eerst.');return;}
 place(board,i.id,roomId,x,y,r);
 say(names[i.id]+' gedraaid. Aanzicht '+(r+1)+' van 4.');draw();
});
gridButton.addEventListener('click',()=>{grid=!grid;draw();});
document.querySelector('#reset').addEventListener('click',()=>{board=initial();selected=null;grid=false;cell={x:0,y:0};ghost=null;draw();say('Beginopstelling hersteld.');});
for(const b of document.querySelectorAll('[data-pick]'))b.addEventListener('click',()=>choose(b.dataset.pick));
for(const b of document.querySelectorAll('[data-view]'))b.addEventListener('click',()=>{
 for(const a of document.querySelectorAll('[data-view]')){const active=a===b;a.setAttribute('aria-pressed',String(active));document.getElementById(a.dataset.view+'-panel').hidden=!active;}
});
function coords(e,i){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 const world=unproject(p.x,p.y+(drag?.offsetY??0)),[w,d]=footprint(product(i.catalogId),i.placement.rotation);
 return {x:Math.round(world.x-w/2),y:Math.round(world.y-d/2)};
}
svg.addEventListener('pointerdown',e=>{
 const item=e.target.closest('[data-instance]'),tile=e.target.closest('[data-x]');
 if(e.button!==0||(!item&&!tile))return;
 if(item){
  const i=board.inventory.find(a=>a.id===item.dataset.instance),p=i.placement,[w,d]=footprint(product(i.catalogId),p.rotation);
  const local=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,offsetY:project(p.x+w/2,p.y+d/2).y-local.y};
  svg.setPointerCapture(e.pointerId);choose(i.id);
 }else move(Number(tile.dataset.x),Number(tile.dataset.y));
});
svg.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId||(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9))return;
 drag.moved=true;
 const i=instance(),p=coords(e,i),valid=fits(board,i,roomId,p.x,p.y,i.placement.rotation);
 if(p.x===ghost?.x&&p.y===ghost?.y)return;
 ghost={...p,valid};draw();
});
svg.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const drop=drag.moved?coords(e,instance()):null;
 drag=null;ghost=null;
 if(drop)move(drop.x,drop.y);else draw();
});
svg.addEventListener('pointercancel',()=>{drag=null;ghost=null;draw();});
svg.addEventListener('keydown',e=>{
 const obj=e.target.closest('[data-instance]'),tile=e.target.closest('[data-x]');
 if(obj&&['Enter',' '].includes(e.key)){e.preventDefault();choose(obj.dataset.instance);return;}
 if(!tile)return;
 if(['Enter',' '].includes(e.key)){e.preventDefault();move(Number(tile.dataset.x),Number(tile.dataset.y));return;}
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!delta)return;
 e.preventDefault();
 const x=Math.max(0,Math.min(5,Number(tile.dataset.x)+delta[0])),y=Math.max(0,Math.min(5,Number(tile.dataset.y)+delta[1]));
 tile.tabIndex=-1;cell={x,y};
 const next=svg.querySelector('[data-x="'+x+'"][data-y="'+y+'"]');next.tabIndex=0;next.focus();
});
draw();
// Decode alternative views early so a rotation doesn't flash a blank frame.
for(const [k,g] of Object.entries(graphics))for(const r of g.sizes.keys()){const i=new Image();i.src='assets/'+k+'-'+r+'.webp';}
