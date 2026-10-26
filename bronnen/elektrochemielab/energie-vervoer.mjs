/** Zelfstandige vervoercasus geïnspireerd op het rekentype van voorbeeld 18.4.
 * Alle waarden zijn fictieve opgavegegevens, geen werkelijke voertuigvergelijking.
 */
export const TRANSPORT_CASE=Object.freeze({
  requiredMJ:360,
  fuels:Object.freeze([
    {id:"hydrogen",label:"Waterstof",energyMJkg:120,densityKgL:0.040,efficiency:0.50},
    {id:"petrol",label:"Benzine",energyMJkg:44,densityKgL:0.74,efficiency:0.25}
  ])
});
export function fuelNeeds({requiredMJ,energyMJkg,densityKgL,efficiency}){
 for(const n of [requiredMJ,energyMJkg,densityKgL,efficiency])if(typeof n!=="number"||!Number.isFinite(n)||n<=0)throw new RangeError("Gebruik positieve, eindige gegevens.");
 if(efficiency>1)throw new RangeError("Rendement kan niet groter zijn dan 100%.");
 const chemicalMJ=requiredMJ/efficiency;
 const massKg=chemicalMJ/energyMJkg;
 return {chemicalMJ,massKg,volumeL:massKg/densityKgL};
}
export function transportComparison(data=TRANSPORT_CASE){
 return data.fuels.map(f=>({...f,...fuelNeeds({requiredMJ:data.requiredMJ,...f})}));
}
