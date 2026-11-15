// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {defaults} from './skills.js';
const policyFor=(state,config)=>(config.coveragePolicies?.[state.skillId]??defaults.coveragePolicies[state.skillId])?.signalPolicy;
function route(event,rule){
 if(!rule.separateRepresentations)return 'text';
 const representations=event.representations;
 if(!Array.isArray(representations)||!representations.length||representations.some(r=>!['visual','sequential'].includes(r)))return null;
 return [...new Set(representations)].sort().join('+');
}
// Cumulatieve denkhandelingen staan los van prestaties op de actuele tier.
// Een klein register bewaart per signaal de vereiste verschillende inhoudsgevallen.
// De gewone historie blijft ongewijzigd begrensd; geen verzonnen migratiebewijs.
export function rememberSignals(state,event,config){
 const policy=policyFor(state,config);
 if(!policy||event.first!==true||event.primaryEvidenceEligible!==true)return;
 state.signalLedger??={};
 for(const key of event.coverageSignals||[]){
  const rule=policy.signals[key];if(!rule||event.tier<rule.minTier)continue;
  if(!event.correct){state.signalLedger[key]=[];continue;}
  const representation=route(event,rule);
  if(event.helped||!event.contentKey||representation===null)continue;
  const previous=state.signalLedger[key]||[];
  const same=previous.filter(h=>route(h,rule)===representation&&h.contentKey!==event.contentKey&&h.questionId!==event.questionId);
  state.signalLedger[key]=[...previous.filter(h=>route(h,rule)!==representation),...[...same,{...event,coverageSignals:[key]}].slice(-policy.minContents)];
 }
}
export function signalEvidence(state,config,now,since=null){
 const policy=policyFor(state,config);
 if(!policy)return null;
 const contents=Object.fromEntries(Object.keys(policy.signals).map(key=>[key,{}]));
 const seen=new Set();
 const events=state.signalLedger?Object.values(state.signalLedger).flat().sort((a,b)=>a.at-b.at):state.history;
 for(const h of events){
  if(h.first!==true||h.primaryEvidenceEligible!==true||typeof h.correct!=='boolean'||typeof h.helped!=='boolean'||!h.questionId||!Number.isFinite(h.at)||h.at>now||h.at<now-policy.maxAgeDays*86400000||since!==null&&h.at<since)continue;
  if(since!==null&&policy.requireFreshIssue&&(!Number.isFinite(h.issuedAt)||h.issuedAt<since||h.issuedAt>h.at||h.reviewId!==state.review?.id))continue;
  // Dezelfde eerste vraag kan meerdere aantoonbaar uitgevoerde handelingen dragen.
  const identity=h.questionId+':'+(h.coverageSignals||[]).join('|');
  if(seen.has(identity))continue;seen.add(identity);
  for(const key of h.coverageSignals||[]){
   const rule=policy.signals[key];
   if(!rule||h.tier<rule.minTier)continue;
   if(!h.correct){contents[key]={};continue;}
   const representation=route(h,rule);
   if(!h.helped&&h.contentKey&&representation!==null)(contents[key][representation]??=new Set()).add(h.contentKey);
  }
 }
 const counts=Object.fromEntries(Object.entries(contents).map(([k,v])=>[k,Math.max(0,...Object.values(v).map(xs=>xs.size))]));
 const missing=Object.keys(counts).filter(key=>counts[key]<policy.minContents);
 return {complete:missing.length===0,missing,counts,routes:Object.fromEntries(Object.entries(contents).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([r,xs])=>[r,xs.size]))]))};
}
