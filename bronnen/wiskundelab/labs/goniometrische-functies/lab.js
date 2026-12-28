/* Goniometrische functies: radialen, eenheidscirkel, exacte waarden, sinusgrafieken, formules opstellen, vergelijkingen,
   som- en verdubbelingsformules en trillingen optellen. Hoeken in de code staan in graden of in delen van π (x = 0,5 is π/2). */
const f1=n=>+n.toFixed(1),RAD=Math.PI/180;
const tekst=(x,y,t,c='c-txt',a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const sinG=g=>Math.sin(g*RAD),cosG=g=>Math.cos(g*RAD),mod=(a,m)=>((a%m)+m)%m,gelijk=(a,b)=>Math.abs(a-b)<1e-7;
/* p = een veelvoud van π als getal: 2/3 wordt '2π/3'. */
function piT(p){
  if(Math.abs(p)<1e-9)return '0';
  for(let n=1;n<=72;n++){const t=p*n;if(Math.abs(t-Math.round(t))<1e-7){const a=Math.abs(Math.round(t));return `${p<0?'−':''}${a===1?'':a}π${n===1?'':'/'+n}`;}}
  return nl(r2(p))+'π';
}
/* Invoer lezen als veelvoud van π: 2π/3, 2pi/3, 2/3π, (2/3)π, 0,5π, −π/4, 0. Zonder π (en geen 0): null. */
function leesPi(s){
  s=String(s).toLowerCase().replace(/\s/g,'').replace(/[−–]/g,'-').replace(/pi/g,'π').replace(/[*·×]/g,'').replace(/½/g,'1/2').replace(/,/g,'.').replace(/:/g,'/').replace(/^[a-z]=/,'');
  if(/^-?0(\.0+)?$/.test(s))return 0;
  const m=s.match(/^(-?)\(?(\d*\.?\d*)(?:\/(\d+))?\)?(π)\)?(?:\/(\d+))?$/);if(!m)return null;
  const k=m[2]===''?1:+m[2];if(!Number.isFinite(k)||(m[2]===''&&m[3]))return null;
  return (m[1]?-1:1)*k/(m[3]?+m[3]:1)/(m[5]?+m[5]:1);
}
const PIKNOP=['π','/','−'];
/* Een veld met een exact antwoord p·π; extra(x) mag nog meer goedkeuren. */
const piVeld=(l,p,extra)=>({l,a:p*Math.PI,tekst:true,toon:piT(p),check:t=>{const x=leesPi(t);return x!=null&&(gelijk(x,p)||!!(extra&&extra(x)));}});
const kommaFout=inv=>inv.some(t=>leesPi(t)==null&&getal(t)!=null)?'Geef het antwoord exact, met π. Bijvoorbeeld 2π/3.':inv.some(t=>leesPi(t)==null)?'Dit kan ik niet lezen. Typ het als 2π/3 of 2pi/3.':'';
/* Exacte waarden van sinus en cosinus. */
const WRT={0:'0',30:'½',45:'½√2',60:'½√3',90:'1'},TANW={0:'0',30:'⅓√3',45:'1',60:'√3'};
const ref=g=>{g=mod(g,360);return g<=90?g:g<=180?180-g:g<=270?g-180:360-g;};
const min=(t,neg)=>(neg&&t!=='0'?'−':'')+t;
const sinT=g=>min(WRT[ref(g)],sinG(g)<-1e-9),cosT=g=>min(WRT[90-ref(g)],cosG(g)<-1e-9),tanT=g=>min(TANW[ref(g)],sinG(g)*cosG(g)<-1e-9);
const SPECIAAL=[30,45,60,120,135,150,210,225,240,300,315,330];
/* f(x) = a + b sin(c(x − d)); c als tekst en getal */
const CT=c=>c===1?'':c===.5?'½':gelijk(c,1/3)?'⅓':nl(c);
function formule(a,b,c,d,fn='sin',naam='f(x)',x='x'){
  const arg=d===0?`${CT(c)}${x}`:c===1?`${x} ${d>0?'−':'+'} ${piT(Math.abs(d))}`:`${CT(c)}(${x} ${d>0?'−':'+'} ${piT(Math.abs(d))})`,bt=Math.abs(b)===1?'':nl(Math.abs(b))+' ',kop=a===0?(b<0?'−':''):`${nl(a)} ${b<0?'−':'+'} `;
  return `${naam} = ${kop}${bt}${fn}(${arg})`;
}

/* ---------- Tekenen: de eenheidscirkel ----------
   o = {g: hoek in graden, hoekT: label bij de hoek, proj: sinus en cosinus tekenen, sT, cT: hun labels, puntT, handle, y: lijn op hoogte y, x: lijn op x, punten:[{g,t}]} */
const CX=280,CY=262,CR=178;
const opC=(g,r=CR,cx=CX,cy=CY)=>[cx+r*cosG(g),cy-r*sinG(g)];
const boogPad=(g,r,cx=CX,cy=CY)=>{const n=Math.max(2,Math.ceil(Math.abs(g)/5));return Array.from({length:n+1},(_,i)=>opC(g*i/n,Math.abs(g)>360?r-14+14*i/n:r,cx,cy).map(f1).join(',')).join(' ');};
const greep=(k,x,y,idx,naam,waarde)=>`<circle class="handle" data-k="${k}" cx="${f1(x)}" cy="${f1(y)}" r="14" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${idx}" aria-valuetext="${esc(waarde)}" aria-label="${esc(naam)}, nu ${esc(waarde)}. Verplaats met de pijltjes."/>`;
const HOEKOMZET=(cx,cy)=>(sx,sy)=>[Math.round(mod(Math.atan2(cy-sy,sx-cx)/RAD,360)/15)%24,0];
const HOEKVENSTER={x0:0,x1:23,y0:0,y1:0};
/* Naam bij een punt op de cirkel; op de assen schuift hij opzij, zodat hij niet door de as loopt. */
const naamBij=(g,r,t)=>{const [x,y]=opC(g,r),s=sinG(g),c=cosG(g);
  if(Math.abs(c)<.02)return tekst(CX+13,y+(s>0?4:8),t,'c-txt','start');
  if(Math.abs(s)<.02)return tekst(x+(c>0?-6:6),y-12,t,'c-txt',c>0?'start':'end');
  return tekst(x,y+(s>.7?-4:s<-.7?16:6),t,'c-txt',Math.abs(c)<.3?'middle':c>0?'start':'end');};
function cirkel(o){
  const R=o.straal||1,[px,py]=o.g==null?[0,0]:opC(o.g);let s='';
  s+=`<line class="g-as" x1="62" y1="${CY}" x2="502" y2="${CY}"/><line class="g-as" x1="${CX}" y1="478" x2="${CX}" y2="44"/>`+tekst(514,CY+6,'x','g-asnaam')+tekst(CX+4,34,'y','g-asnaam');
  for(let g=0;g<360;g+=15){const a=opC(g,CR-(g%45===0||g%30===0?9:5)),b=opC(g,CR+(g%45===0||g%30===0?5:3));s+=`<line class="c-tik" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`;}
  s+=`<circle class="c-rond" cx="${CX}" cy="${CY}" r="${CR}"/>`+tekst(CX+CR+8,CY+22,R,'c-num','start')+tekst(CX-CR-8,CY+22,'−'+R,'c-num','end')+tekst(CX-10,CY-CR-10,R,'c-num','end')+tekst(CX-10,CY+CR+22,'−'+R,'c-num','end');
  if(o.y!=null)s+=`<line class="c-sinlijn" x1="70" y1="${f1(CY-CR*o.y)}" x2="490" y2="${f1(CY-CR*o.y)}"/>`+tekst(CX+10,CY-CR*o.y-8,o.yT,'c-sint','start');
  if(o.x!=null)s+=`<line class="c-coslijn" x1="${f1(CX+CR*o.x)}" y1="56" x2="${f1(CX+CR*o.x)}" y2="470"/>`+tekst(CX+CR*o.x+8*(o.x<0?-1:1),CY+46,o.xT,'c-cost',o.x<0?'end':'start');
  if(o.g!=null){
    if(o.boog)s+=`<polyline class="c-boogdik" points="${boogPad(o.g,CR)}"/>`;
    if(o.proj)s+=`<line class="c-cos" x1="${CX}" y1="${CY}" x2="${f1(px)}" y2="${CY}"/><line class="c-sin" x1="${f1(px)}" y1="${CY}" x2="${f1(px)}" y2="${f1(py)}"/>`
      +(o.cT!=null&&Math.abs(px-CX)>30?tekst((CX+px)/2,CY+(py<=CY?24:-12),o.cT,'c-cost'):'')+(o.sT!=null&&Math.abs(py-CY)>24?tekst(px+(px>=CX?10:-10),(CY+py)/2+6,o.sT,'c-sint',px>=CX?'start':'end'):'');
    s+=`<line class="c-straal" x1="${CX}" y1="${CY}" x2="${f1(px)}" y2="${f1(py)}"/><polyline class="c-hoek" points="${boogPad(o.g,46)}"/>`;
    if(o.hoekT){const m=Math.abs(o.g)>300?35:o.g/2,q=opC(m,Math.abs(o.g)<40?96:72);s+=tekst(q[0],q[1]+6,o.hoekT,'c-hoekt');}
    s+=o.handle?greep(o.handle,px,py,Math.round(mod(o.g,360)/15),'Punt op de cirkel',piT(mod(o.g,360)/180)):`<circle class="g-pt top" cx="${f1(px)}" cy="${f1(py)}" r="8"/>`;
    if(o.puntT)s+=naamBij(o.g,CR+22,o.puntT);
  }
  (o.punten||[]).forEach(p=>{const [x,y]=opC(p.g);s+=`<line class="c-straal" x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${f1(y)}"/><circle class="g-pt top" cx="${f1(x)}" cy="${f1(y)}" r="8"/>`+naamBij(p.g,CR+20,p.t);});
  return {svg:s,vb:'0 0 560 520',alt:o.alt||'Eenheidscirkel',venster:HOEKVENSTER,omzet:HOEKOMZET(CX,CY)};
}

/* ---------- Tekenen: een grafiek met π op de x-as ----------
   v = {x0,x1 (in π, of gewoon als pi:false), y0,y1, sx: stap van de labels, fijn: stap van het rooster, sy}. In f, punten en lijnen is x ook in π. */
