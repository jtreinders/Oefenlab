import {tasks} from '../schatten-prototype/tasks.mjs';
import {assess} from '../schatten-prototype/contract.mjs';
import {planTask,rubric as planRubric} from '../bouwronde4i/meetplan.mjs';
export const estimateRubric={eenheid:'Past de eenheid bij de grootheid?',referentie:'Is de referentiemaat passend en onderbouwd?',aannamen:'Zijn de eigen aannamen verdedigbaar? Ook buiten het taakmodel.',samenhang:'Past de referentierekening bij de eigen schatting?',conclusie:'Volgt de conclusie uit de vergelijking, met een passende beperking?'};
export const taskIds=[...tasks.map(t=>'schatting-'+t.id),'meetplan'];
export function task(id){if(id==='meetplan'){const p=planTask();return {id,prompt:p.prompt,kind:'plan',rubric:planRubric,hint:'Beschrijf methode en aannamen. Behandel bereik, resolutie en totale foutgrenzen apart.'};}const t=tasks.find(t=>'schatting-'+t.id===id);if(!t)throw Error('Onbekende taak');return {id,prompt:t.prompt,kind:'estimate',rubric:estimateRubric,hint:t.hint,model:t};}
export function assessResponse(id,response){const t=task(id);return t.kind==='estimate'?assess(t.model,response):{decision:'review',reasoning:'manual-review',evidenceEligible:false};}

// Verhoog bij wijzigingen aan prompt, rubric, taakband of antwoordbetekenis.
export const taskVersions=Object.fromEntries(taskIds.map(id=>[id,id==='meetplan'?'4i-plan-1':'estimate-prototype-1:tasks-1']));
