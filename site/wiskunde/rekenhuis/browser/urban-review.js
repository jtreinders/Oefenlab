// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Apart inrichtingsvoorbeeld volgens het bestaande voorbeeldtuinpatroon.
// Leest nooit de gewone opslagsleutel; alle munten/bezit horen bij dit voorbeeldspel.
import {newGame,load,exportGame} from './storage.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buy} from './shop.js';
import {place} from './world.js';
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
export function loadUrbanExample(storage){
 const loaded=load({getItem:()=>storage.getItem(URBAN_DEMO_KEY)??exportGame(urbanReviewState())});
 // Bij geblokkeerde/beschadigde proefopslag blijft de ruwe opslag intact; transacties
 // blijven in het venster totdat de gebruiker zelf een herstelbestand importeert.
 if(!loaded.writable)loaded.state=urbanReviewState();
 return loaded;
}
