/* Getaltheorie: hulpteksten bij de uitlegstappen (regels in LABSTIJL.md §7a), met animaties via WisBeeld.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. GTANIM geeft de getallen van de voorbeelden terug voor bronnen/tests/getaltheorie.test.mjs */
const GTANIM=(()=>{
  const {maak,zet,T,L,R,C,lijnpad,pijl,rij,pk,klem,glad,VAK,INKT,BRUIN}=WisBeeld,GRIJS='#8a94a6',X={};
  const plek=(i,n,r,x=180,y=112)=>[x+r*Math.sin(2*Math.PI*i/n),y-r*Math.cos(2*Math.PI*i/n)];
  const ring=(n,r,kl={},y=112,x=180)=>C(x,y,r,{k:'#fff',r:'#d5dbe5',d:3})+rij(n,i=>{const [a,b]=plek(i,n,r,x,y);return C(a,b,15,{k:kl[i]||'#fff',d:1.8})+T(a,b+6,i);});
  /* Pijl tussen twee plekken op de klok, u = hoe ver hij getekend is. */
  const sprong=(p,q,n,r,u,o={},y=112)=>{if(u<=.02)return '';const A=plek(p,n,r,180,y),B=plek(q,n,r,180,y),d=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/d,(B[1]-A[1])/d],a=16,b=16+(d-34)*u;return pijl(A[0]+e[0]*a,A[1]+e[1]*a,A[0]+e[0]*b,A[1]+e[1]*b,{k:VAK,d:3,...o});};
  const hup=(x1,x2,y,h,o={})=>lijnpad(Array.from({length:21},(_,i)=>{const u=i/20;return [x1+(x2-x1)*u,y-h*4*u*(1-u)];}),{d:3,k:VAK,...o});

  X.dozen={N:26,dozen:[16,8,4,2,1],vol:[1,1,0,1,0]};
  zet('gt-dozen',maak({naam:'26 knikkers gaan in dozen van 16, 8, 4, 2 en 1; alleen volle dozen tellen',hoog:236,scenes:[
    ['Je hebt 26 knikkers. Er zijn dozen voor 16, 8, 4, 2 en 1. Een doos moet precies vol.',{n:0}],
    ['De doos van 16 gaat vol. Er blijven 10 knikkers over.',{n:1}],
    ['De doos van 8 gaat ook vol. Nog 2 over. De doos van 4 blijft dus leeg.',{n:3}],
    ['De doos van 2 gaat vol. De doos van 1 blijft leeg. Vol is 1, leeg is 0: 11010.',{n:5}]],
  teken:(s,f)=>{const mid=[52,130,196,254,312],br=[4,4,2,2,1],yb=176;let k=0,uit='';X.dozen.dozen.forEach((d,j)=>{const b=br[j],h=Math.ceil(d/b);uit+=R(mid[j]-b*7-3,yb-h*14-3,b*14+6,h*14+6,{k:'#fff'})+T(mid[j],yb+24,d,{k:BRUIN});if(s.n>j+.9)uit+=T(mid[j],yb+50,X.dozen.vol[j],{m:22,k:VAK});
      if(X.dozen.vol[j])for(let i=0;i<d;i++,k++){const u=glad(klem(s.n-j)),x0=76+(k%13)*17.4,y0=20+Math.floor(k/13)*17,x1=mid[j]-b*7+7+(i%b)*14,y1=yb-7-Math.floor(i/b)*14;uit+=C(x0+(x1-x0)*u,y0+(y1-y0)*u,5.8,{k:1,d:1.2});}});return uit;}}));

  X.paren={N:13,rijen:[13,6,3,1]};
  zet('gt-paren',maak({naam:'13 stippen worden steeds in paren verdeeld; wat alleen blijft is de rest',hoog:226,scenes:[
    ['Leg 13 stippen neer. Maak er paren van. Er zijn 6 paren en 1 stip blijft alleen: rest 1.',{n:1}],
    ['Elk paar wordt één stip in de volgende rij. 6 stippen: 3 paren, rest 0.',{n:2}],
    ['3 stippen: 1 paar, rest 1. En 1 stip: geen paar, rest 1.',{n:4}],
    ['Lees de resten van onder naar boven: 1101. Elke rij hoger telt 2 keer minder zwaar.',{t:1}]],
  teken:s=>rij(4,i=>{const n=X.paren.rijen[i],o=klem(s.n-i),y=36+i*48;if(o<=0)return '';const par=Math.floor(n/2);return rij(par,j=>R(18+j*38,y-13,35,26,{k:'licht',d:1.4,o}))+rij(n,j=>{const x=j<2*par?27+Math.floor(j/2)*38+(j%2)*17:27+par*38;return C(x,y,7,{k:j<2*par?1:2,d:1.4,o});})+T(300,y+7,n%2,{m:22,k:BRUIN,o});})+(s.t>0?pijl(334,196,334,196-168*klem(s.t),{d:4}):'')}));

  X.lampen=[[0,'0'],[5,'5'],[10,'A'],[15,'F']];
  zet('gt-lampen4',maak({naam:'Vier schakelaars met waarde 8, 4, 2 en 1 maken samen 0 tot en met 15',hoog:190,scenes:[
    ['Neem vier lampen met waarde 8, 4, 2 en 1. Alles uit is 0.',{a:0,b:0,c:0,d:0}],
    ['Doe 4 en 1 aan. Samen 5.',{b:1,d:1}],
    ['Doe 8 en 2 aan. Samen 10. Daar is één teken voor: A.',{a:1,b:0,c:1,d:0}],
    ['Alles aan is 15, dus F. Vier lampen hebben zestien standen: precies de zestien hexcijfers.',{b:1,d:1}]],
  teken:(s,f,u)=>[s.a,s.b,s.c,s.d].map((v,i)=>{const x=50+i*58;return C(x,64,22,{k:'#fff'})+C(x,64,22,{k:2,o:v})+R(x-9,86,18,14,{k:'grijs'})+T(x,130,[8,4,2,1][i],{k:BRUIN,m:18})+T(x,160,v>.5?1:0,{m:20});}).join('')+(u>.98?T(312,74,X.lampen[f][1],{m:44,k:VAK})+T(312,112,`samen ${X.lampen[f][0]}`):'')}));

  X.wikkel=[14,4,2];
  zet('gt-wikkel',maak({naam:'Een touw van 14 stappen wordt om een klok met vier plekken gewikkeld',hoog:236,scenes:[
    ['Neem een touw van 14 stappen en een klok met 4 plekken. Begin bij 0.',{p:.01}],
    ['Wikkel 4 stappen. Je hebt een rondje en je staat weer op 0.',{p:4}],
    ['Na 12 stappen heb je 3 rondjes. Weer op 0. Die rondjes tellen niet mee.',{p:12}],
    ['Er zijn nog 2 stappen over. Je eindigt op 2. Dus 14 mod 4 = 2.',{p:14}]],
  teken:s=>ring(4,88,{0:'#e1edf9',...(s.p>13.9?{2:'#f4b03c'}:{})},116,136)+lijnpad(Array.from({length:Math.max(2,Math.ceil(s.p*8))},(_,i)=>{const q=s.p*i/(Math.max(2,Math.ceil(s.p*8))-1);return plek(q,4,66-q*3,136,116);}),{k:BRUIN,d:4})+T(296,104,Math.round(s.p),{m:34,k:VAK})+T(296,130,'stappen')+T(296,164,`rondjes: ${Math.floor(s.p/4+.01)}`,{k:BRUIN})}));

  X.halte={a:-7,n:4,v:-8,r:1};
  zet('gt-halte',maak({naam:'Op een getallenlijn staan haltes bij de veelvouden van 4; min 7 ligt een stap rechts van min 8',hoog:170,scenes:[
    ['Zet bij elk veelvoud van 4 een halte. Zoek de rest van −7.',{n:0}],
    ['De halte links van −7 is −8. Niet −4: die ligt rechts.',{n:1}],
    ['Rijd van −8 vooruit naar −7. Dat is 1 stap. Dus −7 mod 4 = 1.',{n:2}]],
  teken:s=>{const x=v=>322+v*24;return L(14,100,350,100)+rij(14,i=>{const v=i-12;return L(x(v),94,x(v),106,{d:v%4===0?4:1.6})+(v%4===0?T(x(v),130,String(v).replace('-','−')):'');})+[-12,-8,-4,0].map(v=>L(x(v),94,x(v),64,{d:3,k:GRIJS})+R(x(v)-11,48,22,18,{k:v===-8&&s.n>.5?2:'grijs',d:1.5})).join('')+C(x(-7),100,7,{k:1})+T(x(-7)+4,154,'−7',{k:VAK,m:18})+(s.n>1?hup(x(-8),x(-8)+24*klem(s.n-1),88,14,{k:BRUIN,d:4})+T(x(-7)+20,82,'+1',{k:BRUIN,m:18,o:klem(s.n-1)}):'');}}));

  X.vlak=[13,12,5,3,2,1];
  zet('gt-vlak',maak({naam:'Een rechthoek van 13 bij 12; alles wat uit vijftallen bestaat valt weg, alleen een hoekje van 3 bij 2 blijft',hoog:226,scenes:[
    ['Reken 13 · 12 uit als oppervlakte: 13 breed en 12 hoog.',{n:0}],
    ['Verdeel in vijven: 13 = 5 + 5 + 3 en 12 = 5 + 5 + 2.',{n:1}],
    ['Elk blauw stuk is 5 breed of 5 hoog. Dat is een veelvoud van 5. Modulo 5 telt het als 0.',{n:2}],
    ['Alleen het hoekje van 3 bij 2 blijft over: 6. En 6 mod 5 = 1. Dus 13 · 12 ≡ 1.',{n:3}]],
  teken:s=>{const e=14,x0=40,y0=30,xs=[0,5,10,13],ys=[0,5,10,12];let t='';for(let i=0;i<3;i++)for(let j=0;j<3;j++){const h=i===2&&j===2;t+=R(x0+xs[i]*e,y0+ys[j]*e,(xs[i+1]-xs[i])*e,(ys[j+1]-ys[j])*e,{k:h?(s.n>1.5?2:'#fff'):(s.n>1.5?1:'#fff'),r:s.n>.5?INKT:false,d:1.6,o:h?1:1-.75*klem(s.n-2)});}
    return t+R(x0,y0,13*e,12*e,{k:'none'})+(s.n<.5?T(x0+91,20,'13')+T(x0-16,y0+90,'12'):xs.slice(1).map((b,i)=>T(x0+(b+xs[i])/2*e,20,b-xs[i])).join('')+ys.slice(1).map((b,i)=>T(x0-14,y0+(b+ys[i])/2*e+6,b-ys[i])).join(''))+(s.n>2.9?T(294,110,'3 · 2 = 6',{m:20,k:BRUIN})+T(294,140,'6 mod 5 = 1',{m:18,k:VAK}):'');}}));

  X.lift=[1,2,4,8,16];
  zet('gt-lift',maak({naam:'Van exponent 1 naar 16 met kleine stapjes of met verdubbelen',hoog:190,scenes:[
    ['Je wilt van 2¹ naar 2¹⁶. Steeds keer 2 kost 15 stapjes.',{a:1,b:0}],
    ['Kwadrateren verdubbelt de exponent. Van 1 naar 2, naar 4, naar 8, naar 16.',{b:4}],
    ['Dat zijn maar 4 sprongen. Bij exponent 1024 zijn het er 10 in plaats van 1023.',{t:1}]],
  teken:s=>{const x=e=>10+e*20,y=118;return L(x(1),y,x(16),y,{d:2,k:GRIJS})+rij(16,i=>C(x(i+1),y,3.5,{k:'#fff',d:1.4}))+(s.b<.1?rij(15,i=>hup(x(i+1),x(i+2),y-4,9,{k:GRIJS,d:2})):'')+X.lift.map(e=>T(x(e),y+26,e)).join('')+rij(4,i=>{const u=klem(s.b-i),A=x(X.lift[i]),B=x(X.lift[i+1]);return u>0?hup(A,A+(B-A)*u,y-4,14+i*16,{d:3.5}):'';})+T(180,178,'exponent',{k:BRUIN});}}));

  X.tegels=[20,12,4];
  zet('gt-tegels',maak({naam:'Een vloer van 20 bij 12 krijgt steeds de grootste vierkante tegels; daarna past de kleinste tegel overal',hoog:226,scenes:[
    ['Een vloer is 20 bij 12. Leg de grootste vierkante tegel die past: 12 bij 12.',{n:1}],
    ['Er blijft een strook van 8 bij 12 over. Daar past een tegel van 8 bij 8 in.',{n:2}],
    ['Nog een strook van 8 bij 4. Daar passen precies twee tegels van 4 bij 4 in. Klaar.',{n:3}],
    ['Met tegels van 4 kun je nu ook de hele vloer leggen: 5 naast elkaar, 3 rijen. 4 is de ggd.',{t:1}]],
  teken:s=>{const e=14,x=44,y=30,t=(a,b,z,k,o)=>o>0?R(x+a*e,y+b*e,z*e,z*e,{k,o})+(s.t>.1?'':T(x+(a+z/2)*e,y+(b+z/2)*e+7,z,{m:20,o})):'';return R(x,y,280,168,{k:'#fff',d:3})+t(0,0,12,1,klem(s.n))+t(12,0,8,2,klem(s.n-1))+t(12,8,4,3,klem(s.n-2))+t(16,8,4,3,klem(s.n-2))+(s.t>0?rij(15,i=>R(x+(i%5)*56,y+Math.floor(i/5)*56,56,56,{k:3,o:s.t})+T(x+(i%5)*56+28,y+Math.floor(i/5)*56+34,4,{o:s.t})):'')+T(x+140,22,'20')+T(x-16,y+90,'12');}}));

  X.stok={a:20,b:12,r:8,d:4};
  zet('gt-stok',maak({naam:'Een meetstok van 4 past precies in 20, in 12 en dus ook in het verschil 8',hoog:206,scenes:[
    ['Leg een lat van 20 neer. Een stok van 4 past er precies 5 keer in.',{n:1}],
    ['Leg er een lat van 12 onder. De stok past er 3 keer in.',{n:2}],
    ['Het stuk dat overblijft is 8. De stok past daar ook precies in: 5 − 3 = 2 keer.',{n:3}],
    ['Wat in allebei past, past dus ook in de rest. Daarom mag je verder met 12 en 8.',{t:1}]],
  teken:s=>{const e=15.5,b=(x,y,n,k,o)=>o>0?rij(n,i=>R(x+i*4*e,y,4*e,34,{k,o})):'';return T(12,20,'20',{a:'start'})+b(12,28,5,1,klem(s.n))+(s.n>1?T(12,86,'12',{a:'start',o:s.n-1}):'')+b(12,94,3,2,klem(s.n-1))+(s.n>2?L(12+12*e,64,12+12*e,140,{s:1,k:GRIJS,o:s.n-2})+T(12+16*e,86,'rest 8',{o:s.n-2}):'')+b(12+12*e,94,2,3,klem(s.n-2))+(s.t>.5?T(180,178,'ggd(20, 12) = ggd(12, 8)',{m:20,k:VAK}):'');}}));

  X.knipper=[4,6,12];
  zet('gt-knipper',maak({naam:'Lamp A knippert elke 4 seconden, lamp B elke 6; na 12 seconden knipperen ze weer samen',hoog:190,scenes:[
    ['Lamp A knippert elke 4 seconden, lamp B elke 6. Nu knipperen ze samen.',{t:0}],
    ['A knippert bij 4 en bij 8. B knippert bij 6. Niet tegelijk.',{t:8}],
    ['Bij 12 knipperen ze weer samen. 12 is het kgv van 4 en 6.',{t:12}]],
  teken:s=>{const x=t=>64+t*21.5,lijn=(y,st,k,n)=>T(18,y+6,n,{m:20,k:VAK})+L(x(0),y,x(12),y,{k:GRIJS,d:2})+rij(12/st+1,i=>{const aan=s.t>=i*st-.05,nu=Math.abs(s.t-i*st)<.12;return C(x(i*st),y,nu?15:9,{k:aan?k:'#fff'});});return lijn(44,4,1,'A')+lijn(100,6,2,'B')+L(x(s.t),20,x(s.t),128,{k:BRUIN,s:1})+[0,4,6,8,12].map(t=>T(x(t),158,t)).join('')+T(34,182,'seconden',{a:'start',k:BRUIN});}}));

  X.even={vooruit:6,terug:4,pad:[0,6,2,8,4,10]};
  zet('gt-even',maak({naam:'Een kikker springt 6 vooruit of 4 terug en komt alleen op even getallen',hoog:186,scenes:[
    ['Een kikker mag 6 vooruit of 4 terug. Hij begint op 0.',{n:0}],
    ['6 vooruit, 4 terug. Hij staat op 2.',{n:2}],
    ['Nog een paar sprongen: 8, 4, 10. Steeds een even getal.',{n:5}],
    ['Op 7 of 9 komt hij nooit. 6 en 4 zijn allebei even. Alleen veelvouden van ggd 2 lukken.',{t:1}]],
  teken:s=>{const x=v=>24+v*31,y=112,P=X.even.pad;let kx=x(0),ky=y;const t=rij(5,i=>{const u=klem(s.n-i);if(u<=0)return '';const h=i%2?22:44;kx=x(P[i])+(x(P[i+1])-x(P[i]))*u;ky=y-h*4*u*(1-u);const p=[];for(let q=0;q<=20;q++){const v=u*q/20;p.push([x(P[i])+(x(P[i+1])-x(P[i]))*v,y-14-h*4*v*(1-v)]);}return lijnpad(p,{k:i%2?BRUIN:VAK,d:2.5,s:i%2});});
    return L(x(0),y,x(10),y,{k:GRIJS})+rij(11,i=>C(x(i),y,11,{k:s.t>.5&&i%2?3:P.slice(0,Math.floor(s.n+.02)+1).includes(i)?1:'#fff',d:1.6})+T(x(i),y+36,i)+(s.t>.5&&i%2?T(x(i),y+6,'✗',{m:15}):''))+t+C(kx,ky-1,7,{k:2,d:2})+C(kx-4.5,ky-8,3,{k:2,d:1.5})+C(kx+4.5,ky-8,3,{k:2,d:1.5});}}));

  X.balk={a:20,b:12,g:4,x:-1,y:2};
  zet('gt-balk',maak({naam:'Twee latten van 12 naast een lat van 20 steken 4 uit',hoog:190,scenes:[
    ['Je wilt 4 maken met latten van 20 en van 12. Leg eerst een lat van 20.',{n:1}],
    ['Leg er twee latten van 12 onder. Samen 24.',{n:3}],
    ['Ze steken 4 uit. Dus 4 = 2 · 12 − 1 · 20. Dat is de ggd, gemaakt met 20 en 12.',{t:1}]],
  teken:s=>{const e=14,x=12;return R(x,24,20*e,38,{k:1})+T(x+10*e,50,'20',{m:20})+[0,1].map(i=>klem(s.n-1-i)>0?R(x+i*12*e,76,12*e,38,{k:2,o:klem(s.n-1-i)})+T(x+(i*12+(i?4:6))*e,102,'12',{m:20,o:klem(s.n-1-i)}):'').join('')+(s.t>0?R(x+20*e,76,4*e,38,{k:3,o:s.t})+T(x+22*e,102,'4',{m:20,o:s.t})+L(x+20*e,18,x+20*e,124,{s:1,k:BRUIN})+T(180,162,'4 = 2 · 12 − 1 · 20',{m:20,k:VAK}):'');}}));

  X.ruil={a:2,b:5,c:21,van:[3,3],naar:[8,1]};
  zet('gt-ruil',maak({naam:'Twee munten van 5 worden geruild voor vijf munten van 2; het bedrag blijft gelijk',hoog:216,scenes:[
    ['Je legt 21 neer met 3 munten van 2 en 3 munten van 5.',{u:0}],
    ['Ruil 2 munten van 5 voor 5 munten van 2. Dat is allebei 10.',{u:.5}],
    ['Nu heb je 8 munten van 2 en 1 munt van 5. Nog steeds 21.',{u:1}]],
  teken:s=>{const m=(x,y,r,t,k,o)=>o>.02?C(x,y,r,{k,o})+T(x,y+6,t,{m:18,o}):'';const weg=klem(1-2*s.u),er=klem(2*s.u-1);return rij(3,i=>m(34+i*40,50,17,2,1,1))+rij(5,i=>m(154+i*40,50,17,2,1,er))+rij(1,i=>m(40,124,22,5,2,1))+rij(2,i=>m(92+i*52,124,22,5,2,weg))+(s.u>.35&&s.u<.65?T(250,96,'10 weg, 10 erbij',{k:BRUIN,m:18}):'')+(s.u<.02?T(180,190,'3 · 2 + 3 · 5 = 21',{m:20,k:VAK}):s.u>.98?T(180,190,'8 · 2 + 1 · 5 = 21',{m:20,k:VAK}):'');}}));

  X.terugweg={n:7,a:3,i:5,x:2,y:6};
  zet('gt-terugweg',maak({naam:'Keer 3 brengt je van 2 naar 6; keer 5 brengt je van 6 terug naar 2',hoog:240,scenes:[
    ['Een klok met 7 plekken. Je staat op 2.',{n:0}],
    ['Doe keer 3. Je komt op 6.',{n:1}],
    ['Hoe kom je terug? Doe keer 5: 5 · 6 = 30 en 30 mod 7 = 2. Je bent weer thuis.',{n:2}],
    ['Keer 3 en dan keer 5 is keer 15. En 15 mod 7 = 1: er verandert niets. 5 is dus de inverse van 3.',{t:1}]],
  teken:s=>{const b=(p,q,u,k,h)=>{if(u<=.02)return '';const A=plek(p,7,72,150,122),B=plek(q,7,72,150,122),pt=[];for(let i=0;i<=20;i++){const v=u*i/20;pt.push([A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v+h*4*v*(1-v)]);}const e=pt[20],d=pt[18];return lijnpad(pt.slice(0,20),{k,d:3.5})+(u>.95?pijl(...d,...e,{k,d:3.5}):'');};
    return ring(7,92,{2:'#f4b03c',...(s.n>.9?{6:'#7795e8'}:{})},122,150)+b(2,6,klem(s.n),VAK,-22)+b(6,2,klem(s.n-1),BRUIN,22)+(s.n>.9?T(300,100,'· 3',{m:24,k:VAK}):'')+(s.n>1.9?T(300,140,'· 5',{m:24,k:BRUIN}):'')+(s.t>.5?T(300,180,'15 ≡ 1',{m:18}):'');}}));

  X.overslaan={n:12,a:4,doel:8,x:[2,5,8,11],nooit:6};
  zet('gt-overslaan',maak({naam:'Sprongen van 4 op een klok met 12 plekken komen alleen op 0, 4 en 8',hoog:232,scenes:[
    ['Spring met 4 over een klok met 12 plekken. 0, 4, 8 en weer 0.',{n:3}],
    ['Je wilt op 8 komen. Dat lukt na 2 sprongen. En na elk rondje van 3 sprongen weer: 2, 5, 8 en 11.',{d:1}],
    ['Wil je op 6 komen? Dat lukt nooit. Je springt er steeds overheen.',{d:2}]],
  teken:s=>ring(12,92,{0:'#e1edf9',...(s.d>.5?{8:'#f4b03c'}:{}),...(s.d>1.5?{6:'#e39bc4'}:{})},116)+[0,1,2].map(i=>sprong(i*4,(i*4+4)%12,12,92,klem(s.n-i),{},116)).join('')+(s.d>1.5?T(180,184,'nooit',{k:BRUIN}):s.d>.5?T(326,60,'4 keer',{k:BRUIN,m:18}):'')}));

  X.ritme={m:3,a:1,n:5,b:2,x:7,volgende:22};
  zet('gt-ritme',maak({naam:'Twee rijen stippen: elke 3 en elke 5; ze vallen samen bij 7 en bij 22',hoog:190,scenes:[
    ['Kleur de getallen met rest 1 bij delen door 3: 1, 4, 7, …',{a:23,b:0}],
    ['Kleur eronder de getallen met rest 2 bij delen door 5: 2, 7, 12, …',{b:23}],
    ['Bij 7 staan ze voor het eerst onder elkaar. 7 heeft allebei de resten.',{d:1}],
    ['Daarna gebeurt het pas 15 verder: bij 22. Want 3 · 5 = 15.',{d:2}]],
  teken:s=>{const x=v=>16+v*14.7;return (s.d>.5?R(x(7)-9,30,18,100,{k:'licht',d:2}):'')+(s.d>1.5?R(x(22)-9,30,18,100,{k:'licht',d:2})+pijl(x(7)+12,24,x(22)-4,24)+T(x(14.5),16,'+ 15',{k:BRUIN,m:15}):'')+rij(23,i=>C(x(i),54,6,{k:i%3===1&&s.a>i?1:'#fff',d:1.3})+C(x(i),104,6,{k:i%5===2&&s.b>i?2:'#fff',d:1.3}))+[1,4,7,22].map(v=>T(x(v),84,v,{m:14})).join('')+(s.b>1?[2,7,12,17,22].map(v=>T(x(v),152,v,{m:14})).join(''):'')+T(16,180,'boven: elke 3, onder: elke 5',{a:'start',k:BRUIN,m:15});}}));

  X.grotestap={x:7,stap:15,r:3,m:7,uit:52};
  zet('gt-grotestap',maak({naam:'Van 7 in stappen van 15 naar 52, het eerste getal met rest 3 bij delen door 7',hoog:180,scenes:[
    ['Je weet al: x is 7, 22, 37, … Elke stap is 15. Zoek rest 3 bij delen door 7.',{n:0}],
    ['7 heeft rest 0. 22 heeft rest 1. 37 heeft rest 2. Nog niet goed.',{n:2}],
    ['52 = 7 · 7 + 3. Rest 3. Gevonden! Alle drie de resten kloppen.',{n:3}]],
  teken:s=>{const x=i=>48+i*88,y=96;return L(20,y,344,y,{k:GRIJS})+rij(3,i=>{const u=klem(s.n-i);return u>0?hup(x(i),x(i)+88*u,y-18,32,{}):'';})+rij(4,i=>{const v=7+15*i,o=klem(s.n-i+1);return C(x(i),y,17,{k:o<.9?'#fff':i===3?2:'licht'})+(o>.9?T(x(i),y+6,v)+T(x(i),y+42,`rest ${v%7}`,{k:i===3?VAK:BRUIN}):'');});}}));

  X.kaarten={p:7,a:3,onder:[3,6,2,5,1,4]};
  zet('gt-kaarten',maak({naam:'De kaarten 1 tot en met 6 worden keer 3 gedaan en komen allemaal op een andere plek terug',hoog:226,scenes:[
    ['Leg de kaarten 1 tot en met 6 op een rij. Reken modulo 7.',{u:0}],
    ['Doe elke kaart keer 3 en leg hem op zijn nieuwe plek: 1 naar 3, 2 naar 6, 3 naar 2.',{u:1}],
    ['Elke plek is weer precies één keer gevuld. De kaarten zijn alleen geschud.',{t:1}],
    ['Boven en onder is het product gelijk. Maar onder zit zes keer een extra 3. Dus moet 3⁶ ≡ 1 zijn.',{t:2}]],
  teken:s=>{const x=v=>28+(v-1)*61,k=(v,X0,y,t,c)=>R(X0-19,y-24,38,48,{k:c,d:1.8})+T(X0,y+7,t,{m:22});return rij(6,i=>{const v=i+1,d=v*3%7;return L(x(v),66,x(v)+(x(d)-x(v))*s.u,66+86*s.u,{k:GRIJS,d:1.8,o:s.u});})+rij(6,i=>k(i+1,x(i+1),40,i+1,'licht'))+rij(6,i=>{const v=i+1,d=v*3%7;return s.u<.02?'':k(v,x(v)+(x(d)-x(v))*s.u,40+136*s.u,s.u>.95?d:v,s.t>.5?2:'#fff');});}}));

  X.rondje={a:2,n:5,k:14,waarden:[1,2,4,3],uit:4};
  zet('gt-rondje',maak({naam:'De machten van 2 modulo 5 lopen in een rondje van vier; na 14 stappen sta je op 4',hoog:226,scenes:[
    ['De machten van 2 modulo 5 zijn 1, 2, 4, 3 en dan weer 1. Een rondje van 4.',{k:0}],
    ['Je zoekt 2¹⁴. Loop 14 stappen. Na 12 stappen heb je 3 hele rondjes. Je staat weer op 1.',{k:12}],
    ['Nog 2 stappen: je staat op 4. Dus 2¹⁴ ≡ 2² = 4 (mod 5).',{k:14}]],
  teken:s=>{const y=112,x=130,p=plek(s.k,4,72,x,y);return C(x,y,72,{k:'#fff',r:'#d5dbe5',d:4})+X.rondje.waarden.map((w,i)=>{const [a,b]=plek(i,4,72,x,y);return C(a,b,20,{k:'licht'})+T(a,b+7,w,{m:20});}).join('')+C(...plek(s.k,4,72,x,y).map((v,i)=>[x,y][i]+(v-[x,y][i])*1.38),9,{k:2})+T(284,92,`stap ${Math.round(s.k)}`,{m:24,k:VAK})+T(284,124,`rondjes: ${Math.floor(s.k/4+.01)}`,{k:BRUIN,m:18});}}));

  X.streep={n:12,weg:[2,3],over:[1,5,7,11]};
  zet('gt-streep',maak({naam:'Uit de getallen 1 tot en met 12 worden de veelvouden van 2 en van 3 gestreept',hoog:210,scenes:[
    ['Schrijf 1 tot en met 12 op. 12 = 2 · 2 · 3.',{n:0}],
    ['Streep de veelvouden van 2 weg. Die delen een 2 met 12.',{n:1}],
    ['Streep ook de veelvouden van 3 weg. 6 en 12 waren al weg.',{n:2}],
    ['Er blijven vier getallen over: 1, 5, 7 en 11. Dus φ(12) = 4.',{n:3}]],
  teken:s=>rij(12,i=>{const v=i+1,x=36+(i%6)*57,y=48+Math.floor(i/6)*70,o=v%2===0?klem(s.n):v%3===0?klem(s.n-1):0,blijf=s.n>2.5&&!o;return R(x-22,y-22,44,44,{k:blijf?2:o>.5?'grijs':'#fff',d:blijf?3:1.6})+T(x,y+7,v,{m:20})+(o>0?L(x-19,y+19,x-19+38*o,y+19-38*o,{k:v%2===0?VAK:BRUIN,d:4}):'');})+(s.n>2.9?T(180,186,'φ(12) = 4',{m:22,k:VAK}):'')}));

  zet('gt-hangslot',maak({naam:'Iemand stuurt een open hangslot; de ander klikt het dicht op een kist; alleen de eigenaar heeft de sleutel',hoog:226,scenes:[
    ['Anna deelt open hangsloten uit. De sleutel houdt ze zelf.',{b:0,d:0,g:0}],
    ['Bram legt een brief in een kist en klikt het slot dicht. Daar heeft hij geen sleutel voor nodig.',{b:1,d:1}],
    ['De kist gaat naar Anna. Onderweg kan niemand hem openen, ook Bram niet meer.',{g:1}],
    ['Anna heeft de sleutel. Alleen zij opent de kist.',{d:0,s:1}]],
  teken:s=>{const kx=270-150*s.g,ky=120,sx=104+(kx-104)*s.b,sy=92+(ky+30-92)*s.b,op=1-klem(s.d);return WisBeeld.mens(44,72,1)+T(44,94,'Anna',{m:15})+WisBeeld.mens(318,72,2)+T(318,94,'Bram',{m:15})+(s.b>.02||s.g>.02||s.b===0?R(kx-36,ky,72,56,{k:'#e8d6b8'})+L(kx-36,ky+18,kx+36,ky+18,{d:2}):'')+lijnpad([[sx-8+op*0,sy],[sx-8,sy-13],[sx+8,sy-13],[sx+8,sy-op*7]],{d:3.5})+R(sx-12,sy,24,20,{k:2})+C(44+(kx-26-44)*klem(s.s||0),124+(ky+42-124)*klem(s.s||0),6,{k:1})+L(50+(kx-26-44)*klem(s.s||0),124+(ky+42-124)*klem(s.s||0),64+(kx-26-44)*klem(s.s||0),124+(ky+42-124)*klem(s.s||0),{d:4})+T(180,210,s.d>.9&&s.g>.9?'dicht: iedereen mag hem zien':s.s>.9?'open met de geheime sleutel':s.d>.9?'dichtklikken kan iedereen':'open slot = openbaar',{k:VAK,m:16});}}));

  X.isbn={goed:'9780306406157',fout:'9780306406457'};const som=t=>[...t].reduce((a,c,i)=>a+c*(i%2?3:1),0);X.isbnSom=som;
  zet('gt-isbn',maak({naam:'De cijfers van een boeknummer worden om en om keer 1 en keer 3 gedaan; de som is een tiental',hoog:196,scenes:[
    ['Dit is een boeknummer (ISBN). Doe de cijfers om en om keer 1 en keer 3.',{n:0}],
    ['Tel alles op: 100. Rest 0 bij delen door 10. Het nummer klopt.',{n:1}],
    ['Typ één cijfer verkeerd: 4 in plaats van 1. De som wordt 103. De rest is 3. Het foute nummer valt op.',{n:2}]],
  teken:s=>{const f=s.n>1.5,t=f?X.isbn.fout:X.isbn.goed;return rij(13,i=>R(10+i*26.2,40,25,34,{k:f&&i===10?3:i%2?2:'licht',d:1.3})+T(22.5+i*26.2,64,t[i],{m:19})+T(22.5+i*26.2,98,'×'+(i%2?3:1),{m:15,k:BRUIN}))+(s.n>.9?T(180,142,`som = ${som(t)}`,{m:20})+T(180,172,`${som(t)} mod 10 = ${som(t)%10} ${f?'✗':'✓'}`,{m:20,k:f?'#b3261e':'#17703f'}):'');}}));

  X.dubbel={a:2,b:6,n:8,x:[3,7]};
  zet('gt-dubbel',maak({naam:'Op een klok met 8 plekken kom je met sprongen van 2 na 3 en na 7 sprongen op 6',hoog:232,scenes:[
    ['Los op: 2x ≡ 6 (mod 8). Spring met 2. Na 3 sprongen sta je op 6. Dus x = 3.',{n:3}],
    ['Spring door. Na 4 sprongen ben je rond. Na 7 sprongen sta je weer op 6. Ook x = 7 is goed.',{n:7}],
    ['Een rondje is 4 sprongen, geen 8. Daarom krijg je x ≡ 3 (mod 4).',{t:1}]],
  teken:s=>ring(8,88,{0:'#e1edf9',6:'#f4b03c'},112,130)+rij(4,i=>{const u=klem(s.n-i);if(u<=0)return '';const A=plek(i*2,8,88,130,112),B=plek((i*2+2)%8,8,88,130,112),d=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/d,(B[1]-A[1])/d],b=17+(d-36)*u;return pijl(A[0]+e[0]*17,A[1]+e[1]*17,A[0]+e[0]*b,A[1]+e[1]*b,{k:VAK,d:3});})+C(130+(plek(s.n*2,8,88,130,112)[0]-130)*1.27,112+(plek(s.n*2,8,88,130,112)[1]-112)*1.2,6,{k:2})+T(294,104,Math.round(s.n),{m:34,k:VAK})+T(294,130,'sprongen')+(s.t>.5?T(294,164,'rond: 4',{k:BRUIN,m:18}):'')}));
  return X;
})();

