/* =====================================================================
   Additie aan alkenen – kern (geen DOM).
   Leerlijn: McMurry, Organic Chemistry (OpenStax), H7.7–7.11 en H8.1–8.6.
   Getest met: node --test bronnen/tests/additie.test.mjs
   Het alkeen wordt zo getekend dat C1 (links) het minst gesubstitueerde
   C-atoom is. H bij Markovnikov, Br bij een bromohydrine en B bij
   hydroborering gaan naar C1. De andere groep gaat naar C2.
   De tekening is een zijaanzicht: boven en onder zijn de twee kanten van
   het vlak van de dubbele binding. Zo zie je syn en anti.
   ===================================================================== */

/* ---------- alkenen ---------- */
// sub: [voor, achter] op C1 en C2; 'ring' = CH₂ van de ring
export const ALKENEN=[
  {id:'etheen',naam:'etheen',cond:'CH₂=CH₂',c1:['H','H'],c2:['H','H'],sym:true,
    kation:'CH₃CH₂⁺ (primair)'},
  {id:'propeen',naam:'propeen',cond:'CH₂=CHCH₃',c1:['H','H'],c2:['CH₃','H'],
    kation:'CH₃CH⁺CH₃ (secundair)',anti:'CH₃CH₂CH₂⁺ (primair)'},
  {id:'methylpropeen',naam:'2-methylpropeen',cond:'CH₂=C(CH₃)₂',c1:['H','H'],c2:['CH₃','CH₃'],
    kation:'(CH₃)₃C⁺ (tertiair)',anti:'(CH₃)₂CHCH₂⁺ (primair)'},
  {id:'methylbuteen',naam:'2-methylbut-2-een',cond:'CH₃CH=C(CH₃)₂',c1:['CH₃','H'],c2:['CH₃','CH₃'],
    kation:'(CH₃)₂C⁺CH₂CH₃ (tertiair)',anti:'(CH₃)₂CHCH⁺CH₃ (secundair)'},
  {id:'zbuteen',naam:'(Z)-but-2-een',cond:'cis-CH₃CH=CHCH₃',c1:['CH₃','H'],c2:['CH₃','H'],sym:true,
    kation:'CH₃CH⁺CH₂CH₃ (secundair)'},
  {id:'ebuteen',naam:'(E)-but-2-een',cond:'trans-CH₃CH=CHCH₃',c1:['CH₃','H'],c2:['H','CH₃'],sym:true,
    kation:'CH₃CH⁺CH₂CH₃ (secundair)'},
  {id:'cyclohexeen',naam:'cyclohexeen',cond:'C₆H₁₀',c1:['H','ring'],c2:['H','ring'],sym:true,ring:true,
    kation:'cyclohexylkation (secundair)'},
  {id:'mcyclohexeen',naam:'1-methylcyclohexeen',cond:'C₆H₉CH₃',c1:['H','ring'],c2:['CH₃','ring'],ring:true,
    kation:'1-methylcyclohexylkation (tertiair)',anti:'2-methylcyclohexylkation (secundair)'},
];
export const alkeen=id=>ALKENEN.find(a=>a.id===id);

