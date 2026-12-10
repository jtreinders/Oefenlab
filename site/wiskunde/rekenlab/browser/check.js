// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {beoordeel as beoordeel4s} from './opgaven4s/a/opgave.js';
import {foutpatronen as feedbackA} from './kommagetallen/bouwronde2a/index.js';
import {foutpatronen as feedbackB} from './kommagetallen/bouwronde2b/runtime.js';
import {calibratedVersion} from './versions.js';
import {parse,equal,reducedNotation} from './rational.js';
import {learnerHint} from './language.js';
const numeric=(raw,value)=>equal(parse(raw),parse(value));
function remainderParts(raw){const s=String(raw??'').trim(),m=/^(.*?)\brest\b(.*?)$/i.exec(s);return m?{groups:m[1].trim(),rest:m[2].trim()}:/^\d+$/.test(s)?{groups:s,rest:''}:null;}
const finite=p=>p&&typeof p.x==='number'&&typeof p.y==='number'&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export function matchPoints(actual,expected,tolerance){
 if(!Array.isArray(actual)||actual.length!==expected.length||!actual.every(finite))return false;
 function assign(i,used){if(i===expected.length)return true;return actual.some((p,j)=>!used.has(j)&&Math.abs(p.x-expected[i].x)<=tolerance&&Math.abs(p.y-expected[i].y)<=tolerance&&assign(i+1,new Set([...used,j])));}
 return assign(0,new Set());
}
function scaleValid(s,points){return !!s&&['xMin','xMax','yMin','yMax','xStep','yStep'].every(k=>typeof s[k]==='number'&&Number.isFinite(s[k]))&&s.xStep>0&&s.yStep>0&&s.xMax>s.xMin&&s.yMax>s.yMin&&(s.xMax-s.xMin)/s.xStep<=60&&(s.yMax-s.yMin)/s.yStep<=60&&points.every(p=>p.x>=s.xMin&&p.x<=s.xMax&&p.y>=s.yMin&&p.y<=s.yMax);}
export function check(q,raw){
 const a=q.answer,tol=q.rules.geometricTolerance;let numericCorrect=false,notationCorrect=true,components={},fieldFeedback;
 if(a.kind==='blank')numericCorrect=String(raw??'').trim()==='';
 else if(a.kind==='number'){numericCorrect=numeric(raw,a.value);notationCorrect=!numericCorrect||parse(raw).d===1n||!Number.isInteger(Number(a.value));}
 else if(a.kind==='fraction'){
  numericCorrect=numeric(raw,a.value);
  if(a.simplified)notationCorrect=reducedNotation(raw);
  if(a.proper){const v=parse(raw);notationCorrect=notationCorrect&&!!v&&v.n>=0n&&v.n<v.d;}
  if(a.denominator){const m=/^[+−-]?\d+\s*\/\s*(\d+)$/.exec(String(raw).trim());notationCorrect=!!m&&Number(m[1])===a.denominator;}
 }
 else if(a.kind==='remainder'){
  const m=/^(\d+)\s+rest\s+(\d+)$/i.exec(String(raw).trim()),parts=remainderParts(raw);
  components.groups=!!parts&&/^\d+$/.test(parts.groups)&&Number(parts.groups)===a.quotient;
  components.rest=!!parts&&/^\d+$/.test(parts.rest)&&Number(parts.rest)===a.remainder&&Number(parts.rest)<a.divisor;
  numericCorrect=!!m&&components.groups&&components.rest;notationCorrect=!!m;
 }
 else if(a.kind==='choice'){const s=String(raw).trim();numericCorrect=s===a.value||(/^[+-]?\d+$/.test(a.value)&&/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(s)&&numeric(s,a.value));}
 else if(a.kind==='sequence'){const xs=String(raw).split(';');numericCorrect=xs.length===a.values.length&&xs.every((x,i)=>numeric(x,a.values[i]));
  if(q.data?.measurementPrecision||q.data?.arithmetic4j)components=Object.fromEntries(q.data.fields.map((f,i)=>[f.id,numeric(xs[i],a.values[i])]));
 }
 else if(a.kind==='composite'){
  const xs=typeof raw==='string'?raw.split(';'):[];
  const evaluate=values=>a.parts.map((part,i)=>check({...q,data:{},answer:part,patterns:[]},values[i]));
  let parts=evaluate(xs);
  if(a.commutativeFirstPair&&xs.length===a.parts.length){
   const alternative=evaluate([xs[1],xs[0],...xs.slice(2)]);
   if(alternative.filter(p=>p.correct).length>parts.filter(p=>p.correct).length){
    parts=[alternative[1],alternative[0],...alternative.slice(2)];
   }
  }
  numericCorrect=xs.length===a.parts.length&&parts.every(r=>r.numericCorrect);
  notationCorrect=xs.length===a.parts.length&&parts.every(r=>r.notationCorrect);
  components=Object.fromEntries(a.parts.map((part,i)=>[part.id,parts[i].correct]));
 }
 else if(a.kind==='selection'){
  numericCorrect=Array.isArray(raw)&&raw.length===a.value.length&&new Set(raw).size===raw.length&&a.value.every(value=>raw.includes(value));
 }
 else if(a.kind==='round4s-fields'){
  const beoordeling=beoordeel4s({vraag:{velden:a.velden},oplossingen:a.oplossingen,fouten:a.fouten},raw);
  numericCorrect=beoordeling.correct;components=beoordeling.components;fieldFeedback=beoordeling.feedback;
 }
 else if(a.kind==='fields'){
  const input=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
  const evaluate=part=>{
   const value=Object.hasOwn(input,part.id)?input[part.id]:undefined;
   if(!['number','string'].includes(typeof value)&&!(part.kind==='selection'&&Array.isArray(value)))return false;
   return check({...q,data:{},answer:part,patterns:[]},value).correct;
  };
  components=Object.fromEntries(a.parts.map(part=>[part.id,evaluate(part)]));
  fieldFeedback=Object.fromEntries(a.parts.filter(part=>!components[part.id]).map(part=>[part.id,part.feedback]));
  numericCorrect=Object.keys(input).length===a.parts.length&&Object.values(components).every(Boolean);
 }
 else if(a.kind==='table')numericCorrect=Array.isArray(raw)&&raw.length===a.values.length&&raw.every((v,i)=>numeric(v,a.values[i]));
 else if(a.kind==='coordinates')numericCorrect=matchPoints(raw,a.points,tol);
 else if(a.kind==='graph'){
  const input=raw&&typeof raw==='object'?raw:{};
  components.values=Array.isArray(input.values)&&input.values.length===a.values.length&&input.values.every((v,i)=>numeric(v,a.values[i]));
  components.scale=scaleValid(input.scale,a.points);
  components.points=matchPoints(input.points,a.points,tol);
  const line=input.line;
  components.line=Array.isArray(line)&&line.length===2&&line.every(finite)&&Math.abs(line[1].x-line[0].x)>=1;
  if(components.line){
   const slope=(line[1].y-line[0].y)/(line[1].x-line[0].x),intercept=line[0].y-slope*line[0].x;
   // Hele bedoelde x-interval; een bijna-goed lokaal lijntje is onvoldoende.
   components.line=(a.interval||[0,3]).every(x=>Math.abs(slope*x+intercept-(a.m*x+a.b))<=tol)&&components.scale&&line.every(p=>p.x>=input.scale.xMin&&p.x<=input.scale.xMax&&p.y>=input.scale.yMin&&p.y<=input.scale.yMax);
  }
  numericCorrect=Object.values(components).every(Boolean);
 }
 if(a.notation==='decimal')notationCorrect=!!parse(raw)&&/^[+−-]?\d+[,.]\d+$/.test(String(raw).trim().replace(/[ \u00a0\u202f]/g,''));
 if(a.notation==='whole-decimal')notationCorrect=/^\d+(?:[.,]0+)?$/.test(String(raw).trim());
 if(a.notation==='integer')notationCorrect=/^[+−-]?\d+$/.test(String(raw).trim());
 if(a.notation==='fraction')notationCorrect=/^[+−-]?\d+\s*\/\s*\d+$/.test(String(raw).trim());
 const correct=numericCorrect&&notationCorrect;
 let candidate=null;
 if(!correct){
  const matches=(q.patterns||[]).filter(p=>a.kind==='choice'?String(raw).trim()===p.value:numeric(raw,p.value));
  const codes=new Set(matches.map(p=>p.code));if(codes.size===1)candidate=matches[0].code;
  if(calibratedVersion(q.generatorVersion)&&a.simplified&&numericCorrect&&!notationCorrect&&/^[+−-]?\d+\s*\/\s*\d+$/.test(String(raw).trim()))candidate='not-simplified';
 }
 if(!correct&&q.skillId?.startsWith('rk.v.')){
  const xs=['sequence','composite'].includes(a.kind)?String(raw).split(';'):raw;
  const matches=(a.misconceptions||[]).filter(m=>Array.isArray(xs)&&xs.length===m.values.length&&xs.every((x,i)=>numeric(x,m.values[i])));
  if(matches.length===1)candidate=matches[0].code;
 }
 if(!correct&&a.kind==='number'&&String(raw).length<=80&&/^[+-]?\d{1,3}(?:\.\d{3})+$/.test(String(raw).trim())&&numeric(String(raw).replace(/\./g,''),a.value))candidate='notation-thousands-point';
 if(a.kind==='graph'&&!components.scale)candidate='scale-reading';
 const diagnosis=diagnose(q,raw,{correct,numericCorrect,notationCorrect,components,candidate});
 return {correct,numericCorrect,notationCorrect,components,candidate,...diagnosis,...(fieldFeedback?{fieldFeedback}:{})};
}
export const patterns={
 'notation-thousands-point':'De punt is hier een decimaalteken. Gebruik spaties tussen duizendtallen.',
 "zero-omitted":"Controleer de lege plaatsen. Een niet uitgesproken plaats krijgt toch een 0.",
 "spoken-concatenation":"Schrijf de stukken niet los achter elkaar. Na duizend volgen drie plaatsen.",
 "tens-units-reversal":"Je hoort eerst de eenheden, maar je schrijft de tientallen vooraan.",
 "place-shift":"Lees het getal in groepjes van drie cijfers en controleer de plaatsen.",
 "tick-count":"Een interval is niet altijd 1. Zoek eerst de stapgrootte.",
 "interval-off-by-one":"Tel de intervallen tussen de streepjes, niet de streepjes zelf.",
 "assumed-step":"Neem geen vaste stap aan. Bereken het verschil en deel door het aantal intervallen.",
 "adjacent-step":"Controleer hoeveel gelijke intervallen er tussen de gegeven labels liggen.",

 'digit-not-value':'Controleer de waarde van de plaats. Een 7 bij de tientallen heeft waarde 70.',
 'place-off-by-one':'Tel de plaatsen vanaf rechts: eenheden, tientallen, honderdtallen.',
 'counted-from-left':'Begin bij de eenheden rechts. Elke plaats naar links is tien keer zoveel waard.',
 'no-regrouping':'Wissel 10 eenheden van een plaats voor 1 op de plaats links ervan.',
 'symbol-direction':'Controleer de tekens: de open kant van < of > wijst naar het grootste getal.',
 'truncate':'Kijk naar het cijfer direct rechts van de afrondplaats. Bij 5 of meer rond je naar boven.',
 'always-up':'Kijk naar het cijfer direct rechts van de afrondplaats. Bij 0 tot en met 4 rond je naar beneden.',
 'chain-rounding':'Rond in één keer af op de gevraagde plaats, niet via tussenstappen.',
 'counting-off-by-one':'Controleer waar je begint te tellen. Vul je antwoord terug in de som in.',
 'carry-forgotten':'Controleer elke plaats. Bij 10 of meer gaat er 1 naar de plaats links ervan.',
 'smaller-from-larger':'Controleer welk getal je van welk getal aftrekt. Aanvullen is ook mogelijk.',
 'borrow-not-reduced':'Als je een tiental wisselt, blijven er op die plaats één minder over.',
 'zero-skipped':'Controleer de nullen tussen de plaatsen waar je wisselt. Gebruik optellen als controle.',
 'wrong-inverse':'Vul het ontbrekende getal terug in. Optellen en aftrekken maken elkaar ongedaan.',
 'multiply-add':'Misschien tel je de twee getallen op. Controleer met gelijke groepjes.',
 'table-neighbour':'Misschien gebruik je een naburige tafeluitkomst. Controleer één groep meer of minder.',
 'operation-confusion':'Misschien verwissel je delen en vermenigvuldigen. Welke bewerking zoekt één groep?',
 'remainder-rounding':'Misschien rond je het aantal groepjes af. Tel alleen volle groepjes en bepaal de rest.',
 'order-confusion':'Controleer welke bewerking eerst komt.',
 'numerator-denominator-add':'Misschien tel je ook de noemers op. Houd gelijke delen even groot.',
 'common-denominator':'Controleer of je bij een nieuwe noemer ook de teller hebt aangepast.',
 'scale-reading':'Controleer de getallen op de assen en de stapgrootte.',
 'inverse-addition':'Misschien tel je de zichtbare getallen op. Zoek de ontbrekende factor met delen.',
 'remainder-meaning':'Controleer wat de rest betekent: losse items of een extra volle verpakking of voertuig.',
 'denominator-order':'Bij dezelfde teller maakt een grotere noemer de delen kleiner. Controleer dit met een strook.',
 'not-simplified':'Je waarde klopt. Controleer of teller en noemer nog een gemeenschappelijke deler hebben.',
 'quantity-divide-only':'Misschien heb je alleen door de noemer gedeeld. Vermenigvuldig daarna ook met de teller.'
};

