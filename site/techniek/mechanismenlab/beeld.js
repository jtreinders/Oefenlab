import {bolt, chart, label, repeat, shaft, text} from '../machines/beeld.js';
const blue = '#105b83', orange = '#af471e';
import {BALLEN, graden} from './model.js';

const staal = 'fill="url(#staal)" stroke="#22354a" stroke-width="2"';
const lijn = (x1,y1,x2,y2,kleur,dikte) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${kleur}" stroke-width="${dikte}" stroke-linecap="round"/>`;
const lagerblok = (x,y) => `<rect x="${x-26}" y="${y-15}" width="52" height="52" rx="4" fill="url(#snede)" stroke="#22354a"/>${bolt(x-16,y+25)}${bolt(x+16,y+25)}`;
const naaf = (r, hoek, kleur) => `<g transform="rotate(${graden(hoek)})"><circle r="${r}" ${staal}/><circle r="${r*.77}" fill="url(#gietwerk)" stroke="#384d60"/>
  ${repeat(6,i=>`<circle cy="${-r*.58}" r="${r*.085}" fill="#405971" stroke="#d8e3ec" transform="rotate(${i*60})"/>`)}
  <path d="M0 ${-r+3}V${-r*.72}" stroke="${kleur}" stroke-width="6"/>${bolt(0,0,r*.18)}</g>`;
export function grafiek(overlay, x, y, naam, punten, meetpunt, limiet) {
  if (overlay !== 'Grafiek') return '';
  return chart(x,y,[{name:naam,points:punten,color:orange}],meetpunt,limiet);
}

export function cardanBeeld(p,s,t,v) {
  const plot = grafiek(v.overlay,'Ingaande hoek (°)','Uitgaand toerental (omw/min)','Uitgaande as',s.reeks,[graden(s.hoek),s.rpm]);
  if(plot)return plot;
  return `<path d="M75 199H558" stroke="#8296a8" stroke-dasharray="6 5"/>${lagerblok(125,194)}
  ${shaft(89,194,167,23)}
  <g transform="rotate(${-p.knik} 320 194)">${lagerblok(494,194)}${shaft(365,194,160,23)}
    <path d="M371 174H356Q342 174 338 154H322V177L341 194L322 211V234H338Q342 214 356 214H371Z" ${staal}/>
    <ellipse cx="333" cy="194" rx="13" ry="38" fill="none" stroke="#619bb6" stroke-width="8" transform="skewX(${Math.sin(s.uit)*23})"/>
    <ellipse cx="450" cy="194" rx="8" ry="16" fill="url(#gietwerk)"/><circle cx="${450+6*Math.cos(s.uit)}" cy="${194+13*Math.sin(s.uit)}" r="4" fill="#087f99"/>
  </g>
  <path d="M242 174H267Q282 174 282 149H300V174L281 194L300 214V239H282Q282 214 267 214H242Z" ${staal}/>
  <g transform="translate(314 194) rotate(${graden(s.hoek)})">${lijn(-27,0,27,0,'#af471e',15)}${lijn(0,-29,0,29,'#425f77',13)}
  ${bolt(-24,0,7)}${bolt(24,0,7)}${bolt(0,-26,6)}${bolt(0,26,6)}${bolt(0,0,9)}</g>
  ${label('Ingaande as',90,110,170,183)}${label('Kruisstuk',312,98,314,162)}
  ${label('Uitgaande as',555,269,432,194-p.knik*1.6,'end')}
  ${text('Geprojecteerde doorsnede',320,314)}`;
}

export function vierstangBeeld(p,s,t,v) {
  const plot=grafiek(v.overlay,'Ingaande hoek (°)','Hoek schommel (°)','Schommel',s.reeks,s.dicht?[graden(s.hoek),s.uit]:null,{x:360,y:180});
  if(plot && s.reeks.length)return plot;
  // Eén schaal voor breedte en hoogte: zo blijft elke stang even lang.
  const schaal=1.23, x = n=>190+schaal*n, y = n=>247+schaal*n;
  const basis = `<rect x="94" y="267" width="424" height="21" rx="4" fill="url(#snede)" stroke="#22354a"/>
    ${lagerblok(x(0),y(0))}${lagerblok(x(s.grond),y(0))}`;
  function stang(a,b,kleur){
    return lijn(x(a.x),y(a.y),x(b.x),y(b.y),'#22354a',19)+lijn(x(a.x),y(a.y),x(b.x),y(b.y),kleur,14)+bolt(x(b.x),y(b.y),6);
  }
  return basis+`<circle cx="${x(0)}" cy="${y(0)}" r="${schaal*p.kruk}" fill="none" stroke="#879bad" stroke-dasharray="5 4"/>`
    +stang({x:0,y:0},s.a,'#d58d46')
    +(s.dicht ? stang(s.a,s.b,'#aabbcb')+stang(s.b,{x:s.grond,y:0},'#618eaa')+bolt(x(s.b.x),y(s.b.y),6)
      +label('Koppelstang',306,37,x((s.a.x+s.b.x)/2),y((s.a.y+s.b.y)/2))+label('Schommel',541,120,x((s.b.x+s.grond)/2),y(s.b.y/2),'end')
      :text('Buiten bereik · stangen sluiten hier niet',328,110))
    +label('Kruk',67,150,x(s.a.x)/2+x(0)/2,y(s.a.y/2))+bolt(x(0),y(0),10)+bolt(x(s.grond),y(0),10);
}

