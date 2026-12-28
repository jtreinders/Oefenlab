/* Differentiaalvergelijkingen — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met een animatie bij elke tekst.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Getest in bronnen/wiskundelab/tests/differentiaalvergelijkingen.test.mjs */
const DVANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,punt,pijl,mens,rij,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GROEN='#17703f',GRIJS='#8a94a6',BLAUW='#9cc7ee';
  const groep=(o,t)=>!(o>.01)?'':`<g opacity="${klem(o).toFixed(2)}">${t}</g>`;
  const kopje=(x,y,k='#8a5a2b')=>V([[x-30,y-44],[x+30,y-44],[x+22,y],[x-22,y]],{k:0,d:3})+V([[x-28,y-38],[x+28,y-38],[x+24,y-14],[x-24,y-14]],{k,r:false})+`<path d="M${x+28} ${y-36}q22 4 -3 24" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  const thermo=(x,y,h,deel,t)=>R(x-7,y-h,14,h,{k:'#fff',d:2})+R(x-5,y-h*klem(deel),10,h*klem(deel),{k:ROOD,r:false})+C(x,y+6,12,{k:ROOD})+T(x,y+38,t,{m:16,k:ROOD});
  const kraan=(x,y)=>R(x-34,y-16,44,12,{k:'#c9d1dc',d:2})+R(x-2,y-10,12,16,{k:'#c9d1dc',d:2});

  /* Een maatbeker onder een kraan: je weet de snelheid en het begin. */
  uit.bad=t=>4+2*t;
  zet('dv-kraan',maak({naam:'Water in een bak stijgt met vaste snelheid; begin en snelheid geven de hoogte',hoog:200,scenes:[
    ['Een bak onder een kraan. Je weet niet hoe hoog het water straks staat. Je weet wel hoe snel het stijgt: 2 cm per minuut.',{t:0}],['Je weet ook het begin: 4 cm. Na 1 minuut is dat 6 cm.',{t:1}],['Na 3 minuten is het 10 cm. Uit de snelheid en het begin vind je de hele grafiek.',{t:3}]],
  teken:(s,i)=>{const h=uit.bad(s.t)*12;return kraan(94,34)+R(88,40,10,150-h+4,{k:BLAUW,r:false})+R(40,190-h,110,h,{k:BLAUW,r:false})+lijnpad([[40,50],[40,190],[150,190],[150,50]],{d:4})+rij(6,q=>L(40,190-q*24,50,190-q*24,{d:1.5}))+T(255,70,'snelheid: 2 cm/min',{m:16,k:ROOD})+T(255,108,i===0?'begin: 4 cm':`na ${[0,1,3][i]} min`,{m:16})+T(255,146,`hoogte ${[4,6,10][i]} cm`,{m:19,k:VAK});}}));

  /* Een balans: links y′, rechts de regel. */
  zet('dv-balans',maak({naam:'Een balans met links y′ en rechts de ingevulde regel',hoog:200,scenes:[
    ['De regel is y′ = 2y/x. Probeer y = 4x². Links op de balans: y′ = 8x.',{a:1,k:.5}],['Rechts vul je y in: 2 · 4x² : x = 8x. De balans is recht. Deze functie klopt.',{a:1,b:1,k:0}],['Probeer y = 4x. Links: 4. Rechts: 2 · 4x : x = 8. De balans zakt scheef. Deze functie klopt niet.',{a:1,b:1,k:-.7}]],
  teken:(s,i)=>{const d=26*s.k,b=s.b||0,schaal=(x,y,t,k)=>L(x,y,x-34,y+44,{d:1.5})+L(x,y,x+34,y+44,{d:1.5})+`<path d="M${x-44} ${(y+44).toFixed(1)}h88q-10 22 -44 22t-44 -22z" fill="#e7ebf2" stroke="${INKT}" stroke-width="2"/>`+(t?R(x-32,y+10,64,34,{k:'#fff',d:2,r:k})+T(x,y+33,t,{m:19,k}):'');return L(180,40,180,180,{d:5})+L(130,182,230,182,{d:5})+L(80,46+d,280,46-d,{d:5})+C(180,46,6,{k:2})+schaal(80,46+d,i===2?'4':'8x',VAK)+schaal(280,46-d,b>.4?(i===2?'8':'8x'):'',ROOD)+T(80,170,'y′',{m:18,k:VAK})+T(280,170,'2y/x',{m:18,k:ROOD});}}));

  /* Blaadjes in een rivier: waar je begint, bepaalt welke stroomlijn je volgt. */
  uit.stroom=(b,x)=>b+18*Math.sin(x/62)*(1+(b-100)/160);
  zet('dv-rivier',maak({naam:'Blaadjes in een rivier volgen elk hun eigen stroomlijn',hoog:212,scenes:[
    ['Een rivier met stroming. Overal ligt vast welke kant het water op gaat.',{x:0}],['Leg een blaadje in het water. Het volgt één lijn. Waar je het neerlegt, bepaalt welke.',{x:0,a:1}],['Drie blaadjes met drie beginplekken volgen drie lijnen. De stroming is voor allemaal dezelfde.',{x:300,a:1,b:1}]],
  teken:s=>{const f=uit.stroom,lijn=(b,o)=>lijnpad(rij2(b),o),rij2=b=>Array.from({length:37},(_,i)=>[i*10,f(b,i*10)]),blad=(b,x)=>`<ellipse cx="${(24+x).toFixed(1)}" cy="${f(b,24+x).toFixed(1)}" rx="13" ry="6" fill="#5aa469" stroke="${INKT}" stroke-width="2"/>`;return V([...rij2(24),...rij2(176).reverse()],{k:'#d9ebfa',r:false})+lijn(24,{k:BRUIN,d:4})+lijn(176,{k:BRUIN,d:4})+[44,63,82,101,120,139,158].map(b=>lijn(b,{k:'#8fb9dc',d:1.6,s:1})).join('')+groep(s.b,lijn(63,{k:VAK,d:3})+blad(63,s.x)+lijn(139,{k:VAK,d:3})+blad(139,s.x))+groep(s.a,lijn(101,{k:VAK,d:3})+blad(101,s.x));}}));

  /* Streepjes tekenen met y′ = x/2, en een grafiek die ze volgt. */
  uit.veld=x=>x/2;
  zet('dv-veld',maak({naam:'Streepjes met de helling x gedeeld door 2 vormen een veld en een grafiek volgt ze',hoog:206,scenes:[
    ['De regel is y′ = x/2. Neem het punt met x = 2. De helling is daar 1: teken een streepje schuin omhoog.',{n:0,p:1}],['Doe dat op veel plekken. Bij x = 0 liggen de streepjes plat, bij x = −2 gaan ze omlaag.',{n:1,p:1}],['Begin ergens en ga steeds met de streepjes mee. Dan krijg je een oplossing.',{n:1,p:1,g:1}]],
  teken:s=>{const S=stelsel({x:[-3,3],y:[-1,4],h:176,b:14}),st=(x,y,k,d)=>{const m=uit.veld(x)*(S.Y(0)-S.Y(1))/(S.X(1)-S.X(0)),c=11/Math.hypot(1,m);return L(S.X(x)-c,S.Y(y)+c*m,S.X(x)+c,S.Y(y)-c*m,{k,d});};let o='';for(let x=-3;x<=3;x+=.75)for(let y=-.75;y<=4;y+=.75)o+=st(x,y,'#5b6b86',2.2);return S.raster({xs:[-2,2],ys:[1,3]})+groep(s.n,o)+(s.g>.01?S.graf(x=>x*x/4+.5,{k:VAK,d:4},-3,-3+6*s.g):'')+groep(s.p,st(2,1.5,ROOD,5)+C(...S.P(2,1.5),3.5,{k:0}));}}));

  /* Een knikker in een kom en op een bult. */
  zet('dv-knikker',maak({naam:'Een knikker in een kom rolt terug en een knikker op een bult rolt weg',hoog:180,scenes:[
    ['Twee knikkers liggen stil: een in een kom en een op een bult. Allebei zijn ze in evenwicht.',{a:0,b:0}],['Geef ze een klein tikje opzij.',{a:.45,b:.3}],['De knikker in de kom rolt terug: stabiel. De knikker op de bult rolt weg: instabiel.',{a:0,b:.86}]],
  teken:(s,i)=>{const kom=u=>[92+70*u,148-52*u*u],bult=u=>[268+76*u,62+88*u*u],p=(f)=>Array.from({length:25},(_,j)=>f(-1+j/12));const [ax,ay]=kom(s.a),[bx,by]=bult(s.b);return lijnpad(p(kom),{d:5})+lijnpad(p(bult),{d:5})+C(ax,ay-13,11,{k:1})+C(bx+(s.b>.05?6:0),by-13,11,{k:3})+T(92,174,i===2?'stabiel':'kom',{m:17,k:GROEN})+T(268,174,i===2?'instabiel':'bult',{m:17,k:ROOD});}}));

  /* Bacteriën: in gelijke tijden steeds twee keer zoveel. */
  uit.cel=n=>2**n;
  zet('dv-cellen',maak({naam:'Bacteriën delen zich: in gelijke tijden steeds twee keer zoveel',hoog:190,scenes:[
    ['Eén bacterie. Na 20 minuten deelt hij zich.',{n:0}],['Na 20 minuten zijn er 2, na 40 minuten 4. Hoe meer er zijn, hoe meer er per minuut bij komen.',{n:2}],['Na 60 minuten 8 en na 80 minuten 16. In gelijke tijden verdubbelt het steeds. Dat hoort bij y′ = ky.',{n:4}]],
  teken:(s,i)=>{const m=uit.cel(Math.round(s.n));return rij(m,q=>{const x=48+(q%8)*38,y=52+Math.floor(q/8)*46;return `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#8fd0a0" stroke="${INKT}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="${GROEN}"/>`;})+T(180,150,`${Math.round(s.n)*20} minuten`,{m:17,k:BRUIN})+T(180,178,`${m} ${m===1?'bacterie':'bacteriën'}`,{m:20,k:VAK});}}));

  /* Het verschil met de kamer halveert steeds. */
  uit.kop=[64,32,16,8];
  zet('dv-kopje',maak({naam:'Een kop thee koelt af; het verschil met de kamer wordt steeds de helft',hoog:206,scenes:[
    ['Thee van 84 °C in een kamer van 20 °C. Het verschil is 64 graden. De thee koelt snel af.',{v:64}],['Na een poosje is het verschil nog de helft: 32 graden. Nu gaat het afkoelen ook half zo snel.',{v:32}],['Weer even lang later: 16 graden verschil. Dan 8, dan 4.',{v:16}],['De thee komt steeds dichter bij 20 °C. Dat is de grens M. Het verschil in het begin is C.',{v:1}]],
  teken:s=>{const y=t=>176-t*1.5,X=250;return kopje(90,150)+(s.v>10?rij(3,q=>`<path d="M${76+q*15} 96q-8 -10 0 -20t0 -20" fill="none" stroke="${GRIJS}" stroke-width="2.5" opacity="${klem(s.v/64).toFixed(2)}"/>`):'')+R(X-9,y(90),18,y(0)-y(90),{k:'#fff',d:2})+R(X-7,y(20+s.v),14,y(0)-y(20+s.v),{k:ROOD,r:false})+C(X,y(0)+8,14,{k:ROOD})+L(X-60,y(20),X+90,y(20),{s:1,k:VAK,d:2.5})+T(X+62,y(20)+20,'kamer 20°',{m:15,k:VAK})+(s.v>6?pijl(X+26,y(20)-2,X+26,y(20+s.v),{k:BRUIN})+T(X+66,y(20+s.v/2)+5,`${Math.round(s.v)}°`,{m:18,k:BRUIN}):'');}}));

  /* Een lekkende emmer: het lek wordt sterker als er meer in zit. */
  uit.emmer={in:6,k:.2,h:[5,15,30]};
  zet('dv-emmer',maak({naam:'Een emmer met een kraan en een lek; erbij en eraf worden gelijk',hoog:206,scenes:[
    ['Een emmer met een lek. Er komt elke minuut 6 liter bij. Er zit nog 5 liter in, dus het lekt weinig: 1 liter per minuut.',{h:5}],['Bij 15 liter lekt er 3 liter per minuut weg. Er komt nog steeds meer bij dan eraf gaat.',{h:15}],['Bij 30 liter lekt er 6 liter weg. Erbij en eraf zijn gelijk. Het water blijft even hoog: evenwicht.',{h:30}]],
  teken:s=>{const h=s.h*3.6,af=s.h*uit.emmer.k;return kraan(94,26)+R(89,32,10,140-h+6,{k:BLAUW,r:false})+V([[44+(1-h/120)*0,178-h],[146,178-h],[146,178],[44,178]],{k:BLAUW,r:false})+lijnpad([[44,50],[44,178],[146,178],[146,50]],{d:4})+pijl(146,168,146+20+af*9,168,{k:ROOD})+T(260,66,'erbij: 6',{m:19,k:VAK})+T(260,100,`eraf: ${nl(af,0)}`,{m:19,k:ROOD})+T(260,134,`samen: ${af>5.9?'0':'+'+nl(6-af,0)}`,{m:19})+T(95,200,`${nl(s.h,0)} liter`,{m:16});}}));

  /* Stappen met de ogen dicht. */
  uit.loop=[[0,1],[1,1.5],[2,2.5],[3,4]];
  zet('dv-stappen',maak({naam:'Iemand zet steeds een stap in de richting van een pijl en kijkt dan opnieuw',hoog:212,scenes:[
    ['De regel is y′ = ½(x + 1). Kijk naar de pijl waar je staat: de helling is ½. Loop met de ogen dicht 1 stap opzij en ½ omhoog.',{n:1}],['Doe je ogen open. Hier is de helling 1. Weer een stap: 1 opzij en 1 omhoog.',{n:2}],['Kijk opnieuw: nu is de helling 1½. Zo loop je ongeveer met de echte weg mee. Je blijft er steeds net onder.',{n:3}]],
  teken:s=>{const S=stelsel({x:[0,4],y:[0,5],h:176,b:14}),i=Math.min(2,Math.floor(s.n)),r=s.n-i,P=uit.loop,p=[P[i][0]+(P[i+1][0]-P[i][0])*r,P[i][1]+(P[i+1][1]-P[i][1])*r],q=[...P.slice(0,i+1),p].map(z=>S.P(...z));return S.raster({xs:[1,2,3],ys:[1,3]})+S.graf(x=>1+x/2+x*x/4,{k:VAK,d:4},0,3)+lijnpad(q,{k:ROOD,d:4,s:1})+q.map(z=>C(...z,4,{k:2})).join('')+mens(q.at(-1)[0],q.at(-1)[1]-2,3);}}));

  /* y′ = y van 0 tot 2 met 1, 2, 4 en 8 stappen. */
  uit.eind=n=>(1+2/n)**n;
  zet('dv-kleiner',maak({naam:'Met meer en kleinere stappen komt de benadering dichter bij de echte grafiek',hoog:210,scenes:[1,2,4,8].map((n,i)=>[[`De regel is y′ = y, van x = 0 tot x = 2. Met 1 grote stap kom je op 3 uit. Het echte antwoord is 7,39.`,'Met 2 stappen kom je op 4.','Met 4 stappen kom je op 5,06.','Met 8 stappen kom je op 5,96. Hoe kleiner de stap, hoe dichter je bij de echte grafiek blijft.'][i],{i}]),
  teken:(s,i)=>{const S=stelsel({x:[0,2.2],y:[0,8],h:176,b:14}),n=[1,2,4,8][i],p=Array.from({length:n+1},(_,j)=>S.P(2*j/n,(1+2/n)**j));return S.raster({xs:[1,2],ys:[2,4,6]})+S.graf(Math.exp,{k:VAK,d:4},0,2)+lijnpad(p,{k:ROOD,d:3.5})+p.map(z=>C(...z,3.5,{k:2})).join('')+T(120,40,`${n} ${n===1?'stap':'stappen'}`,{m:19,k:ROOD});}}));

  /* Kaartjes sorteren: y naar links, x naar rechts. */
  zet('dv-kaartjes',maak({naam:'Kaartjes met y gaan naar links en kaartjes met x gaan naar rechts',hoog:176,scenes:[
    ['Dit is dy/dx = x · y². De kaartjes staan door elkaar.',{a:0,b:0}],['De y² gaat naar links. Rechts stond hij keer, dus links komt hij onder de streep.',{a:1,b:0}],['De dx gaat naar rechts. Links stond hij onder de streep, dus rechts wordt het keer.',{a:1,b:1}],['Nu staat links alleen y en rechts alleen x. Je mag beide kanten integreren.',{a:1,b:1,c:1}]],
  teken:s=>{const k=(x,y,t,kl,o=1)=>`<g opacity="${o}">`+R(x-26,y-18,52,36,{k:'#fff',d:2.5,r:kl})+T(x,y+7,t,{m:20,k:kl})+'</g>',m=(p,q,u)=>p+(q-p)*u,bg=(p,u)=>p-34*4*u*(1-u);return L(66,88,134,88,{d:3})+T(156,96,'=',{m:26})+k(100,56,'dy',VAK)+k(m(100,286,s.b),bg(m(120,88,s.b),s.b),'dx',ROOD)+k(222,88,'x',ROOD)+k(m(286,100,s.a),bg(m(88,120,s.a),s.a),'y²',VAK)+groep(s.c,T(52,102,'∫',{m:36,k:VAK})+T(183,102,'∫',{m:36,k:ROOD})+T(100,166,'alleen y',{m:16,k:VAK})+T(254,166,'alleen x',{m:16,k:ROOD}));}}));

  /* K rekt de grafiek uit. */
  uit.K=[1,2,4];
  zet('dv-uitrekken',maak({naam:'Een grafiek wordt twee en vier keer zo hoog als K verandert',hoog:212,scenes:[
    ['Dit is y = K · e^(½x²) met K = 1. In het midden is de hoogte 1.',{k:1}],['Maak K twee keer zo groot. Elke hoogte wordt twee keer zo groot.',{k:2}],['Met K = 4 begin je op hoogte 4. De beginwaarde bij x = 0 is dus precies K.',{k:4}]],
  teken:s=>{const S=stelsel({x:[-2,2],y:[0,8],h:176,b:14}),f=x=>Math.exp(x*x/2);return S.raster({xs:[-1,1],ys:[2,4,6]})+uit.K.map(q=>q<=s.k+.01?S.graf(x=>q*f(x),{k:'#b9c7ea',d:3}):'').join('')+S.graf(x=>s.k*f(x),{k:VAK,d:4.5})+C(...S.P(0,s.k),6,{k:2})+T(S.X(0)+8,46,`K = ${nl(s.k,0)}`,{m:18,k:ROOD,a:'start'});}}));

  /* Een eiland met 40 plekken voor nesten. */
  uit.nest=[2,8,20,32,38];
  zet('dv-nesten',maak({naam:'Een eiland met veertig plekken raakt vol met nesten',hoog:206,scenes:[
    ['Een eiland heeft plaats voor 40 nesten. Er zijn er nog maar 2. Bijna overal is plek.',{n:2}],['Meer vogels geven meer jongen. Het gaat steeds sneller: 8 nesten.',{n:8}],['Bij 20 nesten, precies de helft, komen er de meeste nesten bij.',{n:20}],['Daarna is er weinig plek over. De groei zakt in: 32, 38, en langzaam naar 40.',{n:38}]],
  teken:s=>`<ellipse cx="180" cy="96" rx="172" ry="88" fill="#dcedc8" stroke="${BRUIN}" stroke-width="3"/>`+rij(40,q=>{const j=(q*17)%40,x=54+(j%10)*28,y=54+Math.floor(j/10)*28,v=q<Math.round(s.n);return v?`<ellipse cx="${x}" cy="${y+3}" rx="11" ry="7" fill="${BRUIN}"/><circle cx="${x}" cy="${y-3}" r="6.5" fill="#f4b03c" stroke="${INKT}" stroke-width="1.5"/>`:C(x,y,3,{k:'#fff',d:1.2});})+T(180,204,`${Math.round(s.n)} van de 40`,{m:17,k:VAK})}));

  /* De groei van een rechthoek met zijden μ en y. */
  zet('dv-rechthoek',maak({naam:'Een rechthoek met zijden μ en y groeit met twee stroken',hoog:206,scenes:[
    ['Een rechthoek met zijden μ en y. De oppervlakte is μ · y.',{a:0,b:0}],['Laat y een beetje groeien. Er komt een strook bij: μ keer de groei van y.',{a:1,b:0}],['Laat ook μ groeien. Er komt nog een strook bij: y keer de groei van μ.',{a:1,b:1}],['Samen zijn die twee stroken de groei van μ · y. Je kiest μ zo, dat de linkerkant precies deze twee stroken is.',{a:1,b:1,c:1}]],
  teken:s=>{const x=50,y=36,w=150,h=106,a=26*s.a,b=30*s.b;return R(x,y,w,h,{k:1,d:2.5})+(s.a>.01?R(x,y+h,w,a,{k:2,d:2.5}):'')+(s.b>.01?R(x+w,y,b,h,{k:3,d:2.5}):'')+T(x+w/2,y+h/2+7,'μ · y',{m:22})+T(x+w/2,y-10,'μ',{m:19})+T(x-18,y+h/2+6,'y',{m:19})+groep(s.a,T(x+w/2,y+h+48,'μ · y′',{m:18,k:BRUIN}))+groep(s.b,T(x+w+62,y+h/2+6,'μ′ · y',{m:18,k:'#a8326f'}))+groep(s.c,T(292,170,'samen',{m:16})+T(292,194,'(μ · y)′',{m:20,k:VAK}));}}));

  /* Twee oplossingen lopen naar elkaar toe. */
  uit.naar=(c,x)=>3+c*Math.exp(-x);
  zet('dv-samen',maak({naam:'Oplossingen van y′ + y = 3 komen steeds dichter bij de lijn y = 3',hoog:212,scenes:[
    ['Bij y′ + y = 3 hoort y = 3 + C · e⁻ˣ. Het stuk 3 is de lijn waar het heen gaat.',{x:0}],['C is de afstand tot die lijn in het begin: hier 2 erboven of 2 eronder.',{x:0,c:1}],['Die afstand deel je steeds door eˣ. Daarom wordt hij kleiner. Zou C los blijven staan, dan bleef de afstand altijd 2.',{x:3,c:1}]],
  teken:s=>{const S=stelsel({x:[0,4],y:[0,6],h:176,b:14});return S.raster({xs:[1,2,3],ys:[1,5]})+L(S.X(0),S.Y(3),S.X(4),S.Y(3),{k:GROEN,s:1,d:3})+T(S.X(3.7),S.Y(3)-8,'3',{m:18,k:GROEN})+[2,-2].map(c=>S.graf(x=>uit.naar(c,x),{k:VAK,d:4},0,Math.max(.02,s.x))+groep(s.c,L(S.X(s.x),S.Y(3),S.X(s.x),S.Y(uit.naar(c,s.x)),{k:ROOD,d:4})+C(...S.P(s.x,uit.naar(c,s.x)),5,{k:2}))).join('')+groep(s.c,T(S.X(s.x)+(s.x>2?0:34),S.Y(s.x>2?4:4)+5,s.x>2.9?'bijna 0':s.x<.1?'2':'',{m:18,k:ROOD}));}}));

  /* Ranja in een karaf: de kleur gaat naar die van de toevoer. */
  uit.ranja=t=>1-Math.exp(-t);
  zet('dv-ranja',maak({naam:'Een karaf water wordt langzaam even rood als de ranja die erin stroomt',hoog:206,scenes:[
    ['Een karaf met water. Er stroomt ranja in en er loopt evenveel uit. Wat eruit loopt, is eerst nog bijna water.',{t:0}],['De karaf wordt roder. Nu loopt er ook meer ranja uit.',{t:.7}],['Nog roder. Het verschil met de toevoer wordt kleiner, dus het gaat langzamer.',{t:1.6}],['Op den duur is de karaf even rood als de toevoer. Dan verandert er niets meer.',{t:5}]],
  teken:s=>{const z=uit.ranja(s.t),k=`rgba(206,52,84,${(.06+.64*z).toFixed(2)})`,vol='rgba(206,52,84,.70)';return R(124,66,112,112,{k:'#dcecf8',r:false})+R(124,66,112,112,{k,r:false})+lijnpad([[124,36],[124,178],[236,178],[236,36]],{d:4})+R(20,18,138,12,{k:vol,r:false})+R(158,18,12,50,{k:vol,r:false})+R(238,160,84,12,{k:'#dcecf8',r:false})+R(238,160,84,12,{k,r:false})+R(322,160,12,38,{k:'#dcecf8',r:false})+R(322,160,12,38,{k,r:false})+T(66,52,'erin',{m:16})+T(282,150,'eruit',{m:16})+T(180,128,z>.98?'100%':`${nl(100*z,0)}%`,{m:22});}}));

  /* Een gewicht aan een veer, zonder en met demping. */
  uit.veer=[x=>Math.cos(3*x),x=>Math.exp(-.45*x)*Math.cos(3*x),x=>(1+3*x)*Math.exp(-3*x)];
  zet('dv-veer',maak({naam:'Een gewicht aan een veer: zonder demping, met weinig demping en met veel demping',hoog:206,scenes:[
    ['Een gewicht aan een veer, zonder wrijving. Het blijft even ver op en neer gaan. λ heeft geen reëel deel.',{t:5,i:0}],['Met een beetje wrijving wordt elke slag kleiner. λ heeft een negatief reëel deel én een imaginair deel.',{t:5,i:1}],['In dikke stroop komt het gewicht gewoon terug zonder te trillen. λ is dan reëel.',{t:5,i:2}]],
  teken:(s,i)=>{const f=uit.veer[i],m=f(s.t),Y=v=>110-54*v,x0=130,X=t=>x0+t*42,b=Y(m)-16,z=Array.from({length:13},(_,j)=>[52+(j===0||j===12?0:j%2?12:-12),16+(b-16)*j/12]);return L(20,14,84,14,{d:5})+lijnpad(z,{d:2.5,k:GRIJS})+R(34,b,36,32,{k:2,d:2.5})+L(x0,Y(0),352,Y(0),{d:1.5,k:GRIJS,s:1})+L(x0,40,x0,182,{d:2})+lijnpad(Array.from({length:101},(_,j)=>[X(j/100*s.t),Y(f(j/100*s.t))]),{k:VAK,d:3.5})+T(240,202,['zonder wrijving','weinig wrijving','veel wrijving'][i],{m:17,k:ROOD});}}));

  /* Een verkeerd teken: de thee wordt heter. */
  zet('dv-teken',maak({naam:'Twee thermometers: met het verkeerde teken wordt soep heter, met het goede teken koeler',hoog:196,scenes:[
    ['Twee koppen soep van 70 °C in een kamer van 20 °C.',{a:70,b:70}],['Links staat + in de regel. Boven de kamertemperatuur is y′ dan positief. De soep wordt heter. Dat kan niet.',{a:96,b:70}],['Rechts staat −. Nu is y′ negatief en koelt de soep af. Dat klopt met wat je kent.',{a:96,b:34}]],
  teken:s=>kopje(70,150,'#d9822b')+kopje(246,150,'#d9822b')+thermo(142,140,112,s.a/100,`${Math.round(s.a)}°`)+thermo(318,140,112,s.b/100,`${Math.round(s.b)}°`)+T(70,44,'met +',{m:19,k:ROOD})+T(246,44,'met −',{m:19,k:GROEN})}));

  /* Een auto in een bocht die niet bijstuurt. */
  zet('dv-bocht',maak({naam:'Een auto die niet bijstuurt rijdt in de bocht van de weg af',hoog:206,scenes:[
    ['Een weg met een bocht. De auto staat in het begin in de goede richting.',{t:0,m:0}],['Stuur je nooit bij, dan rijd je rechtdoor de weg af. Dat gebeurt als je steeds de eerste helling gebruikt.',{t:1,m:0}],['Kijk na elk stukje opnieuw en stuur bij. Dan blijf je veel dichter bij de weg.',{t:1,m:1}]],
  teken:(s,i)=>{const w=Array.from({length:31},(_,j)=>{const u=j/30;return [20+300*u,186-150*u*u];}),recht=t=>[20+300*t,186-2*t,-1],bij=[[20,186]];for(let q=0;q<5;q++)bij.push([20+60*(q+1),bij[q][1]-150*2*(q/5)*.2]);const pt=t=>{const k=Math.min(4,Math.floor(t*5)),r=t*5-k;return [bij[k][0]+60*r,bij[k][1]+(bij[k+1][1]-bij[k][1])*r,Math.atan2(bij[k+1][1]-bij[k][1],60)*180/Math.PI];},p=s.m>.5?pt(s.t):recht(s.t),spoor=s.m>.5?bij:[[20,186],[p[0],p[1]]];return lijnpad(w,{k:'#c3cad6',d:34})+lijnpad(w,{k:'#fff',d:2.5,s:1})+(s.t>.02?lijnpad(spoor,{k:s.m>.5?GROEN:ROOD,d:3.5}):'')+`<g transform="translate(${p[0].toFixed(1)} ${(p[1]-2).toFixed(1)}) rotate(${p[2].toFixed(1)})">${R(-20,-16,40,14,{k:s.m>.5||s.t<.1?1:3,d:2})+C(-11,0,5,{k:INKT})+C(11,0,5,{k:INKT})}</g>`;}}));
  return uit;
})();
const HULP={
  'idee':{
    snap:`<p>Je krijgt niet de functie zelf, maar een regel over hoe snel hij <b>verandert</b>. Daaruit maak je de functie.</p><div data-uh-anim="dv-kraan"></div><p>Bij de kraan is de snelheid altijd gelijk. Meestal is dat niet zo. Dan hangt de snelheid af van hoe hoog je al bent.</p>`,
    voorkennis:[{naar:'integreren.html',tekst:'Integreren',waarom:'Daar ga je ook terug van de afgeleide naar de functie.'}]},
  'controleren':{
    snap:`<p>Controleren is makkelijker dan oplossen. Je rekent twee kanten uit en <b>vergelijkt</b> ze.</p><div data-uh-anim="dv-balans"></div><p>Het moet kloppen voor elke x. Vul dus de hele formule in, niet alleen één getal.</p>`},
  'beginwaarde':{
    snap:`<p>De vergelijking is de <b>stroming</b>. De beginwaarde is de plek waar je instapt.</p><div data-uh-anim="dv-rivier"></div><p>Een beginwaarde hoeft niet bij x = 0 te horen. Ook y(3) = 5 kiest precies één oplossing.</p>`},
  'richtingsveld':{
    snap:`<p>Een streepje is een klein stukje <b>raaklijn</b>. Je tekent het zonder dat je de oplossing al kent.</p><div data-uh-anim="dv-veld"></div><p>Hangt de helling alleen van x af, dan zijn alle streepjes recht boven elkaar gelijk. Hangt hij alleen van y af, dan zijn alle streepjes naast elkaar gelijk.</p>`},
  'evenwicht':{
    snap:`<p>In evenwicht zijn is niet genoeg om <b>stabiel</b> te zijn. Het gaat erom wat er na een klein duwtje gebeurt.</p><div data-uh-anim="dv-knikker"></div><p>In een vergelijking geef je dat duwtje door een y net naast het evenwicht in te vullen. Kijk dan naar het teken van y′.</p>`},
  'exponentieel':{
    snap:`<p>Hoe meer er is, hoe meer erbij komt. Dan duurt <b>verdubbelen</b> steeds even lang.</p><div data-uh-anim="dv-cellen"></div><p>Waarom e? Omdat e^(kt) na differentiëren weer zichzelf is, keer k. Dat is precies wat y′ = ky vraagt.</p>`,
    voorkennis:[{naar:'groeilab.html',tekst:'Exponentiële groei',waarom:'Daar oefen je groeifactor en verdubbelingstijd.'}]},
  'grens':{
    snap:`<p>Kijk niet naar de temperatuur, maar naar het <b>verschil</b> met de kamer. Dat verschil neemt af als een e-macht.</p><div data-uh-anim="dv-kopje"></div><p>Is de thee kouder dan de kamer, dan is C negatief. De grafiek komt dan van onderen naar de grens toe.</p>`},
  'opstellen':{
    snap:`<p>Teken eerst wat <b>erin</b> gaat en wat <b>eruit</b> gaat. Vraag bij elk stuk: is dit een vast aantal, of hangt het af van hoeveel er al is?</p><div data-uh-anim="dv-emmer"></div><p>Een percentage van wat er is, wordt een getal keer y. Een vast aantal per minuut blijft een los getal.</p>`},
  'euler':{
    snap:`<p>Euler is lopen met je ogen dicht: <b>kijken, stap zetten, kijken, stap zetten</b>.</p><div data-uh-anim="dv-stappen"></div><p>Maak een tabel met vier kolommen: x, y, helling en stap · helling. Dan raak je de tel niet kwijt.</p>`},
  'stapgrootte':{
    snap:`<p>Een grote stap houdt te lang <b>dezelfde richting</b> aan. Met kleine stappen kun je vaker bijsturen.</p><div data-uh-anim="dv-kleiner"></div><p>Kleinere stappen betekenen wel meer rekenwerk. Daarom laat je dit meestal een computer of rekenblad doen.</p>`},
  'scheiden':{
    snap:`<p>Zie het als <b>sorteren</b>: elk kaartje met y naar links, elk kaartje met x naar rechts.</p><div data-uh-anim="dv-kaartjes"></div><p>Sorteren lukt alleen als x en y met keer of delen aan elkaar vastzitten. Bij plus of min kun je ze niet los verplaatsen.</p>`,
    meer:`<p>Mag je dy en dx zomaar uit elkaar halen? Het is een korte schrijfwijze voor de substitutieregel. Eigenlijk staat er 1/h(y) · y′ = g(x). Integreer beide kanten naar x. Links staat dan ∫ 1/h(y) · y′ dx, en dat is ∫ 1/h(y) dy. Let ook op: door delen door h(y) kun je een oplossing kwijtraken, namelijk een evenwicht waar h(y) = 0.</p>`},
  'integreren':{
    snap:`<p>Bij de ln tel je C <b>op</b>. Neem je daarna de e-macht, dan wordt optellen <b>vermenigvuldigen</b>.</p><div data-uh-anim="dv-uitrekken"></div><p>Je kunt C ook laten staan en meteen de beginwaarde in de regel met ln invullen. Dat geeft hetzelfde antwoord.</p>`},
  'logistisch':{
    snap:`<p>Er werken twee dingen tegen elkaar in. <b>Meer dieren</b> geeft meer jongen, maar ook <b>minder plek</b>.</p><div data-uh-anim="dv-nesten"></div><p>In de formule is 1 − y/M het deel van de plekken dat nog vrij is. Is alles vol, dan is dat 0.</p>`},
  'factor':{
    snap:`<p>De truc werkt door de <b>productregel</b>: (μy)′ = μy′ + μ′y. Dat kun je tekenen.</p><div data-uh-anim="dv-rechthoek"></div><p>Je wilt dat μ′ gelijk is aan μ · p. Dat is zelf een vergelijking die je kunt scheiden. Daar komt μ = e^(∫p dx) vandaan.</p>`},
  'factor-voorbeeld':{
    snap:`<p>De oplossing heeft twee stukken: waar het <b>naartoe</b> gaat, en een stuk dat <b>verdwijnt</b>.</p><div data-uh-anim="dv-samen"></div><p>Controleer jezelf door je antwoord in te vullen in de vergelijking. Dat kost één regel en je ziet meteen of het klopt.</p>`},
  'mengvat':{
    snap:`<p>Er stroomt evenveel in als uit, maar <b>niet even zout</b>. Vergelijk het met ranja in een karaf.</p><div data-uh-anim="dv-ranja"></div><p>Reken altijd met grammen per minuut, niet met liters. Eraf is: de liters eruit, gedeeld door de inhoud, keer het zout dat er nu in zit.</p>`},
  'tweede-orde':{
    snap:`<p>Met λ zie je vooraf of iets gaat <b>trillen</b>. Het reële deel zegt of het uitdooft, het imaginaire deel hoe snel het trilt.</p><div data-uh-anim="dv-veer"></div><p>Er zijn twee constanten, A en B. Je hebt dus ook twee gegevens nodig: de beginhoogte en de beginsnelheid.</p>`,
    voorkennis:[{naar:'complexe-vergelijkingen.html',tekst:'Vergelijkingen met complexe getallen',waarom:'Daar oefen je oplossen als de discriminant negatief is.'}]},
  'fout-constante':{geen:'fout en goed staan naast elkaar; wat K met de grafiek doet, zie je in de animatie bij Integreer beide kanten'},
  'fout-minteken':{
    snap:`<p>Reken je model altijd even na met een <b>gewoon getal</b>. Gebeurt er wat je in het echt ook verwacht?</p><div data-uh-anim="dv-teken"></div><p>Test ook een getal aan de andere kant. Iets kouds in een warme kamer moet juist opwarmen.</p>`},
  'fout-euler':{
    snap:`<p>De eerste helling geldt alleen in het begin. Daarna moet je <b>bijsturen</b>.</p><div data-uh-anim="dv-bocht"></div><p>Schrijf bij elke stap eerst het nieuwe punt op. Vul dát punt in de vergelijking in, en niet het oude.</p>`},
  vervolg:[
    {naar:'integreren.html',tekst:'Integreren',waarom:'Hoe beter je primitieven kent, hoe makkelijker je vergelijkingen oplost.'},
    {naar:'limieten.html',tekst:'Limieten en reeksen',waarom:'Daar zie je waarom kleinere stappen naar het echte antwoord gaan.'}]
};
