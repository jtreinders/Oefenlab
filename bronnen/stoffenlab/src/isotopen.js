
/* =====================================================================
   ISOTOPEN EN GEMIDDELDE ATOOMMASSA (Atomen en ionen, #597)
   Isotopen: vmbo en havo/vwo. Gemiddelde atoommassa en massaspectrum: havo/vwo.
   Isotopenmassa (u) en natuurlijk voorkomen (%): NIST, Atomic Weights and Isotopic Compositions.
   Standaard atoommassa: IUPAC (conventionele waarden). De modeltest controleert dat het
   gewogen gemiddelde van de isotopen bij elk element op de standaard atoommassa uitkomt.
   ===================================================================== */
const ISO={
 H:[[1,1.007825,99.9885],[2,2.014102,0.0115]],
 Li:[[6,6.015123,7.59],[7,7.016003,92.41]],
 B:[[10,10.012937,19.9],[11,11.009305,80.1]],
 C:[[12,12,98.93],[13,13.003355,1.07]],
 N:[[14,14.003074,99.636],[15,15.000109,0.364]],
 Ne:[[20,19.992440,90.48],[21,20.993847,0.27],[22,21.991385,9.25]],
 Mg:[[24,23.985042,78.99],[25,24.985837,10.00],[26,25.982593,11.01]],
 Si:[[28,27.976927,92.223],[29,28.976495,4.685],[30,29.973770,3.092]],
 Cl:[[35,34.968853,75.76],[37,36.965903,24.24]],
 K:[[39,38.963706,93.2581],[40,39.963998,0.0117],[41,40.961825,6.7302]],
 Cu:[[63,62.929598,69.15],[65,64.927790,30.85]],
 Ga:[[69,68.925574,60.108],[71,70.924701,39.892]],
 Br:[[79,78.918338,50.69],[81,80.916291,49.31]],
 Ag:[[107,106.905097,51.839],[109,108.904752,48.161]]};
const ATG={H:1.008,Li:6.94,B:10.81,C:12.011,N:14.007,Ne:20.180,Mg:24.305,Si:28.085,Cl:35.45,K:39.098,Cu:63.546,Ga:69.723,Br:79.904,Ag:107.87};
const ISO_EL=Object.keys(ISO).filter(s=>EL[s]);
/* elementen waarbij rekenen zin heeft: twee of drie isotopen die allemaal merkbaar voorkomen */
const GAM_EL=['Li','B','Ne','Mg','Si','Cl','Cu','Ga','Br','Ag'].filter(s=>EL[s]);
const TWEE_ISO=['Li','B','Cl','Cu','Ga','Br','Ag'].filter(s=>EL[s]);
/* gewogen gemiddelde; ab = eigen percentages (optioneel), mass = eigen massa's (optioneel) */
const gemM=(s,ab,mass)=>ISO[s].reduce((t,[A,m,p],i)=>t+(mass?mass[i]:m)*(ab?ab[i]:p)/100,0);
/* een paar ionen die echt voorkomen */
const ISO_ION={Li:1,Mg:2,K:1,Cl:-1,Br:-1,Cu:2,Ag:1};
/* notatie: massagetal boven, atoomnummer onder, links van het symbool */
const nucH=(A,Z,s,q=0)=>`<span class="nucw"><span class="nuc" aria-hidden="true"><span>${A}</span><span>${Z}</span></span><span aria-hidden="true">${s}${q?`<sup>${qtxt(q)}</sup>`:''}</span><span class="ol-sr">${EL[s]?EL[s].n:s}-${A}${q?`, lading ${qtxt(q)}`:''}</span></span>`;
const nucTxt=(A,s)=>`${EL[s]?EL[s].n:s}-${A}`;
/* notatie in een tekening */
const nucSVG=(x,y,A,Z,s,f=30,q=0)=>`<g fill="var(--ink)" font-weight="700"><text x="${x}" y="${y-f*.42}" font-size="${f*.5}" text-anchor="end">${A}</text><text x="${x}" y="${y+f*.12}" font-size="${f*.5}" text-anchor="end">${Z}</text><text x="${x+3}" y="${y}" font-size="${f}">${s}${q?`<tspan dy="${-f*.4}" font-size="${f*.5}">${qtxt(q)}</tspan>`:''}</text></g>`;
/* twee (of drie) isotopen naast elkaar, met notatie */
function isoRij(s,idx,{toon=true}={}){ const E=EL[s], L=idx.map(i=>ISO[s][i]), w=300;
  const inner=L.map(([A],k)=>{ const sv=atomSVG({p:E.z,n:A-E.z,e:E.z}).replace('<svg viewBox="0 0 300 240"',`<svg x="${k*w}" y="40" width="${w}" height="240" viewBox="0 0 300 240"`);
    return sv+(toon?nucSVG(k*w+150,32,A,E.z,s,28):`<text x="${k*w+150}" y="30" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">?</text>`); }).join('');
  return `<svg viewBox="0 0 ${w*L.length} 290" role="img" aria-label="${L.map(([A])=>nucTxt(A,s)).join(' en ')}">${inner}</svg>`; }
