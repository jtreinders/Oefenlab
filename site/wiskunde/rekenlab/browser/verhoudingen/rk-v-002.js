// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {meerkeuze} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';
export const meta={id:'rk.v.002',label:'Gelijkwaardige verhoudingen herkennen',variants:['gelijke','afwijkende'],tiers:['vermenigvuldigen','delen','beide-richtingen','tussenfactor','decimale-notatie']};
export function make(t,v,r,c){
 const a=r(2,8),b=a+r(1,4),k=r(2,5),h=t===3?k+1:t>=4?3:1;
 const A=t===1?a:t>=4?a*2:a*k,B=t===1?b:t>=4?b*2:b*k;
 const f=t===1?k:h,correct=[a*f,b*f],bad=[A+k,B+k];
 const fmt=n=>t===5?`${Math.floor(n/10)},${n%10}`:String(n),label=p=>`${fmt(p[0])} : ${fmt(p[1])}`;
 const pairs=v==='gelijke'?[{label:label(correct)},{label:label(bad),code:'optellen'},{label:label([A*k,B]),code:'eenzijdig'}]:[{label:label(bad)},{label:label(correct),code:'gelijke-afgewezen'},{label:label([A*(k+2),B*(k+2)]),code:'gelijke-afgewezen'}];
 const choice=meerkeuze(r,pairs[0],pairs.slice(1));
 const hints=['Vergelijk de factor bij beide delen.','Optellen met hetzelfde getal bewaart meestal niet dezelfde verhouding.',`Controleer met kruisproducten: eerste × andere tweede moet gelijk zijn aan tweede × andere eerste.`];
 return {prompt:`${c?'Een mengsel heeft':'Gegeven is'} de verhouding ${fmt(A)} : ${fmt(B)}. Welke verhouding is ${v==='gelijke'?'gelijkwaardig':'niet gelijkwaardig'}?`,presentation:'choice',data:{options:choice.options},...choice,answer:{...choice.answer,explanation:`${label(correct)} is gelijkwaardig aan ${fmt(A)} : ${fmt(B)}. ${label(bad)} ontstaat door optellen en is niet gelijkwaardig.`},instruction:'Kies één antwoord.',hint:hints[0],hints,features:{contentKey:`002:${v}:${t}:${A}:${B}:${correct}:${bad}`},feedbackPatterns:{optellen:hints[1],eenzijdig:'Pas beide delen met dezelfde factor aan.','gelijke-afgewezen':hints[2]}};
}
