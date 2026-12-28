/* Vergelijkingen met complexe oplossingen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a), met één animatie.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. De knoppen komen uit gedeeld/uitleghulp.js.
   Vast voorbeeld in de hulp: z² − 8z + 41 = 0 met z = 4 ± 5i. Dat komt niet in Oefenen voor (daar ligt p tussen −3 en 3).
   bouw.py zet dit bestand in de pagina; alles van de animatie staat daarom in één naam (LOSLATEN).
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const LOSLATEN=(()=>{
  const INKT='#16233b',ZACHT='#4f5a6e',AS='#8a94a6',ORANJE='#b45309',BLAUW='#1d4fd8';
  const klem=x=>Math.max(0,Math.min(1,x)),deel=(x,a,b)=>klem((x-a)/(b-a)),glad=u=>u*u*(3-2*u),f1=x=>(+x).toFixed(1);
  const nl=x=>String(Math.round(x*100)/100).replace('-','−').replace('.',',');
  /* y = (x − P)² + h. De hoogte h van de top loopt langs deze waarden, één per beeld. */
  const FASEN=5,P=2.5,H=[-4,-1,0,1,4];
  /** De twee oplossingen van (z − P)² + h = 0. */
  const oplossingen=h=>h<=0?[[P-Math.sqrt(-h),0],[P+Math.sqrt(-h),0]]:[[P,Math.sqrt(h)],[P,-Math.sqrt(h)]];
  const naam=([a,b])=>b===0?nl(a):`${nl(a)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':nl(Math.abs(b))}i`;
  const toestand=t=>{const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5)),u=f?glad(deel(p,f-.5,f-.06)):1,van=H[Math.max(0,f-1)];return {fase:f,h:van+(H[f]-van)*u,af:u>=1};};
  const teksten=()=>{const w=H.map(h=>oplossingen(h).map(naam));return [
    `De top ligt onder de as. De parabool snijdt de as twee keer: ${w[0][0]} en ${w[0][1]}. Dat zijn de oplossingen.`,
    `Schuif de parabool omhoog. De oplossingen komen naar elkaar toe: ${w[1][0]} en ${w[1][1]}.`,
    `De top raakt de as. De twee oplossingen vallen samen: ${w[2][0]}.`,
    `De parabool laat de as los. De oplossingen blijven bestaan, maar gaan nu omhoog en omlaag: ${w[3][0]} en ${w[3][1]}.`,
    `Hoe hoger de top, hoe verder ze uit elkaar gaan: ${w[4][0]} en ${w[4][1]}. Ze staan recht boven en onder elkaar.`];};
  function beeld(t){
    const S=toestand(t),U=30,OX=88,OY=178,X=a=>OX+U*a,Y=b=>OY-U*b,W=oplossingen(S.h),pts=[];
    for(let i=0;i<=120;i++){const x=P-3.4+6.8*i/120,y=(x-P)**2+S.h;if(y<5.6)pts.push(`${f1(X(x))},${f1(Y(y))}`);}
    let s=`<svg viewBox="0 0 360 312" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="10" y1="${OY}" x2="350" y2="${OY}" stroke="${AS}" stroke-width="1.6"/><line x1="${OX}" y1="10" x2="${OX}" y2="304" stroke="${AS}" stroke-width="1.6"/>`;
    for(let k=1;k<=7;k++)s+=`<line x1="${X(k)}" y1="${OY-4}" x2="${X(k)}" y2="${OY+4}" stroke="${AS}"/><text x="${X(k)}" y="${OY+19}" font-size="14" text-anchor="middle" fill="${ZACHT}">${k}</text>`;
    s+=`<text x="350" y="${OY-8}" font-size="14" text-anchor="end" fill="${ZACHT}">reëel</text><text x="${OX-6}" y="302" font-size="14" text-anchor="end" fill="${ZACHT}">imaginair</text>`;
    s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${ORANJE}" stroke-width="3"/><circle data-top="${S.h.toFixed(3)}" cx="${X(P)}" cy="${f1(Y(S.h))}" r="5" fill="${ORANJE}"/>`;
    if(S.h>0)s+=`<line x1="${X(P)}" y1="${f1(Y(W[0][1]))}" x2="${X(P)}" y2="${f1(Y(W[1][1]))}" stroke="${BLAUW}" stroke-width="2" stroke-dasharray="5 5"/>`;
    W.forEach(([a,b],k)=>{s+=`<circle data-oplossing="${a.toFixed(3)},${b.toFixed(3)}" cx="${f1(X(a))}" cy="${f1(Y(b))}" r="8.5" fill="${BLAUW}" stroke="#fff" stroke-width="2"/>`;
      if(S.af&&!(S.h===0&&k))s+=S.h>0?`<text x="${f1(X(a)+15)}" y="${f1(Y(b)+(k?20:S.h<2?-12:5))}" font-size="16" font-weight="700" fill="${BLAUW}" paint-order="stroke" stroke="#fff" stroke-width="4">${naam([a,b])}</text>`:`<text x="${f1(X(a)+(S.h===0?0:k?14:-14))}" y="${OY-14}" font-size="16" font-weight="700" text-anchor="${S.h===0?'middle':k?'start':'end'}" fill="${BLAUW}" paint-order="stroke" stroke="#fff" stroke-width="4">${naam([a,b])}</text>`;});
    return {svg:s+'</svg>',tekst:teksten()[S.fase]};
  }
  if(typeof window!=='undefined'&&window.UitlegHulp)window.UitlegHulp.animaties['loslaten']={duur:28000,fasen:FASEN,naam:'Een parabool schuift omhoog. De twee oplossingen schuiven over de as naar elkaar toe en gaan daarna omhoog en omlaag uit elkaar.',teken:beeld};
  return {FASEN,P,H,oplossingen,naam,toestand,teksten,beeld};
})();

/* ---------- Animaties bij de overige stappen (ronde 17 van #2276), met WisBeeld en WisVlak ----------
   CVANIM.X zijn de rekenmodellen voor de test: bronnen/tests/uitleghulp-ronde-17.test.mjs */
