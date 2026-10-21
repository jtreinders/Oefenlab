import {rules,product,collections} from './config.mjs';
import {fits} from './world.mjs';
import {newDesign} from './presets.mjs';
export const KEY='rekenhuis_v1';
export function newGame(){return {schemaVersion:2,profile:{id:crypto.randomUUID()},coins:rules.startCoins,startCoins:rules.startCoins,earnedCoins:0,spentCoins:0,boosters:{stock:{double:1,triple:0},active:null},inventory:[],world:{plots:[{id:'plot-1'}],floors:[{id:'floor-1',plotId:'plot-1'}],rooms:[{id:'room-1',floorId:'floor-1',width:6,depth:6}]},receipts:[],mastered:[],design:newDesign()};}
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const id=s=>typeof s==='string'&&s.length>0&&s.length<=200;
function validateCore(s){
 if(!s||![1,2].includes(s.schemaVersion)||!id(s.profile?.id)||!['coins','startCoins','earnedCoins','spentCoins'].every(k=>integer(s[k]))||s.startCoins!==rules.startCoins||s.coins!==s.startCoins+s.earnedCoins-s.spentCoins)throw Error('Ongeldig muntensaldo of opslagversie.');
 if(!Array.isArray(s.inventory)||s.inventory.length>1000||new Set(s.inventory.map(i=>i.id)).size!==s.inventory.length||!Array.isArray(s.receipts)||!Array.isArray(s.mastered))throw Error('Ongeldige spelgegevens.');
 // Deze versie accepteert alleen de ene proefkamer; volgende versies krijgen een migratie.
 const room=s.world?.rooms?.[0];
 if(s.world?.rooms?.length!==1||room.id!=='room-1'||room.width!==6||room.depth!==6||room.floorId!=='floor-1'||s.world.floors?.length!==1||s.world.floors[0].id!=='floor-1'||s.world.floors[0].plotId!=='plot-1'||s.world.plots?.length!==1||s.world.plots[0].id!=='plot-1')throw Error('Onbekende wereldindeling.');
 if(!s.boosters||!s.boosters.stock||!Object.keys(rules.boosters).every(k=>integer(s.boosters.stock[k])))throw Error('Ongeldige boosters.');
 const active=s.boosters.active;
 if(active!==null && (!active||!Object.hasOwn(rules.boosters,active.type)||!Number.isInteger(active.remaining)||active.remaining<1||active.remaining>rules.boosters[active.type].series))throw Error('Ongeldige actieve booster.');
 validateInventory(s);
 if(new Set(s.receipts.map(r=>r.sessionId)).size!==s.receipts.length||new Set(s.mastered.map(e=>e.skillId)).size!==s.mastered.length||new Set(s.mastered.map(e=>e.eventId)).size!==s.mastered.length)throw Error('Dubbele gebeurtenissen in opslag.');
 let earned=0;for(const r of s.receipts){if(!id(r.sessionId)||!id(r.eventId)||!['answers','extra','completion','perfect','mastery','total'].every(k=>integer(r[k]))||r.total!==r.answers+r.extra+r.completion+r.perfect+r.mastery)throw Error('Ongeldig beloningsbewijs.');earned+=r.total;}
 if(earned!==s.earnedCoins||s.mastered.some(e=>!id(e.skillId)||!id(e.eventId)))throw Error('Onvolledige beloningsgeschiedenis.');
 return s;
}
function validateInventory(s){
 if(!Array.isArray(s.inventory)||s.inventory.length>1000||new Set(s.inventory.map(i=>i.id)).size!==s.inventory.length)throw Error('Ongeldige inventaris.');
 for(const i of s.inventory){const p=product(i.catalogId);if(!id(i.id)||!p||!(i.placement===null||typeof i.placement==='object')||(i.powered!==undefined&&typeof i.powered!=='boolean')||(i.variant!==undefined&&!p.variants.includes(i.variant)))throw Error('Onbekend voorwerp.');if(i.placement){const pos=i.placement;if(!fits(s,i,pos.roomId,pos.x,pos.y,pos.rotation))throw Error('Voorwerpen overlappen of staan buiten de kamer.');}}
}
export function validateGame(s){
 validateCore(s);
 if(s.schemaVersion!==2||!s.design||!['own',...Object.keys(collections)].includes(s.design.mode)||!Object.hasOwn(collections,s.design.style)||typeof s.design.paused!=='boolean')throw Error('Ongeldige kamerkeuze.');
 for(const style of Object.keys(collections))validateInventory({inventory:s.design.examples?.[style],world:s.world});
 for(const key of ['own',...Object.keys(collections)]){const c=s.design.cameras?.[key];if(!c||![c.x,c.y,c.zoom].every(Number.isFinite)||Math.abs(c.x)>220||Math.abs(c.y)>180||c.zoom<0.7||c.zoom>2.5)throw Error('Ongeldige camera.');}
 return s;
}
export function migrateGame(input){
 const s=structuredClone(input);
 if(s?.schemaVersion===1){validateCore(s);s.schemaVersion=2;s.design=newDesign('own');}
 return validateGame(s);
}
export function exportGame(s){validateGame(s);return JSON.stringify(s,null,2);}
export function importGame(text){if(typeof text!=='string'||text.length>5_000_000)throw Error('Bestand is te groot.');return migrateGame(JSON.parse(text));}
export function load(storage){try{const text=storage.getItem(KEY);return {state:text?importGame(text):newGame(),message:'Voortgang wordt op dit apparaat bewaard.',writable:true};}catch{return {state:newGame(),message:'! Opslag is geblokkeerd of beschadigd. Je oude opslag blijft staan. Exporteer je voortgang.',writable:false};}}
export function save(storage,state){try{storage.setItem(KEY,exportGame(state));return true;}catch{return false;}}
