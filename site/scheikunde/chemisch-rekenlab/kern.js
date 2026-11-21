/* =====================================================================
   Chemisch Rekenlab – kern (geen DOM).
   Molecuulmassa, massaverhouding bij een reactie en rekenen met de
   verhoudingstabel, met stappen per hulpstand en een foutdiagnose.
   Atoommassa's met 1 decimaal, gelijk aan het Massalab en Binas vmbo-KGT tabel 33 (gecontroleerd 21-11-2026).
   Getest met: node --test bronnen/tests/chemisch-rekenlab.test.mjs
   ===================================================================== */

/* ---------- atoommassa's (u), 1 decimaal ---------- */
export const AM={H:1.0,C:12.0,N:14.0,O:16.0,F:19.0,Na:23.0,Mg:24.3,Al:27.0,S:32.1,Cl:35.5,K:39.1,Ca:40.1,Fe:55.8,Cu:63.5,Zn:65.4,Br:79.9,Ag:107.9,Hg:200.6};
export const EL_NAAM={H:'waterstof',C:'koolstof',N:'stikstof',O:'zuurstof',Na:'natrium',Mg:'magnesium',Al:'aluminium',S:'zwavel',Cl:'chloor',K:'kalium',Ca:'calcium',Fe:'ijzer',Cu:'koper',Zn:'zink',F:'fluor',Br:'broom',Ag:'zilver',Hg:'kwik'};

/* ---------- stoffen ---------- */
export const STOF={
  Mg:'magnesium',O2:'zuurstof',MgO:'magnesiumoxide',C:'koolstof',CO2:'koolstofdioxide',H2:'waterstof',H2O:'water',
  CH4:'methaan',C3H8:'propaan',Fe:'ijzer',Fe2O3:'ijzer(III)oxide',Cu:'koper',CuO:'koper(II)oxide',Al:'aluminium',
  Al2O3:'aluminiumoxide',S:'zwavel',SO2:'zwaveldioxide',Na:'natrium',Cl2:'chloor',NaCl:'natriumchloride',FeS:'ijzer(II)sulfide',
  N2:'stikstof',NH3:'ammoniak',CaCO3:'calciumcarbonaat',CaO:'calciumoxide',C2H6O:'ethanol',C6H12O6:'glucose',Zn:'zink',ZnO:'zinkoxide',ZnS:'zinksulfide',
  // uit het Reactielab (21-11-2026)
  Ag:'zilver',Ag2O:'zilveroxide',AlCl3:'aluminiumchloride',Br2:'broom',C2H2:'acetyleen',C2H4:'etheen',C2H6:'ethaan',CH4O:'methanol',
  CO:'koolstofmonoxide',CS2:'koolstofdisulfide',Ca:'calcium',F2:'fluor',FeCl3:'ijzer(III)chloride',H2O2:'waterstofperoxide',
  H2S:'waterstofsulfide',HCl:'waterstofchloride',HF:'waterstoffluoride',Hg:'kwik',HgO:'kwik(II)oxide',MgCl2:'magnesiumchloride',
  NO:'stikstofmonoxide',Na2O:'natriumoxide',NaBr:'natriumbromide',SO3:'zwaveltrioxide',ZnCl2:'zinkchloride'
};

