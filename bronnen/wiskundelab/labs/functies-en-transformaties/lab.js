/* Functies en transformaties: domein en bereik, verschuiven en rekken, absolute waarde, asymptoten, samengestelde en inverse functies, polynomen delen. */
const G=OefenGrafiek,grafiek=G.grafiek;
const VAK10={x0:-10,x1:10,y0:-10,y1:10},f1=n=>+n.toFixed(1);
const tekst=(x,y,t,m=20,a='middle',k='var(--ink)')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-size="${m}" font-weight="700" fill="${k}">${esc(t)}</text>`;
const plus=(n,s='')=>n===0?'':`${n<0?' − ':' + '}${s&&Math.abs(n)===1?'':nl(Math.abs(n))}${s}`;      // ' + 3x'
const co=(a,s)=>a===1?s:a===-1?'−'+s:nl(a)+s;                                                            // 1x → x
const min=(x,p)=>p===0?x:`${x}${plus(-p)}`;                                                               // x − p
const veelterm=c=>{let o='';c.forEach((k,i)=>{const n=c.length-1-i,s=n===0?'':n===1?'x':'x'+['','','²','³'][n];if(k===0)return;o+=o?plus(k,s):(s?co(k,s):nl(k));});return o||'0';};
const waarde=(c,x)=>c.reduce((s,k)=>s*x+k,0);
/* De basisfuncties. s(binnen, a) schrijft a · f(binnen); punt = het bijzondere punt in (0, 0). */
const haakjes=b=>b==='x'?'x':`(${b})`;
const BASIS={
  kwadraat:{n:'x²',f:x=>x*x,s:(b,a)=>co(a,haakjes(b)+'²'),punt:'top',bij:[1,1]},
  derde:{n:'x³',f:x=>x**3,s:(b,a)=>co(a,haakjes(b)+'³'),punt:'symmetriepunt',bij:[1,1]},
  wortel:{n:'√x',f:x=>x<0?NaN:Math.sqrt(x),s:(b,a)=>co(a,'√'+haakjes(b)),punt:'randpunt',bij:[4,2]},
  gebroken:{n:'1/x',f:x=>1/x,s:(b,a)=>`${nl(a)}/${haakjes(b)}`,punt:'snijpunt van de asymptoten',bij:[1,1]},
  absoluut:{n:'|x|',f:x=>Math.abs(x),s:(b,a)=>co(a,`|${b}|`),punt:'knikpunt',bij:[2,2]},
  macht:{n:'2^x',f:x=>2**x,s:(b,a)=>(a===1?'':a===-1?'−':nl(a)+' · ')+'2^'+haakjes(b),punt:'',bij:[1,2]}};
const binnen=(b,c)=>b===1?min('x',c):c===0?co(b,'x'):`${b===-1?'−':nl(b)}(${min('x',c)})`;
// g(x) = a · f(b(x − c)) + d als tekst en als functie
const regel=(k,{a=1,b=1,c=0,d=0},naam='g(x)')=>`${naam?naam+' = ':''}${BASIS[k].s(binnen(b,c),a)}${plus(d)}`;
const functie=(k,{a=1,b=1,c=0,d=0})=>x=>a*BASIS[k].f(b*(x-c))+d;
// Teken in stukken, zodat een grafiek nooit over een verticale asymptoot heen loopt.
const stukken=(f,gaten,cls,v=VAK10)=>{const g=[v.x0,...gaten.filter(x=>x>v.x0&&x<v.x1).sort((p,q)=>p-q),v.x1],o=[];for(let i=1;i<g.length;i++)if(g[i]-g[i-1]>.03)o.push({f,cls,van:g[i-1]+.015,tot:g[i]-.015});return o;};
const kromme=(k,t,cls)=>k==='gebroken'?stukken(functie(k,t),[t.c||0],cls):[{f:functie(k,t),cls}];
const uniek=o=>o.filter((x,i)=>o.findIndex(y=>y.t===x.t)===i);

/* ---------- 1. Domein en bereik ---------- */
function vDomein(){
  if(Math.random()<.55){
    const b=kies([1,1,2,-1,-2]),r=kies([-4,-3,-2,-1,1,2,3,4]),a=kies([1,1,2,-1,-2]),d=kies([-5,-3,-2,1,2,4,5]),onder=b>0?`${co(b,'x')}${plus(-b*r)}`:`${nl(-b*r)} − ${co(-b,'x')}`;
    const onder2=-b*r>0||b>0?onder:`${co(b,'x')}${plus(-b*r)}`,fx=`f(x) = ${co(a,`√(${onder2})`)}${plus(d)}`,f=x=>b*(x-r)<0?NaN:a*Math.sqrt(b*(x-r))+d;
    const dom=b>0?'x ≥ ':'x ≤ ',dat=a>0?'y ≥ ':'y ≤ ',weg=dom==='x ≥ '?'x ≤ ':'x ≥ ',weg2=a>0?'y ≤ ':'y ≥ ';
    return {tag:'domein en bereik',ask:`Gegeven is ${fx}.`,big:'Bepaal het domein en het bereik.',cap:['Domein en bereik','Domein: welke x mag je invullen? Bereik: welke y komen eruit?'],
      scene:fa=>fa>=3?grafiek({v:VAK10,titel:fx,f:[{f,...(b>0?{van:r}:{tot:r})}],punten:[{x:r,y:d,t:`randpunt ${pt(r,d)}`,cls:'top'}],alt:`Grafiek van ${fx}`}):leegBeeld(VAK10,fx),
      steps:[{t:'Waar begint de grafiek?',tussen:true,type:'getal',hint:`Onder een wortelteken mag geen negatief getal staan. Los op: ${onder2} = 0.`,velden:[{l:'x',a:r}],diag:[[-r,'Let op het teken. Vul je antwoord in onder de wortel: komt er 0 uit?']],tip:`Los op: ${onder2} = 0.`,uit:`${onder2} = 0 geeft x = ${nl(r)}`},
        {t:'Domein',type:'keuze',hint:`Vul een x in die groter is dan ${nl(r)}. Staat er dan een positief getal onder de wortel?`,opts:hussel([{t:dom+nl(r),ok:true},{t:weg+nl(r),f:`Vul x = ${nl(b>0?r-1:r+1)} in: onder de wortel komt ${nl(-Math.abs(b))}. Dat mag niet.`},{t:`x ≥ 0`,f:'Niet x zelf, maar alles onder de wortel moet 0 of meer zijn.'}]),uit:`Domein: ${dom}${nl(r)}`},
        {t:'Bereik',type:'keuze',hint:`Een wortel is altijd 0 of meer. Wat gebeurt er als je daar ${a===1?'':`${a===-1?'een min voor zet':`${nl(a)} keer van neemt`} en `}${nl(Math.abs(d))} ${d>0?'bij optelt':'van aftrekt'}?`,opts:hussel(uniek([{t:dat+nl(d),ok:true},{t:weg2+nl(d),f:a>0?'De wortel telt iets op bij de beginwaarde. De grafiek gaat dus omhoog.':'Er staat een min voor de wortel. De grafiek gaat dus omlaag.'},{t:'y ≥ 0',f:`Dat geldt voor de wortel alleen. Er komt nog ${nl(Math.abs(d))} ${d>0?'bij':'af'}.`}])),uit:`Bereik: ${dat}${nl(d)}`}],
      res:`${fx}: ${dom}${nl(r)}, ${dat}${nl(d)}`};
  }
  let a,p,q,l,r;do{a=kies([1,-1,.5,-.5]);p=rnd(-3,3);q=rnd(-5,5);l=kies(a%1?[2,4]:[1,2]);r=kies(a%1?[4,2]:[3,2]);if(Math.random()<.5)[l,r]=[r,l];}while(l===r||Math.abs(q+a*Math.max(l,r)**2)>9);
  const f=x=>a*(x-p)**2+q,A=[p-l,f(p-l)],B=[p+r,f(p+r)],ys=[A[1],B[1],q],lo=Math.min(...ys),hi=Math.max(...ys),r0=Math.min(A[1],B[1]),r9=Math.max(A[1],B[1]);
  return {tag:'domein en bereik aflezen',ask:'Je ziet de hele grafiek van f. Hij loopt van de ene stip tot de andere.',big:'Lees het domein en het bereik af.',cap:['Domein en bereik aflezen','Domein: van links naar rechts. Bereik: van onder naar boven.'],
    scene:fa=>grafiek({v:VAK10,f:[{f,van:A[0],tot:B[0]}],punten:[{x:A[0],y:A[1],cls:'top'},{x:B[0],y:B[1],cls:'top'}],xinterval:fa>=1?[{van:A[0],tot:B[0]}]:[],hlijn:fa>=2?[{y:lo,t:`y = ${nl(lo)}`},{y:hi,t:`y = ${nl(hi)}`}]:[],alt:'Stuk van een parabool met twee eindpunten'}),
    steps:[{t:'Domein',type:'getal',hint:'Kijk op de x-as: bij welke x begint de grafiek links en waar houdt hij rechts op?',velden:[{l:'van x =',a:A[0]},{l:'tot en met x =',a:B[0]}],diagFn:w=>w[0]===lo&&w[1]===hi?'Dat is het bereik. Het domein lees je af op de x-as.':w[0]===B[0]&&w[1]===A[0]?'Begin links, bij de kleinste x.':'',tip:'Lees de x van de twee eindpunten af.',uit:`Domein: ${nl(A[0])} ≤ x ≤ ${nl(B[0])}`},
      {t:'Bereik',type:'getal',hint:'Kijk op de y-as: wat is het laagste punt van de hele grafiek? En het hoogste?',velden:[{l:'van y =',a:lo},{l:'tot en met y =',a:hi}],diagFn:w=>w[0]===r0&&w[1]===r9?`Je keek alleen naar de eindpunten. De top ligt ${a>0?'lager':'hoger'}.`:'',tip:'Kijk naar de eindpunten én naar de top.',uit:`Bereik: ${nl(lo)} ≤ y ≤ ${nl(hi)}`}],
    res:`domein ${nl(A[0])} tot ${nl(B[0])}, bereik ${nl(lo)} tot ${nl(hi)}`};
}

/* ---------- 2. Verschuiven ---------- */
const richting=(c,d)=>[c?`${Math.abs(c)} naar ${c>0?'rechts':'links'}`:'',d?`${Math.abs(d)} omh${d>0?'oog':'laag'}`.replace('omhlaag','omlaag'):''].filter(Boolean).join(' en ');
function vVerschuif(){
  const k=kies(['kwadraat','wortel','absoluut','derde','gebroken']),B=BASIS[k],c=kies([-5,-4,-3,-2,2,3,4,5]),d=kies([-5,-4,-3,-2,2,3,4,5]),t={c,d},gx=regel(k,t),fx=`f(x) = ${B.n}`;
  const spook=kromme(k,{},'g-spook'),as=(x,y)=>k==='gebroken'?{vlijn:[{x}],hlijn:[{y}]}:{};
  if(Math.random()<.5)return {tag:'grafiek verschuiven',ask:`De stippellijn is de grafiek van ${fx}.`,big:`Verschuif hem tot ${gx}.`,cap:[gx,'De grafiek schuift mee met het punt.'],
    scene:fa=>grafiek({v:VAK10,titel:gx,f:fa>=1?[...spook,...kromme(k,t)]:spook,...(fa>=1?as(c,d):{}),punten:fa>=1?[{x:c,y:d,t:pt(c,d),cls:'top'}]:[],alt:`Grafiek van ${gx}`}),
    steps:[{t:`Sleep het ${B.punt} naar de goede plek`,type:'teken',hint:'Sleep het blauwe punt. Met het toetsenbord: Tab naar het punt en dan de pijltjes. Wanneer is het deel tussen haakjes, onder de wortel of onder de breukstreep 0?',
        tk:{start:[0,0],doel:[c,d]},beeld:([x,y])=>grafiek({v:VAK10,f:[...spook,...kromme(k,{c:x,d:y})],...as(x,y),handles:[{k:'p',x,y,naam:B.punt[0].toUpperCase()+B.punt.slice(1)}],alt:'Sleep de grafiek'}),
        fout:([x,y])=>x===-c&&y===d?`Let op het teken: ${min('x',c)} is 0 bij x = ${nl(c)}. Dus ${Math.abs(c)} naar ${c>0?'rechts':'links'}.`:x===c&&y===-d?`${d>0?'Plus':'Min'} ${Math.abs(d)} buiten de functie: elke hoogte wordt ${Math.abs(d)} ${d>0?'groter':'kleiner'}.`:'Kijk apart naar opzij (bij x) en naar omhoog of omlaag (erachter).',
        uit:`De grafiek schuift ${richting(c,d)}.`},
      {t:'Waar komt een ander punt terecht?',type:'getal',hint:`Elk punt schuift evenveel: ${richting(c,d)}.`,velden:[{l:`${pt(...B.bij)} wordt x =`,a:B.bij[0]+c},{l:'y =',a:B.bij[1]+d}],diagFn:w=>w[0]===B.bij[0]-c?'De x gaat de verkeerde kant op.':'',tip:`Tel ${nl(c)} op bij x en ${nl(d)} bij y.`,uit:`${pt(...B.bij)} wordt ${pt(B.bij[0]+c,B.bij[1]+d)}`}],
    res:`${gx}: ${richting(c,d)}`};
  const opties=[{t:gx,ok:true},{t:regel(k,{c:-c,d}),f:`Vul x = ${nl(c)} in. Bij een verschuiving naar ${c>0?'rechts hoort x min':'links hoort x plus'} iets.`},{t:regel(k,{c,d:-d}),f:`De grafiek ligt ${d>0?'hoger':'lager'}. Dan komt er iets ${d>0?'bij':'af'}.`},{t:regel(k,{c:d,d:c}),f:'Je hebt opzij en omhoog verwisseld.'}];
  return {tag:'formule bij een grafiek',ask:`De stippellijn is ${fx}. De blauwe grafiek g is daaruit ontstaan door te verschuiven.`,big:'Welke formule hoort bij g?',cap:['Verschuiven',`Let op het ${B.punt}.`],
    scene:fa=>grafiek({v:VAK10,f:[...spook,...kromme(k,t)],...as(c,d),punten:k==='gebroken'?[]:[{x:0,y:0},{x:c,y:d,t:fa>=1?pt(c,d):'',cls:'top'}],alt:`${B.n} en een verschoven grafiek`}),
    steps:[{t:'De verschuiving',tussen:true,type:'getal',hint:`Vergelijk het ${B.punt} van beide grafieken. Naar rechts en omhoog zijn plus, naar links en omlaag zijn min.`,velden:[{l:'opzij',a:c},{l:'omhoog of omlaag',a:d}],diagFn:w=>w[0]===-c&&w[1]===d?'Naar links is min, naar rechts is plus.':w[0]===d&&w[1]===c?'Eerst opzij, dan omhoog of omlaag.':'',tip:'Tel de hokjes vanaf (0, 0).',uit:`De grafiek schuift ${richting(c,d)}.`},
      {t:'De formule',type:'keuze',hint:'Naar rechts schuiven: vervang x door x min iets. Omhoog: tel iets op bij het geheel.',opts:hussel(uniek(opties)),uit:gx}],
    res:gx};
}

/* ---------- 3. Rekken en spiegelen ---------- */
const zig=P=>x=>{for(let i=1;i<P.length;i++)if(x>=P[i-1][0]-1e-9&&x<=P[i][0]+1e-9)return P[i-1][1]+(P[i][1]-P[i-1][1])*(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return NaN;};
const lijnstukken=(P,cls)=>P.slice(1).map((p,i)=>({x1:P[i][0],y1:P[i][1],x2:p[0],y2:p[1],cls}));
function vRekken(){
  const P=[[-4,kies([0,2])],[-2,kies([-2,4])],[2,kies([-2,2,4])],[4,kies([0,-2])]],i=kies([1,2]),A=P[i];
  const s=kies([
    {g:'2f(x)',m:([x,y])=>[x,2*y],w:'Elke hoogte wordt 2 keer zo groot. De x blijft gelijk.',o:'vermenigvuldigen ten opzichte van de x-as met 2'},
    {g:'½f(x)',m:([x,y])=>[x,y/2],w:'Elke hoogte wordt half zo groot. De x blijft gelijk.',o:'vermenigvuldigen ten opzichte van de x-as met ½'},
    {g:'f(2x)',m:([x,y])=>[x/2,y],w:'Je bent er twee keer zo snel: elke x wordt half zo groot.',o:'vermenigvuldigen ten opzichte van de y-as met ½'},
    {g:'f(½x)',m:([x,y])=>[2*x,y],w:'Je bent er twee keer zo langzaam: elke x wordt 2 keer zo groot.',o:'vermenigvuldigen ten opzichte van de y-as met 2'},
    {g:'−f(x)',m:([x,y])=>[x,-y],w:'Elke hoogte krijgt een ander teken. De x blijft gelijk.',o:'spiegelen in de x-as'},
    {g:'f(−x)',m:([x,y])=>[-x,y],w:'Elke x krijgt een ander teken. De hoogte blijft gelijk.',o:'spiegelen in de y-as'}]);
  const Q=P.map(s.m),B=s.m(A),hor=/f\((2|½|−)/.test(s.g),anders={'f(2x)':([x,y])=>[2*x,y],'f(½x)':([x,y])=>[x/2,y],'2f(x)':([x,y])=>[2*x,y],'½f(x)':([x,y])=>[x/2,y],'−f(x)':([x,y])=>[-x,y],'f(−x)':([x,y])=>[x,-y]}[s.g](A);
  const alle=['vermenigvuldigen ten opzichte van de x-as met 2','vermenigvuldigen ten opzichte van de x-as met ½','vermenigvuldigen ten opzichte van de y-as met ½','vermenigvuldigen ten opzichte van de y-as met 2','spiegelen in de x-as','spiegelen in de y-as'];
  const spiegel=s.o.startsWith('sp'),fouten=spiegel?[...alle.slice(4).filter(x=>x!==s.o),kies(['draaien om (0, 0)','verschuiven naar links'])]:alle.slice(0,4).filter(x=>x!==s.o).sort((p,q)=>(p.includes(hor?'y-as':'x-as')?0:1)-(q.includes(hor?'y-as':'x-as')?0:1)).slice(0,2);
  return {tag:'rekken en spiegelen',ask:`De grafiek van f gaat door A${pt(...A)}.`,big:`Waar ligt het bijbehorende punt op g(x) = ${s.g}?`,cap:['Rekken en spiegelen','Iets buiten f verandert de hoogte. Iets bij x verandert de plek opzij.'],
    scene:fa=>grafiek({v:VAK10,segment:[...lijnstukken(P,fa>=1?'g-seg2':'g-seg'),...(fa>=1?lijnstukken(Q,'g-seg'):[])],punten:[{x:A[0],y:A[1],t:'A'},...(fa>=1?[{x:B[0],y:B[1],t:'B',cls:'top',plaats:'onder'}]:[])],alt:fa>=1?`Grafiek van f en van ${s.g}`:'Grafiek van f met punt A'}),
    steps:[{t:'Het nieuwe punt B',type:'getal',hint:hor?`Voor welke x komt er ${nl(A[0])} tussen de haakjes te staan? Daar haalt g dezelfde hoogte.`:'Er verandert niets bij x. Reken alleen de hoogte om.',velden:[{l:'x',a:B[0]},{l:'y',a:B[1]}],diagFn:w=>w[0]===anders[0]&&w[1]===anders[1]?(s.g==='f(2x)'||s.g==='f(½x)'?`Controleer: vul x = ${nl(anders[0])} in bij ${s.g}. Staat er dan ${nl(A[0])} tussen de haakjes?`:hor?'Het getal staat bij x, tussen de haakjes. De x verandert, niet de y.':'Het getal staat buiten f. De y verandert, niet de x.'):'',tip:s.w,uit:`${s.w} B is ${pt(...B)}.`},
      {t:'Wat gebeurt er met de hele grafiek?',type:'keuze',hint:'Kijk welke coördinaat verandert en met welke factor.',opts:hussel([{t:s.o,ok:true},...fouten.map(x=>({t:x,f:`Kijk naar A${pt(...A)} en B${pt(...B)}. Welke coördinaat is veranderd, en hoe?`}))]),uit:s.o}],
    res:`g(x) = ${s.g}: ${pt(...A)} wordt ${pt(...B)}`};
}

/* ---------- 4. Transformaties na elkaar ---------- */
const STAPPEN={
  rechts:{maak:()=>{const p=kies([-4,-3,-2,2,3,4]);return {t:`verschuif ${Math.abs(p)} naar ${p>0?'rechts':'links'}`,doe:r=>({...r,c:r.c+p}),fout:[[r=>({...r,c:r.c-p}),`Naar ${p>0?'rechts':'links'} schuiven: vervang x door x ${p>0?'−':'+'} ${Math.abs(p)}.`],[r=>({...r,d:r.d+p}),'Opzij schuiven verandert iets bij x, niet erachter.']]};}},
  omhoog:{maak:()=>{const q=kies([-4,-3,-1,1,3,4]);return {t:`verschuif ${Math.abs(q)} ${q>0?'omhoog':'omlaag'}`,doe:r=>({...r,d:r.d+q}),fout:[[r=>({...r,d:r.d-q}),`${q>0?'Omhoog: er komt iets bij':'Omlaag: er gaat iets af'}.`],[r=>({...r,c:r.c-q}),'Omhoog of omlaag verandert iets achter de functie, niet bij x.']]};}},
  hoog:{maak:()=>{const k=kies([2,3,-1,.5]);return {t:k===-1?'spiegel in de x-as':`vermenigvuldig ten opzichte van de x-as met ${nl(k)}`,doe:r=>({...r,a:r.a*k,d:r.d*k}),fout:[[r=>({...r,a:r.a*k}),`Ook het losse getal hoort bij de hoogte. Vermenigvuldig dus alles met ${nl(k)}.`],[r=>({...r,a:r.a/k,d:r.d/k}),`De hoogte wordt ${nl(k)} keer zo groot, niet gedeeld.`],[r=>({...r,d:r.d+k}),'Vermenigvuldigen is iets anders dan optellen.']]};}},
  breed:{maak:()=>{const k=kies([2,.5]);return {t:`vermenigvuldig ten opzichte van de y-as met ${nl(k)}`,doe:r=>({...r,b:r.b/k,c:r.c*k}),fout:[[r=>({...r,b:r.b*k,c:r.c/k}),`Vervang x door ${nl(1/k)}x. Vermenigvuldigen met ${nl(k)} wordt delen bij x.`],[r=>({...r,a:r.a*k,d:r.d*k}),'Ten opzichte van de y-as verandert de x, niet de hoogte.'],[r=>({...r,b:r.b/k}),`Vervang élke x door ${nl(1/k)}x. Ook de verschuiving verandert.`]]};}}};
function vNaElkaar(){
  let k,s,R,O;
  for(let n=0;n<200;n++){
    k=kies(['kwadraat','wortel','gebroken']);const soort=kies([['rechts','omhoog'],['omhoog','hoog'],['hoog','omhoog'],['rechts','hoog'],['omhoog','hoog'],['rechts','breed'],['breed','omhoog']]);
    s=soort.map(x=>STAPPEN[x].maak());R=[{a:1,b:1,c:0,d:0}];s.forEach(x=>R.push(x.doe(R.at(-1))));
    // Een foute keuze mag niet stiekem dezelfde functie zijn: 1/(0,5x) is gelijk aan 2/x.
    const anders=(r,t)=>[.7,1.3,2.9,5.1,6.7,7.3].some(x=>{const p=functie(k,r)(x),q=functie(k,t)(x);return Number.isFinite(p)!==Number.isFinite(q)||Math.abs(p-q)>1e-6;});
    O=s.map((x,i)=>uniek([{t:regel(k,R[i+1]),ok:true},...x.fout.map(([g,f])=>[g(R[i]),f]).filter(([r])=>anders(r,R[i+1])).map(([r,f])=>({t:regel(k,r),f}))]).slice(0,3));
    if(O.every(o=>o.length===3)&&R[2].d%1===0&&R[2].c%1===0&&Math.abs(R[2].d)<9&&Math.abs(R[2].c)<9)break;}
  const fx=`f(x) = ${BASIS[k].n}`;
  return {tag:'na elkaar',ask:`Begin met ${fx}. Voer twee stappen uit, in deze volgorde.`,big:`Eerst: ${s[0].t}. Daarna: ${s[1].t}.`,cap:['Transformaties na elkaar','De volgorde doet ertoe. Werk stap voor stap.'],
    scene:fa=>grafiek({v:VAK10,titel:fa?regel(k,R[fa]):fx,f:[...(fa?kromme(k,R[fa-1],'g-spook'):[]),...kromme(k,R[fa])],alt:`Grafiek na ${fa} ${fa===1?'stap':'stappen'}`}),
    steps:s.map((x,i)=>({t:`Na: ${x.t}`,type:'keuze',tussen:i===0,hint:i===0?'Verandert de plek opzij? Dan gebeurt er iets bij x. Verandert de hoogte? Dan gebeurt er iets met het geheel.':`Ga verder met ${regel(k,R[1],'')}. Pas de stap toe op de hele formule.`,opts:hussel(O[i]),uit:regel(k,R[i+1])})),
    res:regel(k,R[2])};
}

/* ---------- 5. Asymptoten ---------- */
const asymBeeld=(f,p,q,titel,fa,extra=[])=>grafiek({v:VAK10,titel,f:fa>=2?stukken(f,[p]):[],vlijn:fa>=1?[{x:p,t:`x = ${nl(p)}`}]:[],hlijn:fa>=2?[{y:q,t:`y = ${nl(q)}`}]:[],punten:extra,leeg:fa>=2?'':'De grafiek verschijnt later.',alt:`Asymptoten van ${titel}`});
function vAsymptoten(){
  const soort=NIV==='vwo'?kies(['som','breuk','breuk','gat']):kies(['som','sleep','breuk','breuk']);
  if(soort==='gat'){const p=kies([-3,-2,2,3]);let r;do r=rnd(-4,4);while(r===p||r===0);const fx=`f(x) = (${veelterm([1,-p-r,p*r])})/(${min('x',p)})`;
    return {tag:'perforatie',ask:`Gegeven is ${fx}.`,big:'Deze grafiek heeft geen asymptoot, maar een gat. Waar?',cap:['Perforatie','Zijn teller en noemer allebei 0 bij dezelfde x? Dan kan er een gat zitten: een perforatie.'],
      scene:fa=>fa>=2?grafiek({v:VAK10,titel:fx,f:[{f:x=>x-r}],punten:[{x:p,y:p-r,t:`gat ${pt(p,p-r)}`,open:true}],alt:'Lijn met een perforatie'}):leegBeeld(VAK10,fx),
      steps:[{t:'Vereenvoudig',type:'keuze',hint:`Ontbind de teller: ${veelterm([1,-p-r,p*r])}. Eén factor is ${min('x',p)}.`,opts:hussel(uniek([{t:`${min('x',r)}, maar x mag niet ${nl(p)} zijn`,ok:true},{t:`${min('x',r)}, voor elke x`,f:`Bij x = ${nl(p)} deel je door 0. Dat verdwijnt niet door te vereenvoudigen.`},{t:`${min('x',-r)}, maar x mag niet ${nl(p)} zijn`,f:'Werk de haakjes uit: krijg je de teller terug?'}])),uit:`(${min('x',p)})(${min('x',r)}) / (${min('x',p)}) = ${min('x',r)}, met x ≠ ${nl(p)}`},
        {t:'Coördinaten van het gat',type:'getal',hint:`Vul x = ${nl(p)} in bij de vereenvoudigde vorm.`,velden:[{l:'x',a:p},{l:'y',a:p-r}],tip:`Reken uit: ${nl(p)}${plus(-r)}.`,uit:`Het gat zit in ${pt(p,p-r)}.`}],res:`perforatie ${pt(p,p-r)}`};}
  const p=kies([-5,-4,-3,-2,2,3,4,5]),q=kies([-4,-3,-2,2,3,4]);
  if(soort==='som'||soort==='sleep'){const a=kies([1,2,3,4,6,-2,-3,-4]),fx=`f(x) = ${nl(a)}/(${min('x',p)})${plus(q)}`,f=x=>a/(x-p)+q;
    if(soort==='sleep')return {tag:'asymptoten',ask:`Gegeven is ${fx}.`,big:'Zet de asymptoten op de goede plek.',cap:[fx,'Sleep het punt waar de twee asymptoten elkaar snijden. De grafiek schuift mee.'],
      scene:fa=>asymBeeld(f,p,q,fx,fa?2:0),
      steps:[{t:'Sleep het snijpunt van de asymptoten',type:'teken',hint:`Bij welke x is ${min('x',p)} gelijk aan 0? En welke waarde blijft over als x heel groot is?`,tk:{start:[0,0],doel:[p,q]},
        beeld:([x,y])=>grafiek({v:VAK10,f:stukken(t=>a/(t-x)+y,[x]),vlijn:[{x}],hlijn:[{y}],handles:[{k:'s',x,y,naam:'Snijpunt van de asymptoten'}],alt:'Sleep de asymptoten'}),
        fout:([x,y])=>x===-p?`De noemer ${min('x',p)} is 0 bij x = ${nl(p)}. Let op het teken.`:x===p?'De verticale asymptoot is goed. Kijk nu naar het getal achter de breuk.':'De verticale asymptoot ligt waar de noemer 0 is.',uit:`Verticaal x = ${nl(p)}, horizontaal y = ${nl(q)}`}],res:`x = ${nl(p)} en y = ${nl(q)}`};
    return {tag:'asymptoten',ask:`Gegeven is ${fx}.`,big:'Geef de verticale en de horizontale asymptoot.',cap:[fx,'Een asymptoot is een lijn waar de grafiek steeds dichter bij komt.'],scene:fa=>asymBeeld(f,p,q,fx,fa),
      steps:[{t:'Verticale asymptoot',type:'getal',hint:'Delen door 0 kan niet. Bij welke x is de noemer 0?',velden:[{l:'x =',a:p}],diag:[[-p,`Vul in: ${nl(-p)}${plus(-p)} is niet 0. Let op het teken.`],[q,'Dat is de horizontale asymptoot.']],tip:`Los op: ${min('x',p)} = 0.`,uit:`x = ${nl(p)}`},
        {t:'Horizontale asymptoot',type:'getal',hint:`Vul een heel grote x in. De breuk wordt bijna 0. Wat blijft over?`,velden:[{l:'y =',a:q}],diag:[[0,'De breuk gaat naar 0, maar er staat nog een getal achter.'],[a,'De teller is niet de asymptoot. De hele breuk gaat naar 0.']],tip:'Het losse getal achter de breuk.',uit:`y = ${nl(q)}`}],res:`x = ${nl(p)} en y = ${nl(q)}`};}
  let c,a,n;do{c=kies([1,1,2]);n=kies([-6,-4,-3,-2,-1,1,2,3,4,6]);a=q*c;}while(n===p);const b=-a*n,e=-c*p,fx=`f(x) = (${co(a,'x')}${plus(b)})/(${co(c,'x')}${plus(e)})`,f=x=>(a*x+b)/(c*x+e);
  return {tag:'gebroken functie',ask:`Gegeven is ${fx}.`,big:'Geef de asymptoten en het snijpunt met de x-as.',cap:[fx,'Noemer 0: verticale asymptoot. Teller 0: snijpunt met de x-as.'],scene:fa=>asymBeeld(f,p,q,fx,fa,fa>=3?[{x:n,y:0,t:pt(n,0),cls:'top'}]:[]),
    steps:[{t:'Verticale asymptoot',type:'getal',hint:`Bij welke x is de noemer ${co(c,'x')}${plus(e)} gelijk aan 0?`,velden:[{l:'x =',a:p}],diag:[[n,'Daar is de teller 0. Kijk naar de noemer.'],[-p,'Let op het teken. Vul je antwoord in bij de noemer.']],tip:`Los op: ${co(c,'x')}${plus(e)} = 0.`,uit:`x = ${nl(p)}`},
      {t:'Horizontale asymptoot',type:'getal',hint:'Vul in gedachten x = 1 000 000 in. De losse getallen tellen dan bijna niet mee.',velden:[{l:'y =',a:q}],diag:[[0,'Teller en noemer worden allebei groot. Deel de getallen voor x op elkaar.'],[b/e,'Je deelde de losse getallen. Kijk juist naar de getallen voor x.'],[a,'Deel nog door het getal voor x in de noemer.']],tip:`${nl(a)}x gedeeld door ${co(c,'x')}`,uit:`y = ${nl(a)} : ${nl(c)} = ${nl(q)}`},
      {t:'Snijpunt met de x-as',type:'getal',hint:'Een breuk is 0 als de teller 0 is.',velden:[{l:'x =',a:n}],diag:[[p,'Daar is de noemer 0: daar bestaat de functie niet.'],[-n,'Let op het teken. Vul je antwoord in bij de teller.']],tip:`Los op: ${co(a,'x')}${plus(b)} = 0.`,uit:`${co(a,'x')}${plus(b)} = 0 geeft x = ${nl(n)}`}],
    res:`x = ${nl(p)}, y = ${nl(q)}, snijpunt ${pt(n,0)}`};
}

/* ---------- 6. Samengestelde functie ---------- */
// Twee machines achter elkaar: x → eerste → tweede.
function machines(namen,regels,w,alt){
  const vak=(x,n,r)=>`<rect x="${x}" y="175" width="150" height="130" rx="16" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="3"/>`+tekst(x+75,225,n,32,'middle','var(--vak)')+tekst(x+75,272,r,r.length>9?18:22);
  const pijl=(x1,x2)=>`<path d="M${x1} 240 H${x2-9}" stroke="var(--ink)" stroke-width="3"/><path d="M${x2} 240 l-13 -7 v14z" fill="var(--ink)"/>`;
  const bol=(x,t)=>`<circle cx="${x}" cy="380" r="34" fill="#fff" stroke="var(--ink)" stroke-width="2.5"/>`+tekst(x,387,t,String(t).length>3?16:20)+`<path d="M${x} 345 V262" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  return {svg:pijl(10,74)+vak(75,namen[0],regels[0])+pijl(226,324)+vak(325,namen[1],regels[1])+pijl(476,550)+bol(38,w[0])+bol(275,w[1])+bol(520,w[2])+tekst(280,110,'eerst '+namen[0]+', dan '+namen[1],24),vb:'0 0 560 520',alt};
}
function vSamen(){
  const a=kies([2,3,-1,-2]),b=kies([-5,-3,-1,1,2,4,5]),c=kies([-4,-2,-1,1,3,5]),lin={n:'',r:`${co(a,'x')}${plus(b)}`,f:x=>a*x+b,in:u=>`${co(a,`(${u})`)}${plus(b)}`},kw={n:'',r:`x²${plus(c)}`,f:x=>x*x+c,in:u=>`(${u})²${plus(c)}`};
  const wortel={n:'',r:'√x',f:x=>Math.sqrt(x),in:u=>`√(${u})`};
  let eerst,dan,k;
  if(Math.random()<.3){dan=wortel;eerst={r:`x²${plus(c)}`,f:x=>x*x+c,in:u=>u==='√x'?`x${plus(c)}`:kw.in(u)};k=null;for(const [cc,kk] of hussel([[5,2],[7,3],[-9,5],[9,4],[-16,5],[16,3],[3,1]])){eerst={r:`x²${plus(cc)}`,f:x=>x*x+cc,in:()=>`x${plus(cc)}`};k=kk;break;}}
  else{[eerst,dan]=hussel([lin,kw]);k=kies([-3,-2,-1,1,2,3]);}
  const [ne,nd]=kies([['g','f'],['f','g']]),u=eerst.f(k),y=dan.f(u),y2=eerst.f(dan.f(k)),naam=`${nd}(${ne}(x))`,goed=dan.in(eerst.r),om=eerst.in(dan.r),keer=dan===wortel?`√x · (${eerst.r})`:`(${dan.r})(${eerst.r})`;
  const w=fa=>[nl(k),fa>=1?nl(u):'?',fa>=2?nl(y):'?'],R=[[ne,eerst.r],[nd,dan.r]].sort((p,q)=>p[0]<q[0]?-1:1).map(([n,r])=>`${n}(x) = ${r}`).join(' en ');
  return {tag:'samengestelde functie',ask:`Gegeven: ${R}.`,big:`Bereken ${nd}(${ne}(${nl(k)})) en geef de formule van ${naam}.`,cap:['Samengestelde functie','Werk van binnen naar buiten. De uitkomst van de eerste functie gaat de tweede in.'],
    scene:fa=>machines([ne,nd],[eerst.r,dan.r],w(fa),`Machine ${ne} en daarna machine ${nd}`),
    steps:[{t:`Eerst de binnenste: ${ne}(${nl(k)})`,tussen:true,type:'getal',hint:`Vul ${nl(k)} in bij ${ne}(x) = ${eerst.r}.`,velden:[{l:`${ne}(${nl(k)})`,a:u}],diag:[[dan.f(k),`Dat is ${nd}(${nl(k)}). Begin met de functie die binnen de haakjes staat.`]],tip:`Neem ${eerst.r} met x = ${nl(k)}.`,uit:`${ne}(${nl(k)}) = ${nl(u)}`},
      {t:`Dan de buitenste: ${nd}(${ne}(${nl(k)}))`,type:'getal',hint:`Vul de uitkomst in bij ${nd}(x) = ${dan.r}.`,velden:[{l:'uitkomst',a:y}],diag:[...(Number.isFinite(y2)?[[y2,`Dat is ${ne}(${nd}(${nl(k)})). Doe eerst ${ne}, dan ${nd}.`]]:[]),[u*dan.f(k),'Je hebt vermenigvuldigd. Vul de ene uitkomst in de andere functie in.']],tip:`Bereken ${nd}(${nl(u)}).`,uit:`${nd}(${nl(u)}) = ${nl(y)}`},
      {t:`De formule van ${naam}`,type:'keuze',hint:`Neem ${dan.r}. Zet op de plek van x de hele formule ${eerst.r}.`,opts:hussel([{t:goed,ok:true},{t:om,f:`Dat is ${ne}(${nd}(x)). De volgorde is omgekeerd.`},{t:keer,f:'Dat is vermenigvuldigen. Hier vul je de ene functie in de andere in.'}]),uit:`${naam} = ${goed}`}],
    res:`${naam} = ${goed}`};
}

