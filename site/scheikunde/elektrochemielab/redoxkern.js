/**
 * Elektrochemielab — inhoudelijke kern fase 3.
 * Onafhankelijk van de DOM, grafische engine en oefenlogica.
 * Alle potentialen zijn STANDAARDREDUCTIEpotentialen bij 298 K (Binas tabel 48).
 * Geen voorspelling van echte celspanning buiten standaardomstandigheden.
 */
export const SPECIES = Object.freeze({
  Zn: {label:"Zn(s)", atoms:{Zn:1}, charge:0},
  Zn2: {label:"Zn²⁺(aq)", atoms:{Zn:1}, charge:2},
  Cu: {label:"Cu(s)", atoms:{Cu:1}, charge:0},
  Cu2: {label:"Cu²⁺(aq)", atoms:{Cu:1}, charge:2},
  electron: {label:"e⁻", atoms:{}, charge:-1},
  K: {label:"K⁺(aq)", atoms:{K:1}, charge:1},
  Cl: {label:"Cl⁻(aq)", atoms:{Cl:1}, charge:-1}
});

const deepFreeze=o=>{
  if(o && typeof o==="object" && !Object.isFrozen(o)){
    for(const v of Object.values(o)) deepFreeze(v);
    Object.freeze(o);
  }
  return o;
};

export const COUPLES = deepFreeze({
  Zn2_Zn: {oxidized:"Zn2", reduced:"Zn", electrons:2, E0:-0.76},
  Cu2_Cu: {oxidized:"Cu2", reduced:"Cu", electrons:2, E0:0.34}
});

// Een reactieterm is {species:"Zn", count:1}. Elektronen moeten afzonderlijk staan.
const requireTerms = terms=>{
  if(!Array.isArray(terms)||terms.length===0) throw new TypeError("Reactiezijde ontbreekt.");
  for(const term of terms){
    if(!term || !Object.hasOwn(SPECIES,term.species) ||
       !Number.isSafeInteger(term.count) || term.count<1)
      throw new TypeError("Ongeldige reactieterm of coëfficiënt.");
  }
};

export function balance(reaction){
  if(!reaction || typeof reaction!=="object") throw new TypeError("Reactie ontbreekt.");
  requireTerms(reaction.left); requireTerms(reaction.right);
  const tally=side=>{
    const atoms={}; let charge=0, electrons=0;
    for(const {species,count} of side){
      const s=SPECIES[species];
      charge += count*s.charge;
      if(species==="electron") electrons+=count;
      for(const [atom,n] of Object.entries(s.atoms))
        atoms[atom]=(atoms[atom]||0)+count*n;
    }
    return {atoms,charge,electrons};
  };
  const a=tally(reaction.left), b=tally(reaction.right);
  const keys=new Set([...Object.keys(a.atoms),...Object.keys(b.atoms)]);
  const atomBalance=[...keys].every(k=>(a.atoms[k]||0)===(b.atoms[k]||0));
  return {
    atoms:atomBalance, charge:a.charge===b.charge,
    electronsLeft:a.electrons,electronsRight:b.electrons,
    valid:atomBalance&&a.charge===b.charge
  };
}

const sameTerms=(actual,expected)=>{
  const sums=arr=>arr.reduce((s,{species,count})=>(s[species]=(s[species]||0)+count,s),{});
  const a=sums(actual), b=sums(expected);
  return Object.keys(a).length===Object.keys(b).length &&
    Object.keys(a).every(k=>a[k]===b[k]);
};

export function halfReaction(coupleId, direction){
  const c=COUPLES[coupleId];
  if(!c) throw new RangeError("Onbekend redoxkoppel.");
  if(direction!=="oxidation"&&direction!=="reduction")
    throw new RangeError("Richting moet oxidation of reduction zijn.");
  const reduced={species:c.reduced,count:1}, oxidized={species:c.oxidized,count:1};
  const e={species:"electron",count:c.electrons};
  return direction==="oxidation"
    ? {left:[reduced],right:[oxidized,e]}
    : {left:[oxidized,e],right:[reduced]};
}

export function checkHalfReaction(reaction,coupleId,direction){
  const chemical=balance(reaction);
  const expected=halfReaction(coupleId,direction);
  const standardForm=sameTerms(reaction.left,expected.left)&&sameTerms(reaction.right,expected.right);
  return {...chemical,correct:chemical.valid&&standardForm,
    feedback:!chemical.atoms?"Aantal atomen klopt niet.":
      !chemical.charge?"Totale elektrische lading klopt niet.":
      !standardForm?"Halfreactie past niet bij dit redoxkoppel en de gevraagde richting.":"Halfreactie klopt."};
}

export function galvanicCell(firstId,secondId){
  const a=COUPLES[firstId], b=COUPLES[secondId];
  if(!a||!b) throw new RangeError("Onbekend redoxkoppel.");
  if(firstId===secondId) throw new RangeError("Gebruik twee verschillende redoxkoppels.");
  if(a.E0===b.E0) throw new RangeError("Geen spontane richting uit gelijke standaardpotentialen.");
  const cathode=a.E0>b.E0 ? firstId:secondId;
  const anode=cathode===firstId?secondId:firstId;
  const E0=COUPLES[cathode].E0-COUPLES[anode].E0;
  return deepFreeze({
    anode:{couple:anode,polarity:"negative",reaction:halfReaction(anode,"oxidation")},
    cathode:{couple:cathode,polarity:"positive",reaction:halfReaction(cathode,"reduction")},
    electronFlow:"anode-to-cathode",
    conventionalCurrent:"cathode-to-anode",
    E0,standardConditions:true
  });
}

export function daniellCell(){
  const c=galvanicCell("Zn2_Zn","Cu2_Cu");
  return {
    ...c, total:{
      left:[{species:"Zn",count:1},{species:"Cu2",count:1}],
      right:[{species:"Zn2",count:1},{species:"Cu",count:1}]
    },
    bridge:{
      electrolyte:"KCl",
      anionsToward:"anode",cationsToward:"cathode",
      explanation:"Cl⁻ compenseert de extra positieve lading in de zinkhalfcel; K⁺ compenseert het tekort aan positieve lading in de koperhalfcel."
    },
    change:{
      zincElectrodeMass:"decreases",copperElectrodeMass:"increases",
      zincIonConcentration:"increases",copperIonConcentration:"decreases"
    }
  };
}

/** Simulatieproces alleen als zowel draad als zoutbrug zijn aangesloten. */
export function circuitState({wireConnected=false,bridgeConnected=false}={}){
  if(typeof wireConnected!=="boolean"||typeof bridgeConnected!=="boolean")
    throw new TypeError("Schakeltoestanden moeten booleans zijn.");
  return {
    continuousCurrent:wireConnected&&bridgeConnected,
    electronPath:wireConnected?"external-wire":"disconnected",
    ionPath:bridgeConnected?"salt-bridge":"disconnected"
  };
}

/** UI-getal afronden, zonder de interne waarde te veranderen. */
export const formatVoltage=value=>{
  if(!Number.isFinite(value)) throw new TypeError("Spanning is geen getal.");
  return value.toFixed(2).replace(".",",")+" V";
};
