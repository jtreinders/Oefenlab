/* Optimaliseren met voorwaarden: hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties via WisBeeld.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. OVANIM geeft de getallen van de voorbeelden terug voor bronnen/tests/optimaliseren-voorwaarden.test.mjs */
const OVANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,pijl,rij,pk,klem,glad,mens,VAK,INKT,BRUIN}=WisBeeld,GRIJS='#8a94a6',GEBIED='#cfe0f7',X={};
  const n1=x=>(Math.round(x*10)/10).toString().replace('.',',').replace('-','−'),fun=(f,a,b,n=60)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
  /* Assenkruis met schaal e: geeft een functie van (x, y) naar het beeld. */
  const as=(x0,y0,e,bx,by)=>({p:(x,y)=>[x0+x*e,y0-y*e],s:L(x0-6,y0,x0+bx*e,y0,{d:2})+L(x0,y0+6,x0,y0-by*e,{d:2})+T(x0+bx*e+10,y0+5,'x')+T(x0,y0-by*e-6,'y')});

  X.planken={k:3,b:4,som:26,max:40,extra:[2,6,34,3,7,41]};
  zet('ov-planken',maak({naam:'Een stapel van 40 planken wordt verdeeld over krukken en banken',hoog:206,scenes:[
    ['Op de stapel liggen 40 planken. Er is nog niets gemaakt.',{n:0}],
    ['Maak 3 krukken van 2 planken. Er zijn 6 planken gebruikt.',{n:6}],
    ['Maak er 4 banken van 5 planken bij. Nu zijn het 26 planken. Dat mag.',{n:26}],
    ['Tot en met 40 kan het. Een plan met 41 planken past niet meer.',{n:40}]],
  teken:(s,f)=>rij(40,i=>{const o=i<s.n-.5;return R(20+(i%10)*32,20+Math.floor(i/10)*30,28,20,{k:o?(i<6?1:i<26?2:'grijs'):'#fff',d:1.5});})+T(180,168,`gebruikt: ${Math.round(s.n)}`,{m:20,k:VAK})+T(180,194,f===0?'':f===1?'2 · 3 = 6':f===2?'2 · 3 + 5 · 4 = 26':'2x + 5y ≤ 40',{m:18,k:BRUIN})}));

  X.lift={max:6};
  zet('ov-lift',maak({naam:'Een lift voor hoogstens 6 personen: met 4 en met 6 gaat hij, met 7 niet',hoog:200,scenes:[
    ['Op de lift staat: hoogstens 6 personen. Er staan er 4 in. Dat mag.',{n:4}],
    ['Er komen er 2 bij. Nu zijn het er precies 6. Dat mag ook.',{n:6}],
    ['Nummer 7 stapt in. Dat is te veel. De lift gaat niet.',{n:7}]],
  teken:(s,f)=>R(60,30,170,140,{k:'licht',d:4})+rij(7,i=>i<s.n-.02?mens(82+(i%4)*42,98+Math.floor(i/4)*56,i<6?1:2,klem(s.n-i)):'')+T(296,84,Math.round(s.n),{m:34,k:VAK})+T(296,112,'personen')+T(296,148,f<2?'✓ mag':'✗ mag niet',{m:18,k:BRUIN})}));

  X.min={x:-3,y:14};
  zet('ov-min',maak({naam:'Een planner zonder regel voor nul kiest min 3 krukken; met de regel erbij niet',hoog:196,scenes:[
    ['Een computer krijgt alleen: x + y ≤ 11. Hij mag alles kiezen wat klopt.',{x:4}],
    ['Hij kiest −3 krukken en 14 banken. Samen 11, dus voor hem klopt het.',{x:-3}],
    ['Zet er een muur bij nul. Links daarvan kan hij niet meer komen: x ≥ 0.',{x:0}]],
  teken:(s,f)=>{const x=v=>150+v*24;return L(30,110,340,110)+rij(13,i=>{const v=i-4;return L(x(v),104,x(v),116,{d:1.6})+(v%2===0?T(x(v),138,String(v).replace('-','−')):'');})+(f===2?R(x(0)-14,40,8,82,{k:'grijs'}):'')+pijl(x(s.x),62,x(s.x),96,{k:VAK,d:4})+T(x(s.x),50,'x',{m:20,k:VAK})+T(180,176,f===0?'4 + 7 = 11':f===1?'−3 + 14 = 11':'0 + 11 = 11',{m:18,k:BRUIN});}}));

  X.hek={a:1,b:2,c:8};
  zet('ov-hek',maak({naam:'Een hek verdeelt een wei; een schaap op een punt laat zien welke kant goed is',hoog:236,scenes:[
    ['De grens x + 2y = 8 is een hek. Aan welke kant ligt de goede wei?',{o:0,x:0,y:0,z:0}],
    ['Zet een schaap op (0, 0). Daar is x + 2y gelijk aan 0. Dat is hoogstens 8.',{z:1}],
    ['Het schaap staat goed. Dus de hele wei aan zijn kant van het hek is goed.',{o:1}],
    ['Loop naar (6, 4), over het hek. Daar is het 14. Die kant is fout.',{x:6,y:4}]],
  teken:s=>{const a=as(40,196,30,9.2,5.8),q=a.p(s.x,s.y),v=s.x+2*s.y;return V([a.p(0,0),a.p(8,0),a.p(0,4)],{k:GEBIED,r:false,o:s.o})+a.s+L(...a.p(-.4,4.2),...a.p(9,-.5),{k:VAK,d:4})+rij(9,i=>{const [x,y]=a.p(i,4-i/2);return L(x,y+7,x,y-11,{k:BRUIN,d:4});})+(s.z>.02?C(q[0],q[1]-6,11,{k:'#fff',o:s.z})+C(q[0]+11,q[1]-11,6,{k:'grijs',o:s.z})+T(q[0]+22,q[1]-22,n1(v),{m:20,k:BRUIN,a:'start',o:s.z}):'')+T(64,26,'x + 2y ≤ 8',{m:18,k:VAK,a:'start'});}}));

  X.lagen=[[1,1,6],[1,3,9]];
  zet('ov-lagen',maak({naam:'Twee doorzichtige vellen over elkaar: alleen waar ze allebei liggen is het goed',hoog:236,scenes:[
    ['Leg een blauw vel op alle punten waar x + y ≤ 6 klopt.',{a:1,b:0,c:0}],
    ['Leg een oranje vel op alle punten waar x + 3y ≤ 9 klopt.',{b:1}],
    ['Waar de vellen over elkaar liggen, klopt alles. Dat is het toegestane gebied.',{c:1}]],
  teken:s=>{const a=as(40,196,29,9.7,6.3),u=(1-s.a)*40;return V([a.p(0,0),a.p(6,0),a.p(0,6)].map(([x,y])=>[x+u,y]),{k:1,o:.75*s.a,d:1.5})+V([a.p(0,0),a.p(9,0),a.p(0,3)],{k:2,o:.6*s.b,d:1.5})+(s.c>0?V([a.p(0,0),a.p(6,0),a.p(4.5,1.5),a.p(0,3)],{k:GEBIED,d:4,o:s.c})+T(...a.p(2.4,.9),'allebei',{m:18,o:s.c}):'')+a.s+T(...a.p(1.6,5.3),'x + y ≤ 6',{a:'start',k:VAK})+T(...a.p(6,1.7),'x + 3y ≤ 9',{a:'start',k:BRUIN,o:s.b});}}));

  X.balans={een:[1,2,8],twee:[1,1,5]};
  zet('ov-weg',maak({naam:'Twee zakken met dezelfde appel; het verschil is precies één peer',hoog:206,scenes:[
    ['Zak 1: een appel (x) en twee peren (y) kosten samen 8 euro.',{n:0}],
    ['Zak 2: een appel en één peer kosten samen 5 euro.',{n:1}],
    ['Streep weg wat gelijk is. Het verschil is één peer: 8 − 5 = 3. Dus y = 3.',{n:2}],
    ['Vul in bij zak 2: x + 3 = 5. Dus x = 2.',{n:3}]],
  teken:(s,f)=>{const w=o=>1-.8*o,h=klem(s.n-1),ap=(x,y,o)=>C(x,y,18,{k:1,o})+T(x,y+6,'x',{o}),pe=(x,y,o)=>C(x,y,18,{k:2,o})+T(x,y+6,'y',{o});return ap(60,56,w(h))+pe(116,56,w(h))+pe(172,56,1)+T(250,64,'= 8',{m:22})+(s.n>.02?ap(60,120,w(h)*klem(s.n))+pe(116,120,w(h)*klem(s.n))+T(250,128,'= 5',{m:22,o:klem(s.n)}):'')+(f>1?T(180,184,f===2?'y = 8 − 5 = 3':'x = 5 − 3 = 2',{m:22,k:VAK}):'');}}));

  X.wandel={hoeken:[[0,0],[0,4],[4,2],[5,0]],z:[2,3],w:[0,12,14,10]};
  zet('ov-wandel',maak({naam:'Een wandelaar loopt langs de rand van het gebied; Z stijgt tot een hoek en daalt dan',hoog:246,scenes:[
    ['Loop langs de rand. Begin in (0, 0). Daar is Z = 2x + 3y = 0.',{t:0}],
    ['Op de eerste zijde stijgt Z steeds even hard, tot de hoek: 12.',{t:1}],
    ['Op de volgende zijde stijgt Z door tot de volgende hoek: 14.',{t:2}],
    ['Nu daalt Z. Op een rechte zijde keert Z nooit halverwege om. Dus het beste ligt in een hoek.',{t:3}]],
  teken:s=>{const a=as(36,200,34,6.4,5),H=X.wandel.hoeken,i=Math.min(2,Math.floor(s.t)),u=s.t-i,q=[0,1].map(k=>H[i][k]+(H[i+1][k]-H[i][k])*u),p=a.p(...q),z=2*q[0]+3*q[1];return V(H.map(h=>a.p(...h)),{k:GEBIED,d:3})+a.s+H.map((h,k)=>C(...a.p(...h),5,{k:'#fff'})).join('')+C(...p,9,{k:2})+R(300,40+140*(1-z/15),24,140*z/15,{k:2,r:false})+R(300,40,24,140,{k:'none'})+T(312,204,`Z = ${n1(z)}`,{m:18,k:BRUIN});}}));

  X.lineaal={con:[[1,2,8],[1,1,5]],hoeken:[[0,0],[0,4],[2,3],[5,0]],z:[2,3],w:13};
  const LINI=(a,z)=>{const p=a.p(-.6,(z+1.2)/3),q=a.p((z+1.5)/2,-.5);return L(...p,...q,{k:BRUIN,d:9,o:.35})+L(...p,...q,{k:BRUIN,d:2.5});};
  zet('ov-lineaal',maak({naam:'Een lineaal schuift evenwijdig over het gebied tot hij alleen nog één hoek raakt',hoog:240,scenes:[
    ['Leg een lineaal op de lijn 2x + 3y = 6. Overal langs de lineaal is Z = 6.',{z:6}],
    ['Schuif hem op zonder te draaien. Bij Z = 10 ligt hij nog over het gebied.',{z:10}],
    ['Bij Z = 13 raakt hij alleen nog de hoek (2, 3). Dat is het beste punt.',{z:13}],
    ['Verder schuiven kan wel, maar bij Z = 16 is er geen enkel plan dat mag.',{z:16}]],
  teken:s=>{const a=as(40,206,34,8,5.4);return V(X.lineaal.hoeken.map(h=>a.p(...h)),{k:GEBIED,d:3})+a.s+LINI(a,s.z)+C(...a.p(2,3),6,{k:Math.abs(s.z-13)<.3?2:'#fff'})+T(316,60,`Z = ${n1(s.z)}`,{m:20,k:BRUIN});}}));

  X.plat={hoeken:[[0,0],[0,4],[4,2],[5,0]],draai:[[3,2],[2,2],[1,2]]};
  zet('ov-plat',maak({naam:'Een lineaal om een hoek van het gebied draait tot hij plat op een zijde ligt',hoog:232,scenes:[
    ['De lineaal voor Z = x + y raakt het gebied alleen in de hoek (4, 2).',{r:1}],
    ['Verander de opbrengst naar Z = 2x + 3y. De lineaal draait om de hoek.',{r:.667}],
    ['Bij Z = x + 2y ligt hij plat op een zijde. Elk punt van die zijde is nu even goed.',{r:.5}],
    ['Bij Z = x + 3y raakt hij alleen nog de andere hoek: (0, 4).',{r:.333}]],
  teken:s=>{const a=as(36,200,38,6.6,4.7),h=s.r>=.5?[4,2]:[0,4],y=x=>h[1]-s.r*(x-h[0]),p=[-.4,y(-.4)],q=[7.4,y(7.4)];if(p[1]>5){p[1]=5;p[0]=h[0]-(5-h[1])/s.r;}if(q[1]<-.5){q[1]=-.5;q[0]=h[0]+(h[1]+.5)/s.r;}return V(X.plat.hoeken.map(k=>a.p(...k)),{k:GEBIED,d:3})+a.s+L(...a.p(...p),...a.p(...q),{k:BRUIN,d:9,o:.35})+L(...a.p(...p),...a.p(...q),{k:BRUIN,d:2.5})+C(...a.p(4,2),6,{k:s.r>=.499?2:'#fff'})+C(...a.p(0,4),6,{k:s.r<=.501?2:'#fff'});}}));

  X.kruk={plan:[2.5,2.5]};
  zet('ov-halvekruk',maak({naam:'Twee hele krukken en een halve; de halve kun je niet verkopen',hoog:190,scenes:[
    ['Het beste hoekpunt zegt: maak 2,5 krukken. Twee hele krukken kun je verkopen.',{h:0}],
    ['De halve kruk valt om. Die koopt niemand.',{h:1}],
    ['Drie krukken dan? Daarvoor zijn er niet genoeg planken. Zoek dus tussen de gehele plannen.',{d:1}]],
  teken:(s,f)=>{const kr=(x,y=130,o=1)=>R(x-28,y-60,56,10,{k:1,o})+L(x-20,y-50,x-24,y,{d:5,o})+L(x+20,y-50,x+24,y,{d:5,o}),u=s.h;return L(20,132,340,132,{k:GRIJS})+kr(76)+kr(166)+(s.d>0?kr(266,130,s.d*.35):'')+(f<2?`<g transform="rotate(${(68*u).toFixed(1)} 246 130)">${R(238,70,28,10,{k:2})+L(246,80,242,130,{d:5})}</g>`:'')+T(121,168,'2 hele',{k:VAK,m:18})+T(262,168,f<2?'een halve':'te veel hout',{k:BRUIN,m:18});}}));

  X.bord={min:140,max:120};
  zet('ov-attractie',maak({naam:'Een attractie met twee borden die elkaar uitsluiten: niemand mag erin',hoog:236,scenes:[
    ['Bij een attractie hangt een bord: minstens 140 cm lang.',{a:1,b:0}],
    ['Er hangt nog een bord bij: hoogstens 120 cm lang.',{b:1}],
    ['Iemand van 110 is te klein, iemand van 150 te groot. 130 is voor allebei fout. Niemand mag erin.',{c:1}]],
  teken:s=>{const y=h=>206-(h-60)*1.75,wie=[[110,190],[130,250],[150,310]];return L(20,206,340,206,{k:GRIJS})+L(30,y(140),330,y(140),{k:VAK,d:3,o:s.a})+T(34,y(140)-8,'minstens 140',{a:'start',k:VAK,o:s.a})+L(30,y(120),330,y(120),{k:BRUIN,d:3,s:1,o:s.b})+T(34,y(120)+20,'hoogstens 120',{a:'start',k:BRUIN,o:s.b})+wie.map(([h,x])=>{const t=y(h);return C(x,t+13,13,{k:3,o:.35+.65*(s.c||0)})+R(x-11,t+27,22,206-t-27,{k:3,o:.35+.65*(s.c||0)})+(s.c>0?T(x,226,`✗ ${h}`,{o:s.c}):'');}).join('');}}));

  X.cirkel={som:10,stand:[1,3,5]};
  zet('ov-boog',maak({naam:'Een punt schuift over de middellijn van een halve cirkel; de hoogte haalt de straal pas in het midden',hoog:232,scenes:[
    ['Leg a = 1 en b = 9 achter elkaar. De straal is de helft van 10. Dat is 5. De hoogte is 3.',{a:1}],
    ['Schuif het punt. De straal blijft 5. De hoogte wordt groter.',{a:3}],
    ['In het midden is a = b = 5. Nu is de hoogte ook 5. Hoger kan niet.',{a:5}]],
  teken:s=>{const e=30,x0=30,y=178,px=x0+s.a*e,h=Math.sqrt(s.a*(10-s.a));return boog(180,y,150,0,180,{d:3})+L(x0,y,px,y,{k:VAK,d:7})+L(px,y,330,y,{k:'#f4b03c',d:7})+L(180,y,180,y-150,{k:VAK,d:2.5,s:1})+L(px,y,px,y-h*e,{k:BRUIN,d:5})+T(180,18,'straal 5',{k:VAK})+T(px+9,y-h*e/2,n1(h),{k:BRUIN,m:20,a:'start'})+T(Math.max(44,(x0+px)/2),y+24,`a = ${n1(s.a)}`,{k:VAK})+T((px+330)/2,y+24,`b = ${n1(10-s.a)}`,{k:BRUIN});}}));

  X.tegels={a:5,b:2};
  zet('ov-tegels',maak({naam:'Vier tegels van 5 bij 2 passen in een vierkant van 7 bij 7; in het midden blijft een gat over',hoog:236,scenes:[
    ['Neem een vierkant met zijde a + b. Hier is dat 5 + 2 = 7.',{n:0}],
    ['Leg er vier tegels van a bij b in. Samen hebben ze oppervlakte 4ab = 40.',{n:4}],
    ['In het midden blijft een gat van 3 bij 3 over. Dus (a + b)² is groter dan 4ab.',{g:1}]],
  teken:s=>{const e=28,x=34,y=24,t=[[0,0,5,2],[5,0,2,5],[2,5,5,2],[0,2,2,5]];return R(x,y,7*e,7*e,{k:'#fff',d:3})+t.map(([a,b,w,h],i)=>{const o=klem(s.n-i);return o>0?R(x+a*e,y+b*e,w*e,h*e,{k:i%2?2:1,o})+T(x+(a+w/2)*e,y+(b+h/2)*e+6,'ab',{o}):'';}).join('')+(s.g>0?T(x+3.5*e,y+3.5*e+6,'gat',{m:18,k:BRUIN,o:s.g}):'')+T(x-8,y+3.5*e,'7',{a:'end',m:18})+T(294,110,`4 · 10 = 40`,{o:klem(s.n-3)})+T(294,140,'7² = 49',{o:s.g||0,k:VAK});}}));

  X.touw={lengte:20,vormen:[[9,1],[7,3],[5,5]]};
  zet('ov-touw',maak({naam:'Hetzelfde touw van 20 meter om drie velden: het vierkant is het grootst',hoog:214,scenes:[
    ['Leg een touw van 20 meter om een smal veld van 9 bij 1. Oppervlakte 9.',{b:9}],
    ['Hetzelfde touw om een veld van 7 bij 3. Oppervlakte 21.',{b:7}],
    ['Maak er een vierkant van: 5 bij 5. Oppervlakte 25. Meer lukt niet met dit touw.',{b:5}]],
  teken:s=>{const e=28,h=10-s.b;return R(180-s.b*e/2,100-h*e/2,s.b*e,h*e,{k:'licht',r:BRUIN,d:6})+T(180,107,n1(s.b*h),{m:19,k:VAK})+T(180,204,`${n1(s.b)} bij ${n1(h)}`,{m:18,k:BRUIN})+T(180,17,'touw: 20 m');}}));

  X.deeg={opp:16,vormen:[[8,2],[4,4],[2,8]]};
  zet('ov-deeg',maak({naam:'Een lap deeg van 16 wordt gerekt en gedrukt; als vierkant heeft hij de kortste rand',hoog:236,scenes:[
    ['Rol een lap deeg uit van 8 bij 2. De oppervlakte is 16. Lengte plus breedte is 10.',{b:8}],
    ['Druk hem in tot 4 bij 4. Nog steeds 16. Lengte plus breedte is nu maar 8.',{b:4}],
    ['Rek hem de andere kant op: 2 bij 8. Lengte plus breedte is weer 10.',{b:2}]],
  teken:s=>{const e=23,h=16/s.b;return R(140-s.b*e/2,118-h*e/2,s.b*e,h*e,{k:2,d:3})+T(140,125,'16',{m:22})+T(296,100,n1(s.b)+' + '+n1(h),{m:18})+T(296,132,`= ${n1(s.b+h)}`,{m:26,k:VAK});}}));

  X.schaduw={r:4,hoek:[80,40,0]};
  zet('ov-schaduw',maak({naam:'Een stok van 4 draait boven de grond; de schaduw wordt nooit langer dan de stok',hoog:226,scenes:[
    ['Houd een stok van 4 bijna rechtop. De zon staat recht boven. De schaduw is kort.',{h:80}],
    ['Laat de stok zakken. De schaduw wordt langer.',{h:40}],
    ['Ligt de stok plat, dan is de schaduw 4. Even lang als de stok. Langer kan niet.',{h:0}]],
  teken:s=>{const q=pk(105,160,140,s.h);return rij(5,i=>L(85+i*45,2,85+i*45,13,{k:'#f4b03c',d:4}))+L(30,176,340,176,{k:GRIJS})+L(105,176,q[0],176,{k:BRUIN,d:9})+L(q[0],q[1],q[0],170,{k:GRIJS,d:1.5,s:1})+L(105,160,q[0],q[1],{k:VAK,d:6})+C(105,160,6,{k:'#fff'})+T(180,212,`schaduw ${n1(4*Math.cos(s.h*Math.PI/180))}`,{m:18,k:BRUIN})+T((105+q[0])/2-12,(160+q[1])/2-10,'4',{m:18,k:VAK,a:'end'});}}));

  X.omweg={recht:7,via:[4,5]};
  zet('ov-omweg',maak({naam:'Van huis naar school rechtdoor of via de bakker; via de bakker is altijd langer',hoog:216,scenes:[
    ['Van huis naar school is het rechtdoor 7 kilometer.',{h:1}],
    ['Ga je via de bakker, dan loop je 4 en 5. Samen 9. Dat is een omweg.',{o:1}],
    ['Ligt de bakker precies op de rechte weg, dan is er geen omweg: 3 + 4 = 7. Dan is het ook geen driehoek.',{h:0}]],
  teken:(s,f)=>{const e=40,H=[40,166],S=[320,166],bx=(49+16-25)/14,by=Math.sqrt(16-bx*bx),v=1-s.h,B=[40+e*(bx+(3-bx)*v),166-e*by*s.h],o=s.o||0;return L(...H,...S,{k:VAK,d:6})+(o>0?L(...H,...B,{k:BRUIN,d:4,o,s:1})+L(...B,...S,{k:BRUIN,d:4,o,s:1})+C(...B,9,{k:2,o})+T(B[0],B[1]-16,'bakker',{o})+(f===1?T((H[0]+B[0])/2-10,(H[1]+B[1])/2-4,'4',{k:BRUIN,m:18,a:'end'})+T((S[0]+B[0])/2+10,(S[1]+B[1])/2-4,'5',{k:BRUIN,m:18,a:'start'}):v>.98?T(100,152,'3',{k:BRUIN,m:18})+T(240,152,'4',{k:BRUIN,m:18}):''):'')+C(...H,9,{k:1})+C(...S,9,{k:1})+T(44,196,'huis')+T(312,196,'school')+T(200,190,'7',{k:VAK,m:18});}}));

  X.berg={hoogte:[2,3,4],top:4};
  zet('ov-berg',maak({naam:'Een pad langs een heuvel; het hoogste punt van het pad raakt een hoogtelijn',hoog:236,scenes:[
    ['Dit is een kaart van een heuvel. Op een hoogtelijn is het overal even hoog.',{w:0,t:.12}],
    ['Je loopt over een recht pad. Je snijdt hoogtelijn 20. Je bent dus nog aan het stijgen.',{w:1,t:.324}],
    ['In het hoogste punt van het pad snijd je geen lijn meer. Je raakt lijn 40.',{t:.5}],
    ['Daarna daal je weer en snijd je lijn 20 opnieuw.',{t:.676}]],
  teken:s=>{const m=[180,104],r=[96,78,54,30],pad=t=>[20+320*t,158];return r.map((q,i)=>C(...m,q,{k:i%2?'#f6f9fe':'licht',r:GRIJS,d:1.8})).join('')+[['20',78],['40',54],['60',30]].map(([t,q])=>T(180,104-q+17,t,{m:14,k:'#4f5a6e'})).join('')+(s.w>0?L(10,158,350,158,{k:VAK,d:4,o:s.w})+C(...pad(s.t),8,{k:2,o:s.w}):'')+T(30,148,'pad',{k:VAK,o:s.w||0});}}));

  X.zak={b:0,c:0,m:1,k:[2,-.25,-1.5]};
  zet('ov-zak',maak({naam:'Een schuine lijn zakt langs een parabool: twee punten, één punt, geen punt',hoog:236,scenes:[
    ['De lijn y = x + 2 snijdt de parabool y = x² in twee punten.',{k:2}],
    ['Laat de lijn zakken. De twee punten kruipen naar elkaar toe.',{k:.5}],
    ['Bij y = x − 0,25 vallen ze samen in x = 0,5. De lijn raakt: D = 0.',{k:-.25}],
    ['Zakt hij verder, dan is er geen punt meer: D is kleiner dan 0.',{k:-1.5}]],
  teken:s=>{const e=38,p=(x,y)=>[170+x*e,176-y*e],D=1+4*s.k,u=D<-.001?[]:D<.02?[.5]:[(1-Math.sqrt(D))/2,(1+Math.sqrt(D))/2];return L(20,176,340,176,{d:1.6})+L(170,228,170,10,{d:1.6})+lijnpad(fun(x=>p(x,x*x),-2,2),{k:VAK,d:4})+(x0=>L(...p(x0,x0+s.k),...p(2.3,2.3+s.k),{k:BRUIN,d:3.5}))(Math.max(-2.3,-1.3-s.k))+u.map(x=>C(...p(x,x+s.k),7,{k:2})).join('')+T(20,34,`D = ${n1(D)}`,{m:20,k:BRUIN,a:'start'});}}));

  X.scan={a:4,c:1,hoog:[3,2,1],lo:-2,hi:2};
  zet('ov-scan',maak({naam:'Een vlakke scanlijn zakt over de grafiek van 4x gedeeld door x² + 1',hoog:226,scenes:[
    ['Scan de grafiek van 4x/(x² + 1) met een vlakke lijn. Bij y = 3 raak je niets.',{y:3}],
    ['Bij y = 2 raak je net de top. Dit is de grootste waarde: D = 0.',{y:2}],
    ['Bij y = 1 zijn er twee punten. Deze waarde komt dus voor: D is groter dan 0.',{y:1}],
    ['Zak door tot y = −2. Dat is het laagste punt. Het bereik loopt van −2 tot en met 2.',{y:-2}]],
  teken:s=>{const p=(x,y)=>[180+x*27,112-y*30],y=s.y,D=16-4*y*y,u=D<-.01||Math.abs(y)<.02?[]:[(4-Math.sqrt(Math.max(0,D)))/(2*y),(4+Math.sqrt(Math.max(0,D)))/(2*y)].filter(x=>Math.abs(x)<5.6);return L(20,112,340,112,{d:1.6})+L(180,8,180,216,{d:1.6})+lijnpad(fun(x=>p(x,4*x/(x*x+1)),-5.8,5.8,120),{k:VAK,d:4})+L(24,p(0,y)[1],336,p(0,y)[1],{k:BRUIN,d:3,s:1})+u.map(x=>C(...p(x,y),7,{k:2})).join('')+T(24,p(0,y)[1]-8,`y = ${n1(y)}`,{k:BRUIN,m:18,a:'start'});}}));

  X.water={q:[4,2,0,-3]};
  zet('ov-water',maak({naam:'Het waterpeil stijgt langs de grafiek van x³ min 3x: één, twee en drie keer raken water en grafiek elkaar',hoog:236,scenes:[
    ['Zie y = x³ − 3x als een landschap. Het water staat laag, op −3. Eén keer aan de rand.',{w:-3}],
    ['Het water staat nu op −2. Het raakt net het dal. Twee punten.',{w:-2}],
    ['Op hoogte 0 staat het water tussen dal en top. Drie punten.',{w:0}],
    ['Boven de top van 2 is er weer één punt over.',{w:3}]],
  teken:s=>{const p=(x,y)=>[180+x*62,118-y*25],w=s.w,g=x=>x**3-3*x-w,u=[];for(let i=0;i<400;i++){const a=-2.5+i*.0125,b=a+.0125;if(g(a)*g(b)<=0)u.push((a+b)/2);}const v=u.filter((x,i)=>!i||x-u[i-1]>.09);if(Math.abs(Math.abs(w)-2)<.012&&v.length<2)v.push(w<0?1:-1);return R(20,p(0,w)[1],320,Math.max(1,222-p(0,w)[1]),{k:'licht',r:false})+L(180,14,180,222,{k:GRIJS,d:1.4})+lijnpad(fun(x=>p(x,x**3-3*x),-2.33,2.33),{k:BRUIN,d:4})+L(20,p(0,w)[1],340,p(0,w)[1],{k:VAK,d:3})+v.map(x=>C(...p(x,w),7,{k:2})).join('')+T(24,24,`peil ${n1(w)}`,{k:VAK,a:'start'});}}));

  X.samen={p:-3,q:[0,1,2,3]};
  zet('ov-samen',maak({naam:'Twee oplossingen op een getallenlijn lopen naar elkaar toe, vallen samen en verdwijnen',hoog:176,scenes:[
    ['Kijk naar x³ − 3x + q = 0. Bij q = 0 zijn er drie oplossingen.',{q:0}],
    ['Maak q groter. De twee rechter oplossingen lopen naar elkaar toe.',{q:1}],
    ['Bij q = 2 botsen ze in x = 1. Je bent op de kromme: D = 0.',{q:2}],
    ['Voorbij de kromme zijn ze weg. Alleen de linker blijft over.',{q:3}]],
  teken:s=>{const x=v=>190+v*66,q=s.q,f=v=>v**3-3*v+q,z=(a,b)=>{const o=f(a)<0;for(let i=0;i<50;i++){const m=(a+b)/2;if((f(m)<0)===o)a=m;else b=m;}return (a+b)/2;},l=z(-3,-1),D=108-27*q*q;return L(14,90,346,90)+rij(5,i=>L(x(i-2),84,x(i-2),96,{d:1.6})+T(x(i-2),118,String(i-2).replace('-','−')))+C(x(l),90,10,{k:1})+(D>=-.5?C(x(D<.5?1:z(-1,1)),90,10,{k:2})+C(x(D<.5?1:z(1,3)),90,10,{k:2}):'')+T(180,40,`q = ${n1(q)}`,{m:22,k:BRUIN})+T(180,160,`D = ${Math.round(Math.abs(D)<.5?0:D)}`.replace('-','−'),{m:20,k:VAK});}}));

  X.meubels={factor:3,rijen:[[1,3],[2,6]]};
  zet('ov-keer',maak({naam:'Bij elke kruk horen drie banken; het kleine aantal wordt vermenigvuldigd',hoog:196,scenes:[
    ['Zet 1 kruk neer. 3 keer zoveel banken is 3 banken.',{n:1}],
    ['Zet er nog 1 kruk bij. Nu horen er 6 banken bij.',{n:2}],
    ['Het aantal krukken doe je dus keer 3. Dan krijg je de banken: y = 3x.',{t:1}]],
  teken:s=>rij(2,i=>{const o=klem(s.n-i),y=60+i*66;return o<=0?'':R(28,y-20,34,8,{k:1,o})+L(34,y-12,34,y+10,{d:4,o})+L(56,y-12,56,y+10,{d:4,o})+rij(3,j=>R(130+j*74,y-14,60,8,{k:2,o})+L(138+j*74,y-6,138+j*74,y+10,{d:4,o})+L(182+j*74,y-6,182+j*74,y+10,{d:4,o}));})+T(45,180,s.t>0?'x':Math.round(s.n),{m:20,k:VAK})+T(234,180,s.t>0?'y = 3x':3*Math.round(s.n),{m:20,k:BRUIN})}));

  X.spiegel={van:[2,5],naar:[-2,-5]};
  zet('ov-spiegel',maak({naam:'Een getallenlijn die om nul klapt: 2 ligt links van 5, maar min 2 ligt rechts van min 5',hoog:170,scenes:[
    ['Op de getallenlijn ligt 2 links van 5. Dus 2 is kleiner dan 5.',{u:1}],
    ['Doe alles keer −1. De getallen klappen om naar de andere kant van 0.',{u:0}],
    ['Nu ligt −2 juist rechts van −5. Het teken is omgedraaid: −2 is groter dan −5.',{u:-1}]],
  teken:(s,f)=>{const x=v=>180+v*28,h=1-s.u*s.u;return L(14,100,346,100)+rij(11,i=>L(x(i-5),94,x(i-5),106,{d:1.6})+T(x(i-5),128,String(i-5).replace('-','−')))+C(x(2*s.u),100-26*h,10,{k:1})+C(x(5*s.u),100-60*h,10,{k:2})+T(180,160,f===0?'2 < 5'.replace('<','&lt;'):f===1?'keer −1':'−2 &gt; −5',{m:20,k:VAK});}}));
  return X;
})();

