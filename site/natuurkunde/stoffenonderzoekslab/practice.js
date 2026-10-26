// Pure antwoord- en voortgangsregels, gedeeld met de regressietests.
export function parseNumber(raw){
 const text=String(raw??'').trim();
 return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(text)?Number(text.replace(',','.')):NaN;
}
export function acceptsNumber(value,answer,{decimals,measurementStep}={}){
 if(!Number.isFinite(value)||value<0)return false;
 // Rekensommen zijn exact; afronden gebruikt een halve laatste decimaal.
 // Aflezen staat maximaal een halve kleinste schaalstap toe.
 const margin=measurementStep!==undefined?measurementStep/2:decimals!==undefined?.5*10**-decimals:1e-9;
 return Math.abs(value-answer)<=margin+1e-12;
}
export function mastery(goal){
 const evidence=goal?.practice;
 const count=new Set(Array.isArray(evidence?.variants)?evidence.variants:[]).size;
 return {count,sufficient:count>=2&&evidence?.lastIndependent===true,
  label:count>=2&&evidence?.lastIndependent===true?'Voldoende zelfstandig geoefend':goal?.tries||goal?.independent||evidence?'Aan het oefenen':'Nog niet geoefend'};
}
export function recordPractice(goal,question,{ok,helped,first}){
 const previous=goal.practice;
 const variants=new Set(Array.isArray(previous?.variants)?previous.variants:[]);
 if(ok&&!helped&&first)variants.add(question.variant);
 // Hints of een fout kunnen het meest recente zelfstandige bewijs niet herstellen.
 goal.practice={variants:[...variants],lastIndependent:first&&!helped?ok:previous?.lastIndependent===true};
 return goal;
}
