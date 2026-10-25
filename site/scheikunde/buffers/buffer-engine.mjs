/** Ideale monoprotische zuur-base-evenwichten met waterautoprotolyse en ladingsbalans.
 * Geen activiteitscorrecties; concentraties mol/L, hoeveelheden mol, volume L.
 */
// pKz uit de door de gebruiker aangeleverde BINAS tabel 49, T=298 K.
// pKz stuurt de solver; Kz=10^(-pKz). Tabel-Kz is apart afgerond, zie bronwaarden.mjs.
// Polyprotische systemen: volledige verdeling van zuur-basevormen binnen een gesloten ideaal watermodel.
// Koolzuursysteem bevat geen gasuitwisseling met CO2 in de atmosfeer.
export const PAIRS = Object.freeze({
  azijn:{name:'Ethaanzuur / ethanoaat',acid:'CH₃COOH',base:'CH₃COO⁻',pKa:4.76,kind:'anion',shape:'CH3-COOH',poly:false},
  methaan:{name:'Methaanzuur / methanoaat',acid:'HCOOH',base:'HCOO⁻',pKa:3.75,kind:'anion',shape:'H-COOH',poly:false},
  melk:{name:'Melkzuur / lactaat',acid:'CH₃CH(OH)COOH',base:'CH₃CH(OH)COO⁻',pKa:3.86,kind:'anion',shape:'CH3-CH(OH)-COOH',poly:false},
  benzo:{name:'Benzoëzuur / benzoaat',acid:'C₆H₅COOH',base:'C₆H₅COO⁻',pKa:4.20,kind:'anion',shape:'C6H5-COOH',poly:false},
  ammonium:{name:'Ammonium / ammoniak',acid:'NH₄⁺',base:'NH₃',pKa:9.25,kind:'cation',shape:'NH4+',poly:false},
  fosfaat2:{name:'Diwaterstoffosfaat / waterstoffosfaat',acid:'H₂PO₄⁻',base:'HPO₄²⁻',pKa:7.21,kind:'anion',shape:'H2PO4-',poly:true},
  fosfaat3:{name:'Waterstoffosfaat / fosfaat',acid:'HPO₄²⁻',base:'PO₄³⁻',pKa:12.32,kind:'anion',shape:'HPO4(2-)',poly:true},
  carbonaat:{name:'Waterstofcarbonaat / carbonaat',acid:'HCO₃⁻',base:'CO₃²⁻',pKa:10.33,kind:'anion',shape:'HCO3-',poly:true}
});
const KW = 1e-14;
// Hulpevenwichten uit dezelfde tabel; CO2(aq)/H2CO3 is een gecombineerde soort.
const SYSTEMS = Object.freeze({
  phosphate: {pKas:[2.16,7.21,12.32],charges:[0,-1,-2,-3]},
  carbonate: {pKas:[6.35,10.33],charges:[0,-1,-2]} // pKz1 SCHIJNBAAR: CO2(aq)+H2CO3 samengenomen
});
const POLY_LINK = Object.freeze({
  fosfaat2: {system:'phosphate',acidIndex:1},
  fosfaat3: {system:'phosphate',acidIndex:2},
  carbonaat: {system:'carbonate',acidIndex:1}
});
function fractions(H, pKas){
  // log-gewichten voorkomen onder- of overloop bij zeer zure/basische oplossingen.
  const logs=[0];
  for(const pKa of pKas) logs.push(logs.at(-1)-pKa*Math.LN10-Math.log(H));
  const peak=Math.max(...logs), w=logs.map(v=>Math.exp(v-peak)), z=w.reduce((a,b)=>a+b,0);
  return w.map(v=>v/z);
}

