/** Fictief ketenmodel: geen actuele rendementclaims of levenscyclusanalyse. */
export const HYDROGEN_CHAIN=Object.freeze({
 inputMJ:100,
 stages:Object.freeze([
  {id:"electrolysis",name:"Elektrolyse",efficiency:0.70},
  {id:"storage",name:"Opslag en transport",efficiency:0.90},
  {id:"fuelcell",name:"Brandstofcel",efficiency:0.50},
  {id:"motor",name:"Elektromotor",efficiency:0.90}
 ]),
 direct:Object.freeze([{id:"battery",name:"Accu en aandrijving",efficiency:0.80}])
});
export function energyFlow(inputMJ,stages){
 if(!Number.isFinite(inputMJ)||inputMJ<=0||!Array.isArray(stages)||!stages.length)throw new RangeError("Gebruik positieve invoer en minstens één omzetting.");
 let current=inputMJ;const steps=stages.map(stage=>{
  if(!stage||!Number.isFinite(stage.efficiency)||stage.efficiency<0||stage.efficiency>1)throw new RangeError("Rendement moet van 0 tot 1 lopen.");
  const input=current;current=input*stage.efficiency;
  return {id:stage.id,name:stage.name,inputMJ:input,outputMJ:current,lossMJ:input-current,efficiency:stage.efficiency};
 });
 return {inputMJ,steps,outputMJ:current,lossMJ:inputMJ-current,efficiency:current/inputMJ};
}
export function compareHydrogenRoute(inputMJ=HYDROGEN_CHAIN.inputMJ,stages=HYDROGEN_CHAIN.stages,direct=HYDROGEN_CHAIN.direct){
 return {hydrogen:energyFlow(inputMJ,stages),direct:energyFlow(inputMJ,direct)};
}
