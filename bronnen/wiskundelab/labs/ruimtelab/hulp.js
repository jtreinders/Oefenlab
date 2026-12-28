/* Ruimtefiguren — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met achttien animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en de geodriehoek uit meetinstrumenten.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
const RUIMTEANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,loop,mens,rij,klem,boog,pk,BRUIN,VAK,INKT}=globalThis.WisBeeld,WisMeet=globalThis.WisMeet;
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
  /* Schuif het voorvlak naar achteren: de hoekpunten trekken de schuine ribben. 24 px = 1 hokje; doos 5 bij 4 (diep) bij 3. */
  zet('ru-schuif',maak({naam:'Op roosterpapier schuift een kopie van het voorvlak schuin naar achteren; zo ontstaan de ribben',hoog:206,scenes:[
    ['Teken het voorvlak: 5 bij 3 hokjes. De doos is 4 cm diep.',{d:0,s:0}],
    ['Schuif een kopie van het voorvlak schuin weg: 2 hokjes opzij en 2 omhoog. De hoeken trekken vier lijnen.',{d:2}],
    ['Maak de lijnen die je in het echt niet ziet gestippeld. De doos is klaar.',{s:1}]],
  teken:(s,i)=>{const u=24,X=x=>84+u*x,Y=y=>186-u*y,P=[[0,0],[5,0],[5,3],[0,3]],Q=P.map(([x,y])=>[x+s.d,y+s.d]),l=(a,b,o)=>L(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),o),k=i===2,vb={k:'#8a94a6',d:2,s:1};
    return rij(9,j=>L(X(j),Y(0),X(j),Y(7),{k:'#d5dbe5',d:1}))+rij(8,j=>L(X(0),Y(j),X(8),Y(j),{k:'#d5dbe5',d:1}))+V(P.map(([x,y])=>[X(x),Y(y)]),{k:1,o:.45})+P.map((p,j)=>l(p,P[(j+1)%4])).join('')
      +(s.d>.02?Q.map((q,j)=>l(q,Q[(j+1)%4],k&&(j===0||j===3)?vb:{k:VAK,d:3})).join('')+P.map((p,j)=>l(p,Q[j],k&&j===0?vb:{k:ROOD,d:3.5})).join(''):'');}}));

  /* Uitslag van een piramide vouwen. Grondvlak 2 bij 2, driehoekshoogte p; f = 0 plat, f = 1 dicht. */
  const PIR=uit.piramide=(f,p=1.9)=>{const e=180-Math.acos(1/p)/G,h=f*e*G,c=p*Math.cos(h),z=p*Math.sin(h);return {grond:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],voor:[[-1,-1,0],[1,-1,0],[0,-1-c,z]],achter:[[-1,1,0],[1,1,0],[0,1+c,z]],links:[[-1,-1,0],[-1,1,0],[-1-c,0,z]],rechts:[[1,-1,0],[1,1,0],[1+c,0,z]]};};
  zet('ru-tentdoek',maak({naam:'Vier driehoeken rond een vierkant klappen omhoog tot een piramide',hoog:236,scenes:[
    ['Plat op tafel: een vierkant (oranje) met aan elke kant een driehoek.',{f:0}],
    ['Klap de vier driehoeken tegelijk omhoog.',{f:.6}],
    ['De vier punten raken elkaar. Dat is de top van de piramide.',{f:1}]],
  teken:(s,i)=>{const v=PIR(s.f),w={k:1,o:.85};return vlakken([[v.grond,{k:2}],[v.voor,w],[v.achter,w],[v.links,w],[v.rechts,w]],-24,38,[180,140+24*s.f],42)+(s.f>.97?T(180,98,'top',{m:16}):'');}}));

  /* Een blik rolt precies één keer rond. Straal 30 px (3 cm): het spoor is 2 × π × 30 = 188,5 px. */
  const ROL=uit.rol={r:30,lang:2*Math.PI*30};
  zet('ru-rol',maak({naam:'Een blik verf rolt één keer rond en laat een rechthoekig spoor achter',hoog:190,scenes:[
    ['Een blik ligt op zijn kant. De zijkant zit vol natte verf. De diameter is 6 cm.',{u:0}],
    ['Rol het blik over het papier, precies één keer rond. Volg de rode stip.',{u:1}],
    ['Het spoor is zo lang als de rand van de cirkel: π × 6 ≈ 18,8 cm. Van boven is het een rechthoek.',{u:1}]],
  teken:(s,i)=>{const {r,lang}=ROL,x=64+lang*s.u,y=70,g=-90-360*s.u;return L(20,y+r+2,340,y+r+2,{k:'#8a94a6'})+(s.u>.01?L(64,y+r+2,x,y+r+2,{k:VAK,d:7}):'')+C(x,y,r,{k:'licht',d:3})+L(x,y,...pk(x,y,r,g),{k:ROOD,d:3})+C(...pk(x,y,r,g),6,{k:ROOD})+(i===2?R(64,116,lang,44,{k:1})+T(64+lang/2,143,'18,8 cm'):'')+(i===0?T(108,60,'6 cm breed',{a:'start',m:15}):'');}}));

  /* Een stuk van een cirkel buigen tot een kegel. Schuine zijde 1, kleine straal .4 (hoek 144°). rho = straal van de buiging. */
  const HOED=uit.hoed={R:1,r:.4,op:(rho,a,l)=>[l*rho*Math.sin(a/rho),-l*rho*Math.cos(a/rho),(1-l)*Math.sqrt(Math.max(0,1-rho*rho))]};
  zet('ru-hoed',maak({naam:'Een deel van een cirkel wordt rondgebogen tot een feesthoed',hoog:226,scenes:[
    ['Een stuk papier: een deel van een grote cirkel. De ronde rand is bruin.',{b:0}],
    ['Buig de twee rechte kanten naar elkaar toe.',{b:.6}],
    ['De rechte kanten raken elkaar: een feesthoed. De bruine rand is nu een hele, kleinere cirkel.',{b:1}]],
  teken:s=>{const rho=1-.6*s.b,A=Math.PI*.4,N=24,ka=78-50*s.b,m=128,p=(a,l)=>{const q=kijk(HOED.op(rho,a,l),0,ka);return [180+m*q[0],120+18*s.b+m*(q[1])+(s.b<1?-52*(1-s.b):0),q[2]];},st=[];
    for(let i=0;i<N;i++){const a=-A+2*A*i/N,b=-A+2*A*(i+1)/N,t=p(0,0),q=p(a,1),r=p(b,1);st.push([t[2]+q[2]+r[2],V([t,q,r].map(v=>v.slice(0,2)),{k:1,r:'#7795e8',d:1})+L(q[0],q[1],r[0],r[1],{k:BRUIN,d:6})+(i===0?L(t[0],t[1],q[0],q[1]):'')+(i===N-1?L(t[0],t[1],r[0],r[1]):'')]);}
    return st.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('');}}));

  /* Een piramide van kaas: de snede schuift omhoog. Grondvlak 8 cm, hoogte 8 cm; 1 cm = 17 px. */
  uit.kaas=h=>8*(8-h)/8;
  zet('ru-kaas',maak({naam:'Een mes snijdt een piramide steeds hoger door; het vierkant ernaast wordt kleiner',hoog:206,scenes:[
    ['Een piramide van 8 cm hoog. Het grondvlak is 8 bij 8 cm. Rechts zie je de snede van boven.',{h:0}],
    ['Snijd op 4 cm hoogte: precies halverwege. De snede is een vierkant van 4 bij 4 cm.',{h:4}],
    ['Snijd op 6 cm hoogte. Er zit nog 2 cm boven: een kwart. De snede is 2 bij 2 cm.',{h:6}]],
  teken:s=>{const m=15,p=([x,y,z])=>[28+m*(x+.4*y),180-m*(z+.25*y)-0,0].slice(0,2),t=p([4,4,8]),z=uit.kaas(s.h),o=(8-z)/2,G4=[[0,0,0],[8,0,0],[8,8,0],[0,8,0]].map(p),S4=[[o,o,s.h],[8-o,o,s.h],[8-o,8-o,s.h],[o,8-o,s.h]].map(p);
    return L(...G4[0],...G4[3],{k:'#8a94a6',s:1})+L(...G4[3],...G4[2],{k:'#8a94a6',s:1})+L(...G4[3],...t,{k:'#8a94a6',s:1})+V(S4,{k:2})+[[G4[0],G4[1]],[G4[1],G4[2]],[G4[0],t],[G4[1],t],[G4[2],t]].map(([a,b])=>L(...a,...b)).join('')+R(272-z*m/2,106-z*m/2,z*m,z*m,{k:2})+T(272,192,`${z.toFixed(1).replace('.0','').replace('.',',')} bij ${z.toFixed(1).replace('.0','').replace('.',',')} cm`);}}));

  /* Een tentstok: de halve driehoek met stok en scheerlijn. Stok 4 m, tent 6 m breed: schuine kant 5 m. 22 px = 1 m. */
  uit.stok={half:3,hoog:4,schuin:5};
  zet('ru-stok',maak({naam:'In een tent staat een stok precies in het midden; zo ontstaan twee rechthoekige driehoeken',hoog:196,scenes:[
    ['Je kijkt recht tegen een tent aan. Hij is 6 m breed.',{a:0,b:0}],
    ['In het midden staat een stok van 4 m. Links en rechts daarvan is het 3 m.',{a:1}],
    ['Links zie je nu een driehoek met een rechte hoek: √(3² + 4²) = 5. Het doek is schuin 5 m lang.',{b:1}]],
  teken:(s,i)=>{const m=32,X=180,Y=162,l=[X-3*m,Y],r=[X+3*m,Y],t=[X,Y-4*m];return V([l,r,t],{k:'licht'})+(s.b>.01?V([l,[X,Y],t],{k:2,o:s.b}):'')+(s.a>.01?L(X,Y,X,Y-4*m*s.a,{k:BRUIN,d:5}):'')+(i===0?T(X,Y+24,'6 m'):T(X-1.5*m,Y+24,'3 m')+T(X+1.5*m,Y+24,'3 m')+T(X+10,Y-52,'4 m',{a:'start',k:BRUIN}))+(i===2?L(...l,...t,{k:VAK,d:5})+T(X-1.5*m-14,Y-2*m-4,'5 m',{a:'end',k:VAK})+lijnpad([[X-13,Y],[X-13,Y-13],[X,Y-13]],{d:2}):'');}}));

  /* Blokjes stapelen: een laag van 4 bij 3, vijf lagen. */
  uit.laag={l:4,b:3,n:5};
  zet('ru-stapel',maak({naam:'Lagen van twaalf blokjes worden op elkaar gestapeld tot een balk',hoog:216,scenes:[
    ['Leg één laag blokjes van 1 cm³ op de bodem: 4 × 3 = 12 blokjes.',{n:1}],
    ['Stapel er gelijke lagen op. Elke laag is 1 cm hoog en heeft weer 12 blokjes.',{n:5}],
    ['Vijf lagen van 12: 12 × 5 = 60 cm³. Dat is grondvlak × hoogte.',{n:5}]],
  teken:(s,i)=>{const u=28,x0=74,y0=192,dx=13,dy=9,n=Math.max(1,Math.round(s.n));let o='';for(let z=0;z<n;z++){const k=z===0?2:1;for(let x=0;x<4;x++)o+=R(x0+x*u,y0-(z+1)*u,u,u,{k,d:1.3});for(let y=0;y<3;y++){const a=x0+4*u+y*dx,b=y0-y*dy-z*u;o+=V([[a,b],[a+dx,b-dy],[a+dx,b-dy-u],[a,b-u]],{k:z===0?'#d99a2b':'#5f80dc',d:1.3});}}
    for(let y=0;y<3;y++)for(let x=0;x<4;x++){const a=x0+x*u+y*dx,b=y0-n*u-y*dy;o+=V([[a,b],[a+u,b],[a+u+dx,b-dy],[a+dx,b-dy]],{k:n===1?'#f8cf86':'#a9bdf2',d:1.3});}
    return o+T(238,184,'laag: 12',{a:'start',m:16})+T(238,152,`lagen: ${n}`,{a:'start',m:16})+(i===2?T(238,112,'12 × 5 = 60',{a:'start',m:17,k:VAK}):'');}}));

  /* Drie keer een piramide water in een bak met hetzelfde grondvlak en dezelfde hoogte. */
  uit.giet=n=>n/3;
  zet('ru-giet',maak({naam:'Een piramide vol water wordt drie keer leeggegoten in een bak met dezelfde bodem en hoogte',hoog:206,scenes:[
    ['Een piramide vol water. De bak ernaast heeft dezelfde bodem en is even hoog.',{n:0}],
    ['Giet de piramide leeg in de bak. Het water komt tot een derde.',{n:1}],
    ['Vul de piramide weer en giet nog een keer: twee derde.',{n:2}],
    ['Na drie keer is de bak precies vol. De piramide is dus 1/3 van de bak.',{n:3}]],
  teken:(s,i)=>{const h=120,b=96,dx=28,dy=18,y=180,x=30,X=210,w=h*uit.giet(s.n),g={k:'#8a94a6',d:1.8,s:1},t=[x+b/2+dx/2,y-h-dy/2];
    return V([[x,y],[x+b,y],[x+b+dx,y-dy],t],{k:1,o:.8})+L(x+b,y,...t)+L(x,y,x+dx,y-dy,g)+L(x+dx,y-dy,x+b+dx,y-dy,g)+L(x+dx,y-dy,...t,g)
      +(w>1?V([[X,y],[X+b,y],[X+b+dx,y-dy],[X+b+dx,y-dy-w],[X+dx,y-dy-w],[X,y-w]],{k:1,o:.8,r:false})+V([[X,y-w],[X+b,y-w],[X+b+dx,y-dy-w],[X+dx,y-dy-w]],{k:'#a9bdf2',d:1.5}):'')
      +L(X,y,X+dx,y-dy,g)+L(X+dx,y-dy,X+b+dx,y-dy,g)+L(X+dx,y-dy,X+dx,y-dy-h,g)+R(X,y-h,b,h,{k:'none'})+lijnpad([[X,y-h],[X+dx,y-h-dy],[X+b+dx,y-h-dy],[X+b,y-h]])+lijnpad([[X+b,y],[X+b+dx,y-dy],[X+b+dx,y-h-dy]])+[1,2].map(j=>L(X-8,y-h*j/3,X,y-h*j/3)).join('')+(i?T(X-14,y-h*i/3+5,['','1/3','2/3','vol'][i],{a:'end',m:16}):'');}}));

  /* Van kaart naar profiel: bij elk snijpunt recht naar beneden, tot de goede hoogte. Lijnen bij 10, 20 en 30 m. */
  const PROF=uit.profiel=[[60,10],[90,20],[118,30],[176,30],[238,20],[300,10]];
  zet('ru-profiel',maak({naam:'Vanaf elk snijpunt op de kaart gaat een lijn naar beneden naar de goede hoogte; de punten vormen het profiel',hoog:262,scenes:[
    ['Boven zie je de kaart. De rechte lijn snijdt elke hoogtelijn twee keer.',{a:0,b:0}],
    ['Begin bij de buitenste lijn: 10 m. Ga recht naar beneden tot de streep van 10 m. Zet daar een punt.',{a:1}],
    ['Doe dat ook bij de lijnen van 20 m en 30 m.',{a:3}],
    ['Verbind de punten met een vloeiende lijn. Dit is het landschap van opzij.',{b:1}]],
  teken:s=>{const cy=56,Y=h=>240-2.4*h,K=[[0,5],[1,4],[2,3]];let o='';K.forEach(([a,b],j)=>{const l=PROF[a][0],r=PROF[b][0];o+=`<ellipse cx="${(l+r)/2}" cy="${cy}" rx="${(r-l)/2}" ry="${46-j*14}" fill="${j?'none':'#eef5ea'}" stroke="${INKT}" stroke-width="2"/>`;});
    o+=L(20,cy,336,cy,{k:BRUIN,d:3})+[10,20,30].map(h=>L(40,Y(h),336,Y(h),{k:'#c3cddb',d:1.3})+T(34,Y(h)+5,h,{m:14,a:'end'})).join('');
    K.forEach(([a,b],j)=>{const u=klem(s.a-j);if(u>.01)[a,b].forEach(q=>{const [x,h]=PROF[q];o+=L(x,cy,x,cy+(Y(h)-cy)*u,{k:ROOD,d:2,s:1})+C(x,cy+(Y(h)-cy)*u,5,{k:2});});});
    if(s.b>.01){const p=[[40,3],...PROF.slice(0,3),[147,35],...PROF.slice(3),[336,3]].map(([x,h])=>[x,Y(h)]),q=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let t=0;t<1;t+=.125)q.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)));}q.push(p.at(-1));o+=lijnpad(loop(q,s.b),{k:VAK,d:4});}
    return o;}}));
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
  'rooster-voorvlak':{geen:'één duidelijke handeling: het voorvlak op ware grootte tekenen'},
  'rooster-achter':{
    snap:`<p>Weet je niet welke kant de lijnen op gaan? Doe alsof je het voorvlak <b>wegschuift</b>. Elk hoekpunt schuift even ver en in dezelfde richting. Hij trekt dan vanzelf een ribbe.</p><div data-uh-anim="ru-schuif"></div>`,
    meer:`<p>Waarom korter? Een ribbe die van je af loopt, zie je schuin. Hij lijkt daardoor korter dan hij is. Hoeveel korter je tekent, is een <b>afspraak</b>. In een andere opdracht kan die anders zijn. Lees dus altijd eerst de afspraak.</p>`},
  'rooster-af':{geen:'de hulp staat bij Naar achteren: dezelfde animatie laat de stippellijnen zien'},
  'rooster-piramide':{
    snap:`<p>Staat je top scheef? Meet de hoogte vanaf het <b>midden M</b>, niet vanaf de onderste lijn. M ligt in de tekening al iets hoger dan AB. Controleer met een liniaal: T ligt recht boven M.</p>`},
  'uitslag-balk':{geen:'de hulp staat bij Uitslag van een kubus: een balk vouw je op dezelfde manier'},
  'uitslag-piramide':{
    snap:`<p>Zie je de piramide er niet in? Kijk naar de punten van de vier driehoeken. Die liggen nu ver uit elkaar. Klap ze omhoog, dan komen ze op <b>één plek</b>.</p><div data-uh-anim="ru-tentdoek"></div>`},
  'uitslag-cilinder':{
    snap:`<p>Waarom is de zijkant een rechthoek? Denk aan een <b>blik</b> met natte verf dat precies één keer rond rolt. Het spoor is zo lang als de rand van de cirkel.</p><div data-uh-anim="ru-rol"></div>`},
  'uitslag-kegel':{
    snap:`<p>Een kegel lijkt op een <b>feesthoed</b>. Knip hem open en je krijgt geen driehoek. De onderkant is rond, want elk punt van de rand ligt even ver van de top.</p><div data-uh-anim="ru-hoed"></div>`},
  'doorsnede-evenwijdig':{
    snap:`<p>Hoe weet je hoe klein de snede wordt? Kijk naar het stuk dat <b>boven</b> de snede zit. Dat is zelf ook een piramide, met dezelfde vorm. Is hij half zo hoog, dan is hij ook half zo breed.</p><div data-uh-anim="ru-kaas"></div>`},
  'doorsnede-rechtop':{
    snap:`<p>Waar komt die 5 vandaan? De hoogtelijn staat precies in het <b>midden</b>. Hij deelt de driehoek in twee gelijke helften. Denk aan een tent met een stok.</p><div data-uh-anim="ru-stok"></div>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daarmee bereken je de schuine zijde.'}]},
  'inhoud-prisma':{
    snap:`<p>Waarom doe je keer de hoogte? Vul de figuur met <b>lagen</b> van 1 cm hoog. Elke laag bevat evenveel. De oppervlakte van het grondvlak zegt hoeveel cm³ er in één laag past.</p><div data-uh-anim="ru-stapel"></div>`},
  'inhoud-piramide':{
    snap:`<p>Waarom <b>1/3</b> en niet de helft? Aan alle kanten loopt de piramide schuin toe. Er valt dus veel weg. Giet je hem steeds leeg in een bak die even breed en even hoog is, dan zie je het.</p><div data-uh-anim="ru-giet"></div>`},
  'inhoud-rond':{
    snap:`<p>Doe het in twee delen. Reken eerst alleen het <b>grondvlak</b> uit, alsof het een platte cirkel op papier is. Denk daarna pas aan de hoogte, en bij een top aan 1/3. Laat de uitkomst in je rekenmachine staan.</p>`,
    voorkennis:[{naar:'oppervlaktelab.html?tab=uitleg',tekst:'Oppervlakte',waarom:'Daar leer je de oppervlakte van een cirkel berekenen.'}]},
  'perspectief-regels':{
    snap:`<p>Hoe kunnen lijnen die nooit bij elkaar komen, elkaar toch snijden? Dat gebeurt alleen in de <b>tekening</b>. Wat verder weg is, zie je kleiner. Kijk maar naar een spoorlijn.</p><div data-uh-anim="ru-rails"></div>`},
  'diagonaalvlak':{
    snap:`<p>In het beeld lijkt het vlak scheef. Toch heeft het vier rechte hoeken. Denk aan een <b>plank</b> die je van hoek naar hoek in een doos zet.</p><div data-uh-anim="ru-plank"></div>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daarmee bereken je de diagonaal AC van het grondvlak.'}]},
  'coordinaten':{
    snap:`<p>Drie getallen zijn een <b>route</b>. Je loopt eerst opzij, dan naar achteren. Pas daarna neem je de lift omhoog.</p><div data-uh-anim="ru-lift"></div><p>Zo weet je meteen dat het laatste getal de hoogte is.</p>`},
  'hoogtelijnen':{
    snap:`<p>Een kaart is plat. Hoe zie je dan hoogte? Denk aan een <b>eiland</b> in water dat steeds 10 m stijgt. Elke keer teken je de nieuwe kustlijn.</p><div data-uh-anim="ru-water"></div>`},
  'landschap-profiel':{
    snap:`<p>Weet je niet hoe je begint? Neem steeds <b>één hoogtelijn</b>. Zoek waar hij de lijn AB snijdt. Lees de hoogte af en zet eronder een punt op die hoogte.</p><div data-uh-anim="ru-profiel"></div>`},
  'fout-derde':{geen:'fout en goed staan naast elkaar; de hulp staat bij Piramide en kegel'},
  'fout-diameter':{geen:'fout en goed staan naast elkaar'},
  'fout-vooraanzicht':{geen:'fout en goed staan naast elkaar; de hulp staat bij Aanzichten'},
  'fout-uitslag':{
    snap:`<p>Waarom kan <b>vijf op een rij</b> niet? Rondom een kubus is maar plaats voor vier vierkanten.</p><div data-uh-anim="ru-vijf"></div><p>Het vijfde heeft geen eigen plek meer. De boven- of onderkant blijft dan open.</p>`},
  'fout-volgorde':{geen:'fout en goed staan naast elkaar; de hulp staat bij Coördinaten in de ruimte'},
  vervolg:[
    {naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar bereken je diagonalen, ook in de ruimte.'},
    {naar:'../rekenen/inhoud.html',tekst:'Inhoud',waarom:'Daar reken je uit hoeveel er in een ruimtefiguur past.'}]
};
