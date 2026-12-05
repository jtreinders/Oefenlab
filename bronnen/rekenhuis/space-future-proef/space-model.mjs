import {project,unproject,footprint} from './core/world.mjs';
import {newViews} from './nieuwe-sprites.mjs';
import {orderedDrawables} from './diepte.mjs';
const views=newViews;
export const side=6;
const items=[
 ['bed','Capsulebed met soepel blauw velours',1,2,45,0,0,0],['desk','Aluminium observatietafel',2,1,79,3,0,0],
 ['chair','Gevormde blauwe observatiestoel',1,1,56,3,1,0],['helmet','Astronautenhelm op vitrinevoet',1,1,57,0,4,0],
 ['cabinet','Afgeronde ruimtecapsulekast',1,1,69,5,0,0],['lamp','Koelblauwe lamp op slanke mast',1,1,77,5,3,0],
 ['plant','Kleine hydrocultuur met stolp',1,1,58,0,5,0],['rug','Ovale geborduurde planetenmat',3,2,5,1,2,1,'floor'],
 ['wall-art','Sterrenkaart in aluminium',1,1,100,2,0,0,'wall']
];
export const catalog=Object.fromEntries(items.map(([id,name,width,depth,height,x,y,r,layer='furniture'])=>[id,{id,name,width,depth,height,x,y,r,layer,rotations:layer==='wall'?[0]:[0,1,2,3]}]));
export const product=id=>catalog[id];
import {newFinishShop, buyFinish, ownsFinish} from './afwerkingswinkel.mjs';
export const offer=[
 {id:'floor-finish',name:'Blauwgrijze zeshoekvloer',kind:'floor-finish',price:22,slot:'kamer-vloer',rotatable:false},
 {id:'wall-finish',name:'Lichtblauwe titaniumwanden',kind:'wall-finish',price:26,slot:'kamer-wanden',rotatable:false},
 {id:'window',name:'Observatieraam met planeetuitzicht',kind:'window',price:32,slot:'west-observatieraam',rotatable:false},
 {id:'wall-art',name:'Sterrenkaart in aluminium',kind:'decor',price:18,slot:null,rotatable:false}];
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