/* ---------- reagentia ---------- */
export const REAGENTIA=[
  {id:'hbr',naam:'HBr',lang:'HBr',voegToe:['H','Br'],regel:'Markovnikov',wijze:'beide kanten',via:'carbokation',
    kort:'Elektrofiele additie via een carbokation (§7.7–7.9).'},
  {id:'water',naam:'H₂O, H₂SO₄',lang:'H₂O met zuur (H₂SO₄)',voegToe:['H','OH'],regel:'Markovnikov',wijze:'beide kanten',via:'carbokation',
    kort:'Zuurgekatalyseerde hydratatie via een carbokation (§8.4).'},
  {id:'br2',naam:'Br₂',lang:'Br₂ (in CH₂Cl₂)',voegToe:['Br','Br'],regel:null,wijze:'anti',via:'bromoniumion',
    kort:'Halogenering via een bromoniumion: anti-additie (§8.2).'},
  {id:'brwater',naam:'Br₂, H₂O',lang:'Br₂ met water',voegToe:['Br','OH'],regel:'Markovnikov',wijze:'anti',via:'bromoniumion',
    kort:'Bromohydrine: water valt het bromoniumion aan. Markovnikov en anti (§8.3).'},
  {id:'h2',naam:'H₂, Pd/C',lang:'H₂ met Pd op koolstof',voegToe:['H','H'],regel:null,wijze:'syn',via:'metaaloppervlak',
    kort:'Katalytische hydrogenering op een metaaloppervlak: syn-additie (§8.6).'},
  {id:'bh3',naam:'1. BH₃  2. H₂O₂, OH⁻',lang:'BH₃ (in THF), daarna H₂O₂ en OH⁻',voegToe:['OH','H'],regel:'anti-Markovnikov',wijze:'syn',via:'vierring',
    kort:'Hydroborering verloopt in één stap en is syn. Daarna vervangt oxidatie B door OH (§8.5).'},
];
export const reagens=id=>REAGENTIA.find(r=>r.id===id);

/* ---------- producten ---------- */
// st: 'geen' | 'racemisch' | 'meso' | 'trans'  (trans = trans-product, racemisch)
const P=(naam,cond,st,extra='')=>({naam,cond,st,extra});
export const PRODUCT={
  etheen:{hbr:P('broomethaan','CH₃CH₂Br','geen'),water:P('ethanol','CH₃CH₂OH','geen'),br2:P('1,2-dibroomethaan','BrCH₂CH₂Br','geen'),
    brwater:P('2-broomethanol','BrCH₂CH₂OH','geen'),h2:P('ethaan','CH₃CH₃','geen'),bh3:P('ethanol','CH₃CH₂OH','geen')},
  propeen:{hbr:P('2-broompropaan','CH₃CHBrCH₃','geen'),water:P('propaan-2-ol','CH₃CH(OH)CH₃','geen'),br2:P('1,2-dibroompropaan','BrCH₂CHBrCH₃','racemisch'),
    brwater:P('1-broompropaan-2-ol','BrCH₂CH(OH)CH₃','racemisch'),h2:P('propaan','CH₃CH₂CH₃','geen'),bh3:P('propaan-1-ol','HOCH₂CH₂CH₃','geen')},
  methylpropeen:{hbr:P('2-broom-2-methylpropaan','(CH₃)₃CBr','geen'),water:P('2-methylpropaan-2-ol','(CH₃)₃COH','geen'),br2:P('1,2-dibroom-2-methylpropaan','BrCH₂CBr(CH₃)₂','geen'),
    brwater:P('1-broom-2-methylpropaan-2-ol','BrCH₂C(OH)(CH₃)₂','geen'),h2:P('2-methylpropaan','(CH₃)₃CH','geen'),bh3:P('2-methylpropaan-1-ol','HOCH₂CH(CH₃)₂','geen')},
  methylbuteen:{hbr:P('2-broom-2-methylbutaan','CH₃CH₂CBr(CH₃)₂','geen'),water:P('2-methylbutaan-2-ol','CH₃CH₂C(OH)(CH₃)₂','geen'),br2:P('2,3-dibroom-2-methylbutaan','CH₃CHBrCBr(CH₃)₂','racemisch'),
    brwater:P('3-broom-2-methylbutaan-2-ol','CH₃CHBrC(OH)(CH₃)₂','racemisch'),h2:P('2-methylbutaan','CH₃CH₂CH(CH₃)₂','geen'),bh3:P('3-methylbutaan-2-ol','CH₃CH(OH)CH(CH₃)₂','racemisch')},
  zbuteen:{hbr:P('2-broombutaan','CH₃CHBrCH₂CH₃','racemisch'),water:P('butaan-2-ol','CH₃CH(OH)CH₂CH₃','racemisch'),
    br2:P('2,3-dibroombutaan','CH₃CHBrCHBrCH₃','racemisch',' (2R,3R) en (2S,3S)'),
    brwater:P('3-broombutaan-2-ol','CH₃CHBrCH(OH)CH₃','racemisch',' (één paar enantiomeren)'),h2:P('butaan','CH₃CH₂CH₂CH₃','geen'),bh3:P('butaan-2-ol','CH₃CH(OH)CH₂CH₃','racemisch')},
  ebuteen:{hbr:P('2-broombutaan','CH₃CHBrCH₂CH₃','racemisch'),water:P('butaan-2-ol','CH₃CH(OH)CH₂CH₃','racemisch'),
    br2:P('meso-2,3-dibroombutaan','CH₃CHBrCHBrCH₃','meso',' (2R,3S)'),
    brwater:P('3-broombutaan-2-ol','CH₃CHBrCH(OH)CH₃','racemisch',' (één paar enantiomeren)'),h2:P('butaan','CH₃CH₂CH₂CH₃','geen'),bh3:P('butaan-2-ol','CH₃CH(OH)CH₂CH₃','racemisch')},
  cyclohexeen:{hbr:P('broomcyclohexaan','C₆H₁₁Br','geen'),water:P('cyclohexanol','C₆H₁₁OH','geen'),br2:P('trans-1,2-dibroomcyclohexaan','C₆H₁₀Br₂','trans'),
    brwater:P('trans-2-broomcyclohexanol','C₆H₁₀(OH)Br','trans'),h2:P('cyclohexaan','C₆H₁₂','geen'),bh3:P('cyclohexanol','C₆H₁₁OH','geen')},
  mcyclohexeen:{hbr:P('1-broom-1-methylcyclohexaan','C₆H₁₀(CH₃)Br','geen'),water:P('1-methylcyclohexanol','C₆H₁₀(CH₃)OH','geen'),
    br2:P('trans-1,2-dibroom-1-methylcyclohexaan','C₆H₉(CH₃)Br₂','trans'),brwater:P('trans-2-broom-1-methylcyclohexanol','C₆H₉(CH₃)(OH)Br','trans'),
    h2:P('methylcyclohexaan','C₆H₁₁CH₃','geen'),bh3:P('trans-2-methylcyclohexanol','C₆H₁₀(CH₃)OH','trans')},
};
export const ST_TEKST={geen:'geen stereocentrum',racemisch:'racemisch mengsel (twee enantiomeren, 50 : 50)',meso:'meso-verbinding (één stof, niet chiraal)',trans:'trans-product (racemisch mengsel)',cis:'cis-product'};

