/* Chemiegegevens zonder UI. Formules zijn stof-ID's. Reacties hebben stabiele ID's.
   Binas vmbo-KGT tabel 33, op één decimaal. Volgorde en contexten per oefenbank. */
export const AM = Object.freeze({H:1.0,C:12.0,N:14.0,O:16.0,F:19.0,Na:23.0,Mg:24.3,Al:27.0,Si:28.1,P:31.0,S:32.1,Cl:35.5,K:39.1,Ca:40.1,Ti:47.9,Fe:55.8,Cu:63.5,Zn:65.4,Br:79.9,Ag:107.9,Sn:118.7,Sb:121.8,I:126.9,Ba:137.3,Hg:200.6,Pb:207.2});
export const ZN = Object.freeze({H:1,C:6,N:7,O:8,F:9,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,K:19,Ca:20,Ti:22,Fe:26,Cu:29,Zn:30,Br:35,Ag:47,Sn:50,Sb:51,I:53,Ba:56,Hg:80,Pb:82});
export const EL_NAAM = Object.freeze({
  H:'waterstof', C:'koolstof', N:'stikstof', O:'zuurstof',
  F:'fluor', S:'zwavel', Cl:'chloor', Br:'broom',
  I:'jood', Na:'natrium', Mg:'magnesium', Al:'aluminium',
  Fe:'ijzer', Cu:'koper', Zn:'zink', Ca:'calcium',
  Ag:'zilver', Hg:'kwik', K:'kalium', P:'fosfor',
  Sb:'antimoon', Ti:'titaan', Sn:'tin', Pb:'lood',
  Si:'silicium', Ba:'barium',
});
export const STOF = Object.freeze({
  ...Object.fromEntries(Object.entries({'H2': 'H', 'N2': 'N', 'O2': 'O', 'F2': 'F', 'Cl2': 'Cl', 'Br2': 'Br', 'I2': 'I'}).map(([f,e])=>[f,EL_NAAM[e]])),
  MgO:'magnesiumoxide', CO2:'koolstofdioxide', H2O:'water', CH4:'methaan',
  C3H8:'propaan', Fe2O3:'ijzer(III)oxide', CuO:'koper(II)oxide', Al2O3:'aluminiumoxide',
  SO2:'zwaveldioxide', NaCl:'natriumchloride', FeS:'ijzer(II)sulfide', NH3:'ammoniak',
  CaCO3:'calciumcarbonaat', CaO:'calciumoxide', C2H6O:'ethanol', C6H12O6:'glucose',
  ZnO:'zinkoxide', ZnS:'zinksulfide', Ag2O:'zilveroxide', AlCl3:'aluminiumchloride',
  C2H2:'ethyn', C2H4:'etheen', C2H6:'ethaan', CH4O:'methanol',
  CO:'koolstofmonoxide', CS2:'koolstofdisulfide', FeCl3:'ijzer(III)chloride', H2O2:'waterstofperoxide',
  H2S:'waterstofsulfide', HCl:'waterstofchloride', HF:'waterstoffluoride', HgO:'kwik(II)oxide',
  MgCl2:'magnesiumchloride', NO:'stikstofmonoxide', Na2O:'natriumoxide', NaBr:'natriumbromide',
  SO3:'zwaveltrioxide', ZnCl2:'zinkchloride', CaCl2:'calciumchloride', KBr:'kaliumbromide',
  KClO3:'kaliumchloraat', KCl:'kaliumchloride', PCl3:'fosfortrichloride', P2O3:'difosfortrioxide',
  Sb2O5:'diantimoonpentaoxide', SbCl5:'antimoonpentachloride', C4H10:'butaan', C5H10:'penteen',
  C6H14:'hexaan', C3H7NO2:'alanine', NH4Br:'ammoniumbromide', CON2H4:'ureum',
  C3N6H6:'melamine', HBr:'waterstofbromide', AlBr3:'aluminiumbromide', Fe3O4:'ijzer(II,III)oxide',
  K2O:'kaliumoxide', C6H6:'benzeen', PBr5:'fosforpentabromide', HNO3:'salpeterzuur',
  FeS2:'pyriet (ijzerdisulfide)', NH4Cl:'ammoniumchloride', 'Ca(OH)2':'calciumhydroxide', TiO2:'titaandioxide',
  TiCl4:'titaan(IV)chloride', C3H6:'propeen', NaH:'natriumhydride', KO2:'kaliumsuperoxide',
  KOH:'kaliumhydroxide', H2SO4:'zwavelzuur', MgS:'magnesiumsulfide', C12H22O11:'sacharose',
  C8H18:'octaan', O3:'ozon', C4H10O:'butanol', FeO:'ijzer(II)oxide',
  Cu2O:'koper(I)oxide', FeCl2:'ijzer(II)chloride', CuCl:'koper(I)chloride', CuCl2:'koper(II)chloride',
  SnO:'tin(II)oxide', SnO2:'tin(IV)oxide', PbO:'lood(II)oxide', PbO2:'lood(IV)oxide',
  Cu2S:'koper(I)sulfide', CuS:'koper(II)sulfide', NaHCO3:'natriumwaterstofcarbonaat', NH4NO3:'ammoniumnitraat',
  '(NH4)2SO4':'ammoniumsulfaat', KNO3:'kaliumnitraat',
  ...EL_NAAM,
});

