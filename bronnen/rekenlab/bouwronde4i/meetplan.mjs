import {generate,publicQuestion,feedback} from '../bouwronde4g/index.mjs';
export const criteria=['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'];
import {rubric} from './rubric.mjs';
export {rubric};
export function planTask({variant='stapelen',structure='lengte',seed=17}={}){
 const q=generate({skillId:'rk.m.001',tier:5,variant,structure,seed});const p=publicQuestion(q);
 if(variant==='stapelen'&&structure==='inhoud')p.prompt=p.prompt.replace(/Je wilt de inhoud per identiek voorwerp bepalen\..*?Je hebt (\d+) voorwerpen\./,'Je wilt het volume per gelijke vloeistofportie bepalen. Samenvoegen geeft geen verlies of volumeverandering. Je hebt $1 gelijke porties.').replaceAll('per voorwerp','per portie');
 return {id:`4i-plan-${variant}-${structure}-${seed}`,prompt:p.prompt,criteria:structuredClone(rubric),calculation:()=>{const c=publicQuestion(q,{phase:'calculation'});return {...c,prompt:c.prompt.replace(publicQuestion(q).prompt,p.prompt)};},check:raw=>({...feedback(q,raw),evidenceEligible:false,scope:'Alleen controleberekening; docent beoordeelt eigen plan'})};
}