/* massaspectrum: staafjes op het massagetal, hoogte = percentage */
function specSVG(s,{ab=null,pct=true,gem=false,vraag=false}={}){ const I=ISO[s], P=ab||I.map(r=>r[2]), lo=I[0][0]-1, hi=I[I.length-1][0]+1, X=a=>100+(a-lo)/(hi-lo)*450, Y=p=>250-p*1.9;
  let o=`<line x1="90" y1="250" x2="570" y2="250" stroke="var(--ink)" stroke-width="2"/><line x1="90" y1="50" x2="90" y2="250" stroke="var(--ink)" stroke-width="2"/>`;
  for(let p=0;p<=100;p+=50) o+=`<line x1="83" y1="${Y(p)}" x2="90" y2="${Y(p)}" stroke="var(--ink)" stroke-width="2"/><text x="78" y="${Y(p)+6}" text-anchor="end" font-size="18" fill="var(--ink)">${p}</text>`;
  for(let a=lo;a<=hi;a++) o+=`<line x1="${X(a)}" y1="250" x2="${X(a)}" y2="258" stroke="var(--ink)" stroke-width="2"/><text x="${X(a)}" y="280" text-anchor="middle" font-size="18" fill="var(--ink)">${a}</text>`;
  I.forEach(([A],i)=>{ const h=Math.max(P[i]*1.9,P[i]>0?2:0); o+=`<rect x="${X(A)-12}" y="${250-h}" width="24" height="${h}" fill="#2f6fb0" stroke="#16233b"/>`;
    if(pct&&!vraag) o+=`<text x="${X(A)}" y="${242-h}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">${nl(P[i],P[i]<1?2:1)}%</text>`; });
  if(gem){ const M=gemM(s,ab); o+=`<line x1="${X(M)}" y1="34" x2="${X(M)}" y2="250" stroke="#c2410c" stroke-width="3" stroke-dasharray="7 5"/><text x="${Math.min(470,Math.max(160,X(M)))}" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#c2410c">gemiddeld ${nl(M,2)} u</text>`; }
  o+=`<text x="330" y="306" text-anchor="middle" font-size="18" fill="var(--ink)">massa (u)</text><text x="26" y="150" text-anchor="middle" font-size="18" fill="var(--ink)" transform="rotate(-90 26 150)">hoeveel (%)</text>`;
  return `<svg viewBox="0 0 600 315" role="img" aria-label="massaspectrum van ${EL[s].n}">${o}</svg>`; }
const vSpec=(s,o,capt)=>vSVG(specSVG(s,o),capt);

/* ---------- 3b. ISOTOPEN ---------- */
const ISO_Q=[
 ['Wat is het verschil tussen twee isotopen van hetzelfde element?',['het aantal neutronen','het aantal protonen','het aantal elektronen','de lading'],'het aantal neutronen','Isotopen hebben evenveel protonen (hetzelfde atoomnummer), maar een ander aantal neutronen. Daardoor verschilt het massagetal.'],
 ['Wat hebben isotopen van hetzelfde element altijd gemeen?',['het aantal protonen','het aantal neutronen','het massagetal','de massa'],'het aantal protonen','Hetzelfde element betekent hetzelfde atoomnummer: evenveel protonen.'],
 ['Chloor-35 en chloor-37 reageren chemisch op dezelfde manier. Waarom?',['Ze hebben evenveel elektronen.','Ze hebben evenveel neutronen.','Ze hebben hetzelfde massagetal.','Ze zijn even zwaar.'],'Ze hebben evenveel elektronen.','Hoe een atoom reageert, hangt af van de elektronen. Isotopen hebben evenveel protonen en dus ook evenveel elektronen.'],
 ['Koolstof-14 is een isotoop van koolstof (atoomnummer 6). Hoe is zo’n atoom opgebouwd?',['6 protonen, 8 neutronen, 6 elektronen','6 protonen, 14 neutronen, 6 elektronen','8 protonen, 6 neutronen, 8 elektronen','14 protonen, 6 neutronen, 14 elektronen'],'6 protonen, 8 neutronen, 6 elektronen','Atoomnummer 6: 6 protonen en 6 elektronen. Neutronen: 14 − 6 = 8.'],
 ['Wat betekent het getal in de naam chloor-37?',['het massagetal','het atoomnummer','het aantal neutronen','de lading'],'het massagetal','Chloor-37 heeft massagetal 37: 17 protonen en 20 neutronen.']];
const ISO_Q_H=[
 ['In Binas staat bij chloor een atoommassa van 35,5 u. Waarom is dat geen geheel getal?',['Het is een gemiddelde van chloor-35 en chloor-37.','Chloor heeft een half neutron.','De elektronen wegen 0,5 u.','Het getal is afgerond.'],'Het is een gemiddelde van chloor-35 en chloor-37.','Chloor bestaat uit een mengsel van isotopen. In Binas staat de gemiddelde massa.'],
 ['Welk deeltje heeft 17 protonen, 20 neutronen en 18 elektronen?',[`${nucH(37,17,'Cl',-1)}`,`${nucH(37,17,'Cl')}`,`${nucH(35,17,'Cl',-1)}`,`${nucH(37,18,'Ar')}`],`${nucH(37,17,'Cl',-1)}`,'17 protonen: chloor. Massagetal 17 + 20 = 37. Eén elektron meer dan protonen: lading 1−.']];
