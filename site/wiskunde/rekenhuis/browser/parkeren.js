// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {product} from './config.js';
import {OUTSIDE,placeOutdoor,fitsOutdoor,homeRooms,intersects,projectItems} from './estate.js';
import {footprint} from './world.js';
const garageType='estate-garage';
const garageCars=Object.freeze({
 'estate-car-blue':'basis','estate-car-mini':'mini','estate-car-golf':'golf','estate-car-porsche':'porsche','estate-car-f40':'f40'
});
const relations=s=>s.estate?.parking??[];
const own=(s,iid)=>s.inventory.find(i=>i.id===iid);
export const isGarage=i=>i?.catalogId===garageType;
export const isGarageCar=i=>Object.hasOwn(garageCars,i?.catalogId);
export const parkingGarage=(s,carId)=>relations(s).find(p=>p.carId===carId)?.garageId??null;
export const parkingCar=(s,garageId)=>relations(s).find(p=>p.garageId===garageId)?.carId??null;
export const placementLocked=(s,id)=>Boolean(parkingGarage(s,id)||parkingCar(s,id));
export const garageCutaway=i=>isGarageCar(i)?'assets/parkeren/'+garageCars[i.catalogId]+'.webp':null;
const require=(ok,msg)=>{if(!ok)throw Error(msg);};
const same=(a,b)=>a?.roomId===b.roomId&&a.x===b.x&&a.y===b.y&&a.rotation===b.rotation;
function garageWithPlace(s,id){
 const g=own(s,id);
 require(isGarage(g)&&g.placement?.roomId===OUTSIDE,'Plaats eerst je eigen garage op het landgoed.');
 const {x,y,rotation}=g.placement;
 require(Number.isInteger(x)&&Number.isInteger(y)&&[0,1,2,3].includes(rotation),'Ongeldige plaatsing van de garage.');
 const p=product(g.catalogId);
 require(p?.width===4&&p.depth===4,'Deze garage heeft geen passende parkeerplek.');
 return g;
}
function ownCar(s,id){
 const i=own(s,id);
 require(isGarageCar(i),'Kies een auto die van jou is.');
 const p=product(i.catalogId);
 require(p?.width===2&&p.depth===3,'Deze auto past niet door de garageopening.');
 return i;
}
export function driveway(s,garageId){
 const {x,y,rotation}=garageWithPlace(s,garageId).placement;
 // In het Rekenhuis ligt de garagedeur van aanzicht 0 aan de +y-rand;
 // de modellen draaien op dezelfde vier richtingen.
 const [dx,dy]=[[1,4],[4,1],[1,-3],[-3,1]][rotation];
 return {roomId:OUTSIDE,x:x+dx,y:y+dy,rotation};
}
export function hasDriveway(s,garageId,carId){
 const i=ownCar(s,carId);
 const d=driveway(s,garageId);
 return fitsOutdoor(s,i,d.x,d.y,d.rotation);
}
export function stageCar(s,garageId,carId){
 const i=ownCar(s,carId),p=driveway(s,garageId);
 require(!parkingGarage(s,i.id),'Deze auto staat al in een garage. Rijd eerst uit.');
 require(hasDriveway(s,garageId,carId),'De oprit is niet vrij of valt buiten je landgoed.');
 placeOutdoor(s,i.id,p.x,p.y,p.rotation);
}
export function parkCar(s,garageId,carId){
 const i=ownCar(s,carId),p=driveway(s,garageId);
 require(!parkingCar(s,garageId),'Deze garage is bezet. Rijd eerst uit.');
 require(!parkingGarage(s,carId),'Deze auto staat al in een garage.');
 require(same(i.placement,p),'Zet de auto eerst recht op de oprit.');
 require(hasDriveway(s,garageId,carId),'De oprit is niet vrij of valt buiten je landgoed.');
 i.placement=null;
 (s.estate.parking??=[]).push({garageId,carId});
}
export function exitCar(s,garageId){
 const carId=parkingCar(s,garageId);
 require(carId,'Er staat geen auto in deze garage.');
 const i=ownCar(s,carId),p=driveway(s,garageId);
 require(hasDriveway(s,garageId,carId),'De uitrit is geblokkeerd of valt buiten je landgoed. Maak de oprit vrij.');
 s.estate.parking=s.estate.parking.filter(link=>link.garageId!==garageId);
 placeOutdoor(s,i.id,p.x,p.y,p.rotation);
}
export function validateParking(s){
 if(!Object.hasOwn(s.estate,'parking'))return;
 const links=s.estate.parking;
 require(Array.isArray(links)&&links.length<=Math.floor(s.inventory.length/2),'Ongeldige parkeerregistratie.');
 const garages=new Set(),cars=new Set();
 for(const link of links){
  require(link&&Object.getPrototypeOf(link)===Object.prototype&&Object.keys(link).sort().join(',')==='carId,garageId'&&typeof link.garageId==='string'&&typeof link.carId==='string'&&link.carId!==link.garageId,'Ongeldige parkeerregistratie.');
  require(!garages.has(link.garageId)&&!cars.has(link.carId),'Dubbele parkeerregistratie.');
  const g=garageWithPlace(s,link.garageId),i=ownCar(s,link.carId);
  require(i.placement===null,'De auto staat dubbel: in een garage én op het landgoed.');
  const [w,d]=footprint(product(i.catalogId),g.placement.rotation);
  require((w===2&&d===3)||(w===3&&d===2),'Deze auto past niet in de garage.');
  // Los tuinmeubilair mag tijdelijk de uitrit blokkeren; een permanent
  // bouwdeel mag een geparkeerde auto niet onherstelbaar opsluiten.
  const exit=driveway(s,link.garageId),lane={...exit,width:w,depth:d};
  const fixed=projectItems(s).map(obj=>{
   const pos=obj.placement,[width,depth]=footprint(product(obj.catalogId),pos.rotation);
   return {...pos,width,depth};
  });
  const rooms=homeRooms(s).map(r=>({x:r.x-1,y:r.y-1,width:r.width+2,depth:r.depth+2}));
  require(![...fixed,...rooms].some(r=>intersects(lane,r)),'Een vast bouwdeel blokkeert de uitrit van een bezette garage. Rijd eerst uit.');
  garages.add(link.garageId);cars.add(link.carId);
 }
}
