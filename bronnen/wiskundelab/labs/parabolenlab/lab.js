const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster,VAST=G.VAST,GROOT=G.GROOT;
/* ---------- formules netjes schrijven ---------- */
// Een coëfficiënt voor een variabele: 1 → '', −1 → '−', 0,5 → '0,5'.
const coef=a=>a===1?'':a===-1?'−':nl(a);
function fStd(a,b,c,naam='f(x)'){
  const d=[[a,'x²'],[b,'x'],[c,'']].filter(t=>t[0]!==0);if(!d.length)return `${naam} = 0`;
  let s='';d.forEach(([k,v],i)=>{const abs=Math.abs(k),txt=(v&&abs===1)?v:nl(abs)+v;s+=i===0?(k<0?'−':'')+txt:(k<0?' − ':' + ')+txt;});
  return `${naam} = ${s}`;
}
const factor=d=>d===0?'x':`(x ${d>0?'−':'+'} ${nl(Math.abs(d))})`;
function fNul(a,d,e,naam='f(x)'){
  if(d===e)return `${naam} = ${coef(a)}${d===0?'x²':factor(d)+'²'}`;
  const [p,q]=e===0?[e,d]:[d,e];
  return `${naam} = ${coef(a)}${factor(p)}${factor(q)}`;
}
function fTop(a,p,q,naam='f(x)'){
  const kern=p===0?'x²':`(x ${p>0?'−':'+'} ${nl(Math.abs(p))})²`;
  return `${naam} = ${coef(a)}${kern}${q===0?'':(q<0?' − ':' + ')+nl(Math.abs(q))}`;
}
const nulSym=(d,e)=>`y = a${factor(d)}${factor(e)}`;
const topSym=(p,q)=>`y = a${p===0?'x²':`(x ${p>0?'−':'+'} ${nl(Math.abs(p))})²`}${q===0?'':(q<0?' − ':' + ')+nl(Math.abs(q))}`;

/* ---------- Oefenen: de vragen ---------- */
const A_HEEL=[1,-1,2,-2,3,-3],A_MET_HALF=[1,-1,2,-2,0.5,-0.5,3];
const dalberg=(a,juist)=>({t:'Dal- of bergparabool?',tussen:!juist,type:'keuze',hint:'Kijk naar het getal a voor x². Is het positief of negatief?',
  opts:hussel([{t:'dalparabool (∪)',ok:a>0,f:'a is negatief. Dan gaan de benen naar beneden: een bergparabool.'},{t:'bergparabool (∩)',ok:a<0,f:'a is positief. Dan gaan de benen omhoog: een dalparabool.'}])});

