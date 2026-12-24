import {werkvloer,r,c,pad,lijn,metLabels,stroom,shaft,bolt,motor,rol,bed,repeat,text,materiaal,warm} from '../productietechniek/beeld.js';

const staal='url(#staal)', frame='url(#frame)', matrijs='url(#matrijs)';
const producten={Blauw:'#347aa6',Oranje:'#bf693d',Groen:'#3d886a'};

// afstand = hoever de band naar rechts is geschoven, in beeldpunten. De rollen rollen even snel mee.
function riem(x,y,breedte,afstand) {
  return r(x+15,y+18,11,45,frame)+r(x+breedte-26,y+18,11,45,frame)+r(x,y,breedte,26,'#2d4d62',13)+
    repeat(Math.ceil(breedte/19),i=>rol(x+10+i*19,y+13,8,afstand/8*180/Math.PI))+
    lijn(`M${x+12} ${y+2}h${breedte-24} M${x+12} ${y+24}h${breedte-24}`,'#8baabc',2);
}

function doos(x,y,kleur,maat=1,label=false,inhoud=0) {
  const b=23*maat,h=21*maat;
  return pad(`M${x} ${y-h}l9 -7h${b}l-9 7Z`,kleur)+r(x,y-h,b,h,kleur,1)+
    pad(`M${x+b} ${y-h}l9 -7v${h}l-9 7Z`,'#4c6578')+
    (label?r(x+b*.18,y-h*.74,b*.58,h*.50,'#f1e9d8',1):'')+
    (inhoud?r(x+4,y-4-b*.32*inhoud,b-8,b*.32*inhoud,'#e1bd6e',1):'');
}

export function band(p,s,t,v) {
  const afstand=s.stopt?0:445/4*p.snelheid*t;
  return werkvloer()+riem(71,216,490,afstand)+
    motor(474,241,94).replace('translate(474 241)','translate(474 241) scale(.67 .55)')+
    rol(526,229,21,afstand/21*180/Math.PI)+
    r(447,130,10,89,matrijs)+r(429,125,43,20,frame)+c(459,134,4,s.sensor?'#86d689':'#db7c42')+
    lijn('M448 147V209',s.sensor?'#8d551d':'#4c8291',1)+
    s.producten.map(a=>doos(80+445*a.positie,216,['#347aa6','#bf693d','#3d886a'][a.id%3])).join('')+
    // Wachtzone: hier wachten producten die de band nog niet op kunnen. Het vlak is altijd zichtbaar, ook als de wachtrij leeg is.
    '<rect x="44" y="136" width="148" height="32" rx="5" fill="#e6eef4" stroke="#5f7d91" stroke-width="1.5" stroke-dasharray="6 4"/>'+
    repeat(Math.min(6,s.wachtrij),i=>doos(52+i*22,163,'#c8af95',.72))+
    stroom(v,'M116 250H455',t)+
    metLabels([['Transportband',127,91,183,224],['Fotocel',452,86,450,133],['Aandrijving',564,313,527,255,'end'],['Wachtzone',46,118,86,136]]);
}

