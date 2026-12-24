import {werkvloer,r,c,pad,lijn,metLabels,stroom,shaft,bolt,motor,rol,bed,spoel,repeat,text,chart,warm,materiaal} from '../productietechniek/beeld.js';
import {cyclus,gietTemperatuur} from './model.js';

const staal='url(#staal)', snede='url(#snede)', frame='url(#frame)', matrijs='url(#matrijs)', stuk='url(#stuk)';
const vloeibaar='#d46d35';

function trechter(x,y,t,kleur) {
  return `<g transform="translate(${x} ${y})">${pad('M0 0H93L62 62v26H36V62Z',matrijs)}
    ${pad('M9 10H84L58 59v24H41V59Z','#ecd2a2')}
    ${repeat(29,i=>c(26+(i*29%43)*(i<21?1:.4),14+(i*13+t*8)%42,2,i%3?'#a5643e':kleur,'#805037'))}
    ${r(0,0,93,9,staal)}</g>`;
}

// De cilinder staat vast. Alleen de schroef draait en schuift (naar = verplaatsing van de schroef).
function cilinder(x,y,w,t,kleur,naar=0,schroef=w-18) {
  return r(x,y-38,w,77,snede)+r(x+6,y-23,w-12,46,kleur,7)+
    spoel(x+8+naar,y,schroef,40,t)+repeat(4,i=>r(x+17+i*(w-30)/4,y-42,16,85,'#ad633f',4).replace('stroke-width="1.5"','opacity=".67" stroke-width="1.5"'));
}

export function spuit(p,s,t,v) {
  const x = 485+s.open*52;
  const eject = s.index===5?27*s.voortgang:0;
  // De schroef gaat bij plastificeren draaiend terug en duwt daarna de smelt naar voren.
  const slag = 26*(s.index===0?1-s.voortgang:s.index===1?s.voortgang:1);
  // De smelt vult eerst het aanspuitkanaal en stroomt dan als front door de holte.
  const kanaal=55*8, holte=38*64, volume=Math.min(1,s.vulling)*(kanaal+holte);
  const inKanaal=Math.min(1,volume/kanaal)*55, g=Math.max(0,(volume-kanaal)/holte);
  const straal=g<=0?0:g<.66?Math.sqrt(2*g*holte/Math.PI):40.3+(g-.66)/.34*12;
  const deel=s.index>=4?x-485-eject:0, krimp=s.index>=3?1-s.krimp/100*2:1;
  const vorm=`M${403+deel} 174h55v-28h38v64h-38v-28h-55Z`;
  return werkvloer()+bed(57,251,527)+motor(60,163,112)+shaft(130,179,85,28)+
    cilinder(179,177,200,s.index===0?t:0,s.index>0||s.voortgang>.3?'url(#heet)':'#e9c48e',slag,150)+
    trechter(192,51,t,'#c38b4e')+pad('M378 160l26 11v12l-26 11Z',staal)+pad('M373 174h31v8h-31Z',s.index>0?vloeibaar:'#e9c48e','none',0)+
    r(401,111,83,130,snede)+r(x,111,49,130,snede)+r(x+50,103,23,147,matrijs)+
    lijn('M405 126h54q14 0 14 13v13 M405 228h54q14 0 14-13v-13','#176b9b',7)+
    lijn(`M${x+51} 128h-26q-14 0-14 17v12 m40 68h-26q-14 0-14-17v-12`,'#176b9b',6)+
    pad('M403 174h55v-28h27v64h-27v-28h-55Z','#f0f7fb')+
    r(x,146,11,64,'#eff5f9',0)+
    (volume>0?`<defs><clipPath id="spuitvorm"><path d="${vorm}"/></clipPath></defs><g clip-path="url(#spuitvorm)"><g transform="translate(${458+deel} 178) scale(${krimp}) translate(${-458-deel} -178)">
      <rect x="${403+deel}" y="174" width="${inKanaal}" height="8" fill="${vloeibaar}"/><circle cx="${458+deel}" cy="178" r="${straal}" fill="${vloeibaar}"/></g></g>${s.index>=4?lijn(vorm,'#8f4a26',1.5):''}`:'')+
    (s.lucht&&s.vulling>.55?c(489+deel,152,4,'#fff0d4'):'')+
    shaft(x+11-eject,158,40+eject,6)+shaft(x+11-eject,198,40+eject,6)+
    (s.index===0?stroom(v,'M242 121v46h96',t,warm):s.index===1?stroom(v,'M313 178H470',t,warm):'')+
    metLabels([['Granulaat en trechter',106,38,235,78],['Verwarmde cilinder',69,116,197,143],
      ['Transportschroef',207,224,269,179],['Spuitmond',343,112,391,175],['Matrijs',456,76,462,115],
      ['Koelkanalen',583,101,x+22,130,'end'],['Uitwerppennen',575,227,x+30,198,'end']])+
    text(cyclus[s.index],320,337);
}