/* ---------- voorspelling ---------- */
export function voorspel(aid,rid){
  const a=alkeen(aid),r=reagens(rid),p=PRODUCT[aid][rid];
  const regel=!r.regel?'niet van toepassing (twee dezelfde groepen)':a.sym?'maakt niet uit (symmetrisch alkeen)':r.regel;
  const plek=(()=>{const [x,y]=r.voegToe;if(!r.regel||a.sym)return '';
    if(rid==='bh3')return `OH komt op het minst gesubstitueerde C-atoom, H op het andere.`;
    if(rid==='brwater')return `OH komt op het meest gesubstitueerde C-atoom, Br op het andere.`;
    return `H komt op het C-atoom met de meeste H-atomen, ${y} op het andere.`;})();
  let stereo=ST_TEKST[p.st]+p.extra;
  return {a,r,p,regel,plek,stereo,
    reden:`${r.kort} ${plek}`.trim()};
}

/* ============================================================
   MECHANISME: beelden voor de animatie
   ============================================================ */
const C1=[250,180],C2=[350,180];
// richtingen van de substituenten: voor (schuin omlaag, naar je toe) en achter (schuin omhoog)
const RICHT={c1:{v:[-58,30],a:[-36,-30]},c2:{v:[58,30],a:[36,-30]}};
const TOP=64,ONDER=-64;
function atoomLabel(t){return t==='ring'?'CH₂':t;}
// basis: de koolstofatomen en hun substituenten. toe: per C 'vlak' | 'boven' | 'onder' (waar een nieuwe groep zit)
function basis(a,toe={c1:'vlak',c2:'vlak'},q={}){
  const at={C1:{t:'C',x:C1[0],y:C1[1],q:q.C1},C2:{t:'C',x:C2[0],y:C2[1],q:q.C2}},bd=[];
  for(const c of ['c1','c2']){const C=c==='c1'?C1:C2,dy=toe[c]==='boven'?12:toe[c]==='onder'?-12:0;
    a[c].forEach((s,k)=>{const id=`${c}${k?'a':'v'}`,r=RICHT[c][k?'a':'v'];
      at[id]={t:atoomLabel(s),x:C[0]+r[0],y:C[1]+r[1]+dy,zwak:k===1,klein:s!=='H'};
      bd.push([c.toUpperCase(),id,1]);});}
  return {at,bd};
}
const F=(a,{toe,q,extra={},bind=[],pijlen=[],tekst,cc=1})=>{const b=basis(a,toe,q);
  return {atomen:{...b.at,...extra},bindingen:[...b.bd,['C1','C2',cc],...bind],pijlen,tekst};};
