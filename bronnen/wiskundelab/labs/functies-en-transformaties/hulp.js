/* Functies en transformaties — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). */
const FUNCTIEANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,mens,rij,nl,klem,BRUIN,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const ORANJE='#b45309',GRIJS='#8a94a6',GEEL='#f4b03c';
  const stip=(S,x,y,k=ORANJE,o)=>C(S.X(x),S.Y(y),6,{k,r:'#fff',o});
  const heel=x=>nl(x,Math.abs(x-Math.round(x))<.005?0:1);

  /* Een poortje bij de ingang van de functie √(x − 3). */
  zet('ft-poort',maak({naam:'Getallen lopen naar een poortje; alleen getallen vanaf 3 mogen door',hoog:204,scenes:[
    ['Voor de functie √(x − 3) staat een poortje. Het getal 7 komt eraan: 7 − 3 = 4. Dat mag.',{x:7}],
    ['Nu het getal 3: 3 − 3 = 0. De wortel van 0 is 0. Dat mag ook.',{x:3}],
    ['Nu het getal 1: 1 − 3 = −2. Een wortel van een negatief getal kan niet. Het poortje blijft dicht.',{x:1}],
    ['Alleen 3 en alles daarboven mag erin. Dat is het domein: x ≥ 3.',{x:3,d:1}]],
  teken:(s,i)=>{const X=v=>30+34*v,mag=s.x>=2.98;return L(20,150,340,150,{d:2.5})+rij(9,v=>L(X(v),144,X(v),156,{d:2})+T(X(v),174,v,{m:14}))+(s.d>0?L(X(3),150,X(3)+(336-X(3))*s.d,150,{k:VAK,d:7}):'')
    +R(X(2.35)-4,84,8,66,{k:2})+L(X(2.35),94,X(2.35)+(mag?14:0),mag?62:138,{k:mag?'#17703f':'#b3261e',d:6})+(i===3?'':C(X(s.x),118,19,{k:mag?1:0})+T(X(s.x),124,heel(s.x),{m:17}))+(i===3?T(238,130,'domein: x ≥ 3',{m:17,k:VAK}):T(180,40,`${heel(s.x)} − 3 = ${heel(s.x-3)}`,{m:22})+T(180,70,mag?'✓ mag door het poortje':'✗ mag niet',{m:17,k:mag?'#17703f':'#b3261e'}));}}));

  /* Zonlicht van opzij: de schaduw van de grafiek op de y-as is het bereik. */
  zet('ft-schaduw',maak({naam:'Licht van rechts werpt de schaduw van een grafiek op de y-as; die schaduw is het bereik',hoog:214,scenes:[
    ['Een grafiek die begint in (1, 1) en eindigt in (6, 5).',{u:0}],
    ['Schijn er van rechts een lamp op. Elk punt van de grafiek geeft een schaduw op de y-as.',{u:.5}],
    ['Alle schaduwen samen lopen van 1 tot en met 5. Dat is het bereik: 1 ≤ y ≤ 5.',{u:1}]],
  teken:s=>{const S=stelsel({x:[0,8],y:[0,6],h:170}),f=x=>1+4*Math.sqrt((x-1)/5),tot=1+5*s.u;
    return S.raster({xs:[1,6],ys:[1,5]})+S.graf(f,{k:VAK},1,6)+(s.u>0?rij(6,j=>{const x=1+j;return x>tot+.01?'':pijl(S.X(8),S.Y(f(x)),S.X(.25),S.Y(f(x)),{k:GEEL,d:2});})+L(S.X(0),S.Y(1),S.X(0),S.Y(f(tot)),{k:ORANJE,d:9}):'')+stip(S,1,1,VAK)+stip(S,6,5,VAK);}}));

  /* De bus rijdt dezelfde rit, maar vertrekt 3 uur later. */
  zet('ft-later',maak({naam:'Een bus maakt dezelfde rit twee keer; de tweede keer vertrekt hij 3 uur later en ligt de grafiek 3 naar rechts',hoog:236,scenes:[
    ['Een bus vertrekt om 0 uur. De grafiek laat zien hoe ver hij is.',{u:1,v:0}],
    ['Een tweede bus rijdt precies dezelfde rit, maar vertrekt 3 uur later.',{v:.02}],
    ['Zijn grafiek ligt dus 3 naar rechts.',{v:1}],
    ['Om 5 uur is hij pas 5 − 3 = 2 uur onderweg. Daarom staat er x − 3: je haalt de 3 uur wachttijd eraf.',{v:1,m:1}]],
  teken:s=>{const S=stelsel({x:[0,9],y:[0,5],h:160}),f=x=>x<0?0:4*(1-Math.cos(Math.PI*Math.min(x,4)/4))/2;
    return S.raster({xs:[1,2,3,4,5,6,7,8],ys:[4],xnaam:'',ynaam:''})+T(326,210,'tijd (uur)',{m:14,a:'end'})+S.graf(f,{k:GRIJS,s:1},0,4)+(s.v>0?S.graf(x=>f(x-3),{k:VAK},3,3+4*s.v):'')+bus(S.X(4*s.u),S.Y(f(4*s.u)),0)+(s.v>0?bus(S.X(3+4*s.v),S.Y(f(4*s.v)),2):'')+(s.m>0?stip(S,2,f(2),GRIJS,s.m)+stip(S,5,f(2),VAK,s.m)+pijl(S.X(2.2),S.Y(f(2)),S.X(4.8),S.Y(f(2)),{o:s.m})+T(S.X(3.5),S.Y(f(2))-9,'3 later',{m:15,k:BRUIN,o:s.m}):'');}}));
  function bus(x,y,k){return R(x-15,y-17,30,15,{k:k||'grijs',d:1.6})+R(x-11,y-14,6,5,{k:'#fff',d:1})+R(x-3,y-14,6,5,{k:'#fff',d:1})+R(x+5,y-14,6,5,{k:'#fff',d:1})+C(x-8,y-1,3.2,{k:INKT})+C(x+8,y-1,3.2,{k:INKT});}

  /* Een tekening op elastiek, vastgeprikt op de x-as. */
  zet('ft-elastiek',maak({naam:'Een grafiek op een elastische doek wordt omhoog getrokken; de punten op de x-as blijven vastgeprikt',hoog:216,scenes:[
    ['Teken een grafiek op een stuk elastiek. Prik het vast op de x-as.',{a:1}],
    ['Trek het elastiek uit tot het 2 keer zo hoog is. Hoogte 2 wordt hoogte 4.',{a:2}],
    ['De punten op de x-as gaan niet mee: 2 keer 0 is nog steeds 0. Opzij verandert er niets.',{a:2,p:1}]],
  teken:s=>{const S=stelsel({x:[0,8],y:[-1,5],h:180}),f=x=>2*Math.sin(Math.PI*x/8),top=s.a*2.2;
    return V([[S.X(0),S.Y(0)],[S.X(8),S.Y(0)],[S.X(8),S.Y(top)],[S.X(0),S.Y(top)]],{k:'licht',r:GRIJS,d:1.5,s:1})+S.raster({xs:[],ys:[2,4],xnaam:''})+S.graf(f,{k:GRIJS,s:1,d:2})+S.graf(x=>s.a*f(x),{k:VAK})+stip(S,4,s.a*2)+[0,8].map(x=>C(S.X(x),S.Y(0),6+3*(s.p||0),{k:GEEL})).join('')+pijl(S.X(7.4),S.Y(1),S.X(7.4),S.Y(Math.max(1.3,s.a*1.9)));}}));

  /* Een filmpje op dubbele snelheid: hetzelfde gebeurt in de helft van de tijd. */
  zet('ft-snel',maak({naam:'Een filmpje van een sprong wordt op dubbele snelheid afgespeeld; de sprong duurt half zo lang en is even hoog',hoog:236,scenes:[
    ['Een filmpje van een sprong. Na 4 tellen is de springer op het hoogste punt.',{k:1,x:4}],
    ['Speel het filmpje twee keer zo snel af. Alles gebeurt nu in de helft van de tijd.',{k:2,x:2}],
    ['Het hoogste punt komt al na 2 tellen, en is even hoog. De grafiek van f(2x) is dus smaller.',{k:2,x:2,m:1}]],
  teken:s=>{const S=stelsel({x:[0,9],y:[0,5],h:170}),f=x=>4*Math.sin(Math.PI*klem(x/8));
    return S.raster({xs:[2,4,8],ys:[4],xnaam:'tijd',ynaam:''})+S.graf(f,{k:GRIJS,s:1,d:2},0,8)+S.graf(x=>f(s.k*x),{k:VAK},0,8/s.k)+mens(S.X(s.x),S.Y(4)+2,2)+T(238,224,s.k>1.9?'2 × zo snel':'gewone snelheid',{k:VAK})+(s.m?pijl(S.X(3.9),S.Y(2.4),S.X(2.2),S.Y(2.4),{o:s.m})+T(S.X(4.1),S.Y(2.4)+5,'de helft',{m:15,k:BRUIN,a:'start',o:s.m}):'');}}));

  /* Twee stapels blokjes: eerst + 3 dan × 2, of eerst × 2 dan + 3. */
  zet('ft-stapel',maak({naam:'Twee stapels blokjes: eerst 3 erbij en dan verdubbelen geeft 8, eerst verdubbelen en dan 3 erbij geeft 5',hoog:236,scenes:[
    ['Twee stapels van 1 blokje.',{l:1,r:1,f:0}],
    ['Links leg je er eerst 3 bij: 4. Rechts verdubbel je eerst: 2.',{l:4,r:2,f:1}],
    ['Links verdubbel je nu alles, ook de 3 die erbij kwam: 8. Rechts leg je er nu 3 bij: 5.',{l:8,r:5,f:2}],
    ['Andere volgorde, andere uitkomst. Links zijn de 3 blokjes ook verdubbeld.',{f:3}]],
  teken:(s,i)=>{const b=(x,y,k)=>R(x-24,y-18,48,17,{k,d:1.4}),st=(x,n,kl)=>rij(8,j=>{const o=klem(n-j);return o>.02?`<g opacity="${o.toFixed(2)}">${b(x,196-j*18,kl(j))}</g>`:'';});
    return st(110,s.l,j=>j%4===0?1:2)+st(250,s.r,j=>j<2?1:2)+T(110,222,`${Math.round(s.l)}`,{m:20})+T(250,222,`${Math.round(s.r)}`,{m:20})+T(110,30,['1','+ 3','+ 3, dan × 2','(1 + 3) · 2'][i],{m:17,k:VAK})+T(250,30,['1','× 2','× 2, dan + 3','1 · 2 + 3'][i],{m:17,k:VAK});}}));

  /* Een touw van 1 meter in steeds kleinere stukjes knippen. */
  zet('ft-touw',maak({naam:'Een touw van 1 meter wordt in steeds kleinere stukken geknipt; het aantal stukken groeit snel',hoog:184,scenes:[
    ['Een touw van 1 meter. Knip stukken van een halve meter: 1 : 0,5 = 2 stukken.',{n:2}],
    ['Stukken van 0,1 meter: 1 : 0,1 = 10 stukken.',{n:10}],
    ['Stukken van 0,02 meter: al 50 stukken. Hoe kleiner het stukje, hoe groter de uitkomst.',{n:50}],
    ['En stukken van 0 meter? Dan ben je nooit klaar. Daarom bestaat 1 : 0 niet.',{n:50,z:1}]],
  teken:(s,i)=>{const n=[2,10,50,50][i],w=300/n;return s.z>.5?L(30,90,330,90,{k:ORANJE,d:12})+T(180,60,'stukjes van 0 meter: ?',{m:18})+T(180,150,'1 : 0 bestaat niet',{m:20,k:'#b3261e'})
      :rij(n,j=>L(30+j*w+(n>20?.8:3),90,30+(j+1)*w-(n>20?.8:3),90,{k:j%2?ORANJE:GEEL,d:n>20?9:11}).replace('stroke-linecap="round"','stroke-linecap="butt"'))+T(180,56,`stukjes van ${['0,5','0,1','0,02'][i]} meter`,{m:18})+T(180,150,`1 : ${['0,5','0,1','0,02'][i]} = ${n} stukjes`,{m:20,k:VAK});}}));

  /* Een taart delen met steeds meer mensen; er staat 1 taart per persoon vast. */
  zet('ft-taart',maak({naam:'Eén taart wordt onder steeds meer mensen verdeeld; ieders stuk wordt bijna niets',hoog:214,scenes:[
    ['Elk kind heeft al 1 taart. Samen delen ze nog 1 extra taart. Met 2 kinderen krijgt elk 1 + ½.',{n:2}],
    ['Met 8 kinderen krijgt elk 1 + ⅛ taart. Het extra stuk wordt kleiner.',{n:8}],
    ['Met 60 kinderen is het extra stuk bijna niets. Elk kind heeft bijna 1 taart.',{n:60}],
    ['Het wordt nooit precies 1. Er blijft altijd een kruimel over. De lijn y = 1 is de asymptoot.',{n:60,g:1}]],
  teken:(s,i)=>{const n=[2,8,60,60][i],h=360/n,B=globalThis.WisBeeld;
    if(s.g>.5){const S=stelsel({x:[0,12],y:[0,4],h:150});return S.raster({xs:[],ys:[1],xnaam:'',ynaam:''})+T(330,190,'aantal kinderen',{m:14,a:'end'})+L(S.X(0),S.Y(1),S.X(12),S.Y(1),{k:ORANJE,s:1})+S.graf(x=>1+1/x,{k:VAK},.34,12);}
    return C(100,104,58,{k:1})+T(100,111,'1',{m:26})+T(180,112,'+',{m:28})+C(260,104,58,{k:'#fff',r:GRIJS})+B.punt(260,104,58,90-h,90,{k:2})+T(180,200,`${n} kinderen: elk 1 + ${n===2?'½':n===8?'⅛':'1/60'}`,{m:18,k:VAK});}}));

  /* Twee machines: eerst schillen, dan persen. */
  zet('ft-fabriek',maak({naam:'Het getal 3 gaat eerst door machine g, die maakt er 7 van, en daarna door machine f, die maakt er 49 van',hoog:194,scenes:[
    ['Twee machines op een rij. Het getal 3 ligt klaar.',{x:0}],
    ['Eerst door g: keer 2, plus 1. Uit de machine komt 7.',{x:1}],
    ['Die 7 rolt door naar f: kwadraat. Er komt 49 uit.',{x:2}],
    ['f(g(3)) = 49. In de formule staat g binnenin, want g is het eerst aan de beurt.',{x:2,m:1}]],
  teken:(s,i)=>{const X=24+156*s.x,w=s.x<.5?'3':s.x<1.5?'7':'49';return L(6,122,354,122,{k:GRIJS,d:5})+C(X,102,17,{k:2})+T(X,108,w,{m:17})+[[64,'g','2x + 1'],[220,'f','x²']].map(([x,n,r])=>R(x,48,76,72,{k:'licht',o:1})+T(x+38,78,n,{m:24,k:VAK})+T(x+38,106,r,{m:17})).join('')+(s.m?T(180,168,'f( g( 3 ) ) = 49',{m:22,k:VAK,o:s.m}):T(180,168,['begin: 3','g(3) = 2 · 3 + 1 = 7','f(7) = 7² = 49',''][i],{m:18}));}}));

  /* Sok en schoen: uit gaat in omgekeerde volgorde. */
  zet('ft-schoen',maak({naam:'Sok aan en schoen aan; uittrekken gaat in omgekeerde volgorde, net als plus 6 en keer 2',hoog:210,scenes:[
    ['Aankleden: eerst je sok aan.',{s:1,h:0}],
    ['Daarna je schoen erover. Zo werkt f(x) = 2x + 6 ook: eerst keer 2, dan plus 6.',{h:1}],
    ['Uittrekken gaat andersom. Eerst moet de schoen uit: min 6.',{h:0}],
    ['Pas dan kan de sok uit: gedeeld door 2. De inverse is dus (x − 6)/2.',{s:0}]],
  teken:(s,i)=>{const voet=(dx,dy,k,o,g=0)=>`<g transform="translate(${dx} ${dy})"${o<.995?` opacity="${o.toFixed(2)}"`:''}><path d="M${60-g} ${20-g*2} H${100+g} V${88} Q${104+g} 104 ${132+g} 110 Q${158+g} 118 ${152+g} ${134+g} H${60-g} Z" fill="${k}" stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round"/></g>`,schoen=`<g transform="translate(${20+70*(1-s.h)} ${14-10*(1-s.h)})"${s.h<.995?` opacity="${s.h.toFixed(2)}"`:''}><path d="M54 92 H104 Q112 106 138 110 Q168 118 160 142 H52 Z" fill="#7795e8" stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round"/><path d="M52 142 H161 V150 H52 Z" fill="${INKT}"/></g>`;
    return voet(20,14,'#f6dfc8',1)+(s.s>.01?voet(20-60*(1-s.s),14-20*(1-s.s),'#f4b03c',s.s):'')+(s.h>.01?schoen:'')+T(272,60,['sok aan','schoen aan','schoen uit','sok uit'][i],{m:20})+T(272,104,['keer 2','plus 6','min 6','gedeeld door 2'][i],{m:20,k:VAK});}}));

  /* Papier vouwen langs de x-as: wat eronder zit, klapt omhoog. */
  zet('ft-vouw',maak({naam:'De lijn y = 2x − 6 wordt langs de x-as omgevouwen; het deel eronder klapt omhoog',hoog:222,scenes:[
    ['De lijn y = 2x − 6. Links van x = 3 ligt hij onder de x-as.',{q:0}],
    ['Vouw het papier langs de x-as. Het deel eronder klapt omhoog.',{q:1}],
    ['Zo ontstaat de knik bij x = 3. Alle hoogtes zijn nu 0 of meer.',{q:1,m:1}]],
  teken:s=>{const S=stelsel({x:[-1,7],y:[-8,8],h:190,ystap:2}),t=1-2*s.q;return V([[S.X(-1),S.Y(0)],[S.X(3),S.Y(0)],[S.X(3),S.Y(-8*t)],[S.X(-1),S.Y(-8*t)]],{k:'licht',r:GRIJS,d:1.2,o:s.m?.35:.9})+S.raster({xs:[1,5],ys:[-4,4]})+S.graf(x=>2*x-6,{k:VAK},3,7)+(s.q>.02?S.graf(x=>2*x-6,{k:GRIJS,s:1,d:2},-1,3):'')+S.graf(x=>t*(2*x-6),{k:ORANJE},-1,3)+stip(S,3,0,VAK)+(s.m?T(S.X(3)+4,S.Y(0)+34,'knik',{m:15}):'');}}));

  /* |x − 3| = 2: twee stappen lopen vanaf 3, naar links en naar rechts. */
  zet('ft-lopen',maak({naam:'Vanaf 3 op de getallenlijn loop je 2 naar rechts of 2 naar links; je komt uit op 5 of op 1',hoog:170,scenes:[
    ['|x − 3| is de afstand van x tot 3. Ga op 3 staan.',{r:0,l:0}],
    ['Welke getallen liggen op afstand 2? Loop 2 naar rechts: 5.',{r:2}],
    ['Maar je kunt ook 2 naar links lopen: 1. Ook die afstand is 2.',{l:2}],
    ['Dus |x − 3| = 2 heeft twee oplossingen: x = 1 of x = 5.',{r:2,l:2}]],
  teken:s=>{const X=v=>30+43*v;return L(16,108,348,108,{d:2.5})+rij(8,v=>L(X(v),102,X(v),114,{d:2})+T(X(v),134,v,{m:16}))+mens(X(3),98,0,s.r+s.l>0?.35:1)+(s.r>.05?pijl(X(3),46,X(3+s.r),46,{k:VAK})+mens(X(3+s.r),98,1):'')+(s.l>.05?pijl(X(3),46,X(3-s.l),46,{k:ORANJE})+mens(X(3-s.l),98,2):'')+(s.r>1.9?T(X(4),34,'2',{k:VAK}):'')+(s.l>1.9?T(X(2),34,'2',{k:ORANJE}):'');}}));

  /* 17 knikkers in rijen van 5: hetzelfde idee als delen met x. */
  zet('ft-knikkers',maak({naam:'17 knikkers in rijen van 5: 3 volle rijen en 2 knikkers over',hoog:226,scenes:[
    ['17 knikkers. Leg ze in rijen van 5.',{n:17,k:0}],
    ['Er passen 3 volle rijen in. Dat is het quotiënt.',{k:1}],
    ['Er blijven 2 knikkers over. Dat is de rest. Dus 17 = 5 · 3 + 2.',{k:2}],
    ['Met x gaat het net zo: x² + 5x + 7 = (x + 2)(x + 3) + 1. Het quotiënt is x + 3, de rest is 1.',{k:3}]],
  teken:(s,i)=>i===3?T(180,60,'17 = 5 · 3 + 2',{m:22})+T(180,120,'x² + 5x + 7',{m:22})+T(180,152,'= (x + 2)(x + 3) + 1',{m:22,k:VAK})+T(180,196,'deler · quotiënt + rest',{m:17,k:BRUIN})
    :rij(17,j=>{const r=Math.floor(j/5),k=j%5;return C(80+34*k,28+34*r+(r===3?12:0),13,{k:r===3?(i===2?2:0):(i>=1?1:0)});})+(i>=1?T(268,66,'3 rijen',{m:18,k:VAK,a:'start'}):'')+(i===2?T(160,147,'rest 2',{m:18,k:BRUIN,a:'start'}):'')+(i===2?T(180,206,'17 = 5 · 3 + 2',{m:20}):'')}));

  /* De rest gedeeld door de noemer: het verschil met de lijn wordt steeds kleiner. */
  zet('ft-kier',maak({naam:'De kier tussen de grafiek en de lijn y = x + 3 wordt naar rechts steeds kleiner',hoog:236,scenes:[
    ['De grafiek is x + 3 met nog een stukje erbij: 1 gedeeld door x + 2. Bij x = −1 is dat stukje 1.',{x:-1}],
    ['Ga naar x = 0. Het stukje is nog maar 1 : 2 = 0,5.',{x:0}],
    ['Bij x = 3 is het 1 : 5 = 0,2. De kier met de lijn wordt smaller.',{x:3}],
    ['Bij x = 98 is het 1 : 100 = 0,01. Je ziet het verschil niet meer. De lijn is een scheve asymptoot.',{x:4.6}]],
  teken:(s,i)=>{const S=stelsel({x:[-2,5],y:[0,9],h:170}),g=x=>x+3+1/(x+2);return S.raster({xs:[-1,3],ys:[6]})+S.graf(x=>x+3,{k:ORANJE,s:1})+S.graf(g,{k:VAK},-1.85,5)+(i===3?T(S.X(4),S.Y(1),'x = 98 →',{m:15}):L(S.X(s.x),S.Y(s.x+3),S.X(s.x),S.Y(g(s.x)),{k:INKT,d:6}))+T(180,226,['kier bij x = −1: 1','kier bij x = 0: 0,5','kier bij x = 3: 0,2','kier bij x = 98: 0,01'][i],{m:18,k:BRUIN});}}));
  return {};
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'domein':{
    snap:`<p>Denk aan een <b>poortje</b> bij de ingang. Een getal mag alleen naar binnen als de som daarna kan. Probeer een paar getallen uit. Zo ontdek je waar de grens ligt.</p><div data-uh-anim="ft-poort"></div><p>Bij een breuk staat er ook zo'n poortje: daar mag de noemer geen 0 worden.</p>`},
  'bereik':{
    snap:`<p>Bij het domein kijk je van links naar rechts. Bij het bereik kijk je van onder naar boven. Zie het als een <b>schaduw</b> van de grafiek op de y-as.</p><div data-uh-anim="ft-schaduw"></div><p>Let op een top: die kan lager of hoger liggen dan de eindpunten.</p>`},
  'interval':{geen:'alleen een schrijfwijze; de grafiek toont het dichte en het open rondje'},
  'verschuiven':{
    snap:`<p>Waarom schuift x <b>−</b> 3 naar rechts? Denk aan twee bussen met dezelfde rit. De tweede vertrekt later.</p><div data-uh-anim="ft-later"></div><p>Je kunt het ook narekenen. Bij (x − 3)² komt er 0 uit als x = 3. Daar ligt dus de top.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar oefen je de top van een verschoven parabool.'}]},
  'rek-hoog':{
    snap:`<p>Stel je voor dat de grafiek op <b>elastiek</b> staat. Je prikt het vast op de x-as en trekt het omhoog.</p><div data-uh-anim="ft-elastiek"></div><p>Alleen de hoogte verandert. Een punt (x, y) wordt (x, 2y).</p>`},
  'rek-breed':{
    snap:`<p>Keer 2, en toch smaller? Denk aan een <b>filmpje</b> dat je twee keer zo snel afspeelt. Alles gebeurt eerder.</p><div data-uh-anim="ft-snel"></div><p>Voor dezelfde hoogte heb je maar de helft van x nodig.</p>`,
    meer:`<p>Bij √x kun je opzij rekken ook zien als omhoog rekken. Want √(4x) = √4 · √x = <b>2√x</b>. Vier keer zo snel is hier hetzelfde als twee keer zo hoog.</p><p>Bij x² werkt dat ook: (2x)² = 4x². Bij de meeste functies kan het niet. Bij een golf bijvoorbeeld maakt opzij rekken de golven langer, maar nooit hoger.</p>`},
  'volgorde':{
    snap:`<p>Neem in plaats van een formule een stapel <b>blokjes</b>. Leg er 3 bij en verdubbel. Of verdubbel eerst en leg er dan 3 bij.</p><div data-uh-anim="ft-stapel"></div><p>Bij een formule gaat het net zo. Zet er in gedachten haakjes omheen voordat je vermenigvuldigt: 2 · (x² + 3).</p>`,
    meer:`<p>Soms maakt de volgorde <b>niet</b> uit. Verschuif 3 naar rechts en 2 omhoog, of andersom: je komt op dezelfde plek uit. De ene stap verandert alleen x, de andere alleen y.</p><p>De volgorde telt pas als twee stappen dezelfde coördinaat veranderen. Dus bij omhoog schuiven en omhoog rekken, en bij opzij schuiven en opzij rekken.</p>`},
  'verticaal':{
    snap:`<p>Waarom wordt de uitkomst zo groot als je door iets kleins deelt? Knip een <b>touw</b> van 1 meter in steeds kleinere stukjes.</p><div data-uh-anim="ft-touw"></div><p>Vlak naast x = 3 is x − 3 heel klein. Dan schiet de grafiek omhoog of omlaag.</p>`,
    meer:`<p>Is de noemer 0, dan is er niet altijd een asymptoot. Kijk naar (x² − 4)/(x − 2). Bij x = 2 zijn teller én noemer 0.</p><p>De teller is (x − 2)(x + 2). Voor elke andere x blijft dus gewoon x + 2 over. De grafiek is een rechte lijn met één <b>gat</b> bij (2, 4). Zo'n gat heet een <b>perforatie</b>.</p>`},
  'horizontaal':{
    snap:`<p>Hoe kan een grafiek steeds dichterbij komen en er toch nooit zijn? Denk aan een <b>taart</b> die je met steeds meer kinderen deelt.</p><div data-uh-anim="ft-taart"></div><p>Zo wordt ook 2/(x − 3) bijna 0 als x heel groot is.</p>`},
  'samengesteld':{
    snap:`<p>Zie elke functie als een <b>machine</b>. Wat uit de eerste komt, gaat de tweede in. De machine die binnen de haakjes staat, is het eerst aan de beurt.</p><div data-uh-anim="ft-fabriek"></div><p>Wissel je de machines om, dan krijg je iets anders: g(f(3)) = 2 · 9 + 1 = 19.</p>`},
  'inverse':{
    snap:`<p>De inverse is de <b>terugweg</b>. Gaat f van 1 naar 8, dan gaat f⁻¹ van 8 terug naar 1. Schrijf een paar punten van f op en wissel de twee getallen om:</p><table><tbody><tr><th>f</th><td>(0, 6)</td><td>(1, 8)</td><td>(2, 10)</td></tr><tr><th>f⁻¹</th><td>(6, 0)</td><td>(8, 1)</td><td>(10, 2)</td></tr></tbody></table><p>Wat opzij stond, staat nu omhoog. Daarom is het een spiegelbeeld in y = x.</p>`,
    meer:`<p>Niet elke functie heeft een inverse. Bij f(x) = x² geven 3 en −3 allebei 9. Ga je terug vanaf 9, dan weet je niet waar je vandaan kwam.</p><p>De oplossing: gebruik alleen x ≥ 0. Dan hoort bij 9 alleen 3, en is de inverse √x. Daarom is een wortel ook altijd 0 of meer.</p>`},
  'inverse-formule':{
    snap:`<p>Iets ongedaan maken doe je in <b>omgekeerde volgorde</b>. Net als bij je sokken en schoenen.</p><div data-uh-anim="ft-schoen"></div><p>Controleer met een getal: f(1) = 8 en (8 − 6)/2 = 1. Je bent terug waar je begon.</p>`},
  'knik':{
    snap:`<p>De strepen maken van een negatief getal een positief getal. In de grafiek is dat <b>vouwen</b>: alles onder de x-as klapt omhoog.</p><div data-uh-anim="ft-vouw"></div><p>Het deel dat al boven de x-as lag, blijft gewoon liggen.</p>`},
  'abs-vergelijking':{
    snap:`<p>Waarom twee oplossingen? |x − 3| is een <b>afstand</b>: hoe ver ligt x van 3? Vanaf 3 kun je twee kanten op.</p><div data-uh-anim="ft-lopen"></div><p>Bij |x − 3| = −2 is er geen oplossing. Een afstand is nooit negatief.</p>`},
  'staartdeling':{
    snap:`<p>Delen met x werkt net als delen met gewone getallen. Je kijkt hoe vaak iets past en wat er <b>overblijft</b>.</p><div data-uh-anim="ft-knikkers"></div><p>Zo kun je elke staartdeling nakijken: deler keer quotiënt, plus de rest.</p>`,
    voorkennis:[{naar:'herleidlab.html',tekst:'Herleiden',waarom:'Bij het nakijken werk je haakjes weg.'}]},
  'scheef':{
    snap:`<p>De grafiek is de lijn y = x + 3 met een klein beetje erbij. Dat beetje is de rest gedeeld door x + 2. Kijk hoe de <b>kier</b> tussen de grafiek en de lijn verandert.</p><div data-uh-anim="ft-kier"></div>`},
  'reststelling':{
    snap:`<p>Waarom vind je de rest door p in te vullen? Kijk naar 'deler keer quotiënt plus rest':</p><p>x² + 5x + 7 = (x + 2)(x + 3) + 1.</p><p>Vul x = −2 in. Dan is x + 2 gelijk aan 0. Het hele stuk met haakjes valt weg. Alleen de <b>rest</b> blijft over: 4 − 10 + 7 = 1.</p>`,
    meer:`<p>Hoe vind je zelf de eerste oplossing van x³ − 7x + 6 = 0? Zijn alle getallen heel, dan deelt elke hele oplossing het <b>laatste getal</b>. Hier is dat 6.</p><p>Je hoeft dus alleen 1, 2, 3 en 6 te proberen, met plus en met min. Bij x = 1 krijg je 1 − 7 + 6 = 0: raak.</p>`},
  'fout-teken':{geen:'fout en goed staan naast elkaar; de hulp staat bij Verschuiven'},
  'fout-rek':{geen:'fout en goed staan naast elkaar; de hulp staat bij Opzij rekken'},
  'fout-inverse':{geen:'fout en goed staan naast elkaar; de hulp staat bij De formule van de inverse'},
  vervolg: [
    { naar: 'goniometrische-functies.html', tekst: 'Goniometrische functies', waarom: 'Daar verschuif en rek je sinusgrafieken.' },
    { naar: 'logaritmen.html', tekst: 'Logaritmen en het getal e', waarom: 'Daar werk je met de logaritme en haar grafiek.' },
    { naar: 'differentieren.html', tekst: 'Differentiëren', waarom: 'Daar bereken je hoe steil een grafiek is.' }
  ]
};
