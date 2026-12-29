/* Vectoren en coördinaten — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const VECTORANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,punt,haak,pijl,mens,pk,rij,nl:n1,VAK,BRUIN}=globalThis.WisBeeld,uit={},G=Math.PI/180,ROOD='#c2410c',GRIJS='#8a94a6',GROEN='#17703f';
  const rooster=(x0,y0,b,h,m)=>rij(b+1,i=>L(x0+i*m,y0,x0+i*m,y0-h*m,{k:'#dfe5ef',d:1.5}))+rij(h+1,i=>L(x0,y0-i*m,x0+b*m,y0-i*m,{k:'#dfe5ef',d:1.5}));

  /* Een routebeschrijving: 3 naar rechts, 2 omhoog, vanaf drie plekken. */
  zet('vc-route',maak({naam:'Dezelfde looproute wordt vanaf verschillende plekken gelopen',hoog:236,scenes:[
    ['Een vector is een looproute: 3 naar rechts en 2 omhoog.',{x:0,y:0,v:0}],
    ['De pijl is de rechte weg van begin naar eind.',{v:1}],
    ['Begin ergens anders en loop dezelfde route. De pijl schuift mee.',{x:4,y:1}],
    ['Lengte en richting blijven gelijk. Het is dus dezelfde vector. Waar je begint, maakt niet uit.',{x:3,y:3}]],
  teken:q=>{const m=34,P=(x,y)=>[40+m*(q.x+x),216-m*(q.y+y)],a=P(0,0),h=P(3,0),e=P(3,2);return rooster(40,216,8,6,m)+L(...a,...h,{k:BRUIN,d:4,s:1})+L(...h,...e,{k:BRUIN,d:4,s:1})+T((a[0]+h[0])/2,a[1]+(q.y<.5?-8:18),'3',{k:BRUIN,m:18})+T(h[0]+14,(h[1]+e[1])/2+6,'2',{k:BRUIN,m:18})+(q.v>.02?pijl(...a,a[0]+(e[0]-a[0])*q.v,a[1]+(e[1]-a[1])*q.v,{k:VAK,d:5}):'')+C(...a,5,{k:0});}}));

  /* Lopen op een varend schip: verplaatsing van het schip plus de eigen wandeling. */
  uit.som=[[150,0],[60,90]];
  zet('vc-schip',maak({naam:'Iemand steekt het dek over terwijl het schip vaart; de twee verplaatsingen tellen op',hoog:236,scenes:[
    ['Je staat aan de rand van een dek. Het schip ligt stil.',{s:0,w:0}],
    ['Het schip vaart. Jij staat stil op het dek en gaat vanzelf mee: vector a.',{s:1}],
    ['Nu loop je schuin over het dek: vector b. Die begint waar a ophoudt.',{w:1}],
    ['Vanaf de kade gezien ging je in één rechte lijn: a + b.',{w:1}]],
  teken:(q,i)=>{const [a,b]=uit.som,x=20+a[0]*q.s,p=[70,190],A=[p[0]+a[0]*q.s,190],E=[A[0]+b[0]*q.w,190-b[1]*q.w];return R(0,30,360,196,{k:'#e1edf9',r:false})+V([[x,70],[x+120,70],[x+160,135],[x+120,200],[x,200]],{k:'#fff',d:3})+(q.s>.05?pijl(...p,...A,{k:VAK,d:5}):'')+(q.w>.05?pijl(...A,...E,{k:BRUIN,d:5}):'')+(i===3?pijl(...p,...E,{k:ROOD,d:5}):'')+(q.s>.6?T(130,216,'a',{k:VAK,m:20}):'')+(q.w>.6?T(268,152,'b',{k:BRUIN,m:20}):'')+(i===3?T(150,130,'a + b',{k:ROOD,m:20}):'')+mens(E[0],E[1]+4,2);}}));

  /* Fiets 5 vakjes, wind 2 vakjes: mee, tegen. */
  zet('vc-wind',maak({naam:'Een fietser heeft wind mee en daarna wind tegen; de windpijl klapt om',hoog:206,scenes:[
    ['Een fietser rijdt 5 m/s: vector a. De wind waait met 2 m/s: vector b.',{b:1,k:0}],
    ['Wind mee: a + b. Zet de pijlen achter elkaar. Samen 7 m/s.',{b:1,k:1}],
    ['De wind draait om. De pijl b klapt om en heet nu −b. Even lang, andere kant op.',{b:-1}],
    ['Wind tegen: a + (−b) = a − b. Je houdt 3 m/s over.',{b:-1}]],
  teken:(q,i)=>{const m=40,A=[36,70],E=[A[0]+5*m,70],y=100;return rooster(36,190,7,3,m)+pijl(...A,...E,{k:VAK,d:6})+T(136,58,'a',{k:VAK,m:20})+(q.k<.5?pijl(36,y+20,116,y+20,{k:BRUIN,d:6})+T(130,y+26,'b',{k:BRUIN,m:20}):(Math.abs(q.b)>.12?pijl(E[0],y,E[0]+2*m*q.b,y,{k:BRUIN,d:6}):'')+T(E[0]+m*q.b,y-8,q.b<0?'−b':'b',{k:BRUIN,m:20})+pijl(36,150,36+m*(5+2*q.b),150,{k:ROOD,d:6})+T(120,176,i<2?'a + b':i===3?'a − b':'',{k:ROOD,m:20}));}}));

  /* Een slee met een touw van vaste kracht 50 N. */
  uit.slee=h=>[50*Math.cos(h*G),50*Math.sin(h*G)];
  zet('vc-slee',maak({naam:'Een touw trekt een slee; bij een steilere hoek wordt het horizontale deel kleiner',hoog:226,scenes:[
    ['Je trekt een slee met 50 N. Het touw hangt schuin: 20°. Bijna alle kracht gaat vooruit.',{h:20}],
    ['Trek steiler: 50°. Het deel vooruit wordt kleiner. Het deel omhoog groeit.',{h:50}],
    ['Nog steiler: 75°. Je tilt de slee bijna op, maar hij gaat nauwelijks vooruit.',{h:75}],
    ['Vooruit is 50 · cos α. Omhoog is 50 · sin α. Samen zijn ze even sterk als het schuine touw.',{h:35}]],
  teken:q=>{const A=[90,190],[x,y]=uit.slee(q.h),m=3.3,P=[A[0]+m*x,A[1]-m*y];return L(6,206,354,206,{k:GRIJS,d:3})+R(20,176,70,14,{k:2})+lijnpad([[14,206],[90,206],[102,196]],{d:4})+L(34,190,34,206)+L(76,190,76,206)+L(P[0],A[1],...P,{s:1,k:GRIJS})+L(A[0],P[1],...P,{s:1,k:GRIJS})+pijl(...A,P[0],A[1],{k:GROEN,d:5})+pijl(...A,A[0],P[1],{k:ROOD,d:5})+pijl(...A,...P,{k:VAK,d:6})+T(Math.max(P[0]+8,150),A[1]-8,`${n1(x)} N`,{k:GROEN,a:'start',m:18})+T(A[0]-8,Math.max(P[1]+18,30),`${n1(y)} N`,{k:ROOD,a:'end',m:18})+T(P[0]+8,P[1]+4,'50 N',{k:VAK,a:'start',m:18})+T(200,24,`α = ${n1(q.h)}°`,{a:'start'});}}));

  /* De schaduw van b op a. a = 5, b = 4 eenheden van 40 px. */
  uit.schaduw=h=>5*4*Math.cos(h*G);
  zet('vc-schaduw',maak({naam:'De schaduw van vector b op vector a wordt korter, nul en daarna negatief als b draait',hoog:246,scenes:[
    ['Schijn met een lamp recht op a. De schaduw van b valt op a.',{h:30}],
    ['Het inproduct is: de lengte van a keer de lengte van de schaduw.',{h:30}],
    ['Draai b verder. De schaduw wordt korter, dus het inproduct wordt kleiner.',{h:60}],
    ['Bij 90° is er geen schaduw. Het inproduct is 0.',{h:90}],
    ['Verder dan 90°: de schaduw valt aan de andere kant. Het inproduct is negatief.',{h:125}]],
  teken:q=>{const A=[130,176],P=pk(...A,130,q.h),w=uit.schaduw(q.h);return rij(9,i=>L(40+i*34,30,40+i*34,42,{k:'#f4b03c',d:3}))+L(20,176,345,176,{k:GRIJS,s:1,d:2})+L(...P,P[0],176,{s:1,k:'#f4b03c'})+pijl(...A,A[0]+190,176,{k:VAK,d:5})+(Math.abs(P[0]-A[0])>3?L(A[0],182,P[0],182,{k:'#16233b',d:9,o:.45}):'')+pijl(...A,...P,{k:BRUIN,d:5})+T(300,166,'a',{k:VAK,m:20})+T(P[0]+(q.h>90?-14:16),P[1]+2,'b',{k:BRUIN,m:20})+T(180,228,`5 · ${n1(4*Math.cos(q.h*G),1).replace('−0,0','0,0')} = ${n1(w,1).replace('−0,0','0,0')}`,{m:20,k:w<-.05?ROOD:VAK});}}));

  /* Een wandeling langs een lijn: steunpunt plus t keer de richtingsvector. */
  zet('vc-stappen',maak({naam:'Een mannetje loopt in gelijke stappen langs een rechte lijn',hoog:236,scenes:[
    ['Spring eerst van O naar het steunpunt. Daar begint de wandeling: t = 0.',{t:0}],
    ['Zet één stap: 2 opzij en 1 omhoog. Nu is t = 1.',{t:1}],
    ['Nog twee stappen in dezelfde richting: t = 3.',{t:3}],
    ['Achteruit kan ook: t = −1. Alle punten samen vormen de lijn.',{t:-1}]],
  teken:(q,i)=>{const m=32,P=(x,y)=>[70+x*m,216-y*m],S=P(1,2),U=P(1+2*q.t,2+q.t);return rooster(38,216,9,6,m)+(i===3?L(...P(-1,1),...P(8,5.5),{k:'#7795e8',d:4}):'')+pijl(...P(0,0),...S,{k:GRIJS,d:3})+T(58,212,'O')+[-1,0,1,2,3].filter(t=>i===3||t<=q.t+.02&&t>=0).map(t=>C(...P(1+2*t,2+t),5,{k:t?VAK:2})).join('')+(Math.abs(q.t)>.05?pijl(...S,...U,{k:VAK,d:5}):'')+mens(U[0],U[1]-6,2)+T(S[0]+22,S[1]+26,'steunpunt',{m:15,a:'start',k:BRUIN})+T(300,206,`t = ${n1(q.t,Number.isInteger(q.t)?0:1)}`,{m:20,k:VAK});}}));

  /* Een kwartslag: het driehoekje 2 bij 1 draait mee. */
  zet('vc-kwart',maak({naam:'Een pijl met zijn driehoekje draait een kwartslag; de kentallen wisselen om',hoog:246,scenes:[
    ['De pijl (2, 1). Het trapje eronder is 2 opzij en 1 omhoog.',{h:0}],
    ['Draai alles een kwartslag. De pijlen staan nu loodrecht op elkaar.',{h:90}],
    ['Het trapje ligt op zijn kant. Nu is het 1 opzij en 2 omhoog. Opzij gaat naar links, dus er komt een min.',{h:90}],
    ['Zo wordt (2, 1) de pijl (−1, 2). Verwissel de kentallen en verander één teken.',{h:90}]],
  teken:(q,i)=>{const m=70,A=[150,216],p=[[0,0],[2*m,0],[2*m,-m]].map(([x,y])=>[A[0]+x,A[1]+y]),d=WisBeeld.draai(p,A,q.h);return L(20,216,340,216,{k:GRIJS,d:2})+V(p,{k:'licht',r:false})+lijnpad(p,{k:'#7795e8',s:1})+pijl(...p[0],...p[2],{k:VAK,d:5})+T(p[2][0]+4,p[2][1]-10,'(2, 1)',{k:VAK,m:18})+(q.h>1?V(d,{k:2,o:.35,r:false})+lijnpad(d,{k:BRUIN,s:1})+pijl(...d[0],...d[2],{k:ROOD,d:5}):'')+(q.h>89?haak(p[2],A,d[2],16):'')+(i>=2?T(116,58,'1',{k:BRUIN,m:18})+T(166,140,'2',{k:BRUIN,m:18}):'')+(i===3?T(66,56,'(−1, 2)',{k:ROOD,m:18}):'');}}));

  /* Evenwijdige lijnen 3x + 4y = c. Eén stap loodrecht verder maakt c 5 groter. Zonder assen getekend. */
  zet('vc-lijnen',maak({naam:'Een lijn schuift evenwijdig op naar punt P; de uitkomst van 3x plus 4y groeit met 5 per stap',hoog:240,scenes:[
    ['Op deze lijn is 3x + 4y overal 5. Punt P ligt er niet op.',{d:0}],
    ['Schuif de lijn 1 stap loodrecht op. Nu is 3x + 4y overal 10. Er kwam 5 bij.',{d:1}],
    ['Elke stap geeft er 5 bij. Dat is de lengte van de normaalvector (3, 4).',{d:3}],
    ['Bij P is de uitkomst 35. Dat is 30 meer, dus 30 : 5 = 6 stappen.',{d:6}]],
  teken:q=>{const m=26,u=[.6,-.8],w=[.8,.6],B=[95,186],l=d=>{const c=[B[0]+u[0]*m*d,B[1]+u[1]*m*d];return [c[0]-w[0]*78,c[1]-w[1]*78,c[0]+w[0]*78,c[1]+w[1]*78];},P=[B[0]+u[0]*m*6,B[1]+u[1]*m*6],e=[B[0]+u[0]*m*q.d,B[1]+u[1]*m*q.d];return L(...l(0),{k:VAK,d:4})+rij(7,i=>i&&i<=q.d+.02?L(...l(i),{k:'#b9c6e6',d:2}):'')+(q.d>.02?L(...l(q.d),{k:BRUIN,d:4})+L(...B,...e,{k:ROOD,d:4}):'')+rij(7,i=>i<=q.d+.02?C(B[0]+u[0]*m*i,B[1]+u[1]*m*i,4,{k:0}):'')+C(...P,6,{k:ROOD})+T(P[0]+16,P[1]+2,'P',{m:20})+T(345,196,`3x + 4y = ${n1(5+5*q.d)}`,{m:20,k:BRUIN,a:'end'})+T(345,222,`afstand ${n1(q.d)}`,{m:18,k:ROOD,a:'end'});}}));

  /* Kwadraat afsplitsen: x² + 6x. */
  zet('vc-vierkant',maak({naam:'Een vierkant en twee stroken worden met een hoekje aangevuld tot een groter vierkant',hoog:246,scenes:[
    ['Een vierkant van x bij x, en een strook van x bij 6. Samen x² + 6x.',{s:0,h:0}],
    ['Knip de strook in tweeën: twee stroken van x bij 3. Leg er één onder.',{s:1}],
    ['Er mist een hoekje van 3 bij 3. Dat is 9.',{s:1,h:0}],
    ['Leg de 9 erbij. Nu is het een vierkant: (x + 3)². Dus x² + 6x = (x + 3)² − 9.',{h:1}]],
  teken:(q,i)=>{const x=110,d=48,X=70,Y=34,w=[X+x+d+(X-X-x-d)*q.s,Y+(x)*q.s];return R(X,Y,x,x,{k:1})+T(X+x/2,Y+x/2+6,'x²',{m:22})+R(X+x,Y,d,x,{k:2})+T(X+x+d/2,Y+x/2+6,'3x',{m:18})+(q.s<.5?R(w[0],w[1],d,x,{k:2,o:1-q.s*2})+T(X+x+d*1.5,Y+x/2+6,'3x',{m:18,o:1-q.s*2}):R(X,Y+x,x,d,{k:2,o:q.s*2-1})+T(X+x/2,Y+x+d/2+6,'3x',{m:18,o:q.s*2-1}))+(q.s>.95?(q.h>.05?R(X+x,Y+x,d,d,{k:3,o:q.h}):R(X+x,Y+x,d,d,{k:'none',s:1}))+T(X+x+d/2,Y+x+d/2+6,i>=2?'9':'?',{m:18}):'')+T(X+x/2,Y-10,'x',{m:18})+T(X+x+d/2,Y-10,'3',{m:18})+T(X-14,Y+x/2+6,'x',{m:18})+(q.s>.9?T(X-14,Y+x+d/2+6,'3',{m:18}):T(X+x+d*1.5,Y-10,'3',{m:18}))+(i===3?T(X+(x+d)/2,Y+x+d+26,'(x + 3)² = x² + 6x + 9',{k:VAK,m:18}):'');}}));

  /* Een wiel op een weg: de spaak naar het raakpunt staat loodrecht op de weg. */
  zet('vc-wiel',maak({naam:'Een wiel staat op een weg; ook op een helling staat de spaak loodrecht op de weg',hoog:240,scenes:[
    ['Een wiel raakt de weg in één punt. De weg is de raaklijn.',{h:0,s:0}],
    ['De spaak naar dat punt is de kortste weg van de as naar de weg. Die staat loodrecht.',{s:1}],
    ['Op een helling geldt hetzelfde. De spaak draait mee en blijft loodrecht op de weg.',{h:25}],
    ['Ken je de spaak, dan ken je dus een normaalvector van de weg.',{h:25}]],
  teken:q=>{const Q=[180,186],M=pk(...Q,82,90+q.h),a=pk(...Q,170,q.h),b=pk(...Q,170,180+q.h);return L(...a,...b,{k:GRIJS,d:6})+C(...M,82,{k:'#e1edf9',d:7})+rij(8,i=>{const e=pk(...M,79,q.h+45*i+22);return L(...M,...e,{k:'#b9c6e6',d:2});})+(q.s>.02?pijl(...M,M[0]+(Q[0]-M[0])*q.s,M[1]+(Q[1]-M[1])*q.s,{k:ROOD,d:5}):'')+(q.s>.95?haak(M,Q,a,16):'')+C(...M,7,{k:2})+T(M[0]-16,M[1]-10,'M',{m:20})+C(...Q,6,{k:VAK})+T(Q[0]+10,Q[1]+28,'P',{m:20,k:VAK});}}));

  /* Radar: hoek en afstand. */
  zet('vc-radar',maak({naam:'Een radar draait en ziet een schip: eerst de hoek, dan de afstand',hoog:246,scenes:[
    ['Een radar begint naar rechts te kijken. Daar is de hoek 0°.',{h:0,r:0}],
    ['De straal draait tegen de klok in. Bij 150° ziet hij een schip.',{h:150,r:0}],
    ['De ringen geven de afstand: 4. Hoek en afstand zijn genoeg om het schip te vinden.',{r:1}],
    ['Je kunt ook lopen: 4 · cos 150° opzij en 4 · sin 150° omhoog. Dat is 3,5 naar links en 2 omhoog.',{r:1}]],
  teken:(q,i)=>{const O=[190,196],m=38,P=pk(...O,4*m,150),e=pk(...O,4.6*m,q.h);return rij(4,k=>boog(...O,(k+1)*m,0,180,{k:'#b9c6e6',d:2}))+L(10,196,352,196,{k:GRIJS,d:2})+[1,2,3,4].map(k=>T(O[0]+k*m,216,k,{m:15,k:GRIJS})).join('')+(q.h>1?punt(...O,28,0,q.h,{k:2,r:false,o:.7}):'')+L(...O,...e,{k:GROEN,d:4})+(q.r>.05?L(...O,O[0]+(P[0]-O[0])*q.r,O[1]+(P[1]-O[1])*q.r,{k:ROOD,d:5}):'')+(i===3?pijl(...O,P[0],196,{k:VAK,d:4})+pijl(P[0],196,...P,{k:VAK,d:4})+T(118,190,'3,5',{k:VAK,m:18})+T(P[0]-8,164,'2',{k:VAK,m:18,a:'end'}):'')+(q.h>140?C(...P,8,{k:ROOD}):'')+C(...O,5,{k:0})+T(250,150,`${n1(q.h)}°`,{k:BRUIN,m:20})+(i===2?T(140,142,'4',{k:ROOD,m:20}):'');}}));
  return uit;
})();

