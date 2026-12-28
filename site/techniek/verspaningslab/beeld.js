import {werkvloer, r, c, pad, lijn, groep, metLabels, stroom, shaft, bolt, motor, rol, bed, spanen, repeat, text, warm, materiaal, chart} from '../productietechniek/beeld.js';

const staal = 'url(#staal)';
const frame = 'url(#frame)';
const stuk = 'url(#stuk)';

export function draaibank(p, s, t, v) {
  const rad = p.diameter * .54;
  const d = s.diepte * 1.08;
  const a = 183, b = 437, y = 152;
  const z = b - (p.bewerking==='Afdraaien'?243:162)*s.voortgang, groef = 345;
  const profiel = {
    'Langsdraaien': [[a,rad],[z,rad],[z,rad-d],[b,rad-d]],
    'Afdraaien': [[a,rad],[z,rad],[z,rad-d],[b,rad-d]],
    'Conisch draaien': [[a,rad],[z,rad],[z,rad-d*(1-s.voortgang)],[b,rad-d]],
    'Vlakdraaien': [[a,rad],[b-2*d,rad],[b-2*d,rad*(1-s.voortgang)],[b,rad*(1-s.voortgang)]],
    'Groefsteken': [[a,rad],[groef-5.4,rad],[groef-5.4,rad-d*s.voortgang],[groef+5.4,rad-d*s.voortgang],[groef+5.4,rad],[b,rad]]
  }[p.bewerking];
  const tx = p.bewerking === 'Groefsteken' ? groef : s.dwars ? b : z;
  const ty = y + (s.dwars ? (p.bewerking === 'Vlakdraaien' ? rad*(1-s.voortgang) : rad-d*s.voortgang) : rad-(p.bewerking==='Conisch draaien'?d*(1-s.voortgang):d));
  const contour = 'M' + profiel.map(([x,h])=>`${x} ${y-h}`).join(' L') +
    ' L' + [...profiel].reverse().map(([x,h])=>`${x} ${y+h}`).join(' L') + 'Z';
  return werkvloer() + bed(64,254,505) +
    pad('M69 246V104l21-28h63l19 28v142Z',frame) + r(76,110,66,100,'url(#gietwerk)',9) +
    shaft(81,y,110,29)+rol(108,y,24,t*p.toeren*.25)+r(147,105,35,94,staal,8)+
    repeat(3,i=>r(157,y-6+40*Math.sin(t*p.toeren*.08+i*2.094),36,12,staal,2))+
    pad(contour,p.materiaal==='Aluminium'?staal:p.materiaal==='Gietijzer'?'url(#gietwerk)':stuk) +
    pad(`M${a} ${y+rad*.2*Math.sin(t*p.toeren*.1)} H${b-24}`,'none','#e3ffff',.8) +
    pad('M475 248v-75l16-33h56l18 42v66Z',frame) + shaft(s.dwars?476:451,y,s.dwars?60:85,17) +
    (s.dwars?'':pad('M451 143l-14 9 14 9Z',staal)) + rol(567,152,21,0) +
    r(tx-52,235,104,35,staal)+r(tx-37,218,74,23,'url(#matrijs)')+
    pad(`M${tx-14} 225 L${tx-9} ${ty+5} l9 -5 11 8 -5 ${218-ty}Z`,staal) +
    pad(`M${tx} ${ty} l12 6 -10 8 -11 -4Z`,'url(#koper)') + bolt(tx,225,5) +
    (s.voortgang<1 && t>0 && v.flow ? spanen(tx,ty,t):'') +
    stroom(v,s.dwars?`M${tx+29} ${y+rad+21} V${ty+7}`:`M${tx+38} 212 H${tx-31}`,t) +
    metLabels([['Hoofdas',44,61,95,y],['Klauwplaat',145,46,168,109],['Werkstuk',277,82,273,y-rad],
      ['Losse kop',522,72,525,144],['Draaibeitel',555,211,tx,ty,'end'],['Beitelhouder',549,240,tx,218,'end'],
      ['Dwarsslede',405,307,tx,231],['Langsslede',193,331,tx-35,260]]);
}

function freesBaan(p,s) {
  const routes = {
    'Vlakfrezen': [[-98,0],[98,0]],
    'Sleuffrezen': [[-98,0],[98,0]],
    'Contourfrezen': [[-94,-30],[94,-30],[94,30],[-94,30],[-94,-30]]
  };
  const points = routes[p.bewerking];
  const voort = s.voortgang*(points.length-1);
  const i = Math.min(points.length-2, Math.floor(voort));
  const [x,y] = points[i];
  const pos = [x+(points[i+1][0]-x)*(voort-i),y+(points[i+1][1]-y)*(voort-i)];
  const dx = (points[i+1][0]-x)*.78, dy = (points[i+1][1]-y)*.45;
  const lengte=Math.hypot(dx,dy);
  return {pos, vx:-dx/lengte,vy:-dy/lengte,punten: [...points.slice(0,i+1),pos]};
}

