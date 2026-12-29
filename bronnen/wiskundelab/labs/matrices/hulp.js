/* Matrices en determinanten — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const MATRIXANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,rij,nl:n1,VAK,BRUIN}=globalThis.WisBeeld,uit={},ROOD='#c2410c',GRIJS='#8a94a6',GROEN='#17703f';
  const haken=(x,y,b,h,o={})=>lijnpad([[x+7,y],[x,y],[x,y+h],[x+7,y+h]],{d:2.5,...o})+lijnpad([[x+b-7,y],[x+b,y],[x+b,y+h],[x+b-7,y+h]],{d:2.5,...o});
  const vak=(x,y,t,{k='none',b=40,h=34,m=18,c,o,r}={})=>R(x-b/2,y-h/2,b,h,{k,r:r||false,o})+T(x,y+6,t,{m,k:c||'#16233b',o});
  const FIG=[[0,0],[0,3],[2,3],[2,2.4],[.7,2.4],[.7,1.8],[1.6,1.8],[1.6,1.2],[.7,1.2],[.7,0]],bld=(A,[x,y])=>[A[0]*x+A[1]*y,A[2]*x+A[3]*y];
  /* Vlak met rooster en letter F. A = [a, b, c, d] rij voor rij. */
  const vlakF=(A,{O=[180,130],m=27,n=4,fig=true,cel=false,kol=true}={})=>{const P=p=>{const q=bld(A,p);return [O[0]+m*q[0],O[1]-m*q[1]];};return rij(2*n+1,i=>L(...P([i-n,-n]),...P([i-n,n]),{k:'#b9c6e6',d:1.5})+L(...P([-n,i-n]),...P([n,i-n]),{k:'#b9c6e6',d:1.5}))+(cel?V([[0,0],[1,0],[1,1],[0,1]].map(P),{k:2,o:.7,r:false}):'')+(fig?V(FIG.map(p=>P([p[0]*.9,p[1]*.9])),{k:1,o:.8}):'')+(kol?pijl(...P([0,0]),...P([1,0]),{k:VAK,d:5})+pijl(...P([0,0]),...P([0,1]),{k:BRUIN,d:5}):'');};

  /* Boodschappen: 2 broden en 3 pakken melk; prijzen 4 en 1 euro. */
  zet('mx-winkel',maak({naam:'Een boodschappenlijst als rij wordt vermenigvuldigd met een prijslijst als kolom',hoog:216,scenes:[
    ['Je koopt 2 broden en 3 pakken melk. Dat is een rij.',{u:0,s:0}],
    ['De prijzen staan in een kolom: brood 4 euro, melk 1 euro.',{u:0,s:0}],
    ['Leg de rij op de kolom. Brood hoort bij brood, melk hoort bij melk.',{u:1}],
    ['Vermenigvuldig en tel op: 2 · 4 + 3 · 1 = 11 euro.',{u:1,s:1}]],
  teken:(q,i)=>{const kx=236,p=[[70,60],[130,60]],d=[[176,74],[176,134]],w=(a,b)=>a+(b-a)*q.u;return (q.u<.05?T(100,30,'boodschappen',{m:15,k:VAK})+haken(44,40,112,40):'')+vak(w(70,176),w(60,74),'2',{k:1})+vak(w(130,176),w(60,134),'3',{k:1})+(i>=1?T(kx+20,30,'prijs',{m:15,k:BRUIN})+haken(kx-12,52,64,104)+vak(kx+20,74,'€ 4',{k:2,b:44})+vak(kx+20,134,'€ 1',{k:2,b:44}):'')+(q.u<.5?T(70,100,'brood',{m:14,k:GRIJS})+T(130,100,'melk',{m:14,k:GRIJS}):T(120,80,'brood',{m:15,k:GRIJS})+T(120,140,'melk',{m:15,k:GRIJS})+T(210,80,'·')+T(210,140,'·'))+(q.s>.5?T(312,80,'= 8')+T(312,140,'= 3')+T(180,198,'8 + 3 = 11 euro',{k:ROOD,m:20}):'');}}));

  /* Passen de maten? */
  zet('mx-maten',maak({naam:'Twee kaartjes met de maten van matrices schuiven tegen elkaar; de binnenste getallen moeten gelijk zijn',hoog:190,scenes:[
    ['A is 2 × 3 en B is 3 × 4. Past A · B?',{x:0,f:3}],
    ['Schuif de kaartjes tegen elkaar. De binnenste getallen zijn gelijk: 3 en 3. Het past.',{x:1}],
    ['De buitenste getallen geven de grootte van de uitkomst: 2 × 4.',{x:1}],
    ['Andersom, B · A, zijn de binnenste getallen 4 en 2. Dat past niet.',{x:1}]],
  teken:(q,i)=>{const om=i===3,a=om?['3','4','B']:['2','3','A'],b=om?['2','3','A']:['3','4','B'],g=22*(1-q.x),kaart=(x,t,k)=>R(x,44,130,64,{k})+T(x+34,86,t[0],{m:28})+T(x+65,84,'×',{m:20})+T(x+96,86,t[1],{m:28})+T(x+65,34,t[2],{m:20});return kaart(48-g,a,1)+kaart(182+g,b,2)+(i>=1?lijnpad([[144,112],[144,128],[216,128],[216,112]],{k:om?ROOD:GROEN,d:3})+T(180,150,om?'niet gelijk':'gelijk',{k:om?ROOD:GROEN,m:18}):'')+(i===2?T(180,178,'uitkomst: 2 × 4',{k:VAK,m:20}):'');}}));

  /* Volgorde: draaien en spiegelen. */
  const dr=g=>{const h=g*Math.PI/180;return [Math.cos(h),-Math.sin(h),Math.sin(h),Math.cos(h)];},mm=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];uit.mm=mm;uit.dr=dr;
  zet('mx-volgorde',maak({naam:'De letter F wordt links eerst gedraaid en dan gespiegeld, rechts andersom; de uitkomst verschilt',hoog:226,scenes:[
    ['Twee keer dezelfde letter F.',{l:0,ls:1,r:0,rs:1}],
    ['Links: eerst een kwartslag draaien. Rechts: eerst spiegelen in de staande as.',{l:90,rs:-1}],
    ['Nu de andere stap. Links spiegelen, rechts draaien.',{ls:-1,r:90}],
    ['De uitkomst is verschillend. Bij matrices is dat ook zo: A · B is niet B · A.',{r:90}]],
  teken:q=>{const a=mm([q.ls,0,0,1],dr(q.l)),b=mm(dr(q.r),[q.rs,0,0,1]),f=(A,O,k)=>L(O[0]-78,O[1],O[0]+78,O[1],{k:GRIJS,d:1.5})+L(O[0],O[1]-78,O[0],O[1]+78,{k:GRIJS,d:1.5})+V(FIG.map(p=>{const w=bld(A,p);return [O[0]+24*w[0],O[1]-24*w[1]];}),{k});return f(a,[90,108],1)+f(b,[270,108],2)+L(180,16,180,200,{k:GRIJS,s:1})+T(90,214,'draaien, dan spiegelen',{m:14})+T(270,214,'spiegelen, dan draaien',{m:14});}}));

  /* Matrix als beweging: het rooster schuift mee. */
  zet('mx-rooster',maak({naam:'Een vierkant rooster met de letter F verandert mee met de matrix',hoog:262,scenes:[
    ['Het gewone rooster. De blauwe pijl is (1, 0), de oranje is (0, 1).',{a:1,b:0,c:0,d:1}],
    ['Kolom 1 wordt (2, 1). De blauwe pijl gaat daarheen en het rooster gaat mee.',{a:2,c:1}],
    ['Kolom 2 wordt (−1, 1). Nu gaat ook de oranje pijl naar zijn nieuwe plek.',{b:-1,d:1}],
    ['Twee pijlen bepalen alles. Elk ander punt loopt vanzelf mee.',{a:2,b:-1,c:1,d:1}]],
  teken:q=>vlakF([q.a,q.b,q.c,q.d],{m:24,O:[180,150]})+R(0,0,104,62,{k:'#fff',r:false})+haken(14,10,78,46)+T(38,29,n1(q.a,Math.abs(q.a%1)>.02?1:0),{k:VAK})+T(38,51,n1(q.c,Math.abs(q.c%1)>.02?1:0),{k:VAK})+T(70,29,n1(q.b,Math.abs(q.b%1)>.02?1:0),{k:BRUIN})+T(70,51,n1(q.d,Math.abs(q.d%1)>.02?1:0),{k:BRUIN})}));

  /* ad − bc: a = 3, b = 1, c = 1, d = 2. Grote rechthoek (a+b)(c+d) = 12. */
  uit.stukken={groot:12,driehoekAC:3,driehoekBD:2,vakjes:2,vlak:5};
  zet('mx-oppervlakte',maak({naam:'Uit een rechthoek van 4 bij 3 worden driehoeken en vakjes weggehaald; het parallellogram van 5 blijft over',hoog:250,scenes:[
    ['De kolommen (3, 1) en (1, 2) maken een parallellogram. Hoe groot is dat?',{r:0,t:0,h:0}],
    ['Zet er een rechthoek omheen: 4 bij 3. Dat is 12.',{r:1}],
    ['Haal de vier driehoeken weg. Twee aan twee zijn ze samen 3 en 2.',{t:1}],
    ['Haal de twee hoekvakjes van 1 bij 1 weg. Over: 12 − 3 − 2 − 2 = 5.',{h:1}],
    ['Dat is precies ad − bc = 3 · 2 − 1 · 1 = 5.',{h:1}]],
  teken:(q,i)=>{const m=58,P=(x,y)=>[64+m*x,204-m*y],A=[0,0],a=[3,1],b=[1,2],s=[4,3];return rij(5,k=>L(...P(k,0),...P(k,3),{k:'#dfe5ef',d:1.5}))+rij(4,k=>L(...P(0,k),...P(4,k),{k:'#dfe5ef',d:1.5}))+(q.r>.05?V([P(0,0),P(4,0),P(4,3),P(0,3)],{k:'none',d:3,o:q.r}):'')+(q.t>.05?V([P(0,0),P(3,0),P(3,1)],{k:3,o:q.t})+V([P(4,3),P(1,3),P(1,2)],{k:3,o:q.t})+V([P(0,0),P(1,2),P(0,2)],{k:'#9cc9a8',o:q.t})+V([P(4,3),P(3,1),P(4,1)],{k:'#9cc9a8',o:q.t}):'')+(q.h>.05?R(...P(3,1),m,m,{k:'grijs',o:q.h})+R(...P(0,3),m,m,{k:'grijs',o:q.h}):'')+V([P(...A),P(...a),P(...s),P(...b)],{k:1,o:.8,d:3})+pijl(...P(...A),...P(...a),{k:VAK,d:5})+pijl(...P(...A),...P(...b),{k:BRUIN,d:5})+T(...P(2,1.4),i>=3?'5':'?',{m:26})+T(180,236,['','rechthoek: 4 · 3 = 12','12 − 3 − 2','12 − 3 − 2 − 2 = 5','ad − bc = 6 − 1 = 5'][i],{k:VAK,m:18});}}));

  /* Plat: kolom 2 draait naar kolom 1. */
  zet('mx-plat',maak({naam:'Het vlak wordt platgedrukt als de tweede kolom op dezelfde lijn komt als de eerste',hoog:256,scenes:[
    ['Kolommen (2, 1) en (0, 2). De determinant is 4. Het gele vakje heeft oppervlakte 4.',{b:0,d:2}],
    ['Draai de oranje kolom naar de blauwe toe. Het vakje wordt smaller.',{b:1.4,d:1.4}],
    ['Nu liggen ze op één lijn. Het vakje is weg: de determinant is 0.',{b:2.4,d:1.2}],
    ['Alle punten liggen op één lijn. Je ziet niet meer waar ze vandaan kwamen. Terug kan niet.',{b:2.4,d:1.2}]],
  teken:q=>vlakF([2,q.b,1,q.d],{fig:false,cel:true,m:26,n:3,O:[170,130]})+R(180,216,180,40,{k:'#fff',r:false})+T(350,244,`det = ${n1(2*q.d-q.b,1).replace('−0,0','0').replace(',0','')}`,{k:VAK,a:'end',m:20})}));

  /* Heen en terug. */
  zet('mx-terug',maak({naam:'De letter F wordt door A vervormd en door de inverse weer teruggezet',hoog:256,scenes:[
    ['Hier is de letter F. Nu doet matrix A zijn werk.',{a:1,b:0,c:0,d:1}],
    ['A heeft de F scheef gemaakt.',{a:1,b:1,c:0,d:1}],
    ['A heeft hem ook groter gemaakt. Klaar.',{a:2,b:1,c:0,d:1}],
    ['De inverse doet precies het omgekeerde. De F staat weer zoals eerst.',{a:1,b:0,c:0,d:1}]],
  teken:(q,i)=>vlakF([q.a,q.b,q.c,q.d],{m:22,n:3,O:[100,150],kol:false})+R(258,0,102,256,{k:'#fff',r:false})+T(308,110,['F','A · F','A · F','A⁻¹ · A · F'][i],{k:VAK,m:18})+(i===3?T(308,136,'= F',{k:VAK,m:18}):'')}));

  /* Cramer: oppervlakten vergelijken. v1 = (3, 0,5), v2 = (1, 2), b = 1,6 v1 + 0,8 v2. */
  uit.cramer=()=>{const o=(p,q)=>p[0]*q[1]-p[1]*q[0],a=[3,.5],b=[1,2],x=1.6,y=.8,r=[x*a[0]+y*b[0],x*a[1]+y*b[1]];return {D:o(a,b),Dx:o(r,b),x,y,r,a,b};};
  zet('mx-cramer',maak({naam:'Twee parallellogrammen met dezelfde zijde worden vergeleken; hun verhouding is x',hoog:240,scenes:[
    ['Gezocht: hoeveel keer kolom 1 (blauw) en kolom 2 (oranje) samen de rode pijl geven.',{f:0,s:0}],
    ['Het parallellogram van blauw en oranje heeft oppervlakte D.',{f:1}],
    ['Vervang blauw door x keer blauw. De oppervlakte wordt x keer zo groot.',{f:2,s:0}],
    ['Schuif de bovenkant langs de oranje richting naar de rode pijl. De oppervlakte blijft gelijk. Dit is Dx.',{s:1}],
    ['Dus Dx is x keer D. En dan is x = Dx : D.',{s:1}]],
  teken:(q,i)=>{const X=uit.cramer(),m=44,P=p=>[34+m*p[0],186-m*p[1]],a=X.a,b=X.b,u=[X.x*a[0]+q.s*X.y*b[0],X.x*a[1]+q.s*X.y*b[1]],S=(p,w)=>[p[0]+w[0],p[1]+w[1]],O=[0,0];return (i>=2?V([O,u,S(u,b),b].map(P),{k:3,o:.7}):'')+(i>=1?V([O,a,S(a,b),b].map(P),{k:1,o:i>=2?.45:.7}):'')+pijl(...P(O),...P(X.r),{k:ROOD,d:5})+pijl(...P(O),...P(a),{k:VAK,d:5})+pijl(...P(O),...P(b),{k:BRUIN,d:5})+(i>=1?T(...P([1.7,.95]),'D',{m:22,k:VAK}):'')+(i>=2?T(...P(i===2?[4,1]:[4.4,2.7]),i===2?'x · D':'Dx',{m:22,k:'#9d2f74'}):'')+T(180,228,i===4?'x = Dx : D':'',{m:20,k:VAK});}}));

  /* Lijnen: snijden, evenwijdig, samenvallen. */
  zet('mx-lijnen',maak({naam:'Een lijn draait tot hij evenwijdig is met een andere lijn en schuift er dan overheen',hoog:230,scenes:[
    ['Twee vergelijkingen, twee lijnen. Ze snijden elkaar: één oplossing.',{h:-30,s:40}],
    ['Draai de oranje lijn. Het snijpunt schuift ver weg.',{h:12,s:40}],
    ['Nu lopen ze evenwijdig: D = 0. Er is geen snijpunt en dus geen oplossing.',{h:25,s:40}],
    ['Schuif de oranje lijn op de blauwe. Elk punt is nu een oplossing: oneindig veel.',{h:25,s:0}]],
  teken:(q,i)=>{const M=[180,110],ln=(h,dy,k,d)=>{const t=h*Math.PI/180;return L(M[0]-150*Math.cos(t),M[1]+dy+150*Math.sin(t),M[0]+150*Math.cos(t),M[1]+dy-150*Math.sin(t),{k,d});},t1=Math.tan(25*Math.PI/180),t2=Math.tan(q.h*Math.PI/180),x=Math.abs(t2-t1)>.02?q.s/(t2-t1):null;return ln(25,0,VAK,q.s<2?9:5)+ln(q.h,q.s,'#e08a00',4)+(x!==null&&Math.abs(x)<130&&q.s>2?C(M[0]+x,M[1]-t1*x,7,{k:ROOD}):'')+T(180,220,['1 oplossing','','geen oplossing','oneindig veel oplossingen'][i],{k:VAK,m:20});}}));

  /* Sarrus. */
  zet('mx-sarrus',maak({naam:'Schuine lijnen over een blok van drie bij vijf getallen; drie naar rechts en drie naar links',hoog:230,scenes:[
    ['Een matrix van 3 bij 3.',{e:0,p:0,n:0}],
    ['Schrijf de eerste twee kolommen er nog een keer achter.',{e:1}],
    ['Trek drie lijnen schuin naar rechts. Vermenigvuldig op elke lijn. Tel op: 18 + 2 + 1 = 21.',{p:3}],
    ['Trek drie lijnen schuin naar links. Vermenigvuldig en tel op: 3 + 4 + 3 = 10.',{n:3}],
    ['Trek af: 21 − 10 = 11. Dat is de determinant.',{p:3,n:3}]],
  teken:(q,i)=>{const M=[[2,1,1],[1,3,2],[1,1,3]],X=j=>64+58*j,Y=k=>44+54*k,ln=(j,s,u,k)=>u>.02?L(X(j)-s*14,Y(0)-14,X(j)-s*14+s*(144*Math.min(1,u)),Y(0)-14+(136*Math.min(1,u)),{k,d:9,o:.4}):'';return rij(3,j=>ln(j,1,q.p-j,VAK))+rij(3,j=>ln(4-j,-1,q.n-j,'#e08a00'))+rij(3,k=>rij(5,j=>j<3?T(X(j),Y(k)+7,M[k][j],{m:22}):q.e>.05?T(X(j),Y(k)+7,M[k][j-3],{m:22,k:GRIJS,o:q.e}):''))+lijnpad([[36,20],[36,178]])+lijnpad([[208,20],[208,178]])+T(180,216,['','','blauw: 21','blauw: 21, oranje: 10','21 − 10 = 11'][i],{k:VAK,m:20});}}));

  /* Vegen. */
  const ST=uit.vegen=[[[1,1,1,6],[2,3,1,11],[1,2,3,14]],[[1,1,1,6],[0,1,-1,-1],[1,2,3,14]],[[1,1,1,6],[0,1,-1,-1],[0,1,2,8]],[[1,1,1,6],[0,1,-1,-1],[0,0,3,9]]];
  zet('mx-vegen',maak({naam:'In een blok getallen verschijnen stap voor stap nullen onder de diagonaal',hoog:226,scenes:[
    ['Drie vergelijkingen, alleen de getallen. Rechts staan de uitkomsten.',{a:0}],
    ['Rij 2 min 2 keer rij 1. De eerste 0 is er.',{a:1}],
    ['Rij 3 min rij 1. Nu is x weg uit rij 2 en rij 3.',{a:1}],
    ['Rij 3 min de nieuwe rij 2. Er staat een trap van nullen.',{a:1}],
    ['Rij 3 zegt nu: 3z = 9, dus z = 3. Klim zo omhoog: y = 2 en x = 1.',{a:1}]],
  teken:(q,i,u)=>{const s=ST[Math.min(i,3)],doel=[-1,1,2,2,-1][i],bron=[-1,0,0,1,-1][i],X=[74,130,186,262],Y=k=>50+50*k;return (doel>=0?R(44,Y(doel)-22,250,44,{k:2,o:.45,r:false})+R(44,Y(bron)-22,250,44,{k:1,o:.35,r:false})+pijl(312,Y(bron),312,Y(doel)-4,{k:ROOD,d:4}):'')+['x','y','z'].map((t,j)=>T(X[j],20,t,{m:16,k:GRIJS})).join('')+L(224,28,224,172,{k:GRIJS,d:2})+haken(44,28,250,144)+rij(3,k=>rij(4,j=>T(X[j],Y(k)+7,n1(s[k][j]),{m:22,k:j<k&&s[k][j]===0?ROOD:'#16233b'})))+T(180,208,['','rij 2 − 2 · rij 1','rij 3 − rij 1','rij 3 − rij 2','z = 3, y = 2, x = 1'][i],{k:VAK,m:20});}}));
  return uit;
})();