/* ---------- reacties (kloppend; L = beginstoffen, R = reactieproducten) ---------- */
export const REACTIES=[
  {id:'mg-o2',groep:'e',naam:'Magnesium verbranden',L:[[2,'Mg'],[1,'O2']],R:[[2,'MgO']]},
  {id:'c-o2',groep:'e',naam:'Houtskool verbranden',L:[[1,'C'],[1,'O2']],R:[[1,'CO2']]},
  {id:'h2-o2',groep:'e',naam:'Waterstof verbranden',L:[[2,'H2'],[1,'O2']],R:[[2,'H2O']]},
  {id:'ch4-o2',groep:'m',naam:'Aardgas (methaan) verbranden',L:[[1,'CH4'],[2,'O2']],R:[[1,'CO2'],[2,'H2O']]},
  {id:'c3h8-o2',groep:'h',naam:'Propaan verbranden',L:[[1,'C3H8'],[5,'O2']],R:[[3,'CO2'],[4,'H2O']]},
  {id:'fe-o2',groep:'m',naam:'IJzer reageert met zuurstof',L:[[4,'Fe'],[3,'O2']],R:[[2,'Fe2O3']]},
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
  // uit het Reactielab (BANK e/m/h), 21-11-2026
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
  {id:'na-o2',groep:'m',naam:'Natrium reageert met zuurstof',L:[[4,'Na'],[1,'O2']],R:[[2,'Na2O']]},
  {id:'so2-o2',groep:'m',naam:'Zwaveldioxide reageert met zuurstof',L:[[2,'SO2'],[1,'O2']],R:[[2,'SO3']]},
  {id:'cuo-c',groep:'m',naam:'Koper winnen uit koperoxide',L:[[2,'CuO'],[1,'C']],R:[[2,'Cu'],[1,'CO2']]},
  {id:'ag2o',groep:'m',naam:'Zilveroxide ontleden',L:[[2,'Ag2O']],R:[[4,'Ag'],[1,'O2']]},
  {id:'n2-o2',groep:'m',naam:'Stikstofmonoxide in een automotor',L:[[1,'N2'],[1,'O2']],R:[[2,'NO']]},
  {id:'h2s-o2',groep:'m',naam:'Waterstofsulfide verbranden',L:[[2,'H2S'],[3,'O2']],R:[[2,'H2O'],[2,'SO2']]},
  {id:'c2h6-o2',groep:'h',naam:'Ethaan verbranden',L:[[2,'C2H6'],[7,'O2']],R:[[4,'CO2'],[6,'H2O']]},
  {id:'ch4o-o2',groep:'h',naam:'Methanol verbranden',L:[[2,'CH4O'],[3,'O2']],R:[[2,'CO2'],[4,'H2O']]},
  {id:'fotosynthese',groep:'h',naam:'Fotosynthese',L:[[6,'CO2'],[6,'H2O']],R:[[1,'C6H12O6'],[6,'O2']]},
  {id:'cellen',groep:'h',naam:'Verbranding in je cellen',L:[[1,'C6H12O6'],[6,'O2']],R:[[6,'CO2'],[6,'H2O']]},
  {id:'c2h2-o2',groep:'h',naam:'Acetyleen verbranden in een lasbrander',L:[[2,'C2H2'],[5,'O2']],R:[[4,'CO2'],[2,'H2O']]},
  {id:'c2h4-o2',groep:'h',naam:'Etheen verbranden',L:[[1,'C2H4'],[3,'O2']],R:[[2,'CO2'],[2,'H2O']]},
  {id:'hoogoven',groep:'h',naam:'IJzer winnen in de hoogoven',L:[[1,'Fe2O3'],[3,'CO']],R:[[2,'Fe'],[3,'CO2']]},
  {id:'fe2o3-c',groep:'h',naam:'IJzer winnen met koolstof',L:[[2,'Fe2O3'],[3,'C']],R:[[4,'Fe'],[3,'CO2']]},
  {id:'nh3-o2-n2',groep:'h',naam:'Ammoniak verbranden',L:[[4,'NH3'],[3,'O2']],R:[[2,'N2'],[6,'H2O']]},
  {id:'cs2-o2',groep:'h',naam:'Koolstofdisulfide verbranden',L:[[1,'CS2'],[3,'O2']],R:[[1,'CO2'],[2,'SO2']]},
  {id:'nh3-o2-no',groep:'h',naam:'Ammoniak reageert met zuurstof tot stikstofmonoxide',L:[[4,'NH3'],[5,'O2']],R:[[4,'NO'],[6,'H2O']]},
];
/** Groepen zoals in het Reactielab: e = eenvoudig, m = meer getallen, h = grotere moleculen. */
export const GROEP={e:'eenvoudig',m:'meer getallen',h:'grotere moleculen'};
/** Alle stoffen van een reactie op volgorde, met coëfficiënt en kant. */
export const plekken=rx=>[...rx.L.map(([n,f])=>({n,f,kant:'L'})),...rx.R.map(([n,f])=>({n,f,kant:'R'}))];

