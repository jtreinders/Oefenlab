// Klein lokaal versielogboek; geen inhoudsbeoordelaar, opslag of netwerk.
export const contractVersion='local-review-1';
export function createRecord(taskId){if(typeof taskId!=='string'||!taskId.length||taskId.length>200)throw Error('Taak-ID vereist');return {contractVersion,taskId,helped:false,attempts:[],reviews:[]};}
function validate(state){if(state?.contractVersion!==contractVersion||!Array.isArray(state.attempts)||!Array.isArray(state.reviews))throw Error('Ongeldig logboek');}
export function markHelp(state){validate(state);return {...structuredClone(state),helped:true};}
export function submit(state,response){validate(state);const next=structuredClone(state);next.attempts.push({id:`${state.taskId}:${state.attempts.length+1}`,response:structuredClone(response),helped:state.helped||state.attempts.length>0});if(state.attempts.length>0)next.helped=true;return next;}
export function review(state,attemptId,ratings,feedback){validate(state);if(!state.attempts.some(a=>a.id===attemptId)||!ratings||!Object.keys(ratings).length||Object.values(ratings).some(x=>!['voldoende','bespreken','onvoldoende'].includes(x))||typeof feedback!=='string'||feedback.length>4000)throw Error('Ongeldige docentnotitie');const next=structuredClone(state);next.reviews.push({attemptId,ratings:structuredClone(ratings),feedback,evidenceEligible:false});return next;}
export function serialize(state){validate(state);return JSON.stringify(state,null,2);}
