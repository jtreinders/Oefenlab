/* Goniometrische functies — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). */
const GONIOANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,punt,haak,pijl,mens,pk,nl,BRUIN,VAK,INKT}=globalThis.WisBeeld;
  const G=Math.PI/180,SIN='#b45309',AS='#8a94a6',sin=h=>Math.sin(h*G),cos=h=>Math.cos(h*G);
  /* Een golf van x = 0 tot h graden; X en Y rekenen om naar het beeld. */
  const golf=(f,h,X,Y,o,van=0)=>{const p=[];for(let x=van;x<h;x+=4)p.push([X(x),Y(f(x))]);p.push([X(Math.max(h,van)),Y(f(Math.max(h,van)))]);return lijnpad(p,o);};
  const assen=(X,Y,tot,hoog=1.2)=>L(X(0)-6,Y(0),X(tot)+8,Y(0),{k:AS,d:1.6})+L(X(0),Y(-hoog),X(0),Y(hoog),{k:AS,d:1.6});

  /* Een touwtje zo lang als de straal leg je langs de rand. b = hoeveel touwtjes er liggen. */
  zet('gf-touw',maak({naam:'Een touwtje zo lang als de straal wordt steeds opnieuw langs de rand van een cirkel gelegd',hoog:226,scenes:[
    ['Knip een touwtje af. Het is precies zo lang als de straal.',{b:0,l:1}],
    ['Leg het langs de rand van de cirkel. De hoek die erbij hoort, is 1 radiaal.',{b:1,l:0}],
    ['Leg er nog twee achter. Je bent bijna een halve cirkel rond.',{b:3}],
    ['Er blijft een klein stukje over: 0,14. Een halve cirkel is 3,14 touwtjes. Dat is π.',{b:Math.PI}]],
  teken:(s,i)=>{const X=180,Y=140,r=100,g=s.b/G,kl=['#f4b03c','#7795e8','#e39bc4',INKT];let o=boog(X,Y,r,0,180,{k:AS,d:2})+L(X-r,Y,X+r,Y,{k:AS,d:2});
    for(let k=0;k<4;k++)if(s.b>k)o+=boog(X,Y,r,k/G,Math.min(s.b,k+1)/G,{k:kl[k],d:8});
    if(s.l>.02)o+=L(X,Y,X+r,Y,{k:kl[0],d:8,o:s.l});
    if(s.b>.02)o+=L(X,Y,...pk(X,Y,r,g),{d:2.5});
    return o+C(X,Y,4,{k:INKT})+(i===0?T(X+50,Y+26,'straal'):i===1?T(X+66,Y-22,'1 rad'):i===2?T(X,Y+30,'3 touwtjes'):T(X,Y+30,'3,14… = π'));}}));

  /* Een halve pizza is 180°. Verdeel in 6 stukken. */
  zet('gf-pizza',maak({naam:'Een halve pizza wordt in zes gelijke punten verdeeld; elke punt is 30 graden of π gedeeld door 6',hoog:212,scenes:[
    ['Een halve pizza. De hoek is 180°. In radialen heet dat π.',{n:0,q:0}],
    ['Snijd hem in 6 gelijke punten. Elke punt is 180° : 6 = 30°. In radialen: π : 6.',{n:1}],
    ['Pak 5 punten. Dat is 5 × 30° = 150°. In radialen: 5 × π/6 = 5π/6.',{q:5}]],
  teken:(s,i)=>{const X=180,Y=160,r=116;let o=punt(X,Y,r,0,180,{k:'#f7dfa0'});if(s.q>.02)o+=punt(X,Y,r,0,30*s.q,{k:2});
    if(s.n>.02)for(let k=1;k<6;k++)o+=L(X,Y,...pk(X,Y,r,30*k),{d:2,o:s.n});
    return o+(i===0?T(X,Y-50,'180° = π',{m:20}):i===1?T(...pk(X,Y,150,12).map((v,k)=>k?v:v-4),'30° = π/6',{m:15}):T(X,Y+32,'150° = 5π/6',{m:20}));}}));

  /* De wijzer met een lamp: de schaduw op de muur is de sinus. */
  zet('gf-schaduw',maak({naam:'Een stok van 1 meter draait; de schaduw op de muur is de hoogte, de sinus',hoog:226,scenes:[
    ['Een stok van 1 meter ligt plat. Links schijnt een lamp. Op de muur is geen hoogte te zien.',{h:0}],
    ['Draai de stok omhoog. De schaduw op de muur wordt langer. Die hoogte is de sinus.',{h:40}],
    ['Staat de stok rechtop, dan is de schaduw 1 meter: sin 90° = 1.',{h:90}],
    ['Draai door. De stok wijst nu naar achteren, maar de schaduw is er nog. Ook 140° heeft dus een sinus.',{h:140}]],
  teken:s=>{const X=140,Y=170,r=112,[x,y]=pk(X,Y,r,s.h);return boog(X,Y,r,0,180,{k:'#d5dbe5',d:1.6})+L(16,Y,330,Y,{k:AS,d:2})+R(306,40,14,130,{k:'grijs',r:false})+L(x,y,306,y,{k:'#e0b13a',d:1.8,s:1})
    +L(306,Y,306,y,{k:SIN,d:8})+L(X,Y,x,y,{k:INKT,d:6})+C(x,y,6,{k:2})+boog(X,Y,26,0,s.h,{d:2})+T(X,Y+30,Math.round(s.h)+'°',{m:18})+T(300,Y+30,'sin = '+nl(sin(s.h),2),{m:17,k:SIN});}}));

  /* Halve gelijkzijdige driehoek: waarom sin 30° = ½. */
  zet('gf-driehoek',maak({naam:'Twee driehoeken van 30 graden vormen samen een gelijkzijdige driehoek met zijden 1',hoog:226,scenes:[
    ['Dit is het driehoekje bij 30°. De schuine zijde is de straal: 1.',{o:0}],
    ['Klap een kopie naar beneden. Je krijgt een driehoek met drie hoeken van 60°.',{o:1}],
    ['Dan zijn alle zijden even lang: ook de rechterkant is 1.',{o:1}],
    ['De hoogte van het bovenste stuk is daar de helft van. Dus sin 30° = ½.',{o:1}]],
  teken:(s,i)=>{const X=80,Y=112,r=170,[x,y]=pk(X,Y,r,30),h=Y-y;return V([[X,Y],[x,Y],[x,Y+h]],{k:'licht',o:s.o})+V([[X,Y],[x,Y],[x,y]],{k:1,o:.75})+haak([X,Y],[x,Y],[x,y])+T(X+56,Y-9,'30°',{m:15})+(s.o>.9?T(X+56,Y+20,'30°',{m:15}):'')+T((X+x)/2-10,(Y+y)/2-12,'1',{m:20})+(i===2?L(x,y,x,Y+h,{k:SIN,d:5})+T(x+16,Y+6,'1',{m:20,k:SIN}):'')+(i===3?L(x,y,x,Y,{k:SIN,d:6})+T(x+18,(Y+y)/2+6,'½',{m:22,k:SIN}):'');}}));

  /* Spiegelen in de y-as: even hoog. */
  zet('gf-spiegel',maak({naam:'Het punt bij 30 graden wordt gespiegeld naar 150 graden en blijft even hoog',hoog:216,scenes:[
    ['Het punt bij π/6 (30°) ligt op hoogte ½.',{q:0}],
    ['Zet een spiegel op de y-as. Het spiegelpunt ligt links, precies even hoog.',{q:1}],
    ['Vanaf links is het ook 30°. Vanaf rechts is dat 180° − 30° = 150°, dus π − π/6 = 5π/6.',{q:1}]],
  teken:(s,i)=>{const X=180,Y=176,r=128,[x,y]=pk(X,Y,r,30),xs=x-2*(x-X)*s.q;return boog(X,Y,r,0,180,{k:AS,d:2})+L(24,Y,336,Y,{k:AS,d:2})+L(X,Y,X,34,{k:VAK,d:s.q>0?4:1.6})+L(x,y,xs,y,{k:SIN,d:2,s:1})+L(X,Y,x,y,{d:3})+L(X,Y,xs,y,{d:3,o:s.q})+C(x,y,7,{k:2})+C(xs,y,7,{k:2,o:s.q})+T(x+8,y-14,'30°')+(i===2?T(X-(x-X)-8,y-14,'150°')+boog(X,Y,34,0,150,{d:2.5,k:VAK})+T(X,Y+26,'180° − 30° = 150°'):'')+(i<2?T(X+(i?0:60),y-10,i?'even hoog':'½',{k:SIN,m:15}):'');}}));

  /* Boven of onder water, links of rechts van de paal. */
  zet('gf-wad',maak({naam:'Een draaiend rad staat half onder water; onder water is de sinus negatief',hoog:226,scenes:[
    ['Een rad staat half in het water. De waterlijn is de x-as. Dit bakje is boven water: de sinus is positief.',{h:50}],
    ['Nu is het bakje links van de paal. De cosinus is negatief. Het is nog boven water, dus de sinus is positief.',{h:140}],
    ['Het bakje gaat onder water. Nu is ook de sinus negatief.',{h:220}],
    ['Weer rechts van de paal, maar onder water: cosinus positief, sinus negatief.',{h:310}]],
  teken:s=>{const X=150,Y=112,r=84,[x,y]=pk(X,Y,r,s.h),p=v=>v>0?'+':'−';return R(0,Y,360,114,{k:'#cfe0f7',r:false})+L(0,Y,360,Y,{k:VAK,d:2.5})+L(X,16,X,214,{k:'#8a6a4a',d:4})+boog(X,Y,r,0,360,{d:2})+L(X,Y,x,y,{d:3})+C(x,y,11,{k:2})+T(296,48,'cos '+p(cos(s.h)),{m:20,k:VAK})+T(296,84,'sin '+p(sin(s.h)),{m:20,k:SIN});}}));

  /* De golf uitrollen: papier trekt onder een draaiende stift door. */
  zet('gf-papier',maak({naam:'Een draaiend punt tekent zijn hoogte op een strook papier; zo ontstaat een golf',hoog:206,scenes:[
    ['Links draait een punt rond. Rechts staat papier. De stift tekent steeds de hoogte van het punt.',{h:0}],
    ['Na een kwart ronde staat het punt bovenaan. De lijn is op haar hoogst.',{h:90}],
    ['Na een halve ronde is de hoogte weer 0. Daarna komt het punt onder de as.',{h:180}],
    ['Na een hele ronde is er één golf klaar. Draait het punt door, dan komt dezelfde golf nog een keer.',{h:360}]],
  teken:s=>{const X=h=>140+h*.56,Y=y=>100-68*y,[x,y]=pk(66,100,68,s.h);return R(132,22,220,156,{k:'#fbfaf3',r:'#d5dbe5',d:1.5})+assen(X,Y,360,1.05)+boog(66,100,68,0,360,{k:AS,d:2})+golf(sin,s.h,X,Y,{k:SIN,d:4})+L(66,100,x,y,{d:3})+L(x,y,X(s.h),Y(sin(s.h)),{k:SIN,d:1.6,s:1})+C(x,y,7,{k:2})+C(X(s.h),Y(sin(s.h)),6,{k:2})+(s.h>350?T(X(360)-8,Y(0)+22,'2π'):'')+(s.h>179?T(X(180),Y(0)+22,'π'):'');}}));

  /* Golven bij een kade: zeespiegel omhoog, golven hoger. */
  zet('gf-zee',maak({naam:'Het water stijgt 1 meter en daarna worden de golven drie keer zo hoog',hoog:220,scenes:[
    ['Kleine golven. Het water gaat 1 meter op en 1 meter neer.',{a:0,b:1}],
    ['Het wordt vloed: het hele water stijgt 1 meter. De golven blijven even hoog. Dat doet de a.',{a:1}],
    ['Nu komt er wind. De golven worden 3 meter hoog, gemeten vanaf het midden. Dat doet de b.',{b:3}]],
  teken:s=>{const X=x=>56+x*.4,Y=y=>126-24*y,p=[];for(let x=0;x<=720;x+=6)p.push([X(x),Y(s.a+s.b*sin(x))]);return V([...p,[X(720),214],[X(0),214]],{k:'#cfe0f7',r:false})+lijnpad(p,{k:VAK,d:3.5})+L(X(0),18,X(0),214,{d:5,k:'#8a6a4a'})+[-3,-2,-1,0,1,2,3,4].map(m=>L(X(0)-6,Y(m),X(0)+6,Y(m),{d:2})+T(X(0)-12,Y(m)+5,m<0?'−'+-m:m,{m:14,a:'end'})).join('')+L(X(0),Y(s.a),X(720),Y(s.a),{k:BRUIN,d:2,s:1})+pijl(X(90),Y(s.a),X(90),Y(s.a+s.b),{d:3});}}));

  /* Twee hardlopers op een ronde baan. */
  zet('gf-lopers',maak({naam:'Twee lopers op een ronde baan; de tweede loopt twee keer zo snel en doet een ronde in de helft van de tijd',hoog:226,scenes:[
    ['Twee lopers starten samen. Blauw loopt gewoon. Oranje loopt twee keer zo snel.',{t:0}],
    ['Blauw is halverwege. Oranje heeft al een hele ronde gelopen.',{t:180}],
    ['Blauw is nu ook rond. Oranje heeft 2 rondes. Oranje doet dus een ronde in 2π : 2 = π.',{t:360}]],
  teken:s=>{const X=88,Y=112,b=pk(X,Y,74,s.t),o=pk(X,Y,54,2*s.t),gx=h=>190+h*.42,Y1=y=>66-34*y,Y2=y=>162-34*y;return C(X,Y,84,{k:'#eef2fb',r:AS})+C(X,Y,44,{k:'#fff',r:AS})+L(X+44,Y,X+84,Y,{k:INKT,d:2})+C(...b,9,{k:1})+C(...o,9,{k:2})+L(gx(0),Y1(0),gx(360)+6,Y1(0),{k:AS,d:1.5})+L(gx(0),Y2(0),gx(360)+6,Y2(0),{k:AS,d:1.5})+golf(sin,s.t,gx,Y1,{k:VAK,d:3.5})+golf(h=>sin(2*h),s.t,gx,Y2,{k:SIN,d:3.5})+T(270,22,'sin x',{k:VAK,m:15})+T(270,216,'sin(2x)',{k:SIN,m:15});}}));

  /* Later vertrekken. */
  zet('gf-later',maak({naam:'Een tweede golf vertrekt later en ligt daardoor naar rechts',hoog:196,scenes:[
    ['Deze golf begint bij x = 0. Daar is sin x gelijk aan 0.',{h:0,d:0}],
    ['De tweede golf moet eerst wachten tot x = 60° (π/3). Pas dan is x − π/3 gelijk aan 0.',{h:60,d:1}],
    ['Daarna doet hij precies hetzelfde. Alles komt later, dus alles ligt verder naar rechts.',{h:400}]],
  teken:s=>{const X=h=>30+h*.76,Y=y=>98-58*y;return assen(X,Y,420,1.2)+golf(sin,400,X,Y,{k:AS,d:2.5,s:1})+(s.d>.02?L(X(60),30,X(60),170,{k:SIN,d:1.6,s:1,o:s.d})+T(X(60)+4,188,'π/3',{k:SIN}):'')+(s.h>61?golf(h=>sin(h-60),s.h,X,Y,{k:SIN,d:4},60):'')+C(X(Math.max(s.d>.5?60:0,s.h)),Y(s.d>.5?sin(Math.max(0,s.h-60)):0),8,{k:2});}}));

  /* De plank over de cirkel: horizontaal of verticaal. */
  zet('gf-plank',maak({naam:'Een horizontale lijn raakt de cirkel in twee punten, een verticale lijn ook',hoog:226,scenes:[
    ['Sinus is hoogte. Leg een lat plat op hoogte ½. Hij kruist de cirkel links en rechts.',{q:0}],
    ['Cosinus is de plek op de x-as. Zet de lat rechtop.',{q:1}],
    ['Hij kruist de cirkel nu boven en onder: hoek 60° en hoek −60°. Dat laatste is ook 300°.',{q:1}]],
  teken:(s,i)=>{const X=180,Y=114,r=88,h=90*s.q,dx=Math.cos(h*G),dy=Math.sin(h*G),c=[X+r*.5*Math.sin(h*G),Y-r*.5*Math.cos(h*G)],p=[-1,1].map(k=>[c[0]+k*r*.866*dx,c[1]+k*r*.866*dy]);return L(60,Y,300,Y,{k:AS,d:2})+L(X,12,X,216,{k:AS,d:2})+boog(X,Y,r,0,360,{d:2})+L(c[0]-118*dx,c[1]-118*dy,c[0]+118*dx,c[1]+118*dy,{k:s.q>.5?VAK:SIN,d:5})+p.map(q=>L(X,Y,...q,{d:2,s:1})+C(...q,8,{k:2})).join('')+(i===0?T(p[1][0]+24,p[1][1]-10,'30°')+T(p[0][0]-24,p[0][1]-10,'150°'):i===2?T(p[0][0]+30,p[0][1]-4,'60°')+T(p[1][0]+34,p[1][1]+12,'300°'):'');}}));

  /* Elke ronde langs hetzelfde punt. */
  zet('gf-rondes',maak({naam:'Een loper komt elke ronde langs dezelfde vlag; elke ronde telt er 2π bij op',hoog:216,scenes:[
    ['Een loper passeert de vlag bij π/6. Dat is de eerste keer: k = 0.',{h:30}],
    ['Hij loopt een hele ronde. Weer bij de vlag. De hoek is nu π/6 + 2π: k = 1.',{h:390}],
    ['Nog een ronde: π/6 + 2 · 2π. Zo kun je doorgaan. Met + k · 2π schrijf je ze allemaal in één keer op.',{h:750}]],
  teken:(s,i)=>{const X=112,Y=108,r=80,[x,y]=pk(X,Y,r,s.h),[vx,vy]=pk(X,Y,r+4,30);return C(X,Y,r,{k:'#eef2fb',r:AS})+L(X,Y,X+r,Y,{k:AS,d:1.6})+L(vx,vy,vx,vy-34,{d:3})+V([[vx,vy-34],[vx+24,vy-26],[vx,vy-18]],{k:2})+L(X,Y,x,y,{d:2.5})+C(x,y,9,{k:1})+T(274,92,['π/6','π/6 + 2π','π/6 + 2 · 2π'][i],{m:21})+T(274,122,'k = '+i,{m:18,k:BRUIN});}}));

  /* Twee ladders: de hoogte telt niet gewoon op. */
  zet('gf-ladder',maak({naam:'Een ladder van 1 meter onder 30 graden komt een halve meter hoog, onder 60 graden geen hele meter',hoog:226,scenes:[
    ['Een ladder van 1 meter staat onder 30°. De top is ½ meter hoog.',{h:30}],
    ['Verdubbel de hoek tot 60°. Komt de top dan 2 × ½ = 1 meter hoog?',{h:60}],
    ['Nee: hij komt maar tot 0,87 meter. Een dubbele hoek geeft geen dubbele hoogte. sin 2a is dus niet 2 sin a.',{h:60}]],
  teken:(s,i)=>{const X=70,Y=196,r=150,[x,y]=pk(X,Y,r,s.h);let o=L(20,Y,340,Y,{k:AS,d:3})+L(250,Y,250,30,{k:AS,d:2});[[.5,'½'],[1,'1']].forEach(([h,t])=>o+=L(X,Y-r*h,250,Y-r*h,{k:'#d5dbe5',d:1.6,s:1})+T(266,Y-r*h+6,t));for(let k=1;k<8;k++){const [a,b]=pk(X,Y,r*k/8,s.h),n=[6*Math.sin(s.h*G),6*Math.cos(s.h*G)];o+=L(a-n[0],b-n[1],a+n[0],b+n[1],{k:'#8a6a4a',d:2.5});}
    const n=[6*Math.sin(s.h*G),6*Math.cos(s.h*G)];[-1,1].forEach(k=>o+=L(X+k*n[0],Y+k*n[1],x+k*n[0],y+k*n[1],{k:'#8a6a4a',d:4}));return o+L(x,y,250,y,{k:SIN,d:2,s:1})+boog(X,Y,34,0,s.h,{d:2})+T(X+68,Y-10,Math.round(s.h)+'°',{m:15})+(i===2?T(300,y+6,'0,87',{k:SIN,m:20}):'');}}));

  /* Oppervlakte: ½ sin 2a = sin a cos a. */
  zet('gf-tent',maak({naam:'Een tentdoek met twee schuine zijden van 1 wordt op twee manieren gemeten; zo volgt sin 2a = 2 sin a cos a',hoog:236,scenes:[
    ['Een driehoek als een tent. De twee schuine zijden zijn 1. De tophoek is 2a: twee keer a.',{q:0}],
    ['Knip hem door het midden. Elke helft is cos a hoog en sin a breed.',{q:1}],
    ['Klap één helft ondersteboven en schuif hem ernaast. Je krijgt een rechthoek. De oppervlakte is sin a · cos a.',{q:2}],
    ['Leg de driehoek op zijn zijde van 1. De hoogte is dan sin 2a. De oppervlakte is ½ · 1 · sin 2a. Dus sin 2a = 2 sin a cos a.',{q:3}]],
  teken:(s,i)=>{const r=150,a=35,h=r*cos(a),b=r*sin(a),X=180,Y=200,u=Math.max(0,Math.min(1,s.q-1));
    if(i===3){const P=[110,200],Q=[260,200],[x,y]=pk(110,200,r,2*a);return V([P,Q,[x,y]],{k:1,o:.8})+L(x,y,x,200,{k:SIN,d:4})+T(x+36,140,'sin 2a',{k:SIN})+T(185,226,'1')+T(x-34,130,'1')+T(143,190,'2a',{m:15});}
    /* rechterhelft; de linkerhelft klapt ondersteboven en schuift ernaast */
    const m=[X-b/2,Y-h/2],lk=[[X,Y-h],[X,Y],[X-b,Y]],rd=lk.map(([x,y])=>[x+b*u,m[1]+(y-m[1])*(1-2*u)]);
    return V([[X,Y-h],[X,Y],[X+b,Y]],{k:1,o:.85})+V(rd,{k:i===0?1:2,o:.85})+(i===0?T(X,Y-h+52,'2a')+T(X-b/2-20,Y-h/2,'1')+T(X+b/2+20,Y-h/2,'1'):T(X-(i===2?42:26),Y-h/2,'cos a',{k:VAK,a:'middle'})+T(X+b/2,Y+24,'sin a',{k:SIN}));}}));

  /* Rechthoek in een halve kwartcirkel is te technisch; de somformule als een route van twee stukken. */
  zet('gf-trap',maak({naam:'De hoogte bij twee hoeken achter elkaar bestaat uit twee stukken',hoog:236,scenes:[
    ['Je wilt de hoogte weten bij hoek a + b. De schuine lijn is 1.',{q:0}],
    ['Loop een andere route. Eerst over hoek a, een stuk van cos b. Daarmee stijg je sin a · cos b.',{q:1}],
    ['Sla dan haaks af, een stuk van sin b. Daarmee stijg je nog cos a · sin b.',{q:2}],
    ['Samen ben je op dezelfde hoogte. Dus sin(a + b) = sin a cos b + cos a sin b.',{q:2}]],
  teken:(s,i)=>{const X=56,Y=206,r=190,a=28,b=30,m=pk(X,Y,r*cos(b),a),e=pk(X,Y,r,a+b),u=Math.min(1,s.q),w=Math.max(0,s.q-1),mu=[X+(m[0]-X)*u,Y+(m[1]-Y)*u],eu=[m[0]+(e[0]-m[0])*w,m[1]+(e[1]-m[1])*w],mx=286;
    return L(20,Y,300,Y,{k:AS,d:2.5})+L(X,Y,...e,{k:INKT,d:4})+T((X+e[0])/2-14,(Y+e[1])/2-8,'1',{m:19})+(s.q>.02?L(X,Y,...mu,{k:VAK,d:5}):'')+(w>.02?L(...m,...eu,{k:SIN,d:5}):'')+(s.q>.9?haak([X,Y],m,e,11):'')+C(...e,6,{k:2})
      +(u>.02?L(mx,Y,mx,mu[1],{k:VAK,d:7})+L(...mu,mx,mu[1],{k:VAK,d:1.4,s:1}):'')+(w>.02?L(mx,m[1],mx,eu[1],{k:SIN,d:7})+L(...eu,mx,eu[1],{k:SIN,d:1.4,s:1}):'')
      +(i===0?T(X+50,Y-26,'a + b',{m:15}):T(X+62,Y-10,'a',{m:15})+T(X+58,Y-52,'b',{m:15}))+(i>=1?T(mx+6,Y+24,'sin a cos b',{k:VAK,m:14}):'')+(i>=2?T(mx+4,e[1]-14,'cos a sin b',{k:SIN,m:14}):'');}}));

  /* Twee golven in een bak: op elke plek de hoogtes optellen. */
  zet('gf-bak',maak({naam:'Twee golven lopen door elkaar; op elke plek tel je de twee hoogtes op',hoog:220,scenes:[
    ['Twee golven met dezelfde periode. Ze hebben hun top niet op hetzelfde moment.',{x:0,o:0}],
    ['Kies een plek. Meet de hoogte van elke golf en zet de twee stukken op elkaar.',{x:60,o:1}],
    ['Doe dat overal. De punten vormen samen één nieuwe golf, met dezelfde periode.',{x:360}],
    ['De top is lager dan 3 + 4 = 7. De som komt tot 5, want de toppen vallen niet samen.',{x:360}]],
  teken:(s,i)=>{const X=h=>34+h*.84,Y=y=>110-18*y,f=h=>3*sin(h),g=h=>4*cos(h),x=s.x;return assen(X,Y,360,5.4)+golf(f,360,X,Y,{k:SIN,d:2.5,s:1})+golf(g,360,X,Y,{k:'#7c3aed',d:2.5,s:1})+(s.o>.5?golf(h=>f(h)+g(h),x,X,Y,{k:VAK,d:4.5}):'')+(s.o>.02&&i===1?L(X(x),Y(0),X(x),Y(f(x)),{k:SIN,d:7})+L(X(x),Y(f(x)),X(x),Y(f(x)+g(x)),{k:'#7c3aed',d:7})+C(X(x),Y(f(x)+g(x)),7,{k:1}):'')+(i===3?L(X(0),Y(5),X(360),Y(5),{k:VAK,d:1.8,s:1})+T(X(53)+26,Y(5)-7,'5',{k:VAK,m:18}):'');}}));

  /* Zweving: twee stemvorken met net een andere toon. */
  zet('gf-zweving',maak({naam:'Twee tonen die bijna gelijk zijn, versterken elkaar en doven elkaar daarna uit',hoog:216,scenes:[
    ['Twee stemvorken met bijna dezelfde toon. Aan het begin gaan ze samen op en neer.',{x:90}],
    ['De ene is iets sneller. Na een tijd gaat de ene omhoog als de andere omlaag gaat. Samen hoor je bijna niets.',{x:720}],
    ['Daarna lopen ze weer gelijk. Je hoort de toon harder en zachter worden: dat heet zweving.',{x:1440}]],
  teken:s=>{const X=h=>14+h*.23,Y=(m,y)=>m-y,f=h=>sin(4*h),g=h=>sin(3.75*h);const tek=(fn,m,a,k,d)=>{const p=[];for(let h=0;h<=s.x;h+=4)p.push([X(h),m-a*fn(h)]);return p.length>1?lijnpad(p,{k,d}):'';};return [36,84,162].map(m=>L(10,m,350,m,{k:'#d5dbe5',d:1.4})).join('')+tek(f,36,18,SIN,2)+tek(g,84,18,'#7c3aed',2)+tek(h=>f(h)+g(h),162,20,VAK,2.6);}}));

  /* Graden of radialen: 1,57 graden is bijna niets. */
  zet('gf-stand',maak({naam:'Dezelfde invoer, π/2, als 1,57 graden en als 1,57 radialen',hoog:206,scenes:[
    ['Je typt sin(π/2). De rekenmachine maakt daar sin(1,57) van.',{g:0,r:0}],
    ['Staat hij op graden? Dan draait hij maar 1,57°. Dat is bijna niets. De hoogte is 0,03.',{g:1.57}],
    ['Staat hij op radialen? Dan draait hij een kwart ronde. De hoogte is 1.',{r:90}]],
  teken:(s,i)=>{const w=(X,h,t,k,aan)=>{const [x,y]=pk(X,150,92,h);return boog(X,150,92,0,90,{k:AS,d:2})+L(X-6,150,X+110,150,{k:AS,d:2})+L(X,150,x,y,{d:4,k})+C(x,y,7,{k:2})+T(X+44,186,t,{k,m:16})+(aan?T(X+60,40,aan,{m:18,k}):'');};return w(40,s.g,'graden',SIN,i>=1?'0,03':'')+w(216,s.r,'radialen',VAK,i>=2?'1':'');}}));
  return {sin,cos};
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'rad-wat':{
    snap:`<p>Een graad is een afspraak: iemand koos 360 stukjes. Een radiaal meet je met de cirkel zelf. Neem een <b>touwtje</b> zo lang als de straal en leg het langs de rand.</p><div data-uh-anim="gf-touw"></div><p>Dat klopt bij elke cirkel, groot of klein.</p>`,
    meer:`<p>Waarom gebruiken wiskundigen radialen? Voor heel kleine hoeken is de boog bijna recht. Dan is sin x bijna gelijk aan x zelf: sin(0,1) ≈ 0,0998. In graden werkt dat niet. Daardoor heeft sin x in radialen een heel eenvoudige helling: cos x.</p>`},
  'rad-omrekenen':{
    snap:`<p>Onthoud één regel: <b>π is een halve cirkel, dus 180°</b>. Denk aan een halve pizza die je in stukken snijdt.</p><div data-uh-anim="gf-pizza"></div><p>Zie je 5π/6? Lees dan: vijf punten van een zesde.</p>`},
  'ec-punt':{
    snap:`<p>Hoe kan een hoek van 140° een sinus hebben? Daar past toch geen rechthoekige driehoek bij? Kijk niet naar een driehoek, maar naar een <b>hoogte</b>. Denk aan een stok en zijn schaduw.</p><div data-uh-anim="gf-schaduw"></div>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar gebruik je sinus en cosinus in een rechthoekige driehoek.'}]},
  'ec-tekens':{
    snap:`<p>Haal je de tekens door elkaar? Denk aan een <b>rad dat half in het water</b> staat. Onder water is de sinus negatief. Links van de paal is de cosinus negatief.</p><div data-uh-anim="gf-wad"></div>`},
  'ec-exact':{
    snap:`<p>Waarom is sin 30° precies ½? Dat zie je als je het driehoekje <b>omklapt</b>.</p><div data-uh-anim="gf-driehoek"></div><p>De breedte vind je met Pythagoras: √(1 − ¼) = ½√3. Bij 45° zijn hoogte en breedte gelijk: allebei ½√2.</p>`},
  'ec-symmetrie':{
    snap:`<p>Leer niet alle hoeken uit je hoofd. Ken je π/6, dan krijg je de andere door te <b>spiegelen</b>.</p><div data-uh-anim="gf-spiegel"></div><p>De hoogte blijft gelijk. Alleen links en rechts wisselen.</p>`},
  'sg-ontstaan':{
    snap:`<p>De golf is geen baan waar iets langs glijdt. Hij laat zien hoe <b>hoog</b> het draaiende punt is op elk moment.</p><div data-uh-anim="gf-papier"></div><p>Staat het punt onder de x-as, dan ligt ook de golf onder de as.</p>`},
  'sg-ab':{
    snap:`<p>Welk getal doet wat? Kijk naar de <b>zee</b> bij een paal. Vloed en wind doen iets anders met het water.</p><div data-uh-anim="gf-zee"></div><p>De a verplaatst alles. De b verandert alleen de hoogte van de golven.</p>`},
  'sg-c':{
    snap:`<p>Een grotere c, maar een kleinere periode: dat voelt verkeerd. Denk aan <b>twee lopers</b>. Wie sneller loopt, heeft minder tijd nodig voor een ronde.</p><div data-uh-anim="gf-lopers"></div>`},
  'sg-d':{
    snap:`<p>Er staat een <b>min</b>, en toch schuift de golf naar rechts. Dat komt doordat de tweede golf <b>later begint</b>.</p><div data-uh-anim="gf-later"></div><p>Twijfel je? Vraag je af: bij welke x staat er 0 tussen de haakjes?</p>`},
  'sg-formule':{
    snap:`<p>Doe het altijd in deze volgorde: eerst de hoogtes, dan de breedtes.</p><ol><li>Midden tussen top en dal: a.</li><li>Van het midden naar de top: b.</li><li>Van top naar dal is een halve periode. Neem het dubbele. Dan c = 2π : periode.</li><li>Ga vanaf de top een kwart periode terug: d.</li></ol>`,
    meer:`<p>Er is niet één goede formule. Je mag bij d een hele periode optellen. Je mag ook een cosinus gebruiken. Die begint in een top: y = 3 + 2 cos(2(x − π/3)). Dat scheelt een stap, want de top kun je direct aflezen.</p>`},
  'vg-sin':{
    snap:`<p>Waarom zijn er twee antwoorden? De sinus is een <b>hoogte</b>. Links en rechts op de cirkel ligt een punt op die hoogte.</p><div data-uh-anim="gf-spiegel"></div><p>Is de sinus negatief? Dan liggen beide punten onder de x-as.</p>`},
  'vg-cos':{
    snap:`<p>Bij de sinus hoort een <b>platte</b> lat, bij de cosinus een lat die <b>rechtop</b> staat. Daarom is de tweede oplossing steeds op een andere plek.</p><div data-uh-anim="gf-plank"></div>`},
  'vg-periode':{
    snap:`<p>Wat doet die <b>+ k · 2π</b>? Denk aan een loper die elke ronde langs dezelfde vlag komt.</p><div data-uh-anim="gf-rondes"></div><p>Deel je de hoek door 2, dan deel je ook de ronde door 2. Van k · 2π blijft k · π over.</p>`},
  'sf-som':{
    snap:`<p>Waarom staan er twee stukken? De hoogte bij a + b kun je in <b>twee etappes</b> klimmen.</p><div data-uh-anim="gf-trap"></div><p>Elk stuk is een product: hoe lang je loopt, keer hoe steil het gaat.</p>`,
    meer:`<p>Met cos 75° kun je de andere formule testen. cos 45° cos 30° − sin 45° sin 30° = ½√2 · ½√3 − ½√2 · ½ = ¼√6 − ¼√2 ≈ 0,26. Je rekenmachine geeft voor cos 75° hetzelfde. Had je een plus genomen, dan kwam er 0,97 uit: dat is cos 15°.</p>`},
  'sf-dubbel':{
    snap:`<p>Is sin 2a niet gewoon twee keer sin a? Test het met een <b>ladder</b>.</p><div data-uh-anim="gf-ladder"></div><p>De formule klopt wel: 2 · sin 30° · cos 30° = 2 · ½ · 0,87 = 0,87.</p>`,
    meer:`<p>Je kunt sin 2a = 2 sin a cos a ook <b>zien</b>. Meet de oppervlakte van dezelfde driehoek op twee manieren.</p><div data-uh-anim="gf-tent"></div><p>De oppervlakte verandert niet als je knipt en schuift. Dus zijn beide uitkomsten gelijk.</p>`},
  'sf-optellen':{
    snap:`<p>Waarom wordt het 5 en niet 3 + 4 = 7? Tel op elke plek de <b>hoogtes</b> van de twee golven op.</p><div data-uh-anim="gf-bak"></div><p>Alleen als φ = 0 is, vallen de toppen samen. Dan mag je de amplitudes wel optellen.</p>`,
    meer:`<p>Dit werkt alleen bij gelijke perioden. Zijn de perioden net verschillend, dan hoor je <b>zweving</b>. Gitaristen stemmen zo hun snaren: hoe langzamer de zweving, hoe zuiverder.</p><div data-uh-anim="gf-zweving"></div>`},
  'fout-graden':{
    snap:`<p>De rekenmachine weet niet wat jij bedoelt met 1,57. In de ene stand is dat een <b>heel klein hoekje</b>, in de andere een kwart ronde.</p><div data-uh-anim="gf-stand"></div>`},
  'fout-tweede':{geen:'fout en goed staan naast elkaar; waarom er twee oplossingen zijn, staat bij sin x = ½ en cos x = −½'},
  'fout-haakjes':{
    snap:`<p>Test het beginpunt door in te vullen. Bij het begin moet er tussen de haakjes <b>0</b> uitkomen. Vul x = π/3 in: 2 · π/3 − π/3 = π/3. Dat is geen 0. Vul x = π/6 in: 2 · π/6 − π/3 = 0. Dat is het begin.</p>`},
  vervolg:[
    {naar:'verbandenlab.html',tekst:'Periodieke functies en machten',waarom:'Daar oefen je het aflezen van periode en amplitude nog een keer.'},
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar gebruik je sinus en cosinus om met complexe getallen te draaien.'}]
};
