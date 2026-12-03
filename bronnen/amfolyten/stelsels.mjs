// Gedeelde gegevens van de zuur-basestelsels (ideaal model, 25 °C, vaste referentiewaarden).
// Een BINAS-editie kan anders afronden. Vormen staan van meest naar minst geprotoneerd;
// lading = lading van die vorm. Glycine schrijven we als H₂Gly⁺, HGly (zwitterion) en Gly⁻.
export const KW=1e-14;
export const STELSELS={
 carbonaat:{naam:'koolzuursysteem',pKas:[6.35,10.33],vormen:['CO₂(aq) + H₂CO₃','HCO₃⁻','CO₃²⁻'],formules:['H₂CO₃','HCO₃⁻','CO₃²⁻'],ladingen:[0,-1,-2]},
 fosfaat:{naam:'fosfaatsysteem',pKas:[2.16,7.21,12.32],vormen:['H₃PO₄','H₂PO₄⁻','HPO₄²⁻','PO₄³⁻'],formules:['H₃PO₄','H₂PO₄⁻','HPO₄²⁻','PO₄³⁻'],ladingen:[0,-1,-2,-3]},
 glycine:{naam:'glycine (aminozuur)',pKas:[2.34,9.60],vormen:['H₂Gly⁺','HGly (zwitterion)','Gly⁻'],formules:['H₂Gly⁺','HGly','Gly⁻'],ladingen:[1,0,-1]},
 sulfaat:{naam:'zwavelzuursysteem',pKas:[-3,1.99],vormen:['H₂SO₄','HSO₄⁻','SO₄²⁻'],formules:['H₂SO₄','HSO₄⁻','SO₄²⁻'],ladingen:[0,-1,-2]}
};
// De amfolyten in deze stelsels: stelsel en index van de vorm (niet de eerste en niet de laatste).
export const AMFOLYTEN=[
 {id:'hco3',stelsel:'carbonaat',vorm:1,formule:'HCO₃⁻',zout:'NaHCO₃',kation:1},
 {id:'h2po4',stelsel:'fosfaat',vorm:1,formule:'H₂PO₄⁻',zout:'NaH₂PO₄',kation:1},
 {id:'hpo4',stelsel:'fosfaat',vorm:2,formule:'HPO₄²⁻',zout:'Na₂HPO₄',kation:2},
 {id:'hgly',stelsel:'glycine',vorm:1,formule:'HGly',zout:'glycine',kation:0},
 {id:'hso4',stelsel:'sulfaat',vorm:1,formule:'HSO₄⁻',zout:'NaHSO₄',kation:1}
];
export function amfolyt(id){const a=AMFOLYTEN.find(x=>x.id===id);if(!a)throw RangeError('Onbekende amfolyt');return a}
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
// De bekende benadering ½(pKz vorig + pKz volgend); niet geldig bij sterke verdunning of een sterk zuur.
export function benadering(id){const k=constanten(id);return (k.pKzVorig+k.pKzVolgend)/2}
