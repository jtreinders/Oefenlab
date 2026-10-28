import {R,add,sub,mul,div,show,choiceTask} from './gemeenschappelijk.mjs';
export const structures=['lengte','massa','inhoud'];
export const meta={id:'rk.m.010',label:'Meetnauwkeurigheid beoordelen',variants:['interval','instrument'],tiers:['afronden op gehele eenheid','afronden op tienden','afronden op honderdsten','kleiner meetbereik toetsen','klein bereik en fijnere resolutie'],priorKnowledge:['afronden','intervalgrenzen vergelijken','eenheid bij instrument lezen']};
const units={lengte:'cm',massa:'g',inhoud:'ml'};
export function make(t,v,r,c,s){
 const unit=units[s],step=R(1,10**Math.min(t-1,2)),measurement=mul(R(r(12,80)),step),half=div(step,R(2)),lo=sub(measurement,half),hi=add(measurement,half);
 const hints=['Een meetgetal is niet automatisch exact. Kijk naar de afrondstap of het instrumentbereik.',`De afrondstap is ${show(step)} ${unit}. De halve stap is ${show(half)} ${unit}.`];
 if(v==='interval'){
  const correct=`${show(lo)} ≤ werkelijke maat < ${show(hi)} ${unit}`;
  return choiceTask(`Een maat is afgerond op ${show(step)} ${unit}. Het resultaat is ${show(measurement)} ${unit}. Bij een halve stap rond je naar boven af. Welk interval hoort bij de werkelijke maat?`,correct,[`${show(sub(measurement,step))} ≤ werkelijke maat < ${show(add(measurement,step))} ${unit}`,`${show(measurement)} ≤ werkelijke maat < ${show(add(measurement,step))} ${unit}`],r,[...hints,`Trek de halve stap af en tel die op. De ondergrens telt mee, de bovengrens niet: ${correct}.`],`Bij afronden naar de dichtstbijzijnde ${show(step)} ${unit} hoort ${correct}. Extra decimalen in het antwoord maken de oorspronkelijke meting niet preciezer.`,'precisie');
 }
 const max=t>=4?add(measurement,step):mul(measurement,R(2)),short=sub(measurement,step),coarse=mul(step,R(10));
 const correct=`Bereik 0–${show(max)} ${unit}; kleinste stap ${show(step)} ${unit}`;
 return choiceTask(`Je wilt een maat van ongeveer ${show(measurement)} ${unit} meten. Het instrument moet deze maat aankunnen en een kleinste stap van hoogstens ${show(step)} ${unit} hebben. Welk instrument voldoet?`,correct,[`Bereik 0–${show(short)} ${unit}; kleinste stap ${show(step)} ${unit}`,`Bereik 0–${show(max)} ${unit}; kleinste stap ${show(coarse)} ${unit}`],r,['Controleer twee voorwaarden: de maat moet binnen het bereik liggen en de stap moet klein genoeg zijn.',`Het bereik moet minstens ${show(measurement)} ${unit} zijn. De stap mag niet groter zijn dan ${show(step)} ${unit}.`,`Dit instrument voldoet aan beide voorwaarden: ${correct}.`],`${correct} is geschikt. Een fijnere schaal helpt niet als het bereik te klein is. Dit is instrumentkeuze op specificaties, geen bewijs van fysieke bediening.`,'precisie');
}