export function freesmachine(p,s,t,v) {
  const {pos,vx,vy,punten} = freesBaan(p,s);
  const tegen = p.richting === 'Tegenlopend';
  const wx = 315-pos[0]*.78, wy = 203-pos[1]*.45;
  const baan = punten.map(([x,y])=>`${wx+x*.78} ${wy+y*.45}`).join(' L');
  const radius = 8+p.diameter*.50;
  return werkvloer() + bed(111,266,440) +
    pad('M440 264V79l24-34h79v219Z',frame) + r(457,65,56,182,'url(#matrijs)')+
    lijn('M467 69V251 M504 69V251','#c5d5e0',3)+
    r(289,80,221,61,'url(#gietwerk)',10) + motor(322,40,113).replace('translate(322 40)','translate(322 40) scale(.8 .55)')+
    pad(`M${wx-97} ${wy+21} l50 -50 h185 l-50 50Z`,staal) +
    pad(`M${wx-97} ${wy+4} l50 -50 h185 l-50 50Z`,stuk) +
    pad(`M${wx-97} ${wy+4} h185 v25 h-185Z`,'#265561') +
    pad(`M${wx+88} ${wy+4} l50 -50 v25 l-50 50Z`,'url(#matrijs)') +
    `<path d="M${baan}" fill="none" stroke="#d8eeee" stroke-width="${s.breedte*.75}" stroke-linecap="round"/>` +
    r(291,127,49,26,staal)+r(315-radius,150,2*radius,53,staal,3) +
    repeat(p.snijkanten,i=>{
      const a=i*2*Math.PI/p.snijkanten+t*p.toeren*.026*(tegen?-1:1);
      const x=Math.sin(a)*radius;
      return Math.cos(a)>0 ? lijn(`M${315+x} 195 l${-x*.27} -41`,'#3b5f76',3) : '';
    })+
    (s.voortgang>0&&s.voortgang<1&&v.flow?spanen(315,201,t):'')+
    stroom(v,`M${315-35*vx} ${246-35*vy}l${70*vx} ${70*vy}`,t)+
    stroom(v,tegen?`M${315+28*vx} ${179+28*vy}l${-56*vx} ${-56*vy}`:`M${315-28*vx} ${179-28*vy}l${56*vx} ${56*vy}`,t,warm)+
    metLabels([['Spindel',208,71,308,124],['Frees en tanden',113,145,307,175],['Werkstuk op kruistafel',78,251,wx-76,wy],['Z-as',557,112,507,170],['Voeding X/Y',379,316,356,245]]);
}

