/* Integreren: primitieven, bepaalde integraal, oppervlakte, omwentelingslichaam, gemiddelde, benaderen; ho: partieel, breuksplitsen, zwaartepunt, traagheid. */
const G=OefenGrafiek,X=G.X,Y=G.Y;
/* ---------- notatie ---------- */
const HOOG={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻',',':'·'},LAAG={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','−':'₋'};
const hoog=n=>nl(n).replace(/./g,c=>HOOG[c]||c),laag=n=>nl(n).replace(/./g,c=>LAAG[c]||c);
const integraal=(a,b,t)=>`∫${laag(a)}${hoog(b)} ${t} dx`;
// Een breuk zoals je hem opschrijft: 2,5 → 2½, 8/3 → 8/3 blijft leesbaar als 2⅔.
const BREUK=[[1/2,'½'],[1/3,'⅓'],[2/3,'⅔'],[1/4,'¼'],[3/4,'¾'],[1/5,'⅕'],[2/5,'⅖'],[3/5,'⅗'],[4/5,'⅘'],[1/6,'⅙'],[5/6,'⅚']];
function br(n){const t=n<0?'−':'',a=Math.abs(n),h=Math.floor(a+1e-9),r=a-h;if(Math.abs(r)<1e-9)return t+h;const b=BREUK.find(x=>Math.abs(x[0]-r)<1e-9);return b?t+(h||'')+b[1]:nl(n);}
const isBreuk=n=>br(n)!==nl(n);
const uitk=n=>isBreuk(n)?`${br(n)} ≈ ${nl(r2(n))}`:Math.abs(n-r2(n))<1e-9?nl(n):`≈ ${nl(r2(n))}`;
/* Een veelterm is een lijst [coëfficiënt, macht]. */
const pf=p=>x=>p.reduce((s,[c,n])=>s+c*x**n,0),prim=p=>p.map(([c,n])=>[c/(n+1),n+1]);
function pt2(p){let o='';p.filter(t=>t[0]).forEach(([c,n],i)=>{const a=Math.abs(c),k=n===0?br(a):(a===1?'':br(a))+'x'+(n===1?'':hoog(n));o+=i?(c<0?' − ':' + ')+k:(c<0?'−':'')+k;});return o||'0';}
const haak=(n)=>n<0?`(${nl(n)})`:nl(n);

/* ---------- tekenen ---------- */
// Het vlak tussen f en g van a tot b, onder het rooster.
function vlak(v,f,a,b,g=()=>0,kleur='var(--vak)',o=.22){const n=80,p=[],k=y=>klem(y,v.y0,v.y1),q=(x,y)=>X(v,klem(x,v.x0,v.x1)).toFixed(1)+','+Y(v,k(y)).toFixed(1);
  for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;p.push(q(x,f(x)));}for(let i=n;i>=0;i--){const x=a+(b-a)*i/n;p.push(q(x,g(x)));}return `<polygon points="${p.join(' ')}" fill="${kleur}" opacity="${o}"/>`;}
/* Stroken: links, midden, trapezium of Simpson. */
function stroken(v,f,a,b,n,soort){const h=(b-a)/n,st='fill="var(--vak)" fill-opacity=".25" stroke="var(--vak)" stroke-width="1.5"',P=(x,y)=>X(v,x).toFixed(1)+','+Y(v,y).toFixed(1);let o='';
  if(soort==='simpson'){for(let i=0;i<n;i+=2){const x0=a+i*h,y=[f(x0),f(x0+h),f(x0+2*h)],p=[P(x0,0)];for(let k=0;k<=16;k++){const s=k/8-1;p.push(P(x0+h+s*h,y[1]+(y[2]-y[0])/2*s+(y[0]-2*y[1]+y[2])/2*s*s));}p.push(P(x0+2*h,0));o+=`<polygon points="${p.join(' ')}" ${st}/><line x1="${X(v,x0+h)}" y1="${Y(v,0)}" x2="${X(v,x0+h)}" y2="${Y(v,y[1])}" stroke="var(--vak)" stroke-dasharray="4 4"/>`;}return o;}
  for(let i=0;i<n;i++){const x=a+i*h,l=soort==='midden'?f(x+h/2):f(x),r=soort==='trapezium'?f(x+h):l;o+=`<polygon points="${P(x,0)} ${P(x,l)} ${P(x+h,r)} ${P(x+h,0)}" ${st}/>`;}return o;}
function benader(f,a,b,n,soort){const h=(b-a)/n;let s=0;
  if(soort==='simpson'){for(let i=0;i<=n;i++)s+=f(a+i*h)*(i===0||i===n?1:i%2?4:2);return s*h/3;}
  if(soort==='trapezium'){for(let i=0;i<=n;i++)s+=f(a+i*h)*(i===0||i===n?1:2);return s*h/2;}
  for(let i=0;i<n;i++)s+=f(a+(i+(soort==='midden'?.5:0))*h);return s*h;}
