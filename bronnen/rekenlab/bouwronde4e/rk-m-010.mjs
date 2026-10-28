import {R,add,sub,mul,div,show,choiceTask} from './gemeenschappelijk.mjs';
export const structures=['lengte','massa','inhoud'];
export const meta={id:'rk.m.010',label:'Meetprecisie en onzekerheid beoordelen',variants:['interval','instrument'],tiers:['afronden op gehele eenheid','afronden op tienden','afronden op honderdsten','afronding combineren met foutgrens; resolutie afleiden','verschil van twee onzekere metingen; instrument voor beide kiezen'],priorKnowledge:['afronden','intervalgrenzen vergelijken','eenheid bij instrument lezen']};
const units={lengte:'cm',massa:'g',inhoud:'ml'};
export function make(t,v,r,c,s){
 if(t>=4)return higher(t,v,r,s);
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

function higher(t,v,r,s){
 const unit=units[s],step=R(r(1,4),10),a=mul(R(r(120,400)),step),error=R(r(1,3),10);
 if(t===4&&v==='interval'){
  const radius=add(div(step,R(2)),error),lo=sub(a,radius),hi=add(a,radius);
  const label=(l,h)=>`${show(l)} ≤ werkelijke maat < ${show(h)} ${unit}`;
  return choiceTask(`In dit rekenmodel is de aflezing ${show(a)} ${unit}, afgerond op ${show(step)} ${unit}. Bij een halve stap rond je naar boven af. Daarnaast is de instrumentfout hoogstens ${show(error)} ${unit} in beide richtingen. Welk kleinste interval bevat alle mogelijke werkelijke maten volgens dit model?`,label(lo,hi),[label(sub(a,error),add(a,error)),label(sub(a,add(radius,step)),add(a,add(radius,step)))],r,['Bepaal eerst de halve afrondstap. De instrumentfout komt daar in beide richtingen bij.',`Halve stap ${show(div(step,R(2)))} plus foutgrens ${show(error)} is ${show(radius)} ${unit}.`,`Trek ${show(radius)} af van ${show(a)} en tel deze erbij op: ${label(lo,hi)}.`],`Het model combineert afronding en een begrensde instrumentfout: ${label(lo,hi)}. Dit is geen claim over alle fouten van een echt instrument.`,'precisie');
 }
 if(t===5&&v==='interval'){
  const ea=step,eb=error,total=add(ea,eb),difference=mul(total,R(r(1,3),2)),b=add(a,difference),lo=sub(difference,total),hi=add(difference,total);
  const certain=lo.n>0n?'B is zeker groter':'B is niet zeker groter';
  const label=(l,h,claim=certain)=>`${show(l)} ≤ verschil ≤ ${show(h)} ${unit}; ${claim}`;
  return choiceTask(`Twee metingen gebruiken hetzelfde model: alle waarden van aflezing min foutgrens tot aflezing plus foutgrens zijn mogelijk, inclusief de grenzen. Meting A: ${show(a)} ± ${show(ea)} ${unit}. Meting B: ${show(b)} ± ${show(eb)} ${unit}. Bepaal het kleinste en grootste mogelijke verschil B − A. Kun je zeker zeggen dat B groter is? Kies de combinatie.`,label(lo,hi),[label(difference,difference),label(lo,hi,certain==='B is zeker groter'?'B is niet zeker groter':'B is zeker groter')],r,['Voor het kleinste verschil neem je de kleinste B min de grootste A. Voor het grootste verschil doe je het omgekeerde.',`Het verschil van de aflezingen is ${show(difference)}. De foutgrenzen tellen op tot ${show(total)} ${unit}.`,`Dus ${label(lo,hi)}. Alleen een strikt positieve ondergrens bewijst dat B groter is.`],`${label(lo,hi)}. Twee onzekere metingen aftrekken heft hun onzekerheid niet op; in dit model tel je de foutgrenzen op.`,'precisie');
 }
 // T4: één afrondfout is halve stap. T5: twee aflezingen met hetzelfde
 // instrument geven voor hun verschil samen maximaal één hele stap fout.
 const tolerance=step,required=t===4?mul(tolerance,R(2)):tolerance,b=add(a,R(r(10,60),10)),measurement=t===4?a:b;
 const max=add(measurement,R(1)),short=sub(measurement,R(1,10)),coarse=mul(required,R(2));
 const label=(range,resolution)=>`Bereik 0–${show(range)} ${unit}; kleinste stap ${show(resolution)} ${unit}`;
 const prompt=t===4?`Je meet ongeveer ${show(a)} ${unit}. Je rondt af naar de dichtstbijzijnde schaalstap. De afrondfout mag hoogstens ${show(tolerance)} ${unit} zijn. Andere fouten laat je in dit model buiten beschouwing. Welk instrument voldoet aan bereik en afrondfout?`:`Je meet eerst ongeveer ${show(a)} ${unit} en daarna ongeveer ${show(b)} ${unit} met hetzelfde instrument. Beide aflezingen zijn afgerond naar de dichtstbijzijnde schaalstap. De fout in het verschil mag door deze twee afrondingen samen hoogstens ${show(tolerance)} ${unit} zijn. Andere fouten laat je in dit model buiten beschouwing. Welk instrument voldoet voor beide metingen?`;
 return choiceTask(prompt,label(max,required),[label(short,required),label(max,coarse)],r,[t===4?'De grootste afrondfout is een halve schaalstap. Leid eerst de maximale stap af.':'Elke aflezing heeft maximaal een halve stap afrondfout. Voor het verschil tel je die twee foutgrenzen op.',`De stap mag hoogstens ${show(required)} ${unit} zijn. Het bereik moet minstens ${show(measurement)} ${unit} aankunnen.`,`Controleer beide voorwaarden: ${label(max,required)}.`],`${label(max,required)} voldoet. ${t===4?'Een halve stap':'Twee halve stappen samen'} is maximaal ${show(tolerance)} ${unit}. Een fijn instrument met te klein bereik valt af.`,'precisie');
}
