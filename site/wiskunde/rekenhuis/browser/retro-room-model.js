// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {newGame,load,exportGame} from './storage.js';import {reward} from './rewards.js';import {simulate} from './results.js';import {buy} from './shop.js';import {place} from './world.js';
export const RETRO_PRODUCTION_KEY='rekenhuis_productie_retro_v1';
export function retroProductionState(){const s=newGame();s.profile.id='production-retro';s.design.mode='own';s.world.rooms[0].name='Retro Arcade';for(let n=0;n<6;n++)reward(s,simulate());for(const [id,x,y]of [['sofa',1,4],['desk',3,1],['gaming-pc',5,2]])place(s,buy(s,id,'production:'+id),'room-1',x,y,0);exportGame(s);return s;}
export function loadProductionRetro(storage){const loaded=load({getItem:()=>storage.getItem(RETRO_PRODUCTION_KEY)??exportGame(retroProductionState())});if(!loaded.writable)loaded.state=retroProductionState();return loaded;}