/* ---------- formules ---------- */
const SUBS='₀₁₂₃₄₅₆₇₈₉';
export const mooi=f=>f.replace(/\d/g,d=>SUBS[d]);
export function atomen(f){
  // telt atomen in een formule, met haakjes: Ca(OH)2 → {Ca:1,O:2,H:2}
  let i=0;const lees=()=>{const t={};
    while(i<f.length&&f[i]!==')'){
      let deel;
      if(f[i]==='('){i++;deel=lees();i++;}
      else{const m=/^[A-Z][a-z]?/.exec(f.slice(i));if(!m)throw new Error('onbekende formule '+f);i+=m[0].length;deel={[m[0]]:1};}
      const g=/^\d+/.exec(f.slice(i));const k=g?+g[0]:1;if(g)i+=g[0].length;
      for(const [e,n] of Object.entries(deel))t[e]=(t[e]||0)+n*k;}
    return t;};
  return lees();
}
export const r1=x=>Math.round(x*10)/10;
export const molmassa=f=>r1(Object.entries(atomen(f)).reduce((s,[e,n])=>s+n*AM[e],0));
/** De som als tekst: "2 × 1,0 + 16,0 = 18,0 u" */
export function somTekst(f){
  const at=Object.entries(atomen(f));if(at.length===1&&at[0][1]===1)return `${nl(molmassa(f))} u (één atoom)`;
  const d=at.map(([e,n])=>n===1?nl(AM[e]):`${n} × ${nl(AM[e])}`);
  return `${d.join(' + ')} = ${nl(molmassa(f))} u`;
}
export const kloptReactie=rx=>{const tel=k=>{const t={};for(const [n,f] of rx[k])for(const [e,a] of Object.entries(atomen(f)))t[e]=(t[e]||0)+n*a;return t;};
  const a=tel('L'),b=tel('R');return Object.keys({...a,...b}).every(e=>a[e]===b[e]);};
export const massaverhouding=(rx,f)=>{const p=plekken(rx).find(x=>x.f===f);return r1(p.n*molmassa(f));};
export function vergelijking(rx){const d=a=>a.map(([n,f])=>(n>1?n+' ':'')+mooi(f)).join(' + ');return `${d(rx.L)} → ${d(rx.R)}`;}

/* ---------- getallen ---------- */
export const nl=(x,d=1)=>(Math.round(x*10**d)/10**d).toFixed(d).replace('.',',');
export const toon=x=>nl(x,Math.abs(x)<1?3:Math.abs(x)<10?2:1);
export function leesGetal(s){
  s=String(s??'').trim().replace(/\s/g,'').replace(/[−–]/g,'-').replace(',','.').replace(/[^\d.\-]/g,'');
  return s===''||s==='.'||s==='-'?NaN:+s;
}
export const dichtbij=(v,w,tol)=>Number.isFinite(v)&&Math.abs(v-w)<=tol+1e-9;
export const tolVoor=w=>Math.max(0.051,Math.abs(w)*0.015);
/** Tolerantie voor een molecuulmassa: ook goed als de leerling met 2 decimalen rekent (Mg = 24,31, Fe = 55,85). */
export const tolM=w=>Math.max(0.051,Math.abs(w)*0.0012);

/* ---------- rekenen met de verhoudingstabel ---------- */
/** a = stof waarvan de massa gegeven is, b = gevraagde stof. */
export const uitkomst=(rx,a,b,m)=>m*massaverhouding(rx,b)/massaverhouding(rx,a);
export const factor=(rx,a,m)=>m/massaverhouding(rx,a);

/**
 * Foutdiagnose voor het eindantwoord.
 * Geeft {soort, stap, tekst}: stap is het id van de stap waar de leerling terug moet kijken.
 */
