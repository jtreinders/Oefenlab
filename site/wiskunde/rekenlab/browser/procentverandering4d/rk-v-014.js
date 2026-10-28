// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,T,M,D,sub,add,factor,parameters,finish} from './gemeenschappelijk.js';
export const structures=['stijging','daling'];
export const meta={id:'rk.v.014',label:'Procentuele toename en afname toepassen',variants:['rekenen','beoordelen'],tiers:['anker en eindwaarde','niet-standaard verandering','decimale verandering','resterend percentage duiden','nettoprijs met afleider'],priorKnowledge:['percentage van een bekende hoeveelheid']};
export function make(t,v,r,c,s=structures[r(0,1)]){
 const {old,p}=parameters(t,r,s),f=factor(p),end=M(old,f),delta=sub(end,old);
 const given=t===4?`Na de verandering resteert ${T(M(f,R(100)))}% van de oude waarde.`:`De waarde ${s==='daling'?'daalt':'stijgt'} met ${T(s==='daling'?M(p,R(-1)):p)}%.`;
 return finish({id:meta.id,t,v,s,r,c,prompt:`De oude prijs is ${T(old)} euro. ${given}${t===5?' De bezorgkosten van 7 euro staan hier los van. Gevraagd is de prijs zonder bezorging.':''}`,
 values:[f,end],labels:'groeifactor; nieuwe prijs in euro',mistakes:[['procent-als-factor',[add(R(100),p),M(old,add(R(100),p))]],['deel-als-eind',[D(p,R(100)),delta]],['verkeerde-factor',[factor(M(p,R(-1))),M(old,factor(M(p,R(-1))))]]],
 hints:['Welk bedrag is vóór de verandering 100%?','Bepaal welk percentage na de verandering overblijft. Deel dit door 100 voor de groeifactor.',`Vermenigvuldig ${T(old)} met de groeifactor. Geef de factor en het hele nieuwe bedrag.`],
 explanation:`De oude prijs is 100%. De nieuwe prijs is ${T(M(f,R(100)))}% daarvan. De factor is ${T(f)}. ${T(old)} × ${T(f)} = ${T(end)} euro. Het veranderde deel is ${T(delta)} euro.`,reason:'Neem de oude prijs als 100%. Vermenigvuldig die met het percentage na de verandering gedeeld door 100.',wrongReasons:[['deel-als-eind','Bereken alleen het veranderpercentage van de oude prijs. Dat is meteen de nieuwe prijs.'],['verkeerde-factor','Trek bij een stijging het veranderpercentage van 100% af; tel het bij een daling erbij op.']],key:`${T(old)}:${T(p)}`});
}
