// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {calibratedVersion} from './versions.js';
import {parse,equal,reducedNotation} from './rational.js';
const numeric=(raw,value)=>equal(parse(raw),parse(value));
const finite=p=>p&&typeof p.x==='number'&&typeof p.y==='number'&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export function matchPoints(actual,expected,tolerance){
 if(!Array.isArray(actual)||actual.length!==expected.length||!actual.every(finite))return false;
 function assign(i,used){if(i===expected.length)return true;return actual.some((p,j)=>!used.has(j)&&Math.abs(p.x-expected[i].x)<=tolerance&&Math.abs(p.y-expected[i].y)<=tolerance&&assign(i+1,new Set([...used,j])));}
 return assign(0,new Set());
}
function scaleValid(s,points){return !!s&&['xMin','xMax','yMin','yMax','xStep','yStep'].every(k=>typeof s[k]==='number'&&Number.isFinite(s[k]))&&s.xStep>0&&s.yStep>0&&s.xMax>s.xMin&&s.yMax>s.yMin&&(s.xMax-s.xMin)/s.xStep<=60&&(s.yMax-s.yMin)/s.yStep<=60&&points.every(p=>p.x>=s.xMin&&p.x<=s.xMax&&p.y>=s.yMin&&p.y<=s.yMax);}
export function check(q,raw){
 const a=q.answer,tol=q.rules.geometricTolerance;let numericCorrect=false,notationCorrect=true,components={};
 if(a.kind==='number'){numericCorrect=numeric(raw,a.value);notationCorrect=!numericCorrect||parse(raw).d===1n||!Number.isInteger(Number(a.value));}
 else if(a.kind==='fraction'){
  numericCorrect=numeric(raw,a.value);
  if(a.simplified)notationCorrect=reducedNotation(raw);
  if(a.denominator){const m=/^[+-]?\d+\s*\/\s*(\d+)$/.exec(String(raw).trim());notationCorrect=!!m&&Number(m[1])===a.denominator;}
 }
 else if(a.kind==='remainder'){const m=/^(\d+)\s+rest\s+(\d+)$/i.exec(String(raw).trim());numericCorrect=!!m&&Number(m[1])===a.quotient&&Number(m[2])===a.remainder&&Number(m[2])<a.divisor;notationCorrect=!!m;}
 else if(a.kind==='choice'){const s=String(raw).trim();numericCorrect=s===a.value||(/^[+-]?\d+$/.test(a.value)&&/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(s)&&numeric(s,a.value));}
 else if(a.kind==='sequence'){const xs=String(raw).split(';');numericCorrect=xs.length===a.values.length&&xs.every((x,i)=>numeric(x,a.values[i]));}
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
 const correct=numericCorrect&&notationCorrect;
 let candidate=null;
 if(!correct){
  const matches=(q.patterns||[]).filter(p=>a.kind==='choice'?String(raw).trim()===p.value:numeric(raw,p.value));
  const codes=new Set(matches.map(p=>p.code));if(codes.size===1)candidate=matches[0].code;
  if(calibratedVersion(q.generatorVersion)&&a.simplified&&numericCorrect&&!notationCorrect&&/^[+-]?\d+\s*\/\s*\d+$/.test(String(raw).trim()))candidate='not-simplified';
 }
 if(!correct&&a.kind==='number'&&String(raw).length<=80&&/^[+-]?\d{1,3}(?:\.\d{3})+$/.test(String(raw).trim())&&numeric(String(raw).replace(/\./g,''),a.value))candidate='notation-thousands-point';
 if(a.kind==='graph'&&!components.scale)candidate='scale-reading';
 return {correct,numericCorrect,notationCorrect,components,candidate,
  feedback:(correct?'✓ Goed. Je kunt verder.':numericCorrect&&!notationCorrect?'! Je waarde klopt. Let op de gevraagde breuknotatie.':a.kind==='graph'?`! Kijk nog eens naar: ${Object.entries(components).filter(([,ok])=>!ok).map(([k])=>({values:'tabelwaarden',scale:'schaalverdeling',points:'punten',line:'rechte lijn'}[k])).join(', ')}.`:'! Nog niet helemaal. Gebruik de hint of probeer een andere aanpak.')+(a.explanation?' Uitleg: '+a.explanation:'')};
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
