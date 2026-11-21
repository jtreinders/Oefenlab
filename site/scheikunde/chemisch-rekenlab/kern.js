/* =====================================================================
   Chemisch Rekenlab – kern (geen DOM).
   Molecuulmassa, massaverhouding bij een reactie en rekenen met de
   verhoudingstabel, met stappen per hulpstand en een foutdiagnose.
   Atoommassa's met 1 decimaal, gelijk aan het Massalab en Binas vmbo-KGT tabel 33 (gecontroleerd 21-11-2026).
   Getest met: node --test bronnen/tests/chemisch-rekenlab.test.mjs
   ===================================================================== */

/* ---------- atoommassa's (u), 1 decimaal ---------- */
export const AM={H:1.0,C:12.0,N:14.0,O:16.0,Na:23.0,Mg:24.3,Al:27.0,S:32.1,Cl:35.5,K:39.1,Ca:40.1,Fe:55.8,Cu:63.5,Zn:65.4};
export const EL_NAAM={H:'waterstof',C:'koolstof',N:'stikstof',O:'zuurstof',Na:'natrium',Mg:'magnesium',Al:'aluminium',S:'zwavel',Cl:'chloor',K:'kalium',Ca:'calcium',Fe:'ijzer',Cu:'koper',Zn:'zink'};

/* ---------- stoffen ---------- */
export const STOF={
  Mg:'magnesium',O2:'zuurstof',MgO:'magnesiumoxide',C:'koolstof',CO2:'koolstofdioxide',H2:'waterstof',H2O:'water',
  CH4:'methaan',C3H8:'propaan',Fe:'ijzer',Fe2O3:'ijzer(III)oxide',Cu:'koper',CuO:'koper(II)oxide',Al:'aluminium',
  Al2O3:'aluminiumoxide',S:'zwavel',SO2:'zwaveldioxide',Na:'natrium',Cl2:'chloor',NaCl:'natriumchloride',FeS:'ijzer(II)sulfide',
  N2:'stikstof',NH3:'ammoniak',CaCO3:'calciumcarbonaat',CaO:'calciumoxide',C2H6O:'ethanol',C6H12O6:'glucose',Zn:'zink',ZnO:'zinkoxide',ZnS:'zinksulfide'
};

