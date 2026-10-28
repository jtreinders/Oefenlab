// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,T,M,D,factor,parameters,finish} from './gemeenschappelijk.js';
export const structures=['stijging','daling'];
export const meta={id:'rk.v.016',label:'Terugrekenen na procentuele verandering',variants:['rekenen','beoordelen'],tiers:['terug na halve prijs of groei','delen door niet-ankerfactor','decimale korting','sterke groei of korting','oorspronkelijke prijs kiezen met afleider'],priorKnowledge:['groeifactor bij procentuele verandering']};
export function make(t,v,r,c,s=structures[r(0,1)]){
 const {old,p}=parameters(t,r,s),f=factor(p),end=M(old,f),opposite=factor(M(p,R(-1)));
 return finish({id:meta.id,t,v,s,r,c,prompt:`Na een ${s==='daling'?'korting':'prijsstijging'} van ${T(s==='daling'?M(p,R(-1)):p)}% is de nieuwe prijs ${T(end)} euro.${t===5?' De prijs van een los accessoire is 18 euro en hoort niet bij dit artikel.':''}`,
 values:[f,old],labels:'groeifactor van oud naar nieuw; oorspronkelijke prijs in euro',mistakes:[['terug-optellen',[f,M(end,opposite)]],['verkeerde-factor',[opposite,D(end,opposite)]]],
 hints:['Het gegeven bedrag is de prijs na de verandering. Het is niet de oude 100%.','Bereken eerst de groeifactor van oud naar nieuw: 1 plus of min het percentage gedeeld door 100.',`Deel ${T(end)} door die factor. Controleer door je oorspronkelijke prijs weer met de factor te vermenigvuldigen.`],explanation:`Oud × ${T(f)} = ${T(end)}. Dus oud = ${T(end)} : ${T(f)} = ${T(old)} euro. Het veranderpercentage hoort bij oud, niet bij het gegeven eindbedrag.`,reason:'Bepaal de factor van oud naar nieuw. Deel de nieuwe prijs door deze factor om de oude 100% te vinden.',wrongReasons:[['terug-optellen','Bereken hetzelfde veranderpercentage van de nieuwe prijs en maak de verandering daarmee ongedaan.'],['verkeerde-factor','Verwissel plus en min in de groeifactor en deel de nieuwe prijs door die omgekeerde factor.']],key:`${T(end)}:${T(p)}`});
}
