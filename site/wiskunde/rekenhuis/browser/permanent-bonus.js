// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {sets} from './progression-config.js';
import {rules} from './config.js';
export const SCALE=10000;
export const createBonus=()=>({rulesVersion:1,remainder:0,sessions:[]});
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function multiplierBps(count){
 if(!integer(count)||count>sets.length)throw Error('Ongeldig aantal verzamelsets.');
 return Math.min(20000,SCALE+Math.min(count,4)*1500+Math.min(Math.max(count-4,0),4)*750+Math.min(Math.max(count-8,0),2)*500);
}
export const factorText=bps=>'×'+(bps/SCALE).toLocaleString('nl-NL',{maximumFractionDigits:3});
export function calculateBonus(eligible,bps,remainder){
 if(!integer(eligible)||eligible>30||!integer(bps)||bps<SCALE||bps>20000||!integer(remainder)||remainder>=SCALE)throw Error('Ongeldige bonusberekening.');
// Maximaal 30 × 10000 + 9999: alle bewerkingen blijven exacte gehele getallen.
 const numerator=eligible*(bps-SCALE)+remainder;
 return {permanentExtra:Math.floor(numerator/SCALE),remainderAfter:numerator%SCALE};
}
export function bonusSnapshot(state,eligible,temporaryMultiplier){
 const setIds=state.progression.setAwards.map(a=>a.setId).sort(),bps=multiplierBps(setIds.length),remainderBefore=state.permanentBonus.remainder;
 return {rulesVersion:1,setIds,bps,eligible,temporaryMultiplier,remainderBefore,...calculateBonus(eligible,bps,remainderBefore)};
}
export function validateBonus(state){
 const b=state.permanentBonus;
 if(!b||b.rulesVersion!==1||!Array.isArray(b.sessions)||new Set(b.sessions).size!==b.sessions.length||!integer(b.remainder)||b.remainder>=SCALE)throw Error('Ongeldige permanente bonusadministratie.');
 let remainder=0,previous=[];
 const receipts=new Map(state.receipts.map(r=>[r.sessionId,r])),entries=new Map(state.progression.entries.map(e=>[e.sessionId,e])),sessions=new Set(b.sessions);
 for(const sessionId of b.sessions){
  const r=receipts.get(sessionId),s=r?.bonus;
  if(!s||s.rulesVersion!==1||!Array.isArray(s.setIds)||new Set(s.setIds).size!==s.setIds.length||!equal(s.setIds,[...s.setIds].sort())||s.setIds.some(id=>!state.progression.setAwards.some(a=>a.setId===id))||previous.some(id=>!s.setIds.includes(id))||s.bps!==multiplierBps(s.setIds.length)||s.remainderBefore!==remainder||![1,2,3].includes(s.temporaryMultiplier))throw Error('Ongeldige bonusbon of restketen.');
  const entry=entries.get(sessionId);
  if(entry?.kind!=='result')throw Error('Antwoordbasis van bonus ontbreekt.');
  const eligible=entry.answers.filter(a=>a[4]&&rules.boostedRelations.includes(a[6])).reduce((n,a)=>n+rules.answers[a[6]],0);
  const calculated=calculateBonus(eligible,s.bps,remainder);
  if(s.eligible!==eligible||s.permanentExtra!==calculated.permanentExtra||r.permanentExtra!==calculated.permanentExtra||s.remainderAfter!==calculated.remainderAfter||r.extra!==eligible*(s.temporaryMultiplier-1))throw Error('Bonus spreekt antwoordbasis tegen.');
  remainder=s.remainderAfter;previous=s.setIds;
 }
 if(remainder!==b.remainder||state.receipts.some(r=>(r.bonus!==undefined||r.permanentExtra!==undefined)&&!sessions.has(r.sessionId)))throw Error('Onvolledige bonusketen.');
 return state;
}
// Alleen een aantoonbaar oudere of langere lineaire keten mag worden hersteld.
// Resten zijn geen afzonderlijke geldpotten: nooit optellen of max(rest) nemen.
export function mergeBonus(incoming,current){
 const a=incoming.permanentBonus,b=current.permanentBonus;
 if((a.sessions.length||b.sessions.length)&&incoming.profile.id!==current.profile.id)throw Error('Deze bonusgeschiedenis hoort bij een ander profiel. Exporteer beide spellen en herstel op een leeg apparaat.');
 const short=a.sessions.length<=b.sessions.length?a:b,long=short===a?b:a;
 if(short.sessions.some((id,i)=>long.sessions[i]!==id))throw Error('De bonusgeschiedenis is vertakt. Bewaar exports van beide spellen; deze afrondingsresten kunnen niet veilig worden samengevoegd.');
 return structuredClone(long);
}