/* paren met hetzelfde massagetal maar een ander element: géén isotopen */
const ISOBAAR=[[[14,'C'],[14,'N']],[[40,'Ar'],[40,'Ca']],[[40,'K'],[40,'Ca']],[[3,'H'],[3,'He']]].filter(p=>p.every(([,s])=>EL[s]));
const ANDERS=[[[12,'C'],[16,'O']],[[23,'Na'],[24,'Mg']],[[35,'Cl'],[39,'K']],[[20,'Ne'],[24,'Mg']]].filter(p=>p.every(([,s])=>EL[s]));
GEN.iso=(sup,niv)=>{ const v=pick(['lees','lees','schrijf','schrijf','welke','vraag']);
  if(v==='lees'){ const s=pick(ISO_EL.filter(x=>EL[x].z<=35)), [A]=pick(ISO[s].filter(r=>r[0]>EL[s].z)), E=EL[s], p=E.z, n=A-p, q=niv==='havo'&&ISO_ION[s]&&Math.random()<.45?ISO_ION[s]:0, e=p-q;
    const steps=[];
    if(sup==='full') steps.push(ch('Welk getal is het massagetal?',shuffle([String(A),String(p)]).map(x=>({v:x,h:x})),String(A),{hint:'Het massagetal staat boven, het atoomnummer onder.',why:`Boven staat het massagetal ${A}, onder het atoomnummer ${p}.`}));
    steps.push(nf('Hoeveel protonen, neutronen en elektronen?',[{id:'p',pre:'protonen',want:p,tol:.1,w:'4em',aria:'protonen',msg:x=>near(x,A,.1)?'Dat is het massagetal. Het aantal protonen is het atoomnummer (onder).':'Protonen = atoomnummer: het getal onder.'},
      {id:'n',pre:'neutronen',want:n,tol:.1,w:'4em',aria:'neutronen',msg:x=>near(x,A,.1)?'Dat is het massagetal. Trek het atoomnummer ervan af.':near(x,A+p,.1)?'Aftrekken, niet optellen: neutronen = massagetal − atoomnummer.':'Neutronen = massagetal − atoomnummer.'},
      {id:'e',pre:'elektronen',want:e,tol:.1,w:'4em',aria:'elektronen',msg:x=>q&&near(x,p,.1)?`Dit is een ion met lading ${qtxt(q)}. ${q>0?'Er zijn elektronen afgestaan.':'Er zijn elektronen opgenomen.'}`:q&&near(x,p+q,.1)?'Andersom: een positief ion heeft minder elektronen dan protonen, een negatief ion meer.':'In een atoom: evenveel elektronen als protonen.'}],
      {hint:q?`Protonen = atoomnummer. Neutronen = massagetal − atoomnummer. Lading ${qtxt(q)}: ${q>0?`${q} elektron${q>1?'en':''} minder`:`${-q} elektron${q<-1?'en':''} meer`} dan protonen.`:'Protonen = atoomnummer (onder). Neutronen = massagetal (boven) − atoomnummer. Elektronen = protonen.',
       why:`${p} protonen, ${A} − ${p} = ${n} neutronen, ${e} elektronen.`}));
    return {key:'il'+s+A+q,label:`${nucTxt(A,s)}${q?' (ion)':''} aflezen`,prompt:`<div class="ask">Lees de notatie af.</div><div class="big">${nucH(A,p,s,q)}</div>`,steps,
      view:Q=>Q.done?vSVG(atomSVG({p,n,e,sym:s}),cap(`${nucTxt(A,s)}${q?` als ion (${qtxt(q)})`:''}: ${p} p⁺, ${n} n, ${e} e⁻`)):vSVG(`<svg viewBox="0 0 300 120" role="img" aria-label="${nucTxt(A,s)}">${nucSVG(150,82,A,p,s,58,q)}</svg>`,cap('Boven: massagetal. Onder: atoomnummer.'))}; }
  if(v==='schrijf'){ const s=pick(ISO_EL.filter(x=>EL[x].z<=35&&ISO[x].length>1)), [A]=pick(ISO[s]), E=EL[s], p=E.z, n=A-p;
    const buren=shuffle(Object.keys(EL).filter(x=>x!==s&&Math.abs(EL[x].z-p)<=2&&EL[x].z>0)).slice(0,3);
    const steps=[nf('Atoomnummer en massagetal',[{id:'z',pre:'atoomnummer',want:p,tol:.1,w:'4em',aria:'atoomnummer',msg:x=>near(x,A,.1)?'Dat is het massagetal.':near(x,n,.1)?'Dat is het aantal neutronen. Het atoomnummer is het aantal protonen.':'Atoomnummer = aantal protonen.'},
      {id:'a',pre:'massagetal',want:A,tol:.1,w:'4em',aria:'massagetal',msg:x=>near(x,A+p,.1)?'Elektronen tel je niet mee.':near(x,n,.1)?'Tel de protonen erbij.':'Massagetal = protonen + neutronen.'}],{hint:'Atoomnummer = protonen. Massagetal = protonen + neutronen.',why:`Atoomnummer ${p}, massagetal ${p} + ${n} = ${A}.`}),
      ch('Welk element is het?',shuffle([s,...buren]).map(x=>({v:x,h:`${x} <small>${EL[x].n}</small>`})),s,{hint:'Zoek het atoomnummer op in het periodiek systeem.',why:`Atoomnummer ${p}: ${E.n}. Je schrijft ${nucH(A,p,s)} of ${nucTxt(A,s)}.`})];
    return {key:'is'+s+A,label:`Notatie van ${nucTxt(A,s)}`,prompt:`<div class="ask">Een atoom heeft ${p} ${p===1?'proton':'protonen'} en ${n} ${n===1?'neutron':'neutronen'}.</div><div class="small" style="text-align:center">Schrijf het atoom in de notatie met massagetal en atoomnummer.</div>`,steps,
      view:Q=>Q.done?vSVG(`<svg viewBox="0 0 300 120" role="img" aria-label="${nucTxt(A,s)}">${nucSVG(150,82,A,p,s,58)}</svg>`,cap(`${E.n}-${A}`)):vSVG(atomSVG({p,n,e:p}),cap(`${p} ${p===1?'proton':'protonen'} (blauw) en ${n} ${n===1?'neutron':'neutronen'} (groen)`))}; }
  if(v==='welke'){ const s=pick(ISO_EL.filter(x=>ISO[x].length>1&&EL[x].z<=35)), E=EL[s], [a,b]=ISO[s], H=([A,x])=>nucH(A,EL[x].z,x), pr=p=>p.map(H).join(' en ');
    const goed=pr([[a[0],s],[b[0],s]]), fout=[pr(pick(ISOBAAR)),pr(pick(ANDERS))];
    if(ISOBAAR.length>1) fout.push(pr(pick(ISOBAAR.filter(x=>pr(x)!==fout[0]))));
    return {key:'iw'+s,label:'Welke zijn isotopen?',prompt:'<div class="ask">Welk tweetal atomen zijn isotopen van elkaar?</div>',
      steps:[ch('Kies het goede tweetal',shuffle([goed,...fout]).map(x=>({v:x,h:x})),goed,{wide:1,hint:'Isotopen zijn atomen van hetzelfde element: hetzelfde atoomnummer (onder), een ander massagetal (boven).',why:`${E.n}-${a[0]} en ${E.n}-${b[0]} hebben allebei atoomnummer ${E.z}: isotopen. Bij een gelijk massagetal maar een ander atoomnummer is het een ander element.`})],
      view:Q=>Q.done?vSVG(isoRij(s,[0,1]),cap(`Allebei ${E.z} protonen, een ander aantal neutronen.`)):vPS({mode:'binas'},cap('Isotopen: zelfde atoomnummer, ander massagetal.'))}; }
  const [q,o,r,why]=pick(ISO_Q.concat(niv==='havo'?ISO_Q_H:[]));
  return {key:'iq'+q.slice(0,24),label:q.replace(/<[^>]+>/g,''),prompt:`<div class="ask">${q}</div>`,steps:[ch('Kies het goede antwoord',shuffle(o).map(x=>({v:x,h:x})),r,{wide:1,why})],view:()=>vSVG(isoRij('Cl',[0,1]),cap('Chloor-35 en chloor-37: 17 protonen, 18 of 20 neutronen.'))}; };

