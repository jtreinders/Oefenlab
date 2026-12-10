// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Afzonderlijk formatief contract. Niet geïmporteerd door Rekenlab/worker/corrector.
export const contractVersion='estimate-prototype-1';
const units={mm:['lengte',1n,1000n],cm:['lengte',1n,100n],m:['lengte',1n,1n],g:['massa',1n,1000n],kg:['massa',1n,1n],ml:['inhoud',1n,1000n],cl:['inhoud',1n,100n],l:['inhoud',1n,1n]};
export const unitOptions=Object.keys(units);
const rat=(n,d=1n)=>({n,d});
const mul=(a,b)=>rat(a.n*b.n,a.d*b.d);
const cmp=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
const distance=(a,b)=>rat(a.n*b.d>b.n*a.d?a.n*b.d-b.n*a.d:b.n*a.d-a.n*b.d,a.d*b.d);
function decimal(s){
 if(typeof s!=='string'||s.length>26||!/^\d{1,12}(?:[.,]\d{1,12})?$/.test(s.trim()))return null;
 const [a,b='']=s.trim().replace(',','.').split('.');return rat(BigInt(a+b),10n**BigInt(b.length));
}
function positive(s){const r=decimal(s);return r&&r.n>0n?r:null;}
function normalize(s,u){const n=positive(s),unit=Object.hasOwn(units,u)?units[u]:null;return n&&unit?mul(n,rat(unit[1],unit[2])):null;}
const within=(x,b)=>{const lo=cmp(x,decimal(b.low)),hi=cmp(x,decimal(b.high));return (lo>0||lo===0&&b.lowClosed)&&(hi<0||hi===0&&b.highClosed);};
export function estimateInputIssues(dimension, response){
 const {estimate,reference,explanation}=response??{};
 const problems=[];
 if(!positive(estimate?.value)||!positive(reference?.value)||!positive(reference?.count)){
  problems.push('Vul positieve getallen in voor je schatting, de referentiemaat en het aantal.');
 }
 if([estimate?.unit,reference?.unit].some(unit=>!Object.hasOwn(units,unit)||units[unit][0]!==dimension)){
  problems.push('Kies voor beide maten een eenheid die past bij wat je schat.');
 }
 if(typeof reference?.id!=='string'||!reference.id.trim()||typeof explanation!=='string'||!explanation.trim()){
  problems.push('Beschrijf je referentiemaat en licht je schatting toe.');
 }
 return problems;
}
export function validateTask(task){
 if(!task||typeof task.id!=='string'||!['lengte','massa','inhoud'].includes(task.dimension)||!Array.isArray(task.bands)||!task.bands.length||!Array.isArray(task.references)||!task.references.length||!decimal(task.coherenceAbsolute))throw Error('Ongeldig taakcontract');
 const ids=new Set();
 for(const b of task.bands){if(!positive(b.low)||!positive(b.high)||cmp(decimal(b.low),decimal(b.high))>0||typeof b.lowClosed!=='boolean'||typeof b.highClosed!=='boolean')throw Error('Ongeldige taakgrenzen');}
 for(const r of task.references){if(!r.id||ids.has(r.id)||!positive(r.low)||!positive(r.high)||cmp(decimal(r.low),decimal(r.high))>0||!positive(r.countLow)||!positive(r.countHigh)||cmp(decimal(r.countLow),decimal(r.countHigh))>0)throw Error('Ongeldige referentie');ids.add(r.id);}
 return true;
}
export function assess(task,response){
 validateTask(task);
 const result={contractVersion,taskId:task.id,number:'invalid',unit:'invalid',reference:'missing',coherence:'unassessed',reasoning:'missing',decision:'revise',evidenceEligible:false};
 if(!response||typeof response!=='object')return result;
 const estimate=response.estimate,reference=response.reference;
 const dimension=(Object.hasOwn(units,estimate?.unit)?units[estimate.unit]?.[0]:undefined);
 result.unit=dimension===task.dimension?'compatible':dimension?'wrong-dimension':'invalid';
 const value=positive(estimate?.value);
 result.number=value?'unassessed':'invalid';
 const text=typeof response.explanation==='string'?response.explanation.trim():'';
 result.reasoning=text.length>0&&text.length<=2000?'manual-review':'missing';
 if(!value||result.unit!=='compatible')return result;
 const normalized=normalize(estimate.value,estimate.unit);
 result.number=task.bands.some(b=>within(normalized,b))?'reasonable':'outside-model';
 const model=task.references.find(r=>r.id===reference?.id);
 const ref=normalize(reference?.value,reference?.unit),count=positive(reference?.count);
 if(reference?.id==='custom')result.reference='manual-review';
 else if(!model)result.reference='missing';
 else if((Object.hasOwn(units,reference?.unit)?units[reference.unit]?.[0]:undefined)!==task.dimension||!ref||!count)result.reference='invalid';
 else if(within(ref,{...model,lowClosed:true,highClosed:true})&&cmp(count,decimal(model.countLow))>=0&&cmp(count,decimal(model.countHigh))<=0){
  result.reference='supported';
  result.coherence=cmp(distance(normalized,mul(ref,count)),decimal(task.coherenceAbsolute))<=0?'consistent':'review';
 }else result.reference='manual-review';
 // Vrije tekst wordt nooit met trefwoorden goedgekeurd. Ook buiten de modelband
 // kan een andere verdedigbare waarneming docentbeoordeling verdienen.
 if(result.reasoning==='manual-review')result.decision='review';
 return result;
}
export function newAttemptState(taskId){return {contractVersion,taskId,hintUsed:false,first:null,attempts:[]};}
export function revealHint(state){return {...structuredClone(state),hintUsed:true};}
export function submit(state,task,response){
 if(state.contractVersion!==contractVersion||state.taskId!==task.id)throw Error('Andere taak of contractversie');
 const next=structuredClone(state),attempt={response:structuredClone(response),assessment:assess(task,response),hintUsed:state.hintUsed};
 if(!next.first)next.first=structuredClone(attempt);
 next.attempts.push(attempt);return next;
}
