import {product} from './core/config.mjs';
import {placeOutdoor,fitsOutdoor} from './core/estate.mjs';
import {project,footprint} from './core/world.mjs';
import {treeViews as originalTree} from './tree-assets.mjs';
import {gardenViews as originalGarden} from './garden-assets.mjs';
import {newViews} from './nieuwe-sprites.mjs';
import {orderedDrawables} from './diepte.mjs';

export const side=12;
export const parcel=[project(0,0),project(side,0),project(side,side),project(0,side)];
const reuse=views=>views.map(v=>({...v,href:'../../../site/wiskunde/rekenhuis/'+v.href}));
export const views={'garden-tree':reuse(originalTree),...Object.fromEntries(Object.entries(originalGarden).map(([k,v])=>[k,reuse(v)])),...newViews};
export const initial=[
 ['garden-tree',0,0],['garden-shrub',2,0],['garden-flowers',4,0],['garden-shed',8,0],
 ['garden-swing',0,3],['garden-trampoline',4,3],['garden-pond',8,4],['garden-fountain',2,7],
 ['garden-table',5,7],['garden-bench',0,7],['garden-umbrella',8,8],['garden-lounger',10,8],
 ['garden-fence',11,1],['garden-light',11,5],['garden-vegetables',0,10],['garden-path',3,10]];
export function createGarden(){
 const s={world:{rooms:[],floors:[]},estate:{parcels:[{id:'garden',x:0,y:0,width:side,depth:side,kind:'garden'}],projects:[]},inventory:initial.map(([id])=>({id,catalogId:id}))};
 for(const [id,x,y] of initial)placeOutdoor(s,id,x,y,0);
 return s;
}
export {product,placeOutdoor,fitsOutdoor,project,footprint};
export function drawOrder(state){
 const records=state.inventory.map(i=>{const [w,d]=footprint(product(i.catalogId),i.placement.rotation);return {id:i.id,rect:{x:i.placement.x,y:i.placement.y,width:w,depth:d},item:i,layer:product(i.catalogId).layer};});
 return [...records.filter(i=>i.layer==='floor'),...orderedDrawables(records.filter(i=>i.layer!=='floor'))].map(i=>i.item);
}