/* ---------- 3c. GEMIDDELDE ATOOMMASSA (havo/vwo) ---------- */
const r3=x=>Math.round(x*1000)/1000;
const isoTabel=(s,{ab=true,mass=true}={})=>`<div class="tbl"><table class="isotab"><thead><tr><th>isotoop</th>${mass?'<th>massa (u)</th>':''}${ab?'<th>komt voor (%)</th>':''}</tr></thead><tbody>${ISO[s].map(([A,m,p])=>`<tr><td>${nucH(A,EL[s].z,s)}</td>${mass?`<td>${nl(r3(m),3)}</td>`:''}${ab?`<td>${nl(p,p<1?3:2)}</td>`:''}</tr>`).join('')}</tbody></table></div>`;
const GAM_Q=[
 ['Wat is het verschil tussen het massagetal en de isotopenmassa?',['Het massagetal is een aantal deeltjes, zonder eenheid. De isotopenmassa is een massa in u.','Ze zijn altijd precies gelijk.','Het massagetal is in u, de isotopenmassa in gram.','De isotopenmassa telt alleen de protonen.'],'Het massagetal is een aantal deeltjes, zonder eenheid. De isotopenmassa is een massa in u.','Chloor-35 heeft massagetal 35 (protonen + neutronen) en een isotopenmassa van 34,969 u.'],
 ['De gemiddelde atoommassa van boor is 10,81 u. Boor bestaat uit boor-10 en boor-11. Welke isotoop komt het meest voor?',['boor-11','boor-10','ze komen evenveel voor','dat kun je niet weten'],'boor-11','10,81 u ligt veel dichter bij 11 dan bij 10. Dus is er veel meer boor-11 (ongeveer 80%).'],
 ['De atoommassa van chloor is 35,45 u. Waarom ligt die dichter bij 35 dan bij 37?',['Er is meer chloor-35 dan chloor-37.','Chloor-35 is zwaarder.','Chloor-37 is radioactief.','Er is evenveel van allebei.'],'Er is meer chloor-35 dan chloor-37.','Een gewogen gemiddelde ligt het dichtst bij de isotoop die het meest voorkomt: ongeveer 76% chloor-35.'],
 ['Wat is de massa van één atoom koolstof-12?',['precies 12 u','ongeveer 12,01 u','12 g','6 u'],'precies 12 u','De atomaire massa-eenheid is zo afgesproken: 1 u is 1/12 van de massa van een koolstof-12-atoom.'],
 ['Broom bestaat voor ongeveer 50,7% uit broom-79 en 49,3% uit broom-81. Hoe ziet het massaspectrum eruit?',['twee bijna even hoge pieken bij 79 en 81','één piek bij 80','een hoge piek bij 79 en een heel kleine bij 81','twee pieken bij 35 en 37'],'twee bijna even hoge pieken bij 79 en 81','Elke isotoop geeft een piek op zijn massa. De hoogte is hoeveel ervan voorkomt.']];
