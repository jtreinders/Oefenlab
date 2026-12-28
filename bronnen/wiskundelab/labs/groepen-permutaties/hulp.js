/* Groepen en permutaties: hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties via WisBeeld.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. GPANIM geeft de getallen van de voorbeelden terug voor bronnen/tests/groepen-permutaties.test.mjs
   Zelfde afspraak als in het lab: a ∘ b = eerst b, dan a; draaien tegen de klok in; assen en plekken liggen vast. */
const GPANIM=(()=>{
  const {maak,zet,T,L,R,V,C,lijnpad,boog,pijl,rij,pk,klem,glad,mens,VAK,INKT,BRUIN}=WisBeeld,GRIJS='#8a94a6',X={},ZAND='#e8c98f';
  const mix=(a,b,u)=>a+(b-a)*u;
  /* Regelmatige figuur om (x, y), gedraaid over h, omgeklapt om de verticale as met factor f. */
  const hoek=(n,x,y,r,h=0,f=1)=>Array.from({length:n},(_,i)=>{const [a,b]=pk(0,0,r,(n===4?135:90)+i*360/n);return [a*f,b];}).map(([a,b])=>{const q=-h*Math.PI/180;return [x+a*Math.cos(q)-b*Math.sin(q),y+a*Math.sin(q)+b*Math.cos(q)];});
  const nr=(p,t,k='#fff',r=13,o)=>C(p[0],p[1],r,{k,o})+T(p[0],p[1]+5.5,t,{o});
  const kaart=(x,y,t,k='#fff',o)=>R(x-17,y-22,34,44,{k,o})+T(x,y+8,t,{m:22,o});

  X.koekje={goed:[0,120,240],fout:180};
  zet('gp-koekje',maak({naam:'Een driehoekig koekje wordt boven zijn vormpje gedraaid en omgeklapt',hoog:232,scenes:[
    ['Een koekje ligt in zijn vormpje.',{h:0,f:1}],
    ['Draai het koekje 120°. Het past weer. Dat is dus een symmetrie.',{h:120}],
    ['Nog 60° verder: 180° in totaal. Nu past het niet. De punten steken over de rand.',{h:180}],
    ['Op 240° past het wel weer.',{h:240}],
    ['Nu leg je het terug en klap je het om. Ook dan past het. Dat is een spiegeling.',{h:360,f:-1}]],
  teken:s=>{const u=s.h<=240?1:1-2*klem((s.h-240)/120),h=s.h<=240?s.h:240*(1-klem((s.h-240)/120)),p=hoek(3,180,128,88,h,u);return V(hoek(3,180,128,100),{k:'#d5dbe5',d:3})+V(hoek(3,180,128,89),{k:'#fff',d:2})+V(p,{k:u<0?'#fbe3b5':ZAND})+p.map(q=>C(180+(q[0]-180)*.62,128+(q[1]-128)*.62,5,{k:BRUIN,r:false})).join('')+C(180+(p[0][0]-180)*.3,128+(p[0][1]-128)*.3,7,{k:u<0?3:1});}}));

  X.keuzes=[4,2,8];
  zet('gp-keuzes',maak({naam:'Hoek 1 kan naar vier plekken; hoek 2 kan daarna aan twee kanten liggen',hoog:236,scenes:[
    ['Leg een vierkant terug in zijn gat. Kies eerst een plek voor hoek 1.',{a:0,b:0,o:0}],
    ['Voor hoek 1 zijn er 4 plekken.',{a:4}],
    ['Hoek 2 ligt altijd naast hoek 1. Dat kan aan 2 kanten: ervoor of erna.',{b:1}],
    ['Daarna ligt alles vast. Dus 4 · 2 = 8 mogelijkheden.',{o:1}]],
  teken:s=>{const p=hoek(4,130,118,92),i=Math.floor(s.a+.001)%4,u=glad(s.a-Math.floor(s.a+.001)),q=[mix(p[i][0],p[(i+1)%4][0],u),mix(p[i][1],p[(i+1)%4][1],u)];return V(p,{k:'licht'})+p.map(z=>R(z[0]-20,z[1]-20,40,40,{k:'#fff',d:1.5})).join('')+nr(q,1,2,16)+(s.b>0?nr(p[1],2,1,16,s.b)+nr(p[3],2,1,16,s.b)+T(130,124,'of',{m:20,o:s.b}):'')+T(288,90,s.o>.5?'4 · 2 = 8':s.b>.5?'2 kanten':s.a>3.5?'4 plekken':'',{m:22,k:VAK});}}));

  X.volgorde={links:['s₁','r','s₃'],rechts:['r','s₁','s₂']};
  zet('gp-volgorde',maak({naam:'Twee driehoeken: links eerst spiegelen en dan draaien, rechts eerst draaien en dan spiegelen',hoog:240,scenes:[
    ['Twee gelijke driehoeken. De streeplijn is de as s₁. Die blijft liggen.',{l1:0,l2:0,r1:0,r2:0}],
    ['Links doe je eerst s₁. Rechts doe je eerst r: 120° draaien.',{l1:1,r1:1}],
    ['Nu links nog r, en rechts nog s₁.',{l2:1,r2:1}],
    ['De nummers liggen anders. Links is r ∘ s₁ = s₃. Rechts is s₁ ∘ r = s₂.',{t:1}]],
  teken:s=>{const kl=(x,h1,f1,h2,f2)=>{let p=hoek(3,0,0,68);const d=(p,h)=>p.map(([a,b])=>{const q=-h*Math.PI/180;return [a*Math.cos(q)-b*Math.sin(q),a*Math.sin(q)+b*Math.cos(q)];}),sp=(p,u)=>p.map(([a,b])=>[a*Math.cos(Math.PI*u),b]);p=sp(d(sp(p,f1),h1),f2);p=d(p,h2).map(([a,b])=>[x+a,122+b]);return L(x,34,x,186,{s:1,k:BRUIN})+V(p,{k:(Math.cos(Math.PI*f1)<0)!==(Math.cos(Math.PI*f2)<0)?'#fbe3b5':'#c9d8fa'})+p.map((q,i)=>nr(q,i+1)).join('');};
    return kl(92,s.l2*120,s.l1,0,0)+kl(268,s.r1*120,0,0,s.r2)+T(92,20,s.l2>.5?'s₁, dan r':s.l1>.02?'s₁':'links')+T(268,20,s.r2>.5?'r, dan s₁':s.r1>.02?'r':'rechts')+(s.t>0?T(92,226,'= s₃',{m:22,k:VAK,o:s.t})+T(268,226,'= s₂',{m:22,k:VAK,o:s.t}):'');}}));

  X.stoelen=[3,1,4,2];
  zet('gp-stoelen',maak({naam:'Vier kinderen staan op van hun stoel en gaan naar een andere stoel',hoog:206,scenes:[
    ['Vier kinderen zitten op stoel 1 tot en met 4.',{u:0,b:0}],
    ['De juf wijst: van 1 naar 3, van 2 naar 1, van 3 naar 4, van 4 naar 2.',{b:1}],
    ['Iedereen loopt tegelijk naar zijn nieuwe stoel.',{u:1}],
    ['Elke stoel heeft weer precies één kind. Dat is een permutatie.',{b:0}]],
  teken:s=>{const x=i=>54+i*84,z=X.stoelen;return rij(4,i=>L(x(i)-18,110,x(i)+18,110,{d:4,k:BRUIN})+L(x(i)-16,110,x(i)-16,130,{d:3,k:BRUIN})+L(x(i)+16,110,x(i)+16,130,{d:3,k:BRUIN})+T(x(i),158,`stoel ${i+1}`,{m:15}))+rij(4,i=>{const u=klem(s.u),X0=mix(x(i),x(z[i]-1),u),Y=108-(z[i]-1>i?1:-.25)*46*4*u*(1-u);return mens(X0,Y,[1,2,3,'#fff'][i]);})+(s.b>0?z.map((q,i)=>T(x(i),190,`→ ${q}`,{m:18,k:VAK,o:s.b})).join(''):'');}}));

  X.knikker={t:[2,3,1],s:[1,3,2],pad:[1,2,3]};
  zet('gp-knikker',maak({naam:'Een knikker valt eerst door de buizen van tau en dan door de buizen van sigma',hoog:266,scenes:[
    ['Twee kasten met buizen op elkaar. Boven staat τ, onder staat σ. Leg een knikker bij 1.',{u:0}],
    ['De knikker valt eerst door τ en komt uit bij 2.',{u:1}],
    ['Daar begint de buis van σ. Van 2 gaat hij naar 3.',{u:2}],
    ['Dus (σ ∘ τ)(1) = 3. De bovenste kast is τ, want die gaat eerst.',{t:1}]],
  teken:s=>{const x=i=>70+(i-1)*88,y=[42,130,218],laag=(p,a,b,k)=>p.map((q,i)=>L(x(i+1),a+14,x(q),b-14,{k,d:12})+L(x(i+1),a+14,x(q),b-14,{k:'#fff',d:7})).join(''),P=X.knikker.pad,i=Math.min(1,Math.floor(s.u)),u=s.u-i;return laag(X.knikker.t,y[0],y[1],'#7795e8')+laag(X.knikker.s,y[1],y[2],'#f4b03c')+[0,1,2].map(j=>rij(3,q=>nr([x(q+1),y[j]],q+1))).join('')+C(mix(x(P[i]),x(P[i+1]),u),mix(y[i],y[i+1],u)+(s.u<.02?-24:s.u>1.98?24:0),8,{k:3})+T(300,92,'τ, eerst',{k:VAK})+T(300,180,'σ, dan',{k:BRUIN})+(s.t>0?T(310,220,'1 → 3',{m:20,k:VAK,o:s.t}):'');}}));

  zet('gp-schoenen',maak({naam:'Eerst een sok aan, dan een schoen; bij het uittrekken gaat de schoen eerst',hoog:206,scenes:[
    ['Je trekt eerst een sok aan.',{s:1,h:0}],
    ['Dan de schoen eroverheen. Dat is schoen ∘ sok.',{h:1}],
    ['Nu alles uit. De schoen zat er het laatst op. Die gaat er het eerst af.',{h:0}],
    ['Daarna pas de sok. Terug gaat dus in omgekeerde volgorde.',{s:0}]],
  teken:s=>{const been=(k,d,o,n=0)=>`<path d="M${150-d} ${20+n}V${120}Q${150-d} ${166+d} ${166} ${166+d}H${238+d}Q${252+d} ${150} ${226} ${136-d}Q${196+d} ${126-d} ${190+d} ${100}V${20+n}Z" fill="${k}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round" opacity="${klem(o).toFixed(2)}"/>`;const a=s.s,b=s.h;
    return been('#f6dfc8',0,1)+`<g transform="translate(${((1-a)*70).toFixed(1)} 0)">${a>.01?been('#7795e8',4,a,40):''}</g>`+(b>.01?`<g transform="translate(${((1-b)*80).toFixed(1)} 0)" opacity="${klem(b).toFixed(2)}"><path d="M140 112V168Q140 178 152 178H250Q264 160 236 134L202 118L198 106Q170 124 140 112Z" fill="#f4b03c" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M138 178H256" stroke="${INKT}" stroke-width="6"/></g>`:'')+T(66,80,'sok',{k:a>.5?VAK:GRIJS})+T(66,140,'schoen',{k:b>.5?BRUIN:GRIJS})+T(66,100,a>.5?'aan':'uit',{m:15})+T(66,160,b>.5?'aan':'uit',{m:15});}}));

  X.plank=[3,2,1,6];
  zet('gp-plank',maak({naam:'Drie boeken A, B en C op een plank: alle zes volgordes',hoog:232,scenes:[
    ['Drie boeken: A, B en C. Kies het eerste boek. Er zijn 3 keuzes.',{n:1}],
    ['Bij elke eerste keuze zijn er nog 2 boeken over voor de tweede plek.',{n:2}],
    ['Voor de derde plek is er nog 1 boek. Dat ligt dan vast.',{n:3}],
    ['Tel de rijen: 3 · 2 · 1 = 6 volgordes.',{t:1}]],
  teken:s=>{const K={A:1,B:2,C:3},O=['ABC','ACB','BAC','BCA','CAB','CBA'],boek=(x,y,c,o)=>o>.02?R(x,y,26,30,{k:K[c],o})+T(x+13,y+21,c,{m:18,o}):'';return O.map((w,i)=>{const y=12+i*35;return (i%2===0?boek(70,y+17,w[0],klem(s.n)):'')+boek(150,y,w[1],klem(s.n-1))+boek(182,y,w[2],klem(s.n-2))+(s.n>1?L(100,y+(i%2?-3:32),144,y+15,{d:1.8,k:GRIJS,o:s.n-1}):'')+(s.t>0?T(236,y+22,`${i+1}`,{k:BRUIN,o:s.t}):'');}).join('')+(s.t>.5?T(300,120,'3! = 6',{m:24,k:VAK}):'');}}));

  X.lootjes=[3,5,4,1,2];
  zet('gp-lootjes',maak({naam:'Vijf vrienden geven cadeautjes; er ontstaan een kring van drie en een kring van twee',hoog:226,scenes:[
    ['Vijf vrienden trekken lootjes. Ieder geeft een cadeau aan één ander.',{n:0}],
    ['1 geeft aan 3. En 3 geeft aan 4.',{n:2}],
    ['4 geeft aan 1. De kring is rond: (1 3 4).',{n:3}],
    ['2 geeft aan 5, en 5 geeft aan 2. Dat is de kring (2 5).',{n:5}]],
  teken:s=>{const P={1:[104,46],3:[164,150],4:[44,150],2:[262,60],5:[262,156]},pa=[[1,3],[3,4],[4,1],[2,5],[5,2]];return pa.map(([a,b],i)=>{const u=klem(s.n-i);if(u<=.02)return '';const A=P[a],B=P[b],d=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/d,(B[1]-A[1])/d],z=i>2?14:0,w=30,l=w+(d-2*w)*u,k=i>2?BRUIN:VAK,q=[A[0]+e[0]*l+e[1]*z,A[1]+e[1]*l-e[0]*z];return pijl(A[0]+e[0]*w+e[1]*z,A[1]+e[1]*w-e[0]*z,q[0],q[1],{k,d:3.5})+(u<.98?R(q[0]-9,q[1]-9,18,18,{k:3})+L(q[0],q[1]-9,q[0],q[1]+9,{d:2}):'');}).join('')+[1,2,3,4,5].map(i=>mens(P[i][0],P[i][1]+16,i===2||i===5?2:1)+T(P[i][0],P[i][1]+36,i)).join('')+(s.n>2.9?T(104,214,'(1 3 4)',{m:20,k:VAK}):'')+(s.n>4.9?T(262,214,'(2 5)',{m:20,k:BRUIN}):'');}}));

  X.molens=[2,3,6];
  zet('gp-molens',maak({naam:'Twee draaimolens met 2 en 3 plaatsen schuiven samen steeds een plaats door',hoog:226,scenes:[
    ['Twee draaimolens: één met 2 plaatsen en één met 3. De roze stoelen staan bovenaan.',{t:0}],
    ['Elke beurt schuiven beide één plaats door. Na 2 beurten is alleen de linker terug.',{t:2}],
    ['Na 3 beurten is alleen de rechter terug.',{t:3}],
    ['Na 6 beurten zijn ze voor het eerst samen terug. 6 is het kgv van 2 en 3.',{t:6}]],
  teken:s=>{const m=(x,n)=>C(x,104,62,{k:'licht'})+C(x,104,6,{k:INKT})+rij(n,i=>{const [a,b]=pk(x,104,62,90-(i+s.t)*360/n);return L(x,104,a,b,{k:GRIJS,d:2})+C(a,b,14,{k:i?'#fff':3});})+V([[x-7,14],[x+7,14],[x,26]],{k:BRUIN});return m(84,2)+m(276,3)+T(180,192,Math.round(s.t),{m:28,k:VAK})+T(180,214,Math.round(s.t)===1?'beurt':'beurten',{m:15})+T(84,208,Math.round(s.t)%2?'niet terug':'terug',{k:Math.round(s.t)%2?GRIJS:VAK})+T(276,208,Math.round(s.t)%3?'niet terug':'terug',{k:Math.round(s.t)%3?GRIJS:VAK});}}));

  X.kaarten={van:[1,2,3],naar:[3,1,2],wissels:2};
  zet('gp-kaarten',maak({naam:'Drie kaarten doorschuiven met twee verwisselingen',hoog:190,scenes:[
    ['Drie kaarten. Je wilt 1 naar plek 2, 2 naar plek 3, en 3 naar plek 1.',{u:0}],
    ['Verwissel de kaarten op plek 2 en 3.',{u:1}],
    ['Verwissel dan de kaarten op plek 1 en 2. Klaar!',{u:2}],
    ['Een kring van 3 kost dus 2 verwisselingen. Dat is even.',{t:1}]],
  teken:s=>{const x=i=>90+(i-1)*90,a=klem(s.u),b=klem(s.u-1),pos={1:[mix(1,2,b),b],2:[a<1?mix(2,3,a):3,a<1?a:0],3:[b>0?mix(2,1,b):mix(3,2,a),b>0?-b:-a]};return rij(3,i=>R(x(i+1)-24,46,48,60,{k:'licht',d:1.4,r:GRIJS})+T(x(i+1),136,`plek ${i+1}`,{m:15}))+[1,2,3].map(k=>{const [p,h]=pos[k],q=Math.abs(h);return kaart(x(p),76-Math.sign(h)*34*4*q*(1-q)*.55,k,[0,1,2,3][k]);}).join('')+T(180,176,s.t>.5?'2 verwisselingen: even':s.u>1.98?'2 verwisselingen':s.u>.98?'1 verwisseling':'',{m:18,k:VAK});}}));

  X.kluis={n:10,a:3,b:4,terug:7};
  zet('gp-kluis',maak({naam:'De draaiknop van een kluis met tien standen: optellen, niets doen en terugdraaien',hoog:226,scenes:[
    ['De knop van een kluis heeft 10 standen, van 0 tot en met 9. Draai 3 standen verder.',{h:3}],
    ['Draai er nog 4. Samen is dat 7. Weer een gewone stand: gesloten.',{h:7}],
    ['Doe even niets. De knop blijft op 7. Dat is het neutrale element.',{t:1}],
    ['Draai 7 standen terug. Je staat weer op 0. Dat is de inverse.',{h:0,t:0}]],
  teken:s=>C(130,114,92,{k:'#d5dbe5'})+rij(10,i=>{const [x,y]=pk(130,114,76,90-i*36);return T(x,y+6,i,{m:18});})+C(130,114,54,{k:'#fff',d:3})+(()=>{const [x,y]=pk(130,114,50,90-s.h*36),[a,b]=pk(130,114,12,90-s.h*36);return pijl(a,b,x,y,{k:VAK,d:7});})()+C(130,114,10,{k:INKT})+T(288,106,'stand',{k:BRUIN})+T(288,146,Math.round(s.h),{m:38,k:VAK})}));

  X.hek={n:6,a:2,b:3};
  zet('gp-hek',maak({naam:'De getallen 1 tot en met 5 staan binnen een hek; 2 keer 3 springt erbuiten',hoog:216,scenes:[
    ['Zet de getallen 1 tot en met 5 binnen een hek. Je vermenigvuldigt modulo 6.',{u:0}],
    ['4 · 5 = 20 en de rest is 2. Die staat binnen het hek. Goed.',{a:1}],
    ['2 · 3 = 6 en de rest is 0. Die staat er niet in!',{a:0,u:1}],
    ['Eén uitkomst buiten het hek is genoeg. De verzameling is niet gesloten.',{t:1}]],
  teken:s=>{const P=[[60,70],[120,124],[176,70],[62,150],[196,146]];return R(22,34,216,152,{k:'licht',d:3,r:BRUIN})+rij(9,i=>L(22+i*27,26,22+i*27,42,{k:BRUIN,d:4})+L(22+i*27,178,22+i*27,194,{k:BRUIN,d:4}))+P.map((p,i)=>nr(p,i+1,(s.a>.5&&i===1)||(s.u>.5&&(i===1||i===2))?2:'#fff',18)).join('')+(s.u>.02?nr([mix(148,300,s.u),mix(97,97,s.u)-40*4*s.u*(1-s.u)],0,3,18):'')+(s.a>.5?T(300,60,'20 → 2',{m:18,k:VAK}):'')+(s.t>.5?T(300,146,'erbuiten',{k:BRUIN}):'')+(s.u>.5?T(300,60,'6 → 0',{m:18,k:VAK}):'');}}));

  X.rijtje={rij:['r','r²','e','s₃','s₁','s₂']};
  zet('gp-rijtje',maak({naam:'De beweging r verschuift zes kaartjes naar zes verschillende vakken',hoog:222,scenes:[
    ['Leg de zes bewegingen van de driehoek op een rij.',{u:0}],
    ['Doe na elke beweging ook nog r. Elk kaartje verandert in een ander kaartje.',{u:1}],
    ['Er komen geen twee gelijke kaartjes. Want doe je r⁻¹, dan krijg je de oude rij terug.',{w:1}],
    ['Zes verschillende uitkomsten in zes vakken: elk element staat er precies één keer.',{t:1}]],
  teken:s=>{const N=['e','r','r²','s₁','s₂','s₃'],x=i=>40+i*56;return N.map((t,i)=>R(x(i)-22,22,44,40,{k:'licht'})+T(x(i),49,t,{m:18})+(s.u>.02?pijl(x(i),68,x(i),68+44*s.u,{k:VAK,d:3}):'')+(s.w>.02?pijl(x(i)+10,116,x(i)+10,116-46*s.w,{k:BRUIN,d:2.5}):'')+(s.u>.6?R(x(i)-22,122,44,40,{k:s.t>.5?2:'#fff',o:klem((s.u-.6)*2.5)})+T(x(i),149,X.rijtje.rij[i],{m:18,o:klem((s.u-.6)*2.5)}):'')).join('')+T(180,200,s.w>.5?'r heen, r⁻¹ terug':s.u>.5?'rij r van de tabel':'',{k:s.w>.5?BRUIN:VAK});}}));

  zet('gp-thee',maak({naam:'Suiker en melk in de thee mag in elke volgorde; een brief en een envelop niet',hoog:226,scenes:[
    ['Doe suiker in je thee en dan melk. Of eerst melk en dan suiker.',{a:1}],
    ['De thee wordt hetzelfde. Deze twee mag je omwisselen: a ∘ b = b ∘ a.',{g:1}],
    ['Doe een brief in een envelop en plak hem dicht. Dat gaat goed.',{b:1}],
    ['Plak je hem eerst dicht, dan past de brief er niet meer in. Omwisselen mag hier niet.',{c:1}]],
  teken:s=>{const kop=(x,t1,t2)=>`<path d="M${x-28} 48H${x+28}L${x+22} 92H${x-22}Z" fill="#c98a4a" stroke="${INKT}" stroke-width="2.5"/>`+boog(x+30,66,11,-80,90,{d:3})+T(x-14,30-(1-klem(s.a))*12,t1,{m:14})+T(x+4,116,t2,{m:15});
    const env=(x,o,dicht,in_)=>o>.02?`<g opacity="${klem(o).toFixed(2)}">${in_?R(x-26,168-44*(1-klem(o)),52,32,{k:'#fff'}):R(x-26,128,52,30,{k:'#fff'})}${R(x-36,164,72,40,{k:'licht'})}${V(dicht?[[x-36,164],[x+36,164],[x,188]]:[[x-36,164],[x+36,164],[x,142]],{k:2})}</g>`:'';
    return kop(70,'suiker','dan melk')+kop(270,'melk','dan suiker')+(s.g>0?T(172,80,'=',{m:34,k:VAK,o:s.g}):'')+(s.b>.02?env(70,s.b,true,true)+T(134,192,'✓',{m:24,k:VAK,o:s.b}):'')+(s.c>.02?env(270,s.c,true,false)+T(334,192,'✗',{m:24,k:BRUIN,o:s.c})+T(172,192,'≠',{m:34,k:BRUIN,o:s.c}):'');}}));

  X.tuin={n:6,goed:[0,3],fout:[0,1,2]};
  zet('gp-tuin',maak({naam:'Een kikker op een klok met zes stenen blijft bij 0 en 3, maar ontsnapt uit 0, 1 en 2',hoog:236,scenes:[
    ['Zes stenen in een kring: ℤ₆. Neem het deel {0, 3}.',{u:0,k:1}],
    ['De kikker springt 3 verder. Van 0 naar 3, en dan weer naar 0. Hij blijft op de gekleurde stenen.',{u:2}],
    ['Neem nu het deel {0, 1, 2}.',{k:2}],
    ['Spring vanaf 2 nog 1 verder: 3. Die steen hoort er niet bij. Dus dit is geen ondergroep.',{v:1}]],
  teken:(s,f)=>{const P=i=>pk(150,130,80,90-i*60),aan=f<2?X.tuin.goed:X.tuin.fout,A=f<2?(s.u<=1?[0,3,s.u]:[3,0,s.u-1]):[2,3,s.v||0],a=P(A[0]),b=P(A[1]),u=klem(A[2]),x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)-34*4*u*(1-u);return rij(6,i=>{const p=P(i);return C(p[0],p[1],22,{k:aan.includes(i)?2:'#fff',d:aan.includes(i)?3.5:1.6})+T(p[0],p[1]+7,i,{m:20});})+`<g>${C(x+21,y-19,9,{k:1})}${C(x+16,y-28,3.5,{k:'#fff',d:1.5})}${C(x+26,y-28,3.5,{k:'#fff',d:1.5})}</g>`+T(302,112,f<2?'{0, 3}':'{0, 1, 2}',{m:20,k:VAK})+(f===1&&s.u>1.9?T(302,140,'✓ blijft',{m:18}):'')+(f===3&&s.v>.9?T(302,140,'✗ eruit',{m:18,k:BRUIN}):'');}}));

  X.eieren={n:12,H:4,dozen:3};
  zet('gp-eieren',maak({naam:'Twaalf eieren verdeeld over dozen van vier',hoog:216,scenes:[
    ['Een groep met 12 elementen: 12 eieren. H is een doosje met 4 eieren.',{n:1}],
    ['Pak een ei dat nog los ligt. Schuif H daarheen: weer 4 eieren in een doosje.',{n:2}],
    ['Nog een ei los? Weer een doosje van 4. Er past nooit een ei in twee doosjes.',{n:3}],
    ['Alles is op en niets blijft over: 3 doosjes van 4 is 12.',{t:1}]],
  teken:s=>rij(3,d=>{const x=22+d*112,o=klem(s.n-d);return (o>.02?R(x,34,98,98,{k:d+1,o})+R(x+6,40,86,86,{k:'#fff',o:o*.55,r:false}):'')+rij(4,i=>{const X=x+27+(i%2)*44,Y=61+Math.floor(i/2)*44,l=1-o;return `<ellipse cx="${(X+l*((i%2)*14-7)).toFixed(1)}" cy="${(Y+l*30).toFixed(1)}" rx="13" ry="17" fill="#fdf0dc" stroke="${INKT}" stroke-width="2"/>`;})+(o>.9?T(x+49,158,['H','a ∘ H','b ∘ H'][d],{m:18}):'');})+(s.t>.5?T(180,198,'3 · 4 = 12',{m:22,k:VAK}):'')}));

  X.reep={n:10,goed:5,fout:4,rest:2};
  zet('gp-reep',maak({naam:'Een reep van tien blokjes in stukken van vijf en in stukken van vier',hoog:226,scenes:[
    ['Een groep met 10 elementen is een reep van 10 blokjes.',{a:0,b:0}],
    ['Breek stukken van 5. Dat gaat precies: 2 stukken.',{a:1}],
    ['Breek stukken van 4. Na 2 stukken blijven er 2 blokjes over.',{b:1}],
    ['Nevenklassen verdelen alles zonder rest. Een ondergroep van 4 kan dus niet.',{t:1}]],
  teken:s=>{const e=28,reep=(y,k,g,rest)=>rij(10,i=>{const q=Math.floor(i/k),x=22+i*e+q*14*klem(g);return R(x,y,e,38,{k:rest&&g>.5&&i>=8?3:'#b98a5a'})+R(x+6,y+7,e-12,24,{k:'none',d:1.2});});return T(180,24,'stukken van 5',{o:.3+.7*s.a})+reep(34,5,s.a)+(s.a>.9?T(180,98,'✓ past',{m:18,k:VAK}):'')+T(180,128,'stukken van 4',{o:.3+.7*s.b})+reep(138,4,s.b,true)+(s.b>.9?T(180,204,s.t>.5?'✗ orde 4 kan niet':'✗ 2 blijven over',{m:18,k:BRUIN}):'');}}));

  X.vol={drie:8,plek:6};
  zet('gp-vol',maak({naam:'Acht driekringen passen niet in een doos met zes vakken',hoog:226,scenes:[
    ['Stel dat er een ondergroep van orde 6 is: een doos met 6 vakken.',{n:0}],
    ['Je kunt laten zien dat elke kring van 3 er dan in moet. A₄ heeft er 8.',{n:0,w:1}],
    ['Leg ze erin. Na 6 is de doos vol.',{n:6}],
    ['Er blijven er 2 over, en e moet er ook nog bij. Dus zo’n ondergroep bestaat niet.',{t:1}]],
  teken:s=>{const K=['(1 2 3)','(1 3 2)','(1 2 4)','(1 4 2)','(1 3 4)','(1 4 3)','(2 3 4)','(2 4 3)'];return R(24,112,312,86,{k:'licht',d:3})+rij(6,i=>R(30+(i%3)*102,118+Math.floor(i/3)*38,96,34,{k:'#fff',d:1.4}))+K.map((t,i)=>{const u=glad(klem(s.n-i)),x=mix(48+(i%4)*88,78+(i%3)*102,u),y=mix(30+Math.floor(i/4)*42,135+Math.floor(i/3)*38,u);return `<g opacity="${klem(s.w===undefined?0:s.w).toFixed(2)}">${R(x-38,y-15,76,30,{k:s.t>.5&&i>5?3:1})}${T(x,y+6,t,{m:16})}</g>`;}).join('')+(s.t>.5?T(130,52,'2 over',{m:20,k:BRUIN}):'');}}));

  X.as={hoekOpPlek1:3};
  zet('gp-as',maak({naam:'De spiegelas door plek 1 blijft liggen terwijl de driehoek draait',hoog:236,scenes:[
    ['Leg een driehoek op een vel papier. Teken de as s₁ op het papier, door plek 1.',{h:0,f:0}],
    ['Draai de driehoek 120°. De lijn staat op het papier. Die draait niet mee.',{h:120}],
    ['Op plek 1 ligt nu hoek 3. Spiegel in de lijn op het papier: hoek 3 blijft, hoek 1 en 2 wisselen.',{f:1}]],
  teken:s=>{const c=Math.cos(Math.PI*s.f),p=hoek(3,180,136,84,s.h).map(([x,y])=>[180+(x-180)*c,y]);return R(40,8,280,220,{k:'#fffdf5',d:1.4,r:GRIJS})+V(p,{k:c<0?'#fbe3b5':'#c9d8fa'})+L(180,14,180,222,{s:1,k:BRUIN,d:3.5})+T(200,218,'s₁',{k:BRUIN,a:'start'})+R(190,18,62,22,{k:'#fff',d:1.2,r:GRIJS})+T(221,35,'plek 1',{m:15})+p.map((q,i)=>nr(q,i+1)).join('');}}));
  return X;
})();

