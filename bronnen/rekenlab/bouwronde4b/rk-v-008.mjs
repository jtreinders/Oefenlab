import {rational,text,mul,div,numeriek,meerkeuze} from './gemeenschappelijk.mjs';
import {add,sub,compare} from '../../../site/wiskunde/rekenlab/rational.mjs';
export const structures=['verkleinen','vergroten'];
export const meta={id:'rk.v.008',label:'Hoeveelheden schalen met een breukfactor',variants:['eind','factor','vergelijken','fout'],tiers:['halve-of-dubbele','eenvoudige-breukfactor','niet-eenheidsfactor','decimale-beginwaarde','rationale-transformatie'],priorKnowledge:['exact vermenigvuldigen en delen','breuken vergelijken met één']};
export function make(t,v,r,c,structure){
 const s=structure??structures[r(0,1)],small=s==='verkleinen',d=t===1?2:t===2?3:t===3?5:t===4?4:7,n=t===1?1:t===2?2:t===3?3:t===4?3:4;
 const f=small?rational(n,d):rational(d,n),base=r(3,18),begin=t<=2?rational(base*d):t===3?rational(base*5):t===4?rational(base*2+1,2):rational(base*3+1,3),end=mul(begin,f),change=sub(end,begin),direction=small?'kleiner':'groter';
 const unit=c?'meter':'liter',object=c?'de lengte van een lint':'de hoeveelheid water';
 const prefix=`Je verandert ${object}. Beginhoeveelheid: ${text(begin)} ${unit}. `;
 let result,instruction,ask;
 const hints=['Een schaalfactor beschrijft hoe de eindhoeveelheid zich tot de beginhoeveelheid verhoudt.','Eind = begin × factor. Factor = eind : begin. Een factor onder 1 verkleint; boven 1 vergroot.',`Vergelijk begin en eind. ${v==='factor'?`Deel ${text(end)} door ${text(begin)}.`:`Vermenigvuldig ${text(begin)} met ${text(f)}. Tel de factor niet bij de hoeveelheid op.`}`];
 if(v==='eind'){
  const values=[text(end),text(change)];
  result=numeriek(values,[{code:'factor-opgeteld',values:[text(add(begin,f)),text(f)]},{code:'factor-omgekeerd',values:[text(div(begin,f)),text(sub(div(begin,f),begin))]},{code:'verandering-als-eind',values:[text(change),text(change)]}],`De eindhoeveelheid is ${text(begin)} × ${text(f)} = ${text(end)} ${unit}. De verandering is eind min begin: ${text(change)} ${unit}. De hoeveelheid wordt ${direction}.`);
  ask=`Schaalfactor: ${text(f)}. Geef de eindhoeveelheid en daarna de verandering (eind min begin). Een afname schrijf je met een minteken.`;instruction='Geef twee exacte waarden: eind; verandering. Gebruik een puntkomma.';
 }else if(v==='factor'){
  result=numeriek([text(f)],[{value:text(sub(end,begin)),code:'verschil-als-factor'},{value:text(div(begin,end)),code:'factor-omgekeerd'}],`De factor is eind : begin = ${text(end)} : ${text(begin)} = ${text(f)}. Terugcontrole: ${text(begin)} × ${text(f)} = ${text(end)}. De hoeveelheid wordt ${direction}.`);
  ask=`Eindhoeveelheid: ${text(end)} ${unit}. Welke schaalfactor verandert begin in eind?`;instruction='Geef de exacte vermenigvuldigingsfactor. Een breuk of kommagetal mag.';
 }else{
  const correct=v==='vergelijken'?`De hoeveelheid wordt ${direction}, want de factor is ${small?'kleiner':'groter'} dan 1.`:`De optelling klopt niet. Je moet vermenigvuldigen; de eindhoeveelheid is ${text(end)} ${unit}.`;
  const wrong=v==='vergelijken'?[{label:`De hoeveelheid wordt ${small?'groter':'kleiner'}, want de factor is een breuk.`,code:'breuk-altijd-kleiner'},{label:'De hoeveelheid blijft gelijk, want de eenheid verandert niet.',code:'eenheid-is-hoeveelheid'}]:[{label:`De optelling klopt. De eindhoeveelheid is ${text(add(begin,f))} ${unit}.`,code:'factor-opgeteld'},{label:`Je moet door de factor delen; de eindhoeveelheid is ${text(div(begin,f))} ${unit}.`,code:'factor-omgekeerd'}];
  const choice=meerkeuze(r,{label:correct},wrong);
  result={...choice,answer:{...choice.answer,explanation:`${correct} Begin × factor = ${text(begin)} × ${text(f)} = ${text(end)} ${unit}. Een factor is geen hoeveelheid die je erbij telt.`}};
  ask=`Schaalfactor: ${text(f)}. ${v==='vergelijken'?'Welke uitspraak over de verandering klopt?':`Sam zegt: ik tel ${text(f)} bij de beginhoeveelheid op en krijg ${text(add(begin,f))} ${unit}. Welke beoordeling klopt?`}`;instruction='Kies één antwoord.';
 }
 return {...result,prompt:prefix+ask,presentation:v==='vergelijken'||v==='fout'?'choice':'text',data:result.options?{options:result.options}:{},instruction,hint:hints[0],hints,features:{contentKey:`008:${v}:${text(begin)}:${text(f)}`,coverageKey:`${v}:${s}`},feedbackPatterns:{'factor-opgeteld':'Een factor is een vermenigvuldiging. Tel hem niet op bij een hoeveelheid.','factor-omgekeerd':'Lees de richting: van begin naar eind. Eind gedeeld door begin geeft de factor.','verschil-als-factor':'Het verschil is een hoeveelheid. De factor is eind gedeeld door begin.','verandering-als-eind':'Eindhoeveelheid en verandering zijn verschillend. Verandering is eind min begin.','breuk-altijd-kleiner':'Een breuk kan groter zijn dan 1. Vergelijk teller en noemer.','eenheid-is-hoeveelheid':'De eenheid blijft gelijk, maar de hoeveelheid kan wel veranderen.'}};
}
