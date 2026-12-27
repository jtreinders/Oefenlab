/* Imaginaire getallen — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met zes animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en de geodriehoek uit meetinstrumenten.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
const IMAGANIM=(()=>{
  const {maak,zet,T,L,V,C,lijnpad,boog,pijl,pk,rij,klem,BRUIN,VAK,INKT}=globalThis.WisBeeld,WisMeet=globalThis.WisMeet;
  const uit={},ROOD='#c2410c',GRIJS='#d5dbe5';
  /* Een stuk van het vlak: m = grootte van een hokje, o = plek van 0. */
  const vlak=(o,m,[l,r,b,t])=>rij(r-l+1,k=>L(o[0]+m*(l+k),o[1]-m*b,o[0]+m*(l+k),o[1]-m*t,{k:GRIJS,d:1.2}))+rij(t-b+1,k=>L(o[0]+m*l,o[1]-m*(b+k),o[0]+m*r,o[1]-m*(b+k),{k:GRIJS,d:1.2}))+L(o[0]+m*l,o[1],o[0]+m*r,o[1],{d:2})+L(o[0],o[1]-m*b,o[0],o[1]-m*t,{d:2});

  /* Halverwege een halve draai: de pijl wijst naar een plek waar op de lijn geen getal staat. */
  zet('im-halverwege',maak({naam:'Een pijl van 0 naar 1 draait een halve slag en stopt halverwege',hoog:200,scenes:[
    ['Een pijl van 0 naar 1. Keer −1 moet hem naar −1 brengen.',{h:0}],
    ['Draai de pijl. Stop halverwege. Hier staat op de getallenlijn geen getal. Toch is de pijl ergens.',{h:90}],
    ['Draai verder. Je komt op −1 uit. Een draai kun je dus in stukjes doen.',{h:180}]],
  teken:(s,i)=>{const o=[180,150],m=100;return L(40,150,320,150)+[-1,0,1].map(k=>L(o[0]+m*k,144,o[0]+m*k,156)+T(o[0]+m*k,178,k<0?'−1':k)).join('')+(s.h>1?boog(...o,m,0,s.h,{k:BRUIN,d:2,s:1}):'')+pijl(...o,...pk(...o,m-2,s.h),{k:VAK,d:5})+(i===1&&s.h>88?T(180,34,'welk getal is dit?',{m:16,k:ROOD}):'');}}));

  /* Iemand van boven gezien draait half om, in twee gelijke stappen. */
  zet('im-omdraaien',maak({naam:'Iemand, van boven gezien, draait in twee gelijke stappen half om',hoog:200,scenes:[
    ['Dit ben jij, van boven gezien. Je kijkt naar rechts. Je wilt de andere kant op kijken.',{h:0}],
    ['Je mag alleen twee keer precies dezelfde draai maken. Dit is de eerste: een kwartslag.',{h:90}],
    ['Nog een keer dezelfde kwartslag. Nu kijk je naar links. Twee keer een kwart is een half.',{h:180}]],
  teken:s=>{const X=180,Y=108,n=pk(X,Y,36,s.h);return L(...pk(X,Y,48,s.h),...pk(X,Y,84,s.h),{k:VAK,d:4})+pijl(...pk(X,Y,48,s.h),...pk(X,Y,90,s.h),{k:VAK,d:4})+`<g transform="rotate(${(-s.h).toFixed(1)} ${X} ${Y})"><ellipse cx="${X}" cy="${Y}" rx="20" ry="46" fill="#7795e8" stroke="${INKT}" stroke-width="2"/></g>`+C(...n.map((v,k)=>([X,Y][k]*.28+v*.72)),6,{k:2})+C(X,Y,23,{k:2})+(s.h>2?boog(X,Y,66,0,Math.min(88,s.h),{k:BRUIN,d:3}):'')+(s.h>92?boog(X,Y,66,92,s.h,{k:ROOD,d:3}):'')+(s.h>88?T(252,52,'¼',{m:20,k:BRUIN}):'')+(s.h>178?T(108,52,'¼',{m:20,k:ROOD}):'');}}));

  /* Een schatkaart: −1 + 3i is 1 naar links en 3 omhoog. */
  zet('im-schat',maak({naam:'Op een schatkaart loop je van 0 eerst 1 naar links en dan 3 omhoog',hoog:220,scenes:[
    ['Een schatkaart. Je begint bij 0. De schat ligt op −1 + 3i.',{a:0,b:0}],
    ['Het gewone getal eerst: −1. Loop 1 naar links.',{a:-1}],
    ['Dan het getal met de i: 3i. Loop 3 omhoog. Hier graaf je.',{b:3}]],
  teken:s=>{const o=[190,182],m=46,p=(x,y)=>[o[0]+m*x,o[1]-m*y];return vlak(o,m,[-3,3,0,3])+[1,2,3].map(k=>T(o[0]+m*k,o[1]+22,k,{m:14})+T(o[0]+14,o[1]-m*k+5,k===1?'i':k+'i',{m:14})).join('')+T(...p(-1,-.48),'−1',{m:14})+(Math.abs(s.a)>.02?L(...p(0,0),...p(s.a,0),{k:ROOD,d:6}):'')+(s.b>.02?L(...p(-1,0),...p(-1,s.b),{k:VAK,d:6}):'')+(s.b>2.95?L(...p(-1.18,3.18),...p(-.82,2.82),{k:INKT,d:6})+L(...p(-1.18,2.82),...p(-.82,3.18),{k:INKT,d:6}):C(...p(s.a,s.b),9,{k:2}));}}));

  /* Het hoekje draait mee: 4 opzij wordt 4 omhoog, 1 omhoog wordt 1 naar links. */
  zet('im-hoekje',maak({naam:'Een hoekje van 4 naar rechts en 1 omhoog draait een kwartslag om 0',hoog:246,scenes:[
    ['4 + i: eerst 4 naar rechts (oranje), dan 1 omhoog (blauw).',{h:0}],
    ['Keer i draait alles een kwartslag. Het hele hoekje draait mee.',{h:90}],
    ['Rechts is nu omhoog geworden. En omhoog is naar links geworden. Daar komt de min vandaan: −1 + 4i.',{h:90}]],
  teken:(s,i)=>{const o=[130,216],m=46,d=(x,y)=>{const g=s.h*Math.PI/180,X=x*Math.cos(g)-y*Math.sin(g),Y=x*Math.sin(g)+y*Math.cos(g);return [o[0]+m*X,o[1]-m*Y];};return vlak(o,m,[-2,4,0,4])+L(...d(0,0),...d(4,1),{k:'#8a94a6',d:2,s:1})+L(...d(0,0),...d(4,0),{k:'#d9861a',d:7})+L(...d(4,0),...d(4,1),{k:VAK,d:7})+C(...d(4,1),8,{k:3})+(i===0?T(...d(2,-.42),'4 naar rechts',{m:15,k:BRUIN})+T(d(4,1)[0]-6,d(4,1)[1]-16,'4 + i',{m:17}):'')+(i===2?T(d(2,0)[0]+14,d(2,0)[1],'4 omhoog',{m:15,k:BRUIN,a:'start'})+T(58,20,'−1 + 4i',{m:17}):'');}}));

  /* 3 · (1 + i) = 3 + 3i: het punt zelf en zijn kwartslag optellen. */
  zet('im-optellen',maak({naam:'Een pijl van 3 en zijn kwartslag worden achter elkaar gelegd',hoog:226,scenes:[
    ['Neem het punt 3. Keer (1 + i) betekent: 1 keer het punt, plus i keer het punt.',{h:0,v:0,g:0}],
    ['i keer het punt is een kwartslag: 3i. Nu heb je twee pijlen.',{h:90}],
    ['Leg de tweede pijl achter de eerste. Je komt op 3 + 3i. Dat is schuin omhoog, en verder van 0 dan je begon.',{v:1}],
    ['Meet het na met de geodriehoek: de nul op 0, de lange kant op de lijn. De pijl ligt op 45°.',{g:1}]],
  teken:s=>{const o=[118,192],m=52,e=pk(0,0,3*m,s.h),v=[o[0]+3*m*s.v,o[1]];return vlak(o,m,[-1,4,0,3])+WisMeet.geodriehoek({x:o[0],y:o[1],rot:180,m:.44,o:s.g})+[1,2,3].map(k=>T(o[0]+m*k,o[1]+22,k,{m:14})).join('')+pijl(...o,o[0]+3*m,o[1],{k:'#d9861a',d:6})+(s.h>1?pijl(...v,v[0]+e[0],v[1]+e[1],{k:VAK,d:6}):'')+(s.v>.97?pijl(...o,o[0]+3*m,o[1]-3*m,{k:ROOD,d:4})+T(o[0]+3*m+12,o[1]-3*m+16,'3 + 3i',{m:17,a:'start'})+(s.g>.9?T(o[0]+3*m+12,o[1]-3*m+44,'45°',{m:22,k:ROOD,a:'start'}):''):'');}}));

  /* i³⁰: dertig kwartslagen in groepjes van vier. */
  uit.macht={n:30,vol:Math.floor(30/4),rest:30%4};
  zet('im-groepjes',maak({naam:'Dertig kwartslagen worden in groepjes van vier verdeeld; de volle groepjes vallen weg',hoog:216,scenes:[
    ['i³⁰: dat zijn 30 kwartslagen. Elk rondje hier is één kwartslag.',{g:0,w:0}],
    ['Maak groepjes van 4. Vier kwartslagen is een heel rondje: je staat weer op je begin.',{g:1}],
    ['Streep de volle groepjes weg. Er blijven 2 kwartslagen over. Alleen die tellen.',{w:1}]],
  teken:s=>{const plek=k=>{const r=Math.floor(k/10),a=[36+32*(k%10),56+44*r],q=Math.floor(k/4),b=[48+(q%4)*82+(k%2)*28,44+Math.floor(q/4)*86+Math.floor(k%4/2)*28];return a.map((v,j)=>v+(b[j]-v)*s.g);};
    return rij(7,q=>{const x=34+(q%4)*82,y=30+Math.floor(q/4)*86;return s.g>.9?V([[x,y],[x+56,y],[x+56,y+56],[x,y+56]],{k:'#fff',d:2,o:1-.6*s.w}):'';})+rij(30,k=>C(...plek(k),10,{k:k<28?1:2,o:k<28?1-.72*s.w:1}))+rij(7,q=>{const x=34+(q%4)*82,y=30+Math.floor(q/4)*86;return s.w>.02?L(x-3,y+59,x-3+62*s.w,y+59-62*s.w,{k:ROOD,d:3}):'';})+(s.w>.9?T(312,186,'rest 2',{m:16,k:ROOD}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'keer-2':{geen:'het beeld laat de lijn uitrekken; één duidelijke regel'},
  'keer-half':{geen:'zelfde idee als Keer 2, de andere kant op'},
  'keer-min-1':{
    snap:`<p>Waarom <b>draaien</b>? Je kunt de lijn toch ook spiegelen? Dat klopt: het resultaat is hetzelfde. Maar een draai kun je in stukjes verdelen. Dat hebben we straks nodig.</p><div data-uh-anim="im-halverwege"></div>`},
  'wat-keer':{
    snap:`<p>Met gewone getallen lukt het niet. 1 × 1 = 1. En (−1) × (−1) is <b>ook</b> 1. Denk daarom aan draaien. Sta op en probeer het zelf.</p><div data-uh-anim="im-omdraaien"></div>`,
    voorkennis:[{naar:'../rekenen/negatieve-getallen.html',tekst:'Negatieve getallen',waarom:'Daar zie je waarom min keer min plus is.'}]},
  'kwartslag-i':{geen:'het beeld laat de kwartslag zien; de hulp staat bij de stap ervoor'},
  'i-kwadraat':{geen:'het beeld toont de twee kwartslagen; verder noemt de stap alleen een naam'},
  'elk-punt':{geen:'benoemt de twee richtingen; de hulp staat bij Het getal a + bi'},
  'a-plus-bi':{
    snap:`<p>3 + 2i ziet eruit als een som die nog niet af is. Maar het is <b>één plek</b>. De twee delen kun je niet bij elkaar tellen, net als stappen naar links en stappen omhoog.</p><div data-uh-anim="im-schat"></div>`},
  'keer-i-punt':{
    snap:`<p>Waar komt opeens die <b>min</b> vandaan? Kijk wat er met de twee stukjes van de route gebeurt als je draait. Neem 4 + i.</p><div data-uh-anim="im-hoekje"></div><p>Zo zie je hetzelfde als in de som met i² = −1.</p>`},
  'keer-1-plus-i':{
    snap:`<p>Splits het op. Keer (1 + i) is <b>keer 1</b> en <b>keer i</b>, en die twee tel je op. Neem het punt 3.</p><div data-uh-anim="im-optellen"></div><p>Zo kun je elk punt keer (1 + i) doen.</p>`,
    voorkennis:[{stap:'keer-i-punt',tekst:'Keer i draait elk punt',waarom:'Daar zie je wat keer i doet.'}]},
  'nog-een-keer':{geen:'rekent de vorige stap nog een keer na en vergelijkt met het beeld'},
  'rekken-draaien':{geen:'noemt per soort getal wat het doet; het beeld toont draaien en rekken tegelijk'},
  'vier-kwartslagen':{geen:'het beeld loopt de vier kwartslagen langs'},
  'grote-macht':{
    snap:`<p>Je hoeft niet 30 keer te draaien. Na elke <b>vier</b> kwartslagen sta je weer op je begin. Kijk dus alleen naar wat er overblijft.</p><div data-uh-anim="im-groepjes"></div><p class="uh-som">30 = 7 × 4 + 2, dus i³⁰ = i²</p>`},
  vervolg:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar tel je op, vermenigvuldig je en deel je met a + bi. Dit is stof voor vwo wiskunde D.'}]
};
