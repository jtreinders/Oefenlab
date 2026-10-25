/**
 * Elektrochemielab 6 vwo — energietransitie.
 * Waarden worden als casusgegevens aangeleverd; geen actuele prestatieclaims.
 * Productiescope: energiekwaliteit, centrales, CO2 en beargumenteren.
 */
export const STEPS=Object.freeze([
 {title:"Waarom een energietransitie?",explanation:"De overgang naar andere energiebronnen en dragers verandert hoe energie wordt opgewekt, opgeslagen en gebruikt. Vergelijk steeds het volledige proces.",prompt:"Leg het verschil uit tussen energiebron en energiedrager."},
 {title:"Elektriciteitscentrale",explanation:"Bij een thermische centrale wordt warmte omgezet in mechanische energie en vervolgens in elektrische energie. Niet alle toegevoerde energie wordt nuttige elektriciteit.",prompt:"In welke energievormen wordt de energie achtereenvolgens omgezet?"},
 {title:"STEG-centrale",explanation:"Een STEG-centrale gebruikt een gasturbine en benut restwarmte om stoom voor een stoomturbine te maken. Zo wordt meer beschikbare energie nuttig ingezet.",prompt:"Waarom kan warmtebenutting het totale rendement verhogen?"},
 {title:"CO₂ verminderen",explanation:"Mogelijke routes zijn minder fossiele brandstof verbranden, elektriciteit met lage directe CO₂-uitstoot produceren, efficiënter omgaan met energie en CO₂ afvangen. Kijk ook naar productie en transport.",prompt:"Welke nadelen kunnen ontstaan als je alleen de uitstoot tijdens gebruik vergelijkt?"},
 {title:"Energiedragers kiezen",explanation:"Elektriciteit, waterstof en batterijen hebben andere eigenschappen. Denk aan omzettingsverlies, massa, volume, infrastructuur, veiligheid en grondstoffen.",prompt:"Waarom is één eigenschap onvoldoende om de beste energiedrager te bepalen?"},
 {title:"Een onderbouwde conclusie",explanation:"Benoem de toepassing, noem de belangrijkste criteria, gebruik de gegeven berekeningen en bespreek beperkingen van je gegevens.",prompt:"Formuleer je conclusie met een afweging en minstens één onzekerheid."}
]);

export function chainResult(stages){
 if(!Array.isArray(stages)||!stages.length)throw new RangeError("Geen omzettingen.");
 let product=1;
 for(const x of stages){
  if(typeof x!=="number"||!Number.isFinite(x)||x<0||x>1)throw new RangeError("Rendement buiten bereik.");
  product*=x;
 }
 return product;
}
export function carbonImpact({activity,emissionFactor}){
 for(const n of [activity,emissionFactor])
  if(typeof n!=="number"||!Number.isFinite(n)||n<0)throw new RangeError("Gebruik geldige niet-negatieve data.");
 return activity*emissionFactor;
}
export function compareScenarios(a,b){
 const required=["energyInputMJ","usefulEnergyMJ","emissionsKg"];
 for(const system of [a,b]){
  for(const key of required)if(typeof system?.[key]!=="number"||!Number.isFinite(system[key])||system[key]<0)
    throw new RangeError("Ontbrekende of ongeldige casusdata: "+key);
  if(system.energyInputMJ<=0||system.usefulEnergyMJ>system.energyInputMJ)
    throw new RangeError("Ongeldige energiebalans.");
 }
 return {
  a:{efficiency:a.usefulEnergyMJ/a.energyInputMJ,emissionsPerUsefulMJ:a.usefulEnergyMJ? a.emissionsKg/a.usefulEnergyMJ:null},
  b:{efficiency:b.usefulEnergyMJ/b.energyInputMJ,emissionsPerUsefulMJ:b.usefulEnergyMJ? b.emissionsKg/b.usefulEnergyMJ:null}
 };
}
export function assessArgument({application,criteria,conclusion,uncertainty}){
 const criterionSet=new Set((Array.isArray(criteria)?criteria:[]).filter(x=>typeof x==="string"&&x.trim()));
 const parts={
  application:typeof application==="string"&&application.trim().length>=10,
  criteria:criterionSet.size>=2,
  conclusion:typeof conclusion==="string"&&conclusion.trim().length>=30,
  uncertainty:typeof uncertainty==="string"&&uncertainty.trim().length>=15
 };
 return {complete:Object.values(parts).every(Boolean),parts,
  explanation:"Deze controle beoordeelt alleen of de argumentatieonderdelen aanwezig zijn, niet of de conclusie vakinhoudelijk klopt. Een docent of inhoudelijke rubric blijft nodig."};
}
export const CASE=Object.freeze({
 label:"Fictieve vergelijking, uitsluitend voor rekenen",
 scenarioA:{name:"Route A",energyInputMJ:100,usefulEnergyMJ:60,emissionsKg:8},
 scenarioB:{name:"Route B",energyInputMJ:100,usefulEnergyMJ:45,emissionsKg:3},
 note:"De cijfers zijn verzonnen om afwegen te oefenen; ze zeggen niets over een echte technologie."
});
