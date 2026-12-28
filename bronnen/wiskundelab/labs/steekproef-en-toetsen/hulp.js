/* Steekproef en toetsen — hulpteksten bij de uitlegstappen, met animaties (regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const STEEKANIM=(()=>{
  const {zet,T,L,R,C,V,lijnpad,pijl,mens,rij,klem,VAK,BRUIN}=globalThis.WisBeeld,ROOD='#c2410c',GROEN='#17703f',uit={};
  /* Een getal dat pas in een latere scène genoemd wordt, begint op 0. */
  const maak=o=>{const n={};o.scenes.forEach(([,g])=>Object.keys(g).forEach(k=>{n[k]??=0;}));o.scenes[0][1]={...n,...o.scenes[0][1]};return globalThis.WisBeeld.maak(o);};
  const tus=(a,b,u)=>a+(b-a)*u,kg=(v,d=1)=>v.toFixed(d).replace('.',','),klokf=z=>Math.exp(-z*z/2);
  const klok=(m,s,h,y,p,q,k=2,lk)=>{const zl=Math.max(-3.2,(14-m)/s),zh=Math.min(3.2,(346-m)/s);p=Math.max(p,zl);q=Math.min(q,zh);const pt=(a,b,n)=>Array.from({length:n+1},(_,i)=>{const z=a+(b-a)*i/n;return [m+z*s,y-h*klokf(z)];});return (q-p>.01?V([[m+p*s,y],...pt(p,q,40),[m+q*s,y]],{k,r:false}):'')+lijnpad(pt(zl,zh,80),{d:3.5,...(lk?{k:lk}:{})});};

  /* Soep proeven: roeren is loten. */
  zet('st-soep',maak({naam:'Een pan soep proeven: eerst roeren, dan een lepel nemen',hoog:210,scenes:[
    ['Je wilt weten hoe zout de soep is. Je hoeft de pan niet leeg te eten: één lepel is genoeg.',{r:0}],
    ['Maar het zout ligt nu onderin. Neem je een lepel van boven, dan klopt je oordeel niet.',{r:0,l:1}],
    ['Roer eerst goed. Dan zit het zout overal, en vertelt de lepel iets over de hele pan.',{r:1,l:0}],
    ['Loten is hetzelfde als roeren: elke persoon heeft evenveel kans om op de lepel te komen.',{r:1,l:1}]],
  teken:s=>R(90,60,180,110,{k:'licht'})+L(74,74,90,74,{d:6})+L(270,74,286,74,{d:6})+rij(28,i=>{const x=104+14*((i*5)%12)-(i%3)*3,y1=132+(i*17)%30,y2=74+((i*i*7+i*23)%86);return C(x,tus(y1,y2,s.r),4,{k:ROOD,r:false});})+(s.l>0?`<g opacity="${klem(s.l).toFixed(2)}">${L(206,76,262,18,{d:6})+C(196,88,20,{k:'#fff',d:3})+(s.r>.5?C(190,84,4,{k:ROOD,r:false})+C(202,94,4,{k:ROOD,r:false}):'')}</g>`:'')+T(180,198,s.l>.5?(s.r>.5?'de lepel klopt':'de lepel zegt: geen zout'):s.r>.5?'goed geroerd':'zout onderin',{m:16,k:VAK})}));

  /* Hoefijzers gooien rond een vaste paal: het interval vangt het echte getal. */
  const MID=uit.mid=[-.6,.9,-1.2,.3,1.5,-2.3,.7,-.2];
  zet('st-vang',maak({naam:'Acht steekproeven met elk een eigen interval rond een vaste waarde',hoog:216,scenes:[
    ['De streep is de echte waarde. Die ken je niet. Eén steekproef komt er meestal iets naast.',{n:1}],
    ['Zet er aan twee kanten een stuk van 2σ bij. Dan vangt het interval de echte waarde.',{n:1,b:1}],
    ['Een andere steekproef geeft een ander interval. De echte waarde blijft staan waar hij staat.',{n:8,b:1}],
    ['Heel soms zit een interval ernaast, zoals het rode. Bij 95% gebeurt dat gemiddeld 1 op de 20 keer.',{n:8,b:1,r:1}]],
  teken:s=>L(180,12,180,190,{k:VAK,d:3,s:1})+MID.map((m,i)=>{const o=klem(s.n-i),x=180+m*36,y=26+21*i,mis=Math.abs(m)>2&&s.r>.5;return o>0?L(x-72*s.b,y,x+72*s.b,y,{k:mis?ROOD:'#6b7a94',d:mis?6:4,o})+C(x,y,5,{k:2,o}):'';}).join('')+T(180,210,'echte waarde',{m:14,k:VAK})}));

  /* Eén leerling of het gemiddelde van negen. */
  const DR=uit.drie=[[-1.6,-.1,.5],[.9,-1.1,.8],[-.4,1.7,.2]];
  zet('st-gemiddeld',maak({naam:'Negen losse waarden liggen ver uit elkaar, de drie gemiddelden dicht bij elkaar',hoog:206,scenes:[
    ['Negen leerlingen met hun slaaptijd. De punten liggen ver uit elkaar.',{g:0}],
    ['Neem steeds het gemiddelde van drie. Een lange en een korte slaper heffen elkaar deels op.',{g:1}],
    ['De gemiddelden liggen veel dichter bij elkaar. Daarom deel je de spreiding door √n.',{g:1,k:1}]],
  teken:s=>L(30,60,330,60)+DR.map((r,j)=>r.map(z=>C(180+z*78,60,8,{k:j+1})).join('')).join('')+T(180,34,'losse leerlingen',{m:15,k:BRUIN})+(s.g>0?L(30,146,330,146)+DR.map((r,j)=>{const m=r.reduce((a,b)=>a+b)/3;return r.map(z=>L(180+z*78,68,tus(180+z*78,180+m*78,s.g),tus(68,138,s.g),{k:'#8a94a6',d:1.5,o:.7*s.g})).join('')+C(180+m*78,146,10,{k:j+1,o:s.g});}).join('')+T(180,184,s.k>.5?'gemiddelden: weinig spreiding':'gemiddelden van drie',{m:16,k:VAK,o:s.g}):'')}));

  /* Vier keer zoveel stippen: interval half zo breed. */
  uit.breed=[25,100,400].map(n=>200/Math.sqrt(n));
  zet('st-vier',maak({naam:'Bij vier keer zoveel mensen wordt het interval half zo breed',hoog:200,scenes:[
    ['Bij 25 mensen is het interval ongeveer 40 procentpunt breed.',{n:0}],
    ['Vier keer zoveel mensen: 100. Het interval wordt half zo breed: 20.',{n:1}],
    ['Nog eens vier keer zoveel: 400 mensen. Het interval halveert weer: 10. Steeds nauwkeuriger wordt dus steeds duurder.',{n:2}]],
  teken:s=>{const n=25*4**s.n,b=200/Math.sqrt(n),k=Math.round(n/25);return rij(16,i=>R(68+28*(i%8),20+28*Math.floor(i/8),22,22,{k:i<k?1:'#fff',d:1.2,o:i<k?1:.3}))+T(180,96,'1 vakje = 25 mensen',{m:14,k:BRUIN})+L(30,140,330,140)+L(180-b*3.4,126,180+b*3.4,126,{k:ROOD,d:7})+C(180,126,7,{k:2})+T(180,176,`${Math.round(n)} mensen: ${kg(b,0)} breed`,{m:17,k:VAK});}}));

  /* Twee stroken: hoe verschillend zijn de groepen? */
  zet('st-stroken',maak({naam:'Twee stroken met het deel ja in elke groep',hoog:206,scenes:[
    ['Twee klassen. Oranje is het deel dat ja zegt. In beide klassen is dat de helft: φ = 0.',{a:.5,b:.5}],
    ['Schuif de delen uit elkaar: 60% en 40%. Er is een klein verschil: φ = 0,2.',{a:.6,b:.4}],
    ['Bij 80% en 20% is het verschil groot: φ = 0,6.',{a:.8,b:.2}],
    ['Zegt de ene klas helemaal ja en de andere helemaal nee, dan is φ = 1. Meer verschil kan niet.',{a:1,b:0}]],
  teken:s=>[['klas 4',s.a,30],['klas 5',s.b,96]].map(([t,p,y])=>T(24,y+27,t,{m:15,a:'start'})+R(84,y,250,42,{k:0})+(p>.004?R(84,y,250*p,42,{k:2}):'')+(p>.1?T(84+125*p,y+27,Math.round(100*p)+'%',{m:16}):'')).join('')+T(180,184,`φ = ${kg(s.a-s.b).replace(',0','')}`,{m:19,k:VAK})}));

  /* Zelfde verschil, andere spreiding. */
  uit.effect=[2/1,2/4];
  zet('st-overlap',maak({naam:'Twee klokken op gelijke afstand: eerst smal en dan breed',hoog:206,scenes:[
    ['Twee groepen met gemiddelden die 6 punten schelen. Iedereen in een groep scoort bijna gelijk: σ = 3.',{s:1}],
    ['De klokken raken elkaar bijna niet. Het verschil is duidelijk: E = 6 : 3 = 2.',{s:1,e:1}],
    ['Nu is σ = 12. Hetzelfde verschil van 6 valt weg in de spreiding: E = 6 : 12 = 0,5.',{s:4,e:1}]],
  teken:s=>{const h=Math.min(120,150/Math.sqrt(s.s));return klok(144,18*s.s,h,140,0,0,1,VAK)+klok(216,18*s.s,h,140,0,0,1,ROOD)+L(16,140,344,140)+T(144,160,'B',{m:16,k:VAK})+T(216,160,'A',{m:16,k:ROOD})+T(180,192,s.e>.5?`E = 6 : ${Math.round(3*s.s)} = ${Math.abs(s.s-1)<.05?'2':Math.abs(s.s-4)<.05?'0,5':'…'}`:'verschil 6',{m:18});}}));

  /* Wolk wordt smaller: r van 0 naar 1 naar −1. */
  const PX=[-1.5,-1.2,-.9,-.7,-.4,-.2,.1,.3,.5,.8,1,1.3,1.6],PE=[.9,-1.1,.4,1.2,-.8,.2,-1.3,1,-.2,-.9,1.1,.3,-.8];
  uit.som=PX.reduce((t,x,i)=>t+x*PE[i],0);
  zet('st-wolk',maak({naam:'Een puntenwolk wordt smaller tot de punten op een lijn liggen',hoog:216,scenes:[
    ['Punten zonder verband. Weet je x, dan weet je nog niets over y. r ligt dicht bij 0.',{r:0}],
    ['Nu loopt de wolk schuin omhoog. Bij een grote x hoort meestal een grote y. r is ongeveer 0,8.',{r:.8}],
    ['Alle punten liggen precies op een stijgende lijn: r = 1.',{r:1}],
    ['Op een dalende lijn is r = −1. Het verband is even sterk, maar de richting is omgekeerd.',{r:-1}]],
  teken:s=>L(60,20,60,180)+L(60,180,320,180)+PX.map((x,i)=>C(190+72*x,100-(s.r*x+Math.sqrt(Math.max(0,1-s.r*s.r))*PE[i])*46,6,{k:1})).join('')+T(190,207,Math.abs(s.r)<.05?'r ≈ 0':Math.abs(s.r-.8)<.02?'r ≈ 0,8':Math.abs(s.r)>.99?`r = ${s.r>0?'1':'−1'}`:'…',{m:18,k:VAK})}));

  /* Lijn draait tot de residuen klein zijn. */
  const QX=[0,1,2,3,4,5],QY=[1,1.6,3.4,3.6,5.2,5.4],qm=QY.reduce((a,b)=>a+b)/6,qa=QX.reduce((t,x,i)=>t+(x-2.5)*(QY[i]-qm),0)/17.5;
  uit.helling=qa;const rest=a=>QX.reduce((t,x,i)=>t+(QY[i]-qm-a*(x-2.5))**2,0);
  zet('st-draai',maak({naam:'Een lijn draait rond het midden tot de afstanden klein zijn',hoog:216,scenes:[
    ['Een vlakke lijn door het midden van de punten. De stippellijnen zijn de afwijkingen: samen veel.',{a:0}],
    ['Draai de lijn mee met de punten. De stippellijnen worden korter.',{a:.6}],
    ['Zo ligt de lijn het best. Draai je nog verder, dan worden de afwijkingen weer groter.',{a:qa}]],
  teken:s=>{const X=x=>70+50*x,Y=y=>184-27*y;return L(56,14,56,188)+L(56,188,336,188)+QX.map((x,i)=>L(X(x),Y(QY[i]),X(x),Y(qm+s.a*(x-2.5)),{k:BRUIN,d:2.5,s:1})).join('')+L(X(-.2),Y(qm-2.7*s.a),X(5.2),Y(qm+2.7*s.a),{k:ROOD,d:4})+QX.map((x,i)=>C(X(x),Y(QY[i]),6,{k:1})).join('')+T(200,210,`som van de kwadraten: ${kg(rest(s.a))}`,{m:16,k:VAK});}}));

  /* Zon als gezamenlijke oorzaak. */
  zet('st-zon',maak({naam:'De zon laat zowel de ijsverkoop als het aantal zwemmers stijgen',hoog:212,scenes:[
    ['Koud weer: weinig ijs, weinig zwemmers.',{t:.15}],
    ['De zon gaat schijnen. Er wordt meer ijs verkocht en er zijn meer zwemmers. Ze stijgen samen.',{t:1}],
    ['Verbied nu de ijsverkoop, terwijl de zon blijft schijnen. Het aantal zwemmers verandert niet. IJs was dus niet de oorzaak.',{t:1,v:1}]],
  teken:s=>{const r=16+12*s.t,h1=110*s.t*(1-s.v),h2=110*s.t;return C(180,46,r,{k:2})+rij(8,i=>{const h=i*Math.PI/4;return L(180+(r+5)*Math.cos(h),46+(r+5)*Math.sin(h),180+(r+5+9*s.t)*Math.cos(h),46+(r+5+9*s.t)*Math.sin(h),{k:BRUIN,d:3});})+L(40,176,320,176)+(h1>1?R(70,176-h1,56,h1,{k:3}):'')+R(234,176-h2,56,h2,{k:1})+T(98,198,'ijs',{m:16})+T(262,198,'zwemmers',{m:16})+(s.v>.5?L(76,120,120,166,{k:ROOD,d:6})+L(120,120,76,166,{k:ROOD,d:6}):'');}}));

  /* Rechtbank: onschuldig tot het bewijs groot genoeg is. */
  zet('st-rechter',maak({naam:'Een balk met bewijs groeit tot voorbij de grens',hoog:200,scenes:[
    ['In een rechtszaak begin je met: de verdachte is onschuldig. Dat is H₀.',{b:0}],
    ['Er is wat bewijs, maar te weinig. De rechter spreekt vrij. Dat betekent niet dat de onschuld bewezen is.',{b:.5}],
    ['Pas als het bewijs voorbij de grens komt, verwerpt de rechter H₀.',{b:.92}]],
  teken:s=>T(180,34,s.b>.75?'schuldig: verwerp H₀':s.b>.3?'te weinig bewijs':'H₀: onschuldig',{m:19,k:VAK})+R(40,74,280,46,{k:0})+(s.b>.01?R(40,74,280*s.b,46,{k:2}):'')+L(250,58,250,136,{k:ROOD,d:4,s:1})+T(250,158,'grens',{m:15,k:ROOD})+T(40,158,'bewijs',{m:15,a:'start',k:BRUIN})}));

  /* Muntworpen: 1000 keer hetzelfde experiment. */
  const nCr=(n,k)=>{let u=1;for(let i=1;i<=k;i++)u=u*(n-k+i)/i;return u;},BK=uit.keer=Array.from({length:21},(_,k)=>1000*nCr(20,k)/2**20);
  zet('st-duizend',maak({naam:'Duizend keer 20 worpen met een eerlijke munt',hoog:206,scenes:[
    ['Stel: de munt is eerlijk. Duizend mensen gooien allemaal 20 keer. Meestal krijgen ze rond de 10 keer kop.',{h:1}],
    ['Hoeveel van hen krijgen 15 keer kop of meer? Dat zijn de oranje staven: ongeveer 21 van de 1000.',{h:1,o:1}],
    ['Krijg jij 15 keer kop, dan heb je dus iets zeldzaams gezien, of de munt is niet eerlijk. Bij α = 0,05 kies je voor dat laatste.',{h:1,o:1,k:1}]],
  teken:s=>L(20,150,340,150)+BK.map((v,k)=>v<1?'':R(24+15*k,150-v*.68,13,v*.68,{k:k>=15&&s.o>.5?2:1,d:1})).join('')+[5,10,15].map(k=>T(30+15*k,170,k,{m:14})).join('')+T(180,196,s.o>.5?'21 van de 1000 ≈ 0,021':'aantal keer kop',{m:17,k:s.o>.5?VAK:BRUIN})}));

  /* Eén pak van 496 is gewoon, een gemiddelde van 25 niet. */
  uit.pak=[(496-500)/10,(496-500)/2];
  zet('st-pak',maak({naam:'Een brede klok voor één pak en een smalle klok voor het gemiddelde van 25 pakken',hoog:216,scenes:[
    ['Eén pak rijst van 496 gram. De klok voor losse pakken is breed. Zo’n pak is heel gewoon.',{g:0}],
    ['Nu weeg je 25 pakken en neem je het gemiddelde. Die klok is veel smaller: 10 : √25 = 2.',{g:1}],
    ['Een gemiddelde van 496 ligt daar in de staart. Dat is wél bijzonder.',{g:1,v:1}]],
  teken:s=>{const sg=tus(10,2,s.g),px=6.4;return klok(190,sg*px,tus(70,130,s.g),156,s.v>0||s.g<.05?-3.2:0,s.v>0||s.g<.05?-4/sg:0,2)+L(16,156,350,156)+L(190-4*px,34,190-4*px,162,{k:ROOD,s:1,d:3})+T(190-4*px,180,'496',{m:15,k:ROOD})+T(214,180,'500',{m:15})+T(180,208,s.g<.5?'één pak: σ = 10':'gemiddelde van 25: σ = 2',{m:17,k:VAK});}}));

  /* Verwacht aantal: verdeel 48 ja-stemmen eerlijk over twee even grote klassen. */
  uit.verwacht=50*48/100;
  zet('st-verwacht',maak({naam:'Zonder samenhang worden de 48 ja-stemmen eerlijk over twee klassen verdeeld',hoog:206,scenes:[
    ['Twee klassen van 50. Samen zeggen er 48 ja: 30 in klas 4 en 18 in klas 5.',{a:30}],
    ['Maakt de klas niets uit, dan verdeel je die 48 eerlijk: 24 in elke klas. Dat is het verwachte aantal.',{a:24}],
    ['Gevonden was 30, verwacht 24: een verschil van 6. Chi-kwadraat telt zulke verschillen op, in verhouding tot wat je verwacht.',{a:30,v:1}]],
  teken:s=>[['klas 4',s.a,30],['klas 5',48-s.a,96]].map(([t,n,y])=>T(20,y+26,t,{m:15,a:'start'})+R(80,y,250,40,{k:0})+R(80,y,5*n,40,{k:2})+T(80+2.5*n,y+26,Math.round(n),{m:18})+(s.v>0?L(80+120,y-7,80+120,y+47,{k:ROOD,d:4,s:1,o:s.v}):'')).join('')+T(200,178,s.v>.5?'streep: verwacht 24':'oranje: ja',{m:16,k:s.v>.5?ROOD:BRUIN})}));

  /* Brandalarm: gevoelig of niet. */
  zet('st-alarm',maak({naam:'Een grens schuift tussen twee klokken; de ene fout wordt kleiner en de andere groter',hoog:216,scenes:[
    ['Denk aan een rookmelder. Links de metingen bij toast, rechts die bij brand. Rechts van de streep gaat hij af.',{g:180}],
    ['Zet de grens lager. Hij gaat vaker af bij toast: vals alarm. Dat is een fout van de eerste soort.',{g:150}],
    ['Zet de grens hoger. Nu mist hij soms een brand. Dat is een fout van de tweede soort.',{g:212}],
    ['Je kunt niet beide fouten kleiner maken door te schuiven. Dat lukt alleen met betere metingen, dus een grotere steekproef.',{g:180,n:1}]],
  teken:s=>{const w=tus(34,19,s.n),z1=(s.g-125)/w,z2=(s.g-235)/w;return klok(125,w,110,150,Math.max(-3.2,Math.min(3.2,z1)),3.2,2)+klok(235,w,110,150,-3.2,Math.max(-3.2,Math.min(3.2,z2)),3)+L(12,150,348,150)+L(s.g,20,s.g,158,{k:ROOD,d:4})+T(100,172,'toast',{m:15})+T(260,172,'brand',{m:15})+C(60,198,7,{k:2})+T(72,203,'vals alarm',{m:14,a:'start'})+C(210,198,7,{k:3})+T(222,203,'brand gemist',{m:14,a:'start'});}}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')&&typeof stopSpeel==='function')stopSpeel();});

const HULP={
  'steekproef':{
    snap:`<p>Een steekproef is als <b>soep proeven</b>. Eén lepel is genoeg, als je maar goed hebt geroerd.</p><div data-uh-anim="st-soep"></div><p>Een grote steekproef helpt niet als hij scheef is. Vraag je 10.000 zwemmers of zwemmen leuk is, dan weet je nog niets over de rest.</p>`},
  'interval-deel':{
    snap:`<p>De echte waarde ligt vast. Jouw interval is een soort <b>net</b> dat je eromheen gooit.</p><div data-uh-anim="st-vang"></div><p>Of jouw interval raak is, weet je niet. Je weet wel dat de methode meestal werkt.</p>`,
    meer:`<p>Waarom keer 2? Bij een normale verdeling ligt 95% binnen <b>1,96</b> standaardafwijkingen. Dat rond je af op 2. In het hoger onderwijs gebruik je 1,96.</p><p>Wil je 99% zekerheid, dan neem je 2,58. Het interval wordt dan breder. Meer zekerheid betekent dus minder precies, tenzij je een grotere steekproef neemt.</p>`,
    voorkennis:[{naar:'kansverdelingen.html',tekst:'Kansverdelingen',waarom:'Daar leer je wat een standaardafwijking en een normale verdeling zijn.'}]},
  'interval-gemiddelde':{
    snap:`<p>Losse mensen verschillen veel. <b>Gemiddelden</b> van groepjes verschillen veel minder.</p><div data-uh-anim="st-gemiddeld"></div><p>Hoe groter het groepje, hoe dichter het gemiddelde meestal bij de echte waarde komt. Toeval middelt uit.</p>`},
  'omvang':{
    snap:`<p>Een interval wordt smaller als je meer mensen vraagt. Maar het gaat <b>steeds langzamer</b>.</p><div data-uh-anim="st-vier"></div><p>Een vakje erbij helpt dus veel als je er weinig hebt, en bijna niets als je er al veel hebt.</p>`,
    meer:`<p>Weet je vooraf niets over het antwoord? Reken dan met p̂ = <b>0,5</b>. Dan is p̂ × (1 − p̂) het grootst, namelijk 0,25. Je steekproef is dan altijd groot genoeg.</p><p>Opvallend: de grootte van de hele groep staat niet in de formule. Voor een stad of een heel land heb je ongeveer evenveel mensen nodig.</p>`},
  'phi':{
    snap:`<p>Teken voor elke groep een <b>strook</b> en kleur het deel dat ja zegt. Hoe meer de stroken verschillen, hoe groter phi.</p><div data-uh-anim="st-stroken"></div><p>Hier zijn beide klassen even groot en ligt het gemiddelde op 50%. Dan is phi gelijk aan het verschil van de delen.</p>`},
  'effect':{
    snap:`<p>Een verschil van 6 punten kan veel of weinig zijn. Kijk hoe erg de groepen <b>overlappen</b>.</p><div data-uh-anim="st-overlap"></div><p>Bij veel overlap scoren ook in de lagere groep veel mensen hoger dan het gemiddelde van de andere groep.</p>`},
  'correlatie':{
    snap:`<p>r zegt hoe goed je y kunt voorspellen als je x kent. Kijk hoe de <b>wolk</b> verandert.</p><div data-uh-anim="st-wolk"></div><p>r zegt niets over hoe steil de lijn is. Een flauwe lijn met alle punten erop heeft ook r = 1.</p>`,
    meer:`<p>r meet alleen een <b>recht</b> verband. Liggen de punten op een parabool, dan kan r gelijk zijn aan 0, terwijl y precies uit x volgt.</p><p>Eén punt dat ver weg ligt, kan r ook sterk veranderen. Teken daarom altijd eerst het spreidingsdiagram.</p>`},
  'regressie':{
    snap:`<p>Er zijn veel lijnen die je kunt trekken. De beste houdt de <b>afwijkingen</b> zo klein mogelijk.</p><div data-uh-anim="st-draai"></div><p>Voorspel alleen binnen het gebied waar je gemeten hebt. Wie 30 uur leert, haalt geen 24.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar oefen je met helling en startgetal.'}]},
  'oorzaak':{
    snap:`<p>Doe in gedachten een proef. Verander het ene, en kijk of het andere <b>mee verandert</b>.</p><div data-uh-anim="st-zon"></div><p>De zon is hier de verborgen oorzaak. Zoek die ook in krantenberichten over onderzoek.</p>`,
    meer:`<p>Hoe toon je dan wél een oorzaak aan? Met een <b>experiment</b>. Verdeel mensen met loting over twee groepen. Alleen de ene groep krijgt de behandeling.</p><p>Door de loting zijn de groepen verder ongeveer gelijk. Zie je daarna een duidelijk verschil, dan komt dat waarschijnlijk door de behandeling.</p>`},
  'hypothese':{
    snap:`<p>Een toets lijkt op een <b>rechtszaak</b>. Je gaat uit van H₀, totdat er genoeg bewijs tegen is.</p><div data-uh-anim="st-rechter"></div><p>In H₀ staat altijd een gelijkteken. Jouw vermoeden staat in H₁.</p>`},
  'overschrijding':{
    snap:`<p>Stel je voor dat <b>duizend mensen</b> hetzelfde doen met een eerlijke munt. Hoeveel krijgen er zo’n extreem resultaat?</p><div data-uh-anim="st-duizend"></div><p>Dat aantal gedeeld door duizend is de overschrijdingskans. Hoe kleiner die is, hoe vreemder jouw resultaat.</p>`,
    meer:`<p>De overschrijdingskans is <b>niet</b> de kans dat H₀ waar is. Je rekent namelijk uit: als H₀ klopt, hoe zeldzaam is dit dan?</p><p>Doe je heel veel toetsen, dan vind je altijd wel iets. Bij α = 0,05 geeft gemiddeld 1 op de 20 toetsen vals alarm, ook als er nergens iets aan de hand is.</p>`,
    voorkennis:[{naar:'kansverdelingen.html',tekst:'Kansverdelingen',waarom:'Daar oefen je binomiale kansen met hoogstens en minstens.'}]},
  'toets-gemiddelde':{
    snap:`<p>Eén licht pak is niet vreemd. Dat <b>25 pakken samen</b> gemiddeld te licht zijn, is dat wel.</p><div data-uh-anim="st-pak"></div><p>Gebruik bij een gemiddelde dus altijd de smalle klok, met σ : √n.</p>`},
  't-toets':{
    snap:`<p>Je meet twee dingen met dezelfde kleine steekproef: het gemiddelde én de spreiding. Allebei zijn ze <b>onzeker</b>.</p><p>De t-verdeling houdt daar rekening mee met dikkere staarten. Je hebt dus een groter verschil nodig voordat je H₀ verwerpt.</p><p>Bij 3 vrijheidsgraden is de grens 3,18. Bij 30 is die 2,04, en bij heel veel 1,96.</p>`,
    meer:`<p>Waarom n − 1? De afwijkingen van het gemiddelde zijn samen altijd 0. Weet je er n − 1, dan ligt de laatste <b>vast</b>. Er zijn dus maar n − 1 afwijkingen echt vrij.</p><p>De t-toets gaat ervan uit dat de gegevens ongeveer normaal verdeeld zijn. Bij een grote steekproef maakt dat minder uit.</p>`},
  'chi':{
    snap:`<p>Bedenk eerst hoe de tabel eruitziet als de klas <b>niets uitmaakt</b>. Vergelijk dat met wat je vond.</p><div data-uh-anim="st-verwacht"></div><p>Kleine verschillen horen erbij, door toeval. Pas als het totaal boven de grens komt, geloof je dat de klas uitmaakt.</p>`,
    meer:`<p>Bij een tabel met r rijen en k kolommen zijn er <b>(r − 1) × (k − 1)</b> vrijheidsgraden. Bij 2 bij 2 is dat er 1. Dan geldt ook χ² = n × φ².</p><p>De toets werkt goed als elk verwacht aantal minstens 5 is. Anders gebruik je een exacte toets.</p>`},
  'fouten':{
    snap:`<p>Elke toets kan zich op twee manieren vergissen. Denk aan een <b>rookmelder</b>.</p><div data-uh-anim="st-alarm"></div><p>De kleur onder de klok is de kans op zo’n fout. Schuif je de grens, dan ruil je de ene fout voor de andere.</p>`},
  'kleinste':{
    snap:`<p>Waarom kwadraten? Een punt boven de lijn en een punt eronder mogen elkaar niet <b>opheffen</b>. Door te kwadrateren telt elke afwijking mee, en een grote afwijking telt extra zwaar.</p><p>Bij de uitlegstap over de regressielijn zie je de som van de kwadraten kleiner worden terwijl de lijn draait.</p>`,
    meer:`<p>Reken je alles om naar z-waarden, dan wordt de lijn <b>z van y = r × z van x</b>. Omdat r tussen −1 en 1 ligt, is de voorspelling altijd wat gewoner dan de meting.</p><p>Kinderen van heel lange ouders zijn daarom gemiddeld iets minder lang dan hun ouders. Dat heet regressie naar het gemiddelde.</p>`},
  'fout-bewezen':{
    snap:`<p>Zoek je je sleutels en vind je ze niet, dan zijn ze misschien toch in huis. Je hebt ze alleen <b>nog niet gevonden</b>.</p><p>Zo is het ook bij een toets. Een kleine steekproef vindt vaak niets. Dat bewijst niet dat er niets is.</p>`},
  'fout-precies':{geen:'fout en goed staan naast elkaar; de animatie staat bij Overschrijdingskans'},
  'fout-interval':{geen:'fout en goed staan naast elkaar; de animatie staat bij Interval voor een gemiddelde'},
  vervolg:[
    {naar:'kansverdelingen.html',tekst:'Kansverdelingen',waarom:'Oefen de binomiale en de normale verdeling, die je bij elke toets gebruikt.'},
    {naar:'statistieklab.html',tekst:'Statistiek',waarom:'Daar vat je gegevens samen met gemiddelde, mediaan en boxplot.'}]
};
