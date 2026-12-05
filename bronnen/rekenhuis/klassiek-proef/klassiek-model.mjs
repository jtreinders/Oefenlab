import {project,unproject,footprint} from './core/world.mjs';
import {newViews} from './nieuwe-sprites.mjs';
import {orderedDrawables} from './diepte.mjs';
const views=newViews;
export const side=6;
const items=[
 ['bed','Walnoten bed met linnen sprei',1,2,45,0,0,0],['desk','Walnoten schrijftafel met messing grepen',2,1,79,3,0,0],
 ['chair','Olijfgroene leren fauteuil',1,1,69,3,2,0],['table','Ronde bijzettafel met porselein',1,1,44,0,4,0],
 ['cabinet','Hoge klassieke boekenkast',1,1,102,5,0,0],['lamp','Messing staande lamp met plissékap',1,1,77,5,3,0],
 ['plant','Aardewerken pot met plant',1,1,58,0,5,0],['rug','Wollen medaillonkleed',3,2,5,1,2,1,'floor'],
 ['wall-art','Landschap in vergulde lijst',1,1,100,3,0,0,'wall']
];
export const catalog=Object.fromEntries(items.map(([id,name,width,depth,height,x,y,r,layer='furniture'])=>[id,{id,name,width,depth,height,x,y,r,layer,rotations:layer==='wall'?[0]:[0,1,2,3]}]));
export const product=id=>catalog[id];
import {newFinishShop, buyFinish, ownsFinish} from './afwerkingswinkel.mjs';
export const offer=[
 {id:'floor-finish',name:'Gerookt eiken visgraatparket',kind:'floor-finish',price:22,slot:'kamer-vloer',rotatable:false},
 {id:'wall-finish',name:'Ivoren paneelwand met notenhouten lambrisering',kind:'wall-finish',price:26,slot:'kamer-wanden',rotatable:false},
 {id:'window',name:'Schuifraam met uitzicht op een bomenlaan',kind:'window',price:32,slot:'west-schuifraam',rotatable:false},
 {id:'wall-art',name:'Landschap in vergulde lijst',kind:'decor',price:18,slot:null,rotatable:false}];
export {buyFinish, ownsFinish};
export const createRoom=()=>({shop:newFinishShop(offer,120),inventory:items.filter(i=>i[0]!=='wall-art').map(([id,,,,,x,y,rotation])=>({id,catalogId:id,placement:{x,y,rotation}}))});
export function furnish(state,id){const result=buyFinish(state.shop,id);if(!result.ok)return result;
 if(result.item.kind==='decor'){const a=product(id);state.inventory.push({id,catalogId:id,placement:{x:a.x,y:a.y,rotation:a.r}});}
 return result; }
export {project,unproject,footprint,views};
export const rect=(id,x,y,r)=>{const [width,depth]=footprint(product(id),r);return {x,y,width,depth};};
const intersects=(a,b)=>a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.depth&&b.y<a.y+a.depth;
export function fits(state,i,x,y,r){
 const t=product(i.id);
 if(![x,y,r].every(Number.isInteger)||!t.rotations.includes(r))return false;
 const a=rect(i.id,x,y,r);
 if(x<0||y<0||x+a.width>side||y+a.depth>side)return false;
 if(t.layer==='wall'){
  if(r===0&&y!==0||r===3&&x!==0)return false;
  // Afkomstig uit de gekalibreerde linker raamuitsparing (circa y=1.5 tot 4.5).
  if(r===3&&y+.12<4.5&&y+a.depth-.12>1.5)return false;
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
