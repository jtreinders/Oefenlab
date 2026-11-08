// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Apart inrichtingsvoorbeeld volgens het bestaande voorbeeldtuinpatroon.
// Leest nooit de gewone opslagsleutel; alle munten/bezit horen bij dit voorbeeldspel.
import {newGame,load,exportGame} from './storage.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buy} from './shop.js';
import {place} from './world.js';
import {building,product} from './config.js';
export const URBAN_DEMO_KEY='rekenhuis_urban_voorbeeld_v1';
export const urbanLayout=Object.freeze([
 ['urban-bed',0,0,0],['urban-desk',0,3,0],['urban-chair',1,4,0],
 ['urban-shelf',4,0,0],['urban-sofa',3,4,0],['urban-rug',1,2,0],
 ['urban-skateboard',0,5,0],['urban-sport-poster',1,0,0],['urban-floor-lamp',5,3,0]
].map(row=>Object.freeze(row)));
export function urbanReviewState(){
 const s=newGame();s.profile.id='urban-example-v1';s.design.mode='own';
 s.world.rooms[0].name='Urban & Street';
 for(let n=0;n<6;n++)reward(s,simulate());
 for(const [type,x,y,r]of urbanLayout)place(s,buy(s,type,'urban-example:'+type),'room-1',x,y,r);
 exportGame(s);return s;
}
export function loadUrbanExample(storage){return loadExample(storage,URBAN_DEMO_KEY,urbanReviewState);}
export function loadUrbanAtelier(storage){return loadExample(storage,URBAN_ATELIER_KEY,urbanAtelierState);}
function loadExample(storage,key,create){
 const loaded=load({getItem:()=>storage.getItem(key)??exportGame(create())});
 // Bij geblokkeerde/beschadigde proefopslag blijft de ruwe opslag intact; transacties
 // blijven in het venster totdat de gebruiker zelf een herstelbestand importeert.
 if(!loaded.writable)loaded.state=create();
 return loaded;
}

// Tweede, expliciet gekozen voorbeeld. Geen migratie of uitbreiding van het eerste.
export const URBAN_ATELIER_KEY='rekenhuis_urban_atelier_v1';
export const urbanAtelierLayout=Object.freeze([
 ['urban-desk',0,3,0],['urban-shelf',4,0,0],['urban-chair',1,4,0],
 ['urban-bed',5,5,0],['urban-sofa',0,6,0],['urban-rug',1,4,0],
 ['urban-skateboard',4,7,0],['urban-sport-poster',0,0,0],['urban-floor-lamp',4,4,0]
].map(row=>Object.freeze(row)));
export function urbanAtelierState(){
 const s=newGame();s.profile.id='urban-atelier-v1';s.design.mode='own';
 const cost=building.large.price+urbanAtelierLayout.reduce((sum,[type])=>sum+product(type).price,0);
 while(s.coins<cost)reward(s,simulate());
 const roomId=buy(s,'large','urban-atelier',{anchorId:'room-1',direction:'south',connection:'door'});
 s.world.rooms.find(r=>r.id===roomId).name='Urban-atelier';s.design.house.roomId=roomId;
 for(const [type,x,y,r]of urbanAtelierLayout)place(s,buy(s,type,'urban-atelier:'+type),roomId,x,y,r);
 exportGame(s);return s;
}
