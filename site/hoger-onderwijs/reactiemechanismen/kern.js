/* =====================================================================
   Reactiemechanismen – kern. Geen DOM.
   SN1, SN2, E1 en E2 bij alkylhalogeniden. De voorspelling volgt de
   samenvatting in McMurry, Organic Chemistry (OpenStax), §11.12. Het boek
   zegt daar zelf: "There are no rigid answers". Combinaties waarvoor het
   boek geen duidelijke voorspelling geeft, staan hier als zeker:false.
   Getest met: node --test bronnen/tests/reactiemechanismen.test.mjs
   ===================================================================== */
import {leesSmiles,bouw3D,beschrijving} from '../stereolab/kern.js';

export const MECH={
  SN2:{naam:'SN2',lang:'bimoleculaire nucleofiele substitutie',snelheid:'v = k[RX][Nu⁻]',orde:2,stappen:1,stereo:'inversie (omklappen, zoals een paraplu in de wind)',type:'substitutie'},
  SN1:{naam:'SN1',lang:'unimoleculaire nucleofiele substitutie',snelheid:'v = k[RX]',orde:1,stappen:2,stereo:'vooral racemisatie (vaak iets meer inversie)',type:'substitutie'},
  E2:{naam:'E2',lang:'bimoleculaire eliminatie',snelheid:'v = k[RX][B⁻]',orde:2,stappen:1,stereo:'H en X anti-periplanair',type:'eliminatie'},
  E1:{naam:'E1',lang:'unimoleculaire eliminatie',snelheid:'v = k[RX]',orde:1,stappen:2,stereo:'via een carbokation; gaat samen met SN1',type:'eliminatie'},
};

/* Substraten. tpl: SMILES met X op de plaats van het halogeen (voor de
   stereochemie bij SN2/SN1); alleen bij een chiraal C-atoom. */
export const SUBSTRATEN=[
  {id:'mebr',naam:'broommethaan',formule:'CH₃Br',klasse:'methyl',betaH:false},
  {id:'1brbu',naam:'1-broombutaan',formule:'CH₃CH₂CH₂CH₂Br',klasse:'primair',betaH:true},
  {id:'2brbu',naam:'(R)-2-broombutaan',kort:'2-broombutaan',formule:'CH₃CH₂CHBrCH₃',klasse:'secundair',betaH:true,tpl:'CC[C@@H](C)X'},
  {id:'tbubr',naam:'2-broom-2-methylpropaan',formule:'(CH₃)₃CBr',klasse:'tertiair',betaH:true},
  {id:'fenbr',naam:'(R)-1-broom-1-fenylethaan',kort:'1-broom-1-fenylethaan',formule:'C₆H₅CHBrCH₃',klasse:'secundair',extra:'benzylisch',betaH:true,tpl:'C[C@@H](X)C1=CC=CC=C1'},
];
/* Reagentia met hun gebruikelijke oplosmiddel. */
export const REAGENTIA=[
  {id:'nai',naam:'NaI in aceton',deeltje:'I⁻',smiles:'I',soort:'nucleofiel',opl:'aprotisch'},
  {id:'nacn',naam:'NaCN in DMSO',deeltje:'CN⁻',smiles:'C#N',soort:'nucleofiel',opl:'aprotisch'},
  {id:'naoh',naam:'NaOH in water/ethanol',deeltje:'OH⁻',smiles:'O',soort:'base',opl:'protisch'},
  {id:'naoet',naam:'NaOCH₂CH₃ in ethanol',deeltje:'CH₃CH₂O⁻',smiles:'OCC',soort:'base',opl:'protisch'},
  {id:'kotbu',naam:'KOC(CH₃)₃ in tert-butanol',deeltje:'(CH₃)₃CO⁻',soort:'gehinderd',opl:'protisch'},
  {id:'etoh',naam:'ethanol, verwarmen (geen base)',deeltje:'CH₃CH₂OH',smiles:'OCC',soort:'neutraal',opl:'protisch'},
  {id:'h2o',naam:'water, verwarmen (geen base)',deeltje:'H₂O',smiles:'O',soort:'neutraal',opl:'protisch'},
];
export const SOORT_TEKST={nucleofiel:'goed nucleofiel, zwakke base',base:'sterke base (ook nucleofiel)',gehinderd:'sterke, gehinderde base',neutraal:'zwak nucleofiel en zwakke base (neutraal)'};
export const OPL_TEKST={aprotisch:'polair aprotisch',protisch:'protisch'};

