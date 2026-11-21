// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text,mul,div,numeriek,meerkeuze} from './gemeenschappelijk.js';
import {shuffle} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';
import {add,sub,compare} from '../rational.js';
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

// De beoordeelde 4O-route bouwt voort op begin × factor, eind : begin en
// de foutmodellen uit het bronprototype. De 4B-demonstratie blijft reproduceerbaar.
export const scaleSkill={
 id:meta.id,module:'V',label:meta.label,prerequisites:[],
 variants:['toepassen','bepalen'],
 tiers:[
  'Halveren, gelijk houden en verdubbelen',
  'Breukfactor en verschil bij gehele hoeveelheden',
  'Niet-eenheidsbreuken, voordoen en terugschalen',
  'Schalen vanaf een decimale hoeveelheid',
  'Rationale hoeveelheden en beide schaalrichtingen'
 ]
};

export function makeScaleTask(tier,variant,random){
 const [n,d]=[[1,2],[2,3],[3,5],[3,4],[4,7]][tier-1];
 const backward=variant==='bepalen'&&(tier===3||tier===5);
 // De deelfout en de terugrichting moeten te onderscheiden zijn van de heenrichting.
 const allowEqual=variant==='toepassen'?tier<4:!backward;
 const direction=random(0,allowEqual?2:1);
 const factor=direction===0?rational(n,d):direction===1?rational(d,n):rational(1);
 const base=random(3,18);
 const begin=tier<=3?rational(base*(direction===1?n:d)):tier===4?rational(2*base+1,2):rational(3*base+1,3);
 const end=mul(begin,factor),difference=sub(end,begin);
 const inverse=div(rational(1),factor);
 const unit=random(0,1)?'meter':'liter';
 const b=tier===4?`${base},5`:text(begin),e=text(end),f=text(factor),delta=text(difference);
 const context=`Beginhoeveelheid ${b} ${unit}.`;
 const signals=tier===3&&variant==='bepalen'?[]:[variant];
 if(variant==='toepassen'){
  const fields=[{id:'end',label:`Eindhoeveelheid in ${unit}`,value:e,
   feedback:'Vermenigvuldig de beginhoeveelheid met de factor. De factor zegt hoeveel keer je het begin neemt.'}];
  fields.push({id:'direction',label:'Wat gebeurt er met de hoeveelheid?',value:['kleiner','groter','gelijk'][direction],
   options:[{value:'kleiner',label:'De hoeveelheid wordt kleiner'},{value:'gelijk',label:'De hoeveelheid blijft gelijk'},{value:'groter',label:'De hoeveelheid wordt groter'}],
   feedback:'Vergelijk de factor met 1. Onder 1 wordt het minder, bij 1 blijft het gelijk en boven 1 wordt het meer.'});
  let prompt=`${context} Schaalfactor ${f}. Bereken het eind en kies wat er met de hoeveelheid gebeurt.`;
  let errorExplanation='';
  if(tier===3){
   prompt+=` Sam telt ${f} bij het begin op. Beoordeel Sams berekening.`;
   fields.push({id:'assessment',label:'Beoordeling van Sams berekening',value:'vermenigvuldigen',
    options:[{value:'optellen',label:'Optellen klopt'},{value:'vermenigvuldigen',label:'Vermenigvuldig met de factor'},{value:'delen',label:'Deel door de factor'}],
    feedback:'Optellen past bij een verschil in hoeveelheden. Gebruik hier de factor als vermenigvuldiger.'});
   errorExplanation=' Met een schaalfactor vermenigvuldig je.';
  }
  if(tier>=4){
   const divided=text(div(begin,factor));
   prompt+=` Sam deelt door ${f} en krijgt ${divided} ${unit}. Beoordeel Sams berekening.`;
   fields.push({id:'assessment',label:'Beoordeling van Sams berekening',value:'omgekeerd',
    options:[{value:'goed',label:'Dit is de gevraagde eindhoeveelheid'},{value:'omgekeerd',label:'Sam gebruikt de omgekeerde factor'},{value:'verschil',label:'Dit is het verschil tussen eind en begin'}],
    feedback:'Delen door de factor is hetzelfde als vermenigvuldigen met de omgekeerde factor.'});
   errorExplanation=' Sam gebruikt door te delen de omgekeerde factor.';
  }
  return {
   prompt,fields:fields.map(field=>field.id==='assessment'?{...field,options:shuffle(random,field.options)}:field),signals,
   hints:[
    'Een schaalfactor zegt hoeveel keer je de beginhoeveelheid neemt.',
    'Vergelijk de factor met 1. Bereken de eindhoeveelheid door de beginhoeveelheid met de factor te vermenigvuldigen.',
    `Bereken ${b} × ${f}. Controleer of het eind bij jouw keuze voor kleiner, gelijk of groter past.`
   ],
   explanation:`${b} × ${f} = ${e} ${unit}.${errorExplanation}`,
   content:[text(begin),e],operations:['vermenigvuldigen','vergelijken'],steps:fields.length,numberRange:[0,Math.max(Number(begin.n)/Number(begin.d),Number(end.n)/Number(end.d))]
  };
 }

 const askDifference=tier===2||tier===4;
 const forwardField={id:'factor',label:'Factor van begin naar eind',value:f,
  feedback:'Deel eind door begin. Het verschil eind min begin heeft een eenheid en is geen schaalfactor.'};
 const reverseField={id:'inverse',label:'Factor van eind terug naar begin',value:text(inverse),
  feedback:'Je begint nu bij het eind. Deel de oorspronkelijke beginhoeveelheid door de eindhoeveelheid.'};
 const fields=tier===3?[reverseField]:[forwardField];
 let prompt=`${context} Eindhoeveelheid ${e} ${unit}. `;
 if(backward){
  signals.push('omkeren');
  if(tier===5)fields.push(reverseField);
  prompt+=tier===3?'Bereken de schaalfactor om van eind terug naar begin te gaan.':'Bereken de schaalfactor van begin naar eind én die van eind terug naar begin.';
 }else{
  prompt+='Bereken de schaalfactor van begin naar eind.';
 }
 if(askDifference){
  prompt+=' Geef ook het verschil (eind min begin).';
  fields.push({id:'difference',label:`Verschil in ${unit}`,value:delta,
   feedback:'Trek begin af van eind. Bij een afname is het verschil negatief.'});
 }
 const equations=[
  ...(tier===3?[]:[`${e} : ${b} = ${f}`]),
  ...(backward?[`${b} : ${e} = ${text(inverse)}`]:[])
 ].join(' en ');
 return {
  prompt,fields,signals,
  hints:[
   'Zoek het getal waarmee je de hoeveelheid op je vertrekpunt vermenigvuldigt.',
   backward?'Voor de terugweg is het oude eind je vertrekpunt. Deel de hoeveelheid waar je heen wilt door de hoeveelheid waar je begint.':'Deel de eindhoeveelheid door de beginhoeveelheid. Een verschil bereken je met aftrekken.',
   `Bereken ${tier===5?`${e} : ${b} en ${b} : ${e}`:backward?`${b} : ${e}`:`${e} : ${b}`}.${askDifference?` Bereken voor het verschil ${e} − ${b}.`:''}`
  ],
  explanation:`${equations}.${askDifference?` Het verschil is ${e} − ${b} = ${delta} ${unit}.`:''}`,
  content:[text(begin),e],operations:askDifference?['delen','aftrekken']:['delen'],steps:fields.length,numberRange:[0,Math.max(Number(begin.n)/Number(begin.d),Number(end.n)/Number(end.d))]
 };
}
