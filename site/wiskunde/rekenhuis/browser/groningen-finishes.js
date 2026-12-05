// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {hasWestWindow,footprint} from './world.js';
import {product} from './config.js';
export const START='room-1';
export const groningenOffer=Object.freeze({
 floor:Object.freeze({name:'Warm eiken clubparket',price:22}),
 wall:Object.freeze({name:'Witte wanden met groene middenbaan',price:26}),
 window:Object.freeze({name:'Groen-wit stadionraam',price:32}),
 badge:Object.freeze({name:'Groen-wit Groningen-schild',price:18})
});
export const groningenSlots=Object.freeze({
 window:Object.freeze({side:'west',start:.75,end:3.3}),
 badge:Object.freeze({side:'north',start:2.22,end:3.78})
});
export const groningenOwned=(room,id)=>Object.hasOwn(room?.groningenFinishes??{},id);
export const groningenActive=(room,id)=>groningenOwned(room,id)&&!room.groningenDefault?.[id];
export const groningenCost=room=>Object.values(room?.groningenFinishes??{}).reduce((a,b)=>a+b,0);
const overlap=(a,b,c,d)=>a<d&&b>c;
export function groningenConflicts(room,x,y,w,d,r,extra){
 return Object.entries(groningenSlots).some(([id,t])=>(extra===id||groningenActive(room,id))&&(
  t.side==='west'?r%2===1&&x===0&&overlap(y,y+d,t.start,t.end)
   :r%2===0&&y===0&&overlap(x,x+w,t.start,t.end)));
}
function wallBlocked(s,room,id){
 const t=groningenSlots[id];
 return (s.world.doors??[]).some(c=>{
  const west=t.side==='west',offset=west?room.y:room.x;
  return (c.from===room.id||c.to===room.id)&&c.axis===(west?'x':'y')&&c.line===(west?room.x:room.y)&&overlap(c.at-offset,c.at-offset+c.width,t.start,t.end);
 });
}
function itemBlocked(s,room,id){
 return s.inventory.some(i=>{
  const p=i.placement,obj=product(i.catalogId);
  if(p?.roomId!==room.id||obj?.layer!=='wall')return false;
  const [w,d]=footprint(obj,p.rotation);
  return groningenConflicts({...room,groningenFinishes:undefined},p.x,p.y,w,d,p.rotation,id);
 });
}
export function groningenInstallIssue(s,room,id){
 if(id==='window'&&!hasWestWindow(room,s.world))return 'Het stadionraam heeft een vrije buitenwand nodig.';
 if(groningenSlots[id]&&(wallBlocked(s,room,id)||itemBlocked(s,room,id)))return 'Maak eerst de vaste wandplek vrij.';
 return '';
}
const startRoomOpen=(s,room)=>room?.id===START&&s.design.mode==='own'&&s.design.estate.view==='house'&&s.design.house.roomId===room.id&&s.design.house.view==='room';
export function groningenIssue(s,roomId,id){
 const item=Object.hasOwn(groningenOffer,id)&&groningenOffer[id];
 if(!item)return 'Onbekend Groningen-artikel.';
 const room=s.world.rooms.find(r=>r.id===roomId);
 if(!startRoomOpen(s,room))return 'Deze afwerking is alleen voor je eigen Startkamer.';
 if(groningenOwned(room,id))return 'Al gekocht voor deze kamer.';
 const blocked=groningenInstallIssue(s,room,id);if(blocked)return blocked;
 if(s.coins<item.price)return 'Je mist nog '+(item.price-s.coins)+' munten.';
 return '';
}
export function buyGroningen(s,roomId,id){
 const issue=groningenIssue(s,roomId,id);
 if(issue)throw Error(issue);
 const room=s.world.rooms.find(r=>r.id===roomId),price=groningenOffer[id].price;
 room.groningenFinishes={...room.groningenFinishes,[id]:price};
 s.coins-=price;s.spentCoins+=price;
 return id;
}
export function setGroningenActive(s,roomId,id,active){
 const room=s.world.rooms.find(r=>r.id===roomId);
 if(!startRoomOpen(s,room)||!groningenOwned(room,id))throw Error('Deze afwerking is niet in je Startkamer gekocht.');
 if(typeof active!=='boolean')throw Error('Ongeldige Groningen-weergave.');
 if(active){
  const issue=groningenInstallIssue(s,room,id);if(issue)throw Error(issue);
 }
 const ordinary={...room.groningenDefault};
 if(active)delete ordinary[id];else ordinary[id]=true;
 if(Object.keys(ordinary).length)room.groningenDefault=ordinary;else delete room.groningenDefault;
 return active;
}
export function validateGroningen(s){
 for(const room of s.world.rooms){
  const purchases=room.groningenFinishes;
  const defaults=room.groningenDefault;
  if(defaults!==undefined&&(defaults===null||Object.getPrototypeOf(defaults)!==Object.prototype
   ||Object.entries(defaults).some(([id,value])=>!Object.hasOwn(groningenOffer,id)||value!==true||!groningenOwned(room,id))))throw Error('Ongeldige Groningen-weergave.');
  if(purchases===undefined)continue;
  if(room.id!==START||purchases===null||Object.getPrototypeOf(purchases)!==Object.prototype||!Object.keys(purchases).length
   ||Object.entries(purchases).some(([id,price])=>!Object.hasOwn(groningenOffer,id)||price!==groningenOffer[id].price)
   ||groningenCost(room)>s.spentCoins)throw Error('Ongeldige Groningen-aankoop.');
  if(groningenActive(room,'window')&&!hasWestWindow(room,s.world))throw Error('Het gekochte stadionraam moet een vrije buitenwand houden.');
  for(const id of Object.keys(groningenSlots))if(groningenActive(room,id)&&(wallBlocked(s,room,id)||itemBlocked(s,room,id)))throw Error('Een gekochte vaste Groningen-wandplek is geblokkeerd.');
 }
}
export function mergeGroningen(incoming,current){
 const a=incoming.world.rooms.find(r=>r.id===START),b=current.world.rooms.find(r=>r.id===START);
 const rest=Math.max(incoming.spentCoins-groningenCost(a),current.spentCoins-groningenCost(b));
 if(b.groningenFinishes)a.groningenFinishes={...a.groningenFinishes,...b.groningenFinishes};
 return rest+groningenCost(a);
}
