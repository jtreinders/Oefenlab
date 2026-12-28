/* Gelijkvormigheid — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met elf animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const GELIJKANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,punt,haak,loop,rij,pk,nl,klem,VAK,INKT}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GRIJS='#8a94a6',GEEL='#f4b03c';
  const meng=(a,b,u)=>a+(b-a)*u,rond=v=>nl(v,Math.abs(v-Math.round(v))<.02?0:1),plus=([a,b],[c,d])=>[a+c,b+d];

  /* Een driehoek van 3, 4 en 5 wordt met factor 2 vergroot: 6, 8 en 10. De hoek blijft gelijk. */
  const GR=uit.groei={zijden:[3,4,5],k:2};GR.groot=GR.zijden.map(z=>z*GR.k);GR.hoek=Math.atan(3/4)*180/Math.PI;
  zet('ge-groei',maak({naam:'Een driehoek met zijden 3, 4 en 5 groeit tot 6, 8 en 10; de hoek linksonder blijft 37 graden',hoog:226,scenes:[
    ['Een driehoek met zijden 3, 4 en 5. De hoek linksonder is 37°.',{k:1,e:0}],
    ['Vergroot hem met factor 2. Elke zijde wordt 2 keer zo lang: 6, 8 en 10.',{k:2}],
    ['De hoek is nog steeds 37°. De vorm blijft gelijk, alleen de grootte verandert. Dat is gelijkvormig.',{e:1}]],
  teken:s=>{const u=24*s.k,A=[60,200],B=[60+4*u,200],K=[60+4*u,200-3*u];
    return V([A,B,K],{k:'licht',d:2.5})+V([A,[156,200],[156,128]],{k:'none',r:GRIJS,s:1})+punt(A[0],A[1],34+10*s.e,0,GR.hoek,{k:GEEL})+T(A[0]+52+10*s.e,A[1]-10,'37°',{m:15,k:s.e>.5?ROOD:INKT})
      +haak(A,B,K)+T((A[0]+B[0])/2,220,rond(4*s.k))+T(B[0]+10,(B[1]+K[1])/2+5,rond(3*s.k),{a:'start'})+T((A[0]+K[0])/2-10,(A[1]+K[1])/2-8,rond(5*s.k),{a:'end'});}}));

  /* Verhoudingstabel 4 | 6 boven en 10 | x onder: van boven naar beneden is keer 2,5. */
  const TB=uit.tabel={boven:[4,6],onder:10};TB.keer=TB.onder/TB.boven[0];TB.x=TB.boven[1]*TB.keer;
  zet('ge-tabel',maak({naam:'Een verhoudingstabel met 4 en 6 boven en 10 en x onder; beide kolommen gaan keer 2,5',hoog:190,scenes:[
    ['Een verhoudingstabel. Boven staat 4 en 6. Onder staat 10 en een onbekende x.',{a:0,b:0}],
    ['Kijk naar de eerste kolom. Van 4 naar 10 is keer 2,5, want 10 : 4 = 2,5.',{a:1}],
    ['In de tweede kolom moet dat ook zo zijn: 6 × 2,5 = 15. Controle met kruisproducten: 4 × 15 = 60 en 6 × 10 = 60.',{b:1}]],
  teken:s=>{const cel=(x,y,t,k)=>R(x-36,y-24,72,44,{k:'licht'})+T(x,y+6,t,{m:20,k:k||INKT}),pijl=(x,o)=>`<path d="M${x} 62 Q${x+26} 92 ${x} 122" fill="none" stroke="${ROOD}" stroke-width="2.5" opacity="${o}"/>`+L(x,122,x+10,116,{k:ROOD,o})+L(x,122,x+1,110,{k:ROOD,o})+T(x+18,97,'× 2,5',{m:15,k:ROOD,a:'start',o});
    return cel(120,50,'4')+cel(240,50,'6')+cel(120,140,'10')+cel(240,140,s.b>.9?'15':'x',s.b>.9?VAK:ROOD)+(s.a>0?pijl(150,s.a):'')+(s.b>0?pijl(270,s.b):'');}}));

  /* Overstaande hoeken: twee lijnen als een schaar. */
  uit.schaar={hoeken:[40,75,25]};
  zet('ge-schaar',maak({naam:'Twee snijdende lijnen gaan open en dicht als een schaar; de twee overstaande hoeken blijven even groot',hoog:210,scenes:[
    ['Twee lijnen snijden elkaar. De twee gele hoeken liggen tegenover elkaar. Ze zijn allebei 40°.',{h:40}],
    ['Draai één lijn, zoals een schaar die opengaat. De twee hoeken groeien precies even hard: 75°.',{h:75}],
    ['Knijp de schaar dicht: allebei 25°. Overstaande hoeken zijn dus altijd gelijk.',{h:25}]],
  teken:s=>{const M=[180,105],a=pk(...M,150,s.h),b=pk(...M,150,s.h+180),t=Math.round(s.h)+'°';
    return punt(...M,46,0,s.h,{k:GEEL})+punt(...M,46,180,180+s.h,{k:GEEL})+L(30,105,330,105,{d:3})+L(...a,...b,{d:3,k:VAK})+T(...pk(...M,72,s.h/2).map((v,i)=>v+(i?5:0)),t,{m:15})+T(...pk(...M,72,180+s.h/2).map((v,i)=>v+(i?5:0)),t,{m:15});}}));

  /* F-hoeken en Z-hoeken: twee evenwijdige lijnen en een snijlijn onder 60°. */
  const EV=uit.evenwijdig={hoek:60,P:[130,160],Q:[130+90/Math.tan(Math.PI/3),70]};EV.M=[(EV.P[0]+EV.Q[0])/2,(EV.P[1]+EV.Q[1])/2];EV.d=Math.hypot(EV.Q[0]-EV.P[0],EV.Q[1]-EV.P[1])/2;
  const lijnen=()=>L(24,EV.P[1],336,EV.P[1],{d:3})+L(24,EV.Q[1],336,EV.Q[1],{d:3})+L(...pk(...EV.P,44,240),...pk(...EV.Q,44,60),{d:3,k:VAK});
  zet('ge-schuif',maak({naam:'Een hoek schuift langs de snijlijn van de onderste naar de bovenste evenwijdige lijn en past daar precies',hoog:226,scenes:[
    ['Twee evenwijdige lijnen en een snijlijn. Bij het onderste snijpunt is een hoek geel gekleurd.',{u:0,e:0}],
    ['Schuif de hoek langs de snijlijn omhoog. De lijnen zijn evenwijdig, dus bij het bovenste snijpunt past hij precies.',{u:1}],
    ['Zelfde plek bij het snijpunt, zelfde hoek. Trek de benen over: je ziet een F. Daarom heten ze F-hoeken.',{e:1}]],
  teken:s=>{const c=[meng(EV.P[0],EV.Q[0],s.u),meng(EV.P[1],EV.Q[1],s.u)];
    return punt(...EV.P,40,0,60,{k:GEEL,o:.45})+punt(...c,40,0,60,{k:GEEL})+lijnen()+(s.e>0?lijnpad([[EV.P[0]+90,EV.P[1]],EV.P,EV.Q,[EV.Q[0]+90,EV.Q[1]]],{k:ROOD,d:6,o:s.e})+L(...EV.Q,...pk(...EV.Q,40,60),{k:ROOD,d:6,o:s.e}):'')+T(c[0]+56,c[1]-12,'60°',{m:15});}}));
  zet('ge-z',maak({naam:'Een hoek tussen twee evenwijdige lijnen draait een halve slag en past in de hoek aan de andere kant van de snijlijn',hoog:226,scenes:[
    ['Dezelfde lijnen. De gele hoek ligt tussen de evenwijdige lijnen, rechts van de snijlijn.',{h:0,e:0}],
    ['Draai de hoek een halve slag om het midden van de snijlijn. Hij past precies in de hoek linksboven.',{h:180}],
    ['Trek de benen over: je ziet een Z. Daarom heten ze Z-hoeken. Ook Z-hoeken zijn gelijk.',{e:1}]],
  teken:s=>{const c=pk(...EV.M,EV.d,240+s.h);
    return punt(...EV.P,40,0,60,{k:GEEL,o:.45})+punt(...c,40,s.h,60+s.h,{k:GEEL})+lijnen()+C(...EV.M,4,{k:INKT,r:false})+(s.e>0?lijnpad([[EV.Q[0]-90,EV.Q[1]],EV.Q,EV.P,[EV.P[0]+90,EV.P[1]]],{k:ROOD,d:6,o:s.e}):'')+T(EV.P[0]+56,EV.P[1]-12,'60°',{m:15})+(s.h>179?T(EV.Q[0]-56,EV.Q[1]+24,'60°',{m:15}):'');}}));

  /* Zandloper: SA = 5, AB = 6, SC = 7,5, CD = 9. Halve draai om S en dan keer 1,5. */
  const ZA=uit.zandloper={SA:5,AB:6,SC:7.5};ZA.k=ZA.SC/ZA.SA;ZA.CD=ZA.AB*ZA.k;
  zet('ge-zandloper',maak({naam:'De kleine driehoek van een zandloper draait een halve slag om S en groeit dan tot hij op de grote driehoek ligt',hoog:210,scenes:[
    ['Een zandloper: AB is evenwijdig aan CD. Boven ligt de kleine driehoek SAB, onder de grote driehoek SCD.',{h:0,k:1}],
    ['Draai de kleine driehoek een halve slag om S. Hij wijst nu dezelfde kant op als de grote. De hoeken passen op elkaar.',{h:180}],
    ['Vergroot hem met factor 1,5. Nu ligt hij precies op driehoek SCD. De driehoeken zijn dus gelijkvormig.',{k:1.5}]],
  teken:s=>{const S=[180,84],A=[144,36],B=[216,36],K=[234,156],D=[126,156],co=Math.cos(s.h*Math.PI/180),si=Math.sin(s.h*Math.PI/180),w=p=>[S[0]+s.k*((p[0]-S[0])*co+(p[1]-S[1])*si),S[1]+s.k*(-(p[0]-S[0])*si+(p[1]-S[1])*co)];
    return V([S,K,D],{k:'licht',d:2.5})+V([S,A,B],{k:0,r:GRIJS,s:1})+V([S,w(A),w(B)],{k:GEEL,o:.85})+L(...A,...K,{d:1.5})+L(...B,...D,{d:1.5})
      +T(A[0]-10,A[1]+2,'A',{a:'end'})+T(B[0]+10,B[1]+2,'B',{a:'start'})+T(K[0]+10,K[1]+8,'C',{a:'start'})+T(D[0]-10,D[1]+8,'D',{a:'end'})+T(S[0]+22,S[1]+5,'S')+T(180,28,'6',{m:15})+T(180,178,'9',{m:15})+(s.k>1.49?T(300,96,'× 1,5',{m:18,k:ROOD}):'');}}));

  /* Snavel: AD = 4, DB = 6, DE = 5 en BC = 12,5. De kleine driehoek schuift eruit. */
  const SV=uit.snavel={AD:4,DB:6,DE:5};SV.AB=SV.AD+SV.DB;SV.k=SV.AB/SV.AD;SV.BC=SV.DE*SV.k;
  zet('ge-snavel',maak({naam:'Uit een snavelfiguur schuift de kleine driehoek naar rechts, zodat de twee driehoeken los naast elkaar staan',hoog:226,scenes:[
    ['Een snavel: DE is evenwijdig aan BC. In de grote driehoek ABC zit de kleine driehoek ADE.',{s:0,t:0}],
    ['Schuif de kleine driehoek eruit. Nu zie je twee losse driehoeken met dezelfde hoeken.',{s:1}],
    ['De zijde AD van de kleine hoort bij de hele zijde AB van de grote: 4 + 6 = 10. Niet bij het stukje DB.',{t:1}]],
  teken:s=>{const u=13,A=[48,200],B=[48+10*u,200],K=[48+10*u,200-12.5*u],D=[48+4*u,200],E=[48+4*u,200-5*u],v=[150*s.s,0];
    return V([A,B,K],{k:'licht',d:2.5})+L(...D,...E,{d:2,k:GRIJS})+V([A,D,E].map(p=>plus(p,v)),{k:GEEL,o:.9})+T(A[0]-10,A[1]+4,'A',{a:'end'})+T(B[0]+2,B[1]+18,'B')+T(K[0]+12,K[1]+10,'C',{a:'start'})+T(D[0],D[1]+18,'D',{o:1-s.s})+T(E[0]-10,E[1]-4,'E',{a:'end',o:1-s.s})
      +(s.s>.9?T(A[0]+v[0],218,'A')+T(D[0]+v[0],218,'D')+T(E[0]+v[0]+12,E[1],'E',{a:'start'}):'')
      +(s.t>0?L(A[0]+v[0],A[1],D[0]+v[0],D[1],{k:ROOD,d:6,o:s.t})+T((A[0]+D[0])/2+v[0],190,'4',{k:ROOD,o:s.t})+L(...A,...B,{k:ROOD,d:6,o:s.t})+T((A[0]+B[0])/2,190,'10',{k:ROOD,o:s.t}):'');}}));

  /* Oppervlakte keer k²: een vierkant van 2 bij 2 wordt 6 bij 6: negen keer het oude vierkant. */
  const TG=uit.tegels={zijde:2,k:3};TG.opp=TG.zijde**2;TG.groot=(TG.zijde*TG.k)**2;
  zet('ge-tegels',maak({naam:'Een vierkant van 2 bij 2 wordt drie keer zo breed en drie keer zo hoog: er passen negen vierkanten in',hoog:226,scenes:[
    ['Een vierkant van 2 bij 2. De oppervlakte is 4.',{a:1,b:1}],
    ['Maak het 3 keer zo breed. Er passen nu 3 vierkanten naast elkaar.',{a:3}],
    ['Maak het ook 3 keer zo hoog. Nu zijn er 3 rijen van 3: 9 vierkanten. De oppervlakte is 9 × 4 = 36. Dat is 3² keer zo groot.',{b:3}]],
  teken:s=>{const d=56,x0=96,y0=196;
    return rij(9,n=>{const i=n%3,j=Math.floor(n/3),o=Math.min(klem(s.a-i),klem(s.b-j));return o>0?R(x0+d*i,y0-d*(j+1),d,d,{k:n?2:1,o})+L(x0+d*i+d/2,y0-d*j,x0+d*i+d/2,y0-d*(j+1),{d:1,o})+L(x0+d*i,y0-d*j-d/2,x0+d*i+d,y0-d*j-d/2,{d:1,o}):'';})
      +T(x0+d*s.a/2,y0+20,rond(2*s.a),{m:15})+T(x0-10,y0-d*s.b/2+5,rond(2*s.b),{m:15,a:'end'})+(s.b>2.9?T(310,110,'9 × 4',{m:18,k:VAK})+T(310,136,'= 36',{m:18,k:VAK}):'');}}));

  /* Inhoud keer k³: een kubus wordt 2 keer zo lang, breed en hoog: acht kubussen. */
  const KU=uit.kubus={k:2};KU.aantal=KU.k**3;
  zet('ge-kubus',maak({naam:'Een kubus wordt twee keer zo lang, twee keer zo breed en twee keer zo hoog: acht kubussen',hoog:226,scenes:[
    ['Een kubus. Vergroot hem met factor 2.',{n:0}],
    ['2 keer zo lang: er passen 2 kubussen achter elkaar.',{n:1}],
    ['Ook 2 keer zo breed: dat zijn 4 kubussen.',{n:2}],
    ['En 2 keer zo hoog: een tweede laag erop. Samen 2 × 2 × 2 = 8 kubussen. De inhoud wordt 2³ keer zo groot.',{n:3}]],
  teken:s=>{const c=36,h=40,P=(i,j,k)=>[180+(i-j)*c,130+(i+j)*c/2-k*h],lijst=[];
    for(let k=0;k<2;k++)for(let t=0;t<3;t++)for(let i=0;i<2;i++){const j=t-i;if(j<0||j>1)continue;const fase=k?3:j?2:i?1:0,o=klem(s.n-fase+1);if(o<=0)continue;
      lijst.push(V([P(i,j,k+1),P(i+1,j,k+1),P(i+1,j+1,k+1),P(i,j+1,k+1)],{k:'#a9bcf0',o})+V([P(i,j+1,k+1),P(i+1,j+1,k+1),P(i+1,j+1,k),P(i,j+1,k)],{k:1,o})+V([P(i+1,j,k+1),P(i+1,j+1,k+1),P(i+1,j+1,k),P(i+1,j,k)],{k:'#5674cf',o}));}
    return lijst.join('')+T(306,60,String([1,2,4,8][Math.round(s.n)]),{m:30,k:VAK})+T(306,84,Math.round(s.n)?'kubussen':'kubus',{m:14});}}));

  /* Zwaartelijnen en zwaartepunt; Z verdeelt CM = 12 in 8 en 4. */
  const ZW=uit.zwaar={A:[50,190],B:[310,190],C:[130,30],CM:12};ZW.mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];ZW.Z=[(ZW.A[0]+ZW.B[0]+ZW.C[0])/3,(ZW.A[1]+ZW.B[1]+ZW.C[1])/3];ZW.CZ=ZW.CM*2/3;ZW.ZM=ZW.CM/3;
  const drieh=()=>V([ZW.A,ZW.B,ZW.C],{k:'licht',d:2.5})+T(ZW.A[0]-10,ZW.A[1]+6,'A',{a:'end'})+T(ZW.B[0]+10,ZW.B[1]+6,'B',{a:'start'})+T(ZW.C[0],ZW.C[1]-8,'C');
  zet('ge-zwaar',maak({naam:'In een driehoek worden de drie zwaartelijnen getekend; ze gaan door één punt, het zwaartepunt Z',hoog:226,scenes:[
    ['Een driehoek. Op elke zijde is het midden aangegeven.',{n:0,p:0}],
    ['Een zwaartelijn loopt van een hoekpunt naar het midden van de zijde ertegenover.',{n:1}],
    ['Teken ze alle drie. Ze gaan door één punt: het zwaartepunt Z.',{n:3}],
    ['Knip de driehoek uit karton. Op Z blijft hij in evenwicht op de punt van een potlood. Vandaar de naam.',{p:1}]],
  teken:s=>{const {A,B,C:K,mid,Z}=ZW,paren=[[K,mid(A,B)],[A,mid(B,K)],[B,mid(A,K)]];
    return drieh()+paren.map(([p,m],i)=>C(...m,4,{k:INKT,r:false})+(s.n>i?lijnpad(loop([p,m],klem(s.n-i)),{k:i?ORANJE:VAK,d:3}):'')).join('')
      +(s.n>2.9?C(...Z,6,{k:ROOD,r:'#fff'})+T(Z[0]+14,Z[1]-8,'Z',{k:ROOD,a:'start'}):'')+(s.p>0?V([[Z[0],Z[1]+8],[Z[0]-9,Z[1]+34],[Z[0]+9,Z[1]+34]],{k:GEEL,o:s.p})+R(Z[0]-9,Z[1]+34,18,22,{k:GEEL,o:s.p}):'');}}));
  zet('ge-derde',maak({naam:'De zwaartelijn CM van 12 lang wordt in drie gelijke stukken van 4 verdeeld; Z ligt na twee stukken',hoog:226,scenes:[
    ['De zwaartelijn CM is 12 lang. Waar ligt Z?',{d:0,z:0}],
    ['Verdeel de zwaartelijn in 3 gelijke stukken van 4.',{d:1}],
    ['Z ligt na 2 stukken vanaf het hoekpunt: CZ = 8. Er blijft 1 stuk over: ZM = 4. Dat is de verhouding 2 : 1.',{z:1}]],
  teken:s=>{const {A,B,C:K,mid,Z}=ZW,M=mid(A,B),op=u=>[meng(K[0],M[0],u),meng(K[1],M[1],u)],dwars=u=>{const [x,y]=op(u);return L(x-9,y-3,x+9,y+3,{k:INKT,d:2.5,o:s.d});};
    return drieh()+L(...K,...M,{k:VAK,d:3})+C(...M,4,{k:INKT,r:false})+T(M[0],M[1]+20,'M')+(s.d>0?dwars(1/3)+dwars(2/3)+rij(3,i=>T(op(i/3+1/6)[0]+20,op(i/3+1/6)[1]+8,'4',{m:15,a:'start',o:s.d})):T(op(.5)[0]+14,op(.5)[1],'12',{m:15,a:'start'}))
      +(s.z>0?L(...K,...Z,{k:ROOD,d:6,o:s.z})+C(...Z,6,{k:ROOD,r:'#fff',o:s.z})+T(Z[0]-14,Z[1]+4,'Z',{k:ROOD,a:'end',o:s.z})+T(292,70,'CZ = 8',{m:16,k:ROOD,o:s.z})+T(292,96,'ZM = 4',{m:16,k:VAK,o:s.z}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'vergroten':{
    snap:`<p>Gelijkvormig is: <b>dezelfde vorm</b>, een andere grootte. Zoals een foto die je op je scherm groter maakt. Kijk wat er dan verandert en wat niet.</p><div data-uh-anim="ge-groei"></div><p>De zijden veranderen, allemaal met dezelfde factor. De hoeken veranderen niet.</p>`},
  'factor':{geen:'één deling met het voorbeeld erbij; het beeld laat zien welke zijden bij elkaar horen'},
  'kruislings':{
    snap:`<p>Waarom werkt kruislings vermenigvuldigen? In een verhoudingstabel ga je in elke kolom met <b>hetzelfde getal</b> van boven naar beneden.</p><div data-uh-anim="ge-tabel"></div><p>Kruislings vermenigvuldigen is een snelle manier om dat getal over te slaan. De uitkomst is dezelfde.</p>`},
  'overstaande-hoeken':{
    snap:`<p>Waarom zijn overstaande hoeken gelijk? Denk aan een <b>schaar</b>. De twee bladen zijn de twee lijnen.</p><div data-uh-anim="ge-schaar"></div><p>Het zijn dezelfde twee lijnen die de ene hoek en de hoek ertegenover maken. Daarom kunnen die niet verschillen.</p>`},
  'f-hoeken':{
    snap:`<p>Evenwijdige lijnen lopen in precies <b>dezelfde richting</b>. Een snijlijn maakt met allebei dus dezelfde hoek. Je kunt de ene hoek naar de andere schuiven.</p><div data-uh-anim="ge-schuif"></div><p>Zijn de lijnen niet evenwijdig, dan past de hoek niet en zijn het geen F-hoeken.</p>`},
  'z-hoeken':{
    snap:`<p>Bij Z-hoeken liggen de hoeken aan <b>verschillende kanten</b> van de snijlijn. Schuiven lukt dan niet, draaien wel.</p><div data-uh-anim="ge-z"></div><p>Zoek dus een Z (of een gespiegelde Z) in de tekening: de hoeken in de twee knikken zijn gelijk.</p>`},
  'zandloper':{
    snap:`<p>Zie je niet dat de twee driehoeken dezelfde vorm hebben? Dat komt doordat de kleine <b>op zijn kop</b> staat. Draai hem om.</p><div data-uh-anim="ge-zandloper"></div><p>Na de halve draai hoort A bij C en B bij D. Zo weet je welke zijden bij elkaar horen.</p>`},
  'zandloper-rekenen':{geen:'factor uitrekenen en vermenigvuldigen, zoals bij Factor uitrekenen; welke zijden bij elkaar horen, staat in de animatie bij De figuur'},
  'snavel':{
    snap:`<p>In een snavel liggen de twee driehoeken <b>over elkaar</b>. Dat maakt het lastig om te zien welke zijden bij elkaar horen. Haal ze uit elkaar.</p><div data-uh-anim="ge-snavel"></div><p>Teken bij een som de twee driehoeken los naast elkaar en zet de maten erbij. Dan zie je de hele zijde vanzelf.</p>`},
  'x-stellen':{geen:'een vergelijking opstellen en oplossen, helemaal uitgewerkt; dat AD bij de hele zijde AB hoort, staat bij De figuur'},
  'hh':{
    snap:`<p>Waarom zijn twee paar hoeken genoeg? Reken het na. De hoeken van een driehoek zijn samen 180°.</p><p class="uh-som">Driehoek 1: 50° en 60°, dus de derde is 180° − 110° = 70°<br>Driehoek 2: 50° en 60°, dus ook 70°</p><p>Ken je twee hoeken, dan ligt de derde vast. En met drie gelijke hoeken is de vorm gelijk.</p>`},
  'opschrijven':{geen:'een voorbeeld van de notatie; de reden bij elke hoek staat bij Gelijke hoeken'},
  'bewijs':{geen:'beschrijft de opbouw van een bewijs; de redenen die je mag gebruiken, staan bij Gelijke hoeken'},
  'schaal':{
    snap:`<p>Het lastige zit in het <b>omrekenen</b> van de grote getallen. Doe het in twee stappen: eerst naar meters, dan naar kilometers.</p><p class="uh-som">150 000 cm = 1500 m (delen door 100)<br>1500 m = 1,5 km (delen door 1000)</p><p>De schaal zelf is alleen de vergrotingsfactor: elke centimeter op de kaart wordt 25 000 keer zo lang.</p>`,
    voorkennis:[{naar:'eenhedenlab.html',tekst:'Afronden en omrekenen',waarom:'Daar oefen je het omrekenen van lengte-eenheden.'}]},
  'oppervlakte':{
    snap:`<p>Waarom k² en niet k? Een oppervlakte heeft een lengte <b>en</b> een breedte. Die worden allebei vergroot.</p><div data-uh-anim="ge-tegels"></div><p>Twee richtingen, dus twee keer vermenigvuldigen met de factor: k · k = k².</p>`},
  'inhoud':{
    snap:`<p>Een inhoud heeft <b>drie</b> richtingen: lengte, breedte en hoogte. Alle drie worden ze vergroot.</p><div data-uh-anim="ge-kubus"></div><p>Drie richtingen, dus drie keer vermenigvuldigen met de factor: k · k · k = k³.</p>`},
  'ruimte-figuur':{geen:'het beeld kleurt het zijvlak met de snavel; daarna reken je in een vlakke figuur'},
  'ruimte-rekenen':{geen:'rekenen in de snavel, zoals bij Snavel; de animatie daar haalt de twee driehoeken uit elkaar'},
  'middenparallel':{geen:'een snavel met factor ½; de animatie bij Snavel laat zien welke zijden bij elkaar horen'},
  'zwaartelijn':{
    snap:`<p>Een zwaartelijn verdeelt de driehoek in twee stukken die <b>even zwaar</b> zijn. Vandaar de naam. Teken ze alle drie.</p><div data-uh-anim="ge-zwaar"></div><p>Verwar hem niet met een hoogtelijn: die staat loodrecht op de zijde en gaat meestal niet naar het midden.</p>`},
  'twee-een':{
    snap:`<p>2 : 1 betekent: verdeel de zwaartelijn in <b>3 gelijke stukken</b>. Twee stukken liggen aan de kant van het hoekpunt, één stuk aan de kant van de zijde.</p><div data-uh-anim="ge-derde"></div><p>Deel dus eerst door 3. Daarna neem je 2 stukken of 1 stuk.</p>`},
  'fout-hele-zijde':{geen:'fout en goed staan naast elkaar; de animatie bij Snavel laat de hele zijde zien'},
  'fout-oppervlakte':{geen:'fout en goed staan naast elkaar; de negen vierkanten staan bij Oppervlakte × k²'},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar; de halve draai bij Zandloper laat zien welke hoekpunten bij elkaar horen'},
  vervolg:[
    {naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Sinus, cosinus en tangens bestaan doordat rechthoekige driehoeken met dezelfde hoek gelijkvormig zijn.'},
    {naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'In veel sommen bereken je eerst een zijde met Pythagoras en reken je daarna met de factor.'}]
};