const an=k=>`<div data-uh-anim="${k}"></div>`;
const HULP={
  'gp-symmetrie':{
    snap:`<p>Denk aan een <b>koekje</b> dat terug moet in zijn vormpje. Elke manier waarop het past, is een symmetrie.</p>${an('gp-koekje')}<p>Je kijkt alleen naar begin en eind. De weg ertussen telt niet. 480° draaien is dus hetzelfde als 120° draaien.</p>`,
    meer:`<p>Een cirkel heeft <b>oneindig veel</b> symmetrieën: elke draaiing past. Een behangpatroon dat eindeloos doorgaat, kun je ook verschuiven. Voor zulke patronen bestaan precies 17 soorten symmetrie. In het Alhambra in Granada zijn heel veel van die soorten te vinden.</p>`},
  'gp-tellen':{
    snap:`<p>Waarom zijn het er bij een vierkant 8 en niet meer? Kies plekken voor de <b>hoeken</b>.</p>${an('gp-keuzes')}<p>Bij een zeshoek gaat het net zo: 6 plekken voor hoek 1, en dan 2 kanten. Samen 12.</p>`,
    meer:`<p>De groep van een regelmatige n-hoek heet <b>Dₙ</b>, de <b>diëdergroep</b>. Hij heeft 2n elementen. Pas op: sommige boeken schrijven D₂ₙ voor dezelfde groep.</p><p>Bij een oneven n loopt elke as door een hoekpunt en het midden van de overliggende zijde. Bij een even n gaat de helft door twee hoekpunten en de andere helft door twee middens. Een sneeuwvlok heeft vaak ongeveer de symmetrie van D₆.</p>`,
    voorkennis:[{naar:'vlakke-figuren.html',tekst:'Vlakke figuren',waarom:'Daar staan de namen en eigenschappen van figuren.'}]},
  'gp-na':{
    snap:`<p>Doe dezelfde twee bewegingen in de <b>andere volgorde</b> en vergelijk.</p>${an('gp-volgorde')}<p>Tip: volg twee hoeken, dan weet je alles. Bij r ∘ s₁ gaat hoek 1 eerst nergens heen (hij ligt op de as) en dan naar plek 2. Hoek 2 gaat naar plek 3 en dan naar plek 1.</p>`,
    meer:`<p>Waarom van rechts naar links? Het komt van functies. Bij f(g(x)) werk je van binnen naar buiten: eerst g, dan f. Een beweging is ook een functie: je stopt er een plek in en er komt een plek uit.</p><p>Een handige regel: twee spiegelingen na elkaar geven altijd een <b>draaiing</b>. De hoek is twee keer de hoek tussen de assen. Twee keer dezelfde as geeft dus 0°, niets doen.</p>`,
    voorkennis:[{stap:'gp-symmetrie',tekst:'Stap: Wat is een symmetrie?',waarom:'Daar staat welke bewegingen meetellen.'}]},
  'gp-tweeregel':{
    snap:`<p>Zie een permutatie als een <b>stoelendans</b> waarbij niemand afvalt.</p>${an('gp-stoelen')}<p>In een tabel staat boven de oude stoel en onder de nieuwe: 1, 2, 3, 4 boven en 3, 1, 4, 2 eronder.</p>`,
    meer:`<p>Een symmetrie is ook een permutatie: van de hoekpunten. Bij de driehoek is r hetzelfde als 1 → 2, 2 → 3, 3 → 1. De driehoek heeft 6 symmetrieën en er zijn ook precies 6 permutaties van drie dingen. Dat is dezelfde groep, met andere namen. Dat heet <b>isomorf</b>.</p><p>Bij het vierkant klopt dat niet: 8 symmetrieën, maar 24 permutaties. Je kunt daar niet twee hoeken naast elkaar verwisselen en de rest laten liggen.</p>`},
  'gp-samen':{
    snap:`<p>Volg een <b>knikker</b> door twee kasten met buizen.</p>${an('gp-knikker')}<p>Doe dit voor elke knikker. Wat er boven in gaat en onder uit komt, is de nieuwe permutatie.</p>`,
    meer:`<p>Met tabellen kan het ook. Hussel de kolommen van σ zo dat zijn bovenste rij gelijk is aan de onderste rij van τ. Lees dan alleen de bovenste rij van τ en de onderste rij van σ.</p><p>Haakjes maken niets uit: (ρ ∘ σ) ∘ τ = ρ ∘ (σ ∘ τ). Of je de eerste twee kasten aan elkaar plakt of de laatste twee, de knikker valt langs dezelfde weg. Daarom is samenstellen altijd <b>associatief</b>.</p>`,
    voorkennis:[{stap:'gp-tweeregel',tekst:'Stap: Dingen van plek wisselen',waarom:'Daar lees je één permutatie af.'}]},
  'gp-omkeren':{
    snap:`<p>Hoe maak je twee dingen na elkaar ongedaan? Denk aan je <b>sok en je schoen</b>.</p>${an('gp-schoenen')}<p>In tekens: (a ∘ b)⁻¹ = b⁻¹ ∘ a⁻¹. De volgorde draait om.</p>`,
    meer:`<p>In kringen is de inverse heel makkelijk: lees elke kring <b>achterstevoren</b>. De inverse van (1 5 4)(2 3) is (4 5 1)(3 2). Netjes opgeschreven: (1 4 5)(2 3).</p><p>Een verwisseling is zijn eigen inverse. Hetzelfde geldt voor een spiegeling.</p>`},
  'gp-faculteit':{
    snap:`<p>Tel het na met 3 <b>boeken</b> op een plank.</p>${an('gp-plank')}<p>Na elke keuze is er één boek minder over. Daarom vermenigvuldig je met een getal dat steeds 1 kleiner wordt.</p>`,
    meer:`<p>n! groeit enorm. 10! is al 3.628.800. Een stapel van 52 speelkaarten kan op 52! manieren liggen. Dat is een getal van 68 cijfers. Schud je goed, dan is jouw volgorde vrijwel zeker nog nooit voorgekomen.</p><p>Er geldt 0! = 1. Er is precies één manier om niets op een rij te zetten.</p>`},
  'gp-kring':{
    snap:`<p>Vijf vrienden trekken <b>lootjes</b>. Wie geeft aan wie?</p>${an('gp-lootjes')}<p>Je mag een kring overal beginnen. (1 3 4), (3 4 1) en (4 1 3) zijn dezelfde kring. (1 4 3) is een andere: die loopt de andere kant op.</p>`,
    meer:`<p>Bij twee kringen die elkaar niet raken, maakt de volgorde niet uit: (1 5 4)(2 3) = (2 3)(1 5 4). Ze werken op verschillende dingen.</p><p>Hebben kringen wel een getal gemeen, dan moet je ze echt samenstellen. (1 2) ∘ (2 3) = (1 2 3), maar (2 3) ∘ (1 2) = (1 3 2).</p>`},
  'gp-ordekring':{
    snap:`<p>Elke kring is een <b>draaimolen</b>. Per beurt schuift alles één plaats door.</p>${an('gp-molens')}<p>Alles staat pas weer goed als alle molens tegelijk terug zijn bij het begin.</p>`,
    meer:`<p>Bij 7 dingen is 12 de grootste orde die kan, met kringen van 4 en 3. Eén kring van 7 geeft maar orde 7. Bij 8 dingen is het 15, met kringen van 5 en 3.</p><p>Zo werkt een kaarttruc: schud je een spel van 52 kaarten 8 keer <b>perfect</b> (steeds precies om en om, met de bovenste kaart boven), dan ligt alles weer op zijn plek. Die schudbeweging heeft orde 8.</p>`,
    voorkennis:[{stap:'gp-kring',tekst:'Stap: Kringnotatie',waarom:'Je moet eerst de kringen vinden.'},{naar:'../rekenen/delers-veelvouden.html',tekst:'Delers en veelvouden',waarom:'Daar oefen je het kgv.'}]},
  'gp-even':{
    snap:`<p>Tel hoeveel keer je twee <b>kaarten</b> moet verwisselen.</p>${an('gp-kaarten')}<p>Een kring van 4 kost er 3, een kring van 5 kost er 4. Steeds één minder dan de lengte.</p>`,
    meer:`<p>Waarom kan een permutatie nooit even én oneven zijn? Teken draden en tel hoe vaak ze kruisen. Elke verwisseling verandert dat aantal met een <b>oneven</b> getal. Dus wisselt even en oneven elke keer.</p><p>Daarom is de beroemde schuifpuzzel met 15 blokjes niet op te lossen als alleen 14 en 15 verwisseld zijn. Dat is één verwisseling. Met het lege vak weer op zijn plek kun je alleen even permutaties maken. De even permutaties van n dingen vormen de groep <b>Aₙ</b>, met n!/2 elementen (vanaf n = 2).</p>`,
    voorkennis:[{stap:'gp-kring',tekst:'Stap: Kringnotatie',waarom:'Je telt per kring.'}]},
  'gp-regels':{
    snap:`<p>Draai aan de knop van een <b>kluis</b> en kijk welke regels je ziet.</p>${an('gp-kluis')}<p>Associatief gaat over haakjes. (3 + 4) + 2 en 3 + (4 + 2) zijn allebei 9. Bij aftrekken gaat dat mis: (9 − 4) − 2 = 3, maar 9 − (4 − 2) = 7.</p>`,
    meer:`<p>Er staat <b>niet</b> in de regels dat a ∘ b = b ∘ a. Dat hoeft dus niet.</p><p>Er kan maar één neutraal element zijn. Stel dat e en f allebei niets veranderen. Dan is e ∘ f = f, want e verandert niets. Maar ook e ∘ f = e, want f verandert niets. Dus e = f.</p><p>De Franse wiskundige Évariste Galois gebruikte groepen rond 1830 om te laten zien welke vergelijkingen je met wortels kunt oplossen. Hij was toen nog geen 21.</p>`,
    voorkennis:[{naar:'logica-bewijzen.html',tekst:'Logica en bewijzen',waarom:'Daar leer je hoe een korte redenering een bewijs wordt.'}]},
  'gp-resten':{
    snap:`<p>Reken het uit met een klok van 12 uur. Dat is ℤ₁₂, met 0 in plaats van 12.</p><ol><li>Het is 9 uur. Over 5 uur is het 2 uur: 9 + 5 = 14, rest 2.</li><li>0 uur erbij verandert niets: 0 is neutraal.</li><li>De inverse van 9 is 3: nog 3 uur en je bent rond.</li></ol><p>In ℤₙ is de inverse van a gelijk aan n − a. Alleen bij a = 0 niet: de inverse van 0 is 0 zelf.</p>`,
    meer:`<p>ℤₙ gedraagt zich precies als de <b>draaiingen</b> van een regelmatige n-hoek. Optellen van resten is hetzelfde als draaien na draaien. 2 in ℤ₇ hoort bij r² van een zevenhoek.</p><p>In getallen kun je draaien ook als vermenigvuldigen zien. De n oplossingen van zⁿ = 1 liggen als een regelmatige n-hoek op een cirkel en vormen met vermenigvuldigen dezelfde groep.</p>`,
    voorkennis:[{naar:'getaltheorie.html',tekst:'Getaltheorie',waarom:'Daar oefen je rekenen met resten.'}]},
  'gp-geengroep':{
    snap:`<p>Zet de verzameling binnen een <b>hek</b>. Kan een uitkomst ontsnappen?</p>${an('gp-hek')}<p>Zoek dus eerst een uitkomst die erbuiten valt. Vind je er geen? Controleer dan de andere regels.</p>`,
    meer:`<p>Is n geen priemgetal, dan kun je wel een groep redden. Neem alleen de getallen die relatief priem zijn met n. Bij n = 8 zijn dat 1, 3, 5 en 7. Met vermenigvuldigen modulo 8 is dat een groep. Elk element is daar zijn eigen inverse: 3 · 3 = 9 ≡ 1, 5 · 5 = 25 ≡ 1 en 7 · 7 = 49 ≡ 1.</p><p>Deze groep heeft dezelfde tabel als de symmetrieën van een rechthoek. Hij heet de <b>viergroep van Klein</b>.</p>`,
    voorkennis:[{naar:'getaltheorie.html',tekst:'Getaltheorie: de inverse',waarom:'Daar staat wanneer een getal een inverse modulo n heeft.'}]},
  'gp-tabel':{
    snap:`<p>Waarom staat elk element maar één keer in een rij? Kijk naar rij r van de driehoek.</p>${an('gp-rijtje')}<p>Aflezen: leg je linkerhand op de rij en je rechterhand op de kolom. Waar ze samenkomen, staat de uitkomst.</p>`,
    meer:`<p>Uit a ∘ x = a ∘ y volgt x = y: doe links aan beide kanten a⁻¹. Dit heet de <b>schrapwet</b>. Daarom kan geen element twee keer in een rij staan.</p><p>Andersom is niet elke tabel met deze sudokuregel een groep. Associativiteit zie je niet zo makkelijk aan een tabel. Tot en met 4 elementen gaat het wel altijd goed als er een neutraal element is. Bij 5 elementen kan het misgaan.</p>`},
  'gp-orde':{
    snap:`<p>Maak een rij en stop bij het neutrale element. Neem 3 in ℤ₁₂ (optellen modulo 12):</p><p class="uh-som">3, 6, 9, 0: orde 4</p><p>Je telt de 0 mee, want bij die stap ben je terug. Neem je 5 in ℤ₁₂, dan duurt het 12 stappen.</p><p>Het woord <b>orde</b> heeft twee betekenissen: bij een element het aantal herhalingen, bij een groep het aantal elementen.</p>`,
    meer:`<p>De twee betekenissen passen bij elkaar. De orde van a is precies het aantal elementen van de ondergroep ⟨a⟩.</p><p>In een oneindige groep kan een element <b>oneindige orde</b> hebben. Bij de gehele getallen met optellen kom je met 1, 2, 3, … nooit terug bij 0.</p>`},
  'gp-abels':{
    snap:`<p>Soms mag je twee handelingen omwisselen, soms niet.</p>${an('gp-thee')}<p>Eén paar dat niet klopt, is genoeg: dan is de groep niet abels. Eén paar dat wel klopt, is niet genoeg.</p>`,
    meer:`<p>Abels komt van de Noorse wiskundige <b>Niels Henrik Abel</b>. Elke cyclische groep is abels: alle elementen zijn herhalingen van één element, en aᵐ ∘ aᵏ = aᵏ ∘ aᵐ. Andersom hoeft niet: de symmetrieën van een rechthoek zijn abels, maar niet cyclisch.</p><p>De kleinste groep die niet abels is, heeft 6 elementen. Dat is de groep van de driehoek.</p>`},
  'gp-onder':{
    snap:`<p>Een ondergroep is een plek waar je <b>niet uit kunt</b> als je de elementen combineert.</p>${an('gp-tuin')}<p>Bij een eindige groep hoef je maar twee dingen te controleren: zit het neutrale element erin, en is het deel gesloten? De inversen komen dan vanzelf.</p>`,
    meer:`<p>Waarom komen de inversen vanzelf? Herhaal een element a. In een eindige groep kom je een keer bij e. De stap ervóór is de inverse van a. En die zat al in je deel, want het was gesloten.</p><p>Het vierkant heeft 10 ondergroepen: {e}, vijf met 2 elementen, drie met 4 elementen en de hele groep.</p>`,
    voorkennis:[{stap:'gp-regels',tekst:'Stap: Vier regels voor een groep',waarom:'Een ondergroep moet aan dezelfde regels voldoen.'}]},
  'gp-voortbrengen':{
    snap:`<p>Spring op een klok met 8 plekken en schrijf op waar je komt.</p><div class="tabelvak"><table><thead><tr><th>sprong</th><th>plekken</th><th>aantal</th></tr></thead><tbody><tr><td>2</td><td>2, 4, 6, 0</td><td>4</td></tr><tr><td>3</td><td>3, 6, 1, 4, 7, 2, 5, 0</td><td>8</td></tr><tr><td>4</td><td>4, 0</td><td>2</td></tr></tbody></table></div><p>3 komt overal: 3 is een voortbrenger van ℤ₈. Het aantal is n gedeeld door de ggd van de sprong en n.</p>`,
    meer:`<p>Je kunt ook met twee elementen beginnen. ⟨r, s₁⟩ is de hele groep van de driehoek: elke spiegeling is een draaiing na s₁. Meer dan twee heb je bij een regelmatige n-hoek nooit nodig.</p><p>De Rubiks kubus heeft 6 voortbrengers: een kwartslag van elk vlak. Daarmee maak je ruim 43 triljoen standen (43 met 18 nullen).</p>`,
    voorkennis:[{naar:'getaltheorie.html',tekst:'Getaltheorie: de restenklok',waarom:'Daar spring je zelf over een klok.'}]},
  'gp-alleonder':{
    snap:`<p>Schrijf bij elke deler de sprong op. Neem ℤ₁₀. De delers zijn 1, 2, 5 en 10.</p><div class="tabelvak"><table><thead><tr><th>elementen</th><th>sprong</th><th>ondergroep</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>{0}</td></tr><tr><td>2</td><td>5</td><td>{0, 5}</td></tr><tr><td>5</td><td>2</td><td>{0, 2, 4, 6, 8}</td></tr><tr><td>10</td><td>1</td><td>alles</td></tr></tbody></table></div><p>Vier delers, dus vier ondergroepen.</p>`,
    meer:`<p>Kan er geen andere ondergroep zijn? Neem in een ondergroep van ℤₙ het kleinste getal d groter dan 0. Elk ander getal in de ondergroep is een veelvoud van d. Anders zou de rest bij delen door d er ook in zitten, en die is kleiner dan d.</p><p>Is n een priemgetal, dan zijn er alleen {0} en de hele groep. Bij groepen die niet cyclisch zijn, kunnen er meer ondergroepen van dezelfde grootte zijn. De driehoek heeft er drie met 2 elementen.</p>`,
    voorkennis:[{naar:'../rekenen/delers-veelvouden.html',tekst:'Delers en veelvouden',waarom:'Daar vind je alle delers van een getal.'}]},
  'gp-neven':{
    snap:`<p>Verdeel de groep als <b>eieren</b> over doosjes.</p>${an('gp-eieren')}<p>Een nevenklasse hangt niet af van welk element je kiest. In ℤ₁₂ geven 1, 5 en 9 allemaal dezelfde nevenklasse {1, 5, 9}.</p>`,
    meer:`<p>Bij een groep die niet abels is, kan <b>a ∘ H</b> anders zijn dan <b>H ∘ a</b>. Bij de driehoek met H = {e, s₁} is r ∘ H = {r, s₃}, maar H ∘ r = {r, s₂}.</p><p>Zijn ze voor elke a wel gelijk, dan heet H een <b>normale</b> ondergroep. Dan kun je met de nevenklassen zelf rekenen en krijg je een nieuwe, kleinere groep. ℤₙ ontstaat zo uit de gehele getallen: de nevenklassen van de veelvouden van n. Je ziet het in de groepstabel bij Vrij proberen: de kleuren vormen dan nette blokken.</p>`,
    voorkennis:[{stap:'gp-onder',tekst:'Stap: Een groep in een groep',waarom:'Je hebt een ondergroep H nodig om mee te beginnen.'}]},
  'gp-lagrange':{
    snap:`<p>Breek een <b>reep</b> in gelijke stukken.</p>${an('gp-reep')}<p>Maak bij een groep dus eerst een lijst met delers. Alleen die getallen komen in aanmerking.</p><p>Een stuk dat niet past, kan geen ondergroep zijn.</p>`,
    meer:`<p>Het bewijs in het kort. Vermenigvuldigen met a heeft een inverse, dus a ∘ H heeft even veel elementen als H. Hebben a ∘ H en b ∘ H een element gemeen, dan zijn ze helemaal gelijk. En elk element g zit in g ∘ H. Dus de groep valt uiteen in stukken ter grootte van H.</p><p>Een mooi gevolg: heeft een groep een <b>priemgetal</b> als orde, dan is hij cyclisch. En de kleine stelling van Fermat is Lagrange voor de getallen 1 tot en met p − 1.</p>`,
    voorkennis:[{stap:'gp-neven',tekst:'Stap: Nevenklassen',waarom:'De stukken van de reep zijn de nevenklassen.'}]},
  'gp-a4':{
    snap:`<p>Waarom ontbreekt orde 6? Tel de kringen van 3 in A₄ en probeer ze in een <b>doos</b> te leggen.</p>${an('gp-vol')}<p>Waarom ze erin moeten, staat bij <i>Leg me meer uit</i>.</p>`,
    meer:`<p>Stel dat H orde 6 heeft. Dan zijn er 12 : 6 = 2 nevenklassen: H en de rest.</p><ol><li>Neem een g. Zit g in H, dan ook g².</li><li>Zit g niet in H, dan zijn H en g ∘ H de twee nevenklassen. Zou g² in g ∘ H zitten, dan zat g in H. Dat kan niet. Dus g² zit in H.</li><li>Elk kwadraat zit dus in H. Een kring van 3 is altijd een kwadraat: (1 2 3) = (1 3 2)².</li><li>A₄ heeft 8 kringen van 3. Die passen niet in 6 plekken. Tegenspraak.</li></ol><p>Voor een <b>priemgetal</b> gaat het wel altijd goed. Deelt een priemgetal p de orde, dan is er een element van orde p. Dat is de stelling van Cauchy.</p>`,
    voorkennis:[{stap:'gp-even',tekst:'Stap: Even en oneven',waarom:'A₄ bestaat uit de even permutaties.'}]},
  'gp-f-volgorde':{geen:'fout en goed staan naast elkaar; de hulp staat bij Twee bewegingen na elkaar'},
  'gp-f-as':{
    snap:`<p>Teken de as op het <b>papier</b>, niet op de driehoek.</p>${an('gp-as')}<p>Draait de driehoek, dan draait de as niet mee. De as blijft dus gewoon liggen waar hij lag.</p>`,
    meer:`<p>Wat gebeurt er als de assen wél meedraaien? Dan krijg je precies de omgekeerde volgorde. Eerst r en dan spiegelen in de as die is meegedraaid, geeft r ∘ s₁ in plaats van s₁ ∘ r. Daarom moet je vooraf één afspraak kiezen en je daar aan houden.</p>`},
  'gp-f-orde':{geen:'fout en goed staan naast elkaar; de hulp staat bij Orde: wanneer is alles terug?'},
  'gp-f-even':{geen:'fout en goed staan naast elkaar; de hulp staat bij Even en oneven'},
  'gp-f-lagrange':{geen:'fout en goed staan naast elkaar; de hulp staat bij Andersom klopt het niet altijd'},
  vervolg:[
    {naar:'getaltheorie.html',tekst:'Getaltheorie',waarom:'Daar reken je verder met resten, inversen en de stelling van Euler.'},
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar is draaien hetzelfde als vermenigvuldigen met een complex getal.'},
    {naar:'logica-bewijzen.html',tekst:'Logica, verzamelingen en bewijzen',waarom:'Daar oefen je de bewijzen die je bij groepen nodig hebt.'}
  ]
};
/* Een kring breekt niet af aan het eind van een regel. */
const heleKring=t=>t&&t.replace(/\(\d(?: \d)+\)/g,k=>k.replace(/ /g,'\u00a0'));
Object.values(HULP).forEach(h=>{if(h.snap)h.snap=heleKring(h.snap);if(h.meer)h.meer=heleKring(h.meer);});
