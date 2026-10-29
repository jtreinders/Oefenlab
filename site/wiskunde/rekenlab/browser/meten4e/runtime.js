// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Alleen de acht vrijgegeven makers. Geen import van de ontwerpfaçade of tweede corrector.
import * as m3 from './rk-m-003.js';
import * as m4 from './rk-m-004.js';
import * as m5 from './rk-m-005.js';
import * as m6 from './rk-m-006.js';
import * as m7 from './rk-m-007.js';
import * as m21 from './rk-m-021.js';
import * as v24 from './rk-v-024.js';
import * as v25 from './rk-v-025.js';
import {R,mul,div,text} from './gemeenschappelijk.js';
const makers=[m3,m4,m5,m6,m7,m21,v24,v25];
const directions=['direction:forward','direction:inverse'];
const extra={
 'rk.m.003':[...directions,'relation:km|m'],
 'rk.m.004':[...directions,'relation:g|kg','relation:kg|ton'],
 'rk.m.005':[...directions,'factor:10','factor:1000'],
 'rk.m.006':[...directions,'factor:100','factor:10000','relation:ha|m²'],
 'rk.m.007':[...directions,'cubic','liter-bridge'],
 'rk.m.021':['time:forward','time:inverse'],
 'rk.v.024':[], 'rk.v.025':[]
};
export const measureRows=makers.map(m=>({...m.meta,label:m===v25?'Prijzen per maat':m.meta.label,module:m.meta.id.startsWith('rk.m.')?'M':'V',prerequisites:[],tiers:m.meta.tiers.map((s,i)=>i===4&&m!==m21&&m.meta.id.startsWith('rk.m.')?s+'; ook eerdere eenheidsrelaties met honderdsten consolideren':s)}));
export const measurePolicies=Object.fromEntries(makers.map(m=>{
 const keys=m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`));
 return [m.meta.id,{minContents:6,minStructures:keys.length,allowedStructures:keys,requiredSignals:extra[m.meta.id]}];
}));
const names={mm:'millimeter',cm:'centimeter',dm:'decimeter',m:'meter',km:'kilometer',mg:'milligram',g:'gram',kg:'kilogram',ton:'ton',ml:'milliliter',cl:'centiliter',dl:'deciliter',l:'liter','mm²':'vierkante millimeter','cm²':'vierkante centimeter','dm²':'vierkante decimeter','m²':'vierkante meter',ha:'hectare','cm³':'kubieke centimeter','dm³':'kubieke decimeter','m³':'kubieke meter',s:'seconde',min:'minuut',uur:'uur','km/uur':'kilometer per uur',euro:'euro','euro/kg':'euro per kilogram','euro/l':'euro per liter','euro/m':'euro per meter'};
function evidence(model){
 if(model.kind==='conversion'){
  const factor=div(model.fromScale,model.toScale),direction=factor.n>factor.d?'forward':factor.n<factor.d?'inverse':'equal';
  const scale=factor.n>=factor.d?factor.n/factor.d:factor.d/factor.n;
  const relation=[model.from,model.to].sort().join('|'),signals=[`direction:${direction}`,`factor:${scale}`,`relation:${relation}`,`time:${direction}`];
  if(model.from.endsWith('³')&&model.to.endsWith('³'))signals.push('cubic');
  if(model.from.endsWith('³')!==model.to.endsWith('³'))signals.push('liter-bridge');
  const amounts=[mul(model.first,model.fromScale)];
  if(model.second)amounts.push(mul(model.second,model.toScale));
  if(model.operation==='samenvoegen')amounts.sort((a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0);
  return {key:[model.kind,model.operation,relation,amounts.map(text)],signals};
 }
 if(model.kind==='clock')return {key:['clock',model.start,model.duration],signals:[model.boundary]};
 if(model.kind==='speed')return {key:['speed',model.route,text(model.speed),text(model.minutes)],signals:[]};
 if(model.kind==='rate')return {key:['rate',model.dimension,text(model.rate),text(model.amount)],signals:[]};
 throw Error('Onbekend meetbewijs');
}
export function makeMeasureQuestion(id,tier,variant,random){
 const m=makers.find(m=>m.meta.id===id);if(!m)throw Error('Niet vrijgegeven meetvaardigheid');
 const structure=m.structures[random(0,m.structures.length-1)],context=random(0,1);
 const q=m.make(tier,variant,random,context,structure,{runtimeEvidence:true,consolidate:true});
 const model=q.measurementEvidence;if(!model)throw Error('Meetbewijs ontbreekt');
 const {key,signals}=evidence(model);delete q.measurementEvidence;
 q.answer.hints=[...q.hints];delete q.hints;
 q.data={...q.data,measurement4e:true};
 if(q.answer.kind==='number'){
  if(!names[q.unit])throw Error('Onbekende vaste eenheid '+q.unit);
  q.data.fixedUnit=q.unit;q.data.unitName=names[q.unit];
 }
 const numbers=[...q.prompt.matchAll(/\d+(?:[.,]\d+)?/g)].map(([s])=>Number(s.replace(',','.')));
 q.features={contentKey:JSON.stringify(key),coverageKey:`${variant}:${structure}`,coverageSignals:signals,
  numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],evidenceSkills:[id],prerequisiteSkills:[],priorKnowledge:[...m.meta.priorKnowledge],
  operations:model.kind==='clock'?['time','add','subtract']:model.kind==='speed'||model.kind==='rate'?['convert','multiply','divide']:['convert',...(structure==='samenvoegen'?['add']:structure==='verschil'?['subtract']:[])],
  steps:model.kind==='clock'?2:model.kind==='speed'||model.kind==='rate'?3:structure==='omzetten'?1:2,
  strategy:'same-quantity-explicit-unit',conceptualComplexity:measureRows.find(s=>s.id===id).tiers[tier-1],contextComplexity:1};
 return q;
}
