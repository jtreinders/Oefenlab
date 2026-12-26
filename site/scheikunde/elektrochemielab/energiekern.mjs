/** Elektrochemielab 6 vwo: energiedichtheid en rendement.
 * SI intern: J, kg, m³. Geldige getallen moeten eindig en positief zijn.
 * Dit model geeft geen empirische materiaalwaarden: leerlingopgaven leveren data.
 */
// Afrondregel havo/vwo (besluit JT 24-12-2026): de juiste waarde, afgerond op het aantal getypte cijfers (minstens twee), telt goed.
// Nooit bij 0 of het verkeerde teken. Zelfde regel als site/gedeeld/nakijken.js (significantGoed).
const significantGoed=(antwoord,waarde)=>{
 if(!Number.isFinite(waarde)||!Number.isFinite(antwoord)||!antwoord||waarde*antwoord<=0)return false;
 const cijfers=Math.max(2,Math.abs(waarde).toExponential(11).split('e')[0].replace('.','').replace(/0+$/,'').length);
 return Math.abs(waarde-antwoord)<=.5*10**(Math.floor(Math.log10(Math.abs(antwoord))+1e-12)-cijfers+1)*(1+1e-9);
};
function positive(value,name){
 if(typeof value!=="number"||!Number.isFinite(value)||value<=0)
   throw new RangeError(name+" moet een positief eindig getal zijn.");
 return value;
}
export function convertEnergy(value,from,to){
 positive(value,"Energie");
 const factors={J:1,kJ:1e3,MJ:1e6,Wh:3600,kWh:3.6e6};
 if(!Object.hasOwn(factors,from)||!Object.hasOwn(factors,to))throw new RangeError("Onbekende energie-eenheid.");
 return value*factors[from]/factors[to];
}
export function specificEnergy({energy,energyUnit="J",mass, massUnit="kg",outputUnit="MJ/kg"}){
 positive(mass,"Massa");
 const m=mass*(massUnit==="g"?1e-3:massUnit==="kg"?1:NaN);
 if(!Number.isFinite(m))throw new RangeError("Ongeldige massa-eenheid.");
 const E=convertEnergy(energy,energyUnit,"J");
 const value=E/m;
 if(outputUnit==="J/kg")return value;
 if(outputUnit==="MJ/kg")return value/1e6;
 if(outputUnit==="Wh/kg")return value/3600;
 throw new RangeError("Ongeldige soortelijke energie-eenheid.");
}
export function volumetricEnergy({energy,energyUnit="J",volume,volumeUnit="L",outputUnit="MJ/L"}){
 positive(volume,"Volume");
 const liters=volume*(volumeUnit==="mL"?1e-3:volumeUnit==="L"?1:volumeUnit==="m3"?1e3:NaN);
 if(!Number.isFinite(liters))throw new RangeError("Ongeldige volume-eenheid.");
 const E=convertEnergy(energy,energyUnit,"MJ");
 if(outputUnit==="MJ/L")return E/liters;
 if(outputUnit==="MJ/m3")return E/liters*1e3;
 throw new RangeError("Ongeldige volume-energie-eenheid.");
}
export function efficiency({useful,input,unit="MJ"}){
 positive(useful,"Nuttige energie");
 positive(input,"Toegevoerde energie");
 if(!["J","kJ","MJ","Wh","kWh"].includes(unit))throw new RangeError("Ongeldige eenheid.");
 if(useful>input)throw new RangeError("Nuttige energie kan niet groter zijn dan toegevoerde energie.");
 return useful/input;
}
export function chainEfficiency(stages){
 if(!Array.isArray(stages)||stages.length===0)throw new RangeError("Geen rendementen opgegeven.");
 return stages.reduce((product,eta)=>{
   if(typeof eta!=="number"||!Number.isFinite(eta)||eta<=0||eta>1)
     throw new RangeError("Elk rendement moet tussen 0 (exclusief) en 1 liggen.");
   return product*eta;
 },1);
}
export function assessCalculation(value,expected,{relativeTolerance=0.005}={}){
 if(typeof value!=="number"||!Number.isFinite(value)||!Number.isFinite(expected))return {correct:false,reason:"Gebruik een geldig getal."};
 if(relativeTolerance<0||relativeTolerance>=1)throw new RangeError("Ongeldige tolerantie.");
 const correct=Math.abs(value-expected)<=Math.max(1e-10,Math.abs(expected)*relativeTolerance)||significantGoed(expected,value);
 return {correct,reason:correct?"Uitkomst klopt binnen de afrondingsmarge.":"Controleer de formule, eenheden en eventuele omzettingen."};
}
export function parseDutchNumber(text){
 if(typeof text!=="string"||!/^[-+]?(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(text.trim()))return null;
 const number=Number(text.trim().replace(",","."));
 return Number.isFinite(number)?number:null;
}
export const CASES=Object.freeze([
 {id:"massa",title:"Energiedichtheid per massa",prompt:"Een opslagmodule van 5,0 kg bevat 2,5 MJ energie. Bereken de energiedichtheid in MJ/kg.",expected:0.5,unit:"MJ/kg",explanation:"2,5 MJ ÷ 5,0 kg = 0,50 MJ/kg."},
 {id:"volume",title:"Energiedichtheid per volume",prompt:"Een energiedrager bevat 12 MJ in een volume van 4,0 L. Bereken de energiedichtheid in MJ/L.",expected:3,unit:"MJ/L",explanation:"12 MJ ÷ 4,0 L = 3,0 MJ/L."},
 {id:"rendement",title:"Rendement",prompt:"Een apparaat krijgt 200 MJ en levert 130 MJ nuttige energie. Bereken het rendement in procenten.",expected:65,unit:"%",explanation:"130/200 × 100% = 65%."},
 {id:"keten",title:"Ketenrendement",prompt:"Elektrolyse heeft 65% rendement en een brandstofcel 45%. Bereken het totale rendement in procenten.",expected:29.25,unit:"%",explanation:"0,65 × 0,45 × 100% = 29,25%."},
 {id:"kwh",title:"Energie omrekenen",prompt:"Reken 2,0 kWh om naar MJ.",expected:7.2,unit:"MJ",explanation:"1 kWh = 3,6 MJ; dus 2,0 × 3,6 = 7,2 MJ."}
]);