function profiel(vorm,x,y) {
  if(vorm==='Rond') return c(x,y,21,stuk);
  if(vorm==='Buis') return c(x,y,21,stuk)+c(x,y,12,'#eff5f9');
  if(vorm==='Vierkant') return r(x-18,y-18,36,36,stuk,1);
  return pad(`M${x-23} ${y-17}h9v24h28v-24h9v34h-46Z`,stuk);
}
export function extrusie(p,s,t,v) {
  const uit=422+160*s.uitloop;
  return werkvloer()+bed(70,248,492)+
    (s.metaal?
      r(92,138,311,86,snede)+r(109,155,264,52,'#d7e4ea')+
      r(284+s.uitloop*31,158,81-s.uitloop*31,46,'url(#heet)')+shaft(84,181,205+s.uitloop*31,23)+
      r(73,134,41,95,matrijs)+bolt(95,154)+bolt(95,208):
      motor(75,147,111)+cilinder(173,180,224,t,'url(#heet)')+trechter(188,58,t,'#ae6944'))+
    r(383,133,35,94,snede)+pad('M390 157l21 13v22l-21 13Z',stuk)+
    r(417,168,uit-417,27,stuk,1)+rol(440,211,12,t*48)+rol(488,211,12,t*48)+rol(537,211,12,t*48)+
    profiel(p.profiel,uit,181)+stroom(v,'M428 232H567',t)+
    metLabels([[s.metaal?'Persstempel':'Extrusieschroef',102,101,237,182],['Matrijs',411,94,400,142],['Profiel in vooraanzicht',578,123,uit,179,'end'],['Afvoerrollen',542,303,488,218,'end']]);
}

export function gieten(p,s,t,v) {
  if(v.overlay==='Afkoeling') {
    const points=Array.from({length:31},(_,i)=>[i*2,gietTemperatuur(p,i*2)]);
    return chart('Koeltijd (s)','Temperatuur (°C)',[{name:'Gietstuk',color:warm,points}],[s.koel,s.temperatuur]);
  }
  const was=p.methode==='Verlorenwasgieten', druk=p.methode==='Drukgieten';
  const kleur=s.vast>.75?'#a5664e':vloeibaar, opkomer=p.voeding==='Aanwezig';
  // Holte, gietkanaal en opkomer zijn één ruimte: het metaal staat overal even hoog.
  const top=druk?157:115, bodem=233, niveau=bodem-(bodem-(opkomer?115:top))*s.vulling;
  const plunjer=112+138*s.vulling;
  const holte=(druk?'M263 157H408V233H263Z':'M313 99h37l-9 24v28l58 6h9v76H263v-77l61-6v-27Z')+(opkomer?'M380 160V112H400V160Z':'');
  return werkvloer()+bed(101,265,441)+
    r(190,opkomer?107:123,292,opkomer?147:131,druk?snede:was?'#bc9278':'#d7b68b',7)+
    repeat(10,i=>bolt(201+(i%5)*67,137+100*Math.floor(i/5),4))+
    (druk?r(88,178,176,34,matrijs)+r(100,185,165,20,'#eff5f9',0):'')+
    pad(holte,'#eff5f9')+
    `<defs><clipPath id="giet-holte"><path d="${holte}"/></clipPath></defs>
    <g clip-path="url(#giet-holte)"><rect x="252" y="${niveau}" width="170" height="${bodem-niveau}" fill="${kleur}"/>${!druk&&s.vulling<1?lijn('M331 104V228',vloeibaar,7):''}</g>`+
    // Drukgieten: de plunjer duwt het metaal door de schotkamer rechtstreeks de holte in.
    (druk?pad(`M${plunjer} 186H264V204H${plunjer}Z`,kleur,'none',0)+shaft(60,195,plunjer-60,8)+r(plunjer-12,185,12,20,staal,2):'')+
    (opkomer&&s.vast>0?r(381,113,18,s.vast*12,'#eff5f9',0):'')+
    (s.lucht?c(392,174,6,'#ffe7b0'): '')+
    (s.krimp>1.5?pad(`M306 158h${s.krimp*9}l-10 13-15-5Z`,'#eff5f9'):'')+
    (druk?'':pad('M265 53l40 12-10 35-44-13Z',matrijs)+(s.vulling<1?lijn('M295 86Q326 88 331 104',vloeibaar,7):''))+
    (s.vulling<1?stroom(v,druk?`M${plunjer+4} 195H330`:'M331 127v70',t,warm):'')+
    metLabels([druk?['Inspuitplunjer',91,133,plunjer-6,190]:['Gietlepel',91,49,285,73],druk?['Schotkamer',98,248,180,208]:['Gietkanaal',398,62,331,113],
      ['Gietvorm',druk?205:111,druk?92:203,220,druk?140:192],['Gietstuk',548,211,387,203],...(opkomer?[['Opkomer',522,115,391,118]]:[])]);
}