function vFunctiewaarde(){
  const a=kies(A_HEEL),b=rnd(-6,6),c=rnd(-9,9);let x=rnd(-4,4);if(x===0)x=-3;
  const f=t=>a*t*t+b*t+c,y=f(x),fx=fStd(a,b,c),v=venster([[x,y],[-b/(2*a),f(-b/(2*a))]]);
  const fout1=a*(-x*x)+b*x+c,fout2=(a*x)**2+b*x+c,fout3=a*x*x-b*x+c;
  const diag=[[fout1,`Let op: (${nl(x)})² = ${nl(x*x)}. Een kwadraat is nooit negatief.`],[fout2,`Eerst kwadrateren, dan keer ${nl(a)}. Dus ${nl(a)} · ${nl(x*x)}.`],[fout3,`Let op het teken van ${nl(b)} · ${nl(x)}.`]].filter(d=>Math.abs(d[0]-y)>1e-9);
  const invul=`${nl(a)} · (${nl(x)})² ${b<0?'−':'+'} ${nl(Math.abs(b))} · (${nl(x)}) ${c<0?'−':'+'} ${nl(Math.abs(c))}`;
  const scene=fa=>fa>=2?grafiek({v,titel:fx,f:[{f}],punten:[{x,y,t:pt(x,y)}]}):leegBeeld(v,fx);
  const kwadraat={t:'Bereken eerst het kwadraat',tussen:true,type:'getal',hint:'Een negatief getal in het kwadraat wordt positief.',velden:[{l:`(${nl(x)})²`,a:x*x}],
    diag:[[-x*x,`(${nl(x)})² = ${nl(x)} · ${nl(x)} = ${nl(x*x)}. Min keer min is plus.`]].filter(d=>d[0]!==x*x),tip:`Doe ${nl(x)} · ${nl(x)}.`,uit:`(${nl(x)})² = ${nl(x*x)}`};
  if(Math.random()<.35){
    const op=Math.random()<.5,yA=op?y:y+kies([-4,-2,2,4]);
    return {tag:'ligt het punt erop?',ask:`Gegeven is ${fx}.`,big:`Ligt het punt A${pt(x,yA)} op de grafiek?`,cap:[fx,'Vul de x van het punt in. Komt de y eruit?'],
      scene:fa=>fa>=2?grafiek({v:venster([[x,y],[x,yA],[-b/(2*a),f(-b/(2*a))]]),titel:fx,f:[{f}],punten:[{x,y:yA,t:'A'+pt(x,yA)}]}):leegBeeld(v,fx),
      steps:[kwadraat,{t:`Bereken f(${nl(x)})`,tussen:true,type:'getal',hint:`Vul x = ${nl(x)} in. Eerst het kwadraat, dan keer, dan plus en min.`,velden:[{l:`f(${nl(x)})`,a:y}],diag,tip:`Reken uit: ${invul}.`,uit:`f(${nl(x)}) = ${invul} = ${nl(y)}`},
        {t:'Ligt A op de grafiek?',type:'keuze',hint:`Vergelijk f(${nl(x)}) met de y van A.`,opts:[{t:'ja',ok:op,f:`f(${nl(x)}) = ${nl(y)}, maar A heeft y = ${nl(yA)}. Dat is niet gelijk.`},{t:'nee',ok:!op,f:`f(${nl(x)}) = ${nl(y)}. Dat is precies de y van A.`}]}],
      res:`A${pt(x,yA)} ligt ${op?'':'niet '}op de grafiek`};}
  return {tag:'functiewaarde',ask:`Gegeven is ${fx}.`,big:`Bereken f(${nl(x)}).`,cap:[fx,'Vul de x in en reken uit.'],scene,
    steps:[kwadraat,{t:`Bereken f(${nl(x)})`,type:'getal',hint:`Vul x = ${nl(x)} in. Eerst het kwadraat, dan keer, dan plus en min.`,velden:[{l:`f(${nl(x)})`,a:y}],diag,tip:`Reken uit: ${invul}.`,uit:`f(${nl(x)}) = ${invul} = ${nl(y)}`}],
    res:`${fx}: f(${nl(x)}) = ${nl(y)}`};
}
function vVorm(){
  // Welke grafiek hoort bij de formule? Drie parabolen A, B, C.
  const a=kies([1,-1,2,-2,0.5,-0.5]),xt=rnd(-3,3),b=-2*a*xt;let c=rnd(-6,6);if(c===0)c=4;
  const f=t=>a*t*t+b*t+c,fx=fStd(a,b,c);
  const kand=hussel([{a,b,c,ok:true},{a:-a,b:-b,c,f:'Deze snijdt de y-as wel op de goede plek, maar is een '+(a>0?'bergparabool.':'dalparabool.')},{a,b,c:-c,f:`Deze snijdt de y-as in (0, ${nl(-c)}). Bij x = 0 blijft alleen c over.`}]);
  const KL=['var(--green)','#b45309','#7c3aed'],CL=['g-f','g-f2','g-f3'],L=['A','B','C'];
  const fs=kand.map(k=>t=>k.a*t*t+k.b*t+k.c),tops=kand.map(k=>[-k.b/(2*k.a),k.c-k.b*k.b/(4*k.a)]);
  const v=venster([...tops,[0,c],[0,-c]],6);
  const letters=kand.map((k,i)=>{const xs=klem(tops[i][0]+(i-1)*1.6,v.x0+1,v.x1-1),ys=klem(fs[i](xs)+(k.a>0?-1.5:1.8)*(v.y1-v.y0)/20,v.y0+1,v.y1-1);return {x:xs,y:ys,t:L[i],kleur:KL[i]};});
  const juist=kand.findIndex(k=>k.ok);
  return {tag:'welke grafiek?',ask:`Gegeven is ${fx}.`,big:'Welke grafiek hoort bij de formule?',cap:['Drie parabolen','Kijk naar het teken van a en naar het snijpunt met de y-as.'],
    scene:()=>grafiek({v,f:fs.map((g,i)=>({f:g,cls:CL[i]})),letters,alt:'Drie parabolen A, B en C'}),
    steps:[dalberg(a,false),
      {t:'Snijpunt met de y-as',tussen:true,type:'getal',hint:'Op de y-as is x = 0. Vul x = 0 in de formule in.',velden:[{l:'y',a:c}],tip:'Vul x = 0 in. Alleen c blijft over.',uit:`f(0) = ${nl(c)}, dus het snijpunt is (0, ${nl(c)}).`},
      {t:'Kies de grafiek',type:'keuze',hint:'Hij moet de goede vorm hebben én door het goede punt op de y-as gaan.',opts:kand.map((k,i)=>({t:'grafiek '+L[i],ok:!!k.ok,f:k.f}))}],
    res:`${fx}: grafiek ${L[juist]}`};
}
function vTopStd(){
  const a=kies(A_HEEL);let xt=rnd(-4,4);if(Math.abs(a)===1&&Math.random()<.35)xt+=.5;
  const b=-2*a*xt,c=rnd(-8,8),f=t=>a*t*t+b*t+c,yt=f(xt),fx=fStd(a,b,c),v=venster([[xt,yt],[0,c]]);
  return {tag:'top van ax² + bx + c',ask:`Gegeven is ${fx}.`,big:'Bereken de coördinaten van de top.',cap:[fx,'x-top = −b : 2a. Vul die x in voor de y.'],
    scene:fa=>fa>=3?grafiek({v,titel:fx,f:[{f}],symas:xt,punten:[{x:xt,y:yt,t:'top '+pt(xt,yt),cls:'top'}]}):leegBeeld(v,fx),
    steps:[{t:'Lees a en b af',tussen:true,type:'getal',hint:'a staat voor x², b staat voor x. Neem het teken mee.',velden:[{l:'a',a},{l:'b',a:b}],tip:'Het teken hoort bij het getal.',uit:`a = ${nl(a)} en b = ${nl(b)}`},
      {t:'Bereken x van de top',type:'getal',hint:'x-top = −b : 2a. Let op de min voor b.',velden:[{l:'x-top',a:xt}],
        diag:[[-xt,'Je bent het minteken voor b vergeten: x-top = −b : 2a.'],[2*xt,'Deel door 2a, niet door a.'],[xt/2,'Je hebt door 4a gedeeld? Deel door 2a.']].filter(d=>Math.abs(d[0]-xt)>1e-9),
        tip:`x-top = −(${nl(b)}) : (2 · ${nl(a)}).`,uit:`x-top = −(${nl(b)}) : ${nl(2*a)} = ${nl(xt)}`},
      {t:'Bereken y van de top',type:'getal',hint:`Vul x = ${nl(xt)} in de formule in.`,velden:[{l:'y-top',a:yt}],
        diag:[[a*(-xt*xt)+b*xt+c,`Let op: (${nl(xt)})² = ${nl(xt*xt)}.`]].filter(d=>Math.abs(d[0]-yt)>1e-9),tip:`Reken f(${nl(xt)}) uit.`,uit:`f(${nl(xt)}) = ${nl(yt)}. De top is ${pt(xt,yt)}.`}],
    res:`${fx}: top ${pt(xt,yt)}`};
}
function vNulvorm(){
  const a=kies([1,-1,2,-2,3,-0.5,0.5]);let d=rnd(-6,5),e=rnd(d+2,7);if((d+e)%2!==0&&Math.random()<.6)e++;
  if(d===0&&e===0)e=4;const f=t=>a*(t-d)*(t-e),xt=(d+e)/2,yt=f(xt),fx=fNul(a,d,e),v=venster([[d,0],[e,0],[xt,yt],[0,f(0)]]);
  const nulp=[{x:d,y:0,t:pt(d,0),plaats:'onder'},{x:e,y:0,t:pt(e,0),plaats:'onder'}];
  return {tag:'nulpuntvorm',ask:`Gegeven is ${fx}.`,big:'Bereken de snijpunten met de x-as en de top.',cap:[fx,'Elk haakje is 0 bij een nulpunt. De top ligt midden tussen de nulpunten.'],
    scene:fa=>fa>=3?grafiek({v,titel:fx,f:[{f}],symas:xt,punten:[...nulp,{x:xt,y:yt,t:'top '+pt(xt,yt),cls:'top'}]}):fa>=1?grafiek({v,titel:fx,punten:nulp,symas:fa>=2?xt:null}):leegBeeld(v,fx),
    steps:[{t:'Snijpunten met de x-as',type:'getal',paar:true,hint:'Een product is 0 als één van de factoren 0 is. Los op: x − … = 0.',velden:[{l:'x =',a:d},{l:'of x =',a:e}],
        diagFn:w=>w.length===2&&[-d,-e].every(t=>w.some(x=>Math.abs(x-t)<1e-9))&&d!==-e?`Let op het teken. ${factor(d===0?e:d)} = 0 geeft x = ${nl(d===0?e:d)}.`:w.some(x=>Math.abs(x-a)<1e-9)&&a!==d&&a!==e?`${nl(a)} is het getal a. Dat is geen nulpunt.`:null,
        tip:'Maak elk haakje 0.',uit:`x = ${nl(d)} of x = ${nl(e)}: de snijpunten zijn ${pt(d,0)} en ${pt(e,0)}.`},
      {t:'x van de top',type:'getal',hint:'De top ligt midden tussen de nulpunten.',velden:[{l:'x-top',a:xt}],diag:[[(e-d)/2,'Dat is de halve afstand. Tel de nulpunten op en deel door 2.'],[d+e,'Deel de som nog door 2.']].filter(x=>Math.abs(x[0]-xt)>1e-9),
        tip:`(${nl(d)} + ${nl(e)}) : 2`,uit:`x-top = (${nl(d)} + ${nl(e)}) : 2 = ${nl(xt)}`},
      {t:'y van de top',type:'getal',hint:`Vul x = ${nl(xt)} in de formule in.`,velden:[{l:'y-top',a:yt}],diag:[[(xt-d)*(xt-e),`Vergeet a = ${nl(a)} niet.`]].filter(x=>Math.abs(x[0]-yt)>1e-9),
        tip:`${nl(a)} · (${nl(xt)} − ${nl(d)}) · (${nl(xt)} − ${nl(e)})`.replace(/− −/g,'+ '),uit:`f(${nl(xt)}) = ${nl(yt)}. De top is ${pt(xt,yt)}.`}],
    res:`${fx}: nulpunten ${nl(d)} en ${nl(e)}, top ${pt(xt,yt)}`};
}
function vTopvorm(){
  const a=kies(A_MET_HALF),p=rnd(-5,5),q=rnd(-6,6),f=t=>a*(t-p)**2+q,fx=fTop(a,p,q),ys=f(0);
  const topDiag=w=>{if(w.length<2)return null;if(Math.abs(w[0]+p)<1e-9&&p!==0&&Math.abs(w[1]-q)<1e-9)return `Let op het teken van p. Bij (x ${p>0?'−':'+'} ${nl(Math.abs(p))})² hoort x = ${nl(p)}: daar is het haakje 0.`;
    if(Math.abs(w[0]-q)<1e-9&&Math.abs(w[1]-p)<1e-9&&p!==q)return 'Je hebt x en y omgewisseld.';return null;};
  if(Math.random()<.45){
    const v=venster([[p,q],[p+3,f(p+3)],[p-3,f(p-3)]]);
    return {tag:'grafiek schetsen',ask:`Gegeven is ${fx}.`,big:'Schets de grafiek: zet de top op de goede plek.',cap:[fx,'De top van a(x − p)² + q is (p, q).'],
      scene:fa=>fa>=2?grafiek({v,titel:fx,f:[{f}],punten:[{x:p,y:q,t:'top '+pt(p,q),cls:'top'}]}):leegBeeld(v,fx),
      steps:[dalberg(a,false),{t:'Zet de top op de goede plek',type:'teken',hint:'Sleep het groene punt. Met het toetsenbord: Tab naar het punt en dan de pijltjes. De parabool beweegt mee.',
        tk:{v,start:p||q?[0,0]:[2,3],doel:[p,q]},beeld:([x,y])=>grafiek({v,titel:fx,f:[{f:t=>a*(t-x)**2+y}],handles:[{k:'top',x,y,naam:'Top'}]}),
        fout:([x,y])=>Math.abs(x+p)<1e-9&&y===q&&p!==0?`Let op het teken van p: (x ${p>0?'−':'+'} ${nl(Math.abs(p))})² is 0 bij x = ${nl(p)}.`:`De top van ${fx} is (p, q). Lees p en q uit de formule.`,
        uit:`De top is ${pt(p,q)}. ${a>0?'Dalparabool':'Bergparabool'}, ${Math.abs(a)>1?'smaller':Math.abs(a)<1?'breder':'even breed'} dan y = x².`}],
      res:`${fx}: top ${pt(p,q)}`};}
  const v=venster([[p,q],[0,ys]]);
  return {tag:'topvorm',ask:`Gegeven is ${fx}.`,big:'Geef de top en het snijpunt met de y-as.',cap:[fx,'De top van a(x − p)² + q is (p, q).'],
    scene:fa=>fa>=3?grafiek({v,titel:fx,f:[{f}],symas:p,punten:[{x:p,y:q,t:'top '+pt(p,q),cls:'top'},{x:0,y:ys,t:pt(0,ys)}]}):fa>=2?grafiek({v,titel:fx,punten:[{x:p,y:q,t:'top '+pt(p,q),cls:'top'}]}):leegBeeld(v,fx),
    steps:[dalberg(a,false),
      {t:'De top',type:'getal',hint:'Bij a(x − p)² + q is de top (p, q). Let op het teken van p.',velden:[{l:'x van de top',a:p},{l:'y van de top',a:q}],diagFn:topDiag,
        tip:'Het haakje is 0 bij x = p. Dan blijft q over.',uit:`De top is ${pt(p,q)}.`},
      {t:'Snijpunt met de y-as',type:'getal',hint:'Vul x = 0 in. Eerst het haakje, dan het kwadraat, dan keer a.',velden:[{l:'y',a:ys}],
        diag:[[a*p*p,`Vergeet q = ${nl(q)} niet.`],[p*p+q,`Vergeet a = ${nl(a)} niet.`],[(a*p)**2+q,`Eerst kwadrateren, dan keer ${nl(a)}.`]].filter(x=>Math.abs(x[0]-ys)>1e-9),
        tip:`${nl(a)} · (0 ${p>0?'−':'+'} ${nl(Math.abs(p))})² ${q<0?'−':'+'} ${nl(Math.abs(q))}`,uit:`f(0) = ${nl(ys)}, dus het snijpunt is ${pt(0,ys)}.`}],
    res:`${fx}: top ${pt(p,q)}, snijpunt y-as ${pt(0,ys)}`};
}
function vOpstellenNul(){
  const a=kies([1,-1,2,-2,0.5,-0.5,3]);let d=rnd(-6,3),e=rnd(d+2,6);if(d===0)d=-1;if(e===0)e=1;if(d===e)e++;
  const f=t=>a*(t-d)*(t-e);let px=0,py=f(0);if(Math.abs(py)>18||px===d||px===e){px=e+1;py=f(px);}
  const xt=(d+e)/2,v=venster([[d,0],[e,0],[xt,f(xt)],[px,py]]),fx=fNul(a,d,e,'y');
  const beeld=()=>grafiek({v,f:[{f}],punten:[{x:d,y:0,t:pt(d,0),plaats:'onder'},{x:e,y:0,t:pt(e,0),plaats:'onder'},{x:px,y:py,t:'A'+pt(px,py)}],alt:'Parabool door drie gegeven punten'});
  return {tag:'formule opstellen (nulpunten)',ask:'De parabool gaat door de gegeven punten.',big:'Stel de formule op.',cap:['Opstellen met de nulpunten','y = a(x − d)(x − e). Bereken a met het punt A.'],scene:beeld,
    steps:[{t:'Lees de nulpunten af',tussen:true,type:'getal',paar:true,hint:'Waar snijdt de grafiek de x-as?',velden:[{l:'x =',a:d},{l:'of x =',a:e}],tip:'Kijk naar de punten op de x-as.',uit:`De nulpunten zijn ${nl(d)} en ${nl(e)}.`},
      {t:'Kies de goede vorm',tussen:true,type:'keuze',hint:'Een nulpunt bij x = 3 geeft het haakje (x − 3).',opts:hussel([{t:nulSym(d,e),ok:true},{t:nulSym(-d,-e),f:'Let op de tekens. Bij x = 3 hoort (x − 3): dat haakje is 0 als x = 3.'}])},
      {t:'Bereken a',type:'getal',hint:`Vul het punt A${pt(px,py)} in: ${nl(py)} = a · (${nl(px)} − ${nl(d)}) · (${nl(px)} − ${nl(e)}).`.replace(/− −/g,'+ '),velden:[{l:'a',a}],
        diag:[[-a,'Kijk nog eens naar het teken. Is het een dal- of een bergparabool?'],[1,'Reken a uit met het punt A. Dan weet je hoe breed de parabool is.']].filter(x=>Math.abs(x[0]-a)>1e-9),
        tip:`Reken eerst (${nl(px)} − ${nl(d)}) · (${nl(px)} − ${nl(e)}) uit. Deel ${nl(py)} daardoor.`.replace(/− −/g,'+ '),uit:`${nl(py)} = a · ${nl((px-d)*(px-e))}, dus a = ${nl(a)}. De formule is ${fx}.`}],
    res:`Opgesteld: ${fx}`};
}
function vOpstellenTop(){
  const a=kies(A_MET_HALF),p=rnd(-5,5),q=rnd(-6,6),f=t=>a*(t-p)**2+q,fx=fTop(a,p,q,'y');
  if(Math.random()<.4){
    const re=rnd(-5,5)||3,om=rnd(-6,6)||-4,wr=re>0?`${re} naar rechts`:`${-re} naar links`,wo=om>0?`${om} omhoog`:`${-om} omlaag`,juist=fTop(a,re,om,'y'),v=venster([[re,om],[0,0],[re,om+a*4]]);
    return {tag:'verschuiven',ask:`De grafiek van ${fTop(a,0,0,'y')} wordt ${wr} en ${wo} geschoven.`,big:'Welke formule hoort bij de nieuwe grafiek?',cap:['Verschuiven','x naar rechts: (x − …)². Omhoog: + … achteraan.'],
      scene:fa=>fa>=1?grafiek({v,f:[{f:t=>a*t*t,cls:'g-spook'},{f:t=>a*(t-re)**2+om}],punten:[{x:0,y:0},{x:re,y:om,t:'top '+pt(re,om),cls:'top'}]}):grafiek({v,f:[{f:t=>a*t*t,cls:'g-spook'}],punten:[{x:0,y:0,t:'top (0, 0)'}],titel:fTop(a,0,0,'y')}),
      steps:[{t:'Kies de formule',type:'keuze',hint:'De nieuwe top is het punt waar de oude top (0, 0) naartoe schuift.',
        opts:hussel([{t:juist,ok:true},{t:fTop(a,-re,om,'y'),f:`Naar ${re>0?'rechts':'links'} schuiven geeft (x ${re>0?'−':'+'} ${Math.abs(re)})²: dat haakje is 0 bij x = ${re}.`},{t:fTop(a,om,re,'y'),f:'Je hebt links-rechts en omhoog-omlaag omgewisseld.'},{t:fTop(a,-re,-om,'y'),f:'Beide tekens zijn omgedraaid. Omhoog is plus; rechts is min in het haakje.'}].filter((o,i,arr)=>arr.findIndex(x=>x.t===o.t)===i))}],
      res:`Verschoven: ${juist}`};}
  let px=p+kies([-2,-1,1,2]);if(Math.abs(f(px))>20)px=p+(px>p?1:-1);const py=f(px),v=venster([[p,q],[px,py],[2*p-px,py]]);
  return {tag:'formule opstellen (top)',ask:'De parabool heeft de gegeven top en gaat door A.',big:'Stel de formule op.',cap:['Opstellen met de top','y = a(x − p)² + q. Bereken a met het punt A.'],
    scene:()=>grafiek({v,f:[{f}],punten:[{x:p,y:q,t:'top '+pt(p,q),cls:'top'},{x:px,y:py,t:'A'+pt(px,py)}],alt:'Parabool met top en punt A'}),
    steps:[{t:'Lees de top af',tussen:true,type:'getal',hint:'Bij de top (p, q) hoort y = a(x − p)² + q.',velden:[{l:'p',a:p},{l:'q',a:q}],tip:'p is de x van de top, q is de y.',uit:`p = ${nl(p)} en q = ${nl(q)}, dus ${topSym(p,q)}`},
      {t:'Bereken a',type:'getal',hint:`Vul A${pt(px,py)} in: ${nl(py)} = a · (${nl(px)} − ${nl(p)})² + ${nl(q)}.`.replace(/− −/g,'+ ').replace(/\+ −/g,'− '),velden:[{l:'a',a}],
        diag:[[-a,'Kijk nog eens naar het teken. Ligt A boven of onder de top?'],[(py)/((px-p)**2),`Haal eerst q = ${nl(q)} van beide kanten af.`]].filter(x=>Math.abs(x[0]-a)>1e-9),
        tip:`${nl(py)} − ${nl(q)} = a · ${nl((px-p)**2)}. Deel dan.`.replace(/− −/g,'+ '),uit:`${nl(py-q)} = a · ${nl((px-p)**2)}, dus a = ${nl(a)}. De formule is ${fx}.`}],
    res:`Opgesteld: ${fx}`};
}
/* ---------- vmbo: tabel invullen en de top aflezen ---------- */
function vTabel(){
  const a=kies([1,-1,2,-2]),xt=rnd(-2,2),q=rnd(-6,6),b=-2*a*xt,c=a*xt*xt+q,f=t=>a*t*t+b*t+c,fx=fStd(a,b,c,'y');
  const xs=[-3,-2,-1,0,1,2,3].map(d=>xt+d),ys=xs.map(f);
  const i1=kies([4,5,6]),i2=kies([0,1,2]),x1=xs[i1],x2=xs[i2];
  const rij=ys.map((y,i)=>i===i1||i===i2?null:y);
  const reken=x=>`${nl(a)} · (${nl(x)})² ${b<0?'−':'+'} ${nl(Math.abs(b))} · (${nl(x)}) ${c<0?'−':'+'} ${nl(Math.abs(c))}`;
  const fout=x=>[[-a*x*x+b*x+c,`Let op: (${nl(x)})² = ${nl(x*x)}. Een kwadraat is nooit negatief.`],[a*x*x-b*x+c,`Let op het teken van ${nl(b)} · ${nl(x)}.`]].filter(d=>Math.abs(d[0]-f(x))>1e-9);
  const v=venster(xs.map((x,i)=>[x,ys[i]]));
  return {tag:'tabel en top',ask:`Gegeven is de formule ${fx}.`,big:'Vul de tabel aan en lees de top af.',cap:[fx,'Vul de x in de formule in. Kijk dan waar de tabel symmetrisch is.'],
    tabel:{rijen:[['x',...xs],['y',...rij]]},
    scene:fa=>fa>=2?grafiek({v,titel:fx,f:[{f}],symas:fa>=4?xt:undefined,punten:xs.map((x,i)=>({x,y:ys[i],zonderStip:false,t:i===3&&fa>=4?'top '+pt(xt,q):''}))}):leegBeeld(v,fx),
    steps:[{t:`Bereken y bij x = ${nl(x1)}`,type:'getal',hint:`Vul x = ${nl(x1)} in. Eerst het kwadraat, dan keer, dan plus en min.`,velden:[{l:'y =',a:f(x1)}],diag:fout(x1),tip:`Reken uit: ${reken(x1)}.`,uit:`Bij x = ${nl(x1)} is y = ${nl(f(x1))}.`},
      {t:`Bereken y bij x = ${nl(x2)}`,tussen:true,type:'getal',hint:`Vul x = ${nl(x2)} in. Of gebruik de symmetrie: zoek een x met dezelfde y.`,velden:[{l:'y =',a:f(x2)}],diag:fout(x2),tip:`Reken uit: ${reken(x2)}.`,uit:`Bij x = ${nl(x2)} is y = ${nl(f(x2))}.`},
      dalberg(a,false),
      {t:'Lees de top af',type:'getal',hint:`De tabel is symmetrisch om de top. Bij een ${a>0?'dal':'berg'}parabool is y daar het ${a>0?'kleinst':'grootst'}.`,velden:[{l:'x-top =',a:xt},{l:'y-top =',a:q}],
        diagFn:w=>w[0]===xt&&w[1]!==q?'De x klopt. Lees de y af in dezelfde kolom.':'',tip:`Zoek de kolom waar links en rechts dezelfde getallen staan: x = ${nl(xt)}.`,uit:`De top is ${pt(xt,q)}.`}],
    res:`${fx}: top ${pt(xt,q)}`};
}

