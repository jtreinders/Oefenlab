/* Afronden en omrekenen — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met elf animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit site/wiskunde/uitlegbeeld.js ("scripts" in meta.json). Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
const EENHEIDANIM=(()=>{
  const {maak,zet,T,L,V,R,C,lijnpad,pijl,punt,boog,mens,pk,rij,nl,klem,BRUIN,VAK,INKT}=globalThis.WisBeeld;
  const uit={},ROOD='#c2410c';

  /* Een bal op een heuvel tussen 7,2 en 7,3. Hij rolt naar de dichtstbijzijnde kant. */
  const HV=uit.heuvel={x:v=>40+280*(v-7.2)/.1,y:v=>150-70*Math.sin(Math.PI*klem((v-7.2)/.1))};
  zet('ee-heuvel',maak({naam:'Een bal op een heuvel tussen 7,2 en 7,3 rolt naar de dichtstbijzijnde kant',hoog:200,scenes:[
    ['7,26 ligt tussen 7,2 en 7,3. Zet het als een bal op een heuvel. De top ligt bij 7,25.',{v:7.26}],
    ['De bal ligt voorbij de top. Hij rolt naar 7,3. Dat getal ligt het dichtst bij.',{v:7.3}],
    ['7,23 ligt vóór de top. Die bal rolt terug naar 7,2.',{v:7.2}]],
  teken:(s,i,u)=>{const v=i===2?7.23+(7.2-7.23)*u:s.v,p=Array.from({length:41},(_,k)=>{const w=7.2+k*.0025;return [HV.x(w),HV.y(w)];});return V([[40,150],...p,[320,150]],{k:'licht',r:false})+lijnpad(p,{d:3})+L(20,150,340,150)+[7.2,7.25,7.3].map(w=>L(HV.x(w),145,HV.x(w),155)+T(HV.x(w),176,nl(w,w===7.25?2:1))).join('')+C(HV.x(v),HV.y(v)-11,10,{k:2})+T(180,34,i===0?'7,26':i===1?'7,26 ≈ 7,3':'7,23 ≈ 7,2',{m:20,k:VAK});}}));

  /* Een miljoen seconden is ruim 11 dagen, een miljard seconden bijna 32 jaar. */
  const SEC=uit.seconden={dagen:1e6/86400,jaren:1e9/(365.25*86400)};
  zet('ee-seconden',maak({naam:'Een kalender met twaalf dagen en daarna een baby die 32 jaar wordt',hoog:210,scenes:[
    ['Tel elke seconde één verder. Na 1 miljoen seconden zijn er bijna 12 dagen voorbij.',{d:SEC.dagen,j:0}],
    ['Op die dag wordt er een baby geboren. Tel gewoon door.',{j:0}],
    ['Bij 1 miljard is die baby bijna 32 jaar. Een miljard is dus duizend keer een miljoen.',{j:SEC.jaren}]],
  teken:(s,i)=>{const kal=rij(12,k=>{const x=26+(k%4)*34,y=58+Math.floor(k/4)*34,v=klem(s.d-k);return R(x,y,30,30,{k:0,d:1.6})+(v>0?R(x,y,30*v,30,{k:1,d:1.6}):'');}),g=.42+.95*klem(s.j/18);return T(92,40,'1 miljoen s',{m:15})+kal+T(92,186,'bijna 12 dagen',{m:15,k:VAK})+(i?T(270,40,i===2?'1 miljard s':'en verder…',{m:15})+`<g transform="translate(270 160) scale(${(g*2.1).toFixed(3)})">${mens(0,0,2)}</g>`+T(270,186,s.j<.5?'0 jaar':s.j>31?'bijna 32 jaar':`${Math.floor(s.j)} jaar`,{m:15,k:ROOD}):'');}}));

  /* 0,0061 = 6,1 × 10⁻³: de komma springt drie plaatsen naar rechts. */
  zet('ee-komma',maak({naam:'De komma springt in 0,0061 drie plaatsen naar rechts',hoog:176,scenes:[
    ['0,0061 is een klein getal. Je wilt één cijfer vóór de komma dat geen 0 is.',{n:0}],
    ['De komma springt naar rechts tot achter de 6. Dat zijn 3 sprongen.',{n:3}],
    ['Naar rechts betekent hier een min in de macht: 0,0061 = 6,1 × 10⁻³. De min zegt: deel 3 keer door 10.',{n:3}]],
  teken:(s,i)=>{const X=k=>100+40*k,c='00061',h=s.n%1,x=120+40*s.n;return [...c].map((z,k)=>T(X(k),100,z,{m:38,k:i>=1&&k<3&&s.n>k+.6?'#8a94a6':INKT})).join('')+rij(3,k=>s.n>k+.02?lijnpad(Array.from({length:9},(_,q)=>{const w=q/8*klem(s.n-k);return [120+40*(k+w),112+64*w*(1-w)];}),{k:ROOD,d:3}):'')+C(x,102-60*h*(1-h),5,{k:ROOD,r:ROOD})+(i===2?T(180,38,'6,1 × 10⁻³',{m:24,k:VAK}):T(180,38,`${Math.round(s.n)} ${Math.round(s.n)===1?'sprong':'sprongen'}`,{m:16,k:ROOD}));}}));

  /* Een plank van 3 m: met kleinere maatjes heb je er meer nodig. */
  zet('ee-plank',maak({naam:'Een plank van 3 meter wordt gemeten met latten van 1 meter en van 1 decimeter',hoog:170,scenes:[
    ['Een plank. Meet hem met latten van 1 m. Er passen 3 latten op.',{a:3,b:0}],
    ['Meet dezelfde plank met latjes van 1 dm. Er passen er veel meer op.',{b:30}],
    ['De plank is niet langer geworden. Kleinere maat, dus een groter getal: 3 m = 30 dm.',{b:30}]],
  teken:(s,i)=>R(30,30,300,34,{k:'#e8c9a0'})+T(180,53,'dezelfde plank',{m:15})+rij(3,k=>R(30+100*k,74,100,20,{k:1}))+T(180,90,'1 m',{m:14})+rij(30,k=>s.b>k?R(30+10*k,104,10,20,{k:2,d:1.2}):'')+(s.b>0?T(180,150,`${Math.floor(s.b+.01)} dm`,{m:18,k:ROOD}):T(180,122,'3 m',{m:18,k:VAK}))}));

  /* Een rij van 10, een laag van 100, een blok van 1000. n = lengte, b = breedte, h = hoogte in kleine blokjes. */
  zet('ee-kubus',maak({naam:'Kleine blokjes worden een rij van 10, een laag van 100 en een blok van 1000',hoog:246,scenes:[
    ['Een bak van 1 dm³. Leg er blokjes van 1 cm³ in. Op één rij passen er 10.',{n:10,b:1,h:1}],
    ['Leg 10 rijen naast elkaar. Dat is één laag: 10 × 10 = 100 blokjes.',{b:10}],
    ['Stapel 10 lagen op elkaar: 10 × 100 = 1000 blokjes. Dus 1 dm³ = 1000 cm³.',{h:10}]],
  teken:s=>{const m=13,p=(x,y,z)=>[70+m*x+m*.55*y,214-m*z-m*.38*y],n=s.n,b=s.b,h=s.h,o=[V([p(0,0,0),p(n,0,0),p(n,0,h),p(0,0,h)],{k:1}),V([p(0,0,h),p(n,0,h),p(n,b,h),p(0,b,h)],{k:'licht'}),V([p(n,0,0),p(n,b,0),p(n,b,h),p(n,0,h)],{k:'#5c7cdc'})],l=(a,c)=>o.push(L(...p(...a),...p(...c),{d:1}));
    for(let k=1;k<n;k++){l([k,0,0],[k,0,h]);l([k,0,h],[k,b,h]);}for(let k=1;k<b;k++){l([0,k,h],[n,k,h]);l([n,k,0],[n,k,h]);}for(let k=1;k<h;k++){l([0,0,k],[n,0,k]);l([n,0,k],[n,b,k]);}
    const q=Math.round(n)*Math.round(b)*Math.round(h);return o.join('')+T(180,238,`${q} blokjes`,{m:17,k:VAK});}}));

  /* 1 m² = 10 bij 10 tegels van 1 dm². */
  zet('ee-tegels',maak({naam:'Een vloertje van 1 vierkante meter wordt vol gelegd met tegels van 1 vierkante decimeter',hoog:232,scenes:[
    ['Een vloertje van 1 m bij 1 m. Langs de kant passen 10 tegels van 1 dm. Dat is nog maar één rij!',{r:1}],
    ['Leg de tweede rij. En de derde. Je hebt 10 rijen nodig.',{r:10}],
    ['10 rijen van 10 tegels is 100 tegels. Dus 1 m² = 100 dm².',{r:10}]],
  teken:s=>{const m=18,x=90,y=14;return R(x,y,180,180,{k:0,d:3})+rij(10,j=>s.r>j+.01?rij(10,k=>R(x+k*m,y+180-(j+1)*m,m,m,{k:j?1:2,d:1})):'')+T(180,222,`${10*Math.floor(s.r+.01)} tegels`,{m:17,k:VAK});}}));

  /* 0,3 uur: het uur in tien stukken van 6 minuten, drie daarvan. */
  zet('ee-klok',maak({naam:'Een klok verdeeld in tien stukken van 6 minuten; drie stukken zijn gekleurd',hoog:216,scenes:[
    ['Hoeveel minuten is 0,3 uur? Eén rondje op de klok is 60 minuten.',{a:0,n:0}],
    ['0,3 betekent 3 van de 10 gelijke stukken. Verdeel het rondje in tienen. Elk stuk is 60 : 10 = 6 minuten.',{a:1}],
    ['Neem 3 stukken: 3 × 6 = 18 minuten. Dus geen 30!',{n:3}]],
  teken:s=>{const X=130,Y=106,r=84,h=v=>90-6*v;return C(X,Y,r,{k:0,d:3})+(s.n>.01?punt(X,Y,r-2,h(6*s.n),90,{k:2,r:false}):'')+rij(12,k=>L(...pk(X,Y,r-8,30*k),...pk(X,Y,r-1,30*k),{d:2}))+(s.a>.05?rij(10,k=>L(X,Y,...pk(X,Y,r*s.a,90-36*k),{k:VAK,d:2})):'')+C(X,Y,r,{k:'none',d:3})+L(X,Y,...pk(X,Y,r-12,h(6*s.n)),{k:ROOD,d:5})+C(X,Y,5,{k:INKT})+T(288,100,s.n>2.9?'18 min':s.a>.9?'6 min':'60 min',{m:20,k:s.n>2.9?ROOD:VAK})+T(288,124,s.n>2.9?'3 stukken':s.a>.9?'per stuk':'heel rondje',{m:15});}}));

  /* Een hardloper met 10,8 km/u loopt elke seconde 3 m. */
  uit.loper={kmu:10.8,ms:10.8*1000/3600};
  zet('ee-loper',maak({naam:'Een hardloper loopt in elke seconde 3 meter',hoog:178,scenes:[
    ['Een hardloper loopt 10,8 km in een uur. In meters: 10 800 m. In seconden: 3600 s.',{t:0}],
    ['Verdeel de meters eerlijk over de seconden: 10 800 : 3600 = 3. Elke seconde 3 m.',{t:4}],
    ['Keer 1000 en dan delen door 3600 is hetzelfde als in één keer delen door 3,6. En 10,8 : 3,6 = 3.',{t:4}]],
  teken:s=>{const x=m=>34+24*m,Y=104;return L(24,Y,340,Y,{d:3})+rij(5,k=>L(x(3*k),Y-6,x(3*k),Y+6)+T(x(3*k),Y+26,`${3*k} m`,{m:14})+(s.t>=k-.02?T(x(3*k),Y+46,`${k} s`,{m:14,k:ROOD}):''))+rij(4,k=>{const d=klem(s.t-k);return d>0?L(x(3*k),Y,x(3*(k+d)),Y,{k:k%2?'#f4b03c':'#7795e8',d:7}):'';})+mens(x(3*s.t),Y-8,2)+T(180,32,s.t>3.9?'3 m per seconde':'10 800 m in 3600 s',{m:18,k:VAK});}}));

  /* Acht lampjes (bits) vormen samen één byte. 01000001 is de letter A. */
  uit.letter={bits:'01000001',code:65};
  zet('ee-lampjes',maak({naam:'Acht lampjes gaan aan of uit en vormen samen de letter A',hoog:176,scenes:[
    ['Een computer werkt met schakelaars: aan of uit. Eén schakelaar is één bit: een 1 of een 0.',{n:1,a:0}],
    ['Zet er acht naast elkaar. Dat is één byte. Met dit rijtje bedoelt de computer de letter A.',{n:8,a:1}],
    ['Een berichtje van 1000 letters is dus 1000 bytes. Dat is 1 kB, of 8000 bits.',{n:8,a:1}]],
  teken:(s,i)=>rij(8,k=>{const x=40+40*k,b=uit.letter.bits[i?k:1],o=klem(s.n-k);return o>0?C(x,62,15*o,{k:b==='1'?2:0,d:2.5})+(o>.9?T(x,100,b,{m:20}):''):'';})+(i?L(25,112,335,112,{k:VAK,d:3})+T(180,34,'8 bits = 1 byte',{m:18,k:VAK}):T(100,68,'aan = 1',{m:18,a:'start'}))+(i?T(180,146,i===1?'de letter A':'1000 letters = 1000 bytes = 1 kB',{m:18}):'')}));

  /* Een schijf van 500 GB is 465,7 GiB: evenveel bytes, grotere bakjes. */
  const SCH=uit.schijf={gb:500,gib:500e9/1024**3};
  zet('ee-schijf',maak({naam:'Dezelfde schijf gevuld met bakjes van 50 GB en daaronder met grotere bakjes van 50 GiB',hoog:190,scenes:[
    ['Je koopt een schijf. Op de doos staat 500 GB. Verdeel hem in bakjes van 50 GB: er passen er precies 10 in.',{n:0}],
    ['Je computer gebruikt bakjes van 50 GiB. Die zijn iets groter. Er passen er maar ruim 9 in.',{n:10}],
    ['De computer laat dus ongeveer 466 zien. Er is niets weg: het zijn evenveel bytes.',{n:10}]],
  teken:s=>{const W=300,g=W/10*500/SCH.gib;return T(30,28,'op de doos',{m:16,a:'start'})+rij(10,k=>R(30+30*k,36,30,34,{k:1}))+T(330,28,'500 GB',{m:18,a:'end',k:VAK})+(s.n>.05?T(30,108,'op de computer',{m:16,a:'start'})+rij(10,k=>s.n>k?R(30+g*k,116,Math.min(g,330-30-g*k),34,{k:2}):'')+(s.n>9.9?T(330,108,'466 GiB',{m:18,a:'end',k:ROOD}):''):'')+T(180,178,'dezelfde schijf, evenveel bytes',{m:15});}}));

  /* Bits stromen door een buis. Bij elke 8 is er een doosje (byte) vol. */
  uit.buis={mbit:16,mb:2};
  zet('ee-buis',maak({naam:'Zestien megabit komt uit een buis en vult twee dozen van één megabyte',hoog:196,scenes:[
    ['Je internet haalt 16 Mbit per seconde. In één seconde komen er 16 van deze balletjes binnen.',{n:0}],
    ['Acht balletjes vullen samen één doos. Een volle doos is 1 megabyte (MB).',{n:8}],
    ['Zestien balletjes geven twee volle dozen. Dus 16 Mbit per seconde is 2 MB per seconde: 16 : 8 = 2.',{n:16}]],
  teken:s=>{let o=R(10,30,340,34,{k:'grijs'})+T(180,20,'16 Mbit',{m:16,k:VAK});
    o+=[0,1].map(d=>R(60+130*d,96,110,58,{k:s.n>8*d+7.9?'licht':0,d:3})).join('');
    for(let k=0;k<16;k++){const v=klem(s.n-k),d=Math.floor(k/8),q=k%8,x0=22+k*21,y0=47,x1=75+130*d+27*(q%4),y1=q<4?139:113,x=x0+(x1-x0)*v,y=y0+(y1-y0)*v;o+=C(x,y,8,{k:d?2:1,d:1.8});}
    return o+[0,1].map(d=>s.n>8*d+7.9?T(115+130*d,180,'1 MB',{m:18,k:ROOD}):'').join('');}}));
  return uit;
})();
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(typeof speel!=='undefined'&&speel&&e.target.closest('.uh-knop')){stopSpeel();$('#wspeel').textContent='▶ Speel alles af';}});