const GL=46,GR=18,GT=26,GB=44,GW=560,GH=520;
function golfGrafiek(o){
  const v=o.v,pi=v.pi!==false,X=x=>GL+(x-v.x0)/(v.x1-v.x0)*(GW-GL-GR),Y=y=>GT+(v.y1-y)/(v.y1-v.y0)*(GH-GT-GB),sy=v.sy||OefenGrafiek.stapVoor(v.y1-v.y0),fijn=v.fijn||v.sx,oy=klem(Y(0),GT,GH-GB),ox=klem(X(0),GL,GW-GR);let s='';
  const n0=Math.ceil(v.x0/fijn-1e-9),n1=Math.floor(v.x1/fijn+1e-9);
  for(let i=n0;i<=n1;i++){const x=i*fijn,groot=Math.abs(x/v.sx-Math.round(x/v.sx))<1e-7;s+=`<line class="g-grid${groot?' c-groot':''}" x1="${f1(X(x))}" y1="${GT}" x2="${f1(X(x))}" y2="${GH-GB}"/>`;}
  for(let y=Math.ceil(v.y0/sy)*sy;y<=v.y1+1e-9;y+=sy){s+=`<line class="g-grid" x1="${GL}" y1="${f1(Y(y))}" x2="${GW-GR}" y2="${f1(Y(y))}"/>`;if(Math.abs(y)>1e-9)s+=tekst(ox-7,Y(y)+5,nl(y),'c-num','end');}
  s+=`<line class="g-as" x1="${GL}" y1="${f1(oy)}" x2="${GW-GR+8}" y2="${f1(oy)}"/><line class="g-as" x1="${f1(ox)}" y1="${GH-GB}" x2="${f1(ox)}" y2="${GT-8}"/>`+tekst(GW-6,oy-10,v.xnaam||'x','g-asnaam','end')+tekst(ox+9,GT+2,v.ynaam||'y','g-asnaam','start');
  for(let i=Math.ceil(v.x0/v.sx-1e-9);i<=Math.floor(v.x1/v.sx+1e-9);i++){const x=i*v.sx;if(Math.abs(x)>1e-9)s+=tekst(Math.min(X(x),GW-22),GH-GB+22,pi?piT(x):nl(x),'c-num');}
  s+=tekst(ox-7,oy+(Math.abs(oy-(GH-GB))<1?20:5),'0','c-num','end');
  (o.hlijn||[]).forEach(l=>{s+=`<line class="${l.cls||'g-hulp'}" x1="${GL}" y1="${f1(Y(l.y))}" x2="${GW-GR}" y2="${f1(Y(l.y))}"/>`+(l.t?tekst(l.links?GL+8:GW-GR-6,Y(l.y)-8,l.t,l.tcls||'c-txt',l.links?'start':'end'):'');});
  (o.vlijn||[]).forEach(l=>{s+=`<line class="g-hulp" x1="${f1(X(l.x))}" y1="${GT}" x2="${f1(X(l.x))}" y2="${GH-GB}"/>`;});
  (o.maat||[]).forEach(m=>{const y=Y(m.y);s+=`<path class="c-maat" d="M${f1(X(m.van))} ${f1(y-7)}v14M${f1(X(m.van))} ${f1(y)}H${f1(X(m.tot))}M${f1(X(m.tot))} ${f1(y-7)}v14"/>`+tekst((X(m.van)+X(m.tot))/2,y-10,m.t,'c-hoekt');});
  (o.vmaat||[]).forEach(m=>{const x=X(m.x);s+=`<path class="c-maat" d="M${f1(x-7)} ${f1(Y(m.van))}h14M${f1(x)} ${f1(Y(m.van))}V${f1(Y(m.tot))}M${f1(x-7)} ${f1(Y(m.tot))}h14"/>`+tekst(x+11,(Y(m.van)+Y(m.tot))/2+6,m.t,'c-hoekt','start');});
  (o.f||[]).forEach(k=>{const N=360,p=[];for(let i=0;i<=N;i++){const x=v.x0+(v.x1-v.x0)*i/N;if((k.van!=null&&x<k.van-1e-9)||(k.tot!=null&&x>k.tot+1e-9))continue;const y=k.f(pi?x*Math.PI:x);if(y>=v.y0-1e-6&&y<=v.y1+1e-6)p.push(f1(X(x))+','+f1(Y(y)));}s+=`<polyline class="${k.cls||'g-f'}" points="${p.join(' ')}"/>`;});
  (o.punten||[]).forEach(p=>{const x=X(p.x),y=Y(p.y),r=x<GW-130;s+=`<circle class="g-pt top" cx="${f1(x)}" cy="${f1(y)}" r="7"/>`;if(p.t)s+=tekst(x+(p.midden?0:r?11:-11),y+(p.onder?26:-12),p.t,'c-txt',p.midden?'middle':r?'start':'end');});
  if(o.handle){const h=o.handle,x=X(h.x),y=Y(h.y),w=`(${pi?piT(h.x):nl(h.x)}, ${nl(h.y)})`,r=x<GW-150;s+=tekst(x+(r?20:-20),y+(y<GT+50?30:-16),w,'c-txt',r?'start':'end')+greep('p',x,y,Math.round(h.x/fijn),'Punt',w);}
  if(o.titel)s+=tekst(GW/2+(ox>GL+30?55:20),GT-6,o.titel,'g-titel');
  return {svg:s,vb:`0 0 ${GW} ${GH}`,alt:o.alt||(o.titel?'Grafiek van '+o.titel:'Assenstelsel'),venster:{x0:n0,x1:n1,y0:v.y0,y1:v.y1},omzet:(sx,sy)=>[(v.x0+(sx-GL)/(GW-GL-GR)*(v.x1-v.x0))/fijn,v.y1-(sy-GT)/(GH-GT-GB)*(v.y1-v.y0)]};
}
const TWEEPI={x0:0,x1:2,y0:-1.5,y1:1.5,sx:.5,fijn:.5,sy:.5};

/* ---------- 1. Radialen ---------- */
function vRadialen(){
  const soort=kies(['naarrad','naarrad','naargr','naargr','boog']);
  if(soort==='boog'){
    const r=rnd(2,9),g=kies([30,45,60,90,120,135,150,270]),p=g/180,b=p*Math.PI*r;
    return {tag:'booglengte',ask:`Een cirkel heeft straal ${r} cm. Een boog hoort bij een hoek van ${piT(p)} radialen.`,big:'Hoe lang is de boog? Rond af op één decimaal.',cap:['Booglengte','Bij een hoek van 1 radiaal is de boog even lang als de straal.'],
      scene:fa=>cirkel({g,straal:r,boog:true,hoekT:piT(p),puntT:fa>=1?`boog ≈ ${nl(r1(b))} cm`:'boog = ?',alt:`Cirkel met een boog bij een hoek van ${piT(p)} radialen`}),
      steps:[{t:'Booglengte',type:'getal',hint:`De boog is hoek × straal. De hoek is ${piT(p)} ≈ ${nl(r2(p*Math.PI))}.`,velden:[{l:'boog',a:b,tol:.051,toon:nl(r1(b)),e:'cm'}],diag:[[g*r,'Je rekent met graden. Gebruik de hoek in radialen.',.05],[2*Math.PI*r,'Dat is de hele omtrek. Je hebt alleen dit stuk van de cirkel.',.06],[r1(p*r),'Je bent π vergeten.',.05]].filter(d=>Math.abs(d[0]-b)>.12),tip:'boog = hoek in radialen × straal',uit:`${piT(p)} × ${r} ≈ ${nl(r1(b))} cm`}],res:`boog bij ${piT(p)} en straal ${r}: ${nl(r1(b))} cm`};
  }
  const g=kies([15,30,36,45,60,72,75,90,105,120,135,150,210,225,240,270,300,315,330,390,-45,-60,-90]),p=g/180;
  if(soort==='naarrad')return {tag:'graden → radialen',ask:'Reken om naar radialen. Geef het antwoord exact, met π.',big:`${nl(g)}° = … rad`,cap:['Graden en radialen','Een halve cirkel is 180° en dat is π radialen.'],
    scene:fa=>cirkel({g,boog:true,hoekT:nl(g)+'°',puntT:fa>=1?piT(p)+' rad':'',alt:`Hoek van ${g} graden in de eenheidscirkel`}),
    steps:[{t:'Welk deel van 180° is dit?',tussen:true,type:'getal',hint:`Deel ${nl(g)} door 180. Je mag een breuk typen.`,velden:[{l:`${nl(g)} : 180`,a:p,tol:.006,toon:piT(p).replace('π','').replace(/^(−?)(?=\/|$)/,'$11')}],diag:[[180/g,'Andersom: deel de hoek door 180.',.006]].filter(d=>Math.abs(d[0]-p)>.02),tip:`${nl(g)} gedeeld door 180`,uit:`${nl(g)}° is ${piT(p).replace('π','').replace(/^(−?)(?=\/|$)/,'$11')} keer 180°`},
      {t:'In radialen',type:'getal',hint:'180° is π radialen. Vermenigvuldig de breuk dus met π.',velden:[piVeld('hoek',p)],knoppen:PIKNOP,diagFn:(w,inv)=>kommaFout(inv)||(gelijk(leesPi(inv[0]),2*p)?'Je deelt door 90. Een halve cirkel is 180° en dat is π.':gelijk(leesPi(inv[0]),p/2)?'Je rekent met 360° = π. Een hele cirkel is 2π.':''),tip:`${nl(g)} : 180 × π`,uit:`${nl(g)}° = ${nl(g)}/180 · π = ${piT(p)} rad`}],res:`${nl(g)}° = ${piT(p)} rad`};
  return {tag:'radialen → graden',ask:'Reken om naar graden.',big:`${piT(p)} rad = … °`,cap:['Graden en radialen','π radialen is een halve cirkel: 180°.'],
    scene:fa=>cirkel({g,boog:true,hoekT:piT(p),puntT:fa>=1?nl(g)+'°':'',alt:`Hoek van ${piT(p)} radialen in de eenheidscirkel`}),
    steps:[{t:'In graden',type:'getal',hint:'Vervang π door 180° en reken uit.',velden:[{l:'hoek',a:g,e:'°'}],diag:[[2*g,'Je hebt 360° ingevuld voor π. π radialen is 180°.'],[r2(p*Math.PI),'Dat is de hoek in radialen als decimaal getal.',.02]],tip:`${piT(p).replace('π','180')}`,uit:`${piT(p)} = ${piT(p).replace(/(\d+)?π/,(_,k)=>k?`${k} · 180`:'180')} = ${nl(g)}°`}],res:`${piT(p)} rad = ${nl(g)}°`};
}

/* ---------- 2. Een punt op de eenheidscirkel ---------- */
function vEenheidscirkel(){
  const g0=kies([30,45,60,120,135,150,210,225,240,300,315,330,90,180,270]),soort=kies([0,0,0,-1,1]),g=g0+360*soort,p=g/180,i=g0/15;let st=[0,0];if(i<3)st=[12,0];
  const as=g0%90===0,sg=x=>Math.abs(x)<1e-9?0:Math.sign(x),S=sg(sinG(g0)),K=sg(cosG(g0)),tek=(s,c)=>`cosinus ${c>0?'positief':'negatief'}, sinus ${s>0?'positief':'negatief'}`;
  const stap2=as?{t:'Lees de sinus en de cosinus af',type:'getal',hint:'De cosinus is de x-coördinaat van het punt. De sinus is de y-coördinaat.',velden:[{l:`cos(${piT(p)})`,a:K},{l:`sin(${piT(p)})`,a:S}],diagFn:w=>gelijk(w[0],S)&&gelijk(w[1],K)?'Je hebt ze omgewisseld. De cosinus is x, de sinus is y.':'',tip:'Kijk naar de coördinaten van het punt.',uit:`Het punt is (${nl(K)}, ${nl(S)}): cos = ${nl(K)} en sin = ${nl(S)}`}
    :{t:'Positief of negatief?',type:'keuze',hint:'De cosinus is de x-coördinaat van het punt. De sinus is de y-coördinaat.',opts:hussel([[1,1],[1,-1],[-1,1],[-1,-1]].map(([s,c])=>({t:tek(s,c),ok:s===S&&c===K,f:s===K&&c===S&&S!==K?'Je hebt ze omgewisseld. De cosinus is x, de sinus is y.':`Het punt ligt ${K>0?'rechts':'links'} van de y-as en ${S>0?'boven':'onder'} de x-as.`}))),uit:tek(S,K)};
  return {tag:'eenheidscirkel',ask:'Je begint rechts bij (1, 0). Positief is tegen de klok in, negatief is met de klok mee.',big:`Zet het punt bij een hoek van ${piT(p)} radialen.`,cap:['Eenheidscirkel','De straal is 1. Tussen twee streepjes zit steeds π/12 (15°).'],
    scene:fa=>fa>=1?cirkel({g,hoekT:piT(p),proj:true,sT:'sin',cT:'cos',alt:`Eenheidscirkel met het punt bij ${piT(p)}`}):cirkel({alt:'Eenheidscirkel'}),
    steps:[{t:'Sleep het punt',type:'teken',hint:`Een halve cirkel is π en een kwart is π/2.${soort>0?' Haal eerst 2π van de hoek af.':soort<0?' Deze hoek is negatief: draai met de klok mee.':''}`,tk:{start:st,doel:[i,0]},beeld:([k])=>cirkel({g:k*15,handle:'p',hoekT:k?'':'',alt:`Eenheidscirkel, het punt staat bij ${piT(k/12)}`}),
      fout:([k])=>k===24-i?'Je draait de verkeerde kant op. Positief is tegen de klok in.':mod(k-i,24)===12?'Je zit een halve cirkel verkeerd.':`Je punt staat nu bij ${piT(k/12)}. Tel vanaf rechts: elk streepje is π/12.`,uit:`${piT(p)} is ${nl(g)}°${soort?`, dezelfde plek als ${piT(g0/180)}`:''}`},stap2],res:`${piT(p)}: ${as?`punt (${nl(K)}, ${nl(S)})`:tek(S,K)}`};
}

