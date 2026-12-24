/* =====================================================================
   Reactiemechanismen – beelden voor de animatie (SN2, SN1, E1, E2).
   Wordt afgespeeld met ../additie/animatie.js (Afspeler).
   Schematisch: R¹ … R⁴ zijn de groepen aan de C-atomen, X is de
   vertrekkende groep (hier Br). Et = CH₃CH₂, tBu = (CH₃)₃C. Getest in bronnen/tests/reactiemechanismen.test.mjs.
   ===================================================================== */
export const VIEWBOX='95 30 430 270';
const A=(t,x,y,o={})=>({t,x,y,...o});
// Labels met het bindende atoom aan de kant van het C-atoom (Et = CH₃CH₂, tBu = (CH₃)₃C).
// links: label eindigt op het bindende atoom; rechts: label begint ermee.
const KORT={'I⁻':['I','I'],'CN⁻':['NC','CN'],'OH⁻':['HO','OH'],'CH₃CH₂O⁻':['EtO','OEt'],'(CH₃)₃CO⁻':['tBuO','OtBu'],
  'CH₃CH₂OH':['Et(H)O','O(H)Et'],'H₂O':['H₂O','OH₂'],'Nu⁻':['Nu','Nu'],'B⁻':['B','B'],'B':['B','B']};
// "I⁻" → {t:'I', r:'I', q:'-'}; "H₂O" → {t:'H₂O', r:'OH₂'}
export function deeltje(s,standaard){const k=String(s||standaard),q=k.endsWith('⁻')?'-':undefined;
  const [l,r]=KORT[k]||[k.replace(/⁻$/,''),k.replace(/⁻$/,'')];return q?{t:l,r,q}:{t:l,r};}
const knip=(o,extra={})=>({...o,...extra});