const CVANIM=(()=>{
  const {maak,zet,T,L,R,V,C,lijnpad,pijl,boog,rij,nl,klem,VAK,INKT,BRUIN}=WisBeeld,pool=WisVlak.pool,AMB='#b45309',ROOD='#b3261e',GOED='#17703f',GRIJS='#8a94a6',GROEN='#15803d';
  const kromme=(f,a,b,p,o)=>lijnpad(Array.from({length:41},(_,i)=>{const x=a+(b-a)*i/40;return p(x,f(x));}),o),X={};

  zet('cv-zoeken',maak({naam:'Een lijn zakt langs de parabool: eerst twee snijpunten, dan een, dan geen',hoog:250,scenes:[
    ['Zoek op hoogte 9. De lijn snijdt de parabool twee keer: bij 3 en bij −3.',{h:9}],
    ['Laat de lijn zakken naar hoogte 0. Er is nog één punt: 0.',{h:0}],
    ['Zak verder naar −9. Daar is geen parabool meer. Geen enkel gewoon getal heeft als kwadraat −9.',{h:-9}]],
  teken:s=>{const p=(x,y)=>[180+x*34,122-y*10.5],r=s.h>=0?Math.sqrt(s.h):0;return L(...p(-5,0),...p(5,0),{k:GRIJS,d:1.8})+L(...p(0,-11.5),...p(0,11.2),{k:GRIJS,d:1.8})+kromme(x=>x*x,-3.3,3.3,p,{k:VAK,d:3.5})+L(...p(-4.6,s.h),...p(4.6,s.h),{k:AMB,d:3})+T(p(4.7,0)[0],p(0,s.h)[1]-8,nl(s.h),{k:AMB,m:18})+(s.h>=0?C(...p(r,s.h),6,{k:2})+C(...p(-r,s.h),6,{k:2}):'')+(s.h>8.9?T(p(3,0)[0],138,'3')+T(p(-3,0)[0]-4,138,'−3'):'')+(s.h<-8.9?T(180,p(0,-9)[1]+22,'geen snijpunt',{k:ROOD}):'');}}));

  zet('cv-getallen',maak({naam:'De getallenlijn groeit: eerst negatieve getallen, dan punten ertussen, dan een as omhoog',hoog:220,scenes:[
    ['Eerst had je alleen 0, 1, 2 en 3. Links van 0 was er niets.',{n:0}],
    ['Er kwamen negatieve getallen bij. Nu heeft x + 5 = 2 een oplossing: −3.',{n:1}],
    ['Er kwamen getallen tussen: breuken en wortels, zoals ⅔ en √2.',{n:2}],
    ['Met i komt er een hele richting bij: omhoog en omlaag. Daar vind je 3i.',{n:3}]],
  teken:s=>{const x=v=>180+v*44,y=112,a=klem(s.n),b=klem(s.n-1),c=klem(s.n-2);return L(x(-3.7*a),y,x(3.7),y,{d:3})+rij(4,i=>C(x(i),y,6,{k:1})+T(x(i)+(i?0:c*12),y+26,i))+(a>0?rij(3,i=>C(x(-1-i),y,6,{k:2,o:a})+T(x(-1-i),y+26,'−'+(i+1),{o:a,k:AMB})):'')+(b>0?C(x(2/3),y,5,{k:3,o:b})+T(x(2/3),y-14,'⅔',{o:b,m:18})+C(x(Math.SQRT2),y,5,{k:3,o:b})+T(x(Math.SQRT2)+4,y-14,'√2',{o:b}):'')+(c>0?L(180,y,180,y-104*c,{d:3})+L(180,y,180,y+104*c,{d:3})+(c>.95?C(180,y-90,6,{k:GROEN})+T(200,y-84,'3i',{k:GROEN,a:'start'})+C(180,y+90,6,{k:GROEN})+T(200,y+96,'−3i',{k:GROEN,a:'start'}):''):'');}}));

  X.slag={start:1,factor:2,uit:-4};
  zet('cv-kwartslagen',maak({naam:'Twee keer achter elkaar een kwartslag draaien en twee keer zo groot maken brengt je van 1 naar min 4',hoog:200,scenes:[
    ['Neem een kleiner getal: 2i. Begin bij 1.',{h:0,r:1}],
    ['Keer 2i: een kwartslag draaien en 2 keer zo groot. Je staat op 2i.',{h:90,r:2}],
    ['Nog een keer 2i. Weer een kwartslag en 2 keer zo groot. Je staat op −4. Bij 20i gaat het net zo, maar dan met grotere stappen.',{h:180,r:4}]],
  teken:s=>{const v=WisVlak(236,146,48),z=pool(s.r,s.h);return v.raster(-4,2,0,2,{im:''})+v.hoek(0,s.h,.5,'')+v.pijl(1,0,{o:.4})+(s.h>91?v.pijl(0,2,{o:.4}):'')+v.pijl(...z)+v.punt(...z,'')+T(v.p(1,0)[0],168,'1')+(s.h>89?T(v.p(0,2)[0]-22,v.p(0,2)[1]+6,'2i',{k:VAK}):'')+(s.h>179?T(v.p(-4,0)[0]+4,168,'−4',{k:VAK}):'');}}));

  X.wip={b2:64,vier:164,D:-100};
  zet('cv-weegschaal',maak({naam:'Een weegschaal met links b kwadraat en rechts 4ac; rechts is zwaarder',hoog:220,scenes:[
    ['Leg b² links op de weegschaal: 64. Leg 4ac rechts: 164.',{h:0}],
    ['4ac is zwaarder. Rechts zakt.',{h:-14}],
    ['64 − 164 = −100. De discriminant is negatief: geen snijpunten, wel twee complexe oplossingen.',{t:1}]],
  teken:s=>{const m=[180,70],A=WisBeeld.pk(...m,112,180+s.h),B=WisBeeld.pk(...m,112,s.h),schaal=([x,y],n,t,k)=>L(x,y,x-30,y+44,{d:1.5})+L(x,y,x+30,y+44,{d:1.5})+R(x-38,y+44,76,7,{k:'grijs'})+R(x-n/2,y+44-n*.5,n,n*.5,{k})+T(x,y+70,t);return V([[180,70],[166,192],[194,192]],{k:'licht'})+R(140,192,80,9,{k:'grijs'})+L(...A,...B,{d:5})+C(...m,7,{k:2})+schaal(A,38,'b² = 64',1)+schaal(B,62,'4ac = 164',2)+(s.t>.5?T(180,30,'D = −100',{k:ROOD,m:22}):'');}}));

  X.half={heel:[8,10],goed:[4,5],fout:[4,10]};
  zet('cv-halveren',maak({naam:'De pijl naar 8 + 10i wordt gehalveerd; beide stukken worden half zo lang',hoog:262,scenes:[
    ['Boven de breukstreep staat 8 + 10i: 8 naar rechts en 10 omhoog.',{f:1}],
    ['Deel de hele pijl door 2. Hij houdt zijn richting. Beide stukken worden half: 4 en 5.',{f:.5}],
    ['4 + 10i is fout. Dat punt ligt niet meer op de lijn: alleen de 8 is gehalveerd.',{t:1}]],
  teken:s=>{const v=WisVlak(90,232,21),a=8*s.f,b=10*s.f;return v.raster(-3,11,0,10,{re:'',im:''})+v.streep(0,0,8,10,{k:GRIJS})+L(...v.p(0,0),...v.p(a,0),{k:AMB,d:4})+L(...v.p(a,0),...v.p(a,b),{k:AMB,d:4})+v.pijl(a,b)+v.punt(a,b,s.f>.98?'8 + 10i':s.f<.52?'4 + 5i':'',{dx:12,dy:6,a:'start'})+T(v.p(a/2,0)[0],250,nl(a),{k:AMB})+T(v.p(a,0)[0]+14,v.p(0,b/2)[1]+8,nl(b),{k:AMB})+(s.t>0?v.punt(4,10,'✗ 4 + 10i',{k:ROOD,dx:-10,dy:10,a:'end',o:s.t}):'');}}));

  X.keten=[[-9,40],[-32,-40],[41,0]];
  zet('cv-rondje',maak({naam:'Drie pijlen achter elkaar beginnen en eindigen bij 0',hoog:262,scenes:[
    ['Teken elk stuk als pijl. Begin bij 0 met z²: −9 + 40i.',{n:1}],
    ['Zet −8z erachter: −32 − 40i. Je staat weer op de reële as, bij −41.',{n:2}],
    ['Zet 41 erachter. Je bent terug bij 0. De som is dus 0, en de oplossing klopt.',{n:3}]],
  teken:s=>{const v=WisVlak(276,228,5.1),Q=[[0,0]];X.keten.forEach(([a,b])=>{const q=Q[Q.length-1];Q.push([q[0]+a,q[1]+b]);});return v.raster(-48,12,0,43,{fijn:false,re:''})+rij(3,i=>{const o=klem(s.n-i),A=Q[i],B=Q[i+1],k=[VAK,AMB,GOED][i];return o<=0?'':v.pijl(A[0]+(B[0]-A[0])*o,A[1]+(B[1]-A[1])*o,{van:A,k});})+T(v.p(-1,26)[0]+4,v.p(0,24)[1],'z²',{k:VAK,a:'start',m:19})+(s.n>1.9?T(v.p(-29,0)[0]-12,v.p(0,22)[1],'−8z',{k:AMB,a:'end',m:19}):'')+(s.n>2.9?T(v.p(-20,0)[0],250,'+ 41',{k:GOED,m:19}):'')+C(...v.p(0,0),6,{k:2});}}));

  X.hoek={z:10,strook:4,over:16};
  zet('cv-hoek',maak({naam:'Van een vierkant gaan twee stroken af; de hoek is twee keer afgetrokken',hoog:236,scenes:[
    ['Een vierkant met zijde z heeft oppervlakte z². Je wilt er 8z af halen.',{a:0,b:0}],
    ['Haal er twee stroken van 4 breed af: 4z en 4z.',{a:1,b:1}],
    ['De hoek van 4 bij 4 zat in allebei de stroken. Je haalde hem dus twee keer weg. Zet één keer 16 terug: (z − 4)² = z² − 8z + 16.',{t:1}]],
  teken:s=>{const x=36,y=26,n=170,w=68;return R(x,y,n,n,{k:1})+(s.a>0?R(x+n-w,y,w,n,{k:2,o:s.a*.85}):'')+(s.b>0?R(x,y+n-w,n,w,{k:2,o:s.b*.85}):'')+(s.t>0?R(x+n-w,y+n-w,w,w,{k:3,o:s.t})+T(x+n-w/2,y+n-w/2+7,'16',{m:20,o:s.t}):'')+T(x+(n-w*klem(s.a))/2,y+56,s.a>.5?'(z − 4)²':'z²',{m:19})+T(x+n/2,y-8,'z')+(s.a>.9?T(x+n-w/2,y+n+20,'4',{k:AMB})+T(x-14,y+n-w/2+5,'4',{k:AMB}):'')+T(290,90,s.t>.5?'− 8z + 16':s.a>.9?'− 4z − 4z':'',{k:AMB,m:19});}}));

  X.schuif={iets:[0,5],plus:4,uit:[4,5]};
  zet('cv-schuiven',maak({naam:'De punten 5i en min 5i schuiven samen 4 naar rechts',hoog:262,scenes:[
    ['Iets in het kwadraat is −25. Dat iets is 5i of −5i.',{x:0}],
    ['Dat iets was z − 4. Voor z zelf moet er dus 4 bij. Beide punten schuiven 4 naar rechts.',{x:4}],
    ['Je leest af: z = 4 + 5i of z = 4 − 5i.',{t:1}]],
  teken:s=>{const v=WisVlak(150,130,23);return v.raster(-6,8,-5,5,{im:''})+(s.x>.1?v.pijl(s.x,5,{van:[0,5],k:AMB})+v.pijl(s.x,-5,{van:[0,-5],k:AMB}):'')+[1,-1].map(t=>v.punt(s.x,5*t,s.t>.5?`4 ${t>0?'+':'−'} 5i`:s.x<.05?(t>0?'5i':'−5i'):'',{dx:14,dy:t>0?18:-8,a:'start'})).join('');}}));

  zet('cv-lagen',maak({naam:'Twee doorzichtige vellen liggen op elkaar en schuiven uit elkaar: links de parabool, rechts de oplossingen',hoog:226,scenes:[
    ['In het labbeeld liggen twee vellen over elkaar.',{u:0}],
    ['Schuif ze uit elkaar. Links de parabool: verticaal staat de uitkomst y.',{u:1}],
    ['Rechts de oplossingen: verticaal staat het imaginaire deel. Je mag de hoogte van een punt rechts dus niet links aflezen.',{t:1}]],
  teken:s=>{const a=180-88*s.u,b=180+88*s.u,vel=(x,o)=>R(x-80,18,160,170,{k:'#fff',o})+L(x-70,150,x+70,150,{k:GRIJS,d:1.8})+L(x,28,x,182,{k:GRIJS,d:1.8});return vel(a,1)+kromme(x=>x*x*5+38,-4,4,(x,y)=>[a+x*15,150-y],{k:AMB,d:3.5})+vel(b,.6)+(s.u<.98?kromme(x=>x*x*5+38,-4,4,(x,y)=>[a+x*15,150-y],{k:AMB,d:3.5}):'')+C(b,126,6,{k:1})+C(b,174,6,{k:1})+(s.u>.95?T(a,212,'uitkomst y',{k:AMB})+T(b,212,'imaginair deel',{k:VAK}):'');}}));

  X.dal={a:4,h:25,f:t=>25-t*t};
  zet('cv-omgekeerd',maak({naam:'In de diepte hangt een omgekeerde parabool aan de top en raakt de bodem op twee plekken',hoog:266,scenes:[
    ['De bodem is het complexe vlak. De hoogte is de uitkomst. Voor gewone getallen zie je de parabool. Hij blijft boven de bodem.',{t:0}],
    ['Loop nu vanaf 4 in de richting van i, naar achteren en naar voren. De uitkomst wordt kleiner: 25 − t².',{t:5}],
    ['Bij t = 5 raak je de bodem. Daar liggen de oplossingen 4 + 5i en 4 − 5i.',{o:1}]],
  teken:s=>{const p=(x,t,h)=>[170+(x-4)*20+t*15,186-t*9.5-h*3],hang=(a,b)=>lijnpad(Array.from({length:31},(_,i)=>{const t=a+(b-a)*i/30;return p(4,t,X.dal.f(t));}),{k:AMB,d:4});return V([p(0,-5.7,0),p(8,-5.7,0),p(8,5.7,0),p(0,5.7,0)],{k:'#eef2f8',r:GRIJS,d:1.2})+L(...p(0,0,0),...p(8,0,0),{k:GRIJS,d:1.8})+L(...p(4,-5.7,0),...p(4,5.7,0),{k:GRIJS,s:1,d:1.8})+(s.t>0?hang(0,s.t):'')+kromme(x=>(x-4)**2+25,-.6,8.6,(x,h)=>p(x,0,h),{k:VAK,d:4})+(s.t>0?hang(-s.t,0):'')+C(...p(4,0,25),6,{k:1})+T(p(4,0,25)[0],p(4,0,25)[1]-12,'top',{k:VAK})+(s.o>0?[5,-5].map(t=>C(...p(4,t,0),6.5,{k:2,o:s.o})+T(p(4,t,0)[0]+12,p(4,t,0)[1]+(t>0?-2:14),`4 ${t>0?'+':'−'} 5i`,{k:AMB,a:'start',o:s.o})).join(''):'');}}));

  X.top={x:4,y:25,im:5};
  zet('cv-aflezen',maak({naam:'Vanuit de top van de parabool naar de x-as en dan 5 omhoog en omlaag',hoog:256,scenes:[
    ['De top ligt bij (4, 25). Ga recht naar beneden: je komt bij 4 op de as. Dat is het reële deel.',{d:1,w:0}],
    ['Neem de wortel van de hoogte: √25 = 5.',{d:1,w:.5}],
    ['Ga vanaf 4 nu 5 omhoog en 5 omlaag. Daar liggen de oplossingen.',{w:1}]],
  teken:s=>{const p=(x,y)=>[70+x*30,190-y*6],e=(s.w-.5)*2;return L(...p(-2,0),...p(9.4,0),{k:GRIJS,d:1.8})+L(...p(0,-9),...p(0,31),{k:GRIJS,d:1.8})+kromme(x=>(x-4)**2+25,1.7,6.3,p,{k:VAK,d:3.5})+C(...p(4,25),6,{k:1})+T(p(4,0)[0]+14,p(0,24)[1]+6,'top (4, 25)',{a:'start',k:VAK})+L(...p(4,25),...p(4,0),{k:VAK,s:1,d:2})+T(p(4,0)[0]-16,p(0,0)[1]+18,'4',{k:VAK,m:18})+(s.w>.3?T(300,p(0,12)[1],'√25 = 5',{k:AMB,m:19}):'')+(e>0?pijl(...p(4,0),...p(4,5*e),{k:AMB,d:3.5})+pijl(...p(4,0),...p(4,-5*e),{k:AMB,d:3.5})+(e>.95?T(p(4,0)[0]+14,p(0,5)[1]+8,'4 + 5i',{a:'start',k:AMB})+T(p(4,0)[0]+14,p(0,-5)[1]+4,'4 − 5i',{a:'start',k:AMB}):''):'');}}));

  X.vouw={z:[4,5],zz:[4,-5]};
  zet('cv-vouwen',maak({naam:'Een punt boven de vouwlijn drukt af op een punt eronder',hoog:262,scenes:[
    ['Zie het vlak als een vel papier. Zet een natte stip op 4 + 5i.',{y:5}],
    ['Vouw het vel dubbel over de reële as. De stip drukt af aan de andere kant.',{y:-5}],
    ['Vouw open. De afdruk ligt op 4 − 5i. Het reële deel is nog steeds 4.',{t:1}]],
  teken:s=>{const v=WisVlak(110,130,23),q=s.y/5,flap=[v.p(-4,0),v.p(9,0),v.p(9,5.4*q),v.p(-4,5.4*q)],open=s.t>.5;return R(...v.p(-4,5.4),13*23,2*5.4*23,{k:'#fff',d:1.5})+(open?'':V(flap,{k:'licht',d:1.5}))+L(...v.p(-4,0),...v.p(9,0),{k:BRUIN,s:1,d:2.5})+L(...v.p(0,-5.4),...v.p(0,5.4),{k:GRIJS,d:1.5})+(open?v.punt(4,5,'4 + 5i',{dx:12,dy:8,a:'start'})+v.punt(4,-5,'4 − 5i',{k:AMB,dx:12,dy:2,a:'start'}):v.punt(4,s.y,s.y>4.9?'4 + 5i':'',{k:s.y>0?VAK:AMB,dx:12,dy:8,a:'start'}));}}));

  X.som={z:[4,5],som:8,product:41};
  zet('cv-optellen',maak({naam:'Twee pijlen achter elkaar: omhoog en weer omlaag, je eindigt op de reële as bij 8',hoog:226,scenes:[
    ['Begin met de pijl naar 4 + 5i.',{n:1}],
    ['Zet 4 − 5i erachter. Die gaat net zo ver omlaag als de eerste omhoog ging.',{n:2}],
    ['Je eindigt op de reële as, bij 8. De i is weg. Daarom is b een gewoon getal: −8.',{t:1}]],
  teken:s=>{const v=WisVlak(70,176,29),o=klem(s.n-1);return v.raster(-1,9,0,5,{re:''})+v.pijl(4,5)+v.punt(4,5,'4 + 5i',{dy:-6,dx:-34})+(o>0?v.pijl(4+4*o,5-5*o,{van:[4,5],k:AMB})+T(v.p(6.3,0)[0]+16,v.p(0,3)[1],'4 − 5i',{k:AMB,a:'start',o}):'')+(s.t>.5?v.pijl(8,0,{k:GOED})+T(v.p(8,0)[0],204,'8',{k:GOED,m:20}):'');}}));

  X.vier={hoeken:[0,90,180,270],macht:4,uit:625};
  zet('cv-vier',maak({naam:'Vier pijlen met lengte 5, elk een kwartslag verder; de hoeken keer vier geven steeds hele rondjes',hoog:262,scenes:[
    ['5 is een oplossing: 5⁴ = 625. De hoek is 0°.',{n:1}],
    ['Een vierde macht maakt de hoek 4 keer zo groot. 4 × 90° = 360°, een heel rondje. Dus 5i kan ook.',{n:2}],
    ['4 × 180° is twee rondjes en 4 × 270° is er drie. Dus −5 en −5i kunnen ook. Samen vier oplossingen.',{n:4}]],
  teken:s=>{const v=WisVlak(180,130,19);return v.raster(-8,8,-6,6,{fijn:false,im:''})+v.cirkel(5,{s:1})+rij(4,i=>{const o=klem(s.n-i),z=pool(5,90*i);return o<=0?'':v.pijl(...z,{k:[VAK,AMB,GOED,'#be185d'][i],o})+v.punt(...z,['5','5i','−5','−5i'][i],{k:[VAK,AMB,GOED,'#be185d'][i],dx:[16,18,-20,22][i],dy:[-10,-4,-10,14][i],o});});}}));
  return {X};
})();