/* ---------- vwo: werken met een parameter ---------- */
const kwadr=(a,mid,eind)=>`f(x) = ${coef(a)}x²${mid}${eind}`;
const plusmin=(k,txt)=>k===0?'':(k<0?' − ':' + ')+(Math.abs(k)===1&&txt?'':nl(Math.abs(k)))+txt;
function vParameter(){
  const soort=kies(['symas','raakt','punt','opl']);
  if(soort==='symas'){
    const a=kies([1,-1,2,-2]),k=kies([-3,-2,-1,1,2,3]),c=rnd(-5,5),p=-2*a*k,fx=kwadr(a,' + px',plusmin(c,'')),f=t=>a*t*t+p*t+c;
    const v=venster([[k,f(k)],[k-3,f(k-3)],[k+3,f(k+3)]]);
    return {tag:'parameter',ask:`Gegeven is ${fx}. Hierin is p een getal dat je nog niet weet: een parameter.`,big:`Voor welke p ligt de top op de lijn x = ${nl(k)}?`,cap:[fx,'Schrijf de x van de top op met p erin.'],
      scene:fa=>fa>=2?grafiek({v,titel:fStd(a,p,c),f:[{f}],symas:k,punten:[{x:k,y:f(k),t:'top '+pt(k,f(k)),cls:'top'}]}):leegBeeld(v,fx),
      steps:[{t:'De x van de top',type:'keuze',tussen:true,hint:'x-top = −b : 2a. Hier is b = p.',opts:hussel([{t:`x-top = −p : ${nl(2*a)}`,ok:true},{t:`x-top = p : ${nl(2*a)}`,f:'Je vergeet het minteken in −b : 2a.'},{t:`x-top = −p : ${nl(a)}`,f:'Deel door 2a, niet door a.'}])},
        {t:'Bereken p',type:'getal',hint:`Los op: −p : ${nl(2*a)} = ${nl(k)}.`,velden:[{l:'p =',a:p}],diag:[[-p,'Let op het minteken.'],[p/2,`Vermenigvuldig met ${nl(2*a)}.`],[-2*k,'Neem a mee: x-top = −p : 2a.']].filter(d=>d[0]!==p),
          tip:`−p = ${nl(k)} · ${nl(2*a)} = ${nl(2*a*k)}, dus p = ${nl(p)}.`,uit:`p = ${nl(p)}. Dan is ${fStd(a,p,c)}.`}],
      res:`top op x = ${nl(k)} bij p = ${nl(p)}`};
  }
  if(soort==='raakt'){
    const a=kies([1,-1,2]),xt=kies([-3,-2,-1,1,2,3]),b=-2*a*xt,rest=a*xt*xt+b*xt,p=-rest,fx=kwadr(a,plusmin(b,'x'),' + p'),f=t=>a*t*t+b*t+p;
    const v=venster([[xt,0],[xt-3,f(xt-3)],[xt+3,f(xt+3)]]);
    return {tag:'parameter',ask:`Gegeven is ${fx}. Hierin is p een parameter.`,big:'Voor welke p raakt de grafiek de x-as?',cap:[fx,'Raakt de grafiek de x-as, dan ligt de top óp de x-as.'],
      scene:fa=>fa>=3?grafiek({v,titel:fStd(a,b,p),f:[{f}],symas:xt,punten:[{x:xt,y:0,t:'top '+pt(xt,0),cls:'top'}]}):leegBeeld(v,fx),
      steps:[{t:'Bereken de x van de top',tussen:true,type:'getal',hint:'x-top = −b : 2a. De p doet hier niet mee.',velden:[{l:'x-top =',a:xt}],diag:[[-xt,'Let op het minteken in −b : 2a.']],tip:`x-top = ${nl(-b)} : ${nl(2*a)} = ${nl(xt)}.`,uit:`x-top = ${nl(xt)}`},
        {t:`Vul x = ${nl(xt)} in`,tussen:true,type:'getal',hint:`Reken ${nl(a)} · (${nl(xt)})² ${b<0?'−':'+'} ${nl(Math.abs(b))} · (${nl(xt)}) uit. De p blijft staan.`,velden:[{l:`f(${nl(xt)}) = … + p`,a:rest}],tip:`${nl(a*xt*xt)} ${b*xt<0?'−':'+'} ${nl(Math.abs(b*xt))} = ${nl(rest)}.`,uit:`y-top = ${nl(rest)} + p`},
        {t:'Bereken p',type:'getal',hint:'De top ligt op de x-as: de y van de top is 0.',velden:[{l:'p =',a:p}],diag:[[rest,'Los op: … + p = 0. Dan is p het tegengestelde.']].filter(d=>d[0]!==p),tip:`${nl(rest)} + p = 0, dus p = ${nl(p)}.`,uit:`p = ${nl(p)}: de top ${pt(xt,0)} ligt op de x-as.`}],
      res:`raakt de x-as bij p = ${nl(p)}`};
  }
  if(soort==='punt'){
    const r=kies([-2,-1,1,2,3]),p=rnd(-5,5)||2,c=rnd(-6,6),s=r*r+p*r+c,fx=kwadr(1,' + px',plusmin(c,'')),f=t=>t*t+p*t+c;
    const v=venster([[r,s],[-p/2,f(-p/2)],[0,c]]);
    return {tag:'parameter',ask:`Gegeven is ${fx}. Hierin is p een parameter.`,big:`De grafiek gaat door A${pt(r,s)}. Bereken p.`,cap:[fx,'Vul de coördinaten van A in. Dan houd je een vergelijking met p over.'],
      scene:fa=>fa>=2?grafiek({v,titel:fStd(1,p,c),f:[{f}],punten:[{x:r,y:s,t:'A'+pt(r,s)}]}):leegBeeld(v,fx),
      steps:[{t:'Vul A in',tussen:true,type:'getal',hint:`Vul x = ${nl(r)} en y = ${nl(s)} in. Zet alles zonder p aan de andere kant.`,velden:[{l:`${nl(r)}p =`,a:s-r*r-c}],diag:[[s+r*r-c,`(${nl(r)})² = ${nl(r*r)}. Trek dat af.`]].filter(d=>d[0]!==s-r*r-c),
          tip:`${nl(s)} = ${nl(r*r)} + ${nl(r)}p ${c<0?'−':'+'} ${nl(Math.abs(c))}, dus ${nl(r)}p = ${nl(s-r*r-c)}.`,uit:`${nl(r)}p = ${nl(s-r*r-c)}`},
        {t:'Bereken p',type:'getal',hint:`Deel door ${nl(r)}.`,velden:[{l:'p =',a:p}],diag:[[-p,'Let op het teken als je deelt.']].filter(d=>d[0]!==p),tip:`p = ${nl(s-r*r-c)} : ${nl(r)} = ${nl(p)}.`,uit:`p = ${nl(p)}. De formule is ${fStd(1,p,c)}.`}],
      res:`door A${pt(r,s)} bij p = ${nl(p)}`};
  }
  const m=kies([-3,-2,-1,1,2,3]),geval=kies(['geen','een','twee']),lijn=`(x ${m>0?'−':'+'} ${nl(Math.abs(m))})² = p`;
  const pv=geval==='geen'?-4:geval==='een'?0:4,f=t=>(t-m)**2,v=venster([[m,0],[m-3,9],[m+3,9],[m,-5]]);
  return {tag:'parameter',ask:`De vergelijking ${lijn} heeft een parameter p.`,big:`Voor welke p heeft de vergelijking ${geval==='geen'?'geen oplossingen':geval==='een'?'precies één oplossing':'twee oplossingen'}?`,
    cap:[`y = (x ${m>0?'−':'+'} ${nl(Math.abs(m))})² en y = p`,'Een kwadraat is nooit negatief. Kijk waar de lijn y = p de parabool snijdt.'],
    scene:fa=>grafiek({v,f:[{f}],hlijn:fa>=1?[{y:pv,t:'y = p'}]:[],punten:[{x:m,y:0,t:'top '+pt(m,0),cls:'top'}]}),
    steps:[{t:'Kies de waarden van p',type:'keuze',hint:'De parabool heeft zijn laagste punt op y = 0. Schuif in gedachten een lijn y = p omhoog en omlaag.',
      opts:[{t:'p < 0',ok:geval==='geen',f:geval==='geen'?'':'Bij p < 0 snijdt de lijn de parabool niet: dan zijn er geen oplossingen.'},{t:'p = 0',ok:geval==='een',f:geval==='een'?'':'Bij p = 0 raakt de lijn de top: precies één oplossing.'},{t:'p > 0',ok:geval==='twee',f:geval==='twee'?'':'Bij p > 0 snijdt de lijn de parabool twee keer: twee oplossingen.'}]}],
    res:`${geval==='geen'?'geen oplossingen bij p < 0':geval==='een'?'één oplossing bij p = 0':'twee oplossingen bij p > 0'}`};
}

