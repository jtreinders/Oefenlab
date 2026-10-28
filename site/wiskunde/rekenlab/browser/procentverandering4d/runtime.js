// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Adapter voor de bestaande engine; makers en exacte corrector blijven leidend.
import * as m14 from './rk-v-014.js';
import * as m15 from './rk-v-015.js';
import * as m16 from './rk-v-016.js';
import * as m17 from './rk-v-017.js';
import * as m18 from './rk-v-018.js';
const makers=[m14,m15,m16,m17,m18];
// Alleen zichtbare eindige breuken als kommagetal; nooit afronden.
const readable=s=>s.replace(/\b(\d+)\/(\d+)\b/g,(raw,n,d)=>{
 let a=BigInt(n),b=BigInt(d);if(b===0n)return raw;
 let x=a,y=b;while(y)[x,y]=[y,x%y];a/=x||1n;b/=x||1n;
 let rest=b,two=0,five=0;while(rest%2n===0n){rest/=2n;two++;}while(rest%5n===0n){rest/=5n;five++;}
 if(rest!==1n)return raw;
 const places=Math.max(two,five),scale=10n**BigInt(places),digits=String(a*scale/b).padStart(places+1,'0');
 return places?digits.slice(0,-places)+','+digits.slice(-places):digits;
});
export const percentChangeRows=makers.map(m=>({...m.meta,module:'V',prerequisites:[]}));
// Beide handelingen en elke veranderstructuur; context en tier geven geen credit.
export const percentChangePolicies=Object.fromEntries(makers.map(m=>{
 const keys=m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`));
 return [m.meta.id,{minContents:6,minStructures:keys.length,allowedStructures:keys}];
}));
const labels={
 'rk.v.014':['Groeifactor van oud naar nieuw','Nieuwe prijs (euro)'],
 'rk.v.015':['Referentiebasis (oude waarde, euro)','Procentuele verandering (zonder %)'],
 'rk.v.016':['Groeifactor van oud naar nieuw','Oorspronkelijke prijs (euro)'],
 'rk.v.017':['Eindprijs na alle stappen (euro)','Totale procentuele verandering (zonder %)'],
 'rk.v.018':['Verandering (procentpunten)','Relatieve verandering (%, zonder %-teken)']
};
const terms={
 'rk.v.014':[['Oude waarde','De waarde vóór de verandering is de 100%-basis.'],['Groeifactor','Dit is de vermenigvuldiger van oud naar nieuw.']],
 'rk.v.015':[['Absoluut verschil','Het verschil in euro: nieuw min oud.'],['Procentuele verandering','Het verschil in verhouding tot de oude waarde.']],
 'rk.v.016':[['Nieuwe waarde','Het gegeven bedrag is de prijs na de verandering.'],['Oude waarde','Gevraagd is de oorspronkelijke 100%-basis.']],
 'rk.v.017':[['Elke stap','De volgende verandering hoort bij de tussenwaarde.'],['Totaal','Vergelijk de eindwaarde met de beginwaarde.']],
 'rk.v.018':[['Procentpunt','Het verschil tussen twee percentages.'],['Relatief verschil','Vergelijk dat verschil met het percentage bij de start.']]
};
export function makePercentChangeQuestion(id,tier,variant,random){
 const m=makers.find(m=>m.meta.id===id);
 const q=m.make(tier,variant,random,random(0,1),m.structures[random(0,m.structures.length-1)]);
 q.prompt=readable(q.prompt);q.hint=readable(q.hint);
 q.answer.explanation=readable(q.answer.explanation);
 q.answer.hints=q.hints.map(readable);delete q.hints;
 q.data={...q.data,percentChangeTerms:terms[id].map(row=>[...row])};
 if(q.answer.kind==='sequence'){
  q.presentation='unit-values';
  q.data={...q.data,labels:[...labels[id]],legend:id==='rk.v.018'?'Let op de twee verschillende eenheden':'Vul de twee samenhangende antwoorden in'};
 }
 const values=[...q.prompt.matchAll(/-?\d+(?:[.,]\d+|\/\d+)?/g)].map(([s])=>s.includes('/')?s.split('/').map(Number).reduce((a,b)=>a/b):Number(s.replace(',','.')));
 q.features={...q.features,numberRange:[Math.min(...values),Math.max(...values)],
  contentKey:q.features.contentKey.replace(`${id}:${tier}:${variant}:`,`${id}:`),
  evidenceSkills:[id],prerequisiteSkills:[],priorKnowledge:m.meta.priorKnowledge,
  operations:['multiply','divide','subtract','interpret'],steps:id==='rk.v.017'?(tier>=4?4:3):2,
  strategy:'old-new-reference-and-change',conceptualComplexity:m.meta.tiers[tier-1],contextComplexity:1};
 return q;
}