/* ---------- reacties (kloppend; L = beginstoffen, R = reactieproducten) ---------- */
export const REACTIES=[
  {id:'mg-o2',naam:'Magnesium verbranden',L:[[2,'Mg'],[1,'O2']],R:[[2,'MgO']]},
  {id:'c-o2',naam:'Houtskool verbranden',L:[[1,'C'],[1,'O2']],R:[[1,'CO2']]},
  {id:'h2-o2',naam:'Waterstof verbranden',L:[[2,'H2'],[1,'O2']],R:[[2,'H2O']]},
  {id:'ch4-o2',naam:'Aardgas (methaan) verbranden',L:[[1,'CH4'],[2,'O2']],R:[[1,'CO2'],[2,'H2O']]},
  {id:'c3h8-o2',naam:'Propaan verbranden',L:[[1,'C3H8'],[5,'O2']],R:[[3,'CO2'],[4,'H2O']]},
  {id:'fe-o2',naam:'IJzer reageert met zuurstof',L:[[4,'Fe'],[3,'O2']],R:[[2,'Fe2O3']]},
  {id:'cu-o2',naam:'Koper verhitten in lucht',L:[[2,'Cu'],[1,'O2']],R:[[2,'CuO']]},
  {id:'al-o2',naam:'Aluminium verbranden',L:[[4,'Al'],[3,'O2']],R:[[2,'Al2O3']]},
  {id:'s-o2',naam:'Zwavel verbranden',L:[[1,'S'],[1,'O2']],R:[[1,'SO2']]},
  {id:'zn-o2',naam:'Zink verbranden',L:[[2,'Zn'],[1,'O2']],R:[[2,'ZnO']]},
  {id:'na-cl2',naam:'Natrium reageert met chloor',L:[[2,'Na'],[1,'Cl2']],R:[[2,'NaCl']]},
  {id:'fe-s',naam:'IJzer en zwavel verhitten',L:[[1,'Fe'],[1,'S']],R:[[1,'FeS']]},
  {id:'zn-s',naam:'Zink en zwavel verhitten',L:[[1,'Zn'],[1,'S']],R:[[1,'ZnS']]},
  {id:'n2-h2',naam:'Ammoniak maken',L:[[1,'N2'],[3,'H2']],R:[[2,'NH3']]},
  {id:'caco3',naam:'Kalksteen ontleden',L:[[1,'CaCO3']],R:[[1,'CaO'],[1,'CO2']]},
  {id:'h2o-el',naam:'Water ontleden (elektrolyse)',L:[[2,'H2O']],R:[[2,'H2'],[1,'O2']]},
  {id:'c2h6o-o2',naam:'Alcohol (ethanol) verbranden',L:[[1,'C2H6O'],[3,'O2']],R:[[2,'CO2'],[3,'H2O']]},
  {id:'vergisting',naam:'Glucose vergisten',L:[[1,'C6H12O6']],R:[[2,'C2H6O'],[2,'CO2']]},
];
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
  const d=Object.entries(atomen(f)).map(([e,n])=>n===1?nl(AM[e]):`${n} × ${nl(AM[e])}`);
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
  if(proef(m*mv(a)/mv(b)))return {soort:'omgekeerd',stap:'tabel',
    tekst:`Je hebt de verhouding omgedraaid. Zet ${toon(m)} ${o.eenheid} onder <b>${na}</b>: van die stof weet je de massa. Het vraagteken komt onder <b>${nb}</b>.`};
  if(n(a)!==n(b)&&proef(m*M(b)/M(a)))return {soort:'coefficient',stap:'verhouding',
    tekst:`Je bent de getallen vóór de formules vergeten. Vermenigvuldig de molecuulmassa met dat getal: ${n(a)} × ${mooi(a)} en ${n(b)} × ${mooi(b)}.`};
  for(const p of plekken(rx)){if(p.f===a||p.f===b)continue;
    if(proef(m*mv(p.f)/mv(a)))return {soort:'stof',stap:'gevraagd',
      tekst:`Je hebt de massa van <b>${STOF[p.f]}</b> uitgerekend. De vraag gaat over <b>${nb}</b>. Lees de vraag nog eens.`};}
  if(proef(want*1000)||proef(want/1000))return {soort:'eenheid',stap:'antwoord',
    tekst:`Kijk naar de eenheid. De massa is gegeven in ${o.eenheid}; je antwoord is dan ook in ${o.eenheid}. Je hoeft niet om te rekenen.`};
  if(proef(m*mv(b)))return {soort:'delen',stap:'tabel',
    tekst:'Je hebt vermenigvuldigd, maar niet gedeeld. Reken eerst uit met welk getal je de bovenste rij vermenigvuldigt: gegeven massa ÷ massaverhouding.'};
  if(Math.abs(waarde-want)<=Math.abs(want)*0.04)return {soort:'afronding',stap:'antwoord',
    tekst:`Bijna goed: je zit er net naast. Rond je tussendoor af? Reken met de waarden uit de tabel en rond pas aan het eind af op 1 decimaal.`};
  return {soort:'reken',stap:'tabel',
    tekst:`Dit klopt niet. Kijk naar de verhoudingstabel: de bovenste rij keer hetzelfde getal geeft de onderste rij. Reken ${toon(m)} ÷ ${nl(mv(a))} × ${nl(mv(b))}.`};
}

/* ---------- leerpad ---------- */
export const LEVELS=[
  {id:1,titel:'Molecuulmassa met Binas',ex:'MgO: 24,3 + 16,0 = 40,3 u',desc:'Zoek de atoommassa’s op en tel ze op. Let op het aantal atomen van elke soort.'},
  {id:2,titel:'Massaverhouding uit de reactie',ex:'2 Mg + O₂ → 2 MgO: 48,6 : 80,6',desc:'Vermenigvuldig de molecuulmassa met het getal vóór de formule. Zo vind je de verhouding waarin de stoffen reageren.'},
  {id:3,titel:'Rekenen met de verhoudingstabel',ex:'12,0 g Mg → 19,9 g MgO',desc:'De hele route: wat wordt gevraagd, welke twee stoffen, de massaverhouding en de verhoudingstabel.'},
];
export const ROUND_LEN=6,MASTER=5;
export const SUPPORT=['full','medium','none'];
export const SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};

const LIJST_M=['H2O','CO2','NH3','CH4','O2','MgO','CuO','NaCl','SO2','Al2O3','Fe2O3','CaCO3','CaO','C3H8','C2H6O','C6H12O6','ZnO','FeS','ZnS','H2'];
const kies=(a,rnd)=>a[Math.floor(rnd()*a.length)];

