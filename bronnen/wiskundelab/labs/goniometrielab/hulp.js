/* Sinus, cosinus, tangens — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met negen animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const GONIOANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,boog,punt,haak,pijl,loop,mens,rij,pk,nl,klem,VAK,INKT}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GRIJS='#8a94a6',GEEL='#f4b03c',G=Math.PI/180;
  const meng=(a,b,u)=>a+(b-a)*u,rond=v=>nl(v,Math.abs(v-Math.round(v))<.02?0:1);

  /* Driehoek ABC met de rechte hoek bij C. Vanuit A is BC overstaand en AC aanliggend; vanuit B wisselen die. */
  const DR=uit.driehoek={A:[60,186],C:[262,186],B:[262,56],vanuit:{A:{overstaand:'BC',aanliggend:'AC',schuin:'AB'},B:{overstaand:'AC',aanliggend:'BC',schuin:'AB'}}};
  const basis=()=>V([DR.A,DR.C,DR.B],{k:'licht',d:2.5})+haak(DR.A,DR.C,DR.B)+T(DR.A[0]-12,DR.A[1]+6,'A',{a:'end'})+T(DR.C[0]+12,DR.C[1]+6,'C',{a:'start'})+T(DR.B[0]+12,DR.B[1]-2,'B',{a:'start'});
  const zijde={BC:(k,t,o)=>L(...DR.B,...DR.C,{k,d:6,o})+T(DR.C[0]+10,121,t,{m:15,k,a:'start',o}),AC:(k,t,o)=>L(...DR.A,...DR.C,{k,d:6,o})+T(161,208,t,{m:15,k,o}),AB:(k,t,o)=>L(...DR.A,...DR.B,{k,d:6,o})+T(150,106,t,{m:15,k,a:'end',o})};
  zet('go-kijk',maak({naam:'Vanuit hoek A van een rechthoekige driehoek worden de overstaande, de aanliggende en de schuine zijde aangewezen',hoog:226,scenes:[
    ['Driehoek ABC met een rechte hoek bij C. Ga in hoek A staan en kijk de driehoek in.',{o:0,a:0,s:0}],
    ['Recht tegenover je, aan de overkant, ligt zijde BC. Dat is de overstaande zijde.',{o:1}],
    ['Zijde AC loopt vanaf jouw hoek naar de rechte hoek. Hij ligt aan jouw hoek vast: de aanliggende zijde.',{a:1}],
    ['Zijde AB ligt tegenover de rechte hoek. Dat is de schuine zijde. Het is altijd de langste zijde.',{s:1}]],
  teken:s=>basis()+punt(...DR.A,34,0,Math.atan(130/202)/G,{k:GEEL})+(s.o>0?pijl(DR.A[0]+40,DR.A[1]-14,DR.C[0]-10,128,{o:s.o})+zijde.BC(ROOD,'overstaand',s.o):'')+(s.a>0?zijde.AC(ORANJE,'aanliggend',s.a):'')+(s.s>0?zijde.AB(VAK,'schuin',s.s):'')}));
  zet('go-wissel',maak({naam:'Een stip loopt van hoek A naar hoek B; de namen overstaand en aanliggend wisselen van zijde, schuin blijft',hoog:226,scenes:[
    ['Vanuit hoek A is BC de overstaande zijde en AC de aanliggende zijde.',{p:0,e:0}],
    ['Loop naar hoek B. Nu ligt AC tegenover je: die is overstaand. En BC ligt aan jouw hoek vast: aanliggend.',{p:1}],
    ['De schuine zijde blijft AB. Die ligt altijd tegenover de rechte hoek, waar je ook staat.',{e:1}]],
  teken:s=>{const b=s.p>.5,n=DR.vanuit[b?'B':'A'],o=Math.abs(2*s.p-1),P=[meng(DR.A[0],DR.B[0],s.p),meng(DR.A[1],DR.B[1],s.p)];
    return basis()+zijde[n.overstaand](ROOD,'overstaand',o)+zijde[n.aanliggend](ORANJE,'aanliggend',o)+zijde.AB(VAK,'schuin',.35+.65*s.e)+C(...P,9,{k:GEEL});}}));

  /* Hellingspercentage en hellingshoek zijn verschillende dingen: 6% is 3,4°, 100% is 45°. */
  const HL=uit.helling={horizontaal:100,omhoog:[6,50,100]};HL.hoek=v=>Math.atan(v/HL.horizontaal)/G;
  zet('go-45',maak({naam:'Een helling wordt steiler: 6 procent is 3,4 graden, 50 procent is 26,6 graden en 100 procent is 45 graden',hoog:226,scenes:[
    ['Een weg stijgt 6 m over 100 m horizontaal. Dat is 6%. De hoek is maar 3,4°.',{v:6}],
    ['Maak de weg steiler: 50 m omhoog over 100 m. Dat is 50%. De hoek is 26,6°.',{v:50}],
    ['100 m omhoog over 100 m: een helling van 100%. De hoek is 45°, niet 90° en niet 100°. Procenten en graden zijn dus iets anders.',{v:100}]],
  teken:s=>{const A=[36,196],m=1.7,B=[A[0]+100*m,A[1]],K=[B[0],A[1]-s.v*m],h=HL.hoek(s.v);
    return V([A,B,K],{k:'licht',d:2})+punt(...A,44,0,h,{k:GEEL})+L(...A,...K,{k:VAK,d:5})+haak(A,B,K,10)+T((A[0]+B[0])/2,216,'100 m',{m:15})+T(B[0]+10,(B[1]+K[1])/2+5,nl(s.v)+' m',{m:15,a:'start'})
      +T(346,60,'helling '+nl(s.v)+'%',{m:17,k:VAK,a:'end'})+T(346,86,'hoek '+nl(h,1)+'°',{m:17,k:ROOD,a:'end'});}}));

  /* Bij een vaste hoek van 35° is overstaand : aanliggend steeds 0,70, hoe groot de driehoek ook is. */
  const VA=uit.vast={hoek:35,a:[4,8,6]};VA.o=a=>a*Math.tan(VA.hoek*G);
  zet('go-vast',maak({naam:'Een rechthoekige driehoek met een hoek van 35 graden wordt groter en kleiner; overstaand gedeeld door aanliggend blijft 0,70',hoog:226,scenes:[
    ['Een rechthoekige driehoek met een hoek van 35°. Aanliggend is 4, overstaand is 2,8. Deel: 2,8 : 4 = 0,70.',{a:4}],
    ['Maak de driehoek 2 keer zo groot. Beide zijden worden 2 keer zo lang: 5,6 : 8 is weer 0,70.',{a:8}],
    ['Bij elke grootte komt er 0,70 uit. Dat getal hoort bij de hoek van 35°. Het heet de tangens van 35°.',{a:6}]],
  teken:s=>{const m=30,A=[36,196],B=[A[0]+m*s.a,A[1]],K=[B[0],A[1]-m*VA.o(s.a)];
    return V([A,B,K],{k:'licht',d:2.5})+punt(...A,40,0,35,{k:GEEL})+T(A[0]+60,A[1]-12,'35°',{m:15})+haak(A,B,K,10)+L(...A,...B,{k:ORANJE,d:5})+L(...B,...K,{k:ROOD,d:5})+T((A[0]+B[0])/2,216,rond(s.a),{m:15,k:ORANJE})+T(B[0]+10,(B[1]+K[1])/2+5,nl(VA.o(s.a),1),{m:15,k:ROOD,a:'start'})
      +T(20,30,'overstaand : aanliggend',{m:15,a:'start'})+T(20,54,'= '+nl(VA.o(s.a),1)+' : '+rond(s.a)+' = 0,70',{m:15,k:VAK,a:'start'});}}));

  /* Een ladder van lengte 1: de hoogte is de sinus, de afstand tot de muur de cosinus. */
  const LA=uit.ladder={hoeken:[40,70,20],sin:h=>Math.sin(h*G),cos:h=>Math.cos(h*G),doel:4/7,zoek:[20,50,34.8]};
  const ladder=(h,extra='')=>{const F=[64,196],m=165,P=pk(...F,m,h),V0=[P[0],F[1]];
    return L(20,F[1],340,F[1],{d:2})+extra+punt(...F,36,0,h,{k:GEEL})+L(...P,...V0,{k:ROOD,d:5})+L(...F,...V0,{k:ORANJE,d:5})+L(...F,...P,{k:VAK,d:6})+haak(F,V0,P,10)+T(...pk(...F,m/2,h).map((v,i)=>v-(i?10:14)),'1',{m:16,k:VAK,a:'end'})+T(F[0]-8,F[1]-10,nl(h,h%1?1:0)+'°',{m:15,a:'end'});};
  zet('go-ladder',maak({naam:'Een ladder van lengte 1 staat onder 40, 70 en 20 graden; de hoogte is de sinus en de afstand de cosinus',hoog:226,scenes:[
    ['Een ladder van 1 m staat onder een hoek van 40°. Hij komt 0,64 m hoog: dat is sin 40°. De voet staat 0,77 m van de muur: dat is cos 40°.',{h:40}],
    ['Zet de ladder steiler: 70°. Hij komt hoger: sin 70° = 0,94. De voet staat dichter bij de muur: cos 70° = 0,34.',{h:70}],
    ['Leg hem vlakker: 20°. Nu is de hoogte klein, 0,34, en de afstand groot, 0,94. De sinus hoort bij de hoogte, de cosinus bij de afstand.',{h:20}]],
  teken:s=>ladder(s.h)+T(346,40,'hoogte '+nl(LA.sin(s.h),2),{m:16,k:ROOD,a:'end'})+T(346,66,'afstand '+nl(LA.cos(s.h),2),{m:16,k:ORANJE,a:'end'})}));
  zet('go-terug',maak({naam:'De ladder van lengte 1 wordt gedraaid tot hij precies de hoogte 0,571 haalt: bij 34,8 graden',hoog:226,scenes:[
    ['Je weet sin A = 4 : 7 ≈ 0,571 en zoekt de hoek. De ladder van lengte 1 moet tot de stippellijn komen. Bij 20° is de hoogte 0,342: te laag.',{h:20}],
    ['Bij 50° is de hoogte 0,766: te hoog. De goede hoek ligt ertussen.',{h:50}],
    ['Bij 34,8° klopt het: sin 34,8° ≈ 0,571. De toets sin⁻¹ doet dit zoeken in één keer.',{h:34.8}]],
  teken:s=>{const y=196-165*LA.doel;return ladder(s.h,L(20,y,340,y,{k:GRIJS,s:1,d:2})+T(340,y-8,'0,571',{m:15,a:'end'}))+T(346,40,'hoogte '+nl(LA.sin(s.h),3),{m:16,k:ROOD,a:'end'});}}));

  /* Kijkhoek: de driehoek begint bij je ogen. Toren 21,5 m, ogen op 1,5 m, afstand 30 m. De schets is niet op schaal. */
  const TO=uit.toren={toren:21.5,ogen:1.5,afstand:30};TO.verschil=TO.toren-TO.ogen;TO.hoek=Math.atan(TO.verschil/TO.afstand)/G;
  zet('go-toren',maak({naam:'Iemand kijkt naar de top van een toren; de driehoek begint op ooghoogte, niet op de grond',hoog:226,scenes:[
    ['Je staat 30 m van een toren van 21,5 m. Je kijkt naar de top.',{e:0,t:0}],
    ['Je ogen zitten niet op de grond, maar op 1,5 m. Teken daar een horizontale lijn naar de toren.',{e:1}],
    ['De driehoek ligt boven die lijn. De hoogte ervan is 21,5 − 1,5 = 20 m. Dus tan α = 20 : 30 en α ≈ 33,7°.',{t:1}]],
  teken:s=>{const gy=200,O=[52,gy-30],tx=262,top=[tx,44],voet=[tx,gy-30];
    return L(16,gy,344,gy,{d:2})+R(tx,44,34,gy-44,{k:'grijs'})+mens(52,gy,1)+L(...O,...top,{k:VAK,d:2.5,s:1})+T(157,gy+20,'30 m',{m:15})+T(tx+44,120,'21,5 m',{m:15,a:'start'})
      +(s.e>0?L(...O,...voet,{k:ORANJE,d:3,o:s.e})+L(tx-8,gy,tx-8,gy-30,{k:ORANJE,d:3,o:s.e})+T(tx-14,gy-10,'1,5 m',{m:14,k:ORANJE,a:'end',o:s.e}):'')
      +(s.t>0?V([O,voet,top],{k:GEEL,o:.45*s.t})+L(...voet,...top,{k:ROOD,d:5,o:s.t})+T(tx-12,112,'20 m',{m:15,k:ROOD,a:'end',o:s.t})+punt(...O,46,0,Math.atan2(126,210)/G,{k:GEEL,o:s.t})+T(O[0]+62,O[1]-10,'α',{m:16,o:s.t}):'');}}));

  /* Gelijkbenige driehoek met benen 10 en basishoeken 40°: de hoogtelijn maakt twee gelijke rechthoekige driehoeken. */
  const VO=uit.vouw={been:10,hoek:40};VO.AD=VO.been*Math.cos(VO.hoek*G);VO.AB=2*VO.AD;
  zet('go-vouw',maak({naam:'In een gelijkbenige driehoek zakt de hoogtelijn uit de top; de driehoek vouwt daarlangs dubbel',hoog:226,scenes:[
    ['Een gelijkbenige driehoek: AC en BC zijn allebei 10, de hoek bij A is 40°. Er is geen rechte hoek.',{d:0,v:1}],
    ['Laat vanuit de top C een lijn recht naar beneden zakken, loodrecht op AB. Dat is de hoogtelijn CD.',{d:1}],
    ['Vouw de driehoek dubbel langs CD. De twee helften passen precies. D ligt dus in het midden van AB, en je hebt een rechthoekige driehoek.',{v:-1}]],
  teken:s=>{const m=15.66,A=[60,190],D=[60+m*VO.AD,190],K=[D[0],190-m*VO.been*Math.sin(VO.hoek*G)],B=[D[0]+s.v*m*VO.AD,190],B0=[D[0]+m*VO.AD,190];
    return V([A,D,K],{k:'licht',r:false})+(s.v<.99?V([D,B0,K],{k:0,r:GRIJS,s:1}):'')+V([D,B,K],{k:s.v<0?GEEL:'licht',r:false,o:s.v<0?.6:1})+lijnpad([K,A,D,B,K],{d:2.5})+punt(...A,36,0,40,{k:GEEL})+T(A[0]+54,A[1]-10,'40°',{m:15})
      +T(A[0]-10,A[1]+6,'A',{a:'end'})+T(B0[0]+10,B0[1]+6,'B',{a:'start'})+T(K[0],K[1]-10,'C')+T((A[0]+K[0])/2-10,(A[1]+K[1])/2-6,'10',{m:15,a:'end'})+T((B0[0]+K[0])/2+10,(B0[1]+K[1])/2-6,'10',{m:15,a:'start',o:klem(s.v)})
      +(s.d>0?lijnpad(loop([K,D],s.d),{k:ROOD,d:4}):'')+(s.d>.95?haak(A,D,K,10,{k:ROOD})+T(D[0],D[1]+20,'D',{k:ROOD}):'');}}));

  /* Balk van 4 bij 3 bij 3: de hoek tussen AG en het grondvlak zit in driehoek ACG. */
  const BA=uit.balk={AB:4,BC:3,CG:3};BA.AC=Math.hypot(BA.AB,BA.BC);BA.hoek=Math.atan(BA.CG/BA.AC)/G;
  zet('go-balk',maak({naam:'In een balk wordt de driehoek ACG gekleurd: de diagonaal AC op de bodem, de ribbe CG rechtop en de lijn AG',hoog:226,scenes:[
    ['Een balk met de lijn AG, van de hoek linksvoor onder naar de hoek rechtsachter boven.',{a:0,b:0}],
    ['Recht onder G ligt C. De ribbe CG staat rechtop op de bodem. Teken op de bodem de lijn AC. Bij C zit dus een rechte hoek.',{a:1}],
    ['Driehoek ACG is rechthoekig. AC = 5 en CG = 3. De hoek bij A is de hoek tussen AG en het grondvlak: tan α = 3 : 5.',{b:1}]],
  teken:s=>{const u=36,A=[66,188],B=[A[0]+4*u,188],K=[B[0]+54,152],D=[A[0]+54,152],op=p=>[p[0],p[1]-3*u],[E,F,Gp,H]=[A,B,K,D].map(op);
    return L(...A,...D,{k:GRIJS,s:1,d:1.5})+L(...D,...K,{k:GRIJS,s:1,d:1.5})+L(...D,...H,{k:GRIJS,s:1,d:1.5})+(s.a>0?V([A,K,Gp],{k:GEEL,r:false,o:.5*s.a})+L(...A,...K,{k:ORANJE,d:4,o:s.a})+L(...K,...Gp,{k:ROOD,d:5,o:s.a})+haak(A,K,Gp,10,{o:s.a}):'')
      +lijnpad([A,B,K,Gp,H,E,A],{d:2.5})+lijnpad([E,F,Gp],{d:2.5})+L(...B,...F,{d:2.5})+L(...A,...Gp,{k:VAK,d:4})
      +T(A[0]-10,A[1]+6,'A',{a:'end'})+T(B[0],B[1]+20,'B')+T(K[0]+12,K[1]+6,'C',{a:'start'})+T(Gp[0]+12,Gp[1]+2,'G',{a:'start'})
      +(s.b>0?T(196,186,'5',{m:16,k:ORANJE,o:s.b})+T(K[0]+12,104,'3',{m:16,k:ROOD,a:'start',o:s.b})+punt(...A,44,Math.atan2(36,202)/G,Math.atan2(144,202)/G,{k:GEEL,o:s.b})+T(A[0]+60,A[1]-28,'α',{m:16,o:s.b}):'');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'overstaand':{
    snap:`<p>De namen van de zijden hangen af van <b>waar je staat</b>. Ga in gedachten in de hoek staan en kijk de driehoek in.</p><div data-uh-anim="go-kijk"></div><p>Overstaand: aan de overkant. Aanliggend: ligt aan jouw hoek. Schuin: tegenover de rechte hoek.</p>`},
  'aanliggend-schuin':{geen:'de animatie bij de vorige stap wijst alle drie de zijden aan'},
  'vanuit-b':{
    snap:`<p>Dezelfde zijde kan dus overstaand <b>of</b> aanliggend zijn. Het hangt af van de hoek waar je vanuit kijkt.</p><div data-uh-anim="go-wissel"></div><p>Markeer daarom bij elke som eerst de hoek waar het om gaat. Benoem pas daarna de zijden.</p>`},
  'hellingsgetal':{geen:'één deling: verticaal gedeeld door horizontaal, met het voorbeeld erbij'},
  'hellingspercentage':{geen:'het hellingsgetal keer 100; het verschil met de hoek staat bij de volgende stap'},
  'hellingshoek':{
    snap:`<p>Een helling van 6% is geen hoek van 6°. Het percentage zegt hoeveel meter je <b>stijgt per 100 meter</b> vooruit. De hoek is iets anders.</p><div data-uh-anim="go-45"></div><p>Van percentage naar hoek ga je met tan⁻¹ van het hellingsgetal.</p>`},
  'tangens':{
    snap:`<p>Waarom is die verhouding steeds hetzelfde getal? Omdat rechthoekige driehoeken met dezelfde hoek <b>gelijkvormig</b> zijn. Ze zijn vergrotingen van elkaar.</p><div data-uh-anim="go-vast"></div><p>Je rekenmachine kent dat getal bij elke hoek. Tik tan 35 in en je krijgt 0,70.</p>`,
    voorkennis:[{naar:'gelijkvormigheidslab.html',tekst:'Gelijkvormigheid',waarom:'Daar zie je dat bij vergroten alle zijden met dezelfde factor meegaan.'}]},
  'zijde-boven':{geen:'één keer vermenigvuldigen, met het voorbeeld erbij; het lastige geval staat bij de volgende stap'},
  'zijde-onder':{
    snap:`<p>Wanneer keer en wanneer delen? Kijk naar een som met gewone getallen. Die heeft dezelfde vorm.</p><p class="uh-som">2 = 10 / 5<br>onbekende boven: 2 × 5 = 10<br>onbekende onder: 10 : 2 = 5</p><p>Staat de onbekende onder de streep, dan deel je het getal boven de streep door de tangens.</p>`},
  'sin-cos':{
    snap:`<p>Sinus en cosinus zijn ook verhoudingen. Je ziet ze het best bij een schuine zijde van <b>lengte 1</b>, zoals een ladder van 1 meter.</p><div data-uh-anim="go-ladder"></div><p>Is de schuine zijde 9 keer zo lang, dan worden hoogte en afstand ook 9 keer zo groot. Daarom vermenigvuldig je met de schuine zijde.</p>`},
  'sin-cos-voorbeeld':{geen:'past de twee verhoudingen van de vorige stap toe; kiezen staat bij Zo kies je'},
  'verhouding':{geen:'een verhouding opschrijven en uitrekenen; het terugzoeken van de hoek staat bij de volgende stap'},
  'inverse':{
    snap:`<p>Bij een hoek geeft sin de verhouding. De inverse gaat <b>de andere kant op</b>: van de verhouding terug naar de hoek. Zie het als zoeken.</p><div data-uh-anim="go-terug"></div><p>Sin⁻¹ betekent hier dus niet “1 gedeeld door sin”. Het is de terugweg.</p>`},
  'ladder':{geen:'het beeld tekent de rechthoekige driehoek in de situatie; de volgende stap kiest de verhouding'},
  'kies-verhouding':{geen:'volgt het stappenplan van Zo kies je, helemaal uitgewerkt'},
  'kijkhoek':{
    snap:`<p>De fout die hier het meest gemaakt wordt: de hele hoogte van de toren gebruiken. Maar je kijkt vanaf <b>je ogen</b>, niet vanaf de grond.</p><div data-uh-anim="go-toren"></div><p>Maak bij zulke sommen altijd eerst een schets met de horizontale lijn op ooghoogte.</p>`},
  'geen-rechte-hoek':{geen:'zegt alleen wanneer je een hulplijn nodig hebt; hoe dat gaat, staat bij de volgende stap'},
  'hoogtelijn':{
    snap:`<p>Waarom ligt D precies in het midden? Dat komt doordat de driehoek <b>gelijkbenig</b> is: links en rechts zijn elkaars spiegelbeeld.</p><div data-uh-anim="go-vouw"></div><p>Bij een driehoek die niet gelijkbenig is, maakt de hoogtelijn ook twee rechthoekige driehoeken. Alleen ligt D dan niet in het midden.</p>`},
  'in-stappen':{geen:'rekent verder in de rechthoekige driehoek van de vorige stap; elke tussenstap staat erbij'},
  'ruimte-driehoek':{
    snap:`<p>In een ruimtefiguur lijken hoeken in de tekening anders dan ze zijn. Zoek daarom een <b>ribbe die rechtop staat</b> op het vlak. Daar zit de rechte hoek.</p><div data-uh-anim="go-balk"></div><p>Teken de driehoek daarna plat en los van de balk, met de maten erbij. Dan reken je zoals altijd.</p>`,
    voorkennis:[{naar:'ruimtelab.html',tekst:'Ruimtefiguren',waarom:'Daar oefen je met ribben, diagonalen en rechte hoeken in een balk.'}]},
  'ruimte-grondvlak':{geen:'de stelling van Pythagoras in het grondvlak, met de getallen erbij'},
  'ruimte-hoek':{geen:'tangens in driehoek ACG, zoals bij Hoek berekenen; de driehoek staat in de animatie twee stappen terug'},
  'ezelsbrug':{geen:'een ezelsbruggetje; wat de drie verhoudingen betekenen, staat bij Tangens en bij Sinus en cosinus'},
  'zo-kies-je':{geen:'een stappenplan van vier korte stappen; het is uitgewerkt bij Toepassen'},
  'fout-graden':{
    meer:`<p>Wat is RAD dan? De <b>radiaal</b> is een andere maat voor hoeken, zoals mijl een andere maat is voor afstand. Een hele cirkel is 360°, en dat is ongeveer 6,28 radialen.</p><p>Je rekenmachine rekent goed, maar leest jouw 45 als 45 radialen. Dat is ruim zeven rondjes. Vandaar de vreemde uitkomst.</p>`},
  'fout-verhouding':{geen:'herhaalt het ezelsbruggetje; kijken vanuit de hoek staat in de animatie bij Zijden benoemen'},
  'fout-terugrekenen':{geen:'fout en goed staan naast elkaar; het terugzoeken staat in de animatie bij Inverse'},
  vervolg:[
    {naar:'pythagoraslab.html',tekst:'Stelling van Pythagoras',waarom:'Ken je twee zijden en zoek je de derde, dan gebruik je Pythagoras in plaats van sinus, cosinus of tangens.'},
    {naar:'verbandenlab.html',tekst:'Periodieke functies en machten',waarom:'Daar zie je golven: de grafieken die bij de sinus horen.'}]
};