function pers(slag) {
  return bed(100,270,440)+r(133,62,35,214,frame)+r(472,62,35,214,frame)+
    r(132,61,375,42,matrijs)+r(267,56,107,48,staal)+shaft(304,112+slag/2,36,37+slag)+
    bolt(150,83,7)+bolt(490,83,7)+lijn('M141 117V260 M479 117V260','#a3bacb',3);
}

export function smeden(p,s,t,v) {
  const y=243-s.hoogte, slag=y-128;
  const x=320-s.breedte/2;
  const kleur=`hsl(${21+(p.temperatuur-700)/48} 65% ${44+(p.temperatuur-700)/42}%)`;
  return werkvloer()+pers(slag)+r(210,y-27,220,27,snede)+r(205,243,231,28,snede)+
    (s.gesloten?pad(`M208 ${y-1}h66l13 15h65l13-15h66v11h-51l-19 18h-83l-19-18h-51Z`,matrijs):'')+
    r(x,y,s.breedte,s.hoogte,kleur,8)+
    repeat(6,i=>lijn(`M${x+7} ${y+8+i*s.hoogte/7} q${s.breedte/2} ${s.voortgang*(i-2.5)*3} ${s.breedte-14} 0`,'#833c2e',1))+
    stroom(v,`M316 ${y+18} h-${s.breedte*.38}`,t)+stroom(v,`M324 ${y+18} h${s.breedte*.38}`,t)+
    metLabels([['Perscilinder',165,40,287,68],['Bovenmatrijs',446,150,416,y-14],['Verwarmd werkstuk',182,235,285,224,'end'],['Ondermatrijs',516,252,433,256]]);
}

export function walsen(p,s,t,v) {
  const midden=191, voor=p.invoer*1.35, na=p.spleet*1.35;
  // Wat links verdwijnt, komt rechts dunner en langer tevoorschijn. De rollen draaien met de plaat mee.
  const uit=s.voortgang*146, x=373+uit, begin=86+uit*na/voor, draai=uit/41*180/Math.PI;
  const kleur=s.warm?'url(#heet)':stuk;
  return werkvloer()+bed(83,264,486)+
    pad('M242 263v-173l19-32h137l23 32v173h-28V92H271v171Z',frame)+
    rol(320,midden-na/2-41,41,-draai)+rol(320,midden+na/2+41,41,draai)+
    (p.vorm==='Profiel'?r(313,midden-na/2-39,14,40,snede)+r(313,midden+na/2,14,40,snede):'')+
    pad(`M${begin} ${midden-voor/2}H275L323 ${midden-na/2}H${x}v${na}H323L275 ${midden+voor/2}H${begin}Z`,kleur)+
    repeat(5,i=>lijn(`M${begin+10} ${midden+voor*(i-2)/6}H269 L329 ${midden+na*(i-2)/6}H${x-6}`,s.warm?'#a86146':'#d4f5ef',1))+
    stroom(v,'M97 230H239',t)+stroom(v,`M352 230H${Math.max(382,x)}`,t)+
    metLabels([['Invoerplaat',139,121,Math.max(160,begin+12),midden-voor/2],['Tegengesteld draaiende rollen',324,40,320,124,'middle'],['Uitloop',540,121,x,midden,'end'],['Rolopening',550,225,323,midden,'end']]);
}