const HULP={
  'wat-is-een-vector':{
    snap:`<p>Denk aan een <b>routebeschrijving</b>: 3 straten naar rechts, dan 2 omhoog. Die kun je overal in de stad volgen.</p><div data-uh-anim="vc-route"></div><p>Schuif je de pijl op, dan blijven de kentallen gelijk.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar oefen je met punten in een assenstelsel.'}]},
  'optellen':{
    snap:`<p>Je loopt over een varend schip. Dan maak je <b>twee verplaatsingen</b> tegelijk.</p><div data-uh-anim="vc-schip"></div><p>Leg de tweede pijl aan de punt van de eerste. De som gaat rechtstreeks van begin naar eind.</p>`,
    meer:`<p>De volgorde maakt niet uit: a + b = b + a. Teken je beide routes, dan ontstaat een <b>parallellogram</b>. De som is de diagonaal vanaf het begin.</p><p>Je mag de lengtes meestal niet optellen. De weg langs a en b is een omweg. De som is korter, behalve als beide pijlen precies dezelfde kant op wijzen.</p>`},
  'aftrekken':{
    snap:`<p>Aftrekken is optellen met een <b>omgeklapte pijl</b>. Denk aan fietsen met wind mee en wind tegen.</p><div data-uh-anim="vc-wind"></div><p>Een min voor een vector betekent dus: even lang, maar de andere kant op.</p>`,
    meer:`<p>Waarom is AB = B − A? Loop van A naar B via de oorsprong. Eerst van A terug naar O: dat is −A. Dan van O naar B: dat is B. Samen: B − A.</p>`},
  'lengte':{
    snap:`<p>De kentallen vormen een trapje: 4 opzij en 3 omhoog. De pijl is de schuine zijde.</p><ol><li>4² + 3² = 25, dus de lengte is √25 = 5.</li><li>De hoek vind je met de tangens: 3 : 4.</li><li>Wijst de pijl naar links? Neem dan 180° min of plus de scherpe hoek.</li><li>Wijst hij naar rechtsonder? Neem 360° min de scherpe hoek.</li></ol>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar oefen je het berekenen van de schuine zijde.'},{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'De hoek bereken je met de tangens.'}]},
  'ontbinden':{
    snap:`<p>Trek een <b>slee</b> met een touw. Een deel van je kracht gaat vooruit, een deel omhoog.</p><div data-uh-anim="vc-slee"></div><p>De cosinus hoort bij het deel dat aan de hoek vastzit. Hier is dat vooruit.</p>`,
    meer:`<p>Waarom is 43,3 + 25 niet 50? Omdat de delen loodrecht op elkaar staan. Dan geldt Pythagoras: 43,3² + 25² ≈ 50².</p><p>Je mag een vector in elke twee richtingen ontbinden, niet alleen horizontaal en verticaal. Op een helling kies je vaak langs de helling en loodrecht erop.</p>`},
  'inproduct':{
    snap:`<p>Wat <b>betekent</b> dat getal? Kijk naar de schaduw van de ene pijl op de andere.</p><div data-uh-anim="vc-schaduw"></div><p>Hoe meer de pijlen dezelfde kant op wijzen, hoe langer de schaduw en hoe groter het inproduct.</p>`,
    meer:`<p>In de natuurkunde kom je het inproduct tegen bij <b>arbeid</b>. Arbeid is het inproduct van kracht en verplaatsing. Alleen het deel van de kracht langs de weg telt mee. Trek je loodrecht op de weg, dan is de arbeid 0.</p>`},
  'loodrecht':{geen:'de schaduw die nul en negatief wordt, staat in de animatie bij Het inproduct'},
  'hoek':{
    snap:`<p>Doe het in vier stappen.</p><ol><li>Inproduct: 5 · 2 + 1 · 3 = 13.</li><li>Lengte van a: √(25 + 1) = √26.</li><li>Lengte van b: √(4 + 9) = √13.</li><li>13 : (√26 · √13) ≈ 0,707, en cos⁻¹(0,707) ≈ 45°.</li></ol><p>Zet haakjes om de noemer. Anders deelt je rekenmachine alleen door √26.</p>`,
    meer:`<p>Dit is de <b>cosinusregel</b> in een andere vorm. Teken de driehoek met zijden a, b en a − b. Werk |a − b|² uit met kentallen. Vergelijk dat met |a|² + |b|² − 2 · |a| · |b| · cos(hoek). Dan zie je dat |a| · |b| · cos(hoek) gelijk is aan a₁b₁ + a₂b₂.</p>`},
  'vectorvoorstelling':{
    snap:`<p>Zie de lijn als een <b>wandeling</b> met gelijke stappen. De letter t telt je stappen.</p><div data-uh-anim="vc-stappen"></div><p>Een halve stap mag ook: dan is t = 0,5.</p>`,
    meer:`<p>Eén lijn heeft veel voorstellingen. Je mag elk punt van de lijn als steunpunt nemen. De richtingsvector mag je langer maken of omdraaien. Alleen hoort er dan een andere t bij hetzelfde punt.</p>`},
  'normaalvector':{
    snap:`<p>Waarom <b>verwissel</b> je de kentallen? Draai een pijl een kwartslag en kijk naar het trapje.</p><div data-uh-anim="vc-kwart"></div><p>Controleer het met het inproduct: 2 · (−1) + 1 · 2 = 0.</p>`,
    meer:`<p>Waarom staan die getallen in de vergelijking? Kies een vast punt A op de lijn. Voor elk ander punt P van de lijn staat AP loodrecht op de normaalvector. Het inproduct is dus 0. Werk je dat uit, dan krijg je x − 2y = −1.</p>`},
  'afstand-lijn':{
    snap:`<p>Waarom deel je door <b>5</b>? Schuif de lijn stap voor stap naar P.</p><div data-uh-anim="vc-lijnen"></div><p>De uitkomst telt dus vijf keer zo snel als de echte afstand. Daarom deel je door 5.</p>`},
  'cirkel':{
    snap:`<p>Pak een touw van 3 lang en zet één kant vast in (2, 1). Het potlood aan de andere kant tekent de cirkel.</p><ol><li>Hoe ver ben je opzij? x − 2.</li><li>Hoe ver omhoog? y − 1.</li><li>Het touw is de schuine zijde: (x − 2)² + (y − 1)² = 3².</li></ol><p>Test met het punt (5, 1): 3² + 0² = 9. Dat klopt.</p>`},
  'afsplitsen':{
    snap:`<p><b>Kwadraat afsplitsen</b> kun je echt neerleggen. Hier met x² + 6x.</p><div data-uh-anim="vc-vierkant"></div><p>Neem steeds de helft van het getal voor x. Het hoekje is die helft in het kwadraat.</p>`,
    meer:`<p>Rechts kan ook 0 of een negatief getal komen te staan. Bij 0 is de cirkel gekrompen tot één punt. Bij een negatief getal is er geen enkel punt: een kwadraat plus een kwadraat is nooit negatief.</p>`,
    voorkennis:[{naar:'herleidlab.html',tekst:'Herleiden',waarom:'Daar oefen je (x + 3)² uitwerken.'}]},
  'raaklijn':{
    snap:`<p>Denk aan een <b>wiel op de weg</b>. De weg raakt het wiel in één punt.</p><div data-uh-anim="vc-wiel"></div><p>Teken bij een raaklijn dus altijd eerst de straal naar het raakpunt.</p>`,
    meer:`<p>Twijfel je of een lijn raakt? Bereken de afstand van het middelpunt tot de lijn. Is die precies de straal, dan raakt de lijn. Is die kleiner, dan zijn er twee snijpunten. Is die groter, dan is er geen.</p>`},
  'pool':{
    snap:`<p>Zo werkt een <b>radar</b>: hij kent een hoek en een afstand.</p><div data-uh-anim="vc-radar"></div><p>Heb je x en y nodig? Dan maak je er weer een rechthoekige driehoek van.</p>`,
    meer:`<p>In poolcoördinaten worden sommige krommen heel eenvoudig. De cirkel om O met straal 3 is gewoon r = 3. En maak je r steeds groter terwijl φ draait, dan krijg je een spiraal.</p>`},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar; waarom het B − A is, staat bij Aftrekken en vermenigvuldigen'},
  'fout-kwadrant':{
    snap:`<p>Maak eerst een <b>schetsje</b> van de pijl. Reken dan zonder mintekens: tan⁻¹(2 : 3) ≈ 33,7°.</p><ul><li>rechtsboven: 33,7°</li><li>linksboven: 180° − 33,7° = 146,3°</li><li>linksonder: 180° + 33,7° = 213,7°</li><li>rechtsonder: 360° − 33,7° = 326,3°</li></ul>`},
  'fout-teken':{geen:'fout en goed staan naast elkaar met dezelfde vergelijking'},
  vervolg: [
    { naar: 'matrices.html', tekst: 'Matrices en determinanten', waarom: 'Daar vervorm je het vlak met een blok getallen.' },
    { naar: 'kegelsneden.html', tekst: 'Kegelsneden', waarom: 'Daar reken je met parabolen, ellipsen en hyperbolen.' },
    { naar: '../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar tel je krachten als pijlen bij elkaar op.' }
  ]
};
