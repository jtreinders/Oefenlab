// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Eigen beoordelingsspel; geen leerlingvoortgang lezen of aanvullen.
import {newGame,load,exportGame} from './storage.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buy} from './shop.js';
import {placeOutdoor} from './estate.js';
export const GARDEN_KEY='rekenhuis_proef_4d_v1';
export const gardenIds=Object.freeze(['garden-tree','garden-shrub','garden-flowers','garden-bench','garden-umbrella','garden-lounger','garden-pond','garden-fence']);
export function gardenReviewState(){
 const s=newGame();s.profile.id='garden-review-4d';s.design.mode='own';s.design.estate.view='estate';s.design.estate.camera={x:-80,y:-60,zoom:1.5};
 for(let n=0;n<100;n++)reward(s,simulate({relation:'above'}));
 const positions=[[-3,8],[0,10],[3,10],[9,2],[13,2],[16,2],[10,7],[7,13]];
 gardenIds.forEach((type,n)=>{const id=buy(s,type,'garden-review-'+n);placeOutdoor(s,id,...positions[n],0);});
 exportGame(s);return s;
}
export function gardenStorage(storage){return {getItem:()=>storage.getItem(GARDEN_KEY)??exportGame(gardenReviewState()),setItem:(_key,value)=>storage.setItem(GARDEN_KEY,value)};}
export function loadGardenTrial(storage){const loaded=load(gardenStorage(storage));if(!loaded.writable)loaded.state=gardenReviewState();return loaded;}