const boven=C=>({x:C[0],y:C[1]-TOP}),onder=C=>({x:C[0],y:C[1]-ONDER});
const A=(t,p,o={})=>({t,x:p.x??p[0],y:p.y??p[1],...o});

export function mechanisme(aid,rid){
  const a=alkeen(aid),r=reagens(rid),M={hbr,water,br2,brwater,h2,bh3}[rid];
  const fr=M(a);
  if(a.ring)fr.forEach(f=>f.ring=true);
  return fr;
}
const kant=(a)=>a.sym?'één van beide C-atomen':'het C-atoom met de meeste H-atomen (C1)';
function hbr(a){
  return [
    F(a,{extra:{H:A('H',[250,108]),Br:A('Br',[250,46])},bind:[['H','Br',1]],cc:2,
      pijlen:[{van:['b','C1','C2'],naar:['a','H'],bocht:-.45},{van:['b','H','Br'],naar:['a','Br'],bocht:-1.3}],
      tekst:`Stap 1. De π-elektronen van C=C pakken H van HBr. H gaat naar ${kant(a)}. De binding H–Br breekt: Br krijgt beide elektronen.`}),
    F(a,{toe:{c1:'boven',c2:'vlak'},q:{C2:'+'},extra:{H:A('H',boven(C1)),Br:A('Br',[420,74],{q:'-'})},bind:[['C1','H',1]],
      pijlen:[{van:['a','Br'],naar:['a','C2'],bocht:.25}],
      tekst:`Stap 2. Er is een carbokation ontstaan: ${a.kation}. Het is vlak. Br⁻ valt het positieve C-atoom aan, van boven of van onder.`}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{H:A('H',boven(C1)),Br:A('Br',boven(C2))},bind:[['C1','H',1],['C2','Br',1]],
      tekst:`Product: ${PRODUCT[a.id].hbr.naam}. ${PRODUCT[a.id].hbr.st==='racemisch'?'Br⁻ kan van boven én van onder komen: je krijgt een racemisch mengsel.':'Er ontstaat geen stereocentrum, dus de kant maakt hier niet uit.'}`}),
  ];
}
function water(a){
  const W=(id,x,y,q)=>({[id]:A('O',[x,y],{q}),[id+'h1']:A('H',[x-28,y-16],{klein:true}),[id+'h2']:A('H',[x+28,y-16],{klein:true})});
  const Wb=id=>[[id,id+'h1',1],[id,id+'h2',1]];
  return [
    F(a,{extra:{...W('O1',250,52,'+'),H:A('H',[250,112]),...W('O2',435,72)},bind:[...Wb('O1'),['H','O1',1],...Wb('O2')],cc:2,
      pijlen:[{van:['b','C1','C2'],naar:['a','H'],bocht:-.45},{van:['b','H','O1'],naar:['a','O1'],bocht:-1.3}],
      tekst:`Stap 1. Het zuur levert H₃O⁺. De π-elektronen pakken een H⁺. H gaat naar ${kant(a)}.`}),
    F(a,{toe:{c1:'boven',c2:'vlak'},q:{C2:'+'},extra:{...W('O1',150,62),H:A('H',boven(C1)),...W('O2',432,84)},bind:[...Wb('O1'),['C1','H',1],...Wb('O2')],
      pijlen:[{van:['a','O2'],naar:['a','C2'],bocht:.3}],
      tekst:`Stap 2. Carbokation: ${a.kation}. Een watermolecuul valt het positieve C-atoom aan met een vrij elektronenpaar.`}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{...W('O1',150,62),H:A('H',boven(C1)),O2:A('O',[350,112],{q:'+'}),O2h1:A('H',[322,92],{klein:true}),O2h2:A('H',[378,92],{klein:true}),...W('O3',445,46)},
      bind:[...Wb('O1'),['C1','H',1],['C2','O2',1],...Wb('O2'),...Wb('O3')],
      pijlen:[{van:['a','O3'],naar:['a','O2h2'],bocht:-.3},{van:['b','O2','O2h2'],naar:['a','O2'],bocht:1.5}],
      tekst:'Stap 3. Een ander watermolecuul neemt een H⁺ weg van het geprotoneerde alcohol (oxoniumion).'}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{...W('O1',150,62),H:A('H',boven(C1)),O2:A('O',[350,112]),O2h1:A('H',[322,92],{klein:true}),O3:A('O',[445,46],{q:'+'}),O3h1:A('H',[417,30],{klein:true}),O3h2:A('H',[473,30],{klein:true}),O2h2:A('H',[430,82],{klein:true})},
      bind:[...Wb('O1'),['C1','H',1],['C2','O2',1],['O2','O2h1',1],...Wb('O3'),['O3','O2h2',1]],
      tekst:`Product: ${PRODUCT[a.id].water.naam}. H₃O⁺ is terug: het zuur is een katalysator. ${PRODUCT[a.id].water.st==='racemisch'?'Water kan van twee kanten komen: racemisch.':''}`}),
  ];
}
function bromonium(a,nu){
  const Bra=A('Br',[300,112]),Brb=A('Br',[300,48]);
  return [
    F(a,{extra:{Bra,Brb,...nu.extra0},bind:[['Bra','Brb',1],...(nu.bind0||[])],cc:2,
      pijlen:[{van:['b','C1','C2'],naar:['a','Bra'],bocht:-.5},{van:['b','Bra','Brb'],naar:['a','Brb'],bocht:-1.3}],
      tekst:'Stap 1. Br₂ nadert het alkeen van boven. De π-elektronen vallen een Br-atoom aan; de binding Br–Br breekt.'}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{Bra:A('Br',[300,124],{q:'+'}),Brb:A('Br',[150,78],{q:'-'}),...nu.extra1},bind:[['C1','Bra',1],['C2','Bra',1],...(nu.bind1||[])],
      pijlen:[{van:['a',nu.aanvaller],naar:['a','C2'],bocht:.18},{van:['b','C2','Bra'],naar:['a','Bra'],bocht:-.6}],
      tekst:`Stap 2. Er is een bromoniumion: Br overbrugt beide C-atomen en schermt de bovenkant af. ${nu.tekst1}`}),
  ];
}
function br2(a){
  const [f0,f1]=bromonium(a,{extra0:{},extra1:{},aanvaller:'Brb',
    tekst1:'Br⁻ valt daarom van ónder aan, op C2.'});
  // Br⁻ eerst naar onder
  f1.atomen.Brb={t:'Br',x:350,y:306,q:'-'};
  return [f0,f1,
    F(a,{toe:{c1:'boven',c2:'onder'},extra:{Bra:A('Br',boven(C1)),Brb:A('Br',onder(C2))},bind:[['C1','Bra',1],['C2','Brb',1]],
      tekst:`Product: ${PRODUCT[a.id].br2.naam}${PRODUCT[a.id].br2.extra}. Eén Br boven, één onder: anti-additie. Stereo: ${ST_TEKST[PRODUCT[a.id].br2.st]}.`})];
}
function brwater(a){
  const W=(x,y)=>({O:A('O',[x,y]),Oh1:A('H',[x-28,y+14],{klein:true}),Oh2:A('H',[x+28,y+14],{klein:true})});
  const Wb=[['O','Oh1',1],['O','Oh2',1]];
  const [f0,f1]=bromonium(a,{extra0:W(435,272),bind0:Wb,extra1:W(350,306),bind1:Wb,aanvaller:'O',
    tekst1:a.sym?'Water valt van ónder aan.':'Water valt van ónder aan, op het meest gesubstitueerde C-atoom (C2): daar is de positieve lading het grootst.'});
  return [f0,f1,
    F(a,{toe:{c1:'boven',c2:'onder'},extra:{Bra:A('Br',boven(C1)),Brb:A('Br',[150,78],{q:'-'}),O:A('O',onder(C2),{q:'+'}),Oh1:A('H',[322,264],{klein:true}),Oh2:A('H',[378,264],{klein:true}),O3:A('O',[445,300]),O3h1:A('H',[417,316],{klein:true}),O3h2:A('H',[473,316],{klein:true})},
      bind:[['C1','Bra',1],['C2','O',1],...Wb,['O3','O3h1',1],['O3','O3h2',1]],
      pijlen:[{van:['a','O3'],naar:['a','Oh2'],bocht:.3},{van:['b','O','Oh2'],naar:['a','O'],bocht:-1.5}],
      tekst:'Stap 3. Een ander watermolecuul neemt een H⁺ weg.'}),
    F(a,{toe:{c1:'boven',c2:'onder'},extra:{Bra:A('Br',boven(C1)),Brb:A('Br',[150,78],{q:'-'}),O:A('O',onder(C2)),Oh1:A('H',[322,264],{klein:true}),O3:A('O',[445,300],{q:'+'}),O3h1:A('H',[417,316],{klein:true}),O3h2:A('H',[473,316],{klein:true}),Oh2:A('H',[432,266],{klein:true})},
      bind:[['C1','Bra',1],['C2','O',1],['O','Oh1',1],['O3','O3h1',1],['O3','O3h2',1],['O3','Oh2',1]],
      tekst:`Product: ${PRODUCT[a.id].brwater.naam}. Br boven, OH onder: anti. ${a.sym?'':'OH zit op het meest gesubstitueerde C (Markovnikov).'}`})];
}
function h2(a){
  const opp='<rect x="150" y="300" width="300" height="20" rx="4" fill="#c9ced4"/><text x="300" y="331" text-anchor="middle" font-size="13" fill="#5b6558">oppervlak van Pd</text>';
  const fr=[
    F(a,{extra:{Ha:A('H',[282,282]),Hb:A('H',[318,282])},bind:[['Ha','Hb',1]],cc:2,
      tekst:'Stap 1. H₂ bindt aan het metaaloppervlak (Pd). Het alkeen ligt er vlak boven.'}),
    F(a,{extra:{Ha:A('H',[250,284]),Hb:A('H',[350,284])},cc:2,
      tekst:'Stap 2. De H–H-binding breekt. De H-atomen zitten los op het metaal.'}),
    F(a,{toe:{c1:'onder',c2:'onder'},extra:{Ha:A('H',onder(C1)),Hb:A('H',onder(C2))},bind:[['C1','Ha',1],['C2','Hb',1]],
      tekst:`Product: ${PRODUCT[a.id].h2.naam}. Beide H-atomen komen van dezelfde kant (het metaal): syn-additie.`})];
  fr.forEach(f=>f.achter=opp);return fr;
}
function bh3(a){
  const B0={B:A('B',[250,104]),Bh1:A('H',[208,82],{klein:true}),Bh2:A('H',[250,46],{klein:true}),Hx:A('H',[322,96])};
  return [
    F(a,{extra:B0,bind:[['B','Bh1',1],['B','Bh2',1],['B','Hx',1]],cc:2,
      pijlen:[{van:['b','C1','C2'],naar:['a','B'],bocht:-.45},{van:['b','B','Hx'],naar:['a','C2'],bocht:-.5}],
      tekst:`Stap 1. BH₃ nadert van boven. ${a.sym?'De twee C-atomen zijn gelijkwaardig voor deze additie. B is hier links getekend.':'B gaat naar het minst gesubstitueerde C-atoom (C1), waar meer ruimte is.'}`}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{B:A('B',[252,120]),Bh1:A('H',[210,98],{klein:true}),Bh2:A('H',[256,62],{klein:true}),Hx:A('H',[342,122])},
      bind:[['B','Bh1',1],['B','Bh2',1],['B','Hx',1,'stip'],['C1','B',1,'stip'],['C2','Hx',1,'stip']],cc:1,
      tekst:'Stap 2. Overgangstoestand: een vierring. C–B en C–H vormen zich tegelijk, aan dezelfde kant. '+(a.sym?'':' Het meer gesubstitueerde C-atoom draagt een gedeeltelijke positieve lading (δ+), die de alkylgroepen stabiliseren.')+' Er is geen vrij carbokation.'}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{B:A('B',boven(C1)),Bh1:A('H',[212,90],{klein:true}),Bh2:A('H',[288,90],{klein:true}),Hx:A('H',boven(C2))},
      bind:[['B','Bh1',1],['B','Bh2',1],['C1','B',1],['C2','Hx',1]],
      tekst:'Stap 3. Een alkylboraan. B en H zitten aan dezelfde kant: syn-additie.'}),
    F(a,{toe:{c1:'boven',c2:'boven'},extra:{B:A('O',boven(C1)),Bh2:A('H',[288,90],{klein:true}),Hx:A('H',boven(C2))},
      bind:[['B','Bh2',1],['C1','B',1],['C2','Hx',1]],
      tekst:`Stap 4 (samengevat). H₂O₂ en OH⁻ vervangen B door OH, op precies dezelfde plek. Product: ${PRODUCT[a.id].bh3.naam}. ${a.sym?'':' OH zit op het minst gesubstitueerde C: anti-Markovnikov.'}`}),
  ];
}

