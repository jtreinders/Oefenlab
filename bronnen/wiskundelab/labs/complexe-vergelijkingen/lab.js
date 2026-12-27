/* Vergelijkingen met complexe oplossingen: z² = −k, discriminant, abc-formule, kwadraat afsplitsen,
   geconjugeerde paren en de koppeling met de grafiek van een parabool. Gebruikt delen/complexvlak.js. */
const past=(...ps)=>Math.min(1,4.6/Math.max(1,...ps.flatMap(p=>[Math.abs(p.re),Math.abs(p.im)])));
// Een kwadratische vorm z² + bz + c als tekst; a ≠ 1 mag ook.
function term(k,t,eerste){if(!k)return '';const a=Math.abs(k),kern=(a===1&&t?'':nl(a))+t;return eerste?(k<0?'−':'')+kern:(k<0?' − ':' + ')+kern;}
const kv=(a,b,c,x='z')=>`${term(a,x+'²',true)}${term(b,x,false)}${term(c,'',false)} = 0`;
const wortels=(a,b,c)=>{const D=b*b-4*a*c;if(D>=0){const r=Math.sqrt(D);return [C((-b+r)/(2*a)),C((-b-r)/(2*a))];}const q=Math.sqrt(-D)/(2*Math.abs(a));return [C(-b/(2*a),q),C(-b/(2*a),-q)];};
const pm=(p,q)=>`${nl(r2(p))===`0`?'':nl(r2(p))+' '}± ${q===1?'':nl(r2(q))}i`.replace(/^± /,'±');
const VELD2=(p,q)=>[{l:'reëel deel',a:p,tol:.006,toon:nl(r2(p))},{l:'imaginair deel (positief)',a:q,tol:.006,toon:nl(r2(q))}];
const ZET2='Vul het reële deel in en het imaginaire deel van de oplossing met de plus. De andere oplossing heeft −.';
// Een vergelijking met oplossingen p ± qi en hele coëfficiënten.
function maakPaar(metA){
  const p=rnd(-3,3),q=kies([1,2,3,1,2]),a=metA?kies([2,3,-1]):1;
  return {p,q,a,b:-2*p*a,c:(p*p+q*q)*a};
}
function beeldWortels(p,q,a,b,c,toon){
  const w=[C(p,q),C(p,-q)],s=past(...w,C(p,(p*p+q*q)));
  return vlak({s,kromme:x=>(a*x*x+b*x+c)/a,punten:toon?w.map((z,k)=>({z,t:cz(z),links:p<0})):[],vlakken:toon?[{pts:w}]:[],alt:toon?`De parabool raakt de reële as niet; de oplossingen ${cz(w[0])} en ${cz(w[1])} liggen recht boven en onder de top`:'De parabool raakt de reële as niet'});
}