export function plaat(p,s,t,v) {
  const y=190, dik=Math.max(4,p.dikte*2), half=dik/2;
  const boven=v.overlay==='Bovenaanzicht';
  if(boven) return werkvloer()+r(129,91,380,176,snede)+r(159,112,320,134,stuk,2)+
    (p.methode==='Ponsen'&&s.gereed?c(318,181,27,'#dae7ee'):
      p.methode==='Dieptrekken'?c(318,181,34+s.belasting*16,matrijs):lijn('M318 112V246','#b4f7f2',3))+
    metLabels([['Bewerkingszone',391,80,318,175],['Plaat',539,266,465,233,'end']]);
  // De vorm van de plaat volgt uit de stand van de stempel. Elke bewerking heeft een eigen stempel en matrijs.
  const terug=s.gereed&&s.belasting<1?1-s.belasting:0;
  const blok=(x1,x2)=>r(x1,y+half,x2-x1,270-y-half,snede,2);
  const houder=(x1,x2)=>r(x1,y-half-14,x2-x1,14,matrijs,2);
  const band=(d,extra='')=>`<path d="${d}" fill="none" stroke="#22354a" stroke-width="${dik+2.5}" stroke-linejoin="round"${extra}/><path d="${d}" fill="none" stroke="${materiaal}" stroke-width="${dik}" stroke-linejoin="round"${extra}/>`;
  let onder, plaatstuk, punt, stempel, scheur='', plek=[192,y];
  if(p.methode==='Dieptrekken') {
    const diepte=s.gereed?58:58*s.belasting, w=36, gat=w+dik+2, rand=150-diepte*.75;
    onder=blok(172,320-gat)+blok(320+gat,468)+houder(172,320-gat+4)+houder(320+gat-4,468);
    const muur=w+half+1;
    plaatstuk=band(diepte<2?`M${320-rand} ${y}H${320+rand}`:`M${320-rand} ${y}H${320-muur-6}Q${320-muur} ${y} ${320-muur} ${y+Math.min(6,diepte/2)}V${y+diepte-Math.min(6,diepte/2)}Q${320-muur} ${y+diepte} ${320-muur+6} ${y+diepte}H${320+muur-6}Q${320+muur} ${y+diepte} ${320+muur} ${y+diepte-Math.min(6,diepte/2)}V${y+Math.min(6,diepte/2)}Q${320+muur} ${y} ${320+muur+6} ${y}H${320+rand}`);
    punt=y-half+diepte-terug*92; plek=[320-rand+6,y];
    stempel=top=>`M${320-w} ${top}H${320+w}V${punt-5}q0 5 -5 5H${320-w+5}q-5 0 -5 -5Z`;
  } else if(p.methode==='Ponsen') {
    onder=blok(172,299)+blok(341,468)+houder(190,296)+houder(344,450);
    punt=y-half-58+(s.gereed?1:s.belasting)*(58+dik+6)-terug*(58+dik+6);
    const los=Math.min(270-half-1,y+dik+6+(s.tijd-3)*46);
    plaatstuk=s.gereed?band(`M170 ${y}H300`)+band(`M340 ${y}H470`)+band(`M302 ${los}H338`):band(`M170 ${y}H470`);
    stempel=top=>`M302 ${top}H338V${punt}H302Z`;
  } else if(p.methode==='Knippen') {
    onder=blok(172,320)+houder(190,312);
    punt=y-half-52+(s.gereed?1:s.belasting)*(52+dik+6)-terug*(52+dik+6);
    const zak=s.gereed?Math.min(40,(s.tijd-3)*30):0;
    plaatstuk=s.gereed?band(`M170 ${y}H319`)+band(`M322 ${y+dik+6+zak}L468 ${y+dik+18+zak*1.3}`):band(`M170 ${y}H470`);
    stempel=top=>`M322 ${top}H366V${punt-6}L322 ${punt}Z`;
  } else {
    const W=32, a=s.hoek*Math.PI/360, zak=W*Math.tan(a), arm=148;
    const diep=Math.min(78,W*Math.tan(Math.min(68,p.hoek/2+3)*Math.PI/180));
    onder=pad(`M212 ${y+half}H${320-W}L320 ${y+half+diep}L${320+W} ${y+half}H428V272H212Z`,snede);
    plaatstuk=band(`M${320-arm*Math.cos(a)} ${y+zak-arm*Math.sin(a)}L320 ${y+zak}L${320+arm*Math.cos(a)} ${y+zak-arm*Math.sin(a)}`);
    // Bij loslaten gaat de stempel omhoog en veert de plaat een stukje terug.
    punt=y+W*Math.tan(p.hoek*Math.PI/360)*(s.gereed?1:0)+(s.gereed?0:zak)-half-terug*96;
    const smal=Math.min(16,Math.tan(Math.max(8,86-p.hoek/2)*Math.PI/180)*34);
    stempel=top=>`M306 ${top}H334V${punt-34}L${320+Math.min(14,smal)} ${punt-34}L${320+2} ${punt}H${320-2}L${320-Math.min(14,smal)} ${punt-34}H306Z`;
    plek=[320-arm*.8*Math.cos(a),y+zak-arm*.8*Math.sin(a)];
    if(s.risico&&s.gereed)scheur=lijn(`M313 ${y+zak+half-1}l5 -6 4 5 5 -5`,'#b52f24',3);
  }
  const ram=Math.max(118,Math.min(150,punt-62));
  return werkvloer()+pers(ram-130)+onder+plaatstuk+pad(stempel(ram),staal)+r(290,ram-6,60,12,staal)+scheur+
    metLabels([['Stempel',151,115,306,ram+18],['Plaat',111,p.methode==='Plaatbuigen'||p.methode==='Kanten'?245:160,...plek],['Onderste matrijs',521,260,421,239,'end']]);
}

