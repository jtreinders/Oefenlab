/** Vergelijk alleen volledig opgegeven fictieve scenario's, geen materiaalclaims. */
export const STORAGE_OPTIONS=Object.freeze([
 {id:"a",name:"Opslag A",inputMJ:10,returnedMJ:8,massKg:20,volumeL:16},
 {id:"b",name:"Opslag B",inputMJ:10,returnedMJ:6,massKg:8,volumeL:12},
 {id:"c",name:"Opslag C",inputMJ:10,returnedMJ:7,massKg:14,volumeL:5}
]);
export function compareStorage(options=STORAGE_OPTIONS){
 if(!Array.isArray(options)||!options.length)throw new RangeError("Geen opslagmethoden.");
 return options.map(o=>{
  for(const k of ["inputMJ","returnedMJ","massKg","volumeL"])
   if(typeof o[k]!=="number"||!Number.isFinite(o[k])||o[k]<=0)throw new RangeError("Ongeldige casusgegevens.");
  if(o.returnedMJ>o.inputMJ)throw new RangeError("Teruggeleverde energie groter dan invoer.");
  return {...o,efficiencyPercent:100*o.returnedMJ/o.inputMJ,specificMJkg:o.returnedMJ/o.massKg,volumetricMJL:o.returnedMJ/o.volumeL};
 });
}