export function boormachine(p,s,t,v) {
  const x = 340, y = 194;
  const breedte = 6+s.gat*1.1;
  const boort = s.taak===0;
  const top = 194+s.diepte*(s.taak===1?1.5:boort?3:2.9)-13;
  const oud = s.taak===0?0:74;
  // Bij boren heeft het gat precies de vorm van de boorpunt: even breed en met een kegel onderin.
  const straal = breedte*.75, punt = top+13, wand = Math.max(y,top), rand = straal*Math.min(1,(punt-y)/13);
  const profiel = boort ? (punt>y ? `H${x-rand} V${wand} L${x} ${punt} L${x+rand} ${wand} V${y}` : '') :
    `H${x-breedte} v${oud} h${2*breedte} v-${oud}`;
  const tap = p.gereedschap==='Machinetap';
  // De spaangroef klimt langs de draaiende boor omhoog. Een tap draait langzaam, gelijk met zijn schroefgang.
  const bezig = s.voortgang>0&&s.voortgang<1, draai = bezig?(t*(tap?7:24))%7:0;
  return werkvloer()+bed(110,279,438)+
    shaft(465,186,32,175)+r(454,83,63,183,'url(#matrijs)')+lijn('M466 88V262','#c4d6e0',4)+
    r(270,63,238,53,frame,10)+r(306,109,67,37,staal)+
    pad(`M195 ${y} ${profiel} H440 v76 H195Z`,'url(#snede)') +
    (s.taak===1 ? pad(`M${x-breedte-s.diepte*3} ${y} H${x+breedte+s.diepte*3} l-${s.diepte*3} ${s.diepte*3} h-${2*breedte}Z`,'#eff5f9') : '') +
    (s.taak===3 ? repeat(Math.floor(s.diepte/1.5),i=>lijn(`M${x-breedte} ${y+5*i} l-5 2.5 5 2.5 M${x+breedte} ${y+5*i} l5 2.5 -5 2.5`,'#455e73')) : '') +
    r(x-breedte*(boort?.75:.55),138,breedte*(boort?1.5:1.1),Math.max(2,top-138),'url(#staal)')+
    pad(p.gereedschap==='Verzinkboor'?`M${x-breedte*1.6} ${top} h${breedte*3.2} l-${breedte} 15 h-${breedte*1.2}Z`:
      `M${x-breedte*.75} ${top-12} h${breedte*1.5} v12 l-${breedte*.75} 13 -${breedte*.75} -13Z`,staal)+
    repeat(Math.max(0,Math.floor((top-144)/7)),i=>lijn(`M${x-breedte*(boort?.72:.52)} ${151+i*7-draai} l${breedte*(boort?1.44:1)} ${tap?-2:-5}`,tap?'#33495d':'#506a7e',tap?2:3))+
    (boort&&bezig&&v.flow?repeat(4,i=>{const f=(t*.7+i/4)%1, hoog=top+(150-top)*f;return hoog<top?lijn(`M${x+Math.sin(f*14+i)*breedte*.45} ${hoog} q3 -4 6 0`,'#c2703a',2.2):'';}):'')+
    (s.goed&&s.voortgang>0&&s.voortgang<1&&v.flow?spanen(x,y,t):'')+
    stroom(v,`M${x+38} 137 v35`,t)+
    metLabels([[p.gereedschap,158,121,x,151],['Plaat in doorsnede',96,222,215,230],['Snijkant',437,173,x,top+9],[tap?'Schroefgang':'Spaangroef',521,227,x,top-20]]);
}

export function slijpmachine(p,s,t,v) {
  const rond = p.bewerking==='Rondslijpen';
  const y=188, x=322+68*Math.cos(t*1.25);
  const afname=s.afname*.11;
  const w = 17 + (p.korrel==='Fijn'?34:12);
  return werkvloer()+bed(93,271,456)+
    pad('M439 272V102l15-33h94v204Z',frame)+r(266,76,254,45,'url(#matrijs)')+
    shaft(x-5,118,30,51)+
    (rond?rol(x,255,36-afname,t*42):r(143,221+afname,327,30-afname,stuk))+
    rol(x,163,58,t*p.snelheid*8)+
    `<path d="M${x-73} 169 a73 73 0 0 1 146 0 h-15 a58 58 0 0 0 -116 0Z" fill="url(#matrijs)" stroke="#273d50"/>`+
    repeat(w,i=>{
      const a=i*2.4+t*p.snelheid*.12, rad=35+i%7*3;
      return c(x+Math.cos(a)*rad,163+Math.sin(a)*rad,1.65,'#536c80','#536c80');
    })+
    `<ellipse cx="${x}" cy="${y+31}" rx="33" ry="8" fill="#e36125" opacity="${s.warmte}"/>`+
    (v.flow&&s.voortgang>0&&s.voortgang<1?spanen(x,y+21,t):'')+
    (p.koeling==='Aan'?stroom(v,`M${x+104} 193 Q${x+45} 182 ${x+14} 218`,t,'#1064a5'):'')+
    metLabels([['Slijpschijf en korrels',86,105,x-36,143],['Contactzone',482,209,x,220],['Werkstuk',103,254,rond?x-24:220,rond?262:238]]);
}