function printer() {
  return bed(103,264,435)+r(125,53,19,213,frame)+r(496,53,19,213,frame)+r(121,49,396,21,frame)+
    lijn('M132 78V251 M503 78V251','#a8becc',3)+bolt(134,58)+bolt(505,58);
}
export function fdm(p,s,t,v) {
  const laaghoogte=s.voort*111, w=s.staand?120:205, x=319-w/2;
  const y=244-laaghoogte;
  const kop=x+w*(.5-.5*Math.cos(s.padfase*4*Math.PI));
  const steun=s.steun>0;
  return werkvloer()+printer()+pad('M172 252l43-22h213l36 22Z',staal)+r(173,251,291,10,matrijs)+
    rol(458,96,26,-t*p.snelheid*.9)+lijn(`M435 90 Q${kop} 36 ${kop} ${y-50}`,'#bb5d39',3)+
    shaft(146,y-43,345,11)+
    r(x,y,w,laaghoogte,stuk,1)+
    repeat(Math.min(28,Math.max(0,Math.floor(laaghoogte/3))),i=>lijn(`M${x+1} ${242-i*4}h${w-2}`,'#7ec6c6',1))+
    (steun&&laaghoogte>0?repeat(4,i=>lijn(`M${x+w-15+i*8} 243 L${x+w+32-i*4} ${y+laaghoogte*.42}`,'#ac6b49',3)):'')+
    (v.overlay==='Infill'&&laaghoogte>0?pad(`M${x} ${y}l17 -12h${w}l-17 12Z`,'#c7e8e8')+
      repeat(Math.ceil(p.infill/8),i=>lijn(`M${x+3+i*w/Math.ceil(p.infill/8)} ${y-1}l15 -10`,materiaal,2)):'')+
    r(kop-24,y-62,48,36,matrijs)+rol(kop,y-46,11,t*220)+r(kop-14,y-27,28,12,staal)+
    pad(`M${kop-11} ${y-15}h22l-10 15h-2Z`,'url(#koper)')+
    metLabels([['Filament',539,73,461,75],['Extruder',182,112,kop,y-54],['Hotend en nozzle',155,184,kop,y-13],
      ['Laagopbouw',531,213,x+w-5,y+laaghoogte*.5,'end'],['Printbed',528,302,443,253,'end']]);
}

