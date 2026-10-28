// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export {rational,text,mul,div,numeriek,meerkeuze} from '../verhoudingen4b/gemeenschappelijk.js';
import {rational,text,mul,div,numeriek,meerkeuze} from '../verhoudingen4b/gemeenschappelijk.js';
export const R=rational,T=text,M=mul,D=div;
export const add=(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d);
export const sub=(a,b)=>R(a.n*b.d-b.n*a.d,a.d*b.d);
export const factor=p=>add(R(1),D(p,R(100)));
export const pick=(r,x)=>x[r(0,x.length-1)];
export function parameters(t,r,s){
 const p=pick(r,[[10,25,50],[15,20,35],[12.5,17.5,37.5],[60,75,125],[6.25,18.75,112.5]][t-1]);
 const signed=s==='daling'?-Math.min(p,75):p;
 return {p:R(Math.round(signed*100),100),old:R(r(2,30)*800)};
}
export const feedbackPatterns={
 'procent-als-factor':'Een percentage is per honderd. Deel het eindpercentage door 100 voordat je ermee vermenigvuldigt.',
 'deel-als-eind':'Je berekent alleen het veranderde deel. Tel dat bij de oude waarde op of trek het ervan af.',
 'nieuwe-basis':'De oude waarde is hier 100%. Deel het verschil door de oude waarde.',
 'richting':'Gebruik nieuw min oud. Een daling krijgt een minteken.',
 'terug-optellen':'Het percentage hoort bij de oude waarde. Deel de nieuwe waarde door de groeifactor.',
 'verkeerde-factor':'Bij een daling is de factor kleiner dan 1; bij een stijging groter dan 1.',
 'percentages-optellen':'De volgende verandering hoort bij de tussenwaarde. Vermenigvuldig de factoren.',
 'procentpunt':'Procentpunten zijn nieuw percentage min oud percentage. Voor relatief verschil deel je dat verschil door het oude percentage.',
 'claim':'Controleer de referentiebasis en de bewerking in de redenering.'
};
export function finish({id,t,v,s,r,c,prompt,values,labels,mistakes,hints,explanation,reason,wrongReasons,key}){
 const vals=values.map(T);
 const q=v==='rekenen'?numeriek(vals,mistakes.map(([code,x])=>({code,values:x.map(T)})),explanation):meerkeuze(r,{label:reason},wrongReasons.map(([code,label])=>({code,label})));
 return {...q,prompt:`${c?'Bij de sportclub':'Op school'}. ${prompt} ${v==='rekenen'?`Bereken: ${labels}.`:`Een leerling stelt: ${labels} = ${mistakes[0][1].map(T).join(' ; ')}. Welke redenering helpt deze fout te verbeteren?`}`,
 instruction:v==='rekenen'?`Geef exact ${values.length} waarden met puntkomma's: ${labels}. Gebruik breuken als een decimaal niet eindigt. Percentages zonder %-teken; stijging positief, daling negatief.`:'Kies één redenering.',
 presentation:v==='rekenen'?'text':'choice',data:q.options?{options:q.options}:{},hint:hints[0],hints,answer:{...q.answer,explanation},feedbackPatterns,
 features:{coverageKey:`${v}:${s}`,contentKey:`${id}:${t}:${v}:${s}:${key}`}};
}
