/* ============================================================
   CONCENTRATIE (Meetlab): massa opgeloste stof per liter oplossing, in g/L.
   Opgaven (GEN.cn), uitleg met foto's (buildWalks), samenvatting (SAMV) en Vrij proberen (LABFN.cn).
   Afbeeldingen: site/img/meten/concentratie/ (catalogus: img/catalogus/afbeeldingen.json).
   ============================================================ */
/* titel en beschrijving: ALL_LEVELS.cn in core.js; plek in het leerpad: apps.js */
MORE.cn=[['stoffenlab','Wat is een oplossing, en wat is een oplosmiddel? Herhaal de soorten mengsels bij Stoffen.']];

/* contexten: stof, oplossing, mogelijke concentraties (g/L), mogelijke volumes (L), kleur van de oplossing */
const CN_CTX=[
 {s:'suiker',o:'thee',cs:[12,16,20,24,30,40],V:[0.15,0.20,0.25,0.30],kleur:'#b9631f'},
 {s:'suiker',o:'cola',cs:[100,105,110],V:[0.25,0.33,0.50],kleur:'#5a2d14'},
 {s:'keukenzout',o:'zeewater',cs:[30,32,35,38],V:[0.10,0.20,0.25,0.50,1.0],kleur:'#5aa6d6'},
 {s:'keukenzout',o:'sportdrank',cs:[1.0,1.5,2.0,2.5],V:[0.25,0.50,0.75],kleur:'#7cc6a4'},
 {s:'kopersulfaat',o:'kopersulfaatoplossing',cs:[5,10,20,25,50],V:[0.050,0.10,0.20,0.25],kleur:'#2f7fd0'},
 {s:'citroenzuur',o:'ontkalker',cs:[50,80,100,120],V:[0.25,0.50,1.0],kleur:'#e8d36a'},
 {s:'kleurstof',o:'limonade',cs:[0.2,0.4,0.5,0.8],V:[0.20,0.25,0.50,1.0],kleur:'#e2475a'},
];
const cnRound=x=>+x.toPrecision(3);
/* bekerglas met deeltjes: hoe hoger de concentratie, hoe dichter de deeltjes */
const CN_PUNTEN=(()=>{ let s=7; const r=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; return Array.from({length:90},()=>[r(),r()]); })();
function cnBeakerSVG(V,n,kleur,o={}){
  const x0=40,x1=200,y0=26,y1=214, lev=Math.max(.12,Math.min(.92,V)), top=y1-(y1-y0)*lev, k=Math.max(0,Math.min(CN_PUNTEN.length,Math.round(n)));
  const dots=CN_PUNTEN.slice(0,k).map(([a,b])=>`<circle cx="${(x0+12+a*(x1-x0-24)).toFixed(1)}" cy="${(top+10+b*(y1-top-22)).toFixed(1)}" r="4.5" fill="${kleur}" stroke="var(--ink)" stroke-width="1"/>`).join('');
  return `<svg viewBox="0 0 240 236" class="beaker" role="img" aria-label="${esc(o.label||'bekerglas met oplossing')}">
   <rect x="${x0+3}" y="${top}" width="${x1-x0-6}" height="${y1-top-3}" fill="${kleur}" opacity="${(o.tint??.18).toFixed(2)}"/>${dots}
   <path d="M${x0-8} ${y0-4} Q${x0} ${y0-2} ${x0} ${y0+6} L${x0} ${y1-10} Q${x0} ${y1} ${x0+10} ${y1} L${x1-10} ${y1} Q${x1} ${y1} ${x1} ${y1-10} L${x1} ${y0}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
   ${[.25,.5,.75].map(f=>`<line x1="${x1-24}" x2="${x1-4}" y1="${y1-(y1-y0)*f}" y2="${y1-(y1-y0)*f}" stroke="var(--ink)" stroke-width="1.5" opacity=".55"/><text x="${x1+6}" y="${y1-(y1-y0)*f+5}" font-size="13" fill="var(--ink)">${nl(f)} L</text>`).join('')}
  </svg>`; }
