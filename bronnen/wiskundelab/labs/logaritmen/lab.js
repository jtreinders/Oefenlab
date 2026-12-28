/* Logaritmen en het getal e: betekenis, grafiek, rekenregels, vergelijkingen, verdubbelingstijd, logaritmische schaal, e en ln. */
const G=OefenGrafiek,grafiek=G.grafiek;
const f1=n=>+n.toFixed(1);
const tekst=(x,y,t,c='l-txt',a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const SUPT={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup=n=>String(n).split('').map(c=>SUPT[c]||c).join('');
const lg=(g,x)=>`${g===10?'':sup(g)}log(${x})`;                         // ²log(8), log(100)
const log=(g,x)=>Math.log(x)/Math.log(g);
const vast=(x,d)=>{const t=(Math.round(Math.abs(x)*10**d+1e-9)/10**d).toFixed(d).replace('.',',');return x<0&&+t.replace(',','.')?'−'+t:t;};
const af2=x=>vast(x,2),af1=x=>vast(x,1);
/* Getal met spaties bij duizendtallen en zonder afronding op drie decimalen. */
const gr=x=>{const s=x>=1e4?String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' '):String(+x.toPrecision(6));return s.replace('.',',').replace('-','−');};
const plus=c=>c===0?'':c<0?` − ${nl(-c)}`:` + ${nl(c)}`;
const kop=(x)=>x.charAt(0).toUpperCase()+x.slice(1);

/* ---------- Beelden ---------- */
/* Trap van 1 naar gᵏ: elke trede is keer g. n = aantal getoonde treden. */
function trap(g,k,toonK,alt){
  const n=Math.abs(k),W=560,H=460,bw=Math.min(96,470/(n+1)),x0=(W-bw*(n+1))/2,hs=Math.min(60,250/Math.max(1,n));let o='';
  const w=i=>k>=0?gr(g**i):(i===0?'1':`1/${g**i}`);
  for(let i=0;i<=n;i++){const h=40+hs*(k>=0?i:n-i),x=x0+i*bw,y=390-h;
    o+=`<rect class="l-trede" x="${f1(x)}" y="${f1(y)}" width="${f1(bw-6)}" height="${f1(h)}"/>`+tekst(x+bw/2-3,y-12,w(i),bw<70&&w(i).length>4?'l-klein':'l-txt')+tekst(x+bw/2-3,414,nl(k>=0?i:-i),'l-klein');}
  o+=tekst(280,444,'onder: de exponent · boven: de macht','l-klein')+tekst(280,44,toonK?`${lg(g,k>=0?gr(g**k):'1/'+g**n)} = ${nl(k)}`:`elke stap naar rechts: ${k>=0?'×':':'} ${g}`,'l-kop');
  return {svg:o,vb:`0 0 ${W} ${H}`,alt:alt||`Trap van machten van ${g}`};
}
/* Een zin met een vraagteken op de plek van de exponent. */
const machtVraag=(g,x,uit)=>({svg:`<text x="280" y="220" text-anchor="middle" class="l-groot">${g}<tspan class="l-exp" dy="-30">${esc(uit??'?')}</tspan><tspan dy="30"> = ${esc(x)}</tspan></text>`+tekst(280,300,uit==null?'Welke exponent hoort hier?':`${lg(g,x)} = ${uit}`,'l-kop'),vb:'0 0 560 460',alt:`${g} tot de macht ${uit??'vraagteken'} is ${x}`});
/* Rekenliniaal: elk stuk heeft lengte log. stukken = [[waarde,label,terug?]], onder de lengte van het antwoord. */
function liniaal(stukken,ant,antLabel,alt){
  const max=Math.max(ant,...stukken.filter(s=>!s[2]).map(s=>s[0]),2),tot=Math.max(Math.log(max),stukken.filter(s=>!s[2]).reduce((a,s)=>a+Math.log(s[0]),0)),m=460/tot,x0=50;let o='',x=x0;
  stukken.forEach(([v,l,terug],i)=>{const b=Math.log(v)*m,y=terug?205:135,a=terug?x-b:x;o+=`<rect class="${terug?'l-terug':i%2?'l-stuk2':'l-stuk'}" x="${f1(a)}" y="${y}" width="${f1(b)}" height="52"/>`+tekst(a+b/2,y+33,l,b<78?'l-klein':'l-txt');x=terug?a:x+b;});
  const y=stukken.some(s=>s[2])?290:230;
  o+=`<line class="l-hulp" x1="${x0}" y1="120" x2="${x0}" y2="${y+60}"/><line class="l-hulp" x1="${f1(x)}" y1="120" x2="${f1(x)}" y2="${y+60}"/><rect class="l-ant" x="${x0}" y="${y}" width="${f1(Math.max(2,x-x0))}" height="52"/>`+tekst((x0+x)/2,y+(x-x0<120?84:33),antLabel,x-x0<120?'l-txt':'l-txt');
  return {svg:tekst(280,70,'Elke strook is zo lang als de logaritme','l-kop')+o,vb:'0 0 560 420',alt};
}
/* Logaritmische as van 10^a tot 10^b. punten: [{w,t,cls}], idx: plek van het sleeppunt (streepjesnummer). */
const waardeVan=(i,a)=>{const d=Math.floor(i/9);return (i-9*d+1)*10**(a+d);};
const tienmacht=n=>n>=0&&n<=6?gr(10**n):n<0&&n>=-3?gr(10**n):`10${sup(n)}`;
function logAs(a,b,punten,idx,alt){
  const L=40,B=480,X=w=>L+(Math.log10(w)-a)/(b-a)*B,y=250,n=9*(b-a);let o=`<line class="l-as" x1="${L-10}" y1="${y}" x2="${L+B+10}" y2="${y}"/>`;
  for(let i=0;i<=n;i++){const w=waardeVan(i,a),groot=i%9===0;o+=`<line class="${groot?'l-as':'l-streep'}" x1="${f1(X(w))}" y1="${y-(groot?26:15)}" x2="${f1(X(w))}" y2="${y+(groot?26:0)}"/>`;if(groot)o+=tekst(X(w),y+52,tienmacht(a+i/9),'l-txt');}
  (punten||[]).forEach(p=>{o+=`<circle class="${p.cls||'l-pt'}" cx="${f1(X(p.w))}" cy="${y}" r="9"/><line class="l-hulp" x1="${f1(X(p.w))}" y1="${y-12}" x2="${f1(X(p.w))}" y2="${y-(p.h||62)+6}"/>`+tekst(klem(X(p.w),60,500),y-(p.h||62),p.t,'l-txt');});
  const r={vb:'0 0 560 400',alt:alt||'Logaritmische as',venster:{x0:0,x1:n,y0:0,y1:0}};
  if(idx!=null){const w=waardeVan(idx,a);o+=`<circle class="handle" data-k="B" cx="${f1(X(w))}" cy="${y}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${idx}" aria-valuetext="B staat op ${gr(w)}" aria-label="Punt B. Verplaats met de pijltjes, één streepje per keer."/>`+tekst(klem(X(w),50,510),y+88,'B','l-txt');
    r.omzet=sx=>{const e=klem((sx-L)/B*(b-a),0,b-a);let best=0;for(let i=0;i<=n;i++)if(Math.abs(X(waardeVan(i,a))-(L+e/(b-a)*B))<Math.abs(X(waardeVan(best,a))-(L+e/(b-a)*B)))best=i;return [best,0];};}
  r.svg=o;return r;
}
/* Papier met een logaritmische y-as (en x-as). x en y: [exponent laag, hoog] of bij een gewone x-as [0, max]. */
function papier({xlog,x,y,lijn,punten=[],xn='t',yn='N',alt}){
  const L=74,R=24,T=30,B=50,W=560,H=500,X=v=>L+((xlog?Math.log10(v):v)-x[0])/(x[1]-x[0])*(W-L-R),Y=v=>T+(y[1]-Math.log10(v))/(y[1]-y[0])*(H-T-B);let o='';
  for(let d=y[0];d<=y[1];d++)for(let k=1;k<(d===y[1]?2:10);k++){const w=k*10**d;o+=`<line class="${k===1?'l-net dik':'l-net'}" x1="${L}" y1="${f1(Y(w))}" x2="${W-R}" y2="${f1(Y(w))}"/>`;if(k===1)o+=tekst(L-8,Y(w)+6,tienmacht(d),'l-klein','end');}
  if(xlog)for(let d=x[0];d<=x[1];d++)for(let k=1;k<(d===x[1]?2:10);k++){const w=k*10**d;o+=`<line class="${k===1?'l-net dik':'l-net'}" x1="${f1(X(w))}" y1="${T}" x2="${f1(X(w))}" y2="${H-B}"/>`;if(k===1)o+=tekst(X(w),H-B+22,tienmacht(d),'l-klein');}
  else for(let i=0;i<=x[1];i++)o+=`<line class="l-net" x1="${f1(X(i))}" y1="${T}" x2="${f1(X(i))}" y2="${H-B}"/>`+tekst(X(i),H-B+22,String(i),'l-klein');
  o+=`<line class="l-as" x1="${L}" y1="${H-B}" x2="${W-R}" y2="${H-B}"/><line class="l-as" x1="${L}" y1="${T}" x2="${L}" y2="${H-B}"/>`+tekst(W-R,H-6,xn,'l-txt','end')+tekst(L,20,yn,'l-txt');
  if(lijn)o+=`<line class="g-f" x1="${f1(X(lijn[0][0]))}" y1="${f1(Y(lijn[0][1]))}" x2="${f1(X(lijn[1][0]))}" y2="${f1(Y(lijn[1][1]))}"/>`;
  punten.forEach(([px,py,t])=>{const r=X(px)>W-190;o+=`<circle class="l-pt" cx="${f1(X(px))}" cy="${f1(Y(py))}" r="8"/>`+tekst(X(px)+(r?-12:14),Y(py)+(r?-12:28),t,'l-txt',r?'end':'start');});
  return {svg:o,vb:`0 0 ${W} ${H}`,alt:alt||'Grafiek op logaritmisch papier'};
}
/* Schaal met voorbeelden: pH of decibel. */
const SCHAAL={ph:{van:0,tot:14,stap:2,naam:'pH',vb:[[2.4,'citroensap'],[7,'zuiver water'],[12,'gootsteen-\nontstopper']]},
  db:{van:0,tot:120,stap:20,naam:'geluidsniveau (dB)',vb:[[30,'fluisteren'],[60,'gesprek'],[105,'popconcert']]}};
function schaalBeeld(k,punten=[]){
  const S=SCHAAL[k],X=v=>40+(v-S.van)/(S.tot-S.van)*480,y=230;let o=tekst(280,60,S.naam,'l-kop')+`<line class="l-as" x1="40" y1="${y}" x2="520" y2="${y}"/>`;
  for(let v=S.van;v<=S.tot;v+=S.stap)o+=`<line class="l-as" x1="${f1(X(v))}" y1="${y-12}" x2="${f1(X(v))}" y2="${y+12}"/>`+tekst(X(v),y+36,String(v),'l-klein');
  S.vb.forEach(([v,t])=>{o+=`<line class="l-hulp" x1="${f1(X(v))}" y1="${y+44}" x2="${f1(X(v))}" y2="${y+66}"/>`;t.replace('-\n','-\n').split('\n').forEach((r,i)=>o+=tekst(klem(X(v),62,498),y+86+i*20,r,'l-klein'));});
  punten.forEach(([v,t],i)=>{o+=`<circle class="l-pt" cx="${f1(X(v))}" cy="${y}" r="9"/><line class="l-hulp" x1="${f1(X(v))}" y1="${y-12}" x2="${f1(X(v))}" y2="${y-46-i*32}"/>`+tekst(klem(X(v)+(punten.length>1&&Math.abs(X(punten[0][0])-X(punten[1][0]))<110?(v<=Math.min(punten[0][0],punten[1][0])?-34:34):0),80,480),y-54-i*32,t,'l-txt');});
  return {svg:o,vb:'0 0 560 400',alt:`Schaal: ${S.naam}`};
}

/* ---------- 1. Wat is een logaritme? ---------- */
function vWat(){
  const g=kies([2,2,3,4,5,10]),soort=kies(['pos','pos','pos','neg','wortel','een']);
  let k,x;const mx={2:7,3:5,4:4,5:4,10:5}[g];
  if(soort==='pos'){k=rnd(2,mx);x=gr(g**k);}
  else if(soort==='neg'){k=-rnd(1,Math.min(4,mx-1));x=`1/${gr(g**-k)}`;}
  else if(soort==='wortel'){k=.5;x=`√${g}`;}
  else{k=kies([0,1]);x=String(g**k);}
  const w=g**k;
  return {tag:'betekenis',ask:'Bereken zonder rekenmachine.',big:lg(g,x),cap:['Wat is een logaritme?',g===10?'Staat er geen grondtal, dan is het grondtal 10.':'Het kleine getal linksboven is het grondtal.'],
    scene:fa=>fa>=2&&Number.isInteger(k)&&Math.abs(k)>1?trap(g,k,true):machtVraag(g,x,fa>=2?nl(k):null),
    steps:[{t:'Welke vraag staat hier?',tussen:true,type:'keuze',hint:'Een logaritme is een exponent. Het grondtal is het getal dat je tot een macht verheft.',
        opts:hussel([{t:`${g} tot welke macht is ${x}?`,ok:true},{t:k===1?`Hoeveel is ${g} · ${x}?`:`${x} tot welke macht is ${g}?`,f:k===1?'Je vermenigvuldigt niet. Je zoekt een exponent.':'Omgekeerd. Je begint met het grondtal, het kleine getal linksboven.'},{t:`Hoe vaak past ${g} in ${x}?`,f:'Dat is delen. Een logaritme telt hoe vaak je keer doet.'}]),uit:`${g} tot welke macht is ${x}?`},
      {t:'Bereken de logaritme',type:'getal',hint:soort==='neg'?`1/${gr(1/w)} = ${g} tot een negatieve macht.`:soort==='wortel'?'Een wortel is een macht met exponent een half.':soort==='een'?`Denk aan ${g}⁰ en ${g}¹.`:`Reken: ${g}, ${gr(g*g)}, ${gr(g**3)} … Hoe vaak vermenigvuldig je?`,velden:[{l:lg(g,x),a:k}],
        diag:[[w/g,`Je hebt gedeeld door ${g}. Zoek de exponent: ${g} tot welke macht is ${x}?`],[-k,'Let op het teken. Een breuk kleiner dan 1 geeft een negatieve exponent, een getal groter dan 1 een positieve.'],[w,'Dat is het getal zelf. Je zoekt de exponent.']],tip:`${g} tot welke macht is ${x}?`,uit:`${lg(g,x)} = ${nl(k)}, want ${g}${k===.5?' tot de macht 0,5':sup(k)} = ${x}`}],
    res:`${lg(g,x)} = ${nl(k)}`};
}

/* ---------- 2. De grafiek ---------- */
function vGrafiek(){
  const g=kies([2,2,3]),a=g===2?rnd(1,3):rnd(1,2),b=g**a,v={x0:-3,x1:10,y0:-3,y1:10},naam=lg(g,'x');
  const Q1=kies([
    {t:`Welke x mag je invullen in ${naam}?`,opts:[{t:'alleen x > 0',ok:true},{t:'elke x',f:`Een macht van ${g} is altijd positief. ${naam} bestaat dus niet voor 0 of negatieve x.`},{t:'x ≥ 0',f:`Voor x = 0 bestaat ${naam} niet: ${g} tot een macht wordt nooit precies 0.`}]},
    {t:`Wat is de asymptoot van de grafiek van ${naam}?`,opts:[{t:'de lijn x = 0',ok:true},{t:'de lijn y = 0',f:`Dat is de asymptoot van y = ${g}ˣ. Spiegelen maakt er x = 0 van.`},{t:'de lijn x = 1',f:'Bij x = 1 snijdt de grafiek de x-as.'}]},
    {t:`Waar snijdt de grafiek van ${naam} de x-as?`,opts:[{t:'in (1, 0)',ok:true},{t:'in (0, 1)',f:`Dat punt ligt op y = ${g}ˣ. Spiegel het nog in de lijn y = x.`},{t:'in (0, 0)',f:`${lg(g,0)} bestaat niet.`}]},
    {t:`Wat doet de grafiek van ${naam}?`,opts:[{t:'steeds langzamer stijgen',ok:true},{t:'steeds sneller stijgen',f:`Dat doet y = ${g}ˣ. Het spiegelbeeld gaat juist steeds vlakker lopen.`},{t:'dalen',f:`Bij een grondtal groter dan 1 stijgt de grafiek.`}]}]);
  const f=[{f:x=>g**x}],spiegel={f:x=>x,cls:'g-hulplijn',van:v.x0,tot:v.x1},A={x:a,y:b,t:`A ${pt(a,b)}`,cls:'top'};
  return {tag:'grafiek',ask:`Je ziet de grafiek van y = ${g}ˣ met punt A. De grafiek van y = ${naam} is het spiegelbeeld.`,big:'Zet het spiegelbeeld van A op de goede plek.',cap:['Spiegelbeeld',`Blauw: y = ${g}ˣ.`],
    scene:fa=>grafiek({v,f:[...f,...(fa>=1?[spiegel]:[]),...(fa>=2?[{f:x=>x>0?log(g,x):NaN,cls:'g-f2',van:.02}]:[])],punten:[A,...(fa>=2?[{x:b,y:a,t:`B ${pt(b,a)}`,plaats:'onder'}]:[])],alt:`Grafiek van y = ${g} tot de macht x met punt A`}),
    steps:[{t:'In welke lijn spiegel je?',tussen:true,type:'keuze',hint:'Bij de logaritme wissel je invoer en uitkomst om. x en y ruilen dus van plaats.',opts:hussel([{t:'y = x',ok:true},{t:'de x-as',f:'Dan verandert alleen het teken van y. Je moet x en y omwisselen.'},{t:'de y-as',f:'Dan verandert alleen het teken van x. Je moet x en y omwisselen.'}]),uit:'Je spiegelt in de lijn y = x.'},
      {t:'Sleep punt B naar het spiegelbeeld van A',type:'teken',hint:'Sleep het punt. Met het toetsenbord: Tab naar het punt en dan de pijltjes. Wissel x en y van A om.',tk:{start:[0,0],doel:[b,a]},
        beeld:([x,y])=>grafiek({v,f:[...f,spiegel],punten:[A],handles:[{k:'B',x,y,naam:'Punt B'}],alt:`Grafiek van y = ${g} tot de macht x, de lijn y = x en een sleeppunt`}),
        fout:([x,y])=>x===a&&y===-b||x===-a&&y===b?'Je hebt in een as gespiegeld. Spiegel in de lijn y = x.':x===a&&y===b?'Dit is A zelf. Wissel x en y om.':'Wissel de x en de y van A om.',uit:`A ${pt(a,b)} wordt B ${pt(b,a)}: ${lg(g,b)} = ${a}`},
      {t:Q1.t,type:'keuze',hint:'De gestreepte grafiek is het spiegelbeeld.',opts:hussel(Q1.opts)}],
    res:`${lg(g,b)} = ${a}: spiegelbeeld van ${pt(a,b)}`};
}

/* ---------- 3. Rekenregels ---------- */
function vRegels(){
  const g=kies([2,3,5,10]),soort=kies(['plus','min','maal','getal']);let big,ant,st,uitleg,regel,opts,diag,hint,som;
  if(soort==='plus'){const a=rnd(2,9),b=rnd(3,12);big=`${lg(g,a)} + ${lg(g,b)}`;ant=a*b;st=[[a,lg(g,a)],[b,lg(g,b)]];regel='optellen wordt vermenigvuldigen';diag=[[a+b,'Je hebt opgeteld. Bij log + log vermenigvuldig je de getallen.']];hint=`Reken ${a} · ${b}.`;som=`${a} · ${b}`;}
  else if(soort==='min'){const b=rnd(2,6),q=rnd(2,9);ant=q;const a=b*q;big=`${lg(g,a)} − ${lg(g,b)}`;st=[[a,lg(g,a)],[b,`− ${lg(g,b)}`,true]];regel='aftrekken wordt delen';diag=[[a-b,'Je hebt afgetrokken. Bij log − log deel je de getallen.'],[a*b,'Dat hoort bij log + log.']];hint=`Reken ${a} : ${b}.`;som=`${a} : ${b}`;}
  else if(soort==='maal'){const n=rnd(2,3),a=rnd(2,n===2?9:5);big=`${n} · ${lg(g,a)}`;ant=a**n;st=Array.from({length:n},()=>[a,lg(g,a)]);regel='het getal ervoor wordt een exponent';diag=[[a*n,`Je hebt keer ${n} gedaan. De ${n} wordt een exponent: ${a}${sup(n)}.`]];hint=`Reken ${a}${sup(n)}.`;som=`${a}${sup(n)}`;}
  else{const n=g===2?rnd(2,4):g===3?2:g===5?2:rnd(1,2),b=rnd(2,7);big=`${n} + ${lg(g,b)}`;ant=g**n*b;st=[[g**n,`${n} = ${lg(g,gr(g**n))}`],[b,lg(g,b)]];regel=`schrijf ${n} eerst als logaritme`;diag=[[n*b,`Je hebt ${n} · ${b} gedaan. Schrijf ${n} eerst als ${lg(g,gr(g**n))}.`],[n+b,'Je kunt een getal en een logaritme niet zomaar samennemen.']];hint=`${n} = ${lg(g,gr(g**n))}. Vermenigvuldig dan ${gr(g**n)} en ${b}.`;som=`${gr(g**n)} · ${b}`;}
  const R3={plus:'optellen wordt vermenigvuldigen',min:'aftrekken wordt delen',maal:'het getal ervoor wordt een exponent'};
  opts=[{t:regel,ok:true},...Object.entries(R3).filter(([k])=>k!==soort).slice(0,soort==='getal'?3:2).map(([k,t])=>({t,f:soort==='getal'?'Eerst moeten er twee logaritmen met hetzelfde grondtal staan.':'Kijk naar het teken tussen de logaritmen. Een logaritme is een exponent: denk aan de regels voor machten.'}))];
  const label=st.map(s=>s.slice());if(soort==='getal')label[0][1]=String(st[0][1].split(' = ')[0]);
  return {tag:'rekenregels',ask:'Schrijf als één logaritme.',big,cap:['Rekenregels',`Overal is het grondtal ${g}.`],
    scene:fa=>liniaal(fa>=1?st:label,ant,fa>=2?lg(g,gr(ant)):'?','Stroken met de lengte van een logaritme'),
    steps:[{t:'Wat doe je hier?',tussen:true,type:'keuze',hint:'Kijk naar het teken en of er twee logaritmen staan.',opts:hussel(opts),uit:kop(regel)+'.'},
      {t:'Welk getal komt tussen de haakjes?',type:'getal',hint,velden:[{l:`${big} = ${lg(g,'…')} met op de puntjes`,a:ant}],diag,tip:kop(regel)+'.',uit:`${big} = ${lg(g,som)} = ${lg(g,gr(ant))}`}],
    res:`${big} = ${lg(g,gr(ant))}`};
}

/* ---------- 4. Exponentiële vergelijkingen ---------- */
function vExp(){
  const g=kies([2,3,4,5,6,7]);let t;do{t=kies([6,10,12,15,20,24,30,40,45,50,60,80,100,150]);}while(t<=g||Math.abs(log(g,t)-Math.round(log(g,t)))<1e-6);
  const a=kies([1,2,3,5,10]),c=kies([0,0,4,7,-5,20]),d=a*t+c,x=log(g,t),links=`${a===1?'':a+' · '}${g}ˣ${plus(c)}`,sch=!(a===1&&c===0);
  const steps=[];
  if(sch)steps.push({t:'Maak de macht vrij',type:'getal',hint:`${c?`Eerst ${c>0?`${c} eraf`:`${-c} erbij`}.`:''}${a>1?` Deel ${c?'daarna ':''}door ${a}.`:''}`.trim(),velden:[{l:`${g}ˣ`,a:t}],diag:[[a>1?d/a:NaN,'Haal eerst het losse getal weg. Deel daarna pas.'],[c?(d+c)/a:NaN,'Aan de andere kant krijgt het losse getal het omgekeerde teken.']].filter(z=>Number.isFinite(z[0])),tip:`${gr(d)}${plus(-c)}${a>1?`, dan : ${a}`:''}`,uit:`${g}ˣ = ${gr(t)}`});
  steps.push({t:'Schrijf x als logaritme',type:'keuze',hint:`${g} tot welke macht is ${t}?`,opts:hussel([{t:`x = ${lg(g,t)}`,ok:true},{t:`x = ${lg(t,g)}`,f:`Omgekeerd: het grondtal is ${g}, het getal dat tot de macht x staat.`},{t:`x = ${t} : ${g}`,f:'Delen hoort bij keer. Bij een macht hoort de logaritme.'}]),uit:`x = ${lg(g,t)}`},
    {t:'Benader x op twee decimalen',type:'getal',hint:`Op de rekenmachine: log(${t}) : log(${g}).`,velden:[{l:'x',a:x,tol:.0051,toon:af2(x)}],diag:[[1/x,'Omgekeerd: deel log van het grote getal door log van het grondtal.',.006],[t/g,'Je hebt de getallen zelf gedeeld. Deel de logaritmen.',.006],[Math.log10(t/g),'Je nam log van de deling. Neem eerst twee logaritmen en deel die.',.006],[Math.log10(t),`Dat is de logaritme met grondtal 10. Deel nog door log(${g}).`,.006]],tip:`log(${t}) : log(${g})`,uit:`x = log(${t}) : log(${g}) ≈ ${af2(x)}`});
  const klaar=steps.length,x1=Math.ceil(x)+1,v={x0:-1,x1,y0:0,y1:Math.ceil(t*1.3/G.stapVoor(t*1.3))*G.stapVoor(t*1.3)};
  return {tag:'exponentiële vergelijking',ask:'Los op.',big:`${links} = ${gr(d)}`,cap:['Exponentiële vergelijking',`De onbekende staat in de exponent.`],
    scene:fa=>grafiek({v,titel:`y = ${g}ˣ`,f:[{f:z=>g**z}],hlijn:fa>=klaar-2&&(fa>0||!sch)?[{y:t,t:`y = ${t}`}]:[],vlijn:fa>=klaar?[{x}]:[],punten:fa>=klaar?[{x,y:t,t:`x ≈ ${af2(x)}`,cls:'top',plaats:'onder'}]:[],alt:`Grafiek van ${g} tot de macht x`}),
    steps,res:`${links} = ${gr(d)}: x ≈ ${af2(x)}`};
}

/* ---------- 5. Logaritmische vergelijkingen ---------- */
function vLogv(){
  const [g,k]=kies([[2,2],[2,3],[2,4],[3,1],[3,2],[3,3],[4,2],[5,1],[5,2],[10,1],[10,2],[2,-1],[10,0],[4,.5]]),a=kies([1,1,2,3]),p=rnd(1,6)*kies([1,-1]),c=rnd(1,6)*kies([1,-1]),d=a*k+c,m=g**k,x=m+p,arg=`x${p>0?` − ${p}`:` + ${-p}`}`,L=`${a>1?a+' · ':''}${lg(g,arg)}${plus(c)}`;
  const x1=Math.max(6,Math.ceil(x*1.25)+1),x0=Math.min(-2,p-1),y1=Math.max(4,Math.ceil(k)+2),v={x0,x1,y0:-3,y1};
  return {tag:'logaritmische vergelijking',ask:'Los op.',big:`${L} = ${nl(d)}`,cap:['Logaritmische vergelijking','De onbekende staat in de logaritme.'],
    scene:fa=>grafiek({v,titel:`y = ${lg(g,arg)}`,f:[{f:z=>z>p?log(g,z-p):NaN,van:p+.005}],vlijn:[{x:p}],hlijn:fa>=1?[{y:k}]:[],punten:fa>=3?[{x,y:k,t:`x = ${nl(x)}`,cls:'top',plaats:'onder'}]:[],alt:'Grafiek van de logaritme'}),
    steps:[{t:'Maak de logaritme vrij',type:'getal',hint:`${c>0?`Haal ${c} eraf`:`Tel ${-c} erbij op`}.${a>1?` Deel dan door ${a}.`:''}`,velden:[{l:lg(g,arg),a:k}],diag:[[(d+c)/a,'Aan de andere kant krijgt het losse getal het omgekeerde teken.'],[a*k,`Deel nog door ${a}.`]],tip:`${nl(d)}${plus(-c)}${a>1?`, dan : ${a}`:''}`,uit:`${lg(g,arg)} = ${nl(k)}`},
      {t:'Schrijf als macht',type:'getal',hint:`${lg(g,'…')} = ${nl(k)} betekent: … = ${g} tot de macht ${nl(k)}.`,velden:[{l:arg,a:m}],diag:[[g*k,`Je hebt ${g} · ${nl(k)} gedaan. Het is ${g} tot de macht ${nl(k)}.`],[k>0?k**g:NaN,`Omgekeerd: ${g} is het grondtal en ${nl(k)} de exponent.`]].filter(z=>Number.isFinite(z[0])),tip:`${g} tot de macht ${nl(k)}`,uit:`${arg} = ${g}${Number.isInteger(k)?sup(k):' tot de macht 0,5'} = ${nl(m)}`},
      {t:'Bereken x',type:'getal',hint:`${arg} = ${nl(m)}.`,velden:[{l:'x',a:x}],diag:[[m-p,'Let op het teken als je het getal naar de andere kant brengt.'],[m,`Dat is ${arg}. Reken nog door naar x.`]],tip:`${nl(m)}${plus(p)}`,uit:`x = ${nl(x)}. Controle: ${arg} = ${nl(m)} is positief, dus de oplossing mag.`}],
    res:`${L} = ${nl(d)}: x = ${nl(x)}`};
}

/* ---------- 6. Verdubbelings- en halveringstijd ---------- */
function vTijd(){
  const groei=Math.random()<.5,C=groei?kies([['Een stad heeft steeds meer inwoners.','jaar',[2,2.5,3,4]],['Bacteriën in een bakje vermeerderen zich.','uur',[8,12,15,20,25]],['Spaargeld groeit door rente.','jaar',[1.5,2,3,4,5]]]):kies([['Een medicijn verdwijnt uit het bloed.','uur',[8,10,12,15,20]],['Een radioactieve stof vervalt.','dag',[3,5,8,9,12]],['Een auto wordt steeds minder waard.','jaar',[10,12,15,18,20]]]);
  const p=kies(C[2]),e=C[1],g=groei?1+p/100:1-p/100,doel=groei?2:.5,T=log(g,doel),naam=groei?'verdubbelingstijd':'halveringstijd',lin=(groei?100:50)/p;
  const b=100,x1=Math.ceil(T*1.5),v={x0:0,x1,y0:0,y1:groei?300:120,xnaam:'t',ynaam:'%'},afT=af1(T),mv={jaar:'jaar',uur:'uur',dag:'dagen'}[e];
  return {tag:naam,ask:`${C[0]} Per ${e} ${groei?'komt er':'gaat er'} ${nl(p)}% ${groei?'bij':'af'}.`,big:`Bereken de ${naam} in ${mv}. Rond af op één decimaal.`,cap:[kop(naam),groei?'In die tijd wordt de hoeveelheid twee keer zo groot.':'In die tijd blijft de helft over.'],
    scene:fa=>grafiek({v,f:[{f:t=>b*g**t}],hlijn:fa>=2?[{y:b*doel,t:`${b*doel}%`}]:[],vlijn:fa>=3?[{x:T}]:[],punten:[{x:0,y:b,zonderStip:true},...(fa>=3?[{x:T,y:b*doel,t:`T ≈ ${afT}`,cls:'top',plaats:'onder'}]:[])],alt:'Exponentiële grafiek die begint bij 100%'}),
    steps:[{t:`Groeifactor per ${e}`,tussen:true,type:'getal',hint:`${groei?'100% + ':'100% − '}${nl(p)}%, en dan delen door 100.`,velden:[{l:'g',a:g,tol:.0004}],diag:[[p/100,'Tel de 100% van het begin mee.',.0004],[groei?1-p/100:1+p/100,groei?'Er komt iets bij: g is groter dan 1.':'Er gaat iets af: g is kleiner dan 1.',.0004]],tip:`${groei?100+p:100-p} : 100`.replace('.',','),uit:`g = ${nl(g)}`},
      {t:'Welke vergelijking los je op?',type:'keuze',hint:`Na T ${mv} is de hoeveelheid ${groei?'keer 2':'keer 0,5'}.`,opts:hussel([{t:`gᵀ = ${nl(doel)}`,ok:true},{t:`T · g = ${nl(doel)}`,f:'De groeifactor pas je steeds opnieuw toe. Dat is een macht, geen keersom.'},{t:groei?'gᵀ = 200':'gᵀ = 2',f:groei?'200% is de factor 2.':'De helft blijft over: dat is keer 0,5.'}]),uit:`${nl(g)}ᵀ = ${nl(doel)}`},
      {t:'Bereken T',type:'getal',hint:`T = log(${nl(doel)}) : log(${nl(g)}).`,velden:[{l:'T',a:T,tol:.051,toon:afT,e:e==='dag'?'dagen':e}],diag:[[lin,`Je rekende alsof er elke keer evenveel ${groei?'bij komt':'af gaat'}. Het percentage gaat steeds over een ander bedrag.`,.051],[-T,'Een tijd is positief. Kijk naar de getallen in je deling.',.051],[1/T,'Omgekeerd delen.',.006]],tip:`log(${nl(doel)}) : log(${nl(g)})`,uit:`T = log(${nl(doel)}) : log(${nl(g)}) ≈ ${afT} ${mv}`}],
    res:`${nl(p)}% ${groei?'erbij':'eraf'} per ${e}: ${naam} ≈ ${afT} ${mv}`};
}

/* ---------- 7. Logaritmische schaal ---------- */
function vSchaal(){
  const a=kies([-1,0,0,1,2]),b=a+3,n=27;let i=9*rnd(0,2)+rnd(1,8),j;do{j=9*rnd(0,2)+rnd(1,8);}while(j===i);
  const wA=waardeVan(i,a),wB=waardeVan(j,a),d=Math.round(wA/10**Math.floor(Math.log10(wA)+1e-9)),dec=10**Math.floor(Math.log10(wA)+1e-9);
  const pa={w:wA,t:'A',cls:'l-pt2'};
  return {tag:'logaritmische schaal',ask:'Op deze as is elke grote stap keer 10.',big:`Lees A af. Zet daarna B op ${gr(wB)}.`,cap:['Logaritmische schaal','De streepjes tussen twee machten van 10 staan bij 2, 3, 4, … 9 keer het linkergetal.'],
    scene:fa=>logAs(a,b,[fa>=1?{...pa,t:`A = ${gr(wA)}`}:pa,...(fa>=2?[{w:wB,t:`B = ${gr(wB)}`,h:96}]:[])],null,'Logaritmische as met punt A'),
    steps:[{t:'Welk getal hoort bij A?',type:'getal',hint:`Links van A staat ${gr(dec)}. De streepjes erna zijn ${gr(2*dec)}, ${gr(3*dec)}, …`,velden:[{l:'A',a:wA,tol:wA*1e-6}],diag:[[(d-1)*dec,`Het eerste streepje na ${gr(dec)} is ${gr(2*dec)}. Tel nog eens.`,dec*1e-6],[(d+1)*dec,'Je hebt een streepje te veel geteld.',dec*1e-6],[dec*(1+(d-1)/10),`De streepjes gaan met stappen van ${gr(dec)}, niet met een tiende daarvan.`,dec*1e-6]],tip:`Tel vanaf ${gr(dec)}: ${gr(2*dec)}, ${gr(3*dec)}, …`,uit:`A = ${gr(wA)}`},
      {t:`Zet B op ${gr(wB)}`,type:'teken',hint:'Sleep het punt. Met het toetsenbord: Tab naar het punt en dan pijltje links of rechts.',tk:{start:[0,0],doel:[j,0]},beeld:([z])=>logAs(a,b,[{...pa,t:`A = ${gr(wA)}`}],z,'Logaritmische as met een sleeppunt'),
        fout:([z])=>{const w=waardeVan(z,a);return `B staat nu op ${gr(w)}. ${Math.floor(z/9)===Math.floor(j/9)?'Tel de streepjes nog eens.':'Zoek eerst tussen welke machten van 10 het getal ligt.'}`;},uit:`B = ${gr(wB)} ligt tussen ${tienmacht(a+Math.floor(j/9))} en ${tienmacht(a+Math.floor(j/9)+1)}`}],
    res:`A = ${gr(wA)}, B = ${gr(wB)}`};
}

/* ---------- 8. pH en decibel ---------- */
function vPhdb(){
  const s=kies(['ph','phfactor','db','bronnen']);
  if(s==='ph'){const n=rnd(2,5),m=kies([2,3,4,5,6,8]),c=m*10**-n,ph=-Math.log10(c);
    return {tag:'pH',ask:`In een oplossing is [H⁺] = ${gr(c)} mol per liter. pH = −log[H⁺].`,big:'Bereken de pH op twee decimalen.',cap:['pH','De pH is min de logaritme van de concentratie H⁺.'],scene:fa=>schaalBeeld('ph',fa>=2?[[ph,`pH ≈ ${af2(ph)}`]]:[]),
      steps:[{t:'Tussen welke getallen ligt de pH?',tussen:true,type:'keuze',hint:`${gr(c)} ligt tussen 10${sup(-n)} en 10${sup(-n+1)}.`,opts:hussel([{t:`tussen ${n-1} en ${n}`,ok:true},{t:`tussen ${n} en ${n+1}`,f:`${gr(c)} is groter dan 10${sup(-n)}. De pH is dus kleiner dan ${n}.`},{t:`tussen −${n} en −${n-1}`,f:'Vergeet het minteken in de formule niet. De pH wordt hier positief.'}]),uit:`tussen ${n-1} en ${n}`},
        {t:'Bereken de pH',type:'getal',hint:`−log(${gr(c)})`,velden:[{l:'pH',a:ph,tol:.0051,toon:af2(ph)}],diag:[[-ph,'Vergeet het minteken voor de log niet.',.006],[-Math.log(c),'Je gebruikte ln. Voor de pH gebruik je log (grondtal 10).',.006]],tip:`−log(${gr(c)})`,uit:`pH = −log(${gr(c)}) ≈ ${af2(ph)}`}],res:`[H⁺] = ${gr(c)}: pH ≈ ${af2(ph)}`};}
  if(s==='phfactor'){const a=rnd(4,8),d=rnd(1,3),b=a-d;
    return {tag:'pH',ask:`De pH daalt van ${a} naar ${b}.`,big:'Hoeveel keer zo groot wordt [H⁺]?',cap:['pH','pH = −log[H⁺]'],scene:()=>schaalBeeld('ph',[[a,`eerst ${a}`],[b,`daarna ${b}`]]),
      steps:[{t:'Wat betekent één stap van de pH?',tussen:true,type:'keuze',hint:`Bij pH ${a} is [H⁺] = 10${sup(-a)}. Bij pH ${a-1} is het 10${sup(1-a)}.`,opts:hussel([{t:'[H⁺] wordt 10 keer zo groot of klein',ok:true},{t:'er komt 10 bij of gaat 10 af',f:'Een logaritmische schaal telt keren, geen gelijke verschillen.'},{t:'[H⁺] wordt 2 keer zo groot of klein',f:'Het grondtal is 10, dus elke stap is keer 10.'}]),uit:'Eén pH-stap is een factor 10.'},
        {t:'Bereken de factor',type:'getal',hint:`${d} ${d===1?'stap':'stappen'}, steeds keer 10.`,velden:[{l:'aantal keer',a:10**d}],diag:[[d===1?NaN:10*d,`Je telt ${d} × 10. Het is ${d} keer achter elkaar keer 10.`],[d,'Dat is het aantal stappen. Elke stap is keer 10.'],[a/b,'Je mag pH-waarden niet op elkaar delen.',.01]].filter(z=>Number.isFinite(z[0])),tip:`10${sup(d)}`,uit:`10${sup(d)} = ${gr(10**d)} keer zo groot`}],res:`pH ${a} → ${b}: ${gr(10**d)} keer zo veel H⁺`};}
  if(s==='db'){const n=rnd(3,8),m=kies([2,3,4,5,6,8]),L=10*(Math.log10(m)+12-n);
    return {tag:'decibel',ask:`Een geluid heeft intensiteit I = ${m} · 10${sup(-n)} W/m². Er geldt L = 10 · log(I : 10⁻¹²).`,big:'Bereken het geluidsniveau L in dB. Rond af op één decimaal.',cap:['Decibel','0 dB hoort bij 10⁻¹² W/m²: het zachtste geluid dat je nog kunt horen.'],scene:fa=>schaalBeeld('db',fa>=2?[[L,`L ≈ ${af1(L)} dB`]]:[]),
      steps:[{t:'Deel I door de gehoorgrens',tussen:true,type:'getal',hint:`Schrijf I : 10⁻¹² als ${m} · 10 tot een macht. Bij delen trek je de exponenten af: −${n} min −12.`,velden:[{l:'exponent van 10',a:12-n}],diag:[[-12-n,'Min een negatief getal wordt plus.'],[n+12,'Trek af: −'+n+' min −12.']],tip:`−${n} + 12`,uit:`I : 10⁻¹² = ${m} · 10${sup(12-n)}`},
        {t:'Bereken L',type:'getal',hint:`L = 10 · log(${m} · 10${sup(12-n)}).`,velden:[{l:'L',a:L,tol:.051,toon:af1(L),e:'dB'}],diag:[[L/10,'Vergeet de factor 10 voor de log niet.',.051],[10*Math.log(m*10**(12-n)),'Je gebruikte ln in plaats van log.',.051],[10*(12-n),`Je bent het getal ${m} vergeten.`,.051]],tip:`10 · log(${m} · 10${sup(12-n)})`,uit:`L = 10 · log(${m} · 10${sup(12-n)}) ≈ ${af1(L)} dB`}],res:`I = ${m} · 10${sup(-n)}: L ≈ ${af1(L)} dB`};}
  const L0=kies([50,55,60,65,70,75]),n=kies([2,3,4,5,8,10,20]),d=10*Math.log10(n),L=L0+d,wat=kies(['stofzuigers','machines','zangers','ventilatoren']);
  return {tag:'decibel',ask:`${kop(wat).replace(/^./,z=>z.toUpperCase())} maken elk ${L0} dB. Nu staan er ${n} bij elkaar.`,big:'Hoeveel dB is dat samen? Rond af op één decimaal.',cap:['Decibel','Geluidsintensiteiten tel je op. Decibels niet.'],scene:fa=>schaalBeeld('db',[[L0,`één: ${L0} dB`],...(fa>=2?[[L,`${n} samen: ${af1(L)} dB`]]:[])]),
    steps:[{t:'Wat gebeurt er met de intensiteit?',tussen:true,type:'keuze',hint:'De intensiteit is de energie van het geluid per seconde en per vierkante meter.',opts:hussel([{t:`die wordt ${n} keer zo groot`,ok:true},{t:`die wordt 10${sup(n)} keer zo groot`,f:`${n} dezelfde bronnen geven ${n} keer zo veel energie.`},{t:'die blijft gelijk',f:'Meer bronnen geven meer energie.'}]),uit:`De intensiteit wordt ${n} keer zo groot.`},
      {t:'Bereken het geluidsniveau',type:'getal',hint:`Er komt 10 · log(${n}) bij.`,velden:[{l:'L',a:L,tol:.051,toon:af1(L),e:'dB'}],diag:[[n*L0,'Decibels mag je niet vermenigvuldigen. Alleen de intensiteit wordt '+n+' keer zo groot.',.051],[L0+n,`Er komt 10 · log(${n}) bij, niet ${n}.`,.051],[d,`Dat komt erbij. Tel het nog op bij ${L0}.`,.051]],tip:`${L0} + 10 · log(${n})`,uit:`L = ${L0} + 10 · log(${n}) ≈ ${af1(L)} dB`}],res:`${n} × ${L0} dB samen: ${af1(L)} dB`};
}

/* ---------- 9. Twee logaritmen (vwo) ---------- */
function vTwee(){
  const [g,k,p,q]=kies([[2,3,2,4],[2,4,2,8],[2,5,4,8],[2,5,2,16],[3,2,1,9],[3,3,3,9],[10,1,2,5],[10,1,1,10],[6,2,4,9],[6,2,3,12],[6,2,2,18],[5,2,1,25],[6,1,2,3]]),om=Math.random()<.5,b=om?p-q:q-p,x=om?q:p,neg=om?-p:-q,m=g**k,arg=`x${plus(b)}`,L=`${lg(g,'x')} + ${lg(g,arg)}`,gr0=Math.max(0,-b);
  const v={x0:-2,x1:Math.max(8,Math.ceil(x*1.35)),y0:-3,y1:k+3};
  return {tag:'twee logaritmen',ask:'Los op.',big:`${L} = ${k}`,cap:['Twee logaritmen','Maak er eerst één logaritme van. Controleer aan het eind elke oplossing.'],
    scene:fa=>grafiek({v,f:fa>=1?[{f:z=>z>gr0?log(g,z)+log(g,z+b):NaN,van:gr0+.004}]:[],hlijn:fa>=1?[{y:k,t:`y = ${k}`}]:[],vlijn:fa>=1?[{x:gr0}]:[],punten:fa>=3?[{x,y:k,t:`x = ${x}`,cls:'top',plaats:'onder'}]:[],letters:fa>=1?[]:[{x:(Math.max(v.x0,0)+v.x1)/2,y:v.y1-1.5,t:'De grafiek komt na de eerste stap.',kleur:'#475569'}],alt:'Assenstelsel met de linkerkant van de vergelijking'}),
    steps:[{t:'Schrijf zonder logaritme',type:'keuze',hint:`Optellen wordt vermenigvuldigen. En ${lg(g,'…')} = ${k} betekent … = ${g}${sup(k)}.`,opts:hussel([{t:`x(${arg}) = ${m}`,ok:true},{t:`x + ${arg} = ${m}`,f:'log + log wordt de log van het product, niet van de som.'},{t:`x(${arg}) = ${k===g?k*g+1:g*k===m?k:g*k}`,f:`Rechts komt ${g}${sup(k)}.`}]),uit:`x(${arg}) = ${g}${sup(k)} = ${m}`},
      {t:'Los de kwadratische vergelijking op',type:'getal',hint:`x² ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x − ${m} = 0. Zoek twee getallen met product −${m} en som ${nl(b)}, of gebruik de abc-formule.`,velden:[{l:'x₁',a:neg},{l:'x₂',a:x}],paar:true,diagFn:w=>w.slice().sort((r,s)=>r-s).join()===[-x,-neg].sort((r,s)=>r-s).join()?'De getallen kloppen, maar de tekens zijn omgewisseld.':'',tip:`Schrijf als (x …)(x …) = 0 met x² ${b<0?'−':'+'} ${Math.abs(b)}x − ${m}.`,uit:`x = ${nl(neg)} of x = ${nl(x)}`},
      {t:'Welke oplossing blijft over?',type:'getal',hint:'Een logaritme van een negatief getal bestaat niet. Vul beide oplossingen in.',velden:[{l:'x',a:x}],diag:[[neg,`${lg(g,nl(neg))} bestaat niet. Deze oplossing vervalt.`]],tip:'Neem de x waarbij alles tussen de haakjes positief is.',uit:`x = ${nl(x)}; x = ${nl(neg)} vervalt, want ${lg(g,nl(neg))} bestaat niet`}],
    res:`${L} = ${k}: x = ${nl(x)}`};
}

/* ---------- 10. Het getal e (vwo) ---------- */
function vE(){
  const s=kies(['rente','naarK','naarG']);
  if(s==='rente'){const b=kies([100,200,500,1000,2000]),p=kies([2,3,4,5,6]),t=rnd(3,12),k=p/100,K=b*Math.exp(k*t),v={x0:0,x1:t+3,y0:0,y1:Math.ceil(b*Math.exp(k*(t+3))/b*2)/2*b,xnaam:'t',ynaam:'K'};
    return {tag:'doorlopende groei',ask:`Een bedrag van € ${gr(b)} groeit doorlopend: K = ${gr(b)} · eᵏᵗ met k = ${nl(k)} per jaar.`,big:`Hoeveel is het na ${t} jaar? Rond af op centen.`,cap:['Doorlopende groei','De rente komt er hier elk moment bij, niet één keer per jaar.'],
      scene:fa=>grafiek({v,f:[{f:z=>b*Math.exp(k*z)}],punten:fa>=2?[{x:t,y:K,t:`€ ${af2(K)}`,cls:'top'}]:[],alt:'Grafiek van doorlopende groei'}),
      steps:[{t:'Bereken k · t',tussen:true,type:'getal',hint:`${nl(k)} · ${t}`,velden:[{l:'k · t',a:k*t,tol:.0004}],diag:[[p*t,`k = ${nl(k)}, niet ${p}.`]],tip:`${nl(k)} · ${t}`,uit:`k · t = ${nl(k*t)}`},
        {t:'Bereken K',type:'getal',hint:`${gr(b)} · e tot de macht ${nl(k*t)}. Gebruik de knop eˣ.`,velden:[{l:'K',a:K,tol:.0051,toon:af2(K),e:'euro'}],diag:[[b*(1+k)**t,`Dat hoort bij één keer per jaar rente: ${nl(1+k)} tot de macht ${t}. Hier gebruik je e.`,.006],[b*(1+k*t),'Je rekende zonder rente op rente.',.006]],tip:`${gr(b)} × e^${nl(k*t)}`,uit:`K = ${gr(b)} · e^${nl(k*t)} ≈ € ${af2(K)}`}],res:`€ ${gr(b)}, k = ${nl(k)}, ${t} jaar: € ${af2(K)}`};}
  const g=kies([1.02,1.05,1.08,1.12,1.25,1.5,.9,.85,.8,.6]),k0=kies([.03,.07,.12,.2,.35,-.05,-.1,-.25,-.4]);
  if(s==='naarK'){const k=Math.log(g),r3=x=>nl(Math.round(x*1000)/1000);
    return {tag:'gᵗ schrijven als eᵏᵗ',ask:`N = 200 · ${nl(g)}ᵗ schrijf je ook als N = 200 · eᵏᵗ.`,big:'Bereken k op drie decimalen.',cap:['Van g naar k','Beide formules beschrijven dezelfde grafiek.'],scene:()=>grafiek({v:{x0:0,x1:10,y0:0,y1:g>1?400:240,xnaam:'t',ynaam:'N'},titel:`N = 200 · ${nl(g)}ᵗ`,f:[{f:t=>200*g**t}],alt:'Exponentiële grafiek'}),
      steps:[{t:'Welke vergelijking hoort erbij?',tussen:true,type:'keuze',hint:'eᵏᵗ is (eᵏ)ᵗ. Vergelijk dat met gᵗ.',opts:hussel([{t:`eᵏ = ${nl(g)}`,ok:true},{t:`k = ${nl(g)} − 1`,f:'Dat is het percentage per keer. Het lijkt op k, maar is niet hetzelfde.'},{t:`kᵉ = ${nl(g)}`,f:'e is het grondtal en k de exponent.'}]),uit:`eᵏ = ${nl(g)}`},
        {t:'Bereken k',type:'getal',hint:`k = ln(${nl(g)})`,velden:[{l:'k',a:k,tol:.00051,toon:r3(k)}],diag:[[Math.log10(g),'Je gebruikte log. Bij e hoort ln.',.0006],[g-1,'Dat is de groei per keer. Neem de ln van g.',.0004],[Math.exp(g),'Je deed e tot de macht g. Je zoekt juist de exponent: ln.',.006]],tip:`ln(${nl(g)})`,uit:`k = ln(${nl(g)}) ≈ ${r3(k)}. k is ${k>0?'positief: groei':'negatief: afname'}.`}],res:`g = ${nl(g)}: k ≈ ${r3(k)}`};}
  const gg=Math.exp(k0),pr=(gg-1)*100,r3=nl(Math.round(gg*1000)/1000);
  return {tag:'eᵏᵗ schrijven als gᵗ',ask:`N = 200 · e^(${nl(k0)}t), met t in jaren.`,big:'Bereken de groeifactor per jaar op drie decimalen en het percentage op één decimaal.',cap:['Van k naar g','eᵏᵗ = (eᵏ)ᵗ'],scene:()=>grafiek({v:{x0:0,x1:10,y0:0,y1:gg>1?400:240,xnaam:'t',ynaam:'N'},f:[{f:t=>200*Math.exp(k0*t)}],alt:'Exponentiële grafiek'}),
    steps:[{t:'Groeifactor per jaar',type:'getal',hint:`g = eᵏ, dus e tot de macht ${nl(k0)}.`,velden:[{l:'g',a:gg,tol:.00051,toon:r3}],diag:[[1+k0,`g is eᵏ, niet 1 ${k0<0?'−':'+'} ${nl(Math.abs(k0))}. Dat lijkt er alleen op bij kleine k.`,.0004]],tip:`e^${nl(k0)}`,uit:`g = e^${nl(k0)} ≈ ${r3}`},
      {t:'Procentuele verandering per jaar',type:'getal',hint:'(g − 1) · 100%. Schrijf een min als het minder wordt.',velden:[{l:'verandering',a:pr,tol:.06,toon:af1(pr),e:'%'}],diag:[[gg*100,'Trek nog 100% af.',.06],[-pr,pr<0?'Het wordt minder: zet er een minteken voor.':'Het wordt meer: het percentage is positief.',.06],[k0*100,'k is niet het percentage per jaar. Gebruik g.',.0004]],tip:`(${r3} − 1) · 100`,uit:`${af1(pr)}% per jaar`}],res:`k = ${nl(k0)}: g ≈ ${r3}`};
}

/* ---------- 11. Vergelijkingen met e en ln (vwo) ---------- */
function vLn(){
  const b=kies([2,3,4,5]),c=rnd(1,5)*kies([1,-1]),bin=`${b}x${plus(c)}`;
  if(Math.random()<.5){const a=kies([1,2,3,5]),t=kies([4,5,6,7,8,9,10,12,15,20]),d=a*t,x=(Math.log(t)-c)/b,L=`${a>1?a+' · ':''}e^(${bin})`,steps=[];
    if(a>1)steps.push({t:'Maak de e-macht vrij',type:'getal',hint:`Deel door ${a}.`,velden:[{l:`e^(${bin})`,a:t}],diag:[[d-a,`Er staat ${a} keer. Deel dus.`]],tip:`${d} : ${a}`,uit:`e^(${bin}) = ${t}`});
    steps.push({t:'Neem ln aan beide kanten',type:'keuze',hint:'ln en e heffen elkaar op: ln(eᵃ) = a.',opts:hussel([{t:`${bin} = ln(${t})`,ok:true},{t:`${bin} = e^${t}`,f:'Je zoekt de exponent. Daar hoort ln bij, niet nog een e-macht.'},{t:`ln(${bin}) = ${t}`,f:'ln haalt de e weg. Aan de linkerkant blijft alleen de exponent over.'}]),uit:`${bin} = ln(${t})`},
      {t:'Bereken x op twee decimalen',type:'getal',hint:`x = (ln(${t})${plus(-c)}) : ${b}`,velden:[{l:'x',a:x,tol:.0051,toon:af2(x)}],diag:[[(Math.log(t)+c)/b,'Let op het teken als je het losse getal naar de andere kant brengt.',.006],[Math.log(t)/b-c,`Eerst ${c>0?'aftrekken':'optellen'}, dan delen.`,.006],[(Math.log10(t)-c)/b,'Je gebruikte log. Bij e hoort ln.',.006]],tip:`(ln(${t})${plus(-c)}) : ${b}`,uit:`x = (ln(${t})${plus(-c)}) : ${b} ≈ ${af2(x)}`});
    const nS=steps.length,v={x0:Math.floor(x-3),x1:Math.ceil(x+3),y0:0,y1:Math.ceil(t*1.6)};
    return {tag:'e-macht',ask:'Los op.',big:`${L} = ${d}`,cap:['Vergelijking met e','ln is de logaritme met grondtal e.'],scene:fa=>grafiek({v,titel:`y = e^(${bin})`,f:[{f:z=>Math.exp(b*z+c)}],hlijn:fa>=nS-1?[{y:t,t:`y = ${t}`}]:[],punten:fa>=nS?[{x,y:t,t:`x ≈ ${af2(x)}`,cls:'top',plaats:'onder'}]:[],alt:'Grafiek van een e-macht'}),steps,res:`${L} = ${d}: x ≈ ${af2(x)}`};}
  const k=kies([1,2,3,-1,.5]),m=Math.exp(k),x=(m-c)/b,v={x0:Math.min(-2,Math.floor(-c/b)-1),x1:Math.ceil(Math.max(4,x*1.4+1)),y0:-3,y1:5};
  return {tag:'ln',ask:'Los op.',big:`ln(${bin}) = ${nl(k)}`,cap:['Vergelijking met ln','ln(…) = k betekent … = eᵏ.'],scene:fa=>grafiek({v,titel:`y = ln(${bin})`,f:[{f:z=>b*z+c>0?Math.log(b*z+c):NaN,van:-c/b+.002}],hlijn:[{y:k}],vlijn:[{x:-c/b}],punten:fa>=2?[{x,y:k,t:`x ≈ ${af2(x)}`,cls:'top',plaats:'onder'}]:[],alt:'Grafiek van een natuurlijke logaritme'}),
    steps:[{t:'Schrijf zonder ln',type:'keuze',hint:'ln is de logaritme met grondtal e.',opts:hussel([{t:`${bin} = e^${nl(k)}`,ok:true},{t:`${bin} = 10^${nl(k)}`,f:'Dat hoort bij log. Bij ln is het grondtal e.'},{t:`${bin} = ${nl(k)} · e`,f:'Het is een macht van e, geen keersom.'}]),uit:`${bin} = e^${nl(k)}`},
      {t:'Bereken x op twee decimalen',type:'getal',hint:`x = (e^${nl(k)}${plus(-c)}) : ${b}`,velden:[{l:'x',a:x,tol:.0051,toon:af2(x)}],diag:[[(m+c)/b,'Let op het teken als je het losse getal naar de andere kant brengt.',.006],[(10**k-c)/b,'Je gebruikte grondtal 10. Bij ln hoort e.',.006],[m/b-c,`Eerst ${c>0?'aftrekken':'optellen'}, dan delen.`,.006]],tip:`(e^${nl(k)}${plus(-c)}) : ${b}`,uit:`x = (e^${nl(k)}${plus(-c)}) : ${b} ≈ ${af2(x)}`}],res:`ln(${bin}) = ${nl(k)}: x ≈ ${af2(x)}`};
}

/* ---------- 12. Logaritmisch papier (vwo) ---------- */
function vPapier(){
  if(Math.random()<.5){const g=kies([2,3,1.5,4]),b=g===1.5?kies([8,16,40]):kies([2,3,5,20]),t=g===4?2:3,y=b*g**t,hoog=Math.max(2,Math.ceil(Math.log10(b*g**5))),v={x:[0,6],y:[0,hoog]};let te=6;while(b*g**te>10**hoog)te-=.5;
    const pp=[[0,b,`(0, ${gr(b)})`],[t,y,`(${t}, ${gr(y)})`]];
    return {tag:'enkellogaritmisch papier',ask:'Alleen de verticale as is logaritmisch. De grafiek is een rechte lijn.',big:'Stel de formule op.',cap:['Enkellogaritmisch papier','Verticaal is elke grote stap keer 10. Horizontaal is een gewone as.'],scene:()=>papier({...v,lijn:[[0,b],[te,b*g**te]],punten:pp,alt:'Rechte lijn op enkellogaritmisch papier'}),
      steps:[{t:'Welke formule hoort bij een rechte lijn op dit papier?',type:'keuze',hint:'Gelijke stappen opzij geven gelijke stappen omhoog. Omhoog betekent hier: keer.',opts:hussel([{t:'N = b · gᵗ',ok:true},{t:'N = a · t + b',f:'Dat is een rechte lijn op gewoon papier.'},{t:'N = a · tⁿ',f:'Daarvoor moeten beide assen logaritmisch zijn.'}]),uit:'Een exponentieel verband: N = b · gᵗ'},
        {t:'Beginwaarde b',type:'getal',hint:'Lees N af bij t = 0.',velden:[{l:'b',a:b}],diag:[[y,'Dat is de waarde bij het tweede punt.']],tip:'Kijk bij t = 0.',uit:`b = ${gr(b)}`},
        {t:'Groeifactor g',type:'getal',hint:`g${sup(t)} = ${gr(y)} : ${b}. Neem dan de ${t}e-machtswortel.`,velden:[{l:'g',a:g,tol:.0051}],diag:[[y/b,`Dat is de factor over ${t} stappen. Neem nog de ${t}e-machtswortel.`],[(y-b)/t,'Je rekende een gewone helling uit. Omhoog is hier keer.',.006],[y/b/t,`Delen door ${t} is lineair rekenen. Neem de wortel.`,.006]],tip:`(${gr(y)} : ${b}) tot de macht 1/${t}`,uit:`g = (${gr(y)} : ${b})^(1/${t}) = ${nl(g)}, dus N = ${b} · ${nl(g)}ᵗ`}],res:`N = ${b} · ${nl(g)}ᵗ`};}
  const n=kies([.5,1.5,2,3,-1]),a=n<0?kies([200,500]):kies([2,3,5]),xe=Number.isInteger(n)?1:2,x2=10**xe,y=a*x2**n,hoog=Math.ceil(Math.log10(Math.max(a,y))+.01),laag=0;
  return {tag:'dubbellogaritmisch papier',ask:'Beide assen zijn logaritmisch. De grafiek is een rechte lijn.',big:'Stel de formule op.',cap:['Dubbellogaritmisch papier','Op beide assen is elke grote stap keer 10.'],scene:()=>papier({xlog:true,x:[0,xe],y:[laag,hoog],xn:'x',yn:'y',lijn:[[1,a],[x2,y]],punten:[[1,a,`(1, ${gr(a)})`],[x2,y,`(${gr(x2)}, ${gr(y)})`]],alt:'Rechte lijn op dubbellogaritmisch papier'}),
    steps:[{t:'Welke formule hoort bij een rechte lijn op dit papier?',type:'keuze',hint:'Neem je links en rechts de logaritme, dan staat er: log y = log a + n · log x.',opts:hussel([{t:'y = a · xⁿ',ok:true},{t:'y = a · gˣ',f:'Dat is recht als alleen de verticale as logaritmisch is.'},{t:'y = a · x + b',f:'Dat is een rechte lijn op gewoon papier.'}]),uit:'Een machtsverband: y = a · xⁿ'},
      {t:'Bereken a',type:'getal',hint:'Bij x = 1 is xⁿ = 1. Lees dus y af bij x = 1.',velden:[{l:'a',a}],diag:[[y,'Dat is y bij het tweede punt.']],tip:'Kijk bij x = 1.',uit:`a = ${gr(a)}`},
      {t:'Bereken de exponent n',type:'getal',hint:`${gr(x2)}ⁿ = ${gr(y)} : ${a}. Neem dan log.`,velden:[{l:'n',a:n}],diag:[[y/a,`Dat is ${gr(x2)}ⁿ. Bereken nog n.`],[(y-a)/(x2-1),'Je rekende een gewone helling uit. Gebruik de logaritmen.',.006],[Math.log10(y/a),`Deel nog door log(${gr(x2)}) = ${xe}.`],[-n,'Kijk of de lijn stijgt of daalt.']],tip:`log(${gr(y)} : ${a}) : log(${gr(x2)})`,uit:`n = log(${gr(y/a)}) : log(${gr(x2)}) = ${nl(n)}, dus y = ${a} · x tot de macht ${nl(n)}`}],res:`y = ${a} · x tot de macht ${nl(n)}`};
}

/* ---------- Leerpad ---------- */
const HAVO=[vWat,vGrafiek,vRegels,vExp,vLogv,vTijd,vSchaal,vPhdb],VWO=[...HAVO,vTwee,vE,vLn,vPapier];
const LEVELS=[
  {id:1,title:'Wat is een logaritme?',ex:'²log(8) = 3',desc:'Bereken een logaritme uit je hoofd.',maak:vWat},
  {id:2,title:'De grafiek',ex:'spiegelen in y = x',desc:'Spiegel een punt en ken domein, asymptoot en snijpunt.',maak:vGrafiek},
  {id:3,title:'Rekenregels',ex:'²log(3) + ²log(5) = ²log(15)',desc:'Schrijf een som met logaritmen als één logaritme.',maak:vRegels},
  {id:4,title:'Exponentiële vergelijkingen',ex:'2 · 3ˣ + 4 = 50',desc:'Maak de macht vrij en los op met een logaritme.',maak:vExp},
  {id:5,title:'Logaritmische vergelijkingen',ex:'³log(x − 2) + 4 = 6',desc:'Maak de logaritme vrij en schrijf als macht.',maak:vLogv},
  {id:6,title:'Verdubbelen en halveren',ex:'1,03ᵀ = 2',desc:'Bereken een verdubbelingstijd of halveringstijd.',maak:vTijd},
  {id:7,title:'Logaritmische schaal',ex:'1 · 10 · 100 · 1000',desc:'Lees een schaal af waarop elke stap keer 10 is.',maak:vSchaal},
  {id:8,title:'pH en decibel',ex:'pH = −log[H⁺]',desc:'Reken met schalen uit scheikunde en natuurkunde.',maak:vPhdb},
  {id:9,niv:['vwo'],title:'Twee logaritmen',ex:'²log(x) + ²log(x − 2) = 3',desc:'Neem logaritmen samen en controleer de oplossingen.',maak:vTwee},
  {id:10,niv:['vwo'],title:'Het getal e',ex:'gᵗ = eᵏᵗ met k = ln g',desc:'Reken met doorlopende groei en zet g en k in elkaar om.',maak:vE},
  {id:11,niv:['vwo'],title:'Vergelijkingen met e en ln',ex:'3 · e^(2x − 1) = 15',desc:'Los vergelijkingen op met de natuurlijke logaritme.',maak:vLn},
  {id:12,niv:['vwo'],title:'Logaritmisch papier',ex:'rechte lijn → formule',desc:'Stel een formule op bij een rechte lijn op logaritmisch papier.',maak:vPapier},
  {id:13,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen van je niveau door elkaar.',maak:()=>kies(NIV==='vwo'?VWO:HAVO)()}];

const dubbel=(g,extra={})=>grafiek({v:{x0:-3,x1:9,y0:-3,y1:9},f:[{f:x=>g**x},{f:x=>x,cls:'g-hulplijn',van:-3,tot:9},{f:x=>x>0?log(g,x):NaN,cls:'g-f2',van:.02}],letters:[{x:g>1?1.6:-2,y:g>1?7.6:g**-2+1,t:`y = ${nl(g)}ˣ`,kleur:'var(--vak,#1d4fd8)'},{x:7,y:klem(log(g,7)+1,-2,8),t:'y = ᵍlog x',kleur:'#b45309'}],alt:`Grafieken van ${nl(g)} tot de macht x en het spiegelbeeld`,...extra});
const startBeeld=()=>dubbel(2,{punten:[{x:3,y:8,t:'(3, 8)',cls:'top'},{x:8,y:3,t:'(8, 3)',plaats:'onder'}],letters:[{x:.9,y:6.6,t:'y = 2ˣ',kleur:'var(--vak,#1d4fd8)'},{x:5,y:1.1,t:'y = ²log x',kleur:'#b45309'}]});

/* ---------- Vrij proberen ---------- */
const MATEN=[['bacterie',2e-6],['mier',5e-3],['mens',1.7],['Domtoren',112],['Mount Everest',8849],['aarde',1.27e7]];
const KEREN=[[1,'per jaar'],[2,'per half jaar'],[4,'per kwartaal'],[12,'per maand'],[52,'per week'],[365,'per dag'],[8760,'per uur'],[525600,'per minuut']];
let V=Object.assign({modus:'graf',g:2,x:4,m:3,n:0},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Grondtal</i> zie je y = gˣ en het spiegelbeeld. Bij <i>Log-schaal</i> zet je maten van dingen op twee assen. Bij <i>Het getal e</i> kies je hoe vaak er rente bij komt.</p>','Kies wat je onderzoekt en verschuif de getallen.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['graf','Grondtal'],['schaal','Log-schaal'],['e','Het getal e']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='graf'?schuif('g','g',.2,5,.1,V.g)+schuif('x','x',.1,9,.1,V.x):m==='schaal'?`<p>Kies het grootste ding dat op de gewone as nog past.</p>`+schuif('m','ding',1,6,1,V.m):`<p>Je zet € 1 op de bank met 100% rente per jaar. Hoe vaak komt een deel van de rente erbij?</p>`+schuif('n','keer',0,7,1,V.n)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,zet=(k,t)=>{const o=$('#o_'+k);if(o)o.textContent=t;const i=$('#s_'+k);if(i)i.setAttribute('aria-valuetext',t);};
  if(V.modus==='schaal'){toon(matenBeeld(V.m));zet('m',String(V.m));const [n,w]=MATEN[V.m-1],z=l=>{const e=Math.floor(Math.log10(l)+1e-9);return `${nl(r2(l/10**e))} · 10${sup(e)} m`;};
    $('#vform').textContent=`${n}: ${z(w)}`;$('#vtab').innerHTML=MATEN.map(([a,l])=>rw(a,`log ≈ ${af1(Math.log10(l))}`)).join('');
    caption('Twee keer dezelfde maten','Op de gewone as zie je alleen de grote dingen. Op de logaritmische as is elke stap keer 10 en krijgt alles een plek.');return;}
  if(V.modus==='e'){const [n,t]=KEREN[V.n],K=(1+1/n)**n;zet('n',gr(n)+'×');toon(renteBeeld(V.n));
    $('#vform').textContent=`(1 + 1/${gr(n)})^${gr(n)} ≈ ${K.toFixed(5).replace('.',',')}`;$('#vtab').innerHTML=rw('rente erbij',t)+rw('per keer',`${gr(+(100/n).toPrecision(3))}%`)+rw('na één jaar',`€ ${K.toFixed(5).replace('.',',')}`)+rw('e','2,71828…');
    caption('Het getal e','Vaker rente geeft meer, maar het houdt op bij e ≈ 2,718.');return;}
  const {g,x}=V;zet('g',nl(g));zet('x',nl(x));
  if(Math.abs(g-1)<1e-9){toon(grafiek({v:{x0:-3,x1:9,y0:-3,y1:9},f:[{f:()=>1}],titel:'y = 1ˣ = 1',alt:'Horizontale lijn y = 1'}));$('#vform').textContent='g = 1: er is geen logaritme';$('#vtab').innerHTML=rw('waarom?','1 tot elke macht is 1');caption('Grondtal 1 kan niet','1ˣ is altijd 1. Er is dus geen exponent die een ander getal geeft.');return;}
  const y=log(g,x);
  toon(dubbel(g,{punten:[{x,y,t:`(${nl(x)}, ${nl(r2(y))})`,plaats:g>1?'onder':undefined},{x:y,y:x,cls:'top'}]}));
  $('#vform').textContent=`log met grondtal ${nl(g)} van ${nl(x)} ${Math.abs(y-r2(y))<1e-9?'= '+nl(r2(y)):'≈ '+af2(y)}`;
  $('#vtab').innerHTML=rw(`${nl(g)} tot de macht ${af2(y)}`,`${Math.abs(y-r2(y))<1e-9?'=':'≈'} ${nl(r1(g**y))}`)+rw('de grafiek van de logaritme',g>1?'stijgt':'daalt')+rw('snijpunt met de x-as','(1, 0)')+rw('asymptoot','x = 0');
  caption('Grafiek en spiegelbeeld','Doorgetrokken: y = gˣ. Gestreept: de logaritme. Ze zijn elkaars spiegelbeeld in de lijn y = x.');
}
function matenBeeld(i){
  const max=MATEN[i-1][1],X1=l=>50+l/max*430,X2=l=>40+(Math.log10(l)+6)/14*480;let o=tekst(280,34,'gewone as','l-kop')+`<line class="l-as" x1="50" y1="150" x2="530" y2="150"/><line class="l-as" x1="50" y1="138" x2="50" y2="162"/>`+tekst(50,184,'0','l-klein');
  let vorig=1e9;MATEN.slice(0,i).slice().reverse().forEach(([n,l])=>{const x=X1(l),ruim=vorig-x>95||vorig===1e9;o+=`<circle class="l-pt" cx="${f1(x)}" cy="150" r="7"/>`;if(ruim){o+=tekst(klem(x,60,490),122,n,'l-klein');vorig=x;}});
  if(i>1)o+=tekst(60,88,'alle kleinere dingen liggen vlak bij 0','l-klein','start');
  o+=tekst(280,250,'logaritmische as (in meter)','l-kop')+`<line class="l-as" x1="40" y1="360" x2="526" y2="360"/>`;
  for(let e=-6;e<=8;e+=1){o+=`<line class="l-as" x1="${f1(X2(10**e))}" y1="352" x2="${f1(X2(10**e))}" y2="368"/>`;if(e%2===0)o+=tekst(X2(10**e),390,`10${sup(e)}`,'l-klein');}
  MATEN.forEach(([n,l],k)=>{const x=X2(l),h=k%2?300:328;o+=`<circle class="${k===i-1?'l-pt':'l-pt2'}" cx="${f1(x)}" cy="360" r="7"/><line class="l-hulp" x1="${f1(x)}" y1="352" x2="${f1(x)}" y2="${h+6}"/>`+tekst(klem(x,58,500),h,n,'l-klein');});
  return {svg:o,vb:'0 0 560 420',alt:'Zes maten op een gewone as en op een logaritmische as'};
}
function renteBeeld(tot){
  const Y=k=>430-k*120;let o='';
  KEREN.forEach(([n],i)=>{if(i>tot)return;const K=(1+1/n)**n,x=60+i*61;o+=`<rect class="${i===tot?'l-trede vol':'l-trede'}" x="${x}" y="${f1(Y(K))}" width="48" height="${f1(430-Y(K))}"/>`+tekst(x+24,452,['per uur','per min'][i-6]||gr(n)+'×','l-klein')+tekst(x+24,Y(K)+22,K.toFixed(2).replace('.',','),i===tot?'l-wit':'l-klein');});
  o+=`<line class="l-e" x1="46" y1="${f1(Y(Math.E))}" x2="546" y2="${f1(Y(Math.E))}"/>`+tekst(60,Y(Math.E)-12,'e ≈ 2,718','l-txt','start')+`<line class="l-as" x1="46" y1="430" x2="546" y2="430"/>`+tekst(280,484,'aantal keer rente per jaar','l-klein')+tekst(280,40,'€ 1 na één jaar bij 100% rente','l-kop');
  return {svg:o,vb:'0 0 560 500',alt:'Staven die steeds dichter bij het getal e komen'};
}

/* ---------- Uitleg ---------- */
const L2='<sup>2</sup>log',LG='<sup>g</sup>log';
const WALKS=[
  {n:'Wat is een logaritme?',s:[
    {id:'betekenis',t:'De exponent zoeken',p:`${L2}(8) betekent: <b>2 tot welke macht is 8?</b> Het antwoord is 3, want 2³ = 8. Een logaritme is dus een exponent. Het kleine getal 2 heet het <b>grondtal</b>.`,sc:()=>trap(2,3,true)},
    {id:'bijzonder',t:'Breuken, 1 en wortels',p:`${L2}(1/8) = −3, want 2⁻³ = 1/8. Verder is ${LG}(1) = 0 en ${LG}(g) = 1. En ${L2}(√2) = 0,5, want een wortel is een macht met exponent 0,5.`,sc:()=>trap(2,-3,true)},
    {id:'tien',t:'log op de rekenmachine',p:'Staat er geen grondtal, dan is het <b>10</b>: log(1000) = 3. Een ander grondtal bereken je met een deling: <sup>2</sup>log(20) = log(20) : log(2) ≈ 4,32.',sc:()=>trap(10,3,true)}]},
  {n:'De grafiek',s:[
    {id:'spiegelbeeld',t:'Spiegelbeeld van een exponentiële grafiek',p:'Op y = 2ˣ ligt (3, 8). Bij de logaritme ruilen x en y van plaats: (8, 3). De grafiek van <sup>2</sup>log(x) is daarom het <b>spiegelbeeld in de lijn y = x</b>.',sc:()=>startBeeld()},
    {id:'kenmerken',t:'Domein en asymptoot',p:`Een macht van 2 is altijd positief. Daarom bestaat ${L2}(x) alleen voor <b>x > 0</b>. De lijn x = 0 is de <b>asymptoot</b>: daar komt de grafiek steeds dichter bij. Elke grafiek van ${LG}(x) gaat door (1, 0). Is g kleiner dan 1, dan daalt de grafiek.`,sc:()=>grafiek({v:{x0:-1,x1:9,y0:-4,y1:4},f:[{f:x=>x>0?log(2,x):NaN,van:.02},{f:x=>x>0?log(.5,x):NaN,van:.02,cls:'g-f2'}],punten:[{x:1,y:0,t:'(1, 0)',cls:'top'}],letters:[{x:7,y:2,t:'g = 2',kleur:'var(--vak,#1d4fd8)'},{x:7,y:-2.2,t:'g = ½',kleur:'#b45309'}],alt:'Logaritme met grondtal 2 en met grondtal een half'})}]},
  {n:'Rekenregels',s:[
    {id:'optellen',t:'Optellen wordt vermenigvuldigen',p:`${LG}(a) + ${LG}(b) = <b>${LG}(a · b)</b>. Dat klopt, want bij vermenigvuldigen van machten tel je de exponenten op. Voorbeeld: ${L2}(3) + ${L2}(5) = ${L2}(15).`,sc:()=>liniaal([[3,'²log(3)'],[5,'²log(5)']],15,'²log(15)','Twee stroken samen even lang als een derde')},
    {id:'aftrekken',t:'Aftrekken wordt delen',p:`${LG}(a) − ${LG}(b) = <b>${LG}(a : b)</b>. Voorbeeld: ${L2}(12) − ${L2}(3) = ${L2}(4) = 2.`,sc:()=>liniaal([[12,'²log(12)'],[3,'− ²log(3)',true]],4,'²log(4)','Van een lange strook gaat een stuk af')},
    {id:'machtregel',t:'Een getal ervoor wordt een exponent',p:`n · ${LG}(a) = <b>${LG}(aⁿ)</b>. Voorbeeld: 2 · ${L2}(5) = ${L2}(25). Een los getal schrijf je ook als logaritme: 3 = ${L2}(8).`,sc:()=>liniaal([[5,'²log(5)'],[5,'²log(5)']],25,'²log(25)','Twee gelijke stroken samen')}]},
  {n:'Vergelijkingen',s:[
    {id:'exp-verg',t:'x in de exponent',p:'Los op: 3 · 2ˣ = 60. Deel eerst door 3: <b>2ˣ = 20</b>. Dan is x = <sup>2</sup>log(20) = log(20) : log(2) ≈ <b>4,32</b>.',sc:()=>grafiek({v:{x0:-1,x1:6,y0:0,y1:30},titel:'y = 2ˣ',f:[{f:x=>2**x}],hlijn:[{y:20,t:'y = 20'}],vlijn:[{x:log(2,20)}],punten:[{x:log(2,20),y:20,t:'x ≈ 4,32',cls:'top',plaats:'onder'}]})},
    {id:'log-verg',t:'x in de logaritme',p:'Los op: <sup>3</sup>log(x − 2) = 2. Schrijf als macht: <b>x − 2 = 3²</b> = 9. Dus x = 11. Controleer of het getal tussen de haakjes positief is.',sc:()=>grafiek({v:{x0:-1,x1:14,y0:-3,y1:5},titel:'y = ³log(x − 2)',f:[{f:x=>x>2?log(3,x-2):NaN,van:2.005}],vlijn:[{x:2}],hlijn:[{y:2}],punten:[{x:11,y:2,t:'x = 11',cls:'top',plaats:'onder'}]})},
    {id:'verdubbel',t:'Verdubbelingstijd en halveringstijd',p:'Iets groeit met 5% per jaar: g = 1,05. Voor de <b>verdubbelingstijd</b> T geldt 1,05ᵀ = 2. Dus T = log(2) : log(1,05) ≈ 14,2 jaar. Bij de <b>halveringstijd</b> los je gᵀ = 0,5 op.',sc:()=>grafiek({v:{x0:0,x1:20,y0:0,y1:300,xnaam:'t',ynaam:'%'},f:[{f:t=>100*1.05**t}],hlijn:[{y:200,t:'200%'}],vlijn:[{x:log(1.05,2)}],punten:[{x:log(1.05,2),y:200,t:'T ≈ 14,2',cls:'top',plaats:'onder'}]})}]},
  {n:'Logaritmische schaal',s:[
    {id:'schaal',t:'Elke stap is keer 10',p:'Op een <b>logaritmische schaal</b> staan 1, 10, 100 en 1000 even ver uit elkaar. De streepjes tussen 10 en 100 zijn 20, 30, 40 … tot 90. Zo passen heel kleine en heel grote getallen op één as.',sc:()=>logAs(0,3,[{w:30,t:'30'},{w:500,t:'500'}],null,'Logaritmische as met 30 en 500')},
    {id:'ph-db',t:'pH en decibel',p:'<b>pH = −log[H⁺]</b>. Daalt de pH met 1, dan is er 10 keer zo veel H⁺. Voor geluid geldt <b>L = 10 · log(I : 10⁻¹²)</b>. Komt er 10 dB bij, dan is de intensiteit 10 keer zo groot.',sc:()=>schaalBeeld('db',[[60,'1 persoon'],[70,'10 personen']])}]},
  {n:'Het getal e',s:[
    {id:'e-rente',t:'Steeds vaker rente',p:'Je krijgt 100% rente over € 1. Eén keer per jaar geeft € 2. Twee keer 50% geeft 1,5² = € 2,25. Steeds vaker een kleiner deel geeft steeds meer, maar niet oneindig veel. De grens is het getal <b>e ≈ 2,718</b>.',sc:()=>renteBeeld(7)},
    {id:'ln',t:'De natuurlijke logaritme',p:'De logaritme met grondtal e heet de <b>natuurlijke logaritme</b>: ln. Dus ln(e³) = 3. Elke groeifactor schrijf je als macht van e: gᵗ = eᵏᵗ met <b>k = ln(g)</b>. Voorbeeld: 1,05ᵗ = e<sup>0,0488t</sup>.',sc:()=>dubbel(Math.E,{letters:[{x:.7,y:7.6,t:'y = eˣ',kleur:'var(--vak,#1d4fd8)'},{x:6.5,y:1,t:'y = ln x',kleur:'#b45309'}],alt:'Grafieken van e tot de macht x en ln x'})},
    {id:'papier',t:'Een rechte lijn op logaritmisch papier',p:'Is alleen de verticale as logaritmisch, dan is N = b · gᵗ een <b>rechte lijn</b>. Zijn beide assen logaritmisch, dan is y = a · xⁿ een rechte lijn. De <b>helling</b> is dan de exponent n.',sc:()=>papier({x:[0,6],y:[0,3],lijn:[[0,5],[6,320]],punten:[[0,5,'(0, 5)'],[3,40,'(3, 40)']]})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-som',t:'De log van een som',p:`Je mag een logaritme <b>niet splitsen over een plus</b> tussen de haakjes. ${L2}(4 + 4) = ${L2}(8) = 3. Maar ${L2}(4) + ${L2}(4) = 4.`,sc:()=>foutBeeld('²log(4 + 4)\n= ²log(4) + ²log(4)','²log(4 · 4)\n= ²log(4) + ²log(4)')},
    {id:'fout-deling',t:'Twee logaritmen delen',p:'log(20) : log(2) is <b>niet</b> log(10). Alleen bij <b>aftrekken</b> van logaritmen deel je de getallen: log(20) − log(2) = log(10) = 1.',sc:()=>foutBeeld('log(20) : log(2) = log(10)','log(20) : log(2)\n= ²log(20) ≈ 4,32')},
    {id:'fout-controle',t:'De controle vergeten',p:`Bij ${L2}(x) + ${L2}(x − 2) = 3 vind je x = 4 en x = −2. Vul ze in: ${L2}(−2) bestaat niet. Alleen <b>x = 4</b> blijft over.`,sc:()=>foutBeeld('x = 4 of x = −2','x = 4\n(²log(−2) bestaat niet)')}]},
];

const LAB={id:'logaritmen',uitlegNiv:{vwo:['e-rente','ln','papier','fout-deling']},NIVEAUS:[['havo','havo'],['vwo','vwo']],titel:'Logaritmen en het getal e',LEVELS,startBeeld,startCap:'Exponentiële functie en logaritme',WALKS,HULP,renderVrij,
  leerpadNoot:'Groeifactoren en procenten oefen je bij <a href="groeilab.html">Groei</a>. Rekenen met machten bij <a href="letterslab.html">Rekenen met letters</a>.',
  uitlegInfo:['Waar gebruik je logaritmen voor?','Je rekent ermee terug vanuit een macht: na hoeveel jaar is iets verdubbeld? Ook schalen voor zuurgraad en geluid gebruiken logaritmen.'],
  doelen:['Je kunt uitleggen wat een logaritme is en er een uit je hoofd berekenen.','Je kent het verband tussen de grafieken van gˣ en <sup>g</sup>log(x), met domein en asymptoot.','Je kunt de rekenregels voor logaritmen gebruiken.','Je kunt exponentiële vergelijkingen oplossen.','Je kunt logaritmische vergelijkingen oplossen en de oplossing controleren.','Je kunt een verdubbelingstijd en een halveringstijd berekenen.','Je kunt een logaritmische schaal aflezen en rekenen met pH en decibel.','Vwo: je weet waar het getal e vandaan komt en kunt rekenen met eˣ en ln.','Vwo: je kunt een formule opstellen bij een rechte lijn op logaritmisch papier.'],
  opRij:`<table><thead><tr><th>regel</th><th>voorbeeld</th></tr></thead><tbody>
    <tr><td>${LG}(x) = y betekent g<sup>y</sup> = x</td><td>${L2}(8) = 3</td></tr><tr><td>${LG}(a) + ${LG}(b) = ${LG}(ab)</td><td>log(4) + log(25) = 2</td></tr><tr><td>${LG}(a) − ${LG}(b) = ${LG}(a : b)</td><td>log(50) − log(5) = 1</td></tr><tr><td>n · ${LG}(a) = ${LG}(a<sup>n</sup>)</td><td>2 · log(5) = log(25)</td></tr><tr><td>${LG}(x) = log(x) : log(g)</td><td>${L2}(20) ≈ 4,32</td></tr><tr><td>ln(x): grondtal e ≈ 2,718</td><td>ln(e³) = 3</td></tr></tbody></table>
    <p class="hand">Het getal tussen de haakjes moet altijd positief zijn.</p>`};