/* ---------- 7. Absolute waarde (vwo) ---------- */
function vAbsoluut(){
  const a=kies([1,1,2,3]),m=rnd(-4,4),r=kies([1,2,3,4,5]),b=-a*m,c=a*r,binnenste=`${co(a,'x')}${plus(b)}`,F=`|${binnenste}|`,f=x=>Math.abs(a*x+b),x1=m-r,x2=m+r,v={x0:-10,x1:10,y0:-3,y1:17};
  const ong=Math.random()<.45,t=kies(['<','>']),tek=ong?t:'=';
  const steps=[{t:'Waar zit de knik?',tussen:true,type:'getal',hint:`De knik zit waar ${binnenste} = 0.`,velden:[{l:'x',a:m}],diag:[[-m,'Let op het teken. Vul je antwoord in: komt er 0 uit?']],tip:`Los op: ${binnenste} = 0.`,uit:`${binnenste} = 0 geeft x = ${nl(m)}`},
    {t:`Los op: ${F} = ${c}`,type:'getal',hint:`Er zijn twee mogelijkheden: ${binnenste} = ${c} of ${binnenste} = −${c}.`,velden:[{l:'x =',a:x1},{l:'of x =',a:x2}],paar:true,tip:`Los allebei op: ${binnenste} = ${c} en ${binnenste} = −${c}.`,diagFn:w=>w[0]===w[1]?'Er zijn twee verschillende oplossingen.':w.includes(x2)&&w.includes(-x2)&&x1!==-x2?`Niet x wordt ${c} of −${c}, maar het deel tussen de strepen.`:'',uit:`x = ${nl(x1)} of x = ${nl(x2)}`}];
  if(ong)steps.push({t:`Nu ${F} ${t} ${c}`,type:'keuze',hint:`Waar ligt de grafiek ${t==='<'?'onder':'boven'} de lijn y = ${c}?`,opts:hussel([{t:t==='<'?`${nl(x1)} < x < ${nl(x2)}`:`x < ${nl(x1)} of x > ${nl(x2)}`,ok:true},{t:t==='<'?`x < ${nl(x1)} of x > ${nl(x2)}`:`${nl(x1)} < x < ${nl(x2)}`,f:`Daar ligt de grafiek juist ${t==='<'?'boven':'onder'} de lijn.`},{t:t==='<'?`x < ${nl(x2)}`:`x > ${nl(x2)}`,f:'Je mist één kant. De grafiek heeft twee benen.'}]),uit:t==='<'?`${nl(x1)} < x < ${nl(x2)}`:`x < ${nl(x1)} of x > ${nl(x2)}`});
  return {tag:'absolute waarde',ask:'De strepen |…| maken van elk getal de afstand tot 0. Die is nooit negatief.',big:`Los op: ${F} ${tek} ${c}`,cap:['Absolute waarde','|…| klapt alles onder de x-as omhoog. Zo ontstaat een knik.'],
    scene:fa=>fa===0?leegBeeld(v,`y = ${F}`):grafiek({v,titel:`y = ${F}`,f:[{f},{f:()=>c,cls:'g-f2'}],punten:[{x:m,y:0,t:fa>=2?'':'knik',cls:'top'},...(fa>=2?[{x:x1,y:c,t:nl(x1)},{x:x2,y:c,t:nl(x2)}]:[])],alt:`Grafiek van y = ${F} en de lijn y = ${c}`}),
    steps,res:`${F} ${tek} ${c}: ${ong?steps.at(-1).uit:steps[1].uit}`};
}

