// Los beoordelingsbestand: één bestaande kamer en één tuin. Geen leerlinggegevens.
import {newGame,validateGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {placeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
export function visualExample(){
 const s=newGame();s.profile.id='visual-quality-review';s.design.mode='own';for(let n=0;n<80;n++)reward(s,simulate({relation:'above'}));let serial=0;
 for(const i of s.design.examples['cozy-nature'].filter(i=>i.placement)){const id=buy(s,i.catalogId,'review-'+serial++),p=i.placement;place(s,id,'room-1',p.x,p.y,p.rotation);}
 const put=(type,x,y,r=0)=>{const id=buy(s,type,'review-'+serial++);placeOutdoor(s,id,x,y,r);};
 for(const [type,x,y]of [['garden-tree',-3,-3],['garden-tree',10,-3],['garden-tree',13,10],['garden-tree',0,12],['garden-shrub',-3,13],['garden-shrub',6,12],['garden-flowers',-3,9],['garden-flowers',4,10],['garden-flowers',11,13],['garden-bench',8,4],['garden-bench',-3,6],['garden-pond',10,6],['garden-shed',10,0],['garden-vegetables',10,10]])put(type,x,y);
 const paths=new Set();for(let y=-1;y<=15;y++)paths.add('7,'+y);for(let x=-2;x<=13;x++)paths.add(x+',14');for(const cell of paths){const [x,y]=cell.split(',').map(Number);put('garden-path',x,y);}
 s.design.estate.view='estate';validateGame(s);return s;
}
if(process.argv.includes('--export')){const {writeFile}=await import('node:fs/promises');await writeFile(new URL('voorbeeld-tuin.json',import.meta.url),exportGame(visualExample())+'\n');console.log('Geldige losse beoordelingssave geschreven: één kamer en één tuin.');}
