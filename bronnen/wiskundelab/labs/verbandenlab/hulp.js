/* Periodieke functies en machten — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met tien animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const VERBANDANIM=(()=>{
  const {maak,zet,T,L,R,C,lijnpad,rij,pk,nl,klem,draai,VAK,INKT}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',ORANJE='#b45309',GRIJS='#8a94a6';

  /* Een reuzenrad: de as op 6 m, spaken van 4 m, één rondje in 8 minuten. Het bakje begint rechts en gaat omhoog.
     Dat is dezelfde golf als in het lab: evenwichtsstand 6, amplitude 4, periode 8. */
  const RAD=uit.rad={as:6,spaak:4,periode:8};RAD.h=t=>RAD.as+RAD.spaak*Math.sin(2*Math.PI*t/RAD.periode);RAD.top=RAD.as+RAD.spaak;RAD.dal=RAD.as-RAD.spaak;
  const rad=(t,tmax,{golf=true,extra=''}={})=>{const cx=68,gy=190,m=14,Y=h=>gy-m*h,X=u=>158+187*u/tmax,[bx,by]=pk(cx,Y(RAD.as),RAD.spaak*m,360*t/RAD.periode),n=Math.max(2,Math.round(12*t));
    return {X,Y,svg:L(8,gy,348,gy,{d:2})+extra+L(cx,Y(RAD.as),cx-22,gy,{k:GRIJS,d:4})+L(cx,Y(RAD.as),cx+22,gy,{k:GRIJS,d:4})+C(cx,Y(RAD.as),RAD.spaak*m,{k:'none',d:3})
      +rij(4,k=>{const [a,b]=pk(cx,Y(RAD.as),RAD.spaak*m,360*t/RAD.periode+45*k),[c,d]=pk(cx,Y(RAD.as),RAD.spaak*m,360*t/RAD.periode+45*k+180);return L(a,b,c,d,{k:GRIJS,d:1.5});})
      +L(158,gy,158,Y(11),{d:2})+[2,6,10].map(v=>L(154,Y(v),162,Y(v),{d:2})+T(150,Y(v)+5,String(v),{m:14,a:'end'})).join('')
      +rij(tmax/4,k=>L(X(4*k+4),gy-5,X(4*k+4),gy+5,{d:2})+T(X(4*k+4),gy+22,String(4*k+4),{m:14}))+T(346,gy-8,'t',{m:14,a:'end'})
      +(golf&&t>0?lijnpad(Array.from({length:n+1},(_,i)=>[X(t*i/n),Y(RAD.h(t*i/n))]),{k:VAK,d:3}):'')+L(bx,by,X(t),by,{k:ROOD,s:1,d:1.5})+C(X(t),by,5,{k:ROOD,r:'#fff'})+C(bx,by,8,{k:2})};};

  zet('ve-rad',maak({naam:'Een reuzenrad draait twee rondjes; de hoogte van het bakje tekent twee keer dezelfde golf',hoog:222,scenes:[
    ['Een reuzenrad. De grafiek rechts geeft de hoogte van het gele bakje.',{t:0}],
    ['Na 8 minuten is het bakje één keer rond. De grafiek heeft één hele golf getekend: één periode.',{t:8}],
    ['Het tweede rondje is precies gelijk aan het eerste. De golf herhaalt zich. De periode is de tijd van één rondje: 8.',{t:16}]],
  teken:s=>rad(s.t,16).svg}));

  zet('ve-as',maak({naam:'Het reuzenrad met lijnen op 10 meter, 2 meter en de as op 6 meter; de spaak is 4 meter',hoog:222,scenes:[
    ['Het rad draait één rondje. Kijk hoe hoog het bakje komt.',{t:0,a:0,b:0,c:0}],
    ['Het bakje komt hoogstens op 10 m en minstens op 2 m.',{t:8,a:1}],
    ['Precies daartussen zit de as, op 6 m. Dat is de evenwichtsstand: (10 + 2) : 2 = 6.',{b:1}],
    ['Van de as naar de top is 4 m. Dat is de spaak van het rad. Het is ook de amplitude: 10 − 6 = 4.',{c:1}]],
  teken:s=>{const Y=h=>190-14*h,lijn=(h,k,o)=>L(12,Y(h),345,Y(h),{k,s:1,d:2,o});
    return rad(s.t,8,{extra:(s.a>0?lijn(RAD.top,ORANJE,s.a)+lijn(RAD.dal,ORANJE,s.a):'')+(s.b>0?lijn(RAD.as,VAK,s.b):'')}).svg+(s.c>0?L(68,Y(RAD.as),68,Y(RAD.top),{k:ROOD,d:5,o:s.c})+T(80,Y(8)+5,'4',{k:ROOD,a:'start',o:s.c}):'');}}));

  zet('ve-kwart',maak({naam:'Het bakje van het reuzenrad staat rechts, boven, links en onder; dat geeft vier punten van de golf',hoog:222,scenes:[
    ['Start: het bakje hangt rechts, op de hoogte van de as. Zet het punt (0, 6).',{t:0,g:0}],
    ['Een kwart rondje later, na 2 minuten, is het bakje boven: de top (2, 10).',{t:2}],
    ['Weer een kwart verder, bij t = 4, is het terug op de hoogte van de as: (4, 6).',{t:4}],
    ['Bij t = 6 is het bakje onder: het dal (6, 2).',{t:6}],
    ['Bij t = 8 is het rondje af: (8, 6). Teken nu een vloeiende golf door de vijf punten.',{t:8,g:1}]],
  teken:s=>{const B=rad(s.t,8,{golf:false});
    return B.svg+(s.g>0?lijnpad(Array.from({length:65},(_,i)=>[B.X(i/8),B.Y(RAD.h(i/8))]),{k:VAK,d:3,o:s.g}):'')+rij(5,k=>s.t>=2*k-.02?C(B.X(2*k),B.Y(RAD.h(2*k)),6,{k:VAK,r:'#fff'}):'');}}));

  /* y(50) bij periode 8: zes hele periodes (48) en dan nog 2. */
  const SP=uit.sprong={t:50,periode:8};SP.heel=Math.floor(SP.t/SP.periode);SP.rest=SP.t-SP.heel*SP.periode;
  zet('ve-sprong',maak({naam:'Op een tijdlijn tot 50 worden zes sprongen van 8 gemaakt; er blijft een stukje van 2 over',hoog:170,scenes:[
    ['Je wilt y weten bij t = 50. De periode is 8.',{n:0,r:0}],
    ['Na elke 8 is de grafiek weer waar hij begon. Maak sprongen van 8: na 6 sprongen ben je bij 48.',{n:6}],
    ['Er blijft nog 2 over. De grafiek doet bij t = 50 dus hetzelfde als bij t = 2: y(50) = y(2).',{r:1}]],
  teken:s=>{const X=v=>20+6.4*v,y=96,boog=(a,b,k,o)=>`<path d="M${X(a)} ${y} Q${(X(a)+X(b))/2} ${y-34} ${X(b)} ${y}" fill="none" stroke="${k}" stroke-width="2.5" opacity="${o}"/>`;
    return L(14,y,346,y,{d:2.5})+rij(7,k=>L(X(8*k),y-6,X(8*k),y+6,{d:2})+T(X(8*k),y+26,String(8*k),{m:14}))+rij(6,k=>{const o=klem(s.n-k);return o>0?boog(8*k,8*k+8,VAK,o):'';})
      +C(X(50),y,6,{k:ROOD,r:'#fff'})+T(X(50),y-14,'50',{m:15,k:ROOD})+(s.r>0?L(X(48),y,X(50),y,{k:ROOD,d:6,o:s.r})+T(180,150,'50 = 6 × 8 + 2',{m:18,k:VAK,o:s.r}):'')+(s.n>5.9?T(X(24),y-34,'6 sprongen van 8',{m:14,k:VAK}):'');}}));

  /* Hoe hoger de even macht, hoe platter bij 0 en hoe steiler daarbuiten. */
  const MA=uit.macht={f:(x,n)=>Math.abs(x)**n,dicht:.5,ver:1.5};
  zet('ve-macht',maak({naam:'De grafiek van y = x² verandert in y = x⁴ en y = x⁶: platter bij 0 en steiler daarbuiten',hoog:214,scenes:[
    ['De grafiek van y = x². Bij x = 0,5 is y = 0,25. Bij x = 1,5 is y = 2,25.',{n:2}],
    ['Nu y = x⁴. Een getal tussen 0 en 1 wordt door een hogere macht kleiner: 0,5⁴ ≈ 0,06. Een getal boven 1 wordt juist groter: 1,5⁴ ≈ 5,06.',{n:4}],
    ['Bij y = x⁶ is dat nog sterker. Daarom is de grafiek platter bij 0 en steiler daarbuiten. Door (1, 1) en (−1, 1) gaan ze allemaal.',{n:6}]],
  teken:(s,i)=>{const S=stelsel({x:[-2,2],y:[-1,8],h:178});
    return S.raster({xs:[-2,-1,1,2],ys:[2,4,6]})+S.graf(x=>x*x,{k:GRIJS,s:1,d:2})+S.graf(x=>MA.f(x,s.n),{k:VAK})+[MA.dicht,MA.ver].map(x=>MA.f(x,s.n)<=8?C(S.X(x),S.Y(MA.f(x,s.n)),6,{k:ROOD,r:'#fff'}):'').join('')
      +C(S.X(1),S.Y(1),4,{k:INKT,r:false})+C(S.X(-1),S.Y(1),4,{k:INKT,r:false})+T(S.X(.12),S.Y(7.2)+4,'y = x'+['²','⁴','⁶'][i],{k:VAK,a:'start'});}}));

  /* Puntsymmetrie: een halve draai om (0, 0) legt de grafiek van y = x³ op zichzelf. */
  const DR=uit.draai={f:x=>x**3,P:[2,8]};DR.Q=DR.P.map(v=>-v);
  zet('ve-draai',maak({naam:'De grafiek van y = x³ draait een halve slag om de oorsprong en valt weer op zichzelf',hoog:226,scenes:[
    ['De grafiek van y = x³, met het punt P(2, 8).',{h:0,e:0}],
    ['Draai de hele grafiek een halve slag om (0, 0). P komt terecht in (−2, −8).',{h:180}],
    ['Dat punt ligt ook op de grafiek, want (−2)³ = −8. De gedraaide grafiek valt precies op de oude: puntsymmetrie.',{e:1}]],
  teken:s=>{const S=stelsel({x:[-3,3],y:[-10,10],h:190,ystap:2}),O=[S.X(0),S.Y(0)],pt=Array.from({length:41},(_,i)=>{const x=-2.1+4.2*i/40;return [S.X(x),S.Y(DR.f(x))];}),[P]=draai([[S.X(2),S.Y(8)]],O,s.h);
    return S.raster({xs:[-2,2],ys:[-8,-4,4,8]})+lijnpad(pt,{k:GRIJS,s:1,d:2})+lijnpad(draai(pt,O,s.h),{k:VAK,d:3})+C(...O,5,{k:INKT,r:false})+C(...P,7,{k:ROOD,r:'#fff'})
      +T(P[0]+(s.h>90?-12:12),P[1]+5,s.h<1?'P(2, 8)':s.h>179?'(−2, −8)':'',{m:15,k:ROOD,a:s.h>90?'end':'start'});}}));

  /* xⁿ = c als snijpunt van de grafiek met de horizontale lijn y = c. */
  const SN=uit.snij={even:{f:x=>x**4,c:[16,-16],opl:c=>c>0?[-(c**.25),c**.25]:c===0?[0]:[]},oneven:{f:x=>x**3,c:[8,-8],opl:c=>[Math.cbrt(c)]}};
  const snij=(M,macht)=>s=>{const S=stelsel({x:[-3,3],y:[-20,30],h:186,ystap:5}),x=M.opl(s.c);
    return S.raster({xs:[-2,-1,1,2],ys:[-10,10,20]})+S.graf(M.f,{k:VAK})+L(S.X(-3),S.Y(s.c),S.X(3),S.Y(s.c),{k:ORANJE,d:3})+T(S.X(1),S.Y(s.c)+(s.c<0?20:-8),'y = '+nl(Math.round(s.c)),{m:15,k:ORANJE})
      +x.map(v=>(s.v>0?L(S.X(v),S.Y(s.c),S.X(v),S.Y(0),{k:ROOD,s:1,d:2,o:s.v}):'')+C(S.X(v),S.Y(s.c),7,{k:ROOD,r:'#fff'})).join('')+T(S.X(.15),S.Y(25),'y = x'+macht,{k:VAK,a:'start'});};
  zet('ve-even',maak({naam:'De lijn y = 16 snijdt de grafiek van y = x⁴ twee keer; de lijn y = −16 snijdt hem niet',hoog:222,scenes:[
    ['x⁴ = 16 oplossen is: waar snijdt de lijn y = 16 de grafiek van y = x⁴?',{c:16,v:0}],
    ['Op twee plekken: bij x = 2 en bij x = −2. Een even macht maakt van een negatief getal een positief getal.',{v:1}],
    ['Schuif de lijn naar y = −16. Hij ligt nu helemaal onder de grafiek. Er is geen snijpunt, dus geen oplossing.',{c:-16}]],
  teken:snij(SN.even,'⁴')}));
  zet('ve-oneven',maak({naam:'De lijn y = 8 snijdt de grafiek van y = x³ één keer; de lijn y = −8 ook',hoog:222,scenes:[
    ['x³ = 8 oplossen is: waar snijdt de lijn y = 8 de grafiek van y = x³?',{c:8,v:0}],
    ['Op één plek: bij x = 2. De grafiek loopt alleen maar omhoog en komt dus maar één keer op elke hoogte.',{v:1}],
    ['Schuif de lijn naar y = −8. Weer precies één snijpunt: x = −2. Deze grafiek komt ook onder de x-as.',{c:-8}]],
  teken:snij(SN.oneven,'³')}));

  /* Omgekeerd evenredig: een terras van 24 m². Twee keer zo diep is twee keer zo smal. */
  const TE=uit.terras={opp:24,d:[2,4,8]};TE.b=d=>TE.opp/d;
  zet('ve-terras',maak({naam:'Een rechthoek van 24 vierkante meter wordt dieper en smaller: 2 bij 12, 4 bij 6 en 8 bij 3',hoog:228,scenes:[
    ['Een terras van 24 m². Het is 2 m diep. Dan is het 12 m breed: 2 × 12 = 24.',{d:2}],
    ['Maak het 2 keer zo diep: 4 m. De oppervlakte blijft 24. De breedte wordt dus 2 keer zo klein: 6 m.',{d:4}],
    ['Nog eens 2 keer zo diep: 8 m. De breedte is nu 3 m. Diepte keer breedte blijft steeds 24. Dat is omgekeerd evenredig.',{d:8}]],
  teken:s=>{const m=22,b=TE.b(s.d),y=200-m*s.d,rond=v=>nl(v,Math.abs(v-Math.round(v))<.02?0:1);
    return R(56,y,m*b,m*s.d,{k:1})+T(56+m*b/2,y+m*s.d/2+6,'24 m²',{m:16})+T(56+m*b/2,220,rond(b)+' m breed',{m:15})+T(48,y+m*s.d/2+5,rond(s.d)+' m',{m:15,a:'end'});}}));

  /* Trapgrafiek: € 2 voor het eerste uur, € 1,50 voor elk volgend begonnen uur. */
  const PK=uit.parkeer={eerste:2,volgend:1.5};PK.prijs=t=>t<=0?0:PK.eerste+PK.volgend*(Math.ceil(t-1e-9)-1);
  zet('ve-parkeer',maak({naam:'Een punt loopt over een trapgrafiek van parkeerkosten; bij elk nieuw uur springt de prijs omhoog',hoog:226,scenes:[
    ['Parkeren: € 2 voor het eerste uur. Na een half uur betaal je dus € 2.',{t:.5}],
    ['Zodra het tweede uur begint, springt de prijs naar € 3,50. Ook als je maar een paar minuten in dat uur staat.',{t:1.5}],
    ['Bij 2,5 uur ben je aan het derde uur begonnen. Je betaalt 3 uur: € 5.',{t:2.5}],
    ['Precies 3 uur? Dan is het vierde uur nog niet begonnen. Je betaalt nog steeds € 5. Daar staat het dichte rondje.',{t:3}]],
  teken:s=>{const S=stelsel({x:[0,4],y:[0,7],h:176}),p=PK.prijs(s.t);
    return S.raster({xs:[1,2,3,4],ys:[1,2,3,4,5,6],xnaam:'t',ynaam:'€'})+rij(4,k=>{const y=S.Y(PK.prijs(k+1));return L(S.X(k),y,S.X(k+1),y,{k:VAK,d:3.5})+C(S.X(k),y,5,{k:0,r:VAK,d:2.5})+C(S.X(k+1),y,5,{k:VAK,r:VAK});})
      +L(S.X(s.t),S.Y(0),S.X(s.t),S.Y(p),{k:ROOD,s:1,d:2})+C(S.X(s.t),S.Y(p),7,{k:ROOD,r:'#fff'})+T(S.X(.15),S.Y(6.2)+5,nl(s.t,1)+' uur: € '+nl(p,2),{m:16,k:ROOD,a:'start'});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'herhaling':{
    snap:`<p>Periodiek betekent: iets gaat steeds <b>hetzelfde rondje</b>. Denk aan een bakje in een reuzenrad. De grafiek van de hoogte tekent bij elk rondje dezelfde golf.</p><div data-uh-anim="ve-rad"></div><p>De periode is de tijd van één heel rondje. In de grafiek is dat de breedte van één hele golf.</p>`},
  'evenwicht-amplitude':{
    snap:`<p>Twee moeilijke woorden. In het reuzenrad zijn het gewone dingen: de <b>as</b> en de <b>spaak</b>.</p><div data-uh-anim="ve-as"></div><p>Evenwichtsstand: het midden tussen hoogste en laagste punt. Amplitude: hoe ver de grafiek daar boven en onder komt.</p>`},
  'ver-vooruit':{
    snap:`<p>Je hoeft de grafiek niet tot 50 door te tekenen. Elke hele periode brengt je terug bij het begin. Die mag je dus <b>weglaten</b>.</p><div data-uh-anim="ve-sprong"></div><p>Deel de tijd door de periode. Alleen de rest telt: daar lees je af.</p>`},
  'grafiek-tekenen':{
    snap:`<p>Waarom vier gelijke stukken? Kijk naar het bakje. Na elk <b>kwart rondje</b> staat het op een bijzondere plek: rechts, boven, links of onder.</p><div data-uh-anim="ve-kwart"></div><p>Die plekken geven de vijf punten die je nodig hebt. Daartussen loopt de golf vloeiend.</p>`},
  'even-macht':{
    snap:`<p>Waarom wordt de grafiek platter én steiler? Dat ligt aan wat een macht doet met kleine en met grote getallen.</p><div data-uh-anim="ve-macht"></div><p>De vorm blijft een dal, want een even macht van een negatief getal is positief: (−2)⁴ = 16.</p>`},
  'oneven-macht':{
    snap:`<p>Puntsymmetrisch betekent: draai de grafiek een <b>halve slag</b> om het symmetriepunt en hij ligt weer op zichzelf.</p><div data-uh-anim="ve-draai"></div><p>Dat komt doordat een oneven macht het minteken bewaart: (−2)³ = −8. Bij elk punt hoort dus een punt recht tegenover.</p>`},
  'verschuiven':{
    snap:`<p>Waar ligt de top? Zoek de x waarvoor het haakje <b>0</b> wordt. Kleiner dan 0 kan een vierde macht niet worden.</p><p class="uh-som">y = 2(x − 3)⁴ + 1<br>x = 3 geeft 2 · 0⁴ + 1 = 1</p><p>De top is dus (3, 1). Let op het teken: bij x − 3 schuift de grafiek naar rechts, niet naar links.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar zie je in een animatie hoe y = (x − 3)² naar rechts schuift.'}]},
  'vgl-even':{
    snap:`<p>Twee oplossingen, of geen: dat zie je het best in de grafiek. De oplossingen zijn de plekken waar een <b>horizontale lijn</b> de grafiek snijdt.</p><div data-uh-anim="ve-even"></div><p>Bij x⁴ = 81 gaat het net zo: de lijn y = 81 snijdt de grafiek bij 3 en bij −3.</p>`},
  'vgl-oneven':{
    snap:`<p>Bij een oneven macht is er altijd precies één oplossing. Kijk weer naar de horizontale lijn.</p><div data-uh-anim="ve-oneven"></div><p>Bij x³ = −64 ligt de lijn onder de x-as. Het snijpunt ligt dan links: x = −4, want (−4)³ = −64.</p>`},
  'vrijmaken':{geen:'gewoon een vergelijking oplossen tot xⁿ alleen staat; de laatste stap staat bij de twee stappen hiervoor'},
  'fout-periode':{geen:'fout en goed staan naast elkaar; het rondje van het reuzenrad staat bij Herhaling'},
  'fout-amplitude':{geen:'fout en goed staan naast elkaar; de as en de spaak staan bij Evenwichtsstand en amplitude'},
  'fout-macht-eerst':{geen:'één rekenregel met een uitgewerkt voorbeeld: eerst de macht, dan vermenigvuldigen'},
  'machtsverband':{geen:'de tabel en de kromme staan in het beeld; het is tabel maken en punten tekenen'},
  'wortelverband':{geen:'zelfde werkwijze als bij het machtsverband, met de kromme in het beeld'},
  'inklemmen':{geen:'gericht proberen met een uitgewerkte tabel; elke stap staat erbij'},
  'omgekeerd-evenredig':{
    snap:`<p>Omgekeerd evenredig klinkt lastig. Het betekent alleen: de twee getallen vermenigvuldigd geven <b>steeds hetzelfde</b>. Wordt de één groter, dan moet de ander kleiner.</p><div data-uh-anim="ve-terras"></div><p>In de grafiek zie je daarom een kromme die daalt, maar de assen nooit raakt.</p>`},
  'trapgrafiek':{
    snap:`<p>Waarom een trap en geen schuine lijn? Je betaalt per <b>begonnen</b> uur. De prijs groeit dus niet geleidelijk, maar springt.</p><div data-uh-anim="ve-parkeer"></div><p>Open rondje: deze prijs geldt hier nog net niet. Dicht rondje: hier geldt hij wel.</p>`},
  vervolg:[
    {naar:'groeilab.html',tekst:'Groei',waarom:'Daar werk je met exponentiële verbanden: de variabele staat dan in de exponent.'},
    {naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar reken je met sinus, cosinus en tangens in rechthoekige driehoeken.'}]
};