/* ---------- vmbo-TL: kwadratisch verband in een context (4 TL: 2.2, 4.5, 7O) ---------- */
function vContext(){
  if(Math.random()<.5){
    const a=-kies([0.004,0.005,0.008,0.01]),b=kies([0.48,0.6,0.62,0.8]),f=x=>a*x*x+b*x,xt=-b/(2*a),w=Math.round(-b/a),hx=Math.round(xt);
    const best=[hx-1,hx,hx+1].reduce((m,x)=>f(x)>f(m)?x:m,hx),v={x0:0,x1:w,y0:0,y1:Math.ceil(f(xt)*1.3/5)*5,xnaam:'a (m)',ynaam:'h (m)'};
    const fx=`h = ${nl(a)}a² + ${nl(b)}a`.replace('= -','= −');
    return {tag:'boogbrug',ask:`Een boogbrug heeft de vorm van een parabool met de formule ${fx}. Hierin is h de hoogte en a de afstand vanaf de linkerkant, allebei in meter.`,big:'Hoeveel meter vanaf de linkerkant is de brug het hoogst? Rond af op hele meters.',cap:['Boogbrug','Het hoogste punt ligt in het midden tussen de twee voeten van de brug.'],
      scene:fa=>grafiek({v,titel:fx.replace(/a/g,'a'),f:[{f,van:0,tot:w}],punten:fa>=2?[{x:best,y:f(best),t:`a = ${best}`,cls:'top'}]:[],alt:'Boogbrug als bergparabool'}),
      steps:[{t:'Waar staat de brug weer op de grond?',tussen:true,type:'getal',hint:`h = 0 bij a = 0 en bij a = ${nl(-b)} : ${nl(a)}. Rond af op hele meters.`,velden:[{l:'a =',a:w,tol:.51}],tip:`${nl(b)} : ${nl(-a)} = ${nl(Math.round(-b/a*10)/10)}`,uit:`De brug is ongeveer ${w} m breed.`},
        {t:'Het hoogste punt',type:'getal',hint:`Probeer hele getallen rond het midden (${nl(Math.round(-b/a*5)/10)}). Bij welke a is h het grootst?`,velden:[{l:'a =',a:best}],diag:[[best-1,'Vergelijk de hoogte met die bij de buren: één verder is nog hoger.'],[best+1,'Vergelijk de hoogte met die bij de buren: één eerder is nog hoger.']],
          tip:`a = ${best-1}: h = ${nl(Math.round(f(best-1)*1000)/1000)} · a = ${best}: h = ${nl(Math.round(f(best)*1000)/1000)} · a = ${best+1}: h = ${nl(Math.round(f(best+1)*1000)/1000)}`,uit:`Het hoogst op ${best} m: h ≈ ${nl(Math.round(f(best)*10)/10)} m.`}],
      res:`hoogste punt bij a = ${best}`};
  }
  const v0=kies([15,20,25]),h0=kies([0,1,2]),X=kies([5,8,10,12]),f=t=>-5*t*t+v0*t+h0;
  let best=0,bd=1e9;for(let t=0;t<=v0/10;t=Math.round((t+.1)*10)/10){const d=Math.abs(f(t)-X);if(d<bd){bd=d;best=t;}}
  const fx=`h = −5t² + ${v0}t${h0?' + '+h0:''}`,v={x0:0,x1:Math.ceil((v0+Math.sqrt(v0*v0+20*h0))/10),y0:0,y1:Math.ceil(f(v0/10)*1.2/5)*5,xnaam:'t (s)',ynaam:'h (m)'};
  return {tag:'baan van een bal',ask:`Een bal wordt omhoog getrapt. De hoogte is ${fx} (h in meter, t in seconden).`,big:`Wanneer is de bal voor het eerst op ${X} meter hoogte? Geef je antwoord in één decimaal.`,cap:['Baan van een bal','De bal komt twee keer op deze hoogte: op weg omhoog en op weg omlaag. Hier zoek je de eerste keer.'],
    scene:fa=>grafiek({v,titel:fx,f:[{f,van:0,tot:v.x1}],hlijn:[{y:X,t:`${X} m`}],punten:fa>=2?[{x:best,y:f(best),t:`t ≈ ${nl(best)}`,cls:'top'}]:[],alt:'Baan van de bal'}),
    steps:[{t:'Probeer t = 1',tussen:true,type:'getal',hint:'Vul t = 1 in.',velden:[{l:'h =',a:f(1)}],uit:`t = 1 geeft h = ${nl(f(1))}: ${f(1)>X?'al hoger':'nog lager'} dan ${X}.`},
      {t:'Inklemmen',type:'getal',hint:`Probeer t = 0,1, 0,2, … Kies de t waarbij h het dichtst bij ${X} ligt.`,velden:[{l:'t =',a:best,tol:.049,toon:nl(best)}],
        diag:[[Math.round((best-.1)*10)/10,'Bijna: kijk welke waarde het dichtst bij uitkomt.'],[Math.round((best+.1)*10)/10,'Bijna: kijk welke waarde het dichtst bij uitkomt.']],
        tip:`t = ${nl(best)} geeft h = ${nl(Math.round(f(best)*100)/100)}.`,uit:`Na ongeveer ${nl(best)} s.`}],
    res:`${fx}: h = ${X} bij t ≈ ${nl(best)}`};
}