const an=k=>`<div data-uh-anim="${k}"></div>`;
const HULP={
  'gt-plaats':{
    snap:`<p>Denk aan dozen. Bij grondtal 2 is elke doos twee keer zo groot als de vorige. Een doos is <b>vol</b> (1) of <b>leeg</b> (0).</p>${an('gt-dozen')}<p>Terugrekenen is dus: tel de volle dozen op. 16 + 8 + 2 = 26.</p>`,
    meer:`<p>Ons gewone stelsel werkt net zo, met grondtal 10. In 407 staat de 4 voor 4 · 100. Tien is geen bijzonder getal: we hebben toevallig tien vingers. De Babyloniërs gebruikten grondtal 60. Daarom heeft een uur nog steeds 60 minuten.</p><p>Een computer gebruikt grondtal 2, omdat een schakelaar maar twee standen heeft: aan en uit.</p>`,
    voorkennis:[{naar:'../techniek/logische-schakelingen/index.html',tekst:'Logische schakelingen',waarom:'Daar zie je hoe een computer met 0 en 1 rekent.'}]},
  'gt-delen':{
    snap:`<p>Waarom krijg je met delen door 2 de cijfers? Elke deling vertelt of er <b>één overblijft</b>.</p>${an('gt-paren')}<p>De eerste rest is het laatste cijfer. Daarom lees je van onder naar boven. Controle: 8 + 4 + 1 = 13.</p>`,
    meer:`<p>Je kunt elk grondtal kiezen, ook 3. Deel dan steeds door 3. De rest is 0, 1 of 2:</p><p class="uh-som">23 = 3 · 7 + 2<br>7 = 3 · 2 + 1<br>2 = 3 · 0 + 2</p><p>Dus 23 = 212₃. Hoe groter het grondtal, hoe korter het getal. Maar je hebt dan wel meer verschillende cijfers nodig.</p>`},
  'gt-hex':{
    snap:`<p>Zie vier bits als vier <b>lampen</b>. Ze hebben samen zestien standen. Elke stand krijgt één teken.</p>${an('gt-lampen4')}<p>Heb je minder dan vier bits in het voorste groepje? Zet er nullen voor. Maak groepjes altijd vanaf <b>rechts</b>.</p>`,
    meer:`<p>Kleuren op een website zijn hexadecimaal. #1D4FD8 is het blauw van deze pagina: 1D voor rood, 4F voor groen, D8 voor blauw. Elk stukje loopt van 00 tot FF, dus van 0 tot en met 255.</p><p class="uh-som">D8₁₆ = 13 · 16 + 8 = 216</p><p>Van de drie kleuren is blauw hier dus het sterkst.</p>`},
  'gt-rest':{
    snap:`<p>Je kunt een getal om de klok wikkelen als een <b>touw</b>. Hele rondjes tellen niet mee. Alleen het uiteinde telt.</p>${an('gt-wikkel')}<p>Zo doe je het zonder klok: 14 = 3 · 4 + 2.</p>`,
    meer:`<p>Resten vind je op elk boek. Het laatste cijfer van een <b>ISBN</b> is zo gekozen dat een som precies op een tiental uitkomt.</p>${an('gt-isbn')}<p>Een IBAN werkt ook zo, maar dan met 97. Zet de letters om in getallen en de eerste vier tekens achteraan. De rest bij delen door 97 moet 1 zijn. Een los verkeerd cijfer valt dan altijd op.</p>`,
    voorkennis:[{naar:'../rekenen/getalproeven.html',tekst:'Negenproef en elfproef',waarom:'Daar controleer je een berekening met resten.'}]},
  'gt-negatief':{
    snap:`<p>Denk aan <b>haltes</b> op een lijn. Ga altijd naar de halte <b>links</b> van het getal. Van daar rijd je vooruit.</p>${an('gt-halte')}<p>Handig: tel er net zo lang n bij op tot je op 0 of hoger zit. −7 + 4 + 4 = 1.</p>`,
    meer:`<p>Pas op met computers. In Python geeft <code>-8 % 5</code> het antwoord 2. In Java, C en JavaScript geeft dezelfde som −3. Die talen ronden de deling naar 0 af in plaats van naar beneden.</p><p>−3 en 2 zijn wel congruent modulo 5. Alleen is −3 geen rest volgens de afspraak. Met <code>((a % n) + n) % n</code> krijg je in elke taal de gewone rest, zolang n positief is.</p>`},
  'gt-reken':{
    snap:`<p>Waarom mag je eerst de resten nemen? Kijk naar 13 · 12 modulo 5 als een <b>rechthoek</b>.</p>${an('gt-vlak')}<p>Bij optellen gaat het net zo: hele vijven veranderen niets aan de rest.</p>`,
    meer:`<p>Met congruentie zie je snel waarom de negenproef werkt. Er geldt 10 ≡ 1 (mod 9). Dan is ook 100 = 10 · 10 ≡ 1 en 1000 ≡ 1. Dus:</p><p class="uh-som">572 = 5 · 100 + 7 · 10 + 2 ≡ 5 + 7 + 2 = 14 ≡ 5 (mod 9)</p><p>Een getal heeft bij delen door 9 dus dezelfde rest als de som van zijn cijfers. Bij 11 is 10 ≡ −1. Daarom wissel je daar plus en min af.</p>`,
    voorkennis:[{stap:'gt-rest',tekst:'Stap: De rest op een klok',waarom:'Daar staat wat a mod n betekent.'}]},
  'gt-macht':{
    snap:`<p>Kwadrateren is een snelle <b>sprong</b>: de exponent verdubbelt.</p>${an('gt-lift')}<p>Is de exponent geen 2, 4, 8 of 16? Splits hem dan. Bijvoorbeeld 13 = 8 + 4 + 1, dus a¹³ = a⁸ · a⁴ · a.</p>`,
    meer:`<p>Welke machten heb je nodig? Schrijf de exponent <b>binair</b>. 13 = 1101₂, dus je gebruikt a⁸, a⁴ en a¹. Een computer doet het precies zo.</p><p>Dat scheelt enorm. Bij een exponent van 600 cijfers heb je zo ongeveer 2000 keer kwadrateren en hoogstens 2000 keer vermenigvuldigen nodig. Eén voor één vermenigvuldigen zou nooit klaar zijn.</p>`,
    voorkennis:[{stap:'gt-delen',tekst:'Stap: Omzetten met delen',waarom:'Daar staat hoe je een exponent binair schrijft.'}]},
  'gt-ggd':{
    snap:`<p>Je bent een <b>tegelzetter</b>. Je wilt de grootste vierkante tegel die de hele vloer precies vult.</p>${an('gt-tegels')}<p>De zijde van die tegel is de ggd. Hij past precies in de lengte én in de breedte.</p>`,
    meer:`<p>Bij welke rechthoek duurt het leggen het langst? Bij twee <b>Fibonaccigetallen</b> naast elkaar, zoals 34 bij 21. Er past dan steeds maar één vierkant in, tot het eind.</p><p class="uh-som">34, 21, 13, 8, 5, 3, 2, 1</p><p>Zelfs dan gaat het snel. Het aantal delingen is nooit meer dan vijf keer het aantal cijfers van het kleinste getal. Dat bewees Gabriel Lamé in 1844.</p>`,
    voorkennis:[{naar:'../rekenen/delers-veelvouden.html',tekst:'Delers en veelvouden',waarom:'Daar staat wat een gemeenschappelijke deler is.'}]},
  'gt-euclides':{
    snap:`<p>Waarom mag je verder met de rest? Kijk naar een <b>meetstok</b> die in beide latten past.</p>${an('gt-stok')}<p>De rij is dus 20, 12, 8, 4, 0. De laatste vóór de 0 is de ggd: 4.</p>`,
    meer:`<p>Je kunt een ggd ook met priemfactoren vinden. Voor kleine getallen is dat prima. Maar een getal van honderden cijfers ontbinden lukt met de bekende methoden niet in redelijke tijd. Euclides is dan nog steeds in een oogwenk klaar.</p><p>Dat verschil is belangrijk: de veiligheid van RSA steunt erop.</p>`,
    voorkennis:[{naar:'../rekenen/priemgetallen.html',tekst:'Priemgetallen en ontbinden',waarom:'Daar vind je de ggd met priemfactoren.'}]},
  'gt-kgv':{
    snap:`<p>Het kgv is het eerste moment waarop twee <b>knipperlampen</b> weer samen knipperen.</p>${an('gt-knipper')}<p>4 · 6 = 24 is ook een moment waarop ze samen knipperen. Maar niet het eerste. Deel daarom door de ggd: 24 : 2 = 12.</p>`,
    meer:`<p>Waarom is ggd · kgv = a · b? Kijk naar de priemfactoren van 12 en 18:</p><p class="uh-som">12 = 2² · 3 en 18 = 2 · 3²</p><p>De ggd neemt van elke priemfactor de kleinste macht: 2 · 3 = 6. Het kgv neemt de grootste: 2² · 3² = 36. Samen gebruik je elke factor uit 12 en 18 precies één keer. Bij drie getallen gaat deze regel meestal niet meer op.</p>`},
  'gt-kan':{
    snap:`<p>Volg een <b>kikker</b> die 6 vooruit of 4 terug mag. Waar kan hij komen?</p>${an('gt-even')}<p>Dus 6x + 4y = 2 heeft oplossingen, maar 6x + 4y = 7 niet. Je kijkt alleen naar de ggd.</p>`,
    meer:`<p>Een vergelijking waarbij je alleen gehele oplossingen zoekt, heet een <b>diophantische vergelijking</b>. De naam komt van Diophantus, een Griekse wiskundige uit Alexandrië.</p><p>Mogen x en y niet negatief zijn, dan wordt het lastiger. Met postzegels van 3 en 5 kun je bijvoorbeeld geen 7 maken, maar elk bedrag vanaf 8 wel. Voor a en b met ggd 1 is het grootste bedrag dat niet lukt a · b − a − b. Hier: 15 − 3 − 5 = 7.</p>`},
  'gt-terug':{
    snap:`<p>Je maakt de ggd met alleen de twee getallen waarmee je begon. Zie het als passen met <b>latten</b>.</p>${an('gt-balk')}<p>Met rekenen: 12 = 1 · 8 + 4, dus 4 = 12 − 8. En 8 = 20 − 12. Vul in: 4 = 12 − (20 − 12) = 2 · 12 − 20. Let op de min vóór het haakje.</p>`,
    meer:`<p>Heb je ax + by = ggd, dan krijg je andere uitkomsten door te vermenigvuldigen. Uit 20 · (−1) + 12 · 2 = 4 volgt keer 5:</p><p class="uh-som">20 · (−5) + 12 · 10 = 20</p><p>Zo los je elke ax + by = c op waarbij de ggd een deler is van c. Dat het altijd lukt, heet de stelling van <b>Bézout</b>.</p>`,
    voorkennis:[{stap:'gt-euclides',tekst:'Stap: Hetzelfde met delen',waarom:'Je hebt de rij delingen nodig om terug te lezen.'}]},
  'gt-alle':{
    snap:`<p>Van de ene naar de andere oplossing ga je door te <b>ruilen</b>. Het totaal verandert niet.</p>${an('gt-ruil')}<p>Hier is de ggd 1. Is de ggd groter, dan kun je al eerder ruilen. Bij 6 en 10 ruil je 5 zessen voor 3 tienen. Dat is allebei 30.</p>`,
    meer:`<p>In een rooster is ax + by = c een rechte lijn met richtingscoëfficiënt −a/b. De gehele oplossingen zijn de roosterpunten op die lijn. Ze liggen precies even ver uit elkaar.</p><p>Waarom mis je er geen? Trek twee oplossingen van elkaar af. Dan is a · (verschil in x) = −b · (verschil in y). Deel door de ggd. Dan moet het verschil in x een veelvoud zijn van b : ggd.</p>`,
    voorkennis:[{naar:'lijnenlab.html',tekst:'Lijnen',waarom:'Daar teken je de lijn bij ax + by = c.'}]},
  'gt-inverse':{
    snap:`<p>Een inverse brengt je <b>terug naar huis</b>. Eerst keer 3, daarna keer de inverse, en je staat weer waar je begon.</p>${an('gt-terugweg')}<p>Klein getal? Probeer de tafel tot je 1 meer hebt dan een veelvoud van n.</p>`,
    meer:`<p>Bij grote getallen gebruik je Euclides. Zoek x en y met 5x + 17y = 1. Terugrekenen geeft 5 · 7 + 17 · (−2) = 1. Modulo 17 valt het stuk met 17 weg. Er blijft over: 5 · 7 ≡ 1. De x is dus de inverse.</p><p>Je ziet ook waarom de ggd 1 moet zijn. Is de ggd van a en n groter dan 1, dan heeft ax + ny = 1 geen oplossing.</p>`,
    voorkennis:[{stap:'gt-terug',tekst:'Stap: Euclides teruglezen',waarom:'Zo vind je de inverse zonder proberen.'}]},
  'gt-congruentie':{
    snap:`<p>Vergelijk het met een gewone vergelijking. Bij 5x = 30 deel je door 5. Dat is hetzelfde als keer ⅕. Op de klok neemt de <b>inverse</b> de plaats in van ⅕.</p><p>Neem 3x ≡ 4 (mod 7). De inverse van 3 is 5, want 15 ≡ 1.</p><ol><li>Doe links en rechts keer 5: 15x ≡ 20.</li><li>Neem de resten: 1x ≡ 6.</li><li>Dus x ≡ 6. Controle: 3 · 6 = 18 ≡ 4.</li></ol>`,
    meer:`<p>Het antwoord x ≡ 4 (mod 17) staat voor een hele rij getallen: 4, 21, 38, maar ook −13. Ze zijn allemaal goed. Modulo 17 zijn ze één en hetzelfde.</p><p>Is n een priemgetal, dan heeft elk getal behalve 0 een inverse. Je kunt dan altijd delen. Zo'n rekenwereld met een eindig aantal getallen heet een <b>eindig lichaam</b>. De foutcorrectie in QR-codes rekent in zo'n lichaam, met 256 elementen.</p>`},
  'gt-meer':{
    snap:`<p>Hebben de sprong en de klok een gemeenschappelijke deler, dan <b>sla je plekken over</b>.</p>${an('gt-overslaan')}<p>De ggd van 4 en 12 is 4. Daarom zijn er 4 oplossingen voor 4x ≡ 8, en geen enkele voor 4x ≡ 6.</p>`,
    meer:`<p>Zo reken je het uit. Deel <b>alles</b> door de ggd, ook n. Uit 6x ≡ 9 (mod 15) wordt 2x ≡ 3 (mod 5). De inverse van 2 is 3, dus x ≡ 9 ≡ 4 (mod 5).</p><p>Van 0 tot en met 14 zijn dat 4, 9 en 14. De nieuwe klok is drie keer zo klein. Daarom past hij drie keer in de oude.</p>`,
    voorkennis:[{stap:'gt-kan',tekst:'Stap: Wanneer is er een oplossing?',waarom:'Dezelfde voorwaarde met de ggd.'}]},
  'gt-crt':{
    snap:`<p>Zie de twee resten als twee <b>ritmes</b>. Zoek het moment waarop ze samenvallen.</p>${an('gt-ritme')}<p>Na een tijd begint alles opnieuw. Daarom komt het moment steeds terug.</p>`,
    meer:`<p>De naam komt uit een Chinees rekenboek van Sunzi, ongeveer 1600 jaar oud. Daarin staat dit raadsel: een onbekend aantal dingen geeft rest 2 bij 3, rest 3 bij 5 en rest 2 bij 7. Hoeveel zijn het er? Het kleinste antwoord is 23.</p><p>Waarom heeft elk getal een eigen vakje? Stel dat x en y dezelfde resten hebben bij 4 en bij 9. Dan is x − y een veelvoud van 4 én van 9, dus van 36. Onder de 36 kan dat alleen als x = y. Er zijn 36 getallen en 36 vakjes, dus elk vakje wordt gevuld.</p>`},
  'gt-crt-rekenen':{
    snap:`<p>Begin met de <b>grootste</b> deler. Dan is je rij het kortst. Neem rest 2 bij 3 en rest 4 bij 7.</p><div class="tabelvak"><table><thead><tr><th>rest 4 bij 7</th><th>rest bij 3</th></tr></thead><tbody><tr><td>4</td><td>1</td></tr><tr><td>11</td><td>2 ✓</td></tr></tbody></table></div><p>x = 11 is de eerste. Hoe ver moet je zoeken? Hoogstens 3 getallen: de rest bij 3 is elke keer anders.</p>`,
    meer:`<p>Bij grote getallen reken je het direct uit met inversen. Zoek x met rest 3 bij 4 en rest 2 bij 9:</p><ol><li>Schrijf x = 2 + 9k.</li><li>Dan moet 2 + 9k ≡ 3 (mod 4), dus 9k ≡ 1.</li><li>9 ≡ 1 (mod 4), dus k ≡ 1.</li><li>x = 2 + 9 · 1 = 11.</li></ol><p>Zijn de twee delers <b>niet</b> relatief priem? Dan kan het misgaan. Rest 1 bij 4 en rest 2 bij 6 kan niet: het ene getal is oneven, het andere even.</p>`,
    voorkennis:[{stap:'gt-congruentie',tekst:'Stap: ax ≡ b oplossen',waarom:'Dat heb je nodig om k uit te rekenen.'}]},
  'gt-crt-drie':{
    snap:`<p>Heb je er twee opgelost, dan neem je <b>grote stappen</b>. Zo blijven de eerste twee resten goed. Hier is al bekend: rest 1 bij 3 en rest 2 bij 5 geeft 7 (mod 15).</p>${an('gt-grotestap')}`,
    meer:`<p>Computers gebruiken dit om met heel grote getallen te rekenen. Ze rekenen dezelfde som uit modulo een paar kleinere getallen, naast elkaar. Aan het eind plakken ze de resten samen met de Chinese reststelling.</p><p>Bij RSA scheelt dat veel tijd: rekenen modulo p en modulo q apart gaat ongeveer vier keer zo snel als meteen modulo p · q.</p>`},
  'gt-fermat':{
    snap:`<p>Waarom kom je na p − 1 stappen altijd op 1? Neem p = 7 en a = 3. Kijk naar zes <b>kaarten</b>.</p>${an('gt-kaarten')}<p>Het product 1 · 2 · 3 · 4 · 5 · 6 mag je aan beide kanten wegdelen, want 7 deelt het niet.</p>`,
    meer:`<p>Een rondje kan ook korter zijn. Bij 2 modulo 7 krijg je 1, 2, 4 en dan al weer 1. Dat rondje is 3 lang. De lengte is altijd een <b>deler</b> van p − 1. Daarom klopt 2⁶ ≡ 1 toch.</p><p>Je kunt de stelling omdraaien als test. Is aⁿ⁻¹ niet congruent met 1, dan is n zeker geen priemgetal. Is het wel 1, dan weet je het nog niet zeker. 341 = 11 · 31 lijkt met a = 2 op een priemgetal, maar is het niet.</p>`,
    voorkennis:[{naar:'../rekenen/priemgetallen.html',tekst:'Priemgetallen',waarom:'Daar staat wat een priemgetal is.'}]},
  'gt-exponent':{
    snap:`<p>De machten lopen in een <b>rondje</b>. De exponent zegt hoeveel stappen je loopt. Hele rondjes tellen niet mee.</p>${an('gt-rondje')}<p>Het rondje is hier 4 lang, niet 5. Dus je deelt de exponent door p − 1.</p>`,
    meer:`<p>Hiermee vind je ook een inverse. Er geldt a · aᵖ⁻² = aᵖ⁻¹ ≡ 1. Dus aᵖ⁻² is de inverse van a. Voorbeeld met p = 7 en a = 3:</p><p class="uh-som">3⁵ = 243 = 34 · 7 + 5, dus de inverse is 5</p><p>Dat klopt: 3 · 5 = 15 ≡ 1 (mod 7).</p>`,
    voorkennis:[{stap:'gt-rest',tekst:'Stap: De rest op een klok',waarom:'Hele rondjes weghalen gaat hier net zo.'}]},
  'gt-phi':{
    snap:`<p>φ(n) vind je altijd door te <b>strepen</b>. Streep elk getal weg dat met n een deler groter dan 1 deelt.</p>${an('gt-streep')}<p>Vergeet de 1 niet. Die telt altijd mee.</p><p>Bij een priemgetal streep je alleen het getal zelf weg.</p>`,
    meer:`<p>Er is een formule voor elk getal. Neem voor elk priemgetal p dat n deelt een factor (1 − 1/p). Bij 12 zijn dat 2 en 3:</p><p class="uh-som">φ(12) = 12 · ½ · ⅔ = 4</p><p>Elke factor is het deel dat na het strepen overblijft. Van de getallen valt eerst de helft weg, en daarna een derde van wat er nog staat. Dat dit zo mooi past, volgt uit de Chinese reststelling.</p>`},
  'gt-euler':{
    snap:`<p>Reken in drie stappen. Neem 3²⁶ mod 10. Dat is het laatste cijfer van 3²⁶.</p><ol><li>φ(10) = 4, want 1, 3, 7 en 9 blijven over.</li><li>26 = 4 · 6 + 2. De nieuwe exponent is 2.</li><li>3² = 9. Dus 3²⁶ eindigt op een 9.</li></ol><p>Controleer eerst of de ggd 1 is. Hier is ggd(3, 10) = 1, dus het mag.</p>`,
    meer:`<p>Is de ggd niet 1, dan klopt de stelling niet. Neem 2⁴ mod 10. φ(10) = 4, maar 2⁴ = 16 ≡ 6, niet 1. De machten van 2 zijn altijd even en kunnen modulo 10 dus nooit op 1 komen.</p><p>Fermat is een bijzonder geval van Euler: voor een priemgetal is φ(p) = p − 1. Het bewijs is ook hetzelfde. Je schudt nu alleen de kaarten die relatief priem zijn met n.</p>`,
    voorkennis:[{stap:'gt-phi',tekst:'Stap: φ(n) telt',waarom:'Je hebt φ(n) nodig als lengte van het rondje.'}]},
  'gt-rsa':{
    snap:`<p>Hoe kan een sleutel openbaar zijn? Denk aan een <b>hangslot</b>. Dichtklikken kan iedereen. Openen kan alleen wie de sleutel heeft.</p>${an('gt-hangslot')}<p>Het open slot is de openbare sleutel (3 en 33). De echte sleutel is de geheime 7.</p>`,
    meer:`<p>Waarom krijg je het bericht terug? De ontvanger rekent (4³)⁷ = 4²¹. Omdat φ(33) = 20 en 21 = 20 + 1, staat er 4²⁰ · 4 ≡ 1 · 4 = 4.</p><p>De geheime sleutel vind je alleen als je φ(n) kent. Daarvoor moet je n ontbinden in p en q. Bij 33 zie je dat meteen. Bij een n van ruim 600 cijfers lukt het met de bekende methoden niet. Een krachtige quantumcomputer zou het wel kunnen. Daarom komen er nu nieuwe soorten versleuteling.</p>`,
    voorkennis:[{stap:'gt-inverse',tekst:'Stap: De inverse',waarom:'De geheime sleutel is een inverse modulo φ(n).'}]},
  'gt-f-neg':{geen:'fout en goed staan naast elkaar; de hulp staat bij Negatieve getallen'},
  'gt-f-ggd':{geen:'fout en goed staan naast elkaar; de hulp staat bij Hetzelfde met delen'},
  'gt-f-delen':{
    snap:`<p>Waarom verandert de klok mee? Tel hoeveel sprongen één <b>rondje</b> kost.</p>${an('gt-dubbel')}<p>Deel je door 2, dan deel je dus ook 8 door 2. Is de ggd 1, dan blijft n wel gelijk.</p>`,
    voorkennis:[{stap:'gt-meer',tekst:'Stap: Geen of meer oplossingen',waarom:'Daar staat hoeveel oplossingen er zijn.'}]},
  'gt-f-exp':{geen:'fout en goed staan naast elkaar; de hulp staat bij De exponent kleiner maken'},
  vervolg:[
    {naar:'../rekenen/getalproeven.html',tekst:'Negenproef en elfproef',waarom:'Daar controleer je berekeningen met resten.'},
    {naar:'../rekenen/priemgetallen.html',tekst:'Priemgetallen',waarom:'Daar zeef en ontbind je getallen.'},
    {naar:'../techniek/logische-schakelingen/index.html',tekst:'Logische schakelingen',waarom:'Daar zie je hoe een computer binair optelt.'}
  ]
};