GEN.gam=(sup,niv)=>{ const v=pick(['bereken','bereken','terug','terug','spectrum','vraag']);
  if(v==='bereken'){ const s=pick(GAM_EL), E=EL[s], I=ISO[s], ms=I.map(r=>r3(r[1])), M=gemM(s,null,ms), simpel=ms.reduce((a,b)=>a+b,0)/ms.length, opA=gemM(s,null,I.map(r=>r[0]));
    const steps=[];
    if(sup==='full') steps.push(nf('Bereken de bijdrage van elke isotoop',I.map(([A,m,p],i)=>({id:'b'+i,pre:nucTxt(A,s),want:ms[i]*p/100,tol:.006,unit:'u',w:'6em',aria:'bijdrage '+nucTxt(A,s),msg:x=>near(x,ms[i]*p,.6)?'Deel het percentage eerst door 100.':'Bijdrage = massa × percentage : 100.'})),{hint:'Bijdrage = isotopenmassa × percentage : 100.',why:I.map(([A,m,p],i)=>`${nl(ms[i],3)} × ${nl(p,2)} : 100 = ${nl(ms[i]*p/100,3)} u`).join(' · ')}));
    steps.push(nf('Bereken de gemiddelde atoommassa (twee decimalen)',[{id:'M',want:M,tol:.006,unit:'u',w:'7em',aria:'gemiddelde atoommassa',
      msg:x=>near(x,simpel,.02)?'Dat is gewoon het gemiddelde. Weeg elke isotoop mee met hoe vaak hij voorkomt.':near(x,M*100,1)?'Deel door 100: de percentages samen zijn 100%.':near(x,opA,.006)&&!near(opA,M,.006)?'Gebruik de isotopenmassa, niet het massagetal.':'Tel de bijdragen van alle isotopen op.'}],
      {hint:'Gemiddelde atoommassa = som van (massa × percentage : 100).',why:`${I.map(([A,m,p],i)=>`${nl(ms[i],3)} × ${nl(p/100,4)}`).join(' + ')} = ${nl(M,2)} u. In Binas: ${nl(E.mass,1)} u.`}));
    return {key:'gb'+s,label:`Atoommassa van ${E.n}`,prompt:`<div class="ask">${cap1(E.n)} bestaat uit ${I.length} isotopen. Bereken de gemiddelde atoommassa.</div>${isoTabel(s)}`,steps,
      view:Q=>vSpec(s,{gem:Q.done},cap(Q.done?`Gemiddeld ${nl(M,2)} u: het dichtst bij de isotoop die het meest voorkomt.`:'Het massaspectrum: elke piek is een isotoop.'))}; }
  if(v==='terug'){ const s=pick(TWEE_ISO), E=EL[s], [[A1,m1],[A2,m2]]=ISO[s], a=r3(m1), b=r3(m2), M=r3(gemM(s)), x=(b-M)/(b-a)*100, meest=x>=50?A1:A2;
    const steps=[];
    if(sup!=='none') steps.push(ch('Welke isotoop komt het meest voor?',[{v:String(A1),h:nucTxt(A1,s)},{v:String(A2),h:nucTxt(A2,s)}],String(meest),{hint:`Ligt ${nl(M,3)} u dichter bij ${A1} of bij ${A2}?`,why:`${nl(M,3)} u ligt dichter bij ${meest}: daarvan is er het meest.`}));
    steps.push(nf(`Hoeveel procent ${nucTxt(A1,s)} is er?`,[{id:'x',want:x,tol:.3,unit:'%',w:'6em',aria:'percentage',msg:y=>near(y,100-x,.3)?`Dat is het percentage ${nucTxt(A2,s)}.`:near(y,x/100,.01)?'Geef een percentage: keer 100.':'Stel x% lichte isotoop en (100 − x)% zware isotoop. Los op: massa₁ · x/100 + massa₂ · (100 − x)/100 = gemiddelde.'}],
      {hint:sup==='full'?`Noem het percentage ${nucTxt(A1,s)} x. Dan is ${nl(a,3)} · x/100 + ${nl(b,3)} · (100 − x)/100 = ${nl(M,3)}.`:'Stel een vergelijking op met x% en (100 − x)%.',
       why:`x = (${nl(b,3)} − ${nl(M,3)}) : (${nl(b,3)} − ${nl(a,3)}) × 100 = ${nl(x,1)}%. Dus ${nl(100-x,1)}% ${nucTxt(A2,s)}.`}));
    return {key:'gt'+s,label:`Hoeveel ${nucTxt(A1,s)}?`,prompt:`<div class="ask">${cap1(E.n)} bestaat uit twee isotopen. De gemiddelde atoommassa is ${nl(M,3)} u.</div>${isoTabel(s,{ab:false})}`,steps,
      view:Q=>Q.done?vSpec(s,{gem:true},cap(`${nl(x,1)}% ${nucTxt(A1,s)} en ${nl(100-x,1)}% ${nucTxt(A2,s)}`)):vSVG(isoRij(s,[0,1]),cap(`${nucTxt(A1,s)} en ${nucTxt(A2,s)}`))}; }
  if(v==='spectrum'){ const s=pick(GAM_EL.filter(x=>x!=='Si'&&x!=='Ne')), E=EL[s], I=ISO[s], M=gemM(s), top=I.reduce((b,r)=>r[2]>b[2]?r:b), simpel=I.reduce((t,r)=>t+r[0],0)/I.length;
    const O=[...new Set([nl(M,1),nl(simpel,1),nl(top[0],1),nl(I[I.length-1][0]-.2,1)])];
    const steps=[ch('Welke isotoop komt het meest voor?',I.map(([A])=>({v:String(A),h:nucTxt(A,s)})),String(top[0]),{hint:'Kijk welke piek het hoogst is.',why:`De hoogste piek staat bij ${top[0]}: ${nucTxt(top[0],s)}.`}),
      ch('Welke waarde is de gemiddelde atoommassa?',shuffle(O).map(x=>({v:x,h:x+' u'})),nl(M,1),{hint:'Een gewogen gemiddelde ligt het dichtst bij de hoogste piek.',why:`Gewogen gemiddelde: ${nl(M,2)} u. Dat staat ook in Binas (${nl(E.mass,1)} u).`})];
    return {key:'gs'+s,label:`Massaspectrum van ${E.n}`,prompt:`<div class="ask">Hiernaast zie je het massaspectrum van ${E.n}.</div>`,steps,
      view:Q=>vSpec(s,{gem:Q.done},cap(Q.done?`Gemiddeld ${nl(M,2)} u`:'Hoe hoger de piek, hoe meer die isotoop voorkomt.'))}; }
  const [q,o,r,why]=pick(GAM_Q);
  return {key:'gq'+q.slice(0,24),label:q,prompt:`<div class="ask">${q}</div>`,steps:[ch('Kies het goede antwoord',shuffle(o),r,{wide:1,why})],view:()=>vSpec('Cl',{gem:true},cap('Massaspectrum van chloor'))}; };

