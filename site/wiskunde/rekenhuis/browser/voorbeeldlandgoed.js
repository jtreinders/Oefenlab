// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {newGame} from './storage.js';
import {buy} from './shop.js';
import {reward} from './rewards.js';
import {simulate} from './results.js';
import {buyParcel,startProject,advanceProject,placeOutdoor,validateEstate} from './estate.js';
import {place} from './world.js';
// Voorbeeld zonder echte spelerdata, winkelacties of opslag.
export function voorbeeldlandgoed(){
 const basis=newGame();
 basis.profile.id='voorbeeldlandgoed';
 while(basis.coins<16000)reward(basis,simulate({relation:'above'}));
 basis.design.mode='own';
 basis.design.estate.view='estate';
 basis.design.estate.focus='all';
 buy(basis,'small','bijkamer',{anchorId:'room-1',direction:'south',connection:'passage'});
 const rooms=basis.world.rooms;
 for(const [id,x,y,floor,r=0] of [['bed',0,1,0],['plant',0,0,0],['rug',2,2,0],['desk',4,0,0],['wall-art',1,0,0],['sofa',1,2,1],['side-table',2,1,1],['lamp',3,1,1],['cabinet',0,0,1,1]]) {
  try{const item=buy(basis,id,'kamer-'+id);place(basis,item,rooms[floor].id,x,y,r);}catch(e){if(id!=='wall-art')throw Error(id+': '+e.message);}
 }
 buyParcel(basis,{id:'waterkavel',anchorId:'garden-1',direction:'north'});
 buyParcel(basis,{id:'sportkavel',anchorId:'garden-1',direction:'east'});
 basis.design.estate.zoneId='waterkavel';
 basis.estate.parcels.find(p=>p.id==='waterkavel').name='Zwembadterras';
 let i=0;
 function zet(id,x,y,rotation=0){const inst=buy(basis,id,'beeld-'+(++i));try{placeOutdoor(basis,inst,x,y,rotation);}catch(e){throw Error(id+' '+x+','+y+': '+e.message);}}
 for(const [id,x,y,r] of [
  ['garden-tree',-3,-4,1],['garden-tree',11,0,2],['garden-tree',10,-11,0],
  ['garden-shrub',6,-4,0],['garden-shrub',9,-4,1],['garden-shrub',12,-3,2],
  ['garden-flowers',9,-3,0],['garden-flowers',-2,2,1],['garden-flowers',3,-3,2],
  ['garden-pond',9,4,0],['garden-bench',8,7,0],['garden-table',10,8,0],
  ['garden-fence',1,-13,0],['garden-fence',2,-13,0],['garden-fence',3,-13,0],
  ['garden-fence',4,-13,0],['garden-fence',5,-13,0],['garden-shrub',0,-11,1],
  ['garden-shrub',11,-6,0],['garden-light',6,-2,0],
  ['garden-shrub',11,-5,2],['garden-shrub',8,-3,1],['garden-shrub',9,0,1],
  ['garden-flowers',8,4,1],['garden-flowers',12,4,0],['garden-flowers',-3,6,0],
  ['garden-shrub',-3,3,2],['garden-shrub',-3,5,1],
  ['garden-tree',17,-2,1],['garden-tree',31,-4,0],['garden-tree',29,6,2],
  ['garden-shrub',24,5,0],['garden-shrub',31,4,3],['garden-shrub',18,-3,2],
  ['garden-flowers',16,3,1],['garden-flowers',18,3,0],['garden-flowers',21,5,2],
  ['garden-bench',17,0,1],['garden-light',18,1,1],
  ['garden-shrub',14,3,0],['garden-tree',4,12,2],['garden-shrub',5,11,0],['garden-flowers',3,11,0],
 ])zet(id,x,y,r);
 startProject(basis,'sport-pool','voorbeeld-zwembad',1,-12,0);
 for(let f=2;f<=4;f++)advanceProject(basis,'voorbeeld-zwembad',f);
 startProject(basis,'sport-football','voorbeeld-voetbal',20,-2,0);
 for(let f=2;f<=3;f++)advanceProject(basis,'voorbeeld-voetbal',f);
 startProject(basis,'sport-stand','voorbeeld-tribune',23,-4,0);
 for(let f=2;f<=3;f++)advanceProject(basis,'voorbeeld-tribune',f);
 const zwembadpad=[[7,2],[8,2],[9,2],[10,2],[10,1],[10,0],[10,-1],[10,-2],[10,-3],[10,-4],[10,-5],[10,-6],[10,-7],[9,-7]];
 const sportpad=Array.from({length:9},(_,i)=>[11+i,2]);
 const tribunepad=[...[1,0,-1,-2,-3,-4].map(y=>[19,y]),[20,-4],[21,-4],[22,-4]];
 for(const [x,y] of [...zwembadpad,...sportpad,...tribunepad])zet('garden-path',x,y);
 validateEstate(basis);
 return basis;
}
