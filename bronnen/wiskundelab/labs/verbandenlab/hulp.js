/* Periodieke functies en machten — hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met zeventien animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
const VERBANDANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,pijl,mens,draai,rij,pk,nl,klem,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GRIJS='#8a94a6';
  const stip=(S,x,y,k=ROOD,o)=>C(S.X(x),S.Y(y),6,{k,r:'#fff',o});
  const kan=v=>klem(v),heel=v=>nl(v,Number.isInteger(+v.toFixed(3))?0:1);
  /* Een blokje van 1 bij 1 bij 1 op plek (i, j, k): naar rechts, omhoog en naar achteren. m = de maat in pixels. */
  const blokje=(x,y,m,i,j,k,kl=1)=>{const d=m*.38,X=x+i*m+k*d,Y=y-j*m-k*d;return V([[X,Y-m],[X+d,Y-m-d],[X+m+d,Y-m-d],[X+m,Y-m]],{k:'#e1edf9',d:1.2})+V([[X+m,Y],[X+m+d,Y-d],[X+m+d,Y-m-d],[X+m,Y-m]],{k:'#b9c9ee',d:1.2})+R(X,Y-m,m,m,{k:kl,d:1.2});};
  const stapel=(x,y,m,l,h,b,kl)=>rij(b,q=>rij(h,j=>rij(l,i=>blokje(x,y,m,i,j,b-1-q,kl))));

  /* Reuzenrad: de hoogte van het bakje, met dezelfde maat in het rad en in de grafiek. Eén ronde duurt 8 minuten. */
  const RA=uit.rad={T:8,h:t=>50-50*Math.cos(2*Math.PI*t/8)};
  zet('vb-rad',maak({naam:'Een reuzenrad draait; ernaast ontstaat de grafiek van de hoogte',hoog:206,scenes:[
    ['Je stapt onderin een reuzenrad. De grafiek ernaast tekent hoe hoog je zit.',{t:0,p:0}],
    ['Na een halve ronde zit je bovenin. Dat is de top van de grafiek.',{t:4}],
    ['Na een hele ronde ben je weer onderin. Dit stuk van de grafiek is één periode: 8 minuten.',{t:8,p:1}],
    ['De tweede ronde tekent precies hetzelfde stuk nog een keer. Daarom herhaalt de grafiek zich.',{t:16}]],
  teken:s=>{const x=t=>158+11.5*t,y=h=>150-1.2*h,[bx,by]=[74+60*Math.sin(2*Math.PI*s.t/8),y(RA.h(s.t))],n=Math.max(1,Math.ceil(s.t*6)),p=Array.from({length:n+1},(_,i)=>{const t=s.t*i/n;return [x(t),y(RA.h(t))];});
    return L(74,90,50,166,{d:4,k:GRIJS})+L(74,90,98,166,{d:4,k:GRIJS})+C(74,90,60,{k:'none',d:3})+rij(8,i=>{const q=pk(74,90,60,s.t*45+i*45);return L(74,90,...q,{d:1,k:GRIJS})+C(...q,5,{k:'licht',d:1.4});})+L(10,166,350,166,{d:2})
      +L(158,166,158,20,{d:2})+T(158,14,'hoogte',{m:14})+T(346,184,'tijd',{m:14,a:'end'})+(s.t<15.9?L(bx,by,x(s.t),by,{k:ROOD,s:1,d:2}):'')+lijnpad(p,{k:VAK,d:3})+C(bx,by,9,{k:2})+C(x(s.t),by,6,{k:ROOD,r:'#fff'})
      +(s.p>0?L(x(0),176,x(8),176,{k:BRUIN,d:3,o:s.p})+T(x(4),195,'1 periode',{m:14,k:BRUIN,o:s.p}):'');}}));

  /* Dobber tussen 2 en 8 dm: het midden is 5, de uitslag 3. */
  const DO=uit.dobber={hoog:8,laag:2};DO.midden=(DO.hoog+DO.laag)/2;DO.uitslag=DO.hoog-DO.midden;
  zet('vb-dobber',maak({naam:'Een dobber gaat op de golven op en neer tussen 2 en 8; 5 is het midden',hoog:208,scenes:[
    ['Een dobber gaat op en neer op de golven. Op zijn hoogst zit hij bij 8.',{y:8,e:0,a:0}],
    ['Op zijn laagst zit hij bij 2.',{y:2}],
    ['Precies ertussen ligt de evenwichtsstand: (8 + 2) : 2 = 5. Daar ligt het water als er geen golven zijn.',{y:5,e:1}],
    ['Vanaf 5 gaat de dobber 3 omhoog en ook 3 omlaag. Die 3 is de amplitude.',{y:8,a:1}]],
  teken:s=>{const Y=v=>192-18*v,g=x=>5+(s.y-5)*Math.cos((x-190)/34),p=[];for(let x=60;x<=330;x+=5)p.push([x,Y(g(x))]);
    return V([...p,[330,204],[60,204]],{k:'licht',r:false})+lijnpad(p,{k:VAK,d:3})+L(60,Y(0),60,Y(10),{d:3})+rij(6,i=>L(54,Y(2*i),66,Y(2*i),{d:2})+T(46,Y(2*i)+5,2*i,{m:14,a:'end'}))
      +(s.e>0?L(60,Y(5),330,Y(5),{k:BRUIN,s:1,o:s.e})+T(330,Y(5)-8,'evenwichtsstand 5',{m:14,k:BRUIN,a:'end',o:s.e}):'')+(s.a>0?pijl(136,Y(5),136,Y(8),{k:ROOD,o:s.a})+T(126,Y(6.5)+5,'3',{k:ROOD,o:s.a})+pijl(136,Y(5),136,Y(2),{k:ROOD,o:s.a})+T(126,Y(3.5)+5,'3',{k:ROOD,o:s.a}):'')
      +L(190,Y(s.y)-26,190,Y(s.y),{d:3})+C(190,Y(s.y),11,{k:2});}}));

  /* Met sprongen van één periode terug: 17 → 12 → 7 → 2. */
  const SP=uit.sprong={T:5,t:17,f:t=>3+2*Math.sin(2*Math.PI*t/5)};SP.rest=SP.t%SP.T;SP.keer=(SP.t-SP.rest)/SP.T;
  zet('vb-sprong',maak({naam:'Vanaf t = 17 springt een punt steeds één periode terug, tot t = 2',hoog:196,scenes:[
    ['Een golf met periode 5. Je wilt weten hoe hoog hij is bij t = 17.',{t:17}],
    ['Spring één periode terug, naar t = 12. Je staat op dezelfde plek van de golf, dus even hoog.',{t:12}],
    ['Spring nog twee keer 5 terug: t = 7 en t = 2. De hoogte verandert niet.',{t:2}],
    ['17 = 3 × 5 + 2. Drie hele rondjes mag je dus weglaten. Lees af bij t = 2.',{r:1}]],
  teken:s=>{const S=stelsel({x:[0,20],y:[0,6],h:130,b:20,ystap:2}),d=(17-s.t)/5,hop=Math.floor(d+1e-6),q=d-hop;
    return S.raster({xs:[2,7,12,17],ys:[2,4],xnaam:'t'})+S.graf(SP.f,{k:VAK})+rij(Math.ceil(d-1e-6),i=>{const deel=i<hop?1:q,p=[];for(let j=0;j<=20;j++){const w=j/20*deel;p.push([S.X(17-5*i-5*w),S.Y(SP.f(2))-26*4*w*(1-w)*.8]);}return lijnpad(p,{k:ROOD,d:2.5});})
      +L(S.X(s.t),S.Y(0),S.X(s.t),S.Y(SP.f(2)),{k:ROOD,s:1,d:1.5})+C(S.X(s.t),S.Y(SP.f(2))-26*4*q*(1-q)*.8,7,{k:ROOD,r:'#fff'})+T(180,190,`t = ${heel(s.t)}`,{k:ROOD});}}));

  /* Een golf tekenen: evenwichtsstand 5, amplitude 3, periode 12, dus vier stukken van 3. */
  const GT=uit.golf={e:5,a:3,T:12,f:t=>5+3*Math.sin(2*Math.PI*t/12),punten:[[0,5],[3,8],[6,5],[9,2],[12,5]]};
  zet('vb-tekenen',maak({naam:'Een golf tekenen in vier stappen: lijn, vier stukken, vijf punten, vloeiende lijn',hoog:204,scenes:[
    ['Een golf met evenwichtsstand 5, amplitude 3 en periode 12. Begin met de lijn op 5.',{e:1,v:0,n:0,g:0}],
    ['Verdeel de periode in vier gelijke stukken: 12 : 4 = 3.',{v:1}],
    ['Zet de punten: begin op 5, dan top 8, weer 5, dal 2 en weer 5.',{n:5}],
    ['Trek er een vloeiende lijn door. Maak geen scherpe punten: bij de top en het dal loopt hij even vlak.',{g:12}]],
  teken:s=>{const S=stelsel({x:[0,12],y:[0,10],h:160,ystap:2});
    return S.raster({xs:[3,6,9,12],ys:[2,5,8],xnaam:'t'})+L(S.X(0),S.Y(5),S.X(12),S.Y(5),{k:BRUIN,s:1})+(s.v>0?[3,6,9,12].map(t=>L(S.X(t),S.Y(0),S.X(t),S.Y(10),{k:GRIJS,s:1,o:s.v})).join(''):'')+S.graf(GT.f,{k:VAK},0,s.g)+GT.punten.map(([x,y],i)=>s.n>i+.01?stip(S,x,y,ROOD,s.n-i):'').join('');}}));

  /* xⁿ bij x = 0,5 en x = 1,25: onder de 1 wordt een macht kleiner, boven de 1 groter. */
  uit.plat={klein:n=>.5**n,groot:n=>1.25**n};
  zet('vb-plat',maak({naam:'De grafiek van xⁿ wordt bij een hogere macht platter in het midden en steiler aan de zijkanten',hoog:222,scenes:[
    ['Dit is y = x². Volg twee punten: x = 0,5 en x = 1,25.',{n:2}],
    ['Nu y = x⁴. Bij 0,5 vermenigvuldig je steeds met een half. De uitkomst wordt kleiner: 0,25 wordt 0,06.',{n:4}],
    ['Bij y = x⁶ gaat dat verder. Bij 1,25 wordt de uitkomst juist steeds groter. Zo ontstaat een platte bodem met steile benen.',{n:6}]],
  teken:s=>{const S=stelsel({x:[-2,2],y:[0,5],h:176}),f=x=>Math.abs(x)**s.n,p=(x,k)=>L(S.X(x),S.Y(0),S.X(x),S.Y(f(x)),{k,d:3})+stip(S,x,f(x),k)+T(S.X(x)+(x>1?12:-6),S.Y(f(x))-(x>1?-4:10),nl(f(x),2),{m:14,k,a:x>1?'start':'middle'});
    return S.raster({xs:[-1,1,2],ys:[1,2,3,4]})+S.graf(x=>x*x,{k:GRIJS,s:1,d:2})+S.graf(f,{k:VAK})+p(.5,ROOD)+p(1.25,BRUIN)+T(80,40,'n = '+heel(s.n),{k:VAK});}}));

  /* y = x³: een halve draai om (0, 0) legt de rechterhelft op de linkerhelft. */
  uit.derde=[2,-2].map(x=>x**3);
  zet('vb-draai',maak({naam:'De rechterhelft van y = x³ draait een halve slag om de oorsprong en past op de linkerhelft',hoog:220,scenes:[
    ['De rechterhelft van y = x³. Bij x = 2 is de hoogte 2 · 2 · 2 = 8.',{h:0,l:0}],
    ['Links is x negatief: −2 · −2 · −2 = −8. Min keer min is plus, en dan nog een min maakt weer min. Het punt ligt dus onder de as.',{l:1}],
    ['Draai de rechterhelft een halve slag om (0, 0). Hij past precies op de linkerhelft. Daarom heet (0, 0) het symmetriepunt.',{h:180}]],
  teken:s=>{const S=stelsel({x:[-3,3],y:[-10,10],h:184,ystap:5}),half=Array.from({length:31},(_,i)=>S.P(2.1*i/30,(2.1*i/30)**3)),O=S.P(0,0);
    return S.raster({xs:[-2,2],ys:[-5,5]})+lijnpad(half,{k:VAK,d:3})+(s.l>0?S.graf(x=>x**3,{k:GRIJS,s:1,d:3,o:s.l},-2.1,0)+stip(S,-2,-8,ROOD,s.l)+T(S.X(-2)-12,S.Y(-8)+4,'−8',{m:14,k:ROOD,a:'end',o:s.l}):'')+stip(S,2,8)+T(S.X(2)+12,S.Y(8)+4,'8',{m:14,k:ROOD,a:'start'})
      +(s.h>.5?lijnpad(draai(half,O,s.h),{k:ROOD,d:3}):'')+C(...O,5,{k:2});}}));

  /* y = (x + 2)³ − 1: het haakje is 0 bij x = −2. */
  const VS=uit.schuif={f:x=>(x+2)**3-1,punt:[-2,-1]};
  zet('vb-schuif',maak({naam:'De grafiek y = x³ schuift 2 naar links en 1 omlaag',hoog:222,scenes:[
    ['De grafiek y = x³. Het symmetriepunt is (0, 0): daar is x = 0.',{p:0,q:0}],
    ['Nu y = (x + 2)³. Het haakje is 0 bij x = −2. De hele grafiek schuift dus 2 naar links.',{p:-2}],
    ['Er staat ook nog − 1 achter: y = (x + 2)³ − 1. Alles zakt 1. Het symmetriepunt is nu (−2, −1).',{q:-1}]],
  teken:s=>{const S=stelsel({x:[-5,3],y:[-6,6],h:184,ystap:2});
    return S.raster({xs:[-4,-2,2],ys:[-4,-2,2,4]})+S.graf(x=>x**3,{k:GRIJS,s:1,d:2},-5,3)+S.graf(x=>(x-s.p)**3+s.q,{k:VAK})+(Math.abs(s.p)>.02?pijl(S.X(0),S.Y(5.4),S.X(s.p),S.Y(5.4)):'')+stip(S,s.p,s.q)+T(S.X(s.p)+12,S.Y(s.q)+(s.q<-.02||s.p<-.02?26:-10),`(${heel(s.p)}, ${heel(s.q)})`,{m:14,k:ROOD,a:'start'});}}));

  /* Een lijn y = c zakt langs xⁿ: tel de snijpunten. */
  const zak=(sleutel,n,cs,zinnen,o)=>{const op=c=>n%2?[Math.cbrt(c)]:c>.05?[-(c**(1/n)),c**(1/n)]:c>-.05?[0]:[];uit[sleutel]={op,cs};
    zet(sleutel,maak({naam:o.naam,hoog:226,scenes:zinnen.map((z,i)=>[z,{c:cs[i]}]),teken:s=>{const S=stelsel({x:[-4,4],y:o.y,h:176,ystap:10}),p=op(s.c);
      return S.raster({xs:o.xs,ys:o.ys})+S.graf(x=>x**n,{k:VAK})+L(S.X(-4),S.Y(s.c),S.X(4),S.Y(s.c),{k:ROOD,d:3})+T(S.X(4)-2,S.Y(s.c)-8,'c = '+nl(s.c,0),{m:15,k:ROOD,a:'end'})+p.map(x=>stip(S,x,s.c,BRUIN)).join('')+T(180,218,p.length===2?'2 snijpunten':p.length?'1 snijpunt':'geen snijpunt',{k:BRUIN});}}));};
  zak('vb-lijn-even',4,[16,0,-10],['x⁴ = 16 betekent: waar heeft de grafiek y = x⁴ hoogte 16? Op twee plekken: bij 2 en bij −2.','Laat de lijn zakken naar hoogte 0. Hij raakt de grafiek nog op één plek: x = 0.','Zak je verder, dan raakt de lijn niets meer. x⁴ = −10 heeft geen oplossing: een even macht is nooit negatief.'],{naam:'Een lijn zakt langs de grafiek y = x⁴: eerst twee snijpunten, dan één, dan geen',y:[-20,30],ys:[-10,10,20],xs:[-2,2]});
  zak('vb-lijn-oneven',3,[8,0,-27],['x³ = 8: de lijn op hoogte 8 snijdt de grafiek y = x³ één keer, bij x = 2.','Laat de lijn zakken. Op elke hoogte is er precies één snijpunt.','Ook onder de x-as: x³ = −27 geeft x = −3, want −3 · −3 · −3 = −27.'],{naam:'Een lijn zakt langs de grafiek y = x³: er is steeds precies één snijpunt',y:[-30,30],ys:[-20,-10,10,20],xs:[-3,2]});

  /* 4x³ + 5 = 113: van buiten naar binnen uitpakken. */
  uit.uitpak=[113,113-5,(113-5)/4,Math.cbrt((113-5)/4)];
  zet('vb-uitpakken',maak({naam:'Drie dozen in elkaar worden van buiten naar binnen uitgepakt, tot x overblijft',hoog:212,scenes:[
    ['4x³ + 5 = 113. De x is drie keer ingepakt: eerst tot de derde macht, dan keer 4, dan plus 5.',{d:3}],
    ['Pak de buitenste doos het eerst uit: haal 5 weg. Dan blijft 4x³ = 108 over.',{d:2}],
    ['Dan de volgende doos: deel door 4. Nu staat er x³ = 27.',{d:1}],
    ['Tot slot de derdemachtswortel: x = 3, want 3 · 3 · 3 = 27.',{d:0}]],
  teken:(s,i,u)=>{const o=n=>kan(s.d-n+1),op=n=>-26*(1-o(n)),doos=(n,x,y,b,h,k,t)=>o(n)>0?R(x,y+op(n),b,h,{k,o:o(n)})+T(x+b-10,y+op(n)+h-9,t,{m:18,a:'end',o:o(n)}):'';
    return doos(3,60,28,240,136,'licht','+ 5')+doos(2,82,42,168,108,1,'· 4')+doos(1,102,54,104,82,2,'')+(o(1)>0?T(188,86+op(1),'3',{m:20,o:o(1)}):'')+R(118,68,48,48,{k:0})+T(142,99,'x',{m:24,k:VAK})+T(180,198,['4x³ + 5 = 113','4x³ = 108','x³ = 27','x = 3'][u<.5&&i?i-1:i],{m:20});}}));

  /* 81^(1/4): van 1 naar 81 in vier gelijke keer-stappen. */
  uit.kwart={n:4,c:81,stap:81**(1/4)};
  zet('vb-kwart',maak({naam:'Van 1 naar 81 in vier gelijke stappen: elke stap is keer 3',hoog:168,scenes:[
    ['Wat is 81 tot de macht ¼? Ga van 1 naar 81 in vier even grote keer-stappen.',{n:0,w:0}],
    ['Elke stap is keer 3: 1, 3, 9, 27, 81. Vier keer keer 3 brengt je bij 81.',{n:4}],
    ['De macht ¼ betekent: zet maar één van de vier stappen. Dan kom je bij 3.',{w:1}]],
  teken:s=>{const X=i=>40+70*i;
    return L(X(0),110,X(4),110,{d:3})+rij(5,i=>i<=s.n+.01||i===0||i===4?C(X(i),110,17,{k:i===1&&s.w>0?2:'licht'})+T(X(i),115,3**i,{m:15}):'')+rij(4,i=>{const d=kan(s.n-i);if(d<=0)return '';const p=[];for(let j=0;j<=16;j++){const w=j/16*d;p.push([X(i+w),88-34*4*w*(1-w)*.7]);}const k=s.w>0&&i?GRIJS:ROOD;return lijnpad(p,{k,d:i===0&&s.w>0?4:2.5})+(d>.9?T(X(i+.5),50,'× 3',{m:15,k}):'');})+(s.w>0?T(X(1)+22,154,'81 tot de macht ¼ = 3',{k:BRUIN,o:s.w}):'');}}));

  /* 2x³ met x = 2: twee kubussen van 8, en niet één kubus van (2 · 2)³ = 64. */
  uit.kubus={goed:2*2**3,fout:(2*2)**3};
  zet('vb-kubus',maak({naam:'2x³ zijn twee kubussen van 2 bij 2 bij 2; (2x)³ is één veel grotere kubus',hoog:196,scenes:[
    ['Neem x = 2. Dan is x³ een kubus van 2 bij 2 bij 2: 8 blokjes.',{a:1,b:0,c:0}],
    ['2x³ betekent: twee van die kubussen. Dat zijn 2 · 8 = 16 blokjes.',{b:1}],
    ['Doe je eerst 2 · 2 = 4 en dan pas de macht, dan bouw je een kubus van 4 bij 4 bij 4. Dat zijn 64 blokjes. Veel te veel.',{c:1}]],
  teken:s=>`<g>${stapel(18,140,20,2,2,2,1)}</g>`+(s.b>0?`<g opacity="${s.b.toFixed(2)}">${stapel(92,140,20,2,2,2,1)}</g>`:'')+T(s.b>.5?86:46,172,s.b>.5?'2x³ = 16':'x³ = 8',{k:VAK})+(s.c>0?`<g opacity="${s.c.toFixed(2)}">${stapel(212,140,20,4,4,4,2)}</g>`+T(262,172,'(2x)³ = 64',{k:ROOD,o:s.c}):'')}));

  /* Een vis die in alle richtingen twee keer zo groot wordt: 2 · 2 · 2 = 8 keer zo zwaar. */
  uit.vis=[1,2,4,8];
  zet('vb-vis',maak({naam:'Een vis wordt twee keer zo lang, zo hoog en zo dik; het aantal blokjes gaat van 1 naar 8',hoog:206,scenes:[
    ['Deze vis past in één blok. Laat hem groeien, zodat hij twee keer zo lang wordt.',{l:1,h:1,b:1}],
    ['Twee keer zo lang: dat is al 2 blokken.',{l:2}],
    ['Een grote vis is ook twee keer zo hoog. Nu zijn het 4 blokken.',{h:2}],
    ['En hij is twee keer zo dik: 8 blokken. Hij is dus niet 2 keer, maar 2 · 2 · 2 = 8 keer zo zwaar.',{b:2}]],
  teken:s=>{const m=54,x=100,y=176,l=s.l*m,h=s.h*m,d=s.b*m*.38,g=(a,b,c,e,o)=>o>.5?L(a,b,c,e,{d:1.2,k:GRIJS}):'';
    return V([[x,y-h],[x+d,y-h-d],[x+l+d,y-h-d],[x+l,y-h]],{k:'licht'})+V([[x+l,y],[x+l+d,y-d],[x+l+d,y-h-d],[x+l,y-h]],{k:'licht'})+R(x,y-h,l,h,{k:0})+g(x+l/2,y,x+l/2,y-h,s.l-1)+g(x,y-h/2,x+l,y-h/2,s.h-1)+g(x+l/2,y-h,x+l/2+d,y-h-d,s.l-1)+g(x+l,y-h/2,x+l+d,y-h/2-d,s.h-1)+(s.b>1.5?L(x+d/2,y-h-d/2,x+l+d/2,y-h-d/2,{d:1.2,k:GRIJS})+L(x+l+d/2,y-d/2,x+l+d/2,y-h-d/2,{d:1.2,k:GRIJS}):'')
      +V([[x+l*.25,y-h/2],[x+l*.06,y-h*.74],[x+l*.06,y-h*.26]],{k:2})+`<ellipse cx="${(x+l*.57).toFixed(1)}" cy="${(y-h/2).toFixed(1)}" rx="${(l*.36).toFixed(1)}" ry="${(h*.27).toFixed(1)}" fill="#f4b03c" stroke="${INKT}" stroke-width="2"/>`+C(x+l*.78,y-h*.55,3,{k:INKT,r:false})+T(48,110,Math.round(s.l*s.h*s.b),{m:30,k:VAK})+T(48,130,s.l*s.h*s.b<1.5?'blok':'blokken',{m:14});}}));

  /* Vierkant leggen met tegels: de zijde is de wortel van het aantal. */
  uit.vierkant=[1,4,16].map(Math.sqrt);
  zet('vb-vierkant',maak({naam:'Een vierkant van 1, 4 en 16 tegels; de zijde is 1, 2 en 4',hoog:206,scenes:[
    ['Leg een vierkant met tegels. Met 1 tegel is de zijde 1.',{n:1}],
    ['Voor een zijde van 2 heb je al 4 tegels nodig: √4 = 2.',{n:2}],
    ['Voor een zijde van 4 heb je 16 tegels nodig: √16 = 4. Vier keer zo veel tegels maakt de zijde maar twee keer zo groot.',{n:4}]],
  teken:s=>{const m=38;return rij(16,q=>{const i=q%4,j=Math.floor(q/4),o=kan(s.n-Math.max(i,j));return o>0?R(30+i*m,172-(j+1)*m,m,m,{k:Math.max(i,j)%2?'licht':1,d:1.6,o}):'';})+L(30,184,30+s.n*m,184,{k:ROOD,d:4})+T(280,84,Math.round(s.n)**2,{m:30,k:VAK})+T(280,104,Math.round(s.n)>1?'tegels':'tegel',{m:14})+T(280,150,'zijde '+Math.round(s.n),{m:18,k:ROOD});}}));

  /* Inklemmen: y = 5√x voor het eerst boven 12, op één decimaal. */
  const KL=uit.klem={f:x=>5*Math.sqrt(x),doel:12,rijen:[[5,6],[5.5,6],[5.7,5.8]]};
  zet('vb-klem',maak({naam:'Twee wanden schuiven op een getallenlijn naar elkaar toe, tot het antwoord ertussen klem zit',hoog:170,scenes:[
    ['Wanneer is 5√x voor het eerst meer dan 12? x = 5 geeft 11,18: te weinig. x = 6 geeft 12,25: genoeg. Het zit ertussen.',{a:5,b:6}],
    ['Probeer het midden: x = 5,5 geeft 11,73. Te weinig. De linkerwand schuift op.',{a:5.5}],
    ['Zo klem je het in: x = 5,7 geeft 11,94 (te weinig) en x = 5,8 geeft 12,04 (genoeg). Het antwoord is 5,8.',{a:5.7,b:5.8}]],
  teken:s=>{const X=v=>30+300*(v-5);
    return R(X(s.a),62,X(s.b)-X(s.a),44,{k:2,r:false})+L(X(5),106,X(6),106,{d:3})+rij(11,i=>L(X(5+i/10),100,X(5+i/10),112,{d:i%5?1.5:3}))+[5,5.5,6].map(v=>T(X(v),130,heel(v),{m:14})).join('')+R(X(s.a)-10,50,10,56,{k:ROOD,r:false})+R(X(s.b),50,10,56,{k:VAK,r:false})
      +T(Math.max(8,X(s.a)-60),38,'te weinig: '+nl(s.a,1),{m:15,k:ROOD,a:'start'})+T(180,160,'genoeg vanaf '+nl(s.b,1),{m:15,k:VAK});}}));

  /* Twaalf tegels in een rechthoek: 1 × 12, 2 × 6, 4 × 3. */
  const TE=uit.tegels={n:12,rijen:[1,2,4],plek:(i,d)=>[i%(12/d),Math.floor(i/(12/d))]};
  zet('vb-tegels',maak({naam:'Twaalf tegels in een rechthoek: van 1 bij 12 naar 2 bij 6 naar 4 bij 3',hoog:182,scenes:[
    ['Twaalf tegels op één rij: diepte 1, breedte 12.',{k:0}],
    ['Maak het twee keer zo diep: twee rijen. De rij wordt half zo breed, want er zijn nog steeds 12 tegels.',{k:1}],
    ['Weer twee keer zo diep: vier rijen. De breedte halveert weer, naar 3. Diepte keer breedte blijft 12.',{k:2}]],
  teken:s=>{const i0=Math.min(1,Math.floor(s.k)),q=s.k-i0,k=Math.round(s.k),d=TE.rijen[k];return rij(12,i=>{const a=TE.plek(i,TE.rijen[i0]),b=TE.plek(i,TE.rijen[i0+1]);return R(18+27*(a[0]+(b[0]-a[0])*q),14+27*(a[1]+(b[1]-a[1])*q),25,25,{k:1,d:1.6});})+T(180,166,`${d} × ${12/d} = 12`,{m:22,k:VAK});}}));

  /* Parkeren: € 3 voor het eerste uur, € 2 voor elk volgend begonnen uur. */
  const TR=uit.trap={prijs:t=>3+2*(Math.ceil(t-1e-9)-1)};
  zet('vb-trap',maak({naam:'De tijd loopt; de prijs blijft een uur gelijk en springt dan omhoog',hoog:214,scenes:[
    ['Parkeren kost € 3 voor het eerste uur. Na een half uur betaal je dus al € 3.',{t:.5}],
    ['Precies na 1 uur is het nog steeds € 3. Dat laat het dichte rondje zien.',{t:1}],
    ['Eén minuut later begint het tweede uur. De prijs springt € 2 omhoog, naar € 5.',{t:1.02}],
    ['Na 2,25 uur is het derde uur begonnen: 3 + 2 + 2 = € 7. De lijn loopt vlak en springt per uur.',{t:2.25}]],
  teken:s=>{const S=stelsel({x:[0,4],y:[0,10],h:164,ystap:2}),n=Math.ceil(s.t-1e-9);
    return S.raster({xs:[1,2,3,4],ys:[2,4,6,8],xnaam:'',ynaam:''})+T(S.X(4),S.Y(0)+31,'tijd in uur',{m:14,a:'end'})+T(S.X(0)+8,14,'prijs in €',{m:14,a:'start'})+rij(n,i=>{const y=3+2*i,e=Math.min(s.t,i+1);return L(S.X(i),S.Y(y),S.X(e),S.Y(y),{k:VAK,d:4})+C(S.X(i),S.Y(y),5,{k:0,r:VAK})+(e===i+1?C(S.X(e),S.Y(y),5,{k:VAK,r:VAK}):'');})
      +L(S.X(s.t),S.Y(0),S.X(s.t),S.Y(TR.prijs(s.t)),{k:ROOD,s:1,d:2})+T(S.X(s.t)+10,S.Y(TR.prijs(s.t))-12,'€ '+TR.prijs(s.t),{m:20,k:ROOD,a:'start'});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'herhaling':{
    snap:`<p>Denk aan een <b>reuzenrad</b>. Elke ronde ga je even hoog en even laag, in dezelfde tijd. Teken je de hoogte, dan krijg je steeds hetzelfde stuk.</p><div data-uh-anim="vb-rad"></div><p>De periode is dus de tijd van één ronde. Je mag overal beginnen met meten, als je maar stopt op dezelfde plek van de golf.</p>`},
  'evenwicht':{
    snap:`<p>Denk aan een <b>dobber</b> op het water. Zonder golven ligt hij stil. Dat is de evenwichtsstand. De golven duwen hem even ver omhoog als omlaag.</p><div data-uh-anim="vb-dobber"></div><p>De amplitude meet je vanaf het midden, niet van hoog naar laag.</p>`},
  'vooruit':{
    snap:`<p>Je hoeft de golf niet helemaal door te tekenen. Hele periodes veranderen niets aan de hoogte. Die mag je weglaten.</p><div data-uh-anim="vb-sprong"></div><p>Deel dus door de periode en kijk naar de <b>rest</b>. Die rest is de plek in de eerste golf.</p>`},
  'golf-tekenen':{
    snap:`<p>Een golf teken je niet in één keer. Je zet eerst vijf punten neer. Kijk mee met een andere golf.</p><div data-uh-anim="vb-tekenen"></div><p>De volgorde is altijd: midden, top, midden, dal, midden. Begint de golf omlaag, dan komt het dal voor de top.</p>`},
  'even-macht':{
    snap:`<p>Waarom platter én steiler? Dat komt door wat er gebeurt als je een getal steeds met zichzelf vermenigvuldigt. Is het kleiner dan 1, dan krimpt het. Is het groter dan 1, dan groeit het.</p><div data-uh-anim="vb-plat"></div><p>Bij x = 1 gebeurt niets: 1 keer 1 blijft 1. Alle grafieken gaan dus door (1, 1).</p>`},
  'oneven-macht':{
    snap:`<p>Bij een oneven macht blijft er links één <b>min</b> over. Daarom duikt de linkerkant omlaag in plaats van omhoog.</p><div data-uh-anim="vb-draai"></div><p>Een dalvorm kun je dubbelvouwen langs een lijn. Een S-vorm niet: die moet je een halve slag draaien.</p>`},
  'verschuiven':{
    snap:`<p>Kijk niet naar het teken in het haakje, maar vraag je af: bij welke x is het haakje <b>0</b>? Daar komt het bijzondere punt te liggen.</p><div data-uh-anim="vb-schuif"></div><p>Het getal achter het haakje werkt gewoon zoals je verwacht: plus is omhoog, min is omlaag.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar zie je hetzelfde schuiven bij y = (x − p)² + q.'}]},
  'xn-even':{
    snap:`<p>Zie de vergelijking als een vraag over een grafiek: op welke plekken heeft hij die <b>hoogte</b>? Schuif een lijn langs de grafiek en tel de snijpunten.</p><div data-uh-anim="vb-lijn-even"></div><p>De rekenmachine geeft alleen de positieve oplossing. De negatieve moet je er zelf bij zetten.</p>`},
  'xn-oneven':{
    snap:`<p>De S-vorm loopt van heel laag naar heel hoog en keert nooit om. Elke hoogte komt daarom precies <b>één keer</b> voor.</p><div data-uh-anim="vb-lijn-oneven"></div><p>Schrijf hier dus geen ± op: 3 · 3 · 3 is 27, maar −3 · −3 · −3 is −27.</p>`},
  'vrijmaken':{
    snap:`<p>Zie x als een cadeau dat in <b>drie dozen</b> zit. Wat er het laatst omheen ging, pak je het eerst uit.</p><div data-uh-anim="vb-uitpakken"></div><p>Neem je de wortel te vroeg, dan zit er nog een doos omheen en klopt het antwoord niet.</p>`,
    meer:`<p>Waarom is een macht met een <b>breuk</b> hetzelfde als een wortel? Tel de stappen. De macht 4 is vier keer dezelfde keer-stap. De macht ¼ is dan één van die vier stappen.</p><div data-uh-anim="vb-kwart"></div><p>Dat past bij de rekenregel (a<sup>¼</sup>)<sup>4</sup> = a<sup>¼ · 4</sup> = a<sup>1</sup> = a.</p>`},
  'fout-periode':{geen:'fout en goed staan naast elkaar; een hele ronde zie je in de animatie bij Herhaling'},
  'fout-amplitude':{geen:'fout en goed staan naast elkaar; waarom je vanaf het midden meet, staat bij Evenwichtsstand en amplitude'},
  'fout-macht':{
    snap:`<p>De macht hoort alleen bij de <b>x</b>, niet bij de 2 ervoor. 2x³ is een korte schrijfwijze voor 2 · x · x · x. De 2 komt één keer voor.</p><div data-uh-anim="vb-kubus"></div><p>Wil je de 2 ook tot de derde macht, dan moeten er haakjes staan: (2x)³.</p>`},
  'machtsverband':{
    snap:`<p>Waarom staat er een <b>macht</b> in een formule voor het gewicht van een vis? Een grotere vis groeit niet alleen in de lengte. Hij wordt ook hoger en dikker.</p><div data-uh-anim="vb-vis"></div><p>Daarom wordt de grafiek steeds steiler. Een rechte lijn past hier niet.</p>`},
  'wortelverband':{
    snap:`<p>Een wortelgrafiek gaat eerst snel omhoog en daarna steeds langzamer. Dat zie je als je een <b>vierkant</b> van tegels legt.</p><div data-uh-anim="vb-vierkant"></div><p>Voor een zijde die twee keer zo lang is, heb je vier keer zo veel tegels nodig. De zijde groeit dus steeds trager.</p>`},
  'wortel-oplossen':{
    snap:`<p>Een wortel en een kwadraat zijn elkaars <b>omgekeerde</b>, net als plus en min. Kijk eerst met een makkelijk getal.</p><p class="uh-som">7² = 49, en √49 = 7<br>√x = 7, dus x = 7² = 49</p><p>Staat er nog een getal voor de wortel? Dat moet eerst weg. Daarna pas kwadrateer je.</p>`,
    voorkennis:[{naar:'../rekenen/machten-wortels.html',tekst:'Machten en wortels',waarom:'Daar oefen je met kwadraten en wortels.'}]},
  'inklemmen':{
    snap:`<p>Inklemmen lijkt op het spel <b>hoger of lager</b>. Je raadt een getal en kijkt of het te weinig of genoeg is. Zo schuiven de wanden naar elkaar toe.</p><div data-uh-anim="vb-klem"></div><p>Schrijf altijd beide getallen op: het laatste dat te weinig is en het eerste dat genoeg is.</p>`},
  'omgekeerd':{
    snap:`<p>Het woord <b>omgekeerd</b> zegt het al: wordt het ene groter, dan wordt het andere kleiner. Leg een rechthoek met een vast aantal tegels.</p><div data-uh-anim="vb-tegels"></div><p>Controleer het in een tabel: boven keer onder geeft steeds hetzelfde getal.</p>`},
  'trapgrafiek':{
    snap:`<p>Bij parkeren betaal je per <b>begonnen</b> uur. De prijs loopt dus niet mee met elke minuut. Hij blijft staan en springt dan.</p><div data-uh-anim="vb-trap"></div><p>Een open rondje betekent: dit punt hoort er niet bij. Een dicht rondje hoort er wel bij.</p>`},
  vervolg: [
    { naar: 'goniometrische-functies.html', tekst: 'Goniometrische functies', waarom: 'Voor havo en vwo: daar maak je formules bij sinusgrafieken.' },
    { naar: 'functies-en-transformaties.html', tekst: 'Functies en transformaties', waarom: 'Voor havo en vwo: daar verschuif en rek je grafieken.' }
  ]
};
