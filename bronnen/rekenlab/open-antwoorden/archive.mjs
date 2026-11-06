// Begrensde lokale overdracht van antwoorden en docentnotities. Geen resultaat 1.0.
import {contractVersion,serialize} from '../bouwronde4i/review-record.mjs';
const validRatings=ratings=>ratings&&typeof ratings==='object'&&!Array.isArray(ratings)&&Object.keys(ratings).length>0&&Object.keys(ratings).length<=10&&Object.values(ratings).every(v=>['voldoende','bespreken','onvoldoende'].includes(v));
export function readArchive(text,allowedTaskIds){
 if(typeof text!=='string'||text.length>1000000)throw Error('Bestand te groot');
 const x=JSON.parse(text);if(x?.contractVersion!==contractVersion||!allowedTaskIds.includes(x.taskId)||typeof x.helped!=='boolean'||!Array.isArray(x.attempts)||x.attempts.length>100||!Array.isArray(x.reviews)||x.reviews.length>200)throw Error('Onbekend logboek of taak');
 const ids=new Set();for(let i=0;i<x.attempts.length;i++){const a=x.attempts[i];if(a?.id!==`${x.taskId}:${i+1}`||typeof a.helped!=='boolean'||!a.response||typeof a.response!=='object'||Array.isArray(a.response))throw Error('Ongeldige antwoordversie');ids.add(a.id);validateResponse(a.response);if(i&&x.attempts[i-1].helped&&!a.helped)throw Error('Hulpstatus kan niet terug');}
 if(x.attempts.some(a=>a.helped)&&!x.helped)throw Error('Hulpstatus ontbreekt');
 for(const r of x.reviews)if(!ids.has(r?.attemptId)||!validRatings(r.ratings)||typeof r.feedback!=='string'||r.feedback.length>4000||r.evidenceEligible!==false)throw Error('Ongeldige docentnotitie');
 // Extra velden en meegeleverde automatische beoordelingen worden niet vertrouwd.
 return {contractVersion,taskId:x.taskId,helped:x.helped,attempts:x.attempts.map(a=>({id:a.id,helped:a.helped,response:structuredClone(a.response)})),reviews:x.reviews.map(r=>({attemptId:r.attemptId,ratings:structuredClone(r.ratings),feedback:r.feedback,evidenceEligible:false}))};
}
function validateResponse(response,depth=0){if(depth>3||Object.keys(response).length>20)throw Error('Te grote antwoordstructuur');for(const [key,value]of Object.entries(response)){if(key.length>80||['__proto__','constructor','prototype'].includes(key))throw Error('Ongeldig veld');if(typeof value==='string'){if(value.length>4000)throw Error('Te lange tekst');}else if(value&&typeof value==='object'&&!Array.isArray(value))validateResponse(value,depth+1);else throw Error('Antwoordvelden moeten tekst bevatten');}}
export function writeArchive(record){const text=serialize(record);readArchive(text,[record.taskId]);return text;}
