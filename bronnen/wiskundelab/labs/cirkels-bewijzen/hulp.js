/* Cirkels en bewijzen — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const CIRKELANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,punt,haak,pijl,mens,draai,pk,rij,nl:n1,VAK,BRUIN}=globalThis.WisBeeld,uit={},G=Math.PI/180,ROOD='#c2410c',GRIJS='#8a94a6',GROEN='#17703f';
  const M=[180,124],r=96,op=g=>pk(...M,r,g),hk=(p,a,b)=>{const x=Math.atan2(p[1]-a[1],a[0]-p[0])/G,y=Math.atan2(p[1]-b[1],b[0]-p[0])/G;let d=y-x;while(d>180)d-=360;while(d<-180)d+=360;return [x,d];};
  const tekenhoek=(p,a,b,s,k=2)=>{const [x,d]=hk(p,a,b);return punt(...p,s,x,x+d,{k,r:false});},grootte=uit.grootte=(p,a,b)=>Math.abs(hk(p,a,b)[1]),ring=(o={})=>C(...M,r,{k:'none',d:2.5,...o});
  const naam=(g,t,o)=>{const q=pk(...M,r+17,g);return T(q[0],q[1]+6,t,o);};

  /* Pizza: punt in het midden, en een snee vanaf de rand. */
  zet('cb-pizza',maak({naam:'Een hoekpunt schuift van het middelpunt van een cirkel naar de rand; de hoek wordt smaller',hoog:248,scenes:[
    ['Zet je oog in het midden M. Je ziet boog AB onder een hoek van 90°.',{y:0}],
    ['Loop achteruit, weg van de boog. De boog lijkt kleiner: de hoek krimpt.',{y:.5}],
    ['Sta je op de rand van de cirkel, dan is de hoek precies de helft: 45°.',{y:1}]],
  teken:q=>{const A=op(225),B=op(315),P=[M[0],M[1]-r*q.y],h=grootte(P,A,B);return ring()+boog(...M,r,225,315,{k:VAK,d:7})+tekenhoek(P,A,B,42)+L(...P,...A,{d:3})+L(...P,...B,{d:3})+C(...M,4,{k:0})+C(...P,6,{k:ROOD})+naam(225,'A')+naam(315,'B')+T(M[0]+15,M[1]+18,q.y>.3?'M':'',{k:GRIJS,m:15})+T(P[0]+50,P[1]+18,`${n1(h)}°`,{k:BRUIN,m:20});}}));

  /* Een voetballer loopt over een cirkelboog en ziet het doel steeds even breed. */
  zet('cb-doel',maak({naam:'Een voetballer loopt over een cirkel en ziet het doel steeds onder dezelfde hoek',hoog:250,scenes:[
    ['Een speler ziet het doel onder een hoek van 40°.',{g:290}],
    ['De speler loopt over de cirkel. De hoek blijft 40°, ook schuin voor het doel.',{g:215}],
    ['Ook aan de andere kant. Zolang de speler op de cirkel blijft, verandert er niets.',{g:335}],
    ['Stapt de speler naar binnen, dichter bij het doel? Dan wordt de hoek groter.',{g:300,b:1}]],
  teken:q=>{const A=op(130),B=op(50),S=op(q.g),P=q.b?[S[0]+(M[0]-S[0])*.4*q.b,S[1]+(M[1]-S[1])*.4*q.b]:S;return ring({r:GRIJS})+R(A[0],A[1]-18,B[0]-A[0],18,{k:'#e1edf9'})+rij(6,i=>L(A[0]+(B[0]-A[0])*i/5,A[1]-18,A[0]+(B[0]-A[0])*i/5,A[1],{d:1,k:GRIJS}))+L(...A,...B,{d:5})+tekenhoek(P,A,B,40)+L(...P,...A,{k:BRUIN,d:3})+L(...P,...B,{k:BRUIN,d:3})+mens(P[0],P[1]+12,1)+T(P[0]+(q.g<270?-34:40),P[1]+4,`${n1(grootte(P,A,B))}°`,{k:BRUIN,m:20});}}));

  /* Thales: driehoek plus een halve slag gedraaide kopie = rechthoek. */
  zet('cb-thales',maak({naam:'Een driehoek in een halve cirkel krijgt een gedraaide kopie; samen vormen ze een rechthoek',hoog:248,scenes:[
    ['AB is een middellijn en P ligt op de cirkel. Is de hoek bij P recht?',{d:0}],
    ['Maak een kopie en draai die een halve slag om M. P komt aan de overkant.',{d:180}],
    ['Nu heb je een vierhoek met twee even lange diagonalen, die elkaar in het midden snijden. Dat is een rechthoek.',{d:180}],
    ['Een rechthoek heeft vier rechte hoeken. De hoek bij P is dus 90°.',{d:180}]],
  teken:(q,i)=>{const A=op(180),B=op(0),P=op(60),k=draai([A,B,P],M,q.d);return ring()+(q.d>1?V(k,{k:2,o:.6}):'')+V([A,B,P],{k:1,o:.7,d:3})+(i>=2?L(...P,...k[2],{k:ROOD,d:4})+L(...A,...B,{k:ROOD,d:4}):'')+(i===3?haak(A,P,B,16)+haak(A,k[2],B,16)+haak(P,A,k[2],16)+haak(P,B,k[2],16):'')+C(...M,5,{k:0})+naam(180,'A')+naam(0,'B')+naam(60,'P')+T(M[0]-4,M[1]+24,'M');}}));

  /* Koordenvierhoek: twee bogen vormen samen de cirkel. */
  zet('cb-bogen',maak({naam:'Hoek A kijkt naar de ene boog en hoek C naar de andere; samen is dat de hele cirkel',hoog:248,scenes:[
    ['Vier punten op een cirkel. Let op de hoeken bij A en C.',{a:0,c:0}],
    ['Vanuit A zie je de oranje boog. Hoek A is daar de helft van.',{a:1}],
    ['Vanuit C zie je de blauwe boog. Hoek C is daar de helft van.',{c:1}],
    ['Samen zijn de bogen de hele cirkel: 360°. De hoeken zijn dus samen 180°.',{a:1,c:1}]],
  teken:(q,i)=>{const g=[120,200,290,35],[A,B,D,E]=g.map(op);return ring({r:GRIJS})+(q.a>.05?boog(...M,r,200,200+195*q.a,{k:'#e08a00',d:9}):'')+(q.c>.05?boog(...M,r,35,35+165*q.c,{k:VAK,d:9}):'')+tekenhoek(A,B,E,34,2)+tekenhoek(D,B,E,34,1)+V([A,B,D,E],{k:'none',d:3})+naam(120,'A')+naam(200,'B')+naam(290,'C')+naam(35,'D')+(i===3?T(M[0],M[1]+6,'180° samen',{k:VAK,m:18}):'');}}));

  /* P schuift naar A: de koorde PA wordt de raaklijn, de hoek blijft 50°. */
  zet('cb-schuif',maak({naam:'Punt P schuift over de cirkel naar A; de lijn PA draait en wordt de raaklijn, de hoek blijft gelijk',hoog:250,scenes:[
    ['Een omtrekshoek op boog AB: 50°.',{g:80}],
    ['Schuif P naar A toe. De hoek bij P blijft 50°.',{g:150}],
    ['P is bijna bij A. De lijn door P en A raakt de cirkel nu bijna.',{g:198}],
    ['Valt P op A, dan is de lijn een raaklijn. De hoek tussen raaklijn en koorde is ook 50°.',{g:209.5}]],
  teken:q=>{const A=op(210),B=op(310),P=op(q.g),u=[A[0]-P[0],A[1]-P[1]],l=Math.hypot(...u)||1,e=[A[0]+u[0]/l*(q.g>140?95:0),A[1]+u[1]/l*(q.g>140?95:0)],b=[P[0]-u[0]/l*(q.g>140?60:0),P[1]-u[1]/l*(q.g>140?60:0)];return ring()+boog(...M,r,210,310,{k:VAK,d:7})+tekenhoek(P,A,B,38)+L(...b,...e,{k:ROOD,d:4})+L(...P,...B,{d:3,k:BRUIN})+C(...A,5,{k:0})+C(...B,5,{k:0})+C(...P,6,{k:ROOD})+naam(310,'B')+T(A[0]-16,A[1]+20,'A')+(q.g<205?naam(q.g,'P',{k:ROOD}):'')+T(330,30,`${n1(grootte(P,A,B))}°`,{k:BRUIN,m:20,a:'end'});}}));

  /* Congruent: schuiven, draaien, omklappen. */
  zet('cb-passen',maak({naam:'Een driehoek schuift, draait en klapt om tot hij precies op een andere past',hoog:220,scenes:[
    ['Twee driehoeken van karton. Zijn ze congruent?',{x:0,d:0,s:-1}],
    ['Schuif de oranje driehoek naar de andere toe.',{x:1}],
    ['Draai hem. Hij past nog niet: hij ligt gespiegeld.',{d:1}],
    ['Klap hem om. Nu past hij precies. Dus ja: congruent.',{s:1}]],
  teken:q=>{const P=[[-60,36],[60,36],[-24,-54]],m1=[92,120],m2=[266-174*q.x,120],k=draai(P.map(([x,y])=>[x*q.s,y]),[0,0],130*(1-q.d)).map(([x,y])=>[x+m2[0],y+m2[1]]);return V(P.map(([x,y])=>[x+m1[0],y+m1[1]]),{k:1,d:3})+V(k,{k:2,o:.75,d:3});}}));

  /* Twee latten met een vaste hoek: de derde zijde ligt vast. */
  zet('cb-latten',maak({naam:'Twee latten met een scharnier; pas als de hoek vaststaat, ligt de derde zijde vast',hoog:226,scenes:[
    ['Twee latten met een scharnier. Hun lengtes staan vast: Z en Z.',{h:60}],
    ['De hoek kan nog veranderen. Er zijn dus veel verschillende driehoeken.',{h:105}],
    ['Of deze. Twee zijden zijn niet genoeg.',{h:35}],
    ['Zet de hoek vast op 60°. Nu past er maar één derde zijde. Dat is ZHZ.',{h:60}]],
  teken:(q,i)=>{const A=[90,186],B=[270,186],P=pk(...A,140,q.h);return punt(...A,36,0,q.h,{k:2,r:false})+(i===3?V([A,B,P],{k:1,o:.4,r:false}):'')+L(...A,...B,{k:VAK,d:8})+L(...A,...P,{k:VAK,d:8})+L(...P,...B,{k:ROOD,d:4,s:i!==3})+C(...A,7,{k:i===3?ROOD:0})+T(180,210,'Z',{m:20,k:VAK})+T((A[0]+P[0])/2-18,(A[1]+P[1])/2,'Z',{m:20,k:VAK})+T(A[0]+52,A[1]-12,i===3?'H':'?',{k:BRUIN,m:20});}}));

  /* Foto vergroten: hoeken gelijk, zijden niet. */
  zet('cb-foto',maak({naam:'Een driehoek wordt vergroot; de hoeken blijven gelijk en de zijden worden langer',hoog:226,scenes:[
    ['Twee gelijke driehoeken. Elke hoek heeft een eigen kleur.',{f:1}],
    ['Vergroot hem, zoals een foto op je telefoon. De hoeken blijven hetzelfde.',{f:2.1}],
    ['De zijden zijn nu wel langer. Gelijke hoeken zeggen dus niets over de grootte.',{f:2.1}]],
  teken:q=>{const b=80,s=g=>Math.sin(g*G),vorm=(x,f)=>{const A=[x,196],B=[x+b*f,196],P=pk(...A,b*f*s(60)/s(50),70);return [A,B,P];},d=vorm(130,q.f),e=vorm(20,1);return V(e,{k:1,d:3})+punt(...d[0],24,0,70,{k:2,r:false})+punt(...d[1],24,120,180,{k:3,r:false})+punt(...d[2],24,250,300,{k:'#9cc9a8',r:false})+V(d,{k:'none',d:3})+(q.f>1.6?T(d[0][0]+34,186,'70°',{m:15})+T(d[1][0]-34,186,'60°',{m:15})+T(d[2][0]+4,d[2][1]+42,'50°',{m:15}):'')+T((d[0][0]+d[1][0])/2,216,`${n1(3*q.f,1)} cm`,{k:ROOD,m:17})+T(60,216,'3 cm',{k:VAK,m:17});}}));

  /* Dominostenen: elke stap duwt de volgende om; een gat stopt alles. */
  zet('cb-domino',maak({naam:'Dominostenen vallen om; bij een ontbrekende steen stopt de rij',hoog:200,scenes:[
    ['Een bewijs is een rij dominostenen. De eerste steen is wat gegeven is.',{v:0,w:0}],
    ['Elke steen duwt de volgende om. Zo kom je bij de conclusie.',{v:6}],
    ['Mist er een steen? Dan stopt de rij. Je conclusie blijft staan zonder reden.',{v:0,w:2}],
    ['Vraag dus bij elke stap: waarom mag dit? Is er een reden, dan staat de steen goed.',{v:6,w:0}]],
  teken:(q,i)=>{const gat=i===2,n=gat?q.w:q.v,x0=42;return L(10,166,350,166,{k:GRIJS,d:3})+rij(6,j=>{if(gat&&j===2)return R(x0+j*44-8,82,16,82,{k:'none',s:1,r:GRIJS})+T(x0+j*44,130,'?',{k:ROOD,m:22});const u=Math.max(0,Math.min(1,n-j+ (j===0?.0:0)));const h=gat&&j>2?0:-62*u,p=draai([[x0+j*44-8,164],[x0+j*44+8,164],[x0+j*44+8,82],[x0+j*44-8,82]],[x0+j*44+8,164],h);return V(p,{k:j===5?3:j===0?2:1,d:2});})+T(x0-8,190,'gegeven',{m:15,k:BRUIN})+T(x0+224,190,'conclusie',{m:15,k:'#9d2f74'});}}));

  /* Buitenhoek: knip de twee gelijke hoeken en leg ze bij M. */
  zet('cb-buiten',maak({naam:'De twee gelijke hoeken van een driehoek passen samen precies in de buitenhoek',hoog:236,scenes:[
    ['Driehoek AMP heeft twee stralen als zijden. De hoeken bij A en P zijn even groot: α.',{u:0}],
    ['De drie hoeken zijn samen 180°. De hoek bij M is dus 180° − 2α.',{u:0}],
    ['Trek PM door tot Q. Rechtdoor is ook 180°. Naast de hoek bij M past dus precies 2α.',{u:1}],
    ['De hoek bij M is dus het dubbele van de hoek bij P.',{u:1}]],
  teken:(q,i)=>{const N=[190,120],a=32,s=112,P=pk(...N,s,0),A=pk(...N,s,180-2*a+0),Q=pk(...N,s,180);return L(...P,...N,{d:3.5})+(q.u>.02?L(...N,N[0]-s*q.u,N[1],{d:3,s:1}):'')+tekenhoek(P,N,A,38,2)+tekenhoek(A,P,N,38,2)+(q.u>.9?punt(...N,34,180-2*a,180,{k:2,r:false})+L(...N,...pk(...N,34,180-a),{d:1.5}):'')+(i===1?punt(...N,24,0,180-2*a,{k:1,r:false})+T(N[0]+20,N[1]+26,'180° − 2α',{k:VAK}):'')+V([P,N,A],{k:'none',d:3.5})+T(P[0]+14,P[1]+6,'P')+T(A[0]-4,A[1]-10,'A')+T(N[0],N[1]+(i===1?48:26),'M')+T(P[0]-54,P[1]-8,'α',{k:BRUIN,m:18})+T(A[0]+36,A[1]+38,'α',{k:BRUIN,m:18})+(q.u>.9?T(Q[0]-12,Q[1]+6,'Q')+T(N[0]-54,N[1]-18,'2α',{k:BRUIN,m:18}):'')+(i===3?T(180,196,'∠AMQ = 2 · ∠APM',{k:VAK,m:20}):'');}}));

  /* Twee raaklijnen: vouwen over MP. */
  zet('cb-vouw',maak({naam:'De figuur met twee raaklijnen wordt gevouwen over de lijn van M naar P',hoog:236,scenes:[
    ['Twee raaklijnen uit P. Je vermoedt: PA en PB zijn even lang.',{v:1}],
    ['Vouw het papier over de lijn MP. De onderste helft klapt naar boven.',{v:0}],
    ['B komt precies op A. Maar dat zie je alleen bij déze tekening.',{v:-1}],
    ['Het bewijs met ZZR zegt waarom het altijd past: rechte hoek, MP = MP en MA = MB.',{v:1}]],
  teken:(q,i)=>{const N=[100,118],s=72,P=[330,118],h=Math.acos(s/230)/G,A=pk(...N,s,h),B0=pk(...N,s,-h),B=[B0[0],118+(B0[1]-118)*q.v];return C(...N,s,{k:'#e1edf9'})+V([N,A,P],{k:1,o:.55})+V([N,B,P],{k:2,o:.65})+L(...N,...P,{k:ROOD,d:4})+(i===3?haak(N,A,P,14)+haak(N,B,P,14):'')+C(...A,5,{k:0})+C(...B,5,{k:0})+T(A[0]+8,A[1]-10,'A')+(q.v>.3?T(B[0]+8,B[1]+24,'B',{k:BRUIN}):q.v<-.95?T(A[0]+34,A[1]-10,'= B',{k:BRUIN}):'')+T(N[0]-14,124,'M')+T(P[0]+14,124,'P');}}));

  /* Ceva: S beweegt, het product blijft 1. */
  uit.ceva=(S,[A,B,D])=>{const o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),t=o(A,B,D),w=[o(S,B,D)/t,o(A,S,D)/t,o(A,B,S)/t],m=(p,q,u,v)=>[(p[0]*u+q[0]*v)/(u+v),(p[1]*u+q[1]*v)/(u+v)];return {F:m(A,B,w[0],w[1]),D:m(B,D,w[1],w[2]),E:m(D,A,w[2],w[0]),v:[w[1]/w[0],w[2]/w[1],w[0]/w[2]]};};
  const CE=[[40,176],[320,176],[150,20]];
  zet('cb-ceva',maak({naam:'Drie lijnen door een bewegend punt in een driehoek; het product van de verhoudingen blijft 1',hoog:246,scenes:[
    ['Drie lijnen door één punt S. Ze verdelen elke zijde in twee stukken.',{x:170,y:124}],
    ['Schuif S naar rechts. AF wordt langer en FB korter. De eerste verhouding groeit.',{x:222,y:136}],
    ['Een andere verhouding wordt kleiner. Het product blijft steeds 1.',{x:222,y:136}],
    ['Waar S ook ligt: de drie verhoudingen houden elkaar in balans.',{x:128,y:92}]],
  teken:q=>{const [A,B,D]=CE,X=uit.ceva([q.x,q.y],CE);return V(CE,{k:'licht',d:3})+L(...A,...X.D,{k:BRUIN,d:3})+L(...B,...X.E,{k:BRUIN,d:3})+L(...D,...X.F,{k:BRUIN,d:3})+C(q.x,q.y,6,{k:ROOD})+T(q.x+14,q.y-8,'S',{k:ROOD})+[X.F,X.D,X.E].map(p=>C(...p,4,{k:0})).join('')+T(26,188,'A')+T(334,188,'B')+T(150,14,'C',{m:15})+T(X.F[0],200,'F',{k:BRUIN})+T(X.D[0]+14,X.D[1]-4,'D',{k:BRUIN})+T(X.E[0]-14,X.E[1]-4,'E',{k:BRUIN})+T(180,232,`${X.v.map(x=>n1(x,2)).join(' · ')} ≈ 1`,{k:VAK,m:20});}}));

  /* Menelaos: drie hoogtes tot één lijn. Afstanden 60, 30 en 40 geven 60/30 · 30/40 · 40/60 = 1. */
  uit.mene=[60,30,40];
  zet('cb-hoogtes',maak({naam:'Uit de drie hoekpunten vallen loodlijnen op één rechte lijn; de verhoudingen heffen elkaar op',hoog:246,scenes:[
    ['Leg de snijlijn waterpas. Meet hoe ver A, B en C van die lijn liggen: 60, 30 en 40.',{f:0}],
    ['Bij F horen twee gelijkvormige driehoeken. Dus AF : FB = 60 : 30.',{f:1}],
    ['Zo is ook BD : DC = 30 : 40 en CE : EA = 40 : 60.',{f:2}],
    ['Vermenigvuldig: 60/30 · 30/40 · 40/60. Alles valt weg. Er blijft 1 over.',{f:3}]],
  teken:(q,i)=>{const y=92,A=[50,y+84],B=[110,y-42],D=[142,y+56],s=(p,z)=>{const t=(y-p[1])/(z[1]-p[1]);return [p[0]+(z[0]-p[0])*t,y];},F=s(A,B),Dd=s(B,D),E=s(D,A);const voet=(p,t,k,z)=>L(p[0],p[1],p[0],y,{k,s:1,d:3})+T(p[0]+(z||16),(p[1]+y)/2+6,t,{k,m:17});return (i===1?V([A,[A[0],y],F],{k:2,o:.6,r:false})+V([B,[B[0],y],F],{k:2,o:.6,r:false}):'')+V([A,B,D],{k:'none',d:3})+L(...D,...E,{s:1,k:GRIJS})+L(10,y,350,y,{k:VAK,d:4})+voet(A,'60',ROOD,-18)+voet(B,'30',GROEN,34)+voet(D,'40',BRUIN,18)+[F,Dd,E].map(p=>C(...p,5,{k:VAK})).join('')+T(F[0]-12,y-8,'F',{k:VAK})+T(Dd[0]-10,y+22,'D',{k:VAK})+T(E[0],y-10,'E',{k:VAK})+T(A[0]-10,A[1]+18,'A')+T(B[0]+8,B[1]-8,'B')+T(D[0]+14,D[1]+14,'C')+T(180,222,['','60/30','60/30 · 30/40 · 40/60','60/30 · 30/40 · 40/60 = 1'][i],{k:VAK,m:20});}}));

  /* Negenpuntscirkel in groepjes van drie. */
  const NP=[[50,196],[322,196],[146,24]],bij=uit.negen=(()=>{const [A,B,D]=NP,mi=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],vt=(p,a,b)=>{const u=[b[0]-a[0],b[1]-a[1]],t=((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/(u[0]**2+u[1]**2);return [a[0]+u[0]*t,a[1]+u[1]*t];};
    const H=[D[0],196-(D[0]-A[0])*(B[0]-D[0])/(196-D[1])],m=[mi(A,B),mi(B,D),mi(D,A)],x=(A[0]+B[0])/2,c=(D[0]-A[0])*(B[0]-D[0]),h=196-D[1],yM=(h*h-c)/(2*h),Mo=[x,196-yM],N=mi(H,Mo);return {H,N,m,v:[vt(A,B,D),vt(B,D,A),vt(D,A,B)],h:[mi(H,A),mi(H,B),mi(H,D)],r:Math.hypot(m[0][0]-N[0],m[0][1]-N[1])};})();
  zet('cb-negen',maak({naam:'Negen punten in een driehoek verschijnen in groepjes van drie en blijken op één cirkel te liggen',hoog:236,scenes:[
    ['Neem een driehoek. Zet een punt in het midden van elke zijde.',{f:1,c:0}],
    ['Teken de drie hoogtelijnen. Zet een punt waar ze de zijden raken.',{f:2}],
    ['De hoogtelijnen snijden elkaar in H. Zet punten halverwege H en elk hoekpunt.',{f:3}],
    ['Trek nu een cirkel. Alle negen punten liggen erop.',{c:360}]],
  teken:(q,i)=>V(NP,{k:'licht',d:3})+(i>=1?NP.map((p,j)=>L(...p,...bij.v[j],{k:GRIJS,s:1,d:2})).join(''):'')+(q.c>2?boog(...bij.N,bij.r,90,90+q.c,{k:VAK,d:4}):'')+bij.m.map(p=>C(...p,6,{k:VAK})).join('')+(i>=1?bij.v.map(p=>C(...p,6,{k:2})).join(''):'')+(i>=2?bij.h.map(p=>C(...p,6,{k:'#16233b'})).join('')+C(...bij.H,4,{k:0})+T(bij.H[0]+16,bij.H[1]+2,'H'):'')}));
  return uit;
})();

