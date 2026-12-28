/* Differentiëren — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met vijftien animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js en uitlegrooster.js ("scripts" in meta.json). */
const DIFANIM=(()=>{
  const {maak,zet,T,L,R,C,V,lijnpad,pijl,rij,pk,nl,klem,boog,VAK,INKT,BRUIN}=globalThis.WisBeeld,{stelsel}=globalThis.WisRooster;
  const uit={},ROOD='#c2410c',GRIJS='#8a94a6',G=Math.PI/180;
  const stip=(x,y,k=ROOD)=>C(x,y,6,{k,r:'#fff'});
  /* Fietser: twee wielen en een lijf, met helling h in graden. */
  const fiets=(x,y,h,m=1)=>{const p=(a,b)=>{const c=Math.cos(h*G),s=Math.sin(h*G);return [x+m*(a*c-b*s),y-m*(a*s+b*c)];},w=8*m;
    return C(...p(-13,8),w,{k:'#fff',d:2.2})+C(...p(13,8),w,{k:'#fff',d:2.2})+lijnpad([p(-13,8),p(-4,20),p(9,20),p(13,8)],{k:VAK,d:3})+lijnpad([p(0,8),p(-3,22),p(5,34),p(10,24)],{k:INKT,d:3})+C(...p(8,41),5.5*m,{k:2,d:1.6});};

  /* Trap: een berg met een rechte kabelbaan ernaast. Van (0, 100) naar (4, 500): 400 m in 4 km. */
  uit.berg={h:x=>100+100*x-110*Math.sin(Math.PI*x/2)**2,p:0,q:4};
  zet('di-kabel',maak({naam:'Een hobbelig bergpad en een rechte kabelbaan van hetzelfde begin naar hetzelfde eind',hoog:210,scenes:[
    ['Je wandelt over een hobbelig pad. Soms is het steil, soms loopt het zelfs omlaag.',{w:4,k:0}],
    ['Een kabelbaan gaat recht van het begin naar het eind. Die is overal even steil.',{k:1}],
    ['De kabelbaan stijgt 400 m over een afstand van 4 km. Dat is 100 m per km: de gemiddelde helling.',{k:1,d:1}]],
  teken:s=>{const X=x=>50+62*x,Y=h=>184-.28*h,p=Array.from({length:61},(_,i)=>[X(i/15),Y(uit.berg.h(i/15))]);
    return V([...p,[X(4),196],[X(0),196]],{k:'#dcebd3',r:false})+lijnpad(p,{k:'#4d7c0f',d:3.5})+(s.k>0?L(X(0),Y(100),X(0)+(X(4)-X(0))*s.k,Y(100+400*s.k),{k:ROOD,d:3,s:1})+R(X(4*s.k)-9,Y(100+400*s.k)+2,18,13,{k:2}):'')
      +(s.d>0?L(X(0),Y(100),X(4),Y(100),{k:BRUIN,o:s.d})+L(X(4),Y(100),X(4),Y(500),{k:BRUIN,o:s.d})+T(X(2.4),Y(100)+20,'4 km',{k:BRUIN,o:s.d})+T(X(4)+6,Y(290),'400 m',{k:BRUIN,o:s.d,a:'start',m:14}):'');}}));

  /* Inzoomen op y = x² bij (1, 1). z = de halve breedte van het venster. */
  zet('di-zoom',maak({naam:'Inzoomen op een punt van een kromme; de kromme lijkt steeds rechter',hoog:206,scenes:[
    ['Dit is een stuk van y = x². De grafiek is duidelijk krom.',{z:0}],
    ['Zoom in op het punt (1, 1). De bocht wordt minder.',{z:1}],
    ['Zoom verder in. Nu lijkt de grafiek een rechte lijn.',{z:2}],
    ['Die lijn is de raaklijn. Eén hokje naar rechts is twee hokjes omhoog: de helling is 2.',{z:2.6,r:1}]],
  teken:s=>{const h=1.5*10**(-s.z*.7),m=100/h,X=x=>180+m*(x-1),Y=y=>102-m*(y-1),p=[];for(let i=-60;i<=60;i++){const x=1+h*i/60,y=x*x;if(Y(y)>=14&&Y(y)<=190)p.push([X(x),Y(y)]);}
    return rij(9,i=>L(80+25*i,14,80+25*i,190,{k:'#dfe5ee',d:1}))+rij(8,i=>L(80,14.5+25*i,280,14.5+25*i,{k:'#dfe5ee',d:1}))+lijnpad(p,{k:VAK,d:3.5})+(s.r>0?L(180,102,205,102,{k:ROOD,d:3,o:s.r})+L(205,102,205,52,{k:ROOD,d:3,o:s.r})+T(193,121,'1',{k:ROOD,o:s.r})+T(217,83,'2',{k:ROOD,o:s.r}):'')+stip(180,102,INKT)+T(40,34,`${nl(1.5/h,0)} ×`,{m:18})+T(40,54,'vergroot',{m:14});}}));

  /* Een fietser op een heuvel; eronder de hellinggrafiek. f = 60·sin²-achtige bult, helling = de echte afgeleide van dezelfde functie. */
  const HE=uit.heuvel={f:x=>1.5-1.5*Math.cos(x),d:x=>1.5*Math.sin(x)};
  zet('di-fiets',maak({naam:'Een fietser rijdt over een heuvel; eronder ontstaat de hellinggrafiek',hoog:236,scenes:[
    ['Een fietser klimt. Het wordt steeds steiler. De hellinggrafiek eronder gaat omhoog.',{x:Math.PI/2}],
    ['Bij de top wordt de weg vlak. De helling is daar 0.',{x:Math.PI}],
    ['Na de top gaat het omlaag. De helling is negatief: de grafiek ligt onder de as.',{x:1.5*Math.PI}],
    ['Onderaan is de weg weer vlak. De helling is weer 0.',{x:2*Math.PI}]],
  teken:s=>{const m=48,X=x=>32+m*x,Y=y=>126-m*.55*y,Z=y=>184-26*y,n=Math.max(2,Math.round(s.x*20)),p=Array.from({length:127},(_,i)=>[X(i*.05),Y(HE.f(i*.05))]),q=Array.from({length:n+1},(_,i)=>[X(s.x*i/n),Z(HE.d(s.x*i/n))]);
    return V([...p,[X(6.3),136],[X(0),136]],{k:'#dcebd3',r:false})+lijnpad(p,{k:'#4d7c0f',d:3.5})+fiets(X(s.x),Y(HE.f(s.x)),Math.atan(HE.d(s.x)*.55)/G,.8)+L(X(0),Z(0),X(6.5),Z(0),{d:2})+L(X(0),146,X(0),226,{d:2})+T(X(0)+8,226,'helling',{m:14,a:'start'})+T(20,Z(0)+5,'0',{m:14})+L(X(s.x),Y(HE.f(s.x)),X(s.x),Z(HE.d(s.x)),{k:GRIJS,s:1,d:1.5})+lijnpad(q,{k:ROOD,d:3})+stip(X(s.x),Z(HE.d(s.x)));}}));

  /* Vierkant met zijde x groeit met een randje: twee stroken van x bij Δx. */
  uit.vierkant={x:3,d:.5};
  zet('di-vierkant',maak({naam:'Een vierkant met zijde x groeit; er komen twee stroken en een klein hoekje bij',hoog:220,scenes:[
    ['Een vierkant met zijde x heeft oppervlakte x².',{d:0}],
    ['Maak de zijde een klein stukje langer. Er komen twee stroken bij, elk x lang (oranje).',{d:34}],
    ['Er is ook een klein hoekje (roze). Maak je de rand smaller, dan verdwijnt dat hoekje bijna.',{d:8}],
    ['Er blijven twee stroken van lengte x over. Daarom is de afgeleide van x² gelijk aan 2x.',{d:8,e:1}]],
  teken:s=>{const a=124,x=70,y=60+0;return (s.d>.5?R(x,y-s.d,a,s.d,{k:2})+R(x+a,y,s.d,a,{k:2})+R(x+a,y-s.d,s.d,s.d,{k:3}):'')+R(x,y,a,a,{k:1})+T(x+a/2,y+a/2+7,'x²',{m:22})+T(x+a/2,y+a+20,'x')+T(x-14,y+a/2,'x')+(s.d>4?T(x+a+s.d+12,y+a/2+5,'strook: x lang',{m:14,a:'start'}):'')+(s.e>0?T(270,56,'x + x = 2x',{m:20,k:BRUIN,o:s.e}):'');}}));

  /* Rechthoek u bij v; beide zijden groeien. */
  uit.recht={u:150,v:96};
  zet('di-strook',maak({naam:'Een rechthoek groeit in twee richtingen; er komen twee stroken bij',hoog:220,scenes:[
    ['Een rechthoekig grasveld is u lang en v breed. De oppervlakte is u · v.',{a:0,b:0}],
    ['Maak het veld iets langer. Er komt rechts een strook bij van v bij het stukje van u.',{a:26}],
    ['Maak het ook iets breder. Er komt boven een strook bij van u bij het stukje van v.',{b:20}],
    ['Je telt dus twee stroken op: u′ · v en u · v′. Vermenigvuldig je alleen u′ · v′, dan heb je alleen het hoekje.',{e:1}]],
  teken:s=>{const {u,v}=uit.recht,x=60,y=60;return R(x,y,u,v,{k:'#dcebd3'})+(s.a>.5?R(x+u,y,s.a,v,{k:2}):'')+(s.b>.5?R(x,y-s.b,u,s.b,{k:1})+R(x+u,y-s.b,s.a,s.b,{k:'#fff'}):'')+T(x+u/2,y+v/2+6,'u · v',{m:20})+T(x+u/2,y+v+20,'u')+T(x-14,y+v/2+5,'v')+(s.a>20?T(x+u+s.a+8,y+v/2+5,'u′ · v',{m:18,k:BRUIN,a:'start'}):'')+(s.b>16?T(x+u/2,y-s.b-8,'u · v′',{m:18,k:VAK}):'')+(s.e>0?T(180,206,"u′ · v + u · v′",{m:18,o:s.e}):'');}}));

  /* Drie wielen met kettingen: straal 54 → 18 (3 keer zo snel), op dezelfde as 36 → 18 (2 keer zo snel). */
  uit.ketting={r:[54,18,36,18]};
  const wiel=(x,y,r,h,k)=>C(x,y,r,{k,d:2.2})+rij(3,i=>L(...pk(x,y,r-2,h+60*i),...pk(x,y,r-2,h+60*i+180),{d:1.2}))+stip(...pk(x,y,r-7,h+90))+C(x,y,3.5,{k:INKT}),
    ketting=(x1,r1,x2,r2,y)=>{const a=Math.asin((r1-r2)/(x2-x1)),s=Math.sin(a),c=Math.cos(a);return [-1,1].map(t=>L(x1+r1*s,y+t*r1*c,x2+r2*s,y+t*r2*c,{k:BRUIN,d:3.5})).join('');};
  zet('di-ketting',maak({naam:'Drie wielen met kettingen ertussen; de snelheden vermenigvuldigen',hoog:216,scenes:[
    ['Draai aan wiel x. Een ketting drijft wiel u aan. Dat draait 3 keer zo snel.',{t:0}],
    ['Een tweede ketting drijft wiel y aan. Dat draait 2 keer zo snel als u.',{t:.5}],
    ['Eén rondje van x geeft 3 rondjes van u en 3 × 2 = 6 rondjes van y.',{t:1}],
    ['De snelheden vermenigvuldig je. Zo werkt de kettingregel ook: buitenste keer binnenste afgeleide.',{t:1,e:1}]],
  teken:s=>{const h=-s.t*360,y=84,[a,b,c,d]=uit.ketting.r;return ketting(70,a,195,b,y)+wiel(70,y,a,h,1)+wiel(195,y,c,3*h,2)+ketting(195,c,305,d,y)+C(195,y,b,{k:'licht',d:2})+C(195,y,3.5,{k:INKT})+wiel(305,y,d,6*h,3)
      +[['x',70,1],['u',195,3],['y',305,6]].map(([n,x,k])=>T(x,162,n,{m:20})+T(x,182,Math.abs(k*s.t-1)<.01?'1 rondje':`${String(nl(k*s.t,1)).replace(/,0$/,'')} rondjes`,{m:14})).join('')+(s.e>0?T(180,208,'3 × 2 = 6',{m:18,k:BRUIN,o:s.e}):'');}}));

  /* Taart verdelen: t groter → meer per persoon, n groter → minder per persoon. */
  uit.taart=(t,n)=>t/n;
  const stuk=(x,y,r,n)=>C(x,y,r,{k:2,d:2.4})+V([[x,y],...Array.from({length:13},(_,i)=>pk(x,y,r,90-i*30/n))],{k:1,r:false})+rij(Math.round(n),i=>L(x,y,...pk(x,y,r,90-i*360/n),{d:2.2}));
  zet('di-taart',maak({naam:'Een taart wordt verdeeld; een grotere taart geeft grotere stukken, meer mensen geven kleinere stukken',hoog:206,scenes:[
    ['Vier mensen delen een taart. Het blauwe stuk is voor één persoon.',{r:56,n:4}],
    ['De taart wordt groter. Het stuk wordt ook groter. Dat is de plus: t′ · n.',{r:80,n:4}],
    ['Er komen vier mensen bij. Het stuk wordt kleiner. Dat is de min: t · n′.',{r:80,n:8}]],
  teken:s=>stuk(120,104,s.r,s.n)+rij(Math.round(s.n),i=>{const x=246+28*(i%4),y=74+50*Math.floor(i/4);return C(x,y,8,{k:'#fff',d:2})+boog(x,y+26,14,20,160,{k:INKT,d:2});})+T(288,184,`${Math.round(s.n)} mensen`,{m:16})}));

  /* eˣ: de hoogte is overal gelijk aan de helling. */
  zet('di-e',maak({naam:'Een punt loopt over de grafiek van e tot de macht x; de hoogte is steeds gelijk aan de helling',hoog:216,scenes:[
    ['Dit is y = eˣ. Bij x = 0 is de hoogte 1. De raaklijn heeft daar ook helling 1.',{x:0}],
    ['Schuif naar x = 1. De hoogte is 2,72. De helling is ook 2,72.',{x:1}],
    ['Bij x = 1,5 is de hoogte 4,48 en de helling ook. Hoogte en helling zijn overal gelijk. Daarom blijft eˣ gelijk.',{x:1.5}]],
  teken:s=>{const S=stelsel({x:[-2,2.5],y:[0,6],l:44,b:18,w:210,h:172}),y=Math.exp(s.x),r=x=>y*(x-s.x)+y;
    return S.raster({xs:[-1,1,2],ys:[2,4]})+S.graf(Math.exp,{k:VAK})+S.graf(r,{k:ROOD,s:1})+L(S.X(s.x),S.Y(0),S.X(s.x),S.Y(y),{k:BRUIN,d:4})+stip(...S.P(s.x,y))+T(312,80,`hoogte ${nl(y,2)}`,{m:14,k:BRUIN})+T(312,108,`helling ${nl(y,2)}`,{m:14,k:ROOD});}}));

  /* Raaklijn: een auto met koplampen in een bocht; de lichtbundel is de raaklijn. */
  uit.auto={f:x=>.25*x*x,d:x=>.5*x};
  zet('di-koplamp',maak({naam:'Een auto rijdt over een gebogen weg; de lichtbundel wijst langs de raaklijn',hoog:210,scenes:[
    ['Een auto rijdt over een gebogen weg. De koplampen schijnen recht vooruit.',{x:1}],
    ['Verderop loopt de weg steiler omhoog. De bundel wijst nu ook steiler.',{x:3}],
    ['De bundel is de raaklijn. Hij gaat door het punt waar de auto is, met de helling van de weg op die plek.',{x:3,e:1}]],
  teken:s=>{const X=x=>30+58*x,Y=y=>188-30*y,p=Array.from({length:49},(_,i)=>[X(i*.1),Y(uit.auto.f(i*.1))]),x=X(s.x),y=Y(uit.auto.f(s.x)),h=Math.atan2(uit.auto.d(s.x)*30,58),q=l=>[x+l*Math.cos(h),y-l*Math.sin(h)],n=[-Math.sin(h),-Math.cos(h)],a=q(120),pt=(u,v)=>[x+u*Math.cos(h)+v*n[0],y-u*Math.sin(h)+v*n[1]];
    return lijnpad(p,{k:'#8a94a6',d:12})+lijnpad(p,{k:'#fff',d:1.5,s:1})+V([pt(16,4),[a[0]+n[0]*16,a[1]+n[1]*16],[a[0]-n[0]*8,a[1]-n[1]*8]],{k:'#fde68a',r:false,o:.8})+(s.e>0?L(...q(-90),...q(130),{k:ROOD,s:1,d:3,o:s.e}):'')+V([pt(-17,2),pt(17,2),pt(17,9),pt(8,11),pt(4,18),pt(-9,18),pt(-13,11),pt(-17,10)],{k:1})+C(...pt(-9,2),4.5,{k:INKT})+C(...pt(9,2),4.5,{k:INKT})+(s.e>.5?T(110,40,`helling ${nl(uit.auto.d(s.x),1)}`,{k:ROOD}):'');}}));

  /* Een bal omhoog: op het hoogste punt is de snelheid even 0. h = 20t − 5t². */
  const BA=uit.bal={h:t=>20*t-5*t*t,v:t=>20-10*t};
  zet('di-bal',maak({naam:'Een bal gaat omhoog en omlaag; op het hoogste punt is de snelheid even nul',hoog:226,scenes:[
    ['Gooi een bal recht omhoog. De snelheid is eerst positief: de bal stijgt.',{t:.6}],
    ['Op het hoogste punt staat de bal even stil. De afgeleide is daar 0.',{t:2}],
    ['Daarna daalt de bal. De snelheid is negatief. Van + via 0 naar −: dat hoort bij een maximum.',{t:3.2}]],
  teken:s=>{const S=stelsel({x:[0,4],y:[0,24],l:130,b:18,w:200,h:172,ystap:4}),y=BA.h(s.t),v=BA.v(s.t),Yb=S.Y(y);
    return S.raster({xs:[2,4],ys:[20],xnaam:'t',ynaam:'hoogte'})+S.graf(BA.h,{k:VAK},0,s.t)+L(30,S.Y(0),90,S.Y(0),{d:3})+C(60,Yb,9,{k:2})+(Math.abs(v)>.5?pijl(80,Yb,80,Yb-v*2.4,{k:ROOD}):T(84,Yb+5,'0',{k:ROOD}))+L(S.X(s.t)-26,Yb+26*v*S.vak.h/24/(S.vak.w/4),S.X(s.t)+26,Yb-26*v*S.vak.h/24/(S.vak.w/4),{k:ROOD,d:3})+stip(S.X(s.t),Yb,INKT)+T(64,216,`snelheid ${nl(v,0)}`,{m:14,k:ROOD});}}));

  /* Sturen door een S-bocht: van rechts naar links, met het stuur even recht. */
  uit.bocht={f:x=>x**3/6,d:x=>x*x/2,dd:x=>x};
  zet('di-stuur',maak({naam:'Een auto rijdt een S-bocht; in het buigpunt staat het stuur recht',hoog:206,scenes:[
    ['Je rijdt een bocht naar rechts. Je stuur staat naar rechts.',{x:-1.6}],
    ['Je gaat over in een bocht naar links. Heel even staat het stuur recht. Dat is het buigpunt.',{x:0}],
    ['Nu stuur je naar links. f″ is van − via 0 naar + gegaan.',{x:1.6}]],
  teken:s=>{const X=x=>130+48*x,Y=y=>104-48*y,p=[];for(let x=-2.2;x<=2.21;x+=.1)p.push([X(x),Y(uit.bocht.f(x))]);const x=X(s.x),y=Y(uit.bocht.f(s.x)),h=Math.atan(uit.bocht.d(s.x)),q=(a,b)=>[x+a*Math.cos(h)-b*Math.sin(h),y-a*Math.sin(h)-b*Math.cos(h)],d=s.x*38;
    return lijnpad(p,{k:'#8a94a6',d:20})+lijnpad(p,{k:'#fff',d:1.5,s:1})+stip(X(0),Y(0),BRUIN)+V([q(-15,-7),q(13,-7),q(17,0),q(13,7),q(-15,7)],{k:1})+C(300,86,34,{k:'none',d:6})+L(...pk(300,86,31,d),...pk(300,86,31,d+180),{d:5})+L(300,86,...pk(300,86,31,d-90),{d:5})+C(300,86,7,{k:INKT})+T(300,152,Math.abs(s.x)<.15?'recht':s.x<0?'naar rechts':'naar links',{m:15})+T(300,174,`f″ ${Math.abs(s.x)<.15?'= 0':s.x<0?'< 0':'> 0'}`,{m:16,k:ROOD});}}));

  /* Bakje van karton 12 × 12: te klein, te groot en precies goed. */
  uit.doos=x=>x*(12-2*x)**2;
  zet('di-doos',maak({naam:'Bakjes uit hetzelfde karton met een lage, een hoge en een goede rand; de inhoud verschilt',hoog:220,scenes:[
    ['Knip kleine hoekjes weg. Je krijgt een laag bakje met een grote bodem. De inhoud is klein.',{x:.5}],
    ['Knip grote hoeken weg. Je krijgt een hoog bakje met een kleine bodem. De inhoud is weer klein.',{x:4.5}],
    ['Ertussen zit een beste waarde. Bij x = 2 is de inhoud het grootst.',{x:2}]],
  teken:s=>{const m=13,b=(12-2*s.x)*m,h=s.x*m,d=b*.4,x=100-b/2-d/3,y=176,S=stelsel({x:[0,6],y:[0,140],l:236,b:24,w:104,h:140,ystap:35}),I=uit.doos(s.x);
    return V([[x,y],[x+b,y],[x+b+d,y-d],[x+d,y-d]],{k:'#fff'})+V([[x+d,y-d],[x+b+d,y-d],[x+b+d,y-d-h],[x+d,y-d-h]],{k:'licht'})+V([[x,y],[x+d,y-d],[x+d,y-d-h],[x,y-h]],{k:'licht'})+V([[x+b,y],[x+b+d,y-d],[x+b+d,y-d-h],[x+b,y-h]],{k:1,o:.75})+V([[x,y],[x+b,y],[x+b,y-h],[x,y-h]],{k:1,o:.75})+T(100,204,`x = ${nl(s.x,1)}   inhoud ${nl(I,0)}`,{m:16})
      +S.raster({xs:[2,6],ys:[],xnaam:'x',ynaam:'inhoud'})+S.graf(uit.doos,{k:VAK})+stip(...S.P(s.x,I));}}));

  /* Newton: via de raaklijn naar de x-as. f = x² − 5. */
  const NW=uit.newton={f:x=>x*x-5,st:x=>x-(x*x-5)/(2*x)};NW.x=[4,NW.st(4)];NW.x.push(NW.st(NW.x[1]));
  zet('di-glijbaan',maak({naam:'Van de grafiek glijd je langs de raaklijn naar de x-as en klim je weer naar de grafiek',hoog:222,scenes:[
    ['Je staat op de grafiek bij x = 4. Je zoekt waar de grafiek de x-as snijdt.',{a:0}],
    ['Glijd langs de raaklijn naar beneden tot de x-as. Je komt uit bij 2,63.',{a:1}],
    ['Klim daar recht omhoog naar de grafiek.',{a:2}],
    ['Glijd weer langs de raaklijn. Nu zit je bij 2,26. Het echte snijpunt is √5 ≈ 2,24.',{a:3}]],
  teken:s=>{const S=stelsel({x:[1,5],y:[-4,14],l:44,b:16,w:280,h:184,ystap:2}),[a,b,c]=NW.x,p=[[a,NW.f(a)],[b,0],[b,NW.f(b)],[c,0]].map(q=>S.P(...q)),i=Math.min(2,Math.floor(s.a)),u=s.a-i,at=[p[i][0]+(p[i+1][0]-p[i][0])*u,p[i][1]+(p[i+1][1]-p[i][1])*u];
    return S.raster({xs:[3,4,5],ys:[],ynaam:'y'})+S.graf(NW.f,{k:VAK})+lijnpad([...p.slice(0,i+1),at],{k:ROOD,d:3})+C(...at,7,{k:2})+T(130,40,'y = x² − 5',{m:16,k:VAK});}}));

  /* Ladder van 5 m tegen een muur: x² + y² = 25. */
  uit.ladder=x=>Math.sqrt(25-x*x);
  zet('di-ladder',maak({naam:'Een ladder van 5 meter glijdt weg; de voet gaat naar buiten en de top gaat omlaag',hoog:216,scenes:[
    ['Een ladder van 5 m staat tegen een muur. De voet staat op 3 m, de top op 4 m hoogte.',{x:3}],
    ['Trek de voet naar buiten. De top moet mee omlaag, want de ladder blijft 5 m. Dus x² + y² = 25 blijft gelden.',{x:4}],
    ['Hoe verder de voet staat, hoe sneller de top zakt. Dat zegt y′ = −x/y ook.',{x:4.7}]],
  teken:s=>{const m=34,X=x=>90+m*x,Y=y=>188-m*y,y=uit.ladder(s.x);return R(70,8,20,180,{k:'#d9c3ae'})+L(70,188,330,188,{d:3})+L(X(0),Y(y),X(s.x),Y(0),{k:BRUIN,d:6})+rij(6,i=>{const t=(i+1)/7,a=X(s.x*t),b=Y(y*(1-t)),h=Math.hypot(s.x,y);return L(a-7*y/h,b+7*s.x/h,a+7*y/h,b-7*s.x/h,{k:BRUIN,d:2.5});})+T(X(s.x/2),208,`x = ${nl(s.x,1)}`,{m:16})+T(36,Y(y/2),`y = ${nl(y,1)}`,{m:16})+T(X(s.x/2)+34,Y(y/2)-12,'5 m',{m:16,k:BRUIN});}}));

  /* Vliegtuig: horizontale en verticale snelheid samen geven richting en snelheid. */
  uit.vlieg={a:4,b:3};
  zet('di-vlieg',maak({naam:'Een vliegtuig beweegt vooruit en omhoog; samen geven die twee pijlen de richting en de snelheid',hoog:214,scenes:[
    ['Een vliegtuig stijgt op. Elke seconde gaat het 40 m vooruit.',{a:1,b:0,c:0}],
    ['In dezelfde seconde gaat het 30 m omhoog.',{b:1}],
    ['Samen geeft dat de schuine pijl. De steilheid is 30 : 40 = 0,75. Dat is y′ : x′.',{c:1}],
    ['De lengte van de schuine pijl is de snelheid: √(40² + 30²) = 50 m per seconde.',{d:1}]],
  teken:s=>{const x=70,y=170,A=[x+160*s.a,y],B=[x+160,y-120*s.b];return L(20,196,340,196,{k:GRIJS,d:2})+pijl(x,y,...A,{k:VAK,d:4})+T(x+80,y+20,'40',{k:VAK})+(s.b>.05?pijl(x+160,y,...B,{k:BRUIN,d:4})+T(x+182,y-55,'30',{k:BRUIN}):'')+(s.c>.05?pijl(x,y,x+160*s.c,y-120*s.c,{k:ROOD,d:4}):'')+(s.d>0?T(x+58,y-72,'50',{k:ROOD,m:20,o:s.d}):'')+V([[x-30,y+4],[x+8,y-22],[x+17,y-18],[x+10,y-8],[x-16,y+10],[x-34,y+13]],{k:1})+V([[x-10,y-9],[x-24,y-24],[x-17,y-27],[x+3,y-17]],{k:'licht'})+V([[x-30,y+4],[x-42,y-4],[x-37,y-8],[x-24,y]],{k:'licht'});}}));

  /* Een vlak stuk zonder top: f = (x³)/3 + 1. */
  uit.vlak={f:x=>x**3/3+1,d:x=>x*x};
  zet('di-vlakstuk',maak({naam:'Een fietser klimt, rijdt even vlak en klimt daarna verder',hoog:200,scenes:[
    ['Een fietser klimt. De helling is positief.',{x:-1.3}],
    ['Heel even is de weg vlak. De helling is 0.',{x:0}],
    ['Daarna gaat het weer omhoog. De fietser was dus niet op het hoogste punt.',{x:1.3}]],
  teken:s=>{const X=x=>180+88*x,Y=y=>160-46*y,p=Array.from({length:39},(_,i)=>[X(-1.9+.1*i),Y(uit.vlak.f(-1.9+.1*i))]);return V([...p,[X(1.9),196],[X(-1.9),196]],{k:'#dcebd3',r:false})+lijnpad(p,{k:'#4d7c0f',d:3.5})+L(X(-.5),Y(1),X(.5),Y(1),{k:ROOD,d:3,s:1})+fiets(X(s.x),Y(uit.vlak.f(s.x)),Math.atan(uit.vlak.d(s.x)*46/88)/G,.9)+T(X(.05),Y(1)+24,'helling 0',{k:ROOD,m:16});}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'gemiddeld':{
    snap:`<p>De helling verandert steeds. Hoe kun je dan één getal geven? Denk aan een <b>kabelbaan</b> die recht van het begin naar het eind gaat. Alleen het begin en het eind tellen.</p><div data-uh-anim="di-kabel"></div>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen en stelsels',waarom:'Daar bereken je de helling van een rechte lijn.'}]},
  'kleiner':{
    snap:`<p>Hoe kan één punt een helling hebben? Zoom eens in met een <b>vergrootglas</b>. Van heel dichtbij lijkt een kromme lijn recht. Van een rechte lijn kun je de helling wel meten.</p><div data-uh-anim="di-zoom"></div>`,
    meer:`<p>Waarom vul je niet meteen h = 0 in? Dan staat er 0 : 0, en dat heeft geen uitkomst. Je kijkt dus waar de helling <b>naartoe</b> gaat. Bij |x| lukt dat niet in x = 0: links is de helling −1 en rechts 1. Die functie heeft daar geen afgeleide.</p>`},
  'limiet':{
    snap:`<p>Werk (1 + h)² uit als (1 + h) · (1 + h) = 1 + 2h + h². Trek 1 af: 2h + h². In beide termen zit een h. Deel je door h, dan houd je 2 + h over. Neem je h = 0,001, dan staat er 2,001. Je ziet waar het heen gaat.</p>`,
    voorkennis:[{naar:'herleidlab.html',tekst:'Herleiden',waarom:'Daar oefen je haakjes wegwerken.'}]},
  'hellinggrafiek':{
    snap:`<p>De hoogte van f en de helling van f zijn twee verschillende dingen. Stel je een <b>fietser</b> op een heuvel voor. De hellinggrafiek zegt niet hoe hoog hij is, maar hoe steil de weg is.</p><div data-uh-anim="di-fiets"></div>`},
  'machtsregel':{
    snap:`<p>Waar komt die 2 bij 2x vandaan? Teken x² als een <b>vierkant</b>. Maak de zijde een klein beetje langer en kijk wat erbij komt.</p><div data-uh-anim="di-vierkant"></div>`,
    meer:`<p>Bij x³ werkt het net zo. Een <b>kubus</b> met ribbe x groeit aan drie kanten. Er komen drie platen bij, elk met oppervlakte x². Daarom is de afgeleide 3x². In het algemeen komen er n stukken van xⁿ⁻¹ bij.</p>`},
  'wortel-breuk':{
    snap:`<p>De regel werkt pas als er xⁿ staat. Vertaal dus eerst. Deel je door x³, dan schrijf je x⁻³. Een wortel is een macht met een half: √x · √x = x¹, dus ½ + ½ = 1. Pas na het vertalen pas je de machtsregel toe.</p>`,
    voorkennis:[{naar:'letterslab.html',tekst:'Rekenen met letters',waarom:'Daar oefen je rekenen met machten.'}]},
  'productregel':{
    snap:`<p>Waarom staan er twee stukken? Denk aan een <b>grasveld</b> dat tegelijk langer en breder wordt. Er komen twee stroken gras bij: één door de lengte en één door de breedte.</p><div data-uh-anim="di-strook"></div>`},
  'quotientregel':{
    snap:`<p>Waarom een minteken? Verdeel een <b>taart</b> over n mensen. Wordt de taart groter, dan krijgt iedereen meer: dat is t′ · n. Komen er mensen bij, dan krijgt iedereen minder: dat is − t · n′.</p><div data-uh-anim="di-taart"></div>`,
    meer:`<p>Je kunt de regel afleiden met de productregel. Schrijf t = f · n. Dan is t′ = f′ · n + f · n′. Maak f′ vrij en vul f = t / n in. Er komt (t′ · n − t · n′) / n² uit. Je hoeft de regel dus niet te geloven.</p>`},
  'kettingregel':{
    snap:`<p>Er gebeuren twee dingen na elkaar. Eerst maak je u van x, daarna y van u. Dat lijkt op <b>wielen met een ketting</b>: elk wiel drijft het volgende aan.</p><div data-uh-anim="di-ketting"></div>`},
  'bijzonder':{
    snap:`<p>Waarom verandert eˣ niet? Bij deze grafiek is de <b>hoogte</b> op elke plek precies gelijk aan de <b>helling</b>. Het getal e ≈ 2,718 is zo gekozen dat dit klopt.</p><div data-uh-anim="di-e"></div>`,
    meer:`<p>Waarom moet het in radialen? Alleen dan is de helling van sin x bij x = 0 precies 1. Reken je in graden, dan komt er bij elke afgeleide een factor π/180 ≈ 0,017 bij. Radialen houden de regels dus eenvoudig.</p>`},
  'raaklijn':{
    snap:`<p>Je hebt twee dingen nodig: een punt en een richting. Denk aan een <b>auto</b> met koplampen op een gebogen weg. De bundel gaat door de plek van de auto, in de richting van de weg.</p><div data-uh-anim="di-koplamp"></div><p>f geeft de plek. f′ geeft de richting.</p>`},
  'toppen':{
    snap:`<p>Waarom is de afgeleide 0 bij een top? Gooi een <b>bal</b> omhoog. Tussen stijgen en dalen staat hij heel even stil. Vergelijk dat met een grafiek die eerst stijgt en dan daalt.</p><div data-uh-anim="di-bal"></div>`},
  'buigpunt':{
    snap:`<p>f″ zegt welke kant de bocht op gaat. Rijd in gedachten met een <b>auto</b> over de grafiek, van links naar rechts. Let op je stuur.</p><div data-uh-anim="di-stuur"></div>`},
  'optimaliseren':{
    snap:`<p>Er is een beste waarde omdat er twee dingen <b>tegen elkaar in</b> werken. Een hogere rand geeft meer inhoud, maar maakt de bodem kleiner. Kijk wat er met de inhoud gebeurt.</p><div data-uh-anim="di-doos"></div>`,
    meer:`<p>Kijk ook altijd naar de <b>randen</b>. Mag x alleen tussen 0 en 1 liggen, dan ligt de top bij x = 2 daarbuiten. De grootste waarde ligt dan op de rand, bij x = 1. Daar is de afgeleide niet 0.</p>`},
  'newton':{
    snap:`<p>De raaklijn wijst je de weg. Het is een <b>glijbaan</b>: je glijdt naar de x-as, klimt recht omhoog naar de grafiek en glijdt opnieuw.</p><div data-uh-anim="di-glijbaan"></div>`,
    meer:`<p>De methode is snel: vaak verdubbelt het aantal goede decimalen bij elke stap. Het kan ook misgaan. Begin je bij een top, dan is de raaklijn horizontaal en kom je nooit bij de x-as. Je deelt dan door f′ = 0. Kies in dat geval een ander begin.</p>`},
  'parameter':{
    snap:`<p>Splits de beweging in tweeën: opzij en omhoog. Denk aan een <b>vliegtuig</b> dat opstijgt. Het gaat vooruit en omhoog. x′ hoort bij vooruit, y′ hoort bij omhoog.</p><div data-uh-anim="di-vlieg"></div>`},
  'impliciet':{
    snap:`<p>Waar komt die y′ vandaan? y verandert mee als x verandert. Denk aan een <b>ladder</b> tegen een muur. Trek je aan de voet, dan zakt de top.</p><div data-uh-anim="di-ladder"></div>`},
  'logaritmisch':{
    snap:`<p>Bij x³ staat alleen het grondtal te veranderen. Bij 3ˣ verandert alleen de exponent. Bij xˣ veranderen ze <b>allebei</b>. Een logaritme haalt de exponent naar beneden. Daarna staat er een gewoon product, en daar heb je een regel voor.</p>`,
    meer:`<p>f′/f heet de <b>relatieve groei</b>: de verandering als deel van wat er al is. Groeit een spaarbedrag met 3% per jaar, dan is dat ongeveer f′/f = 0,03. Bij eˣ is de relatieve groei altijd 1. Daarom blijft eˣ zichzelf.</p>`},
  'fout-ketting':{geen:'fout en goed staan naast elkaar; de hulp staat bij Kettingregel'},
  'fout-product':{geen:'fout en goed staan naast elkaar met een getallenvoorbeeld; de hulp staat bij Productregel'},
  'fout-e':{geen:'fout en goed staan naast elkaar; de hulp staat bij sin, cos, eˣ en ln'},
  'fout-top':{
    snap:`<p>Een vlak stuk in de weg is niet altijd een top. Denk aan een <b>fietser</b> op een lange klim. Pas als je na het vlakke stuk naar beneden gaat, was het een top.</p><div data-uh-anim="di-vlakstuk"></div>`},
  vervolg:[
    {naar:'../natuurkunde/raaklijn-en-oppervlakte/index.html',tekst:'Raaklijn en oppervlakte',waarom:'Daar gebruik je de raaklijn om snelheid en versnelling te bepalen.'},
    {naar:'../natuurkunde/natuurwetten-modellen/index.html',tekst:'Natuurwetten en modellen',waarom:'Daar gebruik je afgeleiden bij natuurkundige modellen.'}]
};
