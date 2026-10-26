// Reproduceerbaar testlandgoed. Geen gratis muntknop of voorbeeldkavel in de leerlinginterface.
import {houseExample} from './house-example.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {placeOutdoor,buyParcel,startProject,advanceProject} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {projectType} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
import {validateGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
export function estateExample(){
 const s=houseExample();s.profile.id='phase4-example';for(let n=0;n<500;n++)reward(s,simulate({relation:'above'}));
 const sports=buyParcel(s,{id:'example-sports',anchorId:'garden-1',direction:'east',kind:'projects'});s.estate.parcels.find(p=>p.id===sports).name='Sport & ontspanning';
 let serial=0;const put=(type,x,y,r=0)=>{const id=buy(s,type,'outside-example-'+serial++);placeOutdoor(s,id,x,y,r);};
 for(const [id,x,y,r]of [
  ['garden-tree',-3,-3,0],['garden-tree',-3,3,0],['garden-tree',-3,10,0],['garden-tree',13,-3,0],['garden-tree',17,8,0],
  ['garden-shrub',-3,17,0],['garden-shrub',15,17,0],['garden-flowers',9,8,0],['garden-flowers',13,17,0],
  ['garden-bench',10,7,0],['garden-bench',-3,15,1],['garden-table',9,15,0],['garden-swing',13,14,0],['garden-trampoline',16,15,0],
  ['garden-pond',9,10,0],['garden-fountain',14,8,0],['garden-umbrella',12,6,0],['garden-lounger',9,6,0],['garden-shed',13,1,0],
  ['garden-vegetables',16,3,0],['garden-light',8,5,0],['garden-light',18,6,0],['garden-light',8,18,0],['garden-light',2,17,0]
 ])put(id,x,y,r);
 for(const [type,x,y]of [['sport-football',22,-2],['sport-basketball',34,-2],['sport-tennis',33,5],['sport-pool',22,7],['sport-skate',33,12],['sport-stand',22,15]]){const id=type+'-example';startProject(s,type,id,x,y);for(let phase=2;phase<=projectType(type).stages.length;phase++)advanceProject(s,id,phase);}
 const paths=new Set();for(let y=6;y<=18;y++)paths.add('7,'+y);for(let x=7;x<=41;x++)paths.add(x+',18');for(let y=-3;y<=18;y++)paths.add('20,'+y);for(const key of paths){const [x,y]=key.split(',').map(Number);put('garden-path',x,y);}
 for(let x=-4;x<20;x++)put('garden-fence',x,-4);for(let y=-3;y<20;y++)put('garden-fence',-4,y,1);
 s.design.estate={view:'estate',focus:'all',zoneId:'garden-1',camera:{x:0,y:0,zoom:1}};validateGame(s);return s;
}
