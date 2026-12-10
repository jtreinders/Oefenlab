// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Klein lokaal versielogboek; geen inhoudsbeoordelaar, opslag of netwerk.
export const contractVersion='local-review-2';
export function createRecord(taskId,taskVersion='4i-task-1'){if(typeof taskId!=='string'||!taskId.length||taskId.length>200)throw Error('Taak-ID vereist');return {contractVersion,taskId,taskVersion,helped:false,attempts:[],reviews:[],events:[]};}
function validate(state){if(state?.contractVersion!==contractVersion||!Array.isArray(state.attempts)||!Array.isArray(state.reviews)||!Array.isArray(state.events)||typeof state.taskVersion!=='string')throw Error('Ongeldig logboek');}
function bounded(next){
 if(next.attempts.length>100||next.reviews.length>200||next.events.length>500||JSON.stringify(next,null,2).length>900000)throw Error('Dossier vol. Download de bewaarde versies; een nieuwe versie is niet toegevoegd.');
 return next;
}
export function recordEvent(state,kind,text){
 validate(state);
 if(!['hint','calculation','feedback'].includes(kind)||typeof text!=='string'||text.length>8000)throw Error('Ongeldige hulp of feedback');
 const next=structuredClone(state);
 next.events.push({kind,text,afterAttempt:state.attempts.length});
 if(kind!=='feedback')next.helped=true;
 return bounded(next);
}
export function markHelp(state,text='Inhoudelijke hulp getoond',kind='hint'){return recordEvent(state,kind,text);}
export function submit(state,response){validate(state);const next=structuredClone(state);next.attempts.push({id:`${state.taskId}:${state.attempts.length+1}`,response:structuredClone(response),helped:state.helped||state.attempts.length>0});if(state.attempts.length>0)next.helped=true;return bounded(next);}
export function review(state,attemptId,ratings,feedback){validate(state);if(!state.attempts.some(a=>a.id===attemptId)||!ratings||!Object.keys(ratings).length||Object.values(ratings).some(x=>!['voldoende','bespreken','onvoldoende'].includes(x))||typeof feedback!=='string'||feedback.length>4000)throw Error('Ongeldige docentnotitie');const next=structuredClone(state);next.reviews.push({attemptId,ratings:structuredClone(ratings),feedback,evidenceEligible:false});return bounded(next);}
export function serialize(state){validate(state);return JSON.stringify(state,null,2);}
