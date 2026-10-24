// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {rules,catalog} from './config.js';
import {levels,rights,isBuild,sets,RULES_VERSION} from './progression-config.js';
import {validateResult} from './results.js';
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const unique=a=>new Set(a).size===a.length;
const id=x=>typeof x==='string'&&x.length>0&&x.length<=200;
const integer=x=>Number.isSafeInteger(x)&&x>=0;
export const legacyRights=[...rights.keys()].filter(id=>isBuild(id)||catalog.some(p=>p.id===id));
export function createProgression(){return {rulesVersion:RULES_VERSION,legacy:false,legacyRights:[],entries:[],xpHighWater:0,levelHighWater:1,unlockedRights:[...levels[0].unlocks],setAwards:[]};}
export function proofSkills(state){
 const skills=new Set(state.mastered.map(e=>e.skillId)),answers=state.progression.entries.flatMap(e=>e.evidence);
 for(const skill of new Set(answers.map(a=>a.skillId))){
  const a=answers.filter(a=>a.skillId===skill);
  if(a.length>=4&&new Set(a.map(a=>a.sessionId)).size>=2&&new Set(a.map(a=>a.variant)).size>=2)skills.add(skill);
 }
 return skills;
}
export function progressValues(state){
 const p=state.progression,xp=p.entries.reduce((n,e)=>n+e.xp,0),proofs=proofSkills(state).size;
 if(!integer(xp))throw Error('XP-limiet bereikt.');
 const level=Math.max(1,...levels.filter(l=>l.xp<=xp&&l.proofs<=proofs).map(l=>l.level));
 const unlocked=[...rights.keys()].filter(id=>p.legacyRights.includes(id)||(isBuild(id)?xp>=levels[rights.get(id)-1].xp:level>=rights.get(id)));
 return {xp,proofs,level,unlocked};
}
export function setOverview(state){
 const p=state.progression;
 return sets.map(set=>({...set,missing:set.ids.filter(id=>!state.inventory.some(i=>i.catalogId===id)),awarded:p.setAwards.some(a=>a.setId===set.id),eligible:p.unlockedRights.includes('set:'+set.id)||(p.legacy&&set.id!=='music')}));
}
export function refreshProgression(state){
 const p=state.progression,v=progressValues(state);
 p.xpHighWater=v.xp;p.levelHighWater=v.level;p.unlockedRights=v.unlocked;
 for(const set of setOverview(state))if(!set.awarded&&set.eligible&&!set.missing.length){
  p.setAwards.push({setId:set.id,definitionVersion:1,awardId:set.id+'@1',order:p.setAwards.length+1,evidence:set.ids.map(catalogId=>({catalogId,inventoryId:state.inventory.find(i=>i.catalogId===catalogId).id}))});
 }
 return state;
}
export function migrateProgression(state){
 state.progression=createProgression();const p=state.progression;
 p.legacy=true;p.legacyRights=[...legacyRights];
 p.entries=state.receipts.map(r=>({sessionId:r.sessionId,kind:'legacy',xp:r.completion===rules.completed?r.answers+r.completion+r.perfect:0,evidence:[]}));
 return refreshProgression(state);
}
export function recordProgression(state,input){
 const r=validateResult(input),p=state.progression;
 if(!r.completedTen||p.entries.some(e=>e.sessionId===r.sessionId))throw Error('Ongeldige of dubbele XP-reeks.');
 const eligible=r.results.filter(a=>a.difficultyRelation!=='below');
 const xp=eligible.length?eligible.filter(a=>a.correct).reduce((n,a)=>n+rules.answers[a.difficultyRelation],0)+rules.completed+(r.allTenCorrect?rules.perfect:0):0;
 const evidence=eligible.filter(a=>a.correct&&!a.helped).map(a=>({sessionId:r.sessionId,eventId:a.eventId,questionId:a.questionId,skillId:a.skillId,variant:a.variant}));
 // A question identity may only contribute once, including across sessions.
 const seen=new Set(p.entries.flatMap(e=>e.evidence.map(a=>a.questionId)));
 p.entries.push({sessionId:r.sessionId,kind:'result',answers:r.results.map(a=>[a.eventId,a.questionId,a.skillId,a.variant,a.correct,a.helped,a.difficultyRelation]),xp,evidence:evidence.filter(a=>{if(seen.has(a.questionId))return false;seen.add(a.questionId);return true;})});
 refreshProgression(state);
}
export function validateProgression(state){
 const p=state.progression;
 if(!p||p.rulesVersion!==1||typeof p.legacy!=='boolean'||!Array.isArray(p.legacyRights)||!equal(p.legacyRights,p.legacy?legacyRights:[])||!Array.isArray(p.entries)||p.entries.length!==state.receipts.length||!unique(p.entries.map(e=>e.sessionId))||!Array.isArray(p.setAwards))throw Error('Ongeldige verzameladministratie.');
 const all=[];
 for(const e of p.entries){
  const r=state.receipts.find(r=>r.sessionId===e.sessionId);
  if(!r||!['legacy','result'].includes(e.kind)||!integer(e.xp)||!Array.isArray(e.evidence)||e.evidence.length>10)throw Error('Ongeldig XP-bewijs.');
  if(e.kind==='legacy'){
   if(!p.legacy||e.evidence.length||e.xp!==(r.completion===rules.completed?r.answers+r.completion+r.perfect:0))throw Error('Ongeldige oude XP.');
  }else if(e.xp>r.answers+r.completion+r.perfect||!(e.xp===0||e.xp>=rules.completed)||e.evidence.some(a=>!['sessionId','eventId','questionId','skillId','variant'].every(k=>id(a[k]))||a.sessionId!==e.sessionId||!r.answerEventIds?.includes(a.eventId)))throw Error('Ongeldig antwoordbewijs.');
  if(e.kind==='result'){
   if(!Array.isArray(e.answers)||e.answers.length!==10||e.answers.some(a=>!Array.isArray(a)||a.length!==7||!a.slice(0,4).every(id)||typeof a[4]!=='boolean'||typeof a[5]!=='boolean'||!['below','appropriate','above'].includes(a[6])))throw Error('Ongeldige opgeslagen antwoorden.');
   const source={completedTen:true,sessionId:e.sessionId,eventId:r.eventId,allTenCorrect:e.answers.every(a=>a[4]),results:e.answers.map(a=>({eventId:a[0],questionId:a[1],skillId:a[2],variant:a[3],correct:a[4],helped:a[5],difficultyRelation:a[6]}))};
   if(!unique(source.results.map(a=>a.questionId))||r.answers!==source.results.filter(a=>a.correct).reduce((n,a)=>n+rules.answers[a.difficultyRelation],0)||r.completion!==rules.completed||r.perfect!==(source.allTenCorrect?rules.perfect:0))throw Error('Antwoorden spreken muntbon tegen.');
   const eligible=source.results.filter(a=>a.difficultyRelation!=='below');
   const calculated=eligible.length?eligible.filter(a=>a.correct).reduce((n,a)=>n+rules.answers[a.difficultyRelation],0)+rules.completed+(source.allTenCorrect?rules.perfect:0):0;
   const baseline=r.completion===rules.completed?r.answers+r.completion+r.perfect:0;
   if(!source.completedTen||source.sessionId!==e.sessionId||source.eventId!==r.eventId||!equal(source.results.map(a=>a.eventId),r.answerEventIds)||e.xp!==(e.legacyBaseline&&p.legacy?Math.max(calculated,baseline):calculated)||e.evidence.some(a=>!source.results.some(b=>b.eventId===a.eventId&&b.questionId===a.questionId&&b.skillId===a.skillId&&b.variant===a.variant&&b.correct&&!b.helped&&b.difficultyRelation!=='below')))throw Error('XP-resultaat spreekt bewijs tegen.');
  }
  all.push(...e.evidence);
 }
 if(!unique(all.map(a=>a.eventId))||!unique(all.map(a=>a.questionId)))throw Error('Dubbel zelfstandig antwoordbewijs.');
 const v=progressValues(state);
 if(p.xpHighWater!==v.xp||p.levelHighWater!==v.level||!equal(p.unlockedRights,v.unlocked))throw Error('XP, level en rechten spreken elkaar tegen.');
 if(!unique(p.setAwards.map(a=>a.setId)))throw Error('Dubbele setclaim.');
 for(const [i,a]of p.setAwards.entries()){
  const set=sets.find(s=>s.id===a.setId);
  if(!set||a.definitionVersion!==1||a.awardId!==a.setId+'@1'||a.order!==i+1||!Array.isArray(a.evidence)||!equal(a.evidence.map(e=>e.catalogId),set.ids)||a.evidence.some(e=>!id(e.inventoryId)||state.inventory.some(i=>i.id===e.inventoryId&&i.catalogId!==e.catalogId))||!unique(a.evidence.map(e=>e.inventoryId))||!(p.unlockedRights.includes('set:'+a.setId)||(p.legacy&&a.setId!=='music')))throw Error('Ongeldige setclaim.');
 }
 return state;
}
export function mergeProgression(next,current){
 const p=next.progression,c=current.progression;
 p.legacy ||= c.legacy;p.legacyRights=p.legacy?[...legacyRights]:[];
 for(const entry of c.entries){
  const old=p.entries.find(e=>e.sessionId===entry.sessionId);
  if(!old)p.entries.push(structuredClone(entry));
  else if(old.kind===entry.kind&&!equal(old,entry)){
   if(old.kind!=='result'||!equal(old.answers,entry.answers)||!equal(old.evidence,entry.evidence))throw Error('Tegenstrijdige XP-bewijzen in import.');
   old.legacyBaseline=!!(old.legacyBaseline||entry.legacyBaseline);old.xp=Math.max(old.xp,entry.xp);
  }
  else if(old.kind!==entry.kind){
   const result=structuredClone(old.kind==='result'?old:entry);
   result.xp=Math.max(old.xp,entry.xp);result.legacyBaseline=true;
   p.entries[p.entries.indexOf(old)]=result;
  }
 }
 for(const award of c.setAwards)if(!p.setAwards.some(a=>a.setId===award.setId))p.setAwards.push({...structuredClone(award),order:p.setAwards.length+1});
 return refreshProgression(next);
}
