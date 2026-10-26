import {parseDutchNumber,assessCalculation} from "./energiekern.mjs";
/** Fictieve energieopslagcasus met expliciet gegeven waarden. */
export const STORAGE_CASE=Object.freeze({
 title:"Examencontext: energieopslag en rendement",
 context:"Een opslagmodule van 8,0 kg ontvangt 1,20 kWh elektrische energie. Na opslag kan 3,0 MJ worden teruggeleverd. De daaropvolgende omzetter gebruikt 80% daarvan nuttig. Neem aan dat alle waarden bij één volledige cyclus horen.",
 steps:Object.freeze([
  {id:"input",question:"a. Reken de toegevoerde energie om naar MJ.",expected:4.32,unit:"MJ",hint:"Gebruik 1 kWh = 3,6 MJ.",solution:"1,20 × 3,6 = 4,32 MJ."},
  {id:"density",question:"b. Bereken de nuttig terugleverbare energiedichtheid van de opslagmodule per kilogram.",expected:0.375,unit:"MJ/kg",hint:"De teruggeleverde energie is 3,0 MJ. Deel door 8,0 kg.",solution:"3,0 MJ / 8,0 kg = 0,375 MJ/kg."},
  {id:"storage",question:"c. Bereken het rendement van de opslagcyclus.",expected:100*3/4.32,unit:"%",hint:"Deel teruggeleverde energie door toegevoerde energie en vermenigvuldig met 100%.",solution:"3,0 / 4,32 × 100% ≈ 69,4%."},
  {id:"useful",question:"d. Bereken hoeveel nuttige energie na de omzetter beschikbaar is.",expected:2.4,unit:"MJ",hint:"Vermenigvuldig de teruggeleverde 3,0 MJ met 0,80.",solution:"3,0 × 0,80 = 2,4 MJ."},
  {id:"total",question:"e. Bereken het totale rendement van de keten, vanaf het begin.",expected:100*2.4/4.32,unit:"%",hint:"Gebruik de nuttige eindenergie en de oorspronkelijke toegevoerde energie.",solution:"2,4 / 4,32 × 100% ≈ 55,6%."}
 ])
});
export function assessStorageStep(id,text){
 const step=STORAGE_CASE.steps.find(x=>x.id===id);
 if(!step)throw new RangeError("Onbekende berekeningsstap.");
 const value=parseDutchNumber(text);
 if(value===null||value<=0)return {correct:false,feedback:"Gebruik een positief getal met eventueel een decimale komma."};
 const result=assessCalculation(value,step.expected,{relativeTolerance:0.01});
 return {correct:result.correct,feedback:result.correct?"Correct. "+step.solution:step.hint};
}