const cnView=(C,m,V,shown,c)=>({html:`<div class="duo2"><div class="svgwrap">${cnBeakerSVG(V,Math.min(80,6+m/(C.cs[C.cs.length-1]*Math.max(...C.V))*60),C.kleur,{label:`${C.o}: ${nl(m)} g ${C.s} in ${nl(V)} L`})}</div><div class="bigformula small2"><div>${nl(m)} g ${esc(C.s)}</div><div>${nl(V)} L ${esc(C.o)}</div><div><b>${shown?nl(c)+' g/L':'? g/L'}</b></div></div></div>`});
const CN_FORMULE=()=>`concentratie = ${frac('massa opgeloste stof','volume oplossing')}`;
const cnMsg=(m,V,c)=>x=>near(x,V/m,Math.abs(V/m)*.02)?'Je hebt andersom gedeeld. Deel de massa door het volume.':nearRel(x,c/1000,.02)?'Het volume moet in liter. Reken mL eerst om naar L.':nearRel(x,m*V,.02)?'Je hebt vermenigvuldigd. Deel de massa door het volume.':'concentratie = massa opgeloste stof : volume oplossing.';

GEN.cn=(sup,niv)=>{
  const v=pick(niv==='havo'?['L','mL','mL','m','m','V','verg','verdun']:['L','L','mL','mL','m','verg','verdun']);
  const C=pick(CN_CTX), c=pick(C.cs), V=pick(C.V), m=cnRound(c*V);
  if(v==='L'||v==='mL'){ const mL=v==='mL', Vml=cnRound(V*1000), steps=[];
    if(sup==='full') steps.push(nf('Zet de gegevens op een rij',[{id:'m',pre:'massa opgeloste stof =',want:m,rel:.001,unit:'g',aria:'massa opgeloste stof'},{id:'v',pre:'volume oplossing =',want:mL?Vml:V,rel:.001,unit:mL?'mL':'L',aria:'volume oplossing'}],{hint:`Opgeloste stof: ${C.s}. Oplossing: ${C.o}.`,why:`massa ${C.s} = ${nl(m)} g · volume ${C.o} = ${mL?nl(Vml)+' mL':nl(V)+' L'}`}));
    if(mL&&sup!=='none') steps.push(nf('Reken het volume om naar liter',[{id:'l',want:V,rel:.001,unit:'L',aria:'volume in liter',msg:x=>nearRel(x,Vml*1000,.01)?'Van mL naar L deel je door 1000.':'1 L = 1000 mL. Deel door 1000.'}],{hint:'1 L = 1000 mL, dus deel door 1000.',why:`${nl(Vml)} mL : 1000 = ${nl(V)} L`}));
    steps.push(nf(`Bereken de concentratie ${C.s}`,[{id:'c',want:c,rel:.012,unit:'g/L',aria:'concentratie',msg:cnMsg(m,mL?Vml:V,c)}],{hint:CN_FORMULE(),why:`${nl(m)} g : ${nl(V)} L = ${nl(c)} g/L`}));
    return {key:'cn'+v+C.o+m+V,label:`concentratie ${C.s} in ${C.o}${mL?' (mL)':''}`,
      prompt:`<div class="ask">Bereken de concentratie ${esc(C.s)} in</div><div class="big">${esc(C.o)}</div><div class="meas"><span>volume oplossing: <b>${mL?nl(Vml)+' mL':nl(V)+' L'}</b></span><span>opgelost: <b>${nl(m)} g ${esc(C.s)}</b></span></div>`,
      steps,view:Q=>Object.assign(cnView(C,m,V,Q.done,c),{cap:cap(Q.done?`In elke liter ${C.o} zit ${nl(c)} g ${C.s}.`:'Hoeveel gram zit er in één liter?',mL?'1 L = 1000 mL':'')})}; }
  if(v==='m'){ const mL=Math.random()<.5, Vml=cnRound(V*1000), steps=[];
    if(sup==='full') steps.push(ch('Hoe reken je de massa uit?',[`${nl(c)} × ${nl(V)}`,`${nl(c)} : ${nl(V)}`,`${nl(V)} : ${nl(c)}`],`${nl(c)} × ${nl(V)}`,{hint:`${nl(c)} g/L betekent: ${nl(c)} g in elke liter.`,why:`Elke liter bevat ${nl(c)} g. In ${nl(V)} L zit dus ${nl(c)} × ${nl(V)}.`}));
    if(mL&&sup!=='none') steps.push(nf('Reken het volume om naar liter',[{id:'l',want:V,rel:.001,unit:'L',aria:'volume in liter'}],{hint:'1 L = 1000 mL, dus deel door 1000.',why:`${nl(Vml)} mL : 1000 = ${nl(V)} L`}));
    steps.push(nf(`Hoeveel gram ${C.s} is er opgelost?`,[{id:'m',want:m,rel:.012,unit:'g',aria:'massa',msg:x=>nearRel(x,c/V,.02)?'Je hebt gedeeld. Vermenigvuldig de concentratie met het volume.':nearRel(x,m*1000,.02)?'Het volume moet in liter.':'massa opgeloste stof = concentratie × volume oplossing.'}],{hint:'massa opgeloste stof = concentratie × volume oplossing',why:`${nl(c)} g/L × ${nl(V)} L = ${nl(m)} g`}));
    return {key:'cnm'+C.o+c+V,label:`gram ${C.s} in ${C.o}`,prompt:`<div class="ask">Hoeveel gram ${esc(C.s)} zit erin?</div><div class="big">${mL?nl(Vml)+' mL':nl(V)+' L'} ${esc(C.o)}</div><div class="meas"><span>concentratie ${esc(C.s)}: <b>${nl(c)} g/L</b></span></div>`,
      steps,view:Q=>Object.assign(cnView(C,m,V,true,c),{cap:cap(Q.done?`${nl(V)} L × ${nl(c)} g/L = ${nl(m)} g ${C.s}`:'Elke liter bevat evenveel stof.')})}; }
  if(v==='V'){ const steps=[nf(`Hoeveel liter ${C.o} kun je maken?`,[{id:'v',want:V,rel:.012,unit:'L',aria:'volume',msg:x=>nearRel(x,m*c,.02)?'Je hebt vermenigvuldigd. Deel de massa door de concentratie.':nearRel(x,c/m,.02)?'Andersom gedeeld: massa : concentratie.':'volume oplossing = massa opgeloste stof : concentratie.'}],{hint:'volume oplossing = massa opgeloste stof : concentratie',why:`${nl(m)} g : ${nl(c)} g/L = ${nl(V)} L`})];
    return {key:'cnv'+C.o+c+m,label:`volume ${C.o}`,prompt:`<div class="ask">Je lost ${nl(m)} g ${esc(C.s)} op. Je wilt een concentratie van ${nl(c)} g/L.</div><div class="big">Hoeveel liter ${esc(C.o)} wordt het?</div>`,
      steps,view:Q=>Object.assign(cnView(C,m,Q.done?V:.5,Q.done,c),{cap:cap(Q.done?`${nl(m)} g in ${nl(V)} L geeft ${nl(c)} g/L.`:'Elke liter moet evenveel stof bevatten.')})}; }
  if(v==='verg'){ const cA=pick(C.cs), VA=pick(C.V); let cB, VB, t=0; do{ cB=pick(C.cs); VB=pick(C.V); t++; } while((cB===cA||Math.abs(cB-cA)/Math.max(cA,cB)<.12)&&t<40);
    if(cB===cA) cB=cnRound(cA*1.5);
    const mA=cnRound(cA*VA), mB=cnRound(cB*VB), win=cA>cB?'oplossing A':'oplossing B', steps=[];
    steps.push(nf('Bereken de concentratie van A en van B',[{id:'a',pre:'A:',want:cA,rel:.015,unit:'g/L',aria:'concentratie A',msg:cnMsg(mA,VA,cA)},{id:'b',pre:'B:',want:cB,rel:.015,unit:'g/L',aria:'concentratie B',msg:cnMsg(mB,VB,cB)}],{hint:CN_FORMULE(),why:`A: ${nl(mA)} : ${nl(VA)} = ${nl(cA)} g/L · B: ${nl(mB)} : ${nl(VB)} = ${nl(cB)} g/L`}));
    steps.push(ch(`Welke ${C.o} is het sterkst (hoogste concentratie)?`,['oplossing A','oplossing B'],win,{why:`${win==='oplossing A'?'A':'B'} heeft de meeste gram per liter.`,wrong:()=>'Kijk niet naar de massa alleen. Vergelijk de gram per liter.'}));
    return {key:'cnc'+C.o+mA+mB,label:`welke ${C.o} is sterker?`,prompt:`<div class="ask">Twee keer ${esc(C.o)}. Welke heeft de hoogste concentratie ${esc(C.s)}?</div><div class="meas"><span>A: <b>${nl(mA)} g in ${nl(VA)} L</b></span><span>B: <b>${nl(mB)} g in ${nl(VB)} L</b></span></div>`,
      steps,view:Q=>({html:`<div class="duo2"><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(VA,Math.min(80,6+cA/C.cs[C.cs.length-1]*50),C.kleur,{label:`A: ${nl(mA)} g in ${nl(VA)} L`})}</div><figcaption>A${Q.done?': '+nl(cA)+' g/L':''}</figcaption></figure><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(VB,Math.min(80,6+cB/C.cs[C.cs.length-1]*50),C.kleur,{label:`B: ${nl(mB)} g in ${nl(VB)} L`})}</div><figcaption>B${Q.done?': '+nl(cB)+' g/L':''}</figcaption></figure></div>`,cap:cap('Meer gram betekent niet altijd een hogere concentratie. Het gaat om gram per liter.')})}; }
  // verdunnen: er komt water bij
  const Vn=cnRound(V*pick([2,3,4])), cn=cnRound(m/Vn), steps=[];
  steps.push(ch('Wat gebeurt er met de massa opgeloste stof?',['die wordt groter','die blijft gelijk','die wordt kleiner'],'die blijft gelijk',{why:`Je doet alleen water erbij. Er blijft ${nl(m)} g ${C.s} in.`}));
  steps.push(ch('Wat gebeurt er met de concentratie?',['die wordt hoger','die blijft gelijk','die wordt lager'],'die wordt lager',{why:'Dezelfde stof zit nu in meer liter. Per liter is er minder: de concentratie wordt lager. Dit heet verdunnen.'}));
  if(sup!=='full'||Math.random()<.6) steps.push(nf('Bereken de nieuwe concentratie',[{id:'c',want:cn,rel:.015,unit:'g/L',aria:'nieuwe concentratie',msg:x=>nearRel(x,c,.02)?'Dat is de oude concentratie. Deel door het nieuwe volume.':'Deel de massa opgeloste stof door het nieuwe volume.'}],{hint:`De massa blijft ${nl(m)} g. Het volume is nu ${nl(Vn)} L.`,why:`${nl(m)} g : ${nl(Vn)} L = ${nl(cn)} g/L`}));
  return {key:'cnd'+C.o+m+Vn,label:`${C.o} verdunnen`,prompt:`<div class="ask">${cap1(C.o)} met ${nl(m)} g ${esc(C.s)} in ${nl(V)} L. Je vult aan met water tot ${nl(Vn)} L.</div><div class="big">verdunnen</div>`,
    steps,view:Q=>({html:`<div class="duo2"><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(V/Vn*.85,30,C.kleur,{label:'voor het verdunnen'})}</div><figcaption>voor: ${nl(V)} L</figcaption></figure><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(.85,30,C.kleur,{label:'na het verdunnen',tint:.09})}</div><figcaption>na: ${nl(Vn)} L</figcaption></figure></div>`,cap:cap('Evenveel deeltjes, meer water: de deeltjes zitten verder uit elkaar.')})};
};

