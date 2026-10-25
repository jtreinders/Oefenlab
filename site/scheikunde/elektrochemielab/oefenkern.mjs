/**
 * Elektrochemielab 6 vwo — redox- en spanningsopgaven, fase 4b.
 * Toets functies apart van invoervelden of DOM. Alle potentialen in V.
 */
import {COUPLES,halfReaction,checkHalfReaction,galvanicCell} from "./redoxkern.mjs";

export const DANIELL_EXERCISES=Object.freeze([
 {id:"oxidatie",skill:"halfreactie",instruction:"Stel de oxidatiehalfreactie bij de zinkelektrode op.",couple:"Zn2_Zn",direction:"oxidation"},
 {id:"reductie",skill:"halfreactie",instruction:"Stel de reductiehalfreactie bij de koperelektrode op.",couple:"Cu2_Cu",direction:"reduction"},
 {id:"anode",skill:"elektroden",instruction:"Welk metaal is de anode van de stroomleverende Daniellcel?",answer:"Zn",explanation:"Oxidatie gebeurt bij Zn: Zn → Zn²⁺ + 2 e⁻."},
 {id:"kathode",skill:"elektroden",instruction:"Welk metaal is de kathode van de stroomleverende Daniellcel?",answer:"Cu",explanation:"Reductie gebeurt bij Cu: Cu²⁺ + 2 e⁻ → Cu."},
 {id:"spanning",skill:"standaardspanning",instruction:"Bereken E°cel met standaardreductiepotentialen.",couples:["Zn2_Zn","Cu2_Cu"],expected:1.10,unit:"V"}
]);

/** Reactie als gestructureerde geselecteerde species en gehele coëfficiënten. */
export function assessHalfReaction({couple,direction,left,right}){
  const checked=checkHalfReaction({left,right},couple,direction);
  return {correct:checked.correct,feedback:checked.feedback,
    expected:halfReaction(couple,direction)};
}

/** Drie afzonderlijke tussenstappen; hints laten de uitkomst niet vooraf zien. */
export function voltageSteps(firstId="Zn2_Zn",secondId="Cu2_Cu"){
  const cell=galvanicCell(firstId,secondId);
  return {
    oxidator:cell.cathode.couple,
    reductor:cell.anode.couple,
    E0oxidator:COUPLES[cell.cathode.couple].E0,
    E0reductor:COUPLES[cell.anode.couple].E0,
    E0cell:cell.E0,
    formula:"E°cel = E°(oxidator) − E°(reductor)"
  };
}
export function assessVoltage({oxidator,reductor,E0oxidator,E0reductor,E0cell},first="Zn2_Zn",second="Cu2_Cu"){
  const e=voltageSteps(first,second);
  const approximate=(a,b)=>typeof a==="number"&&Number.isFinite(a)&&Math.abs(a-b)<0.005;
  const parts={
    oxidator:oxidator===e.oxidator,
    reductor:reductor===e.reductor,
    E0oxidator:approximate(E0oxidator,e.E0oxidator),
    E0reductor:approximate(E0reductor,e.E0reductor),
    E0cell:approximate(E0cell,e.E0cell)
  };
  const feedback={
    oxidator:parts.oxidator?"Correct.":"De oxidator wordt gereduceerd aan de kathode. Kies het koppel met de hoogste E°.",
    reductor:parts.reductor?"Correct.":"De reductor wordt geoxideerd aan de anode. Kies het koppel met de laagste E°.",
    E0oxidator:parts.E0oxidator?"Correct.":"Neem de standaardREDUCTIEpotentiaal van het oxidatorkoppel, inclusief voorteken.",
    E0reductor:parts.E0reductor?"Correct.":"Neem de standaardREDUCTIEpotentiaal van het reductorkoppel, inclusief voorteken.",
    E0cell:parts.E0cell?"Correct.":"Trek de reductiepotentiaal van de reductor af van die van de oxidator. Let op min min."
  };
  return {parts,feedback,correct:Object.values(parts).every(Boolean),expected:e};
}
/** Parse van leerlinginvoer met komma en optioneel V, zonder eval of afrondingsbias. */
export function parseVoltage(input){
  if(typeof input!=="string"||!/^[-+]?\s*\d+(?:[,.]\d+)?\s*(?:V)?\s*$/i.test(input.trim()))
    return {valid:false,value:null};
  const value=Number(input.replace(/v/ig,"").replace(",",".").replace(/\s+/g,""));
  return {valid:Number.isFinite(value),value:Number.isFinite(value)?value:null};
}