const requirePositive = (v, name) => { if (!Number.isFinite(v) || v <= 0) throw new RangeError(`${name} moet positief en eindig zijn`); };
const requireNonnegative = (v, name) => { if (!Number.isFinite(v) || v < 0) throw new RangeError(`${name} mag niet negatief zijn`); };
export function createBuffer({pair='azijn', concentration=.2, volume=.2, baseFraction=.5}={}) {
  if (!PAIRS[pair]) throw new RangeError('Onbekend bufferpaar');
  requirePositive(concentration,'Concentratie'); requirePositive(volume,'Volume');
  if (!Number.isFinite(baseFraction)||baseFraction<0||baseFraction>1) throw new RangeError('Ongeldige molfractie');
  const nTotal=concentration*volume, nBase=nTotal*baseFraction, nAcid=nTotal-nBase;
  requirePositive(nTotal,'Totale hoeveelheid');
  // De zout-tegenionen zijn onderdeel van de oorspronkelijke bereiding.
  return {pair, nTotal, volume, nBaseInitial:nBase, nAcidInitial:nAcid, strongAcid:0, strongBase:0};
}
export function addReagent(s, reagent, amount) {
  if (!s || !PAIRS[s.pair]) throw new TypeError('Ongeldige toestand');
  requirePositive(amount,'Toegevoegde hoeveelheid');
  const next={...s};
  if(reagent==='acid') next.strongAcid+=amount;
  else if(reagent==='base') next.strongBase+=amount;
  else if(reagent==='water') next.volume+=amount;
  else throw new RangeError('Onbekende toevoeging');
  return next;
}
export function evaluate(s) {
  if (!s || !PAIRS[s.pair]) throw new TypeError('Ongeldige toestand');
  requirePositive(s.volume,'Volume');requirePositive(s.nTotal,'Totale hoeveelheid');
  for(const key of ['nAcidInitial','nBaseInitial','strongAcid','strongBase']) requireNonnegative(s[key],key);
  if(Math.abs((s.nAcidInitial+s.nBaseInitial)/s.nTotal-1)>1e-12) throw new RangeError('Beginhoeveelheden voldoen niet aan de massabalans');
  const pair=PAIRS[s.pair], ka=10**(-pair.pKa), ct=s.nTotal/s.volume;
  requirePositive(ct,'Totale concentratie');
  const link=POLY_LINK[s.pair];
  const system=link?SYSTEMS[link.system]:null;
  // Bij bereiding van zouten worden tegenionen meegeteld in de ladingsbalans.
  // AcidIndex is de HZ-vorm; acidIndex+1 de geconjugeerde Z-vorm.
  const spectatorMoles=system
    ? -(s.nAcidInitial*system.charges[link.acidIndex]+s.nBaseInitial*system.charges[link.acidIndex+1])
        +s.strongBase-s.strongAcid
    : (pair.kind==='anion'?s.nBaseInitial:0)+s.strongBase
        -(pair.kind==='cation'?s.nAcidInitial:0)-s.strongAcid;
  const chargeWeak=(H)=>{
    if(system){const f=fractions(H,system.pKas);return ct*f.reduce((sum,x,i)=>sum+x*system.charges[i],0);}
    const alpha=ka/(H+ka);
    return pair.kind==='anion'?-ct*alpha:ct*(1-alpha);
  };
  const q=(H)=>H-KW/H+spectatorMoles/s.volume+chargeWeak(H);
  if(!Number.isFinite(spectatorMoles/s.volume)) throw new RangeError('Concentratie tegenionen buiten numeriek bereik');
  let lo=-300,hi=300;
  if(!(q(10**lo)<0&&q(10**hi)>0)) throw new RangeError('Evenwicht buiten numeriek bereik');
  for(let i=0;i<185;i++) {const mid=(lo+hi)/2;if(q(10**mid)>0) hi=mid;else lo=mid;}
  const H=10**((lo+hi)/2),pH=-Math.log10(H);
  const distributions=system?fractions(H,system.pKas):null;
  const acid=system?ct*distributions[link.acidIndex]:ct*H/(ka+H);
  const base=system?ct*distributions[link.acidIndex+1]:ct*ka/(ka+H);
  const nBaseNominal=s.nBaseInitial+s.strongBase-s.strongAcid;
  const nAcidNominal=s.nTotal-nBaseNominal;
  const approximateValid=nBaseNominal>0&&nAcidNominal>0;
  const approximation=approximateValid?pair.pKa+Math.log10(nBaseNominal/nAcidNominal):null;
  const ratio=acid>0?base/acid:Infinity;
  return {pH,H,OH:KW/H,acid,base,acidMoles:acid*s.volume,baseMoles:base*s.volume,
    ratio,approximation,approximateValid,
    approximationReliable:approximateValid&&Math.abs(approximation-pH)<=.05,
    bufferRegion:approximateValid&&ratio>=.1&&ratio<=10,
    ideal:true,chargeResidual:q(H),volume:s.volume,
    otherSpecies:system?distributions.map((f,i)=>({charge:system.charges[i],concentration:ct*f,index:i})) : [],
    modelNote:system?(link.system==='carbonate'?'Gesloten koolzuursysteem: de eerste vorm staat voor CO₂(aq) + H₂CO₃ samen; pKz₁ = 6,35 is een schijnbare waarde. Geen CO₂-uitwisseling met de lucht.':'Fosfaatsysteem: alle drie protolysestappen meegenomen.'):'Monoprotisch model'
  };
}