/* ---------- VRIJ PROBEREN ---------- */
Object.assign(dlSt,{iso:'Cl',isoI:0,isoAb:null,isoBeeld:'atoom'});
function labIsotopen(ui){ const havo=NIV==='havo';
  if(!havo) dlSt.isoBeeld='atoom';
  const opties=ISO_EL.map(s=>`<option value="${s}" ${s===dlSt.iso?'selected':''}>${EL[s].n} (${s})</option>`).join('');
  ui.innerHTML=`<label class="partsel"><span class="small">Kies een element</span><select id="isel2">${opties}</select></label>
   ${havo?segHTML('ibeeld',[['atoom','de atomen'],['spec','massaspectrum']],dlSt.isoBeeld):''}
   <div class="opts" id="iiso" role="group" aria-label="isotopen"></div>
   <div id="imix"></div><div class="fb good" id="ifb2" aria-live="polite"></div>`;
  const teken=()=>{ const s=dlSt.iso, E=EL[s], I=ISO[s], i=Math.min(dlSt.isoI,I.length-1), [A,m,p]=I[i], ab=dlSt.isoAb;
    $('#iiso').innerHTML=I.map(([a],k)=>`<button type="button" class="opt" data-k="${k}" aria-pressed="${k===i}">${nucH(a,E.z,s)}</button>`).join('');
    $('#iiso').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ dlSt.isoI=+b.dataset.k; teken(); });
    const P=ab||I.map(r=>r[2]), M=gemM(s,ab);
    $('#ifb2').innerHTML=`<b>${nucTxt(A,s)}</b>: ${E.z} protonen, ${A-E.z} neutronen, ${E.z} elektronen. Massagetal ${A}${havo?`, isotopenmassa ${nl(m,3)} u`:''}. Komt voor: ${nl(P[i],P[i]<1?3:2)}%.`+
      (I.length>1?` Alle isotopen van ${E.n} hebben ${E.z} protonen; alleen het aantal neutronen verschilt.`:'')+(havo?` <br>Gemiddelde atoommassa: <b>${nl(M,2)} u</b>${ab?' (met jouw verhouding)':` (Binas: ${nl(E.mass,1)} u)`}.`:'');
    if(dlSt.isoBeeld==='spec') showView(vSpec(s,{ab,gem:true},cap(ab?'Jouw verhouding: de gemiddelde massa schuift mee.':'Elke piek is een isotoop. De hoogte is hoeveel ervan voorkomt.')));
    else showView(vSVG(atomSVG({p:E.z,n:A-E.z,e:E.z,sym:s}),cap(`${nucTxt(A,s)}: ${E.z} p⁺, ${A-E.z} n, ${E.z} e⁻`,'blauw = proton · groen = neutron · rood = elektron'))); };
  const mix=()=>{ const s=dlSt.iso, I=ISO[s];
    if(!havo||I.length!==2||dlSt.isoBeeld!=='spec'){ $('#imix').innerHTML=''; return; }
    const v=dlSt.isoAb?dlSt.isoAb[0]:I[0][2];
    $('#imix').innerHTML=`<label class="nf" style="display:grid;gap:4px"><span>Wat als er ${nucTxt(I[0][0],s)} <b id="imv">${nl(v,1)}%</b> is?</span><input type="range" id="imr" min="0" max="100" step="0.5" value="${v}" aria-label="percentage ${nucTxt(I[0][0],s)}"></label><button type="button" class="link" id="imreset">Terug naar de echte verhouding</button>`;
    $('#imr').oninput=e=>{ const x=+e.target.value; dlSt.isoAb=[x,100-x]; $('#imv').textContent=nl(x,1)+'%'; teken(); };
    $('#imreset').onclick=()=>{ dlSt.isoAb=null; mix(); teken(); }; };
  $('#isel2').onchange=e=>{ dlSt.iso=e.target.value; dlSt.isoI=0; dlSt.isoAb=null; mix(); teken(); };
  if(havo) wireSeg('ibeeld',k=>{ dlSt.isoBeeld=k; dlSt.isoAb=null; mix(); teken(); });
  mix(); teken(); }
