// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,T,M,D,sub,factor,parameters,finish} from './gemeenschappelijk.js';
export const structures=['stijging','daling'];
export const meta={id:'rk.v.015',label:'Procentuele verandering bepalen',variants:['rekenen','beoordelen'],tiers:['verschil en oude basis','daling met richting','decimale verhouding','meer dan verdubbeling of sterke daling','basis kiezen met afleider'],priorKnowledge:['deel als percentage van geheel']};
export function make(t,v,r,c,s=structures[r(0,1)]){
 const {old,p}=parameters(t,r,s),end=M(old,factor(p)),delta=sub(end,old);
 return finish({id:meta.id,t,v,s,r,c,prompt:`De oude waarde is ${T(old)} euro. De nieuwe waarde is ${T(end)} euro.${t===5?' Een andere bestelling kost 90 euro; die hoort niet bij deze verandering.':''}`,
 values:[old,p],labels:'referentiebasis in euro; procentuele verandering',mistakes:[['nieuwe-basis',[end,M(D(delta,end),R(100))]],['richting',[old,M(p,R(-1))]]],
 hints:['Vergelijk de nieuwe waarde met de oude. Is er een stijging of een daling?','Neem nieuw min oud. De oude waarde is de basis van 100%.',`Deel het verschil door ${T(old)} en vermenigvuldig met 100. Bewaar het minteken bij een daling.`],explanation:`Het verschil is ${T(end)} − ${T(old)} = ${T(delta)} euro. De oude basis is ${T(old)} euro. ${T(delta)} : ${T(old)} × 100 = ${T(p)}%.`,reason:'Neem nieuw min oud en deel door oud. Vermenigvuldig met 100; een daling is negatief.',wrongReasons:[['nieuwe-basis','Neem nieuw min oud en deel door nieuw. Vermenigvuldig met 100.'],['richting','Neem oud min nieuw en deel door oud. Zo krijgt een daling een positief veranderpercentage.']],key:`${T(old)}:${T(end)}`});
}
