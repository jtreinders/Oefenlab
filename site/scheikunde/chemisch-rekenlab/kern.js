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
  {id:4,titel:'Overmaat en ondermaat',ex:'12 g Mg + 6 g O₂: wat raakt op?',desc:'Twee beginstoffen. Reken uit hoeveel je van de ene nodig hebt, kijk welke stof opraakt en reken daarmee verder.'},
  {id:5,titel:'Massapercentage',ex:'8,0 massa% suiker in 500 g limonade',desc:'Deel en geheel: het mengsel is 100 %. Reken via 1 met dezelfde verhoudingstabel.'},
  {id:6,titel:'Volumepercentage',ex:'5,0 vol% alcohol in 330 mL bier',desc:'Hetzelfde als massapercentage, maar dan met volumes in mL of L.'},
  {id:7,titel:'Welke aanpak?',ex:'massa% of verhoudingstabel?',desc:'Niet rekenen, wel kiezen: welke aanpak past, welk gegeven heb je niet nodig en wat doe je als eerste?'},
  {id:8,titel:'Alles door elkaar',ex:'reactie, overmaat en procent',desc:'Gemengde sommen. Kies zelf de goede aanpak.'},
];
/** Volgorde in het leerpad: eerst molecuulmassa, dan procenten, dan reacties, dan kiezen en mengen. */
export const LEERPAD=[1,5,6,2,3,4,7,8];
export const ROUND_LEN=6,MASTER=5;
export const SUPPORT=['full','medium','none'];
export const SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};

