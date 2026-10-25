/* PEM-reacties met vrije invoer. Dit is een beperkte parser voor H2, O2, H+, H2O en e-,
   geen algemene parser voor het periodiek systeem. */
const formulas={H2:{H:2,O:0,charge:0},O2:{H:0,O:2,charge:0},Hplus:{H:1,O:0,charge:1},H2O:{H:2,O:1,charge:0},electron:{H:0,O:0,charge:-1}};
function parseTerm(raw){
 const m=raw.trim().match(/^([1-9][0-9]*)?\s*(H2O|H2|O2|H\+|e-)$/i);
 if(!m)throw new Error("Gebruik H2, O2, H+, H2O of e- met eventueel een gehele coëfficiënt.");
 const name={h2:"H2",o2:"O2",h2o:"H2O","h+":"Hplus","e-":"electron"}[m[2].toLowerCase()];
 const count=m[1]?Number(m[1]):1;
 if(!Number.isSafeInteger(count)||count>10000)throw new Error("Gebruik gehele coëfficiënten van 1 tot en met 10000.");
 return {name,count};
}
function parseSide(raw){
 // Splits alleen bij plustekens die een nieuwe reactieterm scheiden, niet bij H+.
 const tokens=raw.trim().split(/\s+\+\s+/);
 if(!tokens.length||tokens.some(t=>!t.trim()))throw new Error("Een reactiezijde ontbreekt.");
 return tokens.map(parseTerm);
}
export function parsePEMReaction(input){
 if(typeof input!=="string"||input.length>250)throw new Error("Voer een korte reactievergelijking in.");
 const normalized=input.replace(/[₀-₉]/g,c=>String("₀₁₂₃₄₅₆₇₈₉".indexOf(c))).replace(/⁺/g,"+").replace(/⁻/g,"-").replace(/→|⟶|⇒/g,"->").replace(/−/g,"-").replace(/\s*\(aq\)|\s*\(g\)|\s*\(l\)/gi,"").trim();
 const sides=normalized.split(/\s*->\s*/);
 if(sides.length!==2||!sides[0]||!sides[1])throw new Error("Gebruik een reactiepijl: -> of →.");
 return {left:parseSide(sides[0]),right:parseSide(sides[1])};
}
const expected={
 anode:{left:{H2:1},right:{Hplus:2,electron:2}},
 cathode:{left:{O2:1,Hplus:4,electron:4},right:{H2O:2}},
 total:{left:{H2:2,O2:1},right:{H2O:2}}
};
function tally(terms){
 const out={};let H=0,O=0,charge=0;
 for(const t of terms){out[t.name]=(out[t.name]||0)+t.count;H+=formulas[t.name].H*t.count;O+=formulas[t.name].O*t.count;charge+=formulas[t.name].charge*t.count}
 return {out,H,O,charge};
}
function matches(actual,target,factor){
 const names=new Set([...Object.keys(actual),...Object.keys(target)]);
 return [...names].every(k=>(actual[k]||0)===(target[k]||0)*factor);
}
export function assessFreePEMReaction(kind,input){
 if(!Object.hasOwn(expected,kind))throw new RangeError("Onbekend PEM-reactietype.");
 let parsed;try{parsed=parsePEMReaction(input)}catch(e){return {correct:false,reason:"syntax",feedback:e.message}}
 const a=tally(parsed.left),b=tally(parsed.right);
 if(a.H!==b.H||a.O!==b.O)return {correct:false,reason:"atoms",feedback:`De atoomaantallen zijn niet gelijk: H links ${a.H}, rechts ${b.H}; O links ${a.O}, rechts ${b.O}. Pas de coëfficiënten aan; verander geen formules.`};
 if(a.charge!==b.charge)return {correct:false,reason:"charge",feedback:"Controleer de totale elektrische lading aan beide kanten; elektronen hebben lading -1. Voeg de ontbrekende elektronen of protonen toe en controleer opnieuw."};
 const ref=expected[kind];const anchor=Object.keys(ref.left)[0];const factor=(a.out[anchor]||0)/ref.left[anchor];
 if(!factor||!matches(a.out,ref.left,factor)||!matches(b.out,ref.right,factor))
 return {correct:false,reason:"reaction",feedback:"De vergelijking is wel in balans, maar niet de gevraagde PEM-reactie. Controleer de reactierichting en stoffen."};
 return {correct:true,reason:"correct",feedback:"Juist: stoffen, reactierichting, atomen en lading kloppen."};
}
