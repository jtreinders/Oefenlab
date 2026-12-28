/* Lijnen en stelsels — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met zeven animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const LIJNANIM=(()=>{
  const {maak,zet,T,L,R,C,lijnpad,pijl,rij,nl,klem,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',ORANJE='#b45309';
  const stip=(S,x,y,k=ROOD)=>C(S.X(x),S.Y(y),6,{k,r:'#fff'});

  /* De trap onder y = 2x + 1: steeds 1 naar rechts en 2 omhoog. Daarna y = −x + 8: elke trede 1 omlaag. */
  const TR=uit.trap={f:x=>2*x+1,g:x=>-x+8};
  zet('li-trap',maak({naam:'Een trap onder de lijn y = 2x + 1: steeds 1 naar rechts en 2 omhoog',hoog:216,scenes:[
    ['De lijn y = 2x + 1 begint op de y-as bij 1. Dat is b.',{n:0}],
    ['Ga 1 naar rechts. Dan ga je 2 omhoog. Dat is a = 2.',{n:1}],
    ['Elke stap is hetzelfde: 1 naar rechts, 2 omhoog. Zo loopt er een trap onder de lijn.',{n:4}],
    ['Bij a = −1 gaat elke trede 1 omlaag. Die lijn daalt.',{n:4}]],
  teken:(s,i,u)=>{const S=stelsel({x:[0,6],y:[0,10],h:168,ystap:2}),f=i===3?TR.g:TR.f,n=i===3?4*u:s.n,k=i===3?ORANJE:VAK;
    const trap=rij(4,j=>{const p=klem(n-j);if(p<=0)return '';const h=klem(p*2),v=klem(p*2-1);return L(S.X(j),S.Y(f(j)),S.X(j+h),S.Y(f(j)),{k:ROOD,d:3})+(v>0?L(S.X(j+1),S.Y(f(j)),S.X(j+1),S.Y(f(j)+(f(j+1)-f(j))*v),{k:ROOD,d:3}):'');});
    return S.raster({xs:[1,2,3,4,5],ys:[2,4,6,8]})+S.graf(f,{k},0,i===3?4.6:4.4)+trap+stip(S,0,f(0),k)+T(262,i===3?40:142,i===3?'y = −x + 8':'y = 2x + 1',{k});}}));

  /* Van A(2, 1) naar B(6, 9): 4 naar rechts en 8 omhoog, dus 2 omhoog per stap. */
  const HE=uit.helling={A:[2,1],B:[6,9]};HE.dx=HE.B[0]-HE.A[0];HE.dy=HE.B[1]-HE.A[1];HE.a=HE.dy/HE.dx;
  zet('li-helling',maak({naam:'Van A naar B: 4 naar rechts en 8 omhoog, dat is 2 omhoog per stap',hoog:216,scenes:[
    ['Twee punten: A(2, 1) en B(6, 9). Hoe steil is de lijn erdoor?',{h:0,v:0,e:0}],
    ['Loop van A naar B. Eerst 4 naar rechts: dat is het verschil in x.',{h:1}],
    ['Dan 8 omhoog: dat is het verschil in y.',{v:1}],
    ['Verdeel de 8 omhoog eerlijk over de 4 stappen: 8 : 4 = 2 omhoog per stap. Dus a = 2.',{e:1}]],
  teken:s=>{const S=stelsel({x:[0,7],y:[0,10],h:168,ystap:2}),[ax,ay]=HE.A,[bx,by]=HE.B,f=x=>ay+HE.a*(x-ax);
    return S.raster({xs:[2,4,6],ys:[2,4,6,8]})+S.graf(f,{k:VAK},1.5,6.5)+(s.h>0?L(S.X(ax),S.Y(ay),S.X(ax+HE.dx*s.h),S.Y(ay),{k:ROOD,d:4})+(s.h>.9?T(S.X(4),S.Y(ay)-9,'4',{k:ROOD}):''):'')
      +(s.v>0?L(S.X(bx),S.Y(ay),S.X(bx),S.Y(ay+HE.dy*s.v),{k:ROOD,d:4})+(s.v>.9?T(S.X(bx)+14,S.Y(5),'8',{k:ROOD}):''):'')
      +(s.e>0?rij(4,j=>lijnpad([S.P(ax+j,f(ax+j)),S.P(ax+j+1,f(ax+j)),S.P(ax+j+1,f(ax+j+1))],{k:ORANJE,d:2.5,o:s.e})):'')
      +stip(S,ax,ay)+stip(S,bx,by)+T(S.X(ax)-14,S.Y(ay)-10,'A')+T(S.X(bx)-14,S.Y(by)-8,'B')+(s.e>.9?T(118,38,'a = 8 : 4 = 2',{k:VAK}):'');}}));

  /* Terug naar de y-as: vanaf A(2, 1) twee stappen naar links, elke stap 2 omlaag. */
  const TE=uit.terug={A:[2,1],a:2};TE.op=k=>[TE.A[0]-k,TE.A[1]-TE.a*k];TE.b=TE.op(TE.A[0])[1];
  zet('li-terug',maak({naam:'Vanaf A(2, 1) loop je twee stappen terug naar de y-as en kom je uit bij −3',hoog:216,scenes:[
    ['De lijn gaat door A(2, 1) en a = 2. Waar snijdt hij de y-as?',{k:0}],
    ['Stap 1 terug naar links. De lijn gaat dan 2 omlaag: je bent in (1, −1).',{k:1}],
    ['Nog 1 stap terug en weer 2 omlaag. Nu sta je op de y-as, in (0, −3). Dus b = −3.',{k:2}],
    ['Met invullen krijg je hetzelfde: 1 = 2 · 2 + b, dus b = 1 − 4 = −3.',{k:2}]],
  teken:(s,i)=>{const S=stelsel({x:[-1,5],y:[-4,6],h:170,ystap:2}),[x,y]=TE.op(s.k),f=v=>TE.A[1]+TE.a*(v-TE.A[0]);
    return S.raster({xs:[1,2,3,4],ys:[-2,2,4]})+S.graf(f,{k:VAK},x,4.4)+rij(2,j=>{const p=klem(s.k-j);if(p<=0)return '';const [x0,y0]=TE.op(j),h=klem(p*2),v=klem(p*2-1);return L(S.X(x0),S.Y(y0),S.X(x0-h),S.Y(y0),{k:ROOD,d:3})+(v>0?L(S.X(x0-1),S.Y(y0),S.X(x0-1),S.Y(y0-TE.a*v),{k:ROOD,d:3}):'');})
      +stip(S,...TE.A,INKT)+T(S.X(2)-12,S.Y(1)-10,'A')+stip(S,x,y)+(i>=2?T(S.X(0)-8,S.Y(-3)+5,'−3',{k:ROOD,a:'end'}):'')+(i===3?T(112,40,'b = −3',{k:VAK}):'');}}));

  /* Op de x-as is y steeds 0, op de y-as is x steeds 0. */
  uit.assen={f:x=>-x+4};
  zet('li-assen',maak({naam:'Een punt loopt over de x-as en een punt over de y-as',hoog:216,scenes:[
    ['Een punt op de x-as, in (1, 0).',{p:.2,q:0}],
    ['Het punt loopt over de x-as. Het tweede getal blijft 0: y = 0.',{p:1}],
    ['Een ander punt loopt over de y-as. Daar blijft het eerste getal 0: x = 0.',{q:1}],
    ['Zoek je het snijpunt met de x-as? Vul dan y = 0 in. Voor de y-as vul je x = 0 in.',{p:.8,q:8/9}]],
  teken:(s,i)=>{const S=stelsel({x:[-1,6],y:[-1,5],h:168}),px=5*s.p,qy=4.5*s.q,co=(x,y)=>{const h=v=>Number.isInteger(+v.toFixed(3)),d=h(x)&&h(y);return `(${nl(x,h(x)?0:1)}${d?',':';'} ${nl(y,h(y)?0:1)})`;};
    return S.raster({xs:[2,4],ys:[2,4]})+(i===3?S.graf(uit.assen.f,{k:VAK},-.6,4.8):'')+stip(S,px,0)+T(S.X(Math.max(px,1.2)),S.Y(0)-12,co(px,0),{k:ROOD})
      +(i>=2?stip(S,0,qy,ORANJE)+T(S.X(0)+12,S.Y(Math.max(qy,.7))+5,co(0,qy),{k:ORANJE,a:'start'}):'');}}));

  /* Twee taxi's: 3 + 2x en 9 + 0,5x. Na 4 km kosten ze evenveel. */
  const TX=uit.taxi={blauw:x=>3+2*x,oranje:x=>9+.5*x,x:4};
  zet('li-taxi',maak({naam:'De prijs van twee taxi’s loopt op; na 4 kilometer zijn ze even duur',hoog:216,scenes:[
    ['Twee taxi’s. De blauwe kost € 3 om in te stappen en € 2 per km. De oranje kost € 9 en € 0,50 per km.',{x:0}],
    ['De blauwe begint goedkoper. Maar zijn prijs loopt sneller op.',{x:2}],
    ['Na 4 km kosten ze evenveel: € 11. Daar snijden de lijnen elkaar.',{x:4}],
    ['Dat punt vind je door de formules gelijk te stellen: 3 + 2x = 9 + 0,5x.',{x:6}]],
  teken:(s,i)=>{const S=stelsel({x:[0,6],y:[0,16],h:168,ystap:4,l:48}),x=s.x;
    return S.raster({xs:[2,4,6],ys:[4,8,12,16],xnaam:'km',ynaam:'€'})+S.graf(TX.blauw,{k:VAK},0,x)+S.graf(TX.oranje,{k:ORANJE},0,x)+stip(S,Math.min(x,6),TX.blauw(Math.min(x,6)),VAK)+stip(S,x,TX.oranje(x),ORANJE)
      +(i>=2?C(S.X(4),S.Y(11),10,{k:'none',r:ROOD,d:3})+T(S.X(4),S.Y(11)-16,'(4, 11)',{k:ROOD}):T(S.X(Math.max(x,.1))+10,S.Y(TX.blauw(x))+16,`€ ${nl(TX.blauw(x),0)}`,{k:VAK,a:'start',m:14})+T(S.X(Math.max(x,.1))+10,S.Y(TX.oranje(x))-10,`€ ${nl(TX.oranje(x),0)}`,{k:ORANJE,a:'start',m:14}));}}));

  /* x = y + 4 invullen in 3x + y = 20: de x is een doosje met y + 4 erin. */
  const DO=uit.doos={y:2};DO.x=DO.y+4;DO.klopt=3*DO.x+DO.y;
  zet('li-doos',maak({naam:'De x is een doosje; in elk doosje zit y + 4',hoog:190,scenes:[
    ['Je weet: x = y + 4. Zie x als een doosje. In het doosje zit y + 4.',{n:1,o:0,r:0}],
    ['In 3x + y = 20 staat 3 keer zo’n doosje.',{n:3}],
    ['Maak de doosjes open. Zet de inhoud tussen haakjes: 3(y + 4) + y = 20.',{o:1}],
    ['Nu staat er alleen nog y. Haakjes weg: 3y + 12 + y = 20. Dus 4y = 8 en y = 2.',{r:1}]],
  teken:(s,i)=>{const n=Math.round(s.n),X=k=>60+62*k;
    return rij(3,k=>s.n>k+.02?R(X(k)-4,70,58,44,{k:s.o>.5?0:1,o:klem(s.n-k)})+(s.o<.5?T(X(k)+25,99,'x',{m:22,o:klem(s.n-k)}):T(X(k)+25,97,'y + 4',{m:15,k:ROOD,o:s.o})):'')
      +(i===0?T(190,98,'= y + 4',{m:20,a:'start'}):T(X(3)+2,99,'+ y = 20',{m:20,a:'start'}))
      +(i>=2?T(180,150,i===3?'3y + 12 + y = 20':'3(y + 4) + y = 20',{m:20,k:VAK}):'')+(i===3?T(180,178,'y = 2',{m:18,k:ROOD,o:s.r}):'')+(i===0?'':T(180,34,'3x + y = 20',{m:18}));}}));

  /* x + 2y = 8: vier getallenparen op één lijn. */
  const PA=uit.paren={p:[[0,4],[2,3],[4,2],[8,0]],extra:[5,1.5],f:x=>(8-x)/2};
  zet('li-paren',maak({naam:'Vier oplossingen van x + 2y = 8 liggen op één rechte lijn',hoog:206,scenes:[
    ['Zoek getallen x en y waarvoor x + 2y = 8 klopt. Bijvoorbeeld (0, 4): 0 + 2 · 4 = 8.',{n:1,l:0}],
    ['Ook (2, 3), (4, 2) en (8, 0) kloppen. Zet ze als punten in een assenstelsel.',{n:4}],
    ['Ze liggen op één rechte lijn. Elk punt op die lijn is een oplossing, ook (5; 1,5).',{l:1}]],
  teken:s=>{const S=stelsel({x:[0,9],y:[0,5],h:150});
    return S.raster({xs:[2,4,6,8],ys:[1,2,3,4]})+(s.l>0?S.graf(PA.f,{k:VAK,o:s.l},0,8.8):'')+PA.p.map(([x,y],k)=>s.n>k+.02?stip(S,x,y):'').join('')+(s.l>.9?stip(S,...PA.extra,ORANJE):'')+T(250,34,'x + 2y = 8',{k:VAK});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'b-snijpunt':{geen:'één regel: vul x = 0 in; het punt staat in het beeld en komt terug in de trap bij de volgende stap'},
  'a-richting':{
    snap:`<p>De <b>richtingscoëfficiënt</b> zegt hoe steil de lijn is. Je leest hem af als een trap: ga steeds 1 naar rechts en kijk hoeveel je omhoog of omlaag gaat.</p><div data-uh-anim="li-trap"></div><p>Een groter getal geeft hogere treden, dus een steilere lijn.</p>`},
  'a-uitrekenen':{
    snap:`<p>Waarom deel je het verschil in y door het verschil in x? Omdat a zegt hoeveel je omhoog gaat bij <b>één</b> stap naar rechts. Je verdeelt de stijging dus over de stappen.</p><div data-uh-anim="li-helling"></div><p>Trek steeds in dezelfde volgorde af: B min A, boven én onder.</p>`},
  'b-uitrekenen':{
    snap:`<p>Het getal b is de hoogte van de lijn bij x = 0. Je kent een punt en je kent a. Dan kun je over de lijn <b>teruglopen</b> naar de y-as.</p><div data-uh-anim="li-terug"></div><p>Bij een punt ver van de y-as is invullen sneller dan teruglopen.</p>`},
  'snij-assen':{
    snap:`<p>Welke letter maak je 0? Dat haal je snel door elkaar. Onthoud waar de punten liggen: een punt <b>op de x-as</b> heeft hoogte 0.</p><div data-uh-anim="li-assen"></div><p>Bij y = −x + 4 geeft dat de punten (4, 0) en (0, 4).</p>`},
  'snij-lijnen':{
    snap:`<p>In het snijpunt hebben twee lijnen dezelfde x <b>en</b> dezelfde y. Daarom mag je de twee formules aan elkaar gelijk stellen. Vergelijk het met twee prijzen die op één moment gelijk zijn.</p><div data-uh-anim="li-taxi"></div><p class="uh-som">3 + 2x = 9 + 0,5x → 1,5x = 6 → x = 4</p>`,
    voorkennis:[{naar:'vergelijkingen/index.html',tekst:'Vergelijkingen oplossen',waarom:'Daar oefen je het oplossen van een vergelijking met x aan beide kanten.'}]},
  'stelsel-twee':{geen:'benoemt wat een stelsel is; de twee lijnen en hun snijpunt staan in het beeld'},
  'vrijmaken':{geen:'één handeling: breng de andere term naar de overkant; waarom je dit doet, staat bij de volgende stap'},
  'invullen':{
    snap:`<p>Na het vrijmaken weet je wat x <b>is</b>. Overal waar x staat, mag je dat ervoor in de plaats zetten. Vergeet de haakjes niet: het getal ervoor geldt voor de hele inhoud.</p><div data-uh-anim="li-doos"></div><p>Daarna reken je x uit: x = 2 + 4 = 6.</p>`},
  'andere-variabele':{geen:'dezelfde handeling als bij Invullen, nu met een getal; de controle staat in de stap zelf'},
  'optellen':{
    meer:`<p>Optellen werkt alleen als een letter wegvalt. Staat er <b>2y</b> en <b>−y</b>? Vermenigvuldig dan eerst één vergelijking, zodat het wel past.</p><p class="uh-som">x + 2y = 8 en 3x − y = 3<br>tweede × 2: 6x − 2y = 6<br>optellen: 7x = 14, dus x = 2 en y = 3</p><p>Deze manier heet <b>elimineren</b>: je laat één letter verdwijnen.</p>`},
  'getallenparen':{
    snap:`<p>Een vergelijking met x en y heeft niet één oplossing, maar heel veel. Elke oplossing is een <b>paar</b> getallen. Kijk wat er gebeurt als je die paren tekent.</p><div data-uh-anim="li-paren"></div><p>Daarom hoort bij zo’n vergelijking een lijn.</p>`},
  'tekenen-assen':{geen:'gebruikt de twee snijpunten met de assen; welke letter je 0 maakt, staat bij Met de assen'},
  'omzetten':{
    snap:`<p>Je wilt y alleen aan de linkerkant. Dat gaat in twee stappen: eerst de term met x naar rechts, dan delen door het getal voor y. Deel <b>elke</b> term.</p><p class="uh-som">4x + 2y = 10<br>2y = −4x + 10<br>y = −2x + 5</p><p>Nu lees je af: de lijn daalt en snijdt de y-as bij 5.</p>`},
  'fout-rc':{geen:'fout en goed staan naast elkaar; waarom je y door x deelt, staat bij a uitrekenen'},
  'fout-begingetal':{geen:'fout en goed staan naast elkaar; het teruglopen naar x = 0 staat bij b uitrekenen'},
  'fout-delen':{geen:'fout en goed staan naast elkaar; de stappen staan bij Omzetten naar y = ax + b'},
  vervolg:[
    {naar:'ongelijkhedenlab.html',tekst:'Ongelijkheden',waarom:'Daar gebruik je snijpunten om te zien waar de ene grafiek boven de andere ligt.'},
    {naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Na de rechte lijn komt de kromme: de grafiek van een kwadratische functie.'}]
};
