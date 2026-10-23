// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational as R,scaled as S,mul,div,add,decimal as D,text,rounded} from './exact.js';
export const meta={id:'rk.g.040',label:'Decimale getallen vermenigvuldigen',variants:['product','missing','estimate','context'],tiers:[
 'Geheel getal maal tienden; gelijke groepjes en een halve hoeveelheid.',
 'Twee tienden, waaronder een factor kleiner dan 1.',
 'Honderdsten maal tienden; duizendsten in het product.',
 'Ongelijke aantallen decimalen en een factor groter dan 1.',
 'Twee honderdstengetallen; inverse bewerking en ordecontrole.'
]};
export function make(t,v,r){
 const a=t===1?R(r(2,9)):S(r(t===2?2:1,t===2?9:199),t===3||t===5?2:1);
 const b=S(r(2,t===1?9:t===2?8:89),t>=4?2:1);
 const result=mul(a,b),A=D(a),B=D(b),P=D(result);
 let target=result,prompt=`Bereken ${A} × ${B}. Geef de exacte uitkomst.`,hints=[
 'Bedenk eerst of de uitkomst groter of kleiner wordt. Een factor tussen 0 en 1 maakt een positieve hoeveelheid kleiner.',
 'Reken eerst met gehele getallen. Houd bij hoeveel tienden of honderdsten je vermenigvuldigt.',
 'Controleer de plaats van de komma met je schatting. Vul daarna je uitkomst terug in de keersom.'
 ];
 if(v==='missing'){target=b;prompt=`Vul de ontbrekende factor in: ${A} × … = ${P}.`;hints=['Welke factor ontbreekt? Vermenigvuldigen en delen maken elkaar ongedaan.',`Deel het gegeven product door de bekende factor ${A}.`,'Vul je gevonden factor in de keersom in en controleer of het product klopt.'];}
 if(v==='estimate'){target=rounded(result,0);prompt=`Schat ${A} × ${B}. Rond het product af op een heel getal. Rond de factoren niet tussentijds af.`;hints=['Bepaal eerst de orde van grootte. Bij een factor kleiner dan 1 wordt de hoeveelheid kleiner.','Bereken het product nauwkeurig genoeg om de twee omliggende hele getallen te vinden.','Vergelijk met de halve grens. Bij precies een half rond je naar boven.'];}
 if(v==='context')prompt=t===1?`Een lintstuk is ${B} meter lang. Je gebruikt ${A} stukken. Hoeveel meter lint gebruik je?`:t===2?`Je koopt ${A} kilogram appels voor ${B} euro per kilogram. Hoeveel euro kost dat precies? Rond niet af.`:`Je gebruikt ${A} liter verf per vierkante meter. Je verft ${B} vierkante meter. Hoeveel liter verf gebruik je precies? Rond niet af.`;
 const patterns=[{x:mul(target,R(10)),code:'decimal-shift'},{x:div(target,R(100)),code:'decimal-shift'}];
 if(v==='estimate'){const floor=result.n/result.d;patterns.push({x:R(target.n===floor?floor+1n:floor),code:'rounding-neighbour'});}
 if(v!=='estimate'&&v!=='missing')patterns.push({x:add(a,b),code:'multiply-add'});
 if(v==='missing')patterns.push({x:mul(a,result),code:'wrong-inverse'});
 return {prompt,target,patterns,hints,structure:`${v}:${t===1?'whole-tenths':t===2?'tenths-tenths':t===3?'tenths-hundredths':t===4?'mixed-scale':'hundredths-hundredths'}`,family:[text(a),text(b)].sort(),prerequisites:v==='missing'?['rk.g.036','rk.g.014']:['rk.g.036','rk.g.012'],explanation:v==='missing'?`${P} : ${A} = ${D(target)}. Controle: ${A} × ${D(target)} = ${P}.`:`${A} × ${B} = ${P}.${v==='estimate'?` Afgerond op een heel getal: ${D(target)}.`:''} Een factor tussen 0 en 1 neemt een deel van de andere factor.`};
}
