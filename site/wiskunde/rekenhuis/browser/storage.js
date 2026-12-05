// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {validateGroningen} from './groningen-finishes.js';
import {createBonus,validateBonus} from './permanent-bonus.js';
import {createProgression,migrateProgression,validateProgression} from './progression.js';
import {rules,product,collections} from './config.js';
import {fits} from './world.js';
import {newDesign,exampleWorld} from './presets.js';
import {startWorld,defaultFinish,houseSelection,validateHouse,houseCameraBounds} from './house.js';
import {newEstate,estateDesign,validateEstate,fitsOutdoor,OUTSIDE} from './estate.js';
export const KEY='rekenhuis_v1';
export function newGame(){const design=newDesign();design.house=houseSelection();design.estate=estateDesign();return {schemaVersion:6,permanentBonus:createBonus(),progression:createProgression(),profile:{id:crypto.randomUUID()},coins:rules.startCoins,startCoins:rules.startCoins,earnedCoins:0,spentCoins:0,boosters:{stock:{double:1,triple:0},active:null},inventory:[],world:startWorld(),construction:{receipts:[]},estate:newEstate(),receipts:[],mastered:[],design};}
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const id=s=>typeof s==='string'&&s.length>0&&s.length<=200;
function validateCore(s){
 if(!s||![1,2,3,4,5,6].includes(s.schemaVersion)||!id(s.profile?.id)||!['coins','startCoins','earnedCoins','spentCoins'].every(k=>integer(s[k]))||s.startCoins!==rules.startCoins||s.coins!==s.startCoins+s.earnedCoins-s.spentCoins)throw Error('Ongeldig muntensaldo of opslagversie.');
 if(!Array.isArray(s.inventory)||s.inventory.length>1000||new Set(s.inventory.map(i=>i.id)).size!==s.inventory.length||!Array.isArray(s.receipts)||!Array.isArray(s.mastered))throw Error('Ongeldige spelgegevens.');
 // Oude formaten moeten eerst hun oorspronkelijke wereldcontract doorstaan.
 const room=s.world?.rooms?.[0];
 if(s.schemaVersion<3&&(s.world?.rooms?.length!==1||room.id!=='room-1'||room.width!==6||room.depth!==6||room.floorId!=='floor-1'||s.world.floors?.length!==1||s.world.floors[0].id!=='floor-1'||s.world.floors[0].plotId!=='plot-1'||s.world.plots?.length!==1||s.world.plots[0].id!=='plot-1'))throw Error('Onbekende wereldindeling.');
 if(s.schemaVersion>=3){validateHouse(s);validateGroningen(s);}
 if(!s.boosters||!s.boosters.stock||!Object.keys(rules.boosters).every(k=>integer(s.boosters.stock[k])))throw Error('Ongeldige boosters.');
 const active=s.boosters.active;
 if(active!==null && (!active||!Object.hasOwn(rules.boosters,active.type)||!Number.isInteger(active.remaining)||active.remaining<1||active.remaining>rules.boosters[active.type].series))throw Error('Ongeldige actieve booster.');
 validateInventory(s);
 if(new Set(s.receipts.map(r=>r.sessionId)).size!==s.receipts.length||new Set(s.mastered.map(e=>e.skillId)).size!==s.mastered.length||new Set(s.mastered.map(e=>e.eventId)).size!==s.mastered.length)throw Error('Dubbele gebeurtenissen in opslag.');
 let earned=0;for(const r of s.receipts){if(!id(r.sessionId)||!id(r.eventId)||!['answers','extra','completion','perfect','mastery','total'].every(k=>integer(r[k]))||r.total!==r.answers+r.extra+(s.schemaVersion===6?(r.permanentExtra??0):0)+r.completion+r.perfect+r.mastery||s.schemaVersion<6&&(r.bonus!==undefined||r.permanentExtra!==undefined))throw Error('Ongeldig beloningsbewijs.');earned+=r.total;}
 const answerIds=s.receipts.flatMap(r=>r.answerEventIds??[]);
 if(s.receipts.some(r=>r.answerEventIds!==undefined&&(!Array.isArray(r.answerEventIds)||r.answerEventIds.length!==10||r.answerEventIds.some(e=>!id(e))))||new Set(answerIds).size!==answerIds.length||new Set(s.receipts.map(r=>r.eventId)).size!==s.receipts.length)throw Error('Dubbele of ongeldige beloningsgebeurtenissen.');
 if(earned!==s.earnedCoins||s.mastered.some(e=>!id(e.skillId)||!id(e.eventId)))throw Error('Onvolledige beloningsgeschiedenis.');
 return s;
}
function validateInventory(s){
 if(!Array.isArray(s.inventory)||s.inventory.length>1000||new Set(s.inventory.map(i=>i.id)).size!==s.inventory.length)throw Error('Ongeldige inventaris.');
 for(const i of s.inventory){const p=product(i.catalogId);if(!id(i.id)||!p||p.kind!=='furniture'||!(i.placement===null||typeof i.placement==='object')||(i.powered!==undefined&&typeof i.powered!=='boolean')||(i.variant!==undefined&&!p.variants.includes(i.variant)))throw Error('Onbekend voorwerp.');if(i.placement){const pos=i.placement,valid=pos.roomId===OUTSIDE&&s.schemaVersion>=4?fitsOutdoor(s,i,pos.x,pos.y,pos.rotation):fits(s,i,pos.roomId,pos.x,pos.y,pos.rotation);if(!valid)throw Error('Voorwerpen overlappen of staan buiten de juiste bouwzone.');}}
}
function validateDesign(s){
 if(!s.design||!['own',...Object.keys(collections)].includes(s.design.mode)||!Object.hasOwn(collections,s.design.style)||typeof s.design.paused!=='boolean')throw Error('Ongeldige kamerkeuze.');
 for(const style of Object.keys(collections))validateInventory({inventory:s.design.examples?.[style],world:exampleWorld()});
 for(const key of ['own',...Object.keys(collections)]){const c=s.design.cameras?.[key];if(!c||![c.x,c.y,c.zoom].every(Number.isFinite)||c.zoom<0.7||c.zoom>2.5)throw Error('Ongeldige camera.');const limits=key==='own'&&s.design.house.view==='house'?houseCameraBounds(s.world,s.design.house.floorId,c.zoom):{x:220,y:180};if(Math.abs(c.x)>limits.x||Math.abs(c.y)>limits.y)throw Error('Camera staat buiten het huis.');}
 return s;
}
export function validateGame(s){validateCore(s);if(s.schemaVersion!==6)throw Error('Ongeldige opslagversie.');validateDesign(s);validateEstate(s);validateProgression(s);validateBonus(s);return s;}
export function migrateGame(input){
 const s=structuredClone(input);
 if(s?.schemaVersion===1){validateCore(s);s.schemaVersion=2;s.design=newDesign('own');}
 if(s?.schemaVersion===2){
  validateCore(s);
  // Eerst ook ontwerpgegevens valideren; een beschadigde oude import wordt niet stil hersteld.
  if(!s.design||!['own',...Object.keys(collections)].includes(s.design.mode)||!Object.hasOwn(collections,s.design.style)||typeof s.design.paused!=='boolean')throw Error('Ongeldige oude kamerkeuze.');
  s.world.rooms[0]={...s.world.rooms[0],name:'Startkamer',x:0,y:0,...defaultFinish(s.design.style)};
  s.world.floors[0]={...s.world.floors[0],level:0,name:'Begane grond'};
  s.world.doors=[];s.world.stairs=[];s.design.house=houseSelection();s.construction={receipts:[]};s.schemaVersion=3;
 }
 if(s?.schemaVersion===3){validateCore(s);validateDesign(s);s.estate=newEstate();s.design.estate=estateDesign();s.schemaVersion=4;}
 if(s?.schemaVersion===4){validateCore(s);validateDesign(s);validateEstate(s);migrateProgression(s);s.schemaVersion=5;}
 if(s?.schemaVersion===5){validateCore(s);validateDesign(s);validateEstate(s);validateProgression(s);s.permanentBonus=createBonus();s.schemaVersion=6;}
 return validateGame(s);
}
// Compacte JSON houdt lange belonings-/bewijsledgers binnen de bestaande importgrens.
export function exportGame(s){validateGame(s);return JSON.stringify(s);}
export function importGame(text){if(typeof text!=='string'||text.length>5_000_000)throw Error('Bestand is te groot.');return migrateGame(JSON.parse(text));}
export function load(storage){try{const text=storage.getItem(KEY);return {state:text?importGame(text):newGame(),message:'Voortgang wordt op dit apparaat bewaard.',writable:true};}catch{return {state:newGame(),message:'! Opslag is geblokkeerd of beschadigd. Je oude opslag blijft staan. Exporteer je voortgang.',writable:false};}}
export function save(storage,state){try{storage.setItem(KEY,exportGame(state));return true;}catch{return false;}}