/* grafiek met een laag eronder (g.onder) en een laag erboven (g.boven) */
function graf(g){const s=G.grafiek(g);s.svg=s.svg.replace('</defs>','</defs>'+(g.onder||''))+(g.boven||'');return s;}
const label=(x,y,t,k='var(--ink)',m=17)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="${m}" font-weight="700" fill="${k}" stroke="#fff" stroke-width="5" paint-order="stroke">${esc(t)}</text>`;
/* Een venster dat past bij f (en g) op [a, b] met wat ruimte. */
function rond(fs,a,b,o={}){const xs=[];for(let i=0;i<=40;i++)xs.push(a+(b-a)*i/40);const ys=fs.flatMap(f=>xs.map(f)).concat(0),lo=Math.min(...ys),hi=Math.max(...ys),m=(hi-lo||1)*.18,st=G.stapVoor(hi-lo+2*m);
  return {x0:Math.floor(Math.min(0,a)-1),x1:Math.ceil(Math.max(0,b)+1),y0:lo<0?Math.floor((lo-m)/st)*st:-st,y1:Math.ceil((hi+m)/st)*st,...o};}
/* Het omwentelingslichaam: f draait om de x-as. Cirkels zijn ellipsen; de as loopt door het midden. */
function wentel(f,a,b,{n=0,titel='',alt='Omwentelingslichaam',straal=true,mark}={}){
  const W0=80,W1=480,MY=275,mx=Math.max(...Array.from({length:41},(_,i)=>Math.abs(f(a+(b-a)*i/40))),.01),sy=165/mx,PX=x=>W0+(x-a)/(b-a)*(W1-W0),E=.24,el=(x,r,s)=>`<ellipse cx="${PX(x).toFixed(1)}" cy="${MY}" rx="${(r*sy*E).toFixed(1)}" ry="${(r*sy).toFixed(1)}" ${s}/>`;
  const rand='stroke="var(--vak)" stroke-width="2.5"',licht='fill="var(--vak-soft)"';let o='';
  const baan=(ff)=>{const p=[];for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;p.push([PX(x),MY-ff(x)*sy]);}for(let i=60;i>=0;i--){const x=a+(b-a)*i/60;p.push([PX(x),MY+ff(x)*sy]);}return p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');};
  if(n){const h=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*h,r=Math.abs(f(x+h/2)),l=PX(x),w=PX(x+h)-l,R=r*sy;
      o+=`<path d="M${l.toFixed(1)} ${(MY-R).toFixed(1)}h${w.toFixed(1)}v${(2*R).toFixed(1)}h${(-w).toFixed(1)}z" ${licht} stroke="none"/>`+el(x,r,`${licht} stroke="var(--vak)" stroke-width="1.5"`)+`<path d="M${l.toFixed(1)} ${(MY-R).toFixed(1)}h${w.toFixed(1)}M${l.toFixed(1)} ${(MY+R).toFixed(1)}h${w.toFixed(1)}" stroke="var(--vak)" stroke-width="1.5"/>`+el(x+h,r,`fill="#fff" fill-opacity=".85" stroke="var(--vak)" stroke-width="1.5"`);}}
  else{o+=`<polygon points="${baan(x=>Math.abs(f(x)))}" ${licht} stroke="none"/>`+el(a,Math.abs(f(a)),`${licht} ${rand}`);
    for(let i=1;i<6;i++){const x=a+(b-a)*i/6;o+=el(x,Math.abs(f(x)),'fill="none" stroke="var(--vak)" stroke-width="1" stroke-dasharray="4 5" opacity=".6"');}
    o+=`<polygon points="${baan(x=>Math.abs(f(x)))}" fill="none" stroke="none"/>`+el(b,Math.abs(f(b)),`fill="#fff" fill-opacity=".85" ${rand}`);}
  const lijn=t=>{let d='';for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;d+=(i?'L':'M')+PX(x).toFixed(1)+' '+(MY-t*Math.abs(f(x))*sy).toFixed(1);}return d;};
  o+=`<path d="${lijn(1)}" fill="none" stroke="var(--ink)" stroke-width="4"/>${n?'':`<path d="${lijn(-1)}" fill="none" ${rand}/>`}`;
  o+=`<line x1="40" y1="${MY}" x2="525" y2="${MY}" class="g-as"/><path d="M532 ${MY} l-11 -5 v10z" fill="var(--ink)"/>`+label(524,MY-12,'x')+label(PX(a),MY+22,nl(r2(a)))+label(PX(b),MY+22,nl(r2(b)));
  if(straal){const x=mark??a+(b-a)*.62,r=Math.abs(f(x));o+=`<line x1="${PX(x)}" y1="${MY}" x2="${PX(x)}" y2="${(MY-r*sy).toFixed(1)}" stroke="#b45309" stroke-width="4"/>`+label(PX(x)+26,MY-r*sy/2+6,'f(x)','#b45309');}
  if(titel)o+=label(280,42,titel,'var(--ink)',20);
  return {svg:o,vb:'0 0 560 520',alt};
}

/* ---------- Oefenen ----------
   na:[f,a,b,uitkomst] bij een vraag: de test rekent de uitkomst numeriek na. */
const HO=()=>NIV==='ho',SCHRIJF='Een breuk mag, bijvoorbeeld 8/3. Rond anders af op twee decimalen.';
function vMacht(){
  const n=kies([1,2,2,3,3,4,5]),k=kies([1,2,3,1/2,-1,-2]),a=Math.random()<.6?k*(n+1):kies([1,2,3,5,-1,4]),p=[[a,n]],P=prim(p),fx=pt2(p),c=a/(n+1),v={x0:-3,x1:3,y0:-9,y1:9};
  return {tag:'primitieve van een macht',ask:`Gegeven is f(x) = ${fx}.`,big:'Geef een primitieve F(x) = a · xⁿ.',cap:['Primitieve','F is een primitieve van f als F′ = f. Kijk na door F te differentiëren.'],
    scene:fa=>graf({v,titel:fa?`f(x) = ${fx} en F(x) = ${pt2(P)}`:`f(x) = ${fx}`,f:[{f:pf(p)}].concat(fa?[{f:pf(P),cls:'g-f2'}]:[]),alt:`Grafiek van ${fx}`}),
    steps:[{t:'Exponent en getal ervoor',type:'getal',hint:`Tel 1 op bij de exponent. Deel daarna ${nl(a)} door de nieuwe exponent.`,velden:[{l:'exponent n =',a:n+1},{l:'getal a =',a:c}],
      diagFn:w=>w[0]===n-1?'Je hebt gedifferentieerd. Bij primitiveren gaat de exponent 1 omhoog.':w[0]===n+1&&Math.abs(w[1]-a)<1e-9?`Je moet nog delen door de nieuwe exponent ${n+1}.`:w[0]===n+1&&Math.abs(w[1]-a*(n+1))<1e-9?'Je hebt vermenigvuldigd. Je moet delen door de nieuwe exponent.':w[0]===n+1&&Math.abs(w[1]-a/n)<.005&&n>1?'Deel door de nieuwe exponent, niet door de oude.':null,
      tip:`De exponent wordt ${n} + 1 en het getal wordt ${nl(a)} : (${n} + 1).`,uit:`F(x) = ${pt2(P)}. Controle: F′(x) = ${n+1} · ${c<0?`(${br(c)})`:br(c)} · x${n===1?'':hoog(n)} = ${fx}.`}],
    res:`f(x) = ${fx}: F(x) = ${pt2(P)} + C`};
}
const br2=c=>Math.round(c*1000)/1000;
const STAND=[
  {f:'sin x',F:'−cos x',fout:[['cos x','De afgeleide van cos x is −sin x. Het teken klopt dus niet.'],['sin x','De afgeleide van sin x is cos x.']],g:Math.sin,H:x=>-Math.cos(x)},
  {f:'cos x',F:'sin x',fout:[['−sin x','De afgeleide van −sin x is −cos x.'],['cos x','De afgeleide van cos x is −sin x.']],g:Math.cos,H:Math.sin},
  {f:'eˣ',F:'eˣ',fout:[['x · eˣ⁻¹','Die regel hoort bij xⁿ. Hier staat x zelf in de exponent.'],['eˣ⁺¹ : (x + 1)','Die regel hoort bij xⁿ. Hier staat x zelf in de exponent.']],g:Math.exp,H:Math.exp},
  {f:'1/x',F:'ln |x|',fout:[['x⁰ : 0','Delen door 0 kan niet. Bij exponent −1 werkt de machtsregel dus niet.'],['−1/x²','Dat is de afgeleide van 1/x.']],g:x=>1/x,H:x=>Math.log(Math.abs(x))},
  {f:'1/x²',F:'−1/x',fout:[['1/x','De afgeleide van 1/x is −1/x². Het teken klopt niet.'],['ln (x²)','De afgeleide van ln (x²) is 2/x.'],['−2/x³','Dat is de afgeleide.']],g:x=>1/x**2,H:x=>-1/x},
  {f:'√x',F:'⅔ · x√x',fout:[['1½ · x√x','Deel door 1½. Dat is keer ⅔.'],['1/(2√x)','Dat is de afgeleide van √x.']],g:x=>x<0?NaN:Math.sqrt(x),H:x=>x<0?NaN:2/3*x*Math.sqrt(x)}];
function vStand(){
  const s=kies(STAND),k=kies([1,1,2,3,5]),kt=k===1?'':k+' · ',v={x0:-6,x1:6,y0:-6,y1:6};
  return {tag:'bekende primitieven',ask:`Gegeven is f(x) = ${kt}${s.f}.`,big:'Welke functie is een primitieve van f?',cap:['Bekende primitieven','Differentieer elk antwoord. Komt f eruit?'],
    scene:fa=>graf({v,titel:`f(x) = ${kt}${s.f}`,f:[{f:x=>k*s.g(x)}].concat(fa?[{f:x=>k*s.H(x),cls:'g-f2'}]:[]),alt:`Grafiek van ${kt}${s.f}`}),
    steps:[{t:'Kies de primitieve',type:'keuze',hint:'Zoek de functie waarvan de afgeleide f is.',opts:hussel([{t:kt+s.F,ok:true},...s.fout.map(([t,f])=>({t:kt+t,f}))]),uit:`F(x) = ${kt}${s.F}${k===1?'':'. Het getal ervoor blijft gewoon staan'}.`}],
    res:`f(x) = ${kt}${s.f}: F(x) = ${kt}${s.F} + C`};
}
function vBepaald(){
  const p=kies([()=>[[3,2]],()=>[[2,1],[rnd(1,4),0]],()=>[[1,2],[rnd(1,3),0]],()=>[[-1,2],[2*rnd(1,2),1],[rnd(5,9),0]],()=>[[1,3]],()=>[[6,2],[2,1]],()=>[[4,3],[1,0]]])();
  let a=kies([0,1,1,2]),b=a+kies([1,2]);if(p[0][1]===3){a=kies([0,1]);b=a+1+(a===0?rnd(0,1):0);}if(p[0][0]<0){a=0;b=kies([2,3]);}
  const P=prim(p),f=pf(p),F=pf(P),Fa=F(a),Fb=F(b),U=Fb-Fa,fx=pt2(p),som=integraal(a,b,p.length>1?`(${fx})`:fx),v=rond([f],a-.4,b+.4);
  const mis=P.map(([c,n])=>[c*n,n]),dif=p.filter(t=>t[1]).map(([c,n])=>[c*n,n-1]);
  const opts=[{t:pt2(P),ok:true},{t:pt2(mis),f:'Je hebt de exponent wel verhoogd, maar niet gedeeld door de nieuwe exponent.'},{t:pt2(dif),f:'Dat is de afgeleide. Je hebt de andere kant op nodig.'}].filter((o,i,l)=>l.findIndex(q=>q.t===o.t)===i);
  const st=[{t:'Zoek een primitieve',tussen:true,type:'keuze',hint:'Verhoog elke exponent met 1 en deel door de nieuwe exponent.',opts:hussel(opts),uit:`F(x) = ${pt2(P)}`},
    {t:'Vul de grenzen in',tussen:true,type:'getal',hint:`Vul x = ${b} en daarna x = ${a} in F(x) = ${pt2(P)} in.`,velden:[{l:`F(${b}) =`,a:Fb},{l:`F(${a}) =`,a:Fa}],tip:`Reken F(${b}) en F(${a}) uit met de primitieve.`,uit:`F(${b}) = ${uitk(Fb)} en F(${a}) = ${uitk(Fa)}`},
    {t:'Trek af',type:'getal',hint:`Bereken F(${b}) − F(${a}). ${SCHRIJF}`,velden:[{l:'integraal =',a:U}],diag:[[Fa-Fb,'Je hebt omgekeerd afgetrokken. Het is F(bovengrens) − F(ondergrens).'],[Fb+Fa,'Trek F van de ondergrens eraf, tel hem niet op.'],[Fb,`Trek F(${a}) er nog af.`]].filter(d=>Math.abs(d[0]-U)>.01),tip:`F(${b}) − F(${a})`,uit:`${br(Fb)} − ${Fa<0?`(${br(Fa)})`:br(Fa)} = ${uitk(U)}`}];
  return {tag:'bepaalde integraal',ask:'Bereken de integraal exact of op twee decimalen.',big:som,cap:['Bepaalde integraal','De uitkomst is de oppervlakte van het gekleurde gebied, omdat f hier boven de x-as ligt.'],
    scene:fa=>graf({v,titel:`f(x) = ${fx}`,f:[{f}],vlijn:[{x:a},{x:b}],onder:vlak(v,f,a,b),boven:fa>=3?label(X(v,(a+b)/2),Y(v,f((a+b)/2)/2)+6,uitk(U),'var(--ink)',20):'',alt:`Gebied onder ${fx} van ${a} tot ${b}`}),
    steps:st,na:[f,a,b,U],res:`${som} = ${uitk(U)}`};
}
function vKettingTerug(){
  const k=kies([2,3,4,5]),c=kies([0,1,3,-1,-2]),bin=`${k}x${c?(c<0?' − ':' + ')+Math.abs(c):''}`,ax=Math.abs(k);
  const T=kies([
    ()=>{const n=kies([2,3,4]);return {f:`(${bin})${hoog(n)}`,G:`(${bin})${hoog(n+1)}`,g:1/(n+1),d:n+1,n,h:x=>(k*x+c)**n,H:x=>(k*x+c)**(n+1)/(n+1)/k};},
    ()=>({f:`e^(${bin})`,G:`e^(${bin})`,g:1,h:x=>Math.exp(k*x+c),H:x=>Math.exp(k*x+c)/k}),
    ()=>({f:`cos(${bin})`,G:`sin(${bin})`,g:1,h:x=>Math.cos(k*x+c),H:x=>Math.sin(k*x+c)/k}),
    ()=>({f:`1/(${bin})`,G:`ln |${bin}|`,g:1,h:x=>1/(k*x+c),H:x=>Math.log(Math.abs(k*x+c))/k})])();
  const w=T.g/k,brt=`1/${Math.round(1/w)}`,d=T.d||1,v={x0:-4,x1:4,y0:-6,y1:6};
  return {tag:'kettingregel terug',ask:`Gegeven is f(x) = ${T.f}.`,big:`F(x) = a · ${T.G}. Bereken a.`,cap:['Kettingregel terug','Bij differentiëren komt er een factor bij uit het binnenste stuk. Bij primitiveren deel je daardoor.'],
    scene:fa=>graf({v,titel:`f(x) = ${T.f}`,f:[{f:T.h}].concat(fa>=2?[{f:T.H,cls:'g-f2'}]:[]),alt:`Grafiek van ${T.f}`}),
    steps:[{t:'Afgeleide van het binnenste stuk',tussen:true,type:'getal',hint:`Het binnenste stuk is ${bin}. Hoe snel verandert dat als x met 1 toeneemt?`,velden:[{l:'afgeleide =',a:k}],diag:[[c,'Dat is het losse getal. De afgeleide is het getal voor x.']].filter(q=>q[0]!==k),tip:'Het is het getal dat voor x staat.',uit:`De afgeleide van ${bin} is ${k}.`},
      {t:'Het getal a',type:'getal',hint:T.n?`Deel door de nieuwe exponent ${T.n+1} én door ${k}. Vul een breuk in, zoals 1/7.`:`Deel door ${k}. Vul een breuk in, zoals 1/${k===2?3:2}.`,velden:[{l:'a =',a:w,tol:.0006,toon:brt}],
        diag:[[T.g*k,`Je hebt vermenigvuldigd met ${k}. Bij primitiveren deel je door ${k}.`,.0006],[T.g,`Deel ook nog door ${k}, de afgeleide van het binnenste stuk.`,.0006],[1/k,`Deel ook nog door de nieuwe exponent ${d}.`,.0006]].filter(q=>Math.abs(q[0]-w)>.001),tip:T.n?`1 : (${T.n+1} · ${k})`:`1 : ${k}`,uit:`F(x) = ${brt} · ${T.G}.`}],
    res:`f(x) = ${T.f}: F(x) = ${brt} · ${T.G} + C`};
}
function vOnderAs(){
  if(Math.random()<.5){
    const b=kies([2,3,4,6]),c=kies([1,1,2]),p=[[c,2],[-c*b,1]],f=pf(p),U=-c*b**3/6,v=rond([f],-.5,b+.5),fx=pt2(p);
    return {tag:'onder de x-as',ask:`De grafiek van f(x) = ${fx} en de x-as sluiten een gebied in.`,big:'Bereken de oppervlakte van dat gebied.',cap:['Onder de x-as','Ligt de grafiek onder de x-as, dan is de integraal negatief. Een oppervlakte is nooit negatief.'],
      scene:fa=>graf({v,titel:`f(x) = ${fx}`,f:[{f}],onder:vlak(v,f,0,b,undefined,'#b45309'),punten:fa?[{x:0,y:0},{x:b,y:0}]:[],alt:`Gebied tussen ${fx} en de x-as`}),
      steps:[{t:'De grenzen',type:'getal',tussen:true,paar:true,hint:'Los f(x) = 0 op. Haal x buiten haakjes.',velden:[{l:'x =',a:0},{l:'of x =',a:b}],tip:`${c===1?'':c}x(x − ${b}) = 0`,uit:`x = 0 of x = ${b}`},
        {t:'De integraal',type:'getal',hint:`Primitieve: ${pt2(prim(p))}. ${SCHRIJF}`,velden:[{l:`${integraal(0,b,'f(x)')} =`,a:U}],diag:[[-U,'Let op het teken: de grafiek ligt onder de x-as.']],tip:`Vul x = ${b} in ${pt2(prim(p))} in. Bij x = 0 komt er 0 uit.`,uit:`De integraal is ${uitk(U)}.`},
        {t:'De oppervlakte',type:'getal',hint:'Maak van de negatieve integraal een positieve oppervlakte.',velden:[{l:'oppervlakte =',a:-U}],diag:[[U,'Een oppervlakte is nooit negatief.']],tip:'Laat het minteken weg.',uit:`De oppervlakte is ${uitk(-U)}.`}],
      na:[f,0,b,U],res:`Oppervlakte bij ${fx}: ${uitk(-U)}`};
  }
  const k=kies([1,2,3]),b=k+kies([1,2,3,4]),f=x=>x-k,U=b*b/2-k*b,A1=k*k/2,A2=(b-k)**2/2,v=rond([f],-.5,b+.5);
  return {tag:'boven en onder de x-as',ask:`Gegeven is f(x) = x − ${k} op het interval van 0 tot ${b}.`,big:'Bereken de integraal en de totale oppervlakte.',cap:['Boven en onder','De integraal telt een stuk onder de x-as negatief mee. Voor de oppervlakte reken je de stukken apart uit.'],
    scene:fa=>graf({v,titel:`f(x) = x − ${k}`,f:[{f}],onder:vlak(v,f,0,k,undefined,'#b45309')+vlak(v,f,k,b),boven:fa?label(X(v,k/3),Y(v,-k/3)+6,'−')+label(X(v,b-(b-k)/3),Y(v,(b-k)/3)+6,'+'):'',alt:'Een driehoek onder en een driehoek boven de x-as'}),
    steps:[{t:'De integraal',type:'getal',hint:`Primitieve: ½x² − ${k===1?'':k}x. Vul ${b} in.`,velden:[{l:`${integraal(0,b,'f(x)')} =`,a:U}],diag:[[A1+A2,'Dat is de oppervlakte. In de integraal telt het stuk onder de as negatief.']].filter(q=>Math.abs(q[0]-U)>.01),tip:`½ · ${b}² − ${k} · ${b}`,uit:`½ · ${b}² − ${k} · ${b} = ${nl(U)}`},
      {t:'De totale oppervlakte',type:'getal',hint:`De grafiek snijdt de x-as bij x = ${k}. Reken beide driehoeken apart uit en tel ze op.`,velden:[{l:'oppervlakte =',a:A1+A2}],diag:[[Math.abs(U),'Je hebt de stukken van elkaar afgetrokken. Tel de twee oppervlaktes op.']].filter(q=>Math.abs(q[0]-A1-A2)>.01),tip:`½ · ${k} · ${k} + ½ · ${b-k} · ${b-k}`,uit:`${nl(A1)} + ${nl(A2)} = ${nl(A1+A2)}`}],
    na:[x=>Math.abs(f(x)),0,b,A1+A2],res:`x − ${k} van 0 tot ${b}: integraal ${nl(U)}, oppervlakte ${nl(A1+A2)}`};
}
function vTussen(){
  const p=rnd(-2,1),q=p+kies([1,2,3,3,4]),m=kies([-1,0,1,1,2]),k=rnd(0,3);
  // f − g = −(x − p)(x − q); f = −x² + …, g = mx + k
  const F=[[-1,2],[p+q+m,1],[-p*q+k,0]],Gp=[[m,1],[k,0]],om=Math.random()<.5;let f=pf(F),g=pf(Gp),ft=pt2(F),gt=pt2(Gp);
  let boven='f';if(om){// parabool omhoog: f = x² …, lijn erboven
    const H=[[1,2],[m-(p+q),1],[p*q+k,0]];f=pf(H);ft=pt2(H);boven='g';}
  const A=(q-p)**3/6,v=rond([f,g],p-.7,q+.7),ver=om?pt2([[-1,2],[p+q,1],[-p*q,0]]):pt2([[-1,2],[p+q,1],[-p*q,0]]);
  return {tag:'tussen twee grafieken',ask:`Gegeven zijn f(x) = ${ft} en g(x) = ${gt}.`,big:'Bereken de oppervlakte van het gebied tussen de grafieken.',cap:['Tussen twee grafieken','Oppervlakte = integraal van (bovenste − onderste), tussen de snijpunten.'],
    scene:fa=>graf({v,f:[{f},{f:g,cls:'g-f2'}],onder:vlak(v,f,p,q,g),punten:fa?[{x:p,y:g(p),t:`x = ${nl(p)}`},{x:q,y:g(q),t:`x = ${nl(q)}`}]:[],alt:`Gebied tussen ${ft} en ${gt}`}),
    steps:[{t:'De snijpunten',type:'getal',paar:true,hint:'Los f(x) = g(x) op. Zet alles op één kant en ontbind.',velden:[{l:'x =',a:p},{l:'of x =',a:q}],tip:`Je krijgt (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}) = 0.`,uit:`x = ${nl(p)} of x = ${nl(q)}`},
      {t:'Welke ligt boven?',tussen:true,type:'keuze',hint:'De doorgetrokken lijn is f, de streeplijn is g. Of vul een x tussen de snijpunten in.',opts:[{t:'f ligt boven',ok:boven==='f',f:'Kijk in de figuur: tussen de snijpunten ligt g hoger.'},{t:'g ligt boven',ok:boven==='g',f:'Kijk in de figuur: tussen de snijpunten ligt f hoger.'}],uit:`${boven} ligt boven. Bovenste − onderste = ${ver}`},
      {t:'De oppervlakte',type:'getal',hint:`Bereken ${integraal(p,q,`(${ver})`)}. ${SCHRIJF}`,velden:[{l:'oppervlakte =',a:A}],diag:[[-A,'Je hebt onderste − bovenste gedaan. Draai de volgorde om.']],tip:`Primitieve: ${pt2(prim([[-1,2],[p+q,1],[-p*q,0]]))}. Vul ${nl(q)} en ${nl(p)} in en trek af.`,uit:`De oppervlakte is ${uitk(A)}.`}],
    na:[x=>Math.abs(f(x)-g(x)),p,q,A],res:`Tussen ${ft} en ${gt}: ${uitk(A)}`};
}
function vWentel(){
  const T=kies([()=>{const b=kies([2,4,6,9]);return {t:'√x',k:'x',f:Math.sqrt,a:0,b,I:b*b/2,P:'½x²'};},
    ()=>{const c=kies([1,2,3]),b=kies([1,2,3]);return {t:c===1?'x':c+'x',k:(c===1?'':c*c)+'x²',f:x=>c*x,a:0,b,I:c*c*b**3/3,P:br(c*c/3)+'x³',L:c*b**2/2};},
    ()=>{const b=kies([1,2]);return {t:'x²',k:'x⁴',f:x=>x*x,a:0,b,I:b**5/5,P:'⅕x⁵'};},
    ()=>{const b=kies([1,2,3]),c=kies([1,2]);return {t:`x + ${c}`,k:`x² + ${2*c}x + ${c*c}`,f:x=>x+c,a:0,b,I:((b+c)**3-c**3)/3,P:`⅓x³ + ${c===1?'':c}x² + ${c*c===1?'':c*c}x`,fk:`x² + ${c*c}`};},
    ()=>{const b=kies([2,3,4]);return {t:'1/x',k:'1/x²',f:x=>1/x,a:1,b,I:1-1/b,P:'−1/x'};}])(),V0=Math.PI*T.I;
  const fk=T.fk||(T.t==='√x'?'√x':T.t==='x²'?'x⁴ : 2':T.t==='1/x'?'2/x':'2'+(T.t.length>1?' · ':'')+T.t);
  return {tag:'omwentelingslichaam',ask:`Het gebied onder f(x) = ${T.t} van x = ${T.a} tot x = ${T.b} draait om de x-as.`,big:'Bereken de inhoud. Rond af op twee decimalen.',cap:['Omwentelingslichaam','Elke doorsnede is een cirkel met straal f(x). De oppervlakte daarvan is π · f(x)².'],
    scene:()=>wentel(T.f,T.a,T.b,{titel:`f(x) = ${T.t}`,alt:`Het lichaam dat ontstaat als ${T.t} om de x-as draait`}),
    steps:[{t:'Kwadrateer f',tussen:true,type:'keuze',hint:'De straal is f(x). In de oppervlakte van een cirkel staat de straal in het kwadraat.',opts:hussel([{t:`f(x)² = ${T.k}`,ok:true},{t:`f(x)² = ${fk}`,f:T.fk?`(x + c)² heeft ook een dubbel product.`:'Kwadrateren is keer zichzelf.'}]),uit:`f(x)² = ${T.k}`},
      {t:'De integraal van f²',type:'getal',hint:`Een primitieve van ${T.k} is ${T.P}. Vul ${T.b} en ${T.a} in. ${SCHRIJF}`,velden:[{l:`${integraal(T.a,T.b,'f(x)²')} =`,a:T.I}],diag:T.L&&Math.abs(T.L-T.I)>.01?[[T.L,'Je hebt f geïntegreerd in plaats van f².'],[T.L**2,'Kwadrateer eerst en integreer dan. Andersom geeft iets anders.']].filter(d=>Math.abs(d[0]-T.I)>.01):[],tip:`Vul de grenzen in ${T.P} in en trek af.`,uit:`De integraal is ${uitk(T.I)}.`},
      {t:'Maal π',type:'getal',hint:'Inhoud = π · de integraal van f².',velden:[{l:'inhoud =',a:V0,tol:.011,toon:nl(r2(V0))}],diag:[[2*V0,'Gebruik π, niet 2π. Je telt cirkels op, geen omtrekken.',.02],[T.I,'Vermenigvuldig nog met π.']],tip:`π · ${nl(r2(T.I))}`,uit:`π · ${br(T.I)} ≈ ${nl(r2(V0))}`}],
    na:[x=>Math.PI*T.f(x)**2,T.a,T.b,V0],res:`${T.t} om de x-as, ${T.a} tot ${T.b}: ≈ ${nl(r2(V0))}`};
}
function vGemiddeld(){
  const T=kies([()=>{const b=kies([2,3,6]);return {t:'x²',f:x=>x*x,a:0,b,I:b**3/3};},()=>{const b=kies([2,4,6]);return {t:`${b}x − x²`,f:x=>b*x-x*x,a:0,b,I:b**3/6};},()=>{const a=kies([0,1,2]),b=a+kies([2,3,4]),c=rnd(1,5);return {t:`2x + ${c}`,f:x=>2*x+c,a,b,I:b*b-a*a+c*(b-a)};},()=>{const b=kies([2,4]);return {t:'x³',f:x=>x**3,a:0,b,I:b**4/4};}])(),len=T.b-T.a,M=T.I/len,v=rond([T.f],T.a,T.b+.2);
  return {tag:'gemiddelde waarde',ask:`Gegeven is f(x) = ${T.t} op het interval van ${T.a} tot ${T.b}.`,big:'Bereken de gemiddelde waarde van f op dit interval.',cap:['Gemiddelde waarde','Zoek de hoogte van een rechthoek met dezelfde breedte en dezelfde oppervlakte.'],
    scene:fa=>graf({v,titel:`f(x) = ${T.t}`,f:[{f:T.f}],onder:vlak(v,T.f,T.a,T.b)+(fa>=2?vlak(v,()=>M,T.a,T.b,undefined,'#b45309',.25):''),hlijn:fa>=2?[{y:M,t:`gemiddeld ${nl(r2(M))}`}]:[],alt:`Gebied onder ${T.t}`}),
    steps:[{t:'De integraal',type:'getal',tussen:true,hint:`Bereken ${integraal(T.a,T.b,`(${T.t})`)}. ${SCHRIJF}`,velden:[{l:'integraal =',a:T.I}],tip:'Zoek een primitieve, vul de grenzen in en trek af.',uit:`De integraal is ${uitk(T.I)}.`},
      {t:'Deel door de breedte',type:'getal',hint:`Het interval is ${len} breed. Deel de integraal daardoor.`,velden:[{l:'gemiddelde =',a:M}],diag:[[T.I,'Dat is de oppervlakte. Deel nog door de breedte van het interval.'],[(T.f(T.a)+T.f(T.b))/2,'Dat is het gemiddelde van begin en eind. Bij een kromme grafiek klopt dat niet.'],[T.I/T.b,`Deel door de breedte ${len}, niet door ${T.b}.`]].filter(d=>Math.abs(d[0]-M)>.01),tip:`${nl(r2(T.I))} : ${len}`,uit:`${br(T.I)} : ${len} = ${uitk(M)}`}],
    na:[x=>T.f(x)/len,T.a,T.b,M],res:`Gemiddelde van ${T.t} op [${T.a}, ${T.b}]: ${uitk(M)}`};
}
function vEffectief(){
  const lijn=Math.random()<.5,A=kies(lijn?[2,3,5,6]:[4,5,10,12,20,325]),b=lijn?kies([1,2,3]):null,f=lijn?x=>A*x/b:x=>A*Math.sin(x),t=lijn?(A/b===1?'x':br2(A/b)===Math.round(A/b)?`${A/b}x`:`${A}x : ${b}`):`${A} · sin x`,B=lijn?b:2*Math.PI,ms=lijn?A*A/3:A*A/2,E=Math.sqrt(ms),v=lijn?rond([f],0,b+.2):{x0:0,x1:7,y0:-A*1.3,y1:A*1.3};
  return {tag:'effectieve waarde',ask:lijn?`Een zaagtandspanning stijgt van 0 naar ${A} volt volgens f(x) = ${t}, van x = 0 tot x = ${b}. Daarna begint hij opnieuw.`:`Een wisselspanning is f(x) = ${t} volt. Eén periode loopt van 0 tot 2π.`,big:'Bereken de effectieve waarde. Rond af op één decimaal.',cap:['Effectieve waarde','Kwadrateer, neem het gemiddelde en trek de wortel. In het Engels: root mean square.'],
    scene:fa=>graf({v,titel:`f(x) = ${t}`,f:[{f,van:0,tot:B}],hlijn:fa>=2?[{y:E,t:`effectief ${nl(r1(E))}`}]:[],alt:`Grafiek van ${t}`}),
    steps:[{t:'Gemiddelde van f²',type:'getal',hint:lijn?`f(x)² = (${t})². Een primitieve van x² is ⅓x³. Integreer van 0 tot ${b} en deel door ${b}.`:'Het gemiddelde van sin²x over een hele periode is ½.',velden:[{l:'gemiddelde van f² =',a:ms,tol:.051}],diag:[[A*A,'Dat is het maximum van f², niet het gemiddelde.'],[lijn?A*A/4:0,'Eerst kwadrateren, dan pas middelen.',.02]],tip:lijn?`${A}² : 3`:`${A}² · ½`,uit:lijn?`${A}² : 3 ${isBreuk(ms)||Number.isInteger(ms)?'=':'≈'} ${nl(r2(ms))}`:`${A}² · ½ = ${nl(ms)}`},
      {t:'Trek de wortel',type:'getal',hint:'De effectieve waarde is de wortel uit het gemiddelde van f².',velden:[{l:'effectieve waarde (V) =',a:E,tol:.051,toon:nl(r1(E))}],diag:[[A/2,'Dat is de helft van de top. Trek de wortel uit het gemiddelde van f².',.051]],tip:`√${nl(r2(ms))}`,uit:`√${nl(r2(ms))} ≈ ${nl(r1(E))} V${lijn?'':'. Bij een sinus is dat de top gedeeld door √2'}.`}],
    na:[x=>f(x)**2/B,0,B,ms],res:`${t}: effectief ≈ ${nl(r1(E))} V`};
}
function vBenader(){
  const S=Math.random()<.5,T=kies([{t:'x²',f:x=>x*x,a:0,b:4},{t:'1/x',f:x=>1/x,a:1,b:3},{t:'√x',f:Math.sqrt,a:0,b:4},{t:'2ˣ',f:x=>2**x,a:0,b:4},{t:'x³',f:x=>x**3,a:0,b:2},{t:'meting'}]);
  if(T.t==='meting'){const y=[0,rnd(2,5),rnd(5,8),rnd(4,8),rnd(0,3)];T.a=0;T.b=kies([4,8,12]);const h=T.b/4;T.y=y;T.f=x=>{const i=klem(Math.floor(x/h),0,3);return y[i]+(y[i+1]-y[i])*(x/h-i);};}
  const n=4,h=(T.b-T.a)/n,xs=Array.from({length:5},(_,i)=>T.a+i*h),ys=T.y||xs.map(x=>Math.round(T.f(x)*1000)/1000),w=S?[1,4,2,4,1]:[1,2,2,2,1],som=ys.reduce((s,y,i)=>s+y*w[i],0),R=som*h/(S?3:2),andere=ys.reduce((s,y,i)=>s+y*(S?[1,2,2,2,1]:[1,4,2,4,1])[i],0)*h/(S?2:3),v=rond([T.f],T.a,T.b),naam=S?'Simpson':'trapezium';
  const meet=T.t==='meting';
  return {tag:S?'regel van Simpson':'trapeziumregel',ask:meet?`Een landmeter meet elke ${nl(h)} meter de breedte y (in meter) van een vijver van ${T.b} meter lang.`:`In de tabel staan waarden van f(x) = ${T.t}.`,big:`Benader ${meet?'de oppervlakte van de vijver':'de integraal'} met ${S?'de regel van Simpson':'de trapeziumregel'}. Gebruik 4 stroken.`,tabel:{rijen:[['x',...xs],['y',...ys]]},
    cap:[S?'Regel van Simpson':'Trapeziumregel',S?'Simpson legt een parabool door steeds drie punten. De gewichten zijn 1, 4, 2, 4, 1.':'De bovenkant van elke strook is een schuine lijn. De gewichten zijn 1, 2, 2, 2, 1.'],
    scene:fa=>graf({v,f:meet?[]:[{f:T.f,van:T.a,tot:T.b}],onder:fa?stroken(v,meet?x=>ys[Math.round((x-T.a)/h)]??T.f(x):T.f,T.a,T.b,n,S?'simpson':'trapezium'):'',punten:xs.map((x,i)=>({x,y:ys[i]})),alt:'Vijf punten en vier stroken'}),
    steps:[{t:'De strookbreedte',tussen:true,type:'getal',hint:`Het interval van ${T.a} tot ${T.b} is verdeeld in 4 gelijke stroken.`,velden:[{l:'h =',a:h}],diag:[[(T.b-T.a)/5,'Er zijn 5 punten, maar 4 stroken.']],tip:`(${T.b} − ${T.a}) : 4`,uit:`h = ${nl(h)}`},
      {t:'De gewogen som',tussen:true,type:'getal',hint:S?'Tel op: 1 · eerste + 4 · tweede + 2 · derde + 4 · vierde + 1 · laatste.':'Tel op: eerste + laatste + 2 · alle waarden ertussen.',velden:[{l:'som =',a:som,tol:.011}],diag:[[ys.reduce((a,b)=>a+b,0),'Je hebt de waarden gewoon opgeteld. De middelste tellen zwaarder mee.',.01]],tip:ys.map((y,i)=>`${w[i]} · ${nl(y)}`).join(' + '),uit:ys.map((y,i)=>`${w[i]} · ${nl(y)}`).join(' + ')+` = ${nl(som)}`},
      {t:'De benadering',type:'getal',hint:`Vermenigvuldig de som met h : ${S?3:2}. Rond af op twee decimalen.`,velden:[{l:'benadering =',a:R,tol:.011,toon:nl(r2(R))}],diag:[[som*h,`Deel nog door ${S?3:2}.`,.011],[andere,S?'Dat is de trapeziumregel. Bij Simpson zijn de gewichten 1, 4, 2, 4, 1 en deel je door 3.':'Dat is de regel van Simpson. Hier vraagt de opgave de trapeziumregel.',.011]].filter(d=>Math.abs(d[0]-R)>.03),tip:`${nl(som)} · ${nl(h)} : ${S?3:2}`,uit:`${nl(som)} · ${nl(h)} : ${S?3:2} ≈ ${nl(r2(R))}${meet?' m²':''}`}],
    res:`${naam}, ${meet?'vijver':T.t}: ≈ ${nl(r2(R))}`};
}
function vZwaartepunt(){
  const T=kies([()=>{const h=kies([2,3,4,6]),b=kies([3,6]);return {t:h/b===1?'x':br(h/b)+'x',f:x=>h/b*x,b,A:h*b/2,M:h*b*b/3,yz:h/3};},()=>{const b=kies([1,2,3]);return {t:'x²',f:x=>x*x,b,A:b**3/3,M:b**4/4,yz:3*b*b/10};},()=>{const b=kies([1,4]);return {t:'√x',f:Math.sqrt,b,A:2/3*b**1.5,M:.4*b**2.5,yz:3/8*Math.sqrt(b)};}])(),xz=T.M/T.A,v=rond([T.f],0,T.b);
  return {tag:'zwaartepunt',ask:`Een plaatje heeft de vorm van het gebied onder f(x) = ${T.t}, van x = 0 tot x = ${T.b}.`,big:'Bereken de x-coördinaat van het zwaartepunt.',cap:['Zwaartepunt','Een strook op afstand x telt mee met gewicht x · f(x). Deel het moment door de oppervlakte.'],
    scene:fa=>graf({v,titel:`f(x) = ${T.t}`,f:[{f:T.f,van:0,tot:T.b}],vlijn:[{x:T.b}],onder:vlak(v,T.f,0,T.b),punten:fa>=3?[{x:xz,y:T.yz,t:`Z (${nl(r2(xz))}; ${nl(r2(T.yz))})`,cls:'top'}]:[],alt:`Plaatje onder ${T.t}`}),
    steps:[{t:'De oppervlakte',type:'getal',hint:`Bereken ${integraal(0,T.b,T.t)}. ${SCHRIJF}`,velden:[{l:'A =',a:T.A}],tip:'Zoek een primitieve van f en vul de grenzen in.',uit:`A = ${uitk(T.A)}`},
      {t:'Het moment',type:'getal',hint:`Vermenigvuldig f eerst met x. Bereken dan ${integraal(0,T.b,'x · f(x)')}.`,velden:[{l:'M =',a:T.M}],diag:[[T.A*T.b,'Zet x · f(x) in de integraal, niet de hele breedte ervoor.']].filter(d=>Math.abs(d[0]-T.M)>.01),tip:'Schrijf x · f(x) als één macht van x en primitiveer.',uit:`M = ${uitk(T.M)}`},
      {t:'Deel',type:'getal',hint:'x van het zwaartepunt = moment : oppervlakte.',velden:[{l:'x =',a:xz,tol:.011}],diag:[[T.A/T.M,'Je hebt omgekeerd gedeeld.',.005],[T.b/2,'Dat is het midden van het interval. Rechts zit meer oppervlakte dan links.']].filter(d=>Math.abs(d[0]-xz)>.03),tip:`${nl(r2(T.M))} : ${nl(r2(T.A))}`,uit:`x = ${uitk(xz)}. Het zwaartepunt ligt rechts van het midden, want daar is het plaatje het hoogst.`}],
    na:[x=>x*T.f(x)/T.A,0,T.b,xz],res:`Zwaartepunt onder ${T.t} tot ${T.b}: x = ${uitk(xz)}`};
}
function vPartieel(){
  const e=Math.E,T=kies([
    ()=>{const c=kies([1,2,3]),b=kies([1,2]);return {t:`${c===1?'':c}x · eˣ`,f:x=>c*x*Math.exp(x),a:0,b,u:`${c===1?'':c}x`,dv:'eˣ',v:'eˣ',vf:'x · eˣ⁻¹',du:`${c}`,rand:c*b*Math.exp(b),rest:c*(Math.exp(b)-1),restT:`${c===1?'':c+' · '}eˣ`,waarom:`Van ${c===1?'':c}x blijft na differentiëren alleen een getal over.`};},
    ()=>{const c=kies([1,2,4]);return {t:`${c===1?'':c}x · cos x`,f:x=>c*x*Math.cos(x),a:0,b:Math.PI/2,bt:'½π',u:`${c===1?'':c}x`,dv:'cos x',v:'sin x',vf:'−sin x',du:`${c}`,rand:c*Math.PI/2,rest:c,restT:`${c===1?'':c+' · '}sin x`,waarom:`Van ${c===1?'':c}x blijft na differentiëren alleen een getal over.`};},
    ()=>{const c=kies([1,2,3]);return {t:`${c===1?'':c}x · sin x`,f:x=>c*x*Math.sin(x),a:0,b:Math.PI,bt:'π',u:`${c===1?'':c}x`,dv:'sin x',v:'−cos x',vf:'cos x',du:`${c}`,rand:c*Math.PI,rest:0,restT:`−${c===1?'':c+' · '}cos x`,waarom:`Van ${c===1?'':c}x blijft na differentiëren alleen een getal over.`};},
    ()=>({t:'x · ln x',f:x=>x*Math.log(x),a:1,b:e,bt:'e',u:'ln x',dv:'x',v:'½x²',vf:'1',du:'1/x',rand:e*e/2,rest:(e*e-1)/4,restT:'½x',waarom:'ln x wordt eenvoudiger als je hem differentieert: 1/x.'})])(),bt=T.bt||nl(T.b),U=T.rand-T.rest,v=rond([T.f],T.a,T.b),som=`∫ ${T.t} dx`;
  return {tag:'partieel integreren',ask:`Bereken op twee decimalen, van x = ${T.a} tot x = ${bt}.`,big:som,cap:['Partieel integreren','∫ u · v′ dx = [u · v] − ∫ u′ · v dx. Kies u zo dat hij eenvoudiger wordt.'],
    scene:fa=>graf({v,titel:`f(x) = ${T.t}`,f:[{f:T.f}],vlijn:[{x:T.b,t:`x = ${bt}`}],onder:vlak(v,T.f,T.a,T.b),alt:`Gebied onder ${T.t}`}),
    steps:[{t:'Kies u',type:'keuze',hint:'Welke factor wordt eenvoudiger als je hem differentieert?',opts:hussel([{t:`u = ${T.u}`,ok:true},{t:`u = ${T.dv}`,f:`Dan blijft de tweede integraal even moeilijk. ${T.waarom}`}]),uit:`u = ${T.u} en v′ = ${T.dv}. ${T.waarom}`},
      {t:'Zoek v',tussen:true,type:'keuze',hint:`v is een primitieve van ${T.dv}.`,opts:hussel([{t:`v = ${T.v}`,ok:true},{t:`v = ${T.vf}`,f:`De afgeleide daarvan is niet ${T.dv}.`}]),uit:`v = ${T.v} en u′ = ${T.du}`},
      {t:'De randterm',type:'getal',hint:`Vul x = ${bt} en x = ${T.a} in u · v in en trek af.`,velden:[{l:'[u · v] =',a:T.rand,tol:.011,toon:nl(r2(T.rand))}],tip:`u · v = ${T.u} · ${T.v.startsWith('−')?`(${T.v})`:T.v}. Bij x = ${T.a} komt er 0 uit.`,uit:`[u · v] ≈ ${nl(r2(T.rand))}`},
      {t:'Trek de tweede integraal af',type:'getal',hint:`De tweede integraal is ∫ ${T.restT} dx, van ${T.a} tot ${bt}. Trek die uitkomst af van de randterm.`,velden:[{l:'integraal =',a:U,tol:.011,toon:nl(r2(U))}],diag:[[T.rand+T.rest,'Trek de tweede integraal af, tel hem niet op.',.011]].filter(d=>Math.abs(d[0]-U)>.03),tip:`${nl(r2(T.rand))} − ${T.rest<0?`(${nl(r2(T.rest))})`:nl(r2(T.rest))}`,uit:`${nl(r2(T.rand))} − ${nl(r2(T.rest))} ≈ ${nl(r2(U))}`}],
    na:[T.f,T.a,T.b,U],res:`∫ ${T.t} dx van ${T.a} tot ${bt}: ≈ ${nl(r2(U))}`};
}
function vBreuksplits(){
  const p=kies([-3,-2,-1]),q=kies([1,2,3]),A=kies([1,2,3,-1,-2]),B=kies([1,2,3,4].filter(x=>x!==-A)),t1=A+B,t0=-A*q-B*p,tel=pt2([[t1,1],[t0,0]]),F=n=>`x ${n<0?'+':'−'} ${Math.abs(n)}`,a=q+1,b=q+kies([2,3,4]),U=A*Math.log((b-p)/(a-p))+B*Math.log((b-q)/(a-q)),f=x=>A/(x-p)+B/(x-q),v=rond([f],a,b+.5);
  return {tag:'breuksplitsen',ask:`Splits de breuk in A/(${F(p)}) + B/(${F(q)}). Bereken daarna de integraal van ${a} tot ${b}.`,big:`(${tel}) / ((${F(p)})(${F(q)}))`,cap:['Breuksplitsen','Twee losse breuken kun je wel primitiveren. Elk stuk geeft een logaritme.'],
    scene:fa=>graf({v,f:[{f,van:q+.1}],vlijn:[{x:a},{x:b}],onder:vlak(v,f,a,b),alt:'Gebied onder een gebroken functie'}),
    steps:[{t:'Zoek A en B',type:'getal',hint:`Er geldt ${tel} = A(${F(q)}) + B(${F(p)}). Vul x = ${nl(p)} in voor A en x = ${q} voor B.`,velden:[{l:'A =',a:A},{l:'B =',a:B}],diagFn:w=>w[0]===B&&w[1]===A&&A!==B?`Je hebt A en B verwisseld. A hoort bij ${F(p)}.`:null,tip:`x = ${nl(p)} geeft ${nl(t1*p+t0)} = A · (${nl(p-q)}). x = ${q} geeft ${nl(t1*q+t0)} = B · ${nl(q-p)}.`,uit:`${nl(A)}/(${F(p)}) + ${nl(B)}/(${F(q)})`},
      {t:'Bereken de integraal',type:'getal',hint:`Primitieve: ${nl(A)} · ln |${F(p)}| + ${nl(B)} · ln |${F(q)}|. Vul ${b} en ${a} in. Rond af op twee decimalen.`,velden:[{l:'integraal =',a:U,tol:.011,toon:nl(r2(U))}],diag:[[-U,'Je hebt de grenzen omgedraaid.',.011]],tip:`${nl(A)} · ln(${b-p}/${a-p}) + ${nl(B)} · ln(${b-q}/${a-q})`,uit:`${nl(A)} · ln(${b-p}/${a-p}) + ${haak(B)} · ln(${b-q}/${a-q}) ≈ ${nl(r2(U))}`}],
    na:[x=>(t1*x+t0)/((x-p)*(x-q)),a,b,U],res:`A = ${nl(A)}, B = ${nl(B)}, integraal ≈ ${nl(r2(U))}`};
}
function staafBeeld(L,z,I){const x0=80,w=400,y=260,zx=x0+z*w;return {vb:'0 0 560 520',alt:`Een staaf van ${nl(L)} meter die draait om ${z?'het midden':'een uiteinde'}`,
  svg:`<path d="M${zx-60} ${y-95}A110 60 0 0 1 ${zx+60} ${y-95}" fill="none" stroke="#b45309" stroke-width="4"/><path d="M${zx+66} ${y-88}l-16 -2 9 -13z" fill="#b45309"/><line x1="${zx}" y1="${y-150}" x2="${zx}" y2="${y+90}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 6"/><rect x="${x0}" y="${y-14}" width="${w}" height="28" rx="6" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="3"/><rect x="${x0+w*.8}" y="${y-14}" width="16" height="28" fill="var(--vak)"/><circle cx="${zx}" cy="${y}" r="7" fill="var(--ink)"/><line x1="${zx}" y1="${y+42}" x2="${x0+w*.8+8}" y2="${y+42}" stroke="var(--ink)" stroke-width="2"/><path d="M${x0+w*.8+8} ${y+42}l-10 -5v10z" fill="var(--ink)"/>`+label((zx+x0+w*.8)/2,y+68,'afstand r')+label(280,y+130,`lengte ${nl(L)} m`)+(I!=null?label(280,60,`I = ${nl(r2(I))} kg·m²`,'var(--ink)',22):'')};}
function vTraagheid(){
  const L=kies([1,2,3]),m=kies([1.5,3,6,9,12]),mid=Math.random()<.5,lam=m/L,I=mid?m*L*L/12:m*L*L/3,a=mid?-L/2:0,b=mid?L/2:L;
  return {tag:'traagheidsmoment',ask:`Een dunne, overal even zware staaf heeft een massa van ${nl(m)} kg en een lengte van ${L} m.`,big:`Bereken het traagheidsmoment bij draaien om ${mid?'het midden':'een uiteinde'}.`,cap:['Traagheidsmoment','Verdeel de staaf in stukjes. Elk stukje telt mee met massa · afstand² tot de draai-as.'],
    scene:fa=>staafBeeld(L,mid?.5:0,fa>=3?I:null),
    steps:[{t:'Massa per meter',tussen:true,type:'getal',hint:'Deel de massa door de lengte.',velden:[{l:'massa per meter (kg/m) =',a:lam}],diag:[[m*L,'Delen door de lengte, niet keer.']].filter(d=>Math.abs(d[0]-lam)>.01),tip:`${nl(m)} : ${L}`,uit:`${nl(m)} : ${L} = ${nl(lam)} kg/m`},
      {t:'De grenzen',type:'getal',hint:'Zet r = 0 bij de draai-as. Waar begint en eindigt de staaf dan?',velden:[{l:'van r =',a},{l:'tot r =',a:b}],tip:mid?'De as zit in het midden: aan beide kanten zit de halve lengte.':'De as zit aan een uiteinde: de staaf ligt helemaal aan één kant.',uit:`van ${nl(a)} tot ${nl(b)}`},
      {t:'Het traagheidsmoment',type:'getal',hint:`Bereken ∫ ${nl(lam)} · r² dr tussen die grenzen. Een primitieve van r² is ⅓r³.`,velden:[{l:'I (kg·m²) =',a:I}],diag:[[mid?m*L*L/3:m*L*L/12,mid?'Dat hoort bij draaien om een uiteinde.':'Dat hoort bij draaien om het midden.'],[lam*L*L/2,'Je hebt r gebruikt in plaats van r².'],[m*L*L,'Niet alle massa zit aan het eind van de staaf.']].filter(d=>Math.abs(d[0]-I)>.01),tip:mid?`${nl(lam)} · ⅓ · (${nl(b)}³ − (${nl(a)})³)`:`${nl(lam)} · ⅓ · ${nl(b)}³`,uit:`I = ${uitk(I)} kg·m². In het algemeen: ${mid?'1/12':'1/3'} · m · L².`}],
    na:[x=>lam*x*x,a,b,I],res:`Staaf ${nl(m)} kg, ${L} m, om ${mid?'het midden':'een uiteinde'}: ${uitk(I)} kg·m²`};
}
const VWO=[vMacht,vStand,vBepaald,vKettingTerug,vOnderAs,vTussen,vWentel,vGemiddeld,vBenader],EXTRA=[vEffectief,vZwaartepunt,vPartieel,vBreuksplits,vTraagheid];
const LEVELS=[
  {id:1,title:'Primitieve van een macht',ex:'6x² → 2x³',desc:'Verhoog de exponent en deel door de nieuwe exponent.',maak:vMacht},
  {id:2,title:'Bekende primitieven',ex:'cos x → sin x',desc:'Herken de primitieve van sin x, cos x, eˣ, 1/x en wortels.',maak:vStand},
  {id:3,title:'Bepaalde integraal',ex:'F(b) − F(a)',desc:'Bereken de oppervlakte onder een grafiek met een primitieve.',maak:vBepaald},
  {id:4,title:'Kettingregel terug',ex:'(2x + 1)³ → ⅛(2x + 1)⁴',desc:'Primitiveer een functie van ax + b.',maak:vKettingTerug},
  {id:5,title:'Onder de x-as',ex:'integraal −4 → oppervlakte 4',desc:'Let op het verschil tussen integraal en oppervlakte.',maak:vOnderAs},
  {id:6,title:'Tussen twee grafieken',ex:'bovenste − onderste',desc:'Zoek de snijpunten en bereken het ingesloten gebied.',maak:vTussen},
  {id:7,title:'Omwentelingslichaam',ex:'π · ∫ f(x)² dx',desc:'Bereken de inhoud als een gebied om de x-as draait.',maak:vWentel},
  {id:8,title:'Gemiddelde waarde',ex:'oppervlakte : breedte',desc:'Bereken de gemiddelde hoogte van een grafiek.',maak:vGemiddeld},
  {id:9,title:'Benaderen',ex:'trapezium en Simpson',desc:'Benader een oppervlakte met vier stroken.',maak:vBenader},
  {id:10,niv:['ho'],title:'Effectieve waarde',ex:'√ van het gemiddelde van f²',desc:'Bereken de effectieve waarde van een wisselspanning.',maak:vEffectief},
  {id:11,niv:['ho'],title:'Zwaartepunt',ex:'moment : oppervlakte',desc:'Zoek het punt waarop een plaatje balanceert.',maak:vZwaartepunt},
  {id:12,niv:['ho'],title:'Partieel integreren',ex:'x · eˣ',desc:'Integreer een product van twee functies.',maak:vPartieel},
  {id:13,niv:['ho'],title:'Breuksplitsen',ex:'A/(x − p) + B/(x − q)',desc:'Splits een breuk en integreer de stukken.',maak:vBreuksplits},
  {id:14,niv:['ho'],title:'Traagheidsmoment',ex:'∫ r² dm',desc:'Bereken hoe zwaar een staaf op gang komt bij draaien.',maak:vTraagheid},
  {id:15,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen van jouw niveau door elkaar.',maak:()=>kies(HO()?VWO.concat(EXTRA,EXTRA):VWO)()},
];
const startBeeld=()=>{const v={x0:-1,x1:6,y0:-1,y1:7},f=x=>-.4*(x-3)**2+5;return graf({v,f:[{f}],onder:vlak(v,f,1,5),vlijn:[{x:1,t:'a'},{x:5,t:'b'}],alt:'Het gebied onder een grafiek tussen a en b'});};

/* ---------- Vrij proberen ---------- */
const VF={
  kwadraat:{t:'x²',f:x=>x*x,F:x=>x**3/3,Ft:'⅓x³',F2:x=>x**5/5,a:-2,b:4,v:{x0:-3,x1:5,y0:-2,y1:17}},
  wortel:{t:'√x',f:x=>x<0?NaN:Math.sqrt(x),F:x=>2/3*Math.max(x,0)**1.5,Ft:'⅔x√x',F2:x=>x*x/2,a:0,b:9,v:{x0:-1,x1:10,y0:-1,y1:5}},
  lijn:{t:'½x − 1',f:x=>x/2-1,F:x=>x*x/4-x,Ft:'¼x² − x',F2:x=>(x/2-1)**3*2/3,a:-2,b:8,v:{x0:-3,x1:9,y0:-4,y1:5}},
  derde:{t:'¼x³ − x',f:x=>x**3/4-x,F:x=>x**4/16-x*x/2,Ft:'¹⁄₁₆x⁴ − ½x²',F2:x=>x**7/112-x**5/10+x**3/3,a:-3,b:3,v:{x0:-4,x1:4,y0:-5,y1:5}},
  sinus:{t:'sin x',f:Math.sin,F:x=>-Math.cos(x),Ft:'−cos x',F2:x=>x/2-Math.sin(2*x)/4,a:-3,b:9,v:{x0:-4,x1:10,y0:-3,y1:3}},
  macht:{t:'eˣ',f:Math.exp,F:Math.exp,Ft:'eˣ',F2:x=>Math.exp(2*x)/2,a:-3,b:2,v:{x0:-4,x1:3,y0:-1,y1:9}}};
let V=Object.assign({modus:'opp',fn:'kwadraat',a:0,b:2,n:6,soort:'midden'},lees('vrij',{}));if(!VF[V.fn])V.fn='kwadraat';
const SOORT=[['links','Links'],['midden','Midden'],['trapezium','Trapezium'],['simpson','Simpson']];
function renderVrij(){
  const m=V.modus,S=VF[V.fn];V.a=klem(V.a,S.a,S.b-.5);V.b=klem(V.b,V.a+.5,S.b);if(V.soort==='simpson'&&m==='opp'&&V.n%2)V.n++;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Stroken</i> benader je de oppervlakte met smalle stroken. Bij <i>Oppervlakte groeit</i> zie je hoe de primitieve ontstaat: de stippellijn geeft aan hoeveel oppervlakte er al is. Bij <i>Omwentelen</i> draait het gebied om de x-as.</p>','Kies een functie, schuif met de grenzen en kijk wat er gebeurt.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['opp','Stroken'],['groei','Oppervlakte groeit'],['wentel','Omwentelen']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    <label class="veld"><span>Functie</span><select id="vfn" style="min-height:44px;font-size:1.1rem">${Object.entries(VF).map(([k,o])=>`<option value="${k}" ${k===V.fn?'selected':''}>f(x) = ${o.t}</option>`).join('')}</select></label>
    ${m==='opp'?`<div class="pick"><span class="seg" role="group" aria-label="Soort strook">${SOORT.map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>`:''}
    ${schuif('a','a',S.a,S.b-.5,.5,V.a)+schuif('b','b',S.a+.5,S.b,.5,V.b)}${m==='groei'?'':schuif('n','n',V.soort==='simpson'&&m==='opp'?2:1,40,V.soort==='simpson'&&m==='opp'?2:1,V.n)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;renderVrij();$(`[data-soort="${V.soort}"]`).focus();});
  $('#vfn').onchange=e=>{V.fn=e.target.value;const N=VF[V.fn];V.a=Math.max(0,N.a);V.b=Math.min(2,N.b);renderVrij();$('#vfn').focus();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;if(k==='a'&&V.b<V.a+.5)V.b=V.a+.5;if(k==='b'&&V.a>V.b-.5)V.a=V.b-.5;for(const q of ['a','b','n'])if($('#s_'+q)){$('#s_'+q).value=V[q];$('#o_'+q).textContent=nl(V[q]);}vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const S=VF[V.fn],{a,b,n}=V,rw=(x,y)=>`<tr><td>${x}</td><td>${y}</td></tr>`,v=S.v,U=S.F(b)-S.F(a),nl4=x=>(Math.abs(x)<5e-5?0:x).toFixed(3).replace('.',',').replace('-','−'),grens=[{x:a,t:'a'},{x:b,t:'b'}];
  if(V.modus==='opp'){const B=benader(S.f,a,b,n,V.soort);
    toon(graf({v,titel:`f(x) = ${S.t}`,f:[{f:S.f}],vlijn:grens,onder:stroken(v,S.f,a,b,n,V.soort),alt:`${n} stroken onder ${S.t} van ${nl(a)} tot ${nl(b)}`}));
    $('#vform').textContent=`${n} ${n===1?'strook':'stroken'} samen: ${nl4(B)}`;$('#vtab').innerHTML=rw('integraal van a tot b',nl4(U))+rw('verschil',nl4(B-U))+rw('breedte van een strook',nl4((b-a)/n));
    caption(n<12?'Nog grove stroken':'Smalle stroken',`Maak n groter: het verschil met de integraal wordt kleiner.${Math.min(...Array.from({length:21},(_,i)=>S.f(a+(b-a)*i/20)))<-1e-9?' Een strook onder de x-as telt negatief mee.':''}`);return;}
  if(V.modus==='groei'){const O=x=>S.F(x)-S.F(a);
    toon(graf({v,titel:`f(x) = ${S.t}`,f:[{f:S.f},{f:O,cls:'g-f2',van:Math.max(a,v.x0)}],onder:vlak(v,S.f,a,b),punten:[{x:b,y:S.f(b),t:'f(b)'},{x:b,y:O(b),t:'oppervlakte tot b',cls:'top',plaats:'onder'}],vlijn:grens,alt:`Oppervlakte onder ${S.t} die groeit met b`}));
    $('#vform').textContent=`F(x) = ${S.Ft}`;$('#vtab').innerHTML=rw('F(b) − F(a)',nl4(U))+rw('f(b), de hoogte bij b',nl4(S.f(b)))+rw('helling van de stippellijn bij b',nl4(S.f(b)));
    caption('De oppervlakte groeit','Schuif met b. Hoe hoger f, hoe steiler de stippellijn. Die lijn is een primitieve van f.');return;}
  const I=Math.PI*(S.F2(b)-S.F2(a)),h=(b-a)/n;let B=0;for(let i=0;i<n;i++)B+=Math.PI*S.f(a+(i+.5)*h)**2*h;
  toon(wentel(S.f,a,b,{n,titel:`f(x) = ${S.t}`,straal:false,alt:`${n} schijven van ${S.t} om de x-as`}));
  $('#vform').textContent=`${n} ${n===1?'schijf':'schijven'} samen: ${nl4(B)}`;$('#vtab').innerHTML=rw('π · ∫ f(x)² dx',nl4(I))+rw('verschil',nl4(B-I))+rw('dikte van een schijf',nl4(h));
  caption('Omwentelen','Elke schijf is een platte cilinder met straal f(x). Met meer schijven past het beter.');
}

/* ---------- Uitleg ---------- */
const WP={x0:-1,x1:6,y0:-1,y1:8},wf=x=>-.35*(x-3.4)**2+6;
const WALKS=[
  {n:'Oppervlakte',s:[
    {id:'stroken',t:'Een kromme rand',p:'Hoe bereken je de oppervlakte onder een kromme grafiek? Verdeel het gebied in smalle <b>stroken</b>. Elke strook is een rechthoek: hoogte f(x) keer breedte.',sc:()=>graf({v:WP,f:[{f:wf}],vlijn:[{x:1,t:'a'},{x:5,t:'b'}],onder:stroken(WP,wf,1,5,8,'midden'),alt:'Acht stroken onder een kromme grafiek'})},
    {id:'smaller',t:'Steeds smaller',p:'Maak de stroken smaller en neem er meer. De som komt steeds dichter bij de echte oppervlakte. De waarde waar hij naartoe gaat, heet de <b>integraal</b>.',sc:()=>graf({v:WP,f:[{f:wf}],vlijn:[{x:1,t:'a'},{x:5,t:'b'}],onder:stroken(WP,wf,1,5,40,'midden'),alt:'Veertig smalle stroken onder dezelfde grafiek'})},
    {id:'teken',t:'Het integraalteken',p:'Je schrijft ∫ f(x) dx, met de <b>grenzen</b> a en b onder en boven het teken. Lees: tel alle stroken op met hoogte f(x) en een heel kleine breedte dx, van a tot b.',sc:()=>graf({v:WP,titel:'∫ f(x) dx, van a tot b',f:[{f:wf}],vlijn:[{x:1,t:'a'},{x:5,t:'b'}],onder:vlak(WP,wf,1,5),alt:'Het gebied van a tot b is gekleurd'})}]},
  {n:'Primitieve',s:[
    {id:'terug',t:'Terug van de afgeleide',p:'Een <b>primitieve</b> F van f is een functie met F′ = f. Je gaat dus de andere kant op dan bij differentiëren. Voorbeeld: F(x) = x³ is een primitieve van f(x) = 3x².',sc:()=>graf({v:{x0:-3,x1:3,y0:-9,y1:9},titel:'f(x) = 3x² en F(x) = x³',f:[{f:x=>3*x*x},{f:x=>x**3,cls:'g-f2'}],alt:'Grafiek van 3x² en van x³'})},
    {id:'macht',t:'De regel voor machten',p:'Bij xⁿ verhoog je de exponent met 1. Daarna deel je door de nieuwe exponent. Zo wordt x⁴ de primitieve <b>⅕x⁵</b>, en 6x² wordt 6 · ⅓x³ = <b>2x³</b>. Voor x⁻¹ werkt dit niet: de primitieve van 1/x is ln |x|.',sc:()=>graf({v:{x0:-3,x1:3,y0:-9,y1:9},titel:'f(x) = x⁴ en F(x) = ⅕x⁵',f:[{f:x=>x**4},{f:x=>x**5/5,cls:'g-f2'}],alt:'Grafiek van x⁴ en van een vijfde x⁵'})},
    {id:'constante',t:'Waarom + C?',p:'x³, x³ + 2 en x³ − 5 hebben alle drie de afgeleide 3x². Er zijn dus oneindig veel primitieven. Daarom schrijf je <b>F(x) + C</b>. C is een vast getal.',sc:()=>graf({v:{x0:-3,x1:3,y0:-9,y1:9},titel:'x³ + C',f:[{f:x=>x**3},{f:x=>x**3+3,cls:'g-f2'},{f:x=>x**3-4,cls:'g-f3'}],alt:'Drie grafieken met dezelfde vorm, omhoog en omlaag geschoven'})},
    {id:'groeit',t:'Oppervlakte is een primitieve',p:'Schuif de rechtergrens een heel klein stukje op. Er komt een strook bij met hoogte f(x). De oppervlakte groeit dus precies zo snel als f(x) hoog is. Daarom is de oppervlakte een <b>primitieve</b> van f.',sc:()=>graf({v:WP,f:[{f:wf}],vlijn:[{x:1,t:'a'}],onder:vlak(WP,wf,1,4)+vlak(WP,wf,4,4.3,undefined,'#b45309',.6),boven:label(X(WP,4.15),Y(WP,wf(4))-14,'nieuwe strook','#b45309'),alt:'Rechts komt een smalle strook bij het gekleurde gebied'})},
    {id:'hoofdstelling',t:'Bovengrens min ondergrens',p:'De integraal van f van a tot b is <b>F(b) − F(a)</b>. Voorbeeld: 2x van 1 tot 4. Een primitieve is x². Dus 4² − 1² = 16 − 1 = <b>15</b>. De constante C valt weg.',sc:()=>{const v={x0:-1,x1:5,y0:-1,y1:9};return graf({v,titel:'f(x) = 2x',f:[{f:x=>2*x}],vlijn:[{x:1},{x:4}],onder:vlak(v,x=>2*x,1,4),boven:label(X(v,2.9),Y(v,2),'15','var(--ink)',26),alt:'Gebied onder 2x van 1 tot 4 met oppervlakte 15'});}},
    {id:'ketting-terug',t:'Kettingregel terug',p:'Een primitieve van cos(3x) is ⅓ · sin(3x). Differentieer je sin(3x), dan komt er een 3 bij. Die haal je weg door te <b>delen door 3</b>. Dit werkt alleen als er binnenin een lijn staat, zoals 3x + 2.',sc:()=>graf({v:{x0:-1,x1:4,y0:-2,y1:2},titel:'cos(3x) en ⅓ · sin(3x)',f:[{f:x=>Math.cos(3*x)},{f:x=>Math.sin(3*x)/3,cls:'g-f2'}],alt:'Grafiek van cos(3x) en een derde sin(3x)'})}]},
  {n:'Boven, onder en tussen',s:[
    {id:'onder-as',t:'Onder de x-as',p:'Onder de x-as is f(x) negatief. Zo’n strook telt <b>negatief</b> mee in de integraal. Bij x − 2 van 0 tot 4 komt er 0 uit: −2 en +2 heffen elkaar op. De oppervlakte is wel 2 + 2 = 4.',sc:()=>{const v={x0:-1,x1:5,y0:-3,y1:3},f=x=>x-2;return graf({v,titel:'f(x) = x − 2',f:[{f}],onder:vlak(v,f,0,2,undefined,'#b45309')+vlak(v,f,2,4),boven:label(X(v,.7),Y(v,-.6),'−2')+label(X(v,3.3),Y(v,.5),'+2'),alt:'Een driehoek onder en een driehoek boven de x-as'});}},
    {id:'grenzen',t:'Eerst de grenzen',p:'Een gebied tussen twee grafieken loopt van <b>snijpunt</b> tot snijpunt. Los daarom eerst f(x) = g(x) op. Bij x² = x + 2 krijg je (x + 1)(x − 2) = 0, dus x = −1 of x = 2.',sc:()=>{const v={x0:-3,x1:4,y0:-1,y1:7};return graf({v,f:[{f:x=>x*x},{f:x=>x+2,cls:'g-f2'}],punten:[{x:-1,y:1,t:'x = −1'},{x:2,y:4,t:'x = 2'}],alt:'Parabool en lijn met twee snijpunten'});}},
    {id:'verschil',t:'Bovenste min onderste',p:'Elke strook is <b>bovenste − onderste</b> hoog. Hier: (x + 2) − x². De integraal van −1 tot 2 is 3⅓ − (−1⅙) = <b>4½</b>. Het maakt niet uit of het gebied onder de x-as ligt.',sc:()=>{const v={x0:-3,x1:4,y0:-1,y1:7},f=x=>x*x,g=x=>x+2;return graf({v,f:[{f},{f:g,cls:'g-f2'}],onder:vlak(v,f,-1,2,g),boven:`<line x1="${X(v,.5)}" y1="${Y(v,.25)}" x2="${X(v,.5)}" y2="${Y(v,2.5)}" stroke="#b45309" stroke-width="7"/>`,alt:'Het gebied tussen parabool en lijn, met één strook'});}}]},
  {n:'Inhoud en gemiddelde',s:[
    {id:'wentelen',t:'Draaien om de x-as',p:'Laat een gebied om de x-as draaien. Er ontstaat een <b>omwentelingslichaam</b>, zoals een vaas op een draaischijf. Elke doorsnede is een cirkel met straal f(x).',sc:()=>wentel(x=>1.2+.7*Math.sin(x*1.3),0,5,{alt:'Een vaas die ontstaat door een grafiek om de x-as te draaien'})},
    {id:'schijven',t:'Schijven optellen',p:'Snijd het lichaam in dunne schijven. Een schijf heeft oppervlakte π · f(x)² en dikte dx. Tel ze op: inhoud = <b>π · ∫ f(x)² dx</b>. Bij √x van 0 tot 4: π · ∫ x dx = π · 8 ≈ 25,13.',sc:()=>wentel(Math.sqrt,0,4,{n:9,titel:'f(x) = √x',alt:'Negen schijven die samen het lichaam vormen'})},
    {id:'gemiddelde',t:'Gemiddelde waarde',p:'Strijk het gebied glad tot een rechthoek met dezelfde breedte. De hoogte daarvan is het <b>gemiddelde</b>: integraal gedeeld door b − a. Bij x² van 0 tot 3: 9 : 3 = <b>3</b>.',sc:()=>{const v={x0:-1,x1:4,y0:-1,y1:10},f=x=>x*x;return graf({v,titel:'f(x) = x²',f:[{f}],onder:vlak(v,f,0,3)+vlak(v,()=>3,0,3,undefined,'#b45309'),hlijn:[{y:3,t:'gemiddeld 3'}],alt:'Gebied onder x² en een rechthoek met dezelfde oppervlakte'});}}]},
  {n:'Benaderen',s:[
    {id:'trapezium',t:'Trapeziumregel',p:'Lukt een primitieve niet, of heb je alleen metingen? Verbind de punten met rechte lijnen. Met strookbreedte h: <b>h/2 · (y₀ + 2y₁ + 2y₂ + … + yₙ)</b>. De buitenste waarden tellen één keer, de rest twee keer.',sc:()=>graf({v:WP,f:[{f:wf}],onder:stroken(WP,wf,1,5,4,'trapezium'),punten:[1,2,3,4,5].map(x=>({x,y:wf(x)})),alt:'Vier trapezia onder een kromme'})},
    {id:'simpson',t:'Regel van Simpson',p:'Simpson legt door steeds drie punten een <b>parabool</b>. Dat past veel beter. Je krijgt <b>h/3 · (y₀ + 4y₁ + 2y₂ + 4y₃ + y₄)</b>. Het aantal stroken moet even zijn.',sc:()=>{const v={x0:-1,x1:7,y0:-1,y1:6},f=x=>3+2*Math.sin(x);return graf({v,f:[{f}],onder:stroken(v,f,0,6,4,'simpson'),punten:[0,1.5,3,4.5,6].map(x=>({x,y:f(x)})),alt:'Twee paraboolstukken door vijf punten'});}}]},
  {n:'Hbo en wo',s:[
    {id:'effectief',t:'Effectieve waarde',p:'Het gemiddelde van een wisselspanning is 0, maar een lamp brandt wel. Het vermogen hangt af van het kwadraat. Dus: <b>kwadrateer, middel, trek de wortel</b>. Bij A · sin x komt er A : √2 uit.',sc:()=>graf({v:{x0:0,x1:7,y0:-2,y1:2},titel:'sin x en sin²x',f:[{f:Math.sin},{f:x=>Math.sin(x)**2,cls:'g-f2'}],hlijn:[{y:.5,t:'gemiddelde van sin²x: ½'}],alt:'sin x en sin²x met het gemiddelde een half'})},
    {id:'zwaartepunt',t:'Zwaartepunt',p:'Op welke x balanceert een plaatje? Elke strook telt mee met afstand · oppervlakte. Dus x = <b>∫ x · f(x) dx : ∫ f(x) dx</b>. Voor de driehoek onder y = x van 0 tot 3: 9 : 4½ = <b>2</b>.',sc:()=>{const v={x0:-1,x1:4,y0:-1,y1:4},f=x=>x;return graf({v,titel:'f(x) = x',f:[{f,van:0,tot:3}],vlijn:[{x:3}],onder:vlak(v,f,0,3),punten:[{x:2,y:1,t:'Z (2, 1)',cls:'top'}],alt:'Driehoek met zwaartepunt (2, 1)'});}},
    {id:'partieel',t:'Partieel integreren',p:'Voor een product gebruik je <b>∫ u · v′ dx = [u · v] − ∫ u′ · v dx</b>. Kies u zo dat u′ eenvoudiger is. Bij x · eˣ: u = x en v = eˣ. Dan is een primitieve x · eˣ − eˣ.',sc:()=>{const v={x0:-1,x1:3,y0:-1,y1:9},f=x=>x*Math.exp(x);return graf({v,titel:'f(x) = x · eˣ',f:[{f},{f:x=>(x-1)*Math.exp(x),cls:'g-f2'}],onder:vlak(v,f,0,1),alt:'Grafiek van x eˣ en een primitieve'});}},
    {id:'breuksplitsen',t:'Breuksplitsen',p:'5/((x − 1)(x + 4)) kun je zo niet primitiveren. Splits de breuk: <b>1/(x − 1) − 1/(x + 4)</b>. Controleer door ze weer onder één noemer te zetten. Een primitieve is ln |x − 1| − ln |x + 4|.',sc:()=>{const v={x0:-1,x1:7,y0:-1,y1:4};return graf({v,f:[{f:x=>5/((x-1)*(x+4)),van:1.05},{f:x=>1/(x-1),cls:'g-f2',van:1.05},{f:x=>-1/(x+4),cls:'g-f3'}],vlijn:[{x:1,t:'x = 1'}],alt:'Een breuk en de twee eenvoudige breuken waaruit hij bestaat'});}},
    {id:'traagheid',t:'Traagheidsmoment',p:'Hoe zwaar komt iets draaiend op gang? Elk stukje telt mee met massa · afstand²: <b>I = ∫ r² dm</b>. Voor een staaf die om het uiteinde draait is dat ⅓ · m · L². Om het midden is het maar 1/12 · m · L².',sc:()=>staafBeeld(2,0,null)}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-delen',t:'Vergeten te delen',p:'Na het verhogen van de exponent moet je nog <b>delen</b> door de nieuwe exponent. Controleer altijd door te differentiëren.',sc:()=>foutBeeld('f(x) = x³\nF(x) = x⁴','f(x) = x³\nF(x) = ¼x⁴')},
    {id:'fout-teken',t:'Een negatieve oppervlakte',p:'Een integraal kan negatief zijn, een <b>oppervlakte</b> niet. Snijdt de grafiek de x-as, reken de stukken dan apart uit.',sc:()=>foutBeeld('integraal = −4\noppervlakte = −4','integraal = −4\noppervlakte = 4')},
    {id:'fout-kwadraat',t:'Eerst kwadrateren',p:'Bij een omwentelingslichaam integreer je <b>f(x)²</b>. Je mag niet eerst integreren en dan pas kwadrateren.',sc:()=>foutBeeld('x van 0 tot 3\nπ · (4½)² ≈ 63,62','x van 0 tot 3\nπ · ∫ x² dx = π · 9 ≈ 28,27')}]}];
const LAB={id:'integreren',NIVEAUS:[['vwo','vwo'],['ho','hbo/wo','effectieve waarde, zwaartepunt, partieel integreren, breuksplitsen en traagheidsmoment']],standaardNiveau:'vwo',titel:'Integreren',LEVELS,startBeeld,startCap:'Oppervlakte onder een grafiek',WALKS,HULP,renderVrij,
  leerpadNoot:'Machten en wortels herhaal je bij <a href="herleidlab.html">Herleiden</a>, oppervlaktes van gewone figuren bij <a href="oppervlaktelab.html">Oppervlakte</a>.',
  uitlegInfo:['Wat is integreren?','Integreren is heel veel kleine stukjes optellen. Vaak zijn dat smalle stroken onder een grafiek. Met een primitieve kun je de uitkomst precies berekenen.'],
  doelen:['Je kunt een primitieve geven van machten, sin x, cos x, eˣ en 1/x.','Je kunt een primitieve geven van een functie van ax + b.','Je kunt een bepaalde integraal berekenen.','Je kent het verschil tussen een integraal en een oppervlakte.','Je kunt de oppervlakte tussen twee grafieken berekenen.','Je kunt de inhoud van een omwentelingslichaam berekenen.','Je kunt de gemiddelde waarde van een functie berekenen.','Je kunt een integraal benaderen met de trapeziumregel en de regel van Simpson.','Hbo/wo: je kunt een effectieve waarde, een zwaartepunt en een traagheidsmoment berekenen.','Hbo/wo: je kunt partieel integreren en breuksplitsen.'],
  opRij:`<div class="tabelvak"><table><thead><tr><th>functie</th><th>een primitieve</th></tr></thead><tbody>
    <tr><td>xⁿ (n ≠ −1)</td><td>x<sup>n + 1</sup> : (n + 1)</td></tr><tr><td>1/x</td><td>ln |x|</td></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>sin x</td><td>−cos x</td></tr><tr><td>cos x</td><td>sin x</td></tr><tr><td>f(ax + b)</td><td>1/a · F(ax + b)</td></tr></tbody></table></div>
    <p class="hand">Integraal van a tot b: F(b) − F(a) · tussen twee grafieken: ∫ (bovenste − onderste) dx · om de x-as: π · ∫ f(x)² dx · gemiddelde: integraal : (b − a).</p>`};