export function sorteer(p,s,t,v) {
  const f=s.voortgang, uit=s.geselecteerd;
  const x=f<.6?88+f/.6*233:323+(f-.6)/.4*194;
  const y=uit&&f>.6?216-(f-.6)/.4*66:216;
  // De hefrollen komen tussen de band omhoog, tillen het product op en draaien het naar de zijbaan.
  const hef=uit?Math.max(0,Math.min(1,(f-.5)/.07,(.8-f)/.07)):0, op=10*hef;
  return werkvloer()+riem(71,216,502,233/.6*p.aanvoer/60*t)+
    pad('M318 210L485 135h71v20h-67l-156 74Z',matrijs)+
    repeat(8,i=>rol(344+i*24,208-i*8,6,t*112))+
    r(226,129,12,87,frame)+r(209,120,54,23,matrijs)+c(246,131,5,f>.32&&f<.42?'#89d587':'#d48240')+
    lijn('M234 145V210','#488a99',2)+
    r(298,262,64,22,frame)+shaft(323,240-op,14,26+op)+r(306,236-op,48,6,frame,2)+repeat(3,i=>rol(314+i*16,227-op,7.5,hef>.05?t*900:0))+
    (hef>.3?lijn('M360 200L386 188','#c2410c',5)+pad('M399 182L383 181L389 194Z','#c2410c'):'')+
    doos(x,y-(f<.72?op:op*.6),producten[s.huidig.kleur],s.huidig.maat==='Groot'?1.2:.81,s.huidig.materiaal==='Metaal')+
    stroom(v,'M368 258H540',t)+stroom(v,'M375 198L507 132',t)+
    metLabels([[`Sensor · ${p.regel}`,120,84,231,132],['Actuator',334,317,325,263],['Afbuigen',571,118,532,152,'end'],['Rechtdoor',578,289,547,222,'end']]);
}

export function robot(p,s,t,v) {
  const links=172+p.positie, rechts=467-p.positie;
  const start=s.doel===1?links:rechts, eind=s.doel===1?rechts:links;
  const x=start+(eind-start)*s.deel, y=227-s.hoogte*79;
  // Twee vaste armdelen van gelijke lengte. De schouder zit op de hoogte van de geheven pols, zo klapt de arm soepel over.
  const schouder=[320,112], pols=[x,y-36], ARM=88;
  const dx=pols[0]-schouder[0], dy=pols[1]-schouder[1], d=Math.hypot(dx,dy);
  const op=Math.sqrt(ARM*ARM-d*d/4), ux=d<.01?0:Math.abs(dx)<.01&&dy>0?0:(dx>=0?dy:-dy)/d, uy=d<.01?-1:-Math.abs(dx)/d;
  const elleboog=[schouder[0]+dx/2+op*ux,schouder[1]+dy/2+op*uy];
  const grijper=p.grijper==='Vacuüm'?'M-12 0h24l-4 9H-8Z':`M-12 -4h24v16h-5V1H-7v11h-5Z`;
  return werkvloer()+riem(80,244,198,0)+riem(369,244,195,0)+bed(275,261,87)+
    r(300,236,40,16,frame)+r(309,112,22,128,matrijs)+
    lijn(`M${schouder.join(' ')}L${elleboog.join(' ')}L${pols.join(' ')}`,'#3b556a',24)+
    lijn(`M${schouder.join(' ')}L${elleboog.join(' ')}L${pols.join(' ')}`,'#b0c5d2',15)+
    rol(...schouder,17,0)+rol(...elleboog,14,0)+rol(x,y-34,12,0)+r(x-7,y-32,14,30,staal)+
    `<g transform="translate(${x} ${y})">${pad(grijper,'url(#koper)')}</g>`+
    (s.vast?doos(x-12,y+25,'#347aa6'):s.neergelegd?doos(eind-12,244,'#347aa6'):doos(start-12,244,'#347aa6'))+
    stroom(v,`M${start} 292H${eind}`,t)+
    metLabels([['Kolom',243,325,320,244],['Vast armdeel',84,67,(schouder[0]+elleboog[0])/2,(schouder[1]+elleboog[1])/2],['Grijper',567,185,x,y,'end'],['Afzetpositie',eind,301,eind,243,'middle']]);
}

const symbolen={'Productbron':'Bron','Productuitvoer':'Uitvoer','Transportband':'Band','Buffer':'Buffer','Sorteerder':'Sorteren','Bewerkingsstation':'Bewerken',
  'Assemblagestation':'Assemblage','Verpakkingsstation':'Verpakken','Kwaliteitscontrole':'Controle','Doseren':'Doseren','Sluiten':'Sluiten','Etiketteren':'Etiket','Handmontage':'Handmontage'};
