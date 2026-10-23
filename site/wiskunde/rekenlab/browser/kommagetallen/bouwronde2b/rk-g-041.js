// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational as R,scaled as S,mul,div,decimal as D,text,rounded,pick} from './exact.js';
export const meta={id:'rk.g.041',label:'Decimale getallen delen',variants:['exact','round','context'],tiers:[
 'Tienden verdelen over een geheel aantal groepen; afronden op één decimaal.',
 'Een geheel getal delen door tienden, ook door een half; afronden op één decimaal.',
 'Twee kommagetallen delen door beide evenveel te schalen; twee decimalen.',
 'Honderdsten delen; een niet-geheel quotiënt en twee decimalen.',
 'Ongelijke schalen en duizendsten; afronden op drie decimalen zonder tussenafronding.'
]};
export function make(t,v,r){
 let b=t===1?R(r(2,9)):t===2?S(pick(r,[2,5]),1):S(r(2,99),t===5?3:2);
 let q=t===2?R(BigInt(r(2,20))*b.d):S(r(2,99),t===3?0:t===5?3:1),a=mul(q,b),places=t<=2?1:t<=4?2:3;
 if(v==='round'){a=S(r(1,50),t>=3?t===5?3:t===4?2:1:0);b=S(pick(r,[3,6,7,9,11]),t===2?1:t>=3?2:0);q=div(a,b);}
 const target=v==='round'?rounded(q,places):q,A=D(a),B=D(b);
 const instruction=v==='round'?`Rond af op ${places===1?'één decimaal':places===2?'twee decimalen':'drie decimalen'}. Rond niet tussentijds af.`:'Geef de exacte uitkomst. Rond niet af.';
 const prompt=(v==='context'?`Je verdeelt ${A} liter sap in porties van ${B} liter. Hoeveel porties kun je daarmee vullen? Een deel van een portie mag ook. `:`Bereken ${A} : ${B}. `)+instruction;
 const hints=[
 'Delen vraagt hoeveel keer de deler in de hoeveelheid past. Door een getal kleiner dan 1 delen kan meer opleveren.',
 'Maak de deler geheel door beide getallen met dezelfde macht van 10 te vermenigvuldigen. Het quotiënt blijft gelijk.',
 v==='round'?`Reken door tot één cijfer na de gevraagde ${places} decimalen. Rond één keer af; bij 5 of meer naar boven.`:'Controleer met vermenigvuldigen: je uitkomst maal de deler moet de oorspronkelijke hoeveelheid geven.'
 ];
 const patterns=[{x:mul(target,R(10)),code:'decimal-shift'},{x:div(target,R(10)),code:'one-sided-shift'},{x:mul(a,b),code:'divide-as-multiply'}];
 if(v==='round')patterns.push({x:R(q.n*10n**BigInt(places)/q.d,10n**BigInt(places)),code:'truncate'});
 return {prompt,target,patterns,hints,structure:`${v}:${t}`,family:[text(a),text(b),v==='round'?places:'exact'],prerequisites:['rk.g.036','rk.g.014'],explanation:v==='round'?`${A} : ${B} is als benadering ${D(target,places)} op ${places} decimalen. Rond rechtstreeks af met het volgende cijfer.`:`${A} : ${B} = ${D(target)}. Controle: ${D(target)} × ${B} = ${A}.`};
}
