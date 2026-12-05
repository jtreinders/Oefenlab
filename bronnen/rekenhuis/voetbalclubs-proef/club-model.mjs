import {project,unproject,footprint} from './core/world.mjs';
import {clubViews} from './club-views.mjs';
import {themes} from './club-themes.mjs';
import {newFinishShop,buyFinish,ownsFinish} from './afwerkingswinkel.mjs';
import {orderedDrawables} from './diepte.mjs';

export const side=6;
const items=[
 ['bed','Draaibaar clubbed',1,2,47,0,0,0],
 ['desk','Bureau met accessoires',2,1,69,3,0,0],
 ['chair','Gestoffeerde stoel',1,1,62,3,1,0],
 ['locker','Kleedkamerkast',1,1,93,5,0,0],
 ['trophy','Trofee op sokkel',1,1,68,5,3,0],
 ['lamp','Stadionvloerlamp',1,1,84,0,3,0],
 ['unique','Kameraccessoire',1,1,99,0,5,0],
 ['rug','Ingeweven clubmat',3,2,5,1,2,1,'floor'],
 ['wall-art','Ingelijst clubshirt',1,1,102,2,0,0,'wall']
];
export const catalog=Object.fromEntries(items.map(([id,name,width,depth,height,x,y,r,layer='furniture'])=>[id,{id,name,width,depth,height,x,y,r,layer,rotations:layer==='wall'?[0]:[0,1,2,3]}]));
export const product=id=>catalog[id];
export const currentViews=key=>clubViews[key];
export const themeList=Object.keys(themes);
export const themeFor=key=>themes[key];
const order={groningen:{},heerenveen:{locker:[2,0,1],desk:[4,0,0],chair:[4,1,0],lamp:[5,4,0],trophy:[1,4,0]},ajax:{locker:[5,4,0],trophy:[5,0,0],lamp:[0,4,0]},feyenoord:{trophy:[5,2,0],lamp:[5,4,0],unique:[0,3,1]}};
export function getOffer(key){
 const s=themeFor(key);
 return [
  {id:'floor-finish',name:s.floor,kind:'floor-finish',price:22,slot:'kamer-vloer',rotatable:false},
  {id:'wall-finish',name:s.wall,kind:'wall-finish',price:26,slot:'kamer-wanden',rotatable:false},
  {id:'window',name:s.window,kind:'window',price:32,slot:'west-stadionraam',rotatable:false},
  {id:'wall-art',name:s.decor,kind:'decor',price:18,slot:null,rotatable:false}
 ];
}
export function createRoom(key){
 return {theme:key,shop:newFinishShop(getOffer(key),120),inventory:items.filter(i=>i[0]!=='wall-art').map(([id,,,,,x,y,rotation])=>{
  const [a,b,r]=order[key][id]??[x,y,rotation];return {id,catalogId:id,placement:{x:a,y:b,rotation:r}};
 })};
}
export function furnish(state,id){
 const result=buyFinish(state.shop,id);if(!result.ok)return result;
 if(result.item.kind==='decor'){
  const a=product(id),placeX=state.theme==='heerenveen'?3:2;
  state.inventory.push({id,catalogId:id,placement:{x:placeX,y:a.y,rotation:a.r}});
 }
 return result;
}
export {ownsFinish};
export {project,unproject,footprint};
export const rect=(id,x,y,r)=>{const [width,depth]=footprint(product(id),r);return {x,y,width,depth};};
const intersects=(a,b)=>a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.depth&&b.y<a.y+a.depth;
export function fits(state,i,x,y,r){
 const t=product(i.id);
 if(![x,y,r].every(Number.isInteger)||!t.rotations.includes(r))return false;
 const a=rect(i.id,x,y,r);
 if(x<0||y<0||x+a.width>side||y+a.depth>side)return false;
 if(t.layer==='wall'){
  if(r===0&&y!==0||r===3&&x!==0)return false;
  // Afkomstig uit de gekalibreerde linker raamuitsparing (circa y=1 tot 5.3).
  if(r===3&&y+.12<5.3&&y+a.depth-.12>1.0)return false;
 }
 return !state.inventory.some(j=>j.id!==i.id&&t.layer===product(j.id).layer&&intersects(a,rect(j.id,j.placement.x,j.placement.y,j.placement.rotation)));
}
export function place(state,i,x,y,r){
 if(!fits(state,i,x,y,r))throw Error('Daar past het meubel niet.');
 i.placement={x,y,rotation:r};
}
export function drawOrder(state){
 const records=state.inventory.map(i=>({id:i.id,rect:rect(i.id,i.placement.x,i.placement.y,i.placement.rotation),item:i,layer:product(i.id).layer}));
 return [...records.filter(i=>i.layer==='wall'),...records.filter(i=>i.layer==='floor'),...orderedDrawables(records.filter(i=>i.layer==='furniture'))].map(i=>i.item);
}