/* ---------- Oefenen ---------- */
function vNeg(){
  const k=kies([4,9,16,25,36,49,2,3,5,7,12]),q=Math.sqrt(k),heel=Number.isInteger(q);
  return {tag:'wortel uit een negatief getal',ask:'Omdat i² = −1 is (qi)² = −q². Daarom heeft z² = −k twee oplossingen: qi en −qi.',big:`Los op: z² = −${k}.${heel?'':' Rond af op twee decimalen.'}`,cap:['z² is negatief','De oplossingen liggen op de imaginaire as.'],
    scene:fa=>vlak({s:past(C(0,q)),punten:fa>=1?[{z:C(0,q),t:`${heel?nl(q):'√'+k}i`},{z:C(0,-q),t:`−${heel?nl(q):'√'+k}i`}]:[],kromme:x=>x*x,alt:fa>=1?`z = ±${nl(r2(q))}i`:'De parabool y = x² komt nooit onder 0'}),
    steps:[{t:'Bereken de oplossing met de plus',type:'getal',hint:`Zoek het getal q met q² = ${k}. Dan is z = qi of z = −qi.`,velden:[{l:'z = … · i (het getal voor i)',a:q,tol:.006,toon:nl(r2(q))}],
      diag:[[k,'Neem nog de wortel.'],[-q,'Vul de oplossing met de plus in.']].filter(d=>Math.abs(d[0]-q)>.01),tip:`√${k}`,uit:`z = ${heel?nl(q):'√'+k + ' ≈ '+nl(r2(q))}i of z = −${heel?nl(q):nl(r2(q))}i. Controle: (${heel?nl(q):'√'+k}i)² = ${k} · i² = −${k}.`}],
    res:`z² = −${k}: z = ±${heel?nl(q):'√'+k}i`};
}
function vDisc(){
  const soort=kies(['neg','neg','pos','nul']);let a=1,b,c;
  if(soort==='neg'){const t=maakPaar(false);b=t.b;c=t.c;}else if(soort==='nul'){const p=rnd(-3,3);b=-2*p;c=p*p;}else{const x1=rnd(-4,3),x2=x1+rnd(1,4);b=-(x1+x2);c=x1*x2;}
  const D=b*b-4*a*c,uit=D>0?'twee reële oplossingen':D===0?'één oplossing':'twee complexe oplossingen';
  return {tag:'discriminant',ask:'De discriminant D = b² − 4ac vertelt wat voor oplossingen er zijn.',big:`Hoeveel en wat voor oplossingen heeft ${kv(a,b,c)}?`,cap:['Discriminant','D < 0: geen snijpunten met de x-as, wel twee complexe oplossingen.'],
    scene:fa=>{const w=wortels(a,b,c);return vlak({s:past(...w,C(-b/2,D<0?-D/4:0)),kromme:x=>x*x+b*x+c,punten:fa>=2?w.map(z=>({z,t:cz(z),links:z.re<0})):[],alt:'De parabool y = '+kv(a,b,c,'x').replace(' = 0','')});},
    steps:[{t:'Bereken D',tussen:true,type:'getal',hint:'D = b² − 4ac. Hier is a = 1.',velden:[{l:'D',a:D}],diag:[[b*b+4*c,'Het is min 4ac.'],[-b*b-4*c,'b² is altijd positief: (−3)² = 9.']].filter(d=>d[0]!==D),tip:`${b<0?'('+nl(b)+')':nl(b)}² − 4 · 1 · ${c<0?'('+nl(c)+')':nl(c)}`,uit:`D = ${nl(D)}`},
      {t:'Wat voor oplossingen?',type:'keuze',hint:'D > 0: twee reële. D = 0: één. D < 0: twee complexe.',opts:hussel(['twee reële oplossingen','één oplossing','twee complexe oplossingen'].map(t=>({t,ok:t===uit,f:`D = ${nl(D)}. Kijk naar het teken van D.`}))),uit:`D = ${nl(D)}: ${uit}.`}],
    res:`${kv(a,b,c)}: ${uit}`};
}
function vAbc(){
  const t=maakPaar(Math.random()<.35),{p,q,a,b,c}=t,D=b*b-4*a*c;
  return {tag:'abc-formule',ask:'z = (−b ± √D) / 2a. Bij D < 0 is √D = √|D| · i.',big:`Los op: ${kv(a,b,c)}.`,cap:['abc-formule','De oplossingen zijn elkaars geconjugeerde.'],
    scene:fa=>beeldWortels(p,q,a,b,c,fa>=2),
    steps:[{t:'Bereken D',tussen:true,type:'getal',hint:'D = b² − 4ac.',velden:[{l:'D',a:D}],diag:[[b*b+4*a*c,'Het is min 4ac.']].filter(d=>d[0]!==D),tip:`${b<0?'('+nl(b)+')':nl(b)}² − 4 · ${a<0?'('+a+')':a} · ${nl(c)}`,uit:`D = ${nl(D)}, dus √D = ${nl(Math.sqrt(-D))}i`},
      {t:'Schrijf de oplossingen op',type:'getal',hint:`z = (${nl(-b)} ± ${nl(Math.sqrt(-D))}i) / ${nl(2*a)}. Deel het reële en het imaginaire deel door ${nl(2*a)}.`,velden:VELD2(p,q),
        diagFn:v=>Math.abs(v[0]+p)<.01&&p!==0?'Let op het teken: het reële deel is −b / 2a.':Math.abs(v[1]-Math.sqrt(-D))<.01&&Math.abs(2*a)!==1?`Deel ook het imaginaire deel door 2a = ${nl(2*a)}.`:Math.abs(v[1]+q)<.01?'Vul het imaginaire deel van de oplossing met de plus in.':'',
        tip:`${nl(-b)} : ${nl(2*a)} en ${nl(Math.sqrt(-D))} : ${nl(Math.abs(2*a))}`,uit:`z = ${cz(C(p,q))} of z = ${cz(C(p,-q))}`}],
    res:`${kv(a,b,c)}: z = ${cz(C(p,q))} of ${cz(C(p,-q))}`};
}
function vAfsplits(){
  const {p,q,b,c}=maakPaar(false),haakje=p===0?'z²':`(z ${p>0?'−':'+'} ${nl(Math.abs(p))})²`;
  return {tag:'kwadraat afsplitsen',ask:`Schrijf de vergelijking als (z − p)² = getal. Dan neem je de wortel.`,big:`Los op: ${kv(1,b,c)}.`,cap:['Kwadraat afsplitsen','(z − p)² negatief: dan ± i keer de wortel.'],
    scene:fa=>beeldWortels(p,q,1,b,c,fa>=2),
    steps:[{t:`Schrijf als ${haakje} = …`,tussen:true,type:'getal',hint:`${haakje} = ${kv(1,b,p*p).replace(' = 0','')}. Dus ${haakje} = ${nl(p*p)} − ${nl(c)}.`,velden:[{l:`${haakje} =`,a:-q*q}],diag:[[q*q,`Reken uit: ${nl(p*p)} − ${nl(c)}.`]],tip:`${nl(p*p)} − ${nl(c)}`,uit:`${haakje} = ${nl(-q*q)}`},
      {t:'Schrijf de oplossingen op',type:'getal',hint:ZET2,velden:VELD2(p,q),diagFn:v=>Math.abs(v[0]+p)<.01&&p!==0?`Let op het teken: z ${p>0?'−':'+'} ${nl(Math.abs(p))} = ±${nl(q)}i, dus z = ${nl(p)} ± ${nl(q)}i.`:'',tip:`z ${p>0?'−':'+'} ${nl(Math.abs(p))} = ±${q===1?'':nl(q)}i`,uit:`z = ${cz(C(p,q))} of z = ${cz(C(p,-q))}`}],
    res:`${kv(1,b,c)}: z = ${pm(p,q)}`};
}
function vPaar(){
  const {p,q,b,c}=maakPaar(false),z=C(p,q),z2=C(p,-q);
  const gezien=new Set(),opts=[[z2,true],[C(-p,q),false],[C(-p,-q),false],[C(q,p),false]].filter(([o])=>{const t=cz(o);if(gezien.has(t))return false;gezien.add(t);return true;});
  return {tag:'geconjugeerd paar',ask:'Heeft een vergelijking alleen gewone (reële) getallen als coëfficiënten, dan komen complexe oplossingen in paren: z en z̄.',big:`z² + bz + c = 0 heeft de oplossing ${cz(z)}. Wat is de andere oplossing, en wat zijn b en c?`,cap:['Paren','Samen: (z − z₁)(z − z₂) = 0.'],
    scene:fa=>vlak({s:past(z,z2),punten:[{z,t:cz(z),links:p<0},...(fa>=1?[{z:z2,t:cz(z2),kleur:AMB,links:p<0}]:[])],vlakken:fa>=1?[{pts:[z,z2]}]:[],alt:fa>=1?`${cz(z)} en ${cz(z2)}`:`De oplossing ${cz(z)}`}),
    steps:[{t:'De andere oplossing',tussen:true,type:'keuze',hint:'Spiegel in de reële as: de geconjugeerde.',opts:hussel(opts.map(([o,ok])=>({t:cz(o),ok,f:'De andere oplossing is de geconjugeerde: zelfde reële deel, imaginair deel met het andere teken.'}))),uit:`De andere oplossing is ${cz(z2)}.`},
      {t:'Bereken b en c',type:'getal',hint:`b = −(z₁ + z₂) en c = z₁ · z₂ = ${nl(p)}² + ${nl(q)}².`,velden:[{l:'b',a:b},{l:'c',a:c}],diagFn:v=>v[0]===-b?'Let op het teken: b = −(z₁ + z₂).':v[1]===p*p-q*q?'z₁ · z₂ = p² + q², want −q²i² = + q².':'',tip:`b = −(${nl(p)} + ${nl(p)}) en c = ${nl(p*p)} + ${nl(q*q)}`,uit:`${kv(1,b,c)}`}],
    res:`${cz(z)} en ${cz(z2)}: ${kv(1,b,c)}`};
}
function vGrafiek(){
  const {p,q,b,c}=maakPaar(false),top=C(p,q*q);
  return {tag:'grafiek en oplossingen',ask:`De parabool y = ${kv(1,b,c,'x').replace(' = 0','')} heeft top (${nl(p)}, ${nl(q*q)}). Hij raakt de x-as niet.`,big:`Wat zijn de oplossingen van ${kv(1,b,c)}?`,cap:['Grafiek','Het reële deel is de x van de top. Het imaginaire deel is √(y van de top).'],
    scene:fa=>{const w=[C(p,q),C(p,-q)];return vlak({s:past(...w,top),kromme:x=>x*x+b*x+c,punten:[{z:top,t:`top (${nl(p)}, ${nl(q*q)})`,kleur:AMB,links:p<0},...(fa>=1?w.map(z=>({z,t:cz(z),links:p>=0})):[])],alt:fa>=1?`Oplossingen ${cz(w[0])} en ${cz(w[1])}`:`Parabool met top (${nl(p)}, ${nl(q*q)})`});},
    steps:[{t:'Lees de oplossingen af',type:'getal',hint:`Bij a = 1: z = x_top ± √(y_top) · i. Hier: ${nl(p)} ± √${nl(q*q)} · i.`,velden:VELD2(p,q),diagFn:v=>Math.abs(v[1]-q*q)<.01&&q!==1?'Neem de wortel van de y van de top.':'',tip:`${nl(p)} ± √${nl(q*q)} · i`,uit:`z = ${cz(C(p,q))} of z = ${cz(C(p,-q))}. Ze liggen recht boven en onder de top.`}],
    res:`top (${nl(p)}, ${nl(q*q)}): z = ${pm(p,q)}`};
}
const LEVELS=[
  {id:1,title:'Wortel uit een negatief getal',desc:'z² = −k heeft de oplossingen ±√k · i.',ex:'z² = −9: z = ±3i',maak:vNeg},
  {id:2,title:'Discriminant',desc:'D = b² − 4ac: reëel, één of complex?',ex:'z² + 2z + 5: D = −16',maak:vDisc},
  {id:3,title:'abc-formule',desc:'Met D < 0 wordt √D een imaginair getal.',ex:'z² + 2z + 5 = 0: z = −1 ± 2i',maak:vAbc},
  {id:4,title:'Kwadraat afsplitsen',desc:'(z − p)² = −q² geeft z = p ± qi.',ex:'(z + 1)² = −4',maak:vAfsplits},
  {id:5,title:'Geconjugeerde paren',desc:'De andere oplossing is z̄. Stel de vergelijking op.',ex:'2 + i en 2 − i: z² − 4z + 5 = 0',maak:vPaar},
  {id:6,title:'Grafiek en oplossingen',desc:'Lees de oplossingen af uit de top van de parabool.',ex:'top (−1, 4): z = −1 ± 2i',maak:vGrafiek},
  {id:7,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:()=>kies([vNeg,vDisc,vAbc,vAfsplits,vPaar,vGrafiek])()},
];
const startBeeld=()=>vlak({s:.8,kromme:x=>x*x+2*x+5,punten:[{z:C(-1,4),t:'top',kleur:AMB,links:true},{z:C(-1,2),t:'−1 + 2i',links:true},{z:C(-1,-2),t:'−1 − 2i',links:true}],vlakken:[{pts:[C(-1,2),C(-1,-2)]}],alt:'De parabool y = x² + 2x + 5 met top (−1, 4) en de oplossingen −1 ± 2i'});

