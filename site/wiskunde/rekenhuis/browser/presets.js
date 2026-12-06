// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {catalog,collections} from './config.js';
const layouts={
 'cozy-nature':[['bed',0,0,0],['cabinet',3,0,0],['desk',0,3,1],['chair',1,4,0],['sofa',3,4,0],['lamp',5,0,0],['plant',0,5,0],['side-table',5,4,0],['wall-art',1,0,0],['rug',2,2,0]],
 'hardcore-gaming':[['gaming-desk',1,0,0],['gaming-chair',2,1,0],['gaming-pc',4,0,0],['gaming-monitors',3,1,0],['gaming-headset',0,0,0],['gaming-cabinet',0,2,1],['gaming-led',5,0,0],['gaming-rig',3,2,0],['gaming-sofa',1,4,0],['gaming-wall-art',3,0,0]]
};
export function exampleInventory(style){
 return catalog.filter(p=>p.assetVersion===2&&p.locations.includes('indoor')&&Object.hasOwn(collections,p.style)).map(p=>{const row=layouts[style].find(([id])=>id===p.id);return {id:`example:${style}:${p.id}`,catalogId:p.id,placement:row?{roomId:'room-1',x:row[1],y:row[2],rotation:row[3]}:null};});
}
export function newDesign(mode='cozy-nature'){
 return {mode,style:'cozy-nature',paused:false,examples:Object.fromEntries(Object.keys(layouts).map(style=>[style,exampleInventory(style)])),
 cameras:Object.fromEntries(['own',...Object.keys(layouts)].map(key=>[key,{x:0,y:0,zoom:1}]))};
}
export const exampleWorld=()=>({plots:[{id:'plot-1'}],floors:[{id:'floor-1',plotId:'plot-1'}],rooms:[{id:'room-1',floorId:'floor-1',width:6,depth:6}],doors:[]});
export function workspace(state){return state.design.mode==='own'?state:{inventory:state.design.examples[state.design.mode],world:exampleWorld()};}
export function roomStyle(state){return state.design.mode==='own'?(state.world.rooms.find(r=>r.id===state.design.house.roomId)?.style??state.design.style):state.design.mode;}
