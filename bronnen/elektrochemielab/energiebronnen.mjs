/**
 * Elektrochemielab 6 vwo — fase 5, accu's en brandstofcellen.
 * Didactische classificatie en reacties voor opladen/ontladen.
 * Model: geen voorspelling van laadcurve, spanning of veroudering.
 */
export const SYSTEMS=Object.freeze({
  primary:{
    title:"Niet-oplaadbare batterij",
    reversible:false,
    fuelSuppliedContinuously:false,
    description:"Chemische energie is in de cel opgeslagen. De bedoelde celreactie is bij normaal gebruik niet praktisch omkeerbaar."
  },
  secondary:{
    title:"Oplaadbare accu",
    reversible:true,
    fuelSuppliedContinuously:false,
    description:"Ontladen levert elektrische energie; opladen kost elektrische energie en drijft de omgekeerde netto celreactie aan."
  },
  fuelCell:{
    title:"Waterstofbrandstofcel",
    reversible:false,
    fuelSuppliedContinuously:true,
    description:"Waterstof en zuurstof worden tijdens gebruik aangevoerd. De reactie levert elektriciteit zolang brandstof en oxidator worden toegevoerd."
  }
});

/* Waterstof-zuurstofbrandstofcel met zuur elektrolyt of PEM-membraan.
 * Halfreacties niet automatisch hergebruiken bij basisch elektrolyt.
 */
export const PEM=Object.freeze({
  anode:{type:"oxidation",polarity:"negative",label:"2 H₂ → 4 H⁺ + 4 e⁻"},
  cathode:{type:"reduction",polarity:"positive",label:"O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O"},
  total:"2 H₂ + O₂ → 2 H₂O",
  electronPath:"external-circuit",
  protonPath:"membrane",
  oxygenPath:"cathode-feed",
  hydrogenPath:"anode-feed",
  note:"Reacties van een brandstofcel tijdens stroomlevering, met H⁺ als boekhoudkundige notatie. Waterstofionen migreren door het protongeleidende membraan; elektronen gaan via de buitenkring."
});

export function electrodeRoles(mode){
  if(mode!=="discharge" && mode!=="charge")
    throw new RangeError("Toestand moet discharge of charge zijn.");
  // In de Daniellcel is de metaalidentiteit alleen voor ontladen gegeven.
  return mode==="discharge"
    ? {anode:{process:"oxidation",polarity:"negative"},cathode:{process:"reduction",polarity:"positive"}}
    : {anode:{process:"oxidation",polarity:"positive"},cathode:{process:"reduction",polarity:"negative"}};
}

export function classifySystem({rechargeable,continuousFuel}){
  if(typeof rechargeable!=="boolean"||typeof continuousFuel!=="boolean")
    throw new TypeError("Gebruik twee booleans.");
  if(rechargeable && continuousFuel)
    throw new RangeError("Deze eenvoudige indeling bevat geen hybride systemen.");
  return continuousFuel?"fuelCell":rechargeable?"secondary":"primary";
}

export function assessSystem(answer,observations){
  const expected=classifySystem(observations);
  return {correct:answer===expected,expected,feedback:answer===expected?"Correct.":
    expected==="fuelCell"?"De reagentia worden tijdens het bedrijf voortdurend van buitenaf aangevoerd.":
    expected==="secondary"?"Dit systeem kan met elektrische energie opnieuw worden opgeladen.":
    "Dit systeem is niet bedoeld om onder normale gebruiksomstandigheden te worden opgeladen."};
}

/** Leerling bepaalt de werkelijke procestermen. */
export function checkElectrodeRoles(mode,{anodeProcess,cathodeProcess,anodePolarity,cathodePolarity}){
  const expected=electrodeRoles(mode);
  const parts={
    anodeProcess:anodeProcess===expected.anode.process,
    cathodeProcess:cathodeProcess===expected.cathode.process,
    anodePolarity:anodePolarity===expected.anode.polarity,
    cathodePolarity:cathodePolarity===expected.cathode.polarity
  };
  return {correct:Object.values(parts).every(Boolean),parts,expected};
}

export const EXERCISES=Object.freeze([
  {id:"batterij-vs-accu",type:"classification",question:"Een cel wordt na ontladen met elektrische energie weer opgeladen. Welk systeem is dit?",input:{rechargeable:true,continuousFuel:false},answer:"secondary"},
  {id:"brandstof-aanvoer",type:"classification",question:"Waterstof en zuurstof worden tijdens het leveren van stroom voortdurend aangevoerd. Welk systeem is dit?",input:{rechargeable:false,continuousFuel:true},answer:"fuelCell"},
  {id:"anode-ontladen",type:"electrodes",question:"Welk proces vindt bij de anode plaats wanneer een accu stroom levert?",mode:"discharge",answer:"oxidation"},
  {id:"anode-opladen",type:"electrodes",question:"Wat is de polariteit van de anode tijdens elektrolytisch opladen?",mode:"charge",answer:"positive"},
  {id:"pem-kring",type:"explain",question:"Waarom kunnen elektronen niet door het PEM-membraan terug naar de kathode?",answer:"Het membraan geleidt protonen maar geen elektronen; elektronen lopen via de uitwendige stroomkring."}
]);