/* ---------- 3. Exacte waarden ---------- */
function vExact(){
  const g=kies(SPECIAAL),fn=kies(['sin','sin','cos','cos','tan']),rh=ref(g),neg=k=>k<-1e-9,p=g/180,T={sin:sinT,cos:cosT,tan:tanT}[fn],goed=T(g),is=neg({sin:sinG(g),cos:cosG(g),tan:sinG(g)*cosG(g)}[fn]);
  const wissel=min(fn==='sin'?WRT[90-rh]:fn==='cos'?WRT[rh]:TANW[90-rh],is),om=t=>t.startsWith('−')?t.slice(1):'−'+t;
  const kand=[{t:goed,ok:true},{t:om(goed),f:`Let op het teken. Het punt ligt ${cosG(g)>0?'rechts':'links'} en ${sinG(g)>0?'boven':'onder'}.`},{t:wissel,f:fn==='tan'?'Je hebt de waarden van 30° en 60° verwisseld.':'Je hebt de waarde van sinus en cosinus verwisseld.'},{t:om(wissel),f:'Kijk naar de driehoek én naar het teken.'},{t:min('½',is),f:'½ hoort bij de korte rechthoekszijde in een driehoek van 30° en 60°.'},{t:min('1',is),f:'1 is de straal. Het punt ligt hier niet op een as.'}];
  const opts=kand.filter((o,i)=>kand.findIndex(q=>q.t===o.t)===i).slice(0,4);
  return {tag:'exacte waarde',ask:'Geef de exacte waarde. Gebruik geen rekenmachine.',big:`${fn}(${piT(p)}) = …`,cap:['Exacte waarden','Zoek de scherpe hoek met de x-as. Kijk daarna naar het teken.'],
    scene:fa=>cirkel({g,hoekT:piT(p),proj:true,sT:fa>=2?sinT(g):'',cT:fa>=2?cosT(g):'',alt:`Eenheidscirkel met een hoek van ${piT(p)}`}),
    steps:[{t:'Welke scherpe hoek maakt de straal met de x-as?',tussen:true,type:'keuze',hint:'Kijk naar het driehoekje tussen de straal en de x-as.',opts:[30,45,60].map(h=>({t:`${piT(h/180)} (${h}°)`,ok:h===rh,f:`${piT(p)} is ${g}°. Hoeveel graden is dat van 0°, 180° of 360° af?`})),uit:`${g}° ligt ${rh}° van ${g<90?'0°':g<270?'180°':'360°'} af`},
      {t:`${fn}(${piT(p)})`,type:'keuze',hint:fn==='tan'?'tan = sin : cos. Bij 30°, 45° en 60° is dat ⅓√3, 1 en √3. Kijk dan naar het teken.':`Bij 30° is de hoogte ½ en de breedte ½√3. Bij 45° zijn ze allebei ½√2. ${fn==='sin'?'De sinus is de hoogte (y).':'De cosinus is de breedte (x).'}`,opts:hussel(opts),uit:`${fn}(${piT(p)}) = ${goed}`}],res:`${fn}(${piT(p)}) = ${goed}`};
}

/* ---------- 4. Kenmerken uit de formule ---------- */
function vKenmerken(){
  const fn=kies(['sin','sin','cos']),a=rnd(-4,6),b=kies([2,3,4,5,1.5,.5,-2,-3]),pi=Math.random()<.25;
  if(pi){ // periode zonder π
    const P=kies([2,4,8,1,6]),c=2/P,B=Math.abs(b),ct=(c===1?'':c===.5?'½':c===.25?'¼':gelijk(c,1/3)?'⅓':nl(c))+'π',F=`f(x) = ${a===0?'':nl(a)+' + '}${B===1?'':nl(B)+' '}${fn}(${ct}x)`,y0=a-B-1,y1=a+B+1,f=x=>a+B*Math[fn](c*Math.PI*x);
    return {tag:'kenmerken',ask:'Lees de kenmerken af uit de formule.',big:F,cap:['Kenmerken van een sinusgrafiek','y = a + b sin(c(x − d))'],
      scene:fa=>fa>=2?golfGrafiek({v:{pi:false,x0:0,x1:2*P,y0:Math.floor(Math.min(0,y0)),y1:Math.ceil(Math.max(0,y1)),sx:P/4,fijn:P/4},f:[{f}],hlijn:[{y:a,cls:'c-coslijn'}],titel:F}):leegGolf(F),
      steps:[{t:'Evenwichtsstand en amplitude',tussen:true,type:'getal',hint:'De evenwichtsstand is het losse getal. De amplitude staat voor de sinus of cosinus.',velden:[{l:'evenwichtsstand',a},{l:'amplitude',a:B}],diagFn:w=>gelijk(w[0],B)&&gelijk(w[1],a)?'Je hebt ze omgewisseld.':'',tip:'y = a + b sin(…): a is de evenwichtsstand, b de amplitude.',uit:`evenwichtsstand ${nl(a)}, amplitude ${nl(B)}`},
        {t:'Periode',type:'getal',hint:`De periode is 2π gedeeld door c. Hier is c = ${ct}. Wat gebeurt er met π?`,velden:[{l:'periode',a:P}],diag:[[c,'Dat is c zonder π. De periode is 2π : c.'],[2*P,'Je telt één keer te veel: 2π : c.']].filter(d=>!gelijk(d[0],P)),tip:`2π : ${ct}`,uit:`periode = 2π : ${ct} = ${nl(P)}`}],res:`${F}: periode ${nl(P)}`};
  }
  const c=kies([1,2,2,3,4,.5]),P=2/c,ds=[1/6,1/4,1/3,1/2,-1/4,-1/6,-1/2].filter(d=>Math.abs(d)<P),d=b<0?0:kies(ds),B=Math.abs(b),uitg=d!==0&&c!==1&&c!==.5&&Math.random()<.4;
  const F=uitg?`f(x) = ${a===0?'':nl(a)+' + '}${B===1?'':nl(B)+' '}${fn}(${CT(c)}x ${d>0?'−':'+'} ${piT(Math.abs(c*d))})`:formule(a,b,c,d,fn),f=x=>a+b*Math[fn](c*(x-d*Math.PI));
  const v={x0:Math.min(0,Math.floor(d*2)/2),x1:Math.max(2,P),y0:Math.min(0,Math.floor(a-B-1)),y1:Math.max(0,Math.ceil(a+B+1)),sx:P>2?1:.5,fijn:P>2?.5:.25};
  const steps=[{t:'Evenwichtsstand en amplitude',type:'getal',hint:'De evenwichtsstand is het losse getal. De amplitude is de afstand tot een top en is altijd positief.',velden:[{l:'evenwichtsstand',a},{l:'amplitude',a:B}],diagFn:w=>b<0&&gelijk(w[1],b)?'Een amplitude is een afstand en is dus altijd positief.':gelijk(w[0],B)&&gelijk(w[1],a)?'Je hebt ze omgewisseld.':gelijk(w[1],a+B)?'Dat is het maximum. De amplitude is de afstand van de evenwichtsstand tot het maximum.':'',tip:'y = a + b sin(…): a is de evenwichtsstand, b hoort bij de amplitude.',uit:`evenwichtsstand ${nl(a)}, amplitude ${nl(B)}`},
    {t:'Periode',type:'getal',hint:`De periode is 2π gedeeld door het getal voor x. Dat getal is ${CT(c)||'1'}.`,velden:[piVeld('periode',P)],knoppen:PIKNOP,diagFn:(w,inv)=>kommaFout(inv)||(gelijk(leesPi(inv[0]),2*c)?'Je vermenigvuldigt met c. Een grotere c geeft juist een kortere periode: deel door c.':gelijk(leesPi(inv[0]),1/c)?'Een hele ronde is 2π, niet π.':''),tip:`2π : ${CT(c)||1}`,uit:`periode = 2π : ${CT(c)||1} = ${piT(P)}`}];
  if(b>0)steps.push({t:fn==='sin'?'Beginpunt: waar gaat de grafiek stijgend door de evenwichtsstand?':'Beginpunt: waar ligt een top?',type:'getal',hint:uitg?`Haal eerst ${CT(c)} buiten haakjes. Je krijgt ${CT(c)}(x ${d>0?'−':'+'} …).`:'Bij welke x is de uitdrukking tussen de haakjes 0?',velden:[piVeld('x',d,x=>gelijk(mod(x-d+P/2,P)-P/2,0))],knoppen:PIKNOP,
    diagFn:(w,inv)=>kommaFout(inv)||(gelijk(leesPi(inv[0]),-d)?'Let op het teken. Kijk wanneer het deel tussen haakjes 0 is.':uitg&&gelijk(leesPi(inv[0]),c*d)?`Haal eerst ${CT(c)} buiten haakjes, of los op: ${CT(c)}x ${d>0?'−':'+'} ${piT(Math.abs(c*d))} = 0.`:''),tip:'Stel het deel tussen haakjes gelijk aan 0.',uit:uitg?`${CT(c)}x ${d>0?'−':'+'} ${piT(Math.abs(c*d))} = ${CT(c)}(x ${d>0?'−':'+'} ${piT(Math.abs(d))}), dus x = ${piT(d)}`:`x = ${piT(d)}, het beginpunt is (${piT(d)}, ${nl(fn==='sin'?a:a+B)})`});
  return {tag:'kenmerken',ask:'Lees de kenmerken af uit de formule.',big:F,cap:['Kenmerken van een sinusgrafiek','y = a + b sin(c(x − d))'],
    scene:fa=>fa>=steps.length?golfGrafiek({v,f:[{f}],hlijn:[{y:a,cls:'c-coslijn'}],titel:F,punten:b>0?[{x:d,y:fn==='sin'?a:a+B}]:[]}):leegGolf(F),steps,res:`${F}: periode ${piT(P)}`};
}
const leegGolf=t=>{const s=golfGrafiek({v:{...TWEEPI,y0:-4,y1:4,sy:1},titel:t,alt:'Leeg assenstelsel bij '+t});s.svg+=tekst(300,430,'De grafiek verschijnt als je klaar bent.','g-leeg');return s;};

