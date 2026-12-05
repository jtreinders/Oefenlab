// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {mergeGroningen} from './groningen-finishes.js';
import {storageFence} from './storage-fence.js';
import {mergeBonus} from './permanent-bonus.js';
import {refreshProgression,mergeProgression} from './progression.js';
// Alle schrijvers (huis, resultaatontvanger en import) delen één Web Lock.
// localStorage heeft zelf geen atomaire read-modify-write over tabbladen.
import {KEY,newGame,importGame,exportGame,validateGame} from './storage.js';
import {validateResult} from './results.js';
import {reward} from './rewards.js';
export const LOCK='rekenhuis:save:v1';
export async function updateGame(storage,change,{locks=globalThis.navigator?.locks,key=KEY,expected,initial,recover=false}={}){
 if(!locks?.request)throw Error('Veilig opslaan is hier niet beschikbaar. Open de website via HTTPS in een recente browser.');
 return locks.request(key===KEY?LOCK:LOCK+':'+key,{mode:'exclusive'},async()=>{
  let raw,fence;
  try{fence=await storageFence(storage,key,{recover});raw=await fence.read();}catch(error){if(error.message?.startsWith('De opslag is nog'))throw error;throw Error('Opslag is geblokkeerd. Er zijn geen munten toegekend.');}
  if(expected!==undefined&&raw!==expected)throw Error('Een ander tabblad heeft de voortgang gewijzigd. Herlaad deze pagina eerst.');
  // Beschadigde opslag blijft onaangeroerd, behalve bij een bewuste save-import.
  let state;
  try{state=raw===null?structuredClone(initial??newGame()):importGame(raw);}
  catch(error){if(!recover)throw error;state=null;}
  const changed=change(state),next=changed.state??state,result=changed.result;
  refreshProgression(next);
  const text=exportGame(next);
  let written=false,readbackFailed=false;
  try{await fence.prepare(text,raw);storage.setItem(key,text);written=true;
   let actual;try{actual=storage.getItem(key);}catch(error){readbackFailed=true;throw error;}
   if(actual!==text)throw Error('Niet bevestigd');await fence.confirm(text);}
  catch{
   // Een write kan gelukt zijn terwijl alleen de readback faalde. Publiceer
   // dan het controlegetal, ook zolang lezen geblokkeerd blijft. De write
   // moet zelf geslaagd zijn; zonder readback melden we nog geen succes.
   let reconciled=false;
   try{if(written&&(readbackFailed||storage.getItem(key)===text)){await fence.confirm(text);reconciled=true;}}catch{}
   // Faalt ook de controlesom, zet de onbevestigde wijziging terug. Anders
   // zou een blijvend oude controlesom een volgende veilige retry blokkeren.
   if(!reconciled)try{if(written){if(raw===null)storage.removeItem(key);else storage.setItem(key,raw);}if(storage.getItem(key)===raw)await fence.cancel(raw);}catch{}
   throw Error('Opslaan kon niet worden bevestigd. Probeer de overdracht opnieuw; dezelfde reeks wordt nooit dubbel beloond.');}
  return {state:next,result,raw:text};
 });
}
export async function receiveResult(storage,input,options){
 validateResult(input);
 if(!input.completedTen)throw Error('Rond eerst alle tien opgaven af.');
 return updateGame(storage,state=>{
  const previous=state.receipts.find(r=>r.sessionId===input.sessionId);
  if(previous)return {result:{receipt:previous,alreadyProcessed:true}};
  return {result:{receipt:reward(state,input),alreadyProcessed:false}};
 },options);
}
// Een oudere export mag reeds ontvangen reeksen niet opnieuw betaalbaar maken.
// De indeling komt uit de import; latere aankopen blijven opgeborgen bewaard.
export function mergeRewardHistory(incoming,current){
 validateGame(incoming);if(current)validateGame(current);
 const next=structuredClone(incoming);
 if(!current)return validateGame(next);
 // Een pas geopend leeg spel mag een backup van het gekozen profiel herstellen.
 if(incoming.profile.id!==current.profile.id&&!current.receipts.length&&!current.inventory.length&&!current.spentCoins&&!current.progression.setAwards.length)return validateGame(next);
 next.permanentBonus=mergeBonus(incoming,current);
 for(const receipt of current.receipts){
  const old=next.receipts.find(r=>r.sessionId===receipt.sessionId);
  if(old){for(const key of ['eventId','answers','extra','completion','perfect','mastery','total','permanentExtra'])if(old[key]!==receipt[key])throw Error('Tegenstrijdige beloningsgeschiedenis in import.');if(JSON.stringify(old.bonus)!==JSON.stringify(receipt.bonus)||JSON.stringify(old.answerEventIds)!==JSON.stringify(receipt.answerEventIds))throw Error('Tegenstrijdige bonusbon in import.');}
  else{next.receipts.push(structuredClone(receipt));next.earnedCoins+=receipt.total;next.coins+=receipt.total;}
 }
 for(const event of current.mastered)if(!next.mastered.some(e=>e.skillId===event.skillId||e.eventId===event.eventId))next.mastered.push(structuredClone(event));
 // Restore layout from the backup; keep later purchases safely in storage.
 for(const item of current.inventory){
  const old=next.inventory.find(i=>i.id===item.id);
  if(old&&old.catalogId!==item.catalogId)throw Error('Tegenstrijdig eigendom in import.');
  if(!old)next.inventory.push({...structuredClone(item),placement:null});
 }
 next.spentCoins=mergeGroningen(next,current);
 next.coins=next.startCoins+next.earnedCoins-next.spentCoins;
 mergeProgression(next,current);
 return validateGame(next);
}
