/** Gestructureerde PEM-redeneringen, chemische feiten voor het bestaande PEM-model. */
export const PEM_PREDICTIONS=Object.freeze([
 {id:"fuel-stop",question:"De toevoer van H₂ stopt terwijl O₂ beschikbaar blijft. Wat gebeurt er met de stroom die de brandstofcel kan blijven leveren?",options:["De stroomlevering houdt uiteindelijk op.","De stroom blijft onbeperkt gelijk.","De cel gaat vanzelf opladen."],answer:0,explanation:"Zonder voortdurende aanvoer van H₂ kan de oxidatie aan de anode niet blijven doorgaan. De elektronenstroom houdt uiteindelijk op."},
 {id:"membrane",question:"Waarom moeten H⁺-ionen door het PEM-membraan kunnen bewegen, terwijl elektronen via de buitenkring gaan?",options:["Voor ladingsbalans; de elektronen leveren via de buitenkring elektrische energie.","Omdat H⁺ zelf elektronen door het membraan meeneemt.","Omdat het membraan waterstofgas en zuurstof altijd direct laat mengen."],answer:0,explanation:"Het protongeleidende membraan biedt een ionenpad voor de ladingsbalans en scheidt de reactiezijden; elektronen moeten via de uitwendige stroomkring lopen."},
 {id:"cathode",question:"Welke deeltjes zijn bij de kathode nodig om water te vormen?",options:["O₂, H⁺ en e⁻.","Alleen H₂.","Alleen elektronen."],answer:0,explanation:"Aan de kathode: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O."}
]);
export const PEM_HALF_REACTIONS=Object.freeze({anode:"2 H₂ → 4 H⁺ + 4 e⁻",cathode:"O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O",total:"2 H₂ + O₂ → 2 H₂O"});
export function checkPrediction(id,choice){
 const item=PEM_PREDICTIONS.find(x=>x.id===id);
 if(!item)throw new RangeError("Onbekende voorspelling.");
 if(!Number.isInteger(choice)||choice<0||choice>=item.options.length) return {correct:false,feedback:"Kies één antwoord."};
 return {correct:choice===item.answer,feedback:choice===item.answer?item.explanation:"Controleer welk deeltje waar reageert en hoe lading wordt getransporteerd."};
}
export function checkPEMAssembly({anode,cathode,total}){
 const parts={anode:anode===PEM_HALF_REACTIONS.anode,cathode:cathode===PEM_HALF_REACTIONS.cathode,total:total===PEM_HALF_REACTIONS.total};
 return {correct:Object.values(parts).every(Boolean),parts,feedback:parts.anode&&parts.cathode&&!parts.total?"Tel de halfreacties op en streep 4 H⁺ en 4 e⁻ links en rechts weg.":Object.values(parts).every(Boolean)?"Correct: de tussenproducten verdwijnen bij optelling.":"Controleer oxidatie aan de anode, reductie aan de kathode en behoud van atomen en lading."};
}
