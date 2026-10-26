// Alleen test-/beeldmateriaal: elke munt wordt via de bestaande simulator verdiend.
import {newGame,validateGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {defaultFinish} from '../../../site/wiskunde/rekenhuis/house.mjs';
export function houseExample(){
 const s=newGame();s.profile.id='phase3-example';s.design.mode='own';for(let n=0;n<450;n++)reward(s,simulate({relation:'above'}));
 let serial=0;const put=(catalogId,roomId,x,y,rotation=0)=>{const id=buy(s,catalogId,'example-owned-'+serial++);place(s,id,roomId,x,y,rotation);};
 for(const i of s.design.examples['cozy-nature'].filter(i=>i.placement)){const p=i.placement;put(i.catalogId,p.roomId,p.x,p.y,p.rotation);}
 const atelier=buy(s,'small','demo-atelier',{anchorId:'room-1',direction:'east'}),a=s.world.rooms.find(r=>r.id===atelier);a.name='Atelier';a.wallFinish='sage';a.floorFinish='ash';
 for(const [id,x,y,r]of [['desk',1,1,0],['chair',1,2,0],['plant',3,3,0],['lamp',3,0,0],['rug',0,2,0]])put(id,atelier,x,y,r);
 const gaming=buy(s,'large','demo-gaming',{anchorId:'room-1',direction:'south',connection:'passage'}),g=s.world.rooms.find(r=>r.id===gaming);g.name='Gamingkamer';Object.assign(g,defaultFinish('hardcore-gaming'));
 for(const [id,x,y,r]of [['gaming-desk',1,2,0],['gaming-chair',2,3,0],['gaming-pc',4,2,0],['gaming-monitors',3,3,0],['gaming-headset',0,3,0],['gaming-cabinet',0,0,0],['gaming-led',5,0,0],['gaming-rig',3,5,0],['gaming-sofa',0,6,0],['gaming-wall-art',4,0,0]])put(id,gaming,x,y,r);
 const upper=buy(s,'floor','demo-upstairs'),u=s.world.rooms.find(r=>r.id===upper);u.name='Slaapkamer';for(const [id,x,y,r]of [['bed',0,0,0],['desk',3,1,0],['chair',3,2,0],['plant',4,4,0]])put(id,upper,x,y,r);
 s.design.house={roomId:'room-1',floorId:'floor-1',view:'house'};validateGame(s);return s;
}