/* ---------- 8. Inverse functie (vwo) ---------- */
function vInverse(){
  const S=kies([
    ()=>{const a=kies([2,3,4,-2]),b=kies([-4,-3,-1,1,3,5]);return {r:`${co(a,'x')}${plus(b)}`,f:x=>a*x+b,k:[-1,0,1,2],inv:`(x${plus(-b)})/${a<0?`(${nl(a)})`:a}`,g:x=>(x-b)/a,fout:[[`x/${a<0?`(${nl(a)})`:a}${plus(-b)}`,`Maak de stappen in omgekeerde volgorde ongedaan: eerst ${b>0?'− '+b:'+ '+-b}, dan delen.`],[`1/(${co(a,'x')}${plus(b)})`,'Dat is 1 gedeeld door f(x). De inverse is iets anders: die maakt f ongedaan.']],gat:[]};},
    ()=>{const b=kies([-3,-2,2,3,4]);return {r:`x³${plus(b)}`,f:x=>x**3+b,k:[-1,1,-2,2],inv:`∛(x${plus(-b)})`,g:x=>Math.cbrt(x-b),fout:[[`∛x${plus(-b)}`,`De + of − ${Math.abs(b)} was de laatste stap. Maak die als eerste ongedaan.`],[`1/(x³${plus(b)})`,'Dat is 1 gedeeld door f(x). De inverse maakt f ongedaan.']],gat:[]};},
    ()=>{const p=kies([-3,-2,-1,1,2,3]),q=kies([-3,-2,2,3]),a=kies([1,2,4]);return {r:`${a}/(x${plus(-p)})${plus(q)}`,f:x=>a/(x-p)+q,k:[p+1,p-1,p+a,p-a],inv:`${a}/(x${plus(-q)})${plus(p)}`,g:x=>a/(x-q)+p,fout:[[`(x${plus(-p)})/${a}${plus(q)}`,'Je hebt de breuk omgedraaid. Verwissel x en y en maak dan y vrij.'],[p===q?`${a}/(x${plus(p)})${plus(-q)}`:`${a}/(x${plus(q)})${plus(-p)}`,'De getallen staan op de goede plek, maar de tekens kloppen niet.']],gat:[p],gatg:[q]};}
  ])();
  let k;do k=kies(S.k);while(0);const y=S.f(k),fx=`f(x) = ${S.r}`,opties=[{t:S.inv,ok:true},...S.fout.map(([t,f])=>({t,f}))];
  if(k===y||Math.abs(y)>9||Math.abs(k)>9)return vInverse();
  const lijn=[{f:x=>x,cls:'g-spook'}];
  return {tag:'inverse functie',ask:`Gegeven is ${fx}. Het punt A${pt(k,y)} ligt op de grafiek.`,big:'Teken het punt van de inverse en geef de formule.',cap:['Inverse functie','De inverse maakt f ongedaan: invoer en uitvoer wisselen van plek.'],
    scene:fa=>grafiek({v:VAK10,titel:fx,f:[...lijn,...stukken(S.f,S.gat,fa>=2?'g-f2':'g-f'),...(fa>=2?stukken(S.g,S.gatg||[]):[])],punten:[{x:k,y,t:'A'},...(fa>=1?[{x:y,y:k,t:pt(y,k),cls:'top'}]:[])],alt:`Grafiek van ${fx} en de lijn y = x`}),
    steps:[{t:'Zet het punt van de inverse neer',type:'teken',hint:'De inverse is het spiegelbeeld in de lijn y = x. Sleep het blauwe punt, of gebruik de pijltjes.',tk:{start:[0,0],doel:[y,k]},
        beeld:([a,b])=>grafiek({v:VAK10,titel:fx,f:[...lijn,...stukken(S.f,S.gat)],punten:[{x:k,y,t:'A'}],handles:[{k:'i',x:a,y:b,naam:'Punt van de inverse'}],alt:'Sleep het punt van de inverse'}),
        fout:([a,b])=>a===-k&&b===y?'Je hebt gespiegeld in de y-as. Spiegel in de schuine lijn y = x.':a===k&&b===-y?'Je hebt gespiegeld in de x-as. Spiegel in de schuine lijn y = x.':a===k&&b===y?'Dat is A zelf. Verwissel de twee coördinaten.':'Verwissel de coördinaten van A: de y wordt x en de x wordt y.',uit:`${pt(k,y)} wordt ${pt(y,k)}.`},
      {t:'De formule van de inverse',type:'keuze',hint:'Schrijf y = f(x). Verwissel x en y. Maak daarna y weer vrij.',opts:hussel(opties),uit:`f⁻¹(x) = ${S.inv}`}],
    res:`${fx}: inverse ${S.inv}`};
}

