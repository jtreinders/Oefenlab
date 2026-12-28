/* Tellen en kansregels — hulpteksten bij de uitlegstappen, met animaties (regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Tekenhulp: site/wiskunde/uitlegbeeld.js en delen/kans.js (KB). */
const TELANIM=(()=>{
  const {zet,T,L,R,C,V,lijnpad,pijl,mens,rij,klem,VAK,BRUIN}=globalThis.WisBeeld,ROOD='#c2410c',GRIJS='#8a94a6',uit={};
  /* Een getal dat pas in een latere scène genoemd wordt, begint op 0. */
  const maak=o=>{const n={};o.scenes.forEach(([,g])=>Object.keys(g).forEach(k=>{n[k]??=0;}));o.scenes[0][1]={...n,...o.scenes[0][1]};return globalThis.WisBeeld.maak(o);};
  const tus=(a,b,u)=>a+(b-a)*u;

  /* Twee kinderen wisselen van plek: het podium verandert, het groepje niet. */
  zet('tk-wissel',maak({naam:'Twee kinderen wisselen van plek op een podium en in een kring',hoog:216,scenes:[
    ['Links een podium met Ada op 1 en Bo op 2. Rechts een groepje met Ada en Bo.',{w:0}],
    ['Nu wisselen Ada en Bo van plek. Op het podium krijgt iemand anders goud: een nieuwe uitslag.',{w:1}],
    ['In het groepje zitten nog steeds Ada en Bo. Dat is hetzelfde groepje. Daar telt de volgorde dus niet.',{w:1,k:1}]],
  teken:s=>{const kid=(x,y,k,n)=>mens(x,y,k)+T(x,y-40,n,{m:14}),h=Math.sin(Math.PI*klem(s.w))*22;
    return R(40,120,52,60,{k:'licht'})+T(66,158,'1',{m:20})+R(92,146,52,34,{k:'licht'})+T(118,170,'2',{m:18})+kid(tus(66,118,s.w),tus(120,146,s.w)-h,1,'Ada')+kid(tus(118,66,s.w),tus(146,120,s.w)+h*.3,2,'Bo')
      +C(262,130,64,{k:'#f7f9fd',r:s.k>.5?VAK:GRIJS,d:s.k>.5?4:2})+kid(tus(236,288,s.w),152-h,1,'Ada')+kid(tus(288,236,s.w),152+h*.4,2,'Bo')+T(92,206,s.w>.5?'andere uitslag':'uitslag',{m:15,k:ROOD})+T(262,212,s.k>.5?'zelfde groepje':'groepje',{m:15,k:VAK});}}));

  /* Vier shirts, drie haken: elke keer één keuze minder. */
  uit.haken=4*3*2;
  zet('tk-haken',maak({naam:'Vier shirts en drie haken; bij elke haak is er één shirt minder over',hoog:216,scenes:[
    ['Vier shirts, drie haken. Voor de eerste haak kun je kiezen uit 4 shirts.',{n:0}],
    ['Het eerste shirt hangt. Voor de tweede haak zijn er nog 3 over.',{n:1}],
    ['Voor de derde haak zijn er nog 2 over.',{n:2}],
    ['Klaar. Bij elke eerste keuze horen 3 tweede keuzes, en daarbij weer 2 derde: 4 × 3 × 2 = 24.',{n:3}]],
  teken:s=>{const sh=(x,y,k)=>V([[x-20,y-14],[x-8,y-18],[x+8,y-18],[x+20,y-14],[x+15,y-2],[x+11,y-4],[x+11,y+18],[x-11,y+18],[x-11,y-4],[x-15,y-2]],{k,d:1.6}),K=[1,2,3,'licht'];
    return L(40,22,320,22,{d:4})+rij(3,i=>L(90+90*i,22,90+90*i,34,{d:3})+T(90+90*i,96,i<s.n+.01||i<=Math.round(s.n)?[4,3,2][i]:'?',{m:22,k:BRUIN})+(i<2?T(135+90*i,96,'×',{m:18}):''))+rij(4,i=>{const u=klem(s.n-i);return i<3?sh(tus(66+76*i,90+90*i,u),tus(150,54,u),K[i]):sh(66+76*i,150,K[i]);})+T(180,202,s.n>2.9?'4 × 3 × 2 = 24':`nog ${4-Math.round(s.n)} shirts over`,{m:17,k:VAK});}}));

  /* n! wordt steeds gedeeld: 24, 6, 2, 1, 1. */
  uit.nul=[24,6,2,1,1];
  zet('tk-nul',maak({naam:'Van 4 faculteit naar 0 faculteit: steeds delen',hoog:196,scenes:[
    ['Loop de rij terug. Van 4! = 24 naar 3! deel je door 4: 6.',{n:1}],
    ['Van 3! naar 2! deel je door 3, en van 2! naar 1! door 2. Je komt uit op 1.',{n:3}],
    ['Nog één stap: deel door 1. Dan blijft er 1 staan. Daarom is 0! = 1.',{n:4}],
    ['Het past ook bij het verhaal: een lege plank kun je maar op één manier neerzetten.',{n:4,p:1}]],
  teken:s=>rij(5,i=>{const x=40+70*i,o=klem(s.n-i+1);return i<=s.n+.01?R(x-26,40,52,44,{k:i===4?2:1,o})+T(x,68,uit.nul[i],{m:20,o})+T(x,28,`${4-i}!`,{m:16,k:BRUIN,o}):'';})+rij(4,i=>s.n>=i+1-.01?pijl(40+70*i+14,98,40+70*(i+1)-14,98)+T(75+70*i,122,`: ${4-i}`,{m:15,k:BRUIN}):'')+(s.p>0?L(100,172,260,172,{d:5,o:s.p})+T(180,160,'0 boeken: 1 manier',{m:15,k:VAK,o:s.p}):'')}));

  /* Zes volgordes van ABC schuiven samen tot één groepje. */
  zet('tk-samen',maak({naam:'De zes volgordes van A, B en C schuiven samen tot één groepje',hoog:204,scenes:[
    ['Met de letters A, B en C maak je zes rijtjes.',{u:0}],
    ['Telt de volgorde niet, dan zijn het zes keer dezelfde drie letters. Ze schuiven op elkaar.',{u:1}],
    ['Zes rijtjes worden één groepje. Heb je mét volgorde geteld, dan is elk groepje zes keer geteld. Deel dus door 3! = 6.',{u:1,d:1}]],
  teken:s=>['ABC','ACB','BAC','BCA','CAB','CBA'].map((w,i)=>{const x=tus(70+110*(i%3),180,s.u),y=tus(56+70*Math.floor(i/3),92,s.u);return R(x-38,y-24,76,44,{k:s.u>.9?2:1,o:s.u>.9&&i<5?0:1})+T(x,y+5,s.u>.9?'A B C':w,{m:18,o:s.u>.9&&i<5?0:1});}).join('')+(s.d>0?T(180,168,'6 rijtjes : 6 = 1 groepje',{m:18,k:VAK,o:s.d}):'')}));

  /* Een route wordt letter voor letter gelopen. */
  const RT=uit.route='RORRO';
  zet('tk-route',maak({naam:'Een route door een rooster van 3 bij 2 wordt een rijtje van vijf letters',hoog:214,scenes:[
    ['Een route naar het eind bestaat uit losse stapjes. Eerst naar rechts: R.',{n:1}],
    ['Dan omhoog, rechts, rechts: O, R, R.',{n:4}],
    ['En nog een keer omhoog. De route is R O R R O: vijf plekken, waarvan twee met een O.',{n:5}],
    ['Een andere route is een ander rijtje. Je hoeft dus alleen te kiezen op welke 2 van de 5 plekken de O staat: 10 manieren.',{n:5,k:1}]],
  teken:s=>{const u=50,x0=105,y0=126,p=[[x0,y0]];[...RT].forEach(c=>{const [x,y]=p[p.length-1];p.push(c==='R'?[x+u,y]:[x,y-u]);});const n=Math.floor(s.n+1e-6),q=s.n-n,pad=p.slice(0,n+1);if(q>0)pad.push([tus(p[n][0],p[n+1][0],q),tus(p[n][1],p[n+1][1],q)]);
    return rij(4,i=>L(x0+i*u,y0,x0+i*u,y0-2*u,{k:GRIJS,d:1.5}))+rij(3,i=>L(x0,y0-i*u,x0+3*u,y0-i*u,{k:GRIJS,d:1.5}))+lijnpad(pad,{k:ROOD,d:5})+C(...pad[pad.length-1],7,{k:ROOD,r:'#fff'})+[...RT].map((c,i)=>R(80+42*i,150,36,34,{k:s.k>.5&&c==='O'?2:i<s.n?1:0})+T(98+42*i,173,i<s.n-.01?c:'',{m:18})).join('')+(s.k>0?T(180,206,'kies 2 van de 5 plekken: 10',{m:15,k:BRUIN,o:s.k}):'');}}));

  /* Pascal: routes komen van links of van onder. */
  uit.pascal=[5,10,15];
  zet('tk-pascal',maak({naam:'Twee getallen in de driehoek van Pascal schuiven samen tot het getal eronder',hoog:200,scenes:[
    ['Je kiest 2 dingen uit 6. Zet één ding apart: het rode boek.',{a:0,b:0}],
    ['Neem je het rode boek wél, dan kies je er nog 1 uit de andere 5: dat kan op 5 manieren.',{a:1}],
    ['Neem je het niet, dan kies je er 2 uit de andere 5: 10 manieren.',{b:1}],
    ['Samen 5 + 10 = 15. Daarom is elk getal de som van de twee erboven.',{c:1}]],
  teken:s=>rij(6,i=>R(96+28*i,20,22,50,{k:i?1:ROOD}))+C(110,112,24,{k:2,o:s.a})+T(110,119,'5',{m:20,o:s.a})+T(72,146,'met rood',{m:14,k:ROOD,o:s.a})+C(250,112,24,{k:2,o:s.b})+T(250,119,'10',{m:20,o:s.b})+T(300,146,'zonder rood',{m:14,k:BRUIN,o:s.b})+(s.c>0?pijl(132,126,160,156,{o:s.c})+pijl(228,126,200,156,{o:s.c})+C(180,170,24,{k:3,o:s.c})+T(180,177,'15',{m:20,o:s.c}):'')}));

  /* (a + b)² als vierkant. */
  uit.vierkant=(3+2)**2-(9+2*6+4);
  zet('tk-vierkant',maak({naam:'Een vierkant met zijde a + b valt uiteen in vier stukken',hoog:214,scenes:[
    ['Een vierkant met zijde a + b. De oppervlakte is (a + b)².',{n:0}],
    ['Linksboven ligt een vierkant van a bij a: a². Rechtsonder een van b bij b: b².',{n:1}],
    ['De twee andere stukken zijn allebei a bij b. Je hebt dus 2 keer ab. Dat is de 2 uit rij 2: 1, 2, 1.',{n:2}]],
  teken:s=>{const x=90,y=30,a=102,b=66;return R(x,y,a+b,a+b,{k:'licht'})+T(x+a/2,y-9,'a')+T(x+a+b/2,y-9,'b')+T(x-14,y+a/2+5,'a')+T(x-14,y+a+b/2+5,'b')+(s.n>0?R(x,y,a,a,{k:1,o:s.n})+T(x+a/2,y+a/2+7,'a²',{m:20,o:s.n})+R(x+a,y+a,b,b,{k:3,o:s.n})+T(x+a+b/2,y+a+b/2+7,'b²',{m:20,o:s.n}):'')+(s.n>1?R(x+a,y,b,a,{k:2,o:s.n-1})+T(x+a+b/2,y+a/2+6,'ab',{m:18,o:s.n-1})+R(x,y+a,a,b,{k:2,o:s.n-1})+T(x+a/2,y+a+b/2+6,'ab',{m:18,o:s.n-1}):'');}}));

  /* Vaas met 2 rode en 2 witte ballen: alle zes grepen van twee. */
  const GR=uit.grepen=[];{const b=['R1','R2','W1','W2'];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)GR.push([b[i],b[j]]);}
  zet('tk-grepen',maak({naam:'Alle zes grepen van twee ballen uit een vaas met twee rode en twee witte',hoog:200,scenes:[
    ['Een vaas met rood 1, rood 2, wit 1 en wit 2. Je pakt er twee tegelijk.',{n:0}],
    ['Dit zijn alle grepen: 4 nCr 2 = 6. Ze zijn allemaal even waarschijnlijk.',{n:6}],
    ['Vier grepen hebben precies één rode bal: 2 × 2 = 4. De kans is dus 4 : 6 ≈ 0,667.',{n:6,g:1}]],
  teken:s=>{const bal=(x,y,t,o=1)=>C(x,y,15,{k:t[0]==='R'?3:0,o})+T(x,y+5,t,{m:14,o});return ['R1','R2','W1','W2'].map((t,i)=>bal(115+43*i,30,t)).join('')+GR.map((g,i)=>{const x=72+108*(i%3),y=92+54*Math.floor(i/3),o=klem(s.n-i),een=g[0][0]!==g[1][0];return o>0?R(x-42,y-22,84,44,{k:s.g>.5&&een?2:'#f7f9fd',d:s.g>.5&&een?3:1.5,o})+bal(x-19,y,g[0],o)+bal(x+19,y,g[1],o):'';}).join('')+(s.g>0?T(180,192,'4 van de 6',{m:17,k:VAK,o:s.g}):'');}}));

  /* Vingers opsteken: wie bij allebei hoort, telt dubbel. */
  uit.klas={a:5,b:4,ab:2};
  zet('tk-dubbel',maak({naam:'Negen kaartjes op tafel, terwijl er maar zeven leerlingen zijn',hoog:210,scenes:[
    ['Zeven leerlingen. Wie sport, legt een blauw kaartje neer: 5 kaartjes.',{a:1}],
    ['Wie een instrument speelt, legt een oranje kaartje neer: 4 kaartjes.',{b:1}],
    ['Er liggen nu 5 + 4 = 9 kaartjes, maar er zijn 7 leerlingen. Twee leerlingen legden er twee neer.',{d:1}],
    ['Haal bij die twee één kaartje weg: 9 − 2 = 7. Dat is de somregel.',{w:1}]],
  teken:s=>rij(7,i=>{const x=36+48*i,sp=i<5,mu=i>=3,dub=i===3||i===4;return mens(x,96,dub&&s.d>.5?3:0)+(sp&&s.a>0?R(x-15,112,30,24,{k:1,o:s.a}):'')+(mu&&s.b>0?R(x-15,142,30,24,{k:2,o:s.b*(dub?1-klem(s.w):1)}):'');})+T(180,34,s.w>.5?'9 − 2 = 7 leerlingen':s.d>.5?'9 kaartjes, 7 leerlingen':'sport of muziek?',{m:18,k:VAK})+T(180,196,s.d>.5?'twee keer geteld: 2':'',{m:15,k:BRUIN})}));

  /* Alleen de groep die je kent blijft over. */
  zet('tk-groep',maak({naam:'Van tien leerlingen blijven alleen de vijf muzikanten over',hoog:200,scenes:[
    ['Tien leerlingen. Een stip op de borst betekent: speelt een instrument. Oranje betekent: sport.',{w:0}],
    ['Iemand zegt: deze leerling speelt een instrument. Dan vallen alle leerlingen zonder stip af.',{w:1}],
    ['Er blijven er 5 over. Van die 5 sporten er 2. De kans is nu 2 : 5 = 0,4. Je deelt dus niet meer door 10.',{w:1,k:1}]],
  teken:s=>rij(10,i=>{const x=48+66*(i%5),y=74+76*Math.floor(i/5),mu=i<5,sp=[0,1,5,6,7,8].includes(i),o=mu?1:1-.85*klem(s.w);return mens(x,y,sp?2:0,o)+(mu?C(x,y-8,4,{k:VAK,r:false}):'')+(s.k>.5&&mu&&sp?C(x,y-14,27,{k:'none',r:ROOD,d:3}):'');})+(s.k>0?T(180,190,'2 van de 5',{m:18,k:VAK,o:s.k}):'')}));

  /* Onafhankelijk: het deel is in beide groepen even groot. */
  uit.delen=[.4,.4,.7];
  zet('tk-gelijk',maak({naam:'Twee stroken: bij onafhankelijk is het gekleurde deel in beide groepen even groot',hoog:200,scenes:[
    ['Twee groepen: met en zonder bril. In beide groepen is 40% linkshandig: het oranje deel.',{p:.4}],
    ['Weet je dat iemand een bril heeft, dan blijft de kans 40%. De bril vertelt niets: onafhankelijk.',{p:.4,o:1}],
    ['Zou het bij de brildragers 70% zijn, dan vertelt de bril wel iets. Dan zijn de twee afhankelijk.',{p:.7,o:0}]],
  teken:s=>{const st=(y,p,t)=>T(16,y-10,t,{m:15,a:'start'})+R(16,y,328,40,{k:0})+R(16,y,328*p,40,{k:2})+T(16+164*p,y+26,Math.round(p*100)+'%',{m:16});return st(38,s.p,'met bril')+st(112,.4,'zonder bril')+T(180,186,s.p<.45?'even groot: onafhankelijk':'verschillend: afhankelijk',{m:17,k:VAK});}}));

  /* Rookmelder: weinig branden, veel toast. */
  uit.melder={brand:1,raak:1,toast:99,vals:9};
  zet('tk-melder',maak({naam:'Van tien meldingen van een rookmelder is er één een echte brand',hoog:216,scenes:[
    ['Een rookmelder gaat bij brand vrijwel altijd af. Bij aangebrande toast soms ook.',{n:0}],
    ['Stel: op 100 dagen met rook is er 1 brand. Die dag gaat het alarm af.',{n:1}],
    ['De andere 99 dagen is het toast. Op 9 daarvan gaat het alarm ook af.',{n:2}],
    ['Er zijn dus 10 alarmen, en maar 1 is een echte brand. De kans op brand bij alarm is 1 : 10, ook al werkt de melder goed.',{n:3}]],
  teken:s=>rij(100,i=>{const x=30+(i%20)*15.8,y=24+Math.floor(i/20)*22,br=i===0,vals=i>0&&i<10;return C(x,y,6,{k:br&&s.n>=.5?ROOD:vals&&s.n>1.5?2:'#fff',d:1.2,o:s.n>2.5&&!br&&!vals?.25:1});})+(s.n>=1?C(40,154,8,{k:ROOD})+T(54,159,'brand, alarm: 1',{m:15,a:'start'}):'')+(s.n>1.5?C(190,154,8,{k:2})+T(204,159,'toast, alarm: 9',{m:15,a:'start'}):'')+(s.n>2.5?T(180,198,'1 van de 10 alarmen is brand',{m:17,k:VAK}):'')}));

  /* Kassabon: exponenten tellen op. */
  uit.menu=[1,2,2,1];
  zet('tk-menu',maak({naam:'Elke keuze uit de eerste haakjes gaat samen met elke keuze uit de tweede',hoog:212,scenes:[
    ['Boven kies je 0, 1 of 2 appels: 1, x of x². Links kies je 0 of 1 peer: 1 of x.',{n:0}],
    ['Elk vakje is één manier om te kiezen. Bij x keer x tel je de exponenten op: 1 appel en 1 peer is x².',{n:1}],
    ['Zoek alle vakjes met x²: 2 appels, of 1 appel en 1 peer. Dat zijn 2 manieren. Daarom staat er 2x².',{n:2}]],
  teken:s=>{const k=['1','x','x²'],p=[['1','x','x²'],['x','x²','x³']];return k.map((t,i)=>R(104+80*i,16,76,40,{k:1})+T(142+80*i,43,t,{m:20})).join('')+['1','x'].map((t,j)=>R(24,60+58*j,76,54,{k:2})+T(62,94+58*j,t,{m:20})).join('')+p.map((r,j)=>r.map((t,i)=>R(104+80*i,60+58*j,76,54,{k:s.n>1.5&&t==='x²'?3:0,d:1.5})+(s.n>0?T(142+80*i,94+58*j,t,{m:20,o:s.n}):'')).join('')).join('')+T(180,202,s.n>1.5?'2 manieren voor 2 stuks':'',{m:17,k:VAK});}}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')&&typeof stopSpeel==='function')stopSpeel();});

const HULP={
  'volgorde':{
    snap:`<p>Doe de <b>wisseltest</b>. Verwissel in gedachten twee keuzes. Heb je dan iets nieuws, dan telt de volgorde.</p><div data-uh-anim="tk-wissel"></div><p>Let op woorden in de opgave. Bij eerste, code of rangorde telt de volgorde. Bij groepje, handvol of selectie meestal niet.</p>`,
    voorkennis:[{naar:'kanslab/index.html',tekst:'Kans',waarom:'Daar oefen je het rooster, het boomdiagram en de telregel nog eens rustig.'}]},
  'vakjes':{
    snap:`<p>Zie elke plek als een <b>haak</b>. Wat je ophangt, kun je niet nog een keer gebruiken.</p><div data-uh-anim="tk-haken"></div><p>Je vermenigvuldigt omdat bij elke eerste keuze álle tweede keuzes horen. Bij 4 eerste keuzes met elk 3 tweede keuzes heb je er 12.</p>`},
  'faculteit':{
    meer:`<p>Op je rekenmachine is 0! gelijk aan <b>1</b>. Dat lijkt vreemd. Kijk wat er gebeurt als je de rij terugloopt.</p><div data-uh-anim="tk-nul"></div><p>Zonder deze afspraak zou de formule voor combinaties misgaan. Kies je alle 5 dingen uit 5, dan staat er 5! : (5! × 0!), en dat moet 1 zijn.</p>`},
  'groepjes':{
    snap:`<p>Tel eerst alsof de volgorde wel telt. Dan tel je elk groepje <b>te vaak</b>. Hoe vaak precies? Zo vaak als je het groepje op volgorde kunt zetten.</p><div data-uh-anim="tk-samen"></div><p>Bij groepjes van 2 deel je door 2, bij groepjes van 3 door 6 en bij groepjes van 4 door 24.</p>`},
  'routes':{
    snap:`<p>Een route lijkt een plaatje, maar je kunt hem ook <b>opschrijven</b> als een rijtje letters. En rijtjes kun je tellen.</p><div data-uh-anim="tk-route"></div><p>Kies je de plekken van de R in plaats van de O, dan krijg je hetzelfde aantal: 5 nCr 3 is ook 10.</p>`},
  'pascal':{
    snap:`<p>Waarom tel je juist die twee getallen op? Dat zie je als je één ding <b>apart zet</b>. Je neemt het wel, of je neemt het niet.</p><div data-uh-anim="tk-pascal"></div>`,
    meer:`<p>Tel alle getallen in een rij op. Je krijgt 1, 2, 4, 8, 16, … Dat zijn <b>machten van 2</b>.</p><p>Dat klopt met tellen: bij elk van de n dingen kies je wel of niet. Dat zijn 2 × 2 × … × 2 mogelijkheden. Je telt dan alle groepjes van elke grootte samen, ook het lege groepje.</p>`},
  'binomium':{
    snap:`<p>Haakjes uitwerken betekent: neem uit elk haakje <b>één</b> term. Bij een kwadraat kun je dat tekenen.</p><div data-uh-anim="tk-vierkant"></div><p>Bij (a + b)³ gaat het net zo. Je krijgt a²b als je uit twee haakjes een a neemt en uit één een b. Dat ene haakje kies je op 3 manieren.</p>`,
    voorkennis:[{naar:'herleidlab.html',tekst:'Herleiden en ontbinden',waarom:'Daar oefen je haakjes wegwerken.'}]},
  'gunstig':{
    snap:`<p>Geef de ballen in gedachten een <b>nummer</b>. Dan zijn alle grepen even waarschijnlijk en mag je tellen.</p><div data-uh-anim="tk-grepen"></div><p>Voor de gunstige grepen kies je apart uit rood en uit wit. Die aantallen vermenigvuldig je.</p>`,
    meer:`<p>Je kunt dezelfde kans ook met een <b>boomdiagram</b> uitrekenen. Neem de vaas met 4 rode en 6 witte ballen. Eerst rood en dan twee keer wit heeft kans 4/10 × 6/9 × 5/8.</p><p>De rode bal kan ook als tweede of als derde komen. Dus doe je keer 3. Dat geeft weer 0,5. Bij grepen met veel ballen is tellen met combinaties sneller.</p>`},
  'venn':{
    snap:`<p>Laat iedereen die sport een kaartje neerleggen, en iedereen die muziek maakt ook. Wie beide doet, legt er <b>twee</b> neer.</p><div data-uh-anim="tk-dubbel"></div><p>Vul een Venndiagram daarom altijd van binnen naar buiten in. Begin met de overlap.</p>`},
  'voorwaardelijk':{
    snap:`<p>Nieuwe informatie maakt de groep <b>kleiner</b>. Iedereen die niet meer kan, streep je weg.</p><div data-uh-anim="tk-groep"></div><p>De noemer is altijd de groep waarvan je weet dat de persoon erin zit. Die staat achter het streepje in P(A | B).</p>`},
  'onafhankelijk':{
    snap:`<p>Onafhankelijk betekent: de ene informatie vertelt <b>niets</b> over de andere. De kans blijft hetzelfde.</p><div data-uh-anim="tk-gelijk"></div><p>De percentages zijn verzonnen, om het verschil goed te laten zien.</p>`,
    meer:`<p>Verwar onafhankelijk niet met <b>elkaar uitsluiten</b>. Bij één worp met een dobbelsteen kunnen 1 en 6 niet samen. Weet je dat het een 1 is, dan is de kans op 6 opeens 0.</p><p>De ene uitkomst vertelt je dan juist álles over de andere. Gebeurtenissen die elkaar uitsluiten, zijn dus heel erg afhankelijk.</p>`},
  'omkeren':{
    snap:`<p>Een goede melder kan toch vaak <b>vals alarm</b> geven. Dat gebeurt als het echte gevaar zeldzaam is.</p><div data-uh-anim="tk-melder"></div><p>Reken daarom met aantallen. Tel eerst alle meldingen. Kijk dan pas welk deel terecht is.</p>`,
    meer:`<p>In een formule is de regel van Bayes: P(Z | M) = P(M | Z) × P(Z) : P(M). Hier is Z ziek en M een melding.</p><p>Je ziet dat <b>P(Z)</b> meetelt: hoe vaak de ziekte voorkomt. Doet iemand een tweede, onafhankelijke test, dan begin je niet meer bij 1% maar bij 15,4%. Daarom helpt een tweede test zoveel.</p>`},
  'voortbrengend':{
    snap:`<p>Bij machten tel je exponenten op als je vermenigvuldigt. Dat is precies wat je doet met <b>aantallen fruit</b>.</p><div data-uh-anim="tk-menu"></div><p>De exponent telt dus de stukken fruit. Het getal ervoor telt op hoeveel manieren dat kan.</p>`,
    meer:`<p>Mag je van een soort <b>onbeperkt</b> pakken, dan staat er 1 + x + x² + x³ + … Die oneindige som schrijf je korter als 1 : (1 − x).</p><p>Zo wordt een telprobleem een som met functies. Voor drie soorten zonder maximum is het getal voor xⁿ gelijk aan (n + 2) nCr 2.</p>`},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar; de animatie staat bij Combinaties'},
  'fout-dubbel':{geen:'fout en goed staan naast elkaar; de animatie staat bij Somregel'},
  'fout-omkeren':{
    snap:`<p>Vergelijk twee zinnen. Alle honden zijn dieren: de kans op dier, als je weet dat het een hond is, is 1. Andersom is lang niet elk dier een hond.</p><p>De <b>woorden</b> zijn gelijk, maar de groep is anders. Schrijf daarom eerst op wat je al weet. Dat getal komt onder de deelstreep.</p>`},
  vervolg:[
    {naar:'kanslab/index.html',tekst:'Kans',waarom:'Gooi zelf met munten, dobbelstenen en een Galtonbord. In het Galtonbord herken je de driehoek van Pascal.'},
    {naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Ook daar werk je haakjes uit, met een getal waarvan het kwadraat −1 is.'}]
};