/* ---------- SN2: aanval van achteren, inversie ---------- */
function sn2(nu){
  const N=deeltje(nu,'Nu⁻');
  const links={R1:A('R¹',262,100,{klein:true}),R2:A('R²',262,218,{klein:true}),R3:A('R³',236,172,{klein:true,zwak:true})};
  const midden={R1:A('R¹',300,90,{klein:true}),R2:A('R²',300,230,{klein:true}),R3:A('R³',326,196,{klein:true,zwak:true})};
  const rechts={R1:A('R¹',338,100,{klein:true}),R2:A('R²',338,218,{klein:true}),R3:A('R³',364,172,{klein:true,zwak:true})};
  const R=[['C','R1',1],['C','R2',1],['C','R3',1]];
  return [
    {atomen:{C:A('C',300,160),...links,X:A('Br',395,160),Nu:A(N.t,150,160,{q:N.q,anker:'eind'})},bindingen:[...R,['C','X',1]],
      pijlen:[{van:['a','Nu'],naar:['a','C'],bocht:-.25},{van:['b','C','X'],naar:['a','X'],bocht:-1.3}],
      tekst:`Stap 1. Het nucleofiel (${N.t}${N.q?'⁻':''}) valt het C-atoom aan van de achterkant, precies tegenover Br. De binding C–Br begint te breken.`},
    {atomen:{C:A('C',300,160),...midden,X:A('Br',405,160,{q:'δ−'}),Nu:A(N.t,195,160,{q:N.q?'δ−':'δ+',anker:'eind'})},bindingen:[...R,['C','X',1,'stip'],['C','Nu',1,'stip']],
      tekst:'Stap 2. Overgangstoestand (‡): de nieuwe binding vormt zich terwijl C–Br breekt. De drie groepen liggen even in één vlak. Er is maar één stap. '+(N.q?'De min-lading is verdeeld over het nucleofiel en Br: allebei δ−.':'Het nucleofiel wordt een beetje positief (δ+) en Br een beetje negatief (δ−).')},
    {atomen:{C:A('C',300,160),...rechts,X:A('Br',470,160,{q:'-'}),Nu:A(N.t,205,160,{anker:'eind'})},bindingen:[...R,['C','Nu',1]],
      tekst:'Product. De drie groepen zijn omgeklapt, als een paraplu in de wind: inversie van configuratie.'},
  ];
}
/* ---------- SN1: eerst X eraf, dan aanval van twee kanten ---------- */
function sn1(nu){
  const N=deeltje(nu,'Nu⁻'),neutraal=!N.q;
  const R=[['C','R1',1],['C','R2',1],['C','R3',1]];
  const links={R1:A('R¹',262,100,{klein:true}),R2:A('R²',262,218,{klein:true}),R3:A('R³',236,172,{klein:true,zwak:true})};
  const vlak={R1:A('R¹',300,86,{klein:true}),R2:A('R²',236,200,{klein:true}),R3:A('R³',364,200,{klein:true})};
  // Tweede molecuul: ligt eerst precies op het eerste en laat zien dat er twee producten uit hetzelfde carbokation ontstaan.
  const dubbel=(c,o)=>({C_b:c,...Object.fromEntries(Object.entries(o).map(([k,v])=>[k+'_b',v]))}),R2=R.map(([a,b,n])=>[a+'_b',b+'_b',n]);
  const extra=neutraal?' Bij een neutraal nucleofiel (water, ethanol) gaat er daarna nog een H⁺ af.':'';
  return [
    {atomen:{C:A('C',300,160),...links,X:A('Br',395,160)},bindingen:[...R,['C','X',1]],
      pijlen:[{van:['b','C','X'],naar:['a','X'],bocht:-1.3}],
      tekst:'Stap 1 (langzaam). Br vertrekt met het bindende elektronenpaar. Alleen het substraat doet mee: v = k[RX].'},
    {atomen:{C:A('C',300,160,{q:'+'}),...vlak,...dubbel(A('C',300,160),vlak),X:A('Br',470,60,{q:'-'}),Nu:A(N.t,160,160,{q:N.q,anker:'eind'}),Nu2:A(N.r,440,160,{q:N.q,anker:'begin'})},bindingen:[...R,...R2],
      pijlen:[{van:['a','Nu'],naar:['a','C'],bocht:.15},{van:['a','Nu2'],naar:['a','C'],bocht:.15}],
      tekst:'Stap 2. Er is een vlak carbokation. Het nucleofiel kan het van links óf van rechts aanvallen. Beide kanten zijn bijna even makkelijk.'},
    {atomen:{C:A('C',212,165),R1:A('R¹',250,105,{klein:true}),R2:A('R²',250,223,{klein:true}),R3:A('R³',276,177,{klein:true,zwak:true}),
        ...dubbel(A('C',412,165),{R1:A('R¹',374,105,{klein:true}),R2:A('R²',374,223,{klein:true}),R3:A('R³',348,177,{klein:true,zwak:true})}),
        X:A('Br',312,60,{q:'-'}),Nu:A(N.t,163,165,{q:neutraal?'+':undefined,anker:'eind'}),Nu2:A(N.r,461,165,{q:neutraal?'+':undefined,anker:'begin'})},
      bindingen:[...R,...R2,['C','Nu',1],['C_b','Nu2',1]],
      tekst:`Twee producten uit hetzelfde carbokation. Ze zijn elkaars spiegelbeeld. Samen: vooral een racemisch mengsel (vaak met iets meer inversie).${extra}`},
  ];
}
/* ---------- eliminatie: Cβ (links, met H) en Cα (rechts, met Br) ---------- */
const Cb=[235,165],Ca=[335,165];
const subVoor={Ra:A('R¹',178,140,{klein:true}),Rb:A('R²',200,225,{klein:true}),Rc:A('R³',392,130,{klein:true}),Rd:A('R⁴',398,195,{klein:true})};
const subNa={Ra:A('R¹',178,128,{klein:true}),Rb:A('R²',178,205,{klein:true}),Rc:A('R³',392,128,{klein:true}),Rd:A('R⁴',392,205,{klein:true})};
const subB=[['Cb','Ra',1],['Cb','Rb',1],['Ca','Rc',1],['Ca','Rd',1]];
function e2(base){
  const B=deeltje(base,'B⁻');
  return [
    {atomen:{Cb:A('C',...Cb),Ca:A('C',...Ca),...subVoor,H:A('H',235,92),X:A('Br',335,245),B:A(B.t,140,72,{q:B.q,anker:'eind'})},
      bindingen:[['Cb','Ca',1],...subB,['Cb','H',1],['Ca','X',1]],
      pijlen:[{van:['a','B'],naar:['a','H'],bocht:-.3},{van:['b','Cb','H'],naar:['b','Cb','Ca'],bocht:-.8},{van:['b','Ca','X'],naar:['a','X'],bocht:-1.2}],
      tekst:'Stap 1. Drie pijlen tegelijk: de base pakt een H van het β-C, de C–H-elektronen vormen de π-binding, en Br vertrekt. H en Br staan tegenover elkaar (anti-periplanair). v = k[RX][B⁻].'},
    {atomen:{Cb:A('C',...Cb),Ca:A('C',...Ca),...subNa,H:A('H',190,72),X:A('Br',420,262,{q:'-'}),B:A(B.t,140,72,{anker:'eind'})},
      bindingen:[['Cb','Ca',2],...subB,['B','H',1]],
      tekst:'Product: een alkeen. Ontstaan er meerdere alkenen, dan is het meer gesubstitueerde meestal het hoofdproduct (regel van Zaitsev).'},
  ];
}
function e1(base){
  const B=deeltje(base,'B');
  return [
    {atomen:{Cb:A('C',...Cb),Ca:A('C',...Ca),...subVoor,H:A('H',235,92),X:A('Br',335,245)},
      bindingen:[['Cb','Ca',1],...subB,['Cb','H',1],['Ca','X',1]],
      pijlen:[{van:['b','Ca','X'],naar:['a','X'],bocht:-1.2}],
      tekst:'Stap 1 (langzaam). Br vertrekt; er ontstaat een carbokation. Net als bij SN1: v = k[RX].'},
    {atomen:{Cb:A('C',...Cb),Ca:A('C',...Ca,{q:'+'}),...knip(subVoor,{Rc:A('R³',395,118,{klein:true}),Rd:A('R⁴',395,212,{klein:true})}),H:A('H',235,92),X:A('Br',440,262,{q:'-'}),B:A(B.t,140,72,{q:B.q,anker:'eind'})},
      bindingen:[['Cb','Ca',1],...subB,['Cb','H',1]],
      pijlen:[{van:['a','B'],naar:['a','H'],bocht:-.3},{van:['b','Cb','H'],naar:['b','Cb','Ca'],bocht:-.8}],
      tekst:'Stap 2. Een zwakke base (vaak het oplosmiddel) neemt een H⁺ weg van het C-atoom naast C⁺. De C–H-elektronen vormen de π-binding.'},
    {atomen:{Cb:A('C',...Cb),Ca:A('C',...Ca),...subNa,H:A('H',190,72),X:A('Br',440,262,{q:'-'}),B:A(B.t,140,72,{q:B.q?undefined:'+',anker:'eind'})},
      bindingen:[['Cb','Ca',2],...subB,['B','H',1]],
      tekst:'Product: een alkeen, vooral het meer gesubstitueerde (Zaitsev). E1 en SN1 gaan meestal samen.'},
  ];
}
export function frames(mech,nu,base){
  if(mech==='SN2')return sn2(nu);
  if(mech==='SN1')return sn1(nu);
  if(mech==='E2')return e2(base);
  if(mech==='E1')return e1(base);
  return null;
}