/* ---------- 9. Polynomen delen (vwo) ---------- */
// Tekent de staartdeling c : (x − p). klaar = hoeveel termen van het quotiënt al bekend zijn.
function staart(c,p,klaar,{rest=true}={}){
  const n=c.length,q=[];let s=0;c.forEach((k,i)=>{s=i?s*p+k:k;q.push(s);});
  const K=i=>205+i*82,m=n===4?19:23,mac=['','x','x²','x³'],deel=(k,g,i)=>{const st=mac[g];return (i===0||k<0?(k<0?'−':''):'+')+(i&&true?' ':'')+(k===0?'0'+st:(st&&Math.abs(k)===1?'':nl(Math.abs(k)))+st);};
  let o=tekst(150,100,`x${plus(-p)}`,m,'end')+`<path d="M160 72 V112 M160 72 H${K(n-1)+50}" stroke="var(--ink)" stroke-width="2.5" fill="none"/>`;
  c.forEach((k,i)=>o+=tekst(K(i),100,deel(k,n-1-i,i),m));
  for(let i=0;i<n-1;i++)o+=tekst(K(i+1),58,i<klaar?deel(q[i],n-2-i,i):'?',m,'middle','var(--vak)');
  let y=100;for(let i=0;i<Math.min(klaar,n-1);i++){const h=-q[i]*p;y+=38;o+=tekst(K(i),y,deel(q[i],n-1-i,0),m)+tekst(K(i+1),y,deel(h,n-2-i,1),m)+tekst(K(i)-46,y,'−',m,'middle','#8a5a00')+`<path d="M${K(i)-36} ${y+9} H${K(i+1)+40}" stroke="var(--ink)" stroke-width="2"/>`;y+=36;
    const laatste=i===n-2;if(!laatste||rest)o+=tekst(K(i+1),y,laatste?nl(q[i+1]):deel(q[i+1],n-2-i,0),m)+(laatste?tekst(K(i+1)-50,y,'rest',17,'end','var(--muted)'):tekst(K(i+2),y,deel(c[i+2],n-3-i,1),m));}
  return {svg:o,vb:'0 0 560 460',alt:`Staartdeling van ${veelterm(c)} door x${plus(-p)}`};
}
const horner=(c,p)=>{const q=[];c.forEach((k,i)=>q.push(i?q[i-1]*p+k:k));return q;};
function vDelen(){
  const p=kies([-3,-2,-1,1,2,3]),scheef=Math.random()<.45;
  const q=scheef?[kies([1,1,2]),nzr(-5,5)]:[1,nzr(-4,4),nzr(-5,5)],rest=scheef?nzr(-6,6):kies([0,0,...[-5,-3,2,4,6]]);
  const c=[...q,rest].map((k,i)=>k-(i?p*q[i-1]:0)),T=veelterm(c),d=`x${plus(-p)}`,Q=veelterm(q);
  const steps=[{t:'Eerste term',tussen:true,type:'keuze',hint:`Deel de voorste termen: ${co(c[0],scheef?'x²':'x³')} : x.`,opts:hussel(uniek([{t:co(q[0],scheef?'x':'x²'),ok:true},{t:co(q[0],scheef?'x²':'x³'),f:'Je deelt door x. De macht wordt één lager.'},{t:scheef?nl(q[0]):co(q[0],'x'),f:'De macht gaat maar één omlaag.'}])),uit:`${co(c[0],scheef?'x²':'x³')} : x = ${co(q[0],scheef?'x':'x²')}`},
    {t:'Het quotiënt',type:'getal',hint:`Vermenigvuldig de eerste term met ${d}, trek af en haal de volgende term erbij. Herhaal dit.`,velden:scheef?[{l:`${co(q[0],'x')} +`,a:q[1]}]:[{l:'x² + … x; het getal voor x',a:q[1]},{l:'het losse getal',a:q[2]}],diag:[[c[1]-p*q[0],'Let op bij het aftrekken: min een min wordt plus.']],diagFn:scheef?undefined:w=>w[0]===c[1]-p?'Let op bij het aftrekken: min een min wordt plus.':'',tip:`Controleer: (${d}) keer het quotiënt, plus de rest, moet ${T} zijn.`,uit:`quotiënt ${Q}`},
    {t:'De rest',type:'getal',hint:'Wat blijft er over als je de laatste keer aftrekt?',velden:[{l:'rest',a:rest}],diag:[[waarde(c,-p),`Reken na met x = ${nl(p)}, niet met ${nl(-p)}.`]],tip:'Trek de laatste regel af.',uit:rest===0?'De rest is 0. De deling komt precies uit.':`rest ${nl(rest)}`}];
  if(scheef)steps.push({t:'De scheve asymptoot',type:'keuze',hint:'Voor heel grote x wordt de rest gedeeld door de noemer bijna 0. Wat blijft er dan over?',opts:hussel(uniek([{t:`y = ${Q}`,ok:true},{t:`y = ${co(q[0],'x')}`,f:'Het losse getal van het quotiënt blijft ook over.'},{t:`x = ${nl(p)}`,f:'Dat is de verticale asymptoot.'},{t:`y = ${nl(rest)}`,f:'De rest wordt gedeeld door een steeds groter getal en verdwijnt.'}])),uit:`y = ${Q}`});
  const f=x=>waarde(c,x)/(x-p),v={x0:-10,x1:10,y0:-20,y1:20};
  return {tag:'polynomen delen',ask:'Maak een staartdeling, net als bij gewone getallen.',big:`(${T}) : (${d})`,cap:['Staartdeling','Deel de voorste termen, vermenigvuldig terug en trek af.'],
    scene:fa=>fa>=4?grafiek({v,titel:`y = (${T})/(${d})`,f:[...stukken(f,[p],'g-f',v),{f:x=>waarde(q,x),cls:'g-f2'}],vlijn:[{x:p}],alt:'Grafiek met een scheve asymptoot'}):staart(c,p,fa>=2?9:fa,{rest:fa>=3}),
    steps,res:`(${T}) : (${d}) = ${Q}${rest?`, rest ${nl(rest)}`:''}`};
}
function nzr(a,b){let k;do k=rnd(a,b);while(k===0);return k;}

