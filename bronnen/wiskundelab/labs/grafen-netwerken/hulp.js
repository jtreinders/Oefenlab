/* Grafen en netwerken: hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties via WisBeeld.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. GNANIM geeft de grafen van de voorbeelden terug voor bronnen/tests/grafen-netwerken.test.mjs */
const GNANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,pijl,rij,klem,mens,loop,VAK,INKT,BRUIN}=WisBeeld,GRIJS='#8a94a6',WATER='#cfe0f5',X={};
  const kn=(p,t,k,o)=>C(p[0],p[1],16,{k:k||'#fff',o})+T(p[0],p[1]+6,t,{m:17,o});
  const tak=(p,q,u=1,o={})=>u<=0.01?'':L(p[0],p[1],p[0]+(q[0]-p[0])*klem(u),p[1]+(q[1]-p[1])*klem(u),{d:3,...o});
  const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];

  X.vrienden={n:['An','Bo','Cas','Dee'],e:[[0,1],[1,2],[2,3],[0,2]]};
  zet('gn-vrienden',maak({naam:'Vier mensen worden knopen, hun vriendschappen worden takken',hoog:226,scenes:[
    ['An, Bo, Cas en Dee zitten in een klas.',{e:0,k:0}],
    ['Trek een lijn tussen twee vrienden. Er zijn vier vriendschappen.',{e:4}],
    ['Vervang elke persoon door een rondje. Dit is een graaf met 4 knopen en 4 takken.',{k:1}]],
  teken:s=>{const P=[[70,60],[270,60],[270,160],[70,160]];return X.vrienden.e.map(([a,b],i)=>tak(P[a],P[b],s.e-i,{k:VAK})).join('')+P.map((p,i)=>(s.k<.98?`<g opacity="${(1-s.k).toFixed(2)}">${mens(p[0],p[1]+12,i%2?2:1)}</g>`:'')+(s.k>.02?C(p[0],p[1],20,{k:'#fff',o:s.k}):'')+T(p[0]+(i%3?48:-46),p[1]+6,X.vrienden.n[i],{m:17})).join('');}}));

  X.uiteinden={p:[[60,50],[250,50],[250,180],[60,180]],e:[[0,1],[1,2],[2,3],[0,3],[0,2]]};
  zet('gn-uiteinden',maak({naam:'Vijf takken hebben samen tien uiteinden; elk uiteinde telt bij één knoop',hoog:226,scenes:[
    ['Hier zijn 5 takken. Elke tak heeft twee uiteinden.',{t:0}],
    ['Zet op elk uiteinde een stip. 5 takken geven 10 stippen.',{t:1}],
    ['Tel de stippen per knoop: 3, 2, 3 en 2. Dat zijn de graden. Samen weer 10.',{t:2}]],
  teken:s=>{const {p,e}=X.uiteinden,g=p.map((_,i)=>e.filter(t=>t.includes(i)).length);return e.map(([a,b])=>tak(p[a],p[b])).join('')+(s.t>.02?e.map(([a,b])=>[[a,b],[b,a]].map(([u,v])=>{const d=Math.hypot(p[v][0]-p[u][0],p[v][1]-p[u][1]);return C(p[u][0]+(p[v][0]-p[u][0])*30/d,p[u][1]+(p[v][1]-p[u][1])*30/d,6.5,{k:2,d:1.5,o:klem(s.t)});}).join('')).join(''):'')+p.map((q,i)=>kn(q,'ABCD'[i])+(s.t>1.5?T(q[0]+(i===1||i===2?34:-34),q[1]+7,g[i],{m:22,k:BRUIN,o:s.t-1}):'')).join('');}}));

  X.eilanden={stukken:3};
  zet('gn-eilanden',maak({naam:'Drie eilanden worden met twee bruggen aan elkaar gemaakt',hoog:190,scenes:[
    ['Drie eilanden in zee. Je kunt lopend niet van het ene naar het andere.',{b:0}],
    ['Eén brug maakt van drie losse stukken er twee.',{b:1}],
    ['Nog een brug en je kunt overal komen. Nu hangt alles samen. Voor 3 stukken heb je 2 bruggen nodig.',{b:2}]],
  teken:s=>{const P=[[62,95],[180,95],[298,95]];return R(0,0,360,190,{k:WATER,r:false})+[0,1].map(i=>s.b>i+.02?L(P[i][0]+36,95,P[i][0]+36+46*klem(s.b-i),95,{d:12,k:BRUIN}):'').join('')+P.map((p,i)=>C(p[0],p[1],36,{k:'#fff'})+T(p[0],p[1]+7,i+1,{m:20})).join('')+T(180,172,`losse stukken: ${3-Math.floor(s.b+.02)}`,{m:20,k:VAK});}}));

  X.binnen={n:5,samen:10};
  zet('gn-binnenkomst',maak({naam:'Vijf mensen komen één voor één binnen en geven iedereen een hand',hoog:236,scenes:[
    ['An is er als eerste. Er is nog niemand om een hand te geven.',{n:1}],
    ['Bo komt binnen: 1 hand. Cas komt binnen: 2 handen. Samen 3.',{n:3}],
    ['Dee geeft er 3 en Els 4. Samen 1 + 2 + 3 + 4 = 10. Dat is ook 5 · 4 : 2.',{n:5}]],
  teken:s=>{const P=rij5(5),N=['An','Bo','Cas','Dee','Els'];let t='';for(let j=1;j<5;j++)for(let i=0;i<j;i++)t+=tak(P[j],P[i],klem(s.n-j),{k:VAK});const vol=Math.floor(s.n+.02);return t+P.map((p,i)=>{const o=klem(s.n-i);return o>.02?C(p[0],p[1],21,{k:1,o})+T(p[0],p[1]+6,N[i],{m:16,o}):'';}).join('')+T(302,100,vol*(vol-1)/2,{m:34,k:VAK})+T(302,126,'handen');}}));
  function rij5(n){return Array.from({length:n},(_,i)=>[132+92*Math.sin(2*Math.PI*i/n),122-92*Math.cos(2*Math.PI*i/n)]);}

  X.kamer={deuren:[4,3]};
  zet('gn-deuren',maak({naam:'Een kamer met vier deuren en een kamer met drie deuren; bij drie deuren blijf je binnen',hoog:216,scenes:[
    ['Links een kamer met 4 deuren, rechts met 3. Elke deur gaat na gebruik op slot.',{a:0,b:0}],
    ['Links ga je erin, eruit, erin en eruit. De deuren zijn op en je staat buiten.',{a:4}],
    ['Rechts ga je erin, eruit en weer erin. Nu zit je binnen vast.',{b:3}],
    ['Bij een oneven aantal komt erin en eruit niet gelijk uit. In zo’n kamer moet je route beginnen of eindigen.',{t:1}]],
  teken:s=>{const kamer=(x,n,q,klaar)=>{const D=[[x,46,0,-1],[x+56,102,1,0],[x,158,0,1],[x-56,102,-1,0]].slice(0,n);let t=R(x-56,46,112,112,{k:'#fff',d:4})+T(x,206,`${n} deuren`,{k:BRUIN});D.forEach(([a,b,dx,dy],i)=>{const op=q>=i+.98;t+=R(a-(dx?6:15),b-(dy?6:15),dx?12:30,dy?12:30,{k:op?'grijs':'#fff',d:2});const u=klem(q-i);if(u>.02&&!op||op){const uit=i%2,p=[a+dx*22,b+dy*22],z=[a-dx*22,b-dy*22],[f,g]=uit?[z,p]:[p,z];t+=pijl(f[0],f[1],f[0]+(g[0]-f[0])*Math.max(.35,u),f[1]+(g[1]-f[1])*Math.max(.35,u),{k:VAK,d:3});}});
      const binnen=Math.floor(q+.02)%2===1;return t+(klaar?C(binnen?x:x-76,binnen?102:46,10,{k:2}):'');};return kamer(96,4,s.a,s.a>3.9)+kamer(262,3,s.b,s.b>2.9);}}));

  X.lussen={p:[[60,60],[60,170],[180,115],[300,60],[300,170]],een:[2,0,1,2],twee:[2,3,4,2]};
  zet('gn-lussen',maak({naam:'Een rondje van drie takken krijgt er halverwege een tweede rondje bij',hoog:216,scenes:[
    ['Begin bij C en loop zomaar een rondje: CABC. Je bent terug, maar rechts zijn er nog takken.',{a:1,b:0}],
    ['Zoek een knoop op je rondje waar nog takken over zijn. Dat is C. Loop daar nog een rondje: CDEC.',{b:1}],
    ['Plak het tweede rondje in het eerste. Samen: CABCDEC. Alle 6 takken zijn gelopen.',{t:1}]],
  teken:s=>{const {p,een,twee}=X.lussen,E=[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]],w=l=>l.map(i=>p[i]);return E.map(([a,b])=>tak(p[a],p[b],1,{k:GRIJS,d:2})).join('')+(s.a>.02?lijnpad(loop(w(een),s.a),{k:VAK,d:7}):'')+(s.b>.02?lijnpad(loop(w(twee),s.b),{k:s.t>.5?VAK:BRUIN,d:7}):'')+p.map((q,i)=>kn(q,'ABCDE'[i],i===2?'#f4b03c':0)).join('');}}));

  X.wijk={p:[[70,50],[270,50],[270,170],[70,170]],e:[[0,1],[1,2],[2,3],[3,0],[0,2]]};
  zet('gn-wijk',maak({naam:'Een veegwagen rijdt door alle straten, een postbezorger langs alle huizen',hoog:226,scenes:[
    ['Een wijk met 4 kruispunten en 5 straten. Op elk kruispunt staat een huis.',{e:0,h:0}],
    ['De veegwagen moet door elke straat. Hij let op de takken. Dat is Euler.',{e:1}],
    ['De bezorger moet langs elk huis. Hij let op de knopen. De schuine straat slaat hij over. Dat is Hamilton.',{e:0,h:1}]],
  teken:s=>{const {p}=X.wijk,w=l=>l.map(i=>p[i]),huis=([x,y],k)=>R(x-14,y-8,28,22,{k})+V([[x-18,y-8],[x,y-24],[x+18,y-8]],{k});return X.wijk.e.map(([a,b])=>tak(p[a],p[b],1,{d:12,k:'#d5dbe5'})).join('')+(s.e>.02&&s.h<.02?lijnpad(loop(w([0,1,2,3,0,2]),s.e),{k:VAK,d:5}):'')+(s.h>.02?lijnpad(loop(w([0,1,2,3,0]),s.h),{k:BRUIN,d:5,s:1}):'')+p.map((q,i)=>huis(q,s.h>i/4+.05?2:'#fff')).join('');}}));

  X.omweg={recht:9,via:[2,4]};
  zet('gn-omweg',maak({naam:'De directe weg is 9 lang, de omweg over twee takken maar 6',hoog:206,scenes:[
    ['Van S naar T gaan twee routes: één tak van 9, of twee takken van 2 en 4.',{t:0}],
    ['Twee fietsers vertrekken tegelijk, even snel. Na 6 minuten is de onderste er al.',{t:6}],
    ['De bovenste is er pas na 9 minuten. De onderste route heeft meer takken, maar is toch korter.',{t:9}]],
  teken:s=>{const S=[36,100],Q=[324,100],M=[130,166],boven=Array.from({length:21},(_,i)=>{const u=i/20;return [36+288*u,100-4*70*u*(1-u)];}),u2=klem(s.t/6),a=loop(boven,s.t/9).at(-1),b=u2<1/3?[S[0]+(M[0]-S[0])*u2*3,S[1]+(M[1]-S[1])*u2*3]:[M[0]+(Q[0]-M[0])*(u2-1/3)*1.5,M[1]+(Q[1]-M[1])*(u2-1/3)*1.5];return lijnpad(boven,{d:4})+tak(S,M,1,{d:4})+tak(M,Q,1,{d:4})+T(180,18,'9',{m:20})+T(70,160,'2',{m:20})+T(236,164,'4',{m:20})+kn(S,'S')+kn(Q,'T')+kn(M,'M')+C(a[0],a[1]-7,9,{k:1})+C(b[0],b[1]+7,9,{k:2})+T(180,198,`${Math.round(s.t)} minuten`,{k:BRUIN});}}));

  X.water={p:[[40,110],[150,40],[150,180],[300,110]],e:[[0,1,3],[0,2,5],[1,2,1],[1,3,8],[2,3,4]],d:[0,3,4,8]};
  zet('gn-water',maak({naam:'Water stroomt vanuit S door buizen; elke knoop wordt nat op het tijdstip van zijn kortste afstand',hoog:226,scenes:[
    ['Zet bij S de kraan open. Het water stroomt door alle buizen even snel. De getallen zijn de lengtes.',{t:0}],
    ['Na 3 seconden is het water bij A. Dat is de dichtstbijzijnde knoop.',{t:3}],
    ['Na 4 seconden is het bij B, via A. Rechtstreeks duurt 5, dus dat water komt te laat.',{t:4}],
    ['Na 8 seconden is het bij T. Elke knoop wordt nat op het moment van zijn kortste afstand.',{t:8}]],
  teken:s=>{const {p,e,d}=X.water;return e.map(([a,b,w])=>{const P=p[a],Q=p[b],l=(x)=>klem((s.t-d[x])/w);return L(P[0],P[1],Q[0],Q[1],{d:12,k:'#d5dbe5'})+(l(a)>0?tak(P,Q,l(a),{d:8,k:VAK}):'')+(l(b)>0?tak(Q,P,l(b),{d:8,k:VAK}):'');}).join('')+e.map(([a,b,w])=>{const [x,y]=mid(p[a],p[b]);return C(x,y,12,{k:'#fff',d:1.5})+T(x,y+6,w);}).join('')+p.map((q,i)=>kn(q,'SABT'[i],s.t>=d[i]-.02?'#7795e8':0)+(s.t>=d[i]-.02?T(q[0]+(i===3?30:0),q[1]+(i===2?34:i===3?6:i?-22:36),d[i],{m:19,k:BRUIN}):'')).join('')+T(308,28,`${s.t<.05?0:Math.floor(s.t+.02)} s`,{m:22,k:VAK});}}));

  X.kabels={p:[[50,60],[160,40],[290,70],[250,175],[90,170]],e:[[0,1,2],[3,4,3],[2,3,4],[0,4,6],[1,2,7]]};
  zet('gn-kabels',maak({naam:'Vijf dorpen worden met de goedkoopste kabels verbonden; het aantal losse groepen daalt van vijf naar één',hoog:226,scenes:[
    ['Vijf dorpen zonder internet: vijf losse groepen. De getallen zijn kosten.',{n:0}],
    ['Graaf eerst de kabel van 2. Er zijn nog vier groepen over.',{n:1}],
    ['Dan die van 3 en van 4. Elke kabel maakt twee groepen tot één.',{n:3}],
    ['De kabel van 6 maakt er één groep van. De kabel van 7 is niet meer nodig. Samen 15.',{n:4}]],
  teken:s=>{const {p,e}=X.kabels;return e.map(([a,b],i)=>tak(p[a],p[b],1,{k:GRIJS,d:2,s:1})+(i<4?tak(p[a],p[b],klem(s.n-i),{k:VAK,d:7}):'')).join('')+e.map(([a,b,w])=>{const [x,y]=mid(p[a],p[b]);return C(x,y,12,{k:'#fff',d:1.5})+T(x,y+6,w);}).join('')+p.map((q,i)=>kn(q,'ABCDE'[i])).join('')+T(180,218,`losse groepen: ${5-Math.floor(s.n+.02)}`,{m:19,k:VAK});}}));

  X.elastiek={p:[[60,40],[230,40],[230,190],[60,190]]};
  zet('gn-elastiek',maak({naam:'De takken zijn elastiekjes; een knoop schuift naar binnen en de kruising verdwijnt',hoog:226,scenes:[
    ['Denk dat de takken elastiekjes zijn. AC en BD kruisen elkaar.',{u:0}],
    ['Pak knoop C en schuif hem naar binnen. De elastiekjes rekken mee.',{u:.55}],
    ['C ligt nu in de driehoek ABD. Niets kruist meer. Er is geen tak bij gekomen of weg.',{u:1}]],
  teken:s=>{const {p}=X.elastiek,C2=[230-120*s.u,190-95*s.u],q=[p[0],p[1],C2,p[3]];return [[0,1],[1,2],[2,3],[0,3],[0,2],[1,3]].map(([a,b])=>tak(q[a],q[b],1,{k:a===0&&b===2||a===1&&b===3?VAK:INKT,d:4})).join('')+q.map((z,i)=>kn(z,'ABCD'[i],i===2?'#f4b03c':0)).join('');}}));

  X.weiland={start:[5,7,4],stand:[[5,7,4],[5,6,3],[5,5,2],[5,4,1]]};
  zet('gn-hekken',maak({naam:'Weilanden met hekken; haal je een hek weg, dan lopen twee weilanden in elkaar over',hoog:226,scenes:[
    ['Vijf palen, zeven hekken en vier gebieden: drie weilanden en de buitenkant. 5 − 7 + 4 = 2.',{n:0}],
    ['Haal een hek weg. Twee gebieden worden er één: E en F gaan allebei 1 omlaag. 5 − 6 + 3 = 2.',{n:1}],
    ['Nog twee hekken weg, tot er geen rondje meer is. Er is één gebied over: 5 − 4 + 1 = 2.',{n:3}],
    ['Wat overblijft is een boom. Daar is V altijd E + 1 en F = 1. Dus de uitkomst was steeds 2.',{t:1}]],
  teken:s=>{const p=[[40,45],[200,45],[200,185],[40,185],[120,115]],e=[[0,1],[1,2],[2,3],[0,4],[1,4],[2,4],[0,3]],weg=[4,5,6],n=Math.floor(s.n+.5),[v,E,F]=X.weiland.stand[n];return e.map(([a,b],i)=>{const w=weg.indexOf(i),o=w<0?1:1-klem(s.n-w);return o>.02?tak(p[a],p[b],1,{d:5,k:BRUIN,o}):'';}).join('')+p.map(q=>C(q[0],q[1],9,{k:'#fff'})).join('')+T(290,60,`V = ${v}`,{m:20})+T(290,92,`E = ${E}`,{m:20})+T(290,124,`F = ${F}`,{m:20})+T(290,166,`${v} − ${E} + ${F} = ${v-E+F}`,{m:20,k:VAK});}}));

  X.omenom={n:5};
  zet('gn-omenom',maak({naam:'Vijf kinderen in een kring krijgen om en om kleur 1 en kleur 2; de laatste past niet',hoog:226,scenes:[
    ['Vijf kinderen staan in een kring. Geef om en om kleur 1 en kleur 2.',{n:0}],
    ['A krijgt 1, B krijgt 2, C krijgt 1 en D krijgt 2.',{n:4}],
    ['E staat tussen D en A. Niet 2 door D, niet 1 door A. E heeft een derde kleur nodig.',{n:5}]],
  teken:s=>{const P=Array.from({length:5},(_,i)=>[180+92*Math.sin(2*Math.PI*i/5),118-88*Math.cos(2*Math.PI*i/5)]),k=[1,2,1,2,3];return P.map((p,i)=>tak(p,P[(i+1)%5])).join('')+P.map((p,i)=>{const op=s.n>i+.5;return C(p[0],p[1],20,{k:op?k[i]:'#fff'})+T(p[0],p[1]+6,'ABCDE'[i]+(op?k[i]:''),{m:17});}).join('');}}));

  X.landen={e:[[0,1],[0,2],[1,2],[1,3],[2,3]],k:[1,2,3,1]};
  zet('gn-landen',maak({naam:'Een landkaart met vier landen wordt een graaf met vier knopen en vijf takken',hoog:226,scenes:[
    ['Een kaart met vier landen: A, B, C en D.',{k:0,e:0}],
    ['Zet in elk land een knoop. Raken twee landen elkaar langs een grens, trek dan een tak.',{e:1}],
    ['Kleur nu de landen. A en D raken elkaar niet, dus die mogen dezelfde kleur. Drie kleuren zijn hier genoeg.',{k:1}]],
  teken:s=>{const vl=[[[30,20],[150,20],[120,206],[30,206]],[[150,20],[250,20],[240,113],[135,113]],[[135,113],[240,113],[250,206],[120,206]],[[250,20],[330,20],[330,206],[250,206],[240,113]]],m=[[75,113],[195,62],[188,165],[292,113]];return vl.map((q,i)=>V(q,{k:s.k>.5?X.landen.k[i]:'#fff',d:3})).join('')+X.landen.e.map(([a,b])=>tak(m[a],m[b],s.e,{k:VAK,d:4})).join('')+m.map((q,i)=>s.e>.3?kn(q,'ABCD'[i]):T(q[0],q[1]+6,'ABCD'[i],{m:20})).join('');}}));
  return X;
})();
const an=n=>`<div data-uh-anim="${n}"></div>`;
const HULP={
  'gn-graaf':{
    snap:`<p>Een graaf is een tekening van <b>wie bij wie hoort</b>. Kijk maar naar vier mensen in een klas.</p>${an('gn-vrienden')}<p>Verplaats een rondje en het blijft dezelfde graaf. De verbindingen veranderen niet.</p>`,
    meer:`<p>Een metrokaart is een graaf. De stations zijn knopen, de lijnen ertussen takken. De kaart klopt niet met de echte afstanden. Dat hoeft ook niet: je wilt weten hoe je moet overstappen.</p><p>Bij een molecuul zijn de atomen de knopen en de bindingen de takken. De graad van een koolstofatoom is dan hoogstens 4.</p>`},
  'gn-graad':{
    snap:`<p>Waarom tellen de graden op tot 2 keer het aantal takken? Kijk naar de <b>uiteinden</b>.</p>${an('gn-uiteinden')}<p>Je telt dus geen takken, maar uiteinden. Dat zijn er altijd twee per tak.</p>`,
    meer:`<p>Hieruit volgt iets verrassends. De som van de graden is altijd even. Dus het aantal knopen met een <b>oneven</b> graad is ook altijd even.</p><p>Op een feest geldt dat ook. Het aantal gasten dat een oneven aantal handen schudde, is altijd even. Hoe druk het ook was. Dit heet het <b>handdruklemma</b>.</p>`},
  'gn-samenhang':{
    snap:`<p>Denk aan <b>eilanden</b> en bruggen. Een knoop zonder takken is een eiland in zijn eentje.</p>${an('gn-eilanden')}<p>Met k losse stukken heb je dus minstens k − 1 nieuwe takken nodig.</p>`,
    meer:`<p>Soms hangt alles aan één tak. Haal je die weg, dan valt de graaf uit elkaar. Zo'n tak heet een <b>brug</b>. In een elektriciteitsnet wil je liever geen bruggen. Eén kapotte kabel zet dan een heel gebied in het donker.</p>`},
  'gn-volledig':{
    snap:`<p>Laat de mensen <b>één voor één binnenkomen</b>. Wie binnenkomt, geeft iedereen een hand die er al is.</p>${an('gn-binnenkomst')}<p>Je kunt optellen, of n(n − 1) : 2 gebruiken. Het antwoord is gelijk.</p>`,
    meer:`<p>Bij veel mensen groeit het aantal takken heel hard. In een groep van 10 zijn er 45 paren. In een groep van 100 zijn het er 4950. Tien keer zoveel mensen geeft ruim honderd keer zoveel paren.</p><p>Daarom krijgt niet elke computer een kabel naar elke andere. Het internet gebruikt knooppunten.</p>`},
  'gn-kaart':{
    snap:`<p>Zet je vinger op het eiland A. Loop over brug 1 naar het noorden. Kom via brug 2 terug. Probeer zo alle zeven bruggen, zonder er één dubbel te nemen.</p><p>Je loopt steeds vast. De vraag is: ben je niet slim genoeg, of <b>kan</b> het niet? Met een graaf kun je dat zeker weten.</p>`,
    meer:`<p>De stad heet nu Kaliningrad en ligt in Rusland. Niet alle zeven bruggen bestaan nog. Twee werden in de Tweede Wereldoorlog verwoest. Ook daarna is er gesloopt en opnieuw gebouwd. Het antwoord van Euler hangt af van de bruggen die er liggen. Bouw er één bij en het kan veranderen.</p>`},
  'gn-model':{
    snap:`<p>Tel de bruggen per stadsdeel op de kaart.</p><ul><li>A (eiland): brug 1, 2, 3, 4 en 5.</li><li>B (noord): brug 1, 2 en 6.</li><li>C (zuid): brug 3, 4 en 7.</li><li>D (oost): brug 5, 6 en 7.</li></ul><p>Samen 5 + 3 + 3 + 3 = 14. Dat is 2 × 7. Elke brug staat in twee lijstjes.</p>`,
    meer:`<p>Tussen A en B lopen hier <b>twee takken</b>. Dat mag. Zo'n graaf heet een <b>multigraaf</b>. Bij een <b>eenvoudige</b> graaf loopt er hoogstens één tak tussen twee knopen. Sommige regels gelden alleen voor eenvoudige grafen. Je ziet dat bij vlakke grafen.</p>`},
  'gn-euler':{
    snap:`<p>Zie een knoop als een <b>kamer</b> en de takken als deuren.</p>${an('gn-deuren')}<p>Een route heeft één begin en één eind. Er mogen dus hoogstens twee kamers met een oneven aantal deuren zijn.</p>`,
    meer:`<p>De regel werkt twee kanten op. Zijn er te veel oneven knopen, dan kan het niet. Maar zijn er 0 of 2 en is de graaf samenhangend, dan lukt het <b>altijd</b>. Dat tweede deel bewees Carl Hierholzer. Het verscheen in 1873.</p><p>Eén oneven knoop komt nooit voor, want het aantal oneven knopen is altijd even.</p>`,
    voorkennis:[{stap:'gn-graad',tekst:'Stap: De graad',waarom:'Je moet graden kunnen tellen.'}]},
  'gn-kring':{
    snap:`<p>Loop je vast? Dan heb je een rondje, maar nog niet alles. <b>Plak er een tweede rondje in.</b></p>${an('gn-lussen')}<p>Zijn er daarna nog takken over? Doe het nog een keer.</p>`,
    meer:`<p>Zijn er twee oneven knopen, dan werkt dezelfde truc. Loop eerst van de ene oneven knoop naar de andere. Plak daarna de rondjes erin.</p><p>Een straatveger die door alle straten moet, heeft vaak te veel oneven kruispunten. Hij moet dan straten dubbel rijden. Welke zijn het voordeligst? Dat heet het <b>Chinese postbodeprobleem</b>.</p>`},
  'gn-hamilton':{
    snap:`<p>Haal Euler en Hamilton niet door elkaar. Denk aan een <b>veegwagen</b> en een <b>bezorger</b>.</p>${an('gn-wijk')}<p>Euler: elke tak. Hamilton: elke knoop.</p><p>Vraag je dus steeds af: gaat het om de straten of om de adressen?</p>`,
    meer:`<p>Een bekend voorbeeld is de <b>paardensprong</b>. De 64 velden van een schaakbord zijn de knopen. Een tak loopt van het ene veld naar het andere als een paard zo kan springen. Er bestaat een route langs alle 64 velden.</p><p>De naam komt van William Rowan Hamilton. Hij bedacht in 1857 een puzzel: een rondje langs de 20 hoekpunten van een twaalfvlak.</p>`},
  'gn-hamlastig':{
    snap:`<p>Zo zie je soms snel dat het niet kan:</p><ul><li>Een knoop heeft maar 1 tak. Je komt er wel in, maar niet uit.</li><li>Zonder één bepaalde knoop valt de graaf uit elkaar. Je moet dan twee keer door die knoop.</li></ul><p>Vind je zoiets niet? Dan weet je het nog niet. Zoek dan zelf een rondje.</p>`,
    meer:`<p>Er is wel een regel die één kant op werkt. Heeft een eenvoudige graaf n knopen (minstens 3) en heeft elke knoop een graad van minstens n : 2? Dan is er zeker een Hamiltonkring. Dit is de <b>stelling van Dirac</b>.</p><p>Omdraaien mag niet. Een kring met 6 knopen heeft overal graad 2, minder dan 3. Toch is hij zelf een Hamiltonkring.</p>`},
  'gn-reiziger':{
    snap:`<p>Begin altijd bij A. Schrijf alle volgordes van B, C en D op: BCD, BDC, CBD, CDB, DBC, DCB. Dat zijn er 6.</p><p>Elke ronde staat er twee keer in: ABCDA is achterstevoren ADCBA. Dus zijn er 6 : 2 = <b>3</b> rondritten. Reken ze alle drie uit en neem de kleinste.</p>`,
    meer:`<p>Bij 20 steden zijn er ongeveer 6 · 10¹⁶ rondritten. Kijkt een computer er een miljard per seconde na, dan duurt dat bijna twee jaar. Er bestaan slimmere methoden, maar ook die worden heel traag bij veel steden.</p><p>In de praktijk is een <b>goede</b> route vaak genoeg. Bezorgdiensten zoeken daarom een route die bijna de kortste is.</p>`},
  'gn-gewicht':{
    snap:`<p>Laat twee <b>fietsers</b> tegelijk vertrekken. Eén neemt de directe weg, één de omweg.</p>${an('gn-omweg')}<p>Tel dus geen takken, maar tel de getallen op.</p><p>Minder takken betekent niet altijd een kortere weg.</p>`,
    meer:`<p>Een gewicht hoeft geen afstand te zijn. Een routeplanner kan er ook de reistijd in zetten. Bij een file wordt het gewicht hoger. Dan verandert de kortste route, terwijl de wegen gelijk blijven.</p>`},
  'gn-dijkstra':{ voorkennis: [{ naar: '../rekenen/patronen.html', tekst: 'Patronen, algoritmen en netwerken', waarom: 'Daar volg je een stappenplan en zoek je een korte route in een klein netwerk.' }],
    snap:`<p>Zie de takken als <b>buizen</b>. Zet bij het begin de kraan open.</p>${an('gn-water')}<p>Dijkstra rekent precies dit uit: welke knoop wordt als volgende nat?</p><p>Het water komt altijd eerst aan bij de knoop die het dichtst bij is.</p>`,
    meer:`<p>Edsger Dijkstra was een Nederlandse informaticus. Hij bedacht het algoritme in 1956. Naar eigen zeggen kostte dat twintig minuten, op een terras in Amsterdam, zonder pen en papier.</p><p>Het werkt alleen als geen gewicht negatief is. Anders kan een omweg later toch nog korter worden. Dan is een vaste knoop niet echt zeker.</p>`},
  'gn-bijwerken':{
    snap:`<p>Vraag bij elke buur: <b>is het via de nieuwe knoop korter?</b></p><div class="tabelvak"><table><tr><th>buur van C</th><th>stond er</th><th>via C</th><th>wordt</th></tr><tr><td>B</td><td>7</td><td>3 + 2 = 5</td><td>5</td></tr><tr><td>D</td><td>∞</td><td>3 + 8 = 11</td><td>11</td></tr></table></div><p>Het teken ∞ betekent: nog geen route gevonden. Elke echte route is korter.</p>`},
  'gn-aflezen':{
    snap:`<p>Lees de route <b>van achter naar voren</b>. E heeft 15. Welke buur past daarbij? D: 11 + 4 = 15. Dat klopt. B: 5 + 12 = 17. Dat klopt niet.</p><p>Ga verder bij D (11). C past: 3 + 8 = 11. Dan A. De route is dus ACDE. Ook B past bij D: 5 + 6 = 11. Dat geeft de tweede route.</p>`,
    meer:`<p>Je vindt meteen de kortste route naar <b>elke</b> knoop, niet alleen naar E. Samen vormen die routes een boom.</p><p>Een routeplanner wil niet heel Europa uitrekenen. Hij schat daarom ook de afstand tot het doel, bijvoorbeeld hemelsbreed. Knopen in de goede richting gaan voor. Dat heet het algoritme <b>A*</b> (zeg: A-ster).</p>`,
    voorkennis:[{stap:'gn-bijwerken',tekst:'Stap: Buren bijwerken',waarom:'Daar zie je waar de getallen vandaan komen.'}]},
  'gn-boom':{
    snap:`<p>Waarom n − 1? Bouw de boom op. Begin met <b>één knoop</b> en 0 takken. Elke volgende knoop maak je vast met precies één tak.</p><p>Na 6 knopen heb je dus 5 takken. Een extra tak tussen twee knopen maakt altijd een rondje, want er was al een weg.</p>`,
    meer:`<p>In een boom loopt er tussen elke twee knopen precies <b>één</b> weg. Denk aan de mappen op een computer: elk bestand heeft één pad.</p><p>Hoeveel bomen kun je maken met n knopen die een naam hebben? Dat zijn er <b>nⁿ⁻²</b>. Bij 4 knopen dus 4² = 16. Dit is de formule van Cayley.</p>`},
  'gn-kruskal':{
    snap:`<p>Zie de knopen als <b>dorpen</b> die een kabel willen. Tel de losse groepen.</p>${an('gn-kabels')}<p>Zitten beide kanten van een tak al in dezelfde groep? Dan maakt hij een kring. Sla hem over.</p>`,
    meer:`<p>Waarom is steeds de goedkoopste nemen hier wél goed? Stel dat je de goedkoopste tak niet gebruikt. Voeg hem toe aan je boom. Er ontstaat een kring. Haal uit die kring een andere tak weg. Die is minstens zo duur. Je boom wordt dus nooit duurder.</p><p>Bij de handelsreiziger werkt zo'n gretige aanpak niet altijd.</p>`},
  'gn-prim':{
    snap:`<p>Schrijf bij elke stap de takken op die <b>naar buiten</b> gaan. Je boom begint bij A.</p><ul><li>A: kies uit AB (4), AE (5), AF (6). Neem AB.</li><li>A en B: kies uit BE (2), AE (5), AF (6), BC (8). Neem BE.</li><li>A, B en E: kies uit AF (6), DE (7), BC (8), EF (10). Neem AF.</li></ul><p>AE staat in de derde regel niet meer. Beide kanten zitten nu in de boom.</p>`,
    meer:`<p>Kruskal en Prim geven altijd dezelfde <b>kosten</b>. De boom kan wel anders zijn, als er takken met hetzelfde gewicht zijn. Zijn alle gewichten verschillend, dan is er maar één minimale boom.</p>`},
  'gn-vlak':{
    snap:`<p>Een kruising in je tekening zegt nog niets. Misschien kun je de knopen <b>verschuiven</b>.</p>${an('gn-elastiek')}<p>Bij Vrij proberen kun je dit zelf doen met de Warboel.</p>`,
    meer:`<p>Op een printplaat zijn de verbindingen koperen baantjes. Ze mogen elkaar niet raken. Is de graaf niet vlak, dan heb je een tweede laag nodig.</p><p>De Poolse wiskundige Kuratowski bewees in 1930 wanneer een graaf vlak is: als K₅ en K₃,₃ er niet in verstopt zitten, ook niet met extra knopen op de takken.</p>`},
  'gn-formule':{
    snap:`<p>Waarom komt er altijd 2 uit? Zie de takken als <b>hekken</b> om weilanden.</p>${an('gn-hekken')}<p>Elk hek dat je zo weghaalt, verlaagt E en F allebei met 1. V − E + F blijft dus gelijk.</p>`,
    meer:`<p>De formule geldt ook voor veelvlakken zonder gaten, zoals een kubus: 8 − 12 + 6 = 2. Druk je de kubus plat, dan krijg je een vlakke graaf. Het vlak dat je openduwt, wordt de buitenkant.</p><p>Bestaat de graaf uit k losse stukken? Dan wordt het V − E + F = 1 + k.</p>`},
  'gn-grens':{
    snap:`<p>Elk gebied heeft minstens <b>3 randen</b>. Elke tak is de rand van hoogstens 2 gebieden. Dus 3F ≤ 2E.</p><p>Vul in F = 2 − V + E:</p><p class="uh-som">3(2 − V + E) ≤ 2E, dus E ≤ 3V − 6</p><p>Heb je meer takken? Dan past het niet zonder kruising.</p>`,
    meer:`<p>De regel werkt niet omgekeerd. Weinig takken betekent niet dat de graaf vlak is. En bij twee takken tussen dezelfde knopen klopt de regel niet. Dan kan een gebied maar 2 randen hebben.</p><p>Uit de regel volgt ook: elke eenvoudige vlakke graaf heeft een knoop met graad <b>5 of minder</b>. Anders is de som van de graden minstens 6V, dus E ≥ 3V. Dat is te veel.</p>`,
    voorkennis:[{stap:'gn-formule',tekst:'Stap: V − E + F = 2',waarom:'Daar komt de regel uit.'}]},
  'gn-k33':{
    snap:`<p>In K₃,₃ loop je steeds van een huis naar een buis en weer naar een huis. Een rondje heeft dus altijd een <b>even</b> aantal takken. Driehoeken zijn er niet.</p><p>Elk gebied heeft dan minstens 4 randen: 4F ≤ 2E. Bij V = 6 en E = 9 hoort F = 5. Maar 4 · 5 = 20 en 2 · 9 = 18. Dat past niet.</p>`,
    meer:`<p>Op een <b>donut</b> lukt het wel. Je leidt één leiding door het gat. Op zo'n vorm geldt een andere formule: V − E + F = 0, als elk gebied een gewoon stuk zonder gat is. Er is dus meer ruimte voor takken.</p>`},
  'gn-kleur':{
    snap:`<p>Werk in twee stappen.</p><ol><li><b>Minstens:</b> zoek knopen die allemaal met elkaar verbonden zijn. Een driehoek kost 3 kleuren.</li><li><b>Genoeg:</b> laat zien dat het met dat aantal lukt. Kleur de graaf echt.</li></ol><p>Pas als allebei klopt, weet je het kleinste aantal.</p>`,
    meer:`<p>Het kleinste aantal kleuren heet het <b>chromatisch getal</b>. Is de hoogste graad d, dan is d + 1 altijd genoeg. Kleur de knopen één voor één. Een knoop heeft hoogstens d buren, dus er is altijd nog een kleur vrij.</p>`},
  'gn-tijdvak':{
    snap:`<p>Vertaal zo:</p><div class="tabelvak"><table><tr><th>rooster</th><th>graaf</th></tr><tr><td>toets</td><td>knoop</td></tr><tr><td>niet tegelijk</td><td>tak</td></tr><tr><td>tijdvak</td><td>kleur</td></tr></table></div><p>Zelfde kleur betekent dus: tegelijk. Dat mag alleen als er geen tak tussen loopt.</p>`,
    meer:`<p>Een <b>sudoku</b> is ook een kleurpuzzel. De 81 vakjes zijn knopen. Twee vakjes in dezelfde rij, kolom of hetzelfde blok krijgen een tak. De negen cijfers zijn de kleuren.</p><p>Zendmasten werken net zo. Masten die elkaar storen, krijgen een andere frequentie.</p>`},
  'gn-twee':{
    snap:`<p>Zet vijf <b>kinderen in een kring</b> en kleur om en om.</p>${an('gn-omenom')}<p>Bij zes kinderen krijgt de laatste kleur 2, en die staat naast een 1. Dan klopt het wel.</p>`,
    meer:`<p>Een graaf die je met twee kleuren kunt kleuren, heet <b>bipartiet</b>. Je kunt de knopen in twee groepen verdelen, met alleen takken tussen de groepen. Denk aan leerlingen en stageplekken: een tak loopt altijd van een leerling naar een plek.</p><p>Elke boom is bipartiet, want er zit geen enkele kring in.</p>`},
  'gn-vier':{
    snap:`<p>Zo maak je van een <b>landkaart</b> een graaf.</p>${an('gn-landen')}<p>Landen die elkaar alleen in één punt raken, tellen niet als buren.</p><p>Een lange grens telt net zo zwaar als een korte grens.</p>`,
    meer:`<p>In het beeld van deze stap zijn er vier kleuren nodig. Rond het midden ligt een kring van 5. Die kost er al drie, en het midden raakt ze allemaal.</p><p>In 1976 lieten Kenneth Appel en Wolfgang Haken een computer bijna 2000 gevallen nakijken. Het was een van de eerste grote bewijzen met een computer. Met <b>vijf</b> kleuren is het bewijs veel korter.</p>`},
  'gn-matrix':{
    snap:`<p>Lees de rij van A: 0 1 1 0 0 1. De enen staan onder B, C en F. Dat zijn de <b>buren van A</b>. Er zijn drie enen, dus de graad van A is 3.</p><p>Op de schuine lijn van linksboven naar rechtsonder staan nullen. Een knoop heeft hier geen tak naar zichzelf.</p>`,
    meer:`<p>Vermenigvuldig de buurmatrix met zichzelf. In de nieuwe tabel staat hoeveel wandelingen van <b>precies 2 takken</b> er zijn tussen twee knopen. Op de schuine lijn staan dan de graden: heen en terug over elke tak.</p><p>Met de derde macht tel je wandelingen van 3 takken, enzovoort.</p>`},
  'gn-gericht':{
    snap:`<p>Zet bij elke knoop twee getallen: <b>eruit</b> en <b>erin</b>.</p><div class="tabelvak"><table><tr><th>knoop</th><th>eruit</th><th>erin</th></tr><tr><td>A</td><td>2</td><td>1</td></tr><tr><td>B</td><td>1</td><td>1</td></tr><tr><td>C</td><td>1</td><td>2</td></tr><tr><td>D</td><td>1</td><td>1</td></tr></table></div><p>Beide kolommen tellen op tot 5, het aantal pijlen.</p>`,
    meer:`<p>De buurmatrix hoeft nu niet meer gelijk te zijn als je hem spiegelt. Er kan een pijl van A naar B zijn, zonder pijl terug.</p><p>Zoekmachines zien het web als een gerichte graaf. Een pagina waar veel belangrijke pagina's naar wijzen, is zelf ook belangrijk. Dat was het idee achter PageRank van Google.</p>`},
  'gn-f-som':{geen:'fout en goed staan naast elkaar; de hulp staat bij De volledige graaf'},
  'gn-f-euler':{geen:'fout en goed staan naast elkaar; de hulp staat bij Elke knoop één keer'},
  'gn-f-kort':{
    snap:`<p>Neem van S een tak van 1 naar P, en van P een tak van 10 naar T. Rechtstreeks van S naar T is 5.</p><p>Wie steeds de kortste tak neemt, loopt naar P en is 1 + 10 = 11 kwijt. Rechtstreeks was het <b>5</b>.</p>`,
    voorkennis:[{stap:'gn-dijkstra',tekst:'Stap: Dijkstra: begin dichtbij',waarom:'Daar zie je hoe je steeds de hele afstand bijhoudt.'}]},
  'gn-f-grens':{geen:'fout en goed staan naast elkaar; de hulp staat bij Te veel takken'},
  'gn-f-buiten':{geen:'fout en goed staan naast elkaar; de hulp staat bij V − E + F = 2'},
  vervolg:[
    {naar:'logica-bewijzen.html',tekst:'Logica en bewijzen',waarom:'Daar leer je hoe je bewijst dat iets altijd of nooit kan.'},
    {naar:'getaltheorie.html',tekst:'Getaltheorie',waarom:'Daar gaat het ook over gehele getallen en algoritmes.'},
    {naar:'kanslab/index.html',tekst:'Kanslab',waarom:'Daar tel je volgordes en combinaties, zoals bij de rondritten.'}
  ]
};