export function diagnose(o,waarde){
  const {rx,a,b,m}=o,want=uitkomst(rx,a,b,m);
  if(!Number.isFinite(waarde))return {soort:'leeg',stap:'antwoord',tekst:'Vul een getal in.'};
  if(dichtbij(waarde,want,tolVoor(want)))return {soort:'goed'};
  const M=f=>molmassa(f),mv=f=>massaverhouding(rx,f),n=f=>plekken(rx).find(p=>p.f===f).n;
  const nb=STOF[b],na=STOF[a];
  const proef=(x)=>Number.isFinite(x)&&dichtbij(waarde,x,tolVoor(x));
  if(proef(m*mv(a)/mv(b)))return {soort:'omgekeerd',stap:'rij',
    tekst:`Je hebt de rijen omgedraaid. Zet ${toon(m)} ${o.eenheid} in de rij van <b>${na}</b>: van die stof weet je de massa. Het vraagteken komt in de rij van <b>${nb}</b>.`};
  if(n(a)!==n(b)&&proef(m*M(b)/M(a)))return {soort:'coefficient',stap:'verhouding',
    tekst:`Je bent de getallen vóór de formules vergeten. Vermenigvuldig de molecuulmassa met dat getal: ${n(a)} × ${mooi(a)} en ${n(b)} × ${mooi(b)}.`};
  for(const p of plekken(rx)){if(p.f===a||p.f===b)continue;
    if(proef(m*mv(p.f)/mv(a)))return {soort:'stof',stap:'gevraagd',
      tekst:`Je hebt de massa van <b>${STOF[p.f]}</b> uitgerekend. De vraag gaat over <b>${nb}</b>. Lees de vraag nog eens.`};}
  if(proef(want*1000)||proef(want/1000))return {soort:'eenheid',stap:'antwoord',
    tekst:`Kijk naar de eenheid. De massa is gegeven in ${o.eenheid}; je antwoord is dan ook in ${o.eenheid}. Je hoeft niet om te rekenen.`};
  if(proef(m*mv(b)))return {soort:'delen',stap:'deel',
    tekst:`Je hebt vermenigvuldigd, maar niet gedeeld. Ga eerst naar 1 in de middelste kolom: deel door ${nl(mv(a))}.`};
  if(Math.abs(waarde-want)<=Math.abs(want)*0.04)return {soort:'afronding',stap:'antwoord',
    tekst:`Bijna goed: je zit er net naast. Rond je tussendoor af? Reken met de waarden uit de tabel en rond pas aan het eind af op 1 decimaal.`};
  return {soort:'reken',stap:'herhaal',
    tekst:`Dit klopt niet. Volg de pijlen in de rij van <b>${nb}</b>: ${nl(mv(b))} : ${nl(mv(a))} × ${toon(m)}.`};
}

/* ---------- leerpad ---------- */
export const LEVELS=[
  {id:1,titel:'Molecuulmassa met Binas',ex:'MgO: 24,3 + 16,0 = 40,3 u',desc:'Zoek de atoommassa’s op en tel ze op. Let op het aantal atomen van elke soort.'},
  {id:2,titel:'Massaverhouding uit de reactie',ex:'2 Mg + O₂ → 2 MgO: 48,6 : 80,6',desc:'Vermenigvuldig de molecuulmassa met het getal vóór de formule. Zo vind je de verhouding waarin de stoffen reageren.'},
  {id:3,titel:'Rekenen met de verhoudingstabel',ex:'48,6 → 1 → 12,0 g Mg',desc:'De hele route: de verhouding in de eerste kolom, via 1 in de middelste kolom naar de echte massa in de laatste kolom.'},
];
export const ROUND_LEN=6,MASTER=5;
export const SUPPORT=['full','medium','none'];
export const SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};

const LIJST_M=['H2O','CO2','NH3','CH4','O2','MgO','CuO','NaCl','SO2','Al2O3','Fe2O3','CaCO3','CaO','C3H8','C2H6O','C6H12O6','ZnO','FeS','ZnS','H2'];
const kies=(a,rnd)=>a[Math.floor(rnd()*a.length)];

/** Een opgave voor de hele route (level 3) of alleen de verhouding (level 2). */
export function maakRekenopgave(rnd=Math.random,groepen=['e','m','h']){
  const lijst=REACTIES.filter(r=>groepen.includes(r.groep));
  let rx,P,a,b,poging=0;
  // geen paar met zichzelf, en geen paar met verhouding ±1 (zoals S en O₂): dan staat het antwoord bijna in de vraag
  do{rx=kies(lijst,rnd);P=plekken(rx);
    const ia=Math.floor(rnd()*P.length);let ib=Math.floor(rnd()*(P.length-1));if(ib>=ia)ib++;
    a=P[ia].f;b=P[ib].f;}
  while(Math.abs(massaverhouding(rx,b)/massaverhouding(rx,a)-1)<0.05&&poging++<50);
  const eenheid=rnd()<0.25?'kg':'g';
  const m=eenheid==='kg'?r1(1+rnd()*19):(rnd()<0.4?Math.round(5+rnd()*95):r1(2+rnd()*58));
  return {rx,a,b,m,eenheid,want:uitkomst(rx,a,b,m)};
}
/** Zinnen van de opgave, zonder het antwoord. */
export function opgaveTekst(o){
  const {rx,a,b,m,eenheid}=o,P=plekken(rx),pa=P.find(p=>p.f===a),pb=P.find(p=>p.f===b);
  const zin=pa.kant==='L'?`Er reageert ${toon(m)} ${eenheid} ${STOF[a]}.`:`Er ontstaat ${toon(m)} ${eenheid} ${STOF[a]}.`;
  const ander=P.filter(p=>p.kant==='L'&&p.f!==a&&p.f!==b);
  const genoeg=pa.kant==='L'&&ander.length?` Er is genoeg ${ander.map(p=>STOF[p.f]).join(' en ')}.`:'';
  const vraag=pb.kant==='R'?`Hoeveel ${eenheid} ${STOF[b]} ontstaat er?`:`Hoeveel ${eenheid} ${STOF[b]} reageert er?`;
  return {context:`${rx.naam}: ${vergelijking(rx)}`,zin:zin+genoeg,vraag,gevraagdKort:`m(${mooi(b)}) = ? ${eenheid}`,
    terugblik:pb.kant==='R'?`de massa ${STOF[b]} die ontstaat`:`de massa ${STOF[b]} die reageert`};
}

