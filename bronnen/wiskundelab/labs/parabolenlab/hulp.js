/* Parabolen — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met negen animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const PARABOOLANIM=(()=>{
  const {maak,zet,T,L,R,C,rij,nl,klem,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GRIJS='#8a94a6';
  const stip=(S,x,y,k=ROOD,o)=>C(S.X(x),S.Y(y),6,{k,r:'#fff',o});

  /* (−3)² = 9 en −3² = −9: waar hoort de min bij? */
  uit.haakjes={met:(-3)**2,zonder:-(3**2)};
  zet('pa-haakjes',maak({naam:'Twee sommen onder elkaar: (−3)² is 9 en −3² is −9',hoog:176,scenes:[
    ['Twee sommen die op elkaar lijken: (−3)² en −3².',{a:0,b:0}],
    ['Bij (−3)² hoort de min bij het getal. Je doet −3 keer −3. Dat is 9.',{a:1}],
    ['Bij −3² staat de min buiten het kwadraat. Eerst 3 keer 3 is 9, dan pas de min: −9.',{b:1}]],
  teken:s=>T(70,66,'(−3)²',{m:26})+(s.a>0?R(50,40,31,36,{k:'none',r:ROOD,d:2.5,o:s.a})+T(128,66,'= −3 · −3',{m:22,a:'start',o:s.a})+T(262,66,'= 9',{m:24,k:VAK,a:'start',o:s.a}):'')
    +T(70,136,'−3²',{m:26})+(s.b>0?R(60,110,17,36,{k:'none',r:ROOD,d:2.5,o:s.b})+T(128,136,'= −(3 · 3)',{m:22,a:'start',o:s.b})+T(262,136,'= −9',{m:24,k:VAK,a:'start',o:s.b}):'')}));

  /* y = x²: naar rechts en naar links omhoog (dal); y = −x²: alles omgeklapt (berg). */
  zet('pa-benen',maak({naam:'De punten van y = x² vormen een dal; met een min ervoor klapt het om tot een berg',hoog:220,scenes:[
    ['Begin bij x = 0. Daar is x² = 0.',{n:0,m:0,d:0}],
    ['Ga naar rechts: x = 1, 2 en 3 geeft 1, 4 en 9. De punten gaan steeds sneller omhoog.',{n:3}],
    ['Naar links gebeurt hetzelfde, want min keer min is plus: (−2)² = 4. Zo ontstaat een dal.',{m:3}],
    ['Zet er een min voor: y = −x². Elke hoogte klapt om naar beneden. Dat geeft een berg.',{d:1}]],
  teken:s=>{const S=stelsel({x:[-4,4],y:[-10,10],h:184,ystap:2}),f=x=>(1-2*s.d)*x*x;
    return S.raster({xs:[-3,-2,-1,1,2,3],ys:[-8,-4,4,8]})+S.graf(f,{k:VAK},-s.m,s.n)+rij(7,j=>{const x=j-3;return x>s.n+.02||x<-s.m-.02?'':stip(S,x,f(x));})+T(292,s.d>.5?44:150,s.d>.5?'y = −x²':'y = x²',{k:VAK});}}));

  /* y = ax²: bij a = 2 wordt elke hoogte twee keer zo groot, bij a = 0,5 half zo groot. */
  uit.smal={h:a=>a*2*2};
  zet('pa-smal',maak({naam:'De parabool y = ax² wordt smaller bij a = 2 en breder bij a = 0,5',hoog:214,scenes:[
    ['De parabool y = x². Bij x = 2 is de hoogte 4.',{a:1}],
    ['Maak a = 2. Elke hoogte wordt 2 keer zo groot: bij x = 2 nu 8. De benen gaan steiler omhoog. Daardoor lijkt de parabool smaller.',{a:2}],
    ['Maak a = 0,5. Elke hoogte halveert: bij x = 2 nog maar 2. De parabool wordt breder.',{a:.5}]],
  teken:s=>{const S=stelsel({x:[-4,4],y:[0,10],h:170,ystap:2}),f=x=>s.a*x*x;
    return S.raster({xs:[-2,2],ys:[2,4,6,8]})+S.graf(x=>x*x,{k:GRIJS,s:1,d:2})+S.graf(f,{k:VAK})+L(S.X(2),S.Y(0),S.X(2),S.Y(f(2)),{k:ROOD,d:3})+stip(S,2,f(2))+T(S.X(2)+12,S.Y(f(2))+5,nl(f(2),Number.isInteger(+f(2).toFixed(3))?0:1),{k:ROOD,a:'start'})+T(70,206,`a = ${nl(s.a,Number.isInteger(+s.a.toFixed(3))?0:1)}`,{k:VAK});}}));

  /* y = x² − 4x + c: nulpunten 0 en 4 (bij c = 0), top er midden tussen. Met c schuift alles omhoog. */
  const TP=uit.top={a:1,b:-4};TP.x=-TP.b/(2*TP.a);TP.f=(x,c=0)=>x*x-4*x+c;
  zet('pa-top',maak({naam:'De top van y = x² − 4x ligt midden tussen 0 en 4; met + 3 schuift de parabool omhoog',hoog:220,scenes:[
    ['De parabool y = x² − 4x. Schrijf hem als x(x − 4): hij snijdt de x-as bij 0 en bij 4.',{c:0,t:0}],
    ['Een parabool is symmetrisch. De top ligt dus in het midden, bij x = 2. Dat is precies −b : 2a = 4 : 2.',{t:1}],
    ['Tel er nu 3 bij op: y = x² − 4x + 3. De hele parabool schuift 3 omhoog. De top blijft bij x = 2.',{c:3}]],
  teken:s=>{const S=stelsel({x:[-1,5],y:[-5,5],h:184});
    return S.raster({xs:[1,2,3,4],ys:[-4,-2,2,4]})+(s.c>.02?S.graf(x=>TP.f(x),{k:GRIJS,s:1,d:2}):'')+S.graf(x=>TP.f(x,s.c),{k:VAK})+(s.t>0?L(S.X(2),S.Y(-5),S.X(2),S.Y(5),{k:ROOD,s:1,o:s.t}):'')+(s.c<.02?stip(S,0,0,ORANJE)+stip(S,4,0,ORANJE):'')+(s.t>.5?stip(S,2,TP.f(2,s.c)):'');}}));

  /* f(x) = (x − 2)(x − 6): het product is 0 als één factor 0 is. */
  const NU=uit.nul={f:x=>(x-2)*(x-6)};
  zet('pa-nul',maak({naam:'Een punt loopt over de parabool y = (x − 2)(x − 6); onderin staan de twee factoren en hun product',hoog:236,scenes:[
    ['Neem f(x) = (x − 2)(x − 6). Bij x = 0 zijn de factoren −2 en −6. Het product is 12.',{x:0}],
    ['Schuif x naar 2. De eerste factor wordt 0. Dan is het hele product 0: een nulpunt.',{x:2}],
    ['Bij x = 4 zijn de factoren 2 en −2. Het product is −4: de grafiek ligt onder de x-as.',{x:4}],
    ['Bij x = 6 is de tweede factor 0. Weer een nulpunt. Zo lees je ze af: 2 en 6.',{x:6}]],
  teken:s=>{const S=stelsel({x:[-1,8],y:[-6,14],h:150,ystap:2}),x=s.x,g=v=>nl(v,Number.isInteger(+v.toFixed(3))?0:1),nul=v=>Math.abs(v)<.005;
    return S.raster({xs:[2,4,6],ys:[-4,4,8,12]})+S.graf(NU.f,{k:VAK})+L(S.X(x),S.Y(0),S.X(x),S.Y(NU.f(x)),{k:ROOD,d:2})+stip(S,x,NU.f(x))
      +T(64,202,`x − 2 = ${g(x-2)}`,{m:15,k:nul(x-2)?ROOD:INKT})+T(180,202,`x − 6 = ${g(x-6)}`,{m:15,k:nul(x-6)?ROOD:INKT})+T(296,202,`f(x) = ${g(NU.f(x))}`,{m:15,k:VAK})+T(180,228,`x = ${g(x)}`,{m:15});}}));

  /* y = (x − 3)²: het haakje is 0 bij x = 3, dus het laagste punt ligt daar. */
  zet('pa-schuif',maak({naam:'De parabool y = x² schuift 3 naar rechts en wordt y = (x − 3)²',hoog:210,scenes:[
    ['De parabool y = x². Het laagste punt ligt bij x = 0, want daar is x² = 0.',{p:0,m:0}],
    ['Nu y = (x − 3)². Wanneer is dit 0? Als het haakje 0 is. Dat is bij x = 3.',{m:1}],
    ['Het laagste punt ligt nu dus bij x = 3. De hele parabool is 3 naar rechts geschoven.',{p:3}]],
  teken:s=>{const S=stelsel({x:[-3,7],y:[0,10],h:166,ystap:2});
    return S.raster({xs:[-2,1,2,3,4,5,6],ys:[2,4,6,8]})+S.graf(x=>x*x,{k:GRIJS,s:1,d:2})+S.graf(x=>(x-s.p)**2,{k:VAK})+stip(S,s.p,0)+(s.m>0?C(S.X(3),S.Y(0),11,{k:'none',r:ORANJE,d:3,o:s.m}):'')+T(s.p>1.5?300:286,s.p>1.5?176:158,s.p>1.5?'y = (x − 3)²':'y = x²',{m:s.p>1.5?14:16,k:VAK});}}));

  /* y = a(x − 1)(x − 3): veel parabolen door dezelfde nulpunten; het punt (2, −2) hoort bij a = 2. */
  const FA=uit.familie={f:(x,a)=>a*(x-1)*(x-3),punt:[2,-2]};FA.a=FA.punt[1]/((FA.punt[0]-1)*(FA.punt[0]-3));
  zet('pa-familie',maak({naam:'Parabolen met verschillende a gaan allemaal door 1 en 3; alleen a = 2 gaat ook door het punt (2, −2)',hoog:232,scenes:[
    ['Deze parabool gaat door de nulpunten 1 en 3: y = (x − 1)(x − 3).',{a:1,s:0}],
    ['Zet er a = 3 voor. De parabool wordt smaller, maar gaat nog steeds door 1 en 3.',{a:3}],
    ['Bij a = −1 klapt hij om. Ook deze gaat door 1 en 3. Er zijn dus heel veel parabolen.',{a:-1}],
    ['Het extra punt (2, −2) kiest er één uit. Alleen a = 2 past: 2 · 1 · −1 = −2.',{a:2,s:1}]],
  teken:s=>{const S=stelsel({x:[-1,5],y:[-5,5],h:184});
    return S.raster({xs:[1,2,3,4],ys:[-4,-2,2,4]})+S.graf(x=>FA.f(x,s.a),{k:VAK})+stip(S,1,0,ORANJE)+stip(S,3,0,ORANJE)+(s.s>0?stip(S,...FA.punt,ROOD,s.s)+T(S.X(2)+12,S.Y(-2)+18,'(2, −2)',{k:ROOD,a:'start',o:s.s}):'')+T(180,224,`a = ${nl(s.a,Number.isInteger(+s.a.toFixed(3))?0:1)}`,{k:VAK});}}));

  /* y = x² + px: de parameter p als schuifknop. De top ligt bij x = −p : 2. */
  const KN=uit.knop={f:(x,p)=>x*x+p*x,top:p=>[-p/2,-p*p/4]};
  zet('pa-knop',maak({naam:'Een schuifknop voor p verandert de parabool y = x² + px',hoog:232,scenes:[
    ['In y = x² + px is p een schuifknop. Hij staat nu op 0: je ziet de parabool y = x².',{p:0}],
    ['Schuif p naar 2. De parabool verandert mee: de top ligt nu links van de y-as.',{p:2}],
    ['Schuif p naar −4. De top gaat naar rechts en omlaag. Elke stand van p geeft een andere parabool.',{p:-4}]],
  teken:s=>{const S=stelsel({x:[-4,5],y:[-5,7],h:150,ystap:2}),X=p=>180+22*p;
    return S.raster({xs:[-2,2,4],ys:[-4,4]})+S.graf(x=>KN.f(x,s.p),{k:VAK})+stip(S,...KN.top(s.p))+L(X(-4),204,X(4),204,{d:4,k:GRIJS})+[-4,0,4].map(v=>T(X(v),228,nl(v),{m:14})).join('')+C(X(s.p),204,10,{k:2})+T(310,209,`p = ${nl(s.p,Number.isInteger(+s.p.toFixed(3))?0:1)}`,{k:VAK});}}));

  /* y = x² − 4x + p: D = 16 − 4p. Twee snijpunten, één raakpunt of geen. */
  const DI=uit.d={D:p=>16-4*p,f:(x,p)=>x*x-4*x+p};
  zet('pa-d',maak({naam:'De parabool y = x² − 4x + p schuift omhoog: eerst twee snijpunten met de x-as, dan één, dan geen',hoog:232,scenes:[
    ['x² − 4x + p = 0 oplossen is: waar snijdt de parabool de x-as? Bij p = 0 op twee plekken.',{p:0}],
    ['Maak p groter. De parabool schuift omhoog. Bij p = 4 raakt hij de x-as nog net: één oplossing. D = 16 − 16 = 0.',{p:4}],
    ['Bij p = 6 hangt hij boven de x-as. Geen snijpunten, dus geen oplossingen. D = 16 − 24 is negatief.',{p:6}]],
  teken:s=>{const S=stelsel({x:[-1,5],y:[-5,7],h:184,ystap:2}),D=DI.D(s.p),w=D>0?Math.sqrt(D)/2:0;
    return S.raster({xs:[1,2,3,4],ys:[-4,4]})+S.graf(x=>DI.f(x,s.p),{k:VAK})+(D>=-.01?stip(S,2-w,0)+stip(S,2+w,0):'')+T(250,224,`D = ${nl(D,0)}`,{k:ROOD})+T(110,224,`p = ${nl(s.p,Number.isInteger(+s.p.toFixed(3))?0:1)}`,{k:VAK});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'functie':{geen:'benoemt wat een functie en een functiewaarde zijn; het invullen komt in de volgende stap'},
  'invullen':{geen:'een uitgewerkt voorbeeld; het struikelpunt (de min en het kwadraat) heeft een knop bij de volgende stap'},
  'min-x2':{
    snap:`<p>Het verschil zit in één vraag: hoort de min <b>bij het getal</b> of staat hij <b>ervoor</b>? Met haakjes hoort hij erbij. Zonder haakjes gaat het kwadraat voor, net als keer voor plus gaat.</p><div data-uh-anim="pa-haakjes"></div><p>Vul je x = −3 in, zet er dan altijd zelf haakjes om.</p>`},
  'dal':{
    snap:`<p>Waarom gaan de benen omhoog? Omdat x² groot wordt zodra x ver van 0 ligt, aan <b>beide</b> kanten. Een negatief getal in het kwadraat is ook positief.</p><div data-uh-anim="pa-benen"></div><p>De termen met x en zonder x verschuiven de parabool alleen. De vorm komt van x².</p>`},
  'berg':{geen:'het spiegelbeeld van de dalparabool; de animatie bij Dalparabool laat het omklappen zien'},
  'snij-y':{geen:'één regel: vul x = 0 in, dan blijft alleen c over'},
  'smal-breed':{
    snap:`<p>Het getal a rekt de parabool uit in de <b>hoogte</b>. Bij dezelfde x wordt elke hoogte a keer zo groot. Daardoor lijkt hij smaller, terwijl hij eigenlijk hoger wordt.</p><div data-uh-anim="pa-smal"></div><p>Het teken van a doet hier niet mee: a = −2 is even smal als a = 2.</p>`},
  'top-formule':{
    meer:`<p>Waar komt <b>−b : 2a</b> vandaan? Laat c even weg. Dan kun je x buiten haakjes halen en zie je twee nulpunten. De top ligt er midden tussen.</p><div data-uh-anim="pa-top"></div><p>Algemeen: ax² + bx = x(ax + b) is 0 bij x = 0 en bij x = −b : a. Het midden daarvan is −b : 2a.</p>`},
  'top-x':{
    snap:`<p>De fout zit bijna altijd in het teken. Schrijf daarom eerst a en b op, <b>met hun teken</b>. Vul ze daarna met haakjes in.</p><p class="uh-som">y = x² + 6x + 1: a = 1 en b = 6. x-top = −6 : 2 = −3<br>y = −x² + 4x: a = −1 en b = 4. x-top = −4 : −2 = 2</p><p>Is b positief, dan ligt de top van een dalparabool links van de y-as.</p>`},
  'top-y':{geen:'gewoon invullen van de gevonden x; hoe je invult, staat bij Functiewaarden'},
  'nulpunten-aflezen':{
    snap:`<p>Een product is alleen 0 als één van de factoren 0 is. Loop met x langs de grafiek en kijk naar de twee factoren.</p><div data-uh-anim="pa-nul"></div><p>Daarom hoort bij de factor (x − 2) het nulpunt <b>2</b>, en niet −2. Bij (x + 2) is het nulpunt juist −2.</p>`},
  'top-midden':{geen:'één regel die volgt uit de symmetrie; dat het midden klopt, zie je in de animatie bij Top berekenen'},
  'top-y-nulpuntvorm':{geen:'gewoon invullen van x = 3 in de formule; het struikelpunt met de min staat bij Functiewaarden'},
  'topvorm-begin':{geen:'het beginpunt van de reeks: de parabool y = x² met de top in de oorsprong'},
  'naar-rechts':{
    snap:`<p>Een <b>min</b> in het haakje en toch naar <b>rechts</b>? Dat voelt verkeerd om. Kijk niet naar het teken, maar vraag je af: bij welke x is het haakje 0?</p><div data-uh-anim="pa-schuif"></div><p>Bij y = (x + 2)² is het haakje 0 bij x = −2. Die parabool ligt dus 2 naar links.</p>`},
  'omlaag':{geen:'het getal achter het haakje telt gewoon bij elke hoogte op; hier is het teken wel wat je verwacht'},
  'getal-a':{geen:'herhaalt wat a doet; de animatie daarvan staat bij Smal of breed'},
  'met-nulpunten':{geen:'het begin van het opstellen; waarom er nog een a voor moet, staat bij de volgende stap'},
  'bereken-a':{
    snap:`<p>Waarom heb je nog een punt nodig? Omdat de nulpunten de parabool niet vastleggen. Er passen er heel veel doorheen. Het extra punt wijst de goede aan.</p><div data-uh-anim="pa-familie"></div><p>Zo ga je te werk: vul het punt in en reken a uit.</p>`},
  'met-top':{geen:'hetzelfde idee als bij Bereken a, nu met de topvorm: het extra punt legt a vast'},
  'parameter':{
    snap:`<p>Een <b>parameter</b> is geen onbekende die je meteen uitrekent. Zie hem als een schuifknop. Bij elke stand hoort een eigen parabool.</p><div data-uh-anim="pa-knop"></div><p>In een opgave krijg je een eis, zoals een punt of de plek van de top. Dan zoek je de stand van de knop die daarbij past.</p>`},
  'punt-invullen':{geen:'een punt invullen geeft een gewone vergelijking met p; het voorbeeld is helemaal uitgewerkt'},
  'top-parameter':{geen:'gebruikt de formule voor de top; waar die vandaan komt, staat bij Top berekenen'},
  'aantal-oplossingen':{
    snap:`<p>De oplossingen van de vergelijking zijn de snijpunten met de x-as. De discriminant D telt ze voor je. Kijk wat er gebeurt als de parameter de parabool omhoog schuift.</p><div data-uh-anim="pa-d"></div><p>Voor deze parabool geldt dus: twee oplossingen als p kleiner is dan 4.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar leer je de discriminant en de abc-formule.'}]},
  'fout-min-kwadraat':{geen:'fout en goed staan naast elkaar; het verschil tussen (−3)² en −3² staat bij Pas op met −x²'},
  'fout-teken-top':{geen:'fout en goed staan naast elkaar; de aanpak met a en b opschrijven staat bij x van de top'},
  'fout-twee-oplossingen':{geen:'fout en goed staan naast elkaar; het beeld laat de twee snijpunten zien'},
  vervolg: [
    { naar: 'ongelijkhedenlab.html', tekst: 'Ongelijkheden', waarom: 'Daar gebruik je de grafiek om te zien waar de ene functie groter is dan de andere.' },
    { naar: 'functies-en-transformaties.html', tekst: 'Functies en transformaties', waarom: 'Voor havo en vwo: daar verschuif, rek en spiegel je grafieken.' }
  ]
};