/* ---------- 5. De eerste top ---------- */
function vTop(){
  let a,b,c,d,fn,P,x;do{fn=kies(['sin','sin','cos']);a=rnd(-2,3);b=rnd(1,3);c=kies([1,1,2,3]);d=kies([0,0,1/6,1/4,1/3,1/2,-1/6,-1/4]);P=2/c;x=mod(fn==='sin'?d+P/4:d,P);if(x<1e-9)x+=P;}while(Math.abs(x*12-Math.round(x*12))>1e-9||x>1.95);
  const F=formule(a,b,c,d,fn),f=t=>a+b*Math[fn](c*(t-d*Math.PI)),v={x0:0,x1:2,y0:-6,y1:7,sx:.5,fijn:1/12,sy:1},doel=[Math.round(x*12),a+b],begin=mod(d,P);
  return {tag:'top tekenen',ask:'Sleep het punt naar de eerste top (het eerste maximum) rechts van de y-as.',big:F,cap:['De eerste top',fn==='sin'?'Een sinus begint op de evenwichtsstand. Na een kwart periode is er een top.':'Een cosinus begint in een top.'],
    scene:fa=>golfGrafiek({v,titel:F,f:fa>=2?[{f}]:[],punten:fa>=2?[{x,y:a+b,t:`(${piT(x)}, ${nl(a+b)})`}]:[],hlijn:fa>=1?[{y:a,cls:'c-coslijn'}]:[]}),
    steps:[{t:'Hoe hoog ligt een top?',tussen:true,type:'getal',hint:'Begin bij de evenwichtsstand en tel de amplitude erbij op.',velden:[{l:'hoogte',a:a+b}],diag:[[b,'Dat is de amplitude. Tel de evenwichtsstand erbij op.'],[a,'Dat is de evenwichtsstand.'],[a-b,'Dat is het dal.']],tip:`${nl(a)} + ${b}`,uit:`${nl(a)} + ${b} = ${nl(a+b)}`},
      {t:'Zet de top op zijn plek',type:'teken',hint:fn==='sin'?`De periode is ${piT(P)}, dus een kwart is ${piT(P/4)}. Begin bij x = ${piT(d)}.`:`De periode is ${piT(P)}. De toppen liggen bij x = ${piT(d)} en steeds een periode verder.`,tk:{start:doel[0]===1&&doel[1]===0?[2,0]:[1,0],doel},beeld:([i,y])=>golfGrafiek({v,titel:F,hlijn:[{y:a,cls:'c-coslijn'}],handle:{x:i/12,y}}),
        fout:([i,y])=>y!==a+b?(y===b?'Die hoogte is de amplitude. Tel vanaf de evenwichtsstand.':`De hoogte klopt niet: evenwichtsstand ${nl(a)} plus amplitude ${b}.`):gelijk(i/12,begin)&&fn==='sin'?'Daar begint de sinus op de evenwichtsstand. De top komt een kwart periode later.':gelijk(mod(i/12-x,P),0)?'Dat is wel een top, maar niet de eerste.':gelijk(mod(i/12-x-P/2,P),0)?'Daar ligt een dal.':`De hoogte klopt. Kijk nog eens naar de periode (${piT(P)}) en het beginpunt.`,uit:`eerste top bij (${piT(x)}, ${nl(a+b)})`}],res:`${F}: top (${piT(x)}, ${nl(a+b)})`};
}

/* ---------- 6. Formule opstellen ---------- */
function vFormule(){
  if(Math.random()<.35){
    const C0=kies([{n:'De waterhoogte h (in dm) bij een pier hangt af van de tijd t (in uren).',y:'h',P:12,a:[12,15,18],b:[5,8,10]},{n:'De temperatuur T (in °C) in een kas hangt af van de tijd t (in uren).',y:'T',P:24,a:[18,20,22],b:[4,5,6]},{n:'De hoogte h (in m) van een gondel hangt af van de tijd t (in minuten).',y:'h',P:8,a:[12,16,21],b:[10,11,15]}]),P=C0.P,a=kies(C0.a),b=kies(C0.b.filter(x=>x<a)),d=kies([1,2,3].map(k=>k*P/8).concat(0).filter(x=>Number.isInteger(x))),f=t=>a+b*Math.sin(2*Math.PI/P*(t-d)),c=2*Math.PI/P,st=5,v={pi:false,x0:0,x1:2*P,y0:0,y1:Math.ceil((a+b+2)/st)*st,sx:P/4,fijn:P/8,sy:st,xnaam:'t',ynaam:C0.y},t1=d+P/4,t2=d+3*P/4,cT=piT(2/P),
      cVeld={l:'c',a:c,tekst:true,toon:cT,check:t=>{const x=leesPi(t);if(x!=null)return gelijk(x,2/P);const w=getal(t);return w!=null&&Math.abs(w-c)<.006;}};
    return opstel({ask:`${C0.n} Schrijf de formule als ${C0.y} = a + b sin(c(t − d)) met b > 0.`,big:'Stel de formule op bij de grafiek.',v,f,a,b,P,d,t1,t2,x:nl,pVeld:{l:'periode',a:P},cVeld,dVeld:{l:'d',a:d,tekst:true,toon:nl(d),check:t=>{const w=getal(t);return w!=null&&gelijk(mod(w-d+P/2,P)-P/2,0);}},lees:getal,knoppenD:null,cUit:`c = 2π : ${P} = ${cT} ≈ ${nl(r2(c))}`,res:`${C0.y} = ${a} + ${b} sin(${cT}${d?`(t − ${nl(d)})`:' · t'})`,cHint:'Je mag π gebruiken of afronden op twee decimalen.'});
  }
  const c=kies([1,2,3,.5]),P=2/c,B=rnd(1,4),a=rnd(-2,4),d=kies(c===3?[0,1/6,1/3]:c===.5?[0,1/2,1]:c===2?[0,1/4,1/6,1/3,1/12]:[0,1/4,1/3,1/6,1/2]),f=x=>a+B*Math.sin(c*(x-d*Math.PI)),v={x0:0,x1:c===.5?6:c===1?3:2,y0:Math.min(-1,a-B-1),y1:a+B+2,sx:c===.5?1:.5,fijn:c===.5?.5:1/12,sy:1},t1=d+P/4,t2=d+3*P/4;
  return opstel({ask:'Schrijf de formule als y = a + b sin(c(x − d)) met b > 0.',big:'Stel de formule op bij de grafiek.',v,f,a,b:B,P,d,t1,t2,x:piT,pVeld:piVeld('periode',P),cVeld:{l:'c',a:c},dVeld:piVeld('d',d,x=>gelijk(mod(x-d+P/2,P)-P/2,0)),lees:leesPi,knoppenD:PIKNOP,cUit:`c = 2π : ${piT(P)} = ${nl(c)}`,res:formule(a,B,c,d,'sin','y'),cHint:''});
}
function opstel(o){
  const pi=o.lees===leesPi,top=[o.t1,o.a+o.b],dal=[o.t2,o.a-o.b],lab=p=>`(${o.x(p[0])}, ${nl(p[1])})`;
  return {tag:'formule opstellen',ask:o.ask,big:o.big,cap:['Formule bij een grafiek','Van een top tot het volgende dal is een halve periode.'],
    scene:fa=>golfGrafiek({v:o.v,f:[{f:o.f}],alt:'Sinusgrafiek met een top en een dal',punten:[{x:top[0],y:top[1],t:lab(top),midden:top[0]>(o.v.x1-o.v.x0)*.12},{x:dal[0],y:dal[1],t:lab(dal),onder:true,midden:true},...(fa>=4?[{x:o.d,y:o.a}]:[])],hlijn:fa>=1?[{y:o.a,cls:'c-coslijn'}]:[],titel:fa>=4?o.res:''}),
    steps:[{t:'Evenwichtsstand a en amplitude b',type:'getal',hint:`De hoogste waarde is ${nl(top[1])} en de laagste is ${nl(dal[1])}. Neem het midden en de helft van het verschil.`,velden:[{l:'a',a:o.a},{l:'b',a:o.b}],diagFn:w=>gelijk(w[1],2*o.b)?'Dat is het hele verschil tussen top en dal. De amplitude is de helft.':gelijk(w[1],top[1])&&!gelijk(top[1],o.b)?'Dat is het maximum. De amplitude is de afstand vanaf de evenwichtsstand.':'',tip:'a is het midden, b is de helft van het verschil.',uit:`a = (${nl(top[1])} + ${dal[1]<0?`(${nl(dal[1])})`:nl(dal[1])}) : 2 = ${nl(o.a)} en b = ${nl(top[1])} − ${o.a<0?`(${nl(o.a)})`:nl(o.a)} = ${nl(o.b)}`},
      {t:'Periode',tussen:true,type:'getal',hint:`Van de top bij ${o.x(top[0])} tot het dal bij ${o.x(dal[0])} is een halve periode.`,velden:[o.pVeld],knoppen:pi?PIKNOP:null,diagFn:(w,inv)=>(pi?kommaFout(inv):'')||(gelijk(o.lees(inv[0]),o.P/2)?'Dat is een halve periode: van top naar dal. Neem het dubbele.':''),tip:'2 × (dal − top)',uit:`periode = 2 × (${o.x(dal[0])} − ${o.x(top[0])}) = ${o.x(o.P)}`},
      {t:'Bereken c',type:'getal',hint:`c = 2π : periode. ${o.cHint}`.trim(),velden:[o.cVeld],knoppen:pi?null:PIKNOP,diagFn:(w,inv)=>gelijk(o.lees(inv[0])??1e9,o.P)?'Dat is de periode. Bereken nog 2π : periode.':w[0]!=null&&gelijk(w[0],pi?o.P/2:o.P/(2*Math.PI))?'Andersom: c = 2π gedeeld door de periode.':'',tip:'2π : periode',uit:o.cUit},
      {t:'Bepaal d',type:'getal',hint:`d is de x van een punt waar de grafiek stijgend door de evenwichtsstand gaat. Dat is een kwart periode (${o.x(o.P/4)}) vóór de top.`,velden:[o.dVeld],knoppen:o.knoppenD,diagFn:(w,inv)=>{const x=o.lees(inv[0]);return (pi?kommaFout(inv):'')||(x!=null&&gelijk(mod(x-o.d-o.P/2,o.P),0)?'Daar gaat de grafiek dalend door de evenwichtsstand.':x!=null&&gelijk(mod(x-o.t1,o.P),0)?'Dat is de x van de top. Een sinus begint een kwart periode eerder.':'');},tip:'x van de top − kwart periode',uit:`d = ${o.x(top[0])} − ${o.x(o.P/4)} = ${o.x(o.d)}`}],res:o.res};
}

