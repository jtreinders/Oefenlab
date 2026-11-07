// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Afzonderlijk proefspel; gebruikt bestaande economie, bouw- en opslagfuncties.
import {newGame,load,exportGame} from './storage.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buy} from './shop.js';
import {place} from './world.js';
import {defaultFinish} from './house.js';
export const GAMING_KEY='rekenhuis_gaming_2_voorbeeld_v1';
export const gamingLayout=Object.freeze([
 ['gaming-desk',3,0,0],['gaming-monitors',3,1,0],['gaming-chair',4,2,2],
 ['gaming-pc',5,1,0],['gaming-headset',1,3,0],['gaming-cabinet',0,6,1],
 ['gaming-led',5,0,0],['gaming-sofa',3,6,0],['gaming-bed',0,3,0],
 ['gaming-rug',2,3,0],['gaming-wall-art',3,0,0],['gaming-rig',0,0,0]
].map(Object.freeze));
export function gamingReviewState(){
 const s=newGame();s.profile.id='gaming-2-example-v1';s.design.mode='own';
 // De bestaande grote kamer wordt via de reguliere bouwarchitectuur gekocht.
 while(s.coins<1800)reward(s,simulate());
 const id=buy(s,'large','gaming-2-room',{anchorId:'room-1',direction:'south',connection:'door'});
 const room=s.world.rooms.find(r=>r.id===id);Object.assign(room,defaultFinish('hardcore-gaming'),{name:'Hardcore Gaming 2.0'});s.design.house.roomId=id;
 for(const [type,x,y,r]of gamingLayout)place(s,buy(s,type,'gaming-2:'+type),id,x,y,r);
 exportGame(s);return s;
}
export function loadGamingExample(storage){
 const loaded=load({getItem:()=>storage.getItem(GAMING_KEY)??exportGame(gamingReviewState())});
 if(!loaded.writable)loaded.state=gamingReviewState();return loaded;
}