export function laagproces(p,s,t,v) {
  if(p.proces==='FDM') return fdm({snelheid:50,infill:25},{voort:s.voortgang,staand:false,padfase:s.voortgang*15%1,steun:20},t,v);
  const sla=p.proces==='SLA', h=s.lagen*3, x=205+215*(t%1);
  // SLA per laag: eerst belichten door de doorzichtige bodem, dan het werkstuk even losheffen.
  const cyclus=s.voortgang*20%1, belicht=cyclus<.62, deel=Math.min(1,cyclus/.55), hef=belicht?0:9*Math.sin((cyclus-.62)/.38*Math.PI);
  const onder=246-hef, plat=onder-h-13, laser=261+130*deel;
  return werkvloer()+printer()+
    (sla?shaft(303,(70+plat)/2,37,plat-70)+r(232,plat,179,13,staal)+(h>0?r(261,onder-h,130,h,stuk,0):'')+
      (belicht?r(261,246,130*deel,3,'#2f9aa0',0):r(261,246-hef,130,3,'#2f9aa0',0))+
      `<g opacity=".45"><rect x="184" y="200" width="276" height="49" fill="#c3a6dc"/></g>`+
      pad('M178 190h6v59h276v-59h6v67H178Z','#bba3cb')+r(196,249,252,8,'#eef6fb',0)+c(317,274,11,'#7460aa')+
      (belicht?lijn(`M317 274L${laser} 249`,'#ab45bb',3):'')+
      metLabels([['Bouwplatform',93,148,239,plat+6],['Vloeibare hars',545,196,440,214,'end'],['Nieuwe laag',545,236,Math.min(388,261+130*deel),247,'end'],['Licht door de bodem',340,327,317,275,'end']]):
      r(154,174,324,85,snede)+r(162,186,306,63,'#e7d4a9')+r(249,202,163,Math.min(46,h),stuk)+
      r(211,82,191,30,matrijs)+c(318,108,8,'#c76833')+
      lijn(`M318 108 L${x} 193`,'#b34a2c',3)+rol(173+300*(t%1),179,14,t*220)+
      metLabels([['Laser en spiegel',413,59,321,103],['Poederrol',88,175,173+300*(t%1),179],['Poederbed',527,232,470,220,'end'],['Gesinterd deel',325,310,341,223]]));
}

export function keuze(p,resultaat) {
  const geldig=resultaat.filter(m=>m.geldig);
  const breedte=330;
  const maximum=Math.max(1,...resultaat.map(m=>p.prioriteit==='Kosten'?m.kosten:p.prioriteit==='Productietijd'?m.productietijd:m.verlies));
  const waarde=m=>p.prioriteit==='Kosten'?m.kosten:p.prioriteit==='Productietijd'?m.productietijd:m.verlies;
  const eenheid={Kosten:'€','Productietijd':'min','Materiaalverlies':'%'}[p.prioriteit];
  return werkvloer()+text(`Vergelijking · ${p.prioriteit} (${eenheid})`,320,39)+
    resultaat.map((m,i)=>{
      const y=58+i*38;
      return text(m.naam,133,y+18,'end')+(m.gekozen?c(17,y+11,4,'#236c78'):'')+r(147,y,breedte*waarde(m)/maximum,23,m.geldig?i===0?stuk:'#a9d7d4':'#e1e9ee')+
        text(`${Math.round(waarde(m)).toLocaleString('nl-NL')} ${m.geldig?'':'· valt af'}`,155+breedte*waarde(m)/maximum,y+17,'start');
    }).join('')+text(geldig.length?`Eerste keuze onder deze aannames: ${geldig[0].naam}`:'Geen methode voldoet aan alle eisen',320,343);
}