// L = beginstoffen, R = reactieproducten. Elk paar bevat coëfficiënt en formule.
export const REACTIES=[
  {id:'mg-o2',groep:'e',naam:'Magnesium verbranden',L:[[2,'Mg'],[1,'O2']],R:[[2,'MgO']]},
  {id:'c-o2',groep:'e',naam:'Houtskool verbranden',L:[[1,'C'],[1,'O2']],R:[[1,'CO2']]},
  {id:'h2-o2',groep:'e',naam:'Waterstof verbranden',L:[[2,'H2'],[1,'O2']],R:[[2,'H2O']]},
  {id:'ch4-o2',groep:'m',naam:'Aardgas (methaan) verbranden',L:[[1,'CH4'],[2,'O2']],R:[[1,'CO2'],[2,'H2O']]},
  {id:'c3h8-o2',groep:'h',naam:'Propaan verbranden',L:[[1,'C3H8'],[5,'O2']],R:[[3,'CO2'],[4,'H2O']]},
  {id:'fe-o2',groep:'m',naam:'Vorming van ijzer(III)oxide',L:[[4,'Fe'],[3,'O2']],R:[[2,'Fe2O3']]},
  {id:'cu-o2',groep:'e',naam:'Koper verhitten in lucht',L:[[2,'Cu'],[1,'O2']],R:[[2,'CuO']]},
  {id:'al-o2',groep:'m',naam:'Aluminium verbranden',L:[[4,'Al'],[3,'O2']],R:[[2,'Al2O3']]},
  {id:'s-o2',groep:'e',naam:'Zwavel verbranden',L:[[1,'S'],[1,'O2']],R:[[1,'SO2']]},
  {id:'zn-o2',groep:'e',naam:'Zink verbranden',L:[[2,'Zn'],[1,'O2']],R:[[2,'ZnO']]},
  {id:'na-cl2',groep:'e',naam:'Natrium reageert met chloor',L:[[2,'Na'],[1,'Cl2']],R:[[2,'NaCl']]},
  {id:'fe-s',groep:'e',naam:'IJzer en zwavel verhitten',L:[[1,'Fe'],[1,'S']],R:[[1,'FeS']]},
  {id:'zn-s',groep:'e',naam:'Zink en zwavel verhitten',L:[[1,'Zn'],[1,'S']],R:[[1,'ZnS']]},
  {id:'n2-h2',groep:'m',naam:'Ammoniak maken',L:[[1,'N2'],[3,'H2']],R:[[2,'NH3']]},
  {id:'caco3',groep:'e',naam:'Kalksteen ontleden',L:[[1,'CaCO3']],R:[[1,'CaO'],[1,'CO2']]},
  {id:'h2o-el',groep:'e',naam:'Water ontleden (elektrolyse)',L:[[2,'H2O']],R:[[2,'H2'],[1,'O2']]},
  {id:'c2h6o-o2',groep:'h',naam:'Alcohol (ethanol) verbranden',L:[[1,'C2H6O'],[3,'O2']],R:[[2,'CO2'],[3,'H2O']]},
  {id:'vergisting',groep:'h',naam:'Glucose vergisten',L:[[1,'C6H12O6']],R:[[2,'C2H6O'],[2,'CO2']]},
  // Overige reacties uit de Reactielab-bank.
  {id:'h2-cl2',groep:'e',naam:'Waterstof reageert met chloor',L:[[1,'H2'],[1,'Cl2']],R:[[2,'HCl']]},
  {id:'c-o2-co',groep:'e',naam:'Koolstof onvolledig verbranden',L:[[2,'C'],[1,'O2']],R:[[2,'CO']]},
  {id:'na-br2',groep:'e',naam:'Natrium reageert met broom',L:[[2,'Na'],[1,'Br2']],R:[[2,'NaBr']]},
  {id:'co-o2',groep:'e',naam:'Koolstofmonoxide verbranden',L:[[2,'CO'],[1,'O2']],R:[[2,'CO2']]},
  {id:'hcl-ontl',groep:'e',naam:'Waterstofchloride ontleden',L:[[2,'HCl']],R:[[1,'H2'],[1,'Cl2']]},
  {id:'h2-f2',groep:'e',naam:'Waterstof reageert met fluor',L:[[1,'H2'],[1,'F2']],R:[[2,'HF']]},
  {id:'ca-o2',groep:'e',naam:'Calcium verbranden',L:[[2,'Ca'],[1,'O2']],R:[[2,'CaO']]},
  {id:'hgo',groep:'e',naam:'Kwikoxide ontleden',L:[[2,'HgO']],R:[[2,'Hg'],[1,'O2']]},
  {id:'zn-cl2',groep:'e',naam:'Zink reageert met chloor',L:[[1,'Zn'],[1,'Cl2']],R:[[1,'ZnCl2']]},
  {id:'mg-cl2',groep:'e',naam:'Magnesium reageert met chloor',L:[[1,'Mg'],[1,'Cl2']],R:[[1,'MgCl2']]},
  {id:'nh3-ontl',groep:'m',naam:'Ammoniak ontleden',L:[[2,'NH3']],R:[[1,'N2'],[3,'H2']]},
  {id:'al-cl2',groep:'m',naam:'Aluminium reageert met chloor',L:[[2,'Al'],[3,'Cl2']],R:[[2,'AlCl3']]},
  {id:'fe-cl2',groep:'m',naam:'IJzer reageert met chloor',L:[[2,'Fe'],[3,'Cl2']],R:[[2,'FeCl3']]},
  {id:'h2o2',groep:'m',naam:'Waterstofperoxide ontleden',L:[[2,'H2O2']],R:[[2,'H2O'],[1,'O2']]},
  {id:'na-o2',groep:'m',naam:'Vorming van natriumoxide',L:[[4,'Na'],[1,'O2']],R:[[2,'Na2O']]},
  {id:'so2-o2',groep:'m',naam:'Zwaveldioxide reageert met zuurstof',L:[[2,'SO2'],[1,'O2']],R:[[2,'SO3']]},
  {id:'cuo-c',groep:'m',naam:'Koper winnen uit koperoxide',L:[[2,'CuO'],[1,'C']],R:[[2,'Cu'],[1,'CO2']]},
  {id:'ag2o',groep:'m',naam:'Zilveroxide ontleden',L:[[2,'Ag2O']],R:[[4,'Ag'],[1,'O2']]},
  {id:'n2-o2',groep:'m',naam:'Stikstofmonoxide in een automotor',L:[[1,'N2'],[1,'O2']],R:[[2,'NO']]},
  {id:'h2s-o2',groep:'m',naam:'Waterstofsulfide verbranden',L:[[2,'H2S'],[3,'O2']],R:[[2,'H2O'],[2,'SO2']]},
  {id:'c2h6-o2',groep:'h',naam:'Ethaan verbranden',L:[[2,'C2H6'],[7,'O2']],R:[[4,'CO2'],[6,'H2O']]},
  {id:'ch4o-o2',groep:'h',naam:'Methanol verbranden',L:[[2,'CH4O'],[3,'O2']],R:[[2,'CO2'],[4,'H2O']]},
  {id:'fotosynthese',groep:'h',naam:'Fotosynthese',L:[[6,'CO2'],[6,'H2O']],R:[[1,'C6H12O6'],[6,'O2']]},
  {id:'cellen',groep:'h',naam:'Verbranding in je cellen',L:[[1,'C6H12O6'],[6,'O2']],R:[[6,'CO2'],[6,'H2O']]},
  {id:'c2h2-o2',groep:'h',naam:'Ethyn verbranden in een lasbrander',L:[[2,'C2H2'],[5,'O2']],R:[[4,'CO2'],[2,'H2O']]},
  {id:'c2h4-o2',groep:'h',naam:'Etheen verbranden',L:[[1,'C2H4'],[3,'O2']],R:[[2,'CO2'],[2,'H2O']]},
  {id:'hoogoven',groep:'h',naam:'IJzer winnen in de hoogoven',L:[[1,'Fe2O3'],[3,'CO']],R:[[2,'Fe'],[3,'CO2']]},
  {id:'fe2o3-c',groep:'h',naam:'IJzer winnen met koolstof',L:[[2,'Fe2O3'],[3,'C']],R:[[4,'Fe'],[3,'CO2']]},
  {id:'nh3-o2-n2',groep:'h',naam:'Ammoniak verbranden',L:[[4,'NH3'],[3,'O2']],R:[[2,'N2'],[6,'H2O']]},
  {id:'cs2-o2',groep:'h',naam:'Koolstofdisulfide verbranden',L:[[1,'CS2'],[3,'O2']],R:[[1,'CO2'],[2,'SO2']]},
  {id:'nh3-o2-no',groep:'h',naam:'Ammoniak reageert met zuurstof tot stikstofmonoxide',L:[[4,'NH3'],[5,'O2']],R:[[4,'NO'],[6,'H2O']]},
];
export const REACTIE = Object.freeze(Object.fromEntries(REACTIES.map(rx=>{
  for(const kant of [rx.L,rx.R]){ kant.forEach(Object.freeze);Object.freeze(kant); }
  return [rx.id,Object.freeze(rx)];
})));
Object.freeze(REACTIES);