const P=(naam,formule,soort,hoofd=true)=>({naam,formule,soort,hoofd});
/* De tabel. mech: hoofdmechanisme eerst. reden: één zin uit de regels van §11.12. */
const T={
 mebr:{
  nai:{mech:['SN2'],zeker:true,p:[P('joodmethaan','CH₃I','subst')],reden:'Methyl: geen β-H, dus geen eliminatie. Met een goed nucleofiel: SN2.'},
  nacn:{mech:['SN2'],zeker:true,p:[P('ethaannitril','CH₃CN','subst')],reden:'Methyl: geen β-H, dus geen eliminatie. Met een goed nucleofiel: SN2.'},
  naoh:{mech:['SN2'],zeker:true,p:[P('methanol','CH₃OH','subst')],reden:'Methyl: geen β-H, dus geen eliminatie. OH⁻ is ook een goed nucleofiel: SN2.'},
  naoet:{mech:['SN2'],zeker:true,p:[P('methoxyethaan','CH₃OCH₂CH₃','subst')],reden:'Methyl: geen β-H, dus geen eliminatie: SN2.'},
  kotbu:{mech:['SN2'],zeker:true,p:[P('2-methoxy-2-methylpropaan','CH₃OC(CH₃)₃','subst')],reden:'Methyl: geen β-H, dus ook met een gehinderde base geen eliminatie. Het methyl-C is vrij bereikbaar: SN2.'},
  etoh:{mech:['SN2'],zeker:false,p:[P('methoxyethaan','CH₃OCH₂CH₃','subst')],reden:'Een methylkation ontstaat niet, dus geen SN1. Ethanol is een zwak nucleofiel: hooguit een zeer trage SN2.'},
  h2o:{mech:['SN2'],zeker:false,p:[P('methanol','CH₃OH','subst')],reden:'Een methylkation ontstaat niet, dus geen SN1. Water is een zwak nucleofiel: hooguit een zeer trage SN2.'},
 },
 '1brbu':{
  nai:{mech:['SN2'],zeker:true,p:[P('1-joodbutaan','CH₃CH₂CH₂CH₂I','subst')],reden:'Primair met een goed nucleofiel: SN2.'},
  nacn:{mech:['SN2'],zeker:true,p:[P('pentaannitril','CH₃CH₂CH₂CH₂CN','subst')],reden:'Primair met een goed nucleofiel: SN2.'},
  naoh:{mech:['SN2'],zeker:true,p:[P('butaan-1-ol','CH₃CH₂CH₂CH₂OH','subst')],reden:'Primair met een goed nucleofiel: SN2.'},
  naoet:{mech:['SN2','E2'],zeker:true,p:[P('1-ethoxybutaan','CH₃CH₂CH₂CH₂OCH₂CH₃','subst'),P('but-1-een','CH₂=CHCH₂CH₃','elim',false)],reden:'Primair met een goed nucleofiel: vooral SN2. Een beetje E2 is mogelijk.'},
  kotbu:{mech:['E2'],zeker:true,p:[P('but-1-een','CH₂=CHCH₂CH₃','elim')],reden:'Primair met een sterke, gehinderde base: E2.'},
  etoh:{mech:[],zeker:false,p:[],reden:'Een primair kation is te instabiel voor SN1, en ethanol is een zwak nucleofiel. Er gebeurt nauwelijks iets.'},
  h2o:{mech:[],zeker:false,p:[],reden:'Een primair kation is te instabiel voor SN1, en water is een zwak nucleofiel. Er gebeurt nauwelijks iets.'},
 },
 '2brbu':{
  nai:{mech:['SN2'],zeker:true,p:[P('2-joodbutaan','CH₃CH₂CHICH₃','subst')],reden:'Secundair met een zwak basisch nucleofiel in een polair aprotisch oplosmiddel: SN2.'},
  nacn:{mech:['SN2'],zeker:true,p:[P('2-methylbutaannitril','CH₃CH₂CH(CH₃)CN','subst')],reden:'Secundair met een zwak basisch nucleofiel in een polair aprotisch oplosmiddel: SN2.'},
  naoh:{mech:['E2','SN2'],zeker:true,p:[P('but-2-een','CH₃CH=CHCH₃','elim'),P('but-1-een','CH₂=CHCH₂CH₃','elim',false),P('butaan-2-ol','CH₃CH₂CH(OH)CH₃','subst',false)],reden:'Secundair met een sterke base: E2 overheerst. Hoofdproduct volgens Zaitsev: het meer gesubstitueerde alkeen.'},
  naoet:{mech:['E2','SN2'],zeker:true,p:[P('but-2-een','CH₃CH=CHCH₃','elim'),P('but-1-een','CH₂=CHCH₂CH₃','elim',false),P('2-ethoxybutaan','CH₃CH₂CH(OCH₂CH₃)CH₃','subst',false)],reden:'Secundair met een sterke base: E2 overheerst. Hoofdproduct volgens Zaitsev: het meer gesubstitueerde alkeen.'},
  kotbu:{mech:['E2'],zeker:true,geenHoofd:true,p:[P('but-2-een','CH₃CH=CHCH₃','elim',false),P('but-1-een','CH₂=CHCH₂CH₃','elim',false)],reden:'Secundair met een sterke base: E2. De gehinderde base kan makkelijker een goed bereikbaar β-waterstofatoom wegnemen. Dat bevoordeelt but-1-een, het minder gesubstitueerde Hofmann-product. Het lab geeft hier beide mogelijke alkenen zonder productverhouding.'},
  etoh:{mech:[],zeker:false,p:[],reden:'Secundair (niet allylisch of benzylisch) in ethanol zonder base: traag, en SN1, E1 en SN2 lopen door elkaar. Het boek geeft hier geen duidelijke voorspelling.'},
  h2o:{mech:[],zeker:false,p:[],reden:'Secundair (niet allylisch of benzylisch) in water zonder base: traag, en SN1, E1 en SN2 lopen door elkaar. Het boek geeft hier geen duidelijke voorspelling.'},
 },
 tbubr:{
  nai:{mech:[],zeker:false,p:[],reden:'Tertiair: te gehinderd voor SN2. In aceton (aprotisch) vormt zich nauwelijks een kation. Er gebeurt nauwelijks iets.'},
  nacn:{mech:[],zeker:false,p:[],reden:'Tertiair: te gehinderd voor SN2. Het boek geeft voor deze combinatie geen duidelijke voorspelling.'},
  naoh:{mech:['E2'],zeker:true,p:[P('2-methylpropeen','CH₂=C(CH₃)₂','elim')],reden:'Tertiair met een base: E2.'},
  naoet:{mech:['E2'],zeker:true,p:[P('2-methylpropeen','CH₂=C(CH₃)₂','elim')],reden:'Tertiair met een base: E2.'},
  kotbu:{mech:['E2'],zeker:true,p:[P('2-methylpropeen','CH₂=C(CH₃)₂','elim')],reden:'Tertiair met een base: E2.'},
  etoh:{mech:['SN1','E1'],zeker:true,p:[P('2-ethoxy-2-methylpropaan','(CH₃)₃COCH₂CH₃','subst'),P('2-methylpropeen','CH₂=C(CH₃)₂','elim')],reden:'Tertiair onder neutrale omstandigheden (zuivere ethanol): SN1 en E1 samen, via hetzelfde carbokation.'},
  h2o:{mech:['SN1','E1'],zeker:true,p:[P('2-methylpropaan-2-ol','(CH₃)₃COH','subst'),P('2-methylpropeen','CH₂=C(CH₃)₂','elim')],reden:'Tertiair onder neutrale omstandigheden (water): SN1 en E1 samen, via hetzelfde carbokation.'},
 },
 fenbr:{
  nai:{mech:['SN2'],zeker:true,p:[P('1-jood-1-fenylethaan','C₆H₅CHICH₃','subst')],reden:'Secundair benzylisch met een niet-basisch nucleofiel in een polair aprotisch oplosmiddel: SN2.'},
  nacn:{mech:['SN2'],zeker:true,p:[P('2-fenylpropaannitril','C₆H₅CH(CN)CH₃','subst')],reden:'Secundair benzylisch met een niet-basisch nucleofiel in een polair aprotisch oplosmiddel: SN2.'},
  naoh:{mech:['E2'],zeker:true,p:[P('fenyletheen (styreen)','C₆H₅CH=CH₂','elim')],reden:'Secundair benzylisch met een base: E2.'},
  naoet:{mech:['E2'],zeker:true,p:[P('fenyletheen (styreen)','C₆H₅CH=CH₂','elim')],reden:'Secundair benzylisch met een base: E2.'},
  kotbu:{mech:['E2'],zeker:true,p:[P('fenyletheen (styreen)','C₆H₅CH=CH₂','elim')],reden:'Secundair benzylisch met een base: E2.'},
  etoh:{mech:['SN1','E1'],zeker:true,p:[P('1-ethoxy-1-fenylethaan','C₆H₅CH(OCH₂CH₃)CH₃','subst'),P('fenyletheen (styreen)','C₆H₅CH=CH₂','elim',false)],reden:'Secundair benzylisch in een protisch oplosmiddel zonder base: SN1, samen met wat E1. Het benzylische kation is gestabiliseerd.'},
  h2o:{mech:['SN1','E1'],zeker:true,p:[P('1-fenylethanol','C₆H₅CH(OH)CH₃','subst'),P('fenyletheen (styreen)','C₆H₅CH=CH₂','elim',false)],reden:'Secundair benzylisch in een protisch oplosmiddel zonder base: SN1, samen met wat E1. Het benzylische kation is gestabiliseerd.'},
 },
};
export const substraat=id=>SUBSTRATEN.find(s=>s.id===id);
export const reagens=id=>REAGENTIA.find(r=>r.id===id);
export function voorspel(sid,rid){
  const u=T[sid]?.[rid];if(!u)throw new Error(`Geen voorspelling voor ${sid}/${rid}`);
  return {...u,stereo:stereo(sid,rid,u)};
}
/* Stereochemie aan het chirale C-atoom (alleen bij substitutie).
   SN2: de nieuwe groep komt aan de andere kant (inversie): in de SMILES
   wisselt @@ naar @. De R/S van het product rekent de kern van
   Stereochemie uit, want de prioriteiten kunnen veranderen. */