const LEVELS=[
  {id:1,title:'Functiewaarden',ex:'f(−3): eerst (−3)² = 9',desc:'Vul een x in en bereken f(x). Ligt een punt op de grafiek?',maak:vFunctiewaarde},
  {id:10,niv:['vmbo'],title:'Tabel en top aflezen',ex:'de tabel is symmetrisch om de top',desc:'Vul de tabel aan met de formule. Lees de top af uit de tabel.',maak:vTabel},
  {id:2,title:'Dal of berg, snijpunt y-as',ex:'a > 0: dal · f(0) = c',desc:'Herken de grafiek aan het teken van a en het snijpunt met de y-as.',maak:vVorm},
  {id:3,niv:['havo','vwo'],title:'Top van ax² + bx + c',ex:'x-top = −b : 2a',desc:'Bereken de coördinaten van de top.',maak:vTopStd},
  {id:4,niv:['havo','vwo'],title:'Nulpuntvorm a(x − d)(x − e)',ex:'nulpunten d en e, top in het midden',desc:'Bereken de snijpunten met de x-as en de top.',maak:vNulvorm},
  {id:5,niv:['havo','vwo'],title:'Topvorm a(x − p)² + q',ex:'top (p, q)',desc:'Lees de top af, schets de grafiek en bereken het snijpunt met de y-as.',maak:vTopvorm},
  {id:6,niv:['havo','vwo'],title:'Formule opstellen met nulpunten',ex:'y = a(x − d)(x − e), dan a',desc:'Lees de nulpunten af en bereken a met een punt.',maak:vOpstellenNul},
  {id:7,niv:['havo','vwo'],title:'Formule opstellen met de top',ex:'y = a(x − p)² + q, dan a',desc:'Een verschoven parabool: lees de top af en bereken a.',maak:vOpstellenTop},
  {id:8,niv:['havo','vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vFunctiewaarde,vVorm,vTopStd,vNulvorm,vTopvorm,vOpstellenNul,vOpstellenTop])()},
  {id:9,niv:['vwo'],title:'Werken met een parameter',ex:'top op x = 2: −p : 2 = 2',desc:'Een formule met een onbekend getal p. Bereken p zo dat de grafiek past.',maak:vParameter},
  {id:12,niv:['vmbo'],title:'Parabool in een context',ex:'boogbrug · baan van een bal',desc:'Zoek het hoogste punt of een hoogte met proberen en inklemmen.',maak:vContext},
  {id:11,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Functiewaarden, tabel en top, dal of berg door elkaar.',maak:()=>kies([vFunctiewaarde,vTabel,vVorm,vContext])()},
];
const startBeeld=()=>grafiek({v:VAST,titel:'f(x) = x² − 2x − 3',f:[{f:t=>t*t-2*t-3}],symas:1,punten:[{x:1,y:-4,t:'top (1, −4)',cls:'top'}]});
/* ---------- Vrij proberen ---------- */
// De parabool zelf is a, b, c. De nulpunten (d, e) en de top (p, q) rekenen we daaruit.
const VORM={top:'Topvorm',nul:'Nulpuntvorm',std:'ax² + bx + c'};
let F=Object.assign({vorm:'top',a:1,b:-2,c:-3,d:-1,e:3,groot:false,toon:{top:true,nul:true,yas:true,sym:true,x2:false}},lees('vrij',{}));
F.toon=Object.assign({top:true,nul:true,yas:true,sym:true,x2:false},F.toon||{});
const disc=()=>F.b*F.b-4*F.a*F.c;
const topPQ=()=>F.a?[-F.b/(2*F.a),F.c-F.b*F.b/(4*F.a)]:[null,null];
function nulpunten(){if(!F.a)return F.b?[-F.c/F.b]:[];const D=disc();if(D<-1e-9)return [];if(Math.abs(D)<1e-9)return [-F.b/(2*F.a)];const w=Math.sqrt(D);return [(-F.b-w)/(2*F.a),(-F.b+w)/(2*F.a)].sort((x,y)=>x-y);}
const isHeel=x=>Math.abs(x-Math.round(x))<1e-9;
function zetStd(a,b,c){F.a=a;F.b=b;F.c=c;const n=nulpunten();if(n.length===2){F.d=n[0];F.e=n[1];}else if(n.length===1){F.d=F.e=n[0];}}
function vrijScene(){
  const v=F.groot?GROOT:VAST,f=t=>F.a*t*t+F.b*t+F.c,[p,q]=topPQ(),n=nulpunten(),pts=[],handles=[];
  if(F.a&&F.toon.top)pts.push({x:p,y:q,t:'top '+pt(r2(p),r2(q)),cls:'top'});
  if(F.toon.nul)n.forEach(x=>pts.push({x,y:0,t:pt(r2(x),0),plaats:'onder'}));
  if(F.toon.yas)pts.push({x:0,y:F.c,t:pt(0,r2(F.c))});
  if(F.vorm==='top'&&F.a)handles.push({k:'top',x:p,y:q,naam:'Top'});
  if(F.vorm==='nul'&&n.length){handles.push({k:'d',x:F.d,y:0,naam:'Nulpunt'});if(F.e!==F.d)handles.push({k:'e',x:F.e,y:0,naam:'Ander nulpunt'});}
  if(F.vorm==='std')handles.push({k:'c',x:0,y:F.c,naam:'Snijpunt met de y-as'});
  return grafiek({v,f:[...(F.toon.x2?[{f:t=>t*t,cls:'g-spook'}]:[]),{f}],symas:F.a&&F.toon.sym?p:null,punten:pts.map(x=>handles.some(h=>Math.abs(h.x-x.x)<1e-9&&Math.abs(h.y-x.y)<1e-9)?{...x,zonderStip:true}:x),
    handles,alt:`Grafiek van ${fStd(F.a,F.b,F.c)}`});
}
function vormen(){
  const [p,q]=topPQ(),n=nulpunten();
  const nulTxt=!F.a?'–':n.length===0?'bestaat niet: de parabool snijdt de x-as niet':n.length===1?fNul(F.a,n[0],n[0]):(n.every(isHeel)?fNul(F.a,Math.round(n[0]),Math.round(n[1])):`≈ ${fNul(F.a,r2(n[0]),r2(n[1]))}`);
  return {std:fStd(F.a,F.b,F.c),top:F.a?fTop(F.a,r2(p),r2(q)):'–',nul:nulTxt};
}
function vrijTabel(){
  const [p,q]=topPQ(),n=nulpunten(),vm=vormen(),rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(!F.a)return rw('a = 0','Geen parabool maar een rechte lijn: '+esc(fStd(0,F.b,F.c)));
  return rw('ax² + bx + c',esc(vm.std))+rw('topvorm',esc(vm.top))+rw('nulpuntvorm',esc(vm.nul))
    +rw('vorm',`${F.a>0?'dalparabool (∪), de top is het laagste punt':'bergparabool (∩), de top is het hoogste punt'}; ${Math.abs(F.a)>1?'smaller':Math.abs(F.a)<1?'breder':'even breed'} dan y = x²`)
    +rw('top',`${pt(r2(p),r2(q))}, symmetrieas x = ${nl(r2(p))}`)
    +rw('snijpunten x-as',n.length?n.map(x=>pt(r2(x),0)).join(' en ')+(n.every(isHeel)?'':' (afgerond)'):'geen')
    +rw('snijpunt y-as',pt(0,r2(F.c)));
}
function vrijBeeld(){
  toon(vrijScene());bewaar('vrij',F);
  const vm=vormen();$('#vform').textContent=F.vorm==='top'?(F.a?vm.top:fStd(0,F.b,F.c)):F.vorm==='nul'?(nulpunten().length===2||nulpunten().length===1?vm.nul:'geen nulpuntvorm'):vm.std;
  $('#vtab').innerHTML=vrijTabel();
  TK={get:k=>k==='top'?topPQ().map(r2):k==='d'?[F.d,0]:k==='e'?[F.e,0]:[0,F.c],alleenX:{d:true,e:true},alleenY:{c:true},
    zet:(k,x,y)=>{if(k==='top')zetStd(F.a,-2*F.a*x,F.a*x*x+y);else if(k==='c')zetStd(F.a,F.b,y);else{if(k==='d')F.d=x;else F.e=x;zetStd(F.a,-F.a*(F.d+F.e),F.a*F.d*F.e);}syncSchuiven();vrijBeeld();}};
  caption(VORM[F.vorm],F.vorm==='top'?'Sleep de top of verander a, p en q.':F.vorm==='nul'?'Sleep de nulpunten of verander a, d en e.':'Sleep het snijpunt met de y-as of verander a, b en c.');
}
function schuifWaarden(){const [p,q]=topPQ();return {a:F.a,b:F.b,c:F.c,d:F.d,e:F.e,p:r2(p??0),q:r2(q??0)};}
function syncSchuiven(){const w=schuifWaarden();Object.keys(w).forEach(k=>{const s=$('#s_'+k);if(s&&document.activeElement!==s){s.value=w[k];}const o=$('#o_'+k);if(o)o.textContent=nl(w[k]);});}
function renderVrij(){
  const w=schuifWaarden(),n=nulpunten();
  if(F.vorm==='nul'&&F.a&&!n.length){F.d=-1;F.e=3;zetStd(F.a,-F.a*(F.d+F.e),F.a*F.d*F.e);}
  if(F.vorm==='top'&&!F.a){F.a=1;}
  const sch=F.vorm==='top'?schuif('a','a',-3,3,.5,w.a)+schuif('p','p',-10,10,1,Math.round(w.p))+schuif('q','q',-12,12,1,Math.round(w.q))
    :F.vorm==='nul'?schuif('a','a',-3,3,.5,w.a)+schuif('d','d',-10,10,1,Math.round(F.d))+schuif('e','e',-10,10,1,Math.round(F.e))
    :schuif('a','a',-3,3,.5,w.a)+schuif('b','b',-12,12,1,Math.round(w.b))+schuif('c','c',-15,15,1,Math.round(w.c));
  if(F.vorm!=='std'){const W=schuifWaarden();if(F.vorm==='top'){const p=Math.round(W.p),q=Math.round(W.q);zetStd(F.a,-2*F.a*p,F.a*p*p+q);}else{F.d=Math.round(F.d);F.e=Math.round(F.e);zetStd(F.a,-F.a*(F.d+F.e),F.a*F.d*F.e);}}
  else zetStd(F.a,Math.round(F.b),Math.round(F.c));
  $('#left').innerHTML=`<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Hoe werkt het?"><span aria-hidden="true">?</span></summary><div><p>Verschuif de schuifjes of sleep het groene punt in de grafiek. Met het toetsenbord: Tab naar het punt en dan de pijltjes.</p><p>Wissel van vorm: het blijft dezelfde parabool, alleen anders opgeschreven.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies hoe je de formule schrijft en verander de getallen. Kijk wat er met de grafiek gebeurt.</p>
    <div class="pick"><h3>Kies de vorm van de formule</h3><span class="seg" role="group" aria-label="Vorm van de formule">${Object.entries(VORM).map(([k,t])=>`<button type="button" data-vorm="${k}" aria-pressed="${F.vorm===k}">${t}</button>`).join('')}</span>
      <p class="formule" id="vform" aria-live="polite"></p></div>
    ${sch}
    <div class="actions">${[['top','Top'],['nul','Nulpunten'],['yas','Snijpunt y-as'],['sym','Symmetrieas'],['x2','y = x² erbij']].map(([k,t])=>`<button type="button" class="chipbtn" data-toon="${k}" aria-pressed="${F.toon[k]}">${t}</button>`).join('')}
      <button type="button" class="chipbtn" id="vgroot" aria-pressed="${F.groot}">Groter venster</button></div>
    <div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-vorm]').forEach(b=>b.onclick=()=>{F.vorm=b.dataset.vorm;renderVrij();$(`[data-vorm="${F.vorm}"]`).focus();});
  $('#left').querySelectorAll('[data-toon]').forEach(b=>b.onclick=()=>{const k=b.dataset.toon;F.toon[k]=!F.toon[k];b.setAttribute('aria-pressed',String(F.toon[k]));vrijBeeld();});
  $('#vgroot').onclick=()=>{F.groot=!F.groot;$('#vgroot').setAttribute('aria-pressed',String(F.groot));vrijBeeld();};
  $('#vreset').onclick=()=>{F.a=1;zetStd(1,-2,-3);F.d=-1;F.e=3;renderVrij();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{
    const k=s.id.slice(2),x=+s.value,W=schuifWaarden();$('#o_'+k).textContent=nl(x);
    if(F.vorm==='top'){const a=k==='a'?x:F.a,p=k==='p'?x:Math.round(W.p),q=k==='q'?x:Math.round(W.q);zetStd(a,-2*a*p,a*p*p+q);}
    else if(F.vorm==='nul'){if(k==='d')F.d=x;if(k==='e')F.e=x;const a=k==='a'?x:F.a;zetStd(a,-a*(F.d+F.e),a*F.d*F.e);}
    else zetStd(k==='a'?x:F.a,k==='b'?x:F.b,k==='c'?x:F.c);
    vrijBeeld();});
  vrijBeeld();
}

/* ---------- Uitleg: stap voor stap ---------- */
const g1=t=>t*t-2*t-3;
const WALKS=[
  {n:'Functiewaarden',s:[
    {id:'functie',t:'Een functie',p:'Bij <b>f(x) = x² − 2x − 3</b> hoort bij elke x één uitkomst. Die uitkomst heet de <b>functiewaarde</b>. Je schrijft f(4) voor de uitkomst bij x = 4.',sc:()=>grafiek({v:VAST,titel:'f(x) = x² − 2x − 3',f:[{f:g1}]})},
    {id:'invullen',t:'Invullen',p:'f(−2) = (−2)² − 2 · (−2) − 3. Reken eerst het kwadraat uit: <b>(−2)² = 4</b>, want min keer min is plus. Dan −2 · (−2) = +4. Dus f(−2) = 4 + 4 − 3 = <b>5</b>.',sc:()=>grafiek({v:VAST,titel:'f(x) = x² − 2x − 3',f:[{f:g1}],punten:[{x:-2,y:5,t:'(−2, 5)'}]})},
    {id:'min-x2',t:'Pas op met −x²',p:'Bij f(x) = <b>−x²</b> + 4 is f(3) = −(3²) + 4 = −9 + 4 = −5. Eerst kwadrateren, dan pas de min. Op de rekenmachine: gebruik haakjes, (−3)² is iets anders dan −3².',sc:()=>grafiek({v:VAST,titel:'f(x) = −x² + 4',f:[{f:t=>-t*t+4}],punten:[{x:3,y:-5,t:'(3, −5)'}]})}]},
  {n:'Dal of berg',s:[
    {id:'dal',t:'Dalparabool',p:'De grafiek van een kwadratische functie heet een <b>parabool</b>. Is het getal <b>a</b> voor x² positief, dan gaan de benen omhoog: een <b>dalparabool</b>. De top is dan het laagste punt.',sc:()=>grafiek({v:VAST,titel:'f(x) = x² − 2x − 3',f:[{f:g1}],symas:1,punten:[{x:1,y:-4,t:'top (1, −4)',cls:'top'}]})},
    {id:'berg',t:'Bergparabool',p:'Is a negatief, dan gaan de benen naar beneden: een <b>bergparabool</b>. De top is het hoogste punt.',sc:()=>grafiek({v:VAST,titel:'g(x) = −x² + 4',f:[{f:t=>-t*t+4}],symas:0,punten:[{x:0,y:4,t:'top (0, 4)',cls:'top'}]})},
    {id:'snij-y',t:'Snijpunt met de y-as',p:'Op de y-as is x = 0. Bij f(x) = ax² + bx + c blijft dan alleen <b>c</b> over. f(x) = x² − 2x − 3 snijdt de y-as in <b>(0, −3)</b>.',sc:()=>grafiek({v:VAST,titel:'f(x) = x² − 2x − 3',f:[{f:g1}],punten:[{x:0,y:-3,t:'(0, −3)'}]})},
    {id:'smal-breed',t:'Smal of breed',p:'Hoe groter a (zonder het teken), hoe <b>smaller</b> de parabool. Bij a = 2 is hij smaller dan y = x², bij a = 0,5 breder. De stippellijn is y = x².',sc:()=>grafiek({v:VAST,f:[{f:t=>t*t,cls:'g-spook'},{f:t=>2*t*t},{f:t=>.5*t*t,cls:'g-f2'}],letters:[{x:2.6,y:9,t:'a = 2',kleur:'var(--green)'},{x:6.2,y:6,t:'a = 0,5',kleur:'#b45309'}],alt:'Parabolen met a = 1, 2 en 0,5'})}]},
  {n:'Top berekenen',s:[
    {id:'top-formule',t:'De formule',p:'Bij f(x) = ax² + bx + c ligt de top bij <b>x-top = −b : 2a</b>. Neem het teken van b mee.',sc:()=>leegBeeld(venster([[2,-5],[0,3]]),'f(x) = 2x² − 8x + 3')},
    {id:'top-x',t:'x van de top',p:'Bij f(x) = 2x² − 8x + 3 is a = 2 en b = −8. x-top = −(−8) : (2 · 2) = 8 : 4 = <b>2</b>. De <b>symmetrieas</b> is de verticale lijn x = 2.',sc:()=>grafiek({v:venster([[2,-5],[0,3]]),titel:'f(x) = 2x² − 8x + 3',symas:2})},
    {id:'top-y',t:'y van de top',p:'Vul x = 2 in: f(2) = 2 · 4 − 16 + 3 = <b>−5</b>. De top is <b>(2, −5)</b>. a = 2 is positief, dus dit is het laagste punt.',sc:()=>grafiek({v:venster([[2,-5],[0,3]]),titel:'f(x) = 2x² − 8x + 3',f:[{f:t=>2*t*t-8*t+3}],symas:2,punten:[{x:2,y:-5,t:'top (2, −5)',cls:'top'}]})}]},
  {n:'Nulpuntvorm',s:[
    {id:'nulpunten-aflezen',t:'Nulpunten aflezen',p:'f(x) = 2(x − 1)(x − 5) is een product. Dat is 0 als één factor 0 is: x − 1 = 0 of x − 5 = 0. De <b>nulpunten</b> zijn x = 1 en x = 5. Let op het teken: (x − 1) hoort bij x = <b>1</b>.',sc:()=>grafiek({v:venster([[1,0],[5,0],[3,-8]]),titel:'f(x) = 2(x − 1)(x − 5)',punten:[{x:1,y:0,t:'(1, 0)',plaats:'onder'},{x:5,y:0,t:'(5, 0)',plaats:'onder'}]})},
    {id:'top-midden',t:'Top in het midden',p:'Een parabool is symmetrisch. De top ligt <b>midden tussen de nulpunten</b>: x-top = (1 + 5) : 2 = 3.',sc:()=>grafiek({v:venster([[1,0],[5,0],[3,-8]]),titel:'f(x) = 2(x − 1)(x − 5)',symas:3,punten:[{x:1,y:0,t:'(1, 0)',plaats:'onder'},{x:5,y:0,t:'(5, 0)',plaats:'onder'}]})},
    {id:'top-y-nulpuntvorm',t:'y van de top',p:'f(3) = 2 · (3 − 1) · (3 − 5) = 2 · 2 · −2 = <b>−8</b>. De top is <b>(3, −8)</b>.',sc:()=>grafiek({v:venster([[1,0],[5,0],[3,-8]]),titel:'f(x) = 2(x − 1)(x − 5)',f:[{f:t=>2*(t-1)*(t-5)}],symas:3,punten:[{x:1,y:0,t:'(1, 0)',plaats:'onder'},{x:5,y:0,t:'(5, 0)',plaats:'onder'},{x:3,y:-8,t:'top (3, −8)',cls:'top'}]})}]},
  {n:'Topvorm',s:[
    {id:'topvorm-begin',t:'Begin bij y = x²',p:'De parabool y = x² heeft de top in (0, 0).',sc:()=>grafiek({v:VAST,titel:'y = x²',f:[{f:t=>t*t}],punten:[{x:0,y:0,t:'top (0, 0)',cls:'top'}]})},
    {id:'naar-rechts',t:'Naar rechts',p:'y = (x − 3)² is dezelfde parabool, <b>3 naar rechts</b> geschoven. Het haakje is 0 bij x = 3. Let op: <b>min</b> in het haakje is naar <b>rechts</b>.',sc:()=>grafiek({v:VAST,titel:'y = (x − 3)²',f:[{f:t=>t*t,cls:'g-spook'},{f:t=>(t-3)**2}],punten:[{x:3,y:0,t:'top (3, 0)',cls:'top'}]})},
    {id:'omlaag',t:'Omlaag',p:'y = (x − 3)² − 4 is nog <b>4 omlaag</b> geschoven. De top is <b>(3, −4)</b>. Bij y = a(x − p)² + q is de top altijd <b>(p, q)</b>.',sc:()=>grafiek({v:VAST,titel:'y = (x − 3)² − 4',f:[{f:t=>t*t,cls:'g-spook'},{f:t=>(t-3)**2-4}],symas:3,punten:[{x:3,y:-4,t:'top (3, −4)',cls:'top'}]})},
    {id:'getal-a',t:'Het getal a',p:'Bij y = 2(x − 3)² − 4 blijft de top (3, −4). Door a = 2 wordt de parabool smaller. Is a negatief, dan wordt het een bergparabool.',sc:()=>grafiek({v:VAST,titel:'y = 2(x − 3)² − 4',f:[{f:t=>(t-3)**2-4,cls:'g-spook'},{f:t=>2*(t-3)**2-4}],symas:3,punten:[{x:3,y:-4,t:'top (3, −4)',cls:'top'}]})}]},
  {n:'Formule opstellen',s:[
    {id:'met-nulpunten',t:'Met de nulpunten',p:'De parabool snijdt de x-as in −1 en 3 en gaat door A(0, −6). Begin met <b>y = a(x + 1)(x − 3)</b>.',sc:()=>grafiek({v:venster([[-1,0],[3,0],[0,-8]]),f:[{f:t=>2*(t+1)*(t-3)}],punten:[{x:-1,y:0,t:'(−1, 0)',plaats:'onder'},{x:3,y:0,t:'(3, 0)',plaats:'onder'},{x:0,y:-6,t:'A(0, −6)'}]})},
    {id:'bereken-a',t:'Bereken a',p:'Vul A(0, −6) in: −6 = a · (0 + 1) · (0 − 3) = −3a. Dus <b>a = 2</b>. De formule is <b>y = 2(x + 1)(x − 3)</b>.',sc:()=>grafiek({v:venster([[-1,0],[3,0],[0,-8]]),titel:'y = 2(x + 1)(x − 3)',f:[{f:t=>2*(t+1)*(t-3)}],punten:[{x:-1,y:0,t:'(−1, 0)',plaats:'onder'},{x:3,y:0,t:'(3, 0)',plaats:'onder'},{x:0,y:-6,t:'A(0, −6)'}]})},
    {id:'met-top',t:'Met de top',p:'Top (2, 1) en punt B(4, 9). Begin met <b>y = a(x − 2)² + 1</b>. Vul B in: 9 = a · 2² + 1, dus 8 = 4a en <b>a = 2</b>. De formule is <b>y = 2(x − 2)² + 1</b>.',sc:()=>grafiek({v:venster([[2,1],[4,9],[0,9]]),titel:'y = 2(x − 2)² + 1',f:[{f:t=>2*(t-2)**2+1}],symas:2,punten:[{x:2,y:1,t:'top (2, 1)',cls:'top'},{x:4,y:9,t:'B(4, 9)'}]})}]},
  {n:'Werken met een parameter',s:[
    {id:'parameter',t:'Wat is een parameter?',p:'In f(x) = x² + px + 3 is p een getal dat je nog niet weet: een <b>parameter</b>. Voor elke p hoort er een andere parabool bij. Bij p = 2 is f(x) = x² + 2x + 3.',sc:()=>grafiek({v:{x0:-6,x1:6,y0:-4,y1:14},f:[{f:x=>x*x+2*x+3},{f:x=>x*x-2*x+3,cls:'g-f2'},{f:x=>x*x+3,cls:'g-f3'}],alt:'Parabolen voor p = 2, p = −2 en p = 0'})},
    {id:'punt-invullen',t:'Een punt invullen',p:'De grafiek gaat door A(2, 13). Vul x = 2 en y = 13 in: 4 + 2p + 3 = 13. Dus 2p = 6 en <b>p = 3</b>.',sc:()=>grafiek({v:{x0:-6,x1:6,y0:-4,y1:20},f:[{f:x=>x*x+3*x+3}],punten:[{x:2,y:13,t:'A(2, 13)'}]})},
    {id:'top-parameter',t:'De top',p:'Bij f(x) = x² + px + 3 ligt de top bij x = −p / 2. Moet de top op de lijn x = 4 liggen, dan −p / 2 = 4, dus <b>p = −8</b>.',sc:()=>grafiek({v:{x0:-2,x1:10,y0:-16,y1:10},f:[{f:x=>x*x-8*x+3}],punten:[{x:4,y:-13,t:'top'}]})},
    {id:'aantal-oplossingen',t:'Aantal oplossingen',p:'x² + 6x + p = 0. De discriminant is D = b² − 4ac = 36 − 4p. <b>D &gt; 0</b>: twee oplossingen, dus p &lt; 9. <b>D = 0</b>: één oplossing, p = 9. <b>D &lt; 0</b>: geen oplossingen, p &gt; 9.',sc:()=>grafiek({v:{x0:-8,x1:3,y0:-6,y1:10},f:[{f:x=>x*x+6*x+5},{f:x=>x*x+6*x+9,cls:'g-f2'},{f:x=>x*x+6*x+13,cls:'g-f3'}],alt:'Parabolen met twee, één en geen snijpunten met de x-as'})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-min-kwadraat',t:"Min en kwadraat",p:"y = −x² bij x = −3. Eerst kwadrateren, dan de min: −(−3)² = <b>−9</b>.",sc:()=>foutBeeld("−x² bij x = −3\n= 9","−x² bij x = −3\n= −(9) = −9")},
    {id:'fout-teken-top',t:"Teken bij de top",p:"y = 2x² − 8x. De top ligt bij x = −b : 2a = −(−8) : 4 = <b>2</b>. Let op de min voor b.",sc:()=>foutBeeld("x = −8 : 4 = −2","x = −(−8) : 4 = 2")},
    {id:'fout-twee-oplossingen',t:"Twee oplossingen",p:"x² = 9 heeft <b>twee</b> oplossingen: x = 3 of x = −3. De parabool snijdt de lijn twee keer.",sc:()=>foutBeeld("x² = 9\nx = 3","x² = 9\nx = 3 ∨ x = −3")}]},
];
const LAB={id:'parabolenlab',uitlegNiv:{havo:['top-formule','top-x','top-y','nulpunten-aflezen','top-midden','top-y-nulpuntvorm','topvorm-begin','naar-rechts','omlaag','getal-a','met-nulpunten','bereken-a','met-top','fout-teken-top'],vwo:['parameter','punt-invullen','top-parameter','aantal-oplossingen']},titel:'Parabolen',LEVELS,NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],startBeeld,startCap:'Parabolen',WALKS,HULP,renderVrij,
  leerpadNoot:'Kwadratische vergelijkingen oplossen oefen je in <a href="kwadratische-vergelijkingen/index.html">Kwadratische vergelijkingen</a>.',
  uitlegInfo:['Wat is een kwadratische functie?','Een kwadratische functie heeft een x² als hoogste macht, bijvoorbeeld f(x) = 2x² − 3x + 1. De grafiek is altijd een parabool.'],
  doelen:["Je kunt functiewaarden berekenen bij kwadratische functies.", "Je kunt aan de formule zien of de grafiek een dal- of een bergparabool is, en waar hij de y-as snijdt.", "Je kunt de coördinaten van de top van f(x) = ax² + bx + c berekenen.", "Je kunt bij f(x) = a(x − d)(x − e) de snijpunten met de x-as en de top berekenen.", "Je kunt de grafiek van f(x) = a(x − p)² + q schetsen.", "Je kunt formules van de vorm y = a(x − d)(x − e) en y = a(x − p)² + q opstellen."],
  opRij:`<table><thead><tr><th>Vorm</th><th>Daar zie je meteen</th><th>Top</th></tr></thead><tbody>
        <tr><td>y = ax² + bx + c</td><td>snijpunt y-as (0, c)</td><td>x-top = −b : 2a</td></tr>
        <tr><td>y = a(x − d)(x − e)</td><td>nulpunten d en e</td><td>midden tussen d en e</td></tr>
        <tr><td>y = a(x − p)² + q</td><td>de top</td><td>(p, q)</td></tr></tbody></table>
      <p class="hand">a &gt; 0: dalparabool · a &lt; 0: bergparabool · hoe groter a zonder teken, hoe smaller.</p>`};