/* ---------- 7. Vergelijkingen op [0, 2π] ---------- */
// w = [exacte waarde, vergelijking 2F(x) … , hoek in het eerste kwadrant bij de sinus]
const WAARDEN=[{w:'½',r:'1',g:30},{w:'½√2',r:'√2',g:45},{w:'½√3',r:'√3',g:60}];
function oplossingen(fn,s,W){const h=fn==='sin'?W.g:90-W.g;return fn==='sin'?(s>0?[h,180-h]:[180+h,360-h]):(s>0?[h,360-h]:[180-h,180+h]);}
const lijnO=(fn,s,W)=>{const w=s*sinG(W.g),t=min(W.w,s<0);return fn==='sin'?{y:w,yT:`y = ${t}`}:{x:w,xT:`x = ${t}`};};
function vVergelijking(){
  const fn=kies(['sin','cos']),s=kies([1,-1]),W=kies(WAARDEN),opl=oplossingen(fn,s,W),t=min(W.w,s<0),vorm=kies([0,1,2]);
  const m=rnd(1,5),V=vorm===0?`2 ${fn} x = ${s<0?'−':''}${W.r}`:vorm===1?`2 ${fn} x ${s>0?'−':'+'} ${W.r} = 0`:W.r==='1'?`${m} + 2 ${fn} x = ${nl(m+s)}`:`4 ${fn} x = ${s<0?'−':''}2${W.r}`;
  const [p,q]=opl.map(g=>g/180),ander=oplossingen(fn==='sin'?'cos':'sin',s,W).map(g=>g/180),tekenfout=oplossingen(fn,-s,W).map(g=>g/180);
  return {tag:'vergelijking',ask:'Los exact op. Neem 0 ≤ x ≤ 2π.',big:V,cap:['Vergelijking oplossen',fn==='sin'?'De sinus is de hoogte op de eenheidscirkel. Welke twee punten liggen even hoog?':'De cosinus is de x-coördinaat. Welke twee punten liggen recht onder elkaar?'],
    scene:fa=>cirkel({...(fa>=1?lijnO(fn,s,W):{}),punten:fa>=2?opl.map(g=>({g,t:piT(g/180)})):[],alt:fa>=2?`Eenheidscirkel met de oplossingen ${piT(p)} en ${piT(q)}`:'Eenheidscirkel'}),
    steps:[{t:`Maak ${fn} x vrij`,tussen:true,type:'keuze',hint:'Zorg dat links alleen de sinus of cosinus staat.',opts:hussel([{t:`${fn} x = ${t}`,ok:true},{t:`${fn} x = ${min(W.w,s>0)}`,f:'Het teken klopt niet. Breng de term goed naar de andere kant.'},{t:`${fn} x = ${s<0?'−':''}${W.r==='1'?'2':'2'+W.r}`,f:'Je moet delen, niet vermenigvuldigen. Een sinus of cosinus is ook nooit groter dan 1.'}]),uit:`${fn} x = ${t}`},
      {t:'Geef de twee oplossingen',type:'getal',hint:`Zoek eerst de scherpe hoek: ${fn} ${piT((fn==='sin'?W.g:90-W.g)/180)} = ${W.w}. ${fn==='sin'?`De hoogte is ${s>0?'positief: beide punten liggen boven':'negatief: beide punten liggen onder'} de x-as.`:`De x is ${s>0?'positief: beide punten liggen rechts':'negatief: beide punten liggen links'} van de y-as.`}`,velden:[piVeld('kleinste x',p),piVeld('grootste x',q)],knoppen:PIKNOP,
        diagFn:(w,inv)=>{const k=kommaFout(inv);if(k)return k;const [a,b]=inv.map(leesPi),zelfde=(A)=>gelijk(a,A[0])&&gelijk(b,A[1]);return zelfde([q,p])?'De waarden kloppen. Zet de kleinste vooraan.':zelfde(ander)?`Dat zijn de oplossingen bij ${fn==='sin'?'cos':'sin'} x = ${t}.`:zelfde(tekenfout)?'Dat hoort bij het andere teken. Kijk aan welke kant van de as de punten liggen.':gelijk(a,p)&&fn==='sin'?'De eerste klopt. Bij een sinus is de andere π − x: even hoog aan de andere kant.':gelijk(a,p)?'De eerste klopt. Bij een cosinus is de andere 2π − x: recht eronder.':'';},tip:'Kijk op de eenheidscirkel waar de lijn de cirkel snijdt.',uit:`x = ${piT(p)} of x = ${piT(q)}`}],res:`${V}: x = ${piT(p)} of ${piT(q)}`};
}

/* ---------- 8. Vergelijkingen met een periode (vwo) ---------- */
function vPeriodeVgl(){
  let fn,s,W,c,e;do{fn=kies(['sin','cos']);s=kies([1,-1]);W=kies(WAARDEN);c=kies([2,2,3,.5]);e=kies([0,0,1/3,1/6,-1/6]);}while((c===.5&&(fn==='cos'||s<0||e!==0))||(c===3&&e!==0));
  const h=fn==='sin'?W.g:90-W.g,al=(fn==='sin'?(s>0?[h,180-h]:[-h,180+h]):(s>0?[h,-h]:[180-h,-(180-h)])).map(g=>g/180),P=2/c,B=al.map(x=>(x+e)/c),t=min(W.w,s<0),arg=`${CT(c)}x${e?` ${e>0?'−':'+'} ${piT(Math.abs(e))}`:''}`,V=`${fn}(${arg}) = ${t}`;
  const alg=(A,Q)=>`x = ${piT(A[0])} + k · ${piT(Q)} of x = ${piT(A[1])} + k · ${piT(Q)}`,alle=[...new Set(B.flatMap(b=>Array.from({length:21},(_,k)=>b+(k-10)*P)).filter(x=>x>-1e-9&&x<2+1e-9).map(x=>Math.round(x*360)))].sort((a,b)=>a-b).map(x=>x/360),n=alle.length;
  const F=x=>Math[fn](c*x-e*Math.PI),y=s*sinG(W.g);
  const kand=[{t:alg(B,P),ok:true},{t:alg(B,2),f:`Deel ook k · 2π door ${CT(c)}. De periode is ${piT(P)}.`},{t:alg(al.map(x=>x+e),P),f:`Deel ook de hoek zelf door ${CT(c)}.`},{t:alg([B[0],fn==='sin'?B[0]+P/2:B[1]+P/2],P),f:fn==='sin'?'De tweede oplossing komt van π − hoek, niet van π + hoek.':'De tweede oplossing van een cosinus komt van −hoek.'}];
  return {tag:'periode',ask:'Los exact op. Neem 0 ≤ x ≤ 2π.',big:V,cap:['Meer oplossingen',`De periode is 2π : ${CT(c)} = ${piT(P)}. Elke periode komen er twee oplossingen bij.`],
    scene:fa=>golfGrafiek({v:{...TWEEPI,x1:2,fijn:1/6},f:[{f:F}],titel:`y = ${fn}(${arg}) en y = ${t}`,hlijn:[{y,cls:'c-sinlijn'}],punten:fa>=3?alle.map(x=>({x,y})):[],alt:`Grafiek van y = ${fn}(${arg}) en de lijn y = ${t}`}),
    steps:[{t:'De oplossingen met k (k is een geheel getal)',type:'keuze',hint:`Los eerst ${arg} = … + k · 2π op. ${fn==='sin'?'Bij een sinus: hoek of π − hoek.':'Bij een cosinus: hoek of −hoek.'} ${e?`Breng ${piT(Math.abs(e))} naar rechts. `:''}Deel daarna alles door ${CT(c)}.`,opts:hussel(kand.filter((o,i)=>kand.findIndex(q=>q.t===o.t)===i)),uit:alg(B,P)},
      {t:'Hoeveel oplossingen liggen er tussen 0 en 2π?',tussen:true,type:'getal',hint:'Vul k = 0, 1, 2, … in (en ook −1). Tel hoe vaak de lijn de grafiek snijdt.',velden:[{l:'aantal',a:n}],diag:[[2,'Er passen meer perioden tussen 0 en 2π.']].filter(d=>d[0]!==n),tip:'Tel de snijpunten.',uit:`${n} oplossingen: ${alle.map(piT).join(', ')}`},
      {t:'De kleinste en de grootste oplossing',type:'getal',hint:'Tel er steeds een periode bij op of haal er een periode af, tot je net tussen 0 en 2π blijft.',velden:[piVeld('kleinste x',alle[0]),piVeld('grootste x',alle.at(-1))],knoppen:PIKNOP,diagFn:(w,inv)=>kommaFout(inv)||(inv.map(leesPi).some(x=>x<0||x>2)?'Een van je antwoorden ligt niet tussen 0 en 2π.':inv.map(leesPi).every(x=>alle.some(z=>gelijk(x,z)))?'Dit zijn wel oplossingen, maar niet de kleinste en de grootste.':''),tip:'Begin bij de oplossing met k = 0.',uit:`kleinste ${piT(alle[0])}, grootste ${piT(alle.at(-1))}`}],res:`${V}: ${n} oplossingen`};
}

