// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Fictieve beoordelingsscène, uitsluitend voor de vergelijkingspagina. Nooit opgeslagen.
import {newGame,validateGame} from './storage.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buy} from './shop.js';
import {place} from './world.js';
import {placeOutdoor,fitsOutdoor} from './estate.js';
export function treeReviewState(count=4){
 if(![1,4,16,32].includes(count))throw Error('Ongeldig aantal proefbomen.');
 const s=newGame();s.profile.id='tree-review';s.design.mode='own';s.design.estate.view='estate';
 for(let n=0;n<100;n++)reward(s,simulate({relation:'above'}));
 let serial=0;
 if(count===4){
  for(const i of s.design.examples['cozy-nature'].filter(i=>i.placement)){const id=buy(s,i.catalogId,'review-'+serial++),p=i.placement;place(s,id,'room-1',p.x,p.y,p.rotation);}
  for(const [type,x,y]of [['garden-bench',10,2],['garden-pond',9,8],['garden-flowers',6,10],['garden-path',7,6],['garden-path',7,7],['garden-path',7,8]]){const id=buy(s,type,'review-'+serial++);placeOutdoor(s,id,x,y,0);}
 }
 const positions=count===4?[[-3,-3],[10,-3],[14,10],[0,12]]:Array.from({length:64},(_,i)=>[-4+i%8*3,-4+Math.floor(i/8)*3]);
 let planted=0;
 for(const [x,y]of positions){if(planted===count)break;const candidate={id:'candidate',catalogId:'garden-tree'};if(!fitsOutdoor(s,candidate,x,y,planted%4))continue;const id=buy(s,'garden-tree','review-tree-'+planted);placeOutdoor(s,id,x,y,planted%4);planted++;}
 if(planted!==count)throw Error('Niet alle proefbomen passen.');validateGame(s);return s;
}
