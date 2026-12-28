/* Rente en beleggen — hulpteksten bij de uitlegstappen, met animaties (regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const GELDANIM=(()=>{
  const {zet,T,L,R,C,V,lijnpad,pijl,mens,rij,klem,VAK,BRUIN}=globalThis.WisBeeld,ROOD='#c2410c',uit={};
  /* Een getal dat pas in een latere scène genoemd wordt, begint op 0. */
  const maak=o=>{const n={};o.scenes.forEach(([,g])=>Object.keys(g).forEach(k=>{n[k]??=0;}));o.scenes[0][1]={...n,...o.scenes[0][1]};return globalThis.WisBeeld.maak(o);};
  const tus=(a,b,u)=>a+(b-a)*u,kg=(v,d=0)=>v.toFixed(d).replace('.',',').replace('-','−'),munt=(x,y,k=2,o=1,r=9)=>C(x,y,r,{k,o,d:1.4})+T(x,y+5,'€',{m:14,o});

  /* Zelfde winst, ander begin. */
  zet('rb-deel',maak({naam:'Dezelfde winst van 50 euro bij een groot en een klein beginbedrag',hoog:206,scenes:[
    ['Je verdient € 50 aan een fiets van € 200. De winst past 4 keer in de inkoopprijs: 25%.',{b:200}],
    ['Verdien je € 50 aan iets van € 100, dan is dat de helft: 50%.',{b:100}],
    ['Bij € 50 inkoop is diezelfde € 50 winst evenveel als je betaalde: 100%.',{b:50}]],
  teken:s=>{const u=1.3;return T(20,34,'inkoop',{m:15,a:'start'})+R(20,44,s.b*u,44,{k:1})+T(20+s.b*u/2,72,`€ ${Math.round(s.b)}`,{m:16})+T(20,116,'winst',{m:15,a:'start'})+R(20,126,50*u,44,{k:2})+T(20+25*u,154,'€ 50',{m:16})+rij(Math.ceil(s.b/50-.01)-1,i=>L(20+50*u*(i+1),44,20+50*u*(i+1),88,{d:1.5,s:1}))+T(250,156,`${Math.round(5000/s.b)}%`,{m:24,k:VAK});}}));

  /* Enkelvoudig: elk jaar hetzelfde stapeltje naast het spaargeld. */
  zet('rb-apart',maak({naam:'Elk jaar komt er één munt bij; die munten doen niet mee',hoog:200,scenes:[
    ['Links het geld dat je uitleent. Dat levert elk jaar één munt op.',{n:1}],
    ['Die munt gaat in je portemonnee. Volgend jaar levert het geld weer één munt op.',{n:2}],
    ['Zo gaat het door. Na 5 jaar heb je 5 munten: elk jaar precies evenveel.',{n:5}]],
  teken:s=>R(24,50,110,84,{k:1})+T(79,88,'€ 1000',{m:18})+T(79,112,'blijft gelijk',{m:14})+rij(5,i=>{const o=klem(s.n-i),x=196+30*i;return o>0?munt(tus(134,x,o),92,2,1,12)+T(x,124,i+1,{m:14,k:BRUIN,o}):'';})+T(262,60,'rente per jaar',{m:14,k:BRUIN})+T(180,178,`${Math.round(s.n)} × € 50 = € ${50*Math.round(s.n)}`,{m:18,k:VAK})}));

  /* Rente op rente als konijnen/planten: hier verdubbeling per stap om het goed te zien. */
  uit.planten=[1,2,4,8,16];
  zet('rb-plant',maak({naam:'Elke plant krijgt elk jaar één stekje: van 1 naar 16 planten',hoog:214,scenes:[
    ['Eén plant. Elk jaar neem je van elke plant één stekje.',{n:0}],
    ['Na 1 jaar heb je er 2. Het stekje groeit mee en krijgt volgend jaar zelf ook een stekje.',{n:1}],
    ['Na 3 jaar zijn het er 8. Er komen er steeds meer bij, want er zijn steeds meer planten.',{n:3}],
    ['Na 4 jaar 16. Zo werkt rente op rente ook: de rente gaat zelf rente opleveren. Alleen gaat dat veel langzamer.',{n:4}]],
  teken:s=>rij(16,i=>{const x=50+37*(i%8),y=78+72*Math.floor(i/8),n=Math.ceil(Math.log2(i+1)-1e-9),o=klem(s.n-n+1);return o>0?`<g opacity="${o.toFixed(2)}">${V([[x-10,y+10],[x+10,y+10],[x+7,y+28],[x-7,y+28]],{k:2,d:1.4})+L(x,y+10,x,y-10,{k:'#17703f',d:3})+V([[x,y-2],[x-12,y-14],[x-2,y-12]],{k:'#7fbf8f',d:1.2})+V([[x,y-6],[x+12,y-18],[x+2,y-16]],{k:'#7fbf8f',d:1.2})}</g>`:'';})+T(180,28,`na ${Math.round(s.n)} jaar: ${Math.round(2**Math.round(s.n))} ${Math.round(s.n)?'planten':'plant'}`,{m:18,k:VAK})+T(180,206,'elk jaar keer 2',{m:15,k:BRUIN})}));

  /* Reep chocola: steeds 20% van wat er nog is. */
  uit.reep=[100,80,64,51.2];
  zet('rb-reep',maak({naam:'Een reep waar je elke dag een vijfde van opeet',hoog:200,scenes:[
    ['Een hele reep: 100 gram. Je eet elke dag 20% van wat er nog ligt.',{n:0}],
    ['Dag 1: je eet 20 gram. Er blijft 80 gram over.',{n:1}],
    ['Dag 2: 20% van 80 gram is 16 gram. Je eet dus minder dan gisteren. Er is nog 64 gram.',{n:2}],
    ['Dag 3: 12,8 gram. De stukjes worden steeds kleiner, en de reep raakt nooit helemaal op.',{n:3}]],
  teken:s=>{const g=100*.8**s.n;return R(30,60,300,60,{k:'#fff',s:1,d:1.5})+R(30,60,3*g,60,{k:2})+rij(4,i=>L(30+3*g*(i+1)/5,60,30+3*g*(i+1)/5,120,{d:1.3}))+T(180,154,`nog ${kg(g,Math.abs(g-Math.round(g))<.05?0:1)} gram`,{m:19,k:VAK})+T(180,38,'eet het laatste van de 5 stukken',{m:14,k:BRUIN})+T(180,184,'elke dag keer 0,8',{m:15,k:BRUIN});}}));

  /* Lift: +20% en −20%. */
  uit.lift=[100,120,96];
  zet('rb-ladder',maak({naam:'Een balk groeit 20 procent en krimpt daarna 20 procent',hoog:206,scenes:[
    ['Begin met 100. De stippellijn is waar je begon.',{v:100,p:0}],
    ['Er komt 20% van 100 bij: 20 erbij. Je hebt 120.',{v:120,p:1}],
    ['Nu gaat er 20% van 120 af. Dat is 24, dus meer dan er bij kwam. Je houdt 96 over.',{v:96,p:2}]],
  teken:s=>{const u=2.4;return R(20,70,s.v*u,54,{k:1})+(s.v>100?R(20+100*u,70,(s.v-100)*u,54,{k:2}):'')+L(20+100*u,50,20+100*u,140,{k:ROOD,s:1,d:3})+T(20+100*u,42,'begin: 100',{m:14,k:ROOD})+T(110,104,kg(s.v),{m:20})+T(180,182,s.p>1.5?'− 24 is 20% van 120':s.p>.5?'+ 20 is 20% van 100':'',{m:17,k:VAK});}}));

  /* Even grote stappen in factor. */
  uit.stap=1.3**(1/8);
  zet('rb-trap',maak({naam:'Drie gelijke sprongen brengen je van 1 naar 8',hoog:206,scenes:[
    ['Een bedrag wordt in 3 sprongen 8 keer zo groot. Elke sprong is dezelfde factor. Welke?',{n:0}],
    ['Keer 8 : 3 is fout: 2,67 × 2,67 × 2,67 wordt veel te groot. Probeer keer 2.',{n:1}],
    ['1, 2, 4, 8: het klopt. Drie keer dezelfde factor, dus neem je de derdemachtswortel van 8.',{n:3}],
    ['Bij 8 jaar rente gaat het net zo: 8 gelijke sprongen, dus de achtstemachtswortel.',{n:3,k:1}]],
  teken:s=>L(20,150,340,150)+[1,2,4,8].map((v,i)=>{const o=i===0||i===3?1:klem(s.n-i+1),x=60+80*i,h=13*v;return o>0?R(x-18,150-h,36,h,{k:i===0||i===3?1:2,o})+T(x,172,v,{m:17,o}):'';}).join('')+rij(3,i=>{const o=klem(s.n-i);return T(100+80*i,196,o>.5?'× 2':'× ?',{m:16,k:o>.5?VAK:BRUIN});})}));

  /* Dubbel: vuistregel 70. */
  uit.dubbel=[2,5,7].map(p=>Math.log(2)/Math.log(1+p/100));
  zet('rb-dubbel',maak({naam:'Drie lijnen naar het dubbele bedrag bij 7, 5 en 2 procent rente',hoog:214,scenes:[
    ['De stippellijn is het dubbele bedrag. Bij 7% rente ben je er na ongeveer 10 jaar.',{n:1}],
    ['Bij 5% duurt het ongeveer 14 jaar.',{n:2}],
    ['Bij 2% duurt het 35 jaar. Handig: deel 70 door het percentage. Dat geeft ongeveer het aantal jaren.',{n:3}]],
  teken:s=>{const X=t=>40+7.8*t,Y=v=>160-110*(v-1);return L(40,20,40,160)+L(40,160,340,160)+[0,10,20,30].map(t=>T(X(t),180,t,{m:14})).join('')+T(340,198,'jaar',{m:14,a:'end',k:BRUIN})+L(40,Y(2),340,Y(2),{k:ROOD,s:1,d:2.5})+T(46,Y(2)-8,'2 keer zoveel',{m:14,a:'start',k:ROOD})+[[7,VAK],[5,BRUIN],[2,'#17703f']].map(([p,k],i)=>{const o=klem(s.n-i),e=Math.log(2)/Math.log(1+p/100);return o>0?lijnpad(Array.from({length:31},(_,j)=>{const t=e*o*j/30;return [X(t),Y((1+p/100)**t)];}),{k,d:4})+T(X(e*.62)+(p===2?26:-2),Y((1+p/100)**(e*.62))+(p===7?-12:20),`${p}%`,{m:15,k,o}):'';}).join('');}}));

  /* Sneeuwbal: elke maand rente over de rente. */
  uit.sneeuw=1.01**12;
  zet('rb-maand',maak({naam:'Twaalf maanden rente: de extra stukjes rente op rente',hoog:206,scenes:[
    ['Je leent € 100 tegen 1% per maand. De eerste maand komt er € 1 rente bij.',{m:1}],
    ['Betaal je die niet, dan krijg je de tweede maand rente over € 101. Dat is één cent extra. Nog bijna niets.',{m:2}],
    ['Na 12 maanden zijn die centjes gegroeid: het oranje deel. Er is € 12 gewone rente en € 0,68 rente over rente. Samen 12,68%.',{m:12}]],
  teken:s=>L(24,150,340,150)+rij(12,i=>{const o=klem(s.m-i),x=30+26*i,h1=(i+1)*8,h2=(100*1.01**(i+1)-100-(i+1))*34;return o>0?R(x,150-h1*o,20,h1*o,{k:1,d:1.2})+(h2>.4?R(x,150-h1*o-h2*o,20,h2*o,{k:2,d:1}):''):'';})+T(40,170,'1',{m:14})+T(326,170,'12',{m:14})+T(180,170,'maand',{m:14,k:BRUIN})+T(180,198,`rente: € ${kg(100*1.01**Math.round(s.m)-100,2)}`,{m:18,k:VAK})+T(30,24,'oranje: rente over rente (uitvergroot)',{m:14,a:'start',k:BRUIN})}));

  /* Film terugspoelen. */
  zet('rb-terug',maak({naam:'Een bedrag groeit vooruit en wordt daarna teruggespoeld',hoog:200,scenes:[
    ['Vooruit in de tijd: elk jaar keer 1,04. € 100 wordt na één jaar € 104.',{t:1}],
    ['Speel de film achteruit. Dan deel je elk jaar door 1,04. Van € 104 kom je weer op € 100.',{t:0}],
    ['Ga je nog een jaar terug, dan kom je op € 96,15. Zo ver kun je terugrekenen als je wilt.',{t:-1}]],
  teken:s=>L(30,120,330,120)+[-1,0,1].map(t=>L(180+120*t,113,180+120*t,127,{d:2.5})+T(180+120*t,148,t<0?'vorig jaar':t?'volgend jaar':'nu',{m:14,k:BRUIN})).join('')+R(180+120*s.t-38,56,76,40,{k:2})+T(180+120*s.t,82,`€ ${kg(100*1.04**s.t,Math.abs(s.t+1)<.02||(Math.abs(s.t)>.02&&Math.abs(s.t-1)>.02)?2:0)}`,{m:15})+L(180+120*s.t,96,180+120*s.t,118,{d:2})+T(180,186,s.t<-.5?'delen door 1,04':s.t<.5?'terug: delen':'vooruit: keer 1,04',{m:17,k:VAK})}));

  /* Bussen: elke inleg vertrekt op een ander moment. */
  uit.bus=[1.05**3,1.05**2,1.05].map(g=>100*g);
  zet('rb-start',maak({naam:'Drie keer inleg op drie startmomenten; de eerste is het langst onderweg',hoog:206,scenes:[
    ['Jaar 1: je legt € 100 in. Dat geld is drie jaar onderweg.',{n:1}],
    ['Jaar 2: weer € 100. Dit geld is maar twee jaar onderweg.',{n:2}],
    ['Jaar 3: nog eens € 100, één jaar onderweg.',{n:3}],
    ['Alles komt tegelijk aan. Elk bedrag kreeg een ander aantal keer rente. Daarom tel je drie verschillende machten op.',{n:3,k:1}]],
  teken:s=>L(270,16,270,160,{k:ROOD,s:1,d:3})+T(270,180,'eind jaar 3',{m:14,k:ROOD})+rij(3,i=>{const o=klem(s.n-i),x=40+76*i,y=38+44*i;return o>0?L(x,y,tus(x,270,o),y,{k:VAK,d:4})+munt(x,y,2,1,11)+T((x+270)/2,y-9,`${3-i} jaar`,{m:14,o})+(s.k>.02?T(314,y+5,`€ ${kg(uit.bus[i],2)}`,{m:14,o:s.k}):''):'';})}));

  /* Reservering: kaartje vasthouden. */
  zet('rb-bon',maak({naam:'Een reserveringsbon voor een fiets van 100 euro',hoog:210,scenes:[
    ['Je betaalt € 6 voor een bon. Daarmee mag je volgende maand een fiets kopen voor € 100.',{w:100}],
    ['Stel: de fiets kost dan in de winkel € 120. Met je bon betaal je € 100. Je spaart € 20 uit, min € 6 voor de bon: € 14 winst.',{w:120}],
    ['Of de fiets kost nog maar € 80. Dan gooi je de bon weg en koop je hem gewoon. Je bent alleen die € 6 kwijt.',{w:80}]],
  teken:s=>{const h=(s.w-60)*1.6;return R(34,44,120,74,{k:2})+T(94,74,'BON',{m:18})+T(94,100,'fiets: € 100',{m:14})+L(200,150,330,150)+R(230,150-h,70,h,{k:1})+T(265,150-h-8,`€ ${Math.round(s.w)}`,{m:17})+T(265,172,'in de winkel',{m:14,k:BRUIN})+L(210,150-64,322,150-64,{k:ROOD,s:1,d:2.5})+(s.w<88?L(40,50,148,112,{k:ROOD,d:5})+L(148,50,40,112,{k:ROOD,d:5}):'')+T(180,200,s.w>110?'winst: € 20 − € 6 = € 14':s.w<90?'verlies: € 6':'prijs van de bon: € 6',{m:17,k:VAK});}}));

  /* Namaken: optie = half aandeel − lening. */
  uit.kopie=[[60-40,20],[40-40,0]];
  zet('rb-kopie',maak({naam:'Een half aandeel min een lening geeft dezelfde uitbetaling als de optie',hoog:206,scenes:[
    ['Koop een half aandeel voor € 50. Leen daarvoor € 40. Zelf betaal je € 10.',{k:100}],
    ['Stijgt de koers naar € 120, dan is je halve aandeel € 60 waard. Lening terug: je houdt € 20. De optie geeft ook € 20.',{k:120}],
    ['Daalt de koers naar € 80, dan heb je € 40. Lening terug: € 0. De optie geeft ook € 0.',{k:80}],
    ['Het pakket en de optie leveren altijd hetzelfde op. Dan moeten ze ook evenveel kosten: € 10.',{k:100,e:1}]],
  teken:s=>{const h=s.k/2,u=1.9;return L(20,150,340,150)+R(50,150-h*u,70,h*u,{k:1})+T(85,150-h*u-8,`€ ${Math.round(h)}`,{m:16})+R(150,150-40*u,70,40*u,{k:3})+T(185,150-40*u-8,'€ 40',{m:16})+(h>40.3?R(250,150-(h-40)*u,70,(h-40)*u,{k:2}):'')+T(285,150-Math.max(0,h-40)*u-8,`€ ${Math.round(h-40)}`,{m:16})+T(85,172,'half aandeel',{m:14,k:BRUIN})+T(185,172,'lening',{m:14,k:BRUIN})+T(285,172,'blijft over',{m:14,k:BRUIN})+T(135,120,'−',{m:24})+T(235,120,'=',{m:24})+T(180,200,s.e>.5?'prijs van de optie: € 10':s.k>110?'optie: € 20':s.k<90?'optie: € 0':'zelf betaald: € 10',{m:17,k:VAK});}}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')&&typeof stopSpeel==='function')stopSpeel();});

const HULP={
  'winst':{
    snap:`<p>€ 50 winst kan veel of weinig zijn. Kijk hoe vaak de winst in het <b>beginbedrag</b> past.</p><div data-uh-anim="rb-deel"></div><p>Het percentage zegt dus meer dan het bedrag alleen. Vraag altijd: procent van wat?</p>`,
    voorkennis:[{naar:'procentenlab/index.html',tekst:'Procenten',waarom:'Daar oefen je procenten met een tabel en een strook.'}]},
  'enkelvoudig':{
    snap:`<p>Bij enkelvoudige rente ligt de rente <b>apart</b>. Hij doet niet mee in de berekening van het volgende jaar.</p><div data-uh-anim="rb-apart"></div><p>Daarom komt er elk jaar precies hetzelfde bedrag bij.</p>`},
  'samengesteld':{
    snap:`<p>Bij rente op rente doet de rente van vorig jaar <b>zelf mee</b>. Dat lijkt op planten met stekjes.</p><div data-uh-anim="rb-plant"></div><p>In de eerste jaren merk je er weinig van. Na veel jaren maakt het juist veel uit.</p>`,
    meer:`<p>Wat gebeurt er als de bank steeds vaker rente bijschrijft? Neem 100% rente per jaar. Eén keer bijschrijven geeft factor 2. Elke maand een twaalfde deel geeft (1 + 1/12)¹² ≈ 2,613.</p><p>Elke seconde geeft ongeveer 2,718. Hoger wordt het niet. Die grens is het getal <b>e</b>.</p>`,
    voorkennis:[{naar:'groeilab.html',tekst:'Groei',waarom:'Daar oefen je met groeifactoren en exponentiële groei.'}]},
  'afschrijven':{
    snap:`<p>Bij een vast percentage gaat er steeds een deel af van wat er <b>nog over is</b>. Denk aan een reep chocola.</p><div data-uh-anim="rb-reep"></div><p>Bij een vast bedrag eet je elke dag evenveel. Dan is de reep wel een keer op.</p>`},
  'na-elkaar':{
    snap:`<p>20% erbij en 20% eraf klinkt gelijk. Maar het zijn procenten van een <b>ander bedrag</b>.</p><div data-uh-anim="rb-ladder"></div><p>De volgorde maakt niet uit. Eerst dalen en dan stijgen geeft ook 0,8 × 1,2 = 0,96.</p>`,
    meer:`<p>Verlies je 50%, dan moet je daarna <b>100%</b> winnen om terug te zijn bij af. Want 0,5 × 2 = 1.</p><p>Het gemiddelde rendement per jaar bereken je ook met factoren. Is de factor over 2 jaar 0,96, dan is die per jaar √0,96 ≈ 0,980. Je verliest dus gemiddeld ongeveer 2% per jaar.</p>`},
  'percentage':{
    snap:`<p>Zoek één <b>sprong</b> die je steeds herhaalt. Bekijk eerst een voorbeeld met makkelijke getallen.</p><div data-uh-anim="rb-trap"></div><p>Een wortel zoekt dus de factor die je steeds opnieuw gebruikt. Controleer je antwoord door de sprongen na te rekenen.</p>`},
  'looptijd':{
    snap:`<p>Je zoekt hoe vaak je de factor moet gebruiken. Een <b>logaritme</b> geeft precies dat aantal.</p><div data-uh-anim="rb-dubbel"></div><p>De regel met 70 is een schatting. Hij werkt goed bij lage percentages.</p>`},
  'maand':{
    snap:`<p>Elke maand betaal je ook rente over de <b>rente van eerder</b>. Dat zijn kleine beetjes, maar ze tellen op.</p><div data-uh-anim="rb-maand"></div><p>Bij een hoge rente of een lange tijd wordt dat verschil snel groter.</p>`},
  'contant':{
    snap:`<p>Contante waarde is een film die je <b>terugspoelt</b>. Vooruit is keer, terug is delen.</p><div data-uh-anim="rb-terug"></div><p>Je uitkomst moet dus kleiner zijn dan het bedrag van later. Zo controleer je of je de goede kant op rekent.</p>`,
    meer:`<p>Met de contante waarde kun je bedragen op <b>verschillende momenten</b> vergelijken. Krijg je liever nu € 900, of over 3 jaar € 1000? Bij 4% rente is die € 1000 nu 1000 : 1,04³ ≈ € 889 waard.</p><p>Dan is € 900 nu dus iets beter. Bij een lagere rente kan dat andersom zijn.</p>`},
  'inleg':{
    snap:`<p>Elk bedrag <b>vertrekt op een ander moment</b>. Het eerste krijgt de meeste rente.</p><div data-uh-anim="rb-start"></div><p>Schrijf bij twijfel per inleg op hoeveel jaar die op de rekening staat. Tel daarna alles op.</p>`,
    meer:`<p>Waar komt de somformule vandaan? Noem de som S = ag + ag² + … + agⁿ. Vermenigvuldig met g: dan schuift alles <b>één plek op</b>.</p><p>Trek de twee rijen van elkaar af. Bijna alles valt weg. Er blijft gS − S = agⁿ⁺¹ − ag over. Dus S = ag(gⁿ − 1) : (g − 1).</p>`},
  'optie':{
    snap:`<p>Een optie lijkt op een <b>reserveringsbon</b>. Je mag hem gebruiken, maar het hoeft niet.</p><div data-uh-anim="rb-bon"></div><p>Je grootste verlies is dus de prijs van de bon. Dat staat van tevoren vast.</p>`},
  'model':{
    snap:`<p>Je kunt de optie <b>namaken</b> met een stukje aandeel en een lening. Wat hetzelfde oplevert, moet hetzelfde kosten.</p><div data-uh-anim="rb-kopie"></div><p>Je hoeft daarvoor niet te weten hoe groot de kans op stijgen is.</p>`,
    meer:`<p>Hoeveel aandeel heb je nodig? Dat is het verschil in optiewaarde gedeeld door het verschil in koers: (20 − 0) : (120 − 80) = <b>0,5</b>. Dat getal heet de delta.</p><p>Zou de optie € 12 kosten, dan kon iemand hem verkopen en voor € 10 namaken. Dat is € 2 winst zonder risico. Zoiets heet arbitrage, en het duurt nooit lang.</p>`},
  'rekenkans':{
    snap:`<p>q is een <b>hulpgetal</b>. Je kiest het zo, dat het aandeel gemiddeld precies evenveel oplevert als de bank.</p><p>Controleer het met het voorbeeld. De rente is 0%, dus het gemiddelde moet € 100 blijven. En 0,5 × 120 + 0,5 × 80 is inderdaad 100.</p><p>Daarna werk je in de boom van rechts naar links.</p>`,
    meer:`<p>In het echt neem je veel kleine stapjes. De koersen aan het eind krijgen dan een bijna vaste vorm: de logaritme ervan is <b>normaal verdeeld</b>. Zo ontstaat de formule van Black en Scholes.</p><p>Dat model gaat uit van een vaste beweeglijkheid van de koers. In werkelijkheid klopt dat niet. Grote schokken komen vaker voor dan het model zegt.</p>`,
    voorkennis:[{naar:'kansverdelingen.html',tekst:'Kansverdelingen',waarom:'Daar leer je wat een verwachtingswaarde is.'}]},
  'fout-optellen':{geen:'fout en goed staan naast elkaar; de animatie staat bij Winst en verlies na elkaar'},
  'fout-terug':{
    snap:`<p>25% van de <b>oude</b> prijs is meer dan 25% van de nieuwe prijs. De oude prijs was immers hoger.</p><p>Controleer altijd door vooruit te rekenen: 80 × 0,75 = 60 klopt. Met 75 als oude prijs krijg je 56,25 en dat klopt niet.</p>`},
  'fout-factor':{
    snap:`<p>Denk aan geld. 3% van € 100 is € 3. Je hebt dan € 103, en dat is 1,03 keer zoveel.</p><p>Bij factor 1,3 zou je € 130 hebben. Zo’n rente krijg je bij geen enkele bank. Een <b>schatting vooraf</b> helpt je deze fout te vinden.</p>`},
  vervolg:[
    {naar:'groeilab.html',tekst:'Groei',waarom:'Reken met groeifactoren bij bevolking, bacteriën en radioactief verval.'},
    {naar:'kansverdelingen.html',tekst:'Kansverdelingen',waarom:'Koersen zijn onzeker. Daar leer je rekenen met toeval.'}]
};