export function snijkant(p,s,t,v) {
  const ax=319, ay=220;
  const rad=h=>h*Math.PI/180, g=rad(p.spaanhoek);
  const flank=[ax+112*Math.sin(rad(p.vrijloop)),ay+112*Math.cos(rad(p.vrijloop))];
  // Het werkstuk beweegt omlaag tegen de snijkant. Bij een positieve spaanhoek loopt het spaanvlak schuin weg.
  const u=[Math.cos(g),Math.sin(g)], n=[Math.sin(g),-Math.cos(g)];
  const vlak=[ax+138*u[0],ay+138*u[1]];
  // Afschuifvlak van de snijkant naar het vrije oppervlak; de spaandikte volgt uit laagdikte, schuifhoek en spaanhoek.
  const laag=20+40*(p.voeding??.15), schuif=rad(30+p.spaanhoek/2), sx=ax+laag, sy=ay-laag/Math.tan(schuif);
  const dik=laag*Math.cos(schuif-g)/Math.sin(schuif), tempo=26*p.snelheid/100, traag=laag/dik;
  const breekt=s.type==='Onderbroken spaan', lang=108;
  const op=(langs,hoog)=>[ax+langs*u[0]+hoog*n[0],ay+langs*u[1]+hoog*n[1]].map(w=>w.toFixed(1)).join(' ');
  const begin=(sx-ax)*u[0]+(sy-ay)*u[1];
  // Een lamel is een plakje spaan, evenwijdig aan het afschuifvlak.
  const lamel=(a,b)=>`M${op(a,0)}L${op(b,0)}L${op(b+begin,dik)}L${op(a+begin,dik)}Z`;
  const stap=18, schuiven=(t*tempo*traag)%stap, merk=stap/traag, zakt=(t*tempo)%merk;
  const spaandeel=breekt?
    repeat(4,i=>{const a=i*30+(t*tempo*traag)%30-30, hap=Math.max(0,a);return a+22<=0?'':`<g transform="translate(0 ${-Math.max(0,a-40)*.25}) rotate(${Math.max(0,a-40)*.35} ${op(a,0)})">${pad(lamel(hap,a+22),warm)}</g>`;}):
    pad(lamel(0,lang),'#d98a62')+repeat(6,i=>{const a=i*stap+schuiven;return a>lang?'':lijn(`M${op(a,0)}L${op(a+begin,dik)}`,warm,1.6);})+
    pad(`M${op(lang,0)}Q${op(lang+34,2)} ${op(lang+36,dik*.6+22)}L${op(lang+begin*.4+6,dik+16)}Q${op(lang+begin+4,dik+6)} ${op(lang+begin,dik)}Z`,'#d98a62');
  return werkvloer()+
    pad(`M${ax} ${ay} L${vlak.join(' ')} L${vlak[0]+18} ${ay+130} L${flank.join(' ')}Z`,staal)+
    r(126,52,ax-126,268,stuk,2)+pad(`M${ax} 52H${sx}V${sy}L${ax} ${ay}Z`,'#8fd0cd')+
    lijn(`M${ax} 52V${ay}`,'#d4f5ef',1.2)+
    repeat(Math.ceil(170/merk)+1,i=>{const y=52+i*merk+zakt-merk, eind=Math.min(sx,sx);return y<54||y>sy?'':lijn(`M${ax} ${y}H${eind}`,'#2f7f86',1.4);})+
    repeat(11,i=>{const y=60+i*26+(t*tempo)%26;return y>316?'':lijn(`M134 ${y}h22`,'#d4f5ef',1.4);})+
    spaandeel+lijn(`M${ax} ${ay}L${sx} ${sy}`,'#b3261e',2.6)+
    (s.type==='Opbouwsnijkant mogelijk'?pad(`M${ax-7} ${ay+2}L${op(4,13)}L${op(26,0)}Z`,'#e28a45'):'')+
    lijn(`M${ax} ${ay} l${s.slijtage*8} ${s.slijtage*28}`,'#95470e',3)+
    lijn(`M${ax} 331V${ay}H489`,'#416478',1)+
    lijn(`M${ax+126} ${ay} A126 126 0 0 ${p.spaanhoek>=0?1:0} ${ax+126*u[0]} ${ay+126*u[1]}`,warm,2)+
    lijn(`M${ax} ${ay+74} A74 74 0 0 0 ${ax+74*Math.sin(rad(p.vrijloop))} ${ay+74*Math.cos(rad(p.vrijloop))}`,warm,2)+
    lijn(`M${ax+40*u[0]} ${ay+40*u[1]} A40 40 0 0 1 ${ax+40*Math.sin(rad(p.vrijloop))} ${ay+40*Math.cos(rad(p.vrijloop))}`,materiaal,2)+
    text('γ',ax+142,ay+142*Math.tan(g/2)+5)+text('α',ax+14,ay+92)+text('β',ax+46,ay+50)+
    stroom(v,'M222 96V176',t)+
    metLabels([['Werkstuk',52,84,150,120],['Snijkant',213,212,ax,ay],['Afschuifvlak',214,72,(ax+sx)/2,(ay+sy)/2],['Spaan',470,96,ax+58*u[0]+dik*.6*n[0],ay+58*u[1]+dik*.6*n[1]],
      ['Spaanvlak',566,206,vlak[0]-4,vlak[1]-1,'end'],['Vrijloopvlak',487,346,...flank,'end']]);
}

export function rekengrafiek(p,s) {
  const punten=Array.from({length:11},(_,i)=>[i*s.n/5,Math.PI*p.diameter*i*s.n/5000]);
  return chart('Toerental (omw/min)','Snijsnelheid (m/min)',[{name:`Ø ${p.diameter} mm`,color:materiaal,points:punten}],[s.n,s.vc]);
}
