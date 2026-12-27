/* Ruimtefiguren — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met negen animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en de geodriehoek uit meetinstrumenten.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
const RUIMTEANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,loop,mens,rij,klem,BRUIN,VAK,INKT}=globalThis.WisBeeld,WisMeet=globalThis.WisMeet;
  const uit={},G=Math.PI/180,ROOD='#c2410c';
  /* Kijk naar een punt in de ruimte: dr = draaien om de verticale as, ka = hoe schuin je van boven kijkt. Geeft [x, y, diepte]. */
  const kijk=uit.kijk=([x,y,z],dr,ka)=>{const c=Math.cos(dr*G),s=Math.sin(dr*G),X=x*c+y*s,Y=-x*s+y*c;return [X,-(z*Math.cos(ka*G)+Y*Math.sin(ka*G)),Y*Math.cos(ka*G)-z*Math.sin(ka*G)];};
  /* Vlakken van achter naar voren tekenen. vlak = [punten, opties] */
  const vlakken=(lijst,dr,ka,[mx,my],m)=>lijst.map(([p,o])=>{const q=p.map(v=>kijk(v,dr,ka));return {q:q.map(v=>[mx+m*v[0],my+m*v[1]]),d:q.reduce((a,v)=>a+v[2],0)/q.length,o};}).sort((a,b)=>b.d-a.d).map(v=>V(v.q,v.o)).join('');

  /* Een tent is een prisma dat ligt. Zet hem op zijn voorkant en je ziet het grondvlak en het bovenvlak. */
  const TENT=uit.tent=q=>{const w=([x,y,z])=>[x,y*Math.cos(q*G)-z*Math.sin(q*G),y*Math.sin(q*G)+z*Math.cos(q*G)];return {voor:[[-1.2,0,0],[1.2,0,0],[0,0,1.7]].map(w),achter:[[-1.2,2.6,0],[1.2,2.6,0],[0,2.6,1.7]].map(w)};};
  zet('ru-tent',maak({naam:'Een tent die ligt, wordt op zijn voorkant gezet; de twee gelijke driehoeken zijn dan onder en boven',hoog:236,scenes:[
    ['Een tent is ook een prisma. Hij ligt. De twee gelijke vlakken zijn de voorkant en de achterkant (oranje).',{q:0}],
    ['Zet de tent op zijn voorkant.',{q:90}],
    ['Nu is het ene oranje vlak het grondvlak en het andere het bovenvlak. Ze zijn precies gelijk.',{q:90}]],
  teken:(s,i)=>{const {voor:a,achter:b}=TENT(s.q),z={k:'licht',o:.9};return vlakken([[a,{k:2,o:.92}],[b,{k:2,o:.92}],[[a[0],a[1],b[1],b[0]],z],[[a[1],a[2],b[2],b[1]],z],[[a[2],a[0],b[0],b[2]],z]],-24,24,[172,182-20*s.q/90+(s.q/90)*18],50)+(i===2?T(240,66,'bovenvlak',{m:15,a:'start'})+T(240,200,'grondvlak',{m:15,a:'start'}):'');}}));

  /* Ribben tellen per laag: vier onder, vier boven, vier rechtop. */
  zet('ru-lagen',maak({naam:'De ribben van een balk worden per laag geteld',hoog:216,scenes:[
    ['Tel per laag. Begin beneden: 4 ribben. Twee ervan zie je niet echt. Die zijn gestippeld. Tel ze mee.',{a:1,b:0,c:0}],
    ['Dan boven: ook 4 ribben.',{b:1}],
    ['Dan de ribben die rechtop staan: weer 4. Samen 4 + 4 + 4 = 12.',{c:1}]],
  teken:s=>{const P=[[70,180],[230,180],[290,140],[130,140],[70,80],[230,80],[290,40],[130,40]],k=[[0,1,'a'],[1,2,'a'],[2,3,'a',1],[3,0,'a',1],[4,5,'b'],[5,6,'b'],[6,7,'b'],[7,4,'b'],[0,4,'c'],[1,5,'c'],[2,6,'c'],[3,7,'c',1]],kl={a:ROOD,b:VAK,c:BRUIN};
    return k.map(([p,q,g,v])=>L(...P[p],...P[q],{k:'#8a94a6',d:1.8,s:v})).join('')+k.map(([p,q,g,v])=>s[g]>.02?L(...P[p],...loop([P[p],P[q]],s[g]).at(-1),{k:kl[g],d:5,s:v}):'').join('')+(s.a>.9?T(150,204,'4 onder',{k:ROOD,m:15}):'')+(s.b>.9?T(210,28,'4 boven',{k:VAK,m:15}):'')+(s.c>.9?T(300,96,'4 recht',{k:BRUIN,m:15,a:'start'}):'');}}));

  /* Een uitslag echt vouwen: bodem, vier wanden, deksel. f = de vouwhoek van de wanden, g = die van het deksel. */
  const VOUW=uit.vouw=(f,g)=>{const c=Math.cos(f*G),s=Math.sin(f*G),cd=Math.cos((f+g)*G),sd=Math.sin((f+g)*G);
    return {bodem:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],rechts:[[1,0,0],[1+c,0,s],[1+c,1,s],[1,1,0]],links:[[0,0,0],[-c,0,s],[-c,1,s],[0,1,0]],voor:[[0,0,0],[1,0,0],[1,-c,s],[0,-c,s]],achter:[[0,1,0],[1,1,0],[1,1+c,s],[0,1+c,s]],deksel:[[1+c,0,s],[1+c+cd,0,s+sd],[1+c+cd,1,s+sd],[1+c,1,s]]};};
  zet('ru-vouw',maak({naam:'Een uitslag van zes vierkanten vouwt dicht tot een kubus',hoog:236,scenes:[
    ['Zes vierkanten, plat op tafel. Kies er één als bodem (oranje).',{f:0,g:0}],
    ['Klap de vier vierkanten eromheen omhoog. Dat zijn de wanden.',{f:90,g:0}],
    ['Het laatste vierkant klapt dicht: het deksel (roze). Elk vlak is precies één keer bedekt.',{g:90}]],
  teken:s=>{const v=VOUW(s.f,s.g),w={k:1,o:.88};return vlakken([[v.bodem,{k:2}],[v.rechts,w],[v.links,w],[v.voor,w],[v.achter,w],[v.deksel,{k:3,o:.92}]],-28,42,[134,190],62);}}));

  /* Van voren kijken: de diepte verdwijnt. d = 1 schuin, d = 0 recht van voren. Hoogtes: voorste rij 1, 2, 1 en achterste rij 3, 0, 1. */
  const BOUW=uit.bouwsel={voor:[1,2,1],achter:[3,0,1]};
  zet('ru-plat',maak({naam:'Een bouwsel van blokjes wordt van schuin naar recht van voren bekeken; de diepte verdwijnt',hoog:236,scenes:[
    ['Een bouwsel. Achteraan (oranje) staat links een toren van 3.',{d:1}],
    ['Loop naar de voorkant. Je ziet geen diepte meer. Alles lijkt tegen elkaar geplakt.',{d:0}],
    ['De toren steekt boven het voorste blokje uit. Per kolom telt dus de hoogste stapel: 3, 2, 1.',{d:0}]],
  teken:(s,i)=>{const u=50,x0=95,y0=200,dx=34*s.d,dy=24*s.d,blok=(k,h,j,kl)=>{const x=x0+k*u+j*dx,y=y0-h*u-j*dy;return (s.d>.02?V([[x,y-u],[x+u,y-u],[x+u+dx,y-u-dy],[x+dx,y-u-dy]],{k:'#eef2fb'})+V([[x+u,y],[x+u,y-u],[x+u+dx,y-u-dy],[x+u+dx,y-dy]],{k:'#c9d3e0'}):'')+R(x,y-u,u,u,{k:kl});};
    let o='';[['achter',1,2],['voor',0,1]].forEach(([r,j,kl])=>BOUW[r].forEach((n,k)=>{for(let h=0;h<n;h++)o+=blok(k,h,j,kl);}));
    return o+(i===2?[3,2,1].map((n,k)=>T(x0+k*u+u/2,224,n,{m:18})).join(''):'');}}));

  /* Rails: elke biels is even breed. Op afstand z teken je hem op 1/z van de grootte. */
  const RAILS=uit.rails={v:[180,48],h:150,b:120,op:z=>{const y=48+150/z;return [180-120/z,180+120/z,y];}};
  zet('ru-rails',maak({naam:'Een spoorlijn die van je af loopt; de bielzen lijken steeds kleiner',hoog:216,scenes:[
    ['Je staat tussen de rails. De eerste bielzen zijn dichtbij.',{n:1.6,v:0}],
    ['Kijk verder weg. Elke biels is in het echt even breed. Toch lijkt hij steeds smaller.',{n:9}],
    ['Heel ver weg lijkt de breedte nul. Daar komen de rails samen: het verdwijnpunt op de horizon.',{n:60,v:1}]],
  teken:s=>{let o=R(0,48,360,168,{k:'#eef5ea',r:false})+L(0,48,360,48,{k:BRUIN,d:2})+T(8,40,'horizon',{m:14,k:BRUIN,a:'start'});for(let z=1;z<=Math.min(s.n,22);z+=.5){const [a,b,y]=RAILS.op(z);o+=L(a-14/z,y,b+14/z,y,{k:'#8a6a4a',d:Math.max(.8,9/z)});}
    const [a,b,y]=RAILS.op(1),[c,d,e]=RAILS.op(s.n);return o+L(a,y,c,e,{k:INKT,d:4})+L(b,y,d,e,{k:INKT,d:4})+(s.v>.5?C(...RAILS.v,6,{k:VAK})+T(192,34,'verdwijnpunt',{m:15,k:VAK,a:'start'}):'');}}));

  /* Een plank van hoek naar hoek in een doos. Schuin bekeken lijkt hij scheef; recht ervoor is hij een rechthoek. Doos 4 bij 3 bij 3. */
  uit.plank={l:4,b:3,h:3,dr:Math.atan2(3,4)*180/Math.PI,ka:0};
  zet('ru-plank',maak({naam:'Een plank staat schuin van hoek naar hoek in een doos; de doos draait tot je recht op de plank kijkt',hoog:228,scenes:[
    ['Zet een plank rechtop in een doos, van hoek A naar hoek C.',{dr:-24,ka:26,o:1,g:0}],
    ['In de tekening lijkt de plank scheef. Dat komt doordat je er schuin naar kijkt.',{dr:-24,ka:26,o:1}],
    ['Draai de doos tot je er recht op kijkt. De plank is een rechthoek: AE staat rechtop op de vloer.',{dr:uit.plank.dr,ka:0,o:.25}],
    ['Leg de geodriehoek met de lange kant langs AC en de nul op A. AE ligt precies op de lijn van 90°.',{g:1}]],
  teken:(s,i)=>{const P=[[0,0,0],[4,0,0],[4,3,0],[0,3,0],[0,0,3],[4,0,3],[4,3,3],[0,3,3]].map(([x,y,z])=>{const q=kijk([x-2,y-1.5,z-1.5],s.dr,s.ka);return [180+38*q[0],112+38*q[1]];}),k=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],[A,,Q]=P;
    return V(P.slice(0,4),{k:'#eef2fb',r:false,o:s.o})+k.map(([a,b])=>L(...P[a],...P[b],{k:'#4f5a6e',d:1.8,o:s.o})).join('')+V([A,Q,P[6],P[4]],{k:2,o:.85,d:3})+WisMeet.geodriehoek({x:A[0],y:A[1],rot:180,m:.32,o:s.g})+T(A[0]-13,A[1]+14,'A',{m:17})+T(Q[0]+13,Q[1]+14,'C',{m:17})+T(P[4][0]-13,P[4][1]-3,'E',{m:17})+T(P[6][0]+13,P[6][1]-3,'G',{m:17})+(s.g>.9?T(226,112,'90°',{m:22,k:VAK}):'');}}));

  /* Naar een plek in een gebouw: opzij, naar achteren, met de lift omhoog. Punt (3, 2, 4). */
  const LIFT=uit.lift={doel:[3,2,4],op:(x,y,z)=>[70+42*x+24*y,196-17*y-34*z]};
  zet('ru-lift',maak({naam:'Een poppetje loopt naar het punt 3, 2, 4: opzij, naar achteren en met de lift omhoog',hoog:228,scenes:[
    ['Je staat bij de ingang van een gebouw: (0, 0, 0). Je wilt naar (3, 2, 4).',{a:0,b:0,c:0}],
    ['Eerst x: loop 3 stappen opzij.',{a:3}],
    ['Dan y: loop 2 stappen naar achteren.',{b:2}],
    ['Als laatste z: neem de lift, 4 omhoog. De hoogte staat altijd achteraan.',{c:4}]],
  teken:s=>{const p=LIFT.op;let o='';for(let j=0;j<=3;j++)o+=L(...p(0,j,0),...p(4,j,0),{k:'#d5dbe5',d:1.5});for(let j=0;j<=4;j++)o+=L(...p(j,0,0),...p(j,3,0),{k:'#d5dbe5',d:1.5});
    o+=L(...p(0,0,0),...p(4.6,0,0))+L(...p(0,0,0),...p(0,3.6,0))+L(...p(0,0,0),...p(0,0,4.9))+T(p(4.6,0,0)[0]+10,p(4.6,0,0)[1]+5,'x')+T(p(0,3.6,0)[0]+10,p(0,3.6,0)[1],'y')+T(p(0,0,4.9)[0]-10,p(0,0,4.9)[1]+8,'z');
    const q=p(s.a,s.b,s.c);return o+(s.a>.02?L(...p(0,0,0),...p(s.a,0,0),{k:ROOD,d:5}):'')+(s.b>.02?L(...p(3,0,0),...p(3,s.b,0),{k:VAK,d:5}):'')+(s.c>.02?L(...p(3,2,0),...p(3,2,s.c),{k:BRUIN,d:5}):'')+(s.c>.02?C(...q,8,{k:2}):mens(q[0],q[1]+2,2))+(s.a>2.9?T(p(1.5,0,0)[0],p(0,0,0)[1]+22,'3 opzij',{k:ROOD,m:15}):'')+(s.b>1.9?T(262,218,'2 naar achteren',{k:VAK,m:15}):'')+(s.c>3.9?T(q[0]+14,q[1]+50,'4 omhoog',{k:BRUIN,m:15,a:'start'}):'');}}));

  /* Een eiland in stijgend water: elke kustlijn is een hoogtelijn. De linkerkant is steil (70 px breed), de rechterkant flauw (180 px). 40 m hoog. */
  const EIL=uit.eiland={top:[130,40],l:h=>60+70*h/40,r:h=>310-180*h/40};
  zet('ru-water',maak({naam:'Water stijgt langs een eiland; elke kustlijn wordt een hoogtelijn op de kaart eronder',hoog:262,scenes:[
    ['Boven zie je een eiland van opzij. Het water staat op 0 m. Teken de kustlijn op de kaart eronder.',{w:0}],
    ['Het water stijgt tot 10 m. Teken weer de kustlijn. Alle punten op die lijn zijn 10 m hoog.',{w:10}],
    ['Nog hoger: 20 m en 30 m. Zo krijg je steeds een kleinere lijn.',{w:30}],
    ['Links is het eiland steil. Daar schuift de kustlijn maar een klein stukje op: de lijnen liggen dicht bij elkaar.',{w:30}]],
  teken:(s,i)=>{const Y=h=>118-2.3*h,o=[V([[60,118],[130,Y(40)],[310,118]],{k:'#cfe3c4'}),V([[10,Y(s.w)],[350,Y(s.w)],[350,126],[10,126]],{k:'#7795e8',r:false,o:.55}),T(332,Math.min(112,Y(s.w)-6),`${Math.round(s.w)} m`,{m:15,k:VAK})];
    [0,10,20,30].forEach(h=>{if(s.w>=h-.05){const a=EIL.l(h),b=EIL.r(h);o.push(`<ellipse cx="${((a+b)/2).toFixed(1)}" cy="194" rx="${((b-a)/2).toFixed(1)}" ry="${((b-a)/2*.42).toFixed(1)}" fill="${h?'none':'#eef5ea'}" stroke="${INKT}" stroke-width="2"/>`,L(a,Y(h),a,194,{k:BRUIN,d:1.3,s:1}),L(b,Y(h),b,194,{k:BRUIN,d:1.3,s:1}));}});
    if(i===3)o.push(T(34,236,'steil',{m:15,k:ROOD}),T(326,236,'flauw',{m:15,k:ROOD}));return o.join('');}}));

  /* Vijf vierkanten op een rij, van opzij gezien: rol je de strook op, dan ligt het vijfde op het eerste. */
  uit.strook=f=>{const p=[[0,0]];for(let i=0;i<5;i++){const h=i*f*G,q=p.at(-1);p.push([q[0]+Math.cos(h),q[1]+Math.sin(h)]);}return p;};
  zet('ru-vijf',maak({naam:'Een strook van vijf vierkanten, van opzij gezien, wordt opgerold; het vijfde vierkant ligt op het eerste',hoog:196,scenes:[
    ['Vijf vierkanten op een rij. Je kijkt er van opzij tegenaan.',{f:0}],
    ['Rol de strook op tot een doos.',{f:90}],
    ['Vier vierkanten maken de rondgang al vol. Het vijfde (roze) ligt boven op het eerste (oranje).',{f:90}]],
  teken:(s,i)=>{const m=44,g=s.f/90,x0=70+g*88,y0=156,p=uit.strook(s.f).map(([x,y])=>[x0+m*x,y0-m*y]);return p.slice(1).map((q,j)=>{const d=j===4?11*g:0;return L(p[j][0],p[j][1]-d,q[0],q[1]-d,{k:j===0?'#f4b03c':j===4?'#d45f9f':VAK,d:9});}).join('')+p.slice(1).map((q,j)=>T((p[j][0]+q[0])/2+(j===1?20*g:j===3?-20*g:0),(p[j][1]+q[1])/2+(j===0?26:j===4?26-52*g:j===2?26-39*g:26-21*g),j+1,{m:16})).join('');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'prisma-piramide':{
    snap:`<p>Zie je geen grondvlak en bovenvlak? Een prisma staat niet altijd rechtop. Dit prisma <b>ligt</b>, net als een tent. Zoek de twee vlakken die precies gelijk zijn.</p><div data-uh-anim="ru-tent"></div>`},
  'tellen':{
    snap:`<p>Tel je kriskras, dan sla je er snel een over. Tel per <b>laag</b>: eerst onder, dan boven, dan alles wat rechtop staat.</p><div data-uh-anim="ru-lagen"></div><p>Werk bij elke figuur zo. Dan vergeet je geen gestippelde lijn.</p>`},
  'ronde-figuren':{geen:'benoemt drie figuren met hun kenmerk'},
  'uitslag-kubus':{
    snap:`<p>Vouw in gedachten. Kies één vierkant als <b>bodem</b>. Klap de andere omhoog. Je hebt vier <b>wanden</b> nodig en één <b>deksel</b>.</p><div data-uh-anim="ru-vouw"></div><p>Komt elk vlak op een eigen plek, dan klopt de uitslag.</p>`},
  'aanzichten':{
    snap:`<p>Bij een <b>vooraanzicht</b> verdwijnt de diepte. Je ziet niet meer wat voor en wat achter staat.</p><div data-uh-anim="ru-plat"></div><p>Kijk dus per kolom naar de hoogste stapel, ook als die achteraan staat.</p>`},
  'perspectief-regels':{
    snap:`<p>Hoe kunnen lijnen die nooit bij elkaar komen, elkaar toch snijden? Dat gebeurt alleen in de <b>tekening</b>. Wat verder weg is, zie je kleiner. Kijk maar naar een spoorlijn.</p><div data-uh-anim="ru-rails"></div>`},
  'diagonaalvlak':{
    snap:`<p>In het beeld lijkt het vlak scheef. Toch heeft het vier rechte hoeken. Denk aan een <b>plank</b> die je van hoek naar hoek in een doos zet.</p><div data-uh-anim="ru-plank"></div>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daarmee bereken je de diagonaal AC van het grondvlak.'}]},
  'coordinaten':{
    snap:`<p>Drie getallen zijn een <b>route</b>. Je loopt eerst opzij, dan naar achteren. Pas daarna neem je de lift omhoog.</p><div data-uh-anim="ru-lift"></div><p>Zo weet je meteen dat het laatste getal de hoogte is.</p>`},
  'hoogtelijnen':{
    snap:`<p>Een kaart is plat. Hoe zie je dan hoogte? Denk aan een <b>eiland</b> in water dat steeds 10 m stijgt. Elke keer teken je de nieuwe kustlijn.</p><div data-uh-anim="ru-water"></div>`},
  'fout-vooraanzicht':{geen:'fout en goed staan naast elkaar; de hulp staat bij Aanzichten'},
  'fout-uitslag':{
    snap:`<p>Waarom kan <b>vijf op een rij</b> niet? Rondom een kubus is maar plaats voor vier vierkanten.</p><div data-uh-anim="ru-vijf"></div><p>Het vijfde heeft geen eigen plek meer. De boven- of onderkant blijft dan open.</p>`},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar; de hulp staat bij Coördinaten in de ruimte'},
  vervolg:[
    {naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar bereken je diagonalen, ook in de ruimte.'},
    {naar:'../rekenen/inhoud.html',tekst:'Inhoud',waarom:'Daar reken je uit hoeveel er in een ruimtefiguur past.'}]
};
