// Zuivere modelproef, geen productieplanner. Behoud van primaire signalen staat
// los van recente prestatie op de actuele tier. Geen promotie uit deze functie.
export function evidenceStatus(events,{skillId,signals,now,maxAge=7*86400000,since=null,signalTiers={}}){
 if(!Number.isFinite(now)||!Array.isArray(signals)||!signals.length||!Number.isFinite(maxAge)||maxAge<=0)throw Error('Ongeldig bewijsbeleid');
 const bySignal=Object.fromEntries(signals.map(s=>[s,new Set()]));
 for(const event of [...events].sort((a,b)=>a.at-b.at)){
  if(!Number.isInteger(event.tier)||event.tier<(signalTiers[event.signal]??1)||event.skillId!==skillId||!event.first||event.primaryEvidenceEligible!==true||!Object.hasOwn(bySignal,event.signal)||!Number.isFinite(event.at)||event.at>now||event.at<now-maxAge||since!==null&&event.at<since)continue;
  if(!event.correct){bySignal[event.signal].clear();continue;}
  if(event.helped||!event.contentKey||event.teacherRequired&&!event.teacherApproved)continue;
  bySignal[event.signal].add(event.contentKey);
 }
 const missing=signals.filter(s=>bySignal[s].size<2);
 return {complete:missing.length===0,missing,counts:Object.fromEntries(signals.map(s=>[s,bySignal[s].size])),promotionEligible:false};
}