const an=k=>`<div data-uh-anim="${k}"></div>`;
const HULP={
  'ov-letters':{
    snap:`<p>Een letter staat voor een <b>aantal</b>, niet voor een ding. x is dus niet “kruk”, maar <b>hoeveel krukken</b>. Test met echte getallen. Neem 3 krukken en 4 banken:</p>${an('ov-planken')}<p>Vervang nu 3 door x en 4 door y. Dan krijg je 2x + 5y.</p>`,
    voorkennis:[{naar:'letterslab.html',tekst:'Rekenen met letters',waarom:'Daar oefen je met formules met letters.'}]},
  'ov-ongelijk':{
    snap:`<p>Denk aan een <b>lift</b> met een bordje: hoogstens 6 personen.</p>${an('ov-lift')}<p>Precies 6 mag dus wel. Daarom staat er een streepje onder het teken: ≤ betekent kleiner <b>of gelijk</b>.</p>`,
    meer:`<p>Een probleem met ≥ kun je altijd omschrijven naar ≤. Doe links en rechts keer −1 en draai het teken om:</p><p class="uh-som">3x + y ≥ 9 wordt −3x − y ≤ −9</p><p>Computerprogramma’s gebruiken dat. Zij schrijven alle voorwaarden in dezelfde vorm. Dan werkt één rekenmethode voor elk probleem.</p>`},
  'ov-nul':{
    snap:`<p>Wat gaat er mis als je het vergeet?</p>${an('ov-min')}<p>Vraag je bij elk verhaal af: kan dit aantal negatief zijn? Bij krukken, uren en kilo’s niet.</p>`,
    meer:`<p>Soms mag een letter wel negatief zijn. Denk aan een temperatuur, of aan geld dat je leent. Dan laat je x ≥ 0 weg.</p><p>Soms is de ondergrens juist hoger. Heeft een klant al 2 krukken besteld, dan wordt het <b>x ≥ 2</b>. De voorwaarde komt altijd uit het verhaal.</p>`},
  'ov-halfvlak':{
    snap:`<p>Een ongelijkheid heeft heel veel oplossingen. De lijn is de plek waar het <b>precies gelijk</b> is. Teken x + 2y = 8 in drie stappen:</p><ol><li>Neem y = 0. Dan is x = 8. Zet een punt bij (8, 0).</li><li>Neem x = 0. Dan is 2y = 8, dus y = 4. Zet een punt bij (0, 4).</li><li>Trek de lijn door de twee punten.</li></ol>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar teken je een lijn bij ax + by = c.'}]},
  'ov-kant':{
    snap:`<p>Zie de grens als een <b>hek</b> in een wei. Eén schaap vertelt je welke kant goed is.</p>${an('ov-hek')}<p>Klopt het voor dit ene punt, dan klopt het voor de hele kant.</p>`,
    meer:`<p>Waarom is één punt genoeg? Loop van (0, 0) in een rechte lijn naar een ander punt. De uitkomst van x + 2y verandert dan geleidelijk. Hij kan alleen van onder de 8 naar boven de 8 gaan door ergens precies 8 te zijn. Dat is op de lijn.</p><p>Aan één kant van de lijn verandert het antwoord dus nooit.</p>`},
  'ov-gebied':{
    snap:`<p>Zie elke voorwaarde als een <b>doorzichtig vel</b>.</p>${an('ov-lagen')}<p>Op papier kun je ook de <b>foute</b> kant arceren. Wat dan wit blijft, is het gebied.</p><p>Leg alle vellen op elkaar. Alleen waar ze allemaal liggen, is het goed.</p>`,
    meer:`<p>Het gebied heeft nooit een deuk naar binnen. Neem twee punten in het gebied en trek er een lijnstuk tussen. Dat ligt ook helemaal in het gebied. Zo’n vorm heet <b>convex</b>.</p><p>Dat komt doordat elk halfvlak convex is, en een overlap van convexe vormen is dat ook. Daarom kun je bij het zoeken naar het beste punt niet vastlopen in een deuk.</p>`},
  'ov-hoekpunt':{
    snap:`<p>Aftrekken werkt omdat je iets <b>gelijks</b> wegstreept. Denk aan twee zakken fruit.</p>${an('ov-weg')}<p>Is er nog niets gelijk? Vermenigvuldig dan eerst een van de vergelijkingen.</p><p>Wat overblijft, heeft nog maar één onbekende.</p>`,
    meer:`<p>Niet elk snijpunt van twee grenzen is een hoekpunt van het gebied. De lijn x + y = 11 snijdt de y-as in (0, 11). Maar daar is 2x + 5y = 55, en dat is meer dan 40. Dat snijpunt valt dus af.</p><p>Controleer elk snijpunt daarom met <b>alle</b> voorwaarden. Met 4 grenzen zijn er hoogstens 6 snijpunten. Bij dit probleem blijven er 4 over.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar los je stelsels op.'}]},
  'ov-doel':{
    snap:`<p>Er zijn nu twee soorten formules. Houd ze uit elkaar.</p><ul><li>De <b>voorwaarden</b> zeggen wat mag. Daar staat ≤ of ≥.</li><li>De <b>doelfunctie</b> zegt hoe goed een plan is. Daar staat Z = …</li></ul><p>Voorbeeld: 4 krukken en 3 banken. Mag het? 8 + 15 = 23 planken en 7 uur: ja. Hoe goed? Z = 12 + 15 = 27.</p>`,
    meer:`<p>Lineair programmeren werd groot in en vlak na de Tweede Wereldoorlog, voor het plannen van leger en industrie. George Dantzig bedacht in 1947 de <b>simplexmethode</b>. Die loopt van hoekpunt naar hoekpunt, steeds naar een betere buur. Is geen buur beter, dan is het klaar.</p><p>“Programmeren” betekent hier plannen maken, niet code schrijven.</p>`},
  'ov-hoek':{
    snap:`<p>Waarom zijn de hoekpunten genoeg? Maak een <b>wandeling</b> langs de rand.</p>${an('ov-wandel')}<p>En binnen in het gebied? Daar kun je altijd nog een stukje verder lopen naar een betere plek, tot je bij de rand bent.</p>`,
    meer:`<p>Met twee letters teken je het gebied. Met drie letters is het een ruimtelijk figuur met platte vlakken, zoals een geslepen steen. Ook dan is het beste punt een hoekpunt.</p><p>Bij tien letters kun je niet meer tekenen, maar het idee blijft gelden. Het aantal hoekpunten groeit dan wel erg snel. Daarom test een computer ze niet allemaal.</p>`},
  'ov-min':{
    snap:`<p>Bij een minimum werk je precies zo, maar je neemt de <b>kleinste</b> uitkomst. Maak een tabel:</p><div class="tabelvak"><table><thead><tr><th>hoekpunt</th><th>4x + 3y</th></tr></thead><tbody><tr><td>(0, 9)</td><td>0 + 27 = 27</td></tr><tr><td>(2, 3)</td><td>8 + 9 = 17 ✓</td></tr><tr><td>(8, 0)</td><td>32 + 0 = 32</td></tr></tbody></table></div><p>(0, 0) doet niet mee. Daar is 3x + y = 0, en dat is te weinig.</p>`,
    meer:`<p>Een bekend voorbeeld is het <b>dieetprobleem</b>: zoek het goedkoopste menu met genoeg eiwit, vitamines en energie. Elke voedingsstof geeft een voorwaarde met ≥. In 1945 werkte de econoom George Stigler eraan, zonder computer. Zijn goedkope menu bestond uit maar vijf producten. Lekker was het niet: “lekker” stond niet in de voorwaarden.</p>`},
  'ov-iso':{
    snap:`<p>Zie de isolijn als een <b>lineaal</b> die je over het gebied schuift. Niet draaien, alleen schuiven.</p>${an('ov-lineaal')}<p>Het laatste punt dat de lineaal nog raakt, is het beste punt.</p>`,
    meer:`<p>Je kent isolijnen al van de weerkaart. Een isotherm verbindt plekken met dezelfde temperatuur. Een isobaar verbindt plekken met dezelfde luchtdruk. Op een wandelkaart staan hoogtelijnen.</p><p>Schrijf 3x + 5y = Z als y = −0,6x + Z : 5. Het getal voor x hangt niet af van Z. Daarom zijn alle isolijnen evenwijdig.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar staat wat een richtingscoëfficiënt is.'}]},
  'ov-zijde':{
    snap:`<p>Laat de lineaal nu wel <b>draaien</b>. Dat gebeurt als de opbrengst per stuk verandert.</p>${an('ov-plat')}<p>Je herkent het aan de getallen. 4x + 10y is een veelvoud van 2x + 5y, dus de lijnen zijn evenwijdig.</p>`,
    meer:`<p>Zo zie je ook hoe <b>gevoelig</b> een plan is. In het voorbeeld van de timmerman blijft (5, 6) het beste zolang de isolijn minder steil is dan x + y = 11 en steiler dan 2x + 5y = 40.</p><p>Levert een bank 5 tientjes op, dan mag de opbrengst van een kruk variëren van 2 tot 5 tientjes. Het beste plan verandert dan niet. Bedrijven willen dit graag weten, want prijzen veranderen steeds.</p>`},
  'ov-geheel':{
    snap:`<p>2,5 krukken: kan dat?</p>${an('ov-halvekruk')}<p>Zet stippen op alle gehele punten in het gebied. Schuif dan de isolijn terug tot hij de eerste stip raakt. Die stip is het beste plan.</p>`,
    meer:`<p>Met gehele getallen wordt een probleem vaak <b>veel moeilijker</b>. Voor gewone lineaire problemen bestaan snelle methoden, zelfs met duizenden letters. Voor gehele getallen is er geen methode bekend die altijd snel is.</p><p>Een truc is splitsen: x kan geen 2,5 zijn, dus los twee problemen op, een met x ≤ 2 en een met x ≥ 3. Zo gaat het verder. Dat heet <b>branch and bound</b>.</p>`},
  'ov-soort':{
    snap:`<p>Een leeg gebied is niet raar. Het betekent: deze eisen kunnen <b>niet samen</b>.</p>${an('ov-attractie')}<p>Een onbegrensd gebied is andersom: er is geen bord dat je tegenhoudt.</p>`,
    meer:`<p>Vind je in de praktijk een onbegrensd antwoord, zoals oneindig veel winst? Dan ben je bijna zeker een voorwaarde vergeten. Is het gebied leeg, dan zijn de eisen te streng of klopt er een teken niet.</p><p>Let op: onbegrensd betekent niet altijd dat er geen beste punt is. Z = −x − y heeft op een gebied rechtsboven wel een grootste waarde.</p>`},
  'ov-gem':{
    snap:`<p>Kijk wat er gebeurt als je de som vasthoudt en het punt <b>verschuift</b>.</p>${an('ov-boog')}<p>De hoogte in een halve cirkel is altijd √(a · b). Dat volgt uit gelijkvormige driehoeken: hoogte : a = b : hoogte.</p>`,
    meer:`<p>Je kunt het ook bewijzen met <b>tegels</b>.</p>${an('ov-tegels')}<p>In het algemeen is het gat (a − b) bij (a − b). Dus (a + b)² = 4ab + (a − b)². Een kwadraat is nooit negatief, dus (a + b)² ≥ 4ab. Neem de wortel en deel door 2. Het gat is alleen weg als a = b.</p>`,
    voorkennis:[{naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar staat waarom de driehoeken in de halve cirkel dezelfde vorm hebben.'}]},
  'ov-rechthoek':{
    snap:`<p>Neem een <b>touw</b> en leg er een veld mee.</p>${an('ov-touw')}<p>Met 20 meter touw is de halve omtrek 10. De twee zijden zijn samen dus altijd 10.</p>`,
    meer:`<p>Hoeft het geen rechthoek te zijn? Dan wint de <b>cirkel</b>. Met 24 meter touw om een cirkel krijg je 24² : (4π) ≈ 45,8 vierkante meter. Een vierkant haalt maar 36.</p><p>In een oude sage mag koningin Dido zo veel land hebben als ze met een ossenhuid kan omspannen. Ze snijdt de huid in smalle repen en legt die in een boog langs de kust. Zo zou Carthago zijn ontstaan.</p>`},
  'ov-som':{
    snap:`<p>Nu blijft de <b>oppervlakte</b> gelijk, zoals bij een lap deeg.</p>${an('ov-deeg')}<p>Hoe verder de zijden uit elkaar liggen, hoe groter hun som.</p><p>Bij gelijke zijden is de som het kleinst.</p>`,
    meer:`<p>Dit werkt bij elke som van twee positieve termen waarvan het <b>product niet verandert</b>. Bij x + 49/x is het product altijd 49, dus de som is minstens 2√49 = 14.</p><p>Bij x + 5 + 49/x tel je er gewoon 5 bij op: minstens 19. Bij x² + 49/x werkt het niet zo direct, want x² · 49/x = 49x hangt van x af. Dan moet je de termen slimmer splitsen.</p>`},
  'ov-cauchy':{
    snap:`<p>Denk aan een stok en zijn <b>schaduw</b>. De schaduw is nooit langer dan de stok.</p>${an('ov-schaduw')}<p>De stok is de pijl naar (x, y). De grond is de richting (1, 2). De waarde x + 2y is de lengte van de schaduw keer √5. Hij is het grootst als de pijl zelf in de richting (1, 2) wijst.</p>`,
    meer:`<p>Het bewijs is één regel. Werk (a² + b²)(x² + y²) − (ax + by)² uit. Alles valt weg op dit na:</p><p class="uh-som">(ay − bx)²</p><p>Een kwadraat is nooit negatief. Dus het linkerdeel is minstens zo groot. Gelijk is het alleen als ay = bx.</p><p>De ongelijkheid geldt ook met drie of honderd getallen. In de statistiek volgt eruit dat een correlatie altijd tussen −1 en 1 ligt.</p>`},
  'ov-driehoek':{
    snap:`<p>Waarom moet het zo? Kijk naar de weg van <b>huis naar school</b>.</p>${an('ov-omweg')}<p>Drie stokjes van 2, 3 en 9 vormen dus geen driehoek: 2 + 3 is korter dan 9.</p>`,
    meer:`<p>Voor gewone getallen geldt iets soortgelijks: |a + b| ≤ |a| + |b|. Neem a = 5 en b = −3. Dan is |2| = 2, en 5 + 3 = 8. De tekens werken elkaar tegen, dus de som wordt kleiner.</p><p>Voor pijlen (vectoren) in het vlak kun je de driehoeksongelijkheid bewijzen met Cauchy-Schwarz. Daarom staan die twee vaak bij elkaar.</p>`,
    voorkennis:[{naar:'construeren/index.html',tekst:'Construeren',waarom:'Daar teken je een driehoek met passer en liniaal.'}]},
  'ov-lagrange':{
    snap:`<p>Stel je een <b>pad langs een heuvel</b> voor. De voorwaarde is het pad. De niveaulijnen zijn de hoogtelijnen.</p>${an('ov-berg')}<p>Snijdt het pad een hoogtelijn, dan ga je omhoog of omlaag. Alleen waar het raakt, kun je op het hoogste punt zijn.</p>`,
    meer:`<p>Joseph-Louis Lagrange maakte er in de achttiende eeuw een rekenmethode van. De <b>multiplicator</b> λ (lambda) vertelt hoeveel het beste resultaat verandert als je de grens een klein beetje opschuift.</p><p>In het voorbeeld is λ = 2. Maak van 8 eens 8,1. De grootste waarde van x · y wordt dan 8,1² : 8 ≈ 8,20. Dat is ongeveer 2 · 0,1 = 0,2 meer. Economen noemen dit een <b>schaduwprijs</b>. In het hoger onderwijs reken je λ uit met afgeleiden.</p>`},
  'ov-raak':{
    snap:`<p>Laat de lijn langzaam <b>zakken</b> en tel de punten.</p>${an('ov-zak')}<p>Tussen twee punten en geen punt zit precies één stand met één punt. Daar is D = 0.</p>`,
    meer:`<p>Je vindt zo een raaklijn zonder afgeleide. Voor lijnen die niet verticaal zijn, betekent één punt met de parabool ook echt raken. Bij een <b>verticale</b> lijn niet: x = 2 heeft één punt met elke parabool y = ax² + bx + c, maar snijdt hem gewoon.</p><p>Bij een derdegraads grafiek werkt het anders. Een raaklijn kan die grafiek verderop nog eens snijden.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar leer je de discriminant D = b² − 4ac.'},{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar teken je parabolen.'}]},
  'ov-altijd':{
    snap:`<p>Werk van achter naar voren. Neem het kleinere voorbeeld x² + px + 9.</p><ol><li>Raken: D = 0, dus p² = 36. Dat geeft p = 6 of p = −6.</li><li>Test een waarde ertussen. Bij p = 0 staat er x² + 9. Dat is altijd positief.</li><li>Dus het geldt voor −6 &lt; p &lt; 6.</li></ol><p>Let op: alleen p &lt; 6 is niet genoeg. Bij p = −10 en x = 1 krijg je 1 − 10 + 9 = 0.</p>`,
    meer:`<p>Je kunt het ook zien met kwadraatafsplitsen: x² + px + 49 = (x + ½p)² + 49 − ¼p². Het kwadraat is minstens 0. Het laagste punt heeft dus hoogte 49 − ¼p². Dat is positief als p² &lt; 196.</p><p>Staat er een getal a voor x², dan moet a ook positief zijn. Anders is het een bergparabool, en die gaat altijd ergens onder de x-as.</p>`,
    voorkennis:[{naar:'ongelijkhedenlab.html',tekst:'Ongelijkheden',waarom:'Daar los je een ongelijkheid als p² < 196 op.'}]},
  'ov-bereik':{
    snap:`<p>Beweeg een <b>vlakke scanlijn</b> over de grafiek. Een hoogte hoort bij het bereik als je iets raakt.</p>${an('ov-scan')}<p>Met rekenen: 4x/(x² + 1) = y geeft yx² − 4x + y = 0. D = 16 − 4y² ≥ 0 geeft −2 ≤ y ≤ 2.</p>`,
    meer:`<p>Waarom mag je vermenigvuldigen met x² + x + 1? Omdat het nooit 0 is: D = 1 − 4 = −3. Heeft de noemer wel nulpunten, dan moet je die x-waarden apart uitsluiten.</p><p>Let ook op de waarde van y waarbij de term met x² wegvalt. In het voorbeeld is dat y = 1. Dan blijft −2x = 0 over, met oplossing x = 0. Dus y = 1 hoort erbij.</p>`},
  'ov-derde':{
    snap:`<p>Zie de grafiek als een landschap en laat het <b>water</b> stijgen.</p>${an('ov-water')}<p>Het peil verhogen met 1 is hetzelfde als q met 1 verlagen. Daarom schuift q de grafiek omhoog en omlaag.</p>`,
    meer:`<p>Waarom staat er geen x²? Die kun je altijd wegwerken. Bij x³ + 6x² + … vervang je x door t − 2 (min een derde van 6). Dan valt t² weg. Zo kun je elke derdegraadsvergelijking als t³ + pt + q = 0 schrijven.</p><p>De top en het dal liggen bij x = −√(−p/3) en x = √(−p/3). Dat vind je met de afgeleide 3x² + p = 0.</p>`},
  'ov-d3':{
    snap:`<p>Reken in kleine stappen, met de tekens erbij. Neem x³ − 2x + 5 = 0.</p><ol><li>p = −2 en q = 5.</li><li>p³ = −8, dus −4 · (−8) = <b>+32</b>.</li><li>q² = 25, dus −27 · 25 = <b>−675</b>.</li><li>D = 32 − 675 = −643. Negatief: één oplossing.</li></ol><p>Handig: is p positief, dan is −4p³ negatief. D is dan altijd negatief.</p>`,
    meer:`<p>Waar komt D vandaan? Noem de oplossingen r, s en t. Dan is</p><p class="uh-som">D = (r − s)²(r − t)²(s − t)²</p><p>Vallen er twee samen, dan is een factor 0. Bij de tweedegraadsvergelijking x² + bx + c = 0 is het net zo: b² − 4c = (r − s)².</p><p>In de formule van Cardano, uit de zestiende eeuw, staat ook zo’n uitdrukking onder de wortel. Juist bij drie reële oplossingen krijg je daar de wortel uit een negatief getal. Zo kwamen wiskundigen de complexe getallen op het spoor.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar staat de discriminant van de tweedegraadsvergelijking.'}]},
  'ov-kaart':{
    snap:`<p>Volg de oplossingen terwijl je op de kaart recht omhoog loopt, van (−3, 0) naar (−3, 3).</p>${an('ov-samen')}<p>Op de grens vallen twee oplossingen samen. Daarna is er nog maar één over.</p>`,
    meer:`<p>De kromme heeft een scherpe punt. Zo’n punt heet een <b>keerpunt</b>, in het Engels <i>cusp</i>. In de catastrofetheorie beschrijft deze kaart plotselinge sprongen. Je verandert p en q heel rustig, en toch verdwijnt een oplossing ineens als je de kromme passeert.</p><p>Een deksel dat onder je duim opeens naar binnen klikt, is een voorbeeld van zo’n sprong.</p>`},
  'ov-drie':{
    snap:`<p>Vergelijk twee vergelijkingen met D = 0:</p><div class="tabelvak"><table><thead><tr><th>vergelijking</th><th>ontbonden</th><th>oplossingen</th></tr></thead><tbody><tr><td>x³ − 12x + 16 = 0</td><td>(x − 2)²(x + 4)</td><td>2 en −4</td></tr><tr><td>x³ = 0</td><td>x · x · x</td><td>alleen 0</td></tr></tbody></table></div><p>D = 0 zegt alleen: minstens twee vallen samen. Bij x³ = 0 vallen ze alle drie samen.</p>`,
    meer:`<p>Tel je elke oplossing zo vaak als hij voorkomt, en tel je ook complexe oplossingen mee, dan heeft een derdegraadsvergelijking er altijd precies <b>drie</b>. Bij D &lt; 0 zijn er één reële en twee complexe oplossingen. Die twee zijn elkaars geconjugeerde.</p>`,
    voorkennis:[{naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar lees je wat een complexe oplossing is.'}]},
  'ov-f-keer':{
    snap:`<p>Zet de meubels naast elkaar en <b>tel</b>.</p>${an('ov-keer')}<p>Schrijf nooit rechtstreeks over wat je hoort. Kies eerst een x en bedenk welke y erbij past.</p>`},
  'ov-f-teken':{
    snap:`<p>Waarom draait het teken om? Kijk wat er op de <b>getallenlijn</b> gebeurt.</p>${an('ov-spiegel')}<p>Bij delen door een negatief getal gebeurt hetzelfde. Een testpunt laat zien of je teken klopt.</p>`,
    voorkennis:[{naar:'ongelijkhedenlab.html',tekst:'Ongelijkheden',waarom:'Daar oefen je met het omdraaien van het teken.'}]},
  'ov-f-gelijk':{
    snap:`<p>Een grens is iets anders dan een minimum. “Iedereen in de klas is langer dan 1 meter” is waar. Toch is niemand precies 1 meter lang.</p><p>Vraag daarom altijd: <b>welke x</b> haalt de grens? Vind je er geen, dan ligt het minimum hoger.</p>`,
    voorkennis:[{stap:'ov-som',tekst:'Stap: Vast product, kleinste som',waarom:'Daar staat wanneer de som precies gelijk is aan de grens.'}]},
  'ov-f-d3':{geen:'fout en goed staan naast elkaar; de hulp staat bij De discriminant D = −4p³ − 27q²'},
  vervolg:[
    {naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar vind je de oplossingen die je in de grafiek niet ziet.'},
    {naar:'logica-bewijzen.html',tekst:'Logica, verzamelingen en bewijzen',waarom:'Daar leer je hoe je een ongelijkheid voor alle getallen bewijst.'}]
};