const HULP={
  'cv-geen':{
    snap:`<p>Probeer zelf een kwadraat te vinden dat negatief is.</p>
<ul><li>Een positief getal: 5 · 5 = 25. Positief.</li><li>Een negatief getal: −5 · −5 = 25. Min keer min is plus, dus ook positief.</li><li>Nul: 0 · 0 = 0. Niet negatief.</li></ul>
<p>Meer soorten gewone getallen zijn er niet. Er is dus geen gewoon getal waarvan het kwadraat −9 is.</p>
<p>In de grafiek zoek je de hoogte −9. De parabool y = x² begint pas bij hoogte 0. Op hoogte −9 kom je hem nergens tegen.</p>
<div data-uh-anim="cv-zoeken"></div>`,
    meer:`<p>'Dit heeft geen oplossing' betekent eigenlijk: niet met de getallen die je nu hebt. Dat is al vaker gebeurd.</p>
<ul><li>x + 5 = 2 kan niet met alleen 0, 1, 2, 3, … Daarvoor zijn negatieve getallen bedacht.</li><li>3x = 2 kan niet met hele getallen. Daarvoor zijn er breuken.</li><li>x² = 2 kan niet met breuken. Daarvoor zijn er wortels.</li></ul>
<p>Steeds kwamen er getallen bij en bleven de oude regels gelden. Met i gebeurt precies hetzelfde.</p>
<div data-uh-anim="cv-getallen"></div>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar staat hoe je x² = k oplost als k positief is.'}]
  },
  'cv-meti':{
    snap:`<p>Doe het in twee stappen. Neem z² = −400.</p>
<ol><li>Vergeet de min even. Welk getal in het kwadraat is 400? Dat is 20.</li><li>De min komt van i, want i² = −1. Zet dus een i achter de 20.</li></ol>
<p class="uh-som">(20i)² = 20² · i² = 400 · (−1) = −400<br>(−20i)² = (−20)² · i² = 400 · (−1) = −400</p>
<p>Het zijn er dus twee, net als bij z² = 400. Vergeet de tweede niet.</p>
<p>Let op de volgorde: het hele stuk 20i gaat in het kwadraat, dus ook de 20.</p>`,
    meer:`<p>In het complexe vlak zie je waarom het klopt. Keer i is een kwartslag draaien. Keer 20i is dus: 20 keer zo groot maken én een kwartslag draaien.</p>
<div data-uh-anim="cv-kwartslagen"></div>
<p>Doe je dat twee keer, beginnend bij 1, dan heb je twee kwartslagen gemaakt. Dat is een halve slag: je wijst naar links, naar de negatieve kant.</p>
<p>Met −20i draai je de andere kant op, twee keer een kwartslag rechtsom. Ook dan kom je links uit. Daarom zijn er twee oplossingen, recht tegenover elkaar.</p>`,
    voorkennis:[{naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar staat waar i vandaan komt en waarom i² = −1.'}]
  },
  'cv-disc':{
    snap:`<p>Schrijf eerst a, b en c op, met hun teken. Neem z² − 8z + 41 = 0:</p>
<p class="uh-som">a = 1, b = −8, c = 41<br>b² = (−8)² = 64<br>4ac = 4 · 1 · 41 = 164<br>D = 64 − 164 = −100</p>
<div data-uh-anim="cv-weegschaal"></div>
<p>Zet haakjes om een negatieve b. Zonder haakjes maakt je rekenmachine van −8² het getal −64, en dat is fout.</p>
<p>Vergelijk dan b² met 4ac. Is 4ac groter, dan is D negatief. Er zijn dan geen snijpunten met de x-as, maar wel twee complexe oplossingen.</p>`,
    meer:`<p>Waar komt D vandaan? Je kunt elke vergelijking az² + bz + c = 0 herschrijven tot:</p>
<p class="uh-som">(z + b/2a)² = D / 4a²</p>
<p>Links staat een kwadraat. De noemer 4a² is altijd positief. Het teken van D bepaalt dus of er rechts iets positiefs of iets negatiefs staat.</p>
<p>D zegt nog meer. De afstand tussen de twee oplossingen is √|D| gedeeld door |a|. Bij D = −100 en a = 1 liggen ze dus 10 uit elkaar. Dat geldt ook als ze boven elkaar liggen.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar oefen je de discriminant met gewone oplossingen.'}]
  },
  'cv-wortel':{
    snap:`<p>Ga verder met z² − 8z + 41 = 0. Je had D = −100.</p>
<ol><li>√−100 = 10i.</li><li>−b is −(−8), dus 8.</li><li>Vul in: z = (8 ± 10i) / 2.</li><li>Deel <b>allebei</b> de stukken door 2: z = 4 ± 5i.</li></ol>
<div data-uh-anim="cv-halveren"></div>
<p>De meeste fouten zitten in stap 4. 4 ± 10i is fout: dan is alleen de 8 gedeeld. De breukstreep loopt onder het hele stuk door.</p>
<p>± betekent dat er twee oplossingen zijn: 4 + 5i en 4 − 5i.</p>`,
    meer:`<p>De regel √a · √b = √(a · b) mag je niet zomaar gebruiken met twee negatieve getallen. Kijk maar:</p>
<p class="uh-som">√−4 · √−9 = 2i · 3i = 6i² = −6<br>√(−4 · −9) = √36 = 6</p>
<p>De uitkomsten zijn verschillend. De eerste is goed, de tweede niet. Haal daarom altijd <b>eerst</b> de i eruit en reken daarna verder.</p>
<p>Bij √−100 = √100 · √−1 gaat het wel goed, want daar is maar één van de twee negatief.</p>`,
    voorkennis:[{stap:'cv-disc',tekst:'Stap: De discriminant',waarom:'Daar staat hoe je aan D komt.'},{stap:'cv-meti',tekst:'Stap: Wel met i',waarom:'Daar staat hoe je de wortel uit een negatief getal neemt.'}]
  },
  'cv-controle':{
    snap:`<p>Reken de drie stukken apart uit en tel ze pas daarna op. Neem z = 4 + 5i in z² − 8z + 41:</p>
<div data-uh-anim="cv-rondje"></div>
<div class="tabelvak"><table><thead><tr><th>stuk</th><th>reëel</th><th>imaginair</th></tr></thead><tbody>
<tr><td>z²</td><td>16 − 25 = −9</td><td>+ 40i</td></tr>
<tr><td>−8z</td><td>−32</td><td>− 40i</td></tr>
<tr><td>+ 41</td><td>41</td><td></td></tr>
<tr><td><b>samen</b></td><td><b>0</b></td><td><b>0</b></td></tr></tbody></table></div>
<p>Bij z² komt er 2 · 4 · 5i = 40i uit en (5i)² = −25. Vooral die min wordt vaak vergeten.</p>
<p>Beide kolommen moeten 0 zijn. Is er maar één nul, dan klopt de oplossing niet.</p>`,
    meer:`<p>Het kan sneller. Bij z² + bz + c = 0 horen twee snelle controles:</p>
<ul><li>de oplossingen opgeteld geven −b;</li><li>de oplossingen vermenigvuldigd geven c.</li></ul>
<p>Voor 4 + 5i en 4 − 5i: opgeteld 8, en −b is ook 8. Vermenigvuldigd 16 + 25 = 41, en dat is c. Klaar.</p>
<p>De andere oplossing hoef je niet apart te controleren. Zijn a, b en c gewone getallen en klopt 4 + 5i, dan klopt het spiegelbeeld 4 − 5i vanzelf.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar oefen je haakjes uitwerken met i.'}]
  },
  'cv-afsplitsen':{
    snap:`<p>Je zoekt een kwadraat dat bijna past. Neem z² − 8z + 41 = 0.</p>
<ol><li>Neem de helft van −8. Dat is −4.</li><li>Schrijf (z − 4)². Uitgewerkt is dat z² − 8z + 16.</li><li>Je hebt 41 nodig en je hebt er 16. Je komt er 25 tekort.</li><li>Dus z² − 8z + 41 = (z − 4)² + 25.</li><li>Breng 25 naar de andere kant: <b>(z − 4)² = −25</b>.</li></ol>
<div data-uh-anim="cv-hoek"></div>
<p>Het gaat om de helft in stap 1. Bij het uitwerken van (z − 4)² komt −4z namelijk twee keer voor, en samen is dat −8z.</p>`,
    meer:`<p>De vorm (z − 4)² + 25 vertelt meteen waar de top van de parabool ligt. Een kwadraat is voor gewone getallen op zijn kleinst 0. Dat gebeurt bij x = 4. De laagste waarde is dan 25. De top is dus (4, 25).</p>
<p>Het eerste getal van de top is het reële deel van de oplossingen. Uit het tweede getal trek je straks de wortel. Kwadraat afsplitsen en 'de top zoeken' zijn dus dezelfde berekening.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar staat kwadraat afsplitsen met gewone getallen.'}]
  },
  'cv-nemen':{
    snap:`<p>Je hebt (z − 4)² = −25. Behandel het stuk tussen haakjes als één ding.</p>
<ol><li>'Iets' in het kwadraat is −25. Dan is dat iets 5i of −5i.</li><li>Dus z − 4 = 5i of z − 4 = −5i.</li><li>Tel aan beide kanten 4 op: z = 4 + 5i of z = 4 − 5i.</li></ol>
<div data-uh-anim="cv-schuiven"></div>
<p>Kijk goed naar het teken. In de haakjes staat <b>min</b> 4, in het antwoord <b>plus</b> 4. Staat er (z + 6)², dan wordt het reële deel dus −6.</p>`,
    meer:`<p>De abc-formule is niets anders dan deze twee stappen, één keer gedaan voor alle vergelijkingen tegelijk. Met letters:</p>
<p class="uh-som">(z + b/2a)² = D / 4a²<br>z + b/2a = ± √D / 2a<br>z = (−b ± √D) / 2a</p>
<p>Welke methode kies je? Is a = 1 en is b even, dan is kwadraat afsplitsen vaak sneller en maak je minder rekenfouten. In andere gevallen is de abc-formule handiger. De uitkomst is altijd gelijk.</p>`,
    voorkennis:[{stap:'cv-afsplitsen',tekst:'Stap: Afsplitsen',waarom:'Daar staat hoe je aan het kwadraat komt.'}]
  },
  'cv-snijpunten':{
    snap:`<p>In het beeld staan twee tekeningen over elkaar. De verticale as heeft in elk een andere betekenis.</p>
<div data-uh-anim="cv-lagen"></div>
<div class="tabelvak"><table><thead><tr><th>wat je ziet</th><th>verticaal staat</th></tr></thead><tbody>
<tr><td>de parabool</td><td>de uitkomst y</td></tr><tr><td>de punten (oplossingen)</td><td>het imaginaire deel</td></tr></tbody></table></div>
<p>De oplossingen hoeven dus niet op de parabool te liggen. Dat doen ze ook niet.</p>
<p>De parabool laat alleen zien wat er gebeurt als je <b>gewone</b> getallen invult. De complexe oplossingen zijn geen gewone getallen. Daarom zie je ze niet als snijpunt.</p>`,
    meer:`<p>Wat gebeurt er als je wél complexe getallen invult? Neem z² − 8z + 41 = (z − 4)² + 25. Loop vanaf 4 recht omhoog in het complexe vlak, dus z = 4 + ti:</p>
<p class="uh-som">(ti)² + 25 = 25 − t²</p>
<p>De uitkomst is weer een gewoon getal, maar nu wordt ze <b>kleiner</b> als je verder loopt. Bij t = 5 is ze 0. Daar ligt de oplossing 4 + 5i.</p>
<p>In die richting hangt er dus een omgekeerde parabool aan de top. Die snijdt de hoogte 0 wel, precies op de twee complexe oplossingen.</p>
<div data-uh-anim="cv-omgekeerd"></div>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar staat wat de top en de snijpunten van een parabool zijn.'}]
  },
  'cv-top':{
    snap:`<p>Lees twee getallen af aan de top en doe er elk iets anders mee. Neem een parabool met a = 1 en top (4, 25).</p>
<ol><li><b>Eerste getal:</b> 4. Neem het zo over. Dat is het reële deel.</li><li><b>Tweede getal:</b> 25. Neem de <b>wortel</b>: 5. Dat is het imaginaire deel, met plus en met min.</li></ol>
<div data-uh-anim="cv-aflezen"></div>
<p>De oplossingen zijn 4 + 5i en 4 − 5i.</p>
<p>Vaak vergeet men de wortel. Dan komt er 4 ± 25i uit. Denk aan de vergelijking (z − 4)² = −25: daar moet je de wortel ook nog nemen.</p>`,
    meer:`<p>De regel geldt zo alleen bij a = 1. Is a een ander getal, dan deel je eerst de hoogte van de top door a:</p>
<p class="uh-som">imaginair deel = √(y van de top / a)</p>
<p>Neem 2z² − 16z + 82 = 0. De top is (4, 50). 50 / 2 = 25, en √25 = 5. De oplossingen zijn weer 4 ± 5i. Dat klopt: deel de vergelijking door 2 en je hebt z² − 8z + 41 = 0.</p>
<p>De parabool wordt door die 2 smaller en hoger, maar de oplossingen verschuiven niet.</p>`,
    voorkennis:[{stap:'cv-snijpunten',tekst:'Stap: Geen snijpunten',waarom:'Daar staat waarom de punten niet op de parabool liggen.'}]
  },
  'cv-zelf':{
    snap:`<p>Kijk eerst hoe de oplossingen bewegen als de parabool omhoog schuift. Let op de blauwe punten.</p>
<div data-uh-anim="loslaten"></div>
<p>Er zijn drie momenten:</p>
<ul><li>D positief: twee punten op de as.</li><li>D nul: de punten vallen samen.</li><li>D negatief: twee punten recht boven elkaar.</li></ul>
<p>Doe het daarna zelf na bij <b>Vrij proberen</b>. Zet b op een vaste waarde en verander alleen c.</p>`,
    meer:`<p>Rond het moment van loslaten bewegen de punten heel snel. Schuif de parabool uit de animatie van precies rakend 0,01 omhoog. De oplossingen gaan dan √0,01 = 0,1 omhoog en omlaag. Dat is tien keer zo ver als de parabool zelf.</p>
<p>Schuif je 0,0001, dan is het 0,01: honderd keer zo ver. Een klein foutje in c geeft daar dus een veel grotere fout in de oplossing. Wie met een computer vergelijkingen oplost, moet bij bijna gelijke oplossingen dus extra oppassen.</p>`,
    voorkennis:[{stap:'cv-top',tekst:'Stap: Boven en onder de top',waarom:'Daar staat hoe ver de punten van de as af liggen.'}]
  },
  'cv-paren':{
    snap:`<p>Kijk waar de i in de abc-formule zit:</p>
<p class="uh-som">z = (8 ± 10i) / 2</p>
<p>De ± staat alleen vóór het stuk met i. Het reële stuk is voor beide oplossingen hetzelfde. Het imaginaire stuk krijgt één keer een plus en één keer een min.</p>
<p>Ken je dus 4 + 5i, dan is de andere 4 − 5i. Je verandert alleen het teken vóór de i. Het reële deel blijft 4 en wordt niet −4.</p>
<div data-uh-anim="cv-vouwen"></div>
<p>In het vlak is de ene het spiegelbeeld van de andere, met de reële as als spiegel.</p>`,
    meer:`<p>De voorwaarde 'gewone getallen' is echt nodig. Neem z² = 2i. Daar staat een i in de vergelijking zelf. De oplossingen zijn 1 + i en −1 − i:</p>
<p class="uh-som">(1 + i)² = 1 + 2i + i² = 2i</p>
<p>Die twee zijn elkaars tegengestelde, maar niet elkaars geconjugeerde.</p>
<p>De regel geldt wel voor hogere graden. Bij een derdegraadsvergelijking met gewone coëfficiënten komen de complexe oplossingen ook in paren. Er blijft er dan altijd minstens één over die reëel is.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar staat wat de geconjugeerde is.'}]
  },
  'cv-opstellen':{
    snap:`<p>Je hebt maar twee sommen nodig: optellen en vermenigvuldigen. Neem 4 + 5i en 4 − 5i.</p>
<ol><li><b>Optellen:</b> (4 + 5i) + (4 − 5i) = 8. De i valt weg.</li><li>b is het tegengestelde: <b>b = −8</b>.</li><li><b>Vermenigvuldigen:</b> (4 + 5i)(4 − 5i) = 4² + 5² = 41. Ook hier valt de i weg.</li><li><b>c = 41</b>.</li></ol>
<div data-uh-anim="cv-optellen"></div>
<p>De vergelijking is z² − 8z + 41 = 0.</p>
<p>Bij het vermenigvuldigen staat er een <b>plus</b> tussen de kwadraten. Dat komt door −(5i)² = −25 · i² = +25.</p>`,
    meer:`<p>Deze regel werkt voor alle oplossingen, ook gewone. Neem 3 en −7. Opgeteld is dat −4, dus b = 4. Vermenigvuldigd is het −21, dus c = −21. De vergelijking is z² + 4z − 21 = 0.</p>
<p>Ken je dit niet ergens van? Bij ontbinden in factoren zoek je twee getallen met een bepaalde som en een bepaald product. Dat is dezelfde regel, maar dan de andere kant op.</p>
<p>De regel heet naar de Franse wiskundige Viète. Er bestaan ook versies voor derdegraads- en hogere vergelijkingen.</p>`,
    voorkennis:[{stap:'cv-paren',tekst:'Stap: Geconjugeerde paren',waarom:'Daar staat hoe je de tweede oplossing vindt.'}]
  },
  'cv-hoofd':{
    snap:`<p>De graad is de hoogste macht in de vergelijking. Die vertelt hoeveel oplossingen er zijn. Neem z⁴ = 625, graad 4. Je zoekt er dus vier.</p>
<ul><li>5, want 5⁴ = 625.</li><li>−5, want (−5)⁴ = 625.</li><li>5i, want (5i)⁴ = 625 · i⁴ = 625.</li><li>−5i, om dezelfde reden.</li></ul>
<div data-uh-anim="cv-vier"></div>
<p>Soms lijken het er te weinig. (z − 5)² = 0 heeft graad 2, maar alleen de oplossing 5. Die telt dubbel, want de factor (z − 5) staat er twee keer. Zo klopt het aantal weer.</p>`,
    meer:`<p>De stelling zegt <i>dat</i> er oplossingen zijn. Ze zegt niet hoe je ze vindt. Voor graad 2 heb je de abc-formule. Voor graad 3 en 4 bestaan er ook formules, maar die zijn heel lang.</p>
<p>Vanaf graad 5 is er geen algemene formule meer met alleen +, −, ×, : en wortels. Dat is geen gebrek aan zoeken: rond 1824 bewees de Noor Niels Abel dat zo'n formule niet kan bestaan.</p>
<p>De oplossingen zijn er dus wel, precies n stuks. Je benadert ze dan met een computer.</p>`,
    voorkennis:[{stap:'cv-meti',tekst:'Stap: Wel met i',waarom:'Daar staat waarom een kwadraat met i negatief kan zijn.'}]
  },
  vervolg:[
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar los je zⁿ = w op voor elke n, met een regelmatige n-hoek.'},
    {naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Handig als je vermenigvuldigen en delen met i nog wilt oefenen.'}
  ]
};
