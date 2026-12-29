/* Rijen en sommen — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met een animatie bij elke tekst.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Getest in bronnen/wiskundelab/tests/rijen.test.mjs */
const RIJANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,boog,punt,pijl,loop,mens,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GROEN='#17703f',GRIJS='#8a94a6';
  const groep=(o,t)=>!(o>.01)?'':`<g opacity="${klem(o).toFixed(2)}">${t}</g>`;
  /* Een sprong van (x1,y) naar (x2,y): boog met pijlpunt. */
  const sprong=(x1,x2,y,h,o={})=>{const p=Array.from({length:17},(_,i)=>{const u=i/16;return [x1+(x2-x1)*u,y-h*4*u*(1-u)];});const a=p.at(-1);return lijnpad(p,{k:BRUIN,d:2.5,...o})+lijnpad([[a[0]-(x2>x1?9:-9),a[1]-8],a,[a[0]+(x2>x1?1:-1),a[1]-11]],{k:BRUIN,d:2.5,...o});};

  /* Huizen in een straat: nummer op de deur = de term, plek in de straat = het rangnummer. */
  zet('ri-straat',maak({naam:'Een straat met huizen op volgorde; elk huis heeft een getal en een plek',hoog:176,scenes:[
    ['Een rij is als een straat. Op elk huis staat een getal: 3, 7, 11, 15 en 19.',{p:0,b:0}],
    ['Elk huis heeft ook een vaste plek. Die plekken nummer je: 0, 1, 2, 3, 4.',{p:1}],
    ['Wissel je twee huizen om, dan heb je een andere rij. De volgorde hoort er dus bij.',{b:1}]],
  teken:s=>L(6,132,354,132,{d:3})+rij(5,i=>{const doel=i===1?3:i===3?1:i,x=38+71*(i+(doel-i)*s.b),y=132-(i===1?-1:i===3?1:0)*0-(i===1?34:0)*4*s.b*(1-s.b);return V([[x-28,y-52],[x,y-80],[x+28,y-52]],{k:i%2?2:3})+R(x-25,y-52,50,52,{k:i%2?'licht':'#fff'})+T(x,y-18,String(3+4*i),{m:19});})+groep(s.p,rij(5,i=>T(38+71*i,158,`plek ${i}`,{m:14,k:VAK})))}));

  /* Verdiepingen: begane grond is 0. */
  zet('ri-lift',maak({naam:'Een flat met een lift die op verdieping nul begint',hoog:206,scenes:[
    ['Een flat van vijf lagen. De begane grond heet verdieping 0.',{v:0}],
    ['De lift gaat naar verdieping 4. Hij gaat vier keer een laag omhoog.',{v:4}],
    ['Toch is verdieping 4 de vijfde laag, want laag 0 telt ook mee. Zo is u₄ de vijfde term.',{v:4,t:1}]],
  teken:s=>rij(5,i=>{const y=160-i*36;return R(150,y,110,36,{k:i%2?'licht':'#fff'})+R(212,y+8,14,16,{k:2,d:1.2})+R(234,y+8,14,16,{k:2,d:1.2})+T(136,y+25,String(i),{m:18,k:VAK})+groep(s.t,T(300,y+24,`${i+1}e laag`,{m:15,k:BRUIN}));})+R(158,164-s.v*36,34,28,{k:3})+T(60,102,'verdieping',{m:15,k:VAK})}));

  /* Stapelstoelen: de eerste stoel is 80 cm, elke volgende 8 cm erbij. */
  uit.stoel=n=>80+8*(n-1);
  zet('ri-stoelen',maak({naam:'Stoelen op een stapel; elke stoel erbij maakt de stapel even veel hoger',hoog:206,scenes:[
    ['Eén stoel is 80 cm hoog.',{n:1}],
    ['Zet er een stoel op. De stapel wordt maar 8 cm hoger, want hij schuift over de vorige.',{n:2}],
    [`Nog drie stoelen erbij: elke keer weer 8 cm. Vijf stoelen zijn ${80+8*4} cm. Steeds hetzelfde erbij is rekenkundig.`,{n:5}]],
  teken:s=>{const vol=Math.floor(s.n+1e-6),deel=s.n-vol;return L(40,194,320,194,{d:3})+rij(Math.min(5,Math.ceil(s.n-1e-6)),i=>{const o=i<vol?1:deel,y=194-i*12-(1-o)*40;return groep(o,lijnpad([[128,y],[132,y-54],[186,y-54],[190,y]],{d:4,k:VAK})+lijnpad([[132,y-54],[126,y-120]],{d:4,k:VAK})+V([[128,y-60],[190,y-60],[190,y-53],[128,y-53]],{k:i%2?2:1,d:1.4}));})+lijnpad([[226,194],[226,194-120-12*(s.n-1)]],{k:BRUIN,d:2})+T(286,120,`${nl(80+8*(s.n-1),0)} cm`,{m:20,k:BRUIN});}}));

  /* Papier vouwen: 1, 2, 4, 8, 16 lagen. */
  zet('ri-vouw',maak({naam:'Een vel papier wordt steeds dubbelgevouwen',hoog:186,scenes:[
    ['Een vel papier: één laag.',{k:0}],['Vouw het dubbel: twee lagen.',{k:1}],['Nog eens: vier lagen.',{k:2}],
    ['En nog eens: acht lagen. Elke keer wordt het aantal twee keer zo groot. Steeds dezelfde factor is meetkundig.',{k:3}]],
  teken:(s,i)=>{const b=280/2**s.k,n=2**i,h=Math.min(13,90/n);return rij(n,q=>R(180-b/2,140-(q+1)*h,b,h-1.5,{k:q%2?'licht':1,d:1.2}))+T(180,172,`${n} ${n===1?'laag':'lagen'}`,{m:19,k:BRUIN});}}));

  /* Recursie: een estafette waarin elke loper het getal van de vorige krijgt. */
  uit.estafette=[3,7,15,31];
  zet('ri-estafette',maak({naam:'Een estafette: elke loper krijgt een getal, verdubbelt het, telt er 1 bij op en geeft het door',hoog:176,scenes:[
    ['De eerste loper start met het getal 3.',{x:0}],
    ['De tweede krijgt de 3, doet keer 2 en plus 1, en heeft 7.',{x:1}],
    ['De derde krijgt 7 en maakt er 15 van.',{x:2}],
    ['De vierde maakt 31. Niemand kan beginnen voordat de vorige klaar is. Dat is recursie.',{x:3}]],
  teken:(s,i)=>L(10,136,350,136,{d:3})+rij(4,q=>mens(48+88*q,134,q<=i?2:'grijs')+(q?T(4+88*q,58,'· 2 + 1',{m:14,k:q<=i?BRUIN:GRIJS})+sprong(58+88*(q-1),38+88*q,86,20,{k:q<=i?BRUIN:GRIJS}):'')+(q<=i?T(48+88*q,162,String(uit.estafette[q]),{m:20,k:VAK}):''))+C(48+88*s.x,92-14*Math.abs(Math.sin(Math.PI*s.x)),6,{k:3})}));

  /* Kikker op een getallenlijn: 5, daarna 6 sprongen van 3. */
  zet('ri-kikker',maak({naam:'Een kikker springt op een getallenlijn, eerst sprong voor sprong en dan in één keer',hoog:170,scenes:[
    ['De kikker zit op 5. Elke sprong is 3 lang.',{n:0,g:0}],
    ['Sprong voor sprong komt hij na zes sprongen op 23. Dat is de recursieformule.',{n:6}],
    ['Je kunt ook meteen zien: zes sprongen van 3 is 18. Dus 5 + 6 · 3 = 23. Dat is de directe formule.',{g:1}]],
  teken:s=>{const P=v=>30+(v-3)*14.4,y=122,v=5+3*s.n,h=22*Math.abs(Math.sin(Math.PI*s.n));return L(16,y,346,y,{d:2.5})+rij(7,i=>L(P(5+3*i),y-5,P(5+3*i),y+5,{d:2})+T(P(5+3*i),y+24,String(5+3*i),{m:15}))+rij(6,i=>s.n>=i+.98?sprong(P(5+3*i),P(8+3*i),y-4,20,{k:VAK,o:1-.75*s.g}):'')+groep(s.g,sprong(P(5),P(23),y-6,86,{k:ROOD,d:3.5})+T(P(14),24,'6 · 3 = 18',{m:17,k:ROOD}))+C(P(v),y-10-h,9,{k:'#7cc48a'})+C(P(v)+4,y-18-h,3,{k:'#fff',d:1.4});}}));

  /* Een boom die zich vertakt: 1, 3, 9 takken. */
  uit.takken=[1,3,9,27];
  zet('ri-boom',maak({naam:'Een tak splitst zich steeds in drie nieuwe takken',hoog:210,scenes:[
    ['Eén stam.',{k:0}],['De stam splitst in 3 takken.',{k:1}],['Elke tak splitst weer in 3: 3 · 3 = 9.',{k:2}],
    ['Na 3 keer splitsen zijn het er 3 · 3 · 3 = 27. Het aantal keer splitsen is de exponent: 3³.',{k:3}]],
  teken:(s,i)=>{const niv=[[180]];for(let k=1;k<4;k++)niv.push(niv[k-1].flatMap(x=>[-1,0,1].map(d=>x+d*[0,106,35,11.5][k])));const y=k=>[196,150,102,60,28][k];
    return L(180,196,180,150,{d:7,k:BRUIN})+[1,2,3].map(k=>{const o=klem(s.k-k+1);return o<=.01?'':niv[k].map((x,q)=>{const a=niv[k-1][Math.floor(q/3)];return L(a,y(k),a+(x-a)*o,y(k)+(y(k+1)-y(k))*o,{d:[0,4.5,3,1.8][k],k:k===3?GROEN:BRUIN});}).join('');}).join('')+T(26,196,`${uit.takken[i]}`,{m:22,k:VAK,a:'start'});}}));

  /* Ladder: van trede 2 naar trede 6 zijn vier stappen; samen 20. */
  zet('ri-ladder',maak({naam:'Een ladder: van trede 2 op hoogte 11 naar trede 6 op hoogte 31',hoog:214,scenes:[
    ['Trede 2 zit op hoogte 11 en trede 6 op hoogte 31.',{p:0,q:0}],
    ['Van 2 naar 6 klim je vier treden. Samen is dat 20 omhoog.',{p:1}],
    ['Elke trede is dus 20 : 4 = 5. Ga vanaf trede 2 twee treden terug: 11 − 10 = 1. Daar begon de rij.',{q:1}]],
  teken:s=>{const y=n=>196-n*28;return L(130,206,130,14,{d:5,k:BRUIN})+L(220,206,220,14,{d:5,k:BRUIN})+rij(7,n=>L(130,y(n),220,y(n),{d:4,k:n===2||n===6?VAK:GRIJS})+T(114,y(n)+5,String(n),{m:15}))+T(252,y(2)+6,'11',{m:18,k:VAK})+T(252,y(6)+6,'31',{m:18,k:VAK})+groep(s.p,pijl(282,y(2),282,y(6),{k:ROOD,d:3})+T(322,y(4)+5,'+ 20',{m:17,k:ROOD}))+groep(s.q,T(252,y(0)+6,'1',{m:18,k:GROEN})+pijl(282,y(2)+4,282,y(0),{k:GROEN,d:3})+T(322,y(1)+5,'− 10',{m:17,k:GROEN}));}}));

  /* Paren maken: kinderen van klein naar groot, langste bij kortste. */
  uit.paren={h:[1,2,3,4,5,6],som:21};
  zet('ri-paren',maak({naam:'Zes stapels blokjes van 1 tot en met 6 worden drie paren van 7',hoog:196,scenes:[
    ['Zes stapels: 1, 2, 3, 4, 5 en 6 blokjes.',{u:0}],
    ['Til de drie kleinste stapels op en keer de volgorde om. De 1 gaat bij de 6, de 2 bij de 5 en de 3 bij de 4.',{u:1}],
    ['Nu heb je drie stapels van 7. Samen 3 · 7 = 21. De eerste en de laatste term zijn steeds een paar.',{u:1,t:1}]],
  teken:s=>{const E=22,x=n=>40+n*50;return L(20,184,340,184,{d:3})+rij(6,i=>{const n=i+1,laag=i<3,X=laag?x(i)+(x(5-i)-x(i))*s.u:x(i),op=laag?s.u*(6-i)*E+Math.sin(Math.PI*klem(s.u))*20:0;return rij(n,q=>R(X-20,184-(q+1)*E-op,40,E-2,{k:laag?2:1,d:1.5}));})+groep(s.t,rij(3,i=>T(x(3+i),20,'7',{m:19,k:ROOD}))+T(92,100,'3 · 7 = 21',{m:20,k:ROOD}));}}));

  /* S en 2S onder elkaar, wegstrepen. */
  zet('ri-schuif',maak({naam:'De som en twee keer de som onder elkaar; gelijke termen vallen weg',hoog:170,scenes:[
    ['Dit is de som S: 1 + 2 + 4 + 8 + 16.',{d:0,w:0}],
    ['Doe alles keer 2 en zet het er één plaats verschoven onder.',{d:1}],
    ['Vrijwel alles staat er twee keer. Streep dat weg. Alleen 1 en 32 blijven over.',{w:1}],
    ['2S − S = 32 − 1. Dus S = 31. Je hoefde maar twee getallen te weten.',{t:1}]],
  teken:s=>{const x=i=>82+i*46,A=[1,2,4,8,16];return T(30,52,'S =',{m:19})+A.map((a,i)=>R(x(i)-19,30,38,34,{k:i&&s.w>.5?'grijs':1,d:1.4})+T(x(i),54,String(a),{m:18})).join('')+groep(s.d,T(26,104,'2S =',{m:19})+A.map((a,i)=>R(x(i)-19+46*s.d,82,38,34,{k:i<4&&s.w>.5?'grijs':2,d:1.4})+T(x(i)+46*s.d,106,String(2*a),{m:18})).join(''))+(s.w>.02?rij(4,i=>L(x(i+1)-18,114,x(i+1)-18+36*s.w,114-82*s.w,{k:ROOD,d:3})):'')+groep(s.t||0,T(180,152,'S = 32 − 1 = 31',{m:21,k:GROEN}));}}));

  /* Lopende band: k gaat erin, 2k + 1 komt eruit, de teller telt op. */
  uit.band=[1,2,3,4].map(k=>2*k+1);
  zet('ri-band',maak({naam:'Een machine krijgt de getallen 1 tot en met 4 en telt de uitkomsten op',hoog:176,scenes:[['Stop k = 1 in de machine. Eruit komt 2 · 1 + 1 = 3. De teller staat op 3.',{k:1}],['Daarna k = 2. Eruit komt 5. De teller staat op 8.',{k:2}],['k = 3 geeft 7. De teller staat op 15.',{k:3}],['k = 4 geeft 9. Boven het teken staat 4, dus nu stop je. De som is 24.',{k:4}]],
  teken:(s,i)=>{const na=uit.band.slice(0,i+1);return L(10,112,350,112,{d:4,k:GRIJS})+rij(4,q=>{const X=84-(q-s.k)*34;return X>135||X<14?'':C(X,94,15,{k:2})+T(X,100,String(q+1),{m:16});})+R(118,50,104,72,{k:'licht'})+T(170,92,'2k + 1',{m:20,k:VAK})+na.map((v,q)=>R(236+q*28,82,26,28,{k:3,d:1.4})+T(249+q*28,102,String(v),{m:16})).join('')+T(180,156,`teller: ${na.reduce((a,b)=>a+b,0)}`,{m:20,k:BRUIN})+T(48,36,`k = ${i+1}`,{m:18});}}));

  /* Tassen: per tas k appels en 2 peren; sorteer op soort. */
  zet('ri-tassen',maak({naam:'Vier tassen met appels en peren worden gesorteerd op soort',hoog:206,scenes:[
    ['Vier tassen. In tas k zitten k appels en 2 peren.',{u:0}],
    ['Sorteer op soort: leg alle appels links en alle peren rechts.',{u:1}],
    ['Appels: 1 + 2 + 3 + 4 = 10. Peren: 4 keer 2 = 8. Het totaal blijft 18. Je mag een som dus splitsen.',{t:1}]],
  teken:s=>{let n=0,m=0;return rij(4,k=>{const X=12+k*87,o=1-s.u;return groep(o,V([[X,96],[X+76,96],[X+68,186],[X+8,186]],{k:'licht'})+boog(X+38,96,18,0,180,{d:3})+T(X+38,204,`tas ${k+1}`,{m:14}));})+rij(4,k=>{const X=12+k*87;return rij(k+1,q=>{const a=[X+20+(q%3)*19,126+Math.floor(q/3)*18],b=[34+(n%5)*28,96+Math.floor(n/5)*32];n++;return C(a[0]+(b[0]-a[0])*s.u,a[1]+(b[1]-a[1])*s.u,8.5,{k:'#e2635c',d:1.5});})+rij(2,q=>{const a=[X+26+q*24,168],b=[222+(m%4)*30,96+Math.floor(m/4)*32];m++;const x=a[0]+(b[0]-a[0])*s.u,y=a[1]+(b[1]-a[1])*s.u;return V([[x-4,y-11],[x+4,y-11],[x+8,y+4],[x,y+10],[x-8,y+4]],{k:'#b9cf4e',d:1.5});});})+groep(s.t||0,T(90,176,'10 appels',{m:18,k:ROOD})+T(268,176,'8 peren',{m:18,k:GROEN}))+groep(s.u,T(180,40,'10 + 8 = 18',{m:20,o:s.t||0}));}}));

  /* Piramide van sinaasappels, laag voor laag van boven gezien. */
  uit.lagen=n=>n*(n+1)*(2*n+1)/6;
  zet('ri-piramide',maak({naam:'Een piramide van sinaasappels met lagen van 1, 4, 9 en 16',hoog:206,scenes:[
    ['Een groenteman stapelt sinaasappels. Bovenop ligt er 1.',{k:1}],['Daaronder een laag van 2 bij 2: samen 5.',{k:2}],['Dan 3 bij 3: samen 14.',{k:3}],['En 4 bij 4: samen 30. Dat zijn precies de kwadraten 1 + 4 + 9 + 16.',{k:4}]],
  teken:(s,i)=>rij(4,q=>{const n=4-q;if(n>i+1)return '';const o=n>s.k?klem(s.k-n+1):1,cx=118,y=42+(n-1)*40;return groep(o,rij(n,r=>rij(n,c=>C(cx+(c-(n-1)/2)*30+(r-(n-1)/2)*-9,y+(r-(n-1)/2)*8+8,11,{k:'#f59e42',d:1.4}))));})+rij(i+1,q=>T(250,54+q*36,`${q+1}² = ${(q+1)**2}`,{m:18}))+T(320,54+i*36,`→ ${uit.lagen(i+1)}`,{m:18,k:ROOD})}));

  /* Halve taart, kwart, achtste: het vierkant loopt vol. */
  zet('ri-vierkant',maak({naam:'Een vierkant wordt gevuld met steeds de helft van wat er over is',hoog:206,scenes:[
    ['Kleur de helft van een vierkant.',{n:1}],['Kleur daarna de helft van wat er over is: een kwart.',{n:2}],['En weer de helft van de rest. Er blijft steeds minder wit over.',{n:4}],
    ['Ga oneindig door. Je komt nooit buiten het vierkant. De som ½ + ¼ + ⅛ + … is precies 1.',{n:9}]],
  teken:(s,i)=>{let x=30,y=14,b=180,h=180,o=R(x,y,b,h,{k:'#fff'});const K=[1,2,3,'licht'];for(let q=0;q<9;q++){const z=klem(s.n-q);if(z<=.01)break;const br=q%2===0;o+=br?R(x,y,b/2,h,{k:K[q%4],d:1.2,o:z}):R(x,y,b,h/2,{k:K[q%4],d:1.2,o:z});if(br){x+=b/2;b/=2;}else{y+=h/2;h/=2;}}
    const n=Math.round([1,2,4,9][i]);return o+T(286,90,'gekleurd:',{m:16})+T(286,120,i===3?'bijna 1':nl(1-.5**n,n===1?1:n===2?2:4),{m:22,k:ROOD});}}));

  /* 0,777…: inzoomen op de getallenlijn. */
  zet('ri-loep',maak({naam:'Een getallenlijn waarop je steeds verder inzoomt bij 0,777',hoog:200,scenes:[
    ['0,7 ligt tussen 0 en 1. Er is nog ruimte tot 0,8.',{z:0}],
    ['Zoom tien keer in, tussen 0,7 en 0,8. Daar doe je weer 7 stapjes: 0,77.',{z:1}],
    ['Zoom nog eens tien keer in. Weer 7 stapjes: 0,777. Elke stap is tien keer zo klein als de vorige.',{z:2}],
    ['Zo sluit je één punt in. Dat punt is 7/9.',{z:2,t:1}]],
  teken:(s,i)=>rij(Math.min(3,Math.ceil(s.z+1)),q=>{const y=34+q*56,o=klem(s.z-q+1),v=[0,.7,.77][q],w=.1**q,X=u=>36+u*28.8;return groep(o,L(X(0),y,X(10),y,{d:2.5})+rij(11,u=>L(X(u),y-6,X(u),y+6,{d:u%10?1.4:2.5}))+T(X(0),y+24,nl(v,q),{m:14})+T(X(10),y+24,nl(v+w,q||0),{m:14})+L(X(0),y,X(7),y,{k:VAK,d:6})+C(X(7),y,6,{k:3})+T(X(7),y-11,nl([.7,.77,.777][q],q+1),{m:14,k:ROOD})+(q<2&&s.z>q+.3?L(X(7),y+8,X(0),y+48,{s:1,d:1.4,k:GRIJS})+L(X(8),y+8,X(10),y+48,{s:1,d:1.4,k:GRIJS}):''));})+groep(s.t||0,T(180,190,'0,777… = 7/9',{m:18,k:GROEN}))}));

  /* Bak met een gat: elke dag loopt de helft weg en komt er 10 liter bij. */
  uit.bak=(()=>{const w=[4];while(w.length<5)w.push(w.at(-1)*.5+10);return w;})();
  zet('ri-bak',maak({naam:'Een regenton verliest elke dag de helft en krijgt elke dag 10 liter erbij',hoog:206,scenes:[
    ['Een ton met 4 liter water. Elke dag lekt de helft weg en giet je er 10 liter bij.',{h:4}],
    ['Dag 1: 2 liter blijft over, plus 10 is 12 liter.',{h:12}],['Dag 2: 6 blijft over, plus 10 is 16 liter. Er lekt nu meer weg dan eerst.',{h:16}],
    ['Bij 20 liter lekt er 10 weg en komt er 10 bij. Dan verandert er niets meer: evenwicht.',{h:20}]],
  teken:(s,i)=>{const y=186-s.h*6.4;return R(104,y,112,186-y,{k:'#9cc7ee',r:false})+lijnpad([[104,34],[104,186],[216,186],[216,34]],{d:4})+L(96,186-128,224,186-128,{s:1,k:ROOD,d:2})+T(288,64,'evenwicht 20',{m:15,k:ROOD})+L(216,176,216+22+s.h*1.2,186,{k:'#3b82c4',d:3+s.h*.15})+T(292,170,i?`weg: ${nl(i===3?10:[0,2,6][i],0)}`:'gat',{m:16,k:'#1f5f99'})+V([[40,20],[84,14],[92,38],[52,46]],{k:'grijs'})+L(90,28,126,34,{k:'#3b82c4',d:4})+L(126,34,126,Math.max(40,y),{k:'#3b82c4',d:4})+T(44,72,'+ 10',{m:16,k:'#1f5f99'})+T(160,Math.min(180,y+26),`${nl(s.h,0)} L`,{m:18});}}));

  /* Het web: stuiteren tussen twee lijnen. */
  uit.web={f:x=>.5*x+10,E:20};
  zet('ri-web',maak({naam:'Een balletje stuitert tussen twee lijnen naar het snijpunt',hoog:214,scenes:[
    ['Het balletje start bij x = 4 op de x-as. Het gaat omhoog naar de blauwe lijn, op hoogte 12.',{u:.0}],
    ['Opzij naar de streeplijn y = x. Zo wordt de hoogte 12 de nieuwe x.',{u:1}],
    ['Weer omhoog en opzij. De sprongen worden steeds kleiner.',{u:2}],
    ['Het balletje komt vast te zitten in de hoek, bij 20. Daar zijn x en y gelijk: de rij verandert niet meer.',{u:3}]],
  teken:s=>{const S=stelsel({x:[0,24],y:[0,24],h:176,b:14,w:250,stap:4}),p=[[4,0],[4,12]];let x=4;for(let i=0;i<6;i++){const y=uit.web.f(x);p.push([y,y],[y,uit.web.f(y)]);x=y;}const P=p.map(q=>S.P(...q)),stap=[1,2,4,13],n=Math.min(2,Math.floor(s.u)),idx=stap[n]+(stap[n+1]-stap[n])*(s.u-n),k=Math.floor(idx),rest=idx-k,pad=P.slice(0,k+1);if(rest>.001&&P[k+1])pad.push([P[k][0]+(P[k+1][0]-P[k][0])*rest,P[k][1]+(P[k+1][1]-P[k][1])*rest]);
    return S.raster({xs:[4,12,20],ys:[12,20]})+S.graf(uit.web.f,{k:VAK})+S.graf(q=>q,{k:INKT,s:1,d:2})+lijnpad(pad,{k:ROOD,d:3})+C(...pad.at(-1),6,{k:2})+T(330,60,'y = x',{m:14})+T(326,S.Y(21),'½x + 10',{m:14,k:VAK});}}));

  /* Hekpalen: 5 stukken hek, 6 palen. */
  zet('ri-hek',maak({naam:'Een hek met vijf stukken heeft zes palen',hoog:160,scenes:[
    ['Een hek met palen 0 tot en met 5.',{t:0,q:0}],
    ['Tel de stukken tussen de palen: dat zijn er 5. Zo veel stappen doe je.',{t:1}],
    ['Tel nu de palen: 6. Er is altijd één paal meer dan er stukken zijn. Termen zijn palen.',{t:1,q:1}]],
  teken:s=>L(8,122,352,122,{d:3})+rij(5,i=>L(40+56*i,66,96+56*i,66,{d:5,k:BRUIN})+L(40+56*i,92,96+56*i,92,{d:5,k:BRUIN})+groep(s.t,T(68+56*i,52,String(i+1),{m:17,k:VAK})))+rij(6,i=>R(33+56*i,48,14,74,{k:2})+T(40+56*i,146,String(i),{m:16}))+groep(s.q,rij(6,i=>C(40+56*i,24,12,{k:3,d:1.5})+T(40+56*i,29,String(i+1),{m:14})))}));

  /* Sneeuwbal: 10% van een steeds groter bedrag. */
  uit.groei=[0,1,2,3].map(n=>100*1.1**n);
  zet('ri-sneeuwbal',maak({naam:'Een sneeuwbal rolt van een helling; hoe groter hij is, hoe meer sneeuw erbij komt',hoog:196,scenes:[
    ['Een sneeuwbal van 100 gram rolt van een helling.',{x:0}],['Er komt 10% bij: 10 gram. Nu weegt hij 110 gram.',{x:1}],['Weer 10%, maar nu van 110. Dat is 11 gram: samen 121 gram.',{x:2}],
    ['Weer 10%, nu 12,1 gram: samen 133,1 gram. Hetzelfde percentage geeft steeds meer erbij.',{x:3}]],
  teken:(s,i)=>{const r=13*1.32**s.x,X=50+82*s.x,Y=y=>64+(y-20)*.36;return V([[4,Y(4)],[356,Y(356)],[356,194],[4,194]],{k:'licht'})+C(X-r*.35,Y(X)-r*1.02,r,{k:'#fff',d:2.5})+boog(X-r*.35,Y(X)-r*1.02,r*.55,-140-s.x*300,40-s.x*300,{k:GRIJS,d:2})+T(96,176,`${nl(uit.groei[i],i===3?1:0)} gram`,{m:20,k:VAK})+(i?T(226,176,`+ ${nl(uit.groei[i]-uit.groei[i-1],i===3?1:0)}`,{m:20,k:ROOD}):'');}}));
  return uit;
})();
const HULP={
  'rij':{
    snap:`<p>Bij een rij horen altijd <b>twee</b> getallen: wat er staat en op welke plek het staat. Verwissel die niet.</p><div data-uh-anim="ri-straat"></div><p>Schrijf bij een opgave de plekken boven de termen. Dan zie je meteen welke term bij welk nummer hoort.</p>`},
  'nummer':{
    snap:`<p>Het lijkt vreemd om bij 0 te beginnen. Toch is het handig: het nummer vertelt dan hoeveel <b>stappen</b> je hebt gedaan.</p><div data-uh-anim="ri-lift"></div><p>Begint een rij bij u₁, dan is het nummer één meer dan het aantal stappen.</p>`},
  'rekenkundig':{
    snap:`<p>Bij een rekenkundige rij maakt het niet uit hoe groot de term al is. Er komt altijd <b>even veel</b> bij.</p><div data-uh-anim="ri-stoelen"></div><p>Gaat er steeds evenveel af, dan is de rij ook rekenkundig. Het verschil v is dan negatief.</p>`},
  'meetkundig':{ voorkennis: [{ naar: 'groeilab.html', tekst: 'Groei', waarom: 'Een meetkundige rij is exponentiële groei in losse stappen.' }],
    snap:`<p>Bij een meetkundige rij hangt de groei af van wat er al is. Hoe <b>groter</b> de term, hoe groter de volgende stap.</p><div data-uh-anim="ri-vouw"></div><p>Is r kleiner dan 1, zoals 0,5, dan worden de termen juist kleiner. Is r negatief, dan wisselt het teken steeds.</p>`},
  'recursie':{
    snap:`<p>Recursie betekent: je bouwt steeds voort op de <b>vorige</b> uitkomst.</p><div data-uh-anim="ri-estafette"></div><p>In de formule is uₙ wat je nu hebt en uₙ₊₁ wat je krijgt. Op een rekenmachine werkt dit snel: tik de regel in met de vorige uitkomst en herhaal.</p>`},
  'direct-rek':{
    snap:`<p>Moet je u₅₀ weten, dan wil je geen vijftig keer optellen. Neem alle stappen in <b>één sprong</b>.</p><div data-uh-anim="ri-kikker"></div><p>Controleer een formule altijd met het eerste nummer. Komt de eerste term eruit, dan klopt de telling.</p>`},
  'direct-meet':{
    snap:`<p>Een macht is een telling van hoe vaak je hebt <b>vermenigvuldigd</b>. Dat zie je goed aan een boom.</p><div data-uh-anim="ri-boom"></div><p>De beginterm staat ervoor. Begin je met vier bomen, dan heb je na drie keer splitsen 4 · 3³ takken.</p>`},
  'twee-termen':{
    snap:`<p>Denk aan een ladder waarvan je maar twee treden kunt meten. De treden zitten <b>even ver</b> uit elkaar.</p><div data-uh-anim="ri-ladder"></div><p>Bij een meetkundige rij doe je hetzelfde met vermenigvuldigen. Van delen door het aantal stappen wordt het dan een wortel trekken.</p>`},
  'som-rek':{
    snap:`<p>Je hoeft niet alle termen op te tellen. Zoek <b>paren</b> die samen steeds even groot zijn.</p><div data-uh-anim="ri-paren"></div><p>Is het aantal termen oneven, dan blijft de middelste alleen over. De formule klopt dan ook, want die middelste is precies een half paar.</p>`},
  'som-meet':{
    snap:`<p>De truc is <b>schuiven</b>. Alles keer r is dezelfde rij, maar dan één plaats verder.</p><div data-uh-anim="ri-schuif"></div><p>Bij keer 3 houd je na het aftrekken 2S over. Daarom deel je door r − 1.</p>`},
  'somteken':{
    snap:`<p>Zie het somteken als een <b>machine met een teller</b>. Jij stopt de getallen erin, één voor één.</p><div data-uh-anim="ri-band"></div><p>De letter k is alleen een teller. Je mag ook i of n gebruiken; de uitkomst blijft gelijk.</p>`},
  'somregels':{
    snap:`<p>Splitsen is niets anders dan <b>sorteren</b>. Er komt niets bij en er gaat niets weg.</p><div data-uh-anim="ri-tassen"></div><p>Het losse getal zit in elke tas. Daarom telt het net zo vaak mee als er tassen zijn.</p>`},
  'kwadraten':{
    snap:`<p>Kwadraten optellen kom je tegen als je iets in <b>vierkante lagen</b> stapelt.</p><div data-uh-anim="ri-piramide"></div><p>Voor vier lagen tel je dat nog zelf. Voor honderd lagen gebruik je de regel.</p>`,
    meer:`<p>Tel je derde machten op, dan gebeurt er iets moois: 1 + 8 + 27 + 64 = 100, en dat is precies (1 + 2 + 3 + 4)². Dit klopt altijd: de som van de derde machten is het kwadraat van de gewone som. Dus Σ k³ = (½ · n(n + 1))². Probeer het zelf eens met n = 2 en n = 3.</p>`},
  'oneindig':{
    snap:`<p>Oneindig veel getallen optellen en toch een <b>gewoon getal</b> krijgen: kan dat? Ja, als er steeds minder bij komt.</p><div data-uh-anim="ri-vierkant"></div><p>Bij r = ½ is de rest steeds even groot als het laatste stuk. Die rest gaat naar 0.</p>`},
  'repeterend':{
    snap:`<p>Elk cijfer erbij is een nieuwe, veel kleinere stap. Je komt steeds <b>dichter</b> bij één punt op de getallenlijn.</p><div data-uh-anim="ri-loep"></div><p>Repeteert er een blokje van twee cijfers, dan is elke stap honderd keer zo klein. In de noemer komt dan 99.</p>`},
  'evenwicht':{
    snap:`<p>Er gaat een <b>deel</b> weg en er komt een <b>vast</b> aantal bij. Dan zoekt de rij vanzelf een evenwicht.</p><div data-uh-anim="ri-bak"></div><p>Begin je met meer dan het evenwicht, dan lekt er meer weg dan erbij komt. De rij daalt dan naar dezelfde waarde.</p>`},
  'web':{
    snap:`<p>De streeplijn y = x werkt als een <b>doorgeefluik</b>: wat er op de y-as uitkwam, gaat er op de x-as weer in.</p><div data-uh-anim="ri-web"></div><p>Is de lijn steiler dan y = x, dan worden de sprongen juist groter. Het balletje loopt dan weg van het snijpunt.</p>`},
  'fout-aantal':{
    snap:`<p>Dit is de fout van de <b>hekpalen</b>. Je telt de stappen in plaats van de termen.</p><div data-uh-anim="ri-hek"></div><p>Probeer het met een klein voorbeeld: van u₀ tot en met u₂ zijn het u₀, u₁ en u₂. Dat zijn er drie.</p>`},
  'fout-percentage':{
    snap:`<p>Een percentage is een deel van wat er <b>nu</b> is, niet van wat er aan het begin was.</p><div data-uh-anim="ri-sneeuwbal"></div><p>Reken daarom met een factor. Keer 1,1 en nog eens keer 1,1 is keer 1,21 en niet keer 1,2.</p>`},
  'fout-reeks':{geen:'fout en goed staan naast elkaar; waarom de termen kleiner moeten worden, zie je in de animatie bij Oneindig veel termen'},
  vervolg: [
    { naar: 'rente-en-beleggen.html', tekst: 'Rente en beleggen', waarom: 'Daar gebruik je rijen en sommen bij sparen en lenen.' },
    { naar: 'limieten.html', tekst: 'Limieten en reeksen', waarom: 'Voor vwo: daar kijk je waar een oneindige rij of som naartoe gaat.' }
  ]
};