Object.assign(LABFN,{iso:[labIsotopen,'Kies een element en bekijk zijn isotopen. Wat is hetzelfde en wat verschilt?'],gam:[labIsotopen,'Bekijk het massaspectrum. Verschuif de verhouding en kijk wat er met de gemiddelde atoommassa gebeurt.']});

/* ---------- SAMENVATTING ---------- */
Object.assign(SAMV,{
 iso:()=>`<p><b>Isotopen</b> zijn atomen van hetzelfde element met een verschillend aantal neutronen. Ze hebben hetzelfde atoomnummer, maar een ander massagetal. Chemisch gedragen ze zich hetzelfde, want ze hebben evenveel elektronen.</p><p>Notatie: ${nucH(37,17,'Cl')} of chloor-37. Boven het <b>massagetal</b> (protonen + neutronen), onder het <b>atoomnummer</b> (protonen). Neutronen = massagetal − atoomnummer.</p>`,
 gam:()=>`<p>De <b>isotopenmassa</b> is de massa van één isotoop in u, bijvoorbeeld 34,969 u voor chloor-35. Het <b>massagetal</b> (35) is een aantal deeltjes, zonder eenheid.</p><p>De <b>gemiddelde atoommassa</b> in Binas is een gewogen gemiddelde: tel voor elke isotoop massa × percentage : 100 op. Chloor: 34,969 · 0,7576 + 36,966 · 0,2424 = 35,45 u.</p><p>Een <b>massaspectrum</b> laat zien welke isotopen er zijn (de plaats van de piek) en hoeveel ervan voorkomt (de hoogte).</p>`});