const HULP={
  'twee-hoeken':{
    snap:`<p>Het verschil zit in de plek van het <b>hoekpunt</b>. Kijk eens naar de boog vanaf twee plekken.</p><div data-uh-anim="cb-pizza"></div><p>De letter in het midden vertelt waar de hoek zit: ∠APB heeft zijn punt bij P.</p>`,
    voorkennis:[{naar:'vlakke-figuren.html',tekst:'Vlakke figuren',waarom:'Daar oefen je met hoeken in driehoeken en vierhoeken.'}]},
  'helft':{
    snap:`<p>Vergeet je steeds welke hoek de grote is? Denk aan een <b>televisie</b>. Zit je er dicht op, dan vult hij je hele beeld. Zit je ver weg, dan lijkt hij klein.</p><p>M ligt dichter bij de boog dan P. De hoek bij M is dus de grote: het dubbele.</p>`},
  'zelfde-boog':{
    snap:`<p>Denk aan een <b>voetballer</b> die naar het doel kijkt. Hoe breed ziet de speler het doel?</p><div data-uh-anim="cb-doel"></div><p>Elke omtrekshoek op dezelfde boog is de helft van dezelfde middelpuntshoek. Daarom zijn ze gelijk.</p>`,
    meer:`<p>Zeelieden gebruikten dit vroeger. Zie je twee vuurtorens onder een bekende hoek, dan ligt je schip op een cirkel door die torens. Meet je nog een tweede hoek, naar een andere toren, dan krijg je een tweede cirkel. Waar de cirkels elkaar snijden, is je schip.</p>`},
  'thales':{
    snap:`<p>Dat de hoek <b>precies</b> recht is, zie je als je een kopie van de driehoek maakt.</p><div data-uh-anim="cb-thales"></div><p>Dit lukt voor elk punt P op de cirkel, behalve A en B zelf.</p>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Met de rechte hoek kun je zijden berekenen.'}]},
  'koordenvierhoek':{
    snap:`<p>Waarom samen <b>180°</b>? Kijk welke boog elke hoek ziet.</p><div data-uh-anim="cb-bogen"></div><p>De helft van de hele cirkel is 180°. Zo groot zijn de twee hoeken samen.</p>`,
    meer:`<p>Een rechthoek is altijd een koordenvierhoek: overstaande hoeken zijn 90° en 90°. Een scheef parallellogram nooit. Daar zijn overstaande hoeken gelijk, dus samen alleen 180° als ze allebei 90° zijn.</p>`},
  'raaklijn-koorde':{
    snap:`<p>Zoek eerst de <b>stralen</b>. Kleur MA en MB. Je ziet dan een gelijkbenige driehoek.</p><ol><li>Raaklijn en straal: 90°. Dus ∠MAB = 90° − 50° = 40°.</li><li>MA = MB, dus ∠MBA is ook 40°.</li><li>Samen 180°, dus ∠AMB = 180° − 80° = 100°.</li></ol>`,
    meer:`<p>De hoek tussen raaklijn en koorde is even groot als een <b>omtrekshoek</b> op dezelfde boog. Kijk maar.</p><div data-uh-anim="cb-schuif"></div><p>Hier: 50° bij de raaklijn, en ook 50° bij elk punt P op de andere boog.</p>`},
  'congruent':{
    snap:`<p>Knip de driehoeken in gedachten uit en leg ze <b>op elkaar</b>.</p><div data-uh-anim="cb-passen"></div><p>Passen ze precies, dan zijn alle drie de zijden en alle drie de hoeken gelijk.</p>`,
    voorkennis:[{naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar gaat het om dezelfde vorm in een andere grootte.'}]},
  'kenmerken':{
    snap:`<p>Bouw een driehoek van <b>latten</b>. Wanneer kan er niets meer bewegen?</p><div data-uh-anim="cb-latten"></div><p>Bij ZZZ heb je drie latten. Ook dan zit alles muurvast. Daarom zie je in bruggen en kranen zoveel driehoeken.</p>`,
    meer:`<p>Waarom telt ZHH ook? Ken je twee hoeken, dan ken je de derde: samen zijn ze 180°. ZHH kun je dus altijd omzetten in HZH. En ZZR werkt door Pythagoras. Uit de schuine zijde en een andere zijde volgt de derde zijde, en dan heb je ZZZ.</p>`},
  'niet-genoeg':{
    snap:`<p>Bij HHH denk je aan een <b>foto</b> die je groter maakt. De vorm blijft precies hetzelfde.</p><div data-uh-anim="cb-foto"></div><p>Voor congruentie heb je dus altijd minstens één zijde nodig.</p>`,
    voorkennis:[{naar:'sinusregel-cosinusregel.html',tekst:'Sinusregel en cosinusregel',waarom:'Daar zie je waarom ZZH soms twee driehoeken geeft.'}]},
  'wat-is-bewijs':{
    snap:`<p>Een bewijs is een <b>ketting van stappen</b>. Er mag er geen een missen.</p><div data-uh-anim="cb-domino"></div><p>Schrijf daarom achter elke stap het woord “want” en maak de zin af.</p>`},
  'bewijs-helft':{
    snap:`<p>De lastigste stap is de <b>buitenhoek</b>. Kijk eerst naar één helft van de tekening.</p><div data-uh-anim="cb-buiten"></div><p>Aan de andere kant van PQ gebeurt hetzelfde met β.</p>`,
    meer:`<p>In dit bewijs ligt M binnen de hoek bij P. Er zijn nog twee gevallen. Ligt M <b>op</b> een been, dan heb je maar één driehoek nodig. Ligt M <b>buiten</b> de hoek, dan trek je de hoeken van elkaar af: 2β − 2α = 2 · (β − α). De uitkomst blijft de helft. Pas met alle drie de gevallen is het bewijs compleet.</p>`},
  'bewijs-raak':{
    snap:`<p>Je kunt de figuur <b>dubbelvouwen</b>. Dat geeft een idee, maar het is nog geen bewijs.</p><div data-uh-anim="cb-vouw"></div><p>Zijn de driehoeken congruent, dan zijn alle zijden die bij elkaar horen gelijk. Ook PA en PB.</p>`},
  'zelf-beginnen':{
    snap:`<p>Gebruik deze vragen bij elk bewijs.</p><ol><li>Wat is gegeven? Zet het in de tekening.</li><li>Wat moet ik bewijzen: gelijke zijden, een hoek, een rechte hoek?</li><li>Welke stelling gaat daarover?</li><li>Wat mist er nog om die stelling te gebruiken?</li></ol><p>Gaat het om gelijke zijden? Zoek dan twee congruente driehoeken.</p>`},
  'ceva':{
    snap:`<p>Beweeg punt S en let op de drie <b>verhoudingen</b>.</p><div data-uh-anim="cb-ceva"></div><p>Loop altijd rond in dezelfde richting. Anders draai je een verhouding om en klopt het niet.</p>`,
    meer:`<p>Drie bekende gevallen volgen hier direct uit. Bij <b>zwaartelijnen</b> zijn alle verhoudingen 1, dus het product is 1. Ze gaan dus altijd door één punt. Ook voor bissectrices en hoogtelijnen kun je het zo bewijzen.</p>`},
  'menelaos':{
    snap:`<p>Waarom komt er weer <b>1</b> uit? Meet de afstand van elk hoekpunt tot de lijn.</p><div data-uh-anim="cb-hoogtes"></div><p>Elke afstand staat één keer boven en één keer onder de streep.</p>`},
  'negenpunt':{
    snap:`<p>Bouw de cirkel op in <b>drie rondes</b> van drie punten.</p><div data-uh-anim="cb-negen"></div><p>Bij een bijzondere driehoek vallen punten samen. Bij een gelijkzijdige driehoek zie je er nog zes.</p>`,
    meer:`<p>Drie punten liggen altijd op één cirkel, als ze niet op een rechte lijn liggen. Een vierde punt meestal niet. Dat hier <b>negen</b> punten op één cirkel liggen, is dus heel bijzonder. Het middelpunt N ligt precies tussen H en het middelpunt M van de cirkel door de hoekpunten. Deze lijn heet de <b>lijn van Euler</b>.</p>`},
  'fout-kant':{geen:'fout en goed staan naast elkaar; de twee bogen staan in de animatie bij De koordenvierhoek'},
  'fout-meten':{geen:'fout en goed staan naast elkaar; het bewijs met de drie stralen oefen je bij Een bewijs opbouwen'},
  'fout-cirkel':{geen:'fout en goed staan naast elkaar met dezelfde stelling'},
  vervolg: [
    { naar: 'vectoren.html', tekst: 'Vectoren en coördinaten', waarom: 'Daar reken je met cirkels en lijnen in een assenstelsel.' },
    { naar: 'kegelsneden.html', tekst: 'Kegelsneden', waarom: 'Daar zie je welke figuren je krijgt als je een kegel doorsnijdt.' }
  ]
};
