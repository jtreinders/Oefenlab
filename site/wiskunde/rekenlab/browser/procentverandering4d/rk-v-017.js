// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,T,M,sub,add,factor,pick,finish} from './gemeenschappelijk.js';
export const structures=['twee-kortingen','herhaalde-groei','groei-daling'];
export const meta={id:'rk.v.017',label:'Opeenvolgende procentuele veranderingen',variants:['rekenen','beoordelen'],tiers:['twee eenvoudige stappen','verschillende percentages','gelijke stijging en daling','drie opeenvolgende stappen','decimale stappen met gecombineerde verandering'],priorKnowledge:['factor voor één procentuele verandering']};
export function make(t,v,r,c,s=structures[r(0,2)]){
 const a=pick(r,t===5?[6.25,12.5,17.5]:[10,20,25]),b=t===1||t===3?a:pick(r,[15,30,40]);
 const nums=s==='twee-kortingen'?[-a,-b]:s==='herhaalde-groei'?[a,a]:[a,-b];
 if(t>=4)nums.push(s==='herhaalde-groei'?a:-10);
 const ps=nums.map(x=>R(Math.round(x*100),100)),old=R(r(2,20)*(t===5?5120:800)),f=ps.reduce((x,p)=>M(x,factor(p)),R(1)),end=M(old,f),combined=M(sub(f,R(1)),R(100)),sum=ps.reduce(add,R(0));
 return finish({id:meta.id,t,v,s,r,c,prompt:`De beginprijs is ${T(old)} euro. Achtereenvolgende veranderingen: ${ps.map(T).join('%; ')}%. Een plusgetal betekent stijging en een mingetal daling. Elke stap geldt voor de prijs na de vorige stap.`,
 values:[end,combined],labels:'eindprijs in euro; totale procentuele verandering ten opzichte van de beginprijs',mistakes:[['percentages-optellen',[M(old,factor(sum)),sum]],['verkeerde-factor',[M(old,factor(ps[0])),ps[0]]]],
 hints:['Na de eerste stap verandert de basis voor de volgende stap.','Maak van elke stap een groeifactor. Vermenigvuldig alle factoren.',`Vermenigvuldig ${T(old)} met de gecombineerde factor. Trek van die factor 1 af en doe maal 100 voor de totale verandering.`],explanation:`De factoren zijn ${ps.map(p=>T(factor(p))).join(' × ')}. Samen is dat ${T(f)}. Eindprijs: ${T(old)} × ${T(f)} = ${T(end)} euro. Totale verandering: (${T(f)} − 1) × 100 = ${T(combined)}%.`,reason:'Vermenigvuldig de groeifactoren. Gebruik hun product voor de eindprijs en trek 1 van dat product af. Vermenigvuldig dat verschil met 100 voor de totale procentuele verandering.',wrongReasons:[['percentages-optellen','Tel de veranderpercentages op en pas die som één keer toe op de beginprijs.'],['verkeerde-factor','Gebruik alleen de eerste groeifactor; volgende percentages horen nog steeds bij dezelfde beginprijs en tellen niet mee.']],key:`${T(old)}:${ps.map(T).join(':')}`});
}
