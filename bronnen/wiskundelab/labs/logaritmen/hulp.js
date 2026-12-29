/* Logaritmen en het getal e — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). */
const LOGANIM=(()=>{
  const {maak,zet,T,L,V,R,C,rij,nl,klem,lijnpad,pijl,mens,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ORANJE='#b45309',l2=Math.log2,l10=Math.log10;

  /* Papier vouwen: elke vouw verdubbelt het aantal lagen. 8 lagen = 3 keer vouwen. */
  zet('lo-vouw',maak({naam:'Een vel papier wordt drie keer dubbelgevouwen: 1, 2, 4 en 8 lagen',hoog:216,scenes:[
    ['Je hebt een vel papier: 1 laag. Hoe vaak moet je vouwen voor 8 lagen?',{v:0}],
    ['Vouw één keer dubbel: 2 lagen.',{v:1}],
    ['Vouw nog een keer: 4 lagen.',{v:2}],
    ['Vouw een derde keer: 8 lagen. Je vouwde 3 keer. Dus de logaritme met grondtal 2 van 8 is 3.',{v:3}]],
  teken:(s,i)=>{const b=280/2**s.v,n=2**i,h=n*9,y=150;return rij(n,k=>R(40,y-9*(k+1),b,8,{k:k%2?'licht':1,d:1.5}))+L(24,y+3,336,y+3,{d:2})
    +T(40,186,`${i} keer vouwen`,{m:17,a:'start',k:ORANJE})+T(336,186,`${n} ${n===1?'laag':'lagen'}`,{m:17,a:'end',k:VAK})+T(180,30,`2${['⁰','¹','²','³'][i]} = ${n}`,{m:22});}}));

  /* Halveren: van 1 naar 1/8 in drie stappen terug. */
  zet('lo-taart',maak({naam:'Een reep chocola wordt drie keer gehalveerd tot een achtste',hoog:200,scenes:[
    ['Een hele reep: 1. Dat is 2 tot de macht 0.',{b:1}],
    ['Halveer: 1/2. Je gaat één stap terug: exponent −1.',{b:.5}],
    ['Halveer weer: 1/4. Exponent −2.',{b:.25}],
    ['Nog een keer: 1/8. Exponent −3. Een breuk geeft dus een negatieve logaritme.',{b:.125}]],
  teken:(s,i)=>R(40,60,280,60,{k:'#fff',s:1,d:1.5})+R(40,60,280*s.b,60,{k:'#a9744f'})+rij(8,k=>k&&k/8<s.b-.01?L(40+35*k,60,40+35*k,120,{k:'#6b4226',d:1.5}):'')+T(40,42,['1','1/2','1/4','1/8'][i],{m:22,a:'start'})+T(180,164,`exponent ${['0','−1','−2','−3'][i]}`,{m:20,k:VAK})}));

  /* Punt (3, 8) klapt over de lijn y = x naar (8, 3). */
  zet('lo-spiegel',maak({naam:'Punt drie acht op de grafiek van twee tot de macht x klapt over de lijn y is x naar acht drie',hoog:290,scenes:[
    ['Op y = 2ˣ ligt het punt (3, 8). Lees: na 3 stappen heb je 8.',{u:0,g:0}],
    ['Teken de lijn y = x. Vouw het papier langs die lijn.',{u:0,g:0}],
    ['Het punt komt op (8, 3). Lees nu: voor 8 heb je 3 stappen nodig. Dat is de logaritme.',{u:1,g:0}],
    ['Doe dit met alle punten. Zo krijg je de grafiek van de logaritme.',{u:1,g:1}]],
  teken:(s,i)=>{const S=stelsel({x:[-1,9],y:[-1,9],l:60,w:240,h:240,b:20}),x=3+5*s.u,y=8-5*s.u;
    return S.raster({xs:[3,8],ys:[3,8]})+S.graf(z=>2**z,{k:VAK})+(i>0?L(...S.P(-1,-1),...S.P(9,9),{k:'#4b5563',d:1.8,s:1}):'')+(s.g>0?S.graf(z=>z>0?l2(z):NaN,{k:ORANJE,o:s.g},.5,9):'')+(i>1?L(...S.P(3,8),...S.P(x,y),{k:BRUIN,d:1.8,s:1}):'')+C(...S.P(x,y),7,{k:2})+T(S.X(x)+(s.u>.5?-6:12),S.Y(y)+(s.u>.5?26:-10),s.u>.99?'(8, 3)':s.u<.01?'(3, 8)':'',{m:16,a:s.u>.5?'middle':'start'});}}));

  /* Rekenliniaal: stroken met lengte log. 2 en 4 samen 8. */
  const strook=(x,y,w,t,k,o)=>R(x,y,w,32,{k,o})+T(x+w/2,y+22,t,{m:16,o});
  zet('lo-liniaal',maak({naam:'Een strook van 0 tot 2 en een strook van 0 tot 4 op een logaritmische liniaal, achter elkaar komen ze bij 8',hoog:206,scenes:[
    ['Op deze liniaal staat elk getal op afstand log. Van 1 naar 2 is even ver als van 2 naar 4 en van 4 naar 8.',{a:0,b:0}],
    ['Leg een strook van 1 tot 2. Lengte: 1 stap van keer 2.',{a:1}],
    ['Leg er een strook van 1 tot 4 achter. Lengte: 2 stappen van keer 2.',{b:1}],
    ['Je komt uit bij 8. De lengtes tel je op: 1 + 2 = 3. De getallen vermenigvuldig je: 2 · 4 = 8.',{b:1}]],
  teken:(s,i)=>{const X=w=>36+l2(w)*72;return L(30,130,340,130,{d:2.5})+[1,2,4,8,16].map(w=>L(X(w),122,X(w),138)+T(X(w),160,w,{m:17,k:i===3&&w===8?ORANJE:INKT})).join('')
    +(s.a>0?strook(X(1),84,72,'× 2',1,s.a):'')+(s.b>0?strook(X(2),84-30*(1-s.b),144,'× 4',2,s.b):'')+(i===3?T(180,48,'log(2) + log(4) = log(8)',{m:17,k:VAK}):'')+T(180,194,'afstand = logaritme',{m:14});}}));

  /* Terugdraaien: 20 = 2 · 2 · 2 · 2 · 1,25; tussen 4 en 5 stappen. */
  zet('lo-tussen',maak({naam:'Verdubbelen vanaf 1: na 4 stappen 16, na 5 stappen 32; 20 ligt daartussen',hoog:236,scenes:[
    ['Je zoekt: 2 tot welke macht is 20? Begin bij 1 en doe steeds keer 2.',{n:0}],
    ['Na 4 stappen heb je 16. Dat is te weinig.',{n:4}],
    ['Na 5 stappen heb je 32. Dat is te veel.',{n:5}],
    ['20 ligt ertussen. De exponent is dus 4 en nog iets. De rekenmachine geeft 4,32.',{n:5}]],
  teken:(s,i)=>{const y0=196,X=k=>52+54*k,h=v=>v*4.6;return L(26,y0,344,y0,{d:2})+rij(6,k=>s.n>=k-.02?R(X(k)-18,y0-h(2**k),36,h(2**k),{k:i===3?'licht':1})+T(X(k)-(i===3&&k===4?9:0),y0-h(2**k)-7,2**k,{m:15}):'')+rij(6,k=>T(X(k),y0+20,k,{m:15}))+(i===3?L(26,y0-h(20),344,y0-h(20),{k:ORANJE,s:1})+T(30,y0-h(20)-8,'20',{m:18,k:ORANJE,a:'start'})+C(X(4.32),y0-h(20),6,{k:2})+L(X(4.32),y0-h(20),X(4.32),y0,{k:ORANJE,s:1}):'');}}));

  /* Medicijn: 100 → 50 → 25 → 12,5, elke 4 uur de helft. */
  zet('lo-half',maak({naam:'Een glas met 100 milligram medicijn; elke 4 uur is de helft over',hoog:220,scenes:[
    ['Een glas stelt je bloed voor. Er zit 100 mg medicijn in.',{h:100}],
    ['Na 4 uur is de helft weg: nog 50 mg.',{h:50}],
    ['Weer 4 uur later is dáár de helft van weg: nog 25 mg. Niet 0!',{h:25}],
    ['Na 12 uur is er 12,5 mg over. Elke 4 uur halveert het. De halveringstijd is 4 uur.',{h:12.5}]],
  teken:(s,i)=>{const h=s.h*1.4;return R(60,186-h,110,h,{k:1,r:false})+lijnpad([[60,30],[60,186],[170,186],[170,30]],{d:4})+[100,50,25,12.5].slice(0,i+1).map(v=>L(170,186-v*1.4,182,186-v*1.4,{d:2})).join('')+T(200,186-100*1.4+5,'100 mg',{m:15,a:'start'})+(i>0?T(200,121,'50 mg',{m:15,a:'start'}):'')+(i>1?T(200,156,'25 mg',{m:15,a:'start'}):'')+(i>2?T(200,178,'12,5 mg',{m:15,a:'start'}):'')+T(115,210,`na ${4*i} uur`,{m:16,k:ORANJE});}}));

  /* Een gewone as rekt uit tot een logaritmische as. */
  zet('lo-rek',maak({naam:'De getallen 1, 10, 100 en 1000 op een gewone as schuiven naar een logaritmische as',hoog:190,scenes:[
    ['Zet 1, 10, 100 en 1000 op een gewone as. De eerste drie kruipen op elkaar.',{u:0}],
    ['Denk aan een elastiek. Rek de linkerkant uit en duw de rechterkant in elkaar.',{u:1}],
    ['Nu is de afstand steeds gelijk. Eén stap opzij betekent: keer 10.',{u:1}]],
  teken:(s,i)=>{const X=w=>36+288*((1-s.u)*w/1000+s.u*l10(w)/3),W=[1,10,100,1000],y=100,k=[INKT,VAK,ORANJE,INKT];return L(24,y,342,y,{d:3})+W.map((w,j)=>C(X(w),y,6,{k:['#fff',1,2,3][j]})).join('')
    +(s.u<.3?T(30,64,'1, 10 en 100',{m:15,a:'start'})+T(324,64,'1000',{m:16}):s.u>.95?W.map((w,j)=>T(X(w),y+32,w,{m:16,k:k[j]})).join(''):'')+(i===2?rij(3,j=>pijl(X(W[j])+10,66,X(W[j+1])-10,66)+T((X(W[j])+X(W[j+1]))/2,54,'× 10',{m:15,k:BRUIN})):'');}}));

  /* Tien zangers: intensiteit keer 10, maar 60 dB wordt 70 dB. */
  zet('lo-koor',maak({naam:'Eén zanger geeft 60 decibel, tien zangers samen 70 decibel',hoog:216,scenes:[
    ['Eén zanger. Je meet 60 dB.',{n:1,m:60}],
    ['Er komen negen zangers bij. Er is nu 10 keer zo veel geluidsenergie.',{n:10,m:60}],
    ['De meter gaat maar 10 dB omhoog: van 60 naar 70 dB. Keer 10 wordt plus 10.',{m:70}]],
  teken:s=>rij(10,k=>s.n>=k+.9?mens(36+(k%5)*42,92+Math.floor(k/5)*48,k?2:1):'')+R(268,30,44,150,{k:'#fff'})+R(268,180-s.m*1.5,44,s.m*1.5,{k:1})+T(290,202,`${Math.round(s.m)} dB`,{m:18,k:VAK})+[0,50,100].map(v=>L(312,180-v*1.5,320,180-v*1.5,{d:1.5})+T(324,185-v*1.5,v,{m:14,a:'start'})).join('')+T(120,190,`energie: ${s.n>9.5?10:1} ×`,{m:17})}));

  /* Rente op rente: 1 × 100%, 2 × 50%, 4 × 25%. */
  zet('lo-rente',maak({naam:'Een euro met honderd procent rente, in één keer, in twee keer en in vier keer bijgeschreven',hoog:236,scenes:[
    ['Je hebt € 1. In één keer 100% rente erbij: € 2.',{n:1}],
    ['In twee keer 50%: eerst € 1,50. De tweede keer krijg je ook rente over de rente: € 2,25.',{n:2}],
    ['In vier keer 25%: € 2,44. De rente over de rente telt vaker mee.',{n:3}],
    ['Maar de deeltjes worden ook steeds kleiner. Daarom kom je nooit boven e ≈ € 2,72.',{n:3}]],
  teken:(s,i)=>{const y0=206,H=v=>v*62,st=[[1,2],[1,1.5,2.25],[1,1.25,1.5625,1.953,2.441]];
    return L(24,y0,344,y0,{d:2})+st.map((r,j)=>s.n<j+.6?'':r.map((v,k)=>{const b=84/r.length,x=34+j*106;return R(x+k*b,y0-H(v),b-3,H(1),{k:1,d:1.2})+(v>1?R(x+k*b,y0-H(v),b-3,H(v)-H(1),{k:2,d:1.2})+R(x+k*b,y0-H(1),b-3,H(1),{k:1,d:1.2}):'');}).join('')+T(34+j*106+42,y0-H(r.at(-1))-8,i===3&&j===2?'':'€ '+nl(r.at(-1),2),{m:15})+T(34+j*106+42,y0+20,['1 keer','2 keer','4 keer'][j],{m:15})).join('')+(i===3?L(24,y0-H(Math.E),344,y0-H(Math.E),{k:ORANJE,s:1})+T(30,y0-H(Math.E)-8,'e ≈ 2,72',{m:16,k:ORANJE,a:'start'}):'');}}));

  /* Bij eˣ is de helling even groot als de hoogte. */
  zet('lo-helling',maak({naam:'Een raaklijn schuift langs de grafiek van e tot de macht x; de helling is steeds gelijk aan de hoogte',hoog:260,scenes:[
    ['De grafiek van eˣ. Bij x = 0 is de hoogte 1. De raaklijn gaat 1 omhoog per stap opzij.',{x:0}],
    ['Bij x = 1 is de hoogte 2,72. De raaklijn gaat 2,72 omhoog per stap.',{x:1}],
    ['Bij x = 1,5 is de hoogte 4,48. De helling is ook 4,48. Hoe hoger, hoe steiler.',{x:1.5}]],
  teken:s=>{const S=stelsel({x:[-2,3],y:[0,8],h:210,b:24}),h=Math.exp(s.x);return S.raster({xs:[1,2],ys:[1,4,8]})+S.graf(Math.exp,{k:VAK})+S.graf(x=>h+h*(x-s.x),{k:ORANJE,d:2.5})+L(S.X(s.x),S.Y(0),S.X(s.x),S.Y(h),{k:VAK,s:1})+C(S.X(s.x),S.Y(h),6,{k:2})+T(56,56,`hoogte ${nl(h,2)}`,{m:16,k:VAK,a:'start'})+T(56,80,`helling ${nl(h,2)}`,{m:16,k:ORANJE,a:'start'});}}));

  /* Verdubbelen op gewoon papier wordt een trap met gelijke treden op logaritmisch papier. */
  zet('lo-recht',maak({naam:'Punten 1, 2, 4, 8, 16 op een gewone as buigen omhoog; op een logaritmische as liggen ze op een rechte lijn',hoog:236,scenes:[
    ['Steeds keer 2: 1, 2, 4, 8, 16. Op een gewone as worden de stappen omhoog steeds groter.',{u:0}],
    ['Maak de verticale as logaritmisch. De hoge punten zakken, de lage gaan omhoog.',{u:1}],
    ['Nu is elke stap keer 2 even hoog. Gelijke treden liggen op een rechte lijn.',{u:1}]],
  teken:(s,i)=>{const X=t=>60+62*t,Y=v=>200-170*((1-s.u)*v/16+s.u*l2(v)/4),p=[0,1,2,3,4].map(t=>[X(t),Y(2**t)]);return L(50,206,340,206,{d:2})+L(50,20,50,206,{d:2})+(s.u>.95?[1,2,4,8,16]:s.u<.05?[4,8,16]:[]).map(v=>L(46,Y(v),54,Y(v),{d:2})+T(40,Y(v)+5,v,{m:14,a:'end'})).join('')+lijnpad(Array.from({length:41},(_,k)=>[X(k/10),Y(2**(k/10))]),{k:VAK,d:3})+(i===2?rij(4,t=>lijnpad([p[t],[p[t+1][0],p[t][1]],p[t+1]],{k:ORANJE,d:2})):'')+p.map(q=>C(...q,6,{k:2})).join('')+T(336,228,'t',{m:15});}}));

  /* Fout: log van een som. 4 + 4 = 8 ligt één stap verder dan 4, niet twee. */
  zet('lo-som',maak({naam:'Op een logaritmische liniaal is 4 plus 4 één stap verder dan 4, en 4 keer 4 twee stappen verder',hoog:196,scenes:[
    ['Hier staat 4. Dat is 2 stappen van keer 2.',{p:4,f:0}],
    ['Tel er 4 bij op: 8. Dat is maar 1 stap verder. Samen 3 stappen.',{p:8,f:0}],
    ['Vermenigvuldig met 4: 16. Dat zijn 2 stappen verder. Samen 4 stappen. Alleen dan tel je de logaritmen op.',{p:16,f:1}]],
  teken:(s,i)=>{const X=w=>36+l2(w)*72;return L(30,110,340,110,{d:2.5})+[1,2,4,8,16].map((w,k)=>L(X(w),102,X(w),118)+T(X(w),138,w,{m:17})+T(X(w),162,k,{m:15,k:BRUIN})).join('')+T(180,186,'onder: aantal stappen van keer 2',{m:14,k:BRUIN})+(i>0?pijl(X(4),82,X(s.p),82,{k:VAK})+T((X(4)+X(s.p))/2,68,i===1?'+ 4':'× 4',{m:17,k:VAK}):'')+C(X(4),110,7,{k:1})+(i>0?C(X(s.p),110,7,{k:2}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'betekenis':{
    snap:`<p>Een logaritme telt <b>hoe vaak je iets doet</b>. Vouw een vel papier steeds dubbel. Hoe vaak moet je vouwen voor 8 lagen? Dat aantal is de logaritme.</p><div data-uh-anim="lo-vouw"></div><p>De vraag "hoeveel lagen na 3 keer vouwen?" is een macht. De omgekeerde vraag is een logaritme.</p>`,
    voorkennis:[{naar:'letterslab.html',tekst:'Rekenen met letters',waarom:'Daar oefen je het rekenen met machten.'}]},
  'bijzonder':{
    snap:`<p>Hoe kan een exponent negatief zijn? Ga de andere kant op. Vooruit is keer 2. <b>Terug is delen door 2</b>. Breek een reep chocola steeds doormidden.</p><div data-uh-anim="lo-taart"></div><p>Bij een getal tussen 0 en 1 is de logaritme met grondtal 2 dus negatief.</p>`},
  'tien':{
    snap:`<p>log telt hoe vaak je keer 10 doet. Bij een rond getal tel je de nullen: 1000 heeft er 3. Voor een ander grondtal deel je twee logaritmen. Deze animatie laat zien waarom er 4 komma iets uitkomt.</p><div data-uh-anim="lo-tussen"></div>`,
    meer:`<p>Waarom mag je delen? Noem x de logaritme met grondtal 2 van 20. Dan is 2ˣ = 20. Neem links en rechts log: log(2ˣ) = log(20). Links haal je x naar voren: x · log(2) = log(20). Deel door log(2) en je hebt de formule. Met elk ander grondtal gaat het net zo.</p>`},
  'spiegelbeeld':{
    snap:`<p>Bij 2ˣ vraag je: ik doe 3 stappen, waar kom ik uit? Bij de logaritme vraag je: ik wil bij 8 uitkomen, <b>hoeveel stappen</b> zijn dat? Invoer en uitkomst ruilen van plaats. In de grafiek vouw je dan het papier dubbel.</p><div data-uh-anim="lo-spiegel"></div>`},
  'kenmerken':{
    snap:`<p>Probeer maar: 2 tot welke macht is −4? Ook met een negatieve exponent krijg je een positief getal: 2⁻² = 1/4. Je komt <b>nooit op 0 of eronder</b>. Daarom kun je van 0 of een negatief getal geen logaritme nemen.</p><p>Links bij 0 zijn de getallen heel klein. Dan is de exponent heel ver onder nul. De grafiek duikt daar omlaag langs de lijn x = 0.</p>`},
  'optellen':{
    snap:`<p>Vroeger rekenden mensen met een <b>rekenliniaal</b>. Je legde twee stroken achter elkaar om te vermenigvuldigen. Dat werkt, omdat de lengtes logaritmen zijn. Kijk maar wat er gebeurt met 2 en 4.</p><div data-uh-anim="lo-liniaal"></div>`,
    meer:`<p>Je kunt de regel bewijzen. Noem p de logaritme van a en q de logaritme van b, met grondtal g. Dan is a = gᵖ en b = g<sup>q</sup>. Dus a · b = gᵖ · g<sup>q</sup> = g<sup>p + q</sup>. De exponent bij a · b is p + q. En dat is precies de som van de twee logaritmen.</p>`},
  'aftrekken':{geen:'dezelfde gedachte als bij optellen; de hulp met de rekenliniaal staat daar'},
  'machtregel':{
    snap:`<p>2 keer dezelfde strook is de strook en nog een keer de strook. Dus 2 · log(5) = log(5) + log(5). Met de vorige regel wordt dat log(5 · 5) = log(25). Het getal 2 wordt zo een <b>exponent</b>: 5².</p><p>Bij 3 · log(5) krijg je log(5 · 5 · 5) = log(125).</p>`},
  'exp-verg':{
    snap:`<p>Bij 2ˣ = 20 komt x niet mooi uit. <b>Schat eerst</b> tussen welke hele getallen hij ligt. Dan weet je of het antwoord van je rekenmachine kan kloppen.</p><div data-uh-anim="lo-tussen"></div>`,
    voorkennis:[{naar:'groeilab.html',tekst:'Groei',waarom:'Daar komen formules met een groeifactor vandaan.'}]},
  'log-verg':{
    snap:`<p>Lees de vergelijking hardop: 3 tot de macht <b>2</b> is het getal tussen de haakjes. Dat getal is dus 9. Leg je hand op wat er tussen de haakjes staat: hand = 9. Haal je hand weg: x − 2 = 9. Dan is x = 11.</p>`},
  'verdubbel':{
    snap:`<p>Veel leerlingen denken: na twee keer halveren is alles weg. Dat klopt niet. De helft gaat steeds over <b>wat er nog is</b>.</p><div data-uh-anim="lo-half"></div><p>Daarom maakt de beginhoeveelheid niet uit. Je lost alleen gᵀ = 0,5 op.</p>`,
    meer:`<p>Voor een snelle schatting bij groei bestaat de <b>regel van 70</b>. Deel 70 door het percentage. Bij 5% per jaar is dat 70 : 5 = 14 jaar. Precies is het 14,2 jaar. De regel werkt goed bij kleine percentages. Hij komt van ln(2) ≈ 0,69.</p>`},
  'schaal':{
    snap:`<p>Op een gewone as passen 1 en 1000 slecht samen. Je rekt daarom het begin uit als een <b>elastiek</b>.</p><div data-uh-anim="lo-rek"></div><p>Let op bij aflezen: het midden tussen 10 en 100 is niet 55, maar ongeveer 32. Daar ben je op een halve stap van keer 10.</p>`},
  'ph-db':{
    snap:`<p>Tien zangers klinken niet tien keer zo hard op de decibelmeter. De meter telt <b>hoe vaak keer 10</b> er in de geluidsenergie zit. Eén keer is 10 dB erbij.</p><div data-uh-anim="lo-koor"></div>`,
    meer:`<p>Ook de sterkte van een <b>aardbeving</b> staat op een logaritmische schaal. Eén magnitude hoger betekent dat de grond ongeveer 10 keer zo ver uitwijkt. De energie die vrijkomt, is dan zelfs ongeveer 32 keer zo groot. Een beving van 7 geeft dus ongeveer 1000 keer zo veel energie als een beving van 5.</p>`},
  'e-rente':{
    snap:`<p>Waarom krijg je meer als je de rente opdeelt? Omdat je dan <b>rente over de rente</b> krijgt. Oranje is het geld dat erbij kwam. Kijk wat er gebeurt als je vaker een kleiner deel krijgt.</p><div data-uh-anim="lo-rente"></div>`},
  'ln':{
    snap:`<p>ln is geen nieuwe bewerking. Het is een gewone logaritme met een vreemd grondtal: e. De vraag blijft: <b>e tot welke macht is dit getal?</b> Zo is ln(e³) = 3. En ln(1) = 0, want e⁰ = 1. Omdat e ongeveer 2,72 is, ligt ln(10) tussen 2 en 3.</p>`,
    meer:`<p>Waarom juist e? De grafiek van eˣ heeft iets bijzonders. In elk punt is de <b>helling even groot als de hoogte</b>. Bij 2ˣ is de helling kleiner dan de hoogte, bij 3ˣ groter. Alleen bij e is het precies gelijk.</p><div data-uh-anim="lo-helling"></div>`},
  'papier':{
    snap:`<p>Hoe wordt een kromme lijn opeens recht? Kijk naar de <b>treden</b> van de trap.</p><div data-uh-anim="lo-recht"></div><p>Zo zie je meteen of meetpunten bij exponentiële groei horen: liggen ze op een rechte lijn, dan klopt het.</p>`},
  'fout-som':{
    snap:`<p>Kijk op de liniaal hoe ver je opschuift. <b>4 erbij</b> is hier een kleinere stap dan <b>keer 4</b>. Alleen bij keer tel je de logaritmen bij elkaar op.</p><div data-uh-anim="lo-som"></div>`},
  'fout-deling':{geen:'fout en goed staan naast elkaar; de uitleg van de deling staat bij log op de rekenmachine'},
  'fout-controle':{geen:'fout en goed staan naast elkaar; waarom de log niet bestaat, staat bij Domein en asymptoot'},
  vervolg: [
    { naar: '../natuurkunde/geluidlab.html', tekst: 'Geluid', waarom: 'De decibelschaal is een logaritmische schaal. Daar meet je ermee.' },
    { naar: '../scheikunde/zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'De pH is een logaritme. Daar meet je hoe zuur een oplossing is.' }
  ]
};
