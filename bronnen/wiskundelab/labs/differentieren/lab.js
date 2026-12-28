/* Differentiëren: van gemiddelde helling naar afgeleide, de rekenregels, en toepassingen (raaklijn, toppen, optimaliseren, Newton-Raphson).
   Hoger niveau: impliciet en logaritmisch differentiëren en parameterkrommen. */
const G=OefenGrafiek,/* Een titel midden boven staat in de weg als de y-as daar loopt: dan valt hij weg (de formule staat ook in de vraag). */
  grafiek=o=>G.grafiek(o.titel&&Math.abs((o.v.x0+o.v.x1)/2)<.24*(o.v.x1-o.v.x0)?{...o,titel:undefined}:o);
const VAKK='#1d4fd8',BRUIN='#8a5a00',INKT='#16233b';
const f1=n=>+n.toFixed(1);
const SUPS={'-':'⁻',0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
const sup=n=>n===1?'':String(n).split('').map(c=>SUPS[c]).join('');
const plus=(k,s='')=>k===0?'':(k<0?' − ':' + ')+nl(Math.abs(k))+s;           // vervolgterm met teken
const haak=s=>/ [+−] |^−|\//.test(s)?`(${s})`:s;                               // haakjes waar het nodig is
const rond=(x,d=2)=>nl(Math.round(x*10**d)/10**d);
const metn=x=>x<0?`(${nl(x)})`:nl(x);
/* Een veelterm: pol([[3,2],[-4,1]]) is 3x² − 4x. t = tekst, g = functie, d() = de afgeleide veelterm. */
function pol(a,x='x'){
  a=a.filter(([k])=>k!==0);let t='';
  a.forEach(([k,n],i)=>{const m=Math.abs(k),kern=n===0?nl(m):(m===1?'':nl(m))+x+sup(n);t+=i?(k<0?' − ':' + ')+kern:(k<0?'−':'')+kern;});
  return {a,t:t||'0',g:v=>a.reduce((s,[k,n])=>s+k*v**n,0),d:()=>pol(a.filter(([,n])=>n!==0).map(([k,n])=>[k*n,n-1]),x)};
}
/* Keuzes: goed = {t,g}, fouten = [{t,g,f}]. Een foute keuze die toch gelijk is aan de goede, valt weg. */
function keus(goed,fouten,max=3){
  const zelfde=(p,q)=>p&&q&&[.7,1.3,2.1].every(x=>Math.abs(p(x)-q(x))<1e-9*(1+Math.abs(p(x)))),uit=[{t:goed.t,ok:true}];
  for(const o of fouten)if(uit.length<=max&&!zelfde(o.g,goed.g)&&!uit.some(u=>u.t===o.t))uit.push({t:o.t,f:o.f});
  return hussel(uit);
}
const getalStap=(t,hint,velden,uit,meer={})=>({t,type:'getal',hint,velden,uit,tip:hint,...meer});
const keusStap=(t,hint,opts,uit,meer={})=>({t,type:'keuze',hint,opts,uit,...meer});
const af=(l,a,d=2)=>({l,a,tol:.6*10**-d,toon:rond(a,d)});
/* Venster rond een grafiek op [a, b]; y ruim genoeg voor de genoemde punten. */
function vens(f,a,b,meer=[]){
  const ys=[0,...meer];for(let i=0;i<=40;i++){const y=f(a+(b-a)*i/40);if(Number.isFinite(y))ys.push(y);}
  const lo=Math.min(...ys),hi=Math.max(...ys),st=G.stapVoor((hi-lo)*1.2||4);return {x0:Math.min(a,-1),x1:Math.max(b,1),y0:Math.floor((lo-(hi-lo)*.08)/st)*st-(lo<0?0:st),y1:Math.ceil((hi+(hi-lo)*.08)/st)*st};
}
const lijn=(a,x0,y0)=>x=>a*(x-x0)+y0;
/* Een bord met regels tekst. Een regel is een tekst of een lijst stukken [tekst, kleur]. */
function bord(regels,alt){
  const lang=r=>typeof r==='string'?r.length:r.reduce((s,q)=>s+q[0].length,0),n=regels.length,h=Math.min(84,430/n),y0=260-(n-1)*h/2;
  return {svg:'<rect x="14" y="14" width="532" height="492" rx="14" fill="#fff" stroke="#d6dde8" stroke-width="2"/>'+regels.map((r,i)=>{const m=Math.min(30,900/Math.max(1,lang(r)));
    return `<text x="280" y="${f1(y0+i*h+m/3)}" text-anchor="middle" font-size="${f1(m)}" font-weight="700" fill="${INKT}" xml:space="preserve">${typeof r==='string'?esc(r):r.map(([t,k])=>`<tspan fill="${k||INKT}">${esc(t)}</tspan>`).join('')}</text>`;}).join(''),vb:'0 0 560 520',alt:alt||regels.map(r=>typeof r==='string'?r:r.map(q=>q[0]).join('')).join('; ')};
}

/* ---------- 1. Gemiddelde helling ---------- */
function vGemiddeld(){
  let F,p,q;do{F=pol([[kies([1,1,2,-1,.5]),2],[rnd(-4,4),1],[rnd(-3,5),0]]);p=rnd(-3,2);q=p+rnd(2,4);}while(F.g(p)===F.g(q)||Math.abs(F.g(p))>20||Math.abs(F.g(q))>20);
  const context=Math.random()<.35&&F.a[0][0]>0;if(context){F=pol([[kies([.5,1,1.5,2]),2],[rnd(1,4),1]],'t');p=rnd(0,2);q=p+rnd(2,4);}
  const a=F.g(p),b=F.g(q),h=(b-a)/(q-p),n=context?'s':'f',x=context?'t':'x',v={...vens(F.g,p-1,q+1),...(context?{x0:0,xnaam:'t',ynaam:'s'}:{})};
  return {tag:'gemiddelde helling',ask:context?`Een voorwerp trekt op. Voor de afstand geldt s(t) = ${F.t}, met s in meter en t in seconde.`:`Gegeven is f(x) = ${F.t}.`,
    big:context?`Bereken de gemiddelde snelheid op [${p}, ${q}].`:`Bereken de gemiddelde helling op [${nl(p)}, ${nl(q)}].`,cap:['Gemiddelde helling','Δy : Δx = de verandering van y gedeeld door de verandering van x.'],proef:null,
    scene:fa=>grafiek({v,f:[{f:F.g,van:context?0:undefined}],punten:fa>=1?[{x:p,y:a,t:'P'},{x:q,y:b,t:'Q'}]:[],segment:fa>=1?[{x1:p,y1:a,x2:q,y2:b,cls:'g-seg2'}]:[],alt:'Grafiek met een interval'}),
    steps:[getalStap('Bereken de y-waarden','Vul de grenzen van het interval in de formule in.',[{l:`${n}(${nl(p)})`,a},{l:`${n}(${nl(q)})`,a:b}],`${n}(${nl(p)}) = ${nl(a)} en ${n}(${nl(q)}) = ${nl(b)}`),
      getalStap(context?'Gemiddelde snelheid':'Gemiddelde helling','Deel het verschil in y door het verschil in x. Houd dezelfde volgorde aan.',[{l:context?'snelheid (m/s)':'Δy : Δx',a:h,tol:.006,toon:rond(h)}],`Δy : Δx = (${nl(b)} − ${metn(a)}) : (${nl(q)} − ${metn(p)}) = ${nl(b-a)} : ${nl(q-p)} ${Math.abs(h*100-Math.round(h*100))<1e-9?'=':'≈'} ${rond(h)}`,
        {diag:[[b-a,`Dat is alleen Δ${context?'s':'y'}. Deel nog door Δ${x}.`],[-h,'Let op het teken: trek bij y en bij x in dezelfde volgorde af.'],...(Math.abs((q-p)/(b-a)-h)>.02?[[(q-p)/(b-a),`Je hebt Δ${x} door Δ${context?'s':'y'} gedeeld. Het moet andersom.`]]:[])]})],
    res:`${F.t} op [${nl(p)}, ${nl(q)}]: ${rond(h)}`};
}

/* ---------- 2. Van gemiddelde helling naar helling in een punt ---------- */
function vPunt(){
  const a=kies([1,2,3,-1]),b=rnd(-4,4),p=rnd(0,3),F=pol([[a,2],[b,1]]),m=2*a*p+b,q=h=>a*(2*p+h)+b,y=F.g(p),v=vens(F.g,p-2,p+2);
  const beeld=fa=>grafiek({v,titel:`f(x) = ${F.t}`,f:[{f:F.g},...(fa>=1&&fa<3?[{f:lijn(q(fa>1?.01:.1),p,y),cls:'g-f2'}]:[]),...(fa>=3?[{f:lijn(m,p,y),cls:'g-f2'}]:[])],punten:[{x:p,y,t:fa>=3?`helling ${nl(m)}`:'P'}],alt:'Grafiek met punt P'});
  const basis={tag:'helling in een punt',cap:['Helling in een punt','Maak het interval steeds kleiner. De snijlijn draait naar de raaklijn toe.'],proef:{f:F.g,df:F.d().g},scene:beeld,res:`${F.t}: helling ${nl(m)} bij x = ${p}`};
  if(NIV!=='havo'&&Math.random()<.5){
    const k=m,ok=`${nl(k)}${a===1?' + h':a===-1?' − h':plus(a,'h')}`.replace(/^0 \+ /,'').replace(/^0 − /,'−');
    return {...basis,ask:`Gegeven is f(x) = ${F.t}. Je kijkt naar het interval [${p}, ${p} + h].`,big:`Bereken de helling in x = ${p} met een limiet.`,
      steps:[keusStap('Vereenvoudig het differentiequotiënt',`Werk (f(${p} + h) − f(${p})) : h uit. Deel elke term door h.`,keus({t:ok,g:x=>k+a*x},[{t:`${nl(k)}h${plus(a)}h²`.replace(/([+−] )1h²/,'$1h²').replace(/^0h \+ /,'').replace(/^0h − /,'−'),g:x=>k*x+a*x*x,f:'Dat is f('+p+' + h) − f('+p+'). Deel nog door h.'},{t:`${nl(k-b||k+1)}${a===1?' + h':a===-1?' − h':plus(a,'h')}`.replace(/^0 \+ /,'').replace(/^0 − /,'−'),g:x=>(k-b||k+1)+a*x,f:`Kijk ook naar de term met x: ${b?`${nl(b)}h : h = ${nl(b)}`:`die is hier 0`}.`},{t:nl(k+a),g:()=>k+a,f:'De h blijft nog staan. Je hebt h = 1 ingevuld.'}]),`(f(${p} + h) − f(${p})) : h = ${ok}`),
        getalStap('Neem de limiet','Laat h naar 0 gaan. Wat blijft er over?',[{l:`f′(${p})`,a:m}],`Als h naar 0 gaat, blijft ${nl(m)} over. Dus f′(${p}) = ${nl(m)}.`,{diag:[[m+a,'Vul niet h = 1 in. Laat h naar 0 gaan.']]})],
      scene:fa=>beeld(fa>=2?3:fa)};
  }
  return {...basis,ask:`Gegeven is f(x) = ${F.t}. Je zoekt de helling in het punt met x = ${p}.`,big:'Maak het interval steeds kleiner.',
    steps:[getalStap(`Interval [${p}; ${nl(p+.1)}]`,`Bereken (f(${nl(p+.1)}) − f(${p})) : 0,1.`,[{l:'Δy : Δx',a:q(.1),tol:.0051}],`(${nl(F.g(p+.1))} − ${metn(y)}) : 0,1 = ${nl(q(.1))}`,{diag:[[F.g(p+.1)-y,'Dat is Δy. Deel nog door 0,1.',.0005]]}),
      getalStap(`Interval [${p}; ${nl(p+.01)}]`,`Bereken (f(${nl(p+.01)}) − f(${p})) : 0,01. Rond niet tussendoor af.`,[{l:'Δy : Δx',a:q(.01),tol:.0021}],`Δy : Δx = ${nl(q(.01))}`),
      getalStap('Helling in het punt',`Naar welk geheel getal gaan ${nl(q(.1))} en ${nl(q(.01))} toe?`,[{l:`helling bij x = ${p}`,a:m}],`De gemiddelde helling gaat naar ${nl(m)}. Dat is de helling in het punt.`)]};
}

/* ---------- 3. Hellinggrafiek ---------- */
/* Klein assenstelsel zonder getallen, om grafieken naast elkaar te zetten. */
function mini(f,[x,y,w,h],naam,{x0=-4,x1=4,top=5,punten=[],cls='g-f'}={}){
  const X=v=>x+(v-x0)/(x1-x0)*w,Y=v=>y+h/2-v/top*h/2;let d='',aan=false;
  for(let i=0;i<=120;i++){const u=x0+(x1-x0)*i/120,z=f(u);if(Math.abs(z)>top){aan=false;continue;}d+=(aan?'L':'M')+f1(X(u))+' '+f1(Y(z));aan=true;}
  let o=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#d6dde8" stroke-width="1.5"/>`;
  for(let u=Math.ceil(x0);u<=x1;u++)o+=`<line x1="${f1(X(u))}" y1="${y}" x2="${f1(X(u))}" y2="${y+h}" stroke="${u===0?INKT:'#dfe5ee'}" stroke-width="${u===0?2:1}"/>`;
  o+=`<line x1="${x}" y1="${y+h/2}" x2="${x+w}" y2="${y+h/2}" stroke="${INKT}" stroke-width="2"/><path class="${cls}" d="${d}"/>`+punten.map(([u,z])=>`<circle class="g-pt top" cx="${f1(X(u))}" cy="${f1(Y(z))}" r="6"/>`).join('');
  return o+`<text x="${x+10}" y="${y+24}" class="g-letter" style="font-size:20px" fill="${INKT}">${naam}</text>`;
}
function vHelling(){
  if(Math.random()<.4)return vHellingTeken();
  let F,D,nul;
  if(Math.random()<.45){const a=kies([.5,-.5]),t=kies([-2,-1,1,2]);F=x=>a*(x-t)**2-3*Math.sign(a);D=x=>2*a*(x-t);nul=[t];}
  else{const [p,q]=kies([[-2,2],[-3,1],[-1,3],[-2,1],[-1,2],[0,3],[-3,0]]),a=kies([.5,-.5]),mid=(p+q)/2,ruw=x=>a*(x**3/3-(p+q)/2*x*x+p*q*x),c=ruw(mid);F=x=>ruw(x)-c;D=x=>a*(x-p)*(x-q);nul=[p,q];}
  const spiegel=x=>D(-x),kand=hussel([{g:D,ok:true},{g:x=>-D(x),f:'Kijk waar f stijgt. Daar ligt de hellinggrafiek boven de x-as.'},{g:nul.length===2?F:spiegel,f:nul.length===2?'Dat is de grafiek van f zelf. Een hellinggrafiek toont hoe steil f is.':'De hellinggrafiek is 0 bij de top van f, niet ergens anders.'}]),L=['A','B','C'];
  return {tag:'hellinggrafiek',ask:'Boven zie je de grafiek van f. Eén hokje is 1.',big:'Welke hellinggrafiek hoort bij f?',cap:['Hellinggrafiek','De hellinggrafiek laat bij elke x zien hoe steil de grafiek van f is.'],proef:{f:F,df:D},
    scene:fa=>({svg:mini(F,[140,10,280,280],'f',{punten:fa>=1?nul.map(x=>[x,F(x)]):[]})+kand.map((k,i)=>mini(k.g,[8+184*i,320,176,176],L[i],{cls:'g-f2'})).join(''),vb:'0 0 560 520',alt:'Grafiek van f en drie mogelijke hellinggrafieken A, B en C'}),
    steps:[getalStap('Waar is de helling 0?',`Zoek waar f een ${nul.length===2?'maximum of minimum':'top'} heeft. Lees de x af.`,nul.map((x,i)=>({l:i?'en x =':'x =',a:x})),`De helling is 0 bij x = ${nul.map(nl).join(' en x = ')}`,{tussen:true,paar:nul.length===2}),
      keusStap('Kies de hellinggrafiek','Waar f stijgt, is de helling positief. Waar f daalt, is de helling negatief.',kand.map((k,i)=>({t:'grafiek '+L[i],ok:!!k.ok,f:k.f})),`Grafiek ${L[kand.findIndex(k=>k.ok)]}: 0 bij de top${nul.length===2?'pen':''}, positief waar f stijgt.`)],
    res:`hellinggrafiek met helling 0 bij x = ${nul.map(nl).join(' en ')}`};
}
function vHellingTeken(){
  let a,t,p,m;do{a=kies([.5,-.5,1,-1]);t=rnd(-2,2);p=t+kies([-3,-2,-1,1,2,3]);m=2*a*(p-t);}while(Math.abs(p)>4||Math.abs(m)>4||(p===0&&m===0));
  const c=-3*Math.sign(a),F=x=>a*(x-t)**2+c,D=x=>2*a*(x-t),v={x0:-6,x1:6,y0:-6,y1:6},y=F(p),r=lijn(m,p,y),st=p-1===0&&m===0?[2,2]:[p<4?p+1:p-1,m===0?1:0];
  const alg=fa=>({v,f:[{f:F},...(fa<2?[{f:r,cls:'g-f2',van:p-2,tot:p+2}]:[{f:D,cls:'g-f3'}])],punten:[{x:p,y,t:'P'}],alt:'Parabool met een raaklijn in P'});
  return {tag:'hellinggrafiek tekenen',ask:'Je ziet de grafiek van f (blauw) en de raaklijn in P (streeplijn).',big:`Zet bij x = ${nl(p)} het punt van de hellinggrafiek.`,cap:['Hellinggrafiek','De hoogte van het punt op de hellinggrafiek is de helling van f.'],proef:{f:F,df:D},
    scene:fa=>grafiek({...alg(fa),...(fa>=2?{punten:[{x:p,y,t:'P'},{x:p,y:m,cls:'top',t:pt(p,m)}],titel:'gestippeld: de hellinggrafiek'}:{})}),
    steps:[getalStap('Lees de helling af','Volg de raaklijn. Hoeveel gaat hij omhoog of omlaag als je 1 naar rechts gaat?',[{l:`helling bij x = ${nl(p)}`,a:m}],`1 naar rechts is ${m<0?`${nl(-m)} omlaag`:`${nl(m)} omhoog`}: de helling is ${nl(m)}`,{diag:[[-m,'Let op het teken: stijgt de raaklijn of daalt hij?'],...(y!==m&&y!==-m?[[y,'Dat is de hoogte van P. Je zoekt hoe steil de raaklijn is.']]:[])]}),
      {t:'Zet het punt',type:'teken',hint:`Sleep het punt naar x = ${nl(p)}, op de hoogte van de helling. Pijltjestoetsen werken ook.`,tk:{start:st,doel:[p,m]},beeld:([x,yy])=>grafiek({...alg(0),handles:[{k:'h',x,y:yy,naam:'punt van de hellinggrafiek'}],titel:pt(x,yy)}),
        fout:([x,yy])=>x!==p?`Het punt staat bij x = ${nl(x)}. Het moet bij x = ${nl(p)}.`:yy===y?'Dat is de hoogte van P zelf. Zet de helling uit, niet de y van P.':yy===-m?'Let op het teken van de helling.':`De hoogte is nu ${nl(yy)}. Neem de helling van de raaklijn.`,uit:`Bij x = ${nl(p)} is de helling ${nl(m)}: het punt is ${pt(p,m)}`}],
    res:`helling ${nl(m)} bij x = ${nl(p)}: punt ${pt(p,m)}`};
}

/* ---------- 4. Machtsregel ---------- */
function vMacht(){
  const breed=NIV!=='havo'&&Math.random()<.5||NIV==='havo'&&Math.random()<.2;
  if(breed){
    const n=kies([-1,-2,-3,.5,.5]),k=n===.5?kies([2,4,6,8]):kies([2,3,4,5]),t=n===.5?`${k}√x`:`${k}/x${sup(-n)}`,F=x=>k*x**n,D=x=>k*n*x**(n-1),e=m=>m===.5?'^0,5':m===-.5?'^(−0,5)':sup(m);
    const p=n===.5?kies([1,4,9]):kies([1,2]),w=D(p),kn=k*n===1?'':k*n===-1?'−':nl(k*n);
    return {tag:'machtsregel',ask:`Gegeven is f(x) = ${t}.`,big:'Schrijf als macht van x en bepaal de afgeleide.',cap:['Machtsregel','Geldt ook voor negatieve en gebroken exponenten: 1/xⁿ = x⁻ⁿ en √x = x^0,5.'],proef:{f:F,df:D,pos:true},
      scene:fa=>bord([`f(x) = ${t}`,...(fa>=1?[`f(x) = ${k}x${e(n)}`]:[]),...(fa>=2?[`f′(x) = ${kn}x${e(n-1)}`]:[]),...(fa>=3?[`f′(${p}) = ${nl(w)}`]:[])]),
      steps:[keusStap('Schrijf als macht',n===.5?'De wortel van x is x tot de macht een half.':'Staat x in de noemer, dan is de exponent negatief.',keus({t:`${k}x${e(n)}`,g:F},n===.5?[{t:`${k}x²`,g:x=>k*x*x,f:'Een wortel is geen kwadraat.'},{t:`${k}x⁻²`,g:x=>k/x/x,f:'Dat hoort bij x² in de noemer.'}]:[{t:`${k}x${sup(-n)}`,g:x=>k*x**-n,f:'Staat x in de noemer, dan is de exponent negatief.'},{t:`x${sup(n*k)}`,g:x=>x**(n*k),f:`De ${k} is een factor. Hij hoort niet in de exponent.`}]),`${t} = ${k}x${e(n)}`,{tussen:true}),
        keusStap('Bepaal de afgeleide','Zet de exponent als factor ervoor. Maak daarna de exponent 1 lager.',keus({t:`f′(x) = ${kn}x${e(n-1)}`,g:D},[{t:`f′(x) = ${kn}x${n===.5?'^1,5':sup(n+1)||''}`,g:x=>k*n*x**(n+1),f:`De exponent wordt 1 lager. ${nl(n)} − 1 = ${nl(n-1)}.`},{t:`f′(x) = ${kn}x${e(n)}`,g:x=>k*n*x**n,f:'Je bent vergeten de exponent 1 lager te maken.'},{t:`f′(x) = ${k}x${e(n-1)}`,g:x=>k*x**(n-1),f:'Je bent vergeten met de exponent te vermenigvuldigen.'}]),`f′(x) = ${nl(n)} · ${k} · x${e(n-1)} = ${kn}x${e(n-1)}`),
        getalStap(`Bereken f′(${p})`,`Vul x = ${p} in de afgeleide in. Rond af op twee decimalen.`,[af(`f′(${p})`,w)],`f′(${p}) ${Math.abs(w*100-Math.round(w*100))<1e-6?'=':'≈'} ${rond(w)}`,{diag:Math.abs(F(p)-w)>.02?[[F(p),`Dat is f(${p}). Vul in de afgeleide in.`]]:[]})],
      res:`${t} → ${kn}x${e(n-1)}`};
  }
  const n=kies([3,4,5]),F=pol([[kies([1,2,3,-2,-1,.5].filter(k=>k!==.5||n===4)),n],[nz(-5,5),2],[nz(-6,6),1],[nz(-9,9),0]]),D=F.d(),p=kies([1,2,-1]),w=D.g(p),a=F.a;
  const c=a[3][0],V1=pol(a.slice(0,3).map(([k,m])=>[k*m,m])),V2=pol(a.slice(0,3).map(([k,m])=>[k,m-1])),V3=pol([...D.a,[0,0]]);
  return {tag:'machtsregel',ask:`Gegeven is f(x) = ${F.t}.`,big:'Bepaal de afgeleide.',cap:['Machtsregel en somregel','f(x) = axⁿ geeft f′(x) = n · axⁿ⁻¹. Doe dat bij elke term.'],proef:{f:F.g,df:D.g},
    scene:fa=>bord([`f(x) = ${F.t}`,...(fa>=1?[`f′(x) = ${D.t}`]:[]),...(fa>=2?[`f′(${nl(p)}) = ${nl(w)}`]:[])]),
    steps:[keusStap('Kies de afgeleide','Doe elke term apart. De exponent komt ervoor en wordt daarna 1 lager. De afgeleide van een los getal is 0.',keus({t:`f′(x) = ${D.t}`,g:D.g},[{t:`f′(x) = ${D.t}${plus(c)}`,g:x=>D.g(x)+c,f:`Een los getal heeft helling 0. De ${nl(c)} valt dus weg.`},{t:`f′(x) = ${V1.t}`,g:V1.g,f:'Maak de exponent ook nog 1 lager.'},{t:`f′(x) = ${V2.t}`,g:V2.g,f:'Vermenigvuldig ook nog met de exponent.'}]),`f′(x) = ${D.t}`),
      getalStap(`Bereken f′(${nl(p)})`,`Vul x = ${nl(p)} in de afgeleide in.`,[{l:`f′(${nl(p)})`,a:w}],`f′(${nl(p)}) = ${nl(w)}`,{diag:F.g(p)!==w?[[F.g(p),`Dat is f(${nl(p)}). Vul in de afgeleide in.`]]:[]})],
    res:`${F.t} → ${D.t}`};
}
function nz(a,b){let k;do k=rnd(a,b);while(!k);return k;}

/* ---------- 5 t/m 8. Productregel, quotiëntregel, kettingregel, bijzondere functies ---------- */
const E=Math.E,FN={
  x:{t:'x',g:x=>x,dt:'1',dg:()=>1},x2:{t:'x²',g:x=>x*x,dt:'2x',dg:x=>2*x},x3:{t:'x³',g:x=>x**3,dt:'3x²',dg:x=>3*x*x},
  e:{t:'eˣ',g:Math.exp,dt:'eˣ',dg:Math.exp,fout:'xeˣ⁻¹',fg:x=>x*Math.exp(x-1)},sin:{t:'sin x',g:Math.sin,dt:'cos x',dg:Math.cos},cos:{t:'cos x',g:Math.cos,dt:'−sin x',dg:x=>-Math.sin(x)},ln:{t:'ln x',g:Math.log,dt:'1/x',dg:x=>1/x}};
const recht=(a,b)=>{const P=pol([[a,1],[b,0]]);return {t:P.t,g:P.g,dt:nl(a),dg:()=>a};},kwad=c=>{const P=pol([[1,2],[c,0]]);return {t:P.t,g:P.g,dt:'2x',dg:x=>2*x};};
const radiaal=s=>/sin|cos/.test(s)?' Zet je rekenmachine op radialen.':'';
const UK=VAKK,VK=BRUIN;
function vProduct(){
  let u,v,p;if(NIV==='havo'||Math.random()<.3){u=Math.random()<.5?FN.x2:kwad(nz(-4,5));v=recht(kies([2,3,4,-2]),nz(-5,5));p=kies([1,2,-1]);}
  else{[u,v]=kies([[FN.x2,FN.e],[FN.x,FN.sin],[FN.x3,FN.ln],[FN.x2,FN.cos],[FN.x3,FN.e],[FN.x2,FN.sin],[FN.x2,FN.ln],[recht(2,nz(-3,3)),FN.e]]);p=1;}
  const F=x=>u.g(x)*v.g(x),D=x=>u.dg(x)*v.g(x)+u.g(x)*v.dg(x),w=D(p),H=haak,ok=`${H(u.dt)} · ${H(v.t)} + ${H(u.t)} · ${H(v.dt)}`,ft=`${H(u.t)} · ${H(v.t)}`;
  return {tag:'productregel',ask:`Gegeven is f(x) = ${ft}.`,big:'Bepaal de afgeleide met de productregel.',cap:['Productregel','f = u · v geeft f′ = u′ · v + u · v′.'],proef:{f:F,df:D,pos:true},
    scene:fa=>bord([[['f(x) = '],[H(u.t),UK],[' · '],[H(v.t),VK]],...(fa>=1?[[['u′ = ',UK],[u.dt,UK],['     v′ = ',VK],[v.dt,VK]]]:[]),...(fa>=2?[[['f′(x) = '],[H(u.dt),UK],[' · '],[H(v.t),VK],[' + '],[H(u.t),UK],[' · '],[H(v.dt),VK]]]:[]),...(fa>=3?[`f′(${nl(p)}) ${p===1&&Math.abs(w-Math.round(w))>1e-6?'≈':'='} ${rond(w)}`]:[])]),
    steps:[keusStap('Bepaal u′ en v′',`Noem u = ${u.t} en v = ${v.t}. Neem van elk de afgeleide.`,keus({t:`u′ = ${u.dt} en v′ = ${v.dt}`},[{t:`u′ = ${v.dt} en v′ = ${u.dt}`,f:'Je hebt ze verwisseld. u is de eerste factor.'},{t:`u′ = ${u.t} en v′ = ${v.dt}`,f:'u′ is de afgeleide van u, niet u zelf.'},{t:`u′ = ${u.dt} en v′ = ${v.t==='eˣ'?v.fout:v.t}`,f:v.t==='eˣ'?'De machtsregel geldt voor xⁿ. Bij eˣ staat x in de exponent.':'v′ is de afgeleide van v, niet v zelf.'}]),`u′ = ${u.dt} en v′ = ${v.dt}`,{tussen:true}),
      keusStap('Zet ze in de regel','Eerste afgeleide keer tweede, plus eerste keer tweede afgeleide.',keus({t:`f′(x) = ${ok}`,g:D},[{t:`f′(x) = ${H(u.dt)} · ${H(v.dt)}`,g:x=>u.dg(x)*v.dg(x),f:'Je mag de afgeleiden niet zomaar vermenigvuldigen.'},{t:`f′(x) = ${H(u.dt)} · ${H(v.t)} − ${H(u.t)} · ${H(v.dt)}`,g:x=>u.dg(x)*v.g(x)-u.g(x)*v.dg(x),f:'Het minteken hoort bij de quotiëntregel. Bij een product tel je op.'},{t:`f′(x) = ${H(u.dt)} · ${H(v.t)}`,g:x=>u.dg(x)*v.g(x),f:'Je mist de tweede term: u · v′.'}]),`f′(x) = ${ok}`),
      getalStap(`Bereken f′(${nl(p)})`,`Vul x = ${nl(p)} in. Rond zo nodig af op twee decimalen.${radiaal(ft)}`,[af(`f′(${nl(p)})`,w)],`f′(${nl(p)}) = ${rond(u.dg(p))} · ${metn(+(Math.round(v.g(p)*100)/100))} + ${metn(+(Math.round(u.g(p)*100)/100))} · ${metn(+(Math.round(v.dg(p)*100)/100))} ${Math.abs(w-Math.round(w))<1e-6?'=':'≈'} ${rond(w)}`,{diag:Math.abs(u.dg(p)*v.dg(p)-w)>.02?[[u.dg(p)*v.dg(p),'Je hebt u′ · v′ uitgerekend. Gebruik de hele productregel.',.006]]:[]})],
    res:`${ft} → ${ok}`};
}
function vQuotient(){
  let u,v,p,n;do{u=Math.random()<.4?(Math.random()<.5?FN.x2:kwad(nz(-3,4))):recht(kies([1,2,3,-2]),nz(-5,5));const c=kies([1,1,2]),d=nz(-4,5);v=recht(c,d);p=rnd(-2,4);n=v.g(p);}while(![1,-1,2,-2,5].includes(n)||Math.abs(u.dg(1)*v.g(1)-u.g(1)*v.dg(1))<1e-9&&Math.abs(u.dg(2)*v.g(2)-u.g(2)*v.dg(2))<1e-9);
  const N=x=>v.g(x)**2,D=x=>(u.dg(x)*v.g(x)-u.g(x)*v.dg(x))/N(x),w=D(p),H=haak,tel=`${H(u.dt)} · ${H(v.t)} − ${H(u.t)} · ${H(v.dt)}`,ft=`${H(u.t)} / ${H(v.t)}`,q=(t)=>`(${t}) / ${H(v.t)}²`;
  return {tag:'quotiëntregel',ask:`Gegeven is f(x) = ${ft}.`,big:'Bepaal de afgeleide met de quotiëntregel.',cap:['Quotiëntregel','f = t / n geeft f′ = (t′ · n − t · n′) / n². t is de teller, n is de noemer.'],proef:{f:x=>u.g(x)/v.g(x),df:D,x:p},
    scene:fa=>bord([[['f(x) = '],[H(u.t),UK],[' / '],[H(v.t),VK]],...(fa>=1?[[['t′ = '+u.dt,UK],['     '],['n′ = '+v.dt,VK]]]:[]),...(fa>=2?[[['teller: '],[H(u.dt),UK],[' · '],[H(v.t),VK],[' − '],[H(u.t),UK],[' · '],[H(v.dt),VK]],[['noemer: '],[H(v.t)+'²',VK]]]:[]),...(fa>=3?[`f′(${nl(p)}) = ${rond(w)}`]:[])]),
    steps:[getalStap('Vul in bij de regel',`Je hebt vier getallen nodig bij x = ${nl(p)}. t is de teller en n is de noemer.`,[{l:`t(${nl(p)})`,a:u.g(p)},{l:`t′(${nl(p)})`,a:u.dg(p)},{l:`n(${nl(p)})`,a:n},{l:`n′(${nl(p)})`,a:v.dg(p)}],`t = ${nl(u.g(p))}, t′ = ${nl(u.dg(p))}, n = ${nl(n)} en n′ = ${nl(v.dg(p))}`,{tussen:true}),
      keusStap('Kies de afgeleide','Afgeleide teller keer noemer, min teller keer afgeleide noemer. Alles gedeeld door de noemer in het kwadraat.',keus({t:`f′(x) = ${q(tel)}`,g:D},[{t:`f′(x) = ${H(u.dt)} / ${H(v.dt)}`,g:x=>u.dg(x)/v.dg(x),f:'Je mag teller en noemer niet los differentiëren.'},{t:`f′(x) = ${q(`${H(u.t)} · ${H(v.dt)} − ${H(u.dt)} · ${H(v.t)}`)}`,g:x=>-D(x),f:'De volgorde is omgedraaid. Begin met de afgeleide van de teller.'},{t:`f′(x) = (${tel}) / ${H(v.t)}`,g:x=>D(x)*v.g(x),f:'De noemer moet nog in het kwadraat.'}]),`f′(x) = ${q(tel)}`),
      getalStap(`Bereken f′(${nl(p)})`,`Vul x = ${nl(p)} in. Rond zo nodig af op twee decimalen.`,[af(`f′(${nl(p)})`,w)],`f′(${nl(p)}) = (${nl(u.dg(p))} · ${metn(n)} − ${metn(u.g(p))} · ${metn(v.dg(p))}) : ${n*n} = ${rond(w)}`,{diag:Math.abs(w)>.02?[[-w,'De volgorde in de teller is omgedraaid.',.006]]:[]})],
    res:`${ft} → ${q(tel)}`};
}
function vKetting(){
  const a=kies([2,3,4,5,-2]),p=rnd(-1,3),s=NIV==='havo'?kies(['macht','macht','kwad','wortel']):kies(['macht','kwad','wortel','e','sin','ln']);let q;
  if(s==='macht'||s==='kwad'){const n=kies([3,4,5]);let i,x;if(s==='macht'){const w=kies([1,-1,2]);i=recht(a,w-a*p);if(w-a*p===0)i=recht(a,w),x=0;else x=p;}else{i=kwad(nz(-3,3));x=kies([1,2,-1]);if(Math.abs(i.g(x))>3)x=1;}
    const b=`${n}(${i.t})${sup(n-1)}`;q={i,x,t:`(${i.t})${sup(n)}`,g:v=>i.g(v)**n,D:v=>n*i.g(v)**(n-1)*i.dg(v),ok:`${b} · ${haak(i.dt)}`,fout:[{t:b,g:v=>n*i.g(v)**(n-1),f:`Vermenigvuldig ook met de afgeleide van de binnenste functie: ${i.dt}.`},{t:`${n}(${i.dt})${sup(n-1)}`,g:v=>n*i.dg(v)**(n-1),f:'De binnenste functie blijft tussen de haakjes staan.'},{t:`(${i.t})${sup(n-1)} · ${haak(i.dt)}`,g:v=>i.g(v)**(n-1)*i.dg(v),f:`Zet ook de exponent ${n} ervoor.`}]};}
  if(s==='wortel'){const c=kies([2,3,4,6]),w=kies([1,4,9]),x=rnd(0,2),b=w-c*x||c,i=recht(c,b);const X=w-c*x?x:0;
    q={i,x:X,t:`√(${i.t})`,g:v=>Math.sqrt(i.g(v)),D:v=>c/(2*Math.sqrt(i.g(v))),ok:`1/(2√(${i.t})) · ${c}`,fout:[{t:`1/(2√(${i.t}))`,g:v=>1/(2*Math.sqrt(i.g(v))),f:`Vermenigvuldig ook met de afgeleide van de binnenste functie: ${c}.`},{t:`1/(2√${c})`,g:()=>1/(2*Math.sqrt(c)),f:'De binnenste functie blijft onder de wortel staan.'},{t:`2√(${i.t}) · ${c}`,g:v=>2*Math.sqrt(i.g(v))*c,f:'De afgeleide van √u is 1/(2√u), niet 2√u.'}]};}
  if(s==='e'){const c=kies([2,3,-1,-2,.5]),i={t:c===-1?'−x':nl(c)+'x',dt:nl(c),g:v=>c*v,dg:()=>c};q={i,x:kies([0,1]),t:`e^(${i.t})`,g:v=>Math.exp(c*v),D:v=>c*Math.exp(c*v),ok:`e^(${i.t}) · ${haak(nl(c))}`,fout:[{t:`e^(${i.t})`,g:v=>Math.exp(c*v),f:`Vermenigvuldig ook met de afgeleide van de exponent: ${nl(c)}.`},{t:`${i.t.replace(/^−x$/,'−x')} · e^(${i.t} − 1)`,g:v=>c*v*Math.exp(c*v-1),f:'De machtsregel geldt voor xⁿ. Hier staat x in de exponent.'},{t:`e^(${nl(c)})`,g:()=>Math.exp(c),f:'De exponent blijft staan. Hij wordt niet vervangen door zijn afgeleide.'}]};}
  if(s==='sin'){const c=kies([2,3,4]),cos=Math.random()<.4,i={t:c+'x',dt:String(c),g:v=>c*v,dg:()=>c},B=cos?'−sin':'cos';q={i,x:kies([0,1]),t:`${cos?'cos':'sin'}(${c}x)`,g:v=>(cos?Math.cos:Math.sin)(c*v),D:v=>c*(cos?-Math.sin(c*v):Math.cos(c*v)),ok:`${B}(${c}x) · ${c}`,fout:[{t:`${B}(${c}x)`,g:v=>cos?-Math.sin(c*v):Math.cos(c*v),f:`Vermenigvuldig ook met de afgeleide van de binnenste functie: ${c}.`},{t:`${B}(${c})`,g:()=>cos?-Math.sin(c):Math.cos(c),f:`De binnenste functie ${c}x blijft staan.`},{t:`${cos?'sin':'−cos'}(${c}x) · ${c}`,g:v=>c*(cos?Math.sin(c*v):-Math.cos(c*v)),f:cos?'De afgeleide van cos is −sin.':'De afgeleide van sin is cos, zonder minteken.'}]};}
  if(s==='ln'){const c=kies([2,3,5]),b=nz(1,6),i=recht(c,b);q={i,x:kies([0,1]),t:`ln(${i.t})`,g:v=>Math.log(i.g(v)),D:v=>c/i.g(v),ok:`1/(${i.t}) · ${c}`,fout:[{t:`1/(${i.t})`,g:v=>1/i.g(v),f:`Vermenigvuldig ook met de afgeleide van de binnenste functie: ${c}.`},{t:`1/${c}`,g:()=>1/c,f:'De binnenste functie blijft in de noemer staan.'},{t:`ln(${i.t}) · ${c}`,g:v=>Math.log(i.g(v))*c,f:'De afgeleide van ln u is 1/u.'}]};}
  const w=q.D(q.x),i=q.i,buiten={macht:'de macht',kwad:'de macht',wortel:'de wortel',e:'de e-macht',sin:'sinus of cosinus',ln:'de logaritme'}[s];
  return {tag:'kettingregel',ask:`Gegeven is f(x) = ${q.t}.`,big:'Bepaal de afgeleide met de kettingregel.',cap:['Kettingregel','Differentieer de buitenste functie. Vermenigvuldig met de afgeleide van de binnenste functie.'],proef:{f:q.g,df:q.D,x:q.x},
    scene:fa=>bord([`f(x) = ${q.t}`,...(fa>=1?[[['binnen: u = '+i.t,UK]],[['u′ = '+i.dt,VK]]]:[]),...(fa>=2?[[['f′(x) = '],[q.ok.slice(0,q.ok.lastIndexOf(' · ')),UK],[' · '],[q.ok.slice(q.ok.lastIndexOf(' · ')+3),VK]]]:[]),...(fa>=3?[`f′(${nl(q.x)}) ${Math.abs(w*100-Math.round(w*100))<1e-6?'=':'≈'} ${rond(w)}`]:[])]),
    steps:[keusStap('Wat is de binnenste functie?',`De buitenste functie is ${buiten}. Wat staat daarbinnen?`,keus({t:`u = ${i.t}, dus u′ = ${i.dt}`},[{t:`u = ${i.t}, dus u′ = ${i.t}`,f:'u′ is de afgeleide van u. Differentieer nog.'},{t:`u = ${q.t}, dus u′ = 1`,f:'Dat is de hele functie. Kijk wat er binnenin staat.'},{t:'u = x, dus u′ = 1',f:'Er staat meer dan alleen x binnenin.'}]),`u = ${i.t} en u′ = ${i.dt}`,{tussen:true}),
      keusStap('Kies de afgeleide','Laat de binnenste functie eerst staan. Vermenigvuldig aan het eind met u′.',keus({t:`f′(x) = ${q.ok}`,g:q.D},q.fout.map(o=>({...o,t:`f′(x) = ${o.t}`}))),`f′(x) = ${q.ok}`),
      getalStap(`Bereken f′(${nl(q.x)})`,`Vul x = ${nl(q.x)} in. Rond zo nodig af op twee decimalen.${radiaal(q.t)}`,[af(`f′(${nl(q.x)})`,w)],`f′(${nl(q.x)}) ${Math.abs(w*100-Math.round(w*100))<1e-6?'=':'≈'} ${rond(w)}`,{diag:Math.abs(w/i.dg(q.x)-w)>.02?[[w/i.dg(q.x),'Vermenigvuldig ook met de afgeleide van de binnenste functie.',.006]]:[]})],
    res:`${q.t} → ${q.ok}`};
}
function vBijzonder(){
  const k=kies([2,3,4,5]),n=nz(-5,5),kopie=kies(['sin','cos','e','ln','grond']),x2=kies([true,false]);
  const S=n===0?'':x2?plus(n,'x²').replace(/([+−] )1x/,'$1x'):plus(n,'x').replace(/([+−] )1x/,'$1x'),dS=x2?(2*n<0?' − ':' + ')+Math.abs(2*n)+'x':plus(n),gS=x=>x2?n*x*x:n*x,gdS=x=>x2?2*n*x:n;
  const K={sin:{t:`${k} sin x`,g:x=>k*Math.sin(x),ok:`${k} cos x`,d:x=>k*Math.cos(x),fout:[{t:`−${k} cos x`,g:x=>-k*Math.cos(x),f:'De afgeleide van sin x is cos x, zonder minteken.'},{t:`${k} sin x`,g:x=>k*Math.sin(x),f:'De sinus verandert in een cosinus.'}]},
    cos:{t:`${k} cos x`,g:x=>k*Math.cos(x),ok:`−${k} sin x`,d:x=>-k*Math.sin(x),fout:[{t:`${k} sin x`,g:x=>k*Math.sin(x),f:'De afgeleide van cos x is −sin x. Let op het minteken.'},{t:`−${k} cos x`,g:x=>-k*Math.cos(x),f:'De cosinus verandert in een sinus.'}]},
    e:{t:`${k}eˣ`,g:x=>k*Math.exp(x),ok:`${k}eˣ`,d:x=>k*Math.exp(x),fout:[{t:`${k}xeˣ⁻¹`,g:x=>k*x*Math.exp(x-1),f:'De machtsregel geldt voor xⁿ. Bij eˣ staat x in de exponent.'},{t:'eˣ',g:Math.exp,f:`De factor ${k} blijft staan.`}]},
    ln:{t:`${k} ln x`,g:x=>k*Math.log(x),ok:`${k}/x`,d:x=>k/x,fout:[{t:`1/(${k}x)`,g:x=>1/(k*x),f:`De factor ${k} blijft in de teller staan: ${k} · 1/x.`},{t:`${k} ln x`,g:x=>k*Math.log(x),f:'De afgeleide van ln x is 1/x.'}]},
    grond:{t:`${k}ˣ`,g:x=>k**x,ok:`${k}ˣ · ln ${k}`,d:x=>k**x*Math.log(k),fout:[{t:`x · ${k}ˣ⁻¹`,g:x=>x*k**(x-1),f:'De machtsregel geldt voor xⁿ. Hier staat x in de exponent.'},{t:`${k}ˣ`,g:x=>k**x,f:`Alleen bij grondtal e verandert er niets. Hier komt er een factor ln ${k} bij.`}]}}[kopie];
  const F=x=>K.g(x)+gS(x),D=x=>K.d(x)+gdS(x),p=kopie==='ln'?1:kies([0,1]),w=D(p),ft=K.t+S,ok=K.ok+dS;
  return {tag:'sin, cos, eˣ en ln',ask:`Gegeven is f(x) = ${ft}.`,big:'Bepaal de afgeleide.',cap:['Bijzondere functies','Leer deze afgeleiden uit je hoofd. De hoek staat in radialen.'],proef:{f:F,df:D,pos:true},
    scene:fa=>fa>=2?grafiek({v:{...vens(F,kopie==='ln'?.3:-2,3,[F(p)]),x0:-2,x1:4},titel:`f(x) = ${ft}`,f:[{f:F,van:kopie==='ln'?.02:undefined},{f:lijn(w,p,F(p)),cls:'g-f2'}],punten:[{x:p,y:F(p),t:`helling ${rond(w)}`}]}):bord([`f(x) = ${ft}`,...(fa>=1?[`f′(x) = ${ok}`]:[])]),
    steps:[keusStap('Kies de afgeleide','Doe de twee termen apart en tel ze op.',keus({t:`f′(x) = ${ok}`,g:D},[...K.fout.map(o=>({t:`f′(x) = ${o.t}${dS}`,g:x=>o.g(x)+gdS(x),f:o.f})),{t:`f′(x) = ${K.ok}${S}`,g:x=>K.d(x)+gS(x),f:`Differentieer ook de tweede term.`}]),`f′(x) = ${ok}`),
      getalStap(`Bereken f′(${p})`,`Vul x = ${p} in. Rond zo nodig af op twee decimalen.${radiaal(ft)}`,[af(`f′(${p})`,w)],`f′(${p}) ${Math.abs(w*100-Math.round(w*100))<1e-6?'=':'≈'} ${rond(w)}`,{diag:Math.abs(F(p)-w)>.02?[[F(p),`Dat is f(${p}). Vul in de afgeleide in.`,.006]]:[]})],
    res:`${ft} → ${ok}`};
}

/* ---------- 9. Raaklijn opstellen ---------- */
function vRaaklijn(){
  let F,D,p,t,dt,eenMeer;const w=Math.random()<.3;
  if(w){const k=kies([2,4,6,8]);p=kies([1,4]);F=x=>k*Math.sqrt(x);D=x=>k/(2*Math.sqrt(x));t=`${k}√x`;dt=k===2?'1/√x':`${k/2}/√x`;}
  else{let P;do{P=Math.random()<.5?pol([[kies([1,2,-1]),2],[nz(-5,5),1],[rnd(-4,5),0]]):pol([[1,3],[nz(-4,4),1],[rnd(-3,3),0]]);p=kies([-2,-1,1,2,3]);}while(Math.abs(P.g(p))>12||Math.abs(P.d().g(p))>12);F=P.g;D=P.d().g;t=P.t;dt=P.d().t;const e=P.d().a;eenMeer=pol(e.some(([,n])=>!n)?e.map(([k,n])=>n?[k,n]:[k+1,0]):[...e,[1,0]]).t;}
  const a=D(p),y=F(p),b=y-a*p,v=w?{x0:-1,x1:8,y0:-3,y1:24}:vens(F,p-3,p+3).y1-vens(F,p-3,p+3).y0>60?{x0:-4,x1:4,y0:-20,y1:20}:vens(F,p-3,p+3),ln=pol([[a,1],[b,0]]).t;
  return {tag:'raaklijn',ask:`Gegeven is f(x) = ${t}. Punt A ligt op de grafiek en heeft x = ${nl(p)}.`,big:'Stel de formule op van de raaklijn in A.',cap:['Raaklijn','De raaklijn y = ax + b gaat door A en heeft helling a = f′(x van A).'],proef:{f:F,df:D,pos:w,x:p},
    scene:fa=>grafiek({v,f:[{f:F,van:w?0:undefined},...(fa>=4?[{f:x=>a*x+b,cls:'g-f2'}]:[])],punten:fa>=3?[{x:p,y,t:`A ${pt(p,y)}`}]:[],titel:fa>=4?`y = ${ln}`:`f(x) = ${t}`,alt:'Grafiek van f'}),
    steps:[keusStap('Bepaal de afgeleide',w?'√x is x^0,5. De afgeleide van √x is 1/(2√x).':'Gebruik de machtsregel bij elke term.',keus({t:`f′(x) = ${dt}`,g:D},w?[{t:`f′(x) = ${dt.split('/')[0]}√x`,g:x=>+dt.split('/')[0]*Math.sqrt(x),f:'De wortel komt in de noemer.'},{t:`f′(x) = ${2*dt.split('/')[0]}/√x`,g:x=>2*dt.split('/')[0]/Math.sqrt(x),f:'Vergeet de factor ½ niet.'}]:[{t:`f′(x) = ${t}`,g:F,f:'Dat is f zelf.'},{t:`f′(x) = ${eenMeer}`,g:x=>D(x)+1,f:'De afgeleide van een los getal is 0, niet 1.'}]),`f′(x) = ${dt}`,{tussen:true}),
      getalStap('Bereken de helling a',`Vul x = ${nl(p)} in de afgeleide in.`,[{l:'a',a}],`a = f′(${nl(p)}) = ${nl(a)}`,{diag:y!==a?[[y,`Dat is f(${nl(p)}), de hoogte van A. De helling is f′(${nl(p)}).`]]:[]}),
      getalStap('Bereken de y van A',`Vul x = ${nl(p)} in bij f, niet bij de afgeleide.`,[{l:'y van A',a:y}],`f(${nl(p)}) = ${nl(y)}, dus A${pt(p,y)}`,{diag:y!==a?[[a,'Dat is de helling. Vul in bij f zelf.']]:[]}),
      getalStap('Bereken b',`Vul A in: ${nl(y)} = ${nl(a)} · ${metn(p)} + b.`,[{l:'b',a:b}],`b = ${nl(y)} − ${metn(a*p)} = ${nl(b)}. De raaklijn is y = ${ln}.`,{diag:[...(y!==b?[[y,'Dat is de y van A. Trek er nog a · x van af.']]:[]),...(Math.abs(y+a*p-b)>.01?[[y+a*p,'Trek a · x af. Je hebt het erbij opgeteld.']]:[])]})],
    res:`${t} bij x = ${nl(p)}: y = ${ln}`};
}

/* ---------- 10. Toppen ---------- */
function vToppen(){
  let a,p,q,c,F;do{a=kies([1,1,-1,2,.5]);p=rnd(-3,2);q=p+kies([2,4]);c=rnd(-5,5);F=pol([[a,3],[-1.5*a*(p+q),2],[3*a*p*q,1],[c,0]]);}while(Math.abs(F.g(p))>60||Math.abs(F.g(q))>60);
  const D=F.d(),yp=F.g(p),yq=F.g(q),max=a>0?p:q,v=vens(F.g,p-1,q+1,[yp,yq]);v.x0=Math.min(p-2,-1);v.x1=Math.max(q+2,1);
  return {tag:'toppen',ask:`Gegeven is f(x) = ${F.t}.`,big:'Bereken de toppen van de grafiek.',cap:['Toppen','Bij een top is de raaklijn horizontaal: f′(x) = 0.'],proef:{f:F.g,df:D.g},
    scene:fa=>fa>=4?grafiek({v,f:[{f:F.g}],punten:[{x:p,y:yp,t:pt(p,yp),cls:'top',plaats:a>0?'':'onder'},{x:q,y:yq,t:pt(q,yq),cls:'top',plaats:a>0?'onder':''}],alt:'Derdegraadsfunctie met twee toppen'}):bord([`f(x) = ${F.t}`,...(fa>=1?[`f′(x) = ${D.t}`]:[]),...(fa>=2?[`f′(x) = 0 bij x = ${nl(p)} en x = ${nl(q)}`]:[]),...(fa>=3?[`maximum bij x = ${nl(max)}`]:[])]),
    steps:[keusStap('Bepaal de afgeleide','Gebruik de machtsregel bij elke term.',keus({t:`f′(x) = ${D.t}`,g:D.g},[{t:`f′(x) = ${pol(F.a.filter(([,n])=>n).map(([k,n])=>[k*n,n])).t}`,g:x=>F.a.reduce((s,[k,n])=>s+k*n*x**n,0),f:'Maak de exponent ook 1 lager.'},{t:`f′(x) = ${pol(F.a.filter(([,n])=>n).map(([k,n])=>[k,n-1])).t}`,g:x=>F.a.reduce((s,[k,n])=>s+(n?k*x**(n-1):0),0),f:'Vermenigvuldig ook met de exponent.'},{t:`f′(x) = ${pol(D.a.some(([,n])=>!n)?D.a.map(([k,n])=>n?[k,n]:[k+(c||1),0]):[...D.a,[c||1,0]]).t}`,g:x=>D.g(x)+(c||1),f:'De afgeleide van een los getal is 0.'}]),`f′(x) = ${D.t}`,{tussen:true}),
      getalStap('Los f′(x) = 0 op',`Deel eerst door ${nl(3*a)}. Ontbind dan in factoren.`,[{l:'x =',a:p},{l:'of x =',a:q}],`f′(x) = ${nl(3*a)}${p===0?'x':`(x${plus(-p)})`}${q===0?'x':`(x${plus(-q)})`} = 0 geeft x = ${nl(p)} of x = ${nl(q)}`,{paar:true,diagFn:w=>w[0]===-p&&w[1]===-q||w[0]===-q&&w[1]===-p?'Let op de tekens: (x − 2) is 0 bij x = 2.':null}),
      keusStap(`Wat voor top ligt bij x = ${nl(p)}?`,`Kijk naar het teken van f′ links en rechts van ${nl(p)}.`,[{t:'een maximum',ok:max===p,f:'f′ gaat daar van − naar +. Eerst daalt f, dan stijgt f.'},{t:'een minimum',ok:max===q,f:'f′ gaat daar van + naar −. Eerst stijgt f, dan daalt f.'}],`f′ gaat bij x = ${nl(p)} van ${max===p?'+ naar −: een maximum':'− naar +: een minimum'}`),
      getalStap('Bereken de y van de toppen','Vul de x-waarden in bij f, niet bij de afgeleide.',[{l:`f(${nl(p)})`,a:yp},{l:`f(${nl(q)})`,a:yq}],`De toppen zijn ${pt(p,yp)} en ${pt(q,yq)}`,{diagFn:w=>w[0]===0&&w[1]===0&&(yp||yq)?'Je hebt in f′ ingevuld. Daar komt altijd 0 uit. Vul in bij f.':null})],
    res:`${F.t}: ${pt(p,yp)} en ${pt(q,yq)}`};
}

/* ---------- 11. Buigpunten ---------- */
function vBuigpunt(){
  if(Math.random()<.25){
    const a=kies([1,2,3]),k=nz(1,5),F=pol([[a,4],[k,1]]);
    return {tag:'buigpunt',ask:`Gegeven is f(x) = ${F.t}. Dan is f″(x) = ${12*a}x².`,big:'Heeft de grafiek een buigpunt bij x = 0?',cap:['Buigpunt','Bij een buigpunt wisselt f″ van teken.'],proef:null,
      scene:fa=>fa?grafiek({v:{x0:-2,x1:2,y0:-6,y1:14},f:[{f:F.g}],titel:`f(x) = ${F.t}`}):bord([`f(x) = ${F.t}`,`f″(x) = ${12*a}x²`]),
      steps:[keusStap('Wisselt f″ van teken?',`Reken f″(−1) en f″(1) uit.`,hussel([{t:'nee, want f″ is links en rechts van 0 positief',ok:true},{t:'ja, want f″(0) = 0',f:'f″(0) = 0 is niet genoeg. f″ moet ook van teken wisselen.'},{t:'nee, want f″(0) is niet 0',f:`f″(0) = ${12*a} · 0² = 0. Kijk naar het teken links en rechts.`}]),`f″(−1) = f″(1) = ${12*a}: geen tekenwissel, dus geen buigpunt`)],res:`${F.t}: geen buigpunt`};
  }
  let a,p,b,c,F;do{a=kies([1,-1,2]);p=nz(-2,3);b=rnd(-6,6);c=rnd(-5,5);F=pol([[a,3],[-3*a*p,2],[b,1],[c,0]]);}while(Math.abs(F.g(p))>40);
  const D=F.d(),D2=D.d(),y=F.g(p),v=vens(F.g,p-2,p+2);
  return {tag:'buigpunt',ask:`Gegeven is f(x) = ${F.t}.`,big:'Bereken het buigpunt.',cap:['Buigpunt','In een buigpunt gaat de grafiek van bol naar hol of andersom. Daar is f″(x) = 0 en wisselt f″ van teken.'],proef:{f:D.g,df:D2.g},
    scene:fa=>fa>=4?grafiek({v,f:[{f:F.g},{f:lijn(D.g(p),p,y),cls:'g-f2'}],punten:[{x:p,y,t:`buigpunt ${pt(p,y)}`,cls:'top'}]}):bord([`f(x) = ${F.t}`,...(fa>=1?[`f′(x) = ${D.t}`]:[]),...(fa>=2?[`f″(x) = ${D2.t}`]:[]),...(fa>=3?[`f″(x) = 0 bij x = ${nl(p)}`]:[])]),
    steps:[keusStap('Bepaal f′','Gebruik de machtsregel.',keus({t:`f′(x) = ${D.t}`,g:D.g},[{t:`f′(x) = ${pol([[3*a,2],[-3*a*p,1],[b,0]]).t}`,g:pol([[3*a,2],[-3*a*p,1],[b,0]]).g,f:'Vermenigvuldig bij de term met x² ook met 2.'},{t:`f′(x) = ${D.t}${c?plus(c):' + 1'}`,g:x=>D.g(x)+(c||1),f:'Een los getal valt weg.'}]),`f′(x) = ${D.t}`,{tussen:true}),
      keusStap('Bepaal f″','f″ is de afgeleide van f′. Differentieer nog een keer.',keus({t:`f″(x) = ${D2.t}`,g:D2.g},[{t:`f″(x) = ${D.t}`,g:D.g,f:'Dat is f′. Differentieer nog een keer.'},{t:`f″(x) = ${pol([[3*a,1],[-6*a*p,0]]).t}`,g:pol([[3*a,1],[-6*a*p,0]]).g,f:'Vermenigvuldig de eerste term met de exponent 2.'}]),`f″(x) = ${D2.t}`),
      getalStap('Los f″(x) = 0 op',`Zet het getal naar de andere kant. Deel dan door ${nl(6*a)}.`,[{l:'x =',a:p}],`${D2.t} = 0 geeft x = ${nl(p)}. Links en rechts daarvan heeft f″ een ander teken.`,{diag:[[-p,'Let op het teken.']]}),
      getalStap('Bereken de y',`Vul x = ${nl(p)} in bij f.`,[{l:'y',a:y}],`f(${nl(p)}) = ${nl(y)}: het buigpunt is ${pt(p,y)}`,{diag:y!==0?[[0,'Je hebt in f″ ingevuld. Vul in bij f.']]:[]})],
    res:`${F.t}: buigpunt ${pt(p,y)}`};
}

/* ---------- 12. Optimaliseren ---------- */
const lbl=(x,y,t,k=INKT,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="22" font-weight="700" fill="${k}">${esc(t)}</text>`;
const doosBeeld=z=>({svg:`<rect x="110" y="70" width="340" height="340" fill="#e1edf9" stroke="${INKT}" stroke-width="3"/>`+[[110,70],[380,70],[110,340],[380,340]].map(([x,y])=>`<rect x="${x}" y="${y}" width="70" height="70" fill="#f4b03c" stroke="${INKT}" stroke-width="2" stroke-dasharray="6 5"/>`).join('')+`<rect x="180" y="140" width="200" height="200" fill="#fff" stroke="${VAKK}" stroke-width="3"/>`+lbl(145,112,'x')+lbl(280,246,'bodem',VAKK)+lbl(280,48,`${z} cm`)+lbl(280,450,'oranje: wegknippen, daarna omvouwen'),vb:'0 0 560 520',alt:`Vierkant karton van ${z} cm met vier vierkantjes van x bij x in de hoeken`});
const weiBeeld=()=>({svg:`<rect x="60" y="80" width="440" height="60" fill="#b9d6f5"/>`+lbl(280,118,'sloot')+`<rect x="130" y="140" width="300" height="220" fill="#eef5ea"/><path d="M130 140 V360 H430 V140" fill="none" stroke="${BRUIN}" stroke-width="7"/>`+lbl(105,258,'x')+lbl(455,258,'x')+lbl(280,392,'?')+lbl(280,440,'bruin: het hek'),vb:'0 0 560 520',alt:'Rechthoekige wei aan een sloot, met hek aan drie kanten'});
const blikBeeld=V=>({svg:`<ellipse cx="280" cy="130" rx="100" ry="30" fill="#e1edf9" stroke="${INKT}" stroke-width="3"/><path d="M180 130 V370 A100 30 0 0 0 380 370 V130" fill="none" stroke="${INKT}" stroke-width="3"/><line x1="280" y1="130" x2="380" y2="130" stroke="${VAKK}" stroke-width="4"/>`+lbl(330,122,'r',VAKK)+lbl(410,258,'h')+lbl(280,268,`${V} cm³`),vb:'0 0 560 520',alt:`Gesloten blik met inhoud ${V} cm³`});
const O=[
  ()=>{const z=kies([6,12,18,24,30]),V=x=>x*(z-2*x)**2;return {ask:`Van een vierkant karton van ${z} bij ${z} cm maak je een bakje. Je knipt in elke hoek een vierkant van x bij x cm weg.`,big:'Bij welke x is de inhoud het grootst?',f:V,d:x=>12*x*x-8*z*x+z*z,beeld:doosBeeld(z),v:{x0:0,x1:z/2,y0:0,ynaam:'V'},
    form:[{t:`V = x(${z} − 2x)²`,g:V},[{t:`V = x(${z} − x)²`,g:x=>x*(z-x)**2,f:'Er gaat aan twee kanten een stuk x af.'},{t:`V = x²(${z} − 2x)`,g:x=>x*x*(z-2*x),f:'De bodem is een vierkant met zijde '+z+' − 2x. De hoogte is x.'}]],fh:'Inhoud = hoogte × bodem. De bodem is een vierkant. Hoe lang is de zijde?',
    afg:[{t:`V′ = 12x² − ${8*z}x + ${z*z}`},[{t:`V′ = 4x³ − ${4*z}x² + ${z*z}x`,f:'Dat is V zonder haakjes. Differentieer nog.'},{t:`V′ = 2(${z} − 2x)`,f:'V is een product. Werk eerst de haakjes weg of gebruik de product- en kettingregel.'}]],ah:`Werk eerst de haakjes weg: V = 4x³ − ${4*z}x² + ${z*z}x.`,
    x:z/6,xl:'x (cm)',xh:`Los V′ = 0 op. Kies de oplossing met x kleiner dan ${z/2}.`,xd:[[z/2,'Dan is de bodem 0 bij 0 cm. Dat is het minimum. Kies de andere oplossing.']],w:'V',e:'inhoud (cm³)',res:'bakje'};},
  ()=>{const L=kies([40,60,80,100,120,200]),A=x=>x*(L-2*x);return {ask:`Een boer zet een rechthoekige wei af langs een sloot. Hij heeft ${L} m hek voor de drie andere kanten.`,big:'Bij welke x is de oppervlakte het grootst?',f:A,d:x=>L-4*x,beeld:weiBeeld(),v:{x0:0,x1:L/2,y0:0,ynaam:'A'},
    form:[{t:`A = x(${L} − 2x)`,g:A},[{t:`A = x(${L} − x)`,g:x=>x*(L-x),f:'Er zijn twee kanten met lengte x. Trek 2x af.'},{t:`A = 2x(${L} − 2x)`,g:x=>2*x*(L-2*x),f:'Oppervlakte is x keer de andere zijde. De 2 zit al in het hek.'}]],fh:`Er zijn twee kanten met lengte x. Hoeveel hek blijft er over van ${L} m?`,
    afg:[{t:`A′ = ${L} − 4x`},[{t:`A′ = ${L} − 2x`,f:`Werk eerst de haakjes weg: A = ${L}x − 2x².`},{t:'A′ = −2',f:'A is een product. Je mag de factoren niet los differentiëren.'}]],ah:`Werk de haakjes weg: A = ${L}x − 2x².`,x:L/4,xl:'x (m)',xh:'Los A′ = 0 op.',xd:[[L/2,'Dan is er geen hek over voor de lange kant.']],w:'A',e:'oppervlakte (m²)',res:'wei'};},
  ()=>{const a=kies([1,2,5]),q=rnd(3,9),b=2*a*q,c=kies([5,10,20]),W=x=>-a*x*x+b*x-c;return {ask:`De winst W hangt af van het aantal q (in honderd stuks): W = ${pol([[-a,2],[b,1],[-c,0]],'q').t}. W is in duizend euro.`,big:'Bij welke q is de winst het grootst?',f:W,d:x=>-2*a*x+b,beeld:bord([`W = ${pol([[-a,2],[b,1],[-c,0]],'q').t}`],'Formule voor de winst'),v:{x0:0,x1:2*q,y0:-c-5,xnaam:'q',ynaam:'W'},
    afg:[{t:`W′ = ${pol([[-2*a,1],[b,0]],'q').t}`},[{t:`W′ = ${pol([[-2*a,1],[b-c,0]],'q').t}`,f:`De ${c} is een los getal. Hij valt weg.`},{t:`W′ = ${pol([[-a,1],[b,0]],'q').t}`,f:'Vermenigvuldig ook met de exponent 2.'}]],ah:'Gebruik de machtsregel.',x:q,xl:'q',xh:'Los W′ = 0 op.',xd:[[2*q,'Bij W′ = 0 hoort b : 2a. Deel ook door 2.']],w:'W',e:'winst (duizend euro)',res:'winst'};},
  ()=>{const V=kies([330,500,800,1000]),r=(V/2/Math.PI)**(1/3),A=x=>2*Math.PI*x*x+2*V/x;return {ask:`Een gesloten blik heeft een inhoud van ${V} cm³. De straal is r cm.`,big:'Bij welke r heb je het minste blik nodig?',min:true,f:A,d:x=>4*Math.PI*x-2*V/x/x,beeld:blikBeeld(V),v:{x0:0,x1:12,y0:0,y1:Math.ceil(A(r)*2.2/100)*100,xnaam:'r',ynaam:'O'},
    form:[{t:`O = 2πr² + ${2*V}/r`,g:A},[{t:`O = πr² + ${2*V}/r`,g:x=>A(x)-Math.PI*x*x,f:'Een gesloten blik heeft een bodem én een deksel.'},{t:`O = 2πr² + ${V}/r`,g:x=>A(x)-V/x,f:`De mantel is 2πr · h, met h = ${V}/(πr²).`}]],fh:`Bodem en deksel zijn samen 2πr². De mantel is 2πr · h. Uit de inhoud volgt h = ${V}/(πr²).`,
    afg:[{t:`O′ = 4πr − ${2*V}/r²`},[{t:`O′ = 4πr + ${2*V}/r²`,f:`${2*V}/r is ${2*V}r⁻¹. De exponent −1 geeft een minteken.`},{t:`O′ = 4πr − ${2*V}`,f:`Schrijf ${2*V}/r als ${2*V}r⁻¹ en gebruik de machtsregel.`}]],ah:`Schrijf ${2*V}/r als ${2*V}r⁻¹.`,x:r,dec:2,xl:'r (cm)',xh:`Uit 4πr = ${2*V}/r² volgt r³ = ${2*V}/(4π). Rond af op twee decimalen.`,xd:[],w:'O',e:'oppervlakte (cm²)',odec:0,res:'blik'};},
  ()=>{const c=kies([2,3,4,5]),K=x=>(x-c)**2+x;return {ask:`Punt P ligt op de grafiek van y = √x. K is het kwadraat van de afstand van P tot Q(${c}, 0).`,big:'Bij welke x ligt P het dichtst bij Q?',min:true,f:K,d:x=>2*(x-c)+1,beeld:grafiek({v:{x0:-1,x1:8,y0:-2,y1:5},f:[{f:Math.sqrt,van:0}],punten:[{x:c,y:0,t:'Q',plaats:'onder'},{x:6.25,y:2.5,t:'P'}],segment:[{x1:c,y1:0,x2:6.25,y2:2.5,cls:'g-seg2'}],alt:'Wortelgrafiek met P en Q'}),v:{x0:0,x1:8,y0:0,ynaam:'K'},
    form:[{t:`K = (x − ${c})² + x`,g:K},[{t:`K = (x − ${c})² + √x`,g:x=>(x-c)**2+Math.sqrt(x),f:'Volgens Pythagoras tel je kwadraten op. (√x)² = x.'},{t:`K = x² − ${c} + x`,g:x=>x*x-c+x,f:`Horizontaal is het verschil x − ${c}. Kwadrateer dat hele verschil.`}]],fh:`Gebruik Pythagoras. Horizontaal is het verschil x − ${c}, verticaal √x.`,
    afg:[{t:`K′ = 2(x − ${c}) + 1`},[{t:`K′ = 2(x − ${c})`,f:'Differentieer ook de losse term x.'},{t:`K′ = (x − ${c}) + 1`,f:'De afgeleide van een kwadraat heeft een factor 2.'}]],ah:`De afgeleide van (x − ${c})² is 2(x − ${c}).`,x:c-.5,xl:'x',xh:'Los K′ = 0 op.',xd:[[c,'Recht boven Q is niet het dichtst bij. Los K′ = 0 op.']],w:'K',e:'K',res:'afstand'};}];
function vOptimaal(){
  const q=kies(NIV==='havo'?O.slice(0,3):O)(),d=q.dec??2,y=q.f(q.x),mooi=Math.abs(q.x*100-Math.round(q.x*100))<1e-9,steps=[],n=q.form?1:0,yt=nl(q.odec===0?Math.round(y):y);
  if(q.form)steps.push(keusStap('Stel de formule op',q.fh,keus(...q.form),q.form[0].t));
  steps.push(keusStap('Bepaal de afgeleide',q.ah,keus(...q.afg),q.afg[0].t),
    getalStap('Waar is de afgeleide 0?',q.xh,[mooi?{l:q.xl,a:q.x}:af(q.xl,q.x,d)],`${q.w}′ = 0 bij ${q.xl.split(' ')[0]} ${mooi?'=':'≈'} ${rond(q.x)}`,{diag:q.xd}),
    getalStap(`Bereken de ${q.min?'kleinste':'grootste'} waarde`,`Vul ${q.xl.split(' ')[0]} = ${rond(q.x)} in bij ${q.w}.${q.odec===0?' Rond af op een geheel getal.':''}`,[{l:q.e,a:y,tol:q.odec===0?1.01:.005,toon:yt}],`${q.w} ${q.odec===0?'≈':'='} ${yt}`,{diag:y?[[0,`Je hebt in ${q.w}′ ingevuld. Vul in bij ${q.w}.`]]:[]}));
  const v={y1:Math.ceil((q.min?q.f(q.v.x1):y)*1.25/5)*5,...q.v};
  return {tag:'optimaliseren',ask:q.ask,big:q.big,cap:['Optimaliseren','Maak een formule voor wat je zo groot of klein mogelijk wilt. Zoek waar de afgeleide 0 is.'],proef:{f:q.f,df:q.d,pos:true},
    scene:fa=>fa>=n+2?grafiek({v,f:[{f:q.f,van:q.res==='blik'?.3:0},{f:()=>y,cls:'g-f2'}],punten:[{x:q.x,y,t:fa>=n+3?`(${rond(q.x)}, ${yt})`:`${q.min?'minimum':'maximum'}`,cls:'top'}],alt:'Grafiek met de top'}):q.beeld,steps,res:`${q.res}: ${q.xl.split(' ')[0]} ${mooi?'=':'≈'} ${rond(q.x)}`};
}

/* ---------- 13. Newton-Raphson ---------- */
function vNewton(){
  const s=kies(['k','k','d','l']);let F,x0;
  if(s==='k'){const k=kies([2,3,5,6,7,10,11]);F=pol([[1,2],[-k,0]]);x0=Math.ceil(Math.sqrt(k));}else if(s==='d'){const k=kies([3,5,10,20]);F=pol([[1,3],[-k,0]]);x0=Math.ceil(Math.cbrt(k));}else{const b=kies([1,2,3]),c=kies([5,7,9]);F=pol([[1,3],[b,1],[-c,0]]);x0=2;}
  const D=F.d(),st=x=>x-F.g(x)/D.g(x),x1=st(x0),x2=st(x1),y=F.g(x0),v={x0:0,x1:x0+1,y0:Math.floor(Math.min(F.g(0),-2)*1.1),y1:Math.ceil(F.g(x0+1))};if(y===0)return vNewton();
  return {tag:'Newton-Raphson',ask:`Je zoekt een nulpunt van f(x) = ${F.t}. Je begint bij x₀ = ${x0}.`,big:'Doe twee stappen met de methode van Newton-Raphson.',cap:['Newton-Raphson','Volg de raaklijn tot de x-as: xₙ₊₁ = xₙ − f(xₙ) : f′(xₙ).'],proef:{f:F.g,df:D.g},
    scene:fa=>grafiek({v,titel:`f(x) = ${F.t}`,f:[{f:F.g},...(fa>=1?[{f:lijn(D.g(x0),x0,y),cls:'g-f2'}]:[])],punten:[{x:x0,y,t:'start'},...(fa>=2?[{x:x1,y:0,t:'x₁',cls:'top',plaats:'onder'}]:[])],alt:'Grafiek met raaklijn bij het startpunt'}),
    steps:[getalStap('Reken f en f′ uit',`f′(x) = ${D.t}. Vul x = ${x0} in bij f en bij f′.`,[{l:`f(${x0})`,a:y},{l:`f′(${x0})`,a:D.g(x0)}],`f(${x0}) = ${nl(y)} en f′(${x0}) = ${nl(D.g(x0))}`,{tussen:true}),
      getalStap('Eerste stap',`x₁ = ${x0} − ${metn(y)} : ${nl(D.g(x0))}. Rond af op drie decimalen.`,[af('x₁',x1,3)],`x₁ = ${x0} − ${metn(y)} : ${nl(D.g(x0))} ≈ ${rond(x1,3)}`,{diag:[[x0+y/D.g(x0),'Trek f : f′ af. Je hebt het erbij opgeteld.',.001],[x0-D.g(x0)/y,'Het is f gedeeld door f′. Je hebt ze omgedraaid.',.001],[y/D.g(x0),`Dat is de stap. Trek hem nog van ${x0} af.`,.001]]}),
      getalStap('Tweede stap','Doe hetzelfde met x₁. Reken door met de niet-afgeronde waarde. Rond af op drie decimalen.',[{...af('x₂',x2,3),tol:.0016}],`x₂ = x₁ − f(x₁) : f′(x₁) ≈ ${rond(x2,3)}`)],
    res:`${F.t}: x₂ ≈ ${rond(x2,3)}`};
}

/* ---------- 14. Impliciet ---------- */
function vImpliciet(){
  // A·x² + B·xy + C·y² = K door (p, q)
  const [A,B,C,p,q]=kies([[1,0,1,3,4],[1,0,1,4,-3],[1,0,1,-3,4],[1,0,2,2,1],[1,0,3,3,1],[2,0,1,1,2],[1,1,1,1,2],[1,1,1,2,1],[1,-1,1,1,3],[1,-1,1,2,3],[1,1,2,3,1]]),K=A*p*p+B*p*q+C*q*q;
  const t2=(k,s)=>(k===1?'':nl(k))+s,kr=t2(A,'x²')+(B?(B>0?' + ':' − ')+'xy':'')+' + '+t2(C,'y²')+' = '+K,tel=2*A*p+B*q,noem=B*p+2*C*q,m=-tel/noem;
  const mid=B?(B>0?' + y + x · y′':' − y − x · y′'):'',dt=`${2*A}x${mid} + ${2*C}y · y′ = 0`,mt=B?(B>0?' + y':' − y'):'',nt=B?(B>0?'x + ':'−x + '):'';
  const nn=B<0?`${2*C}y − x`:`${nt}${2*C}y`,ggd=(a,b)=>b?ggd(b,a%b):a,gd=ggd(Math.abs(tel),Math.abs(noem))||1,bt=Math.abs(tel)/gd,bn=Math.abs(noem)/gd,yt=B?`y′ = −(${2*A}x${mt}) / (${nn})`:A===C?'y′ = −x / y':`y′ = −${2*A}x / (${2*C}y)`;
  // de kromme als lijnstukken via poolhoek
  const P=[];for(let i=0;i<=72;i++){const h=i*Math.PI/36,c=Math.cos(h),s=Math.sin(h),r=Math.sqrt(K/(A*c*c+B*c*s+C*s*s));P.push([r*c,r*s]);}
  const R=Math.ceil(Math.max(...P.flat().map(Math.abs)))+1,v={x0:-R,x1:R,y0:-R,y1:R},g=(x,y)=>A*x*x+B*x*y+C*y*y;
  return {tag:'impliciet differentiëren',ask:`Een kromme heeft de vergelijking ${kr}. Punt P is ${pt(p,q)}.`,big:'Bereken de helling van de kromme in P.',cap:['Impliciet differentiëren','y hangt af van x. Elke keer dat je y differentieert, komt er een factor y′ bij.'],proef:{f:x=>{let y=q;for(let i=0;i<60;i++)y-=(g(x,y)-K)/(B*x+2*C*y);return y;},df:()=>m,x:p,een:true},
    scene:fa=>grafiek({v,segment:P.slice(1).map((e,i)=>({x1:P[i][0],y1:P[i][1],x2:e[0],y2:e[1],cls:'g-f'})),f:fa>=3?[{f:lijn(m,p,q),cls:'g-f2'}]:[],punten:[{x:p,y:q,t:'P'}],titel:kr,alt:`Kromme ${kr} met punt P`}),
    steps:[keusStap('Differentieer beide kanten',`y² geeft 2y · y′.${B?' xy is een product: gebruik de productregel.':''}`,keus({t:dt},[{t:`${2*A}x${B?(B>0?' + y + x':' − y − x'):''} + ${2*C}y = 0`,f:'Bij y hoort de kettingregel. Er moet een factor y′ bij.'},{t:B?`${2*A}x ${B>0?'+':'−'} y′ + ${2*C}y · y′ = 0`:`${2*A}x + ${2*C}y · y′ = ${K}`,f:B?'xy is een product. De afgeleide is y + x · y′.':`Rechts staat een getal. De afgeleide daarvan is 0.`},{t:`${2*A}x · y′${mid} + ${2*C}y = 0`,f:'De factor y′ hoort bij de term met y.'}]),dt),
      keusStap('Maak y′ vrij','Zet alles zonder y′ naar rechts. Deel dan door wat voor y′ staat.',keus({t:yt},[{t:yt.replace('= −','= '),f:'Let op het teken als je een term naar de andere kant brengt.'},{t:B?`y′ = −(${nn}) / (${2*A}x${mt})`:A===C?'y′ = −y / x':`y′ = −${2*C}y / (${2*A}x)`,f:'De breuk staat ondersteboven.'}]),yt),
      getalStap('Helling in P',`Vul x = ${nl(p)} en y = ${nl(q)} in. Rond zo nodig af op twee decimalen. Een breuk mag ook.`,[af('helling',m)],`y′ = ${m===0?'0':bn===1?rond(m):`${m<0?'−':''}${bt}/${bn} ${Math.abs(m*100-Math.round(m*100))<1e-9?'=':'≈'} ${rond(m)}`}`,{diag:m?[[-m,'Let op het teken.',.006],...(Math.abs(1/m-m)>.02?[[1/m,'Teller en noemer zijn verwisseld.',.006]]:[])]:[]})],
    res:`${kr} in ${pt(p,q)}: helling ${rond(m)}`};
}

/* ---------- 15. Logaritmisch ---------- */
function vLogaritmisch(){
  let q;if(Math.random()<.5){const k=kies([1,2,3]),e=k===1?'x':k+'x',kk=k===1?'':k+' ';q={t:k===1?'xˣ':`x^(${e})`,g:x=>x**(k*x),ln:`${e} · ln x`,r:`${kk}ln x + ${k}`,D:x=>x**(k*x)*k*(Math.log(x)+1),x:1,
      l:[{t:`${e} + ln x`,f:'De exponent komt ervoor als factor: ln(aᵇ) = b · ln a.'},{t:`(ln x)^(${e})`,f:'ln(aᵇ) = b · ln a. De exponent komt voor de ln.'}],
      rf:[{t:`${k}/x`,f:`${e} · ln x is een product. Gebruik de productregel.`},{t:`${kk}ln x`,f:`Je mist de tweede term: ${e} · 1/x = ${k}.`}],
      df:[{t:`${e} · x^(${e} − 1)`,g:x=>k*x*x**(k*x-1),f:'De machtsregel geldt alleen als de exponent een vast getal is.'}]};}
  else{const a=kies([2,3,5]),n=kies([2,3,4]);q={t:`x${sup(n)} · ${a}ˣ`,g:x=>x**n*a**x,ln:`${n} ln x + x · ln ${a}`,r:`${n}/x + ln ${a}`,D:x=>x**n*a**x*(n/x+Math.log(a)),x:1,
      l:[{t:`${n} ln x · x ln ${a}`,f:'ln(a · b) = ln a + ln b. Een product wordt een som.'},{t:`${n} ln x + ln x · ${a}`,f:`ln(${a}ˣ) = x · ln ${a}.`}],
      rf:[{t:`${n}/x + 1/${a}`,f:`ln ${a} is een vast getal. De afgeleide van x · ln ${a} is ln ${a}.`},{t:`${n}/x + x/${a}`,f:`ln ${a} is een vast getal. Differentieer x · ln ${a} als kx.`}],df:[{t:`${n}x${sup(n-1)} · ${a}ˣ`,g:x=>n*x**(n-1)*a**x,f:'Ook de tweede factor hangt van x af.'}]};}
  const w=q.D(q.x);
  return {tag:'logaritmisch differentiëren',ask:`Gegeven is f(x) = ${q.t}, met x > 0.`,big:'Bepaal f′(x) door eerst ln f(x) te nemen.',cap:['Logaritmisch differentiëren','De afgeleide van ln f is f′/f. Vermenigvuldig aan het eind met f.'],proef:{f:q.g,df:q.D,pos:true},
    scene:fa=>bord([`f(x) = ${q.t}`,...(fa>=1?[`ln f = ${q.ln}`]:[]),...(fa>=2?[`f′/f = ${q.r}`]:[]),...(fa>=3?[`f′ = ${haak(q.t).replace(/^\((.*)\)$/,'$1')} · (${q.r})`]:[]),...(fa>=4?[`f′(1) ${Math.abs(w-Math.round(w))<1e-9?'=':'≈'} ${rond(w)}`]:[])]),
    steps:[keusStap('Neem links en rechts ln','Gebruik ln(aᵇ) = b · ln a en ln(a · b) = ln a + ln b.',keus({t:`ln f = ${q.ln}`},q.l.map(o=>({...o,t:`ln f = ${o.t}`}))),`ln f = ${q.ln}`),
      keusStap('Differentieer links en rechts','Links komt f′/f te staan. Dat is de kettingregel.',keus({t:`f′/f = ${q.r}`},q.rf.map(o=>({...o,t:`f′/f = ${o.t}`}))),`f′/f = ${q.r}`),
      keusStap('Maak f′ vrij','Vermenigvuldig beide kanten met f.',keus({t:`f′ = ${q.t} · (${q.r})`,g:q.D},[{t:`f′ = ${q.r}`,g:x=>q.D(x)/q.g(x),f:'Vermenigvuldig nog met f.'},...q.df.map(o=>({...o,t:`f′ = ${o.t}`}))]),`f′ = ${q.t} · (${q.r})`),
      getalStap('Bereken f′(1)','Vul x = 1 in. ln 1 = 0. Rond zo nodig af op twee decimalen.',[af('f′(1)',w)],`f′(1) ${Math.abs(w-Math.round(w))<1e-9?'=':'≈'} ${rond(w)}`)],
    res:`${q.t} → ${q.t} · (${q.r})`};
}

/* ---------- 16. Parameterkromme ---------- */
function vParameter(){
  let X,Y,t0,dx,dy;do{X=pol([[1,2],[kies([0,1,2,-1]),1]],'t');Y=Math.random()<.6?pol([[kies([1,2]),2],[nz(-4,4),1]],'t'):pol([[1,3],[nz(-3,3),1]],'t');t0=kies([1,2]);dx=X.d().g(t0);dy=Y.d().g(t0);}while(!dx||!dy||Math.abs(Y.g(1)*X.g(3)-Y.g(3)*X.g(1))<1e-9||Math.abs(X.g(t0))>9);
  const x0=X.g(t0),y0=Y.g(t0),m=dy/dx,s=Math.hypot(dx,dy),pts=[];for(let i=0;i<=80;i++){const t=-2+i*.0625;pts.push([X.g(t),Y.g(t)]);}
  const near=pts.filter(([a,b])=>a<13&&Math.abs(b)<16),v={x0:-3,x1:12,y0:Math.min(-4,Math.floor(Math.min(...near.map(e=>e[1])))-1),y1:Math.max(8,Math.ceil(Math.max(y0+dy/2,...near.map(e=>e[1])))+1)};v.x1=Math.max(12,Math.ceil(x0+dx/2)+1);v.y0=Math.min(v.y0,Math.floor(y0+dy/2)-1);
  return {tag:'parameterkromme',ask:`Een punt beweegt: x(t) = ${X.t} en y(t) = ${Y.t}.`,big:`Bereken de helling van de baan en de snelheid op t\u00a0=\u00a0${t0}.`,cap:['Parameterkromme','Helling van de baan = y′(t) : x′(t). Snelheid = √(x′(t)² + y′(t)²).'],proef:{f:Y.g,df:Y.d().g},proef2:{f:X.g,df:X.d().g},
    scene:fa=>grafiek({v,segment:[...pts.slice(1).map((e,i)=>({x1:pts[i][0],y1:pts[i][1],x2:e[0],y2:e[1],cls:'g-f'})),...(fa>=1?[{x1:x0,y1:y0,x2:x0+dx/2,y2:y0,cls:'g-seg2'},{x1:x0+dx/2,y1:y0,x2:x0+dx/2,y2:y0+dy/2,cls:'g-seg2'}]:[]),...(fa>=2?[{x1:x0,y1:y0,x2:x0+dx/2,y2:y0+dy/2}]:[])],punten:[{x:x0,y:y0,t:`t = ${t0}`,plaats:dy>0?'onder':''}],alt:'Baan van een bewegend punt'}),
    steps:[getalStap(`Bereken x′(${t0}) en y′(${t0})`,'Differentieer x en y los van elkaar naar t. Vul daarna t in.',[{l:`x′(${t0})`,a:dx},{l:`y′(${t0})`,a:dy}],`x′(t) = ${X.d().t} en y′(t) = ${Y.d().t}: x′(${t0}) = ${nl(dx)} en y′(${t0}) = ${nl(dy)}`),
      getalStap('Helling van de baan','Deel y′ door x′. Rond zo nodig af op twee decimalen.',[af('dy/dx',m)],`dy/dx = ${nl(dy)} : ${nl(dx)} ${Math.abs(m*100-Math.round(m*100))<1e-9?'=':'≈'} ${rond(m)}`,{diag:Math.abs(1/m-m)>.02?[[1/m,'Het is y′ gedeeld door x′. Je hebt ze omgedraaid.',.006]]:[]}),
      getalStap('Snelheid','Gebruik Pythagoras met x′ en y′. Rond af op twee decimalen.',[af('snelheid',s)],`√(${metn(dx)}² + ${metn(dy)}²) ${Math.abs(s-Math.round(s))<1e-9?'=':'≈'} ${rond(s)}`,{diag:[[dx+dy,'Je mag ze niet gewoon optellen. Gebruik Pythagoras.'],[s*s,'Neem nog de wortel.']]})],
    res:`t = ${t0}: helling ${rond(m)}, snelheid ${rond(s)}`};
}

/* ---------- Leerpad ---------- */
const HV=['havo','vwo','hoger'],VH=['vwo','hoger'],HO=['hoger'];
const LEVELS=[
  {id:1,title:'Gemiddelde helling',ex:'Δy : Δx op [1, 4]',desc:'Bereken hoe steil een grafiek gemiddeld is op een interval.',maak:vGemiddeld},
  {id:2,title:'Helling in een punt',ex:'[2; 2,1] → [2; 2,01] → x = 2',desc:'Maak het interval steeds kleiner.',maak:vPunt},
  {id:3,title:'Hellinggrafiek',ex:'top van f → hellinggrafiek is 0',desc:'Kies of teken de grafiek van de helling.',maak:vHelling},
  {id:4,title:'Machtsregel',ex:'x³ → 3x²',desc:'Bepaal de afgeleide van een som van machten.',maak:vMacht},
  {id:5,title:'Raaklijn opstellen',ex:'y = ax + b met a = f′(p)',desc:'Stel de formule op van de raaklijn in een punt.',maak:vRaaklijn},
  {id:6,title:'Toppen',ex:'f′(x) = 0',desc:'Bereken een maximum en een minimum.',maak:vToppen},
  {id:7,title:'Productregel',ex:'u · v → u′ · v + u · v′',desc:'Differentieer een product van twee functies.',maak:vProduct},
  {id:8,niv:VH,title:'Quotiëntregel',ex:'(t′ · n − t · n′) / n²',desc:'Differentieer een breuk.',maak:vQuotient},
  {id:9,title:'Kettingregel',ex:'(3x + 1)⁴ → 4(3x + 1)³ · 3',desc:'Differentieer een functie in een functie.',maak:vKetting},
  {id:10,niv:VH,title:'sin, cos, eˣ en ln',ex:'sin x → cos x · ln x → 1/x',desc:'Gebruik de afgeleiden van bijzondere functies.',maak:vBijzonder},
  {id:11,title:'Optimaliseren',ex:'grootste inhoud, minste blik',desc:'Maak een formule en zoek de beste waarde.',maak:vOptimaal},
  {id:12,niv:VH,title:'Buigpunten',ex:'f″(x) = 0 en wisselt van teken',desc:'Bereken waar de grafiek van bol naar hol gaat.',maak:vBuigpunt},
  {id:13,niv:VH,title:'Parameterkromme',ex:'x(t), y(t) → helling en snelheid',desc:'Bereken helling en snelheid van een bewegend punt.',maak:vParameter},
  {id:14,niv:HO,title:'Newton-Raphson',ex:'xₙ₊₁ = xₙ − f(xₙ) : f′(xₙ)',desc:'Benader een nulpunt met raaklijnen.',maak:vNewton},
  {id:15,niv:HO,title:'Impliciet differentiëren',ex:'x² + y² = 25 → 2x + 2y · y′ = 0',desc:'Bereken de helling van een kromme zonder y vrij te maken.',maak:vImpliciet},
  {id:16,niv:HO,title:'Logaritmisch differentiëren',ex:'xˣ → xˣ · (ln x + 1)',desc:'Neem eerst de logaritme en differentieer dan.',maak:vLogaritmisch},
  {id:17,niv:['havo'],title:'Alles door elkaar',ex:'welke regel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vPunt,vHelling,vMacht,vRaaklijn,vToppen,vProduct,vKetting,vOptimaal])()},
  {id:18,niv:['vwo'],title:'Alles door elkaar',ex:'welke regel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vMacht,vRaaklijn,vToppen,vProduct,vQuotient,vKetting,vBijzonder,vOptimaal,vBuigpunt,vParameter])()},
  {id:19,niv:HO,title:'Alles door elkaar',ex:'welke regel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vProduct,vQuotient,vKetting,vBijzonder,vOptimaal,vBuigpunt,vParameter,vNewton,vImpliciet,vLogaritmisch])()}];

/* ---------- Vrij proberen ---------- */
const VF={
  par:{n:'x² − 2x − 3',f:x=>x*x-2*x-3,d:x=>2*x-2,dt:'2x − 2'},
  der:{n:'0,5x³ − 3x + 1',f:x=>.5*x**3-3*x+1,d:x=>1.5*x*x-3,dt:'1,5x² − 3'},
  vier:{n:'0,25x⁴ − 2x²',f:x=>.25*x**4-2*x*x,d:x=>x**3-4*x,dt:'x³ − 4x'},
  wort:{n:'3√x',f:x=>3*Math.sqrt(x),d:x=>1.5/Math.sqrt(x),dt:'3/(2√x)',van:0,min:.1},
  omg:{n:'4/x',f:x=>4/x,d:x=>-4/x/x,dt:'−4/x²',van:.2,min:.7},
  sin:{n:'3 sin x',f:x=>3*Math.sin(x),d:x=>3*Math.cos(x),dt:'3 cos x'},
  e:{n:'eˣ',f:Math.exp,d:Math.exp,dt:'eˣ'},
  ln:{n:'2 ln x',f:x=>2*Math.log(x),d:x=>2/x,dt:'2/x',van:.02,min:.1}};
let V=Object.assign({fn:'der',x:-1,h:3.5,snij:true,raak:false,grafiek:false},lees('vrij',{}));
if(!VF[V.fn])V.fn='der';
const VV={x0:-5,x1:5,y0:-8,y1:8};
const vgrens=()=>{const F=VF[V.fn];V.x=klem(r1(V.x),F.min??-4.5,4.5);V.h=klem(r1(V.h),(F.min??-5)-V.x,5-V.x);V.h=r1(V.h);};
function renderVrij(){
  vgrens();
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Sleep P en Q in de grafiek, of gebruik de schuiven. Schuif Q naar P toe. De snijlijn draait dan naar de raaklijn. Met <i>Hellinggrafiek</i> zie je de helling bij elke x.</p>','Schuif Q naar P. Wat gebeurt er met de snijlijn?')}
    <div class="pick"><h3 id="vfl">Kies een functie (${Object.keys(VF).length} functies)</h3><select id="vf" aria-labelledby="vfl">${Object.entries(VF).map(([k,F])=>`<option value="${k}" ${k===V.fn?'selected':''}>f(x) = ${F.n}</option>`).join('')}</select></div>
    ${schuif('x','P',VF[V.fn].min??-4.5,4.5,.1,V.x)}${schuif('h','Δx',-4,4,.1,V.h)}
    <div class="actions">${[['snij','Snijlijn PQ'],['raak','Raaklijn in P'],['grafiek','Hellinggrafiek']].map(([k,t])=>`<button type="button" class="chipbtn" data-aan="${k}" aria-pressed="${!!V[k]}">${t}</button>`).join('')}</div>
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#vf').onchange=e=>{V.fn=e.target.value;V.x=VF[V.fn].min?1:V.x;renderVrij();$('#vf').focus();};
  $('#left').querySelectorAll('[data-aan]').forEach(b=>b.onclick=()=>{const k=b.dataset.aan;V[k]=!V[k];b.setAttribute('aria-pressed',String(V[k]));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;vgrens();vrijBeeld();});
  TK={get:k=>k==='P'?[V.x,VF[V.fn].f(V.x)]:[r1(V.x+V.h),VF[V.fn].f(V.x+V.h)],zet:(k,x)=>{if(k==='P')V.x=x;else V.h=x-V.x;vgrens();vrijBeeld();},stap:.1,alleenX:{P:true,Q:true}};
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const F=VF[V.fn],p=V.x,q=r1(p+V.h),y=F.f(p),z=F.f(q),m=F.d(p),s=V.h?(z-y)/V.h:null,rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  ['x','h'].forEach(k=>{const e=$('#s_'+k),o=$('#o_'+k);if(e)e.value=V[k];if(o)o.textContent=nl(V[k]);});
  const zicht=v=>v>=VV.y0&&v<=VV.y1,raak=V.raak||(V.snij&&!V.h);
  toon(grafiek({v:VV,f:[{f:F.f,van:F.van},...(V.grafiek?[{f:F.d,cls:'g-f3',van:F.van}]:[]),...(V.snij&&V.h?[{f:lijn(s,p,y),cls:'g-spook'}]:[]),...(raak?[{f:lijn(m,p,y),cls:'g-f2'}]:[])],
    punten:[...(V.grafiek?[{x:p,y:m,t:`helling ${rond(m)}`,cls:'top'}]:[])],handles:[...(V.h&&zicht(z)?[{k:'Q',x:q,y:+z.toFixed(3),naam:'Q'}]:[]),...(zicht(y)?[{k:'P',x:p,y:+y.toFixed(3),naam:'P'}]:[])],letters:[...(zicht(y)?[{x:p-.45,y:klem(y+.5,-7.5,7.4),t:'P',kleur:INKT}]:[]),...(V.h&&zicht(z)?[{x:q+.45,y:klem(z-1,-7.5,7.4),t:'Q',kleur:INKT}]:[])],alt:`Grafiek van f(x) = ${F.n} met de punten P en Q`}));
  $('#vform').textContent=V.h?`Δy : Δx = ${rond(z-y)} : ${nl(V.h)} ${Math.abs(s*100-Math.round(s*100))<1e-9?'=':'≈'} ${rond(s)}`:`Q ligt op P: f′(${nl(p)}) ${Math.abs(m*100-Math.round(m*100))<1e-9?'=':'≈'} ${rond(m)}`;
  $('#vtab').innerHTML=rw('gemiddelde helling van P naar Q',V.h?rond(s):'delen door 0 kan niet')+rw('helling in P',rond(m))+rw('f in P',Math.abs(m)<.005?'horizontale raaklijn':m>0?'stijgt':'daalt')+rw('afgeleide',`f′(x) = ${F.dt}`);
  caption(`f(x) = ${esc(F.n)}`,`${V.snij&&V.h?'Grijze streeplijn: snijlijn PQ. ':''}${raak?'Bruine streeplijn: raaklijn in P. ':''}${V.grafiek?'Paars gestippeld: hellinggrafiek.':''}`||'Sleep P en Q over de grafiek.');
}

/* ---------- Uitleg ---------- */
const HEUVEL=x=>.5*x**3-3*x+1,HD=x=>1.5*x*x-3;
const startBeeld=()=>grafiek({v:{x0:-4,x1:4,y0:-6,y1:8},f:[{f:HEUVEL},{f:lijn(HD(-1),-1,HEUVEL(-1)),cls:'g-f2'}],punten:[{x:-1,y:HEUVEL(-1),t:'raaklijn'}],alt:'Derdegraadsfunctie met een raaklijn'});
const PV={x0:-1,x1:5,y0:-2,y1:16},KW=x=>x*x;
const rechthoekBeeld=()=>{const u=250,v=190,du=70,dv=60,x=90,y=130;return {svg:`<rect x="${x}" y="${y+dv}" width="${u}" height="${v}" fill="#e1edf9" stroke="${INKT}" stroke-width="3"/><rect x="${x+u}" y="${y+dv}" width="${du}" height="${v}" fill="#7795e8" stroke="${INKT}" stroke-width="2"/><rect x="${x}" y="${y}" width="${u}" height="${dv}" fill="#f4b03c" stroke="${INKT}" stroke-width="2"/><rect x="${x+u}" y="${y}" width="${du}" height="${dv}" fill="#fff" stroke="${INKT}" stroke-width="2" stroke-dasharray="6 5"/>`
  +lbl(x+u/2,y+dv+v/2+8,'u · v')+lbl(x+u/2,y+dv+v+30,'u')+lbl(x+u+du/2,y+dv+v+30,'Δu')+lbl(x-22,y+dv+v/2+8,'v')+lbl(x-26,y+dv/2+8,'Δv')+lbl(x+u/2,y+dv/2+8,'u · Δv')+lbl(x+u+du/2,y+dv+v/2+8,'v · Δu')+lbl(280,70,'(u · v)′ = u′ · v + u · v′')+lbl(280,480,'Het witte hoekje wordt verwaarloosbaar klein.'),vb:'0 0 560 520',alt:'Rechthoek met zijden u en v die allebei een stukje groeien; er komen twee stroken bij'};};
const WALKS=[
  {n:'Helling',s:[
    {id:'gemiddeld',t:'Gemiddelde helling',p:'Hoe steil is f(x) = x² op [1, 3]? Van x = 1 naar x = 3 gaat y van 1 naar 9. De <b>gemiddelde helling</b> is Δy : Δx = 8 : 2 = <b>4</b>. Dat is de helling van de lijn PQ. Zo’n lijn heet een <b>snijlijn</b>.',sc:()=>grafiek({v:PV,f:[{f:KW},{f:lijn(4,1,1),cls:'g-f2'}],segment:[{x1:1,y1:1,x2:3,y2:1},{x1:3,y1:1,x2:3,y2:9}],punten:[{x:1,y:1,t:'P',plaats:'onder'},{x:3,y:9,t:'Q'}],letters:[{x:2,y:-.8,t:'2',kleur:INKT},{x:3.35,y:4.6,t:'8',kleur:INKT}],alt:'Snijlijn door P en Q op y = x²'})},
    {id:'kleiner',t:'Helling in één punt',p:'Schuif Q naar P(1, 1) toe. Op [1; 1,1] is de helling 2,1. Op [1; 1,01] is hij 2,01. De helling gaat naar <b>2</b>. De snijlijn wordt de <b>raaklijn</b>. De helling in een punt heet de <b>afgeleide</b>: f′(1) = 2.',sc:()=>grafiek({v:{x0:-1,x1:4,y0:-2,y1:9},f:[{f:KW},{f:lijn(4,1,1),cls:'g-spook'},{f:lijn(3,1,1),cls:'g-spook'},{f:lijn(2,1,1),cls:'g-f2'}],punten:[{x:1,y:1,t:'P',plaats:'onder'},{x:3,y:9},{x:2,y:4}],alt:'Twee snijlijnen en de raaklijn in P'})},
    {id:'limiet',t:'Rekenen met h',p:'Neem f(x) = x² en het interval [1, 1 + h]. Dan is Δy = (1 + h)² − 1 = 2h + h². Deel door h: <b>2 + h</b>. Laat h naar 0 gaan. Er blijft <b>2</b> over. Dit heet een <b>limiet</b>.',sc:()=>bord(['(f(1 + h) − f(1)) / h','= ((1 + h)² − 1) / h','= (2h + h²) / h','= 2 + h','h → 0 geeft 2'])},
    {id:'hellinggrafiek',t:'Hellinggrafiek',p:'Meet bij elke x de helling en zet die uit. Dat is de <b>hellinggrafiek</b>, de grafiek van f′. Stijgt f, dan ligt f′ boven de x-as. Daalt f, dan ligt f′ eronder. Bij een top van f is f′ = <b>0</b>.',sc:()=>({svg:mini(x=>HEUVEL(x)-1,[130,8,300,240],'f',{top:6,punten:[[-Math.SQRT2,HEUVEL(-Math.SQRT2)-1],[Math.SQRT2,HEUVEL(Math.SQRT2)-1]]})+mini(HD,[130,272,300,240],'f′',{top:6,cls:'g-f3',punten:[[-Math.SQRT2,0],[Math.SQRT2,0]]}),vb:'0 0 560 520',alt:'Boven de grafiek van f, eronder de hellinggrafiek met nulpunten bij de toppen'})}]},
  {n:'Rekenregels',s:[
    {id:'machtsregel',t:'Machtsregel',p:'f(x) = xⁿ geeft <b>f′(x) = n · xⁿ⁻¹</b>. De exponent komt ervoor en wordt 1 lager. Dus x³ geeft 3x². Een som doe je per term: 2x³ − 5x + 7 geeft 6x² − 5. Een los getal valt weg.',sc:()=>bord([[['f(x) = 2x'],['³',VAKK],[' − 5x + 7']],[['f′(x) = 2 · '],['3',VAKK],['x² − 5']],'f′(x) = 6x² − 5'])},
    {id:'wortel-breuk',t:'Wortels en breuken',p:'Schrijf eerst als macht van x. √x = x^0,5 geeft 0,5x^(−0,5) = <b>1/(2√x)</b>. En 1/x² = x⁻² geeft −2x⁻³ = <b>−2/x³</b>.',sc:()=>bord(['√x = x^0,5  →  0,5 · x^(−0,5) = 1/(2√x)','1/x² = x⁻²  →  −2 · x⁻³ = −2/x³'])},
    {id:'productregel',t:'Productregel',p:'f = u · v geeft <b>f′ = u′ · v + u · v′</b>. Zie u · v als een rechthoek. Groeien beide zijden een beetje, dan komen er twee stroken bij. Voorbeeld: x² · eˣ geeft 2x · eˣ + x² · eˣ.',sc:()=>rechthoekBeeld()},
    {id:'quotientregel',t:'Quotiëntregel',p:'f = t / n geeft <b>f′ = (t′ · n − t · n′) / n²</b>. Begin met de afgeleide van de teller. Voorbeeld: 2x / (x + 1) geeft (2(x + 1) − 2x · 1) / (x + 1)² = 2 / (x + 1)².',sc:()=>bord([[['f(x) = '],['2x',VAKK],[' / '],['(x + 1)',BRUIN]],[['t′ = 2',VAKK],['     '],['n′ = 1',BRUIN]],[['f′(x) = ('],['2',VAKK],[' · '],['(x + 1)',BRUIN],[' − '],['2x',VAKK],[' · '],['1',BRUIN],[') / '],['(x + 1)²',BRUIN]],'= 2 / (x + 1)²'])},
    {id:'kettingregel',t:'Kettingregel',p:'In (3x + 1)⁴ zit een functie <b>in</b> een functie. Differentieer eerst de buitenste: 4(3x + 1)³. Vermenigvuldig dan met de afgeleide van de binnenste: 3. Samen <b>12(3x + 1)³</b>.',sc:()=>bord([[['f(x) = ('],['3x + 1',VAKK],[')⁴']],[['binnen: u = 3x + 1',VAKK]],[['u′ = 3',BRUIN]],[['f′(x) = 4('],['3x + 1',VAKK],[')³ · '],['3',BRUIN]],'= 12(3x + 1)³'])},
    {id:'bijzonder',t:'sin, cos, eˣ en ln',p:'sin x geeft <b>cos x</b>. cos x geeft <b>−sin x</b>. eˣ blijft <b>eˣ</b>. ln x geeft <b>1/x</b>. Bij een ander grondtal: 2ˣ geeft 2ˣ · ln 2. Hoeken staan in radialen.',sc:()=>grafiek({v:{x0:-1,x1:7,y0:-2,y1:2},f:[{f:Math.sin},{f:Math.cos,cls:'g-f2'}],punten:[{x:Math.PI/2,y:1,t:'top: helling 0'},{x:Math.PI/2,y:0,plaats:'onder'}],titel:'blauw: sin x · streep: cos x',alt:'Sinus en zijn hellinggrafiek, de cosinus'})}]},
  {n:'Toepassen',s:[
    {id:'raaklijn',t:'Raaklijn opstellen',p:'Zoek de raaklijn aan f(x) = x² − 2x bij x = 3. Helling: f′(x) = 2x − 2, dus a = f′(3) = <b>4</b>. Punt: f(3) = <b>3</b>. Vul in: 3 = 4 · 3 + b, dus b = −9. De raaklijn is <b>y = 4x − 9</b>.',sc:()=>grafiek({v:{x0:-2,x1:6,y0:-6,y1:12},f:[{f:x=>x*x-2*x},{f:x=>4*x-9,cls:'g-f2'}],punten:[{x:3,y:3,t:'(3, 3)'}],titel:'y = 4x − 9'})},
    {id:'toppen',t:'Toppen',p:'Bij een top is de raaklijn horizontaal: <b>f′(x) = 0</b>. Neem f(x) = x³ − 3x. Dan is f′(x) = 3x² − 3 = 0 bij x = −1 en x = 1. Bij −1 gaat f′ van + naar −: een <b>maximum</b>. Bij 1 van − naar +: een <b>minimum</b>.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-4,y1:4},f:[{f:x=>x**3-3*x},{f:()=>2,cls:'g-f2',van:-2,tot:0},{f:()=>-2,cls:'g-f2',van:0,tot:2}],punten:[{x:-1,y:2,t:'maximum (−1, 2)',cls:'top'},{x:1,y:-2,t:'minimum (1, −2)',cls:'top',plaats:'onder'}]})},
    {id:'buigpunt',t:'Buigpunten',p:'De afgeleide van f′ heet <b>f″</b>. In een <b>buigpunt</b> gaat de bocht de andere kant op. Daar is f″(x) = 0 en wisselt f″ van teken. Bij x³ − 3x² is f″(x) = 6x − 6. Het buigpunt ligt bij x = 1.',sc:()=>grafiek({v:{x0:-2,x1:4,y0:-6,y1:4},f:[{f:x=>x**3-3*x*x},{f:x=>-3*(x-1)-2,cls:'g-f2'}],punten:[{x:1,y:-2,t:'buigpunt (1, −2)',cls:'top'}]})},
    {id:'optimaliseren',t:'Optimaliseren',p:'Je zoekt de grootste of kleinste waarde. 1. Maak een formule met <b>één</b> variabele. 2. Differentieer. 3. Los op: afgeleide = 0. 4. Controleer of het een maximum of minimum is. Bij karton van 12 bij 12 cm is de inhoud het grootst bij x = <b>2</b>.',sc:()=>doosBeeld(12)},
    {id:'newton',t:'Newton-Raphson',p:'Sommige vergelijkingen kun je niet exact oplossen. Begin bij een schatting. Volg de raaklijn naar de x-as. Dat snijpunt is een betere schatting: <b>x₁ = x₀ − f(x₀) : f′(x₀)</b>. Herhaal dat. Bij x² − 5 en x₀ = 4 krijg je 2,625, dan 2,265.',sc:()=>grafiek({v:{x0:0,x1:5,y0:-6,y1:14},f:[{f:x=>x*x-5},{f:lijn(8,4,11),cls:'g-f2'}],punten:[{x:4,y:11,t:'start x₀ = 4'},{x:2.625,y:0,t:'x₁',cls:'top',plaats:'onder'}],vlijn:[{x:4}],alt:'Raaklijn bij x = 4 snijdt de x-as bij 2,625'})}]},
  {n:'Verdieping',s:[
    {id:'parameter',t:'Parameterkromme',p:'Een punt beweegt met x(t) en y(t). De helling van de baan is <b>y′(t) : x′(t)</b>. De snelheid is <b>√(x′(t)² + y′(t)²)</b>. Bij x = t² en y = t³ − 3t is op t = 2: x′ = 4 en y′ = 9. De helling is 2,25.',sc:()=>{const P=[];for(let i=0;i<=80;i++){const t=-2.2+i*.06;P.push([t*t,t**3-3*t]);}return grafiek({v:{x0:-1,x1:9,y0:-5,y1:12},segment:[...P.slice(1).map((e,i)=>({x1:P[i][0],y1:P[i][1],x2:e[0],y2:e[1],cls:'g-f'})),{x1:4,y1:2,x2:8,y2:2,cls:'g-seg2'},{x1:8,y1:2,x2:8,y2:11,cls:'g-seg2'},{x1:4,y1:2,x2:8,y2:11}],punten:[{x:4,y:2,t:'t = 2',plaats:'onder'}],letters:[{x:6,y:.8,t:'x′ = 4',kleur:INKT},{x:6.2,y:9.6,t:'y′ = 9',kleur:INKT}],alt:'Baan met de snelheid ontbonden in x′ en y′'});}},
    {id:'impliciet',t:'Impliciet differentiëren',p:'Bij x² + y² = 25 staat y niet los. Toch kun je differentiëren. y hangt af van x, dus y² geeft <b>2y · y′</b>. Je krijgt 2x + 2y · y′ = 0, dus <b>y′ = −x/y</b>. In (3, 4) is de helling −¾.',sc:()=>{const P=[];for(let i=0;i<=72;i++)P.push([5*Math.cos(i*Math.PI/36),5*Math.sin(i*Math.PI/36)]);return grafiek({v:{x0:-7,x1:7,y0:-7,y1:7},segment:P.slice(1).map((e,i)=>({x1:P[i][0],y1:P[i][1],x2:e[0],y2:e[1],cls:'g-f'})),f:[{f:lijn(-.75,3,4),cls:'g-f2'}],punten:[{x:3,y:4,t:'(3, 4)'}],alt:'Cirkel met raaklijn in (3, 4)'});}},
    {id:'logaritmisch',t:'Logaritmisch differentiëren',p:'Bij xˣ helpt de machtsregel niet: de exponent verandert ook. Neem eerst ln: ln f = x · ln x. Differentieer: f′/f = ln x + 1. Vermenigvuldig met f: <b>f′ = xˣ · (ln x + 1)</b>.',sc:()=>bord(['f(x) = xˣ','ln f = x · ln x','f′/f = ln x + 1','f′ = xˣ · (ln x + 1)'])}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-ketting',t:'Binnenste vergeten',p:'Bij (3x + 1)⁴ hoort nog de factor <b>3</b>. Dat is de afgeleide van 3x + 1. Controleer altijd: staat er meer dan alleen x binnenin? Dan heb je de kettingregel nodig.',sc:()=>foutBeeld('(3x + 1)⁴ → 4(3x + 1)³','(3x + 1)⁴ → 4(3x + 1)³ · 3')},
    {id:'fout-product',t:'Afgeleiden vermenigvuldigen',p:'De afgeleide van een product is <b>niet</b> het product van de afgeleiden. Kijk naar x² · x = x³. De afgeleide is 3x². Met de foute aanpak kreeg je 2x · 1 = 2x.',sc:()=>foutBeeld('x² · x → 2x · 1 = 2x','x² · x → 2x · x + x² · 1 = 3x²')},
    {id:'fout-e',t:'Machtsregel bij eˣ',p:'De machtsregel werkt als x het <b>grondtal</b> is, zoals bij x⁵. Bij eˣ en 2ˣ staat x in de <b>exponent</b>. Daar geldt een andere regel.',sc:()=>foutBeeld('2ˣ → x · 2ˣ⁻¹','2ˣ → 2ˣ · ln 2')},
    {id:'fout-top',t:'f′ = 0 is niet genoeg',p:'Bij x³ is f′(0) = 0. Toch is daar <b>geen top</b>: de grafiek stijgt links én rechts. Kijk altijd of f′ van teken wisselt.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-6,y1:6},f:[{f:x=>x**3},{f:()=>0,cls:'g-f2',van:-1.5,tot:1.5}],punten:[{x:0,y:0,t:'helling 0, geen top',plaats:'onder'}],titel:'y = x³'})}]}];

const LAB={id:'differentieren',uitlegNiv:{vwo:['quotientregel','bijzonder','buigpunt','parameter','fout-e'],hoger:['newton','impliciet','logaritmisch']},titel:'Differentiëren',NIVEAUS:[['havo','havo'],['vwo','vwo'],['hoger','hbo/wo']],LEVELS,startBeeld,startCap:'Helling en raaklijn',WALKS,HULP,renderVrij,
  leerpadNoot:'De toepassing op snelheid en versnelling staat bij <a href="../natuurkunde/raaklijn-en-oppervlakte/index.html">Raaklijn en oppervlakte</a>. Parabolen zonder afgeleide oefen je bij <a href="parabolenlab.html">Parabolen</a>.',
  uitlegInfo:['Wat is differentiëren?','Differentiëren is de afgeleide bepalen. De afgeleide f′(x) zegt bij elke x hoe steil de grafiek van f daar is. Je leest f′ als “f-accent”.'],
  doelen:['Je kunt de gemiddelde helling op een interval berekenen.','Je kunt uitleggen hoe een snijlijn een raaklijn wordt.','Je kunt een hellinggrafiek herkennen en tekenen.','Je kunt de machtsregel, somregel, productregel en kettingregel gebruiken.','Je kunt een raaklijn opstellen en toppen berekenen.','Je kunt een optimaliseringsprobleem oplossen.','vwo: je kunt de quotiëntregel en de afgeleide van sin x, cos x, eˣ en ln x gebruiken.','vwo: je kunt buigpunten berekenen en rekenen met een parameterkromme.','hoger onderwijs: je kunt een nulpunt benaderen met Newton-Raphson.','hoger onderwijs: je kunt impliciet en logaritmisch differentiëren.'],
  opRij:`<table><thead><tr><th>functie</th><th>afgeleide</th></tr></thead><tbody>
    <tr><td>xⁿ</td><td>n · xⁿ⁻¹</td></tr><tr><td>los getal</td><td>0</td></tr><tr><td>√x</td><td>1/(2√x)</td></tr><tr><td>1/x</td><td>−1/x²</td></tr>
    <tr><td>sin x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sin x</td></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>aˣ</td><td>aˣ · ln a</td></tr><tr><td>ln x</td><td>1/x</td></tr>
    <tr><td>u · v</td><td>u′ · v + u · v′</td></tr><tr><td>t / n</td><td>(t′ · n − t · n′) / n²</td></tr><tr><td>f(u(x))</td><td>f′(u) · u′</td></tr></tbody></table>
    <p class="hand">Top: f′(x) = 0 en f′ wisselt van teken · buigpunt: f″(x) = 0 en f″ wisselt van teken.</p>`};
