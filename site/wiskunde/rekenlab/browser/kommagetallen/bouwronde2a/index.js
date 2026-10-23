// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Bouwronde 2a — ontwerpgeneratoren kommagetallen rk.g.036, .037, .038, .039 en .042.
// Makers worden sinds integratie 2c via de bestaande generatorfaçade geladen.
// De zelfstandige generate()-proef houdt haar eigen ontwerpversie en letterkeuze.
//
// Exports voor Codex:
//  - decimalIds, decimalRows, decimalCoverage, decimalPolicies: registratievoorstel (vorm van skills.js, module 'G').
//  - makeDecimalQuestion(id, tier, variant, r): ruwe vraag in dezelfde vorm als makeReadingQuestion() uit bouwronde 1b.
//    De façade (generators.js) voegt questionId, versie, skillId-prefix op contentKey en rules toe.
//  - generate({skillId, tier, seed, variant}): zelfstandige variant voor tests, met dezelfde seedmenging als de façade.
import {random} from '../../random.js';
import {parse,equal} from '../../rational.js';
import {hash} from '../bouwronde2b/exact.js';
import * as g036 from './rk-g-036-plaatswaarde.js';
import * as g037 from './rk-g-037-vergelijken-plaatsen.js';
import * as g038 from './rk-g-038-afronden.js';
import * as g039 from './rk-g-039-optellen-aftrekken.js';
import * as g042 from './rk-g-042-machten-van-tien.js';

const modules=Object.fromEntries([g036,g037,g038,g039,g042].map(m=>[m.meta.id,m]));
export const decimalIds=Object.keys(modules);
export const proposedGeneratorVersion='2.3.0';
export const generatorId='ontwerp.kommagetallen';
export const generatorVersion='0.1.0';
export const status='ontwerp-niet-geactiveerd';
// Voorkennis bewust leeg: de ontwerpbank noemt voorwaardelijke relaties, geen toegangspoort (zie overdracht §5 van Codex).
export const decimalRows=Object.values(modules).map(({meta})=>({id:meta.id,module:'G',label:meta.label,prerequisites:[],variants:[...meta.variants],tiers:[...meta.tiers]}));
export const decimalCoverage=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,[...meta.coverage]]));
// Structuren die alleen op tier 1–2 voorkomen: geldige opgaven, maar geen beheersingsbewijs.
export const decimalBasisCoverage=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,[...(meta.basisCoverage||[])]]));
export const decimalPolicies=Object.fromEntries(decimalIds.map(id=>[id,{minContents:6,minStructures:decimalCoverage[id].length,allowedStructures:decimalCoverage[id]}]));
// Zichtbare bereikgrens per tier, zodat numberRange geen antwoord of schaal verraadt.
const bereik=[10,10,100,100,100];

function opschonen(q){
 const a=q.answer,gezien=new Set(),uit=[];
 for(const p of q.patterns||[]){
  if(!p||p.value==null)continue;
  if(a.kind==='choice'){if(p.value===a.value||gezien.has(p.value))continue;gezien.add(p.value);uit.push(p);continue;}
  const v=parse(p.value);if(!v||v.n<0n||equal(v,parse(a.value)))continue;
  const key=`${v.n}/${v.d}`;if(gezien.has(key))continue;gezien.add(key);uit.push(p); // eerste (specifiekste) code wint
 }
 return uit;
}
export function makeDecimalQuestion(id,tier,variant,r,options){
 const m=modules[id];if(!m)throw Error('Onbekende kommagetalvaardigheid');
 const q=m.make(tier,variant,r,options);
 return {prompt:q.prompt,presentation:q.presentation,instruction:q.instruction,data:q.data,
  answer:{...q.answer,hints:q.hints,explanation:q.explanation},hint:q.hints[0],patterns:opschonen(q),
  features:{contentKey:hash(JSON.stringify(q.content)),coverageKey:q.coverage,numberRange:[0,bereik[tier-1]],operations:q.operations,strategy:q.strategy,steps:q.steps,
   conceptualComplexity:q.coverage,contextComplexity:q.context||0,automatization:'not-measured',
   difficulty:{arithmetic:q.arithmetic,conceptual:q.coverage,contextual:q.context||0}}};
}
// Zelfstandige generate() met hetzelfde contract als de façade (voor tests en beoordeling).
export function generate({skillId,tier=1,seed=1,variant}={}){
 const m=modules[skillId];
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 const v=variant??m.meta.variants[(seed>>>0)%m.meta.variants.length];
 if(!m.meta.variants.includes(v))throw Error('Onbekende variant');
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const q=makeDecimalQuestion(skillId,tier,v,random(mixed));
 return {...q,questionId:`${skillId}:${generatorVersion}:${tier}:${v}:${seed>>>0}`,generatorId,generatorVersion,proposedGeneratorVersion,status,skillId,variant:v,tier,seed:seed>>>0,
  prerequisites:[],features:{...q.features,contentKey:skillId+':'+q.features.contentKey,representation:q.presentation,variant:v,prerequisiteSkills:[],priorKnowledge:[],tierBasis:'vaardigheidsspecifieke descriptor; geen leerjaar of referentieniveau'},
  rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
export const explain=q=>q.answer.explanation;
export const foutpatronen=Object.assign({},...Object.values(modules).map(m=>m.foutpatronen));
export const skills=Object.fromEntries(decimalRows.map(s=>[s.id,{...s,coverage:decimalCoverage[s.id]}]));