/* ---------- verkeerde regiochemie (afleiders voor Oefenen) ---------- */
export const VERKEERD={
  propeen:{hbr:'1-broompropaan',water:'propaan-1-ol',bh3:'propaan-2-ol',brwater:'2-broompropaan-1-ol'},
  methylpropeen:{hbr:'1-broom-2-methylpropaan',water:'2-methylpropaan-1-ol',bh3:'2-methylpropaan-2-ol',brwater:'2-broom-2-methylpropaan-1-ol'},
  methylbuteen:{hbr:'2-broom-3-methylbutaan',water:'3-methylbutaan-2-ol',bh3:'2-methylbutaan-2-ol',brwater:'3-broom-3-methylbutaan-2-ol'},
  mcyclohexeen:{hbr:'1-broom-2-methylcyclohexaan',water:'2-methylcyclohexanol',bh3:'1-methylcyclohexanol',brwater:'2-broom-2-methylcyclohexanol'},
};
export const WIJZE_TEKST={syn:'syn: beide groepen aan dezelfde kant','anti':'anti: de groepen aan tegenovergestelde kanten','beide kanten':'van beide kanten (via een vlak carbokation)'};
/* Volgorde-onafhankelijk: 'H en OH' en 'OH en H' betekenen hetzelfde. H staat altijd voorop,
   anders de volgorde uit voegToe. Waar welke groep komt, staat in voorspel().plek. */
export const toevoeging=r=>{let [x,y]=r.voegToe;if(y==='H'&&x!=='H')[x,y]=[y,x];return x===y?`twee keer ${x}`:`${x} en ${y}`;};