/* ---------- 9. Som- en verdubbelingsformules (vwo) ---------- */
function vSom(){
  const soort=kies(['som','som','dubbel','dubbel','vorm']);
  if(soort==='som'){
    const fn=kies(['sin','cos']),pl=kies([1,-1]),g=kies([30,45,60]),b=piT(g/180),S=WRT[g],K=WRT[90-g],o=pl>0?'+':'−',om=pl>0?'−':'+';
    const goed=fn==='sin'?`${K} sin x ${o} ${S} cos x`:`${K} cos x ${om} ${S} sin x`,fout1=fn==='sin'?`${K} sin x ${om} ${S} cos x`:`${K} cos x ${o} ${S} sin x`,fout2=fn==='sin'?`${S} sin x ${o} ${K} cos x`:`${S} cos x ${om} ${K} sin x`,fout3=`${fn} x ${o} ${fn==='sin'?S:K}`,big=`${fn}(x ${o} ${b})`;
    const form=fn==='sin'?`sin x · cos ${b} ${o} cos x · sin ${b}`:`cos x · cos ${b} ${om} sin x · sin ${b}`,k2=[{t:goed,ok:true},{t:fout1,f:fn==='sin'?'Bij de sinus blijft het teken hetzelfde.':'Bij de cosinus draait het teken om.'},{t:fout2,f:`Je hebt sin ${b} en cos ${b} verwisseld.`},{t:fout3,f:'De sinus van een som is niet de som van de sinussen.'}];
    return {tag:'somformule',ask:'Schrijf zonder haakjes.',big:`${big} = …`,cap:['Somformules','sin(a ± b) = sin a cos b ± cos a sin b en cos(a ± b) = cos a cos b ∓ sin a sin b'],
      scene:fa=>golfGrafiek({v:{...TWEEPI,fijn:.25},f:[{f:Math[fn],cls:'g-spook'},{f:x=>Math[fn](x+pl*g*RAD)}],titel:`y = ${big}`,alt:`Grafiek van ${fn} x (gestippeld) en ${big}`}),
      steps:[{t:'Welke formule past?',tussen:true,type:'keuze',hint:fn==='sin'?'Bij de sinus krijg je twee gemengde producten: sin · cos en cos · sin.':'Bij de cosinus krijg je cos · cos en sin · sin, met een ander teken.',opts:hussel([{t:form,ok:true},{t:fn==='sin'?`sin x · cos ${b} ${om} cos x · sin ${b}`:`cos x · cos ${b} ${o} sin x · sin ${b}`,f:fn==='sin'?'Bij de sinus blijft het teken hetzelfde.':'Bij de cosinus draait het teken om.'},{t:`${fn} x ${o} ${fn} ${b}`,f:'Je mag een sinus of cosinus niet over de som verdelen.'}]),uit:`${big} = ${form}`},
        {t:'Vul de exacte waarden in',type:'keuze',hint:`sin ${b} = ${S} en cos ${b} = ${K}.`,opts:hussel(k2.filter((q,i)=>k2.findIndex(z=>z.t===q.t)===i)),uit:`${big} = ${goed}`}],res:`${big} = ${goed}`};
  }
  if(soort==='dubbel'){
    const [p,q,r]=kies([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]]),stomp=Math.random()<.4,k=stomp?-q:q,sg=t=>(stomp?'−':'')+t,s2=2*p*k,c2=q*q-p*p,R2=r*r,br=(a,b)=>`${nl(a)}/${b}`;
    return {tag:'verdubbelen',ask:`α is een ${stomp?'stompe':'scherpe'} hoek met sin α = ${p}/${r}.`,big:'Bereken sin 2α en cos 2α. Je mag breuken typen.',cap:['Verdubbelingsformules','sin 2α = 2 sin α cos α en cos 2α = cos²α − sin²α'],
      scene:fa=>{const g=Math.atan2(p,k)/RAD;return cirkel({g,hoekT:'α',proj:true,sT:`${p}/${r}`,cT:fa>=1?sg(`${q}/${r}`):'?',alt:'Eenheidscirkel met hoek α'});},
      steps:[{t:'Bereken cos α',tussen:true,type:'getal',hint:`Gebruik sin²α + cos²α = 1.${stomp?' De hoek is stomp, dus het punt ligt links.':''}`,velden:[{l:'cos α',a:k/r,tol:.003,toon:br(k,r)}],diag:[[-k/r,stomp?'Een stompe hoek heeft een negatieve cosinus.':'Een scherpe hoek heeft een positieve cosinus.',.003],[1-p/r,'Trek de kwadraten van elkaar af, niet de getallen zelf.',.003]],tip:`cos²α = 1 − (${p}/${r})²`,uit:`cos²α = 1 − ${p*p}/${R2} = ${q*q}/${R2}, dus cos α = ${br(k,r)}`},
        {t:'Bereken sin 2α en cos 2α',type:'getal',hint:`sin 2α = 2 · sin α · cos α. cos 2α = cos²α − sin²α. Hier is cos α = ${br(k,r)}.`,velden:[{l:'sin 2α',a:s2/R2,tol:.003,toon:br(s2,R2)},{l:'cos 2α',a:c2/R2,tol:.003,toon:br(c2,R2)}],diagFn:w=>Math.abs(w[0]-2*p/r)<.003?'Je verdubbelt de sinus zelf. Gebruik sin 2α = 2 sin α cos α.':Math.abs(w[0]+s2/R2)<.003?'Let op het teken van cos α.':Math.abs(w[0]-s2/R2)<.003&&Math.abs(w[1]+c2/R2)<.003?'Andersom: cos²α min sin²α.':Math.abs(w[0]-s2/R2/2)<.003?'Je bent de factor 2 vergeten.':'',tip:'Vul sin α en cos α in de formules in.',uit:`sin 2α = 2 · ${p}/${r} · ${k<0?`(${br(k,r)})`:br(k,r)} = ${br(s2,R2)} en cos 2α = ${q*q}/${R2} − ${p*p}/${R2} = ${br(c2,R2)}`}],res:`sin 2α = ${br(s2,R2)}, cos 2α = ${br(c2,R2)}`};
  }
  const X=kies([
    {v:'2 sin x cos x',g:'sin 2x',f:[['2 sin 2x','De 2 zit al in de formule: 2 sin x cos x is precies sin 2x.'],['sin²x','sin²x is sin x · sin x. Hier staat een sinus keer een cosinus.'],['cos 2x','cos 2x heeft alleen kwadraten.']],fn:x=>2*Math.sin(x)*Math.cos(x)},
    {v:'1 − 2 sin²x',g:'cos 2x',f:[['−cos 2x','Vul x = 0 in: er komt 1 uit, en cos 0 = 1.'],['sin 2x','sin 2x = 2 sin x cos x, zonder kwadraten.'],['cos²x','1 − sin²x is cos²x. Hier staat 2 sin²x.']],fn:x=>1-2*Math.sin(x)**2},
    {v:'2 cos²x − 1',g:'cos 2x',f:[['−cos 2x','Vul x = 0 in: er komt 1 uit, en cos 0 = 1.'],['sin 2x','sin 2x = 2 sin x cos x, zonder kwadraten.'],['cos²x − sin 2x','Schrijf 1 als sin²x + cos²x.']],fn:x=>2*Math.cos(x)**2-1},
    {v:'(sin x + cos x)²',g:'1 + sin 2x',f:[['1','Vergeet het dubbele product niet: 2 sin x cos x.'],['1 + cos 2x','Het dubbele product is 2 sin x cos x en dat is sin 2x.'],['1 + 2 sin 2x','2 sin x cos x is één keer sin 2x.']],fn:x=>(Math.sin(x)+Math.cos(x))**2},
    {v:'4 sin x cos x',g:'2 sin 2x',f:[['sin 4x','sin 4x is een snellere golf. Hier verandert alleen de amplitude.'],['4 sin 2x','sin x cos x is de helft van sin 2x.'],['sin 2x','Dat hoort bij 2 sin x cos x.']],fn:x=>4*Math.sin(x)*Math.cos(x)},
    {v:'sin⁴x − cos⁴x',g:'−cos 2x',f:[['cos 2x','Let op de volgorde: sin²x − cos²x is −cos 2x.'],['−1','Dat zou kloppen als er een plus tussen de haakjes stond.'],['sin 2x','Ontbind als (sin²x + cos²x)(sin²x − cos²x).']],fn:x=>Math.sin(x)**4-Math.cos(x)**4}]);
  return {tag:'herleiden',ask:'Schrijf korter met een dubbele hoek.',big:`${X.v} = …`,cap:['Verdubbelingsformules','cos 2x = cos²x − sin²x = 1 − 2 sin²x = 2 cos²x − 1'],
    scene:fa=>fa>=1?golfGrafiek({v:{...TWEEPI,y0:-2.5,y1:2.5,fijn:.25},f:[{f:X.fn}],titel:`y = ${X.g}`}):leegGolf(`y = ${X.v}`),
    steps:[{t:'Kies de kortere vorm',type:'keuze',hint:'sin 2x = 2 sin x cos x. cos 2x = cos²x − sin²x. En sin²x + cos²x = 1.',opts:hussel([{t:X.g,ok:true},...X.f.map(([t,f])=>({t,f}))]),uit:`${X.v} = ${X.g}`}],res:`${X.v} = ${X.g}`};
}

/* ---------- 10. Trillingen optellen (vwo) ---------- */
function vOptellen(){
  const [p,q0]=kies([[3,4],[4,3],[1,1],[2,3],[5,2],[1,2],[2,5],[6,8],[5,12]]),q=q0*kies([1,1,-1]),A=Math.hypot(p,q),ph=Math.atan2(q,p),w=kies([1,1,2]),wt=w===1?'t':'2t',U=`u = ${p===1?'':p+' '}sin ${wt} ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)+' '}cos ${wt}`,y=Math.ceil(A+1),mooi=Number.isInteger(A);
  const f=t=>p*Math.sin(w*t)+q*Math.cos(w*t),slot=`u ≈ ${nl(r2(A))} sin(${wt} ${ph<0?'−':'+'} ${nl(r2(Math.abs(ph)))})`;
  return {tag:'trillingen optellen',ask:`Schrijf als één trilling u = A sin(${wt} + φ) met A > 0 en −½π < φ < ½π.`,big:U,cap:['Trillingen optellen','Twee trillingen met dezelfde periode geven samen weer een sinus met die periode.'],
    scene:fa=>golfGrafiek({v:{...TWEEPI,y0:-y,y1:y,sy:OefenGrafiek.stapVoor(2*y),xnaam:'t',ynaam:'u',fijn:.5},f:[{f:t=>p*Math.sin(w*t),cls:'c-g1'},{f:t=>q*Math.cos(w*t),cls:'c-g2'},...(fa>=2?[{f}]:[])],hlijn:fa>=1?[{y:A,t:fa>=2?slot:''}]:[],alt:'Twee trillingen'+(fa>=2?' en hun som':'')}),
    steps:[{t:'De amplitude A',type:'getal',hint:`A sin(${wt} + φ) = A cos φ sin ${wt} + A sin φ cos ${wt}. Dus A cos φ = ${p} en A sin φ = ${nl(q)}. Gebruik Pythagoras.${mooi?'':' Rond af op twee decimalen.'}`,velden:[{l:'A',a:A,tol:mooi?.005:.0051,toon:nl(r2(A))}],diag:[[p+Math.abs(q),'De toppen vallen niet op hetzelfde moment. Je mag de amplitudes dus niet gewoon optellen.'],[p*p+q*q,'Neem nog de wortel.'],[Math.sqrt(Math.abs(p*p-q*q)),'Tel de kwadraten op.',.006]].filter(d=>Math.abs(d[0]-A)>.02),tip:'A = √(p² + q²)',uit:`A = √(${p}² + ${Math.abs(q)}²) ${mooi?'=':'≈'} ${nl(r2(A))}`},
      {t:'De fasehoek φ in radialen (twee decimalen)',type:'getal',hint:`tan φ = (A sin φ) : (A cos φ) = ${nl(q)} : ${p}. Zet je rekenmachine op radialen.`,velden:[{l:'φ',a:ph,tol:.0061,toon:nl(r2(ph))}],diag:[[ph/RAD,'Dat is in graden. Zet je rekenmachine op radialen.',.1],[Math.atan2(p,q0),'Je hebt de breuk omgedraaid. Het is q : p.',.006],[-ph,'Kijk naar het teken voor de cosinus.',.006]].filter(d=>Math.abs(d[0]-ph)>.02),tip:`tan⁻¹(${nl(q)} : ${p})`,uit:`φ = tan⁻¹(${nl(q)} : ${p}) ≈ ${nl(r2(ph))}, dus ${slot}`}],res:`${U}: ${slot}`};
}

