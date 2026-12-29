/* Sinus, cosinus, tangens — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met zeventien animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const GONIOANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,punt,boog,haak,pijl,mens,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',GRIJS='#8a94a6',G=Math.PI/180,sin=h=>Math.sin(h*G),cos=h=>Math.cos(h*G),tan=h=>Math.tan(h*G),boogtan=v=>Math.atan(v)/G;
  const tus=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],dik=(a,b,k,o)=>L(...a,...b,{k,d:7,o});

  /* Driehoek met de rechte hoek in C. Iemand staat in een hoek en schijnt met een lamp de driehoek in. */
  const A=[48,172],B=[286,40],CC=[286,172];uit.driehoek={A,B,C:CC};
  const straal=(M,p,q,u)=>u<=0?'':V([M,tus(M,p,u),tus(M,q,u)],{k:'#fbe3a8',r:false,o:.9});
  const kop=(M,o)=>C(...M,12,{k:2,o})+C(M[0]-4,M[1]-2,1.6,{k:INKT,r:false,o})+C(M[0]+4,M[1]-2,1.6,{k:INKT,r:false,o});
  const basis=()=>V([A,B,CC],{k:'none',d:3})+haak(A,CC,B,14);
  zet('go-lamp',maak({naam:'Iemand staat in hoek A en schijnt met een lamp op de overstaande zijde BC',hoog:206,scenes:[
    ['Ga in gedachten in hoek A staan.',{u:0,o:0,z:0}],
    ['Schijn met een lamp de driehoek in. Het licht valt op de zijde aan de overkant: BC. Dat is de overstaande zijde.',{u:1,o:1}],
    ['Je staat zelf tussen de andere twee zijden. De langste is de schuine zijde. De andere is de aanliggende zijde.',{z:1}]],
  teken:s=>straal(A,B,CC,s.u)+basis()+(s.o>0?dik(B,CC,ROOD,s.o)+T(276,112,'overstaand',{m:15,k:ROOD,a:'end',o:s.o}):'')+(s.z>0?dik(A,CC,VAK,s.z)+T(176,196,'aanliggend',{m:15,k:VAK,o:s.z})+T(148,92,'schuin',{m:15,o:s.z}):'')+kop(A)+T(26,166,'A')+T(300,36,'B')+T(304,182,'C')}));

  zet('go-wissel',maak({naam:'Iemand loopt van hoek A naar hoek B; overstaand en aanliggend wisselen van plek',hoog:206,scenes:[
    ['Vanuit hoek A valt het licht op BC. BC is overstaand en AC is aanliggend.',{p:0,u:1,n:0}],
    ['Doe de lamp uit en loop langs de schuine zijde naar hoek B.',{p:1,u:0,n:.5}],
    ['Schijn vanuit B. Nu valt het licht op AC. AC is overstaand en BC is aanliggend. De schuine zijde blijft hetzelfde.',{u:1,n:1}]],
  teken:s=>{const bijB=s.p>.5,M=tus(A,B,s.p),o=klem(Math.abs(s.n-.5)*2);return straal(bijB?B:A,bijB?A:B,CC,s.u)+basis()+dik(B,CC,bijB?VAK:ROOD,o)+dik(A,CC,bijB?ROOD:VAK,o)+T(276,112,bijB?'aanliggend':'overstaand',{m:15,k:bijB?VAK:ROOD,a:'end',o})+T(176,196,bijB?'overstaand':'aanliggend',{m:15,k:bijB?ROOD:VAK,o})+T(140,88,'schuin',{m:15})+kop(M)+T(26,166,'A')+T(306,36,'B')+T(304,182,'C');}}));

  /* Een helling van 3 m op 20 m, op schaal getekend: per meter vooruit steeds 0,15 m omhoog. */
  const FI=uit.fiets={hor:20,ver:3};FI.h=FI.ver/FI.hor;
  zet('go-fiets',maak({naam:'Een fietser rijdt een helling op; hoogte gedeeld door afstand blijft 0,15',hoog:176,scenes:[
    ['Een fietser rijdt een helling op. Hij is 10 m vooruit en 1,5 m omhoog. 1,5 : 10 = 0,15.',{x:10,e:0}],
    ['Na 20 m vooruit is hij 3 m omhoog. 3 : 20 = 0,15. Weer hetzelfde getal.',{x:20}],
    ['Verdeel de helling in stukken van 1 meter. Per 1 meter vooruit ga je 0,15 meter omhoog.',{x:20,e:1}]],
  teken:s=>{const X=v=>26+13.4*v,Y=v=>118-13.4*v,g=v=>nl(v,Math.abs(v-Math.round(v))<.02?0:1),x=X(s.x),y=Y(s.x*FI.h);return V([[X(0),Y(0)],[X(20),Y(0)],[X(20),Y(3)]],{k:'licht',d:2.5})+(s.e>0?rij(20,i=>L(X(i+1),Y(0),X(i+1),Y((i+1)*FI.h),{k:ROOD,d:2,o:s.e})):'')+L(X(0),Y(0)+16,x,Y(0)+16,{k:VAK,d:4})+T((X(0)+x)/2,152,nl(s.x,0)+' m vooruit',{m:15,k:VAK})+L(x+(s.x>19?8:0),Y(0),x+(s.x>19?8:0),y,{k:ROOD,d:4})+T(x+14,(Y(0)+y)/2+5,g(s.x*FI.h)+' m',{m:15,k:ROOD,a:'start'})
      +`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-boogtan(FI.h)).toFixed(1)})">`+C(-26,-9,8,{k:'none',d:2.5})+C(-2,-9,8,{k:'none',d:2.5})+lijnpad([[-26,-9],[-20,-24],[-6,-24],[-2,-9]],{d:2.5,k:VAK})+lijnpad([[-20,-26],[-14,-42],[-6,-28]],{d:3})+C(-13,-49,7,{k:2})+'</g>'+T(100,30,g(s.x*FI.h)+' : '+nl(s.x,0)+' = 0,15',{m:18});}}));

  /* Hellingspercentage en hoek: 100% is 45°, niet recht omhoog. */
  uit.procent=[10,50,100].map(p=>boogtan(p/100));
  zet('go-procent',maak({naam:'Een helling gaat van 10% naar 50% naar 100%; de hoek wordt dan 45°',hoog:216,scenes:[
    ['Een helling van 10%: 10 m omhoog bij 100 m vooruit. De hoek is maar 5,7°.',{p:10}],
    ['Bij 50% ga je 50 m omhoog. De hoek is 26,6°. Dat is niet de helft van 90°.',{p:50}],
    ['Bij 100% ga je 100 m omhoog bij 100 m vooruit. Dat is een hoek van 45°, dus niet recht omhoog.',{p:100}]],
  teken:s=>{const x=70,y=184,w=160,h=w*s.p/100,a=boogtan(s.p/100);return V([[x,y],[x+w,y],[x+w,y-h]],{k:'licht',d:3})+punt(x,y,44,0,a,{k:2})+T(x+w/2,y+20,'100 m',{m:15,k:VAK})+T(x+w+10,y-h/2+5,nl(s.p,0)+' m',{m:15,k:ROOD,a:'start'})+T(74,46,nl(s.p,0)+'%',{m:24,k:VAK})+T(74,74,nl(a,1)+'°',{m:20,k:BRUIN});}}));

  /* Dezelfde hoek van 40°, drie maten: overstaand : aanliggend blijft 0,84. */
  uit.groei=[2,4,6].map(a=>[a,a*tan(40)]);
  zet('go-groei',maak({naam:'Een driehoek met een hoek van 40° groeit; overstaand gedeeld door aanliggend blijft 0,84',hoog:222,scenes:[
    ['Een hoek van 40°. Aanliggend is 2, overstaand is 1,68. Deel ze: 0,84.',{a:2}],
    ['Maak de driehoek 2 keer zo groot: 4 en 3,36. Allebei verdubbelen ze. De deling geeft weer 0,84.',{a:4}],
    ['Nog groter: 6 en 5,03. Weer 0,84. Dat getal hoort dus bij de hoek, niet bij de grootte. Het is tan 40°.',{a:6}]],
  teken:s=>{const m=34,x=30,y=194,o=s.a*tan(40);return [2,4,6].map(a=>L(x+a*m,y,x+a*m,y-a*tan(40)*m,{s:1,k:GRIJS,d:1.5})).join('')+V([[x,y],[x+s.a*m,y],[x+s.a*m,y-o*m]],{k:'licht',d:3})+punt(x,y,30,0,40,{k:2})+dik([x,y],[x+s.a*m,y],VAK)+dik([x+s.a*m,y],[x+s.a*m,y-o*m],ROOD)+T(x+s.a*m/2,y+20,nl(s.a,0),{k:VAK})+T(x+s.a*m+10,y-o*m/2+5,nl(o,2),{k:ROOD,a:'start'})+T(92,34,`${nl(o,2)} : ${nl(s.a,s.a%1>.01&&s.a%1<.99?1:0)}`,{m:18})+T(92,60,'= 0,84',{m:20,k:BRUIN});}}));

  /* tan 50° = 1,19: per stap van 1 vooruit 1,19 omhoog. Vier stappen: 4,77. */
  const TR=uit.trap={hoek:50,n:4};TR.bc=TR.n*tan(TR.hoek);
  zet('go-trap',maak({naam:'Een trap van vier treden: elke trede 1 vooruit en 1,19 omhoog, samen 4,8 omhoog',hoog:226,scenes:[
    ['Een hoek van 50°. tan 50° ≈ 1,19. Dat betekent: ga je 1 vooruit, dan ga je 1,19 omhoog.',{n:1}],
    ['Aanliggend is 4. Je zet dus 4 van die stappen.',{n:4}],
    ['Overstaand is dan 4 keer 1,19. Dat is ongeveer 4,8. Daarom vermenigvuldig je.',{e:1}]],
  teken:s=>{const m=38,x=60,y=204,h=tan(50)*m;return V([[x,y],[x+4*m,y],[x+4*m,y-4*h]],{k:'licht',d:2,r:GRIJS})+punt(x,y,24,0,50,{k:2})+rij(4,i=>{const u=klem(s.n-i);return u<=0?'':L(x+i*m,y-i*h,x+(i+Math.min(1,u*2))*m,y-i*h,{k:VAK,d:4})+(u>.5?L(x+(i+1)*m,y-i*h,x+(i+1)*m,y-(i+(u-.5)*2)*h,{k:ROOD,d:4}):'');})
      +T(x+m/2,y+18,'1',{k:VAK})+(s.e>0?L(x+4*m+14,y,x+4*m+14,y-4*h,{k:ROOD,d:3,o:s.e})+T(x+4*m+24,y-2*h-4,'4 × 1,19',{k:ROOD,a:'start',o:s.e})+T(x+4*m+24,y-2*h+18,'≈ 4,8',{k:ROOD,a:'start',o:s.e}):T(x+m+8,y-h/2+5,'1,19',{k:ROOD,a:'start'}));}}));

  /* 2 = 6/3 wordt 3 = 6/2: de onbekende onder de streep wisselt met de uitkomst. */
  const RU=uit.ruil={o:8,hoek:50};RU.ac=RU.o/tan(RU.hoek);
  zet('go-ruil',maak({naam:'Bij 2 = 6 : 3 mogen 2 en 3 van plek wisselen; zo ook tan 50° en AC',hoog:210,scenes:[
    ['Begin met een som die je kent: 2 = 6 gedeeld door 3.',{a:0,z:0,b:0}],
    ['Wissel de 2 en de 3. Ook 3 = 6 gedeeld door 2 klopt.',{a:1}],
    ['Nu met een onbekende: tan 50° = 8 gedeeld door AC. AC staat onder de streep.',{z:1}],
    ['Wissel ook hier: AC = 8 gedeeld door tan 50° ≈ 6,7.',{b:1}]],
  teken:s=>{const som=(y,u,l,t,n,w,o)=>{const a=[70,y],b=[214,y+22],p=q=>{const z=tus(q?b:a,q?a:b,u),k=Math.sin(Math.PI*u)*(q?-22:22);return [z[0],z[1]+k];},kaart=(q,k,x)=>R(q[0]-w/2,q[1]-16,w,32,{k,o})+T(q[0],q[1]+6,x,{m:18,o});return T(142,y+6,'=',{m:22,o})+T(214,y-18,t,{m:20,o})+L(214-w/2-6,y-6,214+w/2+6,y-6,{d:3,o})+kaart(p(0),2,l)+kaart(p(1),1,n);};
      return som(48,s.a,'2','6','3',44,1)+(s.z>0?som(142,s.b,'tan 50°','8','AC',82,s.z)+(s.b>.9?T(268,148,'≈ 6,7',{m:18,k:ROOD,a:'start'}):''):'');}}));

  /* Een stok met lengte 1: de hoogte van de punt is de sinus, de schaduw op de grond is de cosinus. */
  uit.stok=[20,50,80].map(h=>[sin(h),cos(h)]);
  zet('go-stok',maak({naam:'Een stok met lengte 1 gaat omhoog; de hoogte is de sinus, de schaduw op de grond is de cosinus',hoog:222,scenes:[
    ['Een stok van lengte 1 staat 20° schuin. De zon staat er recht boven. De punt zit laag (0,34) en de schaduw is lang (0,94).',{h:20}],
    ['Zet hem op 50°. De hoogte groeit naar 0,77, de schaduw krimpt naar 0,64.',{h:50}],
    ['Bij 80° is de hoogte 0,98 en de schaduw 0,17. Groter dan 1 worden ze nooit, want de stok zelf is 1.',{h:80}]],
  teken:s=>{const O=[60,190],r=160,p=pk(...O,r,s.h);return boog(...O,r,0,90,{k:'#d5dbe5',s:1,d:2})+L(40,O[1],340,O[1],{d:2})+punt(...O,30,0,s.h,{k:2})+L(p[0],12,p[0],p[1],{k:GRIJS,s:1,d:1.5})+dik([p[0],O[1]],p,ROOD)+dik(O,[p[0],O[1]],VAK)+L(...O,...p,{d:6})+T(O[0]+(p[0]-O[0])/2-18*sin(s.h),O[1]-(O[1]-p[1])/2-14*cos(s.h),'1')
      +T(248,44,'hoogte',{m:14,a:'start',k:ROOD})+T(248,64,`sin ${nl(s.h,0)}° = ${nl(sin(s.h),2)}`,{m:15,a:'start',k:ROOD})+T(248,96,'schaduw',{m:14,a:'start',k:VAK})+T(248,116,`cos ${nl(s.h,0)}° = ${nl(cos(s.h),2)}`,{m:15,a:'start',k:VAK});}}));

  /* sin 30° = cos 60°: dezelfde zijde, gezien vanuit de andere hoek. */
  uit.co=[sin(30),cos(60)];
  const cA=[40,166],cC=[40+230*cos(30)*1,166],cB=[cC[0],166-230*sin(30)];
  zet('go-co',maak({naam:'Dezelfde zijde van 5 is overstaand vanuit 30° en aanliggend vanuit 60°',hoog:206,scenes:[
    ['Vanuit de hoek van 30° is de rode zijde overstaand. sin 30° = 5 : 10 = 0,5.',{p:0}],
    ['Loop naar de andere hoek. Die is 90 − 30 = 60°.',{p:1,n:0}],
    ['Vanuit 60° is dezelfde rode zijde aanliggend. cos 60° = 5 : 10 = 0,5. Dezelfde deling, dus dezelfde uitkomst.',{n:1}]],
  teken:s=>V([cA,cB,cC],{k:'licht',d:3})+haak(cA,cC,cB,13)+punt(...cA,46,0,30,{k:1})+punt(...cB,34,210,270,{k:3})+dik(cB,cC,ROOD)+T(cC[0]+14,(cB[1]+cC[1])/2+5,'5',{k:ROOD})+T((cA[0]+cB[0])/2-8,(cA[1]+cB[1])/2-12,'10')+T(...[cA[0]+64,cA[1]-8],'30°',{m:15})+T(cB[0]-22,cB[1]+54,'60°',{m:15})+kop(tus(cA,cB,s.p))
      +(s.p<.5?T(100,34,'sin 30° = 0,5',{m:18,k:ROOD}):(s.n>0?T(100,34,'cos 60° = 0,5',{m:18,k:ROOD,o:s.n}):''))}));

  /* De knop sin maakt van een hoek een getal, sin⁻¹ maakt van dat getal weer de hoek. */
  uit.machine=[sin(30),Math.asin(.5)/G];
  zet('go-machine',maak({naam:'Een machine maakt van 30° het getal 0,5 en achterstevoren van 0,5 weer 30°',hoog:176,scenes:[
    ['De knop sin is een machine. Stop er een hoek in, bijvoorbeeld 30°.',{x:0,r:0}],
    ['Eruit komt een getal: 0,5. Dat is overstaand gedeeld door schuin.',{x:1}],
    ['Weet je het getal en zoek je de hoek? Zet de machine in zijn achteruit. Die knop heet sin⁻¹.',{r:1}],
    ['Stop er 0,5 in en je krijgt de hoek terug: 30°.',{x:0}]],
  teken:s=>{const X=38+284*s.x,bal=C(X,92,24,{k:s.x>.5?2:3})+T(X,97,s.x>.5?'0,5':'30°',{m:15});return L(10,120,350,120,{d:4,k:GRIJS})+bal+R(110,46,140,82,{k:1,d:3})+T(180,96,s.r>.5?'sin⁻¹':'sin',{m:28})+pijl(s.r>.5?240:120,150,s.r>.5?120:240,150,{d:3})+T(38,30,'hoek',{m:15})+T(322,30,'getal',{m:15})}}));

  /* Ladder van 4 m, voet 1 m van de muur: van plaatje naar driehoek. */
  const LA=uit.ladder={l:4,v:1};LA.h=Math.sqrt(LA.l**2-LA.v**2);
  zet('go-ladder',maak({naam:'Een ladder tegen een muur verandert in een kale rechthoekige driehoek',hoog:222,scenes:[
    ['Een ladder van 4 m staat tegen een muur. De voet staat 1 m van de muur.',{e:0,t:0}],
    ['Laat alles weg wat je niet nodig hebt. Er blijven drie lijnen over: grond, muur en ladder.',{e:1}],
    ['Muur en grond staan loodrecht op elkaar. De ladder ligt tegenover die rechte hoek: dat is de schuine zijde.',{t:1}]],
  teken:s=>{const m=46,x=224,y=200,h=LA.h*m,V0=[x-m,y],To=[x,y-h],o=1-s.e,N=11;return (o>0?`<g opacity="${o.toFixed(2)}">`+R(x,8,40,192,{k:'#e9b9a4',d:1.5})+rij(8,i=>L(x,8+24*i,x+40,8+24*i,{d:1.2})+L(x+(i%2?14:28),8+24*i,x+(i%2?14:28),32+24*i,{d:1.2}))+rij(N,i=>{const p=tus(V0,To,(i+.6)/N);return L(p[0]-9,p[1]-2,p[0]+3,p[1]+1,{d:3,k:BRUIN});})+L(V0[0]-10,V0[1]-2,To[0]-10,To[1]-2,{d:4,k:BRUIN})+'</g>':'')
      +L(110,y,x+44,y,{d:3,k:s.e>.5?GRIJS:INKT})+(s.e>0?V([V0,To,[x,y]],{k:'licht',o:s.e,d:3}):'')+L(...V0,...To,{d:s.t>.5?7:4,k:s.t>.5?ROOD:BRUIN})+(s.t>0?haak(V0,[x,y],To,13,{o:s.t}):'')+T(x-m/2,y+19,'1 m',{k:VAK})+T(x-m/2-28,y-h/2,'4 m',{k:ROOD,a:'end'})+(s.t>0?T(100,34,'schuine zijde',{m:15,k:ROOD,o:s.t}):'');}}));

  /* Kijkhoek vanaf ooghoogte 1,6 m naar een boom van 12 m op 20 m afstand. */
  const OO=uit.oog={oog:1.6,boom:12,af:20};OO.dh=OO.boom-OO.oog;OO.hoek=boogtan(OO.dh/OO.af);
  zet('go-oog',maak({naam:'Iemand kijkt naar de top van een boom; de driehoek begint bij de ogen en niet bij de grond',hoog:212,scenes:[
    ['Je staat 20 m van een boom van 12 m. Je kijkt naar de top. Je ogen zitten op 1,6 m.',{l:0,d:0}],
    ['Trek vanaf je ogen een lijn recht naar voren. Daar begint de driehoek, niet bij de grond.',{l:1}],
    ['De top zit 12 − 1,6 = 10,4 m boven je ogen. tan α = 10,4 : 20, dus α ≈ 27,5°.',{d:1}]],
  teken:s=>{const m=13.4,x=40,y=184,X=x+20*m,oy=y-1.6*m,ty=y-12*m;return L(10,y,350,y,{d:3})+R(X-6,y-60,12,60,{k:'#c9a27a',d:2})+`<ellipse cx="${X}" cy="${(ty+58).toFixed(1)}" rx="34" ry="58" fill="#bcd9b0" stroke="${INKT}" stroke-width="2"/>`+L(x,oy+6,x,y-9,{d:4,k:VAK})+lijnpad([[x-6,y],[x,y-9],[x+6,y]],{d:3,k:VAK})+C(x,oy,6,{k:2})+L(x+4,oy,X,ty,{k:ROOD,d:2.5})
      +(s.l>0?L(x+4,oy,x+4+(X-x-4)*s.l,oy,{k:VAK,s:1,d:2.5})+T(150,oy-7,'20 m',{m:15,k:VAK,o:s.l}):'')+(s.d>0?L(X,oy,X,ty,{k:ROOD,d:6,o:s.d})+T(X-40,(oy+ty)/2+24,'10,4 m',{m:15,k:ROOD,a:'end',o:s.d})+punt(x+4,oy,46,0,OO.hoek,{k:2,o:s.d})+T(72,60,'α ≈ 27,5°',{m:18,k:BRUIN,o:s.d}):'');}}));

  /* Een gelijkbenige driehoek langs de hoogtelijn dubbelvouwen. */
  zet('go-vouw',maak({naam:'Een gelijkbenige driehoek wordt langs de hoogtelijn dubbelgevouwen; de helften passen precies',hoog:212,scenes:[
    ['Deze driehoek heeft twee gelijke zijden, maar geen rechte hoek. Sinus en cosinus werken hier dus nog niet.',{d:0,v:1}],
    ['Teken de hoogtelijn uit de top. Hij staat loodrecht op AB. Nu heb je twee rechthoekige driehoeken.',{d:1}],
    ['Vouw de linkerhelft naar rechts. Hij past precies. D ligt dus in het midden van AB.',{v:-1}]],
  teken:s=>{const x=180,a=[x-130*s.v,180],c=[x,42],d=[x,180],b=[310,180];return (s.v<.99?V([[50,180],c,d],{k:'none',s:1,r:GRIJS,d:2}):'')+V([d,b,c],{k:'licht',d:3})+(s.d>.02?V([a,c,d],{k:s.d>.5?2:'licht',d:3,o:s.v<.99?.75:1}):V([a,b,c],{k:'licht',d:3}))+(s.d>0?L(...c,x,42+138*s.d,{k:ROOD,d:5})+(s.d>.9?haak(b,d,c,13)+(s.v>.9?haak(a,d,c,13):''):''):'')+T(a[0]+(s.v<0?-4:-12),200,'A')+T(322,200,'B')+T(180,32,'C')+(s.d>.5?T(180,202,'D',{k:ROOD}):'');}}));

  /* Een stok schuin in een doos; het licht komt van boven, dus de schaduw ligt over de bodem. */
  const d0={A:[52,176],B:[216,176],C:[290,132],D:[126,132]},om=p=>[p[0],p[1]-92];
  zet('go-doos',maak({naam:'Een schuine stok in een doos, zijn schaduw op de bodem en de ribbe vormen een rechthoekige driehoek',hoog:206,scenes:[
    ['Een stok loopt schuin door een doos, van A onderin naar G bovenin. Welke hoek maakt hij met de bodem?',{l:0,d:0}],
    ['Schijn er recht van boven op. Op de bodem zie je de schaduw: de lijn AC.',{l:1}],
    ['Stok, schaduw en de ribbe CG vormen een driehoek. Bij C is hij recht, want de ribbe staat loodrecht op de bodem.',{d:1}]],
  teken:s=>{const {A,B,C:c,D}=d0,Gp=om(c),r=(p,q,o={})=>L(...p,...q,{d:2,k:GRIJS,...o});return V([A,B,c,D],{k:'licht',r:false})+(s.d>0?V([A,c,Gp],{k:2,o:s.d*.75}):'')+r(A,D,{s:1})+r(D,c,{s:1})+r(D,om(D),{s:1})+r(A,B)+r(B,c)+r(A,om(A))+r(B,om(B))+r(c,Gp)+r(om(A),om(B))+r(om(B),Gp)+r(Gp,om(D))+r(om(D),om(A))
      +(s.l>0?rij(4,i=>{const p=tus(A,Gp,.2+i*.2),q=tus(A,c,.2+i*.2);return pijl(p[0],16,p[0],16+(q[1]-20)*s.l,{k:BRUIN,d:1.6,s:1,o:(1-s.d*.8)*s.l});})+dik(A,c,VAK,s.l)+T(196,166,'schaduw',{m:14,k:VAK,o:s.l}):'')+(s.d>0?dik(c,Gp,ROOD,s.d)+haak(A,c,Gp,14,{o:s.d}):'')+L(...A,...Gp,{d:6})+T(40,188,'A')+T(304,142,'C')+T(304,42,'G');}}));

  /* Van bovenaf: 8 vooruit en 6 opzij, of schuin over de vloer 10. */
  uit.vloer={a:8,b:6,schuin:Math.hypot(8,6)};
  zet('go-vloer',maak({naam:'Van bovenaf: iemand loopt langs de rand van een vloer en daarna schuin eroverheen',hoog:212,scenes:[
    ['Kijk van bovenaf op de vloer: een rechthoek van 8 bij 6. De hoek bij B is recht.',{p:0,q:0}],
    ['Loop langs de rand van A naar C: eerst 8, dan 6.',{p:1}],
    ['Steek schuin over. Nu gebruik je Pythagoras: 8² + 6² = 100, dus AC = 10. Pas daarna reken je de hoek uit.',{q:1}]],
  teken:s=>{const m=24,x=80,y=176,a=[x,y],b=[x+8*m,y],c=[x+8*m,y-6*m],w=s.p*14,p=w<8?[x+w*m,y]:[x+8*m,y-(w-8)*m],nu=s.q>0?tus(a,c,s.q):p;return R(x,y-6*m,8*m,6*m,{k:'licht',d:3})+haak(a,b,c,13)+(s.p>0?lijnpad(w<8?[a,p]:[a,b,p],{k:VAK,d:6}):'')+(s.q>0?L(...a,...nu,{k:ROOD,d:6})+T(x+4*m-12,y-3*m-14,'10',{k:ROOD,m:18,o:s.q}):'')+C(...nu,9,{k:2})+T(x+4*m,y+22,'8',{k:VAK})+T(x+8*m+16,y-3*m+5,'6',{k:VAK})+T(x-16,y+8,'A')+T(x+8*m+16,y+14,'B')+T(x+8*m+16,y-6*m,'C');}}));

  /* Welke verhouding? Streep de zijde weg die niet meedoet. */
  zet('go-kies',maak({naam:'Bij een hoek worden de drie zijden benoemd; de zijde die niet meedoet valt weg en de cosinus blijft over',hoog:212,scenes:[
    ['Je zoekt de hoek. Je weet twee zijden: 5 en 8. Zet eerst een teken in de hoek.',{n:0,w:0,k:0}],
    ['Geef elke zijde een letter, gezien vanuit die hoek: o, a en s.',{n:1}],
    ['Streep weg wat je niet weet en niet zoekt. De o doet niet mee.',{w:1}],
    ['Over zijn a en s. In SOS CAS TOA zit die combinatie in CAS. Dus: cosinus.',{k:1}]],
  teken:s=>{const a=[50,150],c=[190,150],b=[190,44],g=1-s.w*.8,l=(x,y,t,k,o=1)=>C(x,y,13,{k,o:s.n*o})+T(x,y+6,t,{m:17,o:s.n*o});return V([a,b,c],{k:0,d:3})+L(...b,...c,{d:3,k:s.w>.5?'#d5dbe5':INKT})+haak(a,c,b,13)+punt(...a,34,0,37,{k:2})+T(120,172,'5')+T(104,84,'8')+l(150,166,'a',1)+l(134,64,'s',2)+l(212,98,'o',3,g)
      +['SOS','CAS','TOA'].map((t,i)=>R(262,30+i*46,74,36,{k:i===1&&s.k>.5?2:0,o:i===1?1:1-s.k*.7})+T(299,55+i*46,t,{m:20,o:i===1?1:1-s.k*.7})).join('')+(s.k>0?T(180,204,'cos = a : s = 5 : 8',{m:18,k:ROOD,o:s.k}):'');}}));

  /* 30° of 30 radialen: bij 30 rad draait de wijzer 4,77 keer rond. */
  uit.rad={graden:30/G,rondes:30/(2*Math.PI),tan:Math.tan(30)};
  zet('go-rad',maak({naam:'Een wijzer draait 30 graden, of 30 radialen: bijna vijf hele rondes',hoog:216,scenes:[
    ['Je bedoelt een hoek van 30°. Dat is een klein stukje draaien. tan 30° ≈ 0,577.',{h:30}],
    ['Staat de rekenmachine op RAD, dan leest hij 30 radialen. Eén radiaal is ongeveer 57°. De wijzer draait bijna 5 rondes!',{h:30/G}],
    ['Hij stopt op een heel andere plek. Daarom krijg je onzin: −6,41. Zet hem dus op DEG.',{e:1}]],
  teken:s=>{const O=[110,108],n=Math.min(200,Math.ceil(s.h/9)+1),p=Array.from({length:n+1},(_,i)=>{const h=s.h*i/n;return pk(...O,26+h/36,h);});return C(...O,88,{k:'licht',d:2.5})+L(O[0]-96,O[1],O[0]+96,O[1],{k:GRIJS,d:1.5})+L(O[0],14,O[0],202,{k:GRIJS,d:1.5})+lijnpad(p,{k:ROOD,d:3})+L(...O,...pk(...O,84,s.h),{k:VAK,d:6})+C(...O,6,{k:0})
      +R(214,40,132,60,{k:0,d:3})+T(280,62,s.h>31?'RAD':'DEG',{m:16,k:s.h>31?ROOD:VAK})+T(280,88,s.h>31?(s.e>.5?'tan 30 = −6,41':'tan 30 = …'):'tan 30 = 0,577',{m:14})+T(280,134,nl(s.h/360,1)+' ronde'+(s.h>400?'s':''),{m:16,k:ROOD});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'vanuit-hoek':{
    snap:`<p>Overstaand betekent: aan de <b>overkant</b>. Zie jezelf in de hoek staan, met een lamp in je hand.</p><div data-uh-anim="go-lamp"></div><p>Zet in een opgave dus altijd eerst een teken in de hoek waar je staat. Pas daarna geef je de zijden een naam.</p>`},
  'aanliggend':{geen:'benoemt de andere twee zijden; de animatie bij Kijk vanuit een hoek laat ze alle drie zien'},
  'vanuit-b':{
    snap:`<p>Een zijde <b>is</b> niet overstaand of aanliggend. Dat hangt af van de hoek waar je staat. Loop je naar een andere hoek, dan wisselen de namen.</p><div data-uh-anim="go-wissel"></div><p>De schuine zijde wisselt nooit: die ligt altijd tegenover de rechte hoek.</p>`},
  'hellingsgetal':{
    snap:`<p>Het hellingsgetal vertelt hoeveel je stijgt <b>per meter vooruit</b>. Daarom deel je de hoogte door de horizontale afstand.</p><div data-uh-anim="go-fiets"></div><p>Let op: horizontaal is de afstand op de kaart, niet de lengte van de weg zelf.</p>`},
  'hellingspercentage':{geen:'één regel: het hellingsgetal keer 100'},
  'hellingshoek':{
    snap:`<p>Procenten en graden zijn <b>twee verschillende maten</b>. Ze lopen ook niet gelijk op. Dat zie je goed bij een steile helling.</p><div data-uh-anim="go-procent"></div><p>De knop tan⁻¹ rekent van hellingsgetal naar hoek. Zelf schatten gaat bijna altijd mis.</p>`},
  'tangens':{
    snap:`<p>Waarom is die deling altijd hetzelfde? Omdat alle rechthoekige driehoeken met dezelfde hoek <b>dezelfde vorm</b> hebben. Ze verschillen alleen in grootte.</p><div data-uh-anim="go-groei"></div><p>De rekenmachine kent dat getal voor elke hoek. Je haalt het op met de knop tan.</p>`,
    voorkennis:[{naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar zie je waarom de verhouding gelijk blijft als een figuur groter wordt.'}]},
  'boven-streep':{
    snap:`<p>Lees de tangens als een <b>trede van een trap</b>: hoeveel ga je omhoog als je 1 vooruit gaat? Dan zie je waarom je moet vermenigvuldigen.</p><div data-uh-anim="go-trap"></div><p>Je vermenigvuldigt dus het aantal stappen met de hoogte van één trede.</p>`},
  'onder-streep':{
    snap:`<p>Staat de onbekende <b>onder</b> de streep? Denk dan aan een makkelijke som met dezelfde vorm en kijk wat er mag wisselen.</p><div data-uh-anim="go-ruil"></div><p>Weet je het tijdens een toets niet meer, schrijf dan 2 = 6 : 3 ernaast.</p>`},
  'sin-cos':{
    snap:`<p>Zie de schuine zijde als een <b>stok</b> met lengte 1. De sinus vertelt hoe hoog de punt zit. De cosinus vertelt hoe lang de schaduw op de grond is.</p><div data-uh-anim="go-stok"></div><p>Is de stok 9 lang, dan worden hoogte en schaduw ook 9 keer zo lang.</p>`,
    meer:`<p>Waar komt de naam <b>co</b>sinus vandaan? Hij hoort bij de sinus van de <b>andere</b> scherpe hoek. Die twee hoeken zijn samen 90°.</p><div data-uh-anim="go-co"></div><p>Zo geldt altijd: cos A = sin(90° − A). Je zou dus met alleen de sinus kunnen rekenen. Twee knoppen is wel handiger.</p>`},
  'sin-voorbeeld':{geen:'een uitgewerkt voorbeeld; de stok in de vorige stap laat zien waarom je keer de schuine zijde doet'},
  'verhouding-uitrekenen':{geen:'gewoon delen; welke verhouding je kiest, staat bij Zo kies je'},
  'inverse':{
    snap:`<p>De knop sin gaat van hoek naar getal. Jij hebt het getal al en zoekt de hoek. Dan moet je dus <b>terug</b>.</p><div data-uh-anim="go-machine"></div><p>De −1 is hier geen macht. sin⁻¹ betekent "terug van sinus" en niet 1 gedeeld door de sinus.</p>`},
  'ladder':{
    snap:`<p>In een verhaaltje zie je geen driehoek, maar een ladder en een muur. Maak er eerst een <b>kale tekening</b> van.</p><div data-uh-anim="go-ladder"></div><p>Zet daarna de maten erbij en een teken in de hoek die je zoekt.</p>`},
  'kies-verhouding':{geen:'hoe je tussen sinus, cosinus en tangens kiest, staat met een animatie bij Zo kies je'},
  'kijkhoek':{
    snap:`<p>Je kijkt niet met je voeten. De hoek begint bij je <b>ogen</b>. Daarom moet je de ooghoogte van de hoogte aftrekken.</p><div data-uh-anim="go-oog"></div><p>Wordt juist de hoogte van de boom gevraagd, dan tel je de ooghoogte er aan het eind weer bij op.</p>`},
  'geen-rechte-hoek':{geen:'zegt wanneer je een hulplijn nodig hebt; wat die lijn doet, zie je in de animatie bij de volgende stap'},
  'hoogtelijn':{
    snap:`<p>Een gelijkbenige driehoek is <b>symmetrisch</b>. De hoogtelijn uit de top is de vouwlijn. Daardoor krijg je twee gelijke, rechthoekige driehoeken.</p><div data-uh-anim="go-vouw"></div><p>Zijn de twee zijden niet gelijk, dan ligt D niet in het midden. De hoogtelijn helpt dan nog wel.</p>`},
  'in-stappen':{geen:'eerst de helft uitrekenen en dan verdubbelen; dat D het midden is, laat de vorige stap zien'},
  'ruimte-driehoek':{
    snap:`<p>Zoek je de hoek tussen een schuine lijn en de bodem? Bedenk dan waar zijn <b>schaduw</b> valt als het licht recht van boven komt.</p><div data-uh-anim="go-doos"></div><p>Teken die driehoek daarna plat op papier, met de rechte hoek bij C.</p>`},
  'grondvlak':{
    snap:`<p>AC ligt op de bodem en loopt <b>schuin</b> van hoek naar hoek. Je kunt hem niet gewoon aflezen. Kijk daarom van bovenaf.</p><div data-uh-anim="go-vloer"></div><p>Je gebruikt dus twee driehoeken na elkaar: eerst een op de bodem, dan een rechtop.</p>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar oefen je het berekenen van de schuine zijde.'}]},
  'ruimte-hoek':{geen:'gewoon de tangens toepassen in de driehoek uit de vorige stappen'},
  'sos-cas-toa':{geen:'een ezelsbruggetje om te onthouden; hoe je het gebruikt, staat bij de volgende stap'},
  'zo-kies-je':{
    snap:`<p>Kiezen is vooral <b>wegstrepen</b>. Er doen altijd maar twee zijden mee: die je weet en die je zoekt, of twee die je weet.</p><div data-uh-anim="go-kies"></div><p>Weet je twee zijden en zoek je de derde, dan heb je geen hoek nodig. Gebruik dan Pythagoras.</p>`},
  'fout-graden':{
    snap:`<p>Een hoek kun je in <b>twee maten</b> meten: in graden en in radialen. Het is als kilometers en mijlen. Het getal 30 betekent dan iets heel anders.</p><div data-uh-anim="go-rad"></div><p>Controleer het aan het begin van elke toets met tan 45. Er moet 1 uitkomen.</p>`},
  'fout-verhouding':{geen:'fout en goed staan naast elkaar; het kiezen staat bij Zo kies je'},
  'fout-inverse':{geen:'fout en goed staan naast elkaar; de knop voor de weg terug staat bij Inverse'},
  vervolg: [
    { naar: '../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar gebruik je driehoeken om krachten te ontbinden.' },
    { naar: 'sinusregel-cosinusregel.html', tekst: 'Sinusregel en cosinusregel', waarom: 'Voor havo en vwo: daar reken je ook in driehoeken zonder rechte hoek.' },
    { naar: 'goniometrische-functies.html', tekst: 'Goniometrische functies', waarom: 'Voor havo en vwo: daar maak je van de sinus een grafiek.' }
  ]
};
