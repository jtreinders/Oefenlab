/* Herleiden — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 15; regels in LABSTIJL.md §7a), met zeven animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
const HERLEIDANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,rij,mens,loop,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GRIJS='#8a94a6';
  /* Een zakje met x knikkers erin, en een losse knikker. */
  const zak=(x,y,o)=>V([[x-13,y+16],[x-10,y-8],[x-5,y-12],[x+5,y-12],[x+10,y-8],[x+13,y+16]],{k:'#e8c9a0',o})+L(x-8,y-9,x+8,y-9,{k:BRUIN,d:2,o})+T(x,y+10,'x',{m:14,o});
  const knikker=(x,y,o)=>C(x,y,7,{k:2,d:1.6,o});
  const meng=(a,b,u)=>a+(b-a)*u;

  /* 3(x + 2): drie groepjes van een zakje en twee knikkers worden 3 zakjes en 6 knikkers. */
  uit.zakjes={groepen:3,los:2};
  zet('he-zakjes',maak({naam:'Drie groepjes van één zakje en twee knikkers worden drie zakjes en zes knikkers',hoog:176,scenes:[
    ['Eén groepje: een zakje met x knikkers en 2 losse knikkers. Dat is x + 2.',{n:1,s:0}],
    ['Neem 3 van die groepjes: 3(x + 2).',{n:3}],
    ['Leg de zakjes bij elkaar en de knikkers bij elkaar. Je hebt 3 zakjes en 6 knikkers: 3x + 6.',{s:1}]],
  teken:(s,i)=>rij(3,g=>{const o=klem(s.n-g);if(o<=0)return '';const gx=56+108*g;return zak(meng(gx,60+40*g,s.s),96,o)+rij(2,m=>knikker(meng(gx+30+20*m,206+22*(2*g+m),s.s),104,o));})
    +T(180,40,i===0?'x + 2':s.s>.9?'3x + 6':'3(x + 2)',{m:22,k:VAK})+(s.s>.9?T(100,150,'3 zakjes',{m:15})+T(261,150,'6 knikkers',{m:15}):'')}));

  /* (x + 4)(x + 1): vier boogjes, vier producten. */
  const BK=uit.bek={links:['x','4'],rechts:['x','1'],prod:['x²','x','4x','4']};
  zet('he-bek',maak({naam:'Vier boogjes verbinden elke term van het eerste haakje met elke term van het tweede',hoog:226,scenes:[
    ['Twee haakjes: (x + 4)(x + 1). Elke term links moet keer elke term rechts.',{n:0,e:0}],
    ['Begin met de x van links: x · x = x² en x · 1 = x.',{n:2}],
    ['Dan de 4: 4 · x = 4x en 4 · 1 = 4. Dat zijn vier boogjes, dus vier producten.',{n:4}],
    ['Neem de gelijksoortige termen x en 4x samen. Het antwoord is x² + 5x + 4.',{e:1}]],
  teken:s=>{const P={l:[100,148],r:[212,260]},tekens=[[84,'('],[100,'x'],[124,'+'],[148,'4'],[164,')'],[196,'('],[212,'x'],[236,'+'],[260,'1'],[276,')']];
    const boog=(a,b,boven,p)=>{const n=Math.max(2,Math.round(24*p)),h=boven?-(18+.22*(b-a)):(14+.2*(b-a));return lijnpad(Array.from({length:n+1},(_,k)=>{const u=k/24;return [a+(b-a)*u,(boven?66:100)+4*h*u*(1-u)];}),{k:boven?ROOD:ORANJE,d:2.5});};
    return tekens.map(([x,t])=>T(x,92,t,{m:24})).join('')+rij(4,j=>{const p=klem(s.n-j);return p>0?boog(P.l[j>>1],P.r[j&1],j<2,p):'';})
      +rij(4,j=>s.n>j+.9?T(72+72*j,180,(j?'+ ':'')+BK.prod[j],{m:20,k:j<2?ROOD:ORANJE}):'')+(s.e>0?T(180,214,'= x² + 5x + 4',{m:20,k:VAK,o:s.e}):'');}}));

  /* 10x³ / 5x = 2x²: uitschrijven en wegstrepen. */
  uit.streep={teller:[10,3],noemer:[5,1]};
  zet('he-streep',maak({naam:'De breuk 10x³ gedeeld door 5x uitgeschreven; een x boven en een x onder worden weggestreept',hoog:200,scenes:[
    ['Schrijf de breuk helemaal uit. Boven staat 10 · x · x · x, onder staat 5 · x.',{a:0,b:0}],
    ['Boven en onder staat een x. Die twee streep je tegen elkaar weg.',{a:1}],
    ['10 gedeeld door 5 is 2. Over blijft 2 · x · x. Dat is 2x².',{b:1}]],
  teken:s=>{const kr=(x,y,o)=>L(x-11,y+5,x+11,y-17,{k:ROOD,d:3,o});
    return T(96,70,'10',{m:24})+[146,196,246].map(x=>T(x-25,70,'·',{m:24})+T(x,70,'x',{m:24})).join('')+L(70,88,272,88,{d:2.5})+T(96,126,'5',{m:24})+T(121,126,'·',{m:24})+T(146,126,'x',{m:24})
      +(s.a>0?kr(146,70,s.a)+kr(146,126,s.a):'')+(s.b>0?kr(96,70,s.b)+kr(96,126,s.b)+T(96,38,'2',{m:20,k:ROOD,o:s.b})+T(180,180,'= 2 · x · x = 2x²',{m:20,k:VAK,o:s.b}):'');}}));

  /* (6x + 9) : 3: zes zakjes en negen knikkers eerlijk over drie kinderen. */
  uit.delen={zakjes:6,knikkers:9,kinderen:3};
  zet('he-delen',maak({naam:'Zes zakjes en negen knikkers worden eerlijk verdeeld over drie kinderen',hoog:230,scenes:[
    ['6 zakjes met elk x knikkers en 9 losse knikkers: 6x + 9. Verdeel alles eerlijk over 3 kinderen.',{s:0}],
    ['Eerst de zakjes. Elk kind krijgt er 2.',{s:1}],
    ['Dan de knikkers. Elk kind krijgt er 3. Ieder heeft dus 2x + 3. Je deelt allebei de termen door 3.',{s:2}]],
  teken:s=>{const kx=k=>70+110*k,a=klem(s.s),b=klem(s.s-1);
    return rij(3,k=>mens(kx(k),214,1))+rij(6,j=>zak(meng(80+40*j,kx(j%3)-16+32*Math.floor(j/3),a),meng(40,138,a)))+rij(9,j=>knikker(meng(76+26*j,kx(j%3)-18+18*Math.floor(j/3),b),meng(82,170,b)))
      +(s.s<1.9?T(180,116,'6x + 9',{m:16}):'')+(s.s>1.9?T(180,30,'elk kind: 2x + 3',{m:20,k:VAK}):'');}}));

  /* √18 = 3√2: een vierkant van 18 is negen vierkantjes van 2. */
  uit.wortel={opp:18,n:3};uit.wortel.klein=uit.wortel.opp/uit.wortel.n**2;
  zet('he-wortel',maak({naam:'Een vierkant met oppervlakte 18 wordt verdeeld in negen vierkantjes met oppervlakte 2',hoog:216,scenes:[
    ['Een vierkant met oppervlakte 18. De zijde is dus √18.',{n:0,z:0}],
    ['Verdeel het in 9 gelijke vierkantjes. Elk vierkantje heeft oppervlakte 18 : 9 = 2. De zijde daarvan is √2.',{n:1}],
    ['Langs de zijde liggen 3 vierkantjes naast elkaar. Dus √18 = 3 · √2 = 3√2.',{z:1}]],
  teken:s=>{const x=96,y=14,m=156,d=m/3;
    return R(x,y,m,m,{k:1,d:3})+(s.n>0?rij(2,k=>L(x+d*(k+1),y,x+d*(k+1),y+m,{o:s.n})+L(x,y+d*(k+1),x+m,y+d*(k+1),{o:s.n}))+T(x+d/2,y+d/2+6,'2',{m:18,o:s.n}):T(x+m/2,y+m/2+7,'18',{m:22}))
      +(s.z>0?rij(3,k=>L(x+d*k+4,y+m+10,x+d*(k+1)-4,y+m+10,{k:ROOD,d:4,o:s.z})+T(x+d*(k+.5),y+m+30,'√2',{m:15,k:ROOD,o:s.z})):T(x+m/2,y+m+26,'√18',{m:18}))+(s.z>.9?T(304,100,'3√2',{m:22,k:VAK}):'');}}));

  /* x² + 4x = (x + 2)² − 4: het vierkant, twee halve stroken en het ontbrekende hoekje. */
  const AF=uit.afsplits={b:4};AF.half=AF.b/2;AF.hoek=AF.half**2;
  zet('he-afsplits',maak({naam:'Een vierkant van x bij x met een strook van 4 bij x; de strook wordt in tweeën geknipt en om het vierkant gelegd',hoog:220,scenes:[
    ['x² + 4x als plaatje: een vierkant van x bij x en een strook van 4 bij x.',{k:0,h:0}],
    ['Knip de strook doormidden. Laat de ene helft rechts liggen en leg de andere helft onder het vierkant.',{k:1}],
    ['Nu heb je bijna een groot vierkant met zijde x + 2. Alleen het hoekje van 2 bij 2 ontbreekt. Dus x² + 4x = (x + 2)² − 4.',{h:1}]],
  teken:s=>{const x=70,y=20,z=112,w=28,k=s.k;
    return R(x,y,z,z,{k:1})+T(x+z/2,y+z/2+7,'x²',{m:22})+R(x+z,y,w,z,{k:2})+R(meng(x+z+w,x,k),meng(y,y+z,k),meng(w,z,k),meng(z,w,k),{k:2})
      +(k<.1?T(x+z+w,y+z+18,'4',{m:16,k:ORANJE}):'')+(k>.9?T(x+z+w/2,y+z/2+6,'2x',{m:15})+T(x+z/2,y+z+w/2+6,'2x',{m:15}):'')
      +(s.h>0?R(x+z,y+z,w,w,{k:0,r:ROOD,s:1,d:2.5,o:s.h})+T(x+z+w+8,y+z+w/2+6,'2 × 2 = 4 ontbreekt',{m:14,k:ROOD,a:'start',o:s.h}):'')+(s.h>.9?T(180,206,'(x + 2)² − 4',{m:20,k:VAK}):'');}}));

  /* √(9 + 16) = 5, niet 3 + 4 = 7: de schuine zijde tegenover de omweg. */
  const OM=uit.omweg={a:3,b:4};OM.c=Math.sqrt(OM.a**2+OM.b**2);
  zet('he-omweg',maak({naam:'In een rechthoekige driehoek met zijden 3 en 4 is de schuine zijde 5; langs de rechte zijden loop je 7',hoog:210,scenes:[
    ['Een rechthoekige driehoek met zijden 3 en 4. De schuine zijde is √(9 + 16) = √25 = 5.',{a:0,b:0}],
    ['Loop je langs de twee rechte zijden, dan leg je 4 + 3 = 7 af. Dat is een omweg.',{a:1}],
    ['Recht oversteken is korter: 5. Daarom is √(9 + 16) iets anders dan √9 + √16.',{b:1}]],
  teken:s=>{const A=[80,176],B=[240,176],K=[240,56],om=loop([A,B,K],s.a),re=loop([A,K],s.b);
    return V([A,B,K],{k:'licht'})+lijnpad([[228,176],[228,164],[240,164]],{d:2})+T(160,198,'4')+T(256,122,'3')+T(146,104,'5',{k:VAK})
      +(s.a>0?lijnpad(om,{k:ROOD,d:5})+C(...om.at(-1),7,{k:ROOD,r:'#fff'}):'')+(s.b>0?lijnpad(re,{k:VAK,d:5})+C(...re.at(-1),7,{k:VAK,r:'#fff'}):'')
      +(s.a>.9?T(306,40,'4 + 3 = 7',{m:16,k:ROOD}):'')+(s.b>.9?T(92,40,'√25 = 5',{m:16,k:VAK}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'een-haakje':{
    snap:`<p>Haakjes betekenen: dit hoort <b>bij elkaar</b>. Het getal ervoor zegt hoe vaak je dat groepje hebt. Denk aan zakjes met knikkers.</p><div data-uh-anim="he-zakjes"></div><p>Daarom moet het getal voor de haakjes keer elke term erin, ook keer de laatste.</p>`},
  'min-haakjes':{
    snap:`<p>Twijfel je over een teken? <b>Controleer met een getal.</b> Neem x = 7 in −2(x − 5).</p><p class="uh-som">−2(7 − 5) = −2 · 2 = −4<br>goed: −2 · 7 + 10 = −4<br>fout: −2 · 7 − 10 = −24</p><p>Alleen met + 10 komt er hetzelfde uit. Min keer min is dus echt plus.</p>`},
  'twee-haakjes':{
    snap:`<p>Vier producten: hoe weet je dat je er geen vergeet? Trek <b>boogjes</b>. Van elke term links gaat er één naar elke term rechts.</p><div data-uh-anim="he-bek"></div><p>Tel je boogjes voordat je gaat samennemen. Bij twee keer twee termen horen er vier.</p>`},
  'twee-drie':{geen:'dezelfde aanpak als bij Twee haakjes, nu met zes boogjes; het voorbeeld is uitgeschreven'},
  'kwadraat-som':{geen:'de afleiding staat in de stap en het rechthoekmodel met de twee stukken ab staat in het beeld'},
  'pas-op':{
    snap:`<p>Geloof je niet dat de middelste term erbij moet? Probeer het met gewone getallen. Neem (10 + 3)².</p><p class="uh-som">(10 + 3)² = 13² = 169<br>10² + 3² = 100 + 9 = 109</p><p>Er ontbreekt 60. Dat is precies 2 · 10 · 3: de dubbele term. Zonder die term klopt het dus nooit.</p>`},
  'som-verschil':{
    meer:`<p>Met deze regel reken je lastige sommen <b>uit je hoofd</b>. Schrijf de twee getallen als een som en een verschil van dezelfde getallen.</p><p class="uh-som">21 · 19 = (20 + 1)(20 − 1) = 20² − 1² = 399<br>52 · 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496</p><p>Het werkt als de getallen even ver van een rond getal af liggen.</p>`},
  'wegstrepen':{
    snap:`<p>Zie je niet wat er weg mag? Schrijf de machten dan <b>helemaal uit</b>. Dan staat er boven en onder alleen nog keer.</p><div data-uh-anim="he-streep"></div><p>Je streept steeds één factor boven weg tegen één dezelfde factor onder.</p>`},
  'som-teller':{
    snap:`<p>Een deelstreep onder een som betekent: <b>alles</b> erboven wordt gedeeld. Vergelijk het met eerlijk verdelen.</p><div data-uh-anim="he-delen"></div><p>Zou je alleen de knikkers verdelen, dan houden de kinderen de zakjes niet eerlijk. Zo is het ook met de termen.</p>`},
  'gebroken':{geen:'één stap met de controle erbij; het voorbeeld is helemaal uitgewerkt'},
  'gelijknamig':{geen:'dezelfde regel als bij gewone breuken; alleen de min voor de tweede teller is nieuw en die staat in de stap'},
  'gelijknamig-maken':{
    snap:`<p>Met letters doe je precies wat je met getallen doet. Kijk eerst naar ½ + ⅓. De nieuwe noemer is 2 · 3 = 6.</p><p class="uh-som">1/2 + 1/3 = 3/6 + 2/6<br>2/x + 1/(x + 3): nieuwe noemer x(x + 3)</p><p>Elke breuk vermenigvuldig je boven en onder met de noemer van de <b>andere</b> breuk. De waarde blijft dan gelijk.</p>`,
    voorkennis:[{naar:'../rekenen/rekenen-met-breuken.html',tekst:'Rekenen met breuken',waarom:'Daar oefen je het gelijknamig maken met gewone getallen.'}]},
  'tellers':{geen:'werkt de vorige stap uit: haakjes wegwerken en samennemen, zoals bij Haakjes'},
  'vermenigvuldigen':{geen:'één regel met een uitgewerkt voorbeeld; het wegstrepen daarna staat bij Wegstrepen'},
  'kwadraat-eruit':{
    snap:`<p>Waarom mag je een kwadraat uit de wortel halen? Een wortel is de <b>zijde van een vierkant</b>. Kijk naar een vierkant met oppervlakte 18.</p><div data-uh-anim="he-wortel"></div><p>In sommen: √18 = √(9 · 2) = √9 · √2 = 3√2.</p>`},
  'wortel-noemer':{
    meer:`<p>Waarom mag je zomaar met √3 vermenigvuldigen? Omdat je het boven <b>en</b> onder doet. Dan vermenigvuldig je de breuk met √3 / √3, en dat is 1. De waarde verandert niet.</p><p class="uh-som">10 / √5 = 10√5 / 5 = 2√5</p><p>Zo’n antwoord vergelijk je makkelijker met andere antwoorden.</p>`},
  'wortelvergelijking':{geen:'kwadrateren en controleren staan in de stap, met het geval zonder oplossing erbij'},
  'halveer':{
    snap:`<p>Waarom neem je de <b>helft</b>? Teken het. Het stuk met x verdeel je over twee kanten van het vierkant.</p><div data-uh-anim="he-afsplits"></div><p>Het hoekje dat ontbreekt, is altijd de helft in het kwadraat. Dat trek je er weer af.</p>`},
  'corrigeer':{geen:'de correctie volgt uit de vorige stap; het ontbrekende hoekje staat in de animatie daar'},
  'met-min':{geen:'dezelfde aanpak met een negatief getal bij x; de stap rekent het helemaal voor'},
  'exact-oplossen':{geen:'past het afsplitsen toe in een vergelijking; de tussenstappen staan er allemaal'},
  'exact':{geen:'legt het woord exact uit met een voorbeeld; hoe je een wortel herleidt, staat bij Kwadraat eruit halen'},
  'pyth-wortels':{geen:'een uitgewerkt voorbeeld met de stelling van Pythagoras; het herleiden staat bij Kwadraat eruit halen'},
  'exacte-oppervlakte':{geen:'een uitgewerkt voorbeeld; de regel voor wortels vermenigvuldigen staat in de stap'},
  'fout-kwadraat':{geen:'fout en goed staan naast elkaar; de controle met getallen staat bij Pas op'},
  'fout-min':{geen:'fout en goed staan naast elkaar; de controle met een getal staat bij Min voor de haakjes'},
  'fout-wortel-som':{
    snap:`<p>Waarom mag de wortel niet over de plus? Teken het. √(9 + 16) is de <b>schuine zijde</b> van een driehoek met zijden 3 en 4.</p><div data-uh-anim="he-omweg"></div><p>De schuine zijde is altijd korter dan de twee andere zijden samen.</p>`,
    voorkennis:[{naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Daar zie je waarom de schuine zijde de wortel van de som van de kwadraten is.'}]},
  'fout-wegstrepen':{geen:'fout en goed staan naast elkaar; het verdelen van elke term staat bij Een som in de teller'},
  vervolg:[
    {naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar gebruik je haakjes wegwerken, ontbinden en kwadraatafsplitsen om vergelijkingen op te lossen.'},
    {naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Kwadraatafsplitsen geeft de topvorm van een parabool.'}]
};
