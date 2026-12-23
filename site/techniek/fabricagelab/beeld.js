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

function cilinder(x,y,w,t,kleur) {
  return r(x,y-38,w,77,snede)+r(x+6,y-23,w-12,46,kleur,7)+
    spoel(x+8,y,w-18,40,t)+repeat(4,i=>r(x+17+i*(w-30)/4,y-42,16,85,'#ad633f',4).replace('stroke-width="1.5"','opacity=".67" stroke-width="1.5"'));
}

export function spuit(p,s,t,v) {
  const x = 485+s.open*52;
  const eject = s.index===5?27*s.voortgang:0;
  const vul = s.vulling*(s.index>=3?1-s.krimp/100:1);
  const injectie = s.index===1? s.voortgang: s.index===2 ? 1 : 0;
  return werkvloer()+bed(57,251,527)+motor(60,163,112)+shaft(130,179,73,28)+
    cilinder(179+18*injectie,177,200-18*injectie,t,s.index>0?'url(#heet)':'#e9c48e')+
    trechter(192,51,t,'#c38b4e')+pad('M378 160l26 11v12l-26 11Z',staal)+
    r(401,111,83,130,snede)+r(x,111,49,130,snede)+r(x+50,103,23,147,matrijs)+
    lijn('M405 126h54q14 0 14 13v13 M405 228h54q14 0 14-13v-13','#176b9b',7)+
    lijn(`M${x+51} 128h-26q-14 0-14 17v12 m40 68h-26q-14 0-14-17v-12`,'#176b9b',6)+
    pad('M403 174h55v-28h27v64h-27v-28h-55Z','#f0f7fb')+
    r(x,146,11,64,'#eff5f9',0)+
    (vul>0?pad(`M${s.index===5?483+eject:460} ${178-31*vul} h${s.index===5?23:24} v${62*vul} h-${s.index===5?23:24}Z`,vloeibaar):'')+
    (s.lucht&&vul>.55?c(s.index===5?490+eject:479,158,4,'#fff0d4'):'')+
    shaft(x-4-eject,158,47+eject,6)+shaft(x-4-eject,198,47+eject,6)+
    (s.index===0?stroom(v,'M242 121v46h96',t,warm):s.index===1?stroom(v,'M313 178H477',t,warm):'')+
    metLabels([['Granulaat en trechter',106,38,235,78],['Verwarmde cilinder',69,116,197,143],
      ['Transportschroef',207,224,269,179],['Spuitmond',343,112,391,175],['Matrijs',456,76,462,115],
      ['Koelkanalen',583,101,x+22,130,'end'],['Uitwerppennen',575,227,x-eject,198,'end']])+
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
  const hoogte=118*s.vulling, kleur=s.vast>.75?'#a5664e':vloeibaar;
  return werkvloer()+bed(101,265,441)+
    r(190,123,292,131,druk?snede:was?'#bc9278':'#d7b68b',7)+
    repeat(10,i=>bolt(201+(i%5)*67,137+100*Math.floor(i/5),4))+
    pad('M313 99h37l-9 24v28l58 6v76H263v-77l61-6v-27Z','#eff5f9')+
    `<defs><clipPath id="giet-holte"><path d="M313 99h37l-9 24v28l58 6v76H263v-77l61-6v-27Z"/></clipPath></defs>
    <g clip-path="url(#giet-holte)">${r(252,233-hoogte,159,hoogte,kleur,0)}${s.vulling<1?lijn('M331 109V222',vloeibaar,7):''}</g>`+
    (s.lucht?c(388,174,6,'#ffe7b0'): '')+
    (s.krimp>1.5?pad(`M306 158h${s.krimp*9}l-10 13-15-5Z`,'#eff5f9'):'')+
    (druk?shaft(83,111,245*(.55+s.vulling*.45),18)+r(88,80,54,60,matrijs):
      pad('M265 53l40 12-10 35-44-13Z',matrijs)+lijn('M295 86l32 17',vloeibaar,7))+
    (s.vulling<1?stroom(v,'M331 127v70',t,warm):'')+
    (p.voeding==='Aanwezig'?r(403,94,26,54,kleur):'')+
    metLabels([[druk?'Inspuitplunjer':'Gietlepel',91,49,285,73],['Gietkanaal',398,62,331,113],
      ['Gietvorm',111,203,220,192],['Gietstuk',548,211,387,203],...(p.voeding==='Aanwezig'?[['Opkomer',522,115,421,109]]:[])]);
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
  const y=190, slag=55*s.belasting;
  const hoek=s.hoek*Math.PI/180;
  const omhoog=72*Math.sin(hoek/2);
  const boven=v.overlay==='Bovenaanzicht';
  if(boven) return werkvloer()+r(129,91,380,176,snede)+r(159,112,320,134,stuk,2)+
    (p.methode==='Ponsen'&&s.gereed?c(318,181,27,'#dae7ee'):
      p.methode==='Dieptrekken'?c(318,181,34+s.belasting*16,matrijs):lijn('M318 112V246','#b4f7f2',3))+
    metLabels([['Bewerkingszone',391,80,318,175],['Plaat',539,266,465,233,'end']]);
  let vorm;
  switch(p.methode){
    case 'Dieptrekken': vorm=`M170 192H248q16 0 21 ${27*s.belasting}l14 ${21*s.belasting}h74l14 -${21*s.belasting}q5 -${27*s.belasting} 21 -${27*s.belasting}h78`;break;
    case 'Ponsen': vorm=s.gereed?'M170 192H301 M339 192H469':'M170 192H469';break;
    case 'Knippen': vorm=s.gereed?'M170 192H318 M322 204H469':'M170 192H469';break;
    default: vorm=`M170 ${y-omhoog}L306 ${y+omhoog-7}Q320 ${y+omhoog+8} 334 ${y+omhoog-7}L469 ${y-omhoog}`;
  }
  return werkvloer()+pers(slag)+pad('M172 222H264l56 32 56-32h91v48H172Z',snede)+
    lijn(vorm,materiaal,Math.max(4,p.dikte*2))+
    pad(p.methode==='Knippen'?`M303 ${100+slag} h40v32l-40 15Z`:`M285 ${107+slag}h70v30l-35 22-35-22Z`,staal)+
    (p.methode==='Ponsen'&&s.gereed?r(305,240,30,7,stuk):'')+
    (s.risico&&s.gereed?lijn(`M312 ${y+omhoog-4}l5 8 4-7 6 6`,'#b52f24',3):'')+
    metLabels([['Stempel',151,115,305,133+slag],['Plaat',111,199,192,y-omhoog],['Onderste matrijs',521,260,421,239,'end']]);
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
  return werkvloer()+printer()+
    (sla?shaft(303,132+(63-h)/2,37,63-h)+r(232,195-h,179,13,staal)+r(261,208-h,130,h,stuk)+
      r(178,200,288,57,'#bba3cb',6)+r(184,210,276,39,'#d8c6e7',1)+c(317,274,11,'#7460aa')+
      lijn(`M317 274 L${x} 208`,'#ab45bb',3)+
      metLabels([['Bouwplatform',93,148,239,195-h],['Vloeibare hars',526,231,431,226,'end'],['Licht hardt hars uit',284,327,317,275,'end']]):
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
