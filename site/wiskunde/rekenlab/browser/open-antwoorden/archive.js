// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Begrensde lokale overdracht van antwoorden en docentnotities. Geen resultaat 1.0.
import {contractVersion,serialize} from './review-record.js';
import {taskVersions,task} from './assessment.js';
const validRatings=ratings=>ratings&&typeof ratings==='object'&&!Array.isArray(ratings)&&Object.keys(ratings).length>0&&Object.keys(ratings).length<=10&&Object.values(ratings).every(v=>['voldoende','bespreken','onvoldoende'].includes(v));
export function readArchive(text,allowedTaskIds){
 if(typeof text!=='string'||text.length>1000000)throw Error('Bestand te groot');
 const x=JSON.parse(text);if(x?.contractVersion!==contractVersion||!allowedTaskIds.includes(x.taskId)||x.taskVersion!==taskVersions[x.taskId]||typeof x.helped!=='boolean'||!Array.isArray(x.attempts)||x.attempts.length>100||!Array.isArray(x.reviews)||x.reviews.length>200||!Array.isArray(x.events)||x.events.length>500)throw Error('Onbekend logboek of taak');
 const ids=new Set();for(let i=0;i<x.attempts.length;i++){const a=x.attempts[i];if(a?.id!==`${x.taskId}:${i+1}`||typeof a.helped!=='boolean'||!a.response||typeof a.response!=='object'||Array.isArray(a.response))throw Error('Ongeldige antwoordversie');ids.add(a.id);validateResponse(a.response);validateTaskResponse(x.taskId,a.response);if(i&&!a.helped)throw Error('Hulpstatus kan niet terug');}
 if(x.attempts.some(a=>a.helped)&&!x.helped)throw Error('Hulpstatus ontbreekt');
 for(const r of x.reviews)if(!ids.has(r?.attemptId)||!validRatings(r.ratings)||Object.keys(r.ratings).some(key=>!Object.hasOwn(task(x.taskId).rubric,key))||typeof r.feedback!=='string'||r.feedback.length>4000||r.evidenceEligible!==false)throw Error('Ongeldige docentnotitie');
 for(const event of x.events){
  if(!['hint','calculation','feedback'].includes(event?.kind)||typeof event.text!=='string'||event.text.length>8000||!Number.isInteger(event.afterAttempt)||event.afterAttempt<0||event.afterAttempt>x.attempts.length)throw Error('Ongeldig hulplog');
  if(event.kind!=='feedback'&&(!x.helped||x.attempts.slice(event.afterAttempt).some(a=>!a.helped)))throw Error('Hulpstatus ontbreekt na hulp');
 }
 // Extra velden en meegeleverde automatische beoordelingen worden niet vertrouwd.
 const cleaned={contractVersion,taskId:x.taskId,taskVersion:x.taskVersion,events:x.events.map(e=>({kind:e.kind,text:e.text,afterAttempt:e.afterAttempt})),helped:x.helped,attempts:x.attempts.map(a=>({id:a.id,helped:a.helped,response:structuredClone(a.response)})),reviews:x.reviews.map(r=>({attemptId:r.attemptId,ratings:structuredClone(r.ratings),feedback:r.feedback,evidenceEligible:false,origin:'import-unverified'}))};
 if(JSON.stringify(cleaned,null,2).length>900000)throw Error('Dossier te groot om veilig opnieuw te bewaren');
 return cleaned;
}
function validateResponse(response,depth=0){if(depth>3||Object.keys(response).length>20)throw Error('Te grote antwoordstructuur');for(const [key,value]of Object.entries(response)){if(key.length>80||['__proto__','constructor','prototype'].includes(key))throw Error('Ongeldig veld');if(typeof value==='string'){if(value.length>4000)throw Error('Te lange tekst');}else if(value&&typeof value==='object'&&!Array.isArray(value))validateResponse(value,depth+1);else throw Error('Antwoordvelden moeten tekst bevatten');}}
export function writeArchive(record){const text=serialize(record);readArchive(text,[record.taskId]);return text;}

function validateTaskResponse(id,response){
 const exactKeys=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k));
 const strings=(value,keys)=>exactKeys(value,keys)&&keys.every(k=>typeof value[k]==='string');
 if(task(id).kind==='plan'){
  if(!strings(response,Object.keys(task(id).rubric)))throw Error('Onjuist planantwoordcontract');
 }else if(!exactKeys(response,['estimate','reference','explanation'])||!strings(response.estimate,['value','unit'])||!strings(response.reference,['id','value','unit','count'])||typeof response.explanation!=='string')throw Error('Onjuist schattingsantwoordcontract');
}