const LIJST_M=['H2O','CO2','NH3','CH4','O2','MgO','CuO','NaCl','SO2','Al2O3','Fe2O3','CaCO3','CaO','C3H8','C2H6O','C6H12O6','ZnO','FeS','ZnS','H2'];
const kies=(a,rnd)=>a[Math.floor(rnd()*a.length)];
/** Schudt keuzes; geeft {opties, goed} zodat het goede antwoord niet steeds bovenaan staat. */
export function schud(opties,goed,rnd=Math.random){const v=opties.map((t,i)=>({t,i,r:rnd()})).sort((x,y)=>x.r-y.r);
  return {opties:v.map(x=>x.t),goed:v.findIndex(x=>x.i===goed)};}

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
  if(level===8){const q=maakVraag(kies([3,4,5,6],rnd),support,rnd);return {...q,mix:true};}
  if(level===7)return maakAanpakVraag(rnd);
  if(level===5||level===6)return maakProcentVraag(level===5?'massa':'volume',support,rnd);
  if(level===4)return maakOvermaatVraag(support,rnd);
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
    ...schud([T.terugblik,pa(P,a,T),'de verhouding van de twee stoffen'],0,rnd),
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
  const rows=P.map(p=>{const rol=p.f===a?'a':p.f===b?'b':'';const r={f:p.f,n:p.n,rol:rol==='a'&&fase<4?'':rol,c:{},p:{}};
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

/* =====================================================================
   De vraag in gewone taal (staat boven de uitwerking en blijft staan)
   ===================================================================== */
export const hoofd=t=>t.startsWith('ij')?'IJ'+t.slice(2):t[0].toUpperCase()+t.slice(1);
export const getalTekst=m=>Number.isInteger(m)?String(m):toon(m).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'');
const isVerbranding=rx=>/verbrand/i.test(rx.naam);
export function vraagZin(o){
  const {rx,a,b,m}=o,P=plekken(rx),ka=P.find(p=>p.f===a).kant,kb=P.find(p=>p.f===b).kant;
  const eh=(o.eenheid||'g')==='kg'?'kilogram':'gram',g=`${getalTekst(m)} ${eh}`,na=STOF[a],nb=STOF[b],vb=isVerbranding(rx);
  if(ka==='L'&&kb==='L'){
    if(vb&&b==='O2')return `Hoeveel ${eh} zuurstof is er nodig voor de verbranding van ${g} ${na}?`;
    if(vb&&a==='O2')return `Hoeveel ${eh} ${nb} kun je verbranden met ${g} zuurstof?`;
    return `Hoeveel ${eh} ${nb} is er nodig om met ${g} ${na} te reageren?`;}
  if(ka==='L')return vb&&a!=='O2'?`Hoeveel ${eh} ${nb} ontstaat er bij de verbranding van ${g} ${na}?`:`Hoeveel ${eh} ${nb} ontstaat er uit ${g} ${na}?`;
  if(kb==='L')return `Hoeveel ${eh} ${nb} is er nodig om ${g} ${na} te maken?`;
  return `Hoeveel ${eh} ${nb} ontstaat er als er ${g} ${na} ontstaat?`;
}

/* =====================================================================
   Periodiek systeem (opbouw en kleuren zoals Binas vmbo-KGT tabel 34:
   blauw = metaal, geel = niet-metaal). Alleen symbolen; de atoommassa’s
   staan op de kaartjes die uit het systeem komen.
   ===================================================================== */
export const PS_RIJEN=['H,,,,,,,,,,,,,,,,,He','Li,Be,,,,,,,,,,,B,C,N,O,F,Ne','Na,Mg,,,,,,,,,,,Al,Si,P,S,Cl,Ar',
  'K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr','Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe',
  'Cs,Ba,La,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn','Fr,Ra,Ac,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,,,,,,,'].map(r=>r.split(','));
export const NIET_METAAL=new Set('H He B C N O F Ne Si P S Cl Ar Ge As Se Br Kr Sb Te I Xe Po At Rn'.split(' '));

/* =====================================================================
   Elke uitwerking als lijst van fasen: {t, p, c, model}.
   model = wat het beeld laat zien; cellen met fase === model.fase zijn nieuw (animatie).
   ===================================================================== */
/** Rekenen met één bekende massa: de 10 fasen van JT. */
export function fasenEen(o){
  const vraag=vraagZin(o);
  return Array.from({length:FASEN},(_,i)=>({...faseTekst(o,i),model:{...tabelModel(o,i),vraag,binas:i===1}}));
}

/* ---------- overmaat en ondermaat ---------- */
export function overmaatInfo(om){
  const {rx,x,y,mx,my}=om,mv=f=>massaverhouding(rx,f);
  const nodigY=mx*mv(y)/mv(x),yOp=my<nodigY;
  const basis=yOp?y:x,over=yOp?x:y,mB=yOp?my:mx,aanwOver=yOp?mx:my;
  const nodigOver=mB*mv(over)/mv(basis);
  const product=mB*mv(om.p)/mv(basis),rest=aanwOver-nodigOver;
  return {...om,eenheid:om.eenheid||'g',nodigY,yOp,basis,over,mB,aanwOver,nodigOver,product,rest,
    want:om.vraag==='rest'?rest:product};
}
/** Reacties met precies twee beginstoffen. */
export const OVERMAAT_REACTIES=()=>REACTIES.filter(r=>r.L.length===2);
export function maakOvermaat(rnd=Math.random,groepen=['e','m','h']){
  const lijst=OVERMAAT_REACTIES().filter(r=>groepen.includes(r.groep));
  const rx=kies(lijst,rnd),[x,y]=rnd()<0.5?[rx.L[0][1],rx.L[1][1]]:[rx.L[1][1],rx.L[0][1]];
  const p=kies(rx.R,rnd)[1];
  const mx=rnd()<0.5?Math.round(5+rnd()*45):r1(2+rnd()*48);
  const nodig=mx*massaverhouding(rx,y)/massaverhouding(rx,x);
  // duidelijk te veel of te weinig: 45–80 % of 125–185 % van wat nodig is
  const f=rnd()<0.5?0.45+rnd()*0.35:1.25+rnd()*0.6;
  const w=nodig*f,my=w>=10?Math.round(w):w>=1?r1(w):Math.round(w*100)/100;
  return overmaatInfo({rx,x,y,p,mx,my,vraag:rnd()<0.3?'rest':'product',eenheid:'g'});
}
export function overmaatTekst(om){
  const {rx,x,y,p,mx,my}=om,g=m=>`${getalTekst(m)} gram`;
  const zin=`Je laat ${g(mx)} ${STOF[x]} reageren met ${g(my)} ${STOF[y]}.`;
  const vraag=om.vraag==='rest'?'Welke stof is in overmaat, en hoeveel gram blijft daarvan over?':`Hoeveel gram ${STOF[p]} ontstaat er?`;
  return {context:`${rx.naam}: ${vergelijking(rx)}`,zin,vraag,kop:`${zin} ${vraag}`,
    gevraagdKort:om.vraag==='rest'?'m(stof in overmaat) die overblijft = ? g':`m(${mooi(p)}) = ? g`};
}
const leegModel=(rx,eenheid)=>({rx,eenheid,rows:plekken(rx).map(p=>({f:p.f,n:p.n,rol:'',c:{},p:{}})),els:[],som:null,aanwezig:null,oordeel:null,fase:0,binas:false});
const kloon=o=>JSON.parse(JSON.stringify({...o,rx:null}));
/** Overmaat en ondermaat in fasen, met hetzelfde systeem: via 1, dan vergelijken, dan verder met de stof in ondermaat. */
export function overmaatFasen(o){
  const om=o.nodigY===undefined?overmaatInfo(o):o,{rx,x,y,p,mx,my,yOp}=om,mv=f=>massaverhouding(rx,f),eh=om.eenheid;
  const T=overmaatTekst(om),L=[];let M=leegModel(rx,eh);M.vraag=T.kop;
  const zet=(t,pp,c,fn)=>{const rxx=M.rx;M=kloon(M);M.rx=rxx;M.fase=L.length;M.binas=false;fn&&fn(M,L.length);L.push({t,p:pp,c,model:M});};
  const rij=f=>M.rows.find(r=>r.f===f),nx=STOF[x],ny=STOF[y],np=STOF[p],G=m=>`${toon(m)} ${eh}`;
  const viaEen=(i,basis,mB)=>{const rb=rij(basis);rb.rol='a';rb.c[3]={v:mB,fase:i};rb.c[2]={v:1,fase:i};
    rb.p[1]={t:`: ${nl(mv(basis))}`,fase:i};rb.p[2]={t:`× ${toon(mB)}`,fase:i,laat:true};};
  const doelRij=(i,basis,mB,doel,label,laat)=>{const r=rij(doel);r.rol='b';r.p[1]={t:`: ${nl(mv(basis))}`,fase:i,laat};r.c[2]={v:mv(doel)/mv(basis),fase:i,d:3,laat};
    r.p[2]={t:`× ${toon(mB)}`,fase:i,laat:true};r.c[3]={v:mB*mv(doel)/mv(basis),fase:i,label,laat:true};};
  const inGebruik=[x,y,...(om.vraag==='product'?[p]:[])];
  const els=[...new Set(inGebruik.flatMap(f=>Object.keys(atomen(f))))];
  zet('Lees de vraag',`${T.zin} ${T.vraag} Eén beginstof raakt op: die is in <b>ondermaat</b>. Van de andere blijft iets over: die is in <b>overmaat</b>.`,'Welke stof raakt op?',
    m=>{m.aanwezig=[[x,mx],[y,my]];});
  zet('1. Zoek de atoommassa’s op',`Gebruik Binas tabel 33 of 34. ${els.map(e=>`${e} = ${nl(AM[e])} u`).join(', ')}.`,'Atoommassa’s uit Binas',m=>{m.els=els;m.binas=true;});
  zet('2. Vermenigvuldig en tel op',inGebruik.map(f=>`${mooi(f)}: ${somTekst(f)}`).join('. ')+'.','Molecuulmassa’s',m=>{m.som=inGebruik.map(f=>`${mooi(f)}: ${somTekst(f)}`);});
  zet('3. Verhouding in de eerste kolom',`Getal vóór de formule × molecuulmassa: ${inGebruik.map(f=>`${mooi(f)} ${nl(mv(f))}`).join(', ')}.`,inGebruik.map(f=>nl(mv(f))).join(' : '),
    (m,i)=>{for(const r of m.rows)r.c[1]={v:mv(r.f),fase:i,rust:!inGebruik.includes(r.f)};});
  zet(`4. Begin met ${nx}`,`Neem eerst ${nx}: zet ${G(mx)} in de laatste kolom. Reken via 1: <b>: ${nl(mv(x))}</b> en <b>× ${toon(mx)}</b>.`,`${G(mx)} ${mooi(x)}`,(m,i)=>viaEen(i,x,mx));
  zet(`5. Hoeveel ${ny} is er nodig?`,`Dezelfde pijlen in de rij van ${ny}: ${nl(mv(y))} : ${nl(mv(x))} × ${toon(mx)} = <b>${G(om.nodigY)}</b>. Zoveel ${ny} heb je nodig.`,
    `nodig: ${G(om.nodigY)} ${mooi(y)}`,(m,i)=>doelRij(i,x,mx,y,'nodig',false));
  const oordeel=yOp?`Nodig: ${G(om.nodigY)} ${ny}. Aanwezig: ${G(my)}. Te weinig: <b>${ny} raakt op (ondermaat)</b>. ${nx[0].toUpperCase()+nx.slice(1)} is in overmaat.`
                   :`Nodig: ${G(om.nodigY)} ${ny}. Aanwezig: ${G(my)}. Genoeg: <b>${nx} raakt op (ondermaat)</b>. ${ny[0].toUpperCase()+ny.slice(1)} is in overmaat.`;
  zet('6. Vergelijk nodig en aanwezig',oordeel,yOp?`${mooi(y)} raakt op`:`${mooi(x)} raakt op`,m=>{m.oordeel=oordeel;});
  if(yOp){
    zet(`7. Reken verder met ${ny}`,`Je rekent altijd verder met de stof die opraakt. Maak de tabel opnieuw: ${G(my)} ${ny} in de laatste kolom, via 1.`+
      (om.vraag==='rest'?` In de rij van ${nx}: ${nl(mv(x))} : ${nl(mv(y))} × ${toon(my)} = <b>${G(om.nodigOver)}</b> reageert.`:''),
      `${G(my)} ${mooi(y)}`,(m,i)=>{for(const r of m.rows){r.c={1:{...r.c[1],fase:-1}};r.p={};r.rol='';}viaEen(i,y,my);if(om.vraag==='rest')doelRij(i,y,my,x,'reageert',true);});
  }
  if(om.vraag==='product'){
    zet(`${yOp?8:7}. Dezelfde pijlen in de rij van ${np}`,`${nl(mv(p))} : ${nl(mv(om.basis))} = ${nl(mv(p)/mv(om.basis),3)}, daarna × ${toon(om.mB)}.`,
      `${nl(mv(p))} : ${nl(mv(om.basis))} × ${toon(om.mB)}`,(m,i)=>{const r=rij(p);r.rol='b';r.p[1]={t:`: ${nl(mv(om.basis))}`,fase:i};
        r.c[2]={v:mv(p)/mv(om.basis),fase:i,d:3};r.p[2]={t:`× ${toon(om.mB)}`,fase:i,laat:true};r.c[3]={v:'?',fase:i};});
    zet('Schrijf het antwoord op',`Er ontstaat <b>${G(om.product)} ${np}</b>. ${STOF[om.basis][0].toUpperCase()+STOF[om.basis].slice(1)} raakt op; van ${STOF[om.over]} blijft ${G(om.rest)} over.`,
      `m(${mooi(p)}) = ${G(om.product)}`,(m,i)=>{rij(p).c[3]={v:om.product,fase:i};});
  }else{
    zet('Schrijf het antwoord op',`Van ${STOF[om.over]} was er ${G(om.aanwOver)}. Er reageert ${G(om.nodigOver)}. Er blijft over: ${toon(om.aanwOver)} − ${toon(om.nodigOver)} = <b>${G(om.rest)} ${STOF[om.over]}</b>.`,
      `${G(om.rest)} ${mooi(om.over)} blijft over`,m=>{m.oordeel=`${oordeel} Over: ${toon(om.aanwOver)} − ${toon(om.nodigOver)} = <b>${G(om.rest)} ${STOF[om.over]}</b>.`;});
  }
  return L;
}

/** Foutdiagnose bij overmaat. */
export function diagnoseOvermaat(om,w){
  if(!Number.isFinite(w))return {soort:'leeg',stap:'antwoord',tekst:'Vul een getal in.'};
  const want=om.want;if(dichtbij(w,want,tolVoor(want)))return {soort:'goed'};
  const {rx,x,y,p,mx,my}=om,mv=f=>massaverhouding(rx,f),proef=v=>Number.isFinite(v)&&v>0&&dichtbij(w,v,tolVoor(v));
  if(om.vraag==='product'){
    const fout=om.yOp?mx*mv(p)/mv(x):my*mv(p)/mv(y);
    if(proef(fout))return {soort:'overmaat',stap:'ondermaat',tekst:`Je rekent met de stof in <b>overmaat</b> (${STOF[om.over]}). Daarvan reageert niet alles. Reken met de stof die opraakt: ${STOF[om.basis]}.`};
    if(proef(mx+my))return {soort:'optellen',stap:'ondermaat',tekst:'Je hebt de massa’s opgeteld. Dat mag alleen als alles reageert. Hier blijft iets over.'};
  }else{
    if(proef(om.nodigOver))return {soort:'reageert',stap:'antwoord',tekst:`Dat is hoeveel ${STOF[om.over]} er reageert. Trek dat af van wat er was: ${toon(om.aanwOver)} − ${toon(om.nodigOver)}.`};
    const andersom=om.yOp?my-om.nodigY:mx-my*mv(x)/mv(y);
    if(proef(Math.abs(andersom)))return {soort:'overmaat',stap:'ondermaat',tekst:'Je hebt de verkeerde stof in overmaat genomen. Kijk welke stof opraakt.'};
  }
  if(Math.abs(w-want)<=Math.abs(want)*0.04)return {soort:'afronding',stap:'antwoord',tekst:'Bijna goed: je zit er net naast. Rond pas aan het eind af.'};
  return {soort:'reken',stap:'antwoord',tekst:'Dit klopt niet. Volg de pijlen in de tabel nog eens.'};
}

/** Een oefenvraag over overmaat (onderdeel 4). Elke stap weet in welke fase het beeld dan staat. */
function maakOvermaatVraag(support,rnd){
  const om=maakOvermaat(rnd,support==='full'?['e','m']:['e','m','h']),T=overmaatTekst(om),{rx,x,y,p,mx}=om;
  const F=overmaatFasen(om),N=F.length-1,mv=f=>massaverhouding(rx,f);
  const inGebruik=[x,y,...(om.vraag==='product'?[p]:[])];
  const els=[...new Set(inGebruik.flatMap(f=>Object.keys(atomen(f))))];
  const opties=om.vraag==='product'
    ?[`de massa ${STOF[p]} die ontstaat`,`welke stof overblijft en hoeveel`,`de massa ${STOF[x]} die nodig is`]
    :[`welke stof overblijft en hoeveel`,`de massa ${STOF[p]} die ontstaat`,`de massa ${STOF[x]} die nodig is`];
  const gevraagd={id:'gevraagd',fase:0,titel:'Wat moet je uitrekenen?',type:'keuze',vraagbalk:true,hint:'Lees de laatste zin van de opgave.',...schud(opties,0,rnd),
    fout:()=>'Lees de laatste zin van de opgave nog eens.'};
  const binas={id:'atomen',fase:1,titel:'Zoek de atoommassa’s op in Binas',type:'getallen',hint:`Binas tabel 33 of 34. Je zoekt: ${els.map(e=>EL_NAAM[e]).join(', ')}.`,
    velden:els.map(e=>({label:`atoommassa ${e} (${EL_NAAM[e]})`,goed:AM[e],tol:0.06,eenheid:'u'}))};
  const M={id:'molmassa',fase:2,titel:'Vermenigvuldig en tel op',type:'getallen',hint:inGebruik.map(f=>`${mooi(f)}: ${somTekst(f).replace(/= [\d,]+ u$/,'= ?')}`).join(' · '),
    velden:inGebruik.map(f=>({label:`molecuulmassa ${mooi(f)}`,goed:molmassa(f),tol:tolM(molmassa(f)),eenheid:'u',fouten:foutenM(f)}))};
  const V={id:'verhouding',fase:3,titel:'Zet de verhouding in de eerste kolom',type:'getallen',tekst:'Getal vóór de formule × molecuulmassa.',
    hint:inGebruik.map(f=>{const n=plekken(rx).find(q=>q.f===f).n;return `${n} × ${nl(molmassa(f))}`;}).join(' · '),
    velden:inGebruik.map(f=>{const n=plekken(rx).find(q=>q.f===f).n;return {label:`${n} × ${mooi(f)}`,goed:mv(f),tol:Math.max(0.051,mv(f)*0.002),eenheid:'u',
      fouten:n>1?[{w:molmassa(f),t:`Vermenigvuldig nog met ${n}: het getal vóór de formule.`}]:[]};})};
  const nodig={id:'nodig',fase:5,titel:`Hoeveel ${STOF[y]} is er nodig?`,type:'getallen',
    tekst:`Begin met ${STOF[x]}: ${toon(mx)} g in de laatste kolom, via 1. Hoeveel g ${STOF[y]} is nodig voor ${toon(mx)} g ${STOF[x]}?`,
    hint:`Volg de pijlen in de rij van ${STOF[y]}: ${nl(mv(y))} : ${nl(mv(x))} × ${toon(mx)}.`,klaar:`nodig: ${toon(om.nodigY)} g ${STOF[y]}`,
    velden:[{label:`nodig ${STOF[y]}`,goed:om.nodigY,tol:tolVoor(om.nodigY),eenheid:'g'}]};
  const op=om.yOp?1:0;
  const onder={id:'ondermaat',fase:6,titel:'Welke stof raakt op?',type:'keuze',
    tekst:`Nodig: ${toon(om.nodigY)} g ${STOF[y]}. Aanwezig: ${toon(om.my)} g. Welke stof is in ondermaat?`,
    hint:'Is er minder dan nodig? Dan raakt die stof op.',opties:[`${STOF[x]} (${mooi(x)})`,`${STOF[y]} (${mooi(y)})`],goed:op,
    fout:()=>om.yOp?`Er is minder ${STOF[y]} dan nodig. Dus ${STOF[y]} raakt op.`:`Er is genoeg ${STOF[y]}. Dus ${STOF[x]} raakt op.`};
  if(support==='medium'||support==='none')onder.tekst=support==='none'?'Welke stof raakt op (ondermaat)?':onder.tekst;
  const antwoord={id:'antwoord',fase:N,titel:'Schrijf het antwoord op',type:'getallen',kern:true,diagnose:'overmaat',
    tekst:support==='full'?`Reken verder met de stof die opraakt: ${STOF[om.basis]}.`:'',
    hint:om.vraag==='product'?`${nl(mv(p))} : ${nl(mv(om.basis))} × ${toon(om.mB)}.`:`${toon(om.aanwOver)} − wat er reageert.`,
    velden:[{label:om.vraag==='product'?`massa ${STOF[p]}`:`over van de stof in overmaat`,goed:om.want,tol:tolVoor(om.want),eenheid:'g'}]};
  let stappen;
  if(support==='full')stappen=[gevraagd,binas,M,V,nodig,onder,antwoord];
  else if(support==='medium')stappen=[gevraagd,{...V,hint:M.hint+' · '+V.hint},nodig,onder,antwoord];
  else stappen=[gevraagd,onder,antwoord];
  return {level:4,o:om,om,ask:T.context,zin:T.zin,big:T.vraag,tag:'overmaat',stappen,gevraagdKort:T.gevraagdKort,els,fasen:F,
    resultaat:om.vraag==='product'?`${toon(om.product)} g ${mooi(p)} (${STOF[om.basis]} raakt op)`:`${toon(om.rest)} g ${mooi(om.over)} blijft over`};
}

/* =====================================================================
   Massa- en volumepercentage, met dezelfde verhoudingstabel via 1.
   Rijen: de stof (deel) en het mengsel (geheel = 100 %).
   ===================================================================== */
export const PROCENT_CONTEXT={
  massa:[{stof:'suiker',mengsel:'limonade',M:[200,1000],p:[6,12]},{stof:'zout',mengsel:'zeewater',M:[500,2000],p:[3,4]},
    {stof:'vet',mengsel:'kaas',M:[20,500],p:[20,35]},{stof:'koper',mengsel:'messing',M:[50,500],p:[60,70]},
    {stof:'ijzer',mengsel:'ijzererts',M:[100,1000],p:[40,70]},{stof:'suiker',mengsel:'ketchup',M:[100,500],p:[20,25]},
    {stof:'eiwit',mengsel:'kwark',M:[100,500],p:[7,10]}],
  volume:[{stof:'alcohol',mengsel:'bier',M:[250,500],p:[4,6],eh:'mL'},{stof:'alcohol',mengsel:'wijn',M:[100,750],p:[11,14],eh:'mL'},
    {stof:'zuurstof',mengsel:'lucht',M:[5,100],p:[21,21],eh:'L'},{stof:'stikstof',mengsel:'lucht',M:[5,100],p:[78,78],eh:'L'},
    {stof:'koolstofdioxide',mengsel:'uitademlucht',M:[2,20],p:[4,4],eh:'L'},{stof:'alcohol',mengsel:'handgel',M:[50,500],p:[60,80],eh:'mL'}]};
const EH_WOORD={g:'gram',kg:'kilogram',mL:'mL',L:'liter'};
export function procentInfo(pr){
  const eh=pr.ctx.eh||'g',{M,p,m}=pr,want=pr.type==='deel'?M*p/100:pr.type==='procent'?m/M*100:m/p*100;
  return {...pr,eh,want};
}
export function maakProcent(soort,rnd=Math.random,types=['deel','procent','totaal']){
  const ctx=kies(PROCENT_CONTEXT[soort],rnd),type=kies(types,rnd);
  const [a,b]=ctx.M;let M=b<=100?Math.round(a+rnd()*(b-a)):Math.round((a+rnd()*(b-a))/10)*10;
  if(M===100)M=b<=100?99:110;  // bij 100 staat het antwoord al in de vraag
  const p=ctx.p[0]===ctx.p[1]?ctx.p[0]:r1(ctx.p[0]+rnd()*(ctx.p[1]-ctx.p[0])),m=r1(M*p/100);
  return procentInfo({soort,ctx,type,M,p:type==='procent'?r1(m/M*100):p,m});
}
export function procentTekst(pr){
  const fp=v=>getalTekst(v);
  const {ctx,type,M,p,m,eh,soort}=pr,naam=soort==='massa'?'massapercentage':'volumepercentage',afk=soort==='massa'?'massa%':'vol%';
  const g=x=>`${getalTekst(x)} ${EH_WOORD[eh]}`,H=hoofd,grootheid=soort==='massa'?'m':'V';
  const r={naam,afk};
  if(type==='deel'){r.zin=`${H(ctx.mengsel)} bevat ${fp(p)} ${afk} ${ctx.stof}.`;r.vraag=`Hoeveel ${EH_WOORD[eh]} ${ctx.stof} zit er in ${g(M)} ${ctx.mengsel}?`;r.kort=`${grootheid}(${ctx.stof}) = ? ${eh}`;r.wat=`hoeveel ${ctx.stof} erin zit`;}
  else if(type==='procent'){r.zin=`In ${g(M)} ${ctx.mengsel} zit ${g(m)} ${ctx.stof}.`;r.vraag=`Wat is het ${naam} ${ctx.stof}?`;r.kort=`${naam} = ? %`;r.wat=`het ${naam}`;}
  else{r.zin=`${H(ctx.mengsel)} bevat ${fp(p)} ${afk} ${ctx.stof}.`;r.vraag=`Hoeveel ${EH_WOORD[eh]} ${ctx.mengsel} bevat ${g(m)} ${ctx.stof}?`;r.kort=`${grootheid}(${ctx.mengsel}) = ? ${eh}`;r.wat=`hoeveel ${ctx.mengsel} je nodig hebt`;}
  r.kop=`${r.zin} ${r.vraag}`;return r;
}
/** Welke getallen staan waar? kol1 = bekende soort getal, kol3 = de andere; basis = rij waarvan je beide weet. */
function procentOpzet(pr){
  const {type,M,p,m,eh}=pr,pct=type!=='procent';
  const k1=pct?{deel:p,geheel:100}:{deel:m,geheel:M};
  const basis=type==='totaal'?'deel':'geheel',doel=basis==='deel'?'geheel':'deel';
  const b3=type==='deel'?M:type==='procent'?100:m;
  const naamGr=pr.soort==='massa'?'massa':'volume';
  return {k1,basis,doel,b3,kop1:pct?'procent (%)':`${naamGr} (${eh})`,kop3:pct?`${naamGr} (${eh})`:'procent (%)',e3:pct?eh:'%'};
}
export function procentFasen(pr){
  pr=pr.want===undefined?procentInfo(pr):pr;const fm=v=>getalTekst(v);const T=procentTekst(pr),O=procentOpzet(pr),{ctx}=pr,L=[];
  const rows=[{f:'deel',naam:ctx.stof,rol:'',c:{},p:{}},{f:'geheel',naam:ctx.mengsel,rol:'',c:{},p:{}}];
  let M={rx:null,rows,kop1:O.kop1,kop3:O.kop3,eenheid:O.e3,els:[],som:null,vraag:T.kop,fase:0};
  const zet=(t,pp,c,fn)=>{M=JSON.parse(JSON.stringify(M));M.fase=L.length;fn&&fn(M,L.length);L.push({t,p:pp,c,model:M});};
  const rij=(m,f)=>m.rows.find(r=>r.f===f),x=O.k1[O.basis],y=O.b3,mid=O.k1[O.doel]/x,nm=r=>r==='deel'?ctx.stof:ctx.mengsel;
  zet('Lees de vraag',`${T.kop} Het mengsel is het geheel: dat is <b>100 %</b>. ${hoofd(ctx.stof)} is een deel ervan.`,T.kort,
    m=>{rij(m,'geheel').rol='';});
  zet('1. Deel en geheel in de eerste kolom',pr.type==='procent'?`Zet de ${O.kop1.split(' ')[0]}’s in de eerste kolom: ${ctx.stof} ${fm(pr.m)} en ${ctx.mengsel} ${fm(pr.M)}.`:`Zet de procenten in de eerste kolom: ${ctx.mengsel} is <b>100 %</b>, ${ctx.stof} is <b>${fm(pr.p)} %</b>.`,
    `${nm('deel')}: ${fm(O.k1.deel)} · ${nm('geheel')}: ${fm(O.k1.geheel)}`,(m,i)=>{for(const r of m.rows)r.c[1]={v:O.k1[r.f],t:fm(O.k1[r.f]),fase:i};});
  zet('2. Wat weet je nog?',`Van ${nm(O.basis)} weet je ook het andere getal: zet <b>${fm(y)}</b> in de laatste kolom. In de rij van ${nm(O.doel)} komt een vraagteken.`,
    `${fm(y)} ${O.e3}`,(m,i)=>{const b=rij(m,O.basis);b.rol='a';b.c[3]={v:y,t:fm(y),fase:i};const d=rij(m,O.doel);d.rol='b';d.c[3]={v:'?',fase:i};});
  zet('3. Een 1 in de middelste kolom',`Van ${fm(x)} naar 1: deel door het getal uit de eerste kolom. Zet bij de pijl <b>: ${fm(x)}</b>.`,`${fm(x)} : ${fm(x)} = 1`,
    (m,i)=>{const b=rij(m,O.basis);b.c[2]={v:1,fase:i};b.p[1]={t:`: ${fm(x)}`,fase:i};});
  zet('4. Pijl naar de laatste kolom',`Van 1 naar ${fm(y)}: vermenigvuldig met het getal uit de laatste kolom. Zet bij de pijl <b>× ${fm(y)}</b>.`,`1 × ${fm(y)} = ${fm(y)}`,
    (m,i)=>{rij(m,O.basis).p[2]={t:`× ${fm(y)}`,fase:i};});
  zet(`5. Doe hetzelfde in de rij van ${nm(O.doel)}`,`Zelfde pijlen: ${fm(O.k1[O.doel])} : ${fm(x)} = <b>${nl(mid,3)}</b>, daarna × ${fm(y)}.`,`${fm(O.k1[O.doel])} : ${fm(x)} × ${fm(y)}`,
    (m,i)=>{const d=rij(m,O.doel);d.p[1]={t:`: ${fm(x)}`,fase:i};d.c[2]={v:mid,fase:i,d:3};d.p[2]={t:`× ${fm(y)}`,fase:i,laat:true};});
  zet('Schrijf het antwoord op',`${nl(mid,3)} × ${fm(y)} = <b>${toon(pr.want)} ${O.e3}</b>. ${hoofd(T.wat)}: ${toon(pr.want)} ${O.e3}.`,T.kort.replace('?',toon(pr.want)),
    (m,i)=>{rij(m,O.doel).c[3]={v:pr.want,t:toon(pr.want),fase:i};});
  return L;
}
export function diagnoseProcent(pr,w){
  if(!Number.isFinite(w))return {soort:'leeg',stap:'antwoord',tekst:'Vul een getal in.'};
  if(dichtbij(w,pr.want,tolVoor(pr.want)))return {soort:'goed'};
  const {M,p,m,type}=pr,proef=v=>Number.isFinite(v)&&v>0&&dichtbij(w,v,tolVoor(v));
  if(type==='procent'){if(proef(m/M))return {soort:'honderd',stap:'keer',tekst:'Je bent × 100 vergeten. Een percentage is deel : geheel × 100.'};
    if(proef(M/m*100))return {soort:'omgekeerd',stap:'geheel',tekst:'Je hebt geheel : deel gedaan. Het is andersom: deel : geheel × 100.'};}
  if(type==='deel'){if(proef(M*p))return {soort:'honderd',stap:'deel',tekst:'Je bent : 100 vergeten. 100 % hoort bij het hele mengsel.'};
    if(proef(M/p*100))return {soort:'omgekeerd',stap:'geheel',tekst:'Je hebt het deel en het geheel omgedraaid. Het mengsel is 100 %.'};}
  if(type==='totaal'){if(proef(m*p/100))return {soort:'omgekeerd',stap:'geheel',tekst:'Je hebt het deel uitgerekend, maar je zoekt het geheel (100 %). Reken: deel : procent × 100.'};
    if(proef(m/p))return {soort:'honderd',stap:'keer',tekst:'Je bent × 100 vergeten.'};}
  if(Math.abs(w-pr.want)<=Math.abs(pr.want)*0.04)return {soort:'afronding',stap:'antwoord',tekst:'Bijna goed: je zit er net naast. Rond pas aan het eind af.'};
  return {soort:'reken',stap:'antwoord',tekst:'Dit klopt niet. Volg de pijlen in de tabel nog eens.'};
}
function maakProcentVraag(soort,support,rnd){
  const pr=maakProcent(soort,rnd),T=procentTekst(pr),O=procentOpzet(pr),F=procentFasen(pr),{ctx}=pr;
  const fm=v=>getalTekst(v),x=O.k1[O.basis],y=O.b3,mid=O.k1[O.doel]/x,nm=r=>r==='deel'?ctx.stof:ctx.mengsel;
  const opties=[{deel:`de hoeveelheid ${ctx.stof}`,procent:`het ${T.naam}`,totaal:`de hoeveelheid ${ctx.mengsel}`}[pr.type],
    ...['deel','procent','totaal'].filter(t=>t!==pr.type).map(t=>({deel:`de hoeveelheid ${ctx.stof}`,procent:`het ${T.naam}`,totaal:`de hoeveelheid ${ctx.mengsel}`}[t]))];
  const gevraagd={id:'gevraagd',fase:0,titel:'Wat moet je uitrekenen?',type:'keuze',vraagbalk:true,hint:'Lees de laatste zin van de opgave.',...schud(opties,0,rnd),
    fout:()=>'Lees de laatste zin van de opgave nog eens.'};
  const geheel={id:'geheel',fase:1,titel:'Wat is het geheel (100 %)?',type:'keuze',tekst:'Het geheel is altijd 100 %. Wat is hier het geheel?',
    hint:'Het geheel is het hele mengsel. De stof is een deel ervan.',...schud([`${ctx.mengsel}`,`${ctx.stof}`],0,rnd),fout:()=>`${hoofd(ctx.stof)} is een deel van ${ctx.mengsel}. Het hele mengsel is 100 %.`};
  const deel={id:'deel',fase:3,titel:'Zet een 1 in de middelste kolom',type:'getallen',tekst:`In de rij van ${nm(O.basis)}: van ${fm(x)} naar 1. Door welk getal deel je?`,
    hint:'Een getal gedeeld door zichzelf is 1.',klaar:`${fm(x)} : ${fm(x)} = 1`,velden:[{label:`${fm(x)} : ? = 1`,goed:x,tol:Math.max(0.051,x*0.002),eenheid:''}]};
  const keer={id:'keer',fase:4,titel:'Van 1 naar de laatste kolom',type:'getallen',tekst:`Van 1 naar ${fm(y)} ${O.e3}. Met welk getal vermenigvuldig je?`,
    hint:'1 × een getal is dat getal zelf.',klaar:`1 × ${fm(y)} = ${fm(y)} ${O.e3}`,velden:[{label:`1 × ? = ${fm(y)}`,goed:y,tol:Math.max(0.051,y*0.002),eenheid:''}]};
  const herhaal={id:'herhaal',fase:5,titel:`Doe hetzelfde in de rij van ${nm(O.doel)}`,type:'getallen',tekst:`Eerst delen door hetzelfde getal: ${fm(O.k1[O.doel])} : ${fm(x)}.`,
    hint:'Rond af op 3 decimalen.',klaar:`${fm(O.k1[O.doel])} : ${fm(x)} = ${nl(mid,3)}`,velden:[{label:`middelste kolom ${nm(O.doel)}`,goed:mid,tol:Math.max(0.0051,mid*0.006),eenheid:''}]};
  const antwoord={id:'antwoord',fase:F.length-1,titel:'Schrijf het antwoord op',type:'getallen',kern:true,diagnose:'procent',
    tekst:support==='full'?`Vermenigvuldig met hetzelfde getal: × ${fm(y)}.`:'',hint:`${fm(O.k1[O.doel])} : ${fm(x)} × ${fm(y)}`,
    velden:[{label:T.kort.replace(' = ? '+O.e3,'').replace(' = ? %',''),goed:pr.want,tol:tolVoor(pr.want),eenheid:O.e3}]};
  const stappen=support==='full'?[gevraagd,geheel,deel,keer,herhaal,antwoord]:support==='medium'?[gevraagd,geheel,antwoord]:[gevraagd,antwoord];
  return {level:soort==='massa'?5:6,pr,ask:T.naam[0].toUpperCase()+T.naam.slice(1),zin:T.zin,big:T.vraag,tag:T.naam,stappen,gevraagdKort:T.kort,fasen:F,
    resultaat:`${T.kort.replace('?',toon(pr.want))}`};
}

/* =====================================================================
   Welke aanpak? Kiezen zonder rekenen (onderdeel 7)
   ===================================================================== */
export const AANPAK={
  een:'verhoudingstabel met één bekende massa',over:'overmaat en ondermaat',massa:'massapercentage',volume:'volumepercentage',molecuul:'molecuulmassa met Binas'};
const OVERBODIG=['Het is 20 °C in het lokaal.','De proef duurt 5 minuten.','Je gebruikt een bekerglas van 250 mL.','Je werkt samen met twee klasgenoten.','Het is dinsdagochtend.'];
export function maakAanpakVraag(rnd=Math.random){
  const soort=kies(['een','over','massa','volume','molecuul'],rnd),extra=kies(OVERBODIG,rnd);
  let tekst,nodig,eerste,rx=null;
  if(soort==='een'){const o=maakRekenopgave(rnd);rx=o.rx;tekst=vraagZin(o);nodig=[`${getalTekst(o.m)} gram ${STOF[o.a]}`,`de reactievergelijking`];eerste='Atoommassa’s opzoeken in Binas';}
  else if(soort==='over'){const om=maakOvermaat(rnd);rx=om.rx;const T=overmaatTekst(om);tekst=T.kop;nodig=[`${getalTekst(om.mx)} gram ${STOF[om.x]}`,`${getalTekst(om.my)} gram ${STOF[om.y]}`];eerste='Atoommassa’s opzoeken in Binas';}
  else if(soort==='molecuul'){const f=kies(LIJST_M,rnd);tekst=`Bereken de molecuulmassa van ${STOF[f]||mooi(f)} (${mooi(f)}).`;nodig=[`de formule ${mooi(f)}`,'de atoommassa’s uit Binas'];eerste='Atoommassa’s opzoeken in Binas';}
  else{const pr=maakProcent(soort,rnd);const T=procentTekst(pr);tekst=T.kop;nodig=T.kop.match(/[\d,]+ (gram|mL|liter|massa%|vol%)( [a-z]+)?/g)||[T.zin];eerste='Bepalen wat het deel is en wat het geheel (100 %)';}
  const zinnen=soort==='molecuul'?`${tekst} ${extra}`:`${extra} ${tekst}`;
  const methodeOpts=Object.keys(AANPAK).map(k=>AANPAK[k]);
  const cue={een:'Er is één massa gegeven en een reactie: dat is de verhoudingstabel.',over:'Er staan twee beginstoffen mét een massa: kijk welke stof opraakt.',
    massa:'Het gaat om een stof in een mengsel, met massa’s: dat is massapercentage.',volume:'Het gaat om volumes (mL of L) van een stof in een mengsel: volumepercentage.',
    molecuul:'Er is geen massa gegeven, alleen een formule: reken de molecuulmassa uit.'}[soort];
  const methode={id:'methode',titel:'Welke aanpak past?',type:'keuze',kern:true,hint:'Kijk welke gegevens er zijn: één of twee massa’s, een reactie, procenten of volumes?',
    ...schud(methodeOpts,methodeOpts.indexOf(AANPAK[soort]),rnd),fout:()=>cue};
  const overbodig={id:'overbodig',titel:'Welk gegeven heb je niet nodig?',type:'keuze',hint:'Wat staat er in de opgave dat niets met de som te maken heeft?',
    ...schud([extra.replace(/\.$/,''),...nodig.slice(0,2)],0,rnd),fout:()=>'Dat gegeven heb je wel nodig. Zoek een zin die niets met de stoffen te maken heeft.'};
  const eersteOpts=['Atoommassa’s opzoeken in Binas','Bepalen wat het deel is en wat het geheel (100 %)','Alle getallen uit de opgave optellen'];
  const stap1={id:'eerste',titel:'Wat doe je als eerste?',type:'keuze',hint:'Na “wat moet ik uitrekenen?” komt de eerste rekenstap.',...schud(eersteOpts,eersteOpts.indexOf(eerste),rnd),
    fout:()=>soort==='massa'||soort==='volume'?'Bij een percentage heb je Binas niet nodig. Je begint met deel en geheel.':'Bij een reactie of formule heb je de atoommassa’s uit Binas nodig.'};
  return {level:7,soort,rx,ask:'Lees de opgave. Je hoeft niet te rekenen.',zin:zinnen,big:'',tag:'aanpak',stappen:[overbodig,stap1,methode],gevraagdKort:'Welke aanpak?',
    resultaat:`${AANPAK[soort]}`,vraagTekst:zinnen};
}
