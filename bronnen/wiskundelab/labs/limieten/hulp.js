/* Limieten en reeksen — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met een animatie bij elke tekst.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Getest in bronnen/wiskundelab/tests/limieten.test.mjs */
const LIMANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,boog,punt,pijl,mens,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GROEN='#17703f',GRIJS='#8a94a6',BLAUW='#9cc7ee',PI=Math.PI,fac=n=>n<2?1:n*fac(n-1);
  const groep=(o,t)=>!(o>.01)?'':`<g opacity="${klem(o).toFixed(2)}">${t}</g>`;
  const sprong=(x1,x2,y,h,o={})=>{const p=Array.from({length:17},(_,i)=>{const u=i/16;return [x1+(x2-x1)*u,y-h*4*u*(1-u)];});return lijnpad(p,{k:BRUIN,d:2.5,...o});};

  /* Naar de deur lopen, steeds de helft van de rest. */
  uit.deur=[8,4,2,1,.5];
  zet('li-deur',maak({naam:'Iemand loopt naar een deur en legt steeds de helft van de rest af',hoog:176,scenes:[
    ['Je staat 8 meter van een deur.',{d:8}],['Loop de helft: nog 4 meter.',{d:4}],['Weer de helft van wat er over is: nog 2 meter.',{d:2}],['Nog 1 meter, dan een halve meter, en zo verder.',{d:.5}],
    ['Je raakt de deur nooit aan, maar je weet precies waar je naartoe gaat. Die plek is de limiet.',{d:.06}]],
  teken:s=>{const X=316-s.d*35;return L(8,132,352,132,{d:3})+R(318,44,26,88,{k:2})+C(324,90,2.5,{k:0})+mens(X,130,1)+rij(9,i=>L(316-i*35,132,316-i*35,138,{d:1.5}))+(s.d>.4?pijl(X+12,152,314,152,{k:ROOD})+T(Math.min(270,(X+314)/2),172,`nog ${nl(s.d,s.d<.95?1:0)} m`,{m:15,k:ROOD}):T(250,168,'bijna 0 m',{m:15,k:ROOD}));}}));

  /* Een brug waaruit één plank ontbreekt. */
  zet('li-brug',maak({naam:'Een brug waaruit één plank mist',hoog:186,scenes:[
    ['Een schuine brug. Op één plek mist een plank: daar is geen hoogte.',{a:0}],['Loop van links naar het gat. Je komt steeds dichter bij hoogte 4.',{a:1}],['Loop van rechts naar het gat. Ook daar kom je bij hoogte 4 uit.',{b:1}],
    ['Je weet dus precies hoe hoog de plank hoort te zitten: op 4. Dat is de limiet.',{c:1}]],
  teken:s=>{const y=x=>150-(x-20)*.3,o=(x,k,op)=>groep(op??1,V([[x+1,y(x)],[x+27,y(x+28)],[x+27,y(x+28)+9],[x+1,y(x)+9]],{k,d:1.5}));return rij(11,i=>i===6?'':o(20+i*29,2))+(s.c>0?`<g transform="translate(0 ${(-40*(1-s.c)).toFixed(1)})">${o(20+6*29,3,s.c)}</g>`:'')+mens(40+134*(s.a||0)*(1-.0),y(48+134*(s.a||0))+1,1)+mens(336-100*(s.b||0),y(344-100*(s.b||0))+3,3)+L(14,y(208)+1,350,y(208)+1,{s:1,k:GRIJS,d:1.5})+T(22,y(208)-6,'4',{m:17,k:ROOD});}}));

  /* Twee wegen die wel of niet op dezelfde hoogte uitkomen. */
  zet('li-weg',maak({naam:'Twee stukken weg komen eerst op verschillende hoogte uit en daarna op dezelfde hoogte',hoog:180,scenes:[
    ['Van links loopt de weg naar hoogte 2. Van rechts loopt hij naar hoogte 4. Er zit een sprong in.',{h:4}],
    ['Vraag twee mensen waar de weg bij het midden is. De een zegt 2, de ander 4. Er is dus geen limiet.',{h:4,q:1}],
    ['Zakt het rechterstuk naar hoogte 2, dan zijn ze het eens. De weg sluit aan: continu.',{h:2,q:1}]],
  teken:s=>{const Y=h=>160-h*28,l=x=>Y(1+(x-16)/164),r=x=>Y(s.h+.9*(x-180)/164);return L(180,14,180,166,{s:1,k:GRIJS,d:1.5})+L(16,l(16),180,l(180),{d:7,k:VAK})+L(180,r(180),344,r(344),{d:7,k:ROOD})+mens(158,l(158)-4,1)+mens(204,r(204)-4,3)+groep(s.q,T(118,l(150)-34,'„2”',{m:18,k:VAK})+T(250,r(204)-24,`„${nl(s.h,0)}”`,{m:18,k:ROOD}));}}));

  /* Pizza's verdelen: 6 over 2, 0 over 0, 5 over 0. */
  zet('li-pizza',maak({naam:'Pizza’s verdelen over borden: zes over twee, vijf over nul en nul over nul',hoog:190,scenes:[
    ['6 pizza’s over 2 borden: 3 per bord. Een gewoon antwoord.',{}],['5 pizza’s over 0 borden. Dat gaat niet. Hoe kleiner het aantal borden, hoe hoger de stapel wordt.',{}],['0 pizza’s over 0 borden. Elk antwoord past, dus je weet niets. Je moet eerst beter kijken.',{}]],
  teken:(s,i)=>{const pz=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="9" fill="#f4b03c" stroke="${INKT}" stroke-width="1.8"/><ellipse cx="${x}" cy="${y-1}" rx="22" ry="5.5" fill="#e2635c"/>`,bord=x=>`<ellipse cx="${x}" cy="140" rx="46" ry="10" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;return L(20,152,340,152,{d:3})+(i===0?bord(110)+bord(250)+rij(3,q=>pz(110,132-q*15)+pz(250,132-q*15))+T(180,66,'6 : 2 = 3',{m:22,k:VAK}):i===1?rij(5,q=>pz(110,140-q*15))+T(252,100,'5 : 0',{m:26,k:ROOD})+T(252,126,'kan niet',{m:17,k:ROOD}):T(180,84,'0 : 0 = ?',{m:28,k:BRUIN})+T(180,118,'0 · 3 = 0 en 0 · 8 = 0',{m:17}));}}));

  /* Een rechthoek: oppervlakte gedeeld door breedte blijft de hoogte, ook als hij heel smal wordt. */
  uit.recht={h:3,b:[4,2,.5,.05]};
  zet('li-rechthoek',maak({naam:'Een rechthoek wordt steeds smaller, maar oppervlakte gedeeld door breedte blijft drie',hoog:190,scenes:[
    ['Een rechthoek: breedte 4, hoogte 3, oppervlakte 12. Deel oppervlakte door breedte: 3.',{b:4}],['Half zo breed: oppervlakte 6, breedte 2. Delen geeft weer 3.',{b:2}],['Nog smaller: 1,5 gedeeld door 0,5 is weer 3.',{b:.5}],
    ['Bij breedte 0 staat er 0/0. Maar je ziet waar het naartoe gaat: 3. De breedte is de factor die je wegstreept.',{b:.05}]],
  teken:(s,i)=>{const w=s.b*44,x=40;return R(x,30,Math.max(w,1.5),126,{k:1})+T(24,98,'3',{m:18,k:ROOD})+T(x+Math.max(w/2,6),176,i===3?'bijna 0':nl([4,2,.5][i],i===2?1:0),{m:16,k:BRUIN,a:i>1?'start':'middle'})+T(282,72,i===3?'0/0':`${nl([12,6,1.5][i],i===2?1:0)} : ${nl([4,2,.5][i],i===2?1:0)}`,{m:22})+T(282,108,i===3?'nadert 3':'= 3',{m:22,k:ROOD});}}));

  /* Aandeel van 5x in 6x² + 5x bij grote x. */
  uit.deel=x=>5*x/(6*x*x+5*x);
  zet('li-aandeel',maak({naam:'Een balk laat zien welk deel van 6x² + 5x van het stuk 5x komt',hoog:170,scenes:[[1,'Neem 6x² + 5x met x = 1. Dan is het stuk 5x bijna de helft van het geheel.'],[10,'Bij x = 10 is 6x² al 600 en 5x maar 50. Het kleine stuk is nog 8%.'],[100,'Bij x = 100 is 6x² gelijk aan 60 000 en 5x aan 500. Dat is nog geen 1%.']].map(([x,t],i,l)=>[t+(i===2?' Daarom mag je het weglaten.':''),{p:uit.deel(x)}]),
  teken:(s,i)=>{const w=320,q=w*s.p;return T(20,46,`x = ${[1,10,100][i]}`,{m:20,a:'start'})+R(20,64,w-q,46,{k:1})+R(20+w-q,64,Math.max(q,1.5),46,{k:2})+T(20+(w-q)/2,94,'6x²',{m:20})+(q>40?T(20+w-q/2,94,'5x',{m:20}):'')+T(340,140,`5x: ${nl(100*s.p,s.p<.02?1:0)}%`,{m:18,k:BRUIN,a:'end'});}}));

  /* Eén liter in een glas van breedte x: hoogte 1/x. */
  uit.glas=x=>1/x;
  zet('li-glas',maak({naam:'Dezelfde hoeveelheid water in een smal en in een breed glas',hoog:206,scenes:[
    ['Een vaste hoeveelheid water in een bak van breedte 1. Het water staat 1 hoog.',{b:1}],['Maak de bak half zo breed. Het water komt twee keer zo hoog.',{b:.5}],['Bij breedte 0,25 staat het 4 hoog. Hoe dichter bij breedte 0, hoe hoger. Dat is een verticale asymptoot.',{b:.25}],
    ['Maak de bak juist breed. Het water wordt een dun laagje, maar het raakt nooit helemaal op hoogte 0. Dat is een horizontale asymptoot.',{b:6}]],
  teken:s=>{const e=42,w=s.b*e,h=uit.glas(s.b)*e,x=180-w/2;return L(20,190,340,190,{d:3})+R(x,190-h,w,h,{k:BLAUW,r:false})+lijnpad([[x,12],[x,190],[x+w,190],[x+w,12]],{d:3})+T(s.b>3?180:x+w+50,s.b>3?160:Math.max(36,190-h/2),`hoog ${nl(uit.glas(s.b),s.b>3?2:1)}`,{m:17,k:ROOD})+(s.b>3?'':T(x-52,184,`breed ${nl(s.b,2)}`,{m:15,k:BRUIN}));}}));

  /* Boog en loodlijn bij een kleine hoek. */
  uit.boog=[1.2,.6,.2].map(u=>[u,Math.sin(u)/u]);
  zet('li-boog',maak({naam:'Bij een kleine hoek zijn de boog en de rechte lijn bijna even lang',hoog:206,scenes:uit.boog.map(([u,q],i)=>[i===0?'Een cirkel met straal 1. De boog heeft lengte u. De rechte lijn omlaag heeft lengte sin u. De boog is duidelijk langer.':i===1?'Maak de hoek kleiner. Boog en lijn gaan op elkaar lijken.':'Bij een heel kleine hoek zie je geen verschil meer. De verhouding sin u : u gaat naar 1.',{u}]),
  teken:s=>{const x=30,y=190,r=176,h=s.u*180/PI,p=pk(x,y,r,h);return L(x,y,x+r+8,y,{d:2})+L(x,y,...p,{d:2})+boog(x,y,r,0,h,{k:VAK,d:6})+L(p[0],p[1],p[0],y,{k:ROOD,d:4})+T(296,76,`boog ${nl(s.u,2)}`,{m:17,k:VAK})+T(296,104,`lijn ${nl(Math.sin(s.u),2)}`,{m:17,k:ROOD})+T(280,136,`lijn : boog = ${nl(Math.sin(s.u)/s.u,2)}`,{m:16});}}));

  /* Twee fietsers die samen vertrekken: de verhouding van de afstanden is die van de snelheden. */
  zet('li-fiets',maak({naam:'Twee fietsers vertrekken tegelijk; de ene rijdt twee keer zo snel',hoog:176,scenes:[
    ['Twee fietsers staan bij de start. Allebei hebben ze 0 meter gereden. De verhouding is 0/0.',{t:0}],['Kijk naar hun snelheid. De bovenste gaat 6 meter per seconde, de onderste 3.',{t:.35}],['Vlak na de start is de bovenste dus 2 keer zo ver. De verhouding van de afstanden is die van de snelheden: 6/3 = 2.',{t:1}]],
  teken:(s,i)=>{const fiets=(x,y,k)=>C(x-12,y-9,9,{k:0})+C(x+12,y-9,9,{k:0})+lijnpad([[x-12,y-9],[x-4,y-24],[x+9,y-24],[x+12,y-9]],{k,d:3})+C(x-2,y-42,6,{k:3})+L(x-3,y-36,x-4,y-24,{d:4,k});return L(38,20,38,160,{s:1})+T(38,174,'start',{m:14})+rij(2,q=>{const y=76+q*78,a=(q?120:240)*s.t;return L(20,y,350,y,{d:2.5})+L(38,y+6,38+a,y+6,{k:q?VAK:ROOD,d:4})+fiets(40+a,y,q?VAK:ROOD)+(i?T(326,y-46,q?'3 m/s':'6 m/s',{m:15,k:q?VAK:ROOD}):'');});}}));

  /* Een vlo springt steeds de helft van de rest. */
  uit.vlo=n=>1-.5**n;
  zet('li-vlo',maak({naam:'Een vlo springt op een meetlat steeds de helft van wat er nog over is',hoog:160,scenes:[
    ['Een vlo springt over een lat van 1 meter. De eerste sprong is ½ meter.',{n:1}],['Dan ¼ meter. Samen ¾.',{n:2}],['Dan ⅛ meter. Samen ⅞. De rest is steeds even groot als de laatste sprong.',{n:3}],['Zo gaat het door. De som van 1, 2, 3, … sprongen gaat naar 1, en komt er nooit voorbij.',{n:8}]],
  teken:(s,i)=>{const P=v=>24+v*312,x=P(uit.vlo(s.n));return R(24,104,312,16,{k:2})+T(24,140,'0',{m:16})+T(336,140,'1',{m:16})+rij(8,q=>s.n>=q+.95?sprong(P(uit.vlo(q)),P(uit.vlo(q+1)),100,Math.max(4,60*.6**q),{k:VAK}):'')+C(x,97,5,{k:3})+T(24+(x-24)/2,140,i===3?'bijna 1':['½','¾','⅞'][i],{m:18,k:ROOD});}}));

  /* Harmonische reeks in groepen: elke groep is minstens een half. */
  uit.groep=k=>{let s=0;for(let n=2**(k-1)+1;n<=2**k;n++)s+=1/n;return s;};
  zet('li-groepen',maak({naam:'De termen van de harmonische reeks in groepen die elk minstens een half zijn',hoog:196,scenes:[
    ['Neem ½. Dat is de eerste groep.',{g:1}],['⅓ + ¼ is samen meer dan ½, want ⅓ is groter dan ¼, en ¼ + ¼ is al ½.',{g:2}],['De volgende 4 termen, van 1/5 tot en met 1/8, zijn samen ook meer dan ½.',{g:3}],['Dan 8 termen, dan 16, enzovoort. Je kunt altijd weer een half erbij krijgen. De som stopt dus nooit.',{g:4}]],
  teken:s=>L(30,176,350,176,{d:2.5})+L(30,176-60,350,176-60,{s:1,k:ROOD,d:2})+T(16,122,'½',{m:18,k:ROOD})+rij(4,q=>{const k=q+1;let y=176;const o=klem(s.g-q);return groep(o,rij(2**q,j=>{const n=2**q+1+j,h=120/n;y-=h;return R(50+q*76,y,50,h,{k:j%2?2:1,d:k===4?1:1.5});})+T(75+q*76,192-0,`${2**q} ${q?'termen':'term'}`,{m:14}));})+T(190,30,'elke stapel is minstens ½ hoog',{m:16,k:BRUIN})}));

  /* Vierkanten met zijde 1/n passen samen in een strook. */
  uit.vak=(()=>{const o=[];for(let k=0;k<4;k++)for(let n=2**k,x=0;n<2**(k+1);n++){o.push({n,x,y:k===0?0:[0,0,.5,.75][k],z:1/n});x+=1/n;}return o;})();
  zet('li-vierkanten',maak({naam:'Vierkanten met zijde 1, een half, een derde enzovoort passen samen in een vak van 2 bij 1',hoog:200,scenes:[
    ['Een vierkant met zijde 1. De oppervlakte is 1.',{n:1}],['Daarnaast vierkanten met zijde ½ en ⅓. Samen passen ze in een rij die ½ hoog is.',{n:3}],['De volgende vier passen in een rij van ¼ hoog, de acht daarna in ⅛.',{n:15}],
    ['Zo past alles in een vak van 2 bij 1. De som 1 + ¼ + 1/9 + … blijft dus kleiner dan 2.',{n:15,r:1}]],
  teken:s=>{const e=160,x0=20,y0=16;return R(x0,y0,2*e,e,{k:'#fff',d:3,r:(s.r||0)>.5?ROOD:GRIJS})+uit.vak.map((q,i)=>i<s.n?R(x0+(q.n===1?0:e)+q.x*e,y0+(e-q.y*e-q.z*e),q.z*e,q.z*e,{k:i%3+1,d:1.4,o:klem(s.n-i)})+(q.n<4?T(x0+(q.n===1?0:e)+(q.x+q.z/2)*e,y0+e-q.y*e-q.z*e/2+6,['1','¼','1/9'][q.n-1],{m:16,o:klem(s.n-i)}):''):'').join('')+T(180,196,'2 breed, 1 hoog',{m:14,k:(s.r||0)>.5?ROOD:GRIJS});}}));

  /* Een stuiterbal: 60% terug of 120% terug. */
  zet('li-stuiter',maak({naam:'Een bal die steeds lager stuitert en een bal die steeds hoger stuitert',hoog:196,scenes:[
    ['Een bal stuitert terug tot 60% van de vorige hoogte. De verhouding is steeds 0,6.',{q:.6,n:1}],['De stuiten worden snel kleiner. Alle hoogtes samen geven een vast getal: L is kleiner dan 1.',{q:.6,n:6}],['Stel dat een bal steeds 120% terugkomt. Dan wordt elke stuit hoger en is er geen som: L is groter dan 1.',{q:1.2,n:6}]],
  teken:s=>{const h0=s.q>1?56:140*Math.min(1,1+(.6-s.q)*1),h=i=>Math.min(170,(140-84*klem((s.q-.6)/.6))*s.q**i),b=54;let o=L(10,184,350,184,{d:3});for(let i=0;i<6;i++){const z=klem(s.n-i);if(z>.01)o+=lijnpad(Array.from({length:21},(_,j)=>{const u=j/20*z;return [16+b*(i+u),184-h(i)*4*u*(1-u)];}),{k:s.q>1?ROOD:VAK,d:3});}const i=Math.min(5,Math.ceil(s.n-1e-6)-1),u=klem(s.n-i);return o+C(16+b*(i+u),178-h(i)*4*u*(1-u),8,{k:2})+T(300,24,`keer ${nl(s.q,1)}`,{m:18,k:s.q>1?ROOD:VAK});}}));

  /* Een lantaarn schijnt tot een vaste afstand. */
  zet('li-lantaarn',maak({naam:'Een lantaarn verlicht de weg tot een vaste afstand naar links en rechts',hoog:190,scenes:[
    ['Een lantaarn staat bij x = 0. Hij verlicht de weg tot 1 meter naar links en naar rechts.',{x:0}],['Sta je bij x = 0,5, dan sta je in het licht. Daar werkt de reeks: 1 + 0,5 + 0,25 + … = 2.',{x:.5}],['Bij x = 1,5 is het donker. Daar worden de termen steeds groter: 1 + 1,5 + 2,25 + …',{x:1.5}],['Hoe ver het licht komt, heet de straal. Hier is R = 1.',{x:1.5,r:1}]],
  teken:s=>{const P=v=>180+v*96;return V([[180,34],[P(1),158],[P(-1),158]],{k:'#fff1b8',r:false})+L(6,158,354,158,{d:3})+L(180,158,180,34,{d:5,k:GRIJS})+C(180,30,11,{k:2})+rij(5,i=>L(P(i-2)*.94+10.8,158,P(i-2)*.94+10.8,158,{d:1}))+[-1,0,1].map(v=>L(P(v),152,P(v),164,{d:2})+T(P(v),182,nl(v,0),{m:16})).join('')+(s.x>.02?mens(P(s.x),156,s.x<1?1:'grijs'):'')+groep(s.r,pijl(184,120,P(1),120,{k:ROOD})+T(228,110,'R = 1',{m:16,k:ROOD}));}}));

  /* eˣ namaken: hoogte, helling, kromming. */
  uit.exp=[x=>1,x=>1+x,x=>1+x+x*x/2,x=>1+x+x*x/2+x**3/6];
  zet('li-namaken',maak({naam:'De grafiek van e tot de macht x wordt stap voor stap nagemaakt',hoog:206,scenes:[
    ['Je wilt de blauwe grafiek van eˣ namaken bij x = 0. Begin met de goede hoogte: 1.',{b:0,c:0,d:0}],['Geef de lijn ook de goede helling: 1 + x. Vlak bij 0 past hij al.',{b:1}],['Buig de lijn mee met de grafiek: tel ½x² erbij.',{c:1}],['Nog een stukje: x³/6 erbij. Je past nu over een veel groter stuk.',{d:1}]],
  teken:(s,i)=>{const S=stelsel({x:[-3,3],y:[-1,7],h:176,b:14,stap:1});return S.raster({xs:[-2,2],ys:[1,4]})+S.graf(Math.exp,{k:VAK,d:4})+S.graf(x=>1+s.b*x+s.c*x*x/2+s.d*x**3/6,{k:ROOD,s:1,d:3})+C(...S.P(0,1),5,{k:2})+T(96,34,['1','1 + x','1 + x + ½x²','… + x³/6'][i],{m:17,k:ROOD});}}));

  /* Een parabooltje schuift langs een golf. */
  zet('li-schuiven',maak({naam:'Een klein stukje parabool schuift langs een golvende grafiek en past zich steeds aan',hoog:190,scenes:[
    ['De rode streeplijn past bij x = 0. Hier is hij toevallig recht. Verderop past hij niet meer.',{a:0}],['Wil je iets weten rond x = 2? Schuif het midden dan naar 2. Je meet daar opnieuw hoogte, helling en kromming.',{a:2}],['Bij x = 4 krijg je weer een andere parabool. Je rekent steeds met de afstand tot het midden: x − a.',{a:4}]],
  teken:s=>{const S=stelsel({x:[-1,6],y:[-2,2],h:150,b:16}),a=s.a,f=Math.sin;return S.raster({xs:[2,4],ys:[1,-1]})+S.graf(f,{k:VAK,d:4})+S.graf(x=>f(a)+Math.cos(a)*(x-a)-f(a)*(x-a)**2/2,{k:ROOD,s:1,d:3},Math.max(-1,a-1.7),Math.min(6,a+1.7))+L(...S.P(a,f(a)),S.X(a),S.Y(0),{s:1,k:GRIJS,d:1.5})+C(...S.P(a,f(a)),6,{k:2})+T(300,184,`midden a = ${nl(a,0)}`,{m:16,k:ROOD});}}));

  /* sin x met steeds meer termen. */
  uit.sin=(x,m)=>{let s=0;for(let i=0;i<m;i++)s+=(i%2?-1:1)*x**(2*i+1)/fac(2*i+1);return s;};
  zet('li-golf',maak({naam:'De reeks van sin x volgt met elke term een groter stuk van de golf',hoog:190,scenes:[
    ['Eén term: x. Een rechte lijn past alleen vlak bij 0.',{m:1}],['Twee termen: x − x³/6. De lijn buigt mee over de eerste top.',{m:2}],['Vier termen: nu gaat het goed tot voorbij x = 3.',{m:4}],['Zeven termen: een hele golf naar links en naar rechts. Met genoeg termen kom je zo ver als je wilt.',{m:7}]],
  teken:(s,i)=>{const S=stelsel({x:[-8,8],y:[-3,3],h:150,b:16,l:30,w:304}),n=Math.floor(s.m),r=s.m-n;return S.raster({xs:[-6,6],ys:[1,-1]})+S.graf(Math.sin,{k:VAK,d:4})+S.graf(x=>uit.sin(x,n)*(1-r)+uit.sin(x,n+1)*r,{k:ROOD,s:1,d:3})+T(180,186,`${[1,2,4,7][i]} ${i?'termen':'term'}`,{m:16,k:ROOD});}}));

  /* Heen en weer springen rond ln 2. */
  uit.heen=[1,1/2,1/3,1/4,1/5].map((_,i,l)=>l.slice(0,i+1).reduce((s,q,j)=>s+(j%2?-q:q),0));
  zet('li-heenweer',maak({naam:'De som van een wisselende reeks springt heen en weer rond de echte waarde',hoog:180,scenes:[
    ['Neem 1 − ½ + ⅓ − ¼ + … Begin bij 1. Dat is te veel.',{n:0}],['Trek ½ af. Nu heb je te weinig. De echte waarde ligt ertussen.',{n:1}],['Tel ⅓ op: weer te veel, maar minder. Trek ¼ af: weer te weinig.',{n:3}],['De echte waarde zit altijd tussen twee opvolgende sommen. Je zit er dus nooit verder naast dan de volgende stap.',{n:4}]],
  teken:s=>{const P=v=>26+(v-.4)*500,w=[1.02,...uit.heen];return L(16,120,344,120,{d:3})+[.5,1].map(v=>L(P(v),114,P(v),126,{d:2})+T(P(v),146,nl(v,1),{m:15})).join('')+L(P(Math.LN2),30,P(Math.LN2),128,{k:GROEN,s:1,d:2.5})+T(P(Math.LN2),166,'0,693',{m:16,k:GROEN})+rij(4,i=>s.n>=i+.95?sprong(P(uit.heen[i]),P(uit.heen[i+1]),116,74-14*i,{k:i%2?VAK:ROOD}):'')+(()=>{const i=Math.floor(s.n),r=s.n-i,v=uit.heen[i]+((uit.heen[i+1]??uit.heen[i])-uit.heen[i])*r;return C(P(v),114,7,{k:2});})();}}));

  /* Drie breuken die alle drie 0/0 geven. */
  uit.nulnul=[[x=>2*x,'2x/x',2],[x=>x*x,'x²/x',0],[x=>4*x,'4x/x',4]];
  zet('li-nulnul',maak({naam:'Drie breuken die bij nul alle drie 0/0 geven, maar naar verschillende getallen gaan',hoog:196,scenes:uit.nulnul.map(([,t,a],i)=>[['2x/x geeft bij x = 0 ook 0/0. Maar de grafiek is overal 2, met een gat.','x²/x geeft ook 0/0. Deze gaat naar 0.','4x/x geeft weer 0/0, en gaat naar 4. Je ziet: 0/0 zelf vertelt je niets.'][i],{i}]),
  teken:(s,i)=>{const S=stelsel({x:[-3,3],y:[-1,5],h:160,b:16}),[f,t,a]=uit.nulnul[i];return S.raster({xs:[-2,2],ys:[2,4]})+S.graf(x=>i===1?x:a,{k:VAK,d:4})+C(...S.P(0,a),6,{k:0,r:ROOD,d:3})+T(S.X(1.9),S.Y(i===2?2.9:4.3),t,{m:20,k:VAK})+T(S.X(-1.8),S.Y(i===2?2.9:3.3),`naar ${a}`,{m:17,k:ROOD});}}));

  /* Met en zonder faculteit. */
  uit.krom={goed:x=>1+x+x*x/2,fout:x=>1+x+x*x};
  zet('li-krom',maak({naam:'Een parabool zonder faculteit buigt twee keer zo hard als eˣ',hoog:206,scenes:[
    ['Blauw is eˣ. De rode lijn is 1 + x + x², zonder te delen. Hij buigt te hard. Links zie je dat goed.',{c:1}],['Differentieer x² twee keer: je krijgt 2. Bij eˣ moet dat 1 zijn. De kromming is dus 2 keer te groot.',{c:1,q:1}],['Deel door 2! = 2. Nu klopt de kromming en past de lijn.',{c:.5}]],
  teken:s=>{const S=stelsel({x:[-2,1],y:[-1,3],h:176,b:14});return S.raster({xs:[-1,1],ys:[1,2]})+S.graf(Math.exp,{k:VAK,d:4})+S.graf(x=>1+x+s.c*x*x,{k:s.c>.75?ROOD:GROEN,s:1,d:3})+C(...S.P(0,1),5,{k:2})+T(100,36,s.c>.75?'1 + x + x²':'1 + x + ½x²',{m:17,k:s.c>.75?ROOD:GROEN});}}));
  return uit;
})();
const HULP={
  'dichterbij':{
    snap:`<p>Bij een limiet gaat het niet om <b>aankomen</b>, maar om waar je naartoe op weg bent.</p><div data-uh-anim="li-deur"></div><p>Je kunt een limiet ook proberen met je rekenmachine. Vul 1,9 in, dan 1,99 en dan 1,999. En van de andere kant 2,1 en 2,01.</p>`},
  'gat':{
    snap:`<p>Een functie hoeft op een plek niet te bestaan om daar toch een <b>limiet</b> te hebben. De buren vertellen genoeg.</p><div data-uh-anim="li-brug"></div><p>In een tekening geef je zo’n gat aan met een open rondje.</p>`},
  'links-rechts':{
    snap:`<p>Er is alleen een limiet als iedereen het <b>eens</b> is: wie van links komt en wie van rechts komt.</p><div data-uh-anim="li-weg"></div><p>Bij een functie met twee regels vul je de grens dus twee keer in, één keer in elke regel.</p>`},
  'invullen':{
    snap:`<p>Denk bij een breuk aan <b>eerlijk verdelen</b>. Dan zie je waarom de drie gevallen zo verschillen.</p><div data-uh-anim="li-pizza"></div><p>Begin dus altijd met invullen. Soms ben je dan na één regel al klaar.</p>`},
  'herleiden':{
    snap:`<p>Waarom mag je een factor <b>wegstrepen</b> die 0 wordt? Omdat hij onderweg nog niet 0 is.</p><div data-uh-anim="li-rechthoek"></div><p>Wat overblijft na het wegstrepen, is de hoogte van de rechthoek. Daar kun je de waarde gewoon invullen.</p>`,
    voorkennis:[{naar:'herleidlab.html',tekst:'Herleiden',waarom:'Daar oefen je het ontbinden in factoren.'}]},
  'oneindig':{
    snap:`<p>Een kwadraat groeit veel sneller dan een gewone x. Na een tijdje is de rest <b>niet meer te zien</b>.</p><div data-uh-anim="li-aandeel"></div><p>Je kunt het ook netjes opschrijven: deel elke term boven en onder door de hoogste macht. Stukken zoals 5/x gaan dan naar 0.</p>`},
  'asymptoten':{
    snap:`<p>De formule 1/x heeft een <b>verticale</b> én een <b>horizontale</b> asymptoot. Met water in een bak zie je ze allebei.</p><div data-uh-anim="li-glas"></div><p>Let op: is bij de verticale asymptoot de teller ook 0, dan is het misschien geen asymptoot maar een gat.</p>`},
  'standaard':{
    snap:`<p>In radialen is een hoek de <b>lengte van de boog</b> op een cirkel met straal 1. Daardoor kun je sin u en u met elkaar vergelijken.</p><div data-uh-anim="li-boog"></div><p>In graden werkt dit niet. Zet je rekenmachine bij deze limieten dus op radialen.</p>`},
  'hopital':{
    snap:`<p>Bij 0/0 beginnen teller en noemer allebei bij 0. Dan telt vooral <b>hoe snel</b> ze van 0 weggaan. En snelheid is de afgeleide.</p><div data-uh-anim="li-fiets"></div><p>De regel mag alleen bij 0/0 of ∞/∞. Controleer dat elke keer opnieuw, voordat je weer differentieert.</p>`},
  'deelsommen':{
    snap:`<p>Je kunt niet in het echt oneindig veel getallen optellen. Je telt er steeds <b>één meer</b> op en kijkt waar het heen gaat.</p><div data-uh-anim="li-vlo"></div><p>Een reeks is dus eigenlijk een limiet: de limiet van de som van n termen, als n naar oneindig gaat.</p>`},
  'termen':{
    snap:`<p>Deze reeks groeit heel langzaam, maar hij <b>stopt niet</b>. Dat zie je als je de termen in groepen neemt.</p><div data-uh-anim="li-groepen"></div><p>Elke groep heeft twee keer zoveel termen als de vorige. Voor een grote som heb je dus ontzettend veel termen nodig.</p>`},
  'p-reeks':{
    snap:`<p>1/n² is de oppervlakte van een <b>vierkant</b> met zijde 1/n. Passen al die vierkanten in een vak?</p><div data-uh-anim="li-vierkanten"></div><p>Bij 1/n lukt dat niet: daar wordt elke groep weer minstens een half. Het verschil zit in hoe snel de termen klein worden.</p>`},
  'verhouding':{
    snap:`<p>De verhoudingstest vraagt: met welk getal vermenigvuldig je op den duur om van de ene term bij de <b>volgende</b> te komen?</p><div data-uh-anim="li-stuiter"></div><p>De eerste termen mogen best nog groeien. Het gaat om wat er ver weg in de reeks gebeurt.</p>`},
  'machtreeks':{
    snap:`<p>Een machtreeks werkt vaak alleen in de <b>buurt</b> van het midden. Daarbuiten heb je er niets aan.</p><div data-uh-anim="li-lantaarn"></div><p>Soms is de straal oneindig groot. Dan is de hele weg verlicht. Op de rand zelf moet je apart kijken.</p>`,
    meer:`<p>Waarom stopt de reeks van 1/(1 + x²) bij 1, terwijl die functie overal netjes is? Dat zie je pas met complexe getallen. Bij x = i en x = −i wordt de noemer 0. Die twee punten liggen op afstand 1 van het midden. De straal is altijd de afstand tot het dichtstbijzijnde probleempunt, ook als dat niet op de getallenlijn ligt.</p>`},
  'maclaurin':{
    snap:`<p>Je maakt de grafiek na met steeds meer <b>kenmerken</b>: eerst de hoogte, dan de helling, dan hoe hij buigt.</p><div data-uh-anim="li-namaken"></div><p>Elke afgeleide die je gelijk maakt, laat de veelterm langer meelopen met de grafiek.</p>`},
  'taylor':{
    snap:`<p>Een benadering is het best vlak bij het <b>midden</b>. Kies dat midden dus dicht bij de x die je nodig hebt.</p><div data-uh-anim="li-schuiven"></div><p>Kies ook een punt waar je de afgeleiden makkelijk kunt uitrekenen. Voor √x rond 4,1 is a = 4 handig, want √4 = 2.</p>`},
  'bekend':{
    snap:`<p>Hoe meer termen je neemt, hoe <b>verder</b> de veelterm met de golf meeloopt.</p><div data-uh-anim="li-golf"></div><p>Je kunt ook iets anders invullen. Zet −x² op de plek van x in de reeks van eˣ, en je hebt meteen de reeks van e tot de macht −x².</p>`},
  'fout-schatten':{
    snap:`<p>Bij wisselende tekens ga je steeds een stukje te ver en dan weer terug. De echte waarde zit er <b>tussenin</b>.</p><div data-uh-anim="li-heenweer"></div><p>Zijn alle tekens gelijk, zoals bij eˣ met een positieve x, dan geeft de eerste weggelaten term alleen een schatting. De fout is dan iets groter.</p>`},
  'fout-nul':{
    snap:`<p>Bij 0/0 kan er nog <b>van alles</b> uitkomen. Vergelijk maar drie heel eenvoudige breuken.</p><div data-uh-anim="li-nulnul"></div><p>Schrijf daarom nooit “= 0/0” als antwoord op. Het is een teken dat je nog moet herleiden.</p>`},
  'fout-termen':{geen:'fout en goed staan naast elkaar; waarom de som blijft groeien, zie je in de animatie bij Eerst naar de termen kijken'},
  'fout-faculteit':{
    snap:`<p>De faculteit <b>herstelt</b> wat er bij het differentiëren bij komt. Zonder die deling buigt de lijn te hard.</p><div data-uh-anim="li-krom"></div><p>Bij x³ is het drie keer differentiëren: dan komt er 3 · 2 · 1 = 6 voor. Daarom deel je daar door 3! = 6.</p>`},
  vervolg: [
    { naar: 'differentieren.html', tekst: 'Differentiëren', waarom: 'De afgeleide is een limiet. Daar zie je de snijlijn een raaklijn worden.' },
    { naar: 'integreren.html', tekst: 'Integreren', waarom: 'De integraal is een limiet van een som. Daar maak je de stroken steeds smaller.' }
  ]
};
