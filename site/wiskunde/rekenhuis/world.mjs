import {product} from './config.mjs';
export function footprint(item,rotation) {return rotation%2?[item.depth,item.width]:[item.width,item.depth];}
export function fits(state,instance,roomId,x,y,rotation) {
 const room=state.world.rooms.find(r=>r.id===roomId),item=product(instance.catalogId);
 if(!room||!item||![x,y,rotation].every(Number.isInteger)||rotation<0||rotation>3)return false;
 const [w,d]=footprint(item,rotation);
 if(x<0||y<0||x+w>room.width||y+d>room.depth)return false;
 return !state.inventory.some(other=>{if(other.id===instance.id||other.placement?.roomId!==roomId)return false;
 const p=other.placement,[ow,od]=footprint(product(other.catalogId),p.rotation);
 return x<p.x+ow && x+w>p.x && y<p.y+od && y+d>p.y;});
}
export function place(state,id,roomId,x,y,rotation=0) {
 const instance=state.inventory.find(i=>i.id===id);
 if(!instance||!fits(state,instance,roomId,x,y,rotation))throw Error('Hier past het voorwerp niet. Kies een lege plek binnen de kamer.');
 instance.placement={roomId,x,y,rotation};
}
export function store(state,id) {const item=state.inventory.find(i=>i.id===id);if(!item)throw Error('Kies een voorwerp.');item.placement=null;}
export const project=(x,y)=>({x:300+(x-y)*40,y:100+(x+y)*20});
