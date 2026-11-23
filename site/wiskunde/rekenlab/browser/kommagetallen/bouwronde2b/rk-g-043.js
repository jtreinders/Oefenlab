// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational as R,mul,div,decimal as D,text,rounded,pick} from './exact.js';
export const meta={id:'rk.g.043',label:'Breuk en decimaal verbinden',variants:['to-decimal','to-fraction','equivalent','approximate'],tiers:[
 'Halven, vijfden en tienden verbinden; periodieke derden benaderen op één decimaal.',
 'Kwarten en twintigsten; een breuk na omzetting vereenvoudigen; twee decimalen.',
 'Achtsten en veertigsten; drie decimale plaatsen; twee decimalen bij benadering.',
 'Zestienden en vijfentwintigsten; ongelijke schrijfwijzen; drie decimalen bij benadering.',
 'Honderdvijfentwintigsten en gemengde aantallen; vier decimalen bij benadering.'
]};
export function make(t,v,r,{decimalNotation=false}={}){
 let d=pick(r,[[2,5,10],[4,20],[8,40],[16,25],[125,80]][t-1]);
 let n=r(1,d-1)+(t===5?r(0,2)*d:0),a=R(n,d),places=[decimalNotation?2:1,2,2,3,4][t-1];
 if(v==='approximate'){d=pick(r,t<=2?[3,6]:[3,6,7,9,11]);n=d*r(0,t)+r(1,2);a=R(n,d);}
 let target=v==='approximate'?rounded(a,places):a;
 let prompt=`Zet ${n}/${d} exact om naar een kommagetal. Rond niet af.`;
 let fraction=false;
 if(v==='to-fraction'){fraction=true;prompt=`Schrijf ${D(a)} als een zo eenvoudig mogelijke breuk. Gebruik teller/noemer.`;}
 if(v==='equivalent'){fraction=true;const factor=r(2,5);prompt=`Vul de teller in zodat de waarden exact gelijk zijn: …/${a.d*BigInt(factor)} = ${D(a)}.`;target=R(a.n*BigInt(factor));fraction=false;}
 if(v==='approximate')prompt=`Benader ${n}/${d} als kommagetal. Rond af op ${places===1?'één decimaal':places+' decimalen'}. Rond niet tussentijds af.`;
 const hints=v==='to-fraction'?[
 'Lees hoeveel cijfers er na de komma staan. Eén cijfer betekent tienden, twee betekent honderdsten.',
 'Schrijf de cijfers als teller boven 10, 100, 1000 of de passende macht van 10.',
 'Deel teller en noemer door dezelfde gemeenschappelijke deler tot de breuk niet verder kan worden vereenvoudigd.'
 ]:v==='equivalent'?[
 'Een gelijkwaardige breuk heeft precies dezelfde waarde als het kommagetal.',
 'Zet het kommagetal eerst om naar een breuk en vereenvoudig die.',
 'Vergelijk de noemers. Vermenigvuldig de teller met dezelfde factor als de noemer.'
 ]:[
 'Een breuk betekent: teller gedeeld door noemer.',
 'Deel de teller door de noemer. Voeg zo nodig nullen achter de komma toe om verder te delen.',
 v==='approximate'?`Bereken één cijfer extra en rond rechtstreeks af op ${places} decimalen. Het antwoord is een benadering.`:'Zoek eventueel een gelijkwaardige breuk met noemer 10, 100 of 1000. Houd de waarde exact.'
 ];
 const patterns=[{x:mul(target,R(10)),code:'decimal-shift'},{x:div(target,R(10)),code:'decimal-shift'}];
 if(v==='to-decimal'||v==='approximate')patterns.push({x:R(d,n),code:'fraction-inverted'});
 return {prompt,target,fraction,patterns,hints,structure:`${v}:${t}`,family:[text(a),v==='approximate'?places:'exact'],prerequisites:v==='to-fraction'?['rk.g.024','rk.g.036']:v==='equivalent'?['rk.g.024','rk.g.036']:['rk.g.024','rk.g.014'],explanation:v==='approximate'?`${n}/${d} is bij benadering ${D(target,places)} op ${places} decimalen. Dit is geen exacte gelijkheid.`:v==='equivalent'?`De ontbrekende teller is ${text(target)}. Vermenigvuldig teller en noemer met dezelfde factor.`:`${n}/${d} = ${D(a)} = ${text(a)}. Teller en noemer door hetzelfde getal delen behoudt de waarde.`};
}
