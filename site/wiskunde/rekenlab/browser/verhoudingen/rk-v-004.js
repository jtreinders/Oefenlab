// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text} from '../rational.js';
export const meta={id:'rk.v.004',label:'Eenheidswaarde berekenen',variants:['direct','omgekeerd'],tiers:['hele-eenheid','decimale-eenheid','niet-veelvoud','deel-eenheid','omgekeerde-grootheid']};
export function make(t,v,r,c){
 const price=r(0,1)===0;
 const count=price?[4,10,20][r(0,2)]:r(2,8)*2,unit=r(2,9),total=t===1?count*unit:t===2?count*unit+count/2:t>=3?count*unit+1:0;
 const wanted=t===1?count*2:t===2?3:t===3?count+1:t===4?'1/2':3;
 const inverse=(t===5)!==(v==='omgekeerd'),one=inverse?rational(count,total):rational(total,count),[wn,wd]=String(wanted).split('/').map(BigInt),end=rational(one.n*wn,one.d*(wd??1n));
 const context=price?`${count} ${c?'kilogram peren':'kilogram appels'} kosten samen ${total} euro.`:c?`In ${count} seconden legt een hardloper ${total} meter af.`:`Voor ${count} porties is ${total} gram meel nodig.`;
 const units=price?['kilogram','euro']:c?['seconde','meter']:['portie','gram'];
 const from=inverse?units[1]:units[0],to=inverse?units[0]:units[1];
 const hints=['Bereken eerst hoeveel bij één eenheid hoort.','Deel de bijbehorende hoeveelheid door het aantal eenheden. Let op de gevraagde richting.',`Vermenigvuldig daarna de waarde per ${from} met ${wanted}. Controleer beide waarden apart.`];
 return {prompt:`${context} De verhouding blijft gelijk. Geef eerst de waarde per ${from} (eenheid: ${to}). Geef daarna de waarde voor ${wanted} eenheden (${from}).`,presentation:'text',data:{},answer:{kind:'sequence',values:[text(one),text(end)],misconceptions:[{code:'eenheid-omgekeerd',values:[text(rational(one.d,one.n)),text(end)]},{code:'niet-doorgeschaald',values:[text(one),text(one)]}],explanation:`Per ${from}: ${text(one)} ${to}. Voor ${wanted}: ${text(end)} ${to}. Beide waarden zijn nodig.`},patterns:[],feedbackPatterns:{'eenheid-omgekeerd':'Controleer welke grootheid per één wordt gevraagd. Deel in de gevraagde richting.','niet-doorgeschaald':'Je hebt de eenheidswaarde. Vermenigvuldig die nog met het gevraagde aantal.'},instruction:'Vul twee exacte waarden in: eerst de eenheidswaarde; daarna de gevraagde waarde. Zet er een puntkomma tussen.',hint:hints[0],hints,features:{contentKey:`004:${inverse}:${count}:${total}:${wanted}`}};
}
