// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {product} from './config.js';
import {estateRules,areaTypes,projectType} from './estate-config.js';
import {footprint} from './world.js';
import {placementLocked,validateParking} from './parkeren.js';
export const OUTSIDE='outdoors';
export const newEstate=()=>({parcels:[{id:'garden-1',x:-4,y:-4,width:24,depth:24,kind:'garden',name:'Tuin bij het huis'}],projects:[],receipts:[]});
export const estateDesign=()=>({view:'house',zoneId:'garden-1',focus:'zone',camera:{x:0,y:0,zoom:1}});
export const intersects=(a,b)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.depth&&a.y+a.depth>b.y;
export const homeRooms=s=>s.world.rooms.filter(r=>s.world.floors.find(f=>f.id===r.floorId)?.level===0);
const rect=(item,p)=>{const [width,depth]=footprint(item,p.rotation);return {x:p.x,y:p.y,width,depth};};
const pondId='garden-pond';
function spansPond(bridge,pond){
 if(pond.width!==3||pond.depth!==3)return false;
 // Het middendeel overspant drie watertegels. Aan elk einde
 // blijft één strook van twee tegels over voor de twee steunpunten op land.
 if(bridge.width===5&&bridge.depth===2)return bridge.x+1===pond.x&&bridge.y>=pond.y&&bridge.y+2<=pond.y+3;
 return bridge.width===2&&bridge.depth===5&&bridge.y+1===pond.y&&bridge.x>=pond.x&&bridge.x+2<=pond.x+3;
}
export function bridgePond(items,bridge,placement=bridge.placement){
 const productInfo=product(bridge.catalogId);
 if(!productInfo?.spansPond||!placement)return;
 const crossing=rect(productInfo,placement);
 return items.find(i=>i.catalogId===pondId&&i.placement&&spansPond(crossing,rect(product(i.catalogId),i.placement)));
}
function strandsBridge(items,pond,next){
 if(pond.catalogId!==pondId||!pond.placement)return false;
 const previous=rect(product(pond.catalogId),pond.placement);
 return items.some(i=>{
  const item=product(i.catalogId);
  if(!item.spansPond||!i.placement)return false;
  const crossing=rect(item,i.placement);
  return spansPond(crossing,previous)&&(!next||!spansPond(crossing,next));
 });
}
export const projectItems=s=>(s.estate?.projects??[]).map(p=>({id:'project:'+p.id,catalogId:p.type,projectId:p.id,phase:p.phase,placement:p.placement}));
export const outdoorItems=s=>[...s.inventory.filter(i=>product(i.catalogId)?.locations.includes('outdoor')),...projectItems(s)];
export function houseBlocked(s,room){return outdoorItems(s).some(i=>i.placement&&intersects({...room,x:room.x-1,y:room.y-1,width:room.width+2,depth:room.depth+2},rect(product(i.catalogId),i.placement)));}
export function fitsOutdoor(s,instance,x,y,rotation=0){
 const item=product(instance.catalogId);
 if(!s.estate||!item?.locations.includes('outdoor')||![x,y,rotation].every(Number.isInteger)||!item.rotations.includes(rotation))return false;
 const candidate=rect(item,{x,y,rotation});
 for(let xx=x;xx<x+candidate.width;xx++)for(let yy=y;yy<y+candidate.depth;yy++)if(!s.estate.parcels.some(p=>xx>=p.x&&xx<p.x+p.width&&yy>=p.y&&yy<p.y+p.depth&&(item.kind==='project'?item.zones.includes(p.kind):['garden','projects'].includes(p.kind))))return false;
 if(homeRooms(s).some(r=>intersects(candidate,{x:r.x-1,y:r.y-1,width:r.width+2,depth:r.depth+2})))return false;
 const items=outdoorItems(s);
 const pond=bridgePond(items,instance,{x,y,rotation});
 if((item.spansPond&&!pond)||strandsBridge(items,instance,candidate))return false;
 return !items.some(other=>{
  if(other.id===instance.id||!other.placement||other===pond)return false;
  const op=product(other.catalogId);
  if(item.kind!=='project'&&op.kind!=='project'&&item.layer!==op.layer)return false;
  const otherRect=rect(op,other.placement);
  if(instance.catalogId===pondId&&op.spansPond&&spansPond(otherRect,candidate))return false;
  return intersects(candidate,otherRect);
 });
}
export function placeOutdoor(s,id,x,y,rotation=0){
 if(placementLocked(s,id))throw Error('Rijd eerst uit de garage voordat je de garage of auto verplaatst.');
 const instance=outdoorItems(s).find(i=>i.id===id);
 if(!instance||!fitsOutdoor(s,instance,x,y,rotation))throw Error('Hier past het buitenobject niet. Blijf binnen geschikte kavels en maak de plek vrij.');
 const target=instance.projectId?s.estate.projects.find(p=>p.id===instance.projectId):s.inventory.find(i=>i.id===id);target.placement={roomId:OUTSIDE,x,y,rotation};
}
export function rotateOutdoor(s,id,rotation){
 const items=outdoorItems(s),instance=items.find(i=>i.id===id),position=instance?.placement;
 if(!position)throw Error('Dit buitenobject is nog niet geplaatst.');
 const pond=bridgePond(items,instance)?.placement,vertical=position.rotation%2===1;
 if(!pond||vertical===(rotation%2===1))return placeOutdoor(s,id,position.x,position.y,rotation);
 // Na een kwartslag ligt de linkerbovenhoek elders. Bewaar welke twee
 // van de drie tegels het brugdek volgt op de nieuwe as.
 const lane=vertical?position.x-pond.x:position.y-pond.y;
 const x=vertical?pond.x-1:pond.x+lane,y=vertical?pond.y+lane:pond.y-1;
 return placeOutdoor(s,id,x,y,rotation);
}
export function storeOutdoor(s,id){
 const item=s.inventory.find(i=>i.id===id);
 if(!item||!product(item.catalogId)?.locations.includes('outdoor'))throw Error('Onbekend buitenobject.');
 if(placementLocked(s,id))throw Error('Rijd eerst uit de garage voordat je de garage of auto opbergt.');
 if(strandsBridge(outdoorItems(s),item))throw Error('Berg de brug eerst op voordat je de vijver opbergt.');
 item.placement=null;
}
const validId=id=>typeof id==='string'&&id.length>0&&id.length<=180;
function canPay(s,amount,actionId){if(!validId(actionId)||s.estate.receipts.some(r=>r.actionId===actionId))throw Error('Deze bouwbetaling is al verwerkt of ongeldig.');if(s.coins<amount)throw Error('Je hebt nog niet genoeg munten voor deze bouwfase.');if(!Number.isSafeInteger(s.spentCoins+amount))throw Error('Muntlimiet bereikt.');}
function pay(s,amount,receipt){s.coins-=amount;s.spentCoins+=amount;s.estate.receipts.push({...receipt,amount});}
export function startProject(s,type,id,x,y,rotation=0,actionId=id+':1'){
 const spec=projectType(type);
 if(!spec||!validId(id)||s.estate.projects.some(p=>p.id===id)||s.estate.projects.length>=estateRules.maxProjects)throw Error('Onbekend, dubbel of te veel bouwprojecten.');
 const instance={id:'project:'+id,catalogId:type};
 if(!fitsOutdoor(s,instance,x,y,rotation))throw Error('Dit project past niet. Kies vrije grond op een kavel voor sport en grote projecten.');
 const price=spec.stages[0].price;canPay(s,price,actionId);
 s.estate.projects.push({id,type,phase:1,placement:{roomId:OUTSIDE,x,y,rotation}});pay(s,price,{actionId,kind:'stage',targetId:id,phase:1});return 'project:'+id;
}
export function advanceProject(s,id,expectedPhase,actionId=id+':'+expectedPhase){
 const p=s.estate.projects.find(p=>p.id===id),spec=p&&projectType(p.type);
 if(!p||expectedPhase!==p.phase+1||expectedPhase>spec.stages.length)throw Error('Deze fase is al afgerond of kan nog niet worden gebouwd.');
 const amount=spec.stages[expectedPhase-1].price;canPay(s,amount,actionId);pay(s,amount,{actionId,kind:'stage',targetId:id,phase:expectedPhase});p.phase=expectedPhase;
}
const adjacent=(a,b)=>(a.x+a.width===b.x||b.x+b.width===a.x)&&a.y<b.y+b.depth&&a.y+a.depth>b.y||(a.y+a.depth===b.y||b.y+b.depth===a.y)&&a.x<b.x+b.width&&a.x+a.width>b.x;
export function planParcel(s,{id,anchorId,direction='east',kind='projects'}){
 const anchor=s.estate.parcels.find(p=>p.id===anchorId),size=estateRules.parcelSize;
 if(!validId(id)||!anchor||!Object.hasOwn(areaTypes,kind)||!areaTypes[kind].enabled||!['east','south','west','north'].includes(direction)||s.estate.parcels.length>=estateRules.maxParcels||s.estate.parcels.some(p=>p.id===id))throw Error('Ongeldig, dubbel of te veel kavelplannen.');
 const p={id,x:anchor.x+(direction==='east'?size:direction==='west'?-size:0),y:anchor.y+(direction==='south'?size:direction==='north'?-size:0),width:size,depth:size,kind,name:(kind==='garden'?'Tuin':'Sportkavel')+' '+(s.estate.parcels.length+1)};
 if(Math.abs(p.x)>estateRules.maxCoordinate||Math.abs(p.y)>estateRules.maxCoordinate||s.estate.parcels.some(other=>intersects(p,other)))throw Error('Hier ligt al een kavel of ligt de uitbreiding te ver weg.');return p;
}
export function buyParcel(s,options){const parcel=planParcel(s,options),actionId='parcel:'+options.id;canPay(s,estateRules.parcelPrice,actionId);pay(s,estateRules.parcelPrice,{actionId,kind:'parcel',targetId:parcel.id});s.estate.parcels.push(parcel);return parcel.id;}
export function estateBounds(s,focus=true){
 const e=s.design?.estate,selected=s.estate.parcels.find(p=>p.id===e?.zoneId),areas=focus&&e?.focus==='zone'?[selected]:[...s.estate.parcels,...homeRooms(s)];
 const minX=Math.min(...areas.map(r=>r.x)),minY=Math.min(...areas.map(r=>r.y)),maxX=Math.max(...areas.map(r=>r.x+r.width)),maxY=Math.max(...areas.map(r=>r.y+r.depth));
 return {x:minX,y:minY,width:maxX-minX,depth:maxY-minY};
}
export function estateCameraLimits(s,zoom){const r=estateBounds(s),span=r.width+r.depth;return {x:(span*40+250)*zoom,y:(span*20+380)*zoom,minZoom:estateRules.minZoom,maxZoom:estateRules.maxZoom};}
export function validateEstate(s){
 const e=s.estate,d=s.design?.estate;
 if(!e||!Array.isArray(e.parcels)||e.parcels.length<1||e.parcels.length>estateRules.maxParcels||!Array.isArray(e.projects)||e.projects.length>estateRules.maxProjects||!Array.isArray(e.receipts)||!d||!['house','estate'].includes(d.view)||!['zone','all'].includes(d.focus))throw Error('Ongeldig landgoed.');
 for(const list of [e.parcels,e.projects])if(new Set(list.map(x=>x.id)).size!==list.length||list.some(x=>!validId(x.id)))throw Error('Dubbele landgoed-ID.');
 if(new Set(e.receipts.map(r=>r.actionId)).size!==e.receipts.length||e.receipts.some(r=>!validId(r.actionId)||!Number.isSafeInteger(r.amount)||r.amount<=0||!['parcel','stage'].includes(r.kind)))throw Error('Ongeldige of dubbele buitenbetaling.');
 const initial=e.parcels.find(p=>p.id==='garden-1');if(!initial||initial.x!==-4||initial.y!==-4||initial.kind!=='garden')throw Error('De oorspronkelijke tuin ontbreekt.');
 for(const p of e.parcels)if(!Object.hasOwn(areaTypes,p.kind)||typeof p.name!=='string'||p.name.length<1||p.name.length>100||![p.x,p.y].every(Number.isInteger)||p.width!==24||p.depth!==24||(p.x+4)%24!==0||(p.y+4)%24!==0||Math.abs(p.x)>estateRules.maxCoordinate||Math.abs(p.y)>estateRules.maxCoordinate||e.parcels.some(other=>p!==other&&intersects(p,other)))throw Error('Ongeldige kavelgrenzen.');
 const seen=new Set(['garden-1']);for(let n=0;n<e.parcels.length;n++)for(const a of e.parcels)for(const b of e.parcels)if(seen.has(a.id)&&adjacent(a,b))seen.add(b.id);if(seen.size!==e.parcels.length)throw Error('Een buitenkavel sluit niet aan.');
 for(const p of e.projects){const spec=projectType(p.type);if(!spec||!Number.isInteger(p.phase)||p.phase<1||p.phase>spec.stages.length||p.placement?.roomId!==OUTSIDE||!fitsOutdoor(s,{id:'project:'+p.id,catalogId:p.type},p.placement.x,p.placement.y,p.placement.rotation))throw Error('Ongeldig buitenproject.');for(let phase=1;phase<=p.phase;phase++)if(e.receipts.filter(r=>r.kind==='stage'&&r.targetId===p.id&&r.phase===phase).length!==1)throw Error('Onvolledige projectbetalingen.');}
 const keys=outdoorItems(s).map(i=>i.id);if(new Set(keys).size!==keys.length)throw Error('Dubbele buitenobject-ID.');
 for(const p of e.parcels.filter(p=>p.id!=='garden-1'))if(e.receipts.filter(r=>r.kind==='parcel'&&r.targetId===p.id).length!==1)throw Error('Onbetaalde kavel.');
 if(e.receipts.length!==e.parcels.length-1+e.projects.reduce((n,p)=>n+p.phase,0)||e.receipts.some(r=>r.kind==='parcel'?!e.parcels.some(p=>p.id===r.targetId&&p.id!=='garden-1'):!e.projects.some(p=>p.id===r.targetId&&Number.isInteger(r.phase)&&r.phase>=1&&r.phase<=p.phase)))throw Error('Losse bouwbetalingen.');
 if(e.receipts.reduce((n,r)=>n+r.amount,0)+s.construction.receipts.reduce((n,r)=>n+r.price,0)>s.spentCoins)throw Error('Buitenbetalingen passen niet bij de uitgaven.');
 if(!e.parcels.some(p=>p.id===d.zoneId))throw Error('Onbekende gekozen kavel.');const c=d.camera;if(!c||![c.x,c.y,c.zoom].every(Number.isFinite)||c.zoom<estateRules.minZoom||c.zoom>estateRules.maxZoom)throw Error('Ongeldige buitencamera.');const limits=estateCameraLimits(s,c.zoom);if(Math.abs(c.x)>limits.x||Math.abs(c.y)>limits.y)throw Error('Buitencamera staat te ver weg.');
 validateParking(s);
 return s;
}
