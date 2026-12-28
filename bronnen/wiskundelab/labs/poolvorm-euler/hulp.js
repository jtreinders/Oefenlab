/* Poolvorm en Euler — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a), met twee animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   bouw.py zet dit bestand in de pagina; alles van de animaties staat daarom in één naam (POOLANIM).
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const POOLANIM=(()=>{
  const INKT='#16233b',ZACHT='#4f5a6e',AS='#8a94a6',KLEUR=['#1d4fd8','#b45309','#be185d'],G=Math.PI/180;
  const klem=x=>Math.max(0,Math.min(1,x)),deel=(x,a,b)=>klem((x-a)/(b-a)),glad=u=>u*u*(3-2*u),f1=x=>(+x).toFixed(1);
  const nl=(x,d=0)=>x.toFixed(d).replace('-','−').replace('.',',');

  /* ---------- 1. drie wijzers: elke wortel zet drie gelijke sprongen en komt bij hetzelfde punt uit ---------- */
  const wijzers={FASEN:5,HOEK:135,N:3,
    /** De hoeken van de wortels en waar ze na N sprongen uitkomen. Niets is ingevuld: het volgt uit hoek / N + k · 360 / N. */
    wortels(){return [...Array(this.N)].map((_,k)=>{const h=(this.HOEK+360*k)/this.N;return {hoek:h,totaal:h*this.N,rondes:k};});},
    teksten(){const W=this.wortels(),n=['eerste','tweede','derde'];return [
      `Je zoekt een hoek die na ${this.N} gelijke sprongen uitkomt op ${this.HOEK}°. Daar staat het doel.`,
      ...W.map((w,k)=>`De ${n[k]} wijzer springt steeds ${nl(w.hoek)}°. ${this.N} × ${nl(w.hoek)}° = ${nl(w.totaal)}°. ${k?`Dat is ${k===1?'één hele ronde':'twee hele rondes'} en dan nog ${this.HOEK}°: weer raak.`:'Raak.'}`),
      `Drie hoeken komen op het doel uit: ${W.map(w=>nl(w.hoek)+'°').join(', ').replace(/, ([^,]*)$/,' en $1')}. Ze liggen ${360/this.N}° uit elkaar.`];},
    toestand(t){const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5)),W=this.wortels();return {fase:f,nu:f>=1&&f<=3?W[f-1].totaal*glad(deel(p,f-.5,f-.06)):null,gehad:f===4?3:Math.max(0,f-1)};},
    beeld(t){const S=this.toestand(t),W=this.wortels(),CX=180,CY=150,R=104,pk=(g,r)=>[CX+r*Math.cos(g*G),CY-r*Math.sin(g*G)];
      let s=`<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="52" y1="${CY}" x2="308" y2="${CY}" stroke="${AS}"/><line x1="${CX}" y1="22" x2="${CX}" y2="278" stroke="${AS}"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${AS}" stroke-width="1.5"/><text x="312" y="${CY+5}" font-size="14" fill="${ZACHT}">0°</text>`;
      const [dx,dy]=pk(this.HOEK,R);s+=`<circle data-doel="" cx="${f1(dx)}" cy="${f1(dy)}" r="13" fill="#fff" stroke="${INKT}" stroke-width="3"/><circle cx="${f1(dx)}" cy="${f1(dy)}" r="5" fill="${INKT}"/><text x="${f1(dx-18)}" y="${f1(dy-12)}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">doel ${this.HOEK}°</text>`;
      const wijzer=(g,k,dik,naam)=>{const [x,y]=pk(g,R-14),[a,b]=pk(g+4,R-26),[c,d]=pk(g-4,R-26);return `<g data-wijzer="${naam}" data-graden="${g.toFixed(2)}"><line x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${f1(y)}" stroke="${KLEUR[k]}" stroke-width="${dik}"/><path d="M${f1(x)} ${f1(y)}L${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}z" fill="${KLEUR[k]}" stroke="${KLEUR[k]}"/></g>`;};
      const kaart=(k,o)=>{const [x,y]=pk(W[k].hoek,R+(k===2?20:22));return `<text x="${f1(x)}" y="${f1(y+5)}" font-size="16" font-weight="700" text-anchor="${k===0?'start':k===1?'end':'middle'}" fill="${KLEUR[k]}">${nl(W[k].hoek)}°</text>`;};
      for(let k=0;k<S.gehad;k++)s+=wijzer(W[k].hoek,k,3,'wortel'+k)+kaart(k);
      if(S.nu!==null){const k=S.fase-1,sprong=W[k].hoek,gedaan=S.nu/sprong;
        const n=Math.max(2,Math.ceil(S.nu/5)),pts=[];for(let i=0;i<=n;i++){const g=S.nu*i/n;pts.push(pk(g,34+g/855*44).map(f1).join(','));}
        s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${KLEUR[k]}" stroke-width="2.5"/>`;
        s+=wijzer(S.nu,k,3.5,'loopt');
        for(let j=1;j<=this.N;j++)if(gedaan>=j-1e-9){const [x,y]=pk(sprong*j,34+sprong*j/855*44);s+=`<g data-sprong=""><circle cx="${f1(x)}" cy="${f1(y)}" r="9.5" fill="${KLEUR[k]}"/><text x="${f1(x)}" y="${f1(y+5)}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${j}</text></g>`;}}
      return {svg:s+'</svg>',tekst:this.teksten()[S.fase]};}};

  /* ---------- 2. in kleine stapjes: (1 + iφ/n)^n gaat naar het punt op de cirkel ---------- */
  const stapjes={FASEN:5,PHI:120,STAPPEN:[1,2,4,12,60],
    /** De tussenpunten van 1 · (1 + iφ/n) · (1 + iφ/n) · … */
    baan(n){const q=this.PHI*G/n,P=[[1,0]];for(let k=0;k<n;k++){const [a,b]=P[k];P.push([a-b*q,b+a*q]);}return P;},
    teksten(){return this.STAPPEN.map((n,i)=>{const [a,b]=this.baan(n).at(-1),r=nl(Math.hypot(a,b),2);
      return i===0?`Begin bij 1 en zet één grote stap, recht omhoog. De lengte van die stap is φ. Je eindigt ver buiten de cirkel: afstand ${r}.`
        :i===1?`Neem nu ${n} stappen van φ/${n}. Elke stap staat haaks op de pijl vanaf 0. Afstand: ${r}.`
        :i===4?`Met ${n} stapjes loop je bijna over de cirkel. Afstand: ${r}. Met oneindig veel stapjes kom je precies op e^(iφ).`
        :`Met ${n} stappen buigt de route verder mee. Afstand: ${r}.`;});},
    toestand(t){const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5));return {fase:f,n:this.STAPPEN[f],deel:f?glad(deel(p,f-.5,f-.06)):1};},
    beeld(t){const S=this.toestand(t),CX=150,CY=236,U=100,X=a=>CX+U*a,Y=b=>CY-U*b,P=this.baan(S.n),tot=S.deel*S.n,k=Math.min(S.n,Math.floor(tot)),pts=P.slice(0,k+1);
      if(k<S.n){const r=tot-k;pts.push([P[k][0]+(P[k+1][0]-P[k][0])*r,P[k][1]+(P[k+1][1]-P[k][1])*r]);}
      const [ex,ey]=pts.at(-1),dl=[Math.cos(this.PHI*G),Math.sin(this.PHI*G)],bg=[];for(let i=0;i<=60;i++)bg.push(`${f1(X(Math.cos(i*3*G)))},${f1(Y(Math.sin(i*3*G)))}`);
      let s=`<svg viewBox="0 0 360 268" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="30" y1="${CY}" x2="330" y2="${CY}" stroke="${AS}"/><line x1="${CX}" y1="12" x2="${CX}" y2="${CY}" stroke="${AS}"/><polyline points="${bg.join(' ')}" fill="none" stroke="${AS}" stroke-width="2" stroke-dasharray="5 5"/>`;
      s+=`<circle cx="${f1(X(dl[0]))}" cy="${f1(Y(dl[1]))}" r="7" fill="#fff" stroke="${INKT}" stroke-width="3"/><text x="${f1(X(dl[0])-12)}" y="${f1(Y(dl[1])-8)}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">e^(iφ)</text><text x="${X(1)+4}" y="${CY+19}" font-size="15" text-anchor="middle" fill="${INKT}">1</text><text x="${CX}" y="${CY+19}" font-size="15" text-anchor="middle" fill="${INKT}">0</text>`;
      s+=`<line x1="${CX}" y1="${CY}" x2="${f1(X(ex))}" y2="${f1(Y(ey))}" stroke="${KLEUR[1]}" stroke-width="2" stroke-dasharray="6 5"/><polyline data-route="${S.n}" points="${pts.map(([a,b])=>`${f1(X(a))},${f1(Y(b))}`).join(' ')}" fill="none" stroke="${KLEUR[0]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
      if(S.n<=12)s+=pts.slice(1,k+1).map(([a,b])=>`<circle cx="${f1(X(a))}" cy="${f1(Y(b))}" r="4.5" fill="${KLEUR[0]}"/>`).join('');
      s+=`<text x="348" y="30" font-size="16" font-weight="700" text-anchor="end" fill="${KLEUR[0]}">${S.n} ${S.n===1?'stap':'stappen'}</text>`;
      return {svg:s+'</svg>',tekst:this.teksten()[S.fase]};}};

  if(typeof window!=='undefined'&&window.UitlegHulp){
    window.UitlegHulp.animaties['drie-wijzers']={duur:30000,fasen:5,naam:'Een cirkel met een doel bij 135 graden. Drie wijzers springen elk drie keer en komen alle drie op het doel uit.',teken:t=>wijzers.beeld(t)};
    window.UitlegHulp.animaties['kleine-stapjes']={duur:28000,fasen:5,naam:'Een route van rechte stappen vanaf 1. Met meer en kleinere stappen volgt de route steeds beter de cirkel.',teken:t=>stapjes.beeld(t)};
  }
  return {wijzers,stapjes};
})();

/* ---------- Animaties bij de overige stappen (ronde 17 van #2276), met WisBeeld en WisVlak ----------
   PEANIM.X zijn de rekenmodellen voor de test: bronnen/tests/uitleghulp-ronde-17.test.mjs */
const PEANIM=(()=>{
  const {maak,zet,T,L,R,V,C,lijnpad,boog,punt,pijl,mens,rij,pk,nl,klem,VAK,INKT,BRUIN}=WisBeeld,pool=WisVlak.pool,AMB='#b45309',ROOD='#b3261e',GOED='#17703f',GRIJS='#8a94a6',G=180/Math.PI,X={};

  X.route={z:[8,15],r:17,hoek:Math.atan2(15,8)*G};
  zet('pe-lopen',maak({naam:'Twee routes naar hetzelfde punt: langs de assen, of eerst draaien en dan rechtdoor',hoog:270,scenes:[
    ['Route 1: ga 8 naar rechts en 15 omhoog. Je staat bij 8 + 15i.',{a:23,h:0,r:0}],
    ['Route 2: draai eerst 61,9° linksom. Je loopt nog niet.',{h:X.route.hoek}],
    ['Loop dan rechtdoor, 17 ver. Je komt op hetzelfde punt uit.',{r:17}]],
  teken:s=>{const v=WisVlak(110,236,14),e=s.a<8?[s.a,0]:[8,s.a-8],z=pool(s.r,s.h);return v.raster(-6,16,0,15,{fijn:false})+lijnpad((s.a<8?[[0,0],e]:[[0,0],[8,0],e]).map(q=>v.p(...q)),{k:AMB,d:4,o:s.h>1?.45:1})+T(v.p(4,0)[0],256,'8',{k:AMB})+T(v.p(8,0)[0]+16,v.p(0,7)[1],'15',{k:AMB})+v.punt(8,15,'8 + 15i',{dx:12,dy:6,a:'start'})+(s.h>.5?v.streep(0,0,...pool(17,s.h),{k:GRIJS})+v.hoek(0,s.h,3,s.h>60?'61,9°':'',{ruim:26})+v.pijl(...z):'')+(s.r>16.5?T(v.p(3,0)[0]-14,v.p(0,9)[1],'17',{k:VAK,m:19}):'');}}));

  X.rondje=[61.9,421.9];
  zet('pe-rondje',maak({naam:'Een pijl draait een heel rondje en komt op dezelfde plek uit',hoog:236,scenes:[
    ['De pijl wijst naar 8 + 15i. De hoek is 61,9°.',{h:61.9}],
    ['Draai hem een heel rondje verder: 360° erbij.',{h:421.9}],
    ['Hij wijst weer naar hetzelfde punt. Aan de pijl zie je niet hoe vaak hij rond is geweest.',{t:1}]],
  teken:s=>{const v=WisVlak(200,122,6),n=Math.max(2,Math.round(s.h/5));return v.raster(-20,20,-17,17,{fijn:false,im:''})+lijnpad(Array.from({length:n+1},(_,i)=>{const g=s.h*i/n;return v.p(...pool(6+g/360*4,g));}),{k:AMB,d:3.5})+v.pijl(...pool(17,s.h))+v.punt(8,15,'8 + 15i',{dx:12,dy:6,a:'start'})+T(66,50,nl(s.h,1)+'°',{k:AMB,m:22});}}));

  X.schaduw={r:5,hoek:20,a:5*Math.cos(20/G),b:5*Math.sin(20/G)};
  zet('pe-schaduw',maak({naam:'Een stok met lengte 5 werpt een schaduw op de reële as en op de imaginaire as',hoog:236,scenes:[
    ['Een stok van 5 lang staat onder een hoek van 20°.',{a:0,b:0}],
    ['Schijn er van boven op. De schaduw op de reële as is a: 5 · cos 20° ≈ 4,70. Bijna de hele stok.',{a:1}],
    ['Schijn er van opzij op. De schaduw op de imaginaire as is b: 5 · sin 20° ≈ 1,71. Maar een klein stukje.',{b:1}]],
  teken:s=>{const v=WisVlak(76,186,48),{a,b}=X.schaduw,straal=(o,x1,y1,x2,y2)=>pijl(...v.p(x1,y1),...v.p(x2,y2),{k:'#d9a400',d:2,o});return v.raster(-1,5,0,3,{fijn:false,re:'',im:''})+(s.a>0?rij(4,i=>straal(s.a*(1-s.b*.75),.7+i*1.2,3.2,.7+i*1.2,2.3))+L(...v.p(0,0),...v.p(a*s.a,0),{k:AMB,d:8})+T(v.p(a/2,0)[0],214,'a ≈ 4,70',{k:AMB}):'')+(s.b>0?rij(3,i=>straal(s.b,6,.3+i*.6,5.2,.3+i*.6))+L(...v.p(0,0),...v.p(0,b*s.b),{k:GOED,d:8})+T(v.p(0,0)[0]-10,v.p(0,b)[1]-8,'b ≈ 1,71',{k:GOED,a:'start'}):'')+v.streep(a,0,a,b,{k:GRIJS})+v.pijl(a,b)+v.hoek(0,20,1.5,'20°',{ruim:20});}}));

  X.kwart={z:pool(5,20),uit:pool(5,110)};
  zet('pe-kwartslag',maak({naam:'Een driehoek onder een pijl draait een kwartslag; de lange zijde staat daarna rechtop',hoog:250,scenes:[
    ['De pijl met hoek 20°. Eronder een driehoek: 4,70 naar rechts en 1,71 omhoog.',{h:0}],
    ['Draai alles een kwartslag. De hoek wordt 110°.',{h:90}],
    ['De lange zijde staat nu rechtop en de korte wijst naar links. Vandaar −1,71 + 4,70i.',{t:1}]],
  teken:s=>{const v=WisVlak(136,218,38),d=(a,b)=>{const c=Math.cos(s.h/G),q=Math.sin(s.h/G);return [a*c-b*q,a*q+b*c];},[a,b]=X.kwart.z,z=d(a,b),k=d(a,0);return v.raster(-3,5,0,5,{re:''})+V([v.p(0,0),v.p(...k),v.p(...z)],{k:'licht',d:1.5})+L(...v.p(0,0),...v.p(...k),{k:AMB,d:4.5})+L(...v.p(...k),...v.p(...z),{k:GOED,d:4.5})+v.pijl(...z)+(s.h<2?T(v.p(2.4,0)[0],240,'4,70',{k:AMB})+T(v.p(a,0)[0]+8,v.p(0,.8)[1]+6,'1,71',{k:GOED,a:'start'}):s.h>88?T(v.p(0,0)[0]+8,v.p(0,2.4)[1],'4,70',{k:AMB,a:'start'})+T(v.p(-.9,0)[0],v.p(0,4.7)[1]-10,'−1,71',{k:GOED}):'');}}));

  X.taart={stuk:20,aantal:9};
  zet('pe-taart',maak({naam:'Een halve taart van 180 graden in negen punten van 20 graden',hoog:210,scenes:[
    ['Een halve taart is 180°. Dat is π.',{n:0}],
    ['Snijd punten van 20°. Hoe vaak past dat?',{n:9}],
    ['9 keer. Eén punt is dus een negende van π: 20° = π/9.',{t:1}]],
  teken:s=>punt(180,172,130,0,180,{k:'licht'})+rij(9,i=>{const o=klem(s.n-i);return o<=0?'':punt(180,172,130,i*20,i*20+20,{k:s.t>.5&&i?'licht':2,o});})+T(180,198,'π = 180°',{m:18})+(s.t>.5?T(330,140,'π/9',{k:AMB,m:20}):s.n>8.5?T(180,26,'9 punten',{k:AMB}):'')}));

  X.radiaal={graden:180/Math.PI};
  zet('pe-touw',maak({naam:'Een touwtje zo lang als de straal wordt langs de rand van de cirkel gelegd',hoog:236,scenes:[
    ['Knip een touwtje dat precies zo lang is als de straal.',{u:0}],
    ['Buig het langs de rand van de cirkel.',{u:1}],
    ['De hoek die erbij hoort, is 1 radiaal. Dat is ongeveer 57,3°. Voor een halve cirkel heb je er 3,14 nodig: π.',{t:1}]],
  teken:s=>{const m=[130,190],r=150,krom=Math.max(.001,s.u)/r,n=30;const p=Array.from({length:n+1},(_,i)=>{const l=r*i/n,q=l*krom;return [m[0]+r-(1-Math.cos(q))/krom,m[1]-Math.sin(q)/krom];});return lijnpad(Array.from({length:31},(_,i)=>pk(...m,r,i*4.2)),{k:GRIJS,d:2})+(s.t>0?punt(...m,r,0,X.radiaal.graden,{k:'licht',o:s.t,r:false})+L(...m,...pk(...m,r,X.radiaal.graden),{k:VAK,d:3,o:s.t})+boog(...m,36,0,X.radiaal.graden,{k:BRUIN,d:3,o:s.t})+T(196,162,'1 rad',{k:BRUIN,o:s.t}):'')+L(...m,m[0]+r,m[1],{k:VAK,d:4})+T(m[0]+r/2,214,'straal',{k:VAK})+lijnpad(p,{k:AMB,d:6})+(s.u<.05?T(292,110,'touwtje',{k:AMB,a:'start',m:15}):'');}}));

  X.baan={hoek:25,a:Math.cos(25/G),b:Math.sin(25/G)};
  zet('pe-baan',maak({naam:'Een punt loopt over een cirkel met straal 1 en blijft steeds even ver van 0',hoog:266,scenes:[
    ['Begin bij 1. Loop over de cirkel tot de hoek 25° is. Je staat bij ≈ 0,91 + 0,42i.',{h:25}],
    ['Maak φ groter. Je loopt verder over de cirkel.',{h:200}],
    ['Je bent bijna rond. De afstand tot 0 is nog steeds 1. Het getal is gedraaid, niet gegroeid.',{h:320}]],
  teken:s=>{const v=WisVlak(180,132,104),z=pool(1,s.h);return v.raster(-1,1,-1,1,{fijn:false,re:'',im:''})+v.cirkel(1)+boog(180,132,104,0,s.h,{k:AMB,d:5})+v.punt(1,0,'1',{k:INKT,dx:16,dy:5})+v.pijl(...z)+v.punt(...z,s.h<25.5?'0,91 + 0,42i':'',{dx:-4,dy:-14})+v.hoek(0,s.h,.22,'φ',{ruim:16});}}));

  X.halve={uit:-1,som:0};
  zet('pe-halverond',maak({naam:'Een halve cirkel lopen van 1 naar min 1, en dan 1 stap naar rechts naar 0',hoog:216,scenes:[
    ['Begin bij 1 op de cirkel met straal 1.',{h:0,s:0}],
    ['Loop een halve cirkel: dat is π. Je komt uit bij −1. Dus e^(iπ) = −1.',{h:180}],
    ['Tel er 1 bij op: 1 stap naar rechts. Je staat op 0. Dus e^(iπ) + 1 = 0.',{s:1}]],
  teken:s=>{const v=WisVlak(180,164,124),z=pool(1,s.h);return v.raster(-1,1,0,1,{fijn:false,re:'',im:''})+boog(180,164,124,0,180,{k:GRIJS,s:1,d:2})+(s.h>1?boog(180,164,124,0,s.h,{k:AMB,d:5}):'')+(s.h>178?T(180,66,'π',{k:AMB,m:22}):'')+T(304,194,'1')+T(180,194,'0')+T(56,194,'−1')+(s.s>0?v.pijl(-1+s.s,0,{van:[-1,0],k:GOED})+(s.s>.9?T(118,152,'+ 1',{k:GOED}):''):'')+v.punt(z[0]+s.s,z[1],'');}}));

  X.rek={r:17,rad:Math.atan2(15,8)};
  zet('pe-rekken',maak({naam:'Een korte pijl met lengte 1 wijst de richting en wordt daarna 17 keer zo lang',hoog:266,scenes:[
    ['e^(iφ) is een pijltje met lengte 1. Het wijst alleen de richting: 1,08 rad, dat is 61,9°.',{r:1}],
    ['r maakt het pijltje langer, zonder te draaien: 17 keer zo lang.',{r:17}],
    ['Je komt uit op 8 + 15i. Hetzelfde punt, met een andere naam.',{t:1}]],
  teken:s=>{const v=WisVlak(120,236,13.6),z=pool(s.r,X.route.hoek);return v.raster(-6,16,0,16,{fijn:false})+v.streep(0,0,8,15,{k:GRIJS})+v.hoek(0,X.route.hoek,3,'φ',{ruim:16})+(s.r>1.2?v.pijl(...z):'')+L(...v.p(0,0),...v.p(...pool(1,X.route.hoek)),{k:AMB,d:6})+T(66,214,'lengte 1',{k:AMB,m:15})+(s.r>16.5?T(v.p(4,0)[0]-14,v.p(0,9)[1],'× 17',{k:VAK,a:'end',m:19}):'')+(s.t>.5?v.punt(8,15,'8 + 15i',{dx:12,dy:6,a:'start'}):'');}}));

  X.om={r:2,hoek:50};
  zet('pe-omkeren',maak({naam:'Een punt op afstand 2 spiegelt in de reële as en gaat daarna naar afstand een half',hoog:262,scenes:[
    ['z heeft hoek 50° en afstand 2.',{g:50,r:2}],
    ['Geconjugeerde: de hoek keert om naar −50°. De afstand blijft 2. Dat is z̄.',{g:-50}],
    ['Eén gedeeld door z: ook hoek −50°, maar afstand een half. Die ligt op dezelfde lijn als z̄, dichter bij 0.',{r:.5}]],
  teken:s=>{const v=WisVlak(150,130,68),z=pool(2,50),q=pool(s.r,s.g);return v.raster(-1,2,-1,1,{fijn:false,re:'',im:''})+v.cirkel(1,{s:1})+v.pijl(...z)+v.punt(...z,'z',{dx:14,dy:4})+(s.r<1.97?v.pijl(...pool(2,-50),{k:AMB,o:.35})+v.punt(...pool(2,-50),'z̄',{k:AMB,dx:14,dy:4}):'')+(s.g<49?v.pijl(...q,{k:s.r<1.97?INKT:AMB})+v.punt(...q,s.r<.52?'1 / z':s.g<-49&&s.r>1.97?'z̄':'',{k:s.r<1.97?INKT:AMB,dx:s.r<1?-26:14,dy:4}):'')+T(300,206,'cirkel met',{m:14,k:'#5a6577'})+T(300,223,'straal 1',{m:14,k:'#5a6577'});}}));

  X.maal={z:[2.5,20],w:[4,35],uit:[10,55]};
  zet('pe-maal',maak({naam:'Een pijl draait 35 graden verder en wordt vier keer zo lang',hoog:250,scenes:[
    ['Begin met 2,5 · e^(i·20°): lengte 2,5 en hoek 20°.',{h:20,r:2.5}],
    ['De hoek van de tweede komt erbij: 20° + 35° = 55°.',{h:55}],
    ['De lengte gaat keer 4: 2,5 × 4 = 10. Eén keer draaien, één keer rekken.',{r:10}]],
  teken:s=>{const v=WisVlak(80,220,23),z=pool(s.r,s.h);return v.raster(-2,10,0,9,{im:''})+v.hoek(0,20,2.9,'20°',{ruim:20})+(s.h>21?v.hoek(20,s.h,2.9,s.h>54?'35°':'',{k:AMB,ruim:20}):'')+(s.h>21?v.pijl(...pool(2.5,20),{o:.4}):'')+v.pijl(...z,{k:s.h>21?INKT:VAK})+v.punt(...z,'',{k:s.h>21?INKT:VAK})+(s.r>9.9?T(v.p(z[0],0)[0]+12,v.p(0,z[1])[1]+8,'lengte 10',{a:'start'}):'');}}));

  X.waaier={r:3,hoek:20,n:4,moduli:[3,9,27,81]};
  zet('pe-waaier',maak({naam:'Een waaier van vier hoeken van 20 graden; de modulus gaat van 3 naar 9, 27 en 81',hoog:250,scenes:[
    ['Begin met één keer: hoek 20°, modulus 3.',{n:1}],
    ['Nog een keer: er komt 20° bij, en de modulus gaat keer 3. Dat is 40° en 9.',{n:2}],
    ['Na vier keer: 4 × 20° = 80° en 3 × 3 × 3 × 3 = 81. De pijlen zijn hier even lang getekend, anders passen ze niet.',{n:4}]],
  teken:s=>rij(4,i=>{const o=klem(s.n-i),q=pk(84,220,196,20*i+20);return o<=0?'':punt(84,220,120,20*i,20*i+20*o,{k:i%2?2:1,o:.9})+(o>.9?L(84,220,...pk(84,220,168,20*i+20),{d:3})+T(q[0],q[1]+6,X.waaier.moduli[i],{m:20,k:VAK})+T(...(([x,y])=>[x,y+5])(pk(84,220,92,20*i+10)),'20°',{m:14}):'');})+L(84,220,300,220,{k:GRIJS,d:2})}));

  X.spiraal={r:[1.07,.86,1],hoek:30};
  zet('pe-spiraal',maak({naam:'Punten van opeenvolgende machten: eerst een spiraal naar buiten, dan naar binnen, dan een cirkel',hoog:266,scenes:[
    ['r is groter dan 1. Elke macht ligt verder weg. De punten draaien naar buiten.',{r:1.07}],
    ['r is kleiner dan 1. Elke macht ligt dichter bij 0. De punten draaien naar binnen.',{r:.86}],
    ['r is precies 1. De punten blijven op de cirkel.',{r:1}]],
  teken:s=>{const v=WisVlak(180,132,56),P=Array.from({length:13},(_,k)=>pool(s.r**k,30*k));return v.raster(-3,3,-2,2,{fijn:false,re:'',im:''})+v.cirkel(1,{s:1})+lijnpad(P.map(z=>v.p(...z)),{k:VAK,d:2})+P.map((z,i)=>C(...v.p(...z),5,{k:i?1:2,d:1.5})).join('')+T(62,34,'r = '+nl(s.r,2),{k:AMB,m:19});}}));

  X.klok={n:8,start:5,stap:45,r:2,macht:256};
  zet('pe-stappen',maak({naam:'Acht punten op een cirkel, steeds 45 graden verder, beginnend bij 5 graden',hoog:266,scenes:[
    ['Zet de eerste oplossing neer: afstand 2 en hoek 5°.',{n:1}],
    ['Zet steeds dezelfde stap: 45° verder.',{n:8}],
    ['Nog een stap brengt je op 365°. Dat is weer het eerste punt. Verbind ze: een regelmatige achthoek.',{t:1}]],
  teken:s=>{const v=WisVlak(180,132,50);return v.raster(-3,3,-2,2,{fijn:false,re:'',im:''})+v.cirkel(2,{s:1})+(s.t>0?V(rij(8,i=>v.p(...pool(2,5+45*i)).join(',')+' ').trim().split(' ').map(q=>q.split(',').map(Number)),{k:'licht',o:s.t}):'')+rij(8,i=>{const o=klem(s.n-i),g=5+45*i;return o<=0?'':(i?boog(180,132,100,g-45,g-45+45*o,{k:AMB,d:4}):'')+v.pijl(...pool(2,g),{d:2.5,o})+T(...(([x,y])=>[x,y+5])(pk(180,132,122,g)),g+'°',{m:14,o});});}}));

  X.meedraai={n:5};
  zet('pe-meedraaien',maak({naam:'Terwijl w een heel rondje draait, draait de vijfhoek maar een vijfde rondje',hoog:250,scenes:[
    ['Links draait w om 0. Rechts zie je de vijf oplossingen van z⁵ = w. Eén hoekpunt is oranje.',{h:0}],
    ['Draai w een half rondje. De vijfhoek draait maar 36° mee.',{h:180}],
    ['Na een heel rondje staat w weer op zijn plek. De vijfhoek ziet er weer hetzelfde uit, maar het oranje punt is één plek opgeschoven.',{h:360}]],
  teken:s=>{const a=[90,122],b=[262,122],w=pk(...a,62,s.h),h=i=>pk(...b,76,72*i+s.h/5);return boog(...a,62,0,360,{k:GRIJS,s:1,d:2})+pijl(...a,...w,{k:VAK,d:3.5})+T(a[0],222,'w',{k:VAK,m:20})+boog(...b,76,0,360,{k:GRIJS,s:1,d:2})+V(rij(5,i=>h(i).join(',')+' ').trim().split(' ').map(q=>q.split(',').map(Number)),{k:'licht'})+rij(5,i=>C(...h(4-i),i===4?8:5.5,{k:i===4?2:1}))+T(b[0],222,'z⁵ = w',{m:18});}}));

  X.trek={n:8};
  zet('pe-touwtrekken',maak({naam:'Acht mensen trekken in acht richtingen aan een ring; de ring blijft op zijn plek',hoog:266,scenes:[
    ['Acht even sterke mensen trekken aan een ring. Ze staan gelijk verdeeld, elk 45° verder.',{n:8,x:0}],
    ['Haal er één weg. Dan schuift de ring naar de andere kant.',{n:7,x:1}],
    ['Met alle acht erbij blijft de ring op 0. Zo is ook de som van de eenheidswortels 0.',{n:8,x:0}]],
  teken:s=>{const m=[180-20*s.x,134];return rij(8,i=>{const o=i?1:klem(s.n-7),q=pk(180,134,96,45*i);return o<=.02?'':L(...m,...q,{k:BRUIN,d:3,o})+mens(q[0],q[1]+16,i%2?2:1,o);})+C(...m,10,{k:'#fff',d:4})+C(180,134,2.5,{k:ROOD,r:false});}}));

  X.klokje={n:8,stap:45};
  zet('pe-rond',maak({naam:'Een wijzer zet acht stappen van 45 graden en is dan terug bij 1',hoog:256,scenes:[
    ['Begin bij 1: hoek 0°.',{h:0}],
    ['Zet stappen van 45°. Bij elke stap staat een oplossing. Allemaal even ver van 0.',{h:180}],
    ['Na 8 stappen ben je weer bij 1. Er zijn er dus precies acht.',{h:360}]],
  teken:s=>boog(180,128,96,0,360,{k:GRIJS,d:2})+rij(8,i=>{const q=pk(180,128,96,45*i),aan=s.h>=45*i-.5;return C(...q,aan?7:4,{k:aan?2:'#fff'});})+pijl(180,128,...pk(180,128,86,s.h),{k:VAK,d:4})+T(300,133,'1',{m:20})+T(180,246,'stap '+Math.round(s.h/45),{k:AMB,m:18})}));
  return {X};
})();

const HULP={
  'pe-afstand':{
    snap:`<p>Er zijn twee manieren om iemand vanaf 0 naar een punt te sturen. Neem 8 + 15i.</p>
<ol><li><b>Met a en b:</b> ga 8 naar rechts en 15 omhoog.</li><li><b>Met r en φ:</b> draai eerst naar de goede richting en loop dan rechtdoor.</li></ol>
<div data-uh-anim="pe-lopen"></div>
<p>Voor de tweede manier reken je twee dingen uit:</p>
<p class="uh-som">r = √(8² + 15²) = √289 = 17<br>φ = tan⁻¹(15 / 8) ≈ 61,9°</p>
<p>Dus: draai 61,9° linksom vanaf rechts en loop 17. Je komt op hetzelfde punt uit.</p>`,
    meer:`<p>De hoek van een punt is niet uniek. Draai je een hele ronde extra, dan wijs je dezelfde kant op. 61,9° en 421,9° horen dus bij hetzelfde punt, en −298,1° ook. Meestal kies je de hoek tussen −180° en 180°. Verderop, bij wortels, heb je juist die andere hoeken nodig.</p>
<div data-uh-anim="pe-rondje"></div>
<p>Het getal 0 is een uitzondering. De afstand is 0, maar het heeft geen richting. arg(0) bestaat daarom niet.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar oefen je modulus en argument, ook links van de imaginaire as.'}]
  },
  'pe-terug':{
    snap:`<p>Laat vanaf het punt een lijn recht omlaag vallen op de reële as. Je krijgt een rechthoekige driehoek. De schuine zijde is r.</p>
<div data-uh-anim="pe-schaduw"></div>
<ul><li>a ligt <b>tegen</b> de hoek φ aan. Aanliggend hoort bij cos.</li><li>b ligt <b>tegenover</b> φ. Overstaand hoort bij sin.</li></ul>
<p>Neem r = 5 en φ = 20°:</p>
<p class="uh-som">a = 5 · cos 20° ≈ 4,70<br>b = 5 · sin 20° ≈ 1,71</p>
<p>Controleer met je ogen. 20° is een kleine hoek, dus het punt ligt ver naar rechts en een beetje omhoog. Klopt.</p>`,
    meer:`<p>Bij het zoeken van de hoek moest je opletten aan welke kant het punt ligt. Hier hoeft dat niet. cos en sin krijgen vanzelf het goede teken.</p>
<p>Neem r = 5 en φ = 110°. Dan is a = 5 · cos 110° ≈ −1,71 en b = 5 · sin 110° ≈ 4,70. De min bij a zegt al: links van de imaginaire as.</p>
<p>Zie je dat dit dezelfde getallen zijn als bij 20°, maar verwisseld en met een min? Dat komt doordat 110° precies een kwartslag verder is. Een kwartslag is keer i: (4,70 + 1,71i) · i = −1,71 + 4,70i.</p>
<div data-uh-anim="pe-kwartslag"></div>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar staat wanneer je sin en wanneer je cos gebruikt.'},{stap:'pe-afstand',tekst:'Stap: Afstand en hoek',waarom:'Dit is dezelfde omzetting, de andere kant op.'}]
  },
  'pe-radialen':{
    snap:`<p>Onthoud één ding: <b>π is een halve draai</b>, dus 180°. De rest volgt daaruit.</p>
<div data-uh-anim="pe-taart"></div>
<ol><li><b>Van graden naar π:</b> hoe vaak past de hoek in 180°? 20° past er 9 keer in. Dus 20° = π/9.</li><li><b>Van π naar graden:</b> vervang π door 180°. 2π/5 wordt 2 · 180° / 5 = 72°.</li></ol>
<p>Past de hoek niet mooi in 180°? Deel dan gewoon en vereenvoudig de breuk. 50° = 50/180 · π = 5π/18.</p>
<p>Let op je rekenmachine. Bij cos(π/9) moet hij op radialen staan, bij cos(20°) op graden.</p>`,
    meer:`<p>Waarom zo'n vreemd getal? 360 graden is een afspraak van mensen. Radialen horen bij de cirkel zelf. De hoek in radialen is de <b>lengte van de boog</b> op een cirkel met straal 1. Een hele cirkel met straal 1 is 2π lang, dus een hele draai is 2π.</p>
<div data-uh-anim="pe-touw"></div>
<p>Eén radiaal is ongeveer 57,3°: de hoek waarbij de boog precies even lang is als de straal.</p>
<p>In formules met e moet φ in radialen. De regel dat cos x de afgeleide is van sin x, geldt ook alleen in radialen. In graden zou er overal een extra factor π/180 bij komen.</p>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Handig als je het rekenen met hoeken wilt opfrissen.'}]
  },
  'pe-euler':{
    snap:`<p>Lees e^(iφ) als een opdracht: <b>begin bij 1 en draai φ over de cirkel</b>. Waar je uitkomt, dat getal is het.</p>
<div data-uh-anim="pe-baan"></div>
<p>Neem φ = 25°:</p>
<p class="uh-som">cos 25° ≈ 0,91 (zo ver naar rechts)<br>sin 25° ≈ 0,42 (zo ver omhoog)<br>het punt is dus ≈ 0,91 + 0,42i</p>
<p>De afstand tot 0 blijft altijd 1, want cos²φ + sin²φ = 1. Een grotere φ maakt het getal dus niet groter. Je draait alleen verder. Dat is heel anders dan bij e², e³ en e⁴ zonder i.</p>`,
    meer:`<p>Waarom draait een e-macht met i? Een gewone e-macht kun je opbouwen uit kleine stapjes: neem (1 + x/n)ⁿ met een heel grote n. Doe je dat met x = iφ, dan is elke vermenigvuldiging een klein stapje.</p>
<p>Keer i is een kwartslag. Daarom staat elk stapje haaks op de pijl vanaf 0. Wie steeds haaks op de pijl stapt, loopt een rondje.</p>
<div data-uh-anim="kleine-stapjes"></div>
<p>Met heel kleine stapjes is de route samen φ lang. Zo ver loop je dus over de cirkel, en dat is precies de hoek in radialen.</p>`,
    voorkennis:[{stap:'pe-terug',tekst:'Stap: Terug naar a + bi',waarom:'Met r = 1 is dat precies deze formule.'},{naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar zie je waarom keer i een kwartslag is.'}]
  },
  'pe-mooiste':{
    snap:`<p>Reken het rustig uit, stap voor stap.</p>
<ol><li>π is een halve draai, dus φ = 180°.</li><li>cos 180° = −1. Je staat helemaal links.</li><li>sin 180° = 0. Je staat niet hoger en niet lager dan de as.</li><li>Samen: −1 + 0i, en dat is gewoon −1.</li></ol>
<div data-uh-anim="pe-halverond"></div>
<p>Je hebt e dus niet 'π keer met zichzelf vermenigvuldigd'. Je bent een halve cirkel gaan lopen, van 1 naar −1.</p>
<p>Tel er 1 bij op en er staat 0. Zo krijg je de tweede vorm van de formule.</p>`,
    meer:`<p>De formule verbindt drie delen van de wiskunde die niets met elkaar te maken leken te hebben: e uit de groei, π uit de meetkunde en i uit de vergelijkingen.</p>
<p>Ga je na een hoek φ nog een hele ronde verder, dan sta je weer op dezelfde plek. Dus e^(i(φ + 2π)) = e^(iφ). Een gewone e-macht heeft dat niet: e^x geeft voor elk gewoon getal x iets anders.</p>
<p>Daardoor heeft 'de logaritme van een complex getal' niet één uitkomst, maar oneindig veel. Ze liggen steeds 2πi uit elkaar.</p>`,
    voorkennis:[{stap:'pe-euler',tekst:'Stap: e^(iφ)',waarom:'Daar staat wat de i in de macht doet.'},{stap:'pe-radialen',tekst:'Stap: Hoeken in π',waarom:'Daar staat waarom π een halve draai is.'}]
  },
  'pe-poolvorm':{
    snap:`<p>In z = r · e^(iφ) heeft elk stuk één taak:</p>
<ul><li><b>e^(iφ)</b> zorgt voor de richting. De lengte daarvan is altijd 1.</li><li><b>r</b> maakt die pijl langer of korter.</li></ul>
<div data-uh-anim="pe-rekken"></div>
<p>Neem weer 8 + 15i, met r = 17 en φ ≈ 61,9° ≈ 1,08 rad:</p>
<p class="uh-som">8 + 15i ≈ 17 · e^(i·1,08)</p>
<p>Controleer terug: 17 · cos 61,9° ≈ 8 en 17 · sin 61,9° ≈ 15. Er is dus geen nieuw getal ontstaan. Het is hetzelfde punt met een andere naam.</p>
<p>r is nooit negatief. Een min zit altijd in de hoek.</p>`,
    meer:`<p>Twee bewerkingen worden in poolvorm heel kort:</p>
<ul><li><b>Geconjugeerde.</b> Spiegelen in de reële as laat r gelijk en keert de hoek om: z̄ = r · e^(−iφ).</li><li><b>Eén gedeeld door z.</b> 1/z = (1/r) · e^(−iφ). Ook de hoek keert om, en de afstand wordt 1/r.</li></ul>
<div data-uh-anim="pe-omkeren"></div>
<p>Bij r = 1 zijn die twee gelijk. Op de eenheidscirkel is 1/z dus hetzelfde als z̄.</p>
<p>Voor optellen is de poolvorm juist onhandig. Daarvoor zet je de getallen eerst terug naar a + bi. Kies de vorm die bij de bewerking past.</p>`,
    voorkennis:[{stap:'pe-afstand',tekst:'Stap: Afstand en hoek',waarom:'Daar staat hoe je r en φ vindt.'}]
  },
  'pe-maal':{
    snap:`<p>Doe twee losse sommen. Meng ze niet.</p>
<p class="uh-som">2,5 · e^(i·20°) · 4 · e^(i·35°)<br>moduli: 2,5 × 4 = 10<br>hoeken: 20° + 35° = 55°<br>uitkomst: 10 · e^(i·55°)</p>
<div data-uh-anim="pe-maal"></div>
<p>Waarom keer én plus? Een hoek zit in de macht. Bij machten met hetzelfde grondtal tel je op: x² · x³ = x⁵. De moduli staan ervoor, en die vermenigvuldig je gewoon.</p>
<p>Delen is de weg terug: 10 · e^(i·55°) : 4 · e^(i·35°) = 2,5 · e^(i·20°). Dus delen en aftrekken.</p>`,
    meer:`<p>Met deze regel krijg je twee bekende formules cadeau. Schrijf e^(ia) · e^(ib) op twee manieren.</p>
<ol><li>Hoeken optellen: cos(a + b) + i · sin(a + b).</li><li>Haakjes uitwerken: (cos a + i sin a)(cos b + i sin b). Omdat i² = −1 geeft dat (cos a cos b − sin a sin b) + i(sin a cos b + cos a sin b).</li></ol>
<p>De reële delen moeten gelijk zijn, en de imaginaire ook:</p>
<p class="uh-som">cos(a + b) = cos a cos b − sin a sin b<br>sin(a + b) = sin a cos b + cos a sin b</p>
<p>Wie Euler kent, hoeft de optelformules dus niet uit het hoofd te leren.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar zie je in het vlak dat vermenigvuldigen draaien en rekken is.'}]
  },
  'pe-moivre':{
    snap:`<p>Een macht is steeds opnieuw vermenigvuldigen. Doe het één keer helemaal uitgeschreven:</p>
<p class="uh-som">(3 · e^(i·20°))⁴<br>moduli: 3 · 3 · 3 · 3 = 3⁴ = 81<br>hoeken: 20° + 20° + 20° + 20° = 4 · 20° = 80°<br>uitkomst: 81 · e^(i·80°)</p>
<div data-uh-anim="pe-waaier"></div>
<p>Daar gaat het vaak mis: de modulus gaat <b>tot de macht</b> 4, de hoek gaat <b>keer</b> 4. 3 · 4 = 12 is dus fout.</p>
<p>Wordt de hoek groter dan 360°, haal er dan hele rondes af. 7 × 80° = 560°, en 560° − 360° = 200°.</p>`,
    meer:`<p>Teken je z, z², z³, … dan zie je aan r wat er gebeurt:</p>
<ul><li>r groter dan 1: de punten draaien naar buiten, een spiraal.</li><li>r kleiner dan 1: ze draaien naar binnen, naar 0.</li><li>r = 1: ze blijven op de cirkel.</li></ul>
<div data-uh-anim="pe-spiraal"></div>
<p>Met n = 2 en r = 1 vind je weer twee formules. (cos φ + i sin φ)² is volgens De Moivre cos 2φ + i · sin 2φ. Werk je de haakjes uit, dan staat er cos²φ − sin²φ + 2i · sin φ cos φ. Dus cos 2φ = cos²φ − sin²φ en sin 2φ = 2 sin φ cos φ.</p>`,
    voorkennis:[{stap:'pe-maal',tekst:'Stap: Vermenigvuldigen',waarom:'Een macht is die stap een paar keer achter elkaar.'}]
  },
  'pe-drie':{
    snap:`<p>Worteltrekken is terugrekenen. Bij de derde macht gaat de hoek <b>keer 3</b>. Je zoekt dus hoeken die keer 3 op de goede plek uitkomen. Een hele ronde extra mag, want dan sta je op dezelfde plek.</p>
<p>Neem z³ = 64 · e^(i·135°). De modulus is ∛64 = 4. Voor de hoeken:</p>
<div data-uh-anim="drie-wijzers"></div>
<p>Je deelt dus drie keer door 3:</p>
<p class="uh-som">135° : 3 = 45°<br>(135° + 360°) : 3 = 165°<br>(135° + 720°) : 3 = 285°</p>
<p>Met nog een ronde erbij krijg je 405°. Dat is weer 45°. Na drie ben je dus klaar.</p>`,
    meer:`<p>Geloof je de tweede oplossing van z³ = 8 niet? Reken haar na zonder poolvorm. 2 · e^(i·2π/3) is in gewone vorm −1 + √3 · i.</p>
<p class="uh-som">(−1 + √3 i)² = 1 − 2√3 i − 3 = −2 − 2√3 i<br>(−2 − 2√3 i)(−1 + √3 i) = 2 − 2√3 i + 2√3 i + 6 = 8</p>
<p>De derde oplossing, −1 − √3 · i, is de geconjugeerde. Dat moet ook wel: z³ − 8 = 0 heeft alleen gewone getallen als coëfficiënten, en dan komen complexe oplossingen in paren.</p>`,
    voorkennis:[{stap:'pe-moivre',tekst:'Stap: De Moivre',waarom:'Daar staat waarom de hoek keer n gaat.'}]
  },
  'pe-nhoek':{
    snap:`<p>Zoek één oplossing en zet daarna steeds dezelfde stap. Neem z⁸ = 256 · e^(i·40°).</p>
<ol><li><b>Afstand:</b> de achtste-machtswortel van 256 is 2, want 2⁸ = 256.</li><li><b>Eerste hoek:</b> 40° : 8 = 5°.</li><li><b>Stap:</b> 360° : 8 = 45°.</li></ol>
<p class="uh-som">5°, 50°, 95°, 140°, 185°, 230°, 275°, 320°</p>
<div data-uh-anim="pe-stappen"></div>
<p>Nog een stap geeft 365°, en dat is weer 5°. Je hebt er dus precies acht.</p>
<p>Verwar de twee delingen niet. De eerste hoek hangt af van w. De stap hangt alleen af van n.</p>`,
    meer:`<p>Bij kleine n ziet de figuur er anders uit. Bij n = 2 liggen de oplossingen recht tegenover elkaar, 180° uit elkaar. Dat ken je: een getal heeft twee wortels, met plus en met min.</p>
<p>Waarom moet w ≠ 0 zijn? Alleen 0 heeft macht 0, dus zⁿ = 0 heeft één oplossing. Laat je w naar 0 gaan, dan krimpt de n-hoek tot één punt. De n oplossingen vallen dan samen.</p>
<p>Draai je w een heel rondje om 0, dan draait de n-hoek maar 1/n rondje. Elk hoekpunt schuift dan één plek op. De figuur ziet er weer precies hetzelfde uit.</p>
<div data-uh-anim="pe-meedraaien"></div>`,
    voorkennis:[{stap:'pe-drie',tekst:'Stap: Drie wortels',waarom:'Daar staat waarom een hele ronde extra een nieuwe oplossing geeft.'}]
  },
  'pe-eenheid':{
    snap:`<p>Neem zⁿ = 1 met n = 8. Je hebt maar twee vragen nodig:</p>
<ol><li><b>Waar begin ik?</b> Bij 1, want 1⁸ = 1. Hoek 0°.</li><li><b>Hoe ver is het naar de volgende?</b> 360° : 8 = 45°.</li></ol>
<p>Zet dan steeds een stap van 45°: 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°. De volgende is 360°, en daar begon je.</p>
<div data-uh-anim="pe-rond"></div>
<p>De modulus is altijd 1. Zou een punt verder weg liggen, dan werd het bij elke vermenigvuldiging nog verder weg, en nooit 1.</p>`,
    meer:`<p>Noem de eerste eenheidswortel na 1 even ω (omega): ω = e^(i·2π/n). Alle andere zijn machten van ω: 1, ω, ω², tot ωⁿ⁻¹. Eén getal levert dus de hele n-hoek.</p>
<p>Tel je ze allemaal op, dan krijg je <b>0</b> (vanaf n = 2). De punten liggen gelijk verdeeld om 0 en trekken even hard naar alle kanten.</p>
<div data-uh-anim="pe-touwtrekken"></div>
<p>Computers gebruiken dit de hele dag. Een geluid of foto wordt met eenheidswortels uit elkaar gehaald in trillingen (de Fouriertransformatie). Zo werkt ook het samenpersen van muziek.</p>`,
    voorkennis:[{stap:'pe-drie',tekst:'Stap: Drie wortels',waarom:'Daar staat waarom er meer dan één oplossing is.'}]
  },
  vervolg:[
    {naar:'complexe-vergelijkingen.html',tekst:'Vergelijkingen met complexe oplossingen',waarom:'De abc-formule als de discriminant negatief is.'},
    {naar:'../natuurkunde/quantummechanicalab.html',tekst:'Quantummechanica',waarom:'In dat vak zijn golffuncties vaak complexe getallen in poolvorm.'}
  ]
};