export function vliegwielBeeld(p,s,t,v) {
  const plot=grafiek(v.overlay,'Krukhoek (°)','Toerental (omw/min)','Vliegwiel',s.reeks,[graden(s.hoek),s.rpm],{x:360});
  if(plot)return plot;
  return `${lagerblok(138,186)}${shaft(115,186,225,19)}
    <g transform="translate(328 186)" filter="url(#diepte)">
    <circle r="118" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>${naaf(109,s.hoek,orange)}</g>
    ${label('Vliegwielrand',523,106,407,112,'end')}${label('Krukas',68,98,156,174)}
    ${text('Bekijk de markering en het toerental tijdens één omwenteling.',320,334)}`;
}

export function koppelingBeeld(p,s,t,v) {
  const plot=grafiek(v.overlay,'Tijd in het model (s)','Uitgaand toerental (omw/min)','Uitgaande as',s.reeks,[s.tijd,s.uitRpm],{x:6,y:p.rpm});
  if(plot)return plot;
  const veren=repeat(3,i=>{
    const y=114+i*69;
    return `<path d="M380 ${y}h9l5 -7 8 14 8 -14 8 14 8 -14 5 7h8" fill="none" stroke="#34516a" stroke-width="3"/>`;
  });
  return `<path d="M56 185H580" stroke="#7f93a8" stroke-dasharray="5 5"/>${lagerblok(110,185)}${lagerblok(530,185)}
  ${shaft(60,185,235,26)}${shaft(332,185,242,22)}
  <rect x="263" y="79" width="29" height="212" rx="5" ${staal}/>
  <path d="M292 85H444V110 M292 284H444V261" fill="none" stroke="#546d83" stroke-width="12"/>
  <rect x="312" y="96" width="13" height="178" rx="3" fill="url(#koper)" stroke="#22354a"/>
  <rect x="325" y="103" width="15" height="164" ${staal}/>
  <rect x="340" y="97" width="16" height="176" rx="3" fill="url(#koper)" stroke="#22354a"/>
  <rect x="356" y="95" width="24" height="180" rx="3" ${staal}/>${veren}
  <path d="M290 100H312M290 267H312M340 100H356M340 267H356" stroke="${s.slipVermogen>20?'#af471e':'#586f87'}" stroke-width="4"/>
  <g transform="translate(190 185) scale(.28 1)">${naaf(47,s.hoekIn,orange)}</g>
  <g transform="translate(472 185) scale(.28 1)">${naaf(39,s.hoekUit,blue)}</g>
  ${label('Vliegwiel',79,51,271,86)}${label('Wrijvingsplaat',320,45,331,97)}
  ${label('Drukplaat en veren',574,61,369,98,'end')}
  ${text(s.synchroon?'Beide assen draaien even snel':'De platen slippen zolang de toerentallen verschillen',320,331)}`;
}

export function lagerBeeld(p,s,t,v) {
  const plot=grafiek(v.overlay,'Tijd (s)','Relatief trillingssignaal','Buitenring',s.reeks,[s.tijd,s.signaal],{x:s.venster});
  if(plot)return plot;
  return `<g transform="translate(317 175)" filter="url(#diepte)">
    <rect x="-148" y="-120" width="296" height="240" rx="36" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>
    ${repeat(4,i=>bolt(i%2?-125:125,i<2?-98:98,9))}
    <circle r="115" ${staal}/><circle r="96" fill="#eaf3fb" stroke="#526982" stroke-width="2"/>
    <circle r="83" fill="none" stroke="${s.film>=1?'#3998b3':'#d69b65'}" stroke-width="${Math.min(10,4+s.film*3)}"/>
    <circle r="67" ${staal}/><circle r="52" fill="url(#gietwerk)" stroke="#22354a"/>
    <path d="M0 0V-42" stroke="#22354a" stroke-width="7" transform="rotate(${graden(s.rot)})"/>
    ${repeat(BALLEN,i=>`<g transform="rotate(${graden(s.kooi)+i*360/BALLEN})"><circle cy="-82" r="14" fill="url(#staal)" stroke="#22354a" stroke-width="2"/></g>`)}
    <path d="M-95 0H-108L-104 -7H-96Z" fill="${p.loopbaan==='Put in de buitenring'?'#af471e':'#b0c1cf'}" transform="rotate(90)"/>
    ${v.flow?`<path d="M0 -155V-116" stroke="#af471e" stroke-width="4" marker-end="url(#pijl)"/>`:''}
  </g>
  ${label('Radiale belasting',94,34,310,26)}${label('Buitenring',560,81,418,125,'end')}
  ${label('Kogels en kooi',61,225,240,201)}${label('As en binnenring',564,254,369,183,'end')}
  ${text(p.loopbaan==='Put in de buitenring'?'Put in de buitenring bovenaan · bekijk het trillingssignaal':'De kooi draait langzamer dan de as.',320,331)}`;
}
