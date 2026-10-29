// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,mul,div,show,numericTask,withEvidence} from './gemeenschappelijk.js';
export const structures=['massa','inhoud','lengte'];
export const meta={id:'rk.v.025',label:'Andere samengestelde grootheden gebruiken',variants:['kosten','hoeveelheid','tarief'],tiers:['hele prijs en halve referentie','hele prijs en kwartreferentie','halve prijs en tienden','decimale prijs en twintigsten','achtsten en gemengde omrekening'],priorKnowledge:['eenheidswaarde','metrische eenheden','vermenigvuldigen en delen met decimalen']};
const units={massa:['kg','g',1000,'noten'],inhoud:['l','ml',1000,'verf'],lengte:['m','cm',100,'lint']};
export function make(t,v,r,c,s,options={}){
 const [ref,small,factor,item]=units[s],rate=t<3?R(r(2,20)):t===3?R(r(2,20),2):t===4?R(r(2,20)*4,10):R(r(2,20)*8,10),amount=R(r(1,20),t===1?2:t===2?4:t===3?10:t===4?20:8),given=mul(amount,R(factor)),cost=mul(rate,amount);
 const finish=q=>withEvidence(q,{kind:'rate',dimension:s,rate,amount},options);
 if(v==='tarief')return finish(numericTask({prompt:`Je koopt ${show(given)} ${small} ${item} voor ${show(cost)} euro. Er zijn geen vaste kosten. Hoeveel euro per 1 ${ref} is de prijs?`,value:rate,unit:`euro/${ref}`,variant:v,r,code:'referentie',hints:[`Reken ${small} eerst om naar ${ref}.`,`Deel ${show(cost)} euro door ${show(amount)} ${ref}.`,`De eenheidsprijs is ${show(rate)} euro per 1 ${ref}.`],explanation:`${show(given)} ${small} = ${show(amount)} ${ref}. De eenheidsprijs is ${show(cost)} ÷ ${show(amount)} = ${show(rate)} euro/${ref}.`,wrong:[mul(rate,R(factor)),div(rate,R(factor))]}));
 const prompt=`${item} kost ${show(rate)} euro per 1 ${ref}. Er zijn geen vaste kosten. ${v==='kosten'?`Je koopt ${show(given)} ${small}. Hoeveel euro betaal je?`:`Je betaalt ${show(cost)} euro. Hoeveel ${small} koop je?`}`;
 const value=v==='kosten'?cost:given,unit=v==='kosten'?'euro':small;
 return finish(numericTask({prompt,value,unit,variant:v,r,code:'referentie',hints:[`De prijs geldt per 1 ${ref}. Let op het verschil met ${small}.`,v==='kosten'?`De hoeveelheid is ${show(amount)} ${ref}. Vermenigvuldig met ${show(rate)} euro per ${ref}.`:`Deel het bedrag door ${show(rate)} euro per ${ref}. De uitkomst is eerst in ${ref}.`,`Het antwoord is ${show(value)} ${unit}. Een exacte breuk mag; rond deze oefenprijs niet af.`],explanation:`${show(given)} ${small} = ${show(amount)} ${ref}. ${show(amount)} × ${show(rate)} = ${show(cost)} euro. In de omgekeerde richting deel je door de prijs per ${ref}. Antwoord: ${show(value)} ${unit}.`,wrong:[mul(value,R(factor)),div(value,R(factor)),mul(value,R(100))]}));
}
