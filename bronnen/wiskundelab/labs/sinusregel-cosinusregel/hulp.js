/* Sinusregel en cosinusregel — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const SINUSANIM=(()=>{
  const {maak,zet,T,L,V,C,lijnpad,boog,punt,haak,pijl,pk,nl:n1,VAK,BRUIN,INKT}=globalThis.WisBeeld,uit={},G=Math.PI/180,ROOD='#c2410c',GRIJS='#8a94a6',s=g=>Math.sin(g*G),c=g=>Math.cos(g*G);

  /* Een schaar: benen van 150 lang, hoek h. De opening is 2 · 150 · sin(h/2). */
  uit.schaar=h=>2*150*s(h/2);
  zet('sr-schaar',maak({naam:'Een schaar gaat verder open; de afstand tussen de punten groeit mee met de hoek',hoog:230,scenes:[
    ['Een schaar. De hoek bij het scharnier hoort bij de opening aan de overkant.',{h:30}],
    ['Maak de hoek groter. De opening aan de overkant wordt ook groter.',{h:70}],
    ['Bijna dicht: een kleine hoek en een kleine opening. Ze horen bij elkaar. Daarom krijgen ze dezelfde letter.',{h:14}]],
  teken:q=>{const S=[70,115],a=pk(...S,190,q.h/2),b=pk(...S,190,-q.h/2);return punt(...S,46,-q.h/2,q.h/2,{k:2,r:false})+L(...S,...a,{d:7,k:GRIJS})+L(...S,...b,{d:7,k:GRIJS})+C(44,88,16,{k:'none',d:6,r:VAK})+C(44,142,16,{k:'none',d:6,r:VAK})+L(56,99,...S,{d:7,k:VAK})+L(56,131,...S,{d:7,k:VAK})+C(...S,5,{k:0})+L(...a,...b,{k:ROOD,d:4})+T(S[0]+68,121,'A',{k:BRUIN,m:18})+T(a[0]+22,121,'a',{k:ROOD,m:20});}}));

  /* Eén hoogtelijn, twee rechthoekige driehoeken. A = 50°, B = 60°, AB = 260 px. */
  const HD=uit.hoogte=(()=>{const al=50,be=60,l=260,b=l*s(be)/s(al+be),a=l*s(al)/s(al+be);return {al,be,l,a,b,h:b*s(al),voet:b*c(al)};})();
  zet('sr-hoogte',maak({naam:'Een hoogtelijn verdeelt een driehoek in twee rechthoekige driehoeken met dezelfde hoogte',hoog:236,scenes:[
    ['Een driehoek zonder rechte hoek. Sinus werkt hier nog niet.',{h:0,l:0,r:0}],
    ['Zet een paal rechtop onder C. Nu heb je twee rechthoekige driehoeken.',{h:1}],
    ['Links is b de schuine zijde. De paal is h = b · sin A.',{l:1,r:0}],
    ['Rechts is a de schuine zijde. Dezelfde paal is h = a · sin B.',{l:0,r:1}],
    ['Het is één paal. Dus b · sin A en a · sin B zijn even groot.',{l:1,r:1}]],
  teken:(q,i)=>{const A=[50,206],B=[310,206],F=[50+HD.voet,206],P=[F[0],206-HD.h];return V([A,F,P],{k:1,r:false,o:.5*q.l+.12})+V([F,B,P],{k:2,r:false,o:.55*q.r+.12})+V([A,B,P],{k:'none',d:3})+(q.h>.02?L(F[0],206,F[0],206-HD.h*q.h,{k:ROOD,d:6}):'')+(q.h>.95?haak(A,F,P):'')+T(36,216,'A')+T(324,216,'B')+T(P[0],P[1]-8,'C')+T(82,110,'b')+T(272,110,'a')+(q.h>.95?T(F[0]+14,150,'h',{k:ROOD,m:18}):'')+(i===4?T(180,228,'b · sin A = a · sin B',{m:18,k:VAK}):'');}}));

  /* Twee plattegronden die even breed zijn als hun sinus: hoek 30 en 60 is niet zijde 1 en 2. */
  uit.zijden=[30,60].map(s);
  zet('sr-dubbel',maak({naam:'Bij een vaste schuine zijde groeit de overstaande zijde niet even snel als de hoek',hoog:226,scenes:[
    ['Een ladder van 10 m. Bij 30° komt hij 5 m hoog.',{h:30}],
    ['Zet hem twee keer zo steil: 60°. Komt hij nu 10 m hoog?',{h:60}],
    ['Nee: 8,7 m. De hoogte groeit mee met de sinus van de hoek, niet met de hoek zelf.',{h:60}]],
  teken:(q,i)=>{const A=[80,200],P=pk(...A,180,q.h);return L(20,200,340,200)+punt(...A,40,0,q.h,{k:2,r:false})+L(...A,...P,{d:7,k:BRUIN})+L(P[0],200,...P,{k:ROOD,d:4})+T(A[0]+66,188,`${Math.round(q.h)}°`,{k:BRUIN})+T(P[0]+12,200-90*s(q.h)+6,`${n1(10*s(q.h),1)} m`,{k:ROOD,a:'start',m:18})+(i===2?L(80,20,330,20,{k:GRIJS,s:1,d:2})+T(330,38,'10 m',{k:GRIJS,a:'end'}):'');}}));

  /* Een hek aan een paal C. Hoek A = 35°, b = 8, a = 5,5: het hek raakt de grond op twee plekken. */
  const ZW=uit.zwaai=(()=>{const al=35,b=8,a=5.5,h=b*s(al),x=b*c(al),w=Math.sqrt(a*a-h*h);return {al,b,a,h,x,w,b1:180-Math.asin(b*s(al)/a)/G,b2:Math.asin(b*s(al)/a)/G};})();
  zet('sr-zwaai',maak({naam:'Een touw van vaste lengte zwaait om C en raakt de grond op twee plekken',hoog:236,scenes:[
    ['Aan punt C hangt een strak touw: zijde a. Het zwaait. Waar raakt het de grond?',{g:-20,p:0,r:0}],
    ['Hier: de eerste driehoek. Hoek B is scherp.',{g:-Math.asin(ZW.h/ZW.a)/G,p:1}],
    ['Zwaai verder. Het touw komt onder de grond en raakt de grond nog een keer.',{g:-180+Math.asin(ZW.h/ZW.a)/G,r:1}],
    ['Twee plekken, twee driehoeken. De twee hoeken B zijn samen 180°.',{g:-180+Math.asin(ZW.h/ZW.a)/G}]],
  teken:(q,i)=>{const m=27,A=[36,176],Q=[A[0]+m*ZW.x,A[1]-m*ZW.h],e=pk(...Q,m*ZW.a,q.g),B2=[A[0]+m*(ZW.x+ZW.w),176],B1=[A[0]+m*(ZW.x-ZW.w),176];return (i===3?V([A,B2,Q],{k:1,r:false,o:.35})+V([A,B1,Q],{k:2,r:false,o:.6}):'')+L(16,176,350,176,{k:GRIJS})+boog(...Q,m*ZW.a,-175,0,{k:GRIJS,s:1,d:1.8})+L(...A,...Q,{d:3.5})+L(...Q,...e,{k:ROOD,d:5})+(i===3?L(...Q,...B2,{k:ROOD,d:5}):'')+C(...Q,5,{k:0})+(q.p>.9?C(...B2,6,{k:VAK})+T(B2[0]+6,200,'B₂',{k:VAK}):'')+(q.r>.9?C(...B1,6,{k:2})+T(B1[0]-4,200,'B₁',{k:BRUIN}):'')+T(24,196,'A')+T(Q[0],Q[1]-12,'C')+T(80,114,'b')+(i===3?T(238,226,`${n1(ZW.b1,1)}° + ${n1(ZW.b2,1)}° = 180°`,{m:16}):'');}}));

  /* Twee latten met een scharnier: b = 5, c = 8. Bij 60° is a = 7, bij 90° √89, bij 120° √129. */
  uit.kwad=g=>89-80*c(g);
  zet('sr-scharnier',maak({naam:'Twee latten aan een scharnier; de balk a in het kwadraat wordt vergeleken met b kwadraat plus c kwadraat',hoog:262,scenes:[
    ['Twee latten, 5 en 8 lang, met een scharnier bij A. Bij 90° geldt Pythagoras: a² = 25 + 64 = 89.',{h:90}],
    ['Knijp de latten naar elkaar toe: 60°. De overkant wordt korter. Er gaat 40 af: a² = 49.',{h:60}],
    ['Duw ze uit elkaar: 120°. De overkant wordt langer. Er komt 40 bij: a² = 129.',{h:120}],
    ['De correctie is 2 · b · c · cos A. Bij een stompe hoek is de cosinus negatief. Min min wordt plus.',{h:120}]],
  teken:q=>{const m=19,A=[130,176],P=pk(...A,5*m,q.h),B=[130+8*m,176],k=uit.kwad(q.h);return punt(...A,28,0,q.h,{k:2,r:false})+L(...A,...B,{d:7,k:VAK})+L(...A,...P,{d:7,k:VAK})+L(...P,...B,{k:ROOD,d:4})+C(...A,5,{k:0})+T(210,198,'c = 8',{k:VAK})+T((A[0]+P[0])/2-14,(A[1]+P[1])/2-6,'b = 5',{k:VAK,a:'end'})+T((P[0]+B[0])/2+16,(P[1]+B[1])/2-12,'a',{k:ROOD,m:20})+T(118,198,`${Math.round(q.h)}°`,{k:BRUIN,a:'end'})+
    L(40,244,40+1.7*89,244,{k:'#b9c6e6',d:16})+L(40,226,40+1.7*k,226,{k:ROOD,d:8})+L(191.3,216,191.3,254,{s:1,d:2})+T(48,250,'b² + c² = 89',{a:'start',m:14})+T(Math.max(54+1.7*k,200),231,`a² = ${n1(k,0)}`,{k:ROOD,a:'start',m:15});}}));

  /* Hoogte bij een parallellogram: twee gelijke driehoeken. b = 5, c = 8, hoek 50°. */
  zet('sr-helft',maak({naam:'Een driehoek wordt gekopieerd en gedraaid; samen vormen ze een parallellogram',hoog:220,scenes:[
    ['Een driehoek met zijden b en c, en hoek A ertussen.',{d:0,h:0}],
    ['Maak een kopie en draai die een halve slag. Samen: een parallellogram.',{d:180}],
    ['Het parallellogram is c breed en b · sin A hoog. Oppervlakte: b · c · sin A.',{h:1}],
    ['De driehoek is precies de helft: ½ · b · c · sin A.',{h:1}]],
  teken:(q,i)=>{const A=[40,180],B=[220,180],P=pk(...A,150,52),M=[(P[0]+B[0])/2,(P[1]+B[1])/2],k=WisBeeld.draai([A,B,P],M,q.d);return (q.d>1?V(k,{k:2,o:i===3?.25:.7}):'')+V([A,B,P],{k:1,o:.75,d:3})+T(28,196,'A')+T(130,202,'c',{m:18})+T(70,112,'b',{m:18})+(q.h>.05?L(P[0],180,P[0],180-(180-P[1])*q.h,{k:ROOD,d:4}):'')+(q.h>.95?haak(A,[P[0],180],P)+T(P[0]+8,140,'b · sin A',{k:ROOD,a:'start'}):'');}}));

  /* Naar een toren lopen: de hoek wordt groter. Toren 120 px hoog. */
  uit.kijkhoek=(x,h=120)=>Math.atan2(h,250-x)/G;
  zet('sr-lopen',maak({naam:'Iemand loopt naar een toren; de hoek naar de top wordt groter',hoog:214,scenes:[
    ['Je staat ver weg. Je kijkt omhoog naar de top. Je ziet een kleine hoek.',{x:20}],
    ['Loop naar de toren toe. Je hoofd moet verder omhoog. De hoek wordt groter.',{x:150}],
    ['Eén meting is niet genoeg: je weet niet hoe ver de toren is. Twee metingen en de loopafstand wel.',{x:150}]],
  teken:(q,i)=>{const X=30+q.x,T0=[280,66],y=186,h=Math.atan2(y-T0[1],T0[0]-X)/G;return L(10,y,350,y,{k:GRIJS})+V([[268,y],[271,86],[280,66],[289,86],[292,y]],{k:'grijs'})+(i===2?L(50,y,...T0,{k:GRIJS,s:1})+punt(50,y,36,0,Math.atan2(120,230)/G,{k:1,r:false,o:.6})+L(50,200,180,200,{k:ROOD,d:4})+T(115,212,'loopafstand',{k:ROOD,m:14}):'')+punt(X,y,38,0,h,{k:2,r:false})+L(X,y,...T0,{k:BRUIN,d:3})+WisBeeld.mens(X,y,1)+T(X+50,y-10,`${Math.round(h)}°`,{k:BRUIN,a:'start'});}}));

  /* Koers 040° en dan 110°: de boot draait 70°; de hoek in de driehoek is 110°. */
  const wijs=(p,l,k)=>[p[0]+l*s(k),p[1]-l*c(k)];uit.binnen=(k1,k2)=>180-(k2-k1);
  zet('sr-draaien',maak({naam:'Een boot vaart koers 040, draait bij en vaart koers 110; de hoek in de driehoek is 180 graden min de draaiing',hoog:236,scenes:[
    ['Een boot vaart met koers 040°: 40° rechts van het noorden.',{u:1,k:40,v:0,r:0}],
    ['Zonder te sturen vaart hij rechtdoor. Dat is de streeplijn.',{r:1}],
    ['Hij stuurt 70° naar rechts. Nu is de koers 110°.',{k:110,v:1}],
    ['Tussen de streeplijn en de weg terug zit 180°. Daar gaat 70° af. In de driehoek zit 110°.',{k:110}]],
  teken:(q,i)=>{const A=[60,206],B=wijs(A,150,40),D=wijs(B,86,40),E=wijs(B,150*q.v,q.k);return L(...A,A[0],110,{k:GRIJS,s:1})+T(A[0],102,'N')+punt(...A,46,50,90,{k:1,r:false})+L(...A,...B,{d:4,k:VAK})+(q.r>.05?L(...B,...D,{k:GRIJS,s:1,o:q.r}):'')+(i>=2?punt(...B,42,90-q.k,50,{k:2,r:false})+T(B[0]+50,B[1]+2,`${Math.round(q.k-40)}°`,{k:BRUIN,a:'start'}):'')+(q.v>.02?L(...B,...E,{d:4,k:VAK}):'')+(i===3?punt(...B,30,-130,-20,{k:3,r:false})+T(B[0]+4,B[1]+50,'110°',{k:'#9b2f6d'})+L(...A,...E,{k:INKT,s:1}):'')+T(92,150,'040°',{k:VAK,a:'start',m:15})+T(48,222,'A')+T(B[0]-14,B[1]-4,'B')+(q.v>.95?T(E[0]+20,E[1]+12,'C'):'')+V([[0,-11],[7,8],[-7,8]].map(p=>{const g=q.k*G,e=q.v>.02?E:B;return [e[0]+p[0]*Math.cos(g)-p[1]*Math.sin(g),e[1]+p[0]*Math.sin(g)+p[1]*Math.cos(g)];}),{k:2});}}));

  /* De omgeschreven cirkel: a = 2R · sin A. Schuif A over de cirkel, de hoek blijft gelijk; zet a op de middellijn en de hoek is 90°. */
  uit.straal=(a,A)=>a/s(A)/2;
  zet('sr-cirkel',maak({naam:'Punt A schuift over de omgeschreven cirkel; de hoek bij A verandert niet',hoog:250,scenes:[
    ['Door de drie hoekpunten past altijd één cirkel. Bij A zit een hoek van 50°.',{g:110}],
    ['Schuif A over de cirkel. De hoek blijft 50°. Zijde a verandert ook niet.',{g:60}],
    ['Schuif door tot AB een middellijn is. Dan is hoek C recht, en a = middellijn · sin 50°.',{g:140}]],
  teken:(q,i)=>{const M=[180,128],R=100,B=pk(...M,R,-40),K=pk(...M,R,-140),A=pk(...M,R,q.g),h=x=>Math.atan2(A[1]-x[1],x[0]-A[0])/G;return C(...M,R,{k:'#f3f6fd'})+punt(...A,34,h(K),h(B),{k:2,r:false})+L(...K,...B,{k:ROOD,d:4.5})+L(...A,...K)+L(...A,...B,{d:i===2?4:2.5,k:i===2?VAK:INKT})+(i===2?C(...M,4,{k:VAK,r:false})+haak(A,K,B):'')+T(...pk(...M,R+14,q.g),'A')+T(B[0]+14,B[1]+10,'B')+T(K[0]-14,K[1]+10,'C')+T(180,214,'a',{k:ROOD,m:20})+T(...pk(...A,58,(h(K)+h(B))/2),'50°',{k:BRUIN,m:15})+(i===2?T(196,118,'middellijn',{k:VAK,a:'start',m:15}):'');}}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop'))stopSpeel();});

const HULP={
  'namen':{
    snap:`<p>Waarom hoort een zijde bij de hoek aan de <b>overkant</b>? Denk aan een schaar. Hoe verder je hem opent, hoe groter de afstand tussen de punten.</p><div data-uh-anim="sr-schaar"></div>`},
  'waarom-sinusregel':{
    snap:`<p>De sinus werkt alleen met een rechte hoek. Die <b>maak</b> je zelf, met een paal rechtop onder C.</p><div data-uh-anim="sr-hoogte"></div><p>Zo krijg je twee gewone driehoeken naast elkaar, met dezelfde hoogte.</p>`,
    meer:`<p>De uitkomst van a / sin A betekent echt iets. Het is de <b>middellijn</b> van de cirkel door de drie hoekpunten.</p><div data-uh-anim="sr-cirkel"></div><p>Voor b en c geldt hetzelfde, met dezelfde cirkel. Daarom zijn de drie breuken gelijk.</p>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar oefen je de sinus in een rechthoekige driehoek.'}]},
  'zijde':{
    snap:`<p>Waarom deel je door de <b>sinus</b> en niet gewoon door de hoek? Omdat een zijde niet even snel groeit als de hoek.</p><div data-uh-anim="sr-dubbel"></div><p>Vergelijk dus altijd de sinussen van de hoeken, nooit de hoeken zelf.</p>`},
  'hoek':{
    snap:`<p>Doe het in kleine stappen, hier met andere getallen: a = 10, ∠A = 40° en b = 7.</p><ol><li>Paar: a en ∠A. Zoek ∠B bij b.</li><li>sin B = 7 · sin 40° : 10 ≈ 0,450.</li><li>Dit is nog geen hoek. Toets sin⁻¹(0,450) ≈ 26,7°.</li></ol>`},
  'twee-driehoeken':{
    snap:`<p>Stel je zijde a voor als een <b>touw</b> dat aan C hangt. De lengte staat vast. De plek op de grond niet.</p><div data-uh-anim="sr-zwaai"></div><p>Raakt het touw de grond twee keer? Dan zijn er twee goede driehoeken.</p>`,
    meer:`<p>Vergelijk a met de hoogte h = b · sin A en met b.</p><div class="tabelvak"><table><thead><tr><th>lengte van a (hoek A scherp)</th><th>driehoeken</th></tr></thead><tbody><tr><td>korter dan h</td><td>0</td></tr><tr><td>precies h</td><td>1, met een rechte hoek</td></tr><tr><td>tussen h en b</td><td>2</td></tr><tr><td>b of langer</td><td>1</td></tr></tbody></table></div><p>Is hoek A recht of stomp, dan past er alleen een driehoek als a langer is dan b.</p>`},
  'waarom-cosinusregel':{
    snap:`<p>Bouw de driehoek van twee <b>latten met een scharnier</b>. Begin bij een rechte hoek en beweeg.</p><div data-uh-anim="sr-scharnier"></div><p>De som b² + c² verandert niet. Alleen het stuk met de cosinus verandert.</p>`,
    meer:`<p>Zo bewijs je de regel. Teken de hoogte h uit C op c. Het stuk naast A is b · cos A.</p><ol><li>Het andere stuk is c − b · cos A.</li><li>a² = h² + (c − b · cos A)².</li><li>En h² = b² − (b · cos A)².</li><li>Invullen: de stukken (b · cos A)² vallen weg. Er blijft b² + c² − 2 · b · c · cos A over.</li></ol>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'De cosinusregel is Pythagoras met een extra stuk.'}]},
  'cos-zijde':{geen:'een uitgewerkt voorbeeld in vier rekenstappen; het idee staat bij de stap ervoor'},
  'stompe-hoek':{geen:'dezelfde animatie van de latten staat bij Pythagoras met een correctie'},
  'cos-hoek':{
    snap:`<p>Dit is dezelfde regel, alleen omgebouwd. Kijk met kleine getallen: a² = 49 en b² + c² = 89.</p><ol><li>49 = 89 − 80 · cos A.</li><li>Er ging dus 89 − 49 = 40 af.</li><li>80 · cos A = 40, dus cos A = 40 : 80 = 0,5.</li><li>cos⁻¹(0,5) = 60°.</li></ol><p>De overstaande zijde staat dus altijd achter de min.</p>`},
  'oppervlakte':{
    snap:`<p>Waar komt die <b>½</b> vandaan? Leg een kopie van de driehoek ertegenaan.</p><div data-uh-anim="sr-helft"></div><p>Een parallellogram is basis keer hoogte. De driehoek is daar de helft van, dus zet je er ½ voor.</p>`},
  'kiezen':{
    snap:`<p>Stel jezelf steeds dezelfde drie vragen.</p><ol><li>Is er een rechte hoek? Dan heb je de nieuwe regels niet nodig.</li><li>Ken je een zijde én de hoek ertegenover? Sinusregel.</li><li>Anders: cosinusregel.</li></ol><p>Daarna mag je wisselen. Heb je één ding berekend, dan is er vaak wel een compleet paar.</p>`},
  'toren':{
    snap:`<p>Waarom meet je <b>twee keer</b>? Loop maar eens mee naar een toren.</p><div data-uh-anim="sr-lopen"></div><p>Eén hoek is niet genoeg, want je weet niet hoe ver de toren weg is. Twee hoeken en het stuk ertussen wel.</p>`,
    meer:`<p>Zo maakten landmeters vroeger kaarten. Ze maten één afstand heel precies. Daarna maten ze alleen nog hoeken, van kerktoren naar kerktoren. Met de sinusregel berekenden ze alle andere afstanden. Dit heet <b>driehoeksmeting</b>. Snellius deed dat rond 1615 in Nederland.</p>`},
  'koers':{
    snap:`<p>De fout zit vaak bij de hoek in B. De boot <b>draait</b> 70°, maar dat is niet de hoek in de driehoek.</p><div data-uh-anim="sr-draaien"></div><p>Rechtdoor is 180°. Trek de draai daarvan af.</p>`},
  'fout-paar':{geen:'fout en goed staan naast elkaar; de hulp staat bij Elke zijde hoort bij een hoek'},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar met dezelfde getallen'},
  'fout-wortel':{geen:'fout en goed staan naast elkaar met dezelfde getallen'},
  vervolg: [
    { naar: 'vectoren.html', tekst: 'Vectoren en coördinaten', waarom: 'Voor vwo: daar bereken je hoeken en afstanden met pijlen.' },
    { naar: '../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar reken je met krachten onder een hoek.' }
  ]
};
