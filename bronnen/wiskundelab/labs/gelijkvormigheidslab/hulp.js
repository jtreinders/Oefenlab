/* Gelijkvormigheid — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met eenentwintig animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const GELIJKANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,punt,boog,pijl,draai,loop,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',GRIJS='#8a94a6';
  const op=(p,v)=>p.map(([x,y])=>[x+v[0],y+v[1]]),tus=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],heel=v=>nl(v,Number.isInteger(+v.toFixed(3))?0:1);
  const dik=(a,b,k,o)=>L(...a,...b,{k,d:6,o}),naam=(p,t,dx,dy,k=INKT)=>T(p[0]+dx,p[1]+dy,t,{m:16,k});
  const blokje=(x,y,m,i,j,k,kl=1,o=1)=>{const d=m*.38,X=x+i*m+k*d,Y=y-j*m-k*d;return o<=0?'':`<g opacity="${o.toFixed(2)}">`+V([[X,Y-m],[X+d,Y-m-d],[X+m+d,Y-m-d],[X+m,Y-m]],{k:'#e1edf9',d:1.2})+V([[X+m,Y],[X+m+d,Y-d],[X+m+d,Y-m-d],[X+m,Y-m]],{k:'#b9c9ee',d:1.2})+R(X,Y-m,m,m,{k:kl,d:1.2})+'</g>';};

  /* Een foto vergroten: aan de hoek slepen (gelijkvormig) of alleen aan de zijkant (uitgerekt). */
  uit.foto=[[1,1],[2,2],[2,1]];
  zet('gv-foto',maak({naam:'Een foto wordt twee keer zo groot en daarna alleen uitgerekt',hoog:206,scenes:[
    ['Een foto op je telefoon: 3 breed en 2 hoog.',{b:1,h:1}],
    ['Sleep aan de hoek. Breedte én hoogte worden 2 keer zo groot: 6 bij 4. De vorm blijft gelijk. Dit is gelijkvormig.',{b:2,h:2}],
    ['Trek je alleen aan de zijkant, dan is hij 6 bij 2. Het gezicht wordt plat. Dit is niet gelijkvormig.',{h:1}]],
  teken:s=>{const w=90*s.b,h=60*s.h,x=70,y=170;return R(x,y-h,w,h,{k:'licht',d:3})+`<ellipse cx="${(x+w/2).toFixed(1)}" cy="${(y-h/2).toFixed(1)}" rx="${(w*.24).toFixed(1)}" ry="${(h*.38).toFixed(1)}" fill="#f4b03c" stroke="${INKT}" stroke-width="2"/>`+[.42,.58].map(q=>`<ellipse cx="${(x+w*q).toFixed(1)}" cy="${(y-h*.58).toFixed(1)}" rx="${(w*.022).toFixed(1)}" ry="${(h*.045).toFixed(1)}" fill="${INKT}"/>`).join('')
      +lijnpad(Array.from({length:13},(_,i)=>{const g=(200+140*i/12)*Math.PI/180;return [x+w/2+w*.12*Math.cos(g),y-h*.45-h*.16*Math.sin(g)];}),{d:2.5})+T(x+w/2,y+24,heel(3*s.b),{k:ROOD})+T(x-18,y-h/2+5,heel(2*s.h),{k:ROOD})+(s.b>1.02?C(x+w,s.h>1.02?y-h:y-h/2,7,{k:2}):'');}}));

  /* De factor 4,5 : 3 = 1,5 rekt elke zijde even veel uit. */
  uit.factor={f:4.5/3,tweede:4*4.5/3};
  zet('gv-factor',maak({naam:'Stroken van 3 en 4 hokjes worden met factor 1,5 uitgerekt tot 4,5 en 6',hoog:190,scenes:[
    ['Een zijde van 3 en een zijde van 4 in de kleine figuur.',{f:1,p:0}],
    ['In de grote figuur is de eerste zijde 4,5. Deel nieuw door oud: 4,5 : 3 = 1,5. Elk hokje wordt 1,5 keer zo lang.',{f:1.5,p:0}],
    ['De andere zijde krijgt dezelfde factor: 4 × 1,5 = 6.',{p:1}]],
  teken:s=>{const w=36,st=(y,n,f,k,t)=>rij(n,i=>R(20+i*w*f,y,w*f,30,{k}))+T(26+n*w*f,y+22,t,{m:18,a:'start'}),g=1+(s.f-1)*s.p;
    return T(20,18,'eerste zijde',{m:14,a:'start'})+st(28,3,s.f,1,heel(3*s.f))+T(20,104,'andere zijde',{m:14,a:'start'})+st(114,4,g,2,heel(4*g))+(s.f>1?T(180,178,'factor '+nl(s.f,1),{k:ROOD}):'');}}));

  /* Verhoudingstabel 3 | 2 en 12 | x: de twee kruisproducten. */
  uit.kruis={links:3*8,rechts:2*12};
  zet('gv-kruis',maak({naam:'In een verhoudingstabel lichten de twee schuine lijnen na elkaar op',hoog:204,scenes:[
    ['3 pennen kosten € 2. Wat kosten 12 pennen? Zet het in een tabel.',{a:0,b:0,e:0}],
    ['Volg de ene schuine lijn: 3 en x. Dat geeft 3 · x.',{a:1}],
    ['Volg de andere schuine lijn: 2 en 12. Dat geeft 2 · 12 = 24.',{b:1}],
    ['De twee uitkomsten zijn gelijk: 3 · x = 24, dus x = 8. Dat klopt: 4 keer zo veel pennen kosten 4 keer zo veel.',{e:1}]],
  teken:s=>{const vak=(x,y,t,k)=>R(x,y,84,48,{k})+T(x+42,y+31,t,{m:20}),li=(x1,y1,x2,y2,k,u)=>u>0?L(x1,y1,x1+(x2-x1)*u,y1+(y2-y1)*u,{k,d:5,o:.75}):'';
    return T(68,54,'pennen',{m:14})+T(68,114,'euro',{m:14})+vak(110,24,'3',s.a>.5?1:0)+vak(216,24,'12',s.b>.5?2:0)+vak(110,84,'2',s.b>.5?2:0)+vak(216,84,s.e>.5?'8':'x',s.a>.5?1:0)+li(174,62,238,96,VAK,s.a)+li(174,96,238,62,BRUIN,s.b)
      +(s.a>0?T(100,164,'3 · x',{m:20,k:VAK,o:s.a}):'')+(s.b>0?T(256,164,'2 · 12 = 24',{m:20,k:BRUIN,o:s.b}):'')+(s.e>0?T(154,164,'=',{m:20,o:s.e})+T(180,194,'x = 24 : 3 = 8',{m:18,k:ROOD,o:s.e}):'');}}));

  /* Een schaar: de hoeken tegenover elkaar gaan samen open en dicht. */
  zet('gv-schaar',maak({naam:'Een schaar gaat open en dicht; de hoek bij de bladen en de hoek bij de handvatten blijven gelijk',hoog:200,scenes:[
    ['Een schaar bestaat uit twee rechte lijnen die elkaar kruisen. Hij staat nu 40° open.',{h:40}],
    ['Doe hem verder open. De handvatten gaan net zo ver uit elkaar als de bladen: allebei 80°.',{h:80}],
    ['Knip hem dicht. Beide hoeken worden 24°. Ze liggen tegenover elkaar en zijn altijd gelijk.',{h:24}]],
  teken:s=>{const S=[190,100],a=s.h/2,been=h=>L(...pk(...S,126,h),...pk(...S,96,h+180),{d:8,k:GRIJS})+C(...pk(...S,110,h+180),16,{k:'none',r:VAK,d:6});
    return punt(...S,52,-a,a,{k:1})+punt(...S,52,180-a,180+a,{k:1})+been(a)+been(-a)+C(...S,6,{k:0})+T(S[0]+74,S[1]+5,nl(s.h)+'°',{k:ROOD})+T(S[0]-70,S[1]+5,nl(s.h)+'°',{k:ROOD});}}));

  /* Twee evenwijdige lijnen met een snijlijn van 60°. F: schuiven langs de snijlijn. Z: een halve draai om het midden. */
  const P=[206,56],Q=[206-94/Math.tan(Math.PI/3),150],lijnen=()=>L(20,P[1],340,P[1],{d:3})+L(20,Q[1],340,Q[1],{d:3})+L(...pk(...P,46,60),...pk(...Q,46,240),{d:3,k:VAK});
  const wig=(M,a,b)=>[M,...Array.from({length:16},(_,i)=>pk(...M,40,a+(b-a)*i/15))];
  uit.fz={P,Q,helling:Math.atan2(Q[1]-P[1],P[0]-Q[0])*180/Math.PI};
  zet('gv-fschuif',maak({naam:'Een hoek schuift langs de snijlijn van het bovenste naar het onderste snijpunt en past precies',hoog:206,scenes:[
    ['Twee evenwijdige lijnen en een schuine lijn erdoorheen. Kijk naar deze hoek van 60° bij het bovenste snijpunt.',{u:0}],
    ['Schuif de hoek langs de schuine lijn naar beneden. Hij draait niet mee, want de lijnen lopen even schuin.',{u:.55}],
    ['Bij het onderste snijpunt past hij precies. Dezelfde plek, dezelfde hoek: ook 60°.',{u:1}]],
  teken:s=>V(wig(P,0,60),{k:'licht'})+lijnen()+V(op(wig(P,0,60),[(Q[0]-P[0])*s.u,(Q[1]-P[1])*s.u]),{k:2,o:.9})+T(...tus([P[0]+58,P[1]-12],[Q[0]+58,Q[1]-12],s.u),'60°',{k:ROOD})}));
  zet('gv-zdraai',maak({naam:'Een hoek draait een halve slag om het midden van de snijlijn en past precies bij de andere hoek',hoog:206,scenes:[
    ['Kijk nu tussen de twee lijnen, naar de hoek links van de schuine lijn. Hij is 60°.',{h:0}],
    ['Zet een speld in het midden tussen de snijpunten. Draai de hoek een halve slag om die speld.',{h:90}],
    ['Hij past precies bij het andere snijpunt, aan de andere kant van de lijn. Ook 60°. Samen zie je een Z.',{h:180}]],
  teken:s=>{const M=tus(P,Q,.5);return V(wig(P,180,240),{k:'licht'})+lijnen()+(s.h>170?lijnpad([[P[0]-90,P[1]],P,Q,[Q[0]+90,Q[1]]],{k:ROOD,d:5,o:klem((s.h-170)/10)}):'')+V(draai(wig(P,180,240),M,s.h),{k:2,o:.9})+C(...M,6,{k:ROOD});}}));

  /* Zandloper: de bovenste driehoek een halve slag om S draaien, dan ligt hij in de onderste. Factor 1,5. */
  const Z=uit.zandloper={S:[180,86],f:1.5};Z.A=[Z.S[0]-62,Z.S[1]-58];Z.B=[Z.S[0]+44,Z.S[1]-58];Z.C=[Z.S[0]+62*Z.f,Z.S[1]+58*Z.f];Z.D=[Z.S[0]-44*Z.f,Z.S[1]+58*Z.f];
  zet('gv-zandloper',maak({naam:'De bovenste driehoek van de zandloper draait een halve slag om S en ligt dan in de onderste',hoog:206,scenes:[
    ['Een zandloper: boven driehoek SAB, onder driehoek SCD. Welke zijden horen bij elkaar?',{h:0}],
    ['Draai de bovenste driehoek een halve slag om punt S.',{h:180}],
    ['A ligt nu op de lijn naar C, en B op de lijn naar D. Dus SA hoort bij SC, SB bij SD en AB bij CD.',{z:1}]],
  teken:s=>{const t=draai([Z.S,Z.A,Z.B],Z.S,s.h);return V([Z.S,Z.C,Z.D],{k:'licht',d:3})+V([Z.S,Z.A,Z.B],{k:'none',s:1,r:GRIJS})+V(t,{k:2,o:.9})+(s.z>0?dik(t[0],t[1],ROOD,s.z)+L(...t[1],...Z.C,{k:ROOD,s:1,d:4,o:s.z}):'')
      +naam(Z.A,'A',-12,0,s.h>90?GRIJS:INKT)+naam(Z.B,'B',12,0,s.h>90?GRIJS:INKT)+naam(Z.S,'S',s.h>90?-18:-16,6)+naam(Z.C,'C',14,8)+naam(Z.D,'D',-14,8)+(s.h>170?naam(t[1],'A',16,4,ROOD)+naam(t[2],'B',-14,4,ROOD):'');}}));

  /* Snavel: de kleine driehoek uit de grote schuiven. Dan zie je dat AD bij de hele AB hoort. */
  const A=[118,22],B=[34,178],CC=[218,178],D=tus(A,B,.5),E=tus(A,CC,.5);uit.snavel={A,B,C:CC,D,E};
  zet('gv-los',maak({naam:'De kleine driehoek schuift uit de snavel; AD hoort bij de hele zijde AB',hoog:210,scenes:[
    ['In de snavel zitten twee driehoeken over elkaar: klein ADE en groot ABC.',{u:0,a:0,b:0}],
    ['Schuif de kleine eruit. Nu zie je ze los van elkaar.',{u:1}],
    ['AD is de hele linkerzijde van de kleine. Die hoort dus bij de hele linkerzijde van de grote: AB.',{a:1}],
    ['DB is maar een los stukje. Het is geen zijde van een van de driehoeken. Reken eerst AB = AD + DB uit.',{b:1}]],
  teken:s=>{const v=[172*s.u,0],k=op([A,D,E],v);return V([A,B,CC],{k:'licht',d:3})+(s.u>0?L(...D,...E,{s:1,k:GRIJS}):'')+V(k,{k:2,d:3})+(s.a>0?dik(k[0],k[1],ROOD,s.a)+dik(A,B,ROOD,s.a*(1-s.b*.75)):'')+(s.b>0?dik(D,B,BRUIN,s.b)+T((D[0]+B[0])/2-20,(D[1]+B[1])/2,'DB',{k:BRUIN,o:s.b}):'')
      +naam(A,'A',s.u>.5?0:0,-6)+naam(B,'B',-12,12)+naam(CC,'C',14,12)+naam(k[1],'D',-13,6)+naam(k[2],'E',13,6)+(s.u>.5?naam(k[0],'A',0,-6):'');}}));

  /* x : (x + 6) = 2 : 5 geeft 5x = 2x + 12: twee even lange stroken. */
  const ST=uit.strook={x:4};
  zet('gv-strook',maak({naam:'Twee even lange stroken: vijf keer x en twee keer x plus 12; twee x-en gaan weg',hoog:178,scenes:[
    ['Stel AD = x, DB = 6, DE = 2 en BC = 5. Dan is x : (x + 6) = 2 : 5. Kruislings: 5x = 2x + 12. Twee even lange stroken.',{w:0,d:0}],
    ['Haal bij allebei twee stukken x weg. Ze blijven even lang.',{w:1}],
    ['Er blijft 3x = 12 over. Eén stuk is dus 12 : 3 = 4. AD = 4.',{d:1}]],
  teken:s=>{const w=60,o=1-s.w*.9;return rij(5,i=>R(30+i*w,26,w,42,{k:1,o:i<2?o:1})+T(60+i*w,53,s.d>.5&&i>1?'4':'x',{m:20,o:i<2?o:1}))+rij(2,i=>R(30+i*w,90,w,42,{k:1,o})+T(60+i*w,117,'x',{m:20,o}))+R(150,90,180,42,{k:2})+(s.d>0?L(210,90,210,132,{s:1,o:s.d})+L(270,90,270,132,{s:1,o:s.d}):'')+(s.d>.5?rij(3,i=>T(180+i*w,117,'4',{m:20})):T(240,117,'12',{m:20}))
      +T(180,166,s.w>.5?(s.d>.5?'x = 4':'3x = 12'):'5x = 2x + 12',{m:20,k:ROOD});}}));

  /* Hoeken 50°, 60° en 70° afscheuren en naast elkaar leggen: samen een rechte lijn. */
  const HO=uit.hoeken={a:50,b:60};HO.c=180-HO.a-HO.b;
  zet('gv-hoeken',maak({naam:'De drie hoeken van een driehoek worden afgescheurd en vormen samen een rechte lijn',hoog:196,scenes:[
    ['Je weet twee hoeken: 50° en 60°. De derde weet je nog niet.',{u:0,w:0}],
    ['Scheur de drie hoeken af en leg ze tegen elkaar. Ze vormen samen een rechte lijn: 180°.',{u:1}],
    ['Voor de derde blijft 180 − 50 − 60 = 70° over. Elke driehoek met 50° en 60° heeft dus ook 70°: dezelfde vorm.',{w:1}]],
  teken:s=>{const a=[24,160],b=[176,160],g=Math.PI/180,h=152/(1/Math.tan(HO.a*g)+1/Math.tan(HO.b*g)),c=[24+h/Math.tan(HO.a*g),160-h],O=[276,160],w=(M,van,naar,m,k,t)=>{const p=tus(M,O,s.u),d=van+(naar-van)*s.u;return punt(...p,44,d,d+m,{k})+T(...pk(p[0],p[1]+5,29,d+m/2),t,{m:14});};
      return V([a,b,c],{k:'licht',d:2.5,s:s.u>.02})+L(212,160,340,160,{k:GRIJS,d:2})+w(a,0,0,HO.a,1,'50°')+w(c,180+HO.a,HO.a,HO.c,2,s.w>.5?'70°':'?')+w(b,180-HO.b,180-HO.b,HO.b,3,'60°')+(s.u>.9?T(276,186,'samen 180°',{m:15,k:ROOD}):'');}}));

  /* △KLM ~ △PQR: de volgorde van de letters koppelt de hoeken. */
  const K=[[30,168],[150,168]],kl=(()=>{const g=Math.PI/180,h=120/(1/Math.tan(50*g)+1/Math.tan(65*g));return [K[0],K[1],[30+h/Math.tan(50*g),168-h]];})();
  const pq=draai(kl.map(([x,y])=>[262+(x-90)*.72,122+(y-120)*.72]),[262,122],130);uit.letters={kl,pq};
  zet('gv-letters',maak({naam:'Bij △KLM ~ △PQR lichten de gelijke hoeken per paar op: K en P, L en Q, M en R',hoog:206,scenes:[
    ['Er staat △KLM ~ △PQR. De tweede driehoek ligt gedraaid. Wat hoort bij wat?',{n:0}],
    ['Lees de letters op volgorde. De eerste letters horen bij elkaar: hoek K is gelijk aan hoek P.',{n:1}],
    ['Zo ook de tweede en de derde: L bij Q en M bij R.',{n:3}],
    ['Nu ook de zijden: KL zijn letter 1 en 2, dus daar hoort PQ bij. Je hoeft de tekening niet te draaien.',{z:1}]],
  teken:s=>{const w=(d,i,r)=>{const a=d[i],b=d[(i+1)%3],c=d[(i+2)%3],h=q=>Math.atan2(a[1]-q[1],q[0]-a[0])*180/Math.PI;let x=h(b),y=h(c);let v=((y-x)%360+360)%360;if(v>180){x=y;v=360-v;}return punt(...a,r,x,x+v,{k:i+1,o:klem(s.n-i)});},uitw=(d,i,t)=>{const m=[(d[0][0]+d[1][0]+d[2][0])/3,(d[0][1]+d[1][1]+d[2][1])/3],l=Math.hypot(d[i][0]-m[0],d[i][1]-m[1]);return T(d[i][0]+(d[i][0]-m[0])/l*14,d[i][1]+(d[i][1]-m[1])/l*14+6,t);};
    const titel=['K','L','M'],twee=['P','Q','R'];return V(kl,{k:0,d:3})+V(pq,{k:0,d:3})+[0,1,2].map(i=>s.n>i?w(kl,i,26)+w(pq,i,22):'').join('')+(s.z>0?dik(kl[0],kl[1],ROOD,s.z)+dik(pq[0],pq[1],ROOD,s.z):'')+titel.map((t,i)=>uitw(kl,i,t)+uitw(pq,i,twee[i])).join('')
      +T(92,28,'△',{m:20})+T(196,28,'△',{m:20})+T(172,28,'~',{m:20})+titel.map((t,i)=>(s.n>i+.5?R(102+i*18,10,17,24,{k:i+1,d:1}):'')+T(110+i*18,28,t,{m:18})).join('')+twee.map((t,i)=>(s.n>i+.5?R(206+i*18,10,17,24,{k:i+1,d:1}):'')+T(214+i*18,28,t,{m:18})).join('');}}));

  /* Een bewijs als brug: elke plank (stap) rust op een paal (reden). */
  zet('gv-brug',maak({naam:'Een brug van drie planken op drie palen; zonder de middelste paal zakt de brug in',hoog:206,scenes:[
    ['Een bewijs is een brug van wat je weet naar wat je wilt laten zien. Elke plank is een stap.',{p:0,v:0}],
    ['Onder elke plank staat een paal: de reden. Gegeven, Z-hoeken, het kenmerk hh.',{p:3}],
    ['Haal je één reden weg, dan valt die plank in het water. Je komt niet meer bij de conclusie.',{v:1}]],
  teken:s=>R(0,176,360,30,{k:'licht',r:false})+[['AB ∥ CD','gegeven'],['∠A = ∠C','Z-hoeken'],['△ ~ △','hh']].map(([t,r],i)=>{const x=22+108*i,o=klem(s.p-i),val=i===1?s.v:0,y=66+86*val,h=i===1?-14*val:0,p=i===1?o*(1-s.v):o;
      return (p>0?R(x+38,92+(1-p)*84,24,Math.max(1,84*p),{k:2,o:p})+T(x+50,146,r,{m:15,o:p}):'')+`<g transform="rotate(${(-h).toFixed(1)} ${x+50} ${(y+13).toFixed(1)})">`+R(x,y,102,26,{k:1})+T(x+51,y+19,t,{m:15})+'</g>';}).join('')}));

  /* Schaal 1 : 50 000: 1 cm op de kaart is 500 m, dus 4 cm is 2 km. */
  const SC=uit.schaal={cm:4,schaal:50000};SC.meter=SC.schaal/100;SC.km=SC.cm*SC.schaal/100000;
  zet('gv-schaal',maak({naam:'Een fietstocht van 4 cm op de kaart; elke centimeter staat voor 500 meter',hoog:186,scenes:[
    ['Op een kaart met schaal 1 : 50 000 is een weg 4 cm lang.',{t:0,n:0}],
    ['1 cm op de kaart is 50 000 cm in het echt. Haal twee nullen weg: dat is 500 meter.',{t:1,n:1}],
    ['Fiets verder: 4 keer 500 meter is 2000 meter. Dat is 2 km.',{t:4,n:4}]],
  teken:s=>{const X=v=>32+74*v;return R(16,20,328,150,{k:'licht',d:2})+L(X(0),78,X(4),78,{d:9,k:'#fff'})+L(X(0),78,X(4),78,{d:3,k:GRIJS})+rij(5,i=>L(X(i),68,X(i),88,{d:2.5})+T(X(i),108,i,{m:14}))+T(X(4)-4,128,'cm op de kaart',{m:14,a:'end'})+rij(4,i=>s.n>i?R(X(i)+2,134,70,28,{k:2,o:klem(s.n-i)})+T(X(i+.5),153,'500 m',{m:15,o:klem(s.n-i)}):'')
      +C(X(s.t)-8,66,7,{k:'none',d:2.5})+C(X(s.t)+10,66,7,{k:'none',d:2.5})+lijnpad([[X(s.t)-8,66],[X(s.t)-3,54],[X(s.t)+7,54],[X(s.t)+10,66]],{k:ROOD})+C(X(s.t),42,5,{k:2})+T(180,16,'schaal 1 : 50 000',{m:14});}}));

  /* Een foto van 3 bij 2 tegels met factor 2: 2 keer zo breed én 2 keer zo hoog. */
  uit.opp=[6,12,24];
  zet('gv-tegels',maak({naam:'Een rechthoek van 6 tegels wordt eerst twee keer zo breed en dan twee keer zo hoog: 24 tegels',hoog:210,scenes:[
    ['Een rechthoek van 3 bij 2 tegels: 6 tegels.',{b:1,h:1}],
    ['Vergroot met factor 2. Eerst wordt hij twee keer zo breed: 12 tegels.',{b:2}],
    ['Maar hij wordt ook twee keer zo hoog: 24 tegels. Dat is 2 · 2 = 4 keer zo veel als eerst.',{h:2}]],
  teken:s=>{const m=38;return rij(2,j=>rij(2,i=>{const o=klem(Math.min(i?s.b-1:1,j?s.h-1:1));return o<=0?'':rij(6,q=>R(20+(i*3+q%3)*m,180-(j*2+Math.floor(q/3)+1)*m,m,m,{k:i+j?2:1,d:1.4,o}))+V([[20+i*3*m,180-j*2*m],[20+(i+1)*3*m,180-j*2*m],[20+(i+1)*3*m,180-(j+1)*2*m],[20+i*3*m,180-(j+1)*2*m]],{k:'none',d:3.5,o});}))+T(304,96,6*Math.round(s.b)*Math.round(s.h),{m:32,k:VAK})+T(304,118,'tegels',{m:14});}}));

  /* Factor 3 in drie richtingen: rij van 3, laag van 9, kubus van 27. */
  uit.inhoud=[1,3,9,27];
  zet('gv-kubus',maak({naam:'Eén blokje wordt een rij van 3, een laag van 9 en een kubus van 27',hoog:214,scenes:[
    ['Eén blokje. Vergroot het met factor 3.',{n:0}],
    ['3 keer zo lang: een rij van 3 blokjes.',{n:1}],
    ['Ook 3 keer zo diep: een laag van 3 · 3 = 9 blokjes.',{n:2}],
    ['En 3 keer zo hoog: drie lagen. Dat is 3 · 3 · 3 = 27 blokjes.',{n:3}]],
  teken:s=>{const u=[klem(s.n),klem(s.n-1),klem(s.n-2)];return [2,1,0].map(k=>rij(3,j=>rij(3,i=>blokje(24,192,42,i,j,k,i+j+k?2:1,(i?u[0]:1)*(k?u[1]:1)*(j?u[2]:1))))).join('')+T(292,100,3**Math.round(s.n),{m:34,k:VAK})+T(292,122,Math.round(s.n)?'blokjes':'blokje',{m:14});}}));

  /* Buitenkant per blokje inhoud: 6 bij ribbe 1, 3 bij ribbe 2. */
  const MU=uit.muis={per:r=>6*r*r/r**3};
  zet('gv-muis',maak({naam:'Een klein en een groot blok: het kleine heeft per blokje twee keer zo veel buitenkant',hoog:214,scenes:[
    ['Een klein dier als blokje: 1 blokje lijf en 6 vlakjes huid.',{g:0,b:0}],
    ['Een dier dat 2 keer zo groot is: 8 blokjes lijf, maar 4 · 6 = 24 vlakjes huid.',{g:1}],
    ['Deel de huid eerlijk over het lijf. Het kleine dier heeft 6 vlakjes per blokje, het grote maar 24 : 8 = 3.',{b:1}]],
  teken:s=>blokje(50,130,44,0,0,0,2)+T(78,154,'lijf 1, huid 6',{m:14})+(s.g>0?`<g opacity="${s.g.toFixed(2)}">`+[1,0].map(k=>rij(2,j=>rij(2,i=>blokje(200,130,44,i,j,k,1)))).join('')+T(262,154,'lijf 8, huid 24',{m:14})+'</g>':'')
      +(s.b>0?rij(6,i=>R(28+i*17,170,16,16,{k:2,d:1.2,o:s.b}))+rij(3,i=>R(236+i*17,170,16,16,{k:1,d:1.2,o:s.b}))+T(180,206,'huid per blokje lijf',{m:14,k:ROOD,o:s.b}):'')}));

  /* Piramide: het zijvlak TAB eruit tillen en plat leggen. */
  const pi={T:[104,26],A:[24,140],B:[122,176],C:[186,138],D:[96,112]},plat={T:[276,34],A:[212,166],B:[340,166]},h=.45;
  zet('gv-zijvlak',maak({naam:'Het voorvlak van een piramide komt los en ligt daarna plat als snavel',hoog:206,scenes:[
    ['Een piramide met een plak PQRS erin, evenwijdig aan de bodem. Zoek één plat vlak: het voorvlak TAB.',{u:0}],
    ['Til dat voorvlak eruit en leg het plat neer.',{u:1}],
    ['Nu zie je een gewone snavel: PQ loopt evenwijdig aan AB. Daar kun je in rekenen.',{z:1}]],
  teken:s=>{const m=k=>tus(pi[k],plat[k],s.u),t=m('T'),a=m('A'),b=m('B'),p=tus(t,a,h),q=tus(t,b,h),v=k=>tus(pi.T,pi[k],h),ps=['A','B','C','D'].map(v);
    return L(...pi.D,...pi.A,{s:1,k:GRIJS})+L(...pi.D,...pi.C,{s:1,k:GRIJS})+L(...pi.D,...pi.T,{s:1,k:GRIJS})+V(ps,{k:'licht',d:1.5})+L(...pi.A,...pi.B)+L(...pi.B,...pi.C)+L(...pi.T,...pi.A)+L(...pi.T,...pi.B)+L(...pi.T,...pi.C)+V([t,a,b],{k:1,d:3,o:.85})+L(...p,...q,{k:s.z>.5?ROOD:INKT,d:s.z>.5?5:3})+(s.z>.5?L(...a,...b,{k:ROOD,d:5}):'')
      +naam(t,'T',0,-7)+naam(a,'A',-10,16)+naam(b,'B',10,18)+naam(p,'P',-13,2)+naam(q,'Q',14,2)+naam(pi.C,'C',12,8);}}));

  /* Middenparallel: het topdriehoekje past twee keer op de basis. */
  const mA=[34,182],mB=[326,182],mC=[142,30],mP=tus(mA,mC,.5),mQ=tus(mB,mC,.5),mM=tus(mA,mB,.5);uit.midden={A:mA,B:mB,C:mC,P:mP,Q:mQ};
  zet('gv-vier',maak({naam:'Het kleine topdriehoekje schuift twee keer omlaag en past precies twee keer op AB',hoog:210,scenes:[
    ['P en Q zijn de middens. Kijk naar het kleine driehoekje bovenin, met PQ als onderkant.',{a:0,b:0}],
    ['Schuif het langs de linkerzijde naar beneden. PQ ligt nu op de linkerhelft van AB.',{a:1}],
    ['Schuif het langs de rechterzijde. PQ past precies op de andere helft. AB is dus twee keer PQ.',{b:1}]],
  teken:s=>V([mA,mB,mC],{k:0,d:3})+V([mC,mP,mQ],{k:1,d:2.5})+(s.a>0?V(op([mC,mP,mQ],[(mA[0]-mP[0])*s.a,(mA[1]-mP[1])*s.a]),{k:2,o:.85,d:2.5}):'')+(s.b>0?V(op([mC,mP,mQ],[(mB[0]-mQ[0])*s.b,(mB[1]-mQ[1])*s.b]),{k:3,o:.85,d:2.5}):'')+naam(mA,'A',-14,10)+naam(mB,'B',14,10)+naam(mC,'C',0,-7)+naam(mP,'P',-14,2)+naam(mQ,'Q',14,2)}));

  /* Zwaartelijnen: langs elke zwaartelijn balanceert een kartonnen driehoek; ze kruisen in Z. */
  const zA=[44,178],zB=[310,178],zC=[214,34],zZ=[(zA[0]+zB[0]+zC[0])/3,(zA[1]+zB[1]+zC[1])/3];uit.zwaar={A:zA,B:zB,C:zC,Z:zZ};
  zet('gv-balans',maak({naam:'Een kartonnen driehoek balanceert langs elke zwaartelijn; waar ze kruisen kan hij op één punt liggen',hoog:210,scenes:[
    ['Knip een driehoek uit karton. Leg hem op de rand van een liniaal, langs een zwaartelijn. Hij kantelt niet: aan beide kanten ligt even veel karton.',{n:1,z:0}],
    ['Dat lukt ook langs de tweede en de derde zwaartelijn.',{n:3}],
    ['Ze kruisen elkaar in één punt: Z. Zet daar een potloodpunt onder en de hele driehoek blijft liggen. Vandaar de naam zwaartepunt.',{z:1}]],
  teken:s=>{const l=(a,b,c,i)=>{const o=klem(s.n-i),m=tus(b,c,.5),d=[a[0]+(a[0]-m[0])*.1,a[1]+(a[1]-m[1])*.1],e=[m[0]+(m[0]-a[0])*.1,m[1]+(m[1]-a[1])*.1];return o<=0?'':L(...d,...e,{k:GRIJS,d:s.z>.5?2:7,o:o*(i<s.n-1.01?.55:.8)})+L(...a,...m,{k:VAK,d:2.5,o})+C(...m,4,{k:VAK,r:false,o});};
    return V([zA,zB,zC],{k:'#f3dfbd',d:3})+l(zC,zA,zB,0)+l(zA,zB,zC,1)+l(zB,zA,zC,2)+(s.z>0?C(...zZ,9,{k:2,o:s.z})+T(zZ[0]+20,zZ[1]+16,'Z',{k:ROOD,o:s.z}):'')+naam(zA,'A',-12,12)+naam(zB,'B',12,12)+naam(zC,'C',12,-4);}}));

  /* CM = 15 in drie gelijke stukken van 5: Z ligt na twee stukken. */
  uit.drie={CM:15,CZ:15*2/3,ZM:15/3};
  const zM=tus(zA,zB,.5);
  zet('gv-drie',maak({naam:'De zwaartelijn van 15 wordt in drie stukken van 5 verdeeld; Z ligt na twee stukken',hoog:210,scenes:[
    ['Zwaartelijn CM is 15 lang. Waar ligt Z?',{d:0,z:0}],
    ['Verdeel CM in drie gelijke stukken: 15 : 3 = 5.',{d:1}],
    ['Vanaf hoekpunt C tel je twee stukken: CZ = 10. Tot het midden M blijft er één over: ZM = 5.',{z:1}]],
  teken:s=>{const q=[0,1,2,3].map(i=>tus(zC,zM,i/3));return V([zA,zB,zC],{k:'licht',d:3})+L(...zC,...zM,{k:VAK,d:5})+(s.d>0?q.map(p=>C(...p,5,{k:0,o:s.d})).join('')+(s.z>.5?'':[0,1,2].map(i=>T((q[i][0]+q[i+1][0])/2+16,(q[i][1]+q[i+1][1])/2+6,'5',{k:VAK,o:s.d})).join('')):T((zC[0]+zM[0])/2+20,110,'15',{k:VAK}))
      +(s.z>0?L(...q[0],...q[2],{k:ROOD,d:7,o:s.z})+L(...q[2],...q[3],{k:BRUIN,d:7,o:s.z})+T(q[1][0]+22,q[1][1]+6,'10',{k:ROOD,o:s.z})+T((q[2][0]+q[3][0])/2+18,(q[2][1]+q[3][1])/2+6,'5',{k:BRUIN,o:s.z})+C(...q[2],7,{k:2})+T(q[2][0]-18,q[2][1]+4,'Z',{o:s.z}):'')+naam(zA,'A',-12,12)+naam(zB,'B',12,12)+naam(zC,'C',12,-4)+naam(zM,'M',0,22);}}));

  /* Waarom 2 : 1? De middenparallel maakt met AB een zandloper met factor 2. */
  const wP=tus(zA,zC,.5),wQ=tus(zB,zC,.5);uit.waarom={P:wP,Q:wQ};
  zet('gv-waarom',maak({naam:'Twee zwaartelijnen en de middenparallel vormen een zandloper met factor 2',hoog:210,scenes:[
    ['Teken twee zwaartelijnen: AQ en BP. P en Q zijn de middens. Ze kruisen in Z.',{m:0,z:0}],
    ['Verbind P en Q. Dat is een middenparallel: evenwijdig aan AB en half zo lang.',{m:1}],
    ['Nu zie je een zandloper: driehoek ZAB en driehoek ZQP. AB is 2 keer PQ, dus de factor is 2. Daarom is AZ ook 2 keer ZQ.',{z:1}]],
  teken:s=>V([zA,zB,zC],{k:0,d:3})+(s.z>0?V([zZ,zA,zB],{k:1,o:s.z,d:2})+V([zZ,wQ,wP],{k:2,o:s.z,d:2}):'')+L(...zA,...wQ,{k:VAK,d:3})+L(...zB,...wP,{k:VAK,d:3})+(s.m>0?L(...wP,...wQ,{k:ROOD,d:5,o:s.m}):'')+C(...zZ,6,{k:0})+naam(zZ,'Z',s.z>.5?0:0,22)+naam(zA,'A',-12,12)+naam(zB,'B',12,12)+naam(zC,'C',12,-4)+naam(wP,'P',-14,0)+naam(wQ,'Q',14,2)}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'vergroten':{
    snap:`<p>Denk aan een foto die je op je telefoon <b>groter sleept</b>. Alles groeit even hard. Het plaatje blijft hetzelfde, alleen de maat verandert.</p><div data-uh-anim="gv-foto"></div><p>Een korte test: worden álle zijden met hetzelfde getal vermenigvuldigd? Dan zijn de figuren gelijkvormig.</p>`},
  'factor':{
    snap:`<p>Deel altijd <b>nieuw door oud</b>. De uitkomst vertelt hoeveel keer zo lang alles wordt. Kijk mee met andere getallen.</p><div data-uh-anim="gv-factor"></div><p>Is de factor kleiner dan 1, dan is de nieuwe figuur een verkleining.</p>`},
  'kruislings':{
    snap:`<p>In een verhoudingstabel groeien boven en onder even hard mee. Daardoor geven de twee schuine lijnen dezelfde uitkomst.</p><div data-uh-anim="gv-kruis"></div><p>Let op dat je de getallen op de goede plek zet: pennen bij pennen, euro bij euro.</p>`},
  'overstaand':{
    snap:`<p>Denk aan een <b>schaar</b>. Twee rechte stukken kruisen elkaar bij het schroefje. Knijp je de handvatten dicht, dan gaan de bladen even ver dicht.</p><div data-uh-anim="gv-schaar"></div><p>Zo zijn bij twee kruisende lijnen de hoeken tegenover elkaar altijd gelijk.</p>`},
  'f-hoeken':{
    snap:`<p>Evenwijdige lijnen lopen <b>precies even schuin</b>. Een derde lijn snijdt ze dus op dezelfde manier. Je mag de hoek van het ene naar het andere snijpunt schuiven.</p><div data-uh-anim="gv-fschuif"></div><p>Lopen de lijnen niet evenwijdig, dan past de hoek niet. Controleer dat dus eerst.</p>`},
  'z-hoeken':{
    snap:`<p>Bij F-hoeken schuif je. Bij <b>Z-hoeken</b> draai je: een halve slag om het midden van de schuine lijn.</p><div data-uh-anim="gv-zdraai"></div><p>Zoek dus de hoek aan de andere kant van de schuine lijn, tussen de twee evenwijdige lijnen.</p>`},
  'zandloper':{
    snap:`<p>Het lastige is dat alles <b>gespiegeld en ondersteboven</b> lijkt. Draai de ene driehoek een halve slag. Dan liggen ze netjes over elkaar.</p><div data-uh-anim="gv-zandloper"></div><p>Bijbehorende zijden liggen dus op dezelfde lijn door S.</p>`},
  'zandloper-rekenen':{geen:'gewoon rekenen met de factor; welke zijden bij elkaar horen, zie je in de animatie bij De figuur'},
  'snavel':{
    snap:`<p>In een snavel liggen twee driehoeken <b>over elkaar</b>. Dat maakt het verwarrend. Haal ze in gedachten uit elkaar.</p><div data-uh-anim="gv-los"></div><p>Teken je ze los naast elkaar op papier, dan kies je bijna nooit de verkeerde zijde.</p>`},
  'x-stellen':{
    snap:`<p>AB bestaat uit twee stukken: het onbekende stuk x en het bekende stuk. Daarom staat er x + een getal. Na kruislings vermenigvuldigen staat x aan <b>beide kanten</b>.</p><div data-uh-anim="gv-strook"></div><p>Controleer aan het eind: 4 : 10 is hetzelfde als 2 : 5.</p>`,
    voorkennis:[{naar:'vergelijkingen/index.html',tekst:'Vergelijkingen oplossen',waarom:'Daar oefen je vergelijkingen met x aan beide kanten.'}]},
  'hh':{
    snap:`<p>Waarom hoef je maar <b>twee</b> paar hoeken te controleren en geen drie? Omdat de hoeken van een driehoek samen altijd 180° zijn. De derde ligt dan vast.</p><div data-uh-anim="gv-hoeken"></div><p>Over de grootte zegt dit niets. De ene driehoek kan veel groter zijn dan de andere.</p>`},
  'opschrijven':{
    snap:`<p>De <b>volgorde van de letters</b> is een soort legenda. De eerste letter links hoort bij de eerste letter rechts, enzovoort.</p><div data-uh-anim="gv-letters"></div><p>Schrijf dus eerst op welke hoeken gelijk zijn. Zet daarna de letters in die volgorde.</p>`},
  'bewijs':{
    snap:`<p>Een bewijs is een <b>brug</b>. Je loopt van wat gegeven is naar wat je wilt laten zien. Elke stap heeft een reden nodig, anders houdt hij niet.</p><div data-uh-anim="gv-brug"></div><p>"Dat zie je toch" is geen reden. Een tekening kan net niet kloppen.</p>`},
  'schaal':{
    snap:`<p>Reken niet meteen met grote getallen. Zoek eerst uit hoeveel <b>meter</b> 1 cm op de kaart is. Haal daarvoor twee nullen weg.</p><div data-uh-anim="gv-schaal"></div><p>Van meter naar kilometer deel je nog door 1000.</p>`,
    voorkennis:[{naar:'eenhedenlab.html',tekst:'Afronden en omrekenen',waarom:'Daar oefen je het omrekenen van cm naar m en km.'}]},
  'oppervlakte-k2':{
    snap:`<p>Een oppervlakte heeft <b>twee richtingen</b>: breed en hoog. Bij vergroten groeien ze allebei. Daarom gebruik je de factor twee keer.</p><div data-uh-anim="gv-tegels"></div><p>Met factor 5 is het dus 5 · 5 = 25 keer zo veel, niet 5 keer.</p>`},
  'inhoud-k3':{
    snap:`<p>Een inhoud heeft <b>drie richtingen</b>: lang, diep en hoog. Bij vergroten groeien ze alle drie. Daarom gebruik je de factor drie keer.</p><div data-uh-anim="gv-kubus"></div><p>Terugrekenen gaat andersom: zoek het getal dat drie keer met zichzelf vermenigvuldigd is.</p>`,
    meer:`<p>Bij vergroten groeit de inhoud <b>sneller</b> dan de buitenkant. Dat merk je in de natuur. Dieren verliezen warmte via hun huid en maken warmte in hun lijf.</p><div data-uh-anim="gv-muis"></div><p>Een muis heeft dus naar verhouding veel huid. Hij koelt snel af en moet daarom naar verhouding veel meer eten dan een olifant.</p>`},
  'vlakke-figuur':{
    snap:`<p>In een ruimtefiguur kun je niet zomaar rekenen, want de tekening is vertekend. Haal daarom <b>één plat vlak</b> eruit en teken dat apart.</p><div data-uh-anim="gv-zijvlak"></div><p>Zet de letters en de maten er meteen bij.</p>`,
    voorkennis:[{stap:'snavel',tekst:'Snavel: de figuur',waarom:'Daar zie je welke zijden in een snavel bij elkaar horen.'}]},
  'snavel-ruimte':{geen:'gewoon rekenen in de snavel uit de vorige stap; het voorbeeld is helemaal uitgewerkt'},
  'middenparallel':{
    snap:`<p>Waarom is PQ precies de <b>helft</b> van AB? Schuif het bovenste driehoekje maar eens naar beneden.</p><div data-uh-anim="gv-vier"></div><p>Dit werkt alleen als P en Q allebei precies in het midden liggen.</p>`},
  'zwaartelijn':{
    snap:`<p>De naam zegt wat het is. Een zwaartelijn verdeelt de driehoek in twee stukken die <b>even zwaar</b> zijn.</p><div data-uh-anim="gv-balans"></div><p>Verwar hem niet met de hoogtelijn. Die staat loodrecht op de zijde, maar gaat meestal niet door het midden.</p>`},
  'twee-een':{
    snap:`<p>2 : 1 betekent niet dat het ene stuk 2 is en het andere 1. Het betekent: <b>drie gelijke stukken</b>, waarvan twee aan de ene kant en één aan de andere.</p><div data-uh-anim="gv-drie"></div><p>Het lange stuk ligt altijd aan de kant van het hoekpunt.</p>`,
    meer:`<p>Waarom is het altijd 2 : 1? Dat kun je bewijzen met een figuur die je al kent: de <b>zandloper</b>.</p><div data-uh-anim="gv-waarom"></div><p>Er is niets bijzonders aan deze driehoek gekozen. De verhouding geldt dus voor elke driehoek en voor elke zwaartelijn.</p>`},
  'fout-hele-zijde':{geen:'fout en goed staan naast elkaar; waarom je de hele zijde neemt, zie je in de animatie bij Snavel'},
  'fout-oppervlakte':{geen:'fout en goed staan naast elkaar; het tellen van de tegels staat bij Oppervlakte × k²'},
  'fout-letters':{geen:'fout en goed staan naast elkaar; hoe je de letters koppelt, staat bij Zo schrijf je het op'},
  vervolg:[
    {naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Alle rechthoekige driehoeken met dezelfde hoek zijn gelijkvormig. Daar gebruik je dat om hoeken te berekenen.'},
    {naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar bereken je een zijde als je er al twee weet.'}]
};
