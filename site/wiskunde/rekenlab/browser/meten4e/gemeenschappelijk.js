// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,parse,text,add,sub,equal} from '../rational.js';
import {meerkeuze} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';
export {rational,parse,text,add,sub,equal};
export const R=(n,d=1)=>rational(n,d);
export const mul=(a,b)=>R(a.n*b.n,a.d*b.d);
export const div=(a,b)=>R(a.n*b.d,a.d*b.n);
export const pick=(r,a)=>a[r(0,a.length-1)];
// Exacte eindige decimalen; anders een exacte breuk. Geen afronding.
export function show(x){let n=x.n<0n?-x.n:x.n,d=x.d,k=0;while(d%2n===0n){d/=2n;k++;}let j=0;while(d%5n===0n){d/=5n;j++;}if(d!==1n)return text(x);const places=Math.max(k,j),scale=10n**BigInt(places),v=n*scale/x.d,s=String(v).padStart(places+1,'0');return (x.n<0n?'-':'')+(places?s.slice(0,-places)+','+s.slice(-places):s);}
export const feedbackPatterns={
 'factor':'Bepaal eerst hoeveel van de gevraagde eenheid in één gegeven eenheid passen. Controleer de richting.',
 'kwadraat':'Bij oppervlakte werkt de lengtefactor in twee richtingen: gebruik het kwadraat.',
 'kubiek':'Bij kubieke maten werkt de lengtefactor in drie richtingen. 1 dm³ = 1 liter.',
 'optellen':'Reken eerst beide maten om naar dezelfde eenheid. Tel daarna op of bepaal het verschil.',
 'tijd':'Een uur heeft 60 minuten. Bij middernacht gaat de klok van 23:59 naar 00:00.',
 'referentie':'Lees wat per één eenheid gegeven is. Reken de andere maat eerst om naar die referentie.',
 'precisie':'Een afgeronde meting heeft een interval. Extra cijfers maken de meting niet nauwkeuriger.',
 'eenheid':'Controleer de grootheid én de gevraagde eenheid. Een ander eenheidssymbool verandert de betekenis.',
 'schatting':'Gebruik de gegeven referentiemaat. Een schatting is geen exacte fysieke meting.'
};
export function numericTask({prompt,value,unit,variant,r,hints,explanation,wrong=[],code='factor'}){
 const unique=[];for(const x of [ ...wrong,mul(value,R(10)),div(value,R(10)),add(value,R(1))])if(!equal(x,value)&&!unique.some(y=>equal(x,y)))unique.push(x);
 let body;
 if(variant==='fout-herstellen'){
  const proposal=unique[0];
  body=meerkeuze(r,{label:`${show(value)} ${unit}`},[{label:`${show(proposal)} ${unit}`,code},{label:`${show(unique[1])} ${unit}`,code}]);
  prompt+=` Een leerling schrijft ${show(proposal)} ${unit}. Kies het juiste antwoord met eenheid.`;
 }else body={answer:{kind:'number',value:text(value)},patterns:unique.slice(0,3).map(x=>({value:text(x),code}))};
 return finish({...body,prompt,unit,instruction:variant==='fout-herstellen'?'Kies één antwoord met eenheid.':`Vul alleen het getal in. De eenheid bij het antwoordveld is ${unit}. Gebruik een exact getal, een komma of een breuk. Rond niet af.`},hints,explanation);
}
export function choiceTask(prompt,correct,wrong,r,hints,explanation,code='eenheid'){
 return finish({...meerkeuze(r,{label:correct},wrong.map(label=>({label,code}))),prompt,instruction:'Kies één antwoord.'},hints,explanation);
}
function finish(q,hints,explanation){return {...q,presentation:q.options?'choice':'text',data:q.options?{options:q.options}:{unit:q.unit},hint:hints[0],hints,answer:{...q.answer,explanation},feedbackPatterns};}
// Optionele runtimegegevens zijn uitsluitend privaat; de ontwerpfaçade blijft gelijk.
export const withEvidence=(task,model,options)=>options?.runtimeEvidence?{...task,measurementEvidence:model}:task;
export function conversionTask(meta,t,v,r,c,s,config,options={}){
 const [from,to]=pick(r,options.consolidate&&t===5?config.pairs.flat():config.pairs[t-1]),f=R(config.units[from]),g=R(config.units[to]);
 const amount=R(t===1?r(1,10)*4:r(11,99),t<3?1:t===3?2:t===4?10:100),converted=div(mul(amount,f),g);
 let value=converted,second=null,prompt=`Reken ${show(amount)} ${from} om naar ${to}.`;
 if(s!=='omzetten'){
  const other=to,ratio=t===1?R(1,2):pick(r,t===2?[R(1,2),R(1,4)]:t===3?[R(1,4),R(3,4)]:[R(1,5),R(3,8),R(3,4)]),part=mul(converted,ratio);
  second=part;
  if(s==='samenvoegen'){value=add(converted,div(mul(part,R(config.units[other])),g));prompt=`Voeg ${show(amount)} ${from} en ${show(part)} ${other} samen. Hoeveel ${to} is dat samen?`;}
  else{value=sub(converted,div(mul(part,R(config.units[other])),g));prompt=`Vergelijk ${show(amount)} ${from} met ${show(part)} ${other}. Hoeveel ${to} is de eerste maat meer dan de tweede?`;}
 }
 const factor=div(f,g),hint1=`Zoek de relatie tussen ${from} en ${to}. ${config.rule}`;
 const hints=[hint1,`Eerst naar dezelfde eenheid: 1 ${from} = ${show(factor)} ${to}. ${s==='omzetten'?'Pas deze factor toe op het gegeven getal.':'Reken ook de tweede maat om; kies daarna optellen of aftrekken.'}`,`Bereken: ${s==='omzetten'?`${show(amount)} × ${show(factor)}`:`${show(converted)} ${s==='samenvoegen'?'+':'−'} ${show(second)}`} = ${show(value)} ${to}.`];
 return withEvidence(numericTask({prompt,value,unit:to,variant:v,r,hints,explanation:`${show(amount)} ${from} = ${show(converted)} ${to}. ${s==='omzetten'?'':`De tweede maat is ${show(second)} ${to}. ${show(converted)} ${s==='samenvoegen'?'+':'−'} ${show(second)} = `}${show(value)} ${to}. ${config.rule}`,code:s==='omzetten'?config.code:'optellen',wrong:[div(amount,factor)]}),{kind:'conversion',from,to,first:amount,second,fromScale:f,toScale:g,operation:s},options);
}