/* ---------- Leerpad ---------- */
const BASIS=[vRadialen,vEenheidscirkel,vExact,vKenmerken,vTop,vFormule,vVergelijking];
const LEVELS=[
  {id:1,title:'Radialen',ex:'180° = π rad · 60° = π/3',desc:'Reken graden en radialen om en bereken een booglengte.',maak:vRadialen},
  {id:2,title:'De eenheidscirkel',ex:'cosinus = x · sinus = y',desc:'Zet een punt bij de goede hoek en lees sinus en cosinus af.',maak:vEenheidscirkel},
  {id:3,title:'Exacte waarden',ex:'sin(5π/6) = ½',desc:'Bepaal sinus, cosinus en tangens zonder rekenmachine.',maak:vExact},
  {id:4,title:'Kenmerken uit de formule',ex:'y = a + b sin(c(x − d))',desc:'Lees evenwichtsstand, amplitude, periode en beginpunt af.',maak:vKenmerken},
  {id:5,title:'De top tekenen',ex:'begin + kwart periode',desc:'Zet de eerste top van een sinus- of cosinusgrafiek op zijn plek.',maak:vTop},
  {id:6,title:'Formule opstellen',ex:'grafiek → a, b, c en d',desc:'Maak een formule bij een grafiek, ook in een context.',maak:vFormule},
  {id:7,title:'Vergelijkingen',ex:'2 sin x = 1 → x = π/6 of 5π/6',desc:'Los een vergelijking exact op tussen 0 en 2π.',maak:vVergelijking},
  {id:8,niv:['vwo'],title:'Vergelijkingen met een periode',ex:'sin(2x) = ½ → … + k · π',desc:'Geef alle oplossingen met k en tel er het goede aantal.',maak:vPeriodeVgl},
  {id:9,niv:['vwo'],title:'Som- en verdubbelingsformules',ex:'sin 2x = 2 sin x cos x',desc:'Werk sin(a + b) uit en reken met een dubbele hoek.',maak:vSom},
  {id:10,niv:['vwo'],title:'Trillingen optellen',ex:'3 sin t + 4 cos t = 5 sin(t + 0,93)',desc:'Schrijf twee trillingen als één sinus.',maak:vOptellen},
  {id:11,niv:['havo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies(BASIS)()},
  {id:12,niv:['vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([...BASIS,vPeriodeVgl,vSom,vOptellen])()}];

/* ---------- Eenheidscirkel naast de grafiek ---------- */
function duo({g,fn='sin',handle=false,spoor=true,T=''}){
  const cx=128,cy=232,r=104,gx0=270,gx1=622,X=h=>gx0+h/360*(gx1-gx0),f=fn==='sin'?sinG:cosG,[px,py]=opC(g,r,cx,cy),vy=cy-r*f(g),kl=fn==='sin'?'c-sin':'c-cos';let s='';
  s+=`<line class="g-as" x1="8" y1="${cy}" x2="250" y2="${cy}"/><line class="g-as" x1="${cx}" y1="352" x2="${cx}" y2="112"/><circle class="c-rond" cx="${cx}" cy="${cy}" r="${r}"/>`;
  for(let h=0;h<=360;h+=90)s+=`<line class="g-grid c-groot" x1="${f1(X(h))}" y1="${cy-r-6}" x2="${f1(X(h))}" y2="${cy+r+6}"/>`+(h?tekst(X(h)-(h===360?8:0),cy+r+30,piT(h/180),'c-num'):'');
  [1,-1].forEach(y=>s+=`<line class="g-grid" x1="${gx0}" y1="${cy-r*y}" x2="${gx1}" y2="${cy-r*y}"/>`+tekst(gx0-6,cy-r*y+6,nl(y),'c-num','end'));
  s+=`<line class="g-as" x1="${gx0}" y1="${cy}" x2="${gx1+10}" y2="${cy}"/><line class="g-as" x1="${gx0}" y1="${cy+r+10}" x2="${gx0}" y2="${cy-r-16}"/>`+tekst(gx1+8,cy-10,'x','g-asnaam');
  const lijn=(tot,c)=>{const p=[];for(let h=0;h<=tot+1e-9;h+=3)p.push(f1(X(h))+','+f1(cy-r*f(h)));p.push(f1(X(tot))+','+f1(cy-r*f(tot)));return `<polyline class="${c}" points="${p.join(' ')}"/>`;};
  if(spoor)s+=lijn(360,'g-spook');s+=lijn(g,fn==='sin'?'c-golfsin':'g-f');
  s+=`<line class="c-cos${fn==='sin'?' dun':''}" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${cy}"/><line class="c-sin${fn==='sin'?'':' dun'}" x1="${f1(px)}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/><line class="c-straal" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/><polyline class="c-hoek" points="${boogPad(g,28,cx,cy)}"/>`;
  if(fn==='sin')s+=`<line class="g-hulp" x1="${f1(px)}" y1="${f1(py)}" x2="${f1(X(g))}" y2="${f1(vy)}"/>`;
  s+=`<line class="${kl}" x1="${f1(X(g))}" y1="${cy}" x2="${f1(X(g))}" y2="${f1(vy)}"/><circle class="g-pt" cx="${f1(X(g))}" cy="${f1(vy)}" r="7"/>`;
  s+=handle?greep('p',px,py,Math.round(g/15)%24,'Punt op de cirkel',piT(g/180)):`<circle class="g-pt top" cx="${f1(px)}" cy="${f1(py)}" r="8"/>`;
  s+=tekst(320,70,T||`${fn}(${piT(g/180)}) ${g%30===0||g%45===0?'= '+(fn==='sin'?sinT(g):cosT(g)):'≈ '+nl(r2(f(g)))}`,'c-kop');
  return {svg:s,vb:'0 40 640 350',alt:`Eenheidscirkel met een hoek van ${piT(g/180)} naast de grafiek van y = ${fn} x`,venster:HOEKVENSTER,omzet:HOEKOMZET(cx,cy)};
}
const startBeeld=()=>duo({g:135});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({m:'cirkel',i:4,fn:'sin',a:1,b:2,c:2,d:2,A:3,B:2,ph:6,c2:1},lees('vrij',{}));
const DEELPI=k=>piT(k/12);
function renderVrij(){
  const m=V.m,sl=(k,naam,min,max,st,toonT)=>schuif(k,naam,min,max,st,V[k]).replace(/(<output id="o_\w+">)[^<]*/,(_,x)=>x+toonT(V[k]));
  const info='<p>Kies wat je wilt onderzoeken. Bij <b>Eenheidscirkel</b> sleep je het punt over de cirkel. De grafiek ernaast loopt mee. Bij <b>Golf</b> verander je a, b, c en d. Bij <b>Optellen</b> tel je twee trillingen bij elkaar op.</p>';
  $('#left').innerHTML=`<section class="card">${vrijKop(info,'Verander iets en kijk wat er met de golf gebeurt.')}
    <div class="pick"><h3>Wat wil je onderzoeken?</h3><span class="seg" role="group" aria-label="Onderwerp">${[['cirkel','Eenheidscirkel'],['golf','Golf'],['som','Optellen']].map(([k,t])=>`<button type="button" data-m="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='cirkel'?`${schuif('i','x',0,24,1,V.i).replace(/(<output id="o_i">)[^<]*/,(_,x)=>x+DEELPI(V.i)).replace('aria-label="x"','aria-label="hoek x, in stappen van π/12"')}<div class="actions">${['sin','cos'].map(f=>`<button type="button" class="chipbtn" data-fn="${f}" aria-pressed="${V.fn===f}">grafiek van ${f==='sin'?'sinus':'cosinus'}</button>`).join('')}</div>`
      :m==='golf'?`<p class="small">y = a + b sin(c(x − d))</p>`+sl('a','a',-3,3,.5,nl)+sl('b','b',-3,3,.5,nl)+sl('c','c',.5,4,.5,nl)+sl('d','d',-12,12,1,DEELPI)
      :`<p class="small">u₁ = A sin x en u₂ = B sin(cx + φ)</p>`+sl('A','A',0,4,.5,nl)+sl('B','B',0,4,.5,nl)+sl('ph','φ',0,24,1,DEELPI)+sl('c2','c',1,5,1,nl)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table><p class="hand" id="vtip"></p></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{V.m=b.dataset.m;renderVrij();$(`[data-m="${V.m}"]`).focus();});
  $('#left').querySelectorAll('[data-fn]').forEach(b=>b.onclick=()=>{V.fn=b.dataset.fn;$('#left').querySelectorAll('[data-fn]').forEach(z=>z.setAttribute('aria-pressed',String(z===b)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;vrijBeeld();});
  TK=m==='cirkel'?{get:()=>[V.i%24,0],zet:(k,x)=>{V.i=x;$('#s_i').value=x;vrijBeeld();},stap:1}:null;
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,uit=(k,t)=>{const o=$('#o_'+k);if(o)o.textContent=t;};let F,tab,tip;
  if(V.m==='cirkel'){
    const g=V.i*15,net=g%30===0||g%45===0,w=(f,T)=>net?`${T(g)}${/√/.test(T(g))?' ≈ '+nl(r2(f(g))):''}`:'≈ '+nl(r2(f(g)));toon(duo({g,fn:V.fn,handle:true}));uit('i',DEELPI(V.i));
    F=`x = ${piT(g/180)} rad = ${g}°`;tab=rw('cosinus (x-coördinaat)',w(cosG,cosT))+rw('sinus (y-coördinaat)',w(sinG,sinT))+rw('tangens (sinus : cosinus)',g%180===90?'bestaat niet':nl(r2(sinG(g)/cosG(g))));
    tip='Zoek twee hoeken met dezelfde sinus. Hoe liggen die twee punten op de cirkel?';caption(V.fn==='sin'?'De hoogte wordt de grafiek':'De x-coördinaat wordt de grafiek',V.fn==='sin'?'Het oranje stuk is de sinus. Je ziet het twee keer: in de cirkel en in de grafiek.':'Het blauwe stuk is de cosinus. In de cirkel ligt het plat, in de grafiek staat het rechtop.');
  }else if(V.m==='golf'){
    const {a,b,c}=V,d=V.d/12,P=2/c,v={x0:-1,x1:3,y0:-7,y1:7,sx:1,fijn:.5,sy:1};['a','b','c'].forEach(k=>uit(k,nl(V[k])));uit('d',DEELPI(V.d));F=b===0?`y = ${nl(a)}`:formule(a,b,c,d,'sin','y');
    toon(golfGrafiek({v,f:[{f:Math.sin,cls:'g-spook'},{f:x=>a+b*Math.sin(c*(x-d*Math.PI))}],hlijn:[{y:a,cls:'c-coslijn'}],punten:b?[{x:d,y:a}]:[],maat:b?[{van:d,tot:Math.min(d+P,3),y:-5.6,t:d+P<=3?`periode ${piT(P)}`:''}]:[],titel:F}));
    tab=rw('evenwichtsstand',nl(a))+rw('amplitude',nl(Math.abs(b)))+rw('periode 2π : c',piT(P))+rw('beginpunt',`(${piT(d)}, ${nl(a)})`);tip=b<0?'b is negatief: de golf begint naar beneden.':'Welke schuif maakt de golf smaller? En welke verplaatst hem?';caption('Van sin x naar jouw golf','Gestippeld is y = sin x. De blauwe lijn is jouw formule.');
  }else{
    const {A,B,c2}=V,ph=V.ph/12;['A','B','c2'].forEach(k=>uit(k,nl(V[k])));uit('ph',DEELPI(V.ph));const u1=x=>A*Math.sin(x),u2=x=>B*Math.sin(c2*x+ph*Math.PI),R0=Math.sqrt(A*A+B*B+2*A*B*Math.cos(ph*Math.PI));
    F='u = u₁ + u₂';toon(golfGrafiek({v:{x0:0,x1:4,y0:-9,y1:9,sx:1,fijn:.5,sy:2},f:[{f:u1,cls:'c-g1'},{f:u2,cls:'c-g2'},{f:x=>u1(x)+u2(x)}],alt:'Twee trillingen en hun som'}));
    tab=rw('u₁',A?`${A===1?'':nl(A)+' '}sin x`:'0')+rw('u₂',B?`${B===1?'':nl(B)+' '}sin(${c2===1?'':c2}x${ph?' + '+piT(ph):''})`:'0')+(c2===1?rw('amplitude van de som',nl(r2(R0))):'');
    tip=c2===1?'Zet A en B gelijk en φ op π. Wat blijft er over?':'De perioden verschillen: de som is geen gewone sinus meer.';caption('Trillingen optellen','Tel op elke plek de twee hoogtes op. De dikke lijn is de som.');
  }
  $('#vform').textContent=F;$('#vtab').innerHTML=tab;$('#vtip').textContent=tip;
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Radialen',s:[
    {id:'rad-wat',t:'Wat is een radiaal?',p:'Meet een hoek met de boog. In een cirkel met straal 1 is de lengte van de boog de hoek in <b>radialen</b>. De hele cirkel heeft omtrek 2π. Dus 360° = 2π en <b>180° = π</b>. Op de as ligt de hoek 0 rechts, en je draait tegen de klok in.',sc:()=>cirkel({g:180/Math.PI,boog:true,hoekT:'1 rad',puntT:'boog = 1',alt:'Een hoek van 1 radiaal: de boog is even lang als de straal'})},
    {id:'rad-omrekenen',t:'Omrekenen',p:'Van graden naar radialen: deel door 180 en doe keer π. Dus 60° = 60/180 · π = <b>π/3</b>. Terug: vervang π door 180°. Dus 5π/6 = 5 · 180° : 6 = <b>150°</b>.',sc:()=>cirkel({punten:[{g:30,t:'π/6 = 30°'},{g:90,t:'π/2 = 90°'},{g:135,t:'3π/4 = 135°'},{g:180,t:'π'},{g:270,t:'3π/2 = 270°'}],alt:'Hoeken in radialen en graden op de eenheidscirkel'})}]},
  {n:'Eenheidscirkel',s:[
    {id:'ec-punt',t:'Cosinus is x, sinus is y',p:'De eenheidscirkel heeft straal 1. Draai vanaf rechts over een hoek α. Het punt waar je uitkomt is <b>(cos α, sin α)</b>. Zo bestaan sinus en cosinus voor elke hoek, ook voor hoeken groter dan 90°.',sc:()=>cirkel({g:50,hoekT:'α',proj:true,sT:'sin α',cT:'cos α',puntT:'(cos α, sin α)'})},
    {id:'ec-tekens',t:'Positief of negatief',p:'Ligt het punt links van de y-as, dan is de <b>cosinus negatief</b>. Ligt het onder de x-as, dan is de <b>sinus negatief</b>. Bij 7π/6 zijn ze allebei negatief.',sc:()=>cirkel({g:210,hoekT:'7π/6',proj:true,sT:'sin < 0',cT:'cos < 0'})},
    {id:'ec-exact',t:'Exacte waarden',p:'Bij 30°, 45° en 60° ken je de zijden van het driehoekje. sin(π/6) = <b>½</b>, sin(π/4) = <b>½√2</b> en sin(π/3) = <b>½√3</b>. Bij de cosinus is de volgorde andersom.',sc:()=>cirkel({g:30,hoekT:'π/6',proj:true,sT:'½',cT:'½√3',puntT:''})},
    {id:'ec-symmetrie',t:'Gebruik de symmetrie',p:'sin(5π/6)? De straal maakt een hoek van π/6 met de x-as. Het punt ligt even hoog als bij π/6. Dus <b>sin(5π/6) = ½</b>. De x is nu negatief: cos(5π/6) = −½√3.',sc:()=>cirkel({y:.5,yT:'',punten:[{g:30,t:'π/6'},{g:150,t:'5π/6'}],alt:'De punten bij π/6 en 5π/6 liggen even hoog'})}]},
  {n:'Sinusgrafiek',s:[
    {id:'sg-ontstaan',t:'Van cirkel naar golf',p:'Zet de hoek x op de horizontale as. Teken daarboven de hoogte van het punt op de cirkel. Zo ontstaat y = sin x. Na een hele ronde begint de golf opnieuw: de <b>periode is 2π</b>.',sc:()=>duo({g:240})},
    {id:'sg-ab',t:'Evenwichtsstand en amplitude',p:'In y = <b>1</b> + <b>3</b> sin x schuift de 1 de golf omhoog: de evenwichtsstand is 1. De 3 rekt de golf uit: de amplitude is 3. De golf gaat van 1 − 3 = −2 tot 1 + 3 = 4.',sc:()=>golfGrafiek({v:{...TWEEPI,y0:-4,y1:6,sy:1},f:[{f:Math.sin,cls:'g-spook'},{f:x=>1+3*Math.sin(x)}],hlijn:[{y:1,cls:'c-coslijn'}],vmaat:[{x:.5,van:1,tot:4,t:'3'}],titel:'y = 1 + 3 sin x'})},
    {id:'sg-c',t:'Periode',p:'In y = sin(<b>2</b>x) gaat de hoek twee keer zo snel. Er passen nu twee golven tussen 0 en 2π. De periode is <b>2π : c</b>. Hier is dat 2π : 2 = π.',sc:()=>golfGrafiek({v:TWEEPI,f:[{f:Math.sin,cls:'g-spook'},{f:x=>Math.sin(2*x)}],maat:[{van:0,tot:1,y:-1.25,t:'π'}],titel:'y = sin(2x)'})},
    {id:'sg-d',t:'Beginpunt',p:'In y = sin(x − <b>π/3</b>) schuift de golf π/3 naar <b>rechts</b>. Het beginpunt is (π/3, 0). Daar is het deel tussen haakjes 0.',sc:()=>golfGrafiek({v:{...TWEEPI,x1:2.5,fijn:1/6},f:[{f:Math.sin,cls:'g-spook'},{f:x=>Math.sin(x-Math.PI/3)}],punten:[{x:1/3,y:0,t:'(π/3, 0)',onder:true}],titel:'y = sin(x − π/3)'})},
    {id:'sg-formule',t:'Formule bij een grafiek',p:'Top (π/3, 5), volgend dal (5π/6, 1). Midden: a = <b>3</b>. Halve verschil: b = <b>2</b>. Halve periode: 5π/6 − π/3 = π/2, dus de periode is π en c = <b>2</b>. Begin: een kwart periode voor de top, d = π/3 − π/4 = <b>π/12</b>.',sc:()=>golfGrafiek({v:{...TWEEPI,y0:-1,y1:7,sy:1,fijn:1/6},f:[{f:x=>3+2*Math.sin(2*(x-Math.PI/12))}],hlijn:[{y:3,cls:'c-coslijn'}],punten:[{x:1/3,y:5,t:'(π/3, 5)',midden:true},{x:5/6,y:1,t:'(5π/6, 1)',onder:true,midden:true},{x:1/12,y:3}],titel:'y = 3 + 2 sin(2(x − π/12))'})}]},
  {n:'Vergelijkingen',s:[
    {id:'vg-sin',t:'sin x = ½',p:'Zoek de punten op hoogte ½. Dat zijn er twee: bij π/6 en even hoog aan de linkerkant, bij π − π/6. Tussen 0 en 2π is dus <b>x = π/6 of x = 5π/6</b>. Bij de sinus horen α en <b>π − α</b> bij elkaar.',sc:()=>cirkel({y:.5,yT:'y = ½',punten:[{g:30,t:'π/6'},{g:150,t:'5π/6'}],alt:'Twee punten op hoogte een half'})},
    {id:'vg-cos',t:'cos x = −½',p:'Nu zoek je punten met x-coördinaat −½. Ze liggen recht onder elkaar: bij 2π/3 en 2π − 2π/3. Dus <b>x = 2π/3 of x = 4π/3</b>. Bij de cosinus horen α en <b>2π − α</b> bij elkaar.',sc:()=>cirkel({x:-.5,xT:'x = −½',punten:[{g:120,t:'2π/3'},{g:240,t:'4π/3'}],alt:'Twee punten met x-coördinaat min een half'})},
    {id:'vg-periode',t:'Alle oplossingen',p:'sin(2x) = ½. Eerst: 2x = π/6 + k · 2π of 2x = 5π/6 + k · 2π, met k een geheel getal. Deel <b>alles</b> door 2: x = π/12 + k · π of x = 5π/12 + k · π. Tussen 0 en 2π zijn dat vier oplossingen.',sc:()=>golfGrafiek({v:{...TWEEPI,fijn:1/6},f:[{f:x=>Math.sin(2*x)}],hlijn:[{y:.5,cls:'c-sinlijn'}],punten:[[1/12,'π/12'],[5/12,''],[13/12,'13π/12'],[17/12,'']].map(([x,t])=>({x,y:.5,t})),titel:'sin(2x) = ½'})}]},
  {n:'Somformules',s:[
    {id:'sf-som',t:'Somformules',p:'<b>sin(a + b) = sin a cos b + cos a sin b</b> en <b>cos(a + b) = cos a cos b − sin a sin b</b>. Bij de cosinus draait het teken om. Zo kun je sin(75°) exact uitrekenen: neem 45° + 30°.',sc:()=>golfGrafiek({v:{...TWEEPI,fijn:.25},f:[{f:Math.sin,cls:'c-g1'},{f:Math.cos,cls:'c-g2'},{f:x=>Math.sin(x+Math.PI/6)}],titel:'sin(x + π/6) = ½√3 sin x + ½ cos x'})},
    {id:'sf-dubbel',t:'Dubbele hoek',p:'Neem a = b in de somformules. Dan krijg je <b>sin 2a = 2 sin a cos a</b> en <b>cos 2a = cos²a − sin²a</b>. Met sin²a + cos²a = 1 wordt dat ook 1 − 2 sin²a of 2 cos²a − 1.',sc:()=>golfGrafiek({v:{...TWEEPI,y0:-2.5,y1:2.5,fijn:.25},f:[{f:x=>2*Math.sin(x),cls:'g-spook'},{f:x=>Math.sin(2*x)}],titel:'sin 2x (blauw) is niet 2 sin x (gestippeld)'})},
    {id:'sf-optellen',t:'Trillingen optellen',p:'3 sin t + 4 cos t is samen één sinus: A sin(t + φ). Werk uit: A cos φ = 3 en A sin φ = 4. Dus A = √(3² + 4²) = <b>5</b> en tan φ = 4 : 3, dus φ ≈ <b>0,93</b>.',sc:()=>golfGrafiek({v:{...TWEEPI,y0:-6,y1:6,sy:2,xnaam:'t',ynaam:'u'},f:[{f:t=>3*Math.sin(t),cls:'c-g1'},{f:t=>4*Math.cos(t),cls:'c-g2'},{f:t=>3*Math.sin(t)+4*Math.cos(t)}],titel:'u = 5 sin(t + 0,93)'})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-graden',t:'Rekenmachine op graden',p:'In een formule met π reken je in <b>radialen</b>. Staat je rekenmachine op graden, dan komt er iets heel anders uit. Controleer met sin(π/2): dat moet 1 zijn.',sc:()=>foutBeeld('stand graden\nsin(π/2) ≈ 0,03','stand radialen\nsin(π/2) = 1')},
    {id:'fout-tweede',t:'Tweede oplossing vergeten',p:'Je rekenmachine geeft maar <b>één</b> hoek. Op de eenheidscirkel zijn er meestal twee punten. Zoek bij de sinus ook π − α en bij de cosinus ook 2π − α.',sc:()=>foutBeeld('sin x = ½\ndus x = π/6','sin x = ½\nx = π/6 of x = 5π/6')},
    {id:'fout-haakjes',t:'Beginpunt met een getal voor x',p:'In sin(2x − π/3) is het beginpunt niet π/3. Haal eerst 2 buiten haakjes: 2(x − <b>π/6</b>). De golf begint bij x = π/6.',sc:()=>foutBeeld('sin(2x − π/3)\nbegint bij x = π/3','sin(2(x − π/6))\nbegint bij x = π/6')}]}];

const LAB={id:'goniometrische-functies',uitlegNiv:{vwo:['vg-periode','sf-som','sf-dubbel','sf-optellen']},NIVEAUS:[['havo','havo'],['vwo','vwo']],titel:'Goniometrische functies',LEVELS,startBeeld,startCap:'Van cirkel naar golf',WALKS,HULP,renderVrij,
  leerpadNoot:'Rekenen met sinus en cosinus in een driehoek oefen je bij <a href="goniometrielab.html">Sinus, cosinus, tangens</a>. Periode en amplitude aflezen kan ook bij <a href="verbandenlab.html">Periodieke functies en machten</a>. Typ π met de knop, of typ pi.',
  uitlegInfo:['Wat zijn goniometrische functies?','Dat zijn functies met sinus, cosinus of tangens. Je gebruikt ze bij alles wat zich in een golf herhaalt, zoals geluid, wisselspanning en eb en vloed.'],
  doelen:['Je kunt graden en radialen omrekenen en een booglengte berekenen.','Je kunt sinus en cosinus aflezen als coördinaten op de eenheidscirkel.','Je kent de exacte waarden bij veelvouden van π/6 en π/4.','Je kunt evenwichtsstand, amplitude, periode en beginpunt uit een formule halen en de grafiek tekenen.','Je kunt een formule y = a + b sin(c(x − d)) opstellen bij een grafiek.','Je kunt vergelijkingen met sinus en cosinus exact oplossen op een interval.','Vwo: je kunt alle oplossingen met een periode geven.','Vwo: je kunt de som- en verdubbelingsformules gebruiken.','Vwo: je kunt twee trillingen met dezelfde periode optellen.'],
  opRij:`<table><thead><tr><th>hoek</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th></tr></thead><tbody>
    <tr><td>sin</td><td>0</td><td>½</td><td>½√2</td><td>½√3</td><td>1</td></tr><tr><td>cos</td><td>1</td><td>½√3</td><td>½√2</td><td>½</td><td>0</td></tr><tr><td>tan</td><td>0</td><td>⅓√3</td><td>1</td><td>√3</td><td>–</td></tr></tbody></table>
    <table><thead><tr><th>y = a + b sin(c(x − d))</th><th>betekenis</th></tr></thead><tbody><tr><td>a</td><td>evenwichtsstand</td></tr><tr><td>b (positief)</td><td>amplitude</td></tr><tr><td>2π : c</td><td>periode</td></tr><tr><td>(d, a)</td><td>beginpunt; bij een cosinus is dat de top (d, a + b)</td></tr></tbody></table>
    <p class="hand">sin x = sin α geeft x = α of x = π − α · cos x = cos α geeft x = α of x = −α · steeds met + k · 2π.</p>
    <p class="hand">Vwo: sin 2x = 2 sin x cos x · cos 2x = cos²x − sin²x · p sin t + q cos t = A sin(t + φ) met A = √(p² + q²).</p>`};