/* ---------- Vrij proberen ---------- */
let V=(()=>{const v=lees('vrij',null);return v&&Number.isFinite(v.b)&&Number.isFinite(v.c)?v:{b:2,c:5};})();
function vrijBeeld(){
  bewaar('vrij',V);const {b,c}=V,D=b*b-4*c,w=wortels(1,b,c),top=C(-b/2,c-b*b/4),rw=(x,y)=>`<tr><td>${x}</td><td>${esc(y)}</td></tr>`;
  toon(vlak({s:Math.max(.3,past(...w,top)),kromme:x=>x*x+b*x+c,punten:[...w.map((z,k)=>({z,t:k&&gelijk(w[0],w[1])?'':cz(C(r2(z.re),r2(z.im))),links:k===1&&D>=0})),{z:top,t:'top',kleur:AMB,links:true}],vlakken:D<0?[{pts:w}]:[],
    alt:`Parabool y = ${kv(1,b,c,'x').replace(' = 0','')}. Oplossingen: ${w.map(z=>cz(C(r2(z.re),r2(z.im)))).join(' en ')}`}));
  caption(esc(kv(1,b,c)),D>0?'D > 0: twee snijpunten met de reële as, twee reële oplossingen.':D===0?'D = 0: de top raakt de reële as, één oplossing.':'D < 0: geen snijpunten, maar twee complexe oplossingen boven en onder de top.');
  $('#vtab').innerHTML=rw('D = b² − 4c',nl(r2(D)))+rw('top',`(${nl(r2(top.re))}, ${nl(r2(top.im))})`)+rw('oplossingen',gelijk(w[0],w[1])?cz(C(r2(w[0].re),0)):w.map(z=>cz(C(r2(z.re),r2(z.im)))).join(' en '));
}
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Verander b en c in z² + bz + c = 0. De oranje parabool is y = x² + bx + c. De blauwe punten zijn de oplossingen. Kijk wat er gebeurt als de parabool de reële as loslaat.</p>','Verander b en c en kijk waar de oplossingen heen gaan.')}
    <div class="pick"><h3>z² + bz + c = 0</h3>${schuif('b','b',-6,6,.5,V.b)}${schuif('c','c',-6,10,.5,V.c)}</div>
    <div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);vrijBeeld();});
  $('#vreset').onclick=()=>{V={b:2,c:5};renderVrij();};
  vrijBeeld();
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Negatieve wortel',s:[
    {id:'cv-geen',t:'Geen reële oplossing',p:'z² = −9 heeft geen gewone oplossing: een kwadraat is nooit negatief. De parabool y = x² komt niet onder 0.',sc:()=>vlak({kromme:x=>x*x,alt:'De parabool y = x²'})},
    {id:'cv-meti',t:'Wel met i',p:'Met i lukt het wel: (3i)² = 9 · i² = −9 en (−3i)² = −9. Dus <b>z = 3i of z = −3i</b>, kort: z = ±3i.',sc:()=>vlak({kromme:x=>x*x,punten:[{z:C(0,3),t:'3i'},{z:C(0,-3),t:'−3i'}],alt:'De oplossingen 3i en −3i op de imaginaire as'})}]},
  {n:'abc-formule',s:[
    {id:'cv-disc',t:'De discriminant',p:'Los op: z² + 2z + 5 = 0. D = b² − 4ac = 4 − 20 = <b>−16</b>. D is negatief: geen reële oplossingen.',sc:()=>beeldWortels(-1,2,1,2,5,false)},
    {id:'cv-wortel',t:'Wortel van D',p:'√−16 = √16 · √−1 = <b>4i</b>. Vul in: z = (−2 ± 4i) / 2 = <b>−1 ± 2i</b>.',sc:()=>beeldWortels(-1,2,1,2,5,true)},
    {id:'cv-controle',t:'Controle',p:'Vul z = −1 + 2i in: (−1 + 2i)² + 2(−1 + 2i) + 5 = (1 − 4i − 4) + (−2 + 4i) + 5 = <b>0</b>. Klopt!',sc:()=>beeldWortels(-1,2,1,2,5,true)}]},
  {n:'Kwadraat afsplitsen',s:[
    {id:'cv-afsplitsen',t:'Afsplitsen',p:'z² + 2z + 5 = 0 wordt (z + 1)² − 1 + 5 = 0, dus <b>(z + 1)² = −4</b>.',sc:()=>beeldWortels(-1,2,1,2,5,false)},
    {id:'cv-nemen',t:'Wortel nemen',p:'z + 1 = ±2i, dus <b>z = −1 ± 2i</b>. Zelfde antwoord als met de abc-formule.',sc:()=>beeldWortels(-1,2,1,2,5,true)}]},
  {n:'De grafiek',s:[
    {id:'cv-snijpunten',t:'Geen snijpunten',p:'De parabool y = x² + 2x + 5 heeft top (−1, 4) en raakt de x-as niet. Toch zijn er twee oplossingen: <b>−1 + 2i en −1 − 2i</b>.',sc:()=>beeldWortels(-1,2,1,2,5,true)},
    {id:'cv-top',t:'Boven en onder de top',p:'Bij z² + bz + c liggen de complexe oplossingen <b>recht boven en onder de top</b>. Het reële deel is de x van de top, het imaginaire deel is ±√(y van de top): √4 = 2.',sc:()=>vlak({kromme:x=>x*x+2*x+5,punten:[{z:C(-1,4),t:'top (−1, 4)',kleur:AMB,links:true},{z:C(-1,2),t:'−1 + 2i'},{z:C(-1,-2),t:'−1 − 2i'}],vlakken:[{pts:[C(-1,2),C(-1,-2)]}],alt:'De top (−1, 4) en de oplossingen −1 ± 2i'})},
    {id:'cv-zelf',t:'Probeer het zelf',p:'Ga naar <b>Vrij proberen</b> en verander c. Zolang de parabool de x-as snijdt, liggen de oplossingen op de reële as. Laat hij los, dan splitsen ze <b>omhoog en omlaag</b>.',sc:()=>beeldWortels(0,1,1,0,1,true)}]},
  {n:'Paren en meer',s:[
    {id:'cv-paren',t:'Geconjugeerde paren',p:'Zijn a, b en c gewone getallen, dan zijn de complexe oplossingen altijd elkaars <b>geconjugeerde</b>: z en z̄. Ken je er één, dan ken je de ander.',sc:()=>vlak({punten:[{z:C(2,1),t:'2 + i'},{z:C(2,-1),t:'2 − i',kleur:AMB}],vlakken:[{pts:[C(2,1),C(2,-1)]}],alt:'2 + i en 2 − i'})},
    {id:'cv-opstellen',t:'Vergelijking opstellen',p:'Met oplossingen 2 + i en 2 − i: (z − (2 + i))(z − (2 − i)) = z² − 4z + 5. Dus b = −(z₁ + z₂) = −4 en c = z₁ · z₂ = 4 + 1 = 5.',sc:()=>beeldWortels(2,1,1,-4,5,true)},
    {id:'cv-hoofd',t:'Hoofdstelling van de algebra',p:'Een vergelijking van graad n heeft precies <b>n oplossingen</b> in de complexe getallen (dubbele meegeteld). z³ = 1 heeft er dus drie: 1 en −½ ± ½√3 · i.',sc:()=>{const ws=[0,120,240].map(g=>C(Math.cos(g*Math.PI/180),Math.sin(g*Math.PI/180)));return vlak({s:2.6,punten:ws.map((z,k)=>({z,t:['1','−½ + ½√3 i','−½ − ½√3 i'][k],links:k>0})),vlakken:[{pts:ws}],alt:'De drie oplossingen van z³ = 1'});}}]}
];

