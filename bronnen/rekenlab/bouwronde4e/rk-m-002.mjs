import {R,mul,show,pick,choiceTask} from './gemeenschappelijk.mjs';
export const structures=['lengte','massa','inhoud'];
export const meta={id:'rk.m.002',label:'Met referentiematen schatten',variants:['referentie','bandbreedte'],tiers:['klein heel aantal referenties','groter heel aantal','halve referenties','tienden van referenties','honderdsten en brede onzekerheidsmarge'],priorKnowledge:['vermenigvuldigen','betekenis van ongeveer en interval']};
const refs={lengte:['een paneel','m',2],massa:['een zak','kg',5],inhoud:['een kan','l',1]};
export function make(t,v,r,c,s){
 const [object,unit,base]=refs[s],scale=R(r(2,9)*(t>=3?2:1)+1,t<3?1:t===3?2:t===4?10:100),estimate=mul(R(base),scale);
 const factor=show(scale),e=show(estimate),small=show(mul(estimate,R(1,10))),large=show(mul(estimate,R(10)));
 const prompt=`Als referentie geldt: ${object} is ongeveer ${base} ${unit}. De te schatten maat is ongeveer ${factor} keer die referentiemaat. ${v==='referentie'?`Welke schatting in ${unit} past het best?`:`Welke bandbreedte in ${unit} past het best? Neem voor deze taak een marge van 10% onder en boven je schatting.`}`;
 const lo=show(mul(estimate,R(9,10))),hi=show(mul(estimate,R(11,10)));
 const correct=v==='referentie'?`${e} ${unit}`:`${lo} tot ${hi} ${unit}`;
 const wrong=v==='referentie'?[`${small} ${unit}`,`${large} ${unit}`]:[`${show(mul(estimate,R(9,100)))} tot ${show(mul(estimate,R(11,100)))} ${unit}`,`${show(mul(estimate,R(9)))} tot ${show(mul(estimate,R(11)))} ${unit}`];
 return choiceTask(prompt,correct,wrong,r,['Gebruik de gegeven referentie; je hoeft het object niet echt te meten.',`Vermenigvuldig ${base} ${unit} met ongeveer ${factor}.`,v==='referentie'?`De schatting is ongeveer ${e} ${unit}.`:`De schatting is ${e} ${unit}; 90% tot 110% daarvan geeft ${lo} tot ${hi} ${unit}.`],`Referentiemaat × aantal referenties: ${base} × ${factor} ≈ ${e} ${unit}. ${v==='bandbreedte'?`De afgesproken marge geeft ${lo} tot ${hi} ${unit}.`:''} Dit beoordeelt een schatting in een gegeven model, geen echte meting.`, 'schatting');
}