/* ---------- UITLEG STAP VOOR STAP ---------- */
const _bwIso=buildWalks;
buildWalks=function(){ const W=_bwIso(); return Object.assign(W,{
 iso:[
  {uid:'iso-wat',h:'Hetzelfde element, andere atomen',p:'Alle chlooratomen hebben 17 protonen. Maar niet alle chlooratomen zijn gelijk. Sommige hebben 18 neutronen, andere 20. Zulke atomen heten <b>isotopen</b>.',c:'isotopen: zelfde aantal protonen, ander aantal neutronen',v:()=>vSVG(isoRij('Cl',[0,1]),cap('Chloor-35 en chloor-37'))},
  {uid:'iso-notatie',h:'De notatie',p:`Je schrijft een isotoop zo: ${nucH(35,17,'Cl')}. Boven staat het <b>massagetal</b>, onder het <b>atoomnummer</b>. Je mag ook chloor-35 schrijven.`,c:['boven: massagetal (protonen + neutronen)','onder: atoomnummer (protonen)'],v:()=>vSVG(`<svg viewBox="0 0 300 120" role="img" aria-label="chloor-35">${nucSVG(150,82,35,17,'Cl',58)}</svg>`,cap('Chloor-35'))},
  {uid:'iso-neutronen',h:'Neutronen uitrekenen',p:'Chloor-37 heeft massagetal 37 en atoomnummer 17. Dan zijn er 17 protonen, 37 − 17 = 20 neutronen en 17 elektronen.',clr:1,c:['neutronen = massagetal − atoomnummer','37 − 17 = 20'],v:()=>vSVG(atomSVG({p:17,n:20,e:17,sym:'Cl'}),cap('Chloor-37: 17 p⁺, 20 n, 17 e⁻'))},
  {uid:'iso-chemie',h:'Zelfde chemie',p:'Isotopen hebben evenveel protonen en dus ook evenveel elektronen. Hoe een atoom reageert, hangt af van de elektronen. Daarom reageren isotopen op dezelfde manier. Alleen hun massa verschilt.',c:'zelfde elektronen → zelfde reacties',v:()=>vSVG(isoRij('C',[0,1]),cap('Koolstof-12 en koolstof-13'))},
  {uid:'iso-ander-element',h:'Pas op: ander element',p:`Koolstof-14 en stikstof-14 hebben hetzelfde massagetal. Toch zijn het geen isotopen: koolstof heeft 6 protonen en stikstof 7. Een ander atoomnummer is een ander element.`,clr:1,c:['isotopen: zelfde atoomnummer','zelfde massagetal is niet genoeg'],v:()=>vSVG(`<svg viewBox="0 0 300 120" role="img" aria-label="koolstof-14 en stikstof-14">${nucSVG(90,82,14,6,'C',52)}${nucSVG(210,82,14,7,'N',52)}</svg>`,cap('Geen isotopen: 6 en 7 protonen.'))}],
 gam:[
  {uid:'gam-isotopenmassa',h:'Isotopenmassa',p:'Een proton en een neutron wegen elk iets meer dan 1 u. Toch weegt een atoom chloor-35 niet 35 u, maar <b>34,969 u</b>. Dat is de <b>isotopenmassa</b>. Het massagetal 35 is alleen een aantal deeltjes.',c:'massagetal 35 (geen eenheid) · isotopenmassa 34,969 u',v:()=>vSVG(isoRij('Cl',[0]),cap('Chloor-35: 34,969 u'))},
  {uid:'gam-mengsel',h:'Een mengsel van isotopen',p:'Natuurlijk chloor is een mengsel: 75,76% chloor-35 en 24,24% chloor-37. In een massaspectrometer zie je dat als twee pieken. De hoogte laat zien hoeveel van elke isotoop er is.',c:'piek = isotoop · hoogte = hoeveel',v:()=>vSpec('Cl',{},cap('Massaspectrum van chloor'))},
  {uid:'gam-gewogen',h:'Een gewogen gemiddelde',p:'In Binas staat de <b>gemiddelde atoommassa</b>. Elke isotoop telt mee naar hoe vaak hij voorkomt: massa × percentage : 100. Tel dat op voor alle isotopen.',clr:1,c:['34,969 × 0,7576 = 26,49 u','36,966 × 0,2424 = 8,96 u','samen: 35,45 u'],v:()=>vSpec('Cl',{gem:true},cap('Gemiddeld 35,45 u'))},
  {uid:'gam-piek',h:'Dicht bij de hoogste piek',p:'Het gemiddelde ligt het dichtst bij de isotoop die het meest voorkomt. Chloor: 35,45 u, dichter bij 35 dan bij 37. Bij broom zijn de pieken bijna even hoog: het gemiddelde ligt in het midden.',c:'meest voorkomend → gemiddelde ligt daar dichtbij',v:()=>vSpec('Br',{gem:true},cap('Broom: bijna 50/50'))},
  {uid:'gam-terug',h:'Terugrekenen',p:'Ken je de gemiddelde massa, dan kun je het percentage uitrekenen. Boor (10,811 u) bestaat uit boor-10 (10,013 u) en boor-11 (11,009 u). Noem het percentage boor-10 x.',clr:1,c:['10,013 · x/100 + 11,009 · (100 − x)/100 = 10,811','x = (11,009 − 10,811) : (11,009 − 10,013) × 100 = 19,9%'],v:()=>vSpec('B',{gem:true},cap('Boor: 19,9% boor-10 en 80,1% boor-11'))}]}); };
