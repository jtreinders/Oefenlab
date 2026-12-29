/* Ongelijkheden — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met vijf animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const ONGELIJKANIM=(()=>{
  const {maak,zet,T,L,C,rij,nl,klem,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GROEN='#17703f',GRIJS='#8a94a6';
  const stip=(S,x,y,k=ROOD)=>C(S.X(x),S.Y(y),6,{k,r:'#fff'});
  /* Een getallenlijn van a tot b op hoogte y; X(v) geeft de plek van een getal. */
  const lijn=(a,b,y,stap=1)=>{const X=v=>30+300*(v-a)/(b-a);return {X,svg:L(20,y,340,y,{d:2.5})+rij(Math.round((b-a)/stap)+1,k=>{const v=a+k*stap;return L(X(v),y-6,X(v),y+6,{d:2})+T(X(v),y+26,nl(v),{m:14});})};};

  /* 2 < 5 wordt na vermenigvuldigen met −1: −2 > −5. De getallen spiegelen in 0. */
  uit.spiegel={a:2,b:5,keer:-1};
  zet('on-spiegel',maak({naam:'De getallen 2 en 5 springen op de getallenlijn naar −2 en −5; hun volgorde draait om',hoog:180,scenes:[
    ['Op de getallenlijn ligt 2 links van 5. Dus 2 < 5.',{f:1}],
    ['Vermenigvuldig allebei met −1. Elk getal springt naar de andere kant van de 0.',{f:-1}],
    ['Nu ligt −5 links van −2. De volgorde is omgedraaid: −2 > −5. Daarom klapt het teken om.',{f:-1}]],
  teken:(s,i,u)=>{const G=lijn(-6,6,116,2),h=44*(1-s.f*s.f);
    return G.svg+L(G.X(0),96,G.X(0),136,{k:GRIJS,s:1,d:2})+C(G.X(2*s.f),116-h,9,{k:1})+C(G.X(5*s.f),116-h,9,{k:2})+(Math.abs(s.f)>.98?T(180,44,s.f>0?'2 &lt; 5':i===2?'−2 > −5':'−2 en −5',{m:24,k:i===2?ROOD:VAK}):'');}}));

  /* −1 < x ≤ 4 als strook op de getallenlijn: open rondje bij −1, dicht rondje bij 4. */
  uit.interval={van:-1,tot:4};
  zet('on-interval',maak({naam:'Het stuk van −1 tot 4 op de getallenlijn, met een open rondje bij −1 en een dicht rondje bij 4',hoog:180,scenes:[
    ['Je zoekt alle getallen die groter zijn dan −1 en hoogstens 4: −1 < x ≤ 4.',{b:0,r:0}],
    ['Kleur het stuk van −1 tot 4. Alle getallen in dat stuk doen mee.',{b:1}],
    ['−1 zelf doet niet mee: open rondje en een punthaak. 4 doet wel mee: dicht rondje en een rechte haak. Je schrijft ⟨−1, 4].',{r:1}]],
  teken:s=>{const G=lijn(-3,6,116);
    return G.svg+(s.b>0?L(G.X(-1),116,G.X(-1+5*s.b),116,{k:VAK,d:8}):'')+(s.r>0?C(G.X(-1),116,8,{k:0,r:VAK,d:3,o:s.r})+C(G.X(4),116,8,{k:VAK,r:VAK,d:3,o:s.r})+T(180,70,'⟨−1, 4]',{m:24,k:ROOD,o:s.r}):'')+T(180,36,'−1 &lt; x ≤ 4',{m:20});}}));

  /* f(x) = x² − 4 en g(x) = 2x − 1 snijden elkaar bij x = −1 en x = 3. Daartussen ligt f onder g. */
  const ON=uit.onder={f:x=>x*x-4,g:x=>2*x-1,snij:[-1,3]};
  zet('on-onder',maak({naam:'Een verticale lijn loopt van links naar rechts langs een parabool en een lijn; tussen −1 en 3 ligt de parabool onder de lijn',hoog:226,scenes:[
    ['Twee grafieken: de parabool f en de lijn g. Waar ligt f onder g?',{x:-2.6}],
    ['Loop van links naar rechts en vergelijk de hoogtes. Links van x = −1 ligt f boven g.',{x:-1.6}],
    ['Tussen x = −1 en x = 3 ligt f onder g. Dat stuk van de x-as kleur je.',{x:2.4}],
    ['Rechts van x = 3 ligt f weer boven g. De oplossing van f(x) < g(x) is dus −1 < x < 3.',{x:4.2}]],
  teken:s=>{const S=stelsel({x:[-3,5],y:[-6,10],h:190,ystap:2}),x=s.x,gelijk=Math.abs(ON.f(x)-ON.g(x))<.06,onder=ON.f(x)<ON.g(x),fy=Math.min(10,ON.f(x)),gy=Math.max(-6,Math.min(10,ON.g(x)));
    return S.raster({xs:[-2,-1,1,2,3,4],ys:[-4,4,8]})+S.graf(ON.f,{k:VAK})+S.graf(ON.g,{k:ORANJE})+(x>-1?L(S.X(-1),S.Y(0),S.X(Math.min(x,3)),S.Y(0),{k:GROEN,d:8}):'')
      +L(S.X(x),S.Y(-6),S.X(x),S.Y(10),{k:GRIJS,s:1,d:2})+L(S.X(x),S.Y(fy),S.X(x),S.Y(gy),{k:onder?GROEN:ROOD,d:5})+stip(S,x,fy,VAK)+stip(S,x,gy,ORANJE)+T(74,32,'f',{k:VAK})+T(310,58,'g',{k:ORANJE})+T(180,220,gelijk?'f en g zijn even hoog':onder?'f ligt onder g':'f ligt boven g',{m:15,k:gelijk?INKT:onder?GROEN:ROOD});}}));

  /* y = x² − 5x + 4 = (x − 1)(x − 4): onder de x-as tussen 1 en 4, erboven daarbuiten. */
  const DA=uit.dal={f:x=>x*x-5*x+4,nul:[1,4]};
  zet('on-dal',maak({naam:'Een dalparabool door 1 en 4: tussen de nulpunten ligt hij onder de x-as, daarbuiten erboven',hoog:214,scenes:[
    ['De dalparabool y = x² − 5x + 4 snijdt de x-as bij 1 en bij 4.',{t:0,b:0}],
    ['Tussen 1 en 4 hangt hij onder de x-as. Daar is de uitkomst kleiner dan 0.',{t:1}],
    ['Links van 1 en rechts van 4 ligt hij boven de x-as. Daar is de uitkomst groter dan 0.',{b:1}]],
  teken:s=>{const S=stelsel({x:[-1,6],y:[-3,5],h:178});
    return S.raster({xs:[1,2,3,4,5],ys:[-2,2,4]})+(s.t>0?L(S.X(1),S.Y(0),S.X(4),S.Y(0),{k:ROOD,d:8,o:s.t})+T(S.X(2.5),S.Y(-1.25)+5,'&lt; 0',{k:ROOD,o:s.t}):'')
      +(s.b>0?L(S.X(-1),S.Y(0),S.X(1),S.Y(0),{k:GROEN,d:8,o:s.b})+L(S.X(4),S.Y(0),S.X(6),S.Y(0),{k:GROEN,d:8,o:s.b})+T(S.X(-.55),S.Y(.9),'> 0',{k:GROEN,o:s.b})+T(S.X(5.2),S.Y(.9),'> 0',{k:GROEN,o:s.b}):'')+S.graf(DA.f,{k:VAK})+stip(S,1,0)+stip(S,4,0);}}));

  /* y = x² + 2 komt nergens onder hoogte 2. */
  uit.zweef={f:x=>x*x+2};
  zet('on-zweef',maak({naam:'Een punt loopt over de parabool y = x² + 2, die helemaal boven de x-as hangt',hoog:214,scenes:[
    ['De parabool y = x² + 2. Het laagste punt ligt op hoogte 2.',{x:0}],
    ['Loop naar links over de parabool. De hoogte is overal 2 of meer, want x² is nooit negatief.',{x:-2}],
    ['Naar rechts gaat het net zo. De parabool komt nergens onder de x-as. Dus x² + 2 > 0 klopt voor elke x.',{x:2}]],
  teken:s=>{const S=stelsel({x:[-4,4],y:[-2,10],h:178,ystap:2}),y=uit.zweef.f(s.x);
    return S.raster({xs:[-2,2],ys:[2,4,6,8]})+L(S.X(-4),S.Y(2),S.X(4),S.Y(2),{k:ORANJE,s:1,d:2})+S.graf(uit.zweef.f,{k:VAK})+L(S.X(s.x),S.Y(0),S.X(s.x),S.Y(y),{k:ROOD,d:3})+stip(S,s.x,y)+T(S.X(s.x)+(s.x<0?-12:12),S.Y(y/2),nl(y,Number.isInteger(+y.toFixed(3))?0:1),{k:ROOD,a:s.x<0?'end':'start'});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'lineair':{geen:'werkt net als een vergelijking; het enige nieuwe punt (het teken omklappen) staat bij de volgende stap'},
  'omklappen':{
    snap:`<p>Waarom klapt het teken om? Kijk naar twee gewone getallen op de getallenlijn. Vermenigvuldig je ze met een negatief getal, dan wisselen ze van kant.</p><div data-uh-anim="on-spiegel"></div><p>Bij delen door een negatief getal gebeurt hetzelfde. Bij optellen en aftrekken blijft het teken staan.</p>`,
    meer:`<p>Je kunt het omklappen ook <b>ontlopen</b>. Breng de term met x naar de kant waar hij positief wordt.</p><p class="uh-som">−3x ≤ 12<br>0 ≤ 12 + 3x<br>−12 ≤ 3x<br>−4 ≤ x</p><p>Lees het van rechts naar links: x is groter dan of gelijk aan −4. Hetzelfde antwoord, zonder te delen door een negatief getal.</p>`},
  'grens':{geen:'twee afspraken over tekens; ze staan in het beeld en komen terug in de animatie bij Voorbeelden'},
  'intervallen':{
    snap:`<p>Een interval is een <b>stuk van de getallenlijn</b>. Teken dat stuk eerst. Daarna schrijf je alleen nog op waar het begint en waar het eindigt, met de goede haken.</p><div data-uh-anim="on-interval"></div><p>Loopt het stuk aan één kant eindeloos door? Dan zet je daar een pijl met een punthaak.</p>`},
  'snijpunten':{geen:'leest de twee snijpunten af; wat je ermee doet, staat bij de volgende stap'},
  'boven-onder':{
    snap:`<p>f(x) &lt; g(x) betekent: bij deze x is de hoogte van f <b>kleiner</b> dan de hoogte van g. In de tekening ligt f daar dus onder g. Loop de x-as langs en vergelijk.</p><div data-uh-anim="on-onder"></div><p>Het antwoord is altijd een stuk van de <b>x-as</b>, niet een stuk van de grafiek.</p>`},
  'rechts-nul':{geen:'één handeling: breng alles naar links; daarna vergelijk je met de x-as, zoals bij Schets en lees af'},
  'vergelijking':{geen:'een gewone kwadratische vergelijking; die los je op zoals in het lab Kwadratische vergelijkingen'},
  'schets':{
    snap:`<p>De nulpunten zijn alleen de <b>grenzen</b>. Of je het stuk ertussen of de stukken erbuiten nodig hebt, zie je pas in een schets.</p><div data-uh-anim="on-dal"></div><p>Bij een bergparabool is het precies andersom: die ligt tussen de nulpunten juist boven de x-as.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar zie je wanneer een parabool een dal of een berg is.'}]},
  'altijd-positief':{
    snap:`<p>Soms zijn er geen snijpunten met de x-as. Dan is er niets te berekenen. Je kijkt alleen waar de parabool hangt.</p><div data-uh-anim="on-zweef"></div><p>Een parabool die helemaal boven de x-as hangt, is overal groter dan 0 en nergens kleiner dan 0.</p>`},
  'kwadraat':{geen:'één bijzonder geval, met de uitzondering x = 3 erbij; het beeld laat zien dat de parabool de x-as raakt'},
  'x2-kleiner':{geen:'dezelfde aanpak als bij Schets en lees af: tussen de snijpunten ligt de parabool onder de lijn'},
  'x2-groter':{geen:'het omgekeerde van de vorige stap: buiten de snijpunten; het beeld laat beide stukken zien'},
  'fout-delen':{geen:'fout en goed staan naast elkaar; waarom het teken omklapt, staat bij Teken omklappen'},
  'fout-twee-kanten':{geen:'fout en goed staan naast elkaar; dat de oplossing uit twee stukken kan bestaan, zie je bij Schets en lees af'},
  'fout-open-dicht':{geen:'fout en goed staan naast elkaar; de rondjes en de haken staan bij Intervalnotatie'},
  vervolg: [
    { naar: 'functies-en-transformaties.html', tekst: 'Functies en transformaties', waarom: 'Voor havo en vwo: daar werk je verder met domein en bereik.' },
    { naar: 'optimaliseren-voorwaarden.html', tekst: 'Optimaliseren met voorwaarden', waarom: 'Voor vwo: daar zoek je het beste plan binnen een gebied met ongelijkheden.' }
  ]
};