// Presentatie van dezelfde beoordeling; verandert geen score of adaptief foutpatroon.
function diagnose(q,raw,r){
 const a=q.answer,s=String(raw??'').trim();
 const result=(category,message)=>({category,feedback:(r.correct?'✓ ':'! ')+message,hint:message});
 if(r.correct)return result('correct','Goed. Je kunt verder.'+(a.explanation?' Uitleg: '+a.explanation:''));
 if(a.notation==='decimal'&&r.numericCorrect&&!r.notationCorrect)return result('notation','Je waarde klopt. Schrijf je antwoord als kommagetal.');
 if(a.notation==='fraction'&&r.numericCorrect&&!r.notationCorrect)return result('notation','Je waarde klopt. Schrijf je antwoord als breuk.');
 if(a.notation==='integer'&&r.numericCorrect&&!r.notationCorrect)return result('notation','Je waarde klopt. Schrijf een heel getal.');
 if(a.kind==='fields'||a.kind==='round4s-fields')return result('structured-fields',Object.values(r.components).every(Boolean)
  ?'Vul alleen de gevraagde vakken in.':'Bekijk de terugkoppeling bij de gemarkeerde vakken.');
 if(a.kind==='composite'){
  const xs=typeof raw==='string'?raw.split(';'):[];
  const fields=a.parts.filter(f=>!r.components[f.id]&&f.kind!=='blank');
  const messages=fields.map(f=>{
   const i=a.parts.indexOf(f),field=q.data?.fields?.[i],value=xs[i],part=check({...q,data:{},answer:f,patterns:[]},value);
   if(q.data?.fraction4o){
    if(!String(value??'').trim())return `Vul ${field.label} in.`;
    if(f.kind==='fraction'&&!parse(value))return `Controleer ${field.label}. Gebruik een geldig getal, bijvoorbeeld 1/2.`;
   }
   return `Controleer ${q.data?.fields?.[i]?.label||f.id}. ${part.numericCorrect&&!part.notationCorrect?part.feedback:q.data?.fields?.[i]?.feedback||part.feedback}`;});
  return result('composite-fields',messages.length?messages.join(' '):'Vul precies één antwoord in elk veld in. Gebruik geen puntkomma binnen een veld.');
 }
 if(q.data?.measurementPrecision||q.data?.arithmetic4j){
  const fields=q.data.fields.filter(f=>!r.components[f.id]);
  return result('measurement-fields',fields.length?fields.map(f=>`Controleer ${f.label}. ${f.feedback}`).join(' '):'Vul precies één antwoord in elk veld in. Gebruik geen puntkomma binnen een veld.');
 }
 if(a.kind==='remainder'){
  if(!s)return result('incomplete','Vul het aantal hele groepen en de rest in. Schrijf ook de rest als er niets overblijft.');
  const m=/^(\d+)\s+rest\s+(\d+)$/i.exec(s),n=a.quotient*a.divisor+a.remainder;
  const parts=remainderParts(raw),knownGroups=r.components.groups?`Je hebt het aantal hele groepen goed: ${a.quotient}. `:'',knownRest=r.components.rest?'Je rest klopt. ':'';
  if(parts){
   if(!parts.groups)return result('incomplete',`${knownRest}Het aantal volle groepjes ontbreekt. Hoeveel keer past ${a.divisor} helemaal in ${n}?`);
   if(parts.rest&&!parse(parts.rest))return result('notation',`${knownGroups}Ik herken de rest niet. Vul een heel getal in. Er kan ook 0 overblijven.`);
   if(parts.rest&&parse(parts.rest)&&parse(parts.rest).d!==1n)return result('notation',`${knownGroups}Bij delen met rest tel je hele dingen die overblijven. De rest is een heel getal, geen decimaal of breuk. Een decimale uitkomst hoort bij een andere antwoordvorm. Haal je volle groepjes van ${n} af en vul in hoeveel er overblijft.`);
   if(parts.rest&&parse(parts.rest)?.n<0n)return result('calculation',`${knownGroups}De rest kan niet negatief zijn. Maak niet meer volle groepjes dan er in ${n} passen.`);
   if(parts.groups&&!/^\d+$/.test(parts.groups))return result('notation',`${knownRest}Vul het aantal volle groepjes in als een heel getal van 0 of meer, zonder komma of breukstreep.`);
   if(parts.rest&&parse(parts.rest)&&!/^\d+$/.test(parts.rest))return result('notation',`${knownGroups}Schrijf de rest als een heel getal, zonder komma of breukstreep. De rest kan ook 0 zijn.`);
  }
  if(!m){
   if(/^\d+(?:\s+rest\s*)?$/i.test(s)&&Number(s.split(/\s/)[0])===a.quotient)return result('incomplete',`Je hebt het aantal hele groepen goed: ${a.quotient}. Schrijf ook de rest op. ${a.remainder===0?'Er blijft niets over, dus de rest is 0. Vul bij rest 0 in.':`Bereken wat overblijft als je ${a.quotient} groepen van ${a.divisor} van ${n} afhaalt.`}`);
   if(parts&&!parts.rest)return result('incomplete','De rest ontbreekt. Schrijf ook de rest op. Blijft er niets over? Vul bij rest 0 in.');
   if(/^\d+$/.test(s))return result('incomplete',`Schrijf hele groepen én rest. Controleer eerst hoeveel volle groepen van ${a.divisor} in ${n} passen.`);
   return result('notation','Ik herken je invoer niet. Vul in beide vakken een heel getal in. Bij rest kan ook 0 staan.');
  }
  const groups=Number(m[1]),rest=Number(m[2]);
  if(rest>=a.divisor&&r.components.groups)return result('partial',`${knownGroups}Je rest is ${rest}. De rest moet kleiner zijn dan ${a.divisor}. Haal ${groups} × ${a.divisor} van ${n} af om de rest te vinden.`);
  if(rest>=a.divisor)return result('calculation',`${knownGroups}Je rest is ${rest}. Daar past nog een hele groep van ${a.divisor} in. Maak eerst zoveel mogelijk volle groepen. De rest moet kleiner zijn dan ${a.divisor}.`);
  if(groups===a.quotient)return result('partial',`Je hebt het aantal hele groepen goed: ${groups}. Controleer de rest: haal ${groups} × ${a.divisor} van ${n} af.`);
  if(rest===a.remainder)return result('partial',`Je rest klopt. Controleer het aantal volle groepen: hoeveel keer past ${a.divisor} helemaal in ${n}?`);
  return result('calculation',`Controleer eerst hoeveel volle groepen van ${a.divisor} in ${n} passen. Bereken daarna wat overblijft.`);
 }
 if(['number','fraction','choice','sequence'].includes(a.kind)&&!s)return result('incomplete','Je hebt nog geen antwoord ingevuld. Vul eerst je antwoord in.');
 if(r.numericCorrect&&!r.notationCorrect)return result('notation',a.denominator?`Je waarde klopt. Schrijf de breuk met noemer ${a.denominator}. Pas de teller ook aan.`:'Je waarde klopt. Vereenvoudig de breuk: deel teller en noemer door hetzelfde getal.');
 if(a.kind!=='graph'&&r.candidate&&(q.feedbackPatterns?.[r.candidate]||patterns[r.candidate]))return result(r.candidate.startsWith('notation-')?'notation':'calculation',q.feedbackPatterns?.[r.candidate]||patterns[r.candidate]);
 if(q.skillId==='rk.v.004'&&!r.correct){
  const xs=s.split(';');
  if(xs.length!==2||xs.some(x=>!x.trim()))return result('incomplete','Vul beide vakken in: de waarde per eenheid én de gevraagde eindwaarde.');
  if(xs.some(x=>!parse(x)))return result('notation','Gebruik een exact getal, een komma of een breuk zoals 1/2 in beide vakken.');
  return result(numeric(xs[0],a.values[0])||numeric(xs[1],a.values[1])?'partial':'calculation',numeric(xs[0],a.values[0])?'De waarde per eenheid klopt. Vermenigvuldig die met het gevraagde aantal.':'Controleer eerst de waarde per eenheid. Deel de hoeveelheid door het aantal in de gevraagde richting.');
 }
 if(q.skillId==='rk.v.003'&&a.kind==='table'&&!r.correct)return result('calculation','Controleer elk leeg vak. Gebruik in beide rijen dezelfde factor per kolom.');
 if(a.kind==='sequence'||a.kind==='table'){
  const xs=a.kind==='sequence'?s.split(';'):Array.isArray(raw)?raw:[];
  if(xs.length!==a.values.length||xs.some(x=>!String(x).trim()))return result('incomplete',a.kind==='sequence'?`Vul alle ${a.values.length} getallen in. Zet een puntkomma tussen de getallen.`:'Vul alle lege tabelvakken in.');
  const invalid=xs.findIndex(x=>!parse(x));if(invalid>=0)return result('notation',`Ik herken het getal op plek ${invalid+1} niet. Gebruik een getal, decimaal of breuk.`);
  const wrong=xs.findIndex((x,i)=>!numeric(x,a.values[i])),count=xs.filter((x,i)=>numeric(x,a.values[i])).length;
  return result(count?'partial':'calculation',`${count?`${count} van de ${xs.length} waarden kloppen. `:''}Controleer ${a.kind==='table'?'het tabelvak':'het getal'} op plek ${wrong+1}. ${a.kind==='table'?'Vul de bijbehorende x in de formule in.':'Lees de gevraagde volgorde nog eens.'}`);
 }
 if(a.kind==='graph'){
  const labels={values:'tabelwaarden',scale:'schaalverdeling',points:'punten',line:'rechte lijn'},bad=Object.keys(r.components).filter(k=>!r.components[k]),good=Object.keys(r.components).filter(k=>r.components[k]);
  const step={values:'Vul alle tabelvakken in en controleer elke y met de bijbehorende x.',scale:'Kies positieve stappen en asgrenzen waar alle punten binnen passen.',points:'Zet bij elk paar uit de tabel één punt. Controleer eerst x en dan y.',line:'Kies twee verschillende lijnpunten. Controleer of de lijn door alle tabelpunten gaat.'};
  const input=raw&&typeof raw==='object'?raw:{};
  const missing=!Array.isArray(input.values)||input.values.length!==a.values.length||input.values.some(x=>!String(x??'').trim())||!Array.isArray(input.points)||input.points.length<a.points.length||!Array.isArray(input.line)||input.line.length<2;
  return result(good.length?'partial':missing?'incomplete':'calculation',`${good.length?'Dit klopt al: '+good.map(k=>labels[k]).join(', ')+'. ':''}Controleer de ${labels[bad[0]]}. ${step[bad[0]]}`);
 }
 if(a.kind==='coordinates')return result(!Array.isArray(raw)||!raw.length?'incomplete':'calculation',`Plaats ${a.points.length} punten. Lees per punt eerst x en dan y. Controleer de schaal op beide assen.`);
 if(a.kind==='number'&&q.data?.fixedUnit&&/[a-z²³]/i.test(s))return result('notation',`Vul alleen het getal in. De vaste eenheid naast het vak is ${q.data.fixedUnit}. Reken eerst naar die eenheid om; typ geen eenheid in het vak.`);
 if(a.notation==='decimal'&&!parse(raw))return result('notation','Gebruik cijfers en een komma of punt, bijvoorbeeld 0,5.');
 if(a.notation==='decimal'&&q.features?.exactness==='rounded')return result('calculation','Dit is nog niet de gevraagde benadering. Deel de teller door de noemer en rond af op de gevraagde plaats.');
 if(a.notation==='decimal'&&q.features?.exactness==='exact')return result('calculation','Dit kommagetal heeft een andere waarde. Deel de teller door de noemer en houd de uitkomst exact.');
 if(['number','fraction'].includes(a.kind)&&!parse(raw))return result('notation','Ik herken je getal niet. Gebruik cijfers, een komma voor decimalen of een breuk zoals 3/4.');
 return result('calculation',`Je antwoord klopt nog niet. ${learnerHint(q)||'Vul je antwoord terug in de opgave in en controleer de berekening.'}`);
}

// Bestaande teksten blijven behouden; nieuwe codes zijn centraal beschikbaar.
for(const [code,message] of Object.entries({...feedbackA,...feedbackB}))if(!patterns[code])patterns[code]=message;
