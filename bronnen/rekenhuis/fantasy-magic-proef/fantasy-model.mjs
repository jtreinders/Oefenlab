import {project,unproject,footprint} from './core/world.mjs';
import {newViews} from './nieuwe-sprites.mjs';
import {orderedDrawables} from './diepte.mjs';
const views=newViews;
export const side=6;
const items=[
 ['bed','Kasteelbed met violet fluweel',1,2,47,0,0,0],['desk','Eiken schrijftafel met open boek',2,1,65,3,0,0],
 ['chair','Sierstoel met gebogen houten rug',1,1,68,3,1,0],['orb','Kristallen bol in bronzen sierkom',1,1,44,0,4,0],
 ['cabinet','Oude boekenkast met perkament',1,1,94,5,0,0],['lamp','Amber lantaarn op standaard',1,1,91,5,3,0],
 ['plant','Schaduwplant in kleipot',1,1,51,0,5,0],['rug','Geborduurd paars sterrenkleed',3,2,5,1,2,1,'floor'],
 ['wall-art','Fluwelen sterrenbanier',1,1,111,2,0,0,'wall']
];
export const catalog=Object.fromEntries(items.map(([id,name,width,depth,height,x,y,r,layer='furniture'])=>[id,{id,name,width,depth,height,x,y,r,layer,rotations:layer==='wall'?[0]:[0,1,2,3]}]));
export const product=id=>catalog[id];
import {newFinishShop, buyFinish, ownsFinish} from './afwerkingswinkel.mjs';
export const offer=[{id:'window',name:'Puntboograam met maanvallei',kind:'window',price:32,slot:'west-puntboograam',rotatable:false},
 {id:'wall-art',name:'Fluwelen sterrenbanier',kind:'decor',price:18,slot:null,rotatable:false}];
export {buyFinish, ownsFinish};
export const createRoom=()=>({shop:newFinishShop(offer,70),inventory:items.filter(i=>i[0]!=='wall-art').map(([id,,,,,x,y,rotation])=>({id,catalogId:id,placement:{x,y,rotation}}))});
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
