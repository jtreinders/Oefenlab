/* Groei — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met vijf animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const GROEIANIM=(()=>{
  const {maak,zet,T,L,R,C,rij,nl,klem,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GROEN='#17703f';
  const pijl=(x1,x2,y,tekst,k,o)=>`<path d="M${x1} ${y} Q${(x1+x2)/2} ${y-22} ${x2} ${y}" fill="none" stroke="${k}" stroke-width="2.5" opacity="${o}"/>`+T((x1+x2)/2,y-18,tekst,{m:14,k,o});

  /* 5% erbij: 100 blokjes worden 105 blokjes, dus keer 1,05. */
  const HO=uit.honderd={procent:5};HO.factor=1+HO.procent/100;
  zet('gr-honderd',maak({naam:'Een veld van honderd blokjes krijgt er vijf blokjes bij: honderdvijf procent',hoog:216,scenes:[
    ['Het bedrag van nu is 100%. Teken het als 100 blokjes.',{n:0,t:0}],
    ['Er komt 5% bij. Dat zijn 5 blokjes extra.',{n:5}],
    ['Samen 105 blokjes: 105% van het begin. 105% is 105 : 100 = 1,05. Je doet dus keer 1,05.',{t:1}]],
  teken:s=>{const x=40,y=24,d=15;
    return rij(100,j=>R(x+d*(j%10),y+d*Math.floor(j/10),d-2,d-2,{k:1,d:1}))+rij(5,j=>{const o=klem(s.n-j);return o>0?R(x+10*d+8,y+d*(9-j),d-2,d-2,{k:2,d:1,o}):'';})
      +T(x+5*d,y+10*d+20,'100%',{m:16})+(s.n>4.9?T(x+10*d+16,y+10*d+20,'+ 5%',{m:16,k:ORANJE,a:'start'}):'')+(s.t>0?T(276,96,'105%',{m:22,k:VAK,o:s.t})+T(276,126,'= × 1,05',{m:20,k:VAK,o:s.t}):'');}}));

  /* Elk jaar keer 1,5: 100, 150, 225, 337,5. De toename wordt steeds groter. */
  const SN=uit.sneeuw={begin:100,g:1.5,jaren:3};SN.rij=Array.from({length:SN.jaren+1},(_,t)=>SN.begin*SN.g**t);
  zet('gr-sneeuwbal',maak({naam:'Vier staven die elk anderhalf keer zo hoog zijn als de vorige: 100, 150, 225 en 337,5',hoog:226,scenes:[
    ['Je begint met 100. Elk jaar komt er 50% bij: keer 1,5.',{n:0}],
    ['Na 1 jaar: 100 · 1,5 = 150. Er is 50 bij gekomen.',{n:1}],
    ['Na 2 jaar: 150 · 1,5 = 225. Nu is er 75 bij gekomen. De 50% gaat over een groter getal.',{n:2}],
    ['Na 3 jaar: 225 · 1,5 = 337,5. De stappen worden steeds groter. Dat is exponentiële groei.',{n:3}]],
  teken:s=>{const bx=t=>44+82*t,sch=.44,y0=196;
    return L(30,y0,340,y0,{d:2})+rij(4,t=>{const o=klem(s.n-t+1);if(o<=0)return '';const v=SN.rij[t],h=v*sch*klem(s.n-t+1);return R(bx(t),y0-h,40,h,{k:1})+(o>.9?T(bx(t)+20,y0-h-8,nl(v,v%1?1:0),{m:15}):'')+T(bx(t)+20,y0+20,'jaar '+t,{m:14});})
      +rij(3,t=>s.n>t+.9?pijl(bx(t)+40,bx(t+1),y0-SN.rij[t]*sch-24,'× 1,5',ROOD,1):'');}}));

  /* Gelijke verschillen (lineair) tegenover gelijke quotiënten (exponentieel). */
  const TB=uit.tabel={lin:[5,8,11,14],exp:[5,10,20,40]};
  zet('gr-tabel',maak({naam:'Twee rijen getallen: in de bovenste komt er steeds 3 bij, in de onderste wordt het steeds keer 2',hoog:216,scenes:[
    ['Twee tabellen. Welke groeit lineair en welke exponentieel?',{a:0,b:0}],
    ['Boven: trek de getallen van elkaar af. Er komt steeds 3 bij. Gelijke verschillen: lineair.',{a:1}],
    ['Onder: deel elk getal door het vorige. Het is steeds keer 2. Gelijke quotiënten: exponentieel.',{b:1}]],
  teken:s=>{const x=k=>70+74*k,rijtje=(g,y)=>g.map((v,k)=>R(x(k)-24,y-22,48,32,{k:'licht'})+T(x(k),y,String(v),{m:18})).join('');
    return rijtje(TB.lin,66)+rijtje(TB.exp,160)+(s.a>0?rij(3,k=>pijl(x(k)+8,x(k+1)-8,42,'+ 3',VAK,s.a))+T(180,100,'lineair',{m:14,k:VAK,o:s.a}):'')+(s.b>0?rij(3,k=>pijl(x(k)+8,x(k+1)-8,136,'× 2',ROOD,s.b))+T(180,196,'exponentieel',{m:14,k:ROOD,o:s.b}):'');}}));

  /* Verdubbelen in 3 uur (g = 2^(1/3) ≈ 1,26 per uur): 10 → 20 → 40 en 50 → 100 → 200. De beginwaarde maakt niet uit. */
  const DU=uit.dubbel={T:3,klein:10,groot:50};DU.g=2**(1/DU.T);DU.f=b=>t=>b*DU.g**t;
  zet('gr-dubbel',maak({naam:'Twee groeikrommen, een die begint bij 10 en een die begint bij 50; allebei verdubbelen in 3 uur',hoog:230,scenes:[
    ['Twee kweekjes bacteriën met dezelfde groeifactor: 1,26 per uur. Het ene begint met 10, het andere met 50.',{t:0}],
    ['Na 3 uur is 10 gegroeid tot 20 en 50 tot 100. Allebei zijn ze verdubbeld.',{t:3}],
    ['Na nog 3 uur weer: 40 en 200. De verdubbelingstijd is 3 uur, met welk getal je ook begint.',{t:6}]],
  teken:s=>{const S=stelsel({x:[0,7],y:[0,220],h:190,ystap:20}),t=s.t;
    return S.raster({xs:[1,2,3,4,5,6],ys:[40,80,120,160,200],xnaam:'t',ynaam:'N'})+[3,6].map(v=>t>=v-.02?L(S.X(v),S.Y(0),S.X(v),S.Y(220),{k:'#8a94a6',s:1,d:2}):'').join('')
      +S.graf(DU.f(DU.klein),{k:VAK},0,Math.max(.02,t))+S.graf(DU.f(DU.groot),{k:ORANJE},0,Math.max(.02,t))
      +[[DU.klein,VAK,-10],[DU.groot,ORANJE,-12]].map(([b,k,dy])=>C(S.X(t),S.Y(DU.f(b)(t)),6,{k,r:'#fff'})+T(S.X(t)+10,S.Y(DU.f(b)(t))+dy,nl(Math.round(DU.f(b)(t))),{m:15,k,a:'start'})).join('');}}));

  /* Halveren: 800 → 400 → 200 → 100 → 50. Het wordt nooit precies nul. */
  const HA=uit.half={begin:800,T:5};HA.f=t=>HA.begin*.5**(t/HA.T);
  zet('gr-half',maak({naam:'Een staaf wordt elke 5 uur gehalveerd: 800, 400, 200, 100, 50; er blijft steeds iets over',hoog:226,scenes:[
    ['Er is 800 mg van een stof. Elke 5 uur halveert de hoeveelheid.',{n:0}],
    ['Na 5 uur: 400 mg. Na 10 uur: 200 mg. Je haalt steeds de helft weg van wat er nog is.',{n:2}],
    ['Na 15 uur: 100 mg. Na 20 uur: 50 mg. Er blijft altijd een helft over. Nul wordt het nooit.',{n:4}]],
  teken:s=>{const bx=k=>44+60*k,sch=.2,y0=190;
    return L(24,y0,340,y0,{d:2})+rij(5,k=>{const o=klem(s.n-k+1);if(o<=0)return '';const v=HA.f(5*k),vorig=k?HA.f(5*k-5):v,h=(vorig+(v-vorig)*o)*sch;return R(bx(k),y0-h,40,h,{k:1})+(o>.9?T(bx(k)+20,y0-h-8,nl(v),{m:15}):'')+T(bx(k)+20,y0+20,nl(5*k)+' uur',{m:14});});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'procent-erbij':{
    snap:`<p>Waar komt 1,05 vandaan? Wat je nu hebt, is <b>100%</b>. Wat erbij komt, tel je daarbij op.</p><div data-uh-anim="gr-honderd"></div><p>Van procent naar groeifactor deel je door 100. Bij 12% erbij is de groeifactor 112 : 100 = 1,12.</p>`,
    voorkennis:[{naar:'procentenlab/index.html',tekst:'Procenten',waarom:'Daar oefen je rekenen met procenten en met de factor.'}]},
  'procent-eraf':{geen:'hetzelfde als Procent erbij, nu met 100% min het percentage; de stap rekent het voor'},
  'elk-jaar':{
    snap:`<p>Waarom keer en niet plus? De procenten gaan elk jaar over het bedrag van <b>dat moment</b>. Dat bedrag is steeds groter. Kijk naar een voorbeeld met een grote groeifactor.</p><div data-uh-anim="gr-sneeuwbal"></div><p>Bij 3% rente gaat het net zo, alleen langzamer: ook de rente krijgt het jaar erna weer rente.</p>`},
  'formule':{geen:'vat de vorige stap samen in één formule; b en g staan erbij uitgelegd'},
  'groter':{geen:'zeven keer dezelfde stap: keer 1,1; de grafiek laat het begin en het eind van de week zien'},
  'kleiner':{
    snap:`<p>Waarom mag je 50% niet gewoon door 12 delen? Probeer het. 50 : 12 ≈ 4,17% per maand, dus groeifactor 1,0417. Reken een jaar door:</p><p class="uh-som">1,0417¹² ≈ 1,63 (te veel: 63% per jaar)<br>1,0344¹² ≈ 1,50 (klopt: 50% per jaar)</p><p>Elke maand groeit ook de groei van de maanden ervoor mee. Daarom is de factor per maand kleiner dan je denkt.</p>`},
  'verschillen':{geen:'de tegenhanger van Quotiënten; de animatie daar zet de twee tabellen onder elkaar'},
  'quotienten':{
    snap:`<p>Hoe zie je aan een tabel welke groei het is? Kijk hoe je van het ene getal naar het volgende komt: met <b>plus</b> of met <b>keer</b>.</p><div data-uh-anim="gr-tabel"></div><p>Let op: de stappen in de tijd moeten wel even groot zijn. Anders zegt deze controle niets.</p>`},
  'vraag':{geen:'stelt alleen de vraag van dit hoofdstuk; de aanpak staat in de twee stappen erna'},
  'probeer':{geen:'een uitgewerkte tabel met t-waarden; de grafiek laat zien waar de grens gepasseerd wordt'},
  'conclusie':{geen:'leest het antwoord uit de tabel van de vorige stap af'},
  'verdubbelingstijd':{
    snap:`<p>“De beginwaarde maakt niet uit.” Dat is vreemd, tot je het ziet. Hier zijn twee kweekjes die even snel groeien.</p><div data-uh-anim="gr-dubbel"></div><p>Verdubbelen betekent: keer 2. Dat hangt alleen af van de groeifactor, niet van het getal waar je mee begint.</p>`},
  'halveringstijd':{
    meer:`<p>Wordt de stof ooit <b>nul</b>? Nee. Je haalt steeds de helft weg van wat er nog is, niet van het begin.</p><div data-uh-anim="gr-half"></div><p>Dat geldt voor elke exponentiële afname. De grafiek komt steeds dichter bij de horizontale as, maar raakt hem niet.</p>`},
  'groeifactor-erbij':{geen:'dezelfde omrekening als bij Kleiner, nu van 5 uur naar 1 uur'},
  'fout-groeifactor':{geen:'fout en goed staan naast elkaar; de blokjes van 100% staan bij Procent erbij'},
  'fout-optellen':{geen:'fout en goed staan naast elkaar; waarom het keer is, staat bij Elk jaar keer g'},
  'fout-maand':{geen:'fout en goed staan naast elkaar; de controle met getallen staat bij Kleiner'},
  vervolg: [
    { naar: 'logaritmen.html', tekst: 'Logaritmen en het getal e', waarom: 'Voor havo en vwo: daar bereken je wanneer een hoeveelheid is verdubbeld.' },
    { naar: 'rente-en-beleggen.html', tekst: 'Rente en beleggen', waarom: 'Voor havo en vwo: daar gebruik je groeifactoren bij sparen en lenen.' }
  ]
};