export function vergelijkingAscii(rx,fasen=[]){
  let i=0;
  const kant=paren=>paren.map(([n,f])=>{
    const fase=fasen[i++];
    return (n>1?n+' ':'')+f+(fase?' ('+fase+')':'');
  }).join(' + ');
  return kant(rx.L)+' -> '+kant(rx.R);
}

// Selectie, volgorde en context uit het Massalab en Reactielab.
const BASISBANK={
 e:[['h2-cl2'],['na-cl2'],['mg-o2','magnesium verbranden'],['h2-o2','knalgas'],['h2o-el','elektrolyse van water'],
    ['c-o2-co','onvolledige verbranding'],['na-br2'],['cu-o2'],['co-o2'],['hcl-ontl'],['h2-f2'],
    ['zn-o2'],['ca-o2'],['hgo','ontleding van kwikoxide'],['c-o2','volledige verbranding van koolstof'],['fe-s'],['s-o2','zwavel verbranden'],['zn-cl2'],['mg-cl2']],
 m:[['n2-h2','ammoniak maken'],['nh3-ontl'],['ch4-o2','aardgas verbranden'],['al-o2'],['fe-o2'],
    ['al-cl2'],['fe-cl2'],['h2o2','ontleding van waterstofperoxide'],['na-o2','vorming van natriumoxide'],['so2-o2'],
    ['cuo-c','koper winnen uit koperoxide'],['ag2o'],['n2-o2','in een automotor'],['h2s-o2']],
 h:[['c2h6-o2','ethaan verbranden'],['c3h8-o2','propaan in een gasbrander'],['c2h6o-o2','alcohol verbranden'],
    ['ch4o-o2','methanol verbranden'],['fotosynthese','fotosynthese'],['cellen','verbranding in je cellen'],
    ['c2h2-o2','lasbrander'],['c2h4-o2'],['hoogoven','hoogoven'],['fe2o3-c'],
    ['nh3-o2-n2'],['cs2-o2'],['nh3-o2-no']],
};