/* ---------- 10. Reststelling en vergelijkingen (vwo) ---------- */
function vRest(){
  if(Math.random()<.4){
    let c,p;do{c=[1,nzr(-4,4),nzr(-6,6),nzr(-8,8)];p=kies([-3,-2,-1,1,2,3]);}while(waarde(c,p)===waarde(c,-p)||Math.abs(waarde(c,p))>60);const r=waarde(c,p),T=veelterm(c),d=`x${plus(-p)}`;
    return {tag:'reststelling',ask:'Deze rest kun je vinden zonder staartdeling.',big:`Wat is de rest van (${T}) : (${d})?`,cap:['Reststelling','De rest bij delen door x − p is P(p).'],
      scene:fa=>({svg:tekst(280,150,`P(x) = ${T}`,24)+tekst(280,220,`delen door ${d}`,24)+(fa>=1?tekst(280,310,`P(${nl(p)}) = ${fa>=2?nl(r):'?'}`,30,'middle','var(--vak)'):tekst(280,310,'P(?) = rest',30,'middle','var(--vak)')),vb:'0 0 560 460',alt:`Reststelling bij ${T}`}),
      steps:[{t:'Welk getal vul je in?',tussen:true,type:'getal',hint:`Bij welke x is ${d} gelijk aan 0?`,velden:[{l:'x',a:p}],diag:[[-p,`Vul in: ${nl(-p)}${plus(-p)} is niet 0.`]],tip:`Los op: ${d} = 0.`,uit:`${d} = 0 bij x = ${nl(p)}`},
        {t:'Bereken de rest',type:'getal',hint:`Vul x = ${nl(p)} in bij ${T}.`,velden:[{l:'rest',a:r}],diag:[[waarde(c,-p),`Je vulde ${nl(-p)} in. Dat hoort bij delen door x${plus(p)}.`]],tip:`Reken P(${nl(p)}) uit, macht voor macht.`,uit:`P(${nl(p)}) = ${[[p**3,1],[c[1]*p*p,0],[c[2]*p,0],[c[3],0]].map(([k,e])=>e?nl(k):plus(k)).join('')} = ${nl(r)}`}],res:`rest ${nl(r)}`};}
  let p,q,r;do{p=kies([-3,-2,-1,1,2,3]);q=nzr(-4,4);r=nzr(-4,4);}while(q===r||p===q||p===r||Math.abs(p*q*r)>24||p+q+r===0);
  const c=horner2([p,q,r]),T=veelterm(c),Q=horner(c,p).slice(0,3),f=x=>waarde(c,x),top=Math.max(12,...[...Array(81)].map((_,i)=>Math.abs(f(Math.min(p,q,r)+(Math.max(p,q,r)-Math.min(p,q,r))*i/80)))),h=Math.ceil(top/10)*10,v={x0:-6,x1:6,y0:-h,y1:h};
  return {tag:'derdegraads vergelijking',ask:`Eén oplossing krijg je cadeau: x = ${nl(p)}.`,big:`Los op: ${T} = 0`,cap:['Factor en nulpunt',`P(${nl(p)}) = 0, dus x${plus(-p)} is een factor. Deel hem eruit.`],
    scene:fa=>fa>=3?grafiek({v,titel:`y = ${T}`,f:[{f}],punten:[p,q,r].map(x=>({x,y:0,t:nl(x),cls:'top'})),alt:'Derdegraads functie met drie nulpunten'}):staart(c,p,fa>=2?9:0,{rest:true}),
    steps:[{t:'Welke factor hoort erbij?',tussen:true,type:'keuze',hint:`Welke factor is 0 bij x = ${nl(p)}?`,opts:hussel([{t:`x${plus(-p)}`,ok:true},{t:`x${plus(p)}`,f:`Vul x = ${nl(p)} in: ${nl(p)}${plus(p)} is niet 0.`}]),uit:`x${plus(-p)} is een factor, want P(${nl(p)}) = 0.`},
      {t:`Deel door x${plus(-p)}`,type:'getal',hint:'Maak de staartdeling. De rest moet 0 zijn.',velden:[{l:'x² + … x; het getal voor x',a:Q[1]},{l:'het losse getal',a:Q[2]}],diagFn:w=>w[0]===c[1]-p?'Let op bij het aftrekken: min een min wordt plus.':'',tip:`Het losse getal keer ${nl(-p)} moet ${nl(c[3])} zijn.`,uit:`${T} = (x${plus(-p)})(${veelterm(Q)})`},
      {t:'De andere twee oplossingen',type:'getal',hint:`Los op: ${veelterm(Q)} = 0. Ontbind in factoren.`,paar:true,velden:[{l:'x =',a:q},{l:'of x =',a:r}],diagFn:w=>w.includes(-q)&&w.includes(-r)?'De tekens kloppen niet. Bij x − 2 hoort de oplossing 2.':'',tip:`Zoek twee getallen met product ${nl(Q[2])} en som ${nl(Q[1])}.`,uit:`${veelterm(Q)} = (x${plus(-q)})(x${plus(-r)}), dus x = ${nl(q)} of x = ${nl(r)}`}],
    res:`x = ${[p,q,r].sort((m,n)=>m-n).map(nl).join(', ')}`};
}
const horner2=([p,q,r])=>[1,-(p+q+r),p*q+p*r+q*r,-p*q*r];