function machine(x,y,n) {
  const {soort,stil}=n;
  const kap=stil?'url(#heet)':matrijs;
  if(soort==='Buffer') return r(x-30,y-48,60,48,frame)+repeat(2,i=>lijn(`M${x-26} ${y-14-i*15}h52`,'#b1c6d6',3));
  if(soort==='Productbron'||soort==='Productuitvoer') return pad(`M${x-35} ${y-18}l13 -13h59l-11 13v19h-61Z`,staal);
  if(soort==='Transportband') return riem(x-31,y-13,62,0);
  const stempel=n.items[0]?.voortgang??0;
  let gereedschap;
  switch(soort){
    case 'Doseren': gereedschap=pad(`M${x-14} ${y-52}h28l-9 14v14h-10v-14Z`,'url(#koper)');break;
    case 'Kwaliteitscontrole': gereedschap=r(x-14,y-50,28,13,frame)+c(x,y-44,5,stil?'#c9493f':'#8bd29f')+lijn(`M${x} ${y-35}v23`,'#5f9e9d',1);break;
    case 'Etiketteren': gereedschap=rol(x+9,y-38,11,stempel*260);break;
    default: gereedschap=r(x-12,y-50,24,13,staal)+shaft(x-5,y-34+stempel*10,10,17)+r(x-12,y-27+stempel*10,24,8,staal);
  }
  return r(x-32,y-70,64,69,kap,6)+r(x-24,y-55,48,55,'#e3eff4',2)+gereedschap+
    bolt(x-22,y-63,3)+bolt(x+22,y-63,3)+c(x+22,y-62,3,stil?'#b74526':'#83c590');
}
export function stroomlijn(s,verbindingen,t,v,{nummers=false}={}) {
  const aantal=s.stations.length;
  const stap=aantal<=1?0:508/(aantal-1);
  const xy=new Map(s.stations.map((n,i)=>[n.id,[66+i*stap,n.laan===1?255:171]]));
  const ritme=1.3*Math.max(1,...s.stations.map(n=>n.duur??0));
  const opId=new Map(s.stations.map(n=>[n.id,n]));
  const stilstaand=n=>n.storing&&s.tijd>=n.storing[0]&&s.tijd<n.storing[1];
  // De pijl loopt alleen als er in dit ritme echt een product is doorgegeven.
  const loopt=(van,naar)=>s.tijd-(s.doorgegeven?.[`${van}-${naar}`]??-Infinity)<=ritme&&!stilstaand(opId.get(van))&&!stilstaand(opId.get(naar));
  return werkvloer()+
    verbindingen.map(([van,naar])=>{
      const [x,y]=xy.get(van),[a,b]=xy.get(naar);
      const d=`M${x} ${y+6}L${a} ${b+6}`;
      return lijn(d,'#41647b',14)+lijn(d,'#c0d3de',3)+(loopt(van,naar)?stroom(v,`M${x+22} ${y+31}L${a-20} ${b+31}`,t):'');
    }).join('')+
    s.stations.map(n=>{
      const [x,y]=xy.get(n.id);
      const station={...n,stil:stilstaand(n)};
      const doelen=verbindingen.filter(([id])=>id===n.id);
      const [doelX,doelY]=xy.get(doelen[0]?.[1])??[x,y];
      return machine(x,y,station)+
        (n.capaciteit===2&&n.soort==='Assemblagestation'?
          lijn(`M${x-70} ${y+6}L${x-26} ${y+94}H${x+24}L${x+65} ${y+6}`,'#6f95a8',8)+machine(x,y+88,station):'')+
        n.items.slice(0,5).map((a,i)=>{
          const loopt=n.soort==='Transportband'?a.voortgang:0;
          const hoogte=n.capaciteit===2&&n.soort==='Assemblagestation'?i*88:0;
          const px=x-9+(doelX-x)*loopt+(n.soort==='Buffer'?i%3*15-17:0);
          const py=y+hoogte+(doelY-y)*loopt-(n.soort==='Buffer'?Math.floor(i/3)*14:0);
          const inhoud=n.soort==='Doseren'?a.voortgang:a.gevuld&&!a.gesloten?1:0;
          return doos(px,py,producten[a.kleur],.7,a.etiket||(n.soort==='Etiketteren'&&a.voortgang>.5),inhoud)+
            (a.basis?r(px,py-5,16,5,staal,1):'')+
            (a.gemonteerd||a.gesloten?pad(`M${px} ${py-15}l9 -7h16l-9 7Z`,staal):'');
        }).join('')+
        // In de lijnbouwer staat het nummer uit de keuzelijsten Van en Naar in een rondje boven de naam.
        (nummers?c(x,y-101,11,'#fff')+text(n.id+1,x,y-96):'')+
        text(symbolen[n.soort]??n.soort,x,y-79)+
        (n.soort==='Productbron'?text(`${s.voorBron} wacht`,x,y+58):n.soort==='Productuitvoer'?text(`${s.uitgangen?.[n.id]??0} gereed`,x,y+58):
          text(station.stil?'Storing':n.soort==='Buffer'?`${n.items.length}/${n.capaciteit} in buffer`:`${Math.round(n.bezetting*100)}% bezet`,
            x,y+(n.capaciteit===2&&n.soort==='Assemblagestation'?111:n.soort==='Transportband'?73:54)));
    }).join('');
}
export function lopendeLijn(p,s,t,v) {
  return stroomlijn(s,s.stations.slice(1).map((n,i)=>[s.stations[i].id,n.id]),t,v);
}

