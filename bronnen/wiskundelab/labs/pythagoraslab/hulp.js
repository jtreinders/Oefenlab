/* Stelling van Pythagoras — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met negen animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
const PYTHANIM=(()=>{
  const {maak,zet,T,L,V,R,C,haak,pijl,lijnpad,draai,loop,mens,pk,rij,nl,klem,BRUIN,VAK,INKT}=globalThis.WisBeeld;
  const uit={};

  /* De driehoek draait. De schuine zijde blijft de zijde tegenover de rechte hoek, ook als hij plat ligt. */
  zet('py-draaien',maak({naam:'Een rechthoekige driehoek draait rond; de schuine zijde komt plat te liggen',hoog:220,scenes:[
    ['De oranje zijde raakt het hokje van de rechte hoek niet. Dat is de schuine zijde.',{d:0}],
    ['Draai de driehoek. Nu ligt de schuine zijde plat! Toch heet hij nog steeds schuin.',{d:Math.atan(.5)*180/Math.PI}],
    ['Draai verder. Kijk steeds naar het hokje: de zijde ertegenover is de schuine zijde.',{d:150}]],
  teken:s=>{const m=[180,112],p=draai([[90,160],[250,160],[90,80]],m,s.d),z=[(p[0][0]+p[1][0]+p[2][0])/3-180,(p[0][1]+p[1][1]+p[2][1])/3-112],[c,a,b]=p.map(q=>[q[0]-z[0],q[1]-z[1]]);return V([c,a,b],{k:'licht'})+L(...a,...b,{k:'#f4b03c',d:9})+haak(a,c,b,18)+L(...c,...a)+L(...c,...b)+T(180,214,'oranje = schuine zijde',{m:15});}}));

  /* Het bewijs door schuiven: vier dezelfde driehoeken in een vierkant; wat leeg blijft is eerst c², daarna a² + b². */
  const BW=uit.bewijs={a:76,b:116,x:84,y:12};
  zet('py-bewijs',maak({naam:'Vier dezelfde driehoeken in een vierkant schuiven; het lege stuk blijft even groot',hoog:240,scenes:[
    ['Vier dezelfde driehoeken in een vierkante lijst. Leeg blijft het vierkant op de schuine zijde.',{v:0}],
    ['Schuif twee driehoeken opzij. De lijst en de driehoeken veranderen niet. Het lege stuk blijft dus even groot.',{v:1}],
    ['Nu is het lege stuk precies de twee kleine vierkanten. Samen zijn die dus even groot als het grote.',{v:1}]],
  teken:(s,i)=>{const {a,b,x,y}=BW,S=a+b,p=(q,dx=0,dy=0)=>q.map(([u,w])=>[x+u+dx*s.v,y+w+dy*s.v]),D={k:1};
    return R(x,y,S,S,{k:2,d:3})+V(p([[0,0],[a,0],[0,b]]),D)+V(p([[S,0],[S,a],[a,0]]),D)+V(p([[S,S],[S-a,S],[S,a]],-b,-a),D)+V(p([[0,S],[0,b],[b,S]],a,-b),D)
      +(i===0?T(180,y+S/2+6,'schuin × schuin',{m:15}):'')+(i===2?L(x+a,y+b,x+a,y+S,{s:1})+T(x+a/2,y+b+a/2+5,'klein',{m:15})+T(x+a+b/2,y+a+b/2+5,'middel',{m:15}):'')+T(180,232,i===2?'klein + middel = groot':'oranje = leeg',{m:15});}}));

  /* Afsnijden over het gras: 9 m en 12 m langs de rand, 15 m schuin. 18 px = 1 m. */
  zet('py-gras',maak({naam:'Iemand loopt om een grasveld heen en een ander steekt schuin over',hoog:232,scenes:[
    ['Een grasveld van 12 m bij 9 m. Je wilt naar de overkant.',{a:0,b:0}],
    ['Netjes langs de rand: 12 + 9 = 21 m.',{a:1}],
    ['Schuin over het gras: 15 m. Dat is korter. Daarom kun je de zijden nooit gewoon optellen.',{b:1}]],
  teken:s=>{const X=72,Y=196,p=[[X,Y],[X+216,Y],[X+216,Y-162]],q=loop(p,s.a),r=loop([p[0],p[2]],s.b);return R(X,Y-162,216,162,{k:'#dff0dc',r:'#8a94a6'})+lijnpad(q,{k:VAK,d:6})+(s.b?lijnpad(r,{k:'#c2410c',d:6}):'')+mens(...q.at(-1),1)+(s.b?mens(...r.at(-1),2):'')+T(X+108,Y+24,'12 m')+T(X+242,Y-76,'9 m')+(s.b>.95?T(150,96,'15 m',{k:'#c2410c'}):'');}}));

  /* Drie even diepe bakken: het water uit de grote (17 × 17) vult precies de kleine (8 × 8) en de middelste (15 × 15). 8 px = 1. */
  zet('py-water',maak({naam:'Water uit een grote vierkante bak vult een kleine en een middelste vierkante bak',hoog:196,scenes:[
    ['Drie even diepe bakken op de zijden 17, 8 en 15. In de grote past 17 × 17 = 289.',{k:0,m:0}],
    ['Giet eerst de kleine vol. Daar gaat 8 × 8 = 64 in. In de grote zit nog 289 − 64 = 225.',{k:1}],
    ['De rest past precies in de middelste: 225 = 15 × 15. Daarom trek je af.',{m:1}]],
  teken:s=>{const bak=(x,z,vol,n)=>{const h=z*7,y=140-h;return R(x,y,h,h,{k:0})+R(x,140-h*vol,h,h*vol,{k:'#7795e8',r:false})+R(x,y,h,h,{k:'none',d:3})+T(x+h/2,162,n,{m:15});};return bak(14,17,(289-64*s.k-225*s.m)/289,'17 × 17')+bak(156,8,s.k,'8 × 8')+bak(238,15,s.m,'15 × 15')+T(180,190,`over in de grote bak: ${Math.round(289-64*s.k-225*s.m)}`,{k:BRUIN});}}));

  /* Touw met twaalf gelijke stukken: 3, 4 en 5 stukken geven een rechte hoek. */
  const TW=uit.touw={recht:Array.from({length:13},(_,i)=>[30+25*i,176]),hoek:[]};{const A=[130,170],B=[230,170],D=[130,95],s=(p,q,n)=>{for(let i=0;i<n;i++)TW.hoek.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n]);};s(A,B,4);s(B,D,5);s(D,A,3);TW.hoek.push(A);}
  zet('py-touw',maak({naam:'Een touw met twaalf gelijke stukken wordt een driehoek met zijden van drie, vier en vijf stukken',hoog:206,scenes:[
    ['Een touw met knopen: twaalf gelijke stukken.',{v:0}],
    ['Knoop de uiteinden aan elkaar en trek strak. Neem zijden van 3, 4 en 5 stukken.',{v:1}],
    ['3 × 3 + 4 × 4 = 25 en 5 × 5 = 25. Dus er zit een rechte hoek in. Zo zet je een muur of tent haaks uit.',{v:1}]],
  teken:(s,i,u)=>{const p=TW.recht.map((q,j)=>q.map((w,k)=>w+(TW.hoek[j][k]-w)*s.v));return (i===2?V([p[0],p[4],p[9]],{k:'licht',r:false})+haak(p[4],p[0],p[9],16,{k:BRUIN}):'')+lijnpad(p,{k:'#c2410c',d:4})+p.map(q=>C(...q,5,{k:2})).join('')+(!i?T(180,150,'12 stukken'):i>1||u>.95?T(180,198,'4')+T(112,138,'3')+T(200,124,'5'):'');}}));

  /* Afstand op een as van −4 naar 8: eerst 4 stappen tot 0, dan nog 8. 22 px = 1 stap. */
  zet('py-nul',maak({naam:'Sprongen op een getallenlijn van min 4 naar 0 en dan naar 8',hoog:150,scenes:[
    ['Hoe ver is het van −4 naar 8?',{a:0,b:0}],
    ['Ga eerst naar 0. Dat zijn 4 stappen.',{a:4}],
    ['Dan van 0 naar 8. Dat zijn er nog 8. Samen 4 + 8 = 12.',{b:8}]],
  teken:s=>{const x=v=>136+22*v,Y=106,hop=(v,n,k)=>rij(8,j=>{const d=klem(n-j);if(!d)return '';const a=x(v+j);return lijnpad(Array.from({length:9},(_,q)=>{const w=d*q/8;return [a+22*w,Y-6-56*w*(1-w)];}),{k,d:3.5});});return L(24,Y,340,Y)+rij(14,j=>{const v=j-5;return L(x(v),Y-5,x(v),Y+5,{d:2})+(v%2===0?T(x(v),Y+25,nl(v),{m:15}):'');})+hop(-4,s.a,VAK)+hop(0,s.b,'#c2410c')+C(x(-4),Y,6,{k:2})+C(x(8),Y,6,{k:2})+(s.a>3.9?T(x(-2),Y-34,'4',{k:VAK,m:18}):'')+(s.b>7.9?T(x(4),Y-34,'8',{k:'#c2410c',m:18}):'');}}));

  /* Balk van 2 bij 3 bij 6. De paal CG staat loodrecht op de vloer, dus ook op de streep AC. Aan het eind kijk je recht op driehoek ACG. */
  const PA=uit.paal={l:2,b:3,h:6,m:23},DR=Math.atan2(3,2)*180/Math.PI;
  PA.plek=(p,dr,ka)=>{const g=Math.PI/180,c=Math.cos(dr*g),s=Math.sin(dr*g),x=p[0]-1,y=p[1]-1.5,X=x*c+y*s,Y=-x*s+y*c;return [180+PA.m*X,112-PA.m*((p[2]-3)*Math.cos(ka*g)+Y*Math.sin(ka*g))];};
  /* 7² is een vierkant van 7 rijen van 7, geen twee rijen van 7. */
  uit.kwadraat=[7,49,14];
  zet('py-tegels',maak({naam:'Rijen van zeven tegels worden een vierkant van zeven bij zeven',hoog:226,scenes:[
    ['Eén rij van 7 tegels.',{n:1}],
    ['Twee rijen: dat is 7 × 2 = 14. Nog geen vierkant.',{n:2}],
    ['Pas bij 7 rijen is het een vierkant. 7² = 7 × 7 = 49 tegels.',{n:7}]],
  teken:s=>rij(7,r=>{const o=klem(s.n-r);return o<=0?'':rij(7,k=>R(36+k*27,18+r*27,27,27,{k:r<2?2:1,d:1.5,o}));})+T(290,110,Math.round(s.n)*7+' tegels',{m:19,k:BRUIN})}));

  /* 81 tegels: leg er een vierkant van en lees de zijde af. */
  uit.wortel=[81,9];
  zet('py-wortel',maak({naam:'Losse tegels vormen een vierkant; de zijde blijkt negen tegels lang',hoog:232,scenes:[
    ['81 losse tegels. Je wilt er een vierkant van leggen. Hoe lang wordt de zijde?',{u:0}],
    ['Leg ze in een vierkant.',{u:1}],
    ['De zijde is 9 tegels lang, want 9 × 9 = 81. Dat is de wortel: √81 = 9.',{t:1}]],
  teken:s=>rij(81,i=>{const a=[22+(i%18)*18,28+Math.floor(i/18)*34],b=[70+(i%9)*20,16+Math.floor(i/9)*20],m=a.map((v,k)=>v+(b[k]-v)*s.u),w=14+5*s.u;return R(...m,w,w,{k:s.t>.5&&i>71?2:1,d:1.2});})+(s.t>.5?T(160,220,'9',{k:BRUIN,m:20})+T(300,110,'√81 = 9',{k:BRUIN,m:19}):'')}));

  zet('py-paal',maak({naam:'In een doos staat een paal rechtop in de hoek; de doos draait tot je recht op de driehoek kijkt',hoog:232,scenes:[
    ['Een doos van 2 bij 3 bij 6. Over de vloer loopt een streep van A naar C.',{dr:20,ka:24,o:1}],
    ['In hoek C staat een paal rechtop. Rechtop betekent: loodrecht op de vloer, dus ook op de streep.',{o:1}],
    ['Draai de doos tot je er recht op kijkt. Daar is de tweede rechthoekige driehoek: streep, paal en diagonaal AG.',{dr:DR,ka:0,o:.25}]],
  teken:(s,i)=>{const P=[[0,0,0],[2,0,0],[2,3,0],[0,3,0],[0,0,6],[2,0,6],[2,3,6],[0,3,6]].map(p=>PA.plek(p,s.dr,s.ka)),k=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],[A,,Q]=P,G=P[6];
    return V(P.slice(0,4),{k:'licht',r:false,o:s.o})+k.map(([a,b])=>L(...P[a],...P[b],{k:'#4f5a6e',d:1.8,o:s.o})).join('')+(i===2?V([A,Q,G],{k:1,o:.5}):'')+L(...A,...Q,{k:'#c2410c',d:5})+(i?L(...Q,...G,{k:VAK,d:6}):'')+(i===2?L(...A,...G,{k:BRUIN,d:5}):'')+(i?haak(A,Q,G,13):'')+T(A[0]-16,A[1]+8,'A',{m:18})+T(Q[0]+17,Q[1]+8,'C',{m:18})+(i?T(G[0]+17,G[1]+4,'G',{m:18}):'')+(i===2?T((A[0]+Q[0])/2,A[1]+22,'streep',{k:'#c2410c',m:15})+T(Q[0]+12,112,'paal 6',{k:VAK,m:15,a:'start'}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'zijden':{
    snap:`<p>De <b>schuine zijde</b> hoeft er niet schuin uit te zien. Draai je blaadje maar eens. Zoek altijd eerst het <b>hokje</b> van de rechte hoek. De zijde die het hokje niet raakt, is de schuine zijde.</p><div data-uh-anim="py-draaien"></div>`},
  'vierkanten':{
    snap:`<p>Let op: 7² is niet 7 × 2. Het is de oppervlakte van een <b>vierkant</b> met zijde 7. Dat zijn 7 rijen van 7 hokjes.</p><p class="uh-som">7² = 7 × 7 = 49, en niet 14.</p><div data-uh-anim="py-tegels"></div>`,
    voorkennis:[{naar:'../rekenen/machten-wortels.html',tekst:'Machten en wortels',waarom:'Daar oefen je met kwadraten.'}]},
  'stelling':{
    meer:`<p>Waarom klopt dit bij <b>elke</b> rechthoekige driehoek? Je kunt het bewijzen door te schuiven. Je hebt er geen enkel getal voor nodig.</p><p>Neem vier dezelfde driehoeken en leg ze in een vierkante lijst. Let steeds op het stuk dat <b>leeg</b> blijft.</p><div data-uh-anim="py-bewijs"></div>`},
  'schuin-weten':{geen:'zet alleen de gegevens klaar'},
  'schuin-kwadraat':{geen:'invullen in de stelling; het beeld toont de drie kwadraten'},
  'schuin-wortel':{
    snap:`<p>De <b>wortel</b> is kwadrateren terug. Je weet hoe groot het vierkant is en je zoekt de zijde. Vraag: welk getal keer zichzelf geeft dit?</p><p class="uh-som">Een vierkant van 81 tegels: 9 × 9 = 81, dus √81 = 9.</p><div data-uh-anim="py-wortel"></div>`,
    voorkennis:[{naar:'../rekenen/worteltrekken.html',tekst:'Worteltrekken',waarom:'Daar zie je stap voor stap wat een wortel is.'}]},
  'recht-weten':{geen:'zet alleen de gegevens klaar'},
  'recht-aftrekken':{
    snap:`<p>Waarom trek je nu <b>af</b>? Je hebt het grote vierkant al. Daar zitten de twee kleine samen in. Haal je de ene eruit, dan blijft de andere over.</p><p>Zie het als water in drie even diepe bakken.</p><div data-uh-anim="py-water"></div>`},
  'recht-wortel':{geen:'zelfde stap als bij de schuine zijde; daar staat de hulp'},
  'controle-zijden':{geen:'zegt alleen waar je moet kijken'},
  'controle-kwadraten':{
    meer:`<p>Je kunt de stelling ook <b>omdraaien</b>: kloppen de kwadraten, dan is er een rechte hoek. Metselaars en tuinders gebruiken dat nog steeds. Ze hebben alleen een touw met knopen nodig.</p><div data-uh-anim="py-touw"></div>`},
  'assen-punten':{geen:'alleen de vraag'},
  'assen-driehoek':{
    snap:`<p>Ligt één punt links van de y-as en het andere rechts? Trek de getallen dan niet zomaar van elkaar af. Tel de <b>stappen</b>, eerst tot 0 en dan verder.</p><div data-uh-anim="py-nul"></div>`},
  'ruimte-grondvlak':{geen:'gewone Pythagoras in een rechthoek; het beeld toont de streep'},
  'ruimte-lichaam':{
    snap:`<p>Waar zit die <b>tweede</b> rechte hoek? In de tekening lijkt hij scheef. Denk aan een paal die rechtop op een vloer staat. Welke streep je ook over de vloer trekt: de paal staat er altijd loodrecht op.</p><div data-uh-anim="py-paal"></div>`},
  'fout-aftrekken':{geen:'fout en goed staan naast elkaar; aftrekken wordt uitgelegd bij Rechthoekszijde'},
  'fout-wortel':{geen:'fout en goed staan naast elkaar; de wortel wordt uitgelegd bij Schuine zijde'},
  'fout-optellen':{
    snap:`<p>Waarom mag je de zijden niet optellen? Dan loop je <b>om</b>. De schuine zijde is de weg die afsnijdt, en die is altijd korter. Alleen de <b>kwadraten</b> mag je optellen.</p><div data-uh-anim="py-gras"></div>`},
  vervolg:[
    {naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar reken je in rechthoekige driehoeken ook met hoeken.'},
    {naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar bereken je zijden van driehoeken met dezelfde vorm.'}]
};