/** Een opgave voor de hele route (level 3) of alleen de verhouding (level 2). */
export function maakRekenopgave(rnd=Math.random){
  let rx,P,a,b,poging=0;
  // geen paar met zichzelf, en geen paar met verhouding ±1 (zoals S en O₂): dan staat het antwoord bijna in de vraag
  do{rx=kies(REACTIES,rnd);P=plekken(rx);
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
      hint:`Kijk in het beeld rechts of in Binas tabel 33 of 34. Je zoekt: ${els.map(e=>EL_NAAM[e]).join(', ')}.`,
      velden:els.map(e=>({label:`atoommassa ${e} (${EL_NAAM[e]})`,goed:AM[e],tol:0.06,eenheid:'u'}))});
    stappen.push({id:'antwoord',titel:'Reken de molecuulmassa uit',type:'getallen',kern:true,
      hint:`Tel de atomen: ${els.map(e=>`${at[e]} × ${e}`).join(', ')}. Vermenigvuldig en tel op.`,
      velden:[{label:`molecuulmassa ${mooi(f)}`,goed:molmassa(f),tol:tolM(molmassa(f)),eenheid:'u',fouten:foutenM(f)}]});
    return {level,f,ask:`Bereken de molecuulmassa van ${STOF[f]||mooi(f)}.`,big:mooi(f),tag:'molecuulmassa',stappen,
      uitwerking:somTekst(f),gevraagdKort:`M(${mooi(f)}) = ? u`,
      els,resultaat:`${mooi(f)} = ${nl(molmassa(f))} u`};
  }
  const o=maakRekenopgave(rnd),T=opgaveTekst(o),{rx,a,b}=o,P=plekken(rx);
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
      gevraagdKort:`${mooi(a)} : ${mooi(b)} = ? : ?`,kolom,els,
      resultaat:`${mooi(a)} : ${mooi(b)} = ${nl(massaverhouding(rx,a))} : ${nl(massaverhouding(rx,b))}`};
  }
  const gevraagd={id:'gevraagd',titel:'Wat moet je uitrekenen?',type:'keuze',vraagbalk:true,
    hint:'Lees de laatste zin van de opgave. Van welke stof wil je de massa weten?',opties:naamOpt,goed:iB,
    fout:i=>i===iA?`Van ${STOF[a]} weet je de massa al. Die staat in de opgave. Wat wil je weten?`:`Daar gaat de vraag niet over. Lees de laatste zin nog eens.`};
  const opt2=P.filter(p=>p.f!==b).map(p=>p.f);
  const gegeven={id:'gegeven',titel:'Welke twee stoffen komen in de tabel?',type:'keuze',
    tekst:`De gevraagde stof is ${STOF[b]}. Van welke stof weet je de massa?`,
    hint:'Zoek in de opgave een getal met g of kg. Bij welke stof staat dat?',opties:opt2.map(f=>`${STOF[f]} (${mooi(f)})`),goed:opt2.indexOf(a),
    fout:()=>`Van die stof staat geen massa in de opgave. Zoek het getal met ${o.eenheid}.`};
  const cellen={id:'tabel',titel:'Zet de gegeven massa in de tabel',type:'keuze',tabel:true,
    tekst:`In welk vak zet je ${toon(o.m)} ${o.eenheid}?`,
    hint:`De massa hoort in dezelfde kolom als de stof waarvan je de massa weet: ${STOF[a]}.`,
    opties:kolom.map(f=>`onder ${STOF[f]}`),goed:kolom.indexOf(a),
    fout:()=>`Onder ${STOF[b]} komt het vraagteken: die massa wil je weten.`};
  const antwoord={id:'antwoord',titel:'Reken uit',type:'getallen',kern:true,diagnose:true,
    hint:`Deel de gegeven massa door de massaverhouding van ${mooi(a)}. Vermenigvuldig met die van ${mooi(b)}.`,
    velden:[{label:`massa ${STOF[b]}`,goed:o.want,tol:tolVoor(o.want),eenheid:o.eenheid}]};
  const terug={id:'terugblik',titel:'Kijk terug',type:'keuze',tekst:'Wat heb je nu uitgerekend?',
    opties:[T.terugblik,pa(P,a,T),'de massaverhouding van de twee stoffen'],goed:0,
    fout:()=>`Kijk naar de vraagbalk: daar staat wat je moest uitrekenen.`};
  let stappen;
  if(support==='full')stappen=[gevraagd,gegeven,st.M,st.mv,cellen,antwoord,terug];
  else if(support==='medium')stappen=[gevraagd,gegeven,{...st.mv,hint:st.M.hint+' · '+st.mv.hint},cellen,antwoord,terug];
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
