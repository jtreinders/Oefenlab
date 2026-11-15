// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Eén façade boven de ongewijzigde, inhoudelijk beoordeelde 4J-maker.
import {generate as sourceGenerate,definitions} from './index.js';
export const arithmeticIds=['rk.g.012','rk.g.014','rk.g.022','rk.g.026','rk.g.023','rk.g.033','rk.g.034','rk.g.035'];
const prerequisites={
 'rk.g.012':['a.mul','rk.g.003'],'rk.g.014':['a.divide'],'rk.g.022':['a.remainder'],
 'rk.g.026':['b.recognize','b.simplify'],'rk.g.023':['rk.g.022'],
 'rk.g.033':['a.mul','b.recognize'],'rk.g.034':['b.equivalent','rk.g.012','rk.g.026'],
 'rk.g.035':['b.equivalent','rk.g.026','rk.g.034']
};
export const arithmeticRows=arithmeticIds.map(id=>({id,module:'G',label:definitions[id].label,tiers:definitions[id].tiers,variants:definitions[id].variants,prerequisites:prerequisites[id]}));
export function makeArithmeticQuestion(skillId,tier,variant,seed){
 const source=sourceGenerate({skillId,tier,variant,seed:seed>>>0});
 const fields=source.fields.map(f=>({...f,label:f.kind==='choice'?`${f.label} (1 = ja; 0 = nee)`:f.label}));
 const parts=source.fields.map(f=>({...source.expected[f.id],id:f.id,...(f.kind==='choice'?{kind:'number',value:source.expected[f.id].value==='ja'?'1':'0'}:{}),...(skillId==='rk.g.026'&&f.id==='rest'?{proper:true}:{})}));
 const coverageSignals=signalsFor(source);
 return {prompt:source.prompt,instruction:source.instruction+' Vul beslissingen in als 1 = ja of 0 = nee.',presentation:'unit-values',
  data:{...source.data,fields,labels:fields.map(f=>f.label),legend:definitions[skillId].label,arithmetic4j:true},
  features:{contentKey:skillId==='rk.g.034'?JSON.stringify([skillId,[[source.data.an,source.data.ad],[source.data.bn,source.data.bd]].sort((a,b)=>a[0]-b[0]||a[1]-b[1])]):source.features.contentKey,coverageKey:variant,coverageSignals,primaryEvidenceEligible:true,operations:[skillId==='rk.g.035'?'divide':skillId==='rk.g.026'?'convert':'calculate'],steps:fields.length,strategy:'uitsluitend-expliciet-gevraagde-handelingen',conceptualComplexity:`t${tier}`,contextComplexity:tier===5?1:0},
  answer:{kind:skillId==='rk.g.026'?'composite':'sequence',...(skillId==='rk.g.026'?{parts}:{values:parts.map(f=>f.value)}),hints:source.hints,explanation:source.solution.join(' ')},patterns:[]};
}
// Signalen verwijzen alleen naar werkelijk gevraagde handelingen. Context en
// terugproduct zijn geen extra onafhankelijk procedurebewijs.
export function signalsFor(q){
 const {skillId:id,tier:t,variant:v,data:d}=q;
 const base=`${id}:t${t}`;
 const same=id==='rk.g.014'||id==='rk.g.033'||id==='rk.g.012'&&t===1;
 const signals=[same?base:base+':'+v];
 if(id==='rk.g.023'&&t===3){let [a,b]=d.numbers;while(b)[a,b]=[b,a%b];if(a===1)signals.push(`${id}:coprime:${v}`);}
 if(id==='rk.g.026'){
  if(t===3&&d.n%d.d===0)signals.push(`${id}:nul:${v}`);
  if(t===4&&v==='naar-gemengd')signals.push(`${id}:vereenvoudigen`);
  if(t===5&&d.n<0)signals.push(`${id}:negatief:${v}`);
 }
 if(id==='rk.g.033'&&t===2&&d.count===0)signals.push(`${id}:nul-herhalingen`);
 if(['rk.g.034','rk.g.035'].includes(id)&&t===5){
  if(d.an===0)signals.push(`${id}:nul`);
  if(d.an<0&&d.bn<0)signals.push(`${id}:twee-negatief`);
  if(d.an*d.bn<0)signals.push(`${id}:negatief`);
 }
 return signals;
}
export const arithmeticPolicies=Object.fromEntries(arithmeticRows.map(row=>{
 const signals={};
 const add=(key,tier,variant)=>signals[key]={minTier:tier,tier,variant};
 for(let tier=1;tier<=5;tier++){
  const same=['rk.g.014','rk.g.033'].includes(row.id)||row.id==='rk.g.012'&&tier===1;
  if(same)add(`${row.id}:t${tier}`,tier,row.variants[0]);
  else for(const variant of row.variants)add(`${row.id}:t${tier}:${variant}`,tier,variant);
 }
 if(row.id==='rk.g.023')for(const v of row.variants)add(`${row.id}:coprime:${v}`,3,v);
 if(row.id==='rk.g.026'){
  for(const v of row.variants){add(`${row.id}:nul:${v}`,3,v);add(`${row.id}:negatief:${v}`,5,v);}
  add(`${row.id}:vereenvoudigen`,4,'naar-gemengd');
 }
 if(row.id==='rk.g.033')add(`${row.id}:nul-herhalingen`,2,'product');
 if(['rk.g.034','rk.g.035'].includes(row.id))for(const name of ['nul','twee-negatief','negatief'])add(`${row.id}:${name}`,5,row.variants[0]);
 return [row.id,{minContents:4,minStructures:2,allowedStructures:row.variants,signalPolicy:{minContents:2,maxAgeDays:7,requireFreshIssue:true,signals}}];
}));
