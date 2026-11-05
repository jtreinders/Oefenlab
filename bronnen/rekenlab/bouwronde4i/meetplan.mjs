import {generate,publicQuestion,feedback} from '../bouwronde4g/index.mjs';
export const criteria=['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'];
export const rubric={methode:'Past de methode bij de meetgrootheid en levert zij de gevraagde maat?',bereik:'Passen alle verwachte aflezingen binnen beide bereikgrenzen?',resolutie:'Is de stap bruikbaar en apart gehouden van de totale foutgrens?',uitvoerbaarheid:'Zijn de handelingen concreet en fysiek uitvoerbaar?',aannamen:'Zijn gelijkheid, verlies, vervorming en foutafhankelijkheid passend behandeld?',foutgrenzen:'Zijn de juiste begrensde bijdragen gecombineerd, zonder dubbeltelling?',conclusie:'Volgt de conclusie uit de methode en het foutbudget? Ook andere verdedigbare plannen mogen slagen.'};
export function planTask({variant='stapelen',structure='lengte',seed=17}={}){
 const q=generate({skillId:'rk.m.001',tier:5,variant,structure,seed});const p=publicQuestion(q);
 if(variant==='stapelen'&&structure==='inhoud')p.prompt=p.prompt.replace(/Je wilt de inhoud per identiek voorwerp bepalen\..*?Je hebt (\d+) voorwerpen\./,'Je wilt het volume per gelijke vloeistofportie bepalen. Samenvoegen geeft geen verlies of volumeverandering. Je hebt $1 gelijke porties.').replaceAll('per voorwerp','per portie');
 return {id:`4i-plan-${variant}-${structure}-${seed}`,prompt:p.prompt,criteria:structuredClone(rubric),calculation:()=>publicQuestion(q,{phase:'calculation'}),check:raw=>({...feedback(q,raw),evidenceEligible:false,scope:'Alleen controleberekening; docent beoordeelt eigen plan'})};
}