const HULP={
  'wat-is-een-matrix':{
    snap:`<p>Een matrix is gewoon een <b>tabel zonder kopjes</b>. Je laat de woorden weg en zet er haken omheen.</p><p>Onthoud de volgorde met een bioscoop: eerst de <b>rij</b>, dan de <b>stoel</b>. Rij 2, kolom 3 is in het voorbeeld het getal 7.</p>`},
  'optellen':{geen:'plek voor plek optellen staat helemaal uitgewerkt op het bord'},
  'keer-vector':{
    snap:`<p>Denk aan een <b>boodschappenlijst</b> en een prijslijst. De boodschappen zijn de rij, de prijzen zijn de kolom.</p><div data-uh-anim="mx-winkel"></div><p>Een matrix met twee rijen is een lijst van twee klanten. Je krijgt dan twee bedragen.</p>`,
    voorkennis:[{naar:'vectoren.html',tekst:'Vectoren en coördinaten',waarom:'Rij keer kolom is hetzelfde als het inproduct.'}]},
  'keer-matrix':{
    snap:`<p>Controleer eerst of de matrices <b>passen</b>. Schrijf de maten naast elkaar op, zoals dominostenen.</p><div data-uh-anim="mx-maten"></div><p>Wijs bij het rekenen met je linkerhand de rij aan en met je rechterhand de kolom.</p>`,
    meer:`<p>Waarom deze vreemde regel? A · B betekent: doe <b>eerst B, dan A</b>. Kolom 1 van B is de plek waar (1, 0) na B terechtkomt. Laat A daarop los en je krijgt kolom 1 van A · B. Rij keer kolom is dus precies twee bewegingen na elkaar.</p>`},
  'volgorde':{
    snap:`<p>Eerst je sokken aan en dan je schoenen is iets anders dan <b>andersom</b>. Met bewegingen is dat ook zo.</p><div data-uh-anim="mx-volgorde"></div><p>Let op: A · B betekent <b>eerst B, dan A</b>. Je leest dus van rechts naar links.</p>`,
    meer:`<p>Soms maakt de volgorde niet uit. Twee draaiingen om hetzelfde punt mag je omwisselen: eerst 30° en dan 50° geeft hetzelfde als eerst 50° en dan 30°. Ook de eenheidsmatrix I kun je altijd omwisselen: A · I = I · A = A.</p>`},
  'beweging':{
    snap:`<p>Je hoeft maar <b>twee pijlen</b> te volgen. De rest van het vlak gaat vanzelf mee.</p><div data-uh-anim="mx-rooster"></div><p>Kijk dus altijd eerst naar de kolommen: kolom 1 is de blauwe pijl, kolom 2 de oranje.</p>`,
    meer:`<p>Een draaiing over een willekeurige hoek φ heeft ook een matrix. Kolom 1 is (cos φ, sin φ) en kolom 2 is (−sin φ, cos φ). Vul maar 90° in: dan krijg je de kwartslag. Een computerspel gebruikt zulke matrices voor elk beeldje dat je ziet.</p>`},
  'determinant':{
    snap:`<p>Waarom is die oppervlakte <b>ad − bc</b>? Reken het na met een rechthoek eromheen.</p><div data-uh-anim="mx-oppervlakte"></div><p>Zo hoef je nooit driehoeken weg te knippen. Vermenigvuldig schuin en trek af.</p>`,
    meer:`<p>Een negatieve determinant betekent dat het vlak ook <b>gespiegeld</b> is. De blauwe en de oranje pijl zijn dan van kant gewisseld. De oppervlakte zelf blijft positief: neem de determinant zonder minteken. Bij 3 × 3 is de determinant een inhoud.</p>`},
  'det-nul':{
    snap:`<p>Bij determinant 0 blijft er van een vakje <b>niets</b> over.</p><div data-uh-anim="mx-plat"></div><p>Je herkent het ook aan de getallen: de ene kolom is een veelvoud van de andere.</p>`},
  'inverse':{
    snap:`<p>De inverse is de <b>terugknop</b>. Alles wat A doet, maakt A⁻¹ ongedaan.</p><div data-uh-anim="mx-terug"></div><p>Bij getallen ken je dit al: het omgekeerde van 5 is 1/5, want 5 · 1/5 = 1.</p>`,
    meer:`<p>Reken na waarom de formule klopt. Vermenigvuldig de matrix met rijen (a, b) en (c, d) met de matrix met rijen (d, −b) en (−c, a). Linksboven komt ad − bc, rechtsonder ook. Op de andere plekken valt alles weg: 0. Deel door ad − bc en je hebt de eenheidsmatrix I.</p>`},
  'stelsel':{
    snap:`<p>Vergelijk het met een gewone vergelijking: 5x = 10. Je doet links en rechts keer 1/5, en dan staat er x = 2.</p><p>Met een matrix gaat het net zo. A · v = b. Doe links en rechts keer A⁻¹. Links blijft alleen v over.</p><p>Let op de volgorde: A⁻¹ staat <b>voor</b> b.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar los je een stelsel op zonder matrix.'}]},
  'cramer':{
    snap:`<p>Doe steeds hetzelfde: <b>verwissel één kolom</b> voor de rechterkant.</p><ol><li>D: de gewone getallen.</li><li>Dx: kolom x eruit, rechterkant erin.</li><li>Dy: kolom y eruit, rechterkant erin.</li><li>Deel: x = Dx : D en y = Dy : D.</li></ol>`,
    meer:`<p>Waarom werkt dit? Een determinant is een <b>oppervlakte</b>. Vergelijk twee parallellogrammen.</p><div data-uh-anim="mx-cramer"></div><p>Schuiven langs een zijde verandert de oppervlakte niet: de basis en de hoogte blijven gelijk.</p>`},
  'aantal':{
    snap:`<p>Zie de twee vergelijkingen als <b>twee lijnen</b> en draai er één.</p><div data-uh-anim="mx-lijnen"></div><p>D = 0 zegt alleen dat de lijnen dezelfde kant op lopen. Kijk daarna pas naar de rechterkant.</p>`},
  'sarrus':{
    snap:`<p>Leg je liniaal schuin over de getallen en ga <b>lijn voor lijn</b>.</p><div data-uh-anim="mx-sarrus"></div><p>Staat er ergens een 0 op een lijn? Dan is dat hele product 0. Dat scheelt rekenwerk.</p>`,
    meer:`<p>De regel van Sarrus werkt <b>alleen bij 3 × 3</b>. Voor grotere matrices ontwikkel je naar een rij. Je maakt dan van een 4 × 4 vier kleinere determinanten van 3 × 3. Een computer gebruikt meestal vegen: daarna is de determinant het product van de diagonaal.</p>`},
  'vegen':{
    snap:`<p>Je maakt een <b>trap van nullen</b>. Daarna klim je de trap weer op.</p><div data-uh-anim="mx-vegen"></div><p>Vergeet de rechterkant niet. Die doet bij elke stap gewoon mee.</p>`,
    meer:`<p>Krijg je een rij met alleen nullen? Is de rechterkant ook 0, dan zegt die rij niets en zijn er oneindig veel oplossingen, of soms geen door een andere rij. Staat er 0 = 5, dan is er geen oplossing. Staat er een 0 op de plek waar je mee wilt vegen, verwissel dan twee rijen.</p>`},
  'cramer-drie':{geen:'het idee is hetzelfde als bij De regel van Cramer; daar staat de hulp'},
  'fout-plek':{geen:'fout en goed staan naast elkaar; rij keer kolom staat in de animatie bij Matrix keer vector'},
  'fout-teken':{geen:'fout en goed staan naast elkaar met dezelfde getallen'},
  'fout-inverse':{geen:'fout en goed staan naast elkaar met dezelfde matrix'},
  vervolg: [
    { naar: 'complexe-getallen.html', tekst: 'Rekenen met complexe getallen', waarom: 'Vermenigvuldigen met een complex getal is ook draaien en rekken.' },
    { naar: 'groepen-permutaties.html', tekst: 'Groepen en permutaties', waarom: 'Daar onderzoek je wat er gebeurt als je draaien en spiegelen na elkaar doet.' }
  ]
};