export function oee(p,s,t,v) {
  if(v.overlay==='Controlekaart') {
    const punten=s.waarden.slice(0,s.punt+1);
    const x=i=>84+500*i/23;
    const y=maat=>292-208*(maat-19)/2.2;
    const as=[19,19.4,20,20.6,21.2];
    return werkvloer()+text('Gemeten maat (mm)',84,55,'start')+
      as.map(maat=>{
        const grens=maat===19.4||maat===20.6;
        return `<path d="M84 ${y(maat)}H584" stroke="${grens?warm:maat===20?'#50677a':'#c3d4de'}" stroke-width="${grens?2:1}" ${grens?'stroke-dasharray="7 4"':''}/>`+
          text(maat.toLocaleString('nl-NL'),72,y(maat)+5,'end');
      }).join('')+lijn('M84 84V292H584')+
      [0,5,11,17,23].map(i=>text(i+1,x(i),313)).join('')+text('Volgnummer',584,339,'end')+
      lijn('M'+punten.map((maat,i)=>`${x(i)} ${y(maat)}`).join(' L'),materiaal,3)+
      punten.map((maat,i)=>c(x(i),y(maat),3.7,Math.abs(maat-20)>.6?'#ad4925':'#d7f0ef',materiaal)).join('');
  }
  const bars=[
    ['Geplande tijd',p.plan,p.plan,'#5e829a','min'],
    ['Bedrijfstijd',s.bedrijf,p.plan,materiaal,'min'],
    ['Stilstand',p.stil,p.plan,warm,'min'],
    ['Snelheidsverlies',s.verlies,p.plan,warm,'min'],
    ['Goede producten',s.goed,s.totaal,materiaal,'st.'],
    ['Afgekeurde producten',s.afkeur,s.totaal,warm,'st.']
  ];
  return werkvloer()+bars.map(([naam,waarde,max,kleur,unit],i)=>{
    const y=49+i*43,b=waarde/max*352;
    return text(naam,183,y+17,'end')+r(194,y,b,23,kleur)+text(`${Math.round(waarde)} ${unit}`,201+b,y+17,'start');
  }).join('')+text(`OEE ${(s.oee*100).toFixed(1).replace('.',',')}%`,320,330);
}
