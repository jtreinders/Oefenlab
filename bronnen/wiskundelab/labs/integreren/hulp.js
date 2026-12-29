/* Integreren — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met een animatie bij elke tekst.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Getest in bronnen/wiskundelab/tests/integreren.test.mjs */
const INTANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,boog,pijl,draai,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GRIJS='#8a94a6',GROEN='#17703f';
  const kan=v=>klem(v),reeks=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  const vlakje=(S,f,a,b,o={},g=()=>0)=>b-a<1e-6?'':V([...reeks(a,b,40).map(x=>S.P(x,f(x))),...reeks(b,a,40).map(x=>S.P(x,g(x)))],{r:false,k:1,...o});
  const ellips=(x,y,rx,ry,{k='#fff',r=INKT,d=2,o=1}={})=>`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${Math.max(0,rx).toFixed(1)}" ry="${Math.max(0,ry).toFixed(1)}" fill="${k}" stroke="${r}" stroke-width="${d}" opacity="${kan(o).toFixed(2)}"/>`;

  /* Een vijver volleggen met planken: 4, 8 en 32 planken. */
  const PL=uit.plank={f:x=>3+1.6*Math.sin(x*.9+.3)-.18*x,som:n=>{let s=0;for(let i=0;i<n;i++)s+=PL.f((i+.5)*6/n)*6/n;return s;},n:[4,8,32]};
  zet('in-plank',maak({naam:'Een vijver met een kromme oever wordt bedekt met steeds smallere planken',hoog:212,scenes:[
    ['Je dekt een vijver met een kromme oever af met planken. Vier brede planken: rechts en links steken stukken uit.',{n:4}],
    ['Acht smallere planken volgen de oever al beter. De stukjes die uitsteken, zijn kleiner.',{n:8}],
    ['Met 32 smalle planken zie je bijna geen verschil meer. Tel hun oppervlaktes op: dat is bijna de hele vijver.',{n:32}]],
  teken:(s,i)=>{const n=PL.n[i],S=stelsel({x:[0,6],y:[0,5],h:160,b:14}),b=6/n;return vlakje(S,PL.f,0,6,{k:'licht'})+rij(n,q=>{const h=PL.f((q+.5)*b);return R(S.X(q*b),S.Y(h),S.X(b)-S.X(0),S.Y(0)-S.Y(h),{k:2,d:n>20?.8:1.6,o:.75});})+S.graf(PL.f,{k:VAK})+L(S.X(0),S.Y(0),S.X(6),S.Y(0),{d:3})+T(187,202,`${n} planken`,{m:18,k:BRUIN});}}));

  /* Onder- en bovensom sluiten de oppervlakte van x² van 0 tot 3 in: 9. */
  const SW=uit.klemsom={f:x=>x*x,onder:n=>{let s=0;for(let i=0;i<n;i++)s+=(3*i/n)**2*3/n;return s;},boven:n=>{let s=0;for(let i=1;i<=n;i++)s+=(3*i/n)**2*3/n;return s;},n:[3,6,24]};
  zet('in-klem',maak({naam:'Stroken die te laag zijn en stroken die te hoog zijn sluiten de oppervlakte onder x² in',hoog:214,scenes:SW.n.map(n=>[`${n} stroken: ${n===3?'de lage stroken zijn te klein, de hoge te groot. ':n===6?'het verschil wordt kleiner. ':'ze zitten nu dicht bij elkaar. '}Te weinig: ${nl(SW.onder(n),2)}. Te veel: ${nl(SW.boven(n),2)}.${n===24?' De echte oppervlakte is 9.':''}`,{n}]),
  teken:(s,i)=>{const n=SW.n[i],b=3/n,S=stelsel({x:[0,3],y:[0,9],h:164,ystap:3}),w=S.X(b)-S.X(0);return rij(n,q=>R(S.X(q*b),S.Y(((q+1)*b)**2),w,S.Y(0)-S.Y(((q+1)*b)**2),{k:2,d:1.2}))+rij(n,q=>q?R(S.X(q*b),S.Y((q*b)**2),w,S.Y(0)-S.Y((q*b)**2),{k:1,d:1.2}):'')+S.raster({xs:[1,2,3],ys:[3,6,9]})+S.graf(SW.f,{k:INKT})+T(118,44,'te veel',{k:BRUIN,m:15})+T(118,64,'te weinig',{k:VAK,m:15});}}));

  /* De S van som wordt het integraalteken; Σ f(x) · Δx. */
  zet('in-teken',maak({naam:'De letter S wordt uitgerekt tot het integraalteken',hoog:176,scenes:[
    ['Je telt stroken op. Optellen geeft een som, met de S van som.',{u:0,o:0}],
    ['Rek die S uit in de lengte. Zo ontstond het integraalteken: ∫.',{u:1}],
    ['Achter het teken staat één strook: hoogte f(x) keer breedte dx. De d betekent hier: een heel klein stukje.',{o:1}]],
  teken:s=>{const x=62,y=82,boogje=(mx,my,r,a,b)=>reeks(a,b,16).map(h=>pk(x+mx,y+my,r,h)),gelijk=p=>reeks(0,1,48).map(q=>WisBeeld.loop(p,q).at(-1)),S0=gelijk([...boogje(0,-16,16,20,270),...boogje(0,16,16,90,-160)]),S1=gelijk([...boogje(10,-46,10,30,180),...boogje(-10,46,10,0,-150)]);
    return lijnpad(S0.map((q,i)=>[q[0]+(S1[i][0]-q[0])*s.u,q[1]+(S1[i][1]-q[1])*s.u]),{k:VAK,d:7})+(s.u<.5?T(x,162,'S van som',{m:15}):T(x,166,'integraalteken',{m:15}))+(s.o>0?`<g opacity="${kan(s.o).toFixed(2)}">`+T(134,98,'f(x)',{m:26,k:ROOD})+T(186,98,'dx',{m:26,k:BRUIN})+R(270,36,24,100,{k:2})+T(248,92,'f(x)',{m:16,k:ROOD})+T(282,156,'dx',{m:16,k:BRUIN})+'</g>':'');}}));

  /* Vooruit en achteruit: differentiëren en primitiveren. */
  zet('in-film',maak({naam:'Een bal rolt van x³ naar 3x² en weer terug, als een film die terugspoelt',hoog:170,scenes:[
    ['Links staat x³. Differentiëren is de film vooruit: x³ wordt 3x².',{p:0}],
    ['Daar is hij: 3x² is de afgeleide.',{p:1}],
    ['Primitiveren is de film terugspoelen. Vraag je steeds af: welke functie had deze afgeleide?',{p:0}]],
  teken:(s,i,u)=>{const X=70+220*s.p,terug=i===2;return R(22,96,96,46,{k:'licht'})+T(70,126,'x³',{m:24})+R(242,96,96,46,{k:'licht'})+T(290,126,'3x²',{m:24})+pijl(128,108,232,108,{k:terug?GRIJS:VAK,d:3})+T(180,98,'differentiëren',{m:14,k:terug?GRIJS:VAK})+pijl(232,132,128,132,{k:terug?ROOD:GRIJS,d:3})+T(180,154,'primitiveren',{m:14,k:terug?ROOD:GRIJS})+C(X,54,20,{k:2})+rij(6,q=>{const a=pk(X,54,12,q*60-s.p*540);return C(a[0],a[1],3.4,{k:'#fff',d:1.2});})+L(20,76,340,76,{d:2,k:GRIJS});}}));

  /* Machtsregel als trap: x² → x³ → ⅓x³; controle terug. */
  uit.macht={n:4,goed:(n)=>1/(n+1)};
  zet('in-macht',maak({naam:'Van x² naar een derde x³ in twee stappen, met een controle terug',hoog:176,scenes:[
    ['Neem f(x) = x². Eerst de exponent één omhoog: 2 wordt 3.',{a:1,b:0,c:0}],
    ['Differentieer je x³, dan krijg je 3x². Dat is drie keer te veel.',{b:1}],
    ['Deel daarom door 3. Zo kom je op ⅓x³. De nieuwe exponent en de deler zijn altijd hetzelfde getal.',{c:1}]],
  teken:s=>R(14,56,72,48,{k:'licht'})+T(50,88,'x²',{m:24})+pijl(92,80,136,80)+T(114,68,'+ 1',{m:14,k:BRUIN})+(s.a>0?R(142,56,72,48,{k:1})+T(178,88,'x³',{m:24}):'')+(s.b>0?`<g opacity="${kan(s.b).toFixed(2)}">`+lijnpad([[178,108],[178,142],[60,142]],{k:ROOD,d:2.5,s:1})+pijl(50,142,50,110,{k:ROOD})+T(120,162,'afgeleide: 3x², 3 keer te veel',{m:14,k:ROOD})+'</g>':'')+(s.c>0?`<g opacity="${kan(s.c).toFixed(2)}">`+pijl(220,80,264,80)+T(242,68,': 3',{m:14,k:BRUIN})+R(270,56,78,48,{k:2})+T(309,88,'⅓x³',{m:24})+T(309,126,'✓ klopt',{m:15,k:GROEN})+'</g>':'')}));

  /* De som van de log: 1/x van 1 tot 2 en van 2 tot 4 zijn even groot. */
  uit.log=[Math.log(2)-Math.log(1),Math.log(4)-Math.log(2)];
  zet('in-log',maak({naam:'Het gebied onder 1/x van 1 tot 2 is even groot als dat van 2 tot 4',hoog:206,scenes:[
    ['Onder 1/x van 1 tot 2 ligt een gebied van ongeveer 0,69.',{q:0,o:1}],
    ['Rek het twee keer zo breed uit en maak het half zo hoog. De oppervlakte blijft gelijk.',{q:1}],
    ['Zo past het precies onder 1/x van 2 tot 4. Keer 2 in x is plus 0,69 in oppervlakte. Zo werkt een logaritme.',{q:1,e:1}]],
  teken:s=>{const S=stelsel({x:[0,5],y:[0,1.2],h:150,ystap:.5}),q=s.q;return S.raster({xs:[1,2,4],ys:[.5,1]})+vlakje(S,x=>1/x,1,2,{k:1,o:.55})+vlakje(S,x=>1/x,1+q,2+2*q,{k:2,o:.8})+S.graf(x=>1/x,{k:VAK},.84,5)+(q>.95?T(S.X(3),S.Y(.12),'0,69',{m:15}):'')+T(S.X(1.5),S.Y(.3),'0,69',{m:15});}}));

  /* + C: dezelfde heuvel op verschillende hoogtes, de helling bij x = 2 blijft gelijk. */
  zet('in-lift',maak({naam:'Een heuvel gaat met een lift omhoog en omlaag; de helling verandert niet',hoog:200,scenes:[
    ['Een fietser op een heuvel. Hoe steil het is, lees je af aan de schuine lijn.',{c:0}],
    ['Zet de hele heuvel op een lift, 2 omhoog. De fietser staat hoger, maar het is precies even steil.',{c:2}],
    ['Ook 1 omlaag verandert de helling niet. Uit de helling alleen weet je dus nooit de hoogte. Dat is de C.',{c:-1}]],
  teken:s=>{const S=stelsel({x:[0,8],y:[-2,6],h:168,b:12,ystap:2}),f=x=>1.4+1.2*Math.sin(x*.75-.8)+s.c,x=2.2,m=1.2*.75*Math.cos(x*.75-.8),[px,py]=S.P(x,f(x));
    const hk=Math.atan2(m*(S.Y(0)-S.Y(1)),S.X(1)-S.X(0))*180/Math.PI,w=draai([[px-13,py-9],[px+13,py-9],[px-2,py-28],[px+8,py-28]],[px,py],hk);
    return vlakje(S,f,0,8,{k:'licht'},()=>-2)+S.graf(f,{k:VAK})+L(...S.P(x-1.6,f(x)-1.6*m),...S.P(x+1.6,f(x)+1.6*m),{k:ROOD,d:3})+C(w[0][0],w[0][1],8,{k:0})+C(w[1][0],w[1][1],8,{k:0})+lijnpad([w[0],w[2],w[1]],{d:2.5})+lijnpad([w[2],w[3],w[1]],{d:2.5})+T(292,30,`C = ${nl(s.c,Math.abs(s.c-Math.round(s.c))<.02?0:1)}`,{m:18,k:BRUIN});}}));

  /* De verfroller: zijn breedte is f(x). */
  const VR=uit.roller={f:x=>1.6+.55*x-.04*x*x,F:x=>1.6*x+.275*x*x-.04/3*x**3};
  zet('in-roller',maak({naam:'Een verfroller zo hoog als de grafiek schildert het gebied; hoe hoger de roller, hoe sneller de verf erbij komt',hoog:206,scenes:[
    ['Een verfroller rijdt naar rechts. De roller is steeds precies zo hoog als de grafiek: f(x).',{x:.4}],
    ['Hier is de roller laag. Een stap opzij geeft maar een kleine strook verf erbij.',{x:2}],
    ['Hier is de roller hoog. Dezelfde stap geeft veel meer verf.',{x:6}],
    ['Hoe snel de verf erbij komt, is dus de hoogte f(x). De oppervlakte heeft f als afgeleide.',{x:7}]],
  teken:s=>{const S=stelsel({x:[0,8],y:[0,5],h:160,b:14}),h=VR.f(s.x),X=S.X(s.x);return vlakje(S,VR.f,0,s.x,{k:1,o:.75})+(s.x>1.2?vlakje(S,VR.f,s.x-1,s.x,{k:2}):'')+S.graf(VR.f,{k:VAK})+L(S.X(0),S.Y(0),S.X(8),S.Y(0),{d:2.5})+R(X-5,S.Y(h),12,S.Y(0)-S.Y(h),{k:3})+lijnpad([[X+7,S.Y(h/2)],[X+20,S.Y(h/2)],[X+20,S.Y(h/2)+16]],{d:3})+T(X+(s.x>6.6?-26:36),S.Y(h)+(s.x>6.6?-8:-2),'f(x)',{m:15,k:ROOD})+T(170,200,`verf: ${nl(VR.F(s.x),1)}`,{m:16,k:VAK});}}));

  /* Kilometerteller: F(b) − F(a). */
  uit.teller=[42310,42385];
  zet('in-teller',maak({naam:'Een auto rijdt; de kilometerteller staat bij het begin op 42310 en aan het eind op 42385',hoog:176,scenes:[
    ['De kilometerteller staat bij vertrek op 42 310.',{k:42310}],
    ['Onderweg telt hij alle kleine stukjes op.',{k:42350}],
    ['Bij aankomst staat er 42 385. Je reed 42 385 − 42 310 = 75 km: eindstand min beginstand.',{k:42385}],
    ['Stond de teller vooraf 1000 hoger, dan kwam er ook 75 uit. Zo valt de C weg.',{c:1}]],
  teken:s=>{const u=(s.k-42310)/75,x=40+260*u,c=(s.c||0),st=String(Math.round(s.k)+(c>.5?1000:0));return L(14,126,346,126,{d:3})+rij(8,i=>L(24+44*i,136,46+44*i,136,{k:GRIJS,d:3}))+R(x-28,96,58,20,{k:1})+V([[x-16,96],[x-8,80],[x+14,80],[x+22,96]],{k:'licht'})+C(x-15,118,8,{k:INKT})+C(x+17,118,8,{k:INKT})+R(106,18,148,40,{k:INKT})+rij(5,i=>R(112+28*i,23,24,30,{k:0,d:1})+T(124+28*i,45,st[i],{m:20}))+T(40,162,c>.5?'43 310':'42 310',{m:14,k:BRUIN})+(u>.98?T(312,162,c>.5?'43 385':'42 385',{m:14,k:BRUIN})+T(178,162,'verschil 75 km',{m:16,k:ROOD}):'');}}));

  /* Uitgeknepen golf: sin x van 0 tot π heeft oppervlakte 2; sin 2x van 0 tot ½π heeft 1. */
  uit.knijp=[2,1];
  zet('in-knijp',maak({naam:'De bult van sin x wordt in elkaar gedrukt tot de bult van sin 2x, half zo breed',hoog:192,scenes:[
    ['Dit is één bult van sin x. De oppervlakte is 2.',{k:1}],
    ['Nu sin(2x). Alles gebeurt twee keer zo snel, dus de bult is half zo breed.',{k:2}],
    ['Even hoog en half zo breed: de oppervlakte is 2 : 2 = 1. Daarom deel je door het getal voor x.',{e:1}]],
  teken:s=>{const S=stelsel({x:[0,3.5],y:[0,1.4],h:140,b:16}),b=Math.PI/s.k;return vlakje(S,Math.sin,0,Math.PI,{k:'grijs',o:.5})+S.raster({xs:[1,2,3],ys:[1]})+vlakje(S,x=>Math.sin(s.k*x),0,b,{k:1,o:.8})+S.graf(x=>Math.sin(s.k*x),{k:VAK},0,b)+T(S.X(b/2),S.Y(.4),s.k<1.02?'2':s.k>1.98?'1':'',{m:24})+T(250,28,s.k<1.5?'sin x':'sin 2x',{m:18,k:VAK});}}));

  /* Kuil en hoop zand. */
  uit.kuil={diep:-6,hoog:6};
  zet('in-kuil',maak({naam:'Zand uit een kuil vormt een hoop; samen met de kuil is het verschil nul',hoog:190,scenes:[
    ['Een vlak strand. Er ligt niets boven en niets onder de streep.',{g:0}],
    ['Je graaft een kuil en legt het zand ernaast. Boven de streep +6, onder de streep −6.',{g:1}],
    ['Hoeveel zand kwam er bij? 6 − 6 = 0. Dat is de integraal.',{g:1,a:1}],
    ['Hoeveel oppervlakte zie je veranderd? 6 + 6 = 12. Dat is de oppervlakte: altijd plus.',{a:2}]],
  teken:s=>{const y=92,h=52*s.g,b=[[190,y],...reeks(0,1,24).map(t=>[190+130*t,y-h*Math.sin(Math.PI*t)]),[320,y]],k=reeks(0,1,24).map(t=>[40+130*t,y+h*Math.sin(Math.PI*t)]);return R(10,y,340,72,{k:'#f3dca8',r:false})+V(k,{k:'#fff',d:2.5,r:s.g>.05?ROOD:false})+V(b,{k:2,r:s.g>.05?INKT:false})+L(10,y,350,y,{d:2.5,s:1})+(s.g>.7?T(105,y+30,'−6',{m:20,k:ROOD})+T(255,y-14,'+6',{m:20}):'')+((s.a||0)>.5?T(180,184,s.a>1.5?'oppervlakte: 6 + 6 = 12':'integraal: 6 − 6 = 0',{m:18,k:s.a>1.5?BRUIN:VAK}):'');}}));

  /* Snijpunten: twee paden sluiten een veld in. */
  zet('in-paden',maak({naam:'Twee paden kruisen elkaar twee keer; alleen het stuk ertussen is ingesloten',hoog:196,scenes:[
    ['Twee wandelpaden: een recht pad en een bocht. Loop van links naar rechts.',{x:-2.2}],
    ['Hier kruisen ze voor het eerst. Vanaf dit punt ligt er een veld tussen de paden.',{x:-1}],
    ['Bij de tweede kruising is het veld afgesloten. De kruisingen zijn dus de grenzen.',{x:2}]],
  teken:s=>{const S=stelsel({x:[-2.4,3.4],y:[-.6,7],h:162,b:14}),f=x=>x*x,g=x=>x+2,e=Math.min(2,s.x);return (e>-1?vlakje(S,f,-1,e,{k:'#b9ddb0'},g):'')+S.graf(f,{k:VAK,d:4})+S.graf(g,{k:BRUIN,d:4})+C(...S.P(s.x,g(s.x)),7,{k:2})+(Math.abs(s.x-Math.round(s.x))<.01||s.x<-2.1?'':C(...S.P(s.x,f(s.x)),6,{k:1}))+(s.x>=-1.01?C(...S.P(-1,1),6,{k:ROOD,r:'#fff'}):'')+(s.x>1.99?C(...S.P(2,4),6,{k:ROOD,r:'#fff'}):'')+T(180,190,s.x<-1.05?'nog niets ingesloten':s.x<1.95?'eerste kruising':'veld is dicht',{m:15});}}));

  /* Stroken zakken op de as: f − g. */
  const ZK=uit.zak={f:x=>4+.5*x-.25*(x-3)**2,g:x=>1+.5*x};
  zet('in-zak',maak({naam:'De stroken tussen twee grafieken zakken naar de x-as; hun lengte verandert niet',hoog:206,scenes:[
    ['Tussen twee grafieken staan stokjes. Elk stokje loopt van de onderste naar de bovenste grafiek.',{z:0}],
    ['Laat alle stokjes zakken tot op de x-as. Ze worden niet langer of korter.',{z:1}],
    ['Nu is het een gewoon gebied onder een grafiek. De hoogte is overal bovenste − onderste.',{z:1,e:1}]],
  teken:s=>{const S=stelsel({x:[0,6.2],y:[0,7],h:172,b:14}),a=3-Math.sqrt(12),q=.01;return S.graf(ZK.f,{k:VAK,o:1-.6*s.z},q,6.2)+S.graf(ZK.g,{k:BRUIN,o:1-.6*s.z},q,6.2)+L(S.X(0),S.Y(0),S.X(6.2),S.Y(0),{d:2.5})+rij(20,i=>{const x=.25+i*.3,l=ZK.f(x)-ZK.g(x);if(l<=0)return '';const o=ZK.g(x)*(1-s.z);return L(S.X(x),S.Y(o),S.X(x),S.Y(o+l),{k:i===9?ROOD:'#7795e8',d:7});})+(s.z>.95?S.graf(x=>ZK.f(x)-ZK.g(x),{k:INKT},q,6.2):'');}}));

  /* Vaas op de draaischijf: het silhouet draait om de as (hier rechtop). */
  const VA=t=>26+16*Math.sin(t*4.4+.4);
  zet('in-vaas',maak({naam:'Een plat silhouet draait om een as en wordt een vaas',hoog:206,scenes:[
    ['Een pottenbakker houdt een plat stuk karton tegen de as. De rand van het karton is de grafiek.',{h:0}],
    ['Draai het karton om de as. Elk punt van de rand maakt een cirkel.',{h:180}],
    ['Na een hele ronde heb je een vaas. Snijd hem door: je ziet altijd een cirkel, met als straal de afstand tot de as.',{h:360}]],
  teken:s=>{const x0=180,Y=t=>184-160*t,m=2,c=Math.cos(s.h*Math.PI/180),n=reeks(0,1,30),ring=(t,o)=>ellips(x0,Y(t),VA(t)*m,VA(t)*m*.2,{k:'none',r:GRIJS,d:1.5,o}),e=kan(s.h/360);
    const vol=s.h>=359?V([...n.map(t=>[x0+VA(t)*m,Y(t)]),...n.slice().reverse().map(t=>[x0-VA(t)*m,Y(t)])],{k:'#e7b48a'})+ellips(x0,Y(1),VA(1)*m,VA(1)*m*.2,{k:'#fff'})+ellips(x0,Y(.5),VA(.5)*m,VA(.5)*m*.2,{k:'#f4b03c'})+L(x0,Y(.5),x0+VA(.5)*m,Y(.5),{k:ROOD,d:4})+T(x0+VA(.5)*m+34,Y(.5)+5,'straal',{m:15,k:ROOD}):rij(7,i=>ring(i/6,s.h>5?.35+.5*e:0))+V([[x0,Y(0)],...n.map(t=>[x0+VA(t)*m*c,Y(t)-VA(t)*m*.2*Math.sin(s.h*Math.PI/180)]),[x0,Y(1)]],{k:2,o:.85});
    return vol+L(x0,14,x0,198,{s:1,d:2});}}));

  /* Komkommer in plakjes: π · r² · dikte. */
  uit.komkommer={r:2,d:.5,V:Math.PI*4*.5};
  zet('in-komkommer',maak({naam:'Een komkommer wordt in plakjes gesneden; één plakje is een platte cilinder',hoog:196,scenes:[
    ['Hoeveel komkommer is dit? In het midden is hij dikker dan aan de uiteinden.',{s:0,e:0}],
    ['Snijd hem in plakjes. Elk plakje is bijna een platte cilinder.',{s:1}],
    ['Eén plakje: straal 2 cm en ½ cm dik. Inhoud = π · 2² · ½ ≈ 6,28 cm³. Tel alle plakjes op.',{e:1}]],
  teken:s=>{const heel=kan(1-4*s.s),n=12,g=s.s*7,r=i=>14+22*Math.sin(Math.PI*(i+.7)/(n+.4)),w=16,x0=180-(n*(w+g))/2;const huid=reeks(0,n,40).map(i=>[x0+i*w,r(Math.min(i,n-.6))]);return (heel>0?V([...huid.map(q=>[q[0],66-q[1]]),...huid.slice().reverse().map(q=>[q[0],66+q[1]])],{k:'#6aa84f',o:heel,r:'#3c6e2a'})+ellips(x0+n*w,66,r(n-.6)*.3,r(n-.6),{k:'#dcefc9',r:'#3c6e2a',o:heel}):'')+`<g opacity="${((1-.55*s.e)*(1-heel)).toFixed(2)}">`+rij(n,i=>{const x=x0+i*(w+g),R0=r(i);return `<path d="M${x.toFixed(1)} ${(66-R0).toFixed(1)}h${w}v${(2*R0).toFixed(1)}h${-w}z" fill="#6aa84f"/>`+ellips(x,66,R0*.3,R0,{k:'#6aa84f',r:'#3c6e2a',d:1.5})+ellips(x+w,66,R0*.3,R0,{k:'#dcefc9',r:'#3c6e2a',d:1.5});})+'</g>'+(s.e>0?`<g opacity="${kan(s.e).toFixed(2)}">`+ellips(96,146,12,40,{k:'#6aa84f'})+R(96,106,14,80,{k:'#6aa84f',r:false})+ellips(110,146,12,40,{k:'#dcefc9'})+L(110,146,110,106,{k:ROOD,d:3.5})+T(144,122,'r = 2',{m:15,k:ROOD})+T(250,158,'π · r² · dikte',{m:20})+'</g>':'');}}));

  /* Zandbak gladstrijken. */
  const GL=uit.glad={f:x=>3+2*Math.sin(x),b:2*Math.PI,m:3};
  zet('in-glad',maak({naam:'Een zandbak met heuvels wordt gladgestreken tot één hoogte',hoog:196,scenes:[
    ['Zand in een bak: hier hoog, daar laag.',{g:0}],
    ['Strijk het glad. Het zand van de heuvel vult het dal. Er komt niets bij en er gaat niets af.',{g:1}],
    ['De hoogte die je nu ziet, is het gemiddelde: al het zand, verdeeld over de hele breedte.',{g:1,e:1}]],
  teken:s=>{const S=stelsel({x:[0,GL.b],y:[0,6],h:150,b:16}),f=x=>GL.m+(GL.f(x)-GL.m)*(1-s.g);return vlakje(S,f,0,GL.b,{k:'#f3dca8'})+S.graf(f,{k:BRUIN})+(s.g>.05?S.graf(GL.f,{k:GRIJS,s:1,d:2}):'')+lijnpad([[S.X(0),18],[S.X(0),S.Y(0)],[S.X(GL.b),S.Y(0)],[S.X(GL.b),18]],{d:4})+((s.e||0)>0?L(S.X(0)-14,S.Y(0),S.X(0)-14,S.Y(3),{k:ROOD,d:3,o:s.e})+T(S.X(3.1),S.Y(1.2),'gemiddelde hoogte',{m:16,k:ROOD,o:s.e}):'');}}));

  /* Trapezium: schuine dakjes. */
  const TZ=uit.trap={y:[1,3,4,3.5],h:1,som:(1+2*3+2*4+3.5)/2};
  zet('in-dakjes',maak({naam:'Rechte daken worden schuin gezet; binnenste palen horen bij twee huisjes',hoog:204,scenes:[
    ['Drie huisjes met een plat dak. Bij een schuine lijn klopt dat niet goed.',{s:0,m:0}],
    ['Zet de daken schuin, van paal tot paal. Elk huisje is nu een trapezium.',{s:1}],
    ['De twee binnenste palen horen bij twee huisjes. Daarom tellen ze dubbel. De buitenste tellen één keer.',{m:1}]],
  teken:s=>{const S=stelsel({x:[0,3],y:[0,5],h:156,b:14}),y=TZ.y;return rij(3,i=>V([S.P(i,0),S.P(i,y[i]),S.P(i+1,y[i]+(y[i+1]-y[i])*s.s),S.P(i+1,0)],{k:i%2?'licht':1}))+rij(4,i=>L(...S.P(i,0),...S.P(i,y[i]),{d:5,k:ROOD}))+(s.m>0?rij(4,i=>T(S.X(i),194,[1,2,2,1][i]+' ×',{m:18,k:BRUIN,o:s.m})):'')}}));

  /* Simpson: 1 4 1 en 1 4 1 worden 1 4 2 4 1. */
  uit.simp={a:[1,4,1,0,0],b:[0,0,1,4,1],w:[1,4,2,4,1]};
  zet('in-simpson',maak({naam:'Twee keer het rijtje 1 4 1 schuift over elkaar tot 1 4 2 4 1',hoog:190,scenes:[
    ['Eén parabool past over twee stroken en drie punten. De gewichten zijn 1, 4 en 1.',{t:0,z:0}],
    ['Leg er een tweede parabool naast. Die heeft ook 1, 4 en 1. Het middelste punt doet twee keer mee.',{t:1}],
    ['Tel de rijtjes op: 1, 4, 1 + 1 = 2, 4, 1. Daar komt dat vreemde rijtje vandaan.',{z:1}]],
  teken:s=>{const X=i=>50+65*i,p=(a,h,k,o)=>lijnpad(reeks(0,1,24).map(t=>[X(a+2*t),70-h*4*t*(1-t)]),{k,d:4,o});return p(0,46,VAK)+(s.t>0?p(2,-26,ROOD,s.t):'')+rij(5,i=>C(X(i),i===1?24:i===3?96:70,5,{k:INKT,r:'#fff',o:i<3?1:s.t}))
    +rij(3,i=>T(X(i),126,uit.simp.a[i],{m:22,k:VAK}))+(s.t>0?rij(3,i=>T(X(i+2),150-(0*s.z),uit.simp.b[i+2],{m:22,k:ROOD,o:s.t})):'')+(s.z>0?L(30,158,330,158,{d:2,o:s.z})+rij(5,i=>T(X(i),182,uit.simp.w[i],{m:24,o:s.z})):'');}}));

  /* Effectieve waarde: sin → sin² → gemiddelde → wortel. */
  uit.eff={ms:.5,eff:Math.SQRT1_2};
  zet('in-lamp',maak({naam:'Een wisselspanning wordt gekwadrateerd: ook de onderste helft klapt omhoog',hoog:206,scenes:[
    ['De spanning gaat op en neer. Het gemiddelde is 0. Toch brandt de lamp.',{q:0,m:0}],
    ['De lamp let niet op plus of min. Kwadrateer: een min keer een min is plus. Alles klapt omhoog.',{q:1}],
    ['Het gemiddelde van het kwadraat is een half.',{m:1}],
    ['Trek de wortel: ongeveer 0,71. Een gelijkspanning van 0,71 laat de lamp even fel branden.',{m:2}]],
  teken:s=>{const S=stelsel({x:[0,2*Math.PI],y:[-1.2,1.2],h:160,b:14,w:236,l:34}),f=x=>Math.sin(x)*(1-s.q)+Math.sin(x)**2*s.q,k=Math.max(0,s.m-1),y=.5+(uit.eff.eff-.5)*k;return L(S.X(0),S.Y(0),S.X(2*Math.PI),S.Y(0),{d:2})+vlakje(S,f,0,2*Math.PI,{k:1,o:.5})+S.graf(f,{k:VAK})+(s.m>0?L(S.X(0),S.Y(y),S.X(2*Math.PI),S.Y(y),{k:ROOD,d:3,o:s.m})+T(150,196,k>.5?'wortel uit ½ ≈ 0,71':'gemiddelde ½',{m:16,k:ROOD,o:s.m}):'')
    +rij(8,i=>L(...pk(316,74,30,i*45),...pk(316,74,38,i*45),{k:BRUIN,d:3}))+C(316,74,22,{k:'#ffe27a'})+R(307,96,18,16,{k:'grijs'})}}));

  /* Balanceren: driehoek op een vinger, zwaartepunt op ⅔. */
  uit.balans={x:2/3};
  zet('in-balans',maak({naam:'Een driehoek van karton kantelt op een vinger in het midden en blijft liggen op twee derde',hoog:190,scenes:[
    ['Een driehoek van karton. Leg hem op je vinger, precies in het midden.',{v:.5,h:0}],
    ['Hij kantelt naar rechts. Daar is hij hoger, dus daar zit meer karton.',{h:-16}],
    ['Schuif je vinger naar twee derde. Nu blijft hij liggen. Daar ligt het zwaartepunt.',{v:2/3,h:0}]],
  teken:s=>{const a=70,b=290,y=130,px=a+(b-a)*s.v,p=draai([[a,y],[b,y],[b,y-100]],[px,y],s.h);return V(p,{k:2})+V([[px-9,y+2],[px,y],[px+9,y+2],[px+9,186],[px-9,186]],{k:'#f0c6a4'})+(s.v>.65?C(px,y-33,5,{k:ROOD,r:'#fff'})+T(px-16,y-40,'Z',{m:18,k:ROOD}):'')+T(a+20,176,s.v<.52?'midden':s.v>.66?'2/3':'',{m:16});}}));

  /* Partieel: rechthoek u · v bestaat uit twee stukken. */
  zet('in-partieel',maak({naam:'Een rechthoek met zijden u en v wordt door een kromme in twee stukken verdeeld',hoog:206,scenes:[
    ['Een rechthoek met zijden u en v. De oppervlakte is u · v. Een kromme lijn deelt hem in tweeën.',{a:0,b:0}],
    ['Het stuk onder de kromme is de integraal die je zoekt: ∫ u dv.',{a:1}],
    ['Het stuk erboven is de andere integraal: ∫ v du.',{b:1}],
    ['Dus: het ene stuk is de hele rechthoek min het andere stuk. Meer zegt partieel integreren niet.',{b:1,w:1}]],
  teken:s=>{const x=90,y=170,b=210,h=140,K=reeks(0,1,30).map(t=>[x+b*t,y-h*t**1.8]);return R(x,y-h,b,h,{k:0,d:3})+(s.a>0?V([...K,[x+b,y]],{k:1,r:false,o:s.a})+T(x+150,y-26,'∫ u dv',{m:18,o:s.a}):'')+(s.b>0?`<g transform="translate(${(-14*(s.w||0)).toFixed(1)} ${(-8*(s.w||0)).toFixed(1)})">`+V([...K,[x,y-h]],{k:2,r:s.w>0?INKT:false,o:s.b})+T(x+60,y-h+44,'∫ v du',{m:18,o:s.b})+'</g>':'')+lijnpad(K,{k:VAK,d:3.5})+T(x+b/2,y+20,'v',{m:18,k:BRUIN})+T(x+b+16,y-h/2,'u',{m:18,k:BRUIN});}}));

  /* Breuksplitsen met pizza: 5/6 = 1/2 + 1/3. */
  uit.pizza=[5/6,1/2,1/3];
  zet('in-pizza',maak({naam:'Vijf zesde pizza wordt gesplitst in een half en een derde',hoog:190,scenes:[
    ['Vijf zesde pizza. In 6 zitten de getallen 2 en 3, want 2 · 3 = 6.',{d:0}],
    ['Je kunt hem splitsen in een helft en een derde deel.',{d:1}],
    ['5/6 = 1/2 + 1/3. Met letters gaat het net zo: elke factor onder de streep krijgt zijn eigen breuk.',{d:1,t:1}]],
  teken:s=>{const r=62,st=(x,y,a,n)=>rij(n,i=>V([[x,y],...reeks(a+60*i,a+60*(i+1),12).map(h=>pk(x,y,r,h))],{k:'#f3c86b',d:2})+C(...pk(x,y,38,a+60*i+30),8,{k:'#c8452f',d:1.2}));return st(180-62*s.d,80,90,3)+st(180+62*s.d,80,270,2)+T(180-62*s.d-(s.d>.5?30:0),172,s.d>.9?'1/2':'',{m:20})+T(180+62*s.d+30,172,s.d>.9?'1/3':'',{m:20})+(s.d<.1?T(180,172,'5/6',{m:20}):'')+((s.t||0)>0?T(180,172,'+',{m:20,o:s.t}):'');}}));

  /* Traagheid: halter, 2 keer zo ver is 4 keer zo zwaar. */
  uit.halter=[1,2].map(r=>r*r);
  zet('in-schaats',maak({naam:'Een schaatser trekt gewichten naar binnen en draait sneller',hoog:200,scenes:[
    ['Een kunstschaatser draait met gestrekte armen en een gewicht in elke hand. De massa zit ver van de as.',{r:2,h:0}],
    ['Hij trekt zijn armen in. De gewichten komen twee keer zo dicht bij de as.',{r:1,h:300}],
    ['Twee keer zo dichtbij is 2 · 2 = 4 keer zo weinig traagheid voor de gewichten. Daarom draait hij sneller.',{r:1,h:1100}]],
  teken:s=>{const x=180,y=96,d=58*s.r,c=Math.cos(s.h*Math.PI/180),w=.22*Math.sin(s.h*Math.PI/180),gx=k=>x+k*d*c,gy=k=>y-18+k*d*w;const g=k=>L(x,y-18,gx(k),gy(k),{d:6,k:'#f0c6a4'})+C(gx(k),gy(k),11,{k:3});const achter=Math.sin(s.h*Math.PI/180)>0?-1:1;
    return ellips(x,y-18,d,d*.22,{k:'none',r:GRIJS,d:1.5})+g(achter)+V([[x-15,y-30],[x+15,y-30],[x+11,y+18],[x+22,y+34],[x-22,y+34],[x-11,y+18]],{k:1})+L(x-6,y+34,x-6,y+64,{d:5})+L(x+6,y+34,x+6,y+64,{d:5})+C(x,y-46,14,{k:'#f0c6a4'})+g(-achter)+L(x-40,y+68,x+40,y+68,{k:'#9ec9e8',d:5})+L(x,18,x,y-62,{s:1,d:2,k:GRIJS})+T(300,186,s.r>1.5?'afstand 2':'afstand 1',{m:16,k:ROOD});}}));

  /* f²: twee keer de straal is vier keer de cirkel. */
  zet('in-cirkels',maak({naam:'Een cirkel met een dubbele straal is vier keer zo groot',hoog:180,scenes:[
    ['Een schijf met straal 1. De oppervlakte is π · 1² = π.',{r:1}],
    ['Een schijf met straal 2. Die is niet twee, maar vier keer zo groot: π · 2² = 4π.',{r:2}],
    ['Dikke schijven tellen dus extra zwaar. Dat zie je alleen als je elke straal eerst kwadrateert.',{r:2,e:1}]],
  teken:s=>C(90,90,34,{k:1})+L(90,90,124,90,{d:3,k:ROOD})+T(90,146,'π',{m:22})+(s.r>1.02?C(250,84,34*s.r,{k:2})+L(250,84,250+34*s.r,84,{d:3,k:ROOD})+T(250,172,s.r>1.98?'4π':'',{m:22}):'')}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();if($('#wspeel'))$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'stroken':{
    snap:`<p>Van een rechthoek ken je de oppervlakte: lengte keer breedte. Van een kromme vorm niet. Bedek de vorm daarom met <b>rechthoeken</b>. Denk aan planken over een vijver.</p><div data-uh-anim="in-plank"></div><p>Een plank steekt soms iets uit en laat soms iets open. Bij smalle planken valt dat bijna weg.</p>`},
  'smaller':{
    snap:`<p>Hoe weet je zeker dat de som naar één getal gaat? Neem stroken die zeker te laag zijn en stroken die zeker te hoog zijn. De echte oppervlakte zit <b>ertussen</b>.</p><div data-uh-anim="in-klem"></div><p>Met steeds meer stroken blijft er maar één getal over dat ertussen past.</p>`},
  'teken':{
    snap:`<p>Het teken ziet er moeilijk uit, maar het zegt alleen: <b>tel op</b>. Het is een uitgerekte letter S.</p><div data-uh-anim="in-teken"></div><p>De dx achteraan vertelt welke kant je op loopt. Vergeet hem niet: zonder breedte heeft een strook geen oppervlakte.</p>`},
  'terug':{ voorkennis: [{ naar: 'differentieren.html', tekst: 'Differentiëren', waarom: 'Primitiveren is differentiëren andersom. Daar oefen je de rekenregels.' }],
    snap:`<p>Differentiëren kun je al. Bij primitiveren krijg je het antwoord en zoek je de vraag. Het is een film die je <b>terugspoelt</b>.</p><div data-uh-anim="in-film"></div><p>Handig: je kunt jezelf altijd nakijken. Differentieer je antwoord. Komt f eruit, dan is het goed.</p>`},
  'macht':{
    snap:`<p>Waarom moet je delen? Omdat er bij het differentiëren een getal <b>voor</b> komt te staan. Dat getal moet je vooraf al weghalen.</p><div data-uh-anim="in-macht"></div><p>Staat er al een getal voor de macht, dan laat je dat staan. Je vermenigvuldigt het met de breuk.</p>`,
    meer:`<p>Bij x⁻¹ zou je door 0 moeten delen. Dat kan niet. Toch heeft het gebied onder 1/x gewoon een oppervlakte. Die gedraagt zich als een <b>logaritme</b>.</p><div data-uh-anim="in-log"></div><p>Van 1 naar 2 komt er evenveel bij als van 2 naar 4. Vermenigvuldigen in x wordt optellen in oppervlakte, net als bij ln x.</p>`},
  'constante':{
    snap:`<p>Een afgeleide vertelt hoe <b>steil</b> een grafiek is. Hij vertelt niet hoe hoog de grafiek ligt.</p><div data-uh-anim="in-lift"></div><p>Weet je één punt van F, dan kun je C wel berekenen. Vul dat punt dan in.</p>`},
  'groeit':{
    snap:`<p>Dit is de belangrijkste stap van het hele onderwerp. Kijk niet naar hoeveel oppervlakte er al is, maar naar hoe snel er <b>nieuwe</b> bij komt.</p><div data-uh-anim="in-roller"></div><p>Een hoge grafiek geeft dus een snel groeiende oppervlakte. Een lage grafiek geeft een langzaam groeiende oppervlakte.</p>`},
  'hoofdstelling':{
    snap:`<p>F werkt als een <b>kilometerteller</b>. De stand zelf zegt niet zo veel. Het verschil tussen eind en begin vertelt hoeveel erbij kwam.</p><div data-uh-anim="in-teller"></div><p>Schrijf altijd eerst F(b) op en trek daar F(a) van af. Zet F(a) tussen haakjes als er een minteken in zit.</p>`},
  'ketting-terug':{
    snap:`<p>Een getal voor x drukt de grafiek <b>in elkaar</b>. De bult wordt smaller. Dan wordt ook de oppervlakte kleiner.</p><div data-uh-anim="in-knijp"></div><p>Bij cos(3x) wordt alles drie keer zo smal. Daarom staat er ⅓ voor. Het losse getal, zoals + 2, schuift alleen en verandert de oppervlakte niet.</p>`},
  'onder-as':{
    snap:`<p>Een integraal houdt de <b>stand</b> bij: erbij en eraf. Een oppervlakte telt alleen wat je ziet liggen.</p><div data-uh-anim="in-kuil"></div><p>Lees dus goed wat er gevraagd wordt. Bij oppervlakte zoek je eerst waar de grafiek de x-as snijdt.</p>`},
  'grenzen':{
    snap:`<p>Bij een ingesloten gebied staan de grenzen vaak niet in de opgave. Je vindt ze waar de grafieken elkaar <b>kruisen</b>.</p><div data-uh-anim="in-paden"></div><p>Zijn er drie snijpunten, dan zijn er twee gebieden. Kijk dan per gebied welke grafiek boven ligt.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Voor de snijpunten los je vaak zo’n vergelijking op.'}]},
  'verschil':{
    snap:`<p>Waarom hoef je niet op te letten of het gebied onder de x-as ligt? Omdat je alleen de <b>lengte</b> van elke strook gebruikt.</p><div data-uh-anim="in-zak"></div><p>Schrijf f − g eerst zo kort mogelijk op. Dan hoef je maar één keer te primitiveren.</p>`},
  'wentelen':{
    snap:`<p>Een plat gebied wordt een ruimtelijk lichaam als je het <b>ronddraait</b>. Hier staat de as rechtop. Leg je hoofd schuin, dan is het de x-as.</p><div data-uh-anim="in-vaas"></div><p>Draait een rechthoek, dan krijg je een cilinder. Draait een driehoek, dan krijg je een kegel.</p>`},
  'schijven':{
    snap:`<p>Je telt nu geen stroken op, maar <b>plakjes</b>. Denk aan een komkommer.</p><div data-uh-anim="in-komkommer"></div><p>De π is voor elk plakje hetzelfde. Daarom mag hij voor de integraal staan. Reken hem pas aan het eind mee.</p>`},
  'gemiddelde':{
    snap:`<p>Van een paar getallen neem je het gemiddelde door op te tellen en te delen. Hier heb je oneindig veel hoogtes. Optellen wordt integreren, delen door het aantal wordt <b>delen door de breedte</b>.</p><div data-uh-anim="in-glad"></div>`},
  'trapezium':{
    snap:`<p>Waarom tellen de middelste waarden dubbel? Kijk naar de <b>palen</b> onder de schuine daken.</p><div data-uh-anim="in-dakjes"></div><p>Een trapezium is breedte keer de gemiddelde hoogte van twee palen. Daar komt de deling door 2 vandaan.</p>`},
  'simpson':{
    snap:`<p>Het rijtje 1, 4, 2, 4, 1 hoef je niet te stampen. Het ontstaat uit twee keer <b>1, 4, 1</b>.</p><div data-uh-anim="in-simpson"></div><p>Bij zes stroken komt er nog een 1, 4, 1 bij. Dan wordt het 1, 4, 2, 4, 2, 4, 1.</p>`},
  'effectief':{
    snap:`<p>De volgorde is belangrijk: eerst kwadrateren, dan middelen, dan de wortel. Zo telt de <b>onderste helft</b> van de golf ook mee.</p><div data-uh-anim="in-lamp"></div><p>Uit het stopcontact komt 230 volt. Dat is de effectieve waarde. De top is 230 · √2, ongeveer 325 volt.</p>`},
  'zwaartepunt':{
    snap:`<p>Denk aan een <b>wip</b>. Een stukje karton ver van het draaipunt duwt harder dan een stukje dichtbij. Daarom vermenigvuldig je elke strook met zijn afstand x.</p><div data-uh-anim="in-balans"></div><p>Voor de hoogte van het zwaartepunt neem je van elke strook het midden: y = ∫ ½ · f(x)² dx : A.</p>`},
  'partieel':{
    snap:`<p>De formule is de productregel, teruggelezen. Je kunt hem ook <b>zien</b>: twee integralen vullen samen een rechthoek.</p><div data-uh-anim="in-partieel"></div><p>Je ruilt dus de ene integraal voor de andere. Dat helpt alleen als de nieuwe eenvoudiger is. Kies daarvoor meestal ln x of een macht van x als u.</p>`},
  'breuksplitsen':{
    snap:`<p>Breuken optellen kun je: je maakt de noemers gelijk. Breuksplitsen is dat <b>achterstevoren</b>.</p><div data-uh-anim="in-pizza"></div><p>Snel A vinden: vul de x in waarbij de andere factor 0 wordt. Dan valt B helemaal weg.</p>`},
  'traagheid':{
    snap:`<p>Massa ver van de as moet een grote cirkel maken. Die is moeilijk op gang te krijgen. De afstand telt zelfs in het <b>kwadraat</b>.</p><div data-uh-anim="in-schaats"></div><p>Daarom is een staaf om zijn midden makkelijker te draaien dan om zijn uiteinde: de massa zit gemiddeld dichter bij de as.</p>`},
  'fout-delen':{geen:'fout en goed staan naast elkaar; waarom je deelt, zie je in de animatie bij De regel voor machten'},
  'fout-teken':{geen:'fout en goed staan naast elkaar; de kuil en de hoop bij Onder de x-as laten het verschil zien'},
  'fout-kwadraat':{
    snap:`<p>Bij een vaas telt een dikke schijf veel <b>zwaarder</b> dan een dunne. Neem je eerst alles samen en kwadrateer je daarna, dan raak je dat kwijt.</p><div data-uh-anim="in-cirkels"></div><p>Volgorde: kwadrateer f(x), primitiveer dat, vul de grenzen in en doe pas dan keer π.</p>`},
  vervolg: [
    { naar: 'differentiaalvergelijkingen.html', tekst: 'Differentiaalvergelijkingen', waarom: 'Daar zoek je een functie bij een gegeven verband met haar afgeleide.' },
    { naar: '../natuurkunde/raaklijn-en-oppervlakte/index.html', tekst: 'Raaklijn en oppervlakte', waarom: 'Daar is de oppervlakte onder een (v,t)-diagram de afstand.' },
    { naar: '../natuurkunde/arbeid-en-energie/index.html', tekst: 'Arbeid en energie', waarom: 'Daar is de oppervlakte onder een kracht-uitrekkinggrafiek de arbeid.' }
  ]
};
