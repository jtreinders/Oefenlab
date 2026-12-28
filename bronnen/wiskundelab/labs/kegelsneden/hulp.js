/* Kegelsneden — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. Tekenhulp: site/wiskunde/uitlegbeeld.js. */
const KEGELANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,rij,nl:n1,VAK,BRUIN}=globalThis.WisBeeld,ROOD='#c2410c',GRIJS='#8a94a6',ORANJE='#e08a00',D=Math.PI/180,co=g=>Math.cos(g*D),si=g=>Math.sin(g*D),ab=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  /* As: punt (x, y) naar beeldpunten. */
  const as=(ox,oy,m)=>(x,y)=>[ox+m*x,oy-m*y],kr=(P,fn,t0,t1,o={},n=90)=>lijnpad(rij2(n+1,i=>P(...fn(t0+(t1-t0)*i/n))),o),rij2=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const pt=(P,x,y,k=ROOD,r=7)=>C(...P(x,y),r,{k}),tx=(P,x,y,t,o={},dx=0,dy=0)=>{const q=P(x,y);return T(q[0]+dx,q[1]+dy,t,o);},ln=(P,a,b,o)=>L(...P(...a),...P(...b),o);

  /* Kegel x² + y² = z² met het vlak z = h + m·x, schuin van voren gezien. */
  function kegelP(m,h=1.2){const pr=(x,y,z)=>[x,z*.95+y*.28],ps=[[],[]];for(let i=0;i<=360;i++){const n=1-m*co(i),r=Math.abs(n)<1e-3?1e3:h/n;if(Math.abs(r)<=3.4)ps[r>0?0:1].push(pr(r*co(i),r*si(i),r));else ps[r>0?0:1].push(null);}
    return ps.map(l=>{const k=l.findIndex((p,i)=>!p&&l[i+1]);return (k<0?l:[...l.slice(k+1),...l.slice(0,k+1)]).filter(Boolean);}).filter(l=>l.length>2);}
  const naamM=m=>m<.02?'cirkel':m<.995?'ellips':m<1.005?'parabool':'hyperbool';
  /* Kegel in kamerbeeld: het vlak wordt schuiner. */
  zet('ks-kegel',maak({naam:'Een vlak snijdt een kegel; het vlak wordt steeds schuiner en de snede verandert van cirkel naar hyperbool',hoog:310,scenes:[
    ['Snij de kegel recht door. De snede is een cirkel.',{m:0}],
    ['Houd het vlak schuin. De cirkel rekt uit tot een ellips.',{m:.55}],
    ['Nu is het vlak even schuin als de kegel. De kromme loopt open: een parabool.',{m:1}],
    ['Nog schuiner. Het vlak raakt ook de andere kegel: een hyperbool.',{m:1.7}]],
  teken:q=>{const P=(x,y)=>[180+38*x,146-34*y],pr=(x,y,z)=>P(x,z*.95+y*.28),ring=z=>rij2(49,i=>pr(z*co(i*7.5),z*si(i*7.5),z));
    return [1,-1].map(s=>V([P(0,0),...rij2(25,i=>{const g=180-i*7.5;return pr(3.2*co(g),-3.2*si(g),s*3.2);})],{k:1,o:.25,d:2})+lijnpad(ring(s*3.2),{d:2})).join('')+kegelP(q.m).map(l=>V(l.map(p=>P(...p)),{k:2,o:.8,d:4})).join('')+T(180,304,naamM(q.m),{k:VAK,m:20});}}));

  /* Lamp op de muur. */
  zet('ks-lamp',maak({naam:'Een zaklamp schijnt op een muur; de lichtvlek wordt een ellips als je de lamp kantelt',hoog:230,scenes:[
    ['Schijn met een zaklamp recht op de muur. De lichtvlek is een cirkel.',{g:0}],
    ['Kantel de lamp. De vlek wordt lang: een ellips.',{g:35}],
    ['Kantel nog verder. Het bovenste licht raakt de muur net niet meer: een parabool.',{g:65}]],
  teken:q=>{const mx=170,ly=165,lx=100,h=25,d=mx-lx,W=g=>ly-d*Math.tan(g*D),bo=q.g+h>89?-1e4:W(q.g+h),on=W(q.g-h),e=[co(q.g),-si(q.g)],top=Math.max(6,bo),X=275;
    /* Halve breedte van de vlek op hoogte y: de punten waar de richting hoek h maakt met de as van de lamp. */
    const S=y=>{const z=(ly-y)/d,A=co(q.g)+z*si(q.g),w=A*A/co(h)**2-1-z*z;return w>0?Math.min(72,d*Math.sqrt(w)):0;},ys=rij2(81,i=>top+(on-top)*(1-co(i*2.25))/2);
    return V([[lx,ly],...(bo<6?[[lx+(ly-6)/Math.tan(Math.min(89.9,q.g+h)*D),6],[mx,6]]:[[mx,bo]]),[mx,on]],{k:2,o:.4,d:0,r:false})+L(mx,6,mx,206,{d:5,k:GRIJS})
      +V([[lx-34*e[0]-9*e[1],ly-34*e[1]+9*e[0]],[lx-34*e[0]+9*e[1],ly-34*e[1]-9*e[0]],[lx+13*e[1],ly-13*e[0]],[lx-13*e[1],ly+13*e[0]]],{k:'grijs'})
      +R(200,6,150,200,{k:'#eef1f6'})+V([...ys.map(y=>[X-S(y),y]),...ys.slice().reverse().map(y=>[X+S(y),y])],{k:2,o:.8})+T(110,226,'van opzij',{m:14,k:GRIJS})+T(275,226,'op de muur',{m:14,k:GRIJS});}}));

  /* Parabool: twee gelijke afstanden. y = x²/4 (F(0,1), richtlijn y = −1). */
  zet('ks-even-ver',maak({naam:'Een punt loopt over een parabool; de afstand tot het brandpunt is steeds even lang als de afstand tot de richtlijn',hoog:250,scenes:[
    ['Hier is het brandpunt F en onderaan de richtlijn. Punt P begint in de top.',{x:0}],
    ['P loopt over de parabool. Meet naar F en meet recht omlaag naar de lijn.',{x:2}],
    ['Verder weg worden beide afstanden groter. Ze blijven gelijk.',{x:3.4}],
    ['Ook aan de andere kant klopt het.',{x:-3}]],
  teken:q=>{const P=as(180,190,36),y=q.x*q.x/4,d=y+1;return ln(P,[-4.6,-1],[4.6,-1],{k:GRIJS,s:1,d:3})+kr(P,t=>[t,t*t/4],-4.3,4.3,{k:VAK,d:4})+ln(P,[q.x,y],[0,1],{k:ROOD,d:4})+ln(P,[q.x,y],[q.x,-1],{k:ORANJE,d:4})+pt(P,0,1,BRUIN)+tx(P,0,1,'F',{k:BRUIN},q.x>0?-16:16,-4)+pt(P,q.x,y)+tx(P,q.x,y,'P',{k:ROOD},q.x<0?-18:18,-8)+T(90,30,`PF = ${n1(d,1)}`,{k:ROOD,m:17})+T(272,30,`naar de lijn = ${n1(d,1)}`,{k:'#8a4a06',m:17});}}));

  /* Schotel: evenwijdige stralen komen samen in F. */
  zet('ks-schotel',maak({naam:'Signalen vallen recht in een schotelantenne en kaatsen allemaal naar het brandpunt',hoog:240,scenes:[
    ['Een schotelantenne heeft de vorm van een parabool.',{u:0}],
    ['De signalen van de satelliet komen evenwijdig binnen.',{u:1}],
    ['Ze kaatsen en komen allemaal samen in het brandpunt F. Daar zit de ontvanger.',{u:2}]],
  teken:q=>{const P=as(180,200,36);return kr(P,t=>[t,t*t/6],-4.2,4.2,{k:VAK,d:6})+[-3.4,-2.2,-1,1,2.2,3.4].map(x=>{const y=x*x/6,a=Math.min(1,q.u),b=Math.max(0,q.u-1);return (a>.02?ln(P,[x,5.2],[x,5.2+(y-5.2)*a],{k:ORANJE,d:3}):'')+(b>.02?ln(P,[x,y],[x*(1-b),y+(1.5-y)*b],{k:ROOD,d:3}):'');}).join('')+pt(P,0,1.5,BRUIN,8)+tx(P,0,1.5,'F',{k:BRUIN},0,-14);}}));

  /* Touwtje. */
  const touw=(P,a,b,g,o={})=>{const c=Math.sqrt(a*a-b*b),p=[a*co(g),b*si(g)];return ln(P,[c,0],p,{k:ROOD,d:4})+ln(P,[-c,0],p,{k:ORANJE,d:4})+pt(P,c,0,BRUIN)+pt(P,-c,0,BRUIN)+pt(P,...p);};
  zet('ks-touw',maak({naam:'Een potlood trekt een touwtje strak om twee spelden en tekent een ellips',hoog:240,scenes:[
    ['Twee spelden, een touwtje en een potlood.',{g:20}],
    ['Trek het touwtje strak en ga rond.',{g:150}],
    ['Het ene stuk wordt korter, het andere langer. Het touwtje zelf blijft even lang.',{g:260}],
    ['Rond! De som van de twee afstanden was steeds 10.',{g:380}]],
  teken:q=>{const P=as(180,120,28),p=[5*co(q.g),3*si(q.g)],d=ab(p,[4,0]),e=ab(p,[-4,0]);return kr(P,t=>[5*co(t),3*si(t)],20,Math.max(21,q.g),{k:VAK,d:4})+touw(P,5,3,q.g)+T(180,232,`${n1(d,1)} + ${n1(10-+d.toFixed(1),1)} = 10`,{m:19,k:VAK});}}));

  /* Driehoek a, b, c. */
  zet('ks-driehoek',maak({naam:'Het potlood staat boven het midden; twee gelijke stukken touw van lengte a maken een rechthoekige driehoek met b en c',hoog:250,scenes:[
    ['Zet het potlood helemaal rechts. Het touw gaat naar beide spelden: samen 2a.',{g:0,t:0}],
    ['Zet het potlood nu bovenaan. De twee stukken zijn even lang: elk a.',{g:90,t:0}],
    ['Kijk naar de gekleurde driehoek. De zijden zijn b, c en a.',{t:1}],
    ['Pythagoras: a² = b² + c². Dus c² = a² − b².',{t:1}]],
  teken:(q,i)=>{const P=as(180,128,30);return kr(P,t=>[5*co(t),3*si(t)],0,360,{k:VAK,d:3})+(q.t>.05?V([P(0,0),P(4,0),P(0,3)],{k:2,o:.6*q.t}):'')+touw(P,5,3,q.g)+(q.t>.5?tx(P,2,1.5,'a',{k:ROOD,m:22},14,-6)+tx(P,0,1.4,'b',{m:22},-14,6)+tx(P,2,0,'c',{m:22},0,22):'')+T(180,244,['','','','c² = a² − b²'][i],{k:VAK,m:20});}}));

  /* Excentriciteit: brandpunten schuiven uit elkaar. */
  zet('ks-plat',maak({naam:'De brandpunten schuiven naar buiten en de ellips wordt steeds platter',hoog:270,scenes:[
    ['De brandpunten liggen op dezelfde plek. Het is een cirkel: e = 0.',{e:0}],
    ['Schuif ze uit elkaar. Bij e = 0,5 zie je nog bijna geen verschil.',{e:.5}],
    ['Bij e = 0,8 is de ellips duidelijk plat.',{e:.8}],
    ['Bij e = 0,98 is het een dunne sigaar. Zo ziet de baan van veel kometen eruit.',{e:.98}]],
  teken:q=>{const P=as(180,122,22),b=5*Math.sqrt(1-q.e*q.e);return kr(P,t=>[5*co(t),5*si(t)],0,360,{k:'#c9d3ea',d:2})+kr(P,t=>[5*co(t),b*si(t)],0,360,{k:VAK,d:4})+pt(P,5*q.e,0,BRUIN)+pt(P,-5*q.e,0,BRUIN)+T(180,262,`e = ${n1(q.e,2)}`,{k:VAK,m:20});}}));

  /* Hyperbool: vast verschil; a = 1,5, b = 2, c = 2,5. */
  zet('ks-verschil',maak({naam:'Een punt loopt over een tak van een hyperbool; het verschil van de afstanden blijft 3',hoog:260,scenes:[
    ['P staat in de top. Naar F₁ is het 1, naar F₂ is het 4. Verschil: 3.',{t:0}],
    ['P loopt omhoog. Beide afstanden worden groter.',{t:45}],
    ['Nog verder. Het verschil blijft 3.',{t:62}],
    ['Ook onder de as klopt het.',{t:-55}]],
  teken:q=>{const P=as(150,120,26),h=(s,t)=>[s*1.5/co(t),2*Math.tan(t*D)],p=h(1,q.t),d=ab(p,[2.5,0]),e=ab(p,[-2.5,0]);return kr(P,t=>h(1,t),-65,65,{k:VAK,d:4})+kr(P,t=>h(-1,t),-65,65,{k:VAK,d:4})+ln(P,p,[2.5,0],{k:ROOD,d:4})+ln(P,p,[-2.5,0],{k:ORANJE,d:4})+pt(P,2.5,0,BRUIN)+pt(P,-2.5,0,BRUIN)+tx(P,2.5,0,'F₁',{k:BRUIN},14,24)+tx(P,-2.5,0,'F₂',{k:BRUIN},0,26)+pt(P,...p)+tx(P,...p,'P',{k:ROOD},Math.abs(p[1])<.6?0:20,Math.abs(p[1])<.6?-14:0)+T(180,254,`${n1(e,1)} − ${n1(+e.toFixed(1)-3,1)} = 3`,{m:19,k:VAK});}}));

  /* Uitzoomen: hyperbool en asymptoten. */
  zet('ks-ver-weg',maak({naam:'De camera gaat verder weg en de hyperbool lijkt steeds meer op twee kruisende lijnen',hoog:260,scenes:[
    ['Dichtbij zie je de bocht goed. De stippellijnen zijn de asymptoten.',{m:30}],
    ['Ga verder weg staan. De bocht wordt klein.',{m:12}],
    ['Nog verder. De hyperbool en de lijnen vallen bijna samen.',{m:4}]],
  teken:q=>{const m=q.m,P=as(180,120,m),X=175/m,Y=115/m,k=(s)=>lijnpad(rij2(121,i=>{const y=-Y+2*Y*i/120,x=s*3*Math.sqrt(1+y*y/16);return Math.abs(x)<=X?P(x,y):null;}).filter(Boolean),{k:VAK,d:4}),w=Math.min(X,Y*.75);return ln(P,[-w,-w*4/3],[w,w*4/3],{k:ORANJE,s:1,d:2.5})+ln(P,[-w,w*4/3],[w,-w*4/3],{k:ORANJE,s:1,d:2.5})+k(1)+k(-1)+T(180,254,'helling 4 : 3 en −4 : 3',{m:16,k:'#8a4a06'});}}));

  /* Verschuiven. */
  zet('ks-schuif',maak({naam:'Een ellips schuift naar rechts en omlaag; de vergelijking verandert mee',hoog:260,scenes:[
    ['De ellips heeft middelpunt O.',{x:0,y:0}],
    ['Schuif hem 3 naar rechts. In de vergelijking wordt x nu x − 3.',{x:3}],
    ['Schuif hem 1 omlaag. Nu wordt y dus y + 1.',{y:-1}],
    ['Vul het middelpunt in: 3 − 3 = 0 en −1 + 1 = 0. De haakjes zijn daar nul.',{x:3,y:-1}]],
  teken:(q,i)=>{const P=as(140,110,28),v=['x²/16 + y²/4 = 1','(x − 3)²/16 + y²/4 = 1','(x − 3)²/16 + (y + 1)²/4 = 1','(x − 3)²/16 + (y + 1)²/4 = 1'][i];return ln(P,[-4.7,0],[7.5,0],{k:GRIJS,d:2})+ln(P,[0,-3.6],[0,3.6],{k:GRIJS,d:2})+kr(P,t=>[4*co(t),2*si(t)],0,360,{k:'#c9d3ea',d:2})+kr(P,t=>[q.x+4*co(t),q.y+2*si(t)],0,360,{k:VAK,d:4})+pijl(...P(0,0),...P(q.x,q.y),{k:ORANJE,d:4})+pt(P,q.x,q.y)+T(180,250,v,{m:17,k:VAK});}}));

  /* Lijn schuift langs parabool y² = 4x: y = x − c. */
  zet('ks-lijn',maak({naam:'Een lijn schuift naar links langs een parabool: twee snijpunten, dan een raakpunt, dan geen',hoog:260,scenes:[
    ['De lijn snijdt de parabool in twee punten.',{c:3}],
    ['Schuif de lijn naar links. De snijpunten kruipen naar elkaar toe.',{c:0}],
    ['Nu vallen ze samen. De lijn raakt de parabool: D = 0.',{c:-1}],
    ['Nog verder naar links. Er is geen gemeenschappelijk punt: D is negatief.',{c:-3}]],
  teken:(q,i)=>{const P=as(110,150,20),w=1+q.c;return kr(P,t=>[t*t/4,t],-4.1,6.6,{k:VAK,d:4})+ln(P,[Math.max(-5,q.c-5),Math.max(-5,q.c-5)-q.c],[Math.min(12,7+q.c),Math.min(12,7+q.c)-q.c],{k:ORANJE,d:4})+(w>=-.004?[1,-1].map(s=>{const y=2+s*2*Math.sqrt(Math.max(0,w));return pt(P,y*y/4,y);}).join(''):'')+T(180,254,['2 punten','2 punten','1 punt: raken','geen punten'][i],{k:VAK,m:20});}}));

  /* Raaklijn: loep. */
  zet('ks-loep',maak({naam:'Twee snijpunten op een ellips schuiven naar elkaar toe tot de lijn een raaklijn is',hoog:250,scenes:[
    ['Een lijn door twee punten van de ellips.',{g:85}],
    ['Schuif het tweede punt naar P toe.',{g:40}],
    ['Vallen ze samen, dan heb je de raaklijn in P.',{g:0}]],
  teken:q=>{const P=as(180,130,30),f=t=>[4.6*co(t),3.2*si(t)],a=f(40),b=f(40+q.g),r=q.g<1?[-4.6*si(40),3.2*co(40)]:[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...r),e=[r[0]/l,r[1]/l];return kr(P,f,0,360,{k:VAK,d:4})+ln(P,[a[0]-2.6*e[0],a[1]-2.6*e[1]],[a[0]+6*e[0],a[1]+6*e[1]],{k:ORANJE,d:4})+(q.g>=1?pt(P,...b,ORANJE):'')+pt(P,...a)+tx(P,...a,'P',{k:ROOD},18,-8);}}));

  /* Route in de tijd. */
  zet('ks-route',maak({naam:'Een bootje vaart een ellips; bij elk tijdstip hoort een punt',hoog:250,scenes:[
    ['Bij t = 0° begint het bootje rechts: x = 5 en y = 0.',{t:0}],
    ['Bij t = 90° is het boven: x = 0 en y = 3.',{t:90}],
    ['Bij t = 180° is het links: x = −5 en y = 0.',{t:180}],
    ['Bij t = 360° is het rond. Eén letter t bepaalt x én y.',{t:360}]],
  teken:q=>{const P=as(180,112,28),p=[5*co(q.t),3*si(q.t)];return ln(P,[-5.8,0],[5.8,0],{k:GRIJS,d:2})+ln(P,[0,-3.6],[0,3.6],{k:GRIJS,d:2})+kr(P,t=>[5*co(t),3*si(t)],0,360,{k:'#c9d3ea',d:2})+(q.t>1?kr(P,t=>[5*co(t),3*si(t)],0,q.t,{k:VAK,d:5}):'')+pt(P,...p,ROOD,9)+T(180,242,`t = ${Math.round(q.t)}°: x = ${n1(p[0],1).replace('−0,0','0,0')} en y = ${n1(p[1],1).replace('−0,0','0,0')}`,{m:17,k:VAK});}}));

  /* Twee cirkels. */
  zet('ks-cirkels',maak({naam:'De grote cirkel geeft de x en de kleine cirkel geeft de y; samen tekenen ze een ellips',hoog:280,scenes:[
    ['Een grote cirkel met straal 5 en een kleine met straal 3. Draai een straal over hoek t.',{t:35}],
    ['Ga vanaf de grote cirkel recht omlaag. Dat is de x van P.',{t:35}],
    ['Ga vanaf de kleine cirkel recht opzij. Dat is de y van P.',{t:35}],
    ['Draai rond. P tekent de ellips.',{t:395}]],
  teken:(q,i)=>{const P=as(180,140,25),A=[5*co(q.t),5*si(q.t)],B=[3*co(q.t),3*si(q.t)],p=[A[0],B[1]];return C(...P(0,0),125,{k:'none',d:2})+C(...P(0,0),75,{k:'none',d:2})+(q.t>36?kr(P,t=>[5*co(t),3*si(t)],35,q.t,{k:VAK,d:5}):'')+ln(P,[0,0],A,{d:3})+pt(P,...A,VAK)+pt(P,...B,ORANJE)+(i>=1?ln(P,A,[A[0],i>=2?B[1]:0],{k:VAK,d:3,s:1}):'')+(i>=2?ln(P,B,p,{k:ORANJE,d:3,s:1})+pt(P,...p)+tx(P,...p,'P',{k:ROOD},18,6):'')+tx(P,0,0,'t',{m:18},24,-5);}}));
  return {kegelP,naamM};
})();

