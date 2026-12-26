// Gedeelde gegevens van de zuur-basestelsels (ideaal model, 25 °C, vaste referentiewaarden).
// Vormen staan van meest naar minst geprotoneerd; lading = lading van die vorm.
// Glycine schrijven we als H₂Gly⁺, HGly (zwitterion) en Gly⁻; citroenzuur als H₃Cit … Cit³⁻.
// `binas`: true = JT heeft de waarden akkoord bevonden (fosfaat en koolzuur: bronnen/buffers/bronwaarden.mjs;
//          de andere op 23-12-2026, #982/#2045). false = nog na te kijken door JT. pKz₁ van zwavelzuur blijft een schatting.
// Let op: scheikunde/verdieping/evenwichtsmodel.js gebruikt fracties, STELSELS en KW uit dit bestand.
export const KW=1e-14;
export const KLEUREN=['#7856bc','#0f7f69','#a8620f','#c2356a'];
export const STELSELS={
 carbonaat:{naam:'koolzuursysteem',pKas:[6.35,10.33],vormen:['CO₂(aq) + H₂CO₃','HCO₃⁻','CO₃²⁻'],formules:['H₂CO₃','HCO₃⁻','CO₃²⁻'],ladingen:[0,-1,-2],binas:true},
 fosfaat:{naam:'fosfaatsysteem',pKas:[2.16,7.21,12.32],vormen:['H₃PO₄','H₂PO₄⁻','HPO₄²⁻','PO₄³⁻'],formules:['H₃PO₄','H₂PO₄⁻','HPO₄²⁻','PO₄³⁻'],ladingen:[0,-1,-2,-3],binas:true},
 oxalaat:{naam:'oxaalzuursysteem',pKas:[1.25,3.81],vormen:['H₂C₂O₄','HC₂O₄⁻','C₂O₄²⁻'],formules:['H₂C₂O₄','HC₂O₄⁻','C₂O₄²⁻'],ladingen:[0,-1,-2],binas:true,bron:'CRC Handbook (84e editie)'},
 sulfiet:{naam:'zwaveligzuursysteem',pKas:[1.85,7.20],vormen:['SO₂(aq) + H₂SO₃','HSO₃⁻','SO₃²⁻'],formules:['H₂SO₃','HSO₃⁻','SO₃²⁻'],ladingen:[0,-1,-2],binas:true,bron:'CRC Handbook (84e editie)'},
 citraat:{naam:'citroenzuursysteem',pKas:[3.13,4.76,6.40],vormen:['H₃Cit','H₂Cit⁻','HCit²⁻','Cit³⁻'],formules:['H₃Cit','H₂Cit⁻','HCit²⁻','Cit³⁻'],ladingen:[0,-1,-2,-3],binas:true,bron:'CRC Handbook (84e editie)'},
 glycine:{naam:'glycine (aminozuur)',pKas:[2.34,9.60],vormen:['H₂Gly⁺','HGly (zwitterion)','Gly⁻'],formules:['H₂Gly⁺','HGly','Gly⁻'],ladingen:[1,0,-1],binas:true,bron:'waarde uit #991'},
 sulfaat:{naam:'zwavelzuursysteem',pKas:[-3,1.99],vormen:['H₂SO₄','HSO₄⁻','SO₄²⁻'],formules:['H₂SO₄','HSO₄⁻','SO₄²⁻'],ladingen:[0,-1,-2],binas:true,bron:'CRC Handbook (pKz₂); pKz₁ is een schatting'}
};
// De amfolyten: stelsel en index van de vorm (niet de eerste en niet de laatste).
// leerpad:false = alleen in Vrij proberen en Uitleg. benadering:false = ½(pKz + pKz) wijkt bij 0,10 mol/L merkbaar af.
export const AMFOLYTEN=[
 {id:'hco3',stelsel:'carbonaat',vorm:1,formule:'HCO₃⁻',naam:'waterstofcarbonaat',zout:'NaHCO₃',kation:1},
 {id:'h2po4',stelsel:'fosfaat',vorm:1,formule:'H₂PO₄⁻',naam:'diwaterstoffosfaat',zout:'NaH₂PO₄',kation:1},
 {id:'hpo4',stelsel:'fosfaat',vorm:2,formule:'HPO₄²⁻',naam:'waterstoffosfaat',zout:'Na₂HPO₄',kation:2},
 {id:'hso3',stelsel:'sulfiet',vorm:1,formule:'HSO₃⁻',naam:'waterstofsulfiet',zout:'NaHSO₃',kation:1},
 {id:'hc2o4',stelsel:'oxalaat',vorm:1,formule:'HC₂O₄⁻',naam:'waterstofoxalaat',zout:'NaHC₂O₄',kation:1,benadering:false},
 {id:'h2cit',stelsel:'citraat',vorm:1,formule:'H₂Cit⁻',naam:'diwaterstofcitraat',zout:'NaH₂Cit',kation:1},
 {id:'hcit',stelsel:'citraat',vorm:2,formule:'HCit²⁻',naam:'waterstofcitraat',zout:'Na₂HCit',kation:2},
 {id:'hgly',stelsel:'glycine',vorm:1,formule:'HGly',naam:'glycine, een aminozuur',zout:'glycine',kation:0},
 {id:'hso4',stelsel:'sulfaat',vorm:1,formule:'HSO₄⁻',naam:'waterstofsulfaat, bijzonder geval',zout:'NaHSO₄',kation:1,benadering:false,leerpad:false}
];
export function amfolyt(id){const a=AMFOLYTEN.find(x=>x.id===id);if(!a)throw RangeError('Onbekende amfolyt');return a}
// Reactie met water. rol 'zuur': H⁺ afstaan; rol 'base': H⁺ opnemen.
export function reactie(id,rol){
 const a=amfolyt(id),s=STELSELS[a.stelsel];if(rol!=='zuur'&&rol!=='base')throw RangeError('Onbekende rol');
 const product=s.formules[a.vorm+(rol==='zuur'?1:-1)],water=rol==='zuur'?'H₃O⁺':'OH⁻';
 return {begin:a.formule,product,water,tekst:`${a.formule} + H₂O ⇌ ${product} + ${water}`};
}
// Kz voor het afstaan van H⁺ (volgende stap) en Kb = Kw/Kz van de vorige stap (opnemen van H⁺).
export function constanten(id){const a=amfolyt(id),p=STELSELS[a.stelsel].pKas;const kz=10**-p[a.vorm],kb=KW/10**-p[a.vorm-1];return {kz,kb,pKzVolgend:p[a.vorm],pKzVorig:p[a.vorm-1],overheerst:kz>kb?'zuur':'base'}}
// Fracties van alle vormen bij een ingestelde pH.
export function fracties(pH,pKas){if(!Number.isFinite(pH))throw RangeError('pH ongeldig');const w=[0];for(const p of pKas)w.push(w.at(-1)+(pH-p)*Math.LN10);const m=Math.max(...w),v=w.map(x=>Math.exp(x-m)),s=v.reduce((a,b)=>a+b);return v.map(x=>x/s)}
// pH van een oplossing van de amfolyt (c mol/L) in zuiver water: massabalans en ladingsbalans.
// Het tegenion (Na⁺) telt mee met lading +kation per amfolytdeeltje.
export function amfolytOplossing(id,c){
 const a=amfolyt(id),s=STELSELS[a.stelsel];
 if(!Number.isFinite(c)||c<=0||c>3)throw RangeError('Concentratie buiten bereik');
 const rest=pH=>{const f=fracties(pH,s.pKas),H=10**-pH;return H+a.kation*c+c*f.reduce((t,x,i)=>t+x*s.ladingen[i],0)-KW/H};
 let lo=-2,hi=16;for(let i=0;i<160;i++){const m=(lo+hi)/2;if(rest(m)>0)lo=m;else hi=m}
 const pH=(lo+hi)/2;return {pH,fracties:fracties(pH,s.pKas),ladingsresidu:rest(pH)};
}
// De bekende benadering ½(pKz vorig + pKz volgend); niet geldig bij sterke verdunning of een (te) sterk zuur.
export function benadering(id){const k=constanten(id);return (k.pKzVorig+k.pKzVolgend)/2}
// Verdeel 100 getekende deeltjes over de vormen (grootste resten), zodat het beeld precies op 100 uitkomt.
export function honderd(fr){const n=fr.map(x=>Math.floor(x*100));const rest=fr.map((x,i)=>[x*100-n[i],i]).sort((a,b)=>b[0]-a[0]);for(let k=0,m=100-n.reduce((a,b)=>a+b,0);k<m;k++)n[rest[k][1]]++;return n}