/**
 * Stappen van een vraag. Elke stap: {id, titel, type:'keuze'|'getallen', ...}.
 * keuze: opties[], goed (index), uitleg per fout optioneel
 * getallen: velden[{label, goed, tol, eenheid}]
 * kern:true = de eindvraag (blijft altijd staan).
 */
export function maakVraag(level,support='full',rnd=Math.random){
  if(level===1){
    const f=kies(LIJST_M,rnd),at=atomen(f),els=Object.keys(at);
    const stappen=[];
    if(support==='full')stappen.push({id:'atomen',titel:'Zoek de atoommassa’s op',type:'getallen',
      hint:`Kijk in het beeld of in Binas tabel 33 of 34. Je zoekt: ${els.map(e=>EL_NAAM[e]).join(', ')}.`,
      velden:els.map(e=>({label:`atoommassa ${e} (${EL_NAAM[e]})`,goed:AM[e],tol:0.06,eenheid:'u'}))});
    stappen.push({id:'antwoord',titel:'Reken de molecuulmassa uit',type:'getallen',kern:true,
      hint:`Tel de atomen: ${els.map(e=>`${at[e]} × ${e}`).join(', ')}. Vermenigvuldig en tel op.`,
      velden:[{label:`molecuulmassa ${mooi(f)}`,goed:molmassa(f),tol:tolM(molmassa(f)),eenheid:'u',fouten:foutenM(f)}]});
    return {level,f,ask:`Bereken de molecuulmassa van ${STOF[f]||mooi(f)}.`,big:mooi(f),tag:'molecuulmassa',stappen,
      uitwerking:somTekst(f),gevraagdKort:`molecuulmassa ${mooi(f)} = ? u`,
      els,resultaat:`${mooi(f)} = ${nl(molmassa(f))} u`};
  }
  const o=maakRekenopgave(rnd,support==='full'?['e','m']:['e','m','h']),T=opgaveTekst(o),{rx,a,b}=o,P=plekken(rx);
  const naamOpt=P.map(p=>`${STOF[p.f]} (${mooi(p.f)})`);
  const iA=P.findIndex(p=>p.f===a),iB=P.findIndex(p=>p.f===b);
  // kolommen in de volgorde van de reactievergelijking
  const kolom=iA<iB?[a,b]:[b,a];
  const els=[...new Set([a,b].flatMap(f=>Object.keys(atomen(f))))];
  const st={
    M:{id:'molmassa',titel:'Molecuulmassa’s uitrekenen',type:'getallen',
      hint:`${mooi(a)}: ${somTekst(a)}`.replace(/= [\d,]+ u$/,'= ?')+' · '+`${mooi(b)}: ${somTekst(b)}`.replace(/= [\d,]+ u$/,'= ?'),
      velden:[a,b].map(f=>({label:`molecuulmassa ${mooi(f)}`,goed:molmassa(f),tol:tolM(molmassa(f)),eenheid:'u',fouten:foutenM(f)}))},
    mv:{id:'verhouding',titel:'Massaverhouding: × het getal vóór de formule',type:'getallen',
      hint:[a,b].map(f=>{const n=P.find(p=>p.f===f).n;return `${n} × ${mooi(f)} = ${n} × ${nl(molmassa(f))}`;}).join(' · '),
      velden:[a,b].map(f=>{const n=P.find(p=>p.f===f).n;return {label:`${n} × ${mooi(f)}`,goed:massaverhouding(rx,f),tol:Math.max(0.051,massaverhouding(rx,f)*0.002),eenheid:'u',
        fouten:n>1?[{w:molmassa(f),t:`Dit is de molecuulmassa van één ${mooi(f)}. Vermenigvuldig nog met ${n}: het getal vóór de formule.`},...foutenM(f)]:foutenM(f)};})}
  };
  if(level===2){
    const stappen=[];
    if(support==='full')stappen.push(st.M);
    stappen.push({...st.mv,kern:true});
    return {level,o,ask:`${rx.naam}. Bereken de massaverhouding ${mooi(a)} : ${mooi(b)}.`,big:vergelijking(rx),tag:'massaverhouding',stappen,
      gevraagdKort:`verhouding ${mooi(a)} : ${mooi(b)} = ? : ?`,kolom,els,
      resultaat:`${mooi(a)} : ${mooi(b)} = ${nl(massaverhouding(rx,a))} : ${nl(massaverhouding(rx,b))}`};
  }
  const gevraagd={id:'gevraagd',titel:'Wat moet je uitrekenen?',type:'keuze',vraagbalk:true,
    hint:'Lees de laatste zin van de opgave. Van welke stof wil je de massa weten?',opties:naamOpt,goed:iB,
    fout:i=>i===iA?`Van ${STOF[a]} weet je de massa al. Die staat in de opgave. Wat wil je weten?`:`Daar gaat de vraag niet over. Lees de laatste zin nog eens.`};
  const binas={id:'atomen',titel:'Zoek de atoommassa’s op in Binas',type:'getallen',
    hint:`Binas tabel 33 of 34. Je zoekt: ${els.map(e=>EL_NAAM[e]).join(', ')}.`,
    velden:els.map(e=>({label:`atoommassa ${e} (${EL_NAAM[e]})`,goed:AM[e],tol:0.06,eenheid:'u'}))};
  const M={...st.M,titel:'Vermenigvuldig en tel op'};
  const mv={...st.mv,titel:'Zet de verhouding in de eerste kolom',
    tekst:`Getal vóór de formule × molecuulmassa. Je hebt alleen de rijen van ${STOF[a]} en ${STOF[b]} nodig.`};
  const opt=P.map(p=>`rij van ${STOF[p.f]} (${mooi(p.f)})`);
  const rij={id:'rij',titel:'Zet de echte massa in de laatste kolom',type:'keuze',
    tekst:`In welke rij zet je ${toon(o.m)} ${o.eenheid}?`,
    hint:`De massa hoort in de rij van de stof waarvan je de massa weet.`,opties:opt,goed:iA,
    fout:i=>i===iB?`In de rij van ${STOF[b]} komt het vraagteken: die massa wil je weten.`:`Van ${STOF[P[i].f]} weet je de massa niet.`};
  const mA=massaverhouding(rx,a),mB=massaverhouding(rx,b),mid=mB/mA;
  const deel={id:'deel',titel:'Zet een 1 in de middelste kolom',type:'getallen',
    tekst:`In de rij van ${STOF[a]}: van ${nl(mA)} naar 1. Door welk getal deel je?`,
    hint:`Een getal gedeeld door zichzelf is 1.`,klaar:`${nl(mA)} : ${nl(mA)} = 1`,velden:[{label:`${nl(mA)} : ? = 1`,goed:mA,tol:Math.max(0.051,mA*0.002),eenheid:''}]};
  const keer={id:'keer',titel:'Van 1 naar de echte massa',type:'getallen',
    tekst:`Van 1 naar ${toon(o.m)} ${o.eenheid}. Met welk getal vermenigvuldig je?`,
    hint:`1 × een getal is dat getal zelf.`,klaar:`1 × ${toon(o.m)} = ${toon(o.m)} ${o.eenheid}`,velden:[{label:`1 × ? = ${toon(o.m)}`,goed:o.m,tol:0.051,eenheid:''}]};
  const herhaal={id:'herhaal',titel:`Doe hetzelfde in de rij van ${STOF[b]}`,type:'getallen',
    tekst:`Eerst delen door hetzelfde getal: ${nl(mB)} : ${nl(mA)}.`,
    hint:`Je deelt in elke rij door hetzelfde getal. Rond af op 3 decimalen.`,klaar:`${nl(mB)} : ${nl(mA)} = ${nl(mid,3)}`,
    velden:[{label:`middelste kolom ${mooi(b)}`,goed:mid,tol:Math.max(0.0051,mid*0.006),eenheid:''}]};
  const antwoord={id:'antwoord',titel:'Schrijf het antwoord op',type:'getallen',kern:true,diagnose:true,
    tekst:support==='full'?`Vermenigvuldig met hetzelfde getal als in de rij van ${STOF[a]}: × ${toon(o.m)}.`:'',
    hint:`Volg de pijlen: ${nl(mB)} : ${nl(mA)} × ${toon(o.m)}.`,
    velden:[{label:`massa ${STOF[b]}`,goed:o.want,tol:tolVoor(o.want),eenheid:o.eenheid}]};
  const terug={id:'terugblik',titel:'Kijk terug',type:'keuze',tekst:'Wat heb je nu uitgerekend?',
    opties:[T.terugblik,pa(P,a,T),'de verhouding van de twee stoffen'],goed:0,
    fout:()=>`Kijk naar de vraagbalk: daar staat wat je moest uitrekenen.`};
  let stappen;
  if(support==='full')stappen=[gevraagd,binas,M,mv,rij,deel,keer,herhaal,antwoord,terug];
  else if(support==='medium')stappen=[gevraagd,{...mv,hint:st.M.hint+' · '+st.mv.hint},rij,antwoord,terug];
  else stappen=[gevraagd,antwoord];
  return {level,o,ask:T.context,zin:T.zin,big:T.vraag,tag:'verhoudingstabel',stappen,gevraagdKort:T.gevraagdKort,kolom,els,
    resultaat:`${toon(o.m)} ${o.eenheid} ${mooi(a)} → ${toon(o.want)} ${o.eenheid} ${mooi(b)}`};
}
function pa(P,a,T){const k=P.find(p=>p.f===a).kant;return k==='L'?`de massa ${STOF[a]} die reageert`:`de massa ${STOF[a]} die ontstaat`;}