const rsVan=s=>beschrijving(bouw3D(leesSmiles(s))).map(x=>x.rs).join('');
export function stereo(sid,rid,u=T[sid][rid]){
  const s=substraat(sid),r=reagens(rid);
  if(!s.tpl||!u.mech.length)return null;
  const voor=rsVan(s.tpl.replace('X','Br'));
  if(u.mech[0]==='SN2'&&r.smiles){const nu=r.smiles,prod=s.tpl.replace('@@','@').replace('X',nu);return {voor,na:rsVan(prod),tekst:'inversie'};}
  if(u.mech[0]==='SN1')return {voor,na:'racemisch',tekst:'vooral racemisatie'};
  return {voor,na:null,tekst:'het chirale C-atoom wordt deel van de dubbele binding'};
}
/* Effect op de beginsnelheid als je één concentratie met f vermenigvuldigt. */
export function snelheidsFactor(mech,wat,f){
  if(wat==='RX')return f;
  return MECH[mech].orde===2?f:1;
}
/* Alle combinaties, handig voor oefenen en tests. */
export const COMBI=SUBSTRATEN.flatMap(s=>REAGENTIA.map(r=>({s:s.id,r:r.id})));

/* Losse alkylhalogeniden voor het herkennen van de klasse. */
export const HALOGENIDEN=[
  {naam:'chloormethaan',formule:'CH₃Cl',klasse:'methyl'},{naam:'joodmethaan',formule:'CH₃I',klasse:'methyl'},
  {naam:'broomethaan',formule:'CH₃CH₂Br',klasse:'primair'},{naam:'1-chloorpropaan',formule:'CH₃CH₂CH₂Cl',klasse:'primair'},
  {naam:'1-broom-2-methylpropaan',formule:'(CH₃)₂CHCH₂Br',klasse:'primair'},{naam:'(broommethyl)benzeen',formule:'C₆H₅CH₂Br',klasse:'primair',extra:'benzylisch'},
  {naam:'3-broomprop-1-een',formule:'CH₂=CHCH₂Br',klasse:'primair',extra:'allylisch'},
  {naam:'2-broompropaan',formule:'(CH₃)₂CHBr',klasse:'secundair'},{naam:'2-chloorbutaan',formule:'CH₃CH₂CHClCH₃',klasse:'secundair'},
  {naam:'broomcyclohexaan',formule:'C₆H₁₁Br',klasse:'secundair'},{naam:'3-broompentaan',formule:'(CH₃CH₂)₂CHBr',klasse:'secundair'},
  {naam:'2-chloor-2-methylpropaan',formule:'(CH₃)₃CCl',klasse:'tertiair'},{naam:'2-broom-2-methylbutaan',formule:'CH₃CH₂C(CH₃)₂Br',klasse:'tertiair'},
  {naam:'1-broom-1-methylcyclohexaan',formule:'C₆H₁₀(CH₃)Br',klasse:'tertiair'},
  ...SUBSTRATEN.map(s=>({naam:s.kort||s.naam,formule:s.formule,klasse:s.klasse,extra:s.extra})),
];
/* Zaitsev: E2 met ethoxide (geen gehinderde base); meer gesubstitueerd alkeen = hoofdproduct. */
export const ZAITSEV=[
  {naam:'2-broombutaan',formule:'CH₃CH₂CHBrCH₃',hoofd:'but-2-een',hoofdF:'CH₃CH=CHCH₃',neven:'but-1-een',nevenF:'CH₂=CHCH₂CH₃'},
  {naam:'2-broom-2-methylbutaan',formule:'CH₃CH₂C(CH₃)₂Br',hoofd:'2-methylbut-2-een',hoofdF:'CH₃CH=C(CH₃)₂',neven:'2-methylbut-1-een',nevenF:'CH₂=C(CH₃)CH₂CH₃'},
  {naam:'2-broom-3-methylbutaan',formule:'(CH₃)₂CHCHBrCH₃',hoofd:'2-methylbut-2-een',hoofdF:'(CH₃)₂C=CHCH₃',neven:'3-methylbut-1-een',nevenF:'(CH₃)₂CHCH=CH₂'},
  {naam:'2-chloorpentaan',formule:'CH₃CH₂CH₂CHClCH₃',hoofd:'pent-2-een',hoofdF:'CH₃CH₂CH=CHCH₃',neven:'pent-1-een',nevenF:'CH₂=CHCH₂CH₂CH₃'},
  {naam:'1-broom-1-methylcyclohexaan',formule:'C₆H₁₀(CH₃)Br',hoofd:'1-methylcyclohexeen',hoofdF:'C₆H₉CH₃ (C=C in de ring)',neven:'methyleencyclohexaan',nevenF:'C₆H₁₀=CH₂'},
];
