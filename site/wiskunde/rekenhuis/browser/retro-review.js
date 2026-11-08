// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Geïsoleerde echte spelwereld. Geen toegang tot de gewone sleutel of leerlingdata.
import {newGame,load,exportGame} from './storage.js';
import {buy} from './shop.js';
import {place} from './world.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
export const RETRO_KEY='rekenhuis_retro_voorbeeld_v1';
export const retroLayout=Object.freeze([['sofa',1,4,0],['desk',3,1,0],['gaming-pc',5,2,0]].map(Object.freeze));
export function retroTrialState(){
 const s=newGame();s.profile.id='retro-example-v1';s.design.mode='own';
 s.world.rooms[0].name='Retro Arcade';
 for(let n=0;n<6;n++)reward(s,simulate());
 for(const [type,x,y,r]of retroLayout)place(s,buy(s,type,'retro-example:'+type),'room-1',x,y,r);
 exportGame(s);return s;
}
export function loadRetroTrial(storage){
 const loaded=load({getItem:()=>storage.getItem(RETRO_KEY)??exportGame(retroTrialState())});
 if(!loaded.writable)loaded.state=retroTrialState();
 return loaded;
}