/** Typische fout bij een molecuulmassa: het aantal atomen (de kleine index) vergeten. */
export function foutenM(f){const at=atomen(f);if(Object.values(at).every(n=>n===1))return [];
  const zonder=r1(Object.keys(at).reduce((s,e)=>s+AM[e],0));
  return [{w:zonder,t:`Let op het aantal atomen. In ${mooi(f)} zit ${Object.entries(at).filter(([,n])=>n>1).map(([e,n])=>`${n} × ${e}`).join(' en ')}.`}];}
/** Zoekt een bekende denkfout bij een veld; geeft de uitlegtekst of ''. */
export function veldFout(v,x){if(!Number.isFinite(x)||!v.fouten)return '';const f=v.fouten.find(f=>dichtbij(x,f.w,0.051));return f?f.t:'';}
/** Controleert één getal; vergevingsgezind voor komma/punt en eenheid erachter. */
export function controleerVeld(v,invoer){const x=leesGetal(invoer);return {ok:dichtbij(x,v.goed,v.tol),waarde:x,leeg:!Number.isFinite(x)};}

/** Telt een opgave mee? De gegeven massa moet altijd binnen de tabel passen. */
export const rondUit=x=>toon(x);

/* ---------- de verhoudingstabel van JT ----------
   Rijen = alle stoffen van de reactie. Kolommen: verhouding | 1 | echte massa.
   Fasen (elke fase is een stap in de uitleg en de animatie):
   0 vraag · 1 Binas · 2 molecuulmassa's · 3 verhouding in kolom 1 · 4 echte massa in kolom 3
   5 een 1 in de middelste kolom · 6 pijl ': getal' · 7 pijl '× getal' · 8 zelfde in de gevraagde rij · 9 antwoord
*/
export const FASEN=10;
export function tabelModel(o,fase){
  const {rx,a,b,m}=o,P=plekken(rx),mA=massaverhouding(rx,a);
  const rows=P.map(p=>{const rol=p.f===a?'a':p.f===b?'b':'';const r={f:p.f,n:p.n,rol,c:{},p:{}};
    if(fase>=3)r.c[1]={v:massaverhouding(rx,p.f),fase:3,rust:!rol};
    if(rol==='a'){if(fase>=4)r.c[3]={v:m,fase:4};if(fase>=5)r.c[2]={v:1,fase:5};
      if(fase>=6)r.p[1]={t:`: ${nl(mA)}`,fase:6};if(fase>=7)r.p[2]={t:`× ${toon(m)}`,fase:7};}
    if(rol==='b'){if(fase>=4)r.c[3]={v:fase>=9?uitkomst(rx,a,b,m):'?',fase:fase>=9?9:4};
      if(fase>=8){r.p[1]={t:`: ${nl(mA)}`,fase:8};r.c[2]={v:massaverhouding(rx,b)/mA,fase:8,d:3};r.p[2]={t:`× ${toon(m)}`,fase:8,laat:true};}}
    return r;});
  const els=[...new Set([a,b].flatMap(f=>Object.keys(atomen(f))))];
  return {fase,rx,rows,els:fase>=1?els:[],som:fase>=2?[a,b].map(f=>`${mooi(f)}: ${somTekst(f)}`):null,a,b,eenheid:o.eenheid||'g'};
}
/** Uitlegtekst per fase, voor de uitleg en de afspeelknop. */
export function faseTekst(o,fase){
  const {rx,a,b,m}=o,P=plekken(rx),n=f=>P.find(p=>p.f===f).n,mA=massaverhouding(rx,a),mB=massaverhouding(rx,b),eh=o.eenheid||'g';
  const T=opgaveTekst({...o,eenheid:eh}),na=STOF[a],nb=STOF[b];
  return [
    {t:'Lees de vraag',p:`${T.zin} ${T.vraag} Schrijf op wat je moet uitrekenen: <b>${T.gevraagdKort}</b>.`,c:T.gevraagdKort},
    {t:'1. Zoek de atoommassa’s op',p:`Gebruik Binas tabel 33 of 34. ${[...new Set([a,b].flatMap(f=>Object.keys(atomen(f))))].map(e=>`${e} = ${nl(AM[e])} u`).join(', ')}.`,c:'Atoommassa’s uit Binas'},
    {t:'2. Vermenigvuldig en tel op',p:`Zit er meer dan 1 atoom in de stof? Vermenigvuldig dan en tel op. ${mooi(a)}: ${somTekst(a)}. ${mooi(b)}: ${somTekst(b)}.`,c:'Molecuulmassa’s'},
    {t:'3. Verhouding in de eerste kolom',p:`Vermenigvuldig met het getal vóór de formule. ${n(a)} × ${nl(molmassa(a))} = <b>${nl(mA)}</b> en ${n(b)} × ${nl(molmassa(b))} = <b>${nl(mB)}</b>. In deze verhouding reageren de stoffen.`,c:`${nl(mA)} : ${nl(mB)}`},
    {t:'4. Echte massa in de laatste kolom',p:`Van ${na} weet je de massa: zet <b>${toon(m)}</b> in die rij, in de laatste kolom. In de rij van ${nb} komt een vraagteken.`,c:`${toon(m)} ${eh} ${mooi(a)}`},
    {t:'5. Zet een 1 in de middelste kolom',p:`In de rij van ${na} zet je een <b>1</b> in de middelste kolom.`,c:'Via 1'},
    {t:'6. Pijl naar de 1',p:`Van ${nl(mA)} naar 1: deel door het getal uit de eerste kolom. Zet bij de pijl <b>: ${nl(mA)}</b>.`,c:`${nl(mA)} : ${nl(mA)} = 1`},
    {t:'7. Pijl naar de echte massa',p:`Van 1 naar ${toon(m)}: vermenigvuldig met het getal uit de derde kolom. Zet bij de pijl <b>× ${toon(m)}</b>.`,c:`1 × ${toon(m)} = ${toon(m)}`},
    {t:`8. Doe hetzelfde in de rij van ${nb}`,p:`Zelfde pijlen, zelfde getallen. ${nl(mB)} : ${nl(mA)} = <b>${nl(mB/mA,3)}</b>. Daarna × ${toon(m)}.`,c:`${nl(mB)} : ${nl(mA)} × ${toon(m)}`},
    {t:'Schrijf het antwoord op',p:`${nl(mB/mA,3)} × ${toon(m)} = <b>${toon(uitkomst(rx,a,b,m))} ${eh}</b>. ${T.terugblik[0].toUpperCase()+T.terugblik.slice(1)} is ${toon(uitkomst(rx,a,b,m))} ${eh}. Klopt de eenheid?`,c:`${T.gevraagdKort.replace('?',toon(uitkomst(rx,a,b,m)))}`},
  ][fase];
}
/** In welke fase staat de tabel na een bepaalde stap van een vraag? */
export const FASE_NA={gevraagd:0,atomen:1,molmassa:2,verhouding:3,rij:4,deel:6,keer:7,herhaal:8,antwoord:9,terugblik:9};