/* ---------- Leerpad ---------- */
const LEVELS=[
  {id:1,title:'Domein en bereik',ex:'√(x − 3): domein x ≥ 3',desc:'Bepaal welke x je mag invullen en welke y eruit komen.',maak:vDomein},
  {id:2,title:'Verschuiven',ex:'f(x − 3) + 2 → 3 naar rechts, 2 omhoog',desc:'Verschuif een grafiek en lees de formule van een verschoven grafiek af.',maak:vVerschuif},
  {id:3,title:'Rekken en spiegelen',ex:'2f(x) · f(2x) · −f(x)',desc:'Bepaal waar een punt terechtkomt bij rekken en spiegelen.',maak:vRekken},
  {id:4,title:'Transformaties na elkaar',ex:'eerst + 3, dan × 2: 2x² + 6',desc:'Voer twee stappen uit en geef de nieuwe formule.',maak:vNaElkaar},
  {id:5,title:'Asymptoten',ex:'2/(x − 3) + 1 → x = 3 en y = 1',desc:'Vind de asymptoten van een gebroken functie.',maak:vAsymptoten},
  {id:6,title:'Samengestelde functie',ex:'f(g(x)): eerst g, dan f',desc:'Zet twee functies achter elkaar.',maak:vSamen},
  {id:7,niv:['vwo'],title:'Absolute waarde',ex:'|x − 3| = 2 → x = 1 of x = 5',desc:'Los vergelijkingen en ongelijkheden met absolute waarde op.',maak:vAbsoluut},
  {id:8,niv:['vwo'],title:'Inverse functie',ex:'2x + 6 → (x − 6)/2',desc:'Spiegel in y = x en geef de formule van de inverse.',maak:vInverse},
  {id:9,niv:['vwo'],title:'Polynomen delen',ex:'(x² + 5x + 7) : (x + 2)',desc:'Maak een staartdeling met x en vind een scheve asymptoot.',maak:vDelen},
  {id:10,niv:['vwo'],title:'Reststelling',ex:'P(2) = 0 → x − 2 is een factor',desc:'Vind een rest zonder staartdeling en los derdegraads vergelijkingen op.',maak:vRest},
  {id:11,niv:['havo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vDomein,vVerschuif,vRekken,vNaElkaar,vAsymptoten,vSamen])()},
  {id:12,niv:['vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vDomein,vVerschuif,vRekken,vNaElkaar,vAsymptoten,vSamen,vAbsoluut,vInverse,vDelen,vRest])()}];
const startBeeld=()=>grafiek({v:VAK10,titel:'g(x) = 2(x − 3)² − 4',f:[{f:x=>x*x,cls:'g-spook'},{f:x=>2*(x-3)**2-4}],punten:[{x:0,y:0},{x:3,y:-4,t:'(3, −4)',cls:'top',plaats:'onder'}],alt:'De parabool y = x² en een verschoven en gerekte parabool'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({k:'kwadraat',a:1,b:1,c:3,d:-2,inv:false},lees('vrij',{}));if(!BASIS[V.k])V.k='kwadraat';
function renderVrij(){
  const S=(k,n,lo,hi,st)=>schuif(k,n,lo,hi,st,V[k]);
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>De stippellijn is de functie f die je kiest. De blauwe lijn is g(x) = a · f(b(x − c)) + d. Met a rek je omhoog, met b opzij, met c schuif je opzij en met d omhoog.</p>','Kies een functie, verschuif hem en rek hem uit.')}
    <div class="pick"><h3>Kies een functie</h3><span class="seg" role="group" aria-label="Functie f">${Object.entries(BASIS).map(([k,B])=>`<button type="button" data-k="${k}" aria-pressed="${V.k===k}">${B.n}</button>`).join('')}</span></div>
    ${S('a','a',-3,3,.5)}${S('b','b',-3,3,.5)}${S('c','c',-6,6,1)}${S('d','d',-6,6,1)}
    <div class="actions"><button type="button" class="chipbtn" id="vinv" aria-pressed="${V.inv}">Spiegel in y = x</button><button type="button" class="chipbtn" id="vnul">Terug naar f</button></div>
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{V.k=b.dataset.k;$('#left').querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.k===V.k)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  $('#vinv').onclick=()=>{V.inv=!V.inv;$('#vinv').setAttribute('aria-pressed',String(V.inv));vrijBeeld();};
  $('#vnul').onclick=()=>{Object.assign(V,{a:1,b:1,c:0,d:0});renderVrij();$('#vnul').focus();};
  vrijBeeld();
}
// Domein, bereik en asymptoten van g, voor a en b ongelijk aan 0.
function kenmerken(k,{a,b,c,d}){
  const op=y=>a>0?`y ${y} ${nl(d)}`:`y ${y.replace('≥','≤').replace('>','<')} ${nl(d)}`;
  if(k==='wortel')return [b>0?`x ≥ ${nl(c)}`:`x ≤ ${nl(c)}`,op('≥'),'geen'];
  if(k==='gebroken')return [`alle x behalve ${nl(c)}`,`alle y behalve ${nl(d)}`,`x = ${nl(c)} en y = ${nl(d)}`];
  if(k==='macht')return ['alle x',op('>'),`y = ${nl(d)}`];
  if(k==='derde')return ['alle x','alle y','geen'];
  return ['alle x',op('≥'),'geen'];
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,{k,a,b,c,d}=V,B=BASIS[k];
  if(!a||!b){const y=a?a*B.f(0)+d:d,ok=Number.isFinite(y);toon(grafiek({v:VAK10,f:[...kromme(k,{},'g-spook'),...(ok?[{f:()=>y}]:[])],alt:'Horizontale lijn'}));
    $('#vform').textContent=ok?`g(x) = ${nl(y)}`:'g bestaat niet';$('#vtab').innerHTML=rw(a?'b = 0':'a = 0',ok?'overal dezelfde hoogte':'je deelt door 0');caption(ok?'Een horizontale lijn':'Delen door 0',ok?'Van f blijft niets over: elke hoogte is gelijk.':'1/0 bestaat niet. Kies een andere b.');return;}
  const t={a,b,c,d},g=functie(k,t),[dom,ber,as]=kenmerken(k,t),x1=B.bij[0]/b+c,y1=a*B.bij[1]+d;
  // het spiegelbeeld in y = x teken je als punten (g(t), t)
  const beeld=grafiek({v:VAK10,titel:regel(k,t),f:[...kromme(k,{},'g-spook'),...kromme(k,t),...(V.inv?[{f:x=>x,cls:'g-f3'}]:[])],vlijn:k==='gebroken'?[{x:c}]:[],hlijn:['gebroken','macht'].includes(k)?[{y:d}]:[],
    segment:V.inv?spiegel(g,k==='gebroken'?c:null):[],punten:[{x:B.bij[0],y:B.bij[1]},{x:x1,y:y1,t:pt(r2(x1),r2(y1)),cls:'top'}],alt:`Grafiek van ${regel(k,t)}`});
  toon(beeld);$('#vform').textContent=regel(k,t);
  $('#vtab').innerHTML=rw('domein',dom)+rw('bereik',ber)+rw('asymptoten',as)+rw(`punt ${pt(...B.bij)} van f`,`gaat naar ${pt(r2(x1),r2(y1))}`)+(V.inv?rw('inverse',['kwadraat','absoluut'].includes(k)?'geen functie: bij één x horen twee waarden':'wel een functie'):'');
  caption(regel(k,t),V.inv?'De oranje streepjeslijn is het spiegelbeeld in y = x.':'De stippellijn is f. De blauwe lijn is g.');
}
function spiegel(g,gat){const o=[];let v=null;for(let i=0;i<=400;i++){const x=-10+i*.05,y=g(x),ok=Number.isFinite(y)&&Math.abs(y)<12&&!(gat!==null&&Math.abs(x-gat)<.03);if(ok){if(v&&Math.abs(v[1]-y)<6){if(i%4<2)o.push({x1:v[1],y1:v[0],x2:y,y2:x,cls:'g-seg3'});}v=[x,y];}else v=null;}return o;}

/* ---------- Uitleg ---------- */
const doos=(regels)=>({svg:regels.map(([t,m,k],i)=>tekst(280,120+i*62,t,m||26,'middle',k||'var(--ink)')).join(''),vb:'0 0 560 460',alt:regels.map(r=>r[0]).join('; ')});
const WALKS=[
  {n:'Domein en bereik',s:[
    {id:'domein',t:'Domein: wat mag erin?',p:'Een functie maakt van een getal x een nieuw getal y. Het <b>domein</b> is alles wat je voor x mag invullen. Onder een wortel mag geen negatief getal staan. Bij f(x) = √(x − 3) + 1 moet x − 3 dus 0 of meer zijn: <b>x ≥ 3</b>.',sc:()=>grafiek({v:VAK10,titel:'f(x) = √(x − 3) + 1',f:[{f:x=>Math.sqrt(x-3)+1,van:3}],punten:[{x:3,y:1,t:'(3, 1)',cls:'top'}],xinterval:[{van:3}]})},
    {id:'bereik',t:'Bereik: wat komt eruit?',p:'Het <b>bereik</b> is alles wat eruit kan komen: alle y-waarden. Een wortel is 0 of meer. Tel er 1 bij op en je krijgt <b>y ≥ 1</b>. Kijk in de grafiek van onder naar boven.',sc:()=>grafiek({v:VAK10,titel:'f(x) = √(x − 3) + 1',f:[{f:x=>Math.sqrt(x-3)+1,van:3}],punten:[{x:3,y:1,cls:'top'}],hlijn:[{y:1,t:'laagste y: 1'}]})},
    {id:'interval',t:'Intervalnotatie',p:'x ≥ 3 schrijf je ook als <b>[3, →⟩</b>. De rechte haak betekent: 3 doet mee. De schuine haak betekent: het eindpunt doet niet mee. Bij −2 ≤ x &lt; 5 hoort [−2, 5⟩.',sc:()=>grafiek({v:{x0:-6,x1:8,y0:-4,y1:4},titel:'[−2, 5⟩',xinterval:[{van:-2,tot:5,openR:true}]})}]},
  {n:'Transformaties',s:[
    {id:'verschuiven',t:'Verschuiven',p:'g(x) = f(x − 3) + 2. Het getal <b>bij x</b> schuift opzij: x − 3 is 3 naar <b>rechts</b>. Het getal <b>erachter</b> schuift omhoog of omlaag: + 2 is 2 omhoog. De top gaat van (0, 0) naar (3, 2).',sc:()=>grafiek({v:VAK10,titel:'g(x) = (x − 3)² + 2',f:[{f:x=>x*x,cls:'g-spook'},{f:x=>(x-3)**2+2}],punten:[{x:0,y:0},{x:3,y:2,t:'(3, 2)',cls:'top'}]})},
    {id:'rek-hoog',t:'Omhoog rekken: a · f(x)',p:'Bij g(x) = 2 · f(x) wordt elke hoogte 2 keer zo groot. Dat heet <b>vermenigvuldigen ten opzichte van de x-as</b> met 2. Punten op de x-as blijven liggen. Bij −f(x) klapt de grafiek om de x-as.',sc:()=>grafiek({v:VAK10,titel:'g(x) = 2√x',f:[{f:x=>Math.sqrt(x),cls:'g-spook',van:0},{f:x=>2*Math.sqrt(x),van:0}],punten:[{x:4,y:2,t:'(4, 2)',plaats:'onder'},{x:4,y:4,t:'(4, 4)',cls:'top'}]})},
    {id:'rek-breed',t:'Opzij rekken: f(b · x)',p:'Bij g(x) = f(2x) heb je maar een half zo grote x nodig voor dezelfde hoogte. De grafiek wordt dus <b>smaller</b>: vermenigvuldigen ten opzichte van de y-as met <b>½</b>. Het punt (4, 2) gaat naar (2, 2).',sc:()=>grafiek({v:VAK10,titel:'g(x) = √(2x)',f:[{f:x=>Math.sqrt(x),cls:'g-spook',van:0},{f:x=>Math.sqrt(2*x),van:0}],punten:[{x:4,y:2,t:'(4, 2)',plaats:'onder'},{x:2,y:2,t:'(2, 2)',cls:'top'}]})},
    {id:'volgorde',t:'De volgorde telt',p:'Begin met f(x) = x². Eerst 3 omhoog, dan keer 2: 2(x² + 3) = <b>2x² + 6</b>. Eerst keer 2, dan 3 omhoog: <b>2x² + 3</b>. Werk dus stap voor stap en pas elke stap toe op de hele formule.',sc:()=>grafiek({v:{x0:-6,x1:6,y0:-2,y1:14},f:[{f:x=>x*x,cls:'g-spook'},{f:x=>2*x*x+6},{f:x=>2*x*x+3,cls:'g-f2'}],punten:[{x:0,y:6,t:'2x² + 6',cls:'top'},{x:0,y:3,t:'2x² + 3',plaats:'onder'}]})}]},
  {n:'Asymptoten',s:[
    {id:'verticaal',t:'Verticale asymptoot',p:'Delen door 0 kan niet. Bij f(x) = 2/(x − 3) + 1 is de noemer 0 bij x = 3. Vlak bij 3 deel je door een heel klein getal en wordt de uitkomst heel groot. De lijn <b>x = 3</b> is een <b>verticale asymptoot</b>.',sc:()=>grafiek({v:VAK10,titel:'f(x) = 2/(x − 3) + 1',f:stukken(x=>2/(x-3)+1,[3]),vlijn:[{x:3,t:'x = 3'}]})},
    {id:'horizontaal',t:'Horizontale asymptoot',p:'Vul een heel grote x in. Dan is 2/(x − 3) bijna 0. Er blijft bijna 1 over: <b>y = 1</b> is de <b>horizontale asymptoot</b>. Bij (6x + 1)/(2x − 5) deel je de getallen voor x: 6 : 2 = 3, dus y = 3.',sc:()=>grafiek({v:VAK10,titel:'f(x) = 2/(x − 3) + 1',f:stukken(x=>2/(x-3)+1,[3]),vlijn:[{x:3,t:'x = 3'}],hlijn:[{y:1,t:'y = 1'}]})}]},
  {n:'Functies combineren',s:[
    {id:'samengesteld',t:'Samengestelde functie',p:'Bij <b>f(g(x))</b> gaat x eerst door g. De uitkomst gaat daarna door f. Neem g(x) = 2x + 1 en f(x) = x². Dan is f(g(3)) = f(7) = 49 en f(g(x)) = <b>(2x + 1)²</b>.',sc:()=>machines(['g','f'],['2x + 1','x²'],['3','7','49'],'Eerst g, dan f')},
    {id:'inverse',t:'Inverse functie',p:'De <b>inverse</b> f⁻¹ maakt f ongedaan. Invoer en uitvoer wisselen. Ligt (1, 8) op f, dan ligt (8, 1) op f⁻¹. De grafiek is het spiegelbeeld in de lijn <b>y = x</b>.',sc:()=>grafiek({v:VAK10,f:[{f:x=>x,cls:'g-spook'},{f:x=>2*x+6,cls:'g-f2'},{f:x=>(x-6)/2}],punten:[{x:1,y:8,t:'(1, 8)'},{x:8,y:1,t:'(8, 1)',cls:'top'}]})},
    {id:'inverse-formule',t:'De formule van de inverse',p:'Neem y = 2x + 6. Verwissel x en y: x = 2y + 6. Maak y vrij: 2y = x − 6, dus y = (x − 6)/2. De inverse is <b>f⁻¹(x) = (x − 6)/2</b>.',sc:()=>doos([['y = 2x + 6'],['x = 2y + 6',26,'var(--vak)'],['x − 6 = 2y'],['y = (x − 6)/2',28,'var(--vak)']])}]},
  {n:'Absolute waarde',s:[
    {id:'knik',t:'De knik',p:'|x| is de afstand van x tot 0: |−4| = 4. In de grafiek klapt alles onder de x-as omhoog. y = |2x − 6| heeft een <b>knik</b> waar 2x − 6 = 0, dus bij x = 3.',sc:()=>grafiek({v:VAK10,titel:'y = |2x − 6|',f:[{f:x=>2*x-6,cls:'g-spook'},{f:x=>Math.abs(2*x-6)}],punten:[{x:3,y:0,t:'knik',plaats:'onder',cls:'top'}]})},
    {id:'abs-vergelijking',t:'Vergelijkingen',p:'|2x − 6| = 4 geeft <b>twee</b> mogelijkheden: 2x − 6 = 4 of 2x − 6 = −4. Dus x = 5 of x = 1. Bij |2x − 6| &lt; 4 ligt de grafiek onder de lijn y = 4: 1 &lt; x &lt; 5.',sc:()=>grafiek({v:VAK10,titel:'|2x − 6| = 4',f:[{f:x=>Math.abs(2*x-6)},{f:()=>4,cls:'g-f2'}],punten:[{x:1,y:4,t:'x = 1'},{x:5,y:4,t:'x = 5'}]})}]},
  {n:'Polynomen delen',s:[
    {id:'staartdeling',t:'Staartdeling met x',p:'Deel x² + 5x + 7 door x + 2. Eerst x² : x = x. Dan x · (x + 2) = x² + 2x eraf: er blijft 3x + 7. Dan 3x : x = 3. Weer aftrekken: rest 1. Het <b>quotiënt</b> is x + 3 en de <b>rest</b> is 1.',sc:()=>staart([1,5,7],-2,9)},
    {id:'scheef',t:'Scheve asymptoot',p:'(x² + 5x + 7)/(x + 2) is dus x + 3 + 1/(x + 2). Voor heel grote x wordt 1/(x + 2) bijna 0. De grafiek kruipt naar de lijn <b>y = x + 3</b>: een <b>scheve asymptoot</b>.',sc:()=>grafiek({v:VAK10,titel:'y = (x² + 5x + 7)/(x + 2)',f:[...stukken(x=>x+3+1/(x+2),[-2]),{f:x=>x+3,cls:'g-f2'}],vlijn:[{x:-2}]})},
    {id:'reststelling',t:'Reststelling en factoren',p:'De <b>rest</b> bij delen door x − p is P(p). Is P(p) = 0, dan is x − p een <b>factor</b>. Bij P(x) = x³ − 7x + 6 is P(1) = 0. Deel door x − 1: x² + x − 6 = (x + 3)(x − 2). De oplossingen zijn 1, −3 en 2.',sc:()=>grafiek({v:{x0:-6,x1:6,y0:-15,y1:15},titel:'y = x³ − 7x + 6',f:[{f:x=>x**3-7*x+6}],punten:[-3,1,2].map(x=>({x,y:0,t:nl(x),plaats:x===1?'onder':'',cls:'top'}))})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-teken',t:'Het teken bij x',p:'(x − 3)² schuift naar <b>rechts</b>, ook al staat er een min. De top ligt waar x − 3 = 0, dus bij x = 3.',sc:()=>foutBeeld('(x − 3)²: 3 naar links','x − 3 = 0 bij x = 3\n3 naar rechts')},
    {id:'fout-rek',t:'Rekken bij x',p:'f(2x) maakt de grafiek <b>smaller</b>, niet breder. De factor ten opzichte van de y-as is ½.',sc:()=>foutBeeld('f(2x): (4, 2) wordt (8, 2)','f(2x): (4, 2) wordt (2, 2)')},
    {id:'fout-inverse',t:'Inverse is geen breuk',p:'De −1 in f⁻¹ is geen macht. f⁻¹(x) betekent <b>niet</b> 1 gedeeld door f(x).',sc:()=>foutBeeld('f(x) = 2x + 6\nf⁻¹(x) = 1/(2x + 6)','f(x) = 2x + 6\nf⁻¹(x) = (x − 6)/2')}]},
];

const LAB={id:'functies-en-transformaties',uitlegNiv:{vwo:['inverse','inverse-formule','knik','abs-vergelijking','staartdeling','scheef','reststelling','fout-inverse']},NIVEAUS:[['havo','havo'],['vwo','vwo']],titel:'Functies en transformaties',LEVELS,startBeeld,startCap:'Functies en transformaties',WALKS,HULP,renderVrij,
  leerpadNoot:'De top van een parabool oefen je bij <a href="parabolenlab.html">Parabolen</a>, haakjes en breuken met letters bij <a href="herleidlab.html">Herleiden</a>.',
  uitlegInfo:['Wat is een transformatie?','Een transformatie verandert een grafiek: verschuiven, rekken of spiegelen. Aan de formule zie je wat er gebeurt.'],
  doelen:['Je kunt het domein en het bereik van een functie bepalen.','Je kunt een grafiek verschuiven en de formule daarbij geven.','Je kunt een grafiek rekken en spiegelen ten opzichte van de x-as en de y-as.','Je kunt transformaties na elkaar uitvoeren, in de goede volgorde.','Je kunt de asymptoten van een gebroken functie bepalen.','Je kunt twee functies samenstellen tot f(g(x)).','vwo: je kunt vergelijkingen en ongelijkheden met absolute waarde oplossen.','vwo: je kunt de inverse van een functie tekenen en de formule opstellen.','vwo: je kunt polynomen delen en een scheve asymptoot vinden.','vwo: je kunt met de reststelling een factor vinden en een derdegraads vergelijking oplossen.'],
  opRij:`<table><thead><tr><th>formule</th><th>wat gebeurt er?</th><th>(x, y) wordt</th></tr></thead><tbody>
    <tr><td>f(x − c) + d</td><td>c naar rechts, d omhoog</td><td>(x + c, y + d)</td></tr>
    <tr><td>a · f(x)</td><td>keer a ten opzichte van de x-as</td><td>(x, a · y)</td></tr>
    <tr><td>f(b · x)</td><td>keer 1/b ten opzichte van de y-as</td><td>(x : b, y)</td></tr>
    <tr><td>−f(x)</td><td>spiegelen in de x-as</td><td>(x, −y)</td></tr>
    <tr><td>f(−x)</td><td>spiegelen in de y-as</td><td>(−x, y)</td></tr>
    <tr><td>f⁻¹(x) (vwo)</td><td>spiegelen in y = x</td><td>(y, x)</td></tr></tbody></table>
    <p class="hand">Noemer 0 (en teller niet): verticale asymptoot. Teller 0 (en noemer niet): snijpunt met de x-as. Heel grote x: horizontale of scheve asymptoot.</p>`};
