import {parseDutchNumber} from "./energiekern.mjs";
// Afrondregel havo/vwo (besluit JT 24-12-2026): de juiste waarde, afgerond op het aantal getypte cijfers (minstens twee), telt goed.
// Nooit bij 0 of het verkeerde teken. Zelfde regel als site/gedeeld/nakijken.js (significantGoed).
const significantGoed=(antwoord,waarde)=>{
 if(!Number.isFinite(waarde)||!Number.isFinite(antwoord)||!antwoord||waarde*antwoord<=0)return false;
 const cijfers=Math.max(2,Math.abs(waarde).toExponential(11).split('e')[0].replace('.','').replace(/0+$/,'').length);
 return Math.abs(waarde-antwoord)<=.5*10**(Math.floor(Math.log10(Math.abs(antwoord))+1e-12)-cijfers+1)*(1+1e-9);
};
export const EXAM_CASE = Object.freeze({
  current: 5.0, minutes: 32, voltage: 0.70, faraday: 96485, molarMassH2: 2.016,
  steps: [
    {key:"charge", prompt:"a. Bereken de lading Q in C.",unit:"C",expected:9600,hint:"Q = I maal t. Zet 32 minuten om naar seconden."},
    {key:"electrons",prompt:"b. Bereken de hoeveelheid elektronen in mol.",unit:"mol",expected:9600/96485,hint:"Gebruik n(e-) = Q/F met F = 96485 C per mol."},
    {key:"hydrogen",prompt:"c. Bereken de verbruikte massa waterstof in gram.",unit:"g",expected:9600/96485/2*2.016,hint:"Per molecuul H2 worden twee elektronen afgegeven."},
    {key:"energy",prompt:"d. Bereken de elektrische energie in kJ.",unit:"kJ",expected:0.70*9600/1000,hint:"E = U maal Q. Reken joule om naar kJ."}
  ]
});
export function assessExamAnswer(key,raw){
  const item=EXAM_CASE.steps.find(x=>x.key===key);
  if(!item)throw new RangeError("Onbekende vraag.");
  const numeric=typeof raw==="string"?parseDutchNumber(raw):null;
  if(numeric===null||numeric<=0)return {correct:false,feedback:"Vul een positief getal in; gebruik eventueel een komma."};
  const correct=Math.abs(numeric-item.expected)<=0.01*item.expected||significantGoed(item.expected,numeric);
  return {correct,feedback:correct?"Correct: je uitkomst klopt met de modeluitkomst.":item.hint};
}