// Werkbladregels behouden hun nummer en faseaanduidingen.
const WS_TEXT=`#w1
2 K (s) + Br2 (l) -> 2 KBr (s)
2 KClO3 (s) -> 2 KCl (s) + 3 O2 (g)
@n2-h2 g,g,g
@na-o2 s,g,s
2 P (s) + 3 Cl2 (g) -> 2 PCl3 (l)
@so2-o2 g,g,g
2 ZnO (s) -> 2 Zn (s) + O2 (g)
@c3h8-o2 g,g,g,g
2 P2O3 (s) -> 4 P (s) + 3 O2 (g)
@al-cl2 s,g,s
@c2h4-o2 g,g,g,g
@cs2-o2 l,g,g,g
Sb2O5 (s) + 10 HCl (g) -> 2 SbCl5 (s) + 5 H2O (g)
4 NH3 (g) + 6 NO (g) -> 5 N2 (g) + 6 H2O (g)
2 C4H10 (g) + 13 O2 (g) -> 8 CO2 (g) + 10 H2O (g)
@fe-o2 s,g,s
FeCl3 (s) + 3 Na (s) -> Fe (s) + 3 NaCl (s)
2 C5H10 (g) + 15 O2 (g) -> 10 CO2 (g) + 10 H2O (g)
2 C6H14 (l) + 19 O2 (g) -> 12 CO2 (g) + 14 H2O (g)
4 C3H7NO2 (s) + 15 O2 (g) -> 12 CO2 (g) + 14 H2O (g) + 2 N2 (g)
2 H2S (g) + 3 O2 (g) -> 2 SO2 (g) + 2 H2O (g)
2 NH4Br (s) -> N2 (g) + 4 H2 (g) + Br2 (l)
Fe2O3 (s) + 3 C (s) -> 3 CO (g) + 2 Fe (s)
6 CON2H4 (aq) -> C3N6H6 (s) + 3 CO2 (g) + 6 NH3 (g)
2 Al (s) + 6 HBr (aq) -> 2 AlBr3 (aq) + 3 H2 (g)
Fe3O4 (s) + 2 C (s) -> 3 Fe (s) + 2 CO2 (g)
4 K (s) + O2 (g) -> 2 K2O (s)
2 C6H6 (l) + 15 O2 (g) -> 12 CO2 (g) + 6 H2O (g)
2 P (s) + 5 Br2 (l) -> 2 PBr5 (s)
@nh3-o2-n2 g,g,g,g
3 H2S (g) + 2 HNO3 (aq) -> 4 H2O (l) + 2 NO (g) + 3 S (s)
4 FeS2 (s) + 11 O2 (g) -> 2 Fe2O3 (s) + 8 SO2 (g)
CH4 (g) + H2O (g) -> CO (g) + 3 H2 (g)
2 NH4Cl (s) + Ca(OH)2 (s) -> CaCl2 (s) + 2 NH3 (g) + 2 H2O (l)
TiO2 (s) + 2 CO (g) + 2 Cl2 (g) -> TiCl4 (l) + 2 CO2 (g)
4 FeS (s) + 7 O2 (g) -> 2 Fe2O3 (s) + 4 SO2 (g)
2 C3H6 (l) + 9 O2 (g) -> 6 CO2 (g) + 6 H2O (g)
2 Na (s) + H2 (g) -> 2 NaH (s)
@fotosynthese g,l,s,g
4 KO2 (s) + 2 H2O (g) -> 4 KOH (s) + 3 O2 (g)
#w2
@nh3-ontl g,g,g
@cs2-o2 l,g,g,g
@al-o2 s,g,s
@h2o2 aq,l,g
2 H2S (g) + SO2 (g) -> 3 S (s) + 2 H2O (l)
@vergisting aq,aq,g
2 C6H14 (l) + 19 O2 (g) -> 12 CO2 (g) + 14 H2O (l)
@nh3-o2-n2 g,g,g,l
2 NaCl (s) -> 2 Na (s) + Cl2 (g)
C4H10O (l) + 6 O2 (g) -> 4 CO2 (g) + 5 H2O (l)
CH4 (g) + H2O (g) -> CO (g) + 3 H2 (g)
2 S (s) + 3 O2 (g) + 2 H2O (l) -> 2 H2SO4 (l)
2 CO (g) + 2 NO (g) -> 2 CO2 (g) + N2 (g)
@h2s-o2 g,g,l,g
2 MgS (s) + 3 O2 (g) -> 2 MgO (s) + 2 SO2 (g)
@h2-o2 g,g,l
C12H22O11 (aq) + H2O (l) -> 2 C6H12O6 (aq)
2 C8H18 (l) + 25 O2 (g) -> 16 CO2 (g) + 18 H2O (l)
C6H12O6 (s) -> 6 C (s) + 6 H2 (g) + 3 O2 (g)
2 O3 (g) -> 3 O2 (g)`;

export function lesReactiebank(){
  const bank=Object.fromEntries(Object.entries(BASISBANK).map(([groep,regels])=>[
    groep,regels.map(([id,ctx])=>[vergelijkingAscii(REACTIE[id]),ctx,0,id])
  ]));
  for(const blok of WS_TEXT.split('\n#')){
    const [groep,...regels]=blok.replace(/^#/,'').trim().split('\n');
    bank[groep]=regels.map((regel,i)=>{
      if(!regel.startsWith('@'))return [regel,'',i+1];
      const [id,fasen]=regel.slice(1).split(' ');
      return [vergelijkingAscii(REACTIE[id],fasen.split(',')),'',i+1,id];
    });
  }
  return bank;
}
