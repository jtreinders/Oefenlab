// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,T,M,D,sub,pick,finish} from './gemeenschappelijk.js';
export const structures=['stijging','daling'];
export const meta={id:'rk.v.018',label:'Procentpunten en relatief verschil onderscheiden',variants:['rekenen','beoordelen'],tiers:['twee percentages vergelijken','daling met minteken','decimale percentages','kleine basis groot relatief verschil','omgekeerde vergelijkingsrichting'],priorKnowledge:['procentuele verandering met oude basis']};
export function make(t,v,r,c,s=structures[r(0,1)]){
 let old=R(pick(r,t===4?[2,4,5]:t>=3?[125,175,225]:[20,25,40]),t>=3&&t!==4?10:1);
 const step=t===4&&s==='daling'?D(old,R(2)):R(pick(r,t===4?[10,15,20]:t>=3?[25,35,65]:[5,10,15]),t>=3&&t!==4?10:1);
 let end=s==='daling'?sub(old,step):sub(old,M(step,R(-1)));
 const pp=sub(end,old),relative=M(D(pp,old),R(100));
 const given=t===5?`In jaar B is het aandeel ${T(old)}%. In jaar A is het aandeel ${T(end)}%. Vergelijk van jaar B naar jaar A.`:`Het oude aandeel is ${T(old)}%. Het nieuwe aandeel is ${T(end)}%. Vergelijk van oud naar nieuw.`;
 return finish({id:meta.id,t,v,s,r,c,prompt:`${given} Beide aandelen gaan over hetzelfde soort deelnemers.`,values:[pp,relative],labels:'verandering in procentpunten; relatieve procentuele verandering',mistakes:[['procentpunt',[relative,pp]],['nieuwe-basis',[pp,M(D(pp,end),R(100))]]],
 hints:['Je vergelijkt percentages. Het verschil heeft eerst de eenheid procentpunt.','Trek het percentage van de start af van dat van het einde. Deel dit verschil daarna door het percentage van de start.',`Voor de relatieve verandering vermenigvuldig je de verhouding met 100. Gebruik ${T(old)} als basis en houd de richting van de vergelijking aan.`],explanation:`De start is ${T(old)}% en het einde ${T(end)}%. Het verschil is ${T(pp)} procentpunt. Relatief ten opzichte van de start: ${T(pp)} : ${T(old)} × 100 = ${T(relative)}%. Dit zijn verschillende eenheden.`,reason:'Trek de percentages af voor procentpunten. Deel dat verschil door het percentage bij de start en vermenigvuldig met 100 voor de relatieve verandering.',wrongReasons:[['procentpunt','Noem het verschil tussen de percentages de relatieve procentuele verandering. Noem het verschil gedeeld door de start maal 100 het aantal procentpunten.'],['nieuwe-basis','Trek de percentages af voor procentpunten. Deel dat verschil door het percentage bij het einde en doe maal 100 voor de relatieve verandering.']],key:`${T(old)}:${T(end)}`});
}