const LAB={id:'complexe-vergelijkingen',titel:'Vergelijkingen met complexe oplossingen',LEVELS,startBeeld,startCap:'Vergelijkingen met complexe oplossingen',WALKS,HULP,renderVrij,
  leerpadNoot:'De abc-formule zonder complexe getallen oefen je bij <a href="kwadratische-vergelijkingen/index.html">Kwadratische vergelijkingen</a>.',
  uitlegInfo:['Waarom complexe oplossingen?','Met complexe getallen heeft elke kwadratische vergelijking oplossingen, ook als de parabool de x-as niet snijdt. Zo zijn complexe getallen ooit ontdekt: bij het oplossen van vergelijkingen.'],
  doelen:['Je kunt z² = −k oplossen met i.','Je kunt met de discriminant bepalen of de oplossingen reëel of complex zijn.','Je kunt de abc-formule gebruiken als D negatief is.','Je kunt kwadraat afsplitsen met een complexe uitkomst.','Je weet dat complexe oplossingen in geconjugeerde paren komen en je kunt de vergelijking opstellen.','Je kunt de oplossingen koppelen aan de top van de parabool.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Regel</th></tr></thead><tbody>
    <tr><td>z² = −k</td><td>z = ±√k · i</td></tr>
    <tr><td>discriminant</td><td>D = b² − 4ac; D &lt; 0: twee complexe oplossingen</td></tr>
    <tr><td>abc-formule</td><td>z = (−b ± √|D| · i) / 2a</td></tr>
    <tr><td>paren</td><td>z₁ = p + qi en z₂ = p − qi</td></tr>
    <tr><td>opstellen</td><td>z² − (z₁ + z₂)z + z₁z₂ = 0</td></tr></tbody></table>
    <p class="hand">Bij z² + bz + c: oplossingen recht boven en onder de top van de parabool.</p>`};
// Opent een leerling een hulpknop, dan stopt Speel alles af: anders springt de stap weg tijdens het lezen.
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
