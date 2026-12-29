/* Symmetrie en verplaatsen — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js, de tekenhulp uit site/wiskunde/uitlegbeeld.js. */
const SYMANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,haak,pijl,draai,rij,VAK,BRUIN,INKT}=globalThis.WisBeeld,uit={},G=Math.PI/180;
  const ruit=(x,y,b,h,z=20)=>{let o=R(x,y,b,h,{k:'#fff',d:1,r:'#c5cfde'});for(let i=z;i<b;i+=z)o+=L(x+i,y,x+i,y+h,{k:'#d6dde8',d:1});for(let i=z;i<h;i+=z)o+=L(x,y+i,x+b,y+i,{k:'#d6dde8',d:1});return o;};
  const bij=(p,q,u)=>p.map((a,i)=>[a[0]+(q[i][0]-a[0])*u,a[1]+(q[i][1]-a[1])*u]);

  /* Verf op papier, dichtvouwen en weer open. De vouw is een draai om de vouwlijn: van opzij wordt de breedte cos(hoek). */
  const VLEK=uit.vlek=[[-120,50],[-60,30],[-20,70],[-70,90],[-50,140],[-110,120]];
  zet('sv-verf',maak({naam:'Een blad met natte verf wordt dichtgevouwen en weer opengedaan; rechts staat de afdruk',hoog:216,scenes:[
    ['Links zit natte verf op het papier. De stippellijn is de vouw.',{h:0,v:0}],
    ['Vouw het papier dicht. Links komt op rechts.',{h:180,v:0}],
    ['Vouw het weer open. Rechts zit nu een afdruk.',{h:0,v:1}],
    ['De vlek en de afdruk liggen even ver van de vouw. De vouw is de spiegelas.',{h:0,v:1}]],
  teken:(s,i)=>{const c=Math.cos(s.h*G),x=a=>180+a*c,lift=a=>-26*Math.sin(s.h*G)*a/-150;
    let o=R(180,24,150,160,{k:'#f7f9fd'});if(s.v>0)o+=V(VLEK.map(([a,b])=>[180-a,24+b]),{k:2,o:s.v>.02?1:0});
    o+=V([[180,24],[x(-150),24-lift(-150)],[x(-150),184-lift(-150)],[180,184]],{k:c<0?'#e6ecf7':'#f7f9fd',o:c<0?.92:1});
    if(c>0)o+=V(VLEK.map(([a,b])=>[x(a),24+b-lift(a)]),{k:1});
    o+=L(180,14,180,196,{k:BRUIN,d:3,s:1});
    if(i===3)o+=pijl(178,54,124,54)+pijl(182,54,236,54)+T(150,46,'60',{m:16})+T(210,46,'60',{m:16});return o;}}));

  /* Draai het papier tot de schuine as rechtop staat. */
  const DR=uit.schuin=[[90,110],[130,70],[70,70]],M=[180,116],sp=([x,y])=>[M[0]-(y-M[1]),M[1]-(x-M[0])];
  uit.spiegelSchuin=sp;
  zet('sv-papier',maak({naam:'Een blad met een schuine spiegelas wordt gedraaid tot de as rechtop staat',hoog:246,scenes:[
    ['De spiegelas loopt schuin. Dat is lastig te zien.',{h:0,b:0}],
    ['Draai je blad. Nu staat de as rechtop.',{h:45,b:0}],
    ['Spiegel zoals je gewend bent: recht oversteken en even ver door.',{h:45,b:1}],
    ['Draai het blad terug. De weg naar A′ loopt nu schuin, maar staat nog steeds loodrecht op de as.',{h:0,b:1}]],
  teken:s=>{const d=p=>draai(p,M,s.h),b=DR.map(sp),vk=d([[95,31],[265,31],[265,201],[95,201]]),as=d([[105,191],[255,41]]);
    let o=V(vk,{k:'#f7f9fd'});for(let i=20;i<170;i+=20){const p=d([[95+i,31],[95+i,201],[95,31+i],[265,31+i]]);o+=L(...p[0],...p[1],{k:'#d6dde8',d:1})+L(...p[2],...p[3],{k:'#d6dde8',d:1});}
    const D=DR.map(([x,y])=>[x+46,y+10]),B=D.map(sp),dd=d(D),bb=d(B),mid=[(dd[2][0]+bb[2][0])/2,(dd[2][1]+bb[2][1])/2];
    o+=L(...as[0],...as[1],{k:BRUIN,d:3,s:1})+V(dd,{k:1})+T(dd[2][0]-12,dd[2][1]+2,'A',{m:17});
    if(s.b>.02)o+=lijnpad([dd[2],[dd[2][0]+(bb[2][0]-dd[2][0])*s.b,dd[2][1]+(bb[2][1]-dd[2][1])*s.b]],{d:2,s:1})+V(bb,{k:2,o:s.b})+T(bb[2][0]+(s.h>20?16:4),bb[2][1]+(s.h>20?4:22),'A′',{m:17,o:s.b})+haak(dd[2],mid,as[0],10,{o:s.b});
    return `<g transform="translate(0 6)">${o}</g>`;}}));

  /* Vouwen langs een lijn: een punt loopt via cos van zijn plek naar zijn spiegelbeeld. */
  const RH=uit.rechthoek=[[90,60],[270,60],[270,170],[90,170]];
  const overLijn=uit.overLijn=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);return [2*(a[0]+t*dx)-p[0],2*(a[1]+t*dy)-p[1]];};
  zet('sv-diagonaal',maak({naam:'Een rechthoekig blad wordt langs de diagonaal gevouwen; de hoek steekt uit',hoog:232,scenes:[
    ['Een rechthoekig blad papier. We vouwen langs de diagonaal.',{h:0}],
    ['Vouw de bovenste helft over de stippellijn.',{h:180}],
    ['De hoek steekt uit. De helften passen niet op elkaar. De diagonaal is dus geen symmetrieas.',{h:180}]],
  teken:(s,i)=>{const a=RH[3],b=RH[1],p=RH[0],q=overLijn(p,a,b),u=(1-Math.cos(s.h*G))/2,t=[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];
    return V([RH[1],RH[2],RH[3]],{k:1})+(s.h>1?V([RH[0],RH[1],RH[3]],{k:'#fff',s:1,d:1.5}):'')+V([a,b,t],{k:u>.5?2:1,o:.9})+L(a[0]-14,a[1]+9,b[0]+14,b[1]-9,{k:BRUIN,d:3,s:1})+(i===2?T(t[0]+26,198,'steekt uit',{m:16,a:'start'}):'');}}));

  /* Lade: elk punt schuift even ver. */
  const LD=[[60,150],[120,130],[90,80]];
  zet('sv-schuif',maak({naam:'Een driehoek schuift over het rooster; alle drie de hoekpunten leggen dezelfde weg af',hoog:216,scenes:[
    ['Denk aan een stoel op een ruitjesvloer. Je tilt hem niet op en je draait hem niet.',{x:0,y:0}],
    ['Schuif eerst 8 hokjes opzij.',{x:8}],
    ['Schuif dan 2 hokjes omhoog.',{y:2}],
    ['Kijk naar de drie pijlen. Elk hoekpunt maakte dezelfde stappen. Eén punt volgen is dus genoeg.',{x:8,y:2}]],
  teken:(s,i)=>{const n=LD.map(([x,y])=>[x+20*s.x,y-20*s.y]);return ruit(20,20,320,180)+V(LD,{k:'licht',s:1,d:1.5})+V(n,{k:1})+(i===3?LD.map((p,j)=>pijl(...p,...n[j])).join(''):lijnpad([LD[0],[LD[0][0]+20*s.x,LD[0][1]],n[0]],{k:BRUIN,d:3}));}}));

  /* Reuzenrad: het bakje draait mee om M, de armlengte blijft gelijk; 3 naar rechts en 1 omhoog wordt 3 omhoog en 1 naar links. */
  const ARM=uit.arm=h=>draai([[120,0],[120,-40]],[0,0],h);
  zet('sv-kwart',maak({naam:'Een winkelhaak van drie hokjes opzij en een hokje omhoog draait een kwartslag linksom om M',hoog:240,scenes:[
    ['Van M naar A loop je 3 naar rechts en 1 omhoog.',{h:0}],
    ['Draai de hele weg een kwartslag linksom, als de wijzer van een klok die terugloopt.',{h:90}],
    ['Naar rechts is nu omhoog. Omhoog is nu naar links. Dus 3 omhoog en 1 naar links.',{h:90}]],
  teken:(s,i)=>{const mx=160,my=190,p=ARM(s.h).map(([x,y])=>[mx+x,my+y]),q=ARM(0).map(([x,y])=>[mx+x,my+y]),r=Math.hypot(120,40),a0=Math.atan2(40,120)/G;
    return ruit(0,30,360,200,40).replace(/x1="0\.0"/g,'x1="0.0"')+boog(mx,my,r,a0,a0+Math.max(.5,s.h),{k:BRUIN,d:2,s:1})+(i?lijnpad([[mx,my],...q],{k:'#8a94a6',d:3,s:1})+C(...q[1],6,{k:'#8a94a6'})+T(q[1][0]+14,q[1][1]+4,'A',{m:17,a:'start'}):'')+L(mx,my,...p[0],{k:VAK,d:6})+L(...p[0],...p[1],{k:'#b45309',d:6})+C(...p[1],8,{k:2})+C(mx,my,7,{k:INKT})+T(mx-14,my+22,'M',{m:17})+
      (i===0?T(mx+62,my+22,'3',{m:18})+T(mx+138,my-14,'1',{m:18,a:'start'})+T(p[1][0]+14,p[1][1]-4,'A',{m:17,a:'start'}):i===2?T(mx+16,my-54,'3',{m:18})+T(mx-20,my-130,'1',{m:18})+T(p[1][0]-14,p[1][1]-6,'A′',{m:17,a:'end'}):'');}}));

  /* Ventilator met drie bladen. Het gemerkte blad laat zien dat hij gedraaid is. */
  const blad=(x,y,h,k,o)=>V(draai([[x,y],[x+70,y-34],[x+84,y+6],[x+40,y+14]],[x,y],h),{k,o});
  zet('sv-ventilator',maak({naam:'Een ventilator met drie bladen draait steeds 120 graden verder',hoog:216,scenes:[
    ['Een ventilator met drie bladen. Eén blad is oranje, dan kun je hem volgen.',{h:0}],
    ['Draai een beetje. De bladen vallen naast de stippellijnen. Hij past niet.',{h:60}],
    ['Draai tot 120°. Elk blad ligt nu op de plek van het volgende blad. Hij past!',{h:120}],
    ['Nog twee keer 120° en je bent rond. Hij past dus 3 keer: 360° : 3 = 120°.',{h:360}]],
  teken:s=>[0,120,240].map(a=>V(draai([[150,112],[220,78],[234,118],[190,126]],[150,112],a),{k:'#fff',s:1,d:1.5})).join('')+[120,240].map(a=>blad(150,112,a+s.h,1,.85)).join('')+blad(150,112,s.h,2,.9)+C(150,112,8,{k:INKT})+T(262,116,`${Math.round(s.h)}°`,{m:24,a:'start',k:VAK})}));

  /* Een speelkaart ziet er op zijn kop hetzelfde uit. */
  const hart=(x,y,z,h,k)=>{const p=[];for(let t=0;t<360;t+=12){const a=t*G;p.push([x+z*16*Math.sin(a)**3/16,y-z*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16]);}return V(draai(p,[x,y],h),{k,d:1.5});};
  zet('sv-kaart',maak({naam:'Een speelkaart wordt een halve slag gedraaid en ziet er weer hetzelfde uit',hoog:236,scenes:[
    ['Een speelkaart. Boven staat een hart, onder staat een hart op zijn kop. Het bovenste is oranje gemaakt.',{h:0}],
    ['Draai de kaart een halve slag.',{h:180}],
    ['De harten hebben geruild. Zonder kleur zou je geen verschil zien. De kaart is puntsymmetrisch.',{h:180}]],
  teken:s=>{const c=[180,118],d=p=>draai(p,c,s.h),[a]=d([[180,66]]),[b]=d([[180,170]]),n=d([[132,38],[228,198]]);
    return V(d([[115,18],[245,18],[245,218],[115,218]]),{k:'#fff',d:3})+hart(...a,34,s.h,2)+hart(...b,34,s.h+180,1)+hart(...n[0],11,s.h,2)+hart(...n[1],11,s.h+180,1)+C(...c,5,{k:INKT});}}));

  /* Twee spiegels na elkaar geven een halve draai. */
  zet('sv-spiegels',maak({naam:'Een vlag wordt eerst in een staande lijn gespiegeld en daarna in een liggende lijn; het resultaat is een halve draai',hoog:216,scenes:[
    ['Een blauwe vlag en twee spiegellijnen door M.',{a:-1,b:0}],
    ['Spiegel eerst in de lijn die rechtop staat. Je krijgt de roze vlag.',{a:1,b:0}],
    ['Spiegel de roze vlag in de lijn die plat ligt. Je krijgt de oranje vlag.',{b:1}],
    ['Vergelijk blauw en oranje. Dat is precies een halve draai om M.',{b:1}]],
  teken:(s,i)=>{const F=[[34,20],[34,80],[94,64],[42,46],[42,20]],p=(sx,sy)=>F.map(([x,y])=>[180+sx*x,108-sy*y]);
    return L(180,14,180,202,{k:BRUIN,d:3,s:1})+L(60,108,300,108,{k:BRUIN,d:3,s:1})+(i>0?V(p(s.a,1),{k:3}):'')+V(p(-1,1),{k:1})+(i>1?V(p(1,1-2*s.b),{k:2}):'')+(i===3?boog(180,108,60,140,320,{k:INKT,d:2,s:1})+T(120,190,'180°',{m:18}):'')+C(180,108,6,{k:INKT})+T(196,126,'M',{m:16});}}));

  /* Doorzichtig papier over behang schuiven. */
  const VLAG=(x,y,kop)=>kop?[[x,y],[x+50,y],[x+10,y+40]]:[[x,y+40],[x+50,y+40],[x+10,y]];
  zet('sv-behang',maak({naam:'Doorzichtig papier met hetzelfde patroon schuift over behang tot de driehoeken weer passen',hoog:216,scenes:[
    ['Een rand op het behang. Trek hem over op doorzichtig papier.',{x:0}],
    ['Schuif het papier één driehoek op. Rechtop ligt nu op ondersteboven. Dat past niet.',{x:60}],
    ['Schuif nog een driehoek verder. Nu past alles weer. Twee driehoeken samen vormen het stukje dat steeds terugkomt.',{x:120}]],
  teken:s=>{const r=(dx,o)=>rij(9,i=>{const x=-120+i*60+dx;return x>-55&&x<360?V(VLAG(x,70,i%2),o):'';});return R(0,50,360,80,{k:'#f7f9fd',r:false})+r(0,{k:1})+r(s.x,{k:2,o:.62,s:1})+L(0,50,360,50,{d:2})+L(0,130,360,130,{d:2})+(s.x>1?pijl(125,160,125+s.x,160)+T(125+s.x/2,186,s.x>110?'2 driehoeken':s.x>55?'1 driehoek':'',{m:16}):'');}}));

  /* Tegels rond een punt: vijfhoeken laten een gat, zeshoeken niet. */
  const veel=uit.veel=(n,x,y,z,start)=>{const h=180-360/n,u=[];let p=[x,y],r=start;for(let i=0;i<n;i++){u.push(p);p=[p[0]+z*Math.cos(r*G),p[1]-z*Math.sin(r*G)];r+=180-h;}return u;};
  zet('sv-tegels',maak({naam:'Vijfhoekige tegels worden rond een punt gelegd en laten een gat; zeshoekige tegels passen precies',hoog:236,scenes:[
    ['Leg een vijfhoekige tegel neer. Elke hoek is 108°.',{n:1,z:0}],
    ['Leg er nog twee tegen aan. Samen is dat 3 × 108° = 324°.',{n:3}],
    ['Er blijft 36° over. Dat is een gat. Een vierde tegel past er niet in.',{n:3}],
    ['Neem zeshoekige tegels, elke hoek is 120°. Drie tegels zijn precies 360°. Geen gat!',{z:1}]],
  teken:(s,i)=>{const c=[180,116],n=i===3?6:5,h=i===3?120:108,z=i===3?52:58;let o='';for(let j=0;j<3;j++){const v=i===3?1:Math.max(0,Math.min(1,s.n-j));if(v>.02)o+=V(veel(n,...c,z,j*h+(i===3?0:18)),{k:i===3?2:1,o:v});}
    if(i===2)o+=T(c[0]+72,c[1]+10,'36° over',{m:16,a:'start',k:BRUIN})+pijl(c[0]+70,c[1]+4,c[0]+30,c[1]+2);return o+C(...c,5,{k:INKT});}}));

  /* Links- en rechtsom: loop langs A, B, C. */
  const LT=[[60,150],[150,150],[90,60]];
  uit.loop=LT;
  zet('sv-rondje',maak({naam:'Een loper gaat langs A, B en C in de figuur en in het spiegelbeeld; de looprichting is omgekeerd',hoog:216,scenes:[
    ['Loop langs de hoekpunten van de figuur: van A naar B naar C. Je loopt linksom.',{u:1,w:0}],
    ['Doe hetzelfde bij het beeld: van A′ naar B′ naar C′. Nu loop je rechtsom!',{w:1}],
    ['De draairichting is omgekeerd. Dat gebeurt alleen bij spiegelen, niet bij schuiven of draaien.',{w:1}]],
  teken:(s,i)=>{const b=LT.map(([x,y])=>[360-x,y]),N=['A','B','C'],om=(p,u,k)=>lijnpad(WisBeeld.loop([...p,p[0]],u),{k,d:6}),lt=(p,a)=>p.map((q,j)=>T(q[0]+(j===2?0:(a?-1:1)*(j?6:-6)),q[1]+(j===2?-10:24),N[j]+(a?'′':''),{m:18})).join('');
    return V(LT,{k:'licht'})+V(b,{k:'#fdeccb'})+L(180,20,180,200,{k:BRUIN,d:3,s:1})+om(LT,s.u,VAK)+(s.w>.02?om(b,s.w,'#b45309'):'')+lt(LT)+lt(b,1)+(i>0?T(100,128,'linksom',{m:15}):T(100,128,'linksom',{m:15}))+(i>0?T(260,128,'rechtsom',{m:15}):'');}}));

  /* Voetstappen: spiegelen en schuiven samen. */
  /* Blote voet die naar rechts loopt; de grote teen zit aan de kant van de looplijn. */
  const VOET=(x,y,l,k,o)=>{const q=l?1:-1,O=(a,c,rx,ry)=>`<ellipse cx="${x+a}" cy="${y+c*q}" rx="${rx}" ry="${ry}" fill="${WisBeeld.KLEUR[k]}" stroke="${INKT}" stroke-width="1.4" opacity="${o.toFixed(2)}"/>`;return O(-15,-1,9,7.5)+O(-3,-4,12,5)+O(9,0,11,10.5)+O(26,8,5,4.4)+[[27,.5,3],[25,-5,2.7],[22,-9.5,2.5],[18,-13,2.2]].map(([a,c,r])=>O(a,c,r,r)).join('');};
  zet('sv-voeten',maak({naam:'Voetstappen op het strand: elke stap is het spiegelbeeld van de vorige, en een stukje verschoven',hoog:196,scenes:[
    ['Voetstappen op het strand. Je begint met de linkervoet.',{n:1,m:0}],
    ['De rechtervoet is het spiegelbeeld van de linkervoet, een stuk verder. Dat is spiegelen en verschuiven samen.',{n:2}],
    ['Zo gaat het door. Zo’n beweging heet een glijspiegeling.',{n:5}]],
  teken:s=>R(0,30,360,136,{k:'#fbf3df',r:false})+L(10,98,350,98,{k:BRUIN,d:2,s:1})+rij(5,i=>{const v=Math.max(0,Math.min(1,s.n-i));return v>.02?VOET(46+i*66,i%2?126:70,i%2===0,i%2?2:1,v):'';})}));

  /* Tel van A naar A′, niet het gat. */
  zet('sv-gat',maak({naam:'Twee auto’s: het gat ertussen is kleiner dan de afstand van voorbumper tot voorbumper',hoog:200,scenes:[
    ['Een auto van 4 hokjes lang rijdt naar rechts.',{x:0,g:0,a:0}],
    ['Hij stopt hier. Tussen de oude en de nieuwe plek zit een gat van 3 hokjes.',{x:7,g:1}],
    ['Maar de voorbumper ging van A naar A′. Dat zijn 7 hokjes. Zo ver is de auto verschoven.',{a:1}]],
  teken:s=>{const auto=(x,k,o,st)=>V([[x,120],[x,96],[x+18,92],[x+28,72],[x+58,72],[x+70,94],[x+80,98],[x+80,120]],{k,o,s:st})+C(x+18,122,9,{k:'#5b6472',o})+C(x+62,122,9,{k:'#5b6472',o});
    return ruit(40,60,280,72)+auto(40,'licht',1,1)+auto(40+20*s.x,1)+(s.g>.5&&s.a<.5?lijnpad([[120,146],[180,146]],{k:'#b3261e',d:4})+T(150,168,'gat: 3',{m:16}):'')+(s.a>.02?pijl(120,146,120+140*s.a,146)+T(190,170,'7 hokjes',{m:17,o:s.a}):'')+T(120,52,'A',{m:17})+(s.x>6.9?T(260,52,'A′',{m:17}):'');}}));

  /* Driehoek op zijn kop. */
  zet('sv-bord',maak({naam:'Een voorrangsbord op zijn kop wordt gedraaid; het past na 120 graden, maar niet na 180 graden',hoog:216,scenes:[
    ['Een driehoekig bord. De punt wijst omhoog.',{h:0}],
    ['Draai 120°. De punt is een andere hoek geworden, maar het bord past weer.',{h:120}],
    ['Draai tot 180°. Nu wijst een punt omlaag. Het bord past niet op zichzelf.',{h:180}]],
  teken:s=>{const c=[150,118],p=[0,120,240].map(a=>[c[0]+88*Math.cos((90+a)*G),c[1]-88*Math.sin((90+a)*G)]),q=draai(p,c,s.h);return V(p,{k:'#fff',s:1,d:2})+V(q,{k:1,o:.8})+C(q[0][0]+(c[0]-q[0][0])*.18,q[0][1]+(c[1]-q[0][1])*.18,6,{k:2})+C(...c,5,{k:INKT})+T(266,120,`${Math.round(s.h)}°`,{m:24,k:VAK,a:'start'});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'spiegelen':{
    snap:`<p>Waarom ligt het beeld <b>even ver</b> van de lijn? Denk aan natte verf op papier. Je vouwt het blad dicht en weer open. De vouw is de spiegelas.</p><div data-uh-anim="sv-verf"></div><p>Zit de verf vlak bij de vouw, dan zit de afdruk daar ook vlakbij.</p>`},
  'schuine-as':{
    snap:`<p>Een schuine as is eigenlijk een gewone as op een <b>gedraaid blad</b>. Draai je blad tot de as rechtop staat. Dan zie je weer wat je moet doen.</p><div data-uh-anim="sv-papier"></div>`,
    voorkennis:[{stap:'spiegelen',tekst:'Spiegelen in een lijn',waarom:'Daar zie je waarom A en A′ even ver van de as liggen.'}]},
  'lijnsymmetrie':{geen:'de stap legt het begrip uit met vouwen; de animatie met vouwen staat bij Spiegelen in een lijn'},
  'assen-tellen':{
    snap:`<p>Twijfel je over een lijn? <b>Vouw</b> in gedachten. Twee gelijke helften zijn niet genoeg. Ze moeten na het vouwen ook op elkaar liggen.</p><div data-uh-anim="sv-diagonaal"></div><p>Neem voor een proef een echt blaadje papier.</p>`,
    meer:`<p>Een <b>regelmatige veelhoek</b> heeft evenveel symmetrieassen als hoeken: een zeshoek heeft er 6. Een <b>cirkel</b> kun je langs elke lijn door het middelpunt vouwen. Een cirkel heeft dus oneindig veel symmetrieassen.</p>`},
  'verschuiven':{
    snap:`<p>Moet je alle punten apart uitzoeken? Nee. Bij schuiven gaat de hele figuur mee, zonder te draaien. Elk punt maakt dus <b>dezelfde stappen</b>.</p><div data-uh-anim="sv-schuif"></div><p>Weet je waar A′ ligt, dan weet je de stappen voor B en C ook.</p>`},
  'draaien':{ voorkennis: [{ naar: 'geodriehoek.html', tekst: 'Geodriehoek', waarom: 'Daar oefen je hoeken meten.' }],
    snap:`<p>Draai niet het punt, maar de <b>weg</b> van M naar het punt. Die weg is opzij en omhoog. Bij een kwartslag draaien allebei de stukken mee.</p><div data-uh-anim="sv-kwart"></div><p>De stukken blijven even lang. Alleen hun richting verandert.</p>`},
  'draaisymmetrie':{
    snap:`<p>Waarom deel je 360° door het <b>aantal keer</b> dat de figuur past? Kijk naar een ventilator met drie bladen.</p><div data-uh-anim="sv-ventilator"></div><p>De drie draaien zijn even groot. Samen maken ze één hele draai.</p>`},
  'puntsymmetrie':{
    snap:`<p>Zet de figuur <b>op zijn kop</b>. Een speelkaart ziet er dan nog precies zo uit. Daarom maakt het niet uit hoe je hem vasthoudt.</p><div data-uh-anim="sv-kaart"></div>`,
    meer:`<p>Spiegelen in een punt is precies hetzelfde als een <b>halve draai</b> om dat punt. Je kunt het ook met twee spiegels doen: spiegel eerst in een lijn die rechtop staat en daarna in een lijn die plat ligt. Samen geeft dat een halve draai om het snijpunt.</p><div data-uh-anim="sv-spiegels"></div>`},
  'schuifsymmetrie':{
    snap:`<p>Leg in gedachten <b>doorzichtig papier</b> op het patroon. Trek het over en schuif tot alles weer past.</p><div data-uh-anim="sv-behang"></div><p>Let goed op motieven die op hun kop staan. Die tellen niet als hetzelfde.</p>`},
  'vlakvulling':{
    snap:`<p>Waarom moet het samen <b>360°</b> zijn? Rondom een punt is een hele draai ruimte. Is het minder, dan zie je een gat. Is het meer, dan liggen de tegels over elkaar.</p><div data-uh-anim="sv-tegels"></div>`,
    meer:`<p>Van de regelmatige veelhoeken vullen alleen de driehoek, het vierkant en de zeshoek het vlak. Maar <b>elke</b> driehoek en <b>elke</b> vierhoek kan het ook, hoe scheef ook. De hoeken van een vierhoek zijn samen 360°. Leg bij elk punt de vier verschillende hoeken tegen elkaar en het past.</p>`},
  'herkennen':{
    snap:`<p>Kijk niet alleen naar de plek. <b>Loop</b> langs de letters, van A naar B naar C. Let op of je linksom of rechtsom loopt.</p><div data-uh-anim="sv-rondje"></div><p>Is de looprichting gelijk? Kijk dan of de zijden nog dezelfde kant op wijzen.</p>`,
    meer:`<p>Soms zijn er <b>twee</b> verplaatsingen nodig. Kijk naar je voetstappen op het strand. Je linkervoet is het spiegelbeeld van je rechtervoet, maar hij staat ook een stuk verder.</p><div data-uh-anim="sv-voeten"></div>`},
  'fout-diagonaal':{geen:'fout en goed staan naast elkaar; de animatie met vouwen staat bij Alle assen vinden'},
  'fout-tussenruimte':{
    snap:`<p>Het <b>gat</b> tussen de figuren hangt af van hoe breed de figuur is. Volg daarom altijd één punt.</p><div data-uh-anim="sv-gat"></div><p>Bij een langere auto was het gat kleiner geweest, terwijl hij even ver reed.</p>`},
  'fout-recht-over':{geen:'fout en goed staan naast elkaar; de hulp staat bij Een schuine spiegelas'},
  'fout-draai-punt':{
    snap:`<p>Bij <b>puntsymmetrie</b> telt alleen de halve draai. Een driehoek past wel bij 120°, maar bij 180° staat hij op zijn kop.</p><div data-uh-anim="sv-bord"></div><p>Een even aantal keer passen in een hele draai? Dan past 180° ook.</p>`},
  vervolg:[
    {naar:'vlakke-figuren/index.html',tekst:'Vlakke figuren',waarom:'Daar gebruik je symmetrie om hoeken en zijden te vinden.'},
    {naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar verandert ook de grootte van een figuur.'}]
};
