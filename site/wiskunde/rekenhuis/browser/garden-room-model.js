// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {newGame,load,exportGame} from './storage.js';import {catalog} from './config.js';import {reward} from './rewards.js';import {simulate} from './results.js';import {buy} from './shop.js';import {placeOutdoor} from './estate.js';
export const GARDEN_PRODUCTION_KEY='rekenhuis_productie_garden_v1';
export function gardenProductionState(){const s=newGame();s.profile.id='production-garden';s.design.mode='own';s.design.estate.view='estate';
 const layout=[['garden-tree',8,0],['garden-shrub',10,0],['garden-flowers',12,0],['garden-shed',16,0],['garden-swing',8,3],['garden-trampoline',12,3],['garden-pond',16,4],['garden-fountain',10,7],['garden-table',13,7],['garden-bench',8,7],['garden-umbrella',16,8],['garden-lounger',18,8],['garden-fence',19,1],['garden-light',19,5],['garden-vegetables',8,10],['garden-path',11,10]];
 const list=catalog.filter(i=>i.style==='garden');while(s.coins<list.reduce((n,i)=>n+i.price,0))reward(s,simulate());for(const [id,x,y]of layout)placeOutdoor(s,buy(s,id,'production:'+id),x,y,0);exportGame(s);return s;}
export function loadProductionGarden(storage){const loaded=load({getItem:()=>storage.getItem(GARDEN_PRODUCTION_KEY)??exportGame(gardenProductionState())});if(!loaded.writable)loaded.state=gardenProductionState();return loaded;}