/* ---------- uitleg ---------- */
const cnFoto=(n,alt,w,h,bij)=>`<figure class="cnfoto"><img src="../img/meten/concentratie/${n}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">${bij?`<figcaption>${bij}</figcaption>`:''}</figure>`;
const _bwConc=buildWalks;
buildWalks=function(){ const W=_bwConc();
 W.cn=[
  {uid:'cn-sterk',h:'Sterk of slap?',p:'Je doet één lepel siroop in een glas water. Nog een lepel doe je in een grote kan. In het glas is de limonade donkerrood. In de kan is hij lichtroze. Er zit evenveel siroop in, maar in het glas is de limonade sterker.',c:'evenveel siroop · minder water → sterker',v:()=>({html:cnFoto('concentratie-limonade','Eén lepel siroop in een glas geeft donkere limonade, één lepel in een kan van 2 liter geeft lichtroze limonade.',737,483),cap:cap('In het glas is de concentratie siroop hoger.')})},
  {uid:'cn-wat',h:'Wat is concentratie?',p:'De <b>concentratie</b> vertelt hoeveel stof er is opgelost in een bepaalde hoeveelheid oplossing. Eén suikerklontje in een kopje thee proef je goed. Eén klontje in een zwembad proef je niet. Het klontje is even groot, maar het zwembad heeft veel meer water.',c:'concentratie = hoeveel stof per liter oplossing',v:()=>({html:cnFoto('concentratie-suiker-thee-zwembad','Een suikerklontje boven een kopje thee en een suikerklontje boven een zwembad.',736,483),cap:cap('In het kopje is de concentratie suiker veel hoger.')})},
  {uid:'cn-druk',h:'Hoe druk is het?',p:'Het lijkt op drukte in een ruimte. Dezelfde klas zit verspreid in een groot lokaal. Daarna staat dezelfde klas in een kleine meterkast. Het zijn evenveel leerlingen, maar in de meterkast is het veel drukker.',c:'evenveel leerlingen · kleinere ruimte → drukker',v:()=>({html:cnFoto('concentratie-klas-lokaal-meterkast','Links leerlingen verspreid in een groot lokaal, rechts dezelfde leerlingen dicht op elkaar in een meterkast.',737,484),cap:cap('Evenveel, maar in minder ruimte: de concentratie is hoger.')})},
  {uid:'cn-ruimte',h:'Veel in weinig ruimte',p:'Zo werkt het ook met een opgeloste stof. Evenveel stof in minder liter: dan is de concentratie hoger. Evenveel stof in meer liter: dan is de concentratie lager.',c:['minder volume → hogere concentratie','meer volume → lagere concentratie'],v:()=>({html:cnFoto('concentratie-meterkast-leerlingen','Zestien leerlingen staan dicht op elkaar in een kleine meterkast.',1152,768),cap:cap('Zestien leerlingen in een meterkast: een hoge “concentratie”.')})},
  {uid:'cn-lichaam',h:'Ook in je lichaam',p:'Een muis en een olifant krijgen dezelfde tablet. Bij de muis komt die stof in een heel klein lichaam terecht. Daar wordt de concentratie veel hoger dan bij de olifant. Daarom hangt de hoeveelheid medicijn af van hoe groot iemand is.',clr:1,c:'zelfde tablet · klein lichaam → hoge concentratie',v:()=>({html:cnFoto('concentratie-muis-olifant','Een muis en een olifant met elk dezelfde tablet erboven.',736,484),cap:cap('Dezelfde tablet werkt bij de muis veel sterker.','Dit is een vergelijking, geen advies over medicijnen.')})},
  {uid:'cn-formule',h:'De formule',p:'Concentratie reken je uit in <b>gram per liter</b> (g/L). Deel de massa van de opgeloste stof door het volume van de oplossing.',clr:1,c:'concentratie = massa opgeloste stof : volume oplossing',v:()=>({html:`<div class="bigformula small2"><div>${CN_FORMULE()}</div><div class="small">g : L = g/L</div></div>`,cap:cap('Eenheid: gram per liter (g/L)')})},
  {uid:'cn-voorbeeld',h:'Een voorbeeld',p:'Je lost 6,0 g suiker op in thee. Je hebt 0,25 L thee. Schrijf eerst de gegevens op. Vul dan de formule in.',c:['massa opgeloste stof = 6,0 g · volume oplossing = 0,25 L','concentratie = 6,0 g : 0,25 L = <b>24 g/L</b>'],v:()=>Object.assign(cnView(CN_CTX[0],6,.25,true,24),{cap:cap('In elke liter thee zit 24 g suiker.')})},
  {uid:'cn-liter',h:'Eerst naar liter',p:'Staat het volume in mL? Reken het dan eerst om naar liter. 1 L = 1000 mL, dus je deelt door 1000.',clr:1,c:['200 mL : 1000 = 0,200 L','7,0 g : 0,200 L = <b>35 g/L</b>'],v:()=>Object.assign(cnView(CN_CTX[2],7,.2,true,35),{cap:cap('200 mL zeewater met 7,0 g zout: 35 g/L.','1 L = 1000 mL')})},
  {uid:'cn-andersom',h:'Andersom rekenen',p:'Weet je de concentratie en het volume? Dan reken je de massa uit. 30 g/L betekent: 30 g in elke liter. In 0,50 L zit dan 30 × 0,50.',clr:1,c:['massa opgeloste stof = concentratie × volume oplossing','= 30 g/L × 0,50 L = <b>15 g</b>'],v:()=>Object.assign(cnView(CN_CTX[2],15,.5,true,30),{cap:cap('Elke liter bevat 30 g. Een halve liter bevat 15 g.')})},
  {uid:'cn-verdunnen',h:'Verdunnen',p:'Doe je er water bij, dan blijft de massa opgeloste stof gelijk. Het volume wordt groter. De concentratie wordt dus lager. Dat heet <b>verdunnen</b>.',clr:1,c:'meer water → zelfde massa stof → lagere concentratie',v:()=>({html:`<div class="duo2"><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(.3,30,'#e2475a',{label:'voor het verdunnen'})}</div><figcaption>voor</figcaption></figure><figure class="cnduo"><div class="svgwrap">${cnBeakerSVG(.85,30,'#e2475a',{label:'na het verdunnen',tint:.08})}</div><figcaption>na</figcaption></figure></div>`,cap:cap('Evenveel deeltjes in meer water.')})},
 ];
 return W; };