const HULP={
  'doorsnede':{
    snap:`<p>Kijk wat er gebeurt als het vlak steeds <b>schuiner</b> wordt.</p><div data-uh-anim="ks-kegel"></div><p>Er zijn dus maar vier soorten. De hoek van het vlak bepaalt welke je krijgt.</p>`,
    meer:`<p>Je kunt het thuis zien met een <b>zaklamp</b>. Het licht is de kegel, de muur is het vlak.</p><div data-uh-anim="ks-lamp"></div><p>Zet je de lamp evenwijdig aan de muur, dan zie je een hyperbool. Kijk maar eens naar het licht van een lamp met een kap.</p>`},
  'herkennen':{
    snap:`<p>Stel jezelf <b>twee vragen</b>.</p><ol><li>Staan x² en y² er allebei? Zo nee: parabool.</li><li>Hebben ze aan dezelfde kant hetzelfde teken? Zo nee: hyperbool. Zo ja: ellips of cirkel.</li></ol><p>Zet eerst alles met x² en y² links. Anders lees je het teken verkeerd.</p>`},
  'parabool-afstand':{
    snap:`<p>Volg punt P en vergelijk de <b>twee afstanden</b>.</p><div data-uh-anim="ks-even-ver"></div><p>De ene meet je naar een punt. De andere meet je recht naar een lijn, dus loodrecht. Ze zijn altijd even lang.</p>`,
    meer:`<p>Waarom heet F het <b>brandpunt</b>? Door deze eigenschap kaatst alles naar één plek.</p><div data-uh-anim="ks-schotel"></div><p>Een schotel, een zonnespiegel en een koplamp werken zo. Bij een koplamp gaat het licht de andere kant op: van F naar buiten.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar oefen je met de top en de vorm van een parabool.'}]},
  'parabool-formule':{
    snap:`<p>Doe het in twee stappen.</p><ol><li>Lees het getal voor x af. Dat is <b>4p</b>. Deel door 4.</li><li>Zet F op afstand p van de top. De richtlijn ligt even ver aan de <b>andere kant</b>.</li></ol><p>Is het getal negatief? Dan opent de parabool naar links.</p>`,
    meer:`<p>De formule volgt uit de afstanden. Voor P(x, y) is de afstand tot de lijn x + p. De afstand tot F is de wortel van (x − p)² + y². Maak ze gelijk en neem het kwadraat: (x − p)² + y² = (x + p)². Werk uit en streep weg. Er blijft y² = 4px over.</p>`},
  'ellips-touw':{
    snap:`<p>Het geheim is dat een touwtje <b>niet langer of korter</b> wordt.</p><div data-uh-anim="ks-touw"></div><p>Probeer het zelf met twee punaises, een stuk karton en een lus van draad.</p>`},
  'ellips-formule':{
    snap:`<p>Zoek de punten op de assen. Op de x-as is <b>y = 0</b>. Dan staat er x²/25 = 1, dus x² = 25 en x = 5 of x = −5.</p><p>Op de y-as is <b>x = 0</b>. Dan is y = 3 of y = −3. Teken door die vier punten een vloeiende kromme.</p>`,
    voorkennis:[{naar:'vectoren.html',tekst:'Vectoren en coördinaten',waarom:'Daar staat de vergelijking van een cirkel uitgelegd.'}]},
  'brandpunten':{
    snap:`<p>Gebruik weer het <b>touwtje</b>. Zet het potlood eerst rechts en dan bovenaan.</p><div data-uh-anim="ks-driehoek"></div><p>De schuine zijde is de halve lange as. Daarom is a het grootste getal, en trek je b² van a² af.</p>`},
  'excentriciteit':{
    snap:`<p>Kijk wat er gebeurt als de brandpunten <b>uit elkaar</b> schuiven.</p><div data-uh-anim="ks-plat"></div><p>De lange as blijft gelijk. Alleen de hoogte verandert. Hoe dichter e bij 1 komt, hoe platter.</p>`,
    meer:`<p>De excentriciteit werkt voor elke kegelsnede. Bij een cirkel is e = 0, bij een ellips ligt e tussen 0 en 1, bij een parabool is e = 1 en bij een hyperbool is e groter dan 1. Een komeet met e groter dan 1 komt één keer langs de zon en keert nooit terug.</p>`},
  'hyperbool-verschil':{
    snap:`<p>Reken steeds de <b>lange afstand min de korte</b> uit.</p><div data-uh-anim="ks-verschil"></div><p>Bij een ellips tel je de afstanden op, bij een hyperbool trek je ze af. De uitkomst blijft gelijk.</p>`,
    meer:`<p>Met dit verschil kun je een <b>plek vinden</b>. Twee ontvangers horen dezelfde knal, maar de ene iets later. Uit het tijdsverschil volgt een verschil in afstand. De bron ligt dus ergens op een hyperbool. Met een derde ontvanger krijg je een tweede hyperbool, en daarmee de precieze plek.</p>`},
  'hyperbool-formule':{
    snap:`<p>Probeer <b>y = 0</b>: dan is x²/9 = 1, dus x = 3 of x = −3. Dat zijn de toppen.</p><p>Probeer nu <b>x = 0</b>: dan is −y²/16 = 1. Dat kan niet, want links staat een negatief getal. De kromme komt dus nooit bij de y-as. Daarom zijn er twee losse takken.</p>`},
  'asymptoten':{
    snap:`<p>Ga steeds <b>verder weg</b> staan en kijk wat er van de bocht overblijft.</p><div data-uh-anim="ks-ver-weg"></div><p>De hyperbool komt steeds dichter bij de lijnen, maar raakt ze nooit.</p>`},
  'verschuiven':{
    snap:`<p>Het teken voelt <b>verkeerd om</b>. Kijk daarom waar de haakjes nul worden.</p><div data-uh-anim="ks-schuif"></div><p>Daar ligt het nieuwe middelpunt. De maten van de ellips veranderen niet.</p>`,
    meer:`<p>Staat de vergelijking er zonder haakjes, dan moet je <b>kwadraat afsplitsen</b>. Neem y² − 4y = 8x − 12. Links hoort bij (y − 2)², maar dan heb je er 4 bij gedaan. Doe dat rechts ook: (y − 2)² = 8x − 8 = 8(x − 1). De top is (1, 2).</p>`},
  'raaklijn':{
    snap:`<p>Een raaklijn ontstaat als twee snijpunten <b>samenvallen</b>.</p><div data-uh-anim="ks-loep"></div><p>De regel met x₀ en y₀ geeft die lijn meteen. Vul P in ter controle: er moet 1 uit komen.</p>`},
  'snijden':{
    snap:`<p>Snijpunten liggen op de lijn <b>én</b> op de kromme. Daarom mag je de ene vergelijking in de andere invullen.</p><div data-uh-anim="ks-lijn"></div><p>De discriminant zegt hoeveel punten er zijn.</p>`},
  'parameter':{
    snap:`<p>Zie t als een <b>klok</b>. Op elk moment vraag je: waar ben ik nu?</p><div data-uh-anim="ks-route"></div><p>Vul dus één t in bij allebei de formules. Dat geeft één punt.</p>`},
  'twee-cirkels':{
    snap:`<p>Splits het punt in een <b>x en een y</b>. Elke cirkel regelt er één.</p><div data-uh-anim="ks-cirkels"></div><p>De x komt van de grote cirkel, de y van de kleine.</p>`},
  't-wegwerken':{
    snap:`<p>Je zoekt een vergelijking <b>zonder t</b>. Maak eerst cos t en sin t los, elk aan één kant. Neem dan van allebei het kwadraat en tel op. Links staat x²/25 + y²/9. Rechts staat cos² t + sin² t, en dat is altijd 1.</p>`,
    meer:`<p>Ook een <b>hyperbool</b> heeft een parametervoorstelling: x = a / cos t en y = b · tan t. Deel cos² t + sin² t = 1 door cos² t. Je krijgt 1 + tan² t = 1/cos² t. Dus x²/a² − y²/b² = 1. Bij t = 90° deel je door nul: daar springt het punt naar de andere tak.</p>`},
  'fout-wortel':{geen:'fout en goed staan naast elkaar; de uitleg staat bij De vergelijking van een ellips'},
  'fout-c':{geen:'fout en goed staan naast elkaar; het waarom staat in de animatie bij Waar liggen de brandpunten?'},
  'fout-teken':{geen:'fout en goed staan naast elkaar; de animatie staat bij Een ander middelpunt'},
  vervolg:[
    {naar:'matrices.html',tekst:'Matrices en determinanten',waarom:'Een matrix maakt van een cirkel een ellips.'},
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Ook daar loopt een punt rond met een hoek.'}]
};