const HULP={
  'afronden':{
    snap:`<p>Afronden is kiezen: welk rond getal ligt het <b>dichtst bij</b>? Neem 7,26 op één decimaal. Het wordt 7,2 of 7,3.</p><div data-uh-anim="ee-heuvel"></div><p>Precies op de top (7,25)? Dan is de afspraak: naar boven.</p>`},
  'grote-getallen':{
    meer:`<p>Miljoen en miljard klinken bijna hetzelfde. Maar het verschil is <b>enorm</b>. Stel dat je seconden telt, dag en nacht door.</p><div data-uh-anim="ee-seconden"></div><p>Let in het nieuws dus goed op die ene letter verschil.</p>`},
  'notatie':{
    snap:`<p>Een <b>negatieve macht</b> betekent niet dat het getal onder nul is. Het betekent dat het getal klein is. Tel hoe vaak de komma springt.</p><div data-uh-anim="ee-komma"></div><p>Het getal blijft even groot. Je schrijft het alleen anders op.</p>`,
    voorkennis:[{naar:'../rekenen/machten-wortels.html',tekst:'Machten en wortels',waarom:'Daar zie je wat 10³ betekent.'}]},
  'trap':{
    snap:`<p>Een kleinere eenheid, en toch een <b>groter</b> getal? Dat voelt gek. Kijk wat er gebeurt als je één plank met twee maten meet.</p><div data-uh-anim="ee-plank"></div><p>Bij gewicht werkt het net zo.</p>`},
  'opp-inhoud':{
    snap:`<p>Waarom <b>× 1000</b> bij inhoud? Een blok heeft drie richtingen: lang, breed en hoog. In elke richting passen er 10.</p><div data-uh-anim="ee-kubus"></div><p>Bij oppervlakte zijn er maar twee richtingen: 10 × 10 = 100.</p>`},
  'tijd-snelheid':{
    snap:`<p>Waar komt <b>3,6</b> vandaan? Uit twee dingen die je al weet: 1 km = 1000 m en 1 uur = 3600 s.</p><div data-uh-anim="ee-loper"></div><p>Ga je van m/s naar km/u, dan doe je het andersom: keer 3,6.</p>`},
  'fout-oppervlakte':{
    snap:`<p>1 m is 10 dm. Waarom is 1 m² dan geen 10 dm²? Leg maar eens een vloertje vol <b>tegels</b>.</p><div data-uh-anim="ee-tegels"></div><p>Bij m² tel je dus tegels, geen stappen langs de rand.</p>`},
  'fout-tijd':{
    snap:`<p>0,3 uur is geen 30 minuten. 0,3 is een <b>deel van een uur</b>, en een uur heeft 60 minuten.</p><div data-uh-anim="ee-klok"></div><p class="uh-som">0,3 × 60 = 18 minuten</p>`},
  'fout-snelheid':{geen:'fout en goed staan naast elkaar; waar 3,6 vandaan komt, staat bij Tijd en snelheid'},
  'opslag-trap':{
    snap:`<p>Wat is een <b>byte</b> eigenlijk? Eén byte is ongeveer één letter in een berichtje.</p><div data-uh-anim="ee-lampjes"></div><p>Een foto heeft miljoenen bytes nodig. Daarom gebruik je daar MB.</p>`},
  'opslag-1024':{
    snap:`<p>Je koopt een schijf van 500 GB, maar je computer laat ongeveer <b>466</b> zien. Ben je opgelicht? Nee.</p><div data-uh-anim="ee-schijf"></div><p>GB en GiB zijn twee verschillende bakjes voor dezelfde bytes.</p>`,
    meer:`<p>Waarom <b>1024</b>? Een computer telt met aan en uit. Elke extra schakelaar verdubbelt het aantal mogelijkheden: 2, 4, 8, 16, … Na tien keer verdubbelen kom je op 2¹⁰ = 1024. Dat ligt vlak bij 1000.</p>`,
    voorkennis:[{naar:'../rekenen/machten-wortels.html',tekst:'Machten en wortels',waarom:'Daar zie je wat 2¹⁰ betekent.'}]},
  'opslag-bits':{
    snap:`<p>Bij een download horen <b>twee</b> woorden die op elkaar lijken: bit en byte. Een byte is een doos met 8 bits.</p><div data-uh-anim="ee-buis"></div><p>Let op de letter: kleine b of bit is bits, grote B is bytes.</p>`},
  'fout-bits':{geen:'fout en goed staan naast elkaar; het beeld van de 8 bits staat bij Bits en bytes'},
  vervolg:[
    {naar:'oppervlaktelab.html',tekst:'Oppervlakte',waarom:'Daar gebruik je m² en cm² bij echte figuren.'},
    {naar:'../rekenen/snelheid-prijs.html',tekst:'Snelheid en prijs',waarom:'Daar oefen je verder met km/u en m/s.'}]
};