Object.assign(SAMV,{cn:()=>`<p>De <b>concentratie</b> is de massa opgeloste stof in één liter oplossing. De eenheid is gram per liter (g/L).</p><p class="formula">${CN_FORMULE()}</p><p class="formula">massa opgeloste stof = concentratie × volume oplossing</p><p>Staat het volume in mL? Deel eerst door 1000: dan heb je liter.</p><p>Evenveel stof in minder volume: hogere concentratie. Water erbij (verdunnen): lagere concentratie.</p>`});

/* ---------- vrij proberen: los stof op en verander het volume ---------- */
let cnSt={k:0,m:6,V:.5};
function labConcentratie(ui){
  ui.innerHTML=`<div><div class="small" id="lbl-cnk">Oplossing</div><select id="cnk" aria-labelledby="lbl-cnk">${CN_CTX.map((C,i)=>`<option value="${i}" ${i===cnSt.k?'selected':''}>${esc(C.s)} in ${esc(C.o)}</option>`).join('')}</select></div>
   <div class="sliders"><label>opgeloste stof: <b id="cnm"></b><input type="range" id="cnmi" min="0" max="30" step="0.5" value="${cnSt.m}"></label>
   <label>volume oplossing: <b id="cnv"></b><input type="range" id="cnvi" min="0.1" max="1" step="0.05" value="${cnSt.V}"></label></div>
   <div class="actions"><button class="btn sec" id="cnw" type="button">Verdun: vul aan tot 1 L</button></div><div class="fb good" id="cnfb" aria-live="polite"></div>`;
  const upd=()=>{ const C=CN_CTX[cnSt.k], c=cnSt.V?cnSt.m/cnSt.V:0;
    $('#cnm').textContent=nl(cnSt.m)+' g '+C.s; $('#cnv').textContent=nl(cnSt.V)+' L = '+nl(cnRound(cnSt.V*1000))+' mL';
    showView({html:`<div class="svgwrap">${cnBeakerSVG(cnSt.V,cnSt.m*2.5,C.kleur,{label:`${nl(cnSt.m)} g ${C.s} in ${nl(cnSt.V)} L`,tint:Math.min(.6,.06+c/300)})}</div>`,
      cap:`<div class="vboard"><div class="cline">${CN_FORMULE()}</div><div class="cline new">= ${nl(cnSt.m)} g : ${nl(cnSt.V)} L = <b>${nl(cnRound(c))} g/L</b></div></div>`});
    $('#cnfb').innerHTML=`Elke stip is een beetje ${esc(C.s)}. Maak het volume kleiner: de stippen komen dichter bij elkaar. De concentratie wordt hoger.`; };
  $('#cnk').onchange=e=>{ cnSt.k=+e.target.value; upd(); };
  $('#cnmi').oninput=e=>{ cnSt.m=+e.target.value; upd(); }; $('#cnvi').oninput=e=>{ cnSt.V=+e.target.value; upd(); };
  $('#cnw').onclick=()=>{ cnSt.V=1; $('#cnvi').value=1; upd(); };
  upd();
}
LABFN.cn=[labConcentratie,'Los stof op en verander het volume. Kijk wat er met de concentratie gebeurt.'];
