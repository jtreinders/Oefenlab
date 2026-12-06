// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {groningenConflicts} from './groningen-finishes.js';
import {product} from './config.js';
export function doorCells(world,roomId){
 const r=world.rooms.find(r=>r.id===roomId);if(!r)return [];
 return (world.doors??[]).filter(d=>d.from===roomId||d.to===roomId).flatMap(d=>Array.from({length:d.width},(_,i)=>d.axis==='x'?{x:d.line===r.x?0:r.width-1,y:d.at+i-r.y}:{x:d.at+i-r.x,y:d.line===r.y?0:r.depth-1}));
}
// Dezelfde raamvoorwaarde voor de architectuur en nieuwe wandartikelen die ramen vrijhouden.
export function hasWestWindow(room,world){
 const doorway=(world.doors??[]).some(c=>(c.from===room.id||c.to===room.id)&&c.axis==='x'&&c.line===room.x);
 const neighbour=world.rooms.some(other=>other.id!==room.id&&other.floorId===room.floorId&&other.x+other.width===room.x&&other.y<room.y+room.depth&&other.y+other.depth>room.y);
 return !doorway&&!neighbour;
}
export function footprint(item,rotation) {return rotation%2?[item.depth,item.width]:[item.width,item.depth];}
export function occupied(item,rotation,x=0,y=0){
 const [w,d]=footprint(item,rotation);
 const offsets=item.occupied?.[rotation]??Array.from({length:w*d},(_,i)=>[i%w,Math.floor(i/w)]);
 return offsets.map(([dx,dy])=>({x:x+dx,y:y+dy}));
}
export function fits(state,instance,roomId,x,y,rotation) {
 const room=state.world.rooms.find(r=>r.id===roomId),item=product(instance.catalogId);
 if(!room||!item||item.finish||!item.locations.includes('indoor')||![x,y,rotation].every(Number.isInteger)||!(item.rotations??[0,1,2,3]).includes(rotation))return false;
 const [w,d]=footprint(item,rotation);
 if(x<0||y<0||x+w>room.width||y+d>room.depth)return false;
 if(item.layer==='wall' && ((rotation%2===0?y!==0:x!==0)||groningenConflicts(room,x,y,w,d,rotation)))return false;
 // Alleen nieuwe opt-in wandartikelen: bestaande wanddecoratie/saves blijven geldig.
 if(item.avoidWindows&&rotation===3&&hasWestWindow(room,state.world)&&y+.18<3.3&&y+d-.18>.75)return false;
 const offsets=item.occupied?.[rotation], intersects=(target,dx,dy)=>offsets?offsets.some(([a,b])=>target.x===dx+a&&target.y===dy+b):target.x>=dx&&target.x<dx+w&&target.y>=dy&&target.y<dy+d;
 if(item.layer!=='floor'&&doorCells(state.world,roomId).some(p=>intersects(p,x,y)))return false;
 return !state.inventory.some(other=>{if(other.id===instance.id||other.placement?.roomId!==roomId)return false;
 if((product(other.catalogId).layer??'furniture')!==(item.layer??'furniture'))return false;
 const p=other.placement,o=product(other.catalogId),[ow,od]=footprint(o,p.rotation);
 if(!(x<p.x+ow&&x+w>p.x&&y<p.y+od&&y+d>p.y))return false;
 if(!offsets&&!o.occupied)return true;
 return occupied(o,p.rotation,p.x,p.y).some(q=>intersects(q,x,y));});
}
export function place(state,id,roomId,x,y,rotation=0) {
 const instance=state.inventory.find(i=>i.id===id);
 if(!instance||!fits(state,instance,roomId,x,y,rotation))throw Error('Hier past het voorwerp niet. Kies een lege plek binnen de kamer.');
 instance.placement={roomId,x,y,rotation};
}
export function store(state,id) {const item=state.inventory.find(i=>i.id===id);if(!item)throw Error('Kies een voorwerp.');item.placement=null;}
export const project=(x,y)=>({x:300+(x-y)*40,y:100+(x+y)*20});
export const unproject=(x,y)=>({x:((x-300)/40+(y-100)/20)/2,y:((y-100)/20-(x-300)/40)/2});
