/* Kansverdelingen — hulpteksten bij de uitlegstappen, met animaties (regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALKS in lab.js. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const VERDANIM=(()=>{
  const {zet,T,L,R,C,V,lijnpad,pijl,mens,rij,klem,VAK,BRUIN}=globalThis.WisBeeld,ROOD='#c2410c',GRIJS='#8a94a6',uit={};
  /* Een getal dat pas in een latere scène genoemd wordt, begint op 0. */
  const maak=o=>{const n={};o.scenes.forEach(([,g])=>Object.keys(g).forEach(k=>{n[k]??=0;}));o.scenes[0][1]={...n,...o.scenes[0][1]};return globalThis.WisBeeld.maak(o);};
  const tus=(a,b,u)=>a+(b-a)*u,kg=(v,d=1)=>v.toFixed(d).replace('.',','),klokf=z=>Math.exp(-z*z/2);
  /* Klokvorm met top op x = m, breedte s (px per σ) en hoogte h, op grondlijn y; vlak van z = p tot q. */
  const klok=(m,s,h,y,p,q,k=2)=>{const pt=(a,b,n)=>Array.from({length:n+1},(_,i)=>{const z=a+(b-a)*i/n;return [m+z*s,y-h*klokf(z)];});return (q-p>.01?V([[m+p*s,y],...pt(p,q,40),[m+q*s,y]],{k,r:false}):'')+lijnpad(pt(-3.3,3.3,80),{d:3.5});};

  /* Balans: kansen als gewichten op een plank; de steun staat bij de verwachtingswaarde. */
  uit.balans=[.4,.3,.2,.1].reduce((s,p,i)=>s+i*p,0);
  zet('vd-balans',maak({naam:'Kansen als gewichten op een wip; de steun zoekt het evenwicht',hoog:206,scenes:[
    ['Leg de kansen als blokken op een plank, bij 0, 1, 2 en 3. Een grotere kans is een hogere stapel.',{s:2,k:0}],
    ['Zet de steun bij 2. Links ligt dan te veel gewicht: de plank kantelt.',{s:2,k:-1}],
    ['Schuif de steun naar links, naar 1. Nu is de plank in evenwicht.',{s:1,k:0}],
    ['Dat evenwichtspunt is de verwachtingswaarde: E(X) = 1.',{s:1,k:0,e:1}]],
  teken:s=>{const X=v=>75+70*v,px=X(s.s),py=140,h=s.k*8*Math.PI/180,dr=(x,y)=>[px+(x-px)*Math.cos(h)-(y-py)*Math.sin(h),py+(x-px)*Math.sin(h)+(y-py)*Math.cos(h)],blok=(x,y,b,g,k)=>V([dr(x,y),dr(x+b,y),dr(x+b,y+g),dr(x,y+g)],{k,d:1.6});
    return [4,3,2,1].map((n,i)=>rij(n,j=>blok(X(i)-20,py-6-24*(j+1),40,24,1))).join('')+blok(40,py-6,280,8,'licht')+V([[px,py+4],[px-16,py+34],[px+16,py+34]],{k:2})+rij(4,i=>{const [x,y]=dr(X(i),py+22);return Math.abs(x-px)<18?'':T(x,y,i,{m:15});})+T(180,200,s.e>.5?'E(X) = 1':`steun bij ${kg(s.s)}`,{m:17,k:s.e>.5?VAK:BRUIN});}}));

  /* Honderd loten: de pot gaat eerlijk terug. */
  uit.pot=[100*2,50+10*5];
  zet('vd-pot',maak({naam:'Van 200 euro inleg gaat 100 euro als prijs terug',hoog:206,scenes:[
    ['Alle 100 loten worden verkocht voor € 2. In de pot zit € 200: tien stapels van € 20.',{n:0}],
    ['Eén prijs van € 50 en tien van € 5: samen gaat er € 100 terug. De helft van de stapels.',{n:1}],
    ['De andere € 100 houdt de loterij. Verdeeld over 100 loten is dat € 1 verlies per lot.',{n:1,v:1}]],
  teken:s=>rij(10,i=>{const t=i<5,x=44+30*i,y=70+(t?0:0),nx=t?tus(x,36+26*i,s.n):tus(x,216+26*(i-5),s.n),ny=tus(y,96,s.n);return rij(4,j=>R(nx-11,ny-j*10,22,9,{k:t&&s.n>.5?2:1,d:1.2}));})+(s.n>.5?T(88,136,'prijzen: € 100',{m:16,k:ROOD})+T(268,136,'loterij: € 100',{m:16,k:VAK}):T(180,130,'pot: € 200',{m:18,k:VAK}))+T(180,186,s.v>.5?'€ 100 : 100 loten = € 1 per lot':'',{m:17,k:BRUIN})}));

  /* Afstanden tot het gemiddelde worden vierkanten; het gemiddelde vierkant geeft σ. */
  uit.vierkant=[-2,0,0,2].map(v=>v*v).reduce((a,b)=>a+b)/4;
  zet('vd-vierkant',maak({naam:'Afwijkingen van het gemiddelde worden vierkanten',hoog:210,scenes:[
    ['Vier even waarschijnlijke waarden: 3, 4, 6 en 7. Het gemiddelde is 5.',{a:0}],
    ['De afwijkingen zijn −2, −1, 1 en 2. Tel je die op, dan krijg je 0. Daar heb je niets aan.',{a:1}],
    ['Maak van elke afwijking een vierkant. De oppervlaktes zijn 4, 1, 1 en 4: nooit negatief.',{a:1,v:1}],
    ['Het gemiddelde vierkant is 10 : 4 = 2,5. Dat is de variantie. De zijde ervan is σ ≈ 1,58.',{a:1,v:1,g:1}]],
  teken:s=>{const X=v=>180+38*(v-5),y=128;return L(60,y,300,y)+rij(5,i=>L(X(3+i),y-4,X(3+i),y+4,{d:2})+T(X(3+i),y+22,3+i,{m:15}))+L(180,24,180,y,{k:ROOD,s:1,d:2.5})+[[3,0],[7,0],[4,1],[6,1]].map(([v,laag])=>{const z=38*Math.abs(v-5),x=Math.min(X(v),180);return (s.v>0?R(x,y-z,z,z,{k:laag?2:1,o:s.v*.9}):'')+(s.a>0?L(X(v),y-(laag?6:14),180,y-(laag?6:14),{k:BRUIN,d:3,o:s.a*(1-s.v)}):'')+C(X(v),y,6,{k:3});}).join('')+(s.v>.5?T(142,68,'4',{m:16})+T(218,68,'4',{m:16}):'')+T(180,182,s.g>.5?'gemiddeld 2,5 · zijde ≈ 1,58':s.v>.5?'4 + 1 + 1 + 4 = 10':s.a>.5?'−2 − 1 + 1 + 2 = 0':'gemiddelde 5',{m:17,k:VAK});}}));

  /* Twee appels: te zwaar en te licht vallen weg; de pijlen staan haaks. */
  uit.haaks=[3,4,Math.hypot(3,4)];
  zet('vd-haaks',maak({naam:'Twee standaardafwijkingen als zijden van een rechthoekige driehoek',hoog:210,scenes:[
    ['De ene appel is te zwaar, de andere juist te licht. Zulke afwijkingen vallen deels tegen elkaar weg.',{n:0}],
    ['Daarom leg je twee standaardafwijkingen niet achter elkaar, maar haaks op elkaar. Hier 3 en 4.',{n:1}],
    ['De schuine zijde is de standaardafwijking van de som: √(9 + 16) = 5, en niet 7.',{n:2}]],
  teken:s=>{const app=(x,y,t)=>C(x,y,24,{k:3})+L(x,y-24,x+5,y-34,{d:3})+T(x,y+6,t,{m:16});if(s.n<.5)return app(110,90,'+8')+app(250,90,'−6')+T(180,97,'+',{m:26})+T(180,160,'samen maar +2 gram',{m:17,k:VAK})+T(110,140,'te zwaar',{m:14,k:BRUIN})+T(250,140,'te licht',{m:14,k:BRUIN});
    const u=34,x=100,y=162;return L(x,y,x+4*u,y,{k:VAK,d:6})+L(x+4*u,y,x+4*u,y-3*u,{k:ROOD,d:6})+T(x+2*u,y+24,'σ = 4',{m:16})+T(x+4*u+34,y-1.5*u+6,'σ = 3',{m:16})+(s.n>1?L(x,y,tus(x,x+4*u,klem(s.n-1)),tus(y,y-3*u,klem(s.n-1)),{k:'#17703f',d:6}):'')+(s.n>1.9?T(x+40,y-2*u,'som: σ = 5',{m:17,k:'#17703f'}):'');}}));

  /* Alle rijtjes met 2 keer raak uit 4. */
  const RY=uit.rijtjes=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)RY.push([0,1,2,3].map(k=>k===i||k===j));
  zet('vd-rijtjes',maak({naam:'De zes rijtjes van vier schoten met twee keer raak',hoog:206,scenes:[
    ['Vier schoten, twee keer raak. Dit is één manier: eerst raak, raak en dan mis, mis.',{n:1}],
    ['Er zijn meer rijtjes met twee keer raak. Alle zes staan hier.',{n:6}],
    ['Elk rijtje heeft twee keer raak en twee keer mis. De kansen zijn dus allemaal even groot. Vermenigvuldig met 6.',{n:6,k:1}]],
  teken:s=>RY.map((r,i)=>{const o=klem(s.n-i),x=30+165*(i%2),y=36+48*Math.floor(i/2);return o>0?R(x-4,y-20,146,40,{k:'#f7f9fd',d:1.5,o})+r.map((g,j)=>C(x+17+35*j,y,14,{k:g?2:0,o})+(g?C(x+17+35*j,y,5,{k:ROOD,r:false,o}):L(x+11+35*j,y-6,x+23+35*j,y+6,{d:2,o})+L(x+11+35*j,y+6,x+23+35*j,y-6,{d:2,o}))).join(''):'';}).join('')+T(180,190,s.k>.5?'6 × p² × (1 − p)²':`${Math.round(s.n)} ${Math.round(s.n)===1?'manier':'manieren'}`,{m:18,k:VAK})}));

  /* Getallenlijn 0..8: minstens 5. */
  zet('vd-knip',maak({naam:'Een rij getallen van 0 tot en met 8, geknipt tussen 4 en 5',hoog:176,scenes:[
    ['Acht pogingen, dus 0 tot en met 8 keer raak. Alle kansen samen zijn 1.',{m:0,k:0}],
    ['Minstens 5 is 5, 6, 7 en 8. Zet de schaar tussen 4 en 5, niet op de 5.',{m:1,k:0}],
    ['Haal het linkerstuk weg: 0 tot en met 4. Dus P(X ≥ 5) = 1 − P(X ≤ 4).',{m:1,k:1}]],
  teken:s=>rij(9,i=>{const x=36+36*i+(i>4?8:-8)*s.k,o=i<5?1-.7*s.k:1;return R(x-16,56,32,40,{k:s.m>.5&&i>4?2:1,o})+T(x,83,i,{m:18,o});})+(s.m>0?L(198,38,198,112,{k:ROOD,s:1,d:3,o:s.m})+T(198,32,'knip',{m:15,k:ROOD,o:s.m}):'')+T(180,154,s.k>.5?'1 − P(X ≤ 4)':s.m>.5?'minstens 5':'alles samen: 1',{m:18,k:VAK})}));

  /* Meer pogingen: absoluut breder, naar verhouding smaller. */
  uit.breed=[25,100,400].map(n=>[Math.sqrt(n)/2,100*Math.sqrt(n)/2/n]);
  zet('vd-breed',maak({naam:'Bij meer worpen wordt de spreiding naar verhouding kleiner',hoog:206,scenes:[
    ['25 keer een munt opgooien: gemiddeld 12,5 keer kop, met σ = 2,5. Dat is 10% van 25.',{n:0}],
    ['100 keer: vier keer zoveel worpen, maar σ wordt maar twee keer zo groot: 5. Dat is 5% van 100.',{n:1}],
    ['400 keer: σ = 10. Dat is nog maar 2,5%. Naar verhouding wordt de klok steeds smaller.',{n:2}]],
  teken:s=>{const n=25*4**s.n,sg=Math.sqrt(n)/2,p=sg/n;return klok(180,p*312,3/p,146,-1,1)+L(20,146,340,146)+T(24,166,'0%',{m:14,a:'start'})+T(180,166,'50% kop',{m:14})+T(336,166,'100%',{m:14,a:'end'})+T(180,196,Math.abs(s.n-Math.round(s.n))<.01?`${Math.round(n)} worpen: σ = ${kg(sg)}`:'meer worpen …',{m:17,k:VAK});}}));

  /* Mensen op lengte in rijen: de rijen vormen een klok. */
  uit.rijen=[1,3,5,6,5,3,1];
  zet('vd-mensen',maak({naam:'Mensen gaan op lengte in rijen staan en vormen een klokvorm',hoog:210,scenes:[
    ['Vierentwintig mensen staan door elkaar.',{u:0}],
    ['Ze gaan op lengte in rijen staan. In het midden, bij het gemiddelde, staan de meeste mensen.',{u:1}],
    ['Teken een vloeiende lijn langs de bovenkant: de klokvorm. Hele kleine en hele lange mensen zijn zeldzaam.',{u:1,l:1}]],
  teken:s=>{let t=0;const M=(x,y)=>C(x,y-10,4,{k:2,d:1.3})+R(x-5,y-6,10,12,{k:1,d:1.3});return L(24,176,336,176)+uit.rijen.map((n,k)=>rij(n,i=>{const j=t++,wx=40+(j*83)%285,wy=40+(j*59)%115;return M(tus(wx,72+36*k,s.u),tus(wy,166-23*i,s.u));})).join('')+(s.u>.9?T(72,196,'klein',{m:14})+T(180,196,'gemiddeld',{m:14})+T(288,196,'lang',{m:14}):'')+(s.l>0?lijnpad(Array.from({length:61},(_,i)=>{const z=-2.8+5.6*i/60;return [180+z*56,176-150*klokf(z)];}),{k:ROOD,d:4,o:s.l}):'');}}));

  /* Vuistregels: het vlak groeit van 1σ naar 2σ. */
  zet('vd-honderd',maak({naam:'Honderd stippen: 68 binnen één standaardafwijking, 95 binnen twee',hoog:210,scenes:[
    ['Denk aan 100 mensen. Ongeveer 68 daarvan zitten minder dan één σ van het gemiddelde.',{n:68}],
    ['Rek je dat op naar twee σ, dan horen er 95 bij.',{n:95}],
    ['Er blijven 5 over: ongeveer de helft is erg klein en de helft erg groot. Aan één kant is dat 2,5%.',{n:95,r:1}]],
  teken:s=>rij(100,i=>{const x=36+(i%20)*15.2,y=26+Math.floor(i/20)*22,k=i<68?2:i<95?1:3;return C(x,y,6,{k:i<s.n?k:s.r>.5?3:'#fff',d:1.2});})+[[2,'68: binnen 1σ',36],[1,'27: tussen 1σ en 2σ',180]].map(([k,t,x],i)=>i&&s.n<90?'':C(x,146,8,{k})+T(x+14,151,t,{m:14,a:'start'})).join('')+(s.r>.5?C(36,174,8,{k:3})+T(50,179,'5: verder weg',{m:14,a:'start'}):'')+T(230,202,s.r>.5?'5 : 2 = 2,5 per kant':`${Math.round(s.n)} van de 100`,{m:16,k:VAK})}));

  /* Twee toetsen: hetzelfde cijfer, andere z. */
  uit.z=[(8-6)/1,(8-6)/2];
  zet('vd-z',maak({naam:'Hetzelfde cijfer 8 bij een smalle en een brede klok',hoog:214,scenes:[
    ['Twee toetsen met gemiddeld een 6. Bij toets A is σ = 1, bij toets B is σ = 2.',{n:0}],
    ['Jij haalt een 8. Bij toets A zit je 2σ boven het gemiddelde: z = 2. Bijna niemand deed het beter.',{n:1}],
    ['Bij toets B is dezelfde 8 maar 1σ hoger: z = 1. Daar haalden meer mensen dat cijfer.',{n:2}]],
  teken:s=>{const D=(y,sg,t,a)=>klok(150,22*sg,72/Math.sqrt(sg),y,a>.5?2/sg:0,a>.5?3.3:0)+L(20,y,300,y)+L(194,y-50,194,y+4,{k:ROOD,s:1,o:a})+T(150,y+17,'6',{m:14})+T(194,y+17,'8',{m:14,k:ROOD,o:a})+T(18,y-52,t,{m:15,a:'start'})+T(348,y-24,`z = ${2/sg}`,{m:17,k:VAK,a:'end',o:a});return D(88,1,'toets A',klem(s.n))+D(190,2,'toets B',klem(s.n-1));}}));

  /* Terugrekenen: vlak vullen tot 0,90. */
  uit.vul=[1.2816,1.0364,.5244];
  zet('vd-vul',maak({naam:'Een klokvorm wordt van links gevuld tot 90 procent',hoog:206,scenes:[
    ['Vul de klok van links naar rechts, als een glas. Bij het gemiddelde is hij voor de helft vol: 0,50.',{z:0}],
    ['Ga door tot 0,90 gevuld is. Daar ligt de grens: rechts blijft 0,10 over.',{z:1.2816}],
    ['invNorm doet precies dit. Je geeft het gevulde deel, en krijgt de plek van de grens terug.',{z:1.2816,g:1}]],
  teken:s=>klok(180,46,120,150,-3.3,s.z)+L(24,150,336,150)+L(180+46*s.z,28,180+46*s.z,156,{k:ROOD,d:3,s:1})+T(s.z<.1?130:160,132,s.z<.1?'0,50':s.z>1.27?'0,90':'',{m:18})+(s.z>1.27?T(284,120,'0,10',{m:16,k:BRUIN}):'')+T(180+46*s.z,176,s.g>.5?'grens: z ≈ 1,28':s.z<.1?'gemiddelde':'',{m:16,k:ROOD})}));

  /* De staaf van 5 loopt van 4,5 tot 5,5. */
  zet('vd-staaf',maak({naam:'Een staaf bij 5 loopt van 4,5 tot 5,5',hoog:206,scenes:[
    ['Staven zijn hele getallen. De staaf van 5 is één breed: hij loopt van 4,5 tot 5,5.',{g:0}],
    ['Zet je de grens op 5, dan snijd je die staaf doormidden. De halve staaf valt weg.',{g:5}],
    ['Zet de grens op 5,5. Dan telt de hele staaf van 5 mee.',{g:5.5}]],
  teken:s=>{const X=v=>36+48*(v-2.5),h=[34,66,100,118,100,66];return h.map((q,i)=>{const v=i+2.5,x=X(v),br=s.g<1?0:klem(s.g-v)*48;return R(x,150-q,48,q,{k:s.g<1&&i===2?2:0,d:1.6})+(br>0?R(x,150-q,br,q,{k:2,d:1.2}):'')+T(x+24,170,i+3,{m:15});}).join('')+(s.g>1?L(X(s.g),26,X(s.g),156,{k:ROOD,d:3.5})+T(X(s.g)+8,30,`grens ${kg(s.g)}`,{m:15,k:ROOD,a:'start'}):T(X(4),30,'4,5 tot 5,5',{m:15,k:BRUIN}))+T(180,196,'P(X ≤ 5)',{m:16,k:VAK});}}));

  /* Een uur in steeds kleinere stukjes: van binomiaal naar Poisson. */
  uit.punten=[.13,.42,.78];
  zet('vd-uur',maak({naam:'Een uur met drie telefoontjes, verdeeld in steeds kleinere stukjes',hoog:190,scenes:[
    ['Een uur met drie telefoontjes, op willekeurige momenten.',{n:1}],
    ['Knip het uur in 12 stukjes. In elk stukje gebeurt iets, of niets. Dat lijkt op binomiaal.',{n:12}],
    ['Maak de stukjes steeds kleiner. Het aantal pogingen groeit, de kans per stukje krimpt. Het gemiddelde blijft 3.',{n:60}]],
  teken:s=>{const n=Math.round(s.n),b=320/n;return rij(n,i=>R(20+b*i,64,b,42,{k:n>1&&uit.punten.some(p=>Math.floor(p*n)===i)?2:0,d:n>25?.6:1.6}))+uit.punten.map(p=>C(20+320*p,50,8,{k:3})+L(20+320*p,58,20+320*p,64,{d:2})).join('')+T(20,128,'0 min',{m:14,a:'start'})+T(340,128,'60 min',{m:14,a:'end'})+T(180,168,n===1?'λ = 3 per uur':`${n} stukjes, gemiddeld 3 keer raak`,{m:17,k:VAK});}}));

  /* Geen geheugen: steeds hetzelfde deel valt af. */
  uit.over=[64,32,16,8];
  zet('vd-over',maak({naam:'Van 64 spelers valt bij elke worp de helft af',hoog:206,scenes:[
    ['64 spelers gooien een munt tot ze kop hebben. Iedereen wacht nog.',{n:0}],
    ['Na één worp heeft ongeveer de helft kop. Er wachten er nog 32.',{n:1}],
    ['Na de tweede worp wachten er nog 16. Weer is de helft klaar.',{n:2}],
    ['Zo gaat het door: steeds valt hetzelfde deel af. De munt weet niet hoe lang je al wacht.',{n:3}]],
  teken:s=>{const o=64/2**s.n;return rij(64,i=>C(36+(i%16)*19.2,30+Math.floor(i/16)*28,8,{k:i<o-.5?1:'#fff',d:1.2,o:i<o-.5?1:.35}))+T(180,160,`na ${Math.round(s.n)} ${Math.round(s.n)===1?'worp':'worpen'}`,{m:15,k:BRUIN})+T(180,190,`nog ${Math.round(o)} spelers wachten`,{m:18,k:VAK});}}));
  return uit;
})();
/* Wie tijdens het afspelen de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')&&typeof stopSpeel==='function')stopSpeel();});

const HULP={
  'verwachting':{
    snap:`<p>Zie de kansen als <b>gewichten</b> op een plank. De verwachtingswaarde is het punt waar de plank in evenwicht is.</p><div data-uh-anim="vd-balans"></div><p>De verwachtingswaarde hoeft zelf geen mogelijke uitkomst te zijn. Bij een dobbelsteen is hij 3,5.</p>`,
    voorkennis:[{naar:'kanslab/index.html',tekst:'Kans',waarom:'Daar oefen je kansen bij munten, dobbelstenen en vazen.'}]},
  'eerlijk':{
    snap:`<p>Stel dat iemand <b>alle loten</b> koopt. Wat krijgt die persoon dan terug?</p><div data-uh-anim="vd-pot"></div><p>Een spel met kansen is alleen eerlijk als al het geld weer terugkomt bij de spelers.</p>`},
  'spreiding':{
    snap:`<p>Je wilt weten hoe ver de waarden meestal van het gemiddelde liggen. Daarom maak je van elke afwijking een <b>vierkant</b>.</p><div data-uh-anim="vd-vierkant"></div><p>Bij een kansverdeling neem je het gemiddelde met de kansen: elk vierkant keer zijn kans.</p>`,
    meer:`<p>Er is een kortere formule voor de variantie: E(X²) − μ². Je neemt dus eerst het gemiddelde van de <b>kwadraten</b>. Daarna trek je het kwadraat van het gemiddelde eraf.</p><p>Bij de kapper: 0 × 0,4 + 1 × 0,3 + 4 × 0,2 + 9 × 0,1 = 2. Min 1² geeft weer variantie 1.</p>`},
  'optellen':{
    snap:`<p>Een zware appel wordt vaak goedgemaakt door een lichte. De spreiding van de som groeit daarom <b>langzamer</b> dan je denkt.</p><div data-uh-anim="vd-haaks"></div><p>Bij vier gelijke appels wordt σ dus twee keer zo groot, en niet vier keer.</p>`,
    meer:`<p>Dit werkt ook bij een <b>verschil</b>. Trek je twee onafhankelijke variabelen van elkaar af, dan tel je de varianties nog steeds op. Er komt immers onzekerheid bij.</p><p>Hangen twee variabelen met elkaar samen, dan klopt de regel niet meer. Denk aan de lengte van je linkerbeen en je rechterbeen: die wijken samen naar dezelfde kant af.</p>`},
  'binomiaal':{
    snap:`<p>Bereken eerst de kans op <b>één rijtje</b>. Tel daarna hoeveel zulke rijtjes er zijn.</p><div data-uh-anim="vd-rijtjes"></div><p>Je hoeft de rijtjes niet uit te schrijven. De knop nCr telt ze voor je.</p>`,
    voorkennis:[{naar:'tellen-en-kansregels.html',tekst:'Tellen en kansregels',waarom:'Daar leer je wat nCr telt en waarom de volgorde niet meedoet.'}]},
  'cumulatief':{
    snap:`<p>Schrijf de aantallen op een rij en <b>knip</b> die door. Zo zie je welk stuk weg moet.</p><div data-uh-anim="vd-knip"></div><p>Schrijf bij twijfel de getallen echt op. Dan zie je of de grens zelf meedoet.</p>`},
  'binomiaal-ev':{
    snap:`<p>Gooi je vaker, dan wordt σ groter. Maar <b>naar verhouding</b> wordt de spreiding juist kleiner.</p><div data-uh-anim="vd-breed"></div><p>Daarom ligt het percentage bij veel worpen dichter bij de echte kans.</p>`,
    meer:`<p>Waar komt σ = √(np(1 − p)) vandaan? Kijk naar <b>één</b> poging: 1 bij raak, 0 bij mis. Het gemiddelde is p.</p><p>De variantie is E(X²) − μ² = p − p² = p(1 − p). Bij n onafhankelijke pogingen tel je de varianties op: np(1 − p). Neem daarna de wortel.</p>`},
  'klokvorm':{
    snap:`<p>Laat een groep mensen <b>op lengte</b> in rijen staan. Dan zie je de klok vanzelf ontstaan.</p><div data-uh-anim="vd-mensen"></div><p>Niet alles is klokvormig. Inkomens bijvoorbeeld niet: enkele mensen verdienen heel veel meer dan de rest.</p>`},
  'vuistregels':{
    snap:`<p>Denk bij de klok aan <b>100 mensen</b>. Dan kun je de percentages gewoon tellen.</p><div data-uh-anim="vd-honderd"></div><p>De klok is symmetrisch. Van het gemiddelde tot één σ ligt dus de helft van 68%: 34%.</p>`},
  'normaal-kans':{
    snap:`<p>Is een 8 een hoog cijfer? Dat hangt af van de <b>spreiding</b>. De z-waarde houdt daar rekening mee.</p><div data-uh-anim="vd-z"></div><p>Een negatieve z betekent: onder het gemiddelde.</p>`,
    meer:`<p>Vroeger zocht je de kans op in een <b>tabel</b>. Die was er alleen voor de standaardnormale verdeling, met μ = 0 en σ = 1. Met de z-waarde maak je van elke normale verdeling die ene.</p><p>Er bestaat geen formule waarmee je de oppervlakte met gewone functies precies uitrekent. Ook je rekenmachine benadert hem.</p>`},
  'grens':{
    snap:`<p>Bij een kans weet je de grens en zoek je het vlak. Nu weet je het <b>vlak</b> en zoek je de grens.</p><div data-uh-anim="vd-vul"></div><p>Gaat het om de hoogste 10%? Reken dan eerst uit hoeveel er links ligt.</p>`},
  'benadering':{
    snap:`<p>Een staaf heeft een <b>breedte</b>. De klok meet oppervlakte, dus moet de hele staaf meedoen.</p><div data-uh-anim="vd-staaf"></div><p>Bij P(X ≥ 5) gaat het andersom: dan neem je 4,5 als grens.</p>`,
    meer:`<p>Wanneer mag je benaderen? Een veelgebruikte regel: np en n(1 − p) zijn allebei <b>minstens 10</b>. Anders is de verdeling te scheef. Sommige boeken nemen 5 als grens.</p><p>Dat de klok verschijnt, is geen toeval. Tel je veel onafhankelijke stukjes toeval op, dan wordt de som bijna normaal verdeeld. Dat heet de centrale limietstelling.</p>`},
  'poisson':{
    snap:`<p>Knip de tijd in kleine stukjes. In elk stukje gebeurt er <b>één</b> ding, of niets.</p><div data-uh-anim="vd-uur"></div><p>Let op de periode. Is het gemiddelde per uur gegeven, en gaat de vraag over twee uur? Verdubbel dan λ.</p>`,
    meer:`<p>Neem in de binomiale formule p = λ : n en maak n heel groot. Dan nadert (1 − λ : n)ⁿ naar <b>e<sup>−λ</sup></b>. Dat is de factor vooraan bij Poisson.</p><p>Bij Poisson zijn het gemiddelde en de variantie even groot. Is in je gegevens de variantie veel groter, dan komen de gebeurtenissen waarschijnlijk in groepjes.</p>`},
  'wachten':{
    snap:`<p>Bij elke poging valt <b>hetzelfde deel</b> af. Daarom worden de staven steeds met dezelfde factor kleiner.</p><div data-uh-anim="vd-over"></div><p>Raak bij poging 4 betekent dus: eerst drie keer mis, en dan raak.</p>`,
    meer:`<p>Wachten heeft hier <b>geen geheugen</b>. Heb je al 10 keer misgegooid, dan is de kans bij de volgende worp nog steeds even groot.</p><p>Bij de exponentiële verdeling geldt dat ook in echte tijd: P(T > s + t, als je weet dat T > s) = P(T > t). Een gloeilamp die slijt, voldoet daar dus niet aan.</p>`},
  'hypergeometrisch':{
    snap:`<p>Pak een rode bal uit een vaas met 4 rode en 6 witte. Daarna zijn er nog maar 3 rode van de 9. De kans is <b>veranderd</b>.</p><p>Neem nu een stad met 400.000 fietsers en 600.000 anderen. Eén persoon eruit halen merk je niet. Daar mag je dus binomiaal rekenen.</p>`,
    voorkennis:[{naar:'tellen-en-kansregels.html',tekst:'Tellen en kansregels',waarom:'Daar bereken je zo’n kans met combinaties.'}]},
  'fout-minstens':{geen:'fout en goed staan naast elkaar; de animatie staat bij Hoogstens en minstens'},
  'fout-sd':{geen:'fout en goed staan naast elkaar; de animatie staat bij Optellen en middelen'},
  'fout-precies':{
    snap:`<p>Denk aan een lat van precies 180 cm. Meet je nauwkeuriger, dan is hij misschien 180,0003 cm. <b>Exact</b> 180 komt nooit voor.</p><p>Daarom reken je bij een normale verdeling altijd met een stuk: van een grens tot een andere grens. Dan maakt het ook niet uit of je ≤ of &lt; schrijft.</p>`},
  vervolg:[
    {naar:'tellen-en-kansregels.html',tekst:'Tellen en kansregels',waarom:'Oefen combinaties en voorwaardelijke kansen.'},
    {naar:'statistieklab.html',tekst:'Statistiek',waarom:'Daar vat je echte gegevens samen met gemiddelde, mediaan en boxplot.'}]
};
