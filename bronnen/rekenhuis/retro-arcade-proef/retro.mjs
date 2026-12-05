import {renderScene} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
import {project,unproject,footprint,fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';

const roomId='retro-proef';
const defaults=[
 ['sofa','sofa',0,2,1], ['desk','desk',3,0,0], ['pc','gaming-pc',4,1,1]
];
const names={sofa:'Bank',desk:'Tafeltje',pc:'Pc'};
const exactViews={"desk":[{"rotation":0,"source":"bron-4.jpg","href":"assets/tafeltje-0.webp","footprint":[2,1],"size":{"width":100.25,"height":107.25},"anchor":{"x":29.42003514938488,"y":54.579346985284374},"source_slopes":[0.4305799648506151,-0.464],"registered_slopes":[0.5,-0.5000000000000001],"vertical_scale":1.1178430540493816,"shear":0.018679177078913034,"source_core_pixels":334263,"contact_points_tiles":[[0.24,0.833919],[0.24,0.166081],[1.76,0.833919],[1.76,0.166081]],"four_foot_closure_error_game_px":0.0},{"rotation":1,"source":"bron-1.jpg","href":"assets/tafeltje-1.webp","footprint":[1,2],"size":{"width":102.5,"height":111.25},"anchor":{"x":70.75887170154687,"y":58.107473642568735},"source_slopes":[0.42940038684719534,-0.462238398544131],"registered_slopes":[0.5,-0.4999999999999999],"vertical_scale":1.121530395922734,"shear":0.018414414129889867,"source_core_pixels":333464,"contact_points_tiles":[[0.142833,1.759667],[0.857167,1.760333],[0.142116,0.240333],[0.857884,0.239667]],"four_foot_closure_error_game_px":0.11064604185623293},{"rotation":2,"source":"bron-6.jpg","href":"assets/tafeltje-2.webp","footprint":[2,1],"size":{"width":100.0,"height":107.75},"anchor":{"x":30.57769973661106,"y":54.99638485619667},"source_slopes":[0.4310798946444249,-0.46107784431137727],"registered_slopes":[0.5,-0.5],"vertical_scale":1.1208780200353565,"shear":0.016812021213906903,"source_core_pixels":334404,"contact_points_tiles":[[0.239597,0.833223],[0.240403,0.166777],[1.760403,0.835364],[1.759597,0.164636]],"four_foot_closure_error_game_px":0.1178704349927213},{"rotation":3,"source":"bron-5.jpg","href":"assets/tafeltje-3.webp","footprint":[1,2],"size":{"width":102.5,"height":110.25},"anchor":{"x":71.79054545454545,"y":57.21540070896525},"source_slopes":[0.4305019305019305,-0.4627272727272727],"registered_slopes":[0.5,-0.5],"vertical_scale":1.1195334818709453,"shear":0.01803867479301008,"source_core_pixels":332431,"contact_points_tiles":[[0.142883,1.760773],[0.857117,1.759227],[0.141336,0.239227],[0.858664,0.240773]],"four_foot_closure_error_game_px":0.12375933763226335}],"sofa":[{"rotation":0,"href":"assets/bank-0.webp","size":{"width":109.58743373287443,"height":99.5641928426725},"anchor":{"x":35.12869157038192,"y":44.574258372169055},"sha256":"ce9b92b7d28d134c1aa502519293043a0156c82080ea438f40cf70afc909987d","contact_points_tiles":[[0.2200000286102295,0.8389999866485596],[0.2200000286102295,0.16100001335144043],[1.7799999713897705,0.8389999866485596],[1.7799999713897705,0.16100001335144043]],"footprint":[2,1]},{"rotation":1,"href":"assets/bank-1.webp","size":{"width":109.25332570320103,"height":99.2300848129991},"anchor":{"x":74.21933104216944,"y":44.24015034249565},"sha256":"878dc8bf42e2c89b86bd445e07fdd5c5f050d7ea6a93588a071f21ba00bcb8e0","contact_points_tiles":[[0.8390000462532043,1.7799999713897705],[0.16100004315376282,1.7799999713897705],[0.8389999270439148,0.2200000137090683],[0.16099998354911804,0.22000004351139069]],"footprint":[1,2]},{"rotation":2,"href":"assets/bank-2.webp","size":{"width":109.58743373287443,"height":87.53630377443018},"anchor":{"x":34.46047551103512,"y":32.54636930392674},"sha256":"c433ceb634c5bbac4a1e2d662eb1ff295dc097475a18e0e72d0d45edcfe1c532","contact_points_tiles":[[1.7799999713897705,0.16099993884563446],[1.7799999713897705,0.8389999270439148],[0.2199999988079071,0.1610000878572464],[0.22000005841255188,0.8390000462532043]],"footprint":[2,1]},{"rotation":3,"href":"assets/bank-3.webp","size":{"width":109.58743373287443,"height":87.20219574475678},"anchor":{"x":75.22165513118964,"y":32.212261274253336},"sha256":"692e3f9b424e7b889d61593e99fb3c1673c80caceb2c716cd219bc542b37b2f1","contact_points_tiles":[[0.16099999845027924,0.2200000286102295],[0.8389999866485596,0.2200000286102295],[0.16100002825260162,1.7799999713897705],[0.8389999866485596,1.7799999713897705]],"footprint":[1,2]}],"pc":[{"rotation":0,"href":"assets/pc-0.webp","size":{"width":40.72935609991758,"height":72.0596300229311},"anchor":{"x":20.364702326546816,"y":42.581137632661054},"sha256":"d36b3dc56579c2a31e0739072a98298d98ac103d68dfe6e0c52c9df84b969974","footprint":[1,1],"contact_points_tiles":[[0.4009999930858612,0.7649999856948853],[0.4009999930858612,0.23500001430511475],[0.5989999771118164,0.7649999856948853],[0.5989999771118164,0.23500001430511475]]},{"rotation":1,"href":"assets/pc-1.webp","size":{"width":40.72935609991758,"height":71.79854440690599},"anchor":{"x":20.364702326546816,"y":42.581137632661054},"sha256":"739bddfd70acfc0343495a94ada8766794007648a5eeace481adaf8d9fb4471b","footprint":[1,1],"contact_points_tiles":[[0.7649999856948853,0.5989999771118164],[0.23500001430511475,0.5990000367164612],[0.7649999856948853,0.4009999930858612],[0.23500001430511475,0.4010000228881836]]},{"rotation":2,"href":"assets/pc-2.webp","size":{"width":40.72935609991758,"height":72.0596300229311},"anchor":{"x":20.364702326546816,"y":42.581137632661054},"sha256":"fee1fa4e668413dac434af03ef1869ce56f58249c5cc96cf3341015c46894a26","footprint":[1,1],"contact_points_tiles":[[0.5989999771118164,0.23499999940395355],[0.5990000367164612,0.7649999856948853],[0.4009999632835388,0.23500002920627594],[0.4010000228881836,0.7649999856948853]]},{"rotation":3,"href":"assets/pc-3.webp","size":{"width":40.72935609991758,"height":71.79854440690599},"anchor":{"x":20.364702326546816,"y":42.581137632661054},"sha256":"0fb85f7c80eaed5c6d16390eabf401662f729b66ab9e791b27c916ecd579cf09","footprint":[1,1],"contact_points_tiles":[[0.23500001430511475,0.4009999930858612],[0.7649999856948853,0.4009999930858612],[0.23500001430511475,0.5989999771118164],[0.7649999856948853,0.5989999771118164]]}]};
const paths=Object.fromEntries(defaults.map(([id,catalog])=>[catalog,id]));
const initial=()=>({world:{rooms:[{id:roomId,width:6,depth:6}]},inventory:defaults.map(([id,catalogId,x,y,rotation])=>({id,catalogId,placement:{roomId,x,y,rotation}}))});
const svg=document.querySelector('#room'), status=document.querySelector('#status'), rotate=document.querySelector('#rotate'), gridButton=document.querySelector('#grid');
let board=initial(), selected=null, grid=false, cell={x:0,y:0}, drag=null, ghost=null;
const viewFor=(item,r)=>{ const k=paths[item.id]; return exactViews[k][r]; };
const instance=()=>board.inventory.find(a=>a.id===selected);
const say=t=>status.textContent=t;
const shadows=()=>board.inventory.map(({id,catalogId,placement:{x,y,rotation}})=>{
 const points=exactViews[id]?.[rotation]?.contact_points_tiles;
 if(points) return points.map(([dx,dy])=>{const p=project(x+dx,y+dy);return '<ellipse cx="'+p.x+'" cy="'+p.y+'" rx="4" ry="2.25" fill="#24150d" opacity=".58" filter="url(#shadow)" pointer-events="none"/>';}).join('');
 const [w,d]=footprint(product(catalogId),rotation),u=project(x+w/2,y+d/2);
 return '<ellipse cx="'+u.x+'" cy="'+(u.y+2)+'" rx="'+(id==='pc'?20:43)+'" ry="'+(id==='pc'?8:13)+'" transform="rotate('+(id==='pc'?0:rotation%2?-26.56:26.56)+' '+u.x+' '+(u.y+2)+')" fill="#2c160e" opacity=".53" filter="url(#shadow)" pointer-events="none"/>';
}).join('');
const shell=()=>'<defs><filter id="shadow" x="-60%" y="-90%" width="220%" height="280%"><feGaussianBlur stdDeviation="3.1"/></filter></defs><image href="assets/room.webp" x="20.93023256" y="-142.02959831" width="558.13953488" height="558.13953488" pointer-events="none"/>'+shadows();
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
for(const views of Object.values(exactViews)) for(const view of views){const i=new Image();i.src=view.href;}
