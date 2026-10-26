// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text,mul,div,numeriek} from './gemeenschappelijk.js';
import {sub} from '../rational.js';
export const meta={id:'rk.v.007',label:'Het geheel uit een breukdeel bepalen',variants:['geheel','aanvullen'],tiers:['eenheidsbreuk','niet-eenheidsbreuk','terug-via-een-deel','gebroken-bekend-deel','rationaal-geheel'],priorKnowledge:['betekenis van teller en noemer','exact delen en vermenigvuldigen']};
export const structures=['aantal','geld','maat'];
export function make(t,v,r,c,structure){
 const s=structure??(t>=4?structures[r(1,2)]:structures[r(0,2)]),d=[r(2,5),r(3,6),r(5,9),r(5,9),r(5,9)][t-1],proposed=t===1?1:t===2?2:r(2,d-1),n=t>1&&d%proposed===0?d-1:proposed,f=rational(n,d);
 // Gegeven deel wordt eerst gekozen; het onbekende geheel staat nergens publiek.
 const base=r(3,19),part=s==='aantal'?rational(base*n):t===4?(s==='geld'?rational(base*n,10):rational(base*2+1,2)):t===5?(s==='geld'?rational(base*n,100):rational(base*3+1,3)):rational(base*n),whole=div(part,f),remaining=sub(whole,part);
 const unit=s==='aantal'?(c?'fiches':'knikkers'):s==='geld'?'euro':c?'meter':'liter';
 const subject=s==='aantal'?`een verzameling ${unit}`:s==='geld'?(c?'een spaarbedrag':'een budget'):(c?'een lint':'een voorraad water');
 const values=v==='geheel'?[text(whole)]:[text(whole),text(remaining)];
 const wrong=[{code:'deel-als-geheel',values:v==='geheel'?[text(part)]:[text(part),'0']},{code:'vooruit-in-plaats-van-terug',values:v==='geheel'?[text(mul(part,f))]:[text(mul(part,f)),text(sub(part,mul(part,f)))]},{code:'teller-overgeslagen',values:v==='geheel'?[text(mul(part,rational(f.d)))]:[text(mul(part,rational(f.d))),text(sub(mul(part,rational(f.d)),part))]}].map(m=>v==='geheel'?{code:m.code,value:m.values[0]}:m);
 const hints=['Het gegeven getal is een deel. Het oorspronkelijke geheel is nog onbekend.',`De breuk ${text(f)} beschrijft ${f.n} van ${f.d} gelijke delen. Deel de gegeven hoeveelheid eerst door ${f.n}.`,`Vermenigvuldig die uitkomst met ${f.d} voor het geheel.${v==='aanvullen'?' Trek daarna het bekende deel van het geheel af.':''}`];
 const one=div(part,rational(f.n));
 return {...numeriek(values,wrong,`Eén van de ${f.d} gelijke delen is ${text(part)} : ${f.n} = ${text(one)} ${unit}. Het geheel is ${text(one)} × ${f.d} = ${text(whole)} ${unit}. Controle: ${text(f)} × ${text(whole)} = ${text(part)}. ${v==='aanvullen'?`Nog nodig: ${text(whole)} − ${text(part)} = ${text(remaining)} ${unit}.`:''}`),prompt:`Van ${subject} is ${text(f)} deel bekend. Dat deel is ${text(part)} ${unit}. ${v==='geheel'?`Hoe groot is het oorspronkelijke geheel in ${unit}?`:`Geef eerst het oorspronkelijke geheel in ${unit}. Hoeveel ${unit} moet je daarna nog toevoegen aan het bekende deel om dat geheel te krijgen?`}`,presentation:'text',data:{},instruction:v==='geheel'?'Geef één exacte waarde. Een breuk of kommagetal mag.':'Geef twee exacte waarden: geheel; nog toe te voegen. Gebruik een puntkomma.',hint:hints[0],hints,features:{contentKey:`007:${v}:${text(f)}:${text(part)}:${s}`,coverageKey:`${v}:${s}`},feedbackPatterns:{'deel-als-geheel':'Je gebruikt het bekende deel als geheel. Zoek hoeveel alle gelijke delen samen zijn.','vooruit-in-plaats-van-terug':'Je berekent opnieuw een deel. Reken terug: deel door de teller en vermenigvuldig met de noemer.','teller-overgeslagen':'Het bekende deel bestaat uit meer dan één gelijk deel. Deel eerst door de teller.'}};
}
