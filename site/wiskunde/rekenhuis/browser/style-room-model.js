// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {newGame,load,exportGame} from './storage.js';
import {catalog,product} from './config.js';
import {reward} from './rewards.js';import {simulate} from './results.js';import {buy} from './shop.js';import {place} from './world.js';import {defaultFinish} from './house.js';
export const roomNames={'cozy-nature':'Cozy & Nature','urban-street':'Urban & Street'};
export const styleKey=style=>'rekenhuis_productie_'+style+'_v1';
const layouts={
 'cozy-nature':[['cabinet',0,0],['desk',3,0],['wall-art',3,0],['bed',0,2],['chair',3,2],['plant',5,2],['sofa',1,4],['side-table',4,4],['lamp',5,4],['rug',2,3]],
 'urban-street':[['urban-shelf',0,0],['urban-desk',3,0],['urban-sport-poster',3,0],['urban-bed',0,2],['urban-chair',3,2],['urban-sofa',1,4],['urban-skateboard',4,4],['urban-floor-lamp',5,4],['urban-rug',2,3]]
};
export function styleRoomState(style){
 if(!roomNames[style])throw Error('Onbekende collectie');const s=newGame();s.profile.id='production-'+style;s.design.mode='own';
 // Urban blijft een presentatieprofiel boven het bestaande Cozy-savecontract.
 const savedStyle=style==='urban-street'?'cozy-nature':style;
 Object.assign(s.world.rooms[0],defaultFinish(savedStyle),{name:roomNames[style]});
 const list=catalog.filter(i=>i.style===style);while(s.coins<list.reduce((n,i)=>n+i.price,0))reward(s,simulate());
 for(const [id,x,y,r=0]of layouts[style])place(s,buy(s,id,'production:'+id),'room-1',x,y,r);
 exportGame(s);return s;
}
export function loadStyleRoom(storage,style){const loaded=load({getItem:()=>storage.getItem(styleKey(style))??exportGame(styleRoomState(style))});if(!loaded.writable)loaded.state=styleRoomState(style);return loaded;}
