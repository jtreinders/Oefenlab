/* Logica, verzamelingen en bewijzen — hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/logica-bewijzen.test.mjs */
const LOGANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,mens,rij,klem,glad,BRUIN,VAK,INKT}=globalThis.WisBeeld;
  const uit={},GRIJS='#8a94a6',mix=(a,b,u)=>a+(b-a)*u,vink=(x,y,o=1)=>T(x,y,'✓',{m:22,k:VAK,o}),kruis=(x,y,o=1)=>T(x,y,'✗',{m:22,k:BRUIN,o});

  /* Een belofte: als je je kamer opruimt, krijg je ijs. r = rommel, y = ijs, w = welk geval. */
  const ijsje=(x,y,o)=>o>.02?`<g opacity="${o.toFixed(2)}">`+V([[x-16,y],[x+16,y],[x,y+48]],{k:2})+C(x,y-10,19,{k:3})+'</g>':'';
  zet('lb-belofte',maak({naam:'Een kamer die wel of niet is opgeruimd en een ijsje dat wel of niet komt',hoog:224,scenes:[
    ['Een belofte: als je je kamer opruimt, krijg je ijs.',{r:1,y:0,v:0}],
    ['Je ruimt op en je krijgt ijs. De belofte is gehouden: waar.',{r:0,y:1}],
    ['Je ruimt op, maar je krijgt geen ijs. De belofte is gebroken: onwaar.',{r:0,y:0}],
    ['Je ruimt niet op. Dan was er niets beloofd. Met of zonder ijs: de belofte is niet gebroken, dus waar.',{r:1,y:.45}]],
  teken:(s,i)=>{const los=[[52,150,1],[88,168,2],[124,146,3],[150,170,1],[70,132,3]],op=[[40,92],[62,92],[84,92],[106,92],[128,92]];
    return R(20,40,180,150,{k:'licht'})+L(30,106,196,106,{d:4,k:BRUIN})+los.map(([x,y,k],j)=>R(mix(op[j][0],x,s.r)-9,mix(op[j][1],y,s.r)-6,19,19,{k})).join('')+T(110,212,s.r<.5?'kamer opgeruimd':'kamer niet opgeruimd',{m:15})
      +(i>0&&s.y<.98?ijsjeRand(284,84):'')+ijsje(284,84,s.y)+T(284,212,i===0?'ijs?':i===1?'ijs':i===2?'geen ijs':'wel of geen ijs',{m:15})+(i===0?'':T(284,30,i===2?'✗ gebroken':'✓ niet gebroken',{m:16,k:i===2?BRUIN:VAK}));}}));
  function ijsjeRand(x,y){return lijnpad([[x-16,y],[x,y+48],[x+16,y]],{k:GRIJS,d:2,s:true})+`<circle cx="${x}" cy="${y-10}" r="19" fill="none" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="5 5"/>`;}

  /* Melk of suiker in de koffie: allebei mag ook. */
  zet('lb-koffie',maak({naam:'Een kop koffie met melk, met suiker of met allebei',hoog:212,scenes:[
    ['“Melk of suiker?” vraagt de ober.',{m:0,z:0}],
    ['Alleen melk. Dat is melk of suiker: waar.',{m:1,z:0}],
    ['Alleen suiker. Ook waar.',{m:0,z:1}],
    ['Allebei. Dat is ook waar: minstens één van de twee.',{m:1,z:1}]],
  teken:(s,i)=>V([[60,96],[180,96],[166,184],[74,184]],{k:'#fff',d:3})+`<path d="M178 112q34 0 28 28q-5 22 -35 20" fill="none" stroke="${INKT}" stroke-width="5"/>`+`<ellipse cx="120" cy="97" rx="60" ry="14" fill="${s.m>.5?'#c79a6b':'#5b3a21'}" stroke="${INKT}" stroke-width="2"/>`
    +(s.m>.02?`<g opacity="${klem(s.m).toFixed(2)}">`+V([[52,24],[92,24],[96,66],[48,66]],{k:'#fff'})+T(72,52,'melk',{m:14})+'</g>':'')+(s.z>.02?`<g opacity="${klem(s.z).toFixed(2)}">`+R(134,34,20,20,{k:'#fff'})+R(158,34,20,20,{k:'#fff'})+T(156,76,'suiker',{m:14})+'</g>':'')
    +T(286,60,`melk: ${i===1||i===3?'ja':'nee'}`,{m:17})+T(286,90,`suiker: ${i>=2?'ja':'nee'}`,{m:17})+T(286,134,'melk of suiker:',{m:15,k:VAK})+T(286,160,i===0?'nog niets':'✓ waar',{m:18,k:VAK})}));

  /* Kring in kring: Utrecht ligt in Nederland. */
  const KR=uit.kring={nl:[150,112,96],ut:[118,122,42]};
  zet('lb-kring',maak({naam:'Een kleine kring Utrecht in een grote kring Nederland, met een punt dat zich verplaatst',hoog:228,scenes:[
    ['Woon je in Utrecht, dan woon je in Nederland. De kleine kring ligt helemaal in de grote.',{x:320,y:190,o:0}],
    ['Een punt in Utrecht ligt vanzelf ook in Nederland.',{x:118,y:128,o:1}],
    ['Een punt in Nederland hoeft niet in Utrecht te liggen. De omkering klopt dus niet.',{x:204,y:92}],
    ['Een punt buiten Nederland ligt zeker buiten Utrecht. Dat is de contrapositie.',{x:300,y:150}]],
  teken:s=>C(...KR.nl,{k:'licht',d:3})+C(...KR.ut,{k:2,d:3})+T(158,44,'Nederland',{m:16,k:VAK})+T(118,102,'Utrecht',{m:15})+(s.o>.02?C(s.x,s.y,8,{k:INKT,o:s.o}):'')}));

  /* Jas en tas: niet (jas en tas). */
  const jas=(x,y,o)=>`<g opacity="${Math.max(.12,o).toFixed(2)}">`+V([[x-22,y],[x+22,y],[x+44,y+34],[x+30,y+44],[x+24,y+32],[x+24,y+84],[x-24,y+84],[x-24,y+32],[x-30,y+44],[x-44,y+34]],{k:1})+L(x,y+4,x,y+82,{d:2})+'</g>',tas=(x,y,o)=>`<g opacity="${Math.max(.12,o).toFixed(2)}"><path d="M${x-16} ${y+22}q0 -24 16 -24t16 24" fill="none" stroke="${INKT}" stroke-width="4"/>`+R(x-34,y+22,68,58,{k:2})+'</g>';
  zet('lb-jastas',maak({naam:'Een jas en een tas die er wel of niet zijn',hoog:214,scenes:[
    ['Bij de deur kijk je: heb ik mijn jas én mijn tas?',{j:1,t:1}],
    ['Geen jas. Dan klopt “jas én tas” niet.',{j:0,t:1}],
    ['Wel een jas, geen tas. Dan klopt het ook niet.',{j:1,t:0}],
    ['Niet (jas en tas) betekent dus: geen jas of geen tas. Allebei niet mag ook.',{j:0,t:0}]],
  teken:(s,i)=>jas(110,30,s.j)+tas(250,34,s.t)+T(110,142,s.j>.5?'jas: ja':'geen jas',{m:16})+T(250,142,s.t>.5?'tas: ja':'geen tas',{m:16})+T(180,186,i===0?'jas én tas: ✓ waar':'jas én tas: ✗ onwaar',{m:18,k:i===0?VAK:BRUIN})}));

  /* Alle lampen branden; één uit is genoeg om dat onwaar te maken. */
  const lamp=(x,a)=>C(x,86,22,{k:a>.5?2:'#fff',d:2.5})+R(x-9,106,18,16,{k:'grijs'})+(a>.5?rij(5,j=>{const h=(30+30*j)*Math.PI/180;return L(x+28*Math.cos(h),86-28*Math.sin(h),x+36*Math.cos(h),86-36*Math.sin(h),{k:BRUIN,d:2.5,o:(a-.5)*2});}):'')+T(x,146,a>.5?'aan':'uit',{m:15});
  zet('lb-lampen',maak({naam:'Vijf lampen; eerst zijn ze allemaal aan, dan gaat er één uit',hoog:196,scenes:[
    ['Alle lampen branden.',{a:1,b:1}],
    ['Eén lamp gaat uit. Nu is “alle lampen branden” onwaar.',{a:0,b:1}],
    ['De ontkenning is dus: er is een lamp die niet brandt.',{a:0,b:1,p:1}],
    ['“Alle lampen zijn uit” is veel sterker. Dat is niet de ontkenning.',{b:0,p:0}]],
  teken:(s,i)=>rij(5,j=>lamp(52+j*64,j===3?s.a:s.b))+(i===2?pijl(244,190,244,156,{o:s.p}):'')}));

  /* Koor en toneel: 5 + 4 telt twee mensen dubbel. */
  const KT=uit.koor={koor:5,toneel:4,beide:2};KT.samen=KT.koor+KT.toneel-KT.beide;
  zet('lb-koor',maak({naam:'Zeven mensen; vijf zingen, vier spelen toneel en twee doen allebei',hoog:226,scenes:[
    [`${KT.koor} mensen zingen in het koor.`,{k:1,t:0}],
    [`${KT.toneel} mensen spelen toneel. ${KT.beide} van hen zingen ook.`,{t:1}],
    [`Tel je ${KT.koor} + ${KT.toneel}, dan tel je die ${KT.beide} dubbel.`,{d:1}],
    [`Trek ze er één keer af: ${KT.koor} + ${KT.toneel} − ${KT.beide} = ${KT.samen} mensen.`,{d:1}]],
  teken:(s,i)=>{const X=j=>48+j*44,n=KT.samen,a=KT.koor-KT.beide;
    return rij(n,j=>mens(X(j),124,j<a?1:j<KT.koor?2:3,j<KT.koor?1:s.t))+lijnpad([[X(0)-16,72],[X(0)-16,60],[X(KT.koor-1)+16,60],[X(KT.koor-1)+16,72]],{k:VAK,d:3})+T((X(0)+X(KT.koor-1))/2,48,`koor: ${KT.koor}`,{m:16,k:VAK})
      +(s.t>.02?lijnpad([[X(a)-16,138],[X(a)-16,150],[X(n-1)+16,150],[X(n-1)+16,138]],{k:BRUIN,d:3,o:s.t})+T((X(a)+X(n-1))/2,172,`toneel: ${KT.toneel}`,{m:16,k:BRUIN,o:s.t}):'')+(i>=2?T(180,208,i===2?`${KT.koor} + ${KT.toneel} = ${KT.koor+KT.toneel} is te veel`:`${KT.koor} + ${KT.toneel} − ${KT.beide} = ${KT.samen}`,{m:18}):'');}}));

  /* Pizza's: elk ingrediënt wel of niet, dus steeds keer 2. */
  uit.pizza=[1,2,4,8];
  zet('lb-pizza',maak({naam:'Het aantal soorten pizza verdubbelt bij elk ingrediënt',hoog:226,scenes:[
    ['Een pizza zonder iets erop. Dat is 1 mogelijkheid.',{n:1}],
    ['Kaas: wel of niet. Nu zijn er 2 pizza’s.',{n:2}],
    ['Tomaat: wel of niet. Van elke pizza zijn er nu twee: 4.',{n:4}],
    ['Olijven: wel of niet. Weer keer 2: 8 = 2 · 2 · 2.',{n:8}]],
  teken:(s,i)=>rij(8,j=>{const o=klem(s.n-j);if(o<=.02)return '';const x=54+(j%4)*84,y=56+Math.floor(j/4)*84;return `<g opacity="${o.toFixed(2)}">`+C(x,y,32,{k:'#f7e3b5',d:3})+(j&1?R(x-20,y-8,14,14,{k:2}):'')+(j&2?C(x+11,y-11,9,{k:3}):'')+(j&4?C(x+8,y+13,7,{k:'#fff',d:4}):'')+'</g>';})+T(180,212,['1','1 · 2 = 2','2 · 2 = 4','4 · 2 = 8'][i],{m:18,k:VAK})}));

  /* Oneven plus oneven: blokjes in paren leggen. */
  const PA=uit.paren={n:7,m:5};
  zet('lb-paren',maak({naam:'Zeven en vijf blokjes in paren; de twee losse blokjes vormen samen een paar',hoog:190,scenes:[
    ['Leg 7 blokjes in paren. Er blijft er 1 over: 7 is oneven.',{b:0,d:0}],
    ['Doe hetzelfde met 5 blokjes. Ook hier blijft er 1 over.',{b:1}],
    ['Schuif ze bij elkaar. De twee losse blokjes vormen samen een paar.',{d:1}],
    ['Alles zit nu in paren: 7 + 5 is even. Zo gaat het bij elke twee oneven getallen.',{d:1}]],
  teken:(s,i)=>{const z=26,x0=mix(28,78,s.d),x1=mix(228,x0+3*(z+6),s.d),los=(PA.n-1)/2;let o='';
    for(let j=0;j<PA.n;j++){const l=j===PA.n-1;o+=R(x0+Math.floor(j/2)*(z+6),l?88:58+(j%2)*30,z,z,{k:l?2:1});}
    if(s.b>.02)for(let j=0;j<PA.m;j++){const l=j===0;o+=R(l?x1:x1+Math.ceil(j/2)*(z+6),l?58:58+((j+1)%2)*30,z,z,{k:l?2:3,o:s.b});}
    return o+(s.d<.5?T(28+2*32-4,146,'7',{m:18,k:VAK})+T(228+48-4,146,'5',{m:18,k:BRUIN,o:s.b}):T(x0+3*32-3,146,'7 + 5 = 12',{m:18,k:VAK}))+(i===3?T(x0+3*32-3,174,'zes paren, niets over',{m:16}):'');}}));

  /* Eén zwarte zwaan. */
  const zwaan=(x,y,k,o=1)=>o>.02?`<g opacity="${klem(o).toFixed(2)}"><path d="M${x-34} ${y}q4 -26 34 -22q14 2 18 -8q4 -14 -6 -24q-6 -12 6 -16q14 -2 14 14q2 14 0 28q-2 34 -34 34q-26 0 -32 -6z" fill="${k}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x+32} ${y-58}l12 5l-12 4z" fill="#f4b03c" stroke="${INKT}" stroke-width="1.5"/></g>`:'';
  zet('lb-zwaan',maak({naam:'Witte zwanen op het water, en dan komt er een zwarte bij',hoog:200,scenes:[
    ['Iemand zegt: alle zwanen zijn wit.',{n:1,z:0}],
    ['Er komen steeds meer witte zwanen langs. Toch bewijst dat niet dat ze allemaal wit zijn.',{n:3,z:0}],
    ['Daar zwemt één zwarte zwaan. Nu weet je zeker: “alle zwanen zijn wit” is onwaar.',{z:1}]],
  teken:s=>R(0,132,360,68,{k:'licht',r:false})+rij(3,j=>zwaan(50+j*84,126,'#fff',s.n-j))+zwaan(mix(420,304,s.z),126,'#3d4657',s.z)+rij(4,j=>`<path d="M${20+j*88} 168q14 -8 28 0t28 0" fill="none" stroke="${VAK}" stroke-width="2"/>`)}));

  /* Een splitsing: links loopt dood, dus rechts. */
  zet('lb-splitsing',maak({naam:'Iemand kiest bij een splitsing eerst links, loopt dood en weet dan dat het rechts moet zijn',hoog:236,scenes:[
    ['Je staat op een splitsing. Precies één van de twee wegen komt uit bij het station.',{a:0,b:0}],
    ['Stel dat het de linkerweg is. Je loopt die weg af.',{a:1}],
    ['De weg loopt dood. De aanname kan dus niet kloppen.',{a:1,m:1}],
    ['Dan moet het de rechterweg zijn. Dat weet je zeker, zonder hem te zien.',{a:0,b:1}]],
  teken:(s,i)=>{const weg=p=>lijnpad(p,{k:'#d5dbe5',d:30}),l=[[180,214],[180,150],[80,90],[80,60]],r=[[180,214],[180,150],[280,90],[280,60]],op=(p,u)=>WisBeeld.loop(p,u).at(-1),q=s.b>0?op(r,.3+.7*s.b):op(l,.3+.7*s.a);
    return weg(l)+weg(r)+(i>=2?R(52,38,56,14,{k:'#5b6b82'})+T(80,28,'dood spoor',{m:15,k:BRUIN}):T(80,34,'?',{m:22}))+(i===3?R(256,26,48,30,{k:2})+T(280,18,'station',{m:15,k:VAK}):T(280,34,'?',{m:22}))+T(74,146,i===0?'links':i===1?'stel: links':'✗ links',{m:16,k:i>=2?BRUIN:INKT})+T(288,146,i===3?'✓ rechts':'rechts',{m:16,k:i===3?VAK:INKT})+mens(q[0],q[1]+14,3);}}));

  /* a en b zijn allebei even: de breuk kan toch nog kleiner. */
  zet('lb-halveren',maak({naam:'Een breuk a gedeeld door b, waarvan boven en onder allebei gehalveerd kunnen worden',hoog:214,scenes:[
    ['Je sprak af: a/b is zo ver mogelijk vereenvoudigd.',{a:0,b:0}],
    ['Het bewijs laat zien dat a even is. Je kunt a in twee gelijke helften delen.',{a:1}],
    ['Het laat ook zien dat b even is. Ook b kun je halveren.',{b:1}],
    ['Dan is er een kleinere breuk met dezelfde waarde. Dat botst met de afspraak.',{w:1}]],
  teken:(s,i)=>{const b=(y,l,o,n,k,w)=>{const g=8*o;return R(40,y,l/2,40,{k})+R(40+l/2+g,y,l/2,40,{k,o:1-.75*(w||0)})+(o<.5?L(40+l/2,y+2,40+l/2,y+38,{k:'#fff',d:1,o:0}):'')+T(22,y+27,n,{m:20})+(o>.6?T(40+l/4,y+26,`½${n}`,{m:16})+(w>.5?'':T(40+g+l*.75,y+26,`½${n}`,{m:16})):'');};
    return b(40,240,s.a,'a',1,s.w)+L(14,100,310,100,{d:4})+b(120,170,s.b,'b',2,s.w)+T(180,198,i===3?'a/b = ½a / ½b':i===0?'a/b':i===1?'a is even':'a en b zijn even',{m:18,k:i===3?BRUIN:VAK});}}));

  /* 31 = 2 · 3 · 5 + 1 blokjes: in rijen van 2, 3 en 5 blijft er steeds 1 over. */
  const RE=uit.rest={lijst:[2,3,5]};RE.N=RE.lijst.reduce((a,b)=>a*b,1)+1;
  const plekR=(p,j)=>{const g=Math.floor(j/p),i=j%p,l=j===RE.N-1,per=p===2?8:p===3?5:3,gb=p*18+10;return l?[322,150]:[22+(g%per)*gb*(p===2?.78:1)+i*(p===2?15:18),40+Math.floor(g/per)*(p===2?40:42)];};
  zet('lb-rest',maak({naam:'Eenendertig blokjes in groepjes van twee, drie en vijf; er blijft steeds één blokje over',hoog:218,scenes:[
    ['Stel: 2, 3 en 5 zijn alle priemgetallen. Neem 2 · 3 · 5 + 1 = 31 blokjes. In groepjes van 2 blijft er 1 over.',{m:0}],
    ['In groepjes van 3 blijft er ook 1 over.',{m:1}],
    ['In groepjes van 5 weer. 31 is dus niet deelbaar door 2, 3 of 5.',{m:2}],
    ['31 heeft wel een priemdeler: hier is dat 31 zelf. Die stond niet in de lijst.',{m:2}]],
  teken:(s,i)=>{const a=Math.min(2,Math.floor(s.m+1e-6)),b=Math.min(2,a+1),u=s.m-a;return rij(RE.N,j=>{const p=plekR(RE.lijst[a],j),q=plekR(RE.lijst[b],j);return R(mix(p[0],q[0],u),mix(p[1],q[1],u),13,13,{k:j===RE.N-1?2:1,d:1.5});})+T(328,142,'1 over',{m:14,k:BRUIN})+T(170,206,i===3?'31 ontbrak in de lijst':`31 = ${RE.lijst[i]} · ${(RE.N-1)/RE.lijst[i]} + 1`,{m:18,k:VAK});}}));

  /* Dominostenen. v = hoeveel stenen er gevallen zijn. */
  const steen=(x,u,k)=>V(WisBeeld.draai([[x-5,160],[x+5,160],[x+5,96],[x-5,96]],[x+5,160],-62*glad(u)),{k});
  const stenen=(v,n=9,k0=0)=>rij(n,j=>steen(34+j*36,klem(v-j),klem(v-j)>.5?2:'#fff'));
  zet('lb-stenen',maak({naam:'Een rij dominostenen: de eerste valt en elke steen gooit de volgende om',hoog:206,scenes:[
    ['Een lange rij dominostenen. Ze staan dicht bij elkaar.',{v:0}],
    ['Duw steen 1 om. Dat is de basisstap.',{v:1}],
    ['Elke steen gooit de volgende om. Dat is de inductiestap: van k naar k + 1.',{v:5}],
    ['Zo komt elke steen aan de beurt, ook steen 100. Je hoeft ze niet één voor één te duwen.',{v:9}]],
  teken:(s,i)=>L(6,161,354,161,{d:3})+stenen(s.v)+rij(9,j=>T(34+j*36,184,j+1,{m:14}))+(i===1?pijl(4,84,24,84)+T(60,72,'basisstap',{m:15,k:BRUIN}):i===2?T(190,72,'k → k + 1',{m:17,k:BRUIN}):'')}));
  zet('lb-geenduw',maak({naam:'Een rij dominostenen waarvan niemand de eerste omduwt',hoog:200,scenes:[
    ['De stenen staan goed. Als er één valt, valt de volgende ook. De inductiestap klopt.',{v:0,h:0}],
    ['Maar niemand duwt de eerste steen om. De basisstap mist.',{h:1}],
    ['Dus er valt geen enkele steen. Zonder basisstap is er niets bewezen.',{h:0,o:1}]],
  teken:(s,i)=>L(6,161,354,161,{d:3})+stenen(0)+rij(9,j=>T(34+j*36,184,j+1,{m:14}))+(s.h>.02?T(24,82,'?',{m:26,k:BRUIN,o:s.h}):'')+(i===2?T(180,70,'alles blijft staan',{m:17,k:BRUIN,o:s.o}):'')}));

  /* De trap: 1 + 2 + 3 + 4 is een halve rechthoek van 4 bij 5. Een rij erbij geeft de volgende. */
  const TR=uit.trap={k:4,som:n=>n*(n+1)/2};
  zet('lb-trap',maak({naam:'Een trap van blokjes die een halve rechthoek vult en er een rij bij krijgt',hoog:236,scenes:[
    ['Een trap met 1 + 2 + 3 + 4 blokjes.',{t:0,n:0,u:0}],
    ['Leg er net zo’n trap omgekeerd bij. Samen: een rechthoek van 4 bij 5. Eén trap is de helft: ½ · 4 · 5 = 10.',{t:1}],
    ['Nu de stap: zet onder de trap een rij van 5 blokjes. Er zijn er 10 + 5 = 15.',{t:0,n:1}],
    ['Weer een omgekeerde trap erbij: een rechthoek van 5 bij 6. En ½ · 5 · 6 = 15. Dat klopt met de formule.',{u:1}]],
  teken:(s,i)=>{const z=30,x0=90,y0=24,n=TR.k;let o='';
    for(let r=0;r<n;r++)for(let c=0;c<=r;c++)o+=R(x0+c*z,y0+r*z,z-3,z-3,{k:1});
    if(s.t>.02)for(let r=0;r<n;r++)for(let c=r+1;c<=n;c++)o+=R(x0+c*z,y0+r*z,z-3,z-3,{k:'#fff',o:s.t});
    if(s.n>.02)for(let c=0;c<=n;c++)o+=R(x0+c*z,y0+n*z,z-3,z-3,{k:2,o:s.n});
    if(s.u>.02)for(let r=0;r<=n;r++)for(let c=r+1;c<=n+1;c++)o+=R(x0+c*z,y0+r*z,z-3,z-3,{k:'#fff',o:s.u});
    return o+T(180,216,['1 + 2 + 3 + 4','½ · 4 · 5 = 10','10 + 5 = 15','½ · 5 · 6 = 15'][i],{m:19,k:VAK});}}));

  /* 6² − 1 = 6 · (6 − 1) + 5 */
  const ZE=uit.zes={a:6,d:5};
  zet('lb-zes',maak({naam:'Zes rijen van zes blokjes; uit elke rij gaat er één opzij',hoog:226,scenes:[
    ['Neem 6² = 36 blokjes: 6 rijen van 6.',{s:0,w:0}],
    ['Schuif uit elke rij 1 blokje opzij. Links liggen nu rijen van 6 − 1 = 5. Dat is deelbaar door 5.',{s:1}],
    ['Rechts liggen 6 losse blokjes. We willen 6² − 1, dus er moet er 1 weg.',{w:1}],
    ['Rechts blijven er 5 over. Links en rechts zijn allebei deelbaar door 5, dus samen ook.',{w:1}]],
  teken:(s,i)=>{let o='';for(let r=0;r<6;r++)for(let c=0;c<6;c++){const l=c===5;if(l&&r===5&&s.w>.98)continue;o+=R(56+c*26+(l?s.s*70:0),18+r*27,23,23,{k:l?2:1,o:l&&r===5?1-s.w:1});}
    return o+T(118,212,i===0?'6 · 6 = 36':'6 · 5',{m:17,k:VAK})+(i>0?T(268,212,i===1?'6 los':'5',{m:17,k:BRUIN})+(i===3?T(200,212,'+',{m:18}):''):'');}}));

  /* Hotel: iedereen één kamer verder; daarna de bus. */
  const kamers=n=>rij(n,j=>R(14+j*56,60,50,84,{k:j%2?'#fff':'#fff',d:2})+T(39+j*56,136,j+1,{m:16,k:VAK}));
  const gast=(x,y,t,k,o=1)=>x<340?mens(x,y,k,o)+T(x,y-44,t,{m:14,o}):'';
  zet('lb-schuif',maak({naam:'Gasten in een hotel schuiven één kamer op zodat kamer 1 vrijkomt',hoog:196,scenes:[
    ['Alle kamers zijn bezet, zo ver als je kijkt. Er komt een nieuwe gast.',{s:0,n:0}],
    ['Iedereen gaat naar de kamer met het volgende nummer. Er is geen laatste kamer, dus dat past.',{s:1}],
    ['Kamer 1 is nu vrij voor de nieuwe gast.',{n:1}]],
  teken:s=>kamers(6)+T(352,112,'…',{m:20})+rij(6,j=>{const x=39+(j+s.s)*56;return x>330?'':mens(x,116,1);})+mens(39,mix(188,116,s.n),2)+(s.n<.4?T(110,184,'nieuwe gast',{m:15,k:BRUIN,o:1-s.n}):'')}));
  zet('lb-bus',maak({naam:'Gasten gaan naar de even kamers en de mensen uit de bus krijgen de oneven kamers',hoog:216,scenes:[
    ['Er komt een bus met oneindig veel mensen. Alle kamers zijn bezet.',{s:0,b:0}],
    ['Elke gast verdubbelt zijn kamernummer: 1 gaat naar 2, 2 naar 4, 3 naar 6.',{s:1}],
    ['Alle oneven kamers zijn nu vrij: weer oneindig veel.',{s:1,p:1}],
    ['De mensen uit de bus nemen kamer 1, 3, 5, … Iedereen heeft een kamer.',{b:1,p:0}]],
  teken:(s,i)=>kamers(6)+T(352,112,'…',{m:20})+(i===2?rij(3,j=>T(39+j*112,102,'vrij',{m:15,k:BRUIN,o:s.p})):'')+rij(6,j=>{const x=39+(j+(j+1)*s.s)*56;return x>330?'':mens(x,116,1);})+rij(3,j=>mens(mix(110+j*40,39+j*112,s.b),mix(202,116,s.b),2))+(s.b<.4?R(84,204,146,6,{k:'grijs'})+T(268,196,'bus …',{m:15,k:BRUIN,o:1-s.b}):'')}));

  /* Schuin door het rooster met breuken. 2/2 overslaan. */
  const PAD=uit.pad=[[1,1],[1,2],[2,1],[1,3],[2,2],[3,1],[1,4],[2,3],[3,2],[4,1]];
  zet('lb-rooster',maak({naam:'Een route langs de schuine lijnen van een rooster met breuken',hoog:240,scenes:[
    ['Loop je alleen over de bovenste rij, dan kom je nooit bij de tweede rij. Die rij stopt niet.',{n:0,r:1}],
    ['Loop daarom schuin. Eerst 1/1, dan 1/2 en 2/1. Elke schuine lijn is eindig.',{n:3,r:0}],
    ['Dan de volgende lijn: 1/3, 2/2, 3/1. De breuk 2/2 = 1/1 had je al. Die sla je over.',{n:6}],
    ['En zo verder. Elke breuk komt na een eindig aantal stappen aan de beurt.',{n:10}]],
  teken:s=>{const X=t=>62+(t-1)*74,Y=n=>34+(n-1)*54;let o='';for(let n=1;n<=4;n++)for(let t=1;t<=4;t++){const j=PAD.findIndex(p=>p[0]===t&&p[1]===n),a=j>=0&&s.n>j+.5,over=ggd_(t,n)>1;o+=C(X(t),Y(n),22,{k:a?(over?'grijs':2):'#fff',d:2})+T(X(t),Y(n)+6,`${t}/${n}`,{m:16})+(a&&over?L(X(t)-20,Y(n)+16,X(t)+20,Y(n)-16,{d:2.5}):'');}
    return (s.r>.02?pijl(X(1)+26,Y(1)-26,330,Y(1)-26,{o:s.r}):'')+o+T(340,38,'…',{m:18})+T(X(1),236,'⋮',{m:16});}}));
  function ggd_(a,b){while(b)[a,b]=[b,a%b];return a;}

  /* Drie rijen met cijfers; verander de diagonaal. 0 en 1 worden omgedraaid. */
  const CI=uit.cijfers={rijen:[[0,1,1,0],[1,1,0,1],[0,0,1,0],[1,0,1,0]]};CI.nieuw=CI.rijen.map((r,i)=>1-r[i]);
  zet('lb-cijfers',maak({naam:'Vier rijen van nullen en enen; de cijfers op de diagonaal worden omgedraaid',hoog:240,scenes:[
    ['Een lijst met rijen van nullen en enen. Kijk naar de schuine lijn.',{d:1,n:0}],
    ['Draai cijfer 1 van rij 1 om. Het nieuwe getal kan rij 1 niet meer zijn.',{n:1}],
    ['Doe dat ook bij rij 2: draai cijfer 2 om. Het nieuwe getal is ook rij 2 niet.',{n:2}],
    ['Zo ga je door. Het nieuwe getal verschilt van elke rij, dus het stond niet in de lijst.',{n:4}]],
  teken:s=>{let o='';CI.rijen.forEach((r,i)=>{o+=T(56,42+i*38,`rij ${i+1}`,{m:15,k:VAK});r.forEach((c,j)=>o+=(i===j?C(126+j*48,36+i*38,16,{k:2}):'')+T(126+j*48,42+i*38,c,{m:18}));o+=T(318,42+i*38,'…',{m:18});});
    return o+L(24,180,336,180,{k:BRUIN,d:2})+T(56,216,'nieuw',{m:15,k:BRUIN})+CI.nieuw.map((c,j)=>{const a=klem(s.n-j);return R(110+j*48,194,32,32,{k:a>.5?'licht':'#fff'})+T(126+j*48,216,a>.5?c:'?',{m:18});}).join('')+T(318,216,'…',{m:18});}}));

  /* Stoelen en mensen koppelen zonder te tellen. */
  zet('lb-stoelen',maak({naam:'Mensen gaan op stoelen zitten; er blijft geen stoel over en niemand staat',hoog:206,scenes:[
    ['Zijn er evenveel stoelen als mensen? Tellen hoeft niet.',{z:0}],
    ['Laat iedereen op een eigen stoel gaan zitten.',{z:1}],
    ['Geen lege stoel en niemand staat. Dan zijn het er precies evenveel.',{z:1,v:1}]],
  teken:(s,i)=>rij(6,j=>{const x=44+j*54;return L(x-14,168,x-14,104,{d:4,k:BRUIN})+L(x-14,140,x+14,140,{d:5,k:BRUIN})+L(x+14,140,x+14,168,{d:4,k:BRUIN});})+rij(6,j=>mens(mix(30+((j*5)%6)*58,44+j*54,s.z),mix(54,137,s.z),1))+(i===2?T(180,196,'elke stoel heeft precies één persoon',{m:16,k:VAK,o:s.v}):'')}));
  return uit;
})();
const lbA=k=>`<div data-uh-anim="${k}"></div>`;
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'bewering':{geen:'de stap legt alleen de tekens uit; er valt nog niets te redeneren'},
  'en-of':{
    snap:`<p>In het dagelijks leven betekent <b>of</b> soms “kies er één”: thee of koffie. In de wiskunde betekent het altijd <b>minstens één</b>. Denk aan melk of suiker.</p>${lbA('lb-koffie')}<p>Alleen als je geen van beide neemt, is “melk of suiker” onwaar.</p>`,
    meer:`<p>Bedoel je echt “precies één van de twee”, dan heet dat de <b>exclusieve of</b>. Je kunt die maken met de tekens die je al kent: (p ∨ q) ∧ ¬(p ∧ q). Dat is hetzelfde als ¬(p ↔ q): de waarden zijn verschillend. Zet de twee formules maar eens naast elkaar bij Vrij proberen.</p>`},
  'als-dan':{
    snap:`<p>Waarom is een als-dan waar als het eerste deel niet klopt? Zie het als een <b>belofte</b>. Vraag je steeds af: is de belofte gebroken?</p>${lbA('lb-belofte')}<p>Alleen in het tweede geval kun je klagen. In alle andere gevallen is de belofte niet gebroken.</p>`,
    meer:`<p>Deze afspraak is ook handig bij getallen. Je wilt dat “als n deelbaar is door 4, dan is n even” waar is voor <b>elke</b> n. Neem n = 6. Het eerste deel is onwaar, het tweede waar. Neem n = 7. Beide delen zijn onwaar. Toch mogen deze getallen de bewering niet bederven, want ze gaat er niet over. Daarom geven beide rijen een 1.</p>`},
  'desda':{
    meer:`<p>In een bewijs van p ↔ q zitten dus <b>twee</b> bewijzen: eerst p → q, daarna q → p. Vaak doe je één van de twee met de contrapositie. Een voorbeeld: “n is even dan en slechts dan als n² even is”. De heenweg gaat direct: n = 2k geeft n² = 4k² = 2 · 2k². De terugweg gaat makkelijker met de contrapositie: is n oneven, dan is n² oneven.</p>`},
  'omkering':{
    snap:`<p>Probeer het met iets wat je kent. “Als het een hond is, dan heeft het vier poten.” Draai je dat om, dan staat er: “als het vier poten heeft, dan is het een hond.” Een kat heeft ook vier poten. De omkering klopt dus niet.</p><p>In de tabel zie je dat aan de twee rijen met ≠. Daar is de ene bewering waar en de andere niet.</p>`},
  'contrapositie':{
    snap:`<p>Teken twee <b>kringen</b>. Alles wat in de kleine kring ligt, ligt ook in de grote. Volg het punt.</p>${lbA('lb-kring')}<p>Buiten de grote kring kun je nooit in de kleine zitten. Daarom zegt “niet q, dus niet p” hetzelfde als “p, dus q”.</p>`,
    meer:`<p>Soms is de contrapositie veel makkelijker te bewijzen. Neem: “als n² even is, dan is n even”. Van n² naar n redeneren is lastig. De contrapositie is: “als n oneven is, dan is n² oneven”. Dat gaat zo: n = 2k + 1, dus n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. Klaar, en je hebt meteen ook de eerste bewering bewezen.</p>`},
  'de-morgan':{
    snap:`<p>Wanneer klopt “ik heb mijn jas én mijn tas” <b>niet</b>? Kijk wat er allemaal mis kan zijn.</p>${lbA('lb-jastas')}<p>Er hoeft dus maar één ding te missen. Daarom wordt <i>en</i> bij het ontkennen <i>of</i>.</p>`,
    meer:`<p>De regels werken ook voor verzamelingen: (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ en (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ. Dat is geen toeval. “x zit in A” is een bewering p en “x zit in B” een bewering q. Dan is ∩ gewoon <i>en</i>, ∪ is <i>of</i> en ᶜ is <i>niet</i>. Ook “voor alle” en “er is een” passen erbij. “Voor alle” is een lange rij met <i>en</i>, “er is een” een lange rij met <i>of</i>.</p>`},
  'alle-er-is':{
    snap:`<p>Denk aan een rij <b>lampen</b>. Wanneer is “alle lampen branden” onwaar?</p>${lbA('lb-lampen')}<p>De ontkenning van “alle … wel” is dus “er is er één … niet”.</p>`,
    meer:`<p>Staan er twee achter elkaar, dan telt de <b>volgorde</b>. “Voor elk slot is er een sleutel die past” (∀ slot ∃ sleutel) is iets heel anders dan “er is een sleutel die op elk slot past” (∃ sleutel ∀ slot). Bij de eerste mag de sleutel per slot anders zijn. Bij de tweede heb je een loper.</p><p>Ontkennen gaat van buiten naar binnen: de ontkenning van ∀x ∃y P is ∃x ∀y ¬P.</p>`},
  'element':{
    snap:`<p>Zie een verzameling als een <b>doos</b>. 5 ∈ A betekent: de 5 ligt in de doos. {2, 8} ⊆ A betekent: maak een tweede doos met 2 en 8. Alles uit die doos ligt ook in A.</p><p>Links van ∈ staat dus één ding uit de doos. Links van ⊆ staat een hele doos. De losse 5 en de doos {5} met alleen een 5 erin zijn niet hetzelfde.</p>`,
    meer:`<p>Waarom is ∅ een deelverzameling van élke verzameling? “Elk element van ∅ zit ook in A.” Er is geen element van ∅, dus er is ook geen uitzondering. Dat is weer een <b>lege waarheid</b>, net als bij als-dan.</p>`},
  'bewerkingen':{
    snap:`<p>Vertaal elk teken naar een vraag over één ding x. Zit x in A ∩ B? Dan moet je twee keer ja zeggen: in A én in B. Bij A ∪ B is één keer ja genoeg. Bij A ∖ B zeg je ja bij A en nee bij B.</p><p>Let op: A ∖ B en B ∖ A zijn verschillend. Bij {1, 2, 3} ∖ {3, 4} houd je {1, 2} over. Andersom houd je {4} over.</p>`},
  'aantallen':{
    snap:`<p>Waarom moet je iets aftrekken? Tel mensen die in een <b>koor</b> zingen en mensen die <b>toneel</b> spelen.</p>${lbA('lb-koor')}<p>Wie allebei doet, staat op twee lijstjes. Op het totaal mag die persoon maar één keer tellen.</p>`,
    meer:`<p>Bij drie verzamelingen gaat het heen en weer. Eerst tel je alles op, dan trek je de drie dubbele overlappen af. Maar wat in alle drie zit, is dan drie keer geteld en drie keer afgetrokken. Dat tel je er weer één keer bij: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.</p>`},
  'machtsverzameling':{
    snap:`<p>Waarom keer 2 en niet plus 2? Maak alle soorten <b>pizza</b> met drie ingrediënten. Elk ingrediënt doe je er wel of niet op.</p>${lbA('lb-pizza')}<p>De kale pizza hoort bij de lege verzameling. De pizza met alles erop hoort bij de hele verzameling.</p>`,
    meer:`<p>Je kunt 2ⁿ ook met <b>inductie</b> bewijzen. Voeg je aan een verzameling één nieuw element toe, dan blijven alle oude deelverzamelingen bestaan. Van elk komt er een kopie bij mét het nieuwe element. Het aantal verdubbelt dus.</p>`},
  'wat-is-bewijs':{
    snap:`<p>Waarom staat er een <b>letter</b>? Schrijf je 14 = 2 · 7, dan weet je iets over 14. Schrijf je n = 2k, dan gaat het over alle even getallen tegelijk. k mag 7 zijn, maar ook 1000 of −3.</p><p>Oneven is altijd één meer dan even. Daarom is het 2k + 1: 15 = 2 · 7 + 1.</p>`},
  'direct':{
    snap:`<p>Kijk eerst met <b>blokjes</b> waarom zoiets altijd werkt. Neem twee oneven getallen en tel ze op.</p>${lbA('lb-paren')}<p>Met letters is het hetzelfde: (2k + 1) + (2l + 1) = 2(k + l + 1). De twee losse enen vormen samen een paar.</p>`,
    meer:`<p>Hoe vind je zo’n bewijs? Werk van <b>twee kanten</b>. Schrijf bovenaan wat je weet en onderaan waar je naartoe wilt. Zoek dan de stappen ertussen. In het nette bewijs mag je alleen van boven naar beneden redeneren. Begin je met de conclusie, dan bewijs je misschien de omkering.</p>`},
  'tegenvoorbeeld':{
    snap:`<p>“Alle” is een zwaar woord. Eén uitzondering is genoeg om het onderuit te halen.</p>${lbA('lb-zwaan')}<p>Een goed tegenvoorbeeld voldoet wel aan de voorwaarde (het is een zwaan), maar niet aan de conclusie (hij is niet wit).</p>`,
    meer:`<p>Hoe vind je een tegenvoorbeeld? Probeer eerst de <b>randgevallen</b>: 0, 1, negatieve getallen en breuken. Bij “x² is minstens x” gaat het bijvoorbeeld mis tussen 0 en 1: (½)² = ¼, en dat is kleiner dan ½. Vind je na lang zoeken niets, dan is dat een teken om een bewijs te proberen, maar nog geen bewijs.</p>`},
  'ongerijmd':{
    snap:`<p>Je gebruikt deze manier vaker dan je denkt. Stel, je staat op een <b>splitsing</b>.</p>${lbA('lb-splitsing')}<p>In een bewijs zijn er ook precies twee wegen: de bewering is waar of onwaar. Loopt “onwaar” dood, dan blijft “waar” over.</p>`,
    meer:`<p>Wat is het verschil met de contrapositie? Bij een contrapositie begin je met ¬q en kom je uit op ¬p. Bij het ongerijmde neem je p <b>én</b> ¬q aan en mag je op elke onzin uitkomen, zoals 0 = 1. Dat geeft meer vrijheid. Het nadeel: maak je onderweg een rekenfout, dan vind je ook “onzin”. Controleer dus elke stap extra goed.</p>`},
  'wortel-twee':{
    snap:`<p>Het lastige stuk is het einde. Waarom is het erg dat a en b allebei even zijn? Kijk naar de <b>breuk</b>.</p>${lbA('lb-halveren')}<p>En waarom is a even als a² even is? Omdat een oneven getal keer een oneven getal altijd oneven is.</p>`,
    meer:`<p>Bij √3 werkt hetzelfde bewijs met “deelbaar door 3” in plaats van “even”. Bij √4 gaat het mis, en maar goed ook, want √4 = 2. Uit “a² is deelbaar door 4” volgt namelijk niet dat a deelbaar is door 4. Neem maar a = 2. De stap werkt bij elk <b>priemgetal</b>.</p>`},
  'priemgetallen':{
    snap:`<p>Waarom is die <b>+ 1</b> zo slim? Leg de blokjes in groepjes en kijk wat er overblijft.</p>${lbA('lb-rest')}<p>De rest is bij elk getal uit de lijst 1. Dus geen enkel getal uit de lijst past er precies in.</p>`,
    meer:`<p>Pas op: het nieuwe getal hoeft zelf <b>geen</b> priemgetal te zijn. Bij de lijst 2, 3, 5, 7, 11, 13 krijg je 30031 = 59 · 509. Het bewijs klopt dan nog steeds: 59 en 509 zijn priemgetallen die niet in de lijst stonden. Dit bewijs is meer dan tweeduizend jaar oud en komt van Euclides.</p>`},
  'dominostenen':{
    snap:`<p>Je wilt oneindig veel gevallen bewijzen, maar je kunt ze niet één voor één doen. Zet ze als <b>dominostenen</b> op een rij.</p>${lbA('lb-stenen')}<p>Steen n valt om betekent: de bewering klopt voor n.</p>`,
    meer:`<p>De basisstap hoeft niet bij 1 te liggen. 2ⁿ &gt; n² klopt voor alle n vanaf 5. Je begint dan met n = 5: 32 &gt; 25. Soms heb je in de stap ook eerdere gevallen nodig, niet alleen k. Dan neem je aan dat de bewering klopt voor <b>alle</b> gevallen tot en met k. Dat heet sterke inductie.</p>`},
  'basisstap':{
    snap:`<p>Bij n = 1 lijkt de linkerkant raar: 1 + 2 + 3 + … + n. De puntjes betekenen: ga door <b>tot en met n</b>. Is n = 1, dan stop je meteen na de 1. Bij n = 2 staat er 1 + 2, bij n = 3 staat er 1 + 2 + 3.</p><p>Reken links en rechts apart uit en vergelijk. Schrijf niet alleen “klopt”, maar laat beide uitkomsten zien.</p>`},
  'inductiestap':{
    snap:`<p>Bouw de som als een <b>trap</b> van blokjes. We doen de stap van k = 4 naar 5.</p>${lbA('lb-trap')}<p>In het bewijs doe je dit met k in plaats van 4. Dan geldt het voor elke stap tegelijk.</p>`,
    meer:`<p>Neem je bij de aanname niet stiekem aan wat je wilt bewijzen? Nee. Je neemt het aan voor <b>één</b> waarde k, en laat zien wat dan volgt voor k + 1. Je bewijst dus een als-dan: P(k) → P(k + 1). Of P(k) waar is, laat je daar in het midden. Pas samen met de basisstap weet je dat alle P(n) waar zijn.</p>`},
  'deelbaar-inductie':{
    snap:`<p>De truc 6(6ᵏ − 1) + 5 zie je goed als je hem met <b>blokjes</b> legt. We gaan van 6 − 1 naar 6² − 1.</p>${lbA('lb-zes')}<p>Werk 6(6ᵏ − 1) + 5 eens uit: 6 · 6ᵏ − 6 + 5 = 6ᵏ⁺¹ − 1. Klopt.</p>`,
    meer:`<p>Het kan ook zonder inductie. Je kunt namelijk schrijven: 6ⁿ − 1 = (6 − 1)(1 + 6 + 6² + … + 6ⁿ⁻¹). De factor 5 staat er dan meteen. Zo zie je ook dat aⁿ − 1 altijd deelbaar is door a − 1. Vaak zijn er meer goede bewijzen van dezelfde stelling.</p>`},
  'even-groot':{
    snap:`<p>Oneindig kun je niet tellen. Maar je kunt wel <b>koppelen</b>. Dat doe je ook met stoelen.</p>${lbA('lb-stoelen')}<p>Bij n en 2n gaat het net zo. Elk getal n krijgt een eigen even getal, en geen enkel even getal blijft over.</p>`,
    meer:`<p>Dit voelt vreemd: de even getallen zijn maar een <b>deel</b> van alle getallen, en toch zijn het er evenveel. Bij een eindige verzameling kan dat niet. Bij een oneindige verzameling kan het altijd. Sommige wiskundigen gebruiken dit zelfs als definitie: een verzameling is oneindig als ze even groot is als een echt deel van zichzelf.</p>`},
  'hilbert':{
    snap:`<p>Hoe kan er plek zijn in een vol hotel? Kijk wat er gebeurt als iedereen <b>opschuift</b>.</p>${lbA('lb-schuif')}<p>In een gewoon hotel zou de laatste gast buiten staan. Hier is er geen laatste kamer.</p>`,
    meer:`<p>Bij een bus met oneindig veel mensen is één kamer opschuiven niet genoeg. Dan <b>verdubbelt</b> elke gast zijn kamernummer.</p>${lbA('lb-bus')}<p>Stoel m in de bus krijgt kamer 2m − 1. De wiskundige David Hilbert bedacht dit hotel om te laten zien hoe anders oneindig werkt.</p>`},
  'breuken':{
    snap:`<p>Het gaat erom dat je <b>nooit vastloopt</b> op een rij zonder einde. Volg de route door het rooster.</p>${lbA('lb-rooster')}<p>Wil je weten wanneer 7/9 komt? Dat is op de lijn waar teller en noemer samen 16 zijn. Daarvoor liggen maar eindig veel breuken.</p>`,
    meer:`<p>En de negatieve breuken? Zet ze om en om, net als bij de gehele getallen: 0, 1, −1, ½, −½, … Zo zie je dat heel ℚ aftelbaar is. Je gebruikt een algemene regel: twee aftelbare verzamelingen samen zijn weer aftelbaar. Zelfs aftelbaar véél aftelbare verzamelingen samen zijn dat, met dezelfde schuine lijnen.</p>`},
  'cantor':{
    snap:`<p>Bekijk het eerst met alleen <b>nullen en enen</b>. Draai de cijfers op de schuine lijn om.</p>${lbA('lb-cijfers')}<p>Iemand kan nu zeggen: zet het nieuwe getal er dan bij. Maar in die nieuwe lijst werkt dezelfde truc opnieuw. Er ontbreekt altijd iets.</p>`,
    meer:`<p>Waarom gebruiken we bij decimalen een 2 en een 7, en geen 0 en 9? Omdat sommige getallen <b>twee schrijfwijzen</b> hebben: 0,4999… is precies 0,5. Met alleen tweeën en zevens kan dat niet gebeuren.</p><p>Omdat ℚ wel aftelbaar is en ℝ niet, zijn er veel meer irrationale getallen dan breuken. Cantor liet ook zien dat P(A) altijd groter is dan A. Er is dus geen grootste oneindig.</p>`},
  'fout-omkering':{geen:'fout en goed staan naast elkaar; het beeld met de kringen staat bij De contrapositie'},
  'fout-of':{geen:'fout en goed staan naast elkaar; het beeld met de jas en de tas staat bij De Morgan'},
  'fout-voorbeeld':{
    snap:`<p>Reken maar mee met n² + n + 41. Bij n = 1 krijg je 43, bij n = 2 krijg je 47, bij n = 3 krijg je 53. Allemaal priemgetallen. Dat gaat goed tot en met n = 39.</p><p>Bij n = 40 kun je 40² + 40 schrijven als 40 · 41. Dan is alles deelbaar door 41: 40 · 41 + 41 = 41 · 41.</p>`},
  'fout-letter':{geen:'fout en goed staan naast elkaar; het beeld met twee groepen blokjes staat bij Een direct bewijs'},
  'fout-basis':{
    snap:`<p>Je kunt een perfecte rij neerzetten en toch gebeurt er niets.</p>${lbA('lb-geenduw')}<p>Controleer daarom bij elk inductiebewijs twee dingen: valt de eerste steen, en gooit elke steen de volgende om?</p>`},
  vervolg:[
    {naar:'../techniek/logische-schakelingen/index.html',tekst:'Logische schakelingen',waarom:'Daar bouw je met dezelfde waarheidstabellen echte schakelingen van poorten.'},
    {naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Een nieuw soort getal. Ook daar volg je de regels precies en kijk je wat eruit komt.'},
    {naar:'herleidlab.html',tekst:'Herleiden',waarom:'Haakjes wegwerken en buiten haakjes halen heb je in bijna elk bewijs nodig.'}]
};
