/* Rekenen met letters — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met negen animaties.
   Spaarzaam: alleen waar leerlingen vastlopen. Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft.
   De knoppen komen uit gedeeld/uitleghulp.js, de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json).
   Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const LETTERANIM=(()=>{
  const {maak,zet,T,L,V,R,C,rij,klem,nl,VAK,INKT,BRUIN}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',ORANJE='#b45309';
  const meng=(a,b,u)=>a+(b-a)*u;
  const zak=(x,y,o)=>V([[x-13,y+16],[x-10,y-8],[x-5,y-12],[x+5,y-12],[x+10,y-8],[x+13,y+16]],{k:'#e8c9a0',o})+L(x-8,y-9,x+8,y-9,{k:BRUIN,d:2,o})+T(x,y+10,'a',{m:14,o});

  /* 3a + 2a = 5a: zakjes met elk a knikkers. */
  uit.zakjes={links:3,rechts:2};
  zet('le-zakjes',maak({naam:'Drie zakjes en twee zakjes worden bij elkaar gelegd: vijf zakjes',hoog:170,scenes:[
    ['In elk zakje zitten a knikkers. Links liggen 3 zakjes: 3a. Rechts liggen 2 zakjes: 2a.',{s:0}],
    ['Schuif ze bij elkaar. Je hoeft niet te weten hoeveel knikkers erin zitten.',{s:1}],
    ['Je telt alleen de zakjes: 3 + 2 = 5. Dus 3a + 2a = 5a.',{s:1}]],
  teken:(s,i)=>rij(5,j=>zak(meng(j<3?52+36*j:236+36*j-108,108+36*j,s.s),96))+(s.s<.1?T(88,146,'3a',{m:18})+T(254,146,'2a',{m:18})+T(180,102,'+',{m:22}):'')
    +T(180,40,i===2?'3a + 2a = 5a':'3a + 2a',{m:22,k:VAK})+(i===2?T(180,146,'5 zakjes',{m:15}):'')}));

  /* a en a² zijn verschillende dingen: een lengte en een oppervlakte. */
  uit.vierkant={};
  zet('le-vierkant',maak({naam:'Een staafje met lengte a groeit uit tot een vierkant van a bij a',hoog:206,scenes:[
    ['Een staafje met lengte a. Dat is a: een lengte.',{h:0,t:0}],
    ['Een vierkant van a bij a. Dat is a · a = a²: een oppervlakte.',{h:1}],
    ['Een lengte en een oppervlakte tel je niet bij elkaar op. Daarom blijft 2a² + 3a zo staan.',{t:1}]],
  teken:s=>{const a=120;return R(36,186-10-a*s.h,a,10+a*s.h,{k:1})+T(36+a/2,202,'a',{m:16})+(s.h>.5?T(22,186-a/2,'a',{m:16,o:klem(2*s.h-1)})+T(36+a/2,186-a/2,'a²',{m:22,o:klem(2*s.h-1)}):'')
    +(s.t>0?R(214,170,a,10,{k:2,o:s.t})+T(214+a/2,160,'a',{m:16,o:s.t})+T(188,110,'≠',{m:30,k:ROOD,o:s.t}):'');}}));

  /* 2a · 5a = 10a²: een vloer van 2 bij 5 tegels van a bij a. */
  const TG=uit.tegels={rijen:2,kolommen:5};TG.aantal=TG.rijen*TG.kolommen;
  zet('le-tegels',maak({naam:'Een rechthoek van 2a bij 5a wordt gevuld met tien tegels van a bij a',hoog:186,scenes:[
    ['Een rechthoek met zijden 5a en 2a. De oppervlakte is 2a · 5a.',{n:0}],
    ['Leg er tegels van a bij a in. Elke tegel heeft oppervlakte a².',{n:1}],
    ['Er passen 2 rijen van 5 tegels in: 10 tegels. Dus 2a · 5a = 10a².',{n:10}]],
  teken:s=>{const x=60,y=34,d=48;
    return R(x,y,5*d,2*d,{k:'licht',d:2.5})+rij(10,j=>{const o=klem(s.n-j);return o>0?R(x+d*(j%5)+2,y+d*Math.floor(j/5)+2,d-4,d-4,{k:1,o})+T(x+d*(j%5)+d/2,y+d*Math.floor(j/5)+d/2+6,'a²',{m:14,o}):'';})
      +T(x+2.5*d,y-10,'5a',{m:16})+T(x-10,y+d+6,'2a',{m:16,a:'end'})+(s.n>9.9?T(180,168,'10 tegels van a² = 10a²',{m:18,k:VAK}):'');}}));

  /* (a²)³ = a⁶: drie groepjes van twee. */
  const GR=uit.groepjes={binnen:2,buiten:3};GR.samen=GR.binnen*GR.buiten;
  zet('le-groepjes',maak({naam:'Drie groepjes van twee keer de letter a: samen zes keer a',hoog:180,scenes:[
    ['a² betekent a · a. Dat is één groepje van 2 letters.',{n:1,t:0}],
    ['(a²)³ betekent: 3 van die groepjes achter elkaar.',{n:3}],
    ['Tel de letters: 3 groepjes van 2 is 3 · 2 = 6. Dus (a²)³ = a⁶.',{t:1}]],
  teken:(s,i)=>rij(3,g=>{const o=klem(s.n-g);if(o<=0)return '';const gx=50+96*g;return R(gx,66,72,48,{k:'licht',r:VAK,d:2,o})+T(gx+20,98,'a',{m:22,o})+T(gx+36,98,'·',{m:22,o})+T(gx+52,98,'a',{m:22,o})+(g<2&&s.n>g+1.5?T(gx+84,98,'·',{m:22}):'');})
    +T(180,36,i===0?'a²':s.t>.9?'(a²)³ = a⁶':'(a²)³',{m:22,k:VAK})+(s.t>0?rij(6,j=>T(70+96*Math.floor(j/2)+32*(j%2),140,String(j+1),{m:15,k:ROOD,o:s.t})):'')}));

  /* a/2 + a/3 = 5a/6: een strook van lengte a in zesden. */
  const ST=uit.strook={n1:2,n2:3};ST.noemer=6;ST.teller=ST.noemer/ST.n1+ST.noemer/ST.n2;
  zet('le-strook',maak({naam:'Een halve strook en een derde strook worden in zesden verdeeld: samen vijf zesden',hoog:226,scenes:[
    ['Een strook met lengte a. De helft is a/2 en een derde deel is a/3.',{z:0,s:0}],
    ['Die stukken zijn niet even groot. Verdeel de strook in 6 gelijke stukjes. Dan is a/2 gelijk aan 3 stukjes en a/3 aan 2 stukjes.',{z:1}],
    ['Leg ze achter elkaar: 3 + 2 = 5 stukjes van de 6. Dus a/2 + a/3 = 5a/6.',{s:1}]],
  teken:s=>{const x=60,w=240,d=w/6,h=30,bak=y=>R(x,y,w,h,{k:0,d:2}),deel=y=>s.z>0?rij(5,k=>L(x+d*(k+1),y,x+d*(k+1),y+h,{k:INKT,s:1,d:1.5,o:s.z})):'';
    return bak(30)+(s.s<.99?bak(96):'')+R(x,30,w/2,h,{k:1})+R(meng(x,x+w/2,s.s),meng(96,30,s.s),w/3,h,{k:2})+deel(30)+(s.s<.99?deel(96)+T(x-8,117,'a/3',{m:15,a:'end',o:1-s.s}):'')+T(x-8,51,s.s>.9?'':'a/2',{m:15,a:'end'})
      +(s.z>.9&&s.s<.1?T(x+w/4,82,'3 stukjes',{m:14,k:VAK})+T(x+w/6,148,'2 stukjes',{m:14,k:ORANJE}):'')+(s.s>.9?T(x+5*d/2,82,'5 van de 6 stukjes',{m:14})+T(180,190,'a/2 + a/3 = 5a/6',{m:20,k:VAK}):'')+L(x,22,x+w,22,{d:1.5})+T(x+w/2,16,'a',{m:14});}}));

  /* 0,0005 = 5 · 10⁻⁴: de komma schuift vier plaatsen naar rechts. */
  const KO=uit.komma={getal:0.0005,cijfer:5,stappen:4};
  zet('le-komma',maak({naam:'De komma in 0,0005 schuift vier plaatsen naar rechts tot hij achter de 5 staat',hoog:186,scenes:[
    ['Het getal 0,0005. Je wilt één cijfer voor de komma dat niet 0 is: de 5.',{n:0,t:0}],
    ['Schuif de komma naar rechts tot hij achter de 5 staat. Tel de sprongen: 4.',{n:4}],
    ['Om weer 0,0005 te krijgen, moet je 5 vier keer door 10 delen. Dat schrijf je als 5 · 10⁻⁴.',{t:1}]],
  teken:s=>{const x=k=>94+38*k,kx=x(0)+19+38*s.n;
    return ['0','0','0','0','5'].map((c,k)=>T(x(k),90,c,{m:30,k:k===4?VAK:INKT})).join('')+T(kx,92,',',{m:30,k:ROOD})
      +rij(4,j=>{const o=klem(s.n-j);return o>0?`<path d="M${x(j)+19} 104 Q${x(j)+38} 128 ${x(j)+57} 104" fill="none" stroke="${ROOD}" stroke-width="2.5" opacity="${o}"/>`+T(x(j)+38,140,String(j+1),{m:14,k:ROOD,o}):'';})
      +(s.t>0?T(180,174,'0,0005 = 5 · 10⁻⁴',{m:20,k:VAK,o:s.t}):'');}}));

  /* a⁵ : a² = a³: boven vijf, onder twee; paren vallen weg. */
  const WG=uit.weg={boven:5,onder:2};
  zet('le-wegstrepen',maak({naam:'Vijf keer a boven een breukstreep en twee keer a eronder; twee paren vallen weg',hoog:206,scenes:[
    ['a⁵ : a² als breuk. Boven staat 5 keer een a, onder 2 keer.',{w:0}],
    ['a gedeeld door a is 1. Een a boven en een a onder vallen samen weg. Dat kan 2 keer.',{w:2}],
    ['Boven blijven 5 − 2 = 3 letters over. Dus a⁵ : a² = a³.',{w:2}]],
  teken:(s,i)=>{const vak=(k,y,weg)=>R(60+50*k,y,42,42,{k:weg>.5?'grijs':1,d:2,o:1-.55*weg})+T(81+50*k,y+28,'a',{m:20,o:1-.55*weg})+(weg>.05?L(62+50*k,y+40,62+50*k+38*weg,y+40-38*weg,{k:ROOD,d:3.5}):'');
    return rij(WG.boven,k=>vak(k,48,k<2?klem(s.w-k):0))+L(52,102,310,102,{d:3})+rij(WG.onder,k=>vak(k,114,klem(s.w-k)))+T(180,32,i===2?'a⁵ : a² = a³':'a⁵ : a²',{m:22,k:VAK})+(i===2?T(231,190,'3 over',{m:16})+L(160,96,302,96,{k:VAK,d:4}):'');}}));

  /* 2³, 2², 2¹, 2⁰, 2⁻¹, 2⁻²: elke stap de helft. */
  const HF=uit.halveren={exp:[3,2,1,0,-1,-2]};HF.waarde=HF.exp.map(e=>2**e);
  zet('le-halveren',maak({naam:'Staven van 8, 4, 2, 1, een half en een kwart: elke staaf is half zo hoog als de vorige',hoog:226,scenes:[
    ['2³ = 8, 2² = 4, 2¹ = 2. De exponent gaat steeds 1 omlaag. Het getal wordt steeds de helft.',{n:3}],
    ['Ga door met halveren. Na 2 komt 1. Dus 2⁰ = 1.',{n:4}],
    ['Nog verder: 2⁻¹ = 1/2 en 2⁻² = 1/4. De staaf wordt kleiner, maar nooit negatief.',{n:6}]],
  teken:s=>L(24,176,340,176,{d:2.5})+rij(6,k=>{const o=klem(s.n-k);if(o<=0)return '';const e=HF.exp[k],w=HF.waarde[k],h=17*w*o,x=30+52*k;return R(x,176-h,40,h,{k:e<0?2:e===0?3:1,d:2,r:false})+T(x+20,168-h,w>=1?String(w):'1/'+1/w,{m:18,o})+T(x+20,202,'2'+['³','²','¹','⁰','⁻¹','⁻²'][k],{m:20,k:VAK,o});})}));

  /* K = 5n + 25 heen en terug, met n = 4. */
  const MC=uit.machine={n:4,keer:5,plus:25};MC.K=MC.n*MC.keer+MC.plus;
  zet('le-machine',maak({naam:'Een getal gaat door twee machines heen, keer 5 en plus 25, en daarna in omgekeerde volgorde terug',hoog:226,scenes:[
    ['Heen: begin met n = 4 gasten. Eerst keer 5, dan plus 25. Dat geeft K = 45.',{h:2,t:0}],
    ['Terug: begin bij K = 45. Haal er eerst 25 af. Dat kwam er het laatst bij.',{t:1}],
    ['Dan delen door 5. Je bent terug bij 4. Dus n = (K − 25)/5.',{t:2}]],
  teken:s=>{const X=[44,180,316],vak=(x,y,t,k)=>R(x-22,y-20,44,40,{k,d:2})+T(x,y+7,t,{m:18}),pl=(x0,x1,y,t,u,k)=>{const a=x0+(x1-x0)*u,g=Math.sign(x1-x0);return u<=0?'':L(x0,y,a,y,{k,d:3.5})+(u>.95?V([[x1,y],[x1-9*g,y-6],[x1-9*g,y+6]],{k,r:k}):'')+T((x0+x1)/2,y-10,t,{m:18,k});};
    return T(180,24,'K = 5n + 25',{m:20,k:VAK})+vak(X[0],72,'4',1)+(s.h>.95?vak(X[1],72,'20',0):'')+(s.h>1.95?vak(X[2],72,'45',2):'')+pl(68,154,72,'× 5',klem(s.h),VAK)+pl(204,290,72,'+ 25',klem(s.h-1),VAK)
      +T(44,112,'n',{m:16})+T(316,112,'K',{m:16})+(s.t>0?vak(X[2],152,'45',2)+pl(292,206,152,'− 25',klem(s.t),ROOD)+(s.t>.95?vak(X[1],152,'20',0):'')+pl(156,70,152,': 5',klem(s.t-1),ROOD)+(s.t>1.95?vak(X[0],152,'4',1)+T(180,212,'n = (K − 25)/5',{m:20,k:ROOD}):''):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'term':{geen:'legt één woord uit met een voorbeeld; de tegels in het beeld laten de termen los van elkaar zien'},
  'gelijksoortig':{
    snap:`<p>Zie een letter als een <b>zakje</b> waarvan je de inhoud niet weet. In elk zakje zit evenveel.</p><div data-uh-anim="le-zakjes"></div><p>Je telt de zakjes, niet de knikkers. Daarom verandert bij optellen alleen het getal en blijft de letter staan.</p>`},
  'niet-gelijksoortig':{
    snap:`<p>Waarom mag a² niet bij a? Het zijn <b>verschillende dingen</b>. Kijk wat ze betekenen als a een lengte is.</p><div data-uh-anim="le-vierkant"></div><p>Met a en b is het net zo: het zijn zakjes met een verschillende inhoud. Die tel je apart.</p>`},
  'getallen-letters':{geen:'één regel met een voorbeeld: getallen bij getallen, letters bij letters; de volgende stap heeft een animatie'},
  'dezelfde-letter':{
    snap:`<p>Bij vermenigvuldigen komt er wel een kwadraat. Dat zie je aan een <b>rechthoek</b>: lengte keer breedte geeft een oppervlakte.</p><div data-uh-anim="le-tegels"></div><p>De getallen vermenigvuldig je met elkaar: 2 · 5 = 10. De letters ook: a · a = a².</p>`},
  'keer-min':{geen:'dezelfde regels voor plus en min als bij gewone getallen; het voorbeeld is uitgewerkt'},
  'haakjes':{geen:'het rechthoekmodel in het beeld laat zien dat het getal keer elke term gaat'},
  'min-haakjes':{
    snap:`<p>Twijfel je over het teken? <b>Controleer met een getal.</b> Neem x = 10 in −2(x − 4).</p><p class="uh-som">−2(10 − 4) = −2 · 6 = −12<br>goed: −2 · 10 + 8 = −12<br>fout: −2 · 10 − 8 = −28</p><p>Alleen met + 8 komt er hetzelfde uit. Zo’n controle kun je bij elke som met haakjes doen.</p>`},
  'wegwerken':{geen:'combineert de twee vorige stappen: eerst haakjes weg, dan gelijksoortige termen samennemen'},
  'exp-optellen':{geen:'het beeld schrijft de machten uit als losse letters; tellen geeft de exponent'},
  'macht-macht':{
    snap:`<p>Optellen of vermenigvuldigen? Schrijf het uit, dan zie je het. Een macht van een macht is: een paar keer <b>hetzelfde groepje</b>.</p><div data-uh-anim="le-groepjes"></div><p>Een paar groepjes van even groot: dat is een keersom. Daarom vermenigvuldig je hier de exponenten.</p>`},
  'macht-product':{geen:'het beeld schrijft het product drie keer uit; de fout die hierbij hoort, staat bij Veelgemaakte fouten'},
  'optellen-anders':{geen:'herhaalt Niet gelijksoortig voor machten; de animatie met het staafje en het vierkant staat daar'},
  'machten-delen':{
    snap:`<p>Moet je de exponenten delen of aftrekken? <b>Schrijf het uit</b> als breuk, dan zie je het.</p><div data-uh-anim="le-wegstrepen"></div><p>Elke a onder de streep haalt er boven één weg. Dat is aftrekken.</p>`},
  'exponent-nul':{
    snap:`<p>Nul keer een letter opschrijven, en toch komt er 1 uit? Kijk naar <b>het rijtje</b> met machten van 2.</p><div data-uh-anim="le-halveren"></div><p>Het rijtje loopt netjes door. Daarom past bij exponent 0 alleen het getal 1.</p>`},
  'exponent-negatief':{
    snap:`<p>Zie een negatieve exponent als een <b>verhuizing</b>: de macht gaat naar de andere kant van de breukstreep en de min verdwijnt.</p><p class="uh-som">a⁻³ = 1/a³<br>10⁻² = 1/10² = 1/100 = 0,01</p><p>Dat ken je al van de wetenschappelijke notatie: 10⁻² maakt een getal kleiner, niet negatief.</p>`,
    voorkennis:[{naar:'eenhedenlab.html',tekst:'Afronden en omrekenen',waarom:'Daar oefen je met 10⁻³ in kleine getallen.'}]},
  'breuk-gelijknamig':{geen:'dezelfde regel als bij gewone breuken met gelijke noemers: tel alleen de tellers op'},
  'breuk-gelijknamig-maken':{
    snap:`<p>a/2 betekent: de helft van a. a/3 is een derde deel van a. Teken a als een <b>strook</b>.</p><div data-uh-anim="le-strook"></div><p>Je kunt stukken pas optellen als ze even groot zijn. Daarom maak je eerst de noemers gelijk.</p>`,
    voorkennis:[{naar:'../rekenen/rekenen-met-breuken.html',tekst:'Rekenen met breuken',waarom:'Daar oefen je het gelijknamig maken met gewone getallen.'}]},
  'breuk-keer':{geen:'één regel: teller keer teller en noemer keer noemer, met een uitgewerkt voorbeeld'},
  'notatie-groot':{geen:'het beeld laat de sprongen van de komma zien; kleine getallen zijn lastiger en hebben een animatie'},
  'notatie-klein':{
    snap:`<p>Waarom is de exponent <b>negatief</b>? Het getal is kleiner dan 1. Je moet dus delen door 10 in plaats van vermenigvuldigen.</p><div data-uh-anim="le-komma"></div><p>Het aantal sprongen van de komma is het getal in de exponent. Naar rechts schuiven geeft een min.</p>`},
  'notatie-rekenen':{geen:'gebruikt de regel van Keer: exponenten optellen; het voorbeeld is uitgewerkt'},
  'fout-plus-keer':{geen:'fout en goed staan naast elkaar; de zakjes en de tegels staan bij Gelijksoortige termen en Dezelfde letter'},
  'fout-exponenten':{geen:'fout en goed staan naast elkaar; uitschrijven staat bij Keer: exponenten optellen'},
  'fout-getal-macht':{geen:'fout en goed staan naast elkaar; uitschrijven staat bij Macht van een product'},
  'fout-samennemen':{geen:'fout en goed staan naast elkaar; waarom het niet mag, staat bij Niet gelijksoortig'},
  'fout-min-haakjes':{geen:'fout en goed staan naast elkaar; de controle met een getal staat bij Een min voor de haakjes'},
  'omschrijf-terug':{
    snap:`<p>Een formule is een rij <b>machines</b>. Wil je terug, dan loop je de rij achterstevoren en doet elke machine het omgekeerde.</p><div data-uh-anim="le-machine"></div><p>Net als bij schoenen: die trek je het laatst aan en het eerst uit.</p>`},
  'omschrijf-y':{
    snap:`<p>Wil je weten of je antwoord klopt? <b>Vul een getal in.</b> Neem x = 1.</p><p class="uh-som">y = −3 · 1 + 5 = 2<br>6 · 1 + 2 · 2 = 10 ✓</p><p>Klopt de eerste formule met jouw x en y, dan heb je goed omgeschreven.</p>`,
    voorkennis:[{naar:'vergelijkingen/index.html',tekst:'Vergelijkingen',waarom:'Daar oefen je links en rechts hetzelfde doen, met getallen.'}]},
  'omschrijf-product':{
    snap:`<p>Weet je niet of je moet delen of keer doen? Probeer het met <b>makkelijke getallen</b>: 10 = 2 · 5.</p><p class="uh-som">10 = 2 · 5, dus 5 = 10 : 2<br>s = v · t, dus t = s : v</p><p>De letters staan op dezelfde plek als de getallen.</p>`},
  'fout-delen':{geen:'fout en goed staan naast elkaar; het wegstrepen staat bij Delen: exponenten aftrekken'},
  'fout-negatief':{geen:'fout en goed staan naast elkaar; het rijtje met halveren staat bij Exponent 0'},
  'fout-omschrijven':{geen:'fout en goed staan naast elkaar; controleren met een getal staat bij Naar de vorm y = …'},
  vervolg:[
    {naar:'herleidlab.html',tekst:'Herleiden',waarom:'Daar ga je verder met twee haakjes, merkwaardige producten en breuken met letters.'},
    {naar:'vergelijkingen/index.html',tekst:'Vergelijkingen',waarom:'Bij het oplossen van vergelijkingen gebruik je het samennemen en het wegwerken van haakjes.'}]
};
