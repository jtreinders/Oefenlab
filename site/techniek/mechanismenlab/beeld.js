import {bolt, chart, label, repeat, shaft, text} from '../machines/beeld.js';
const blue = '#105b83', orange = '#af471e';
import {BALLEN, graden, kruisstand, radialen} from './model.js';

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
  const {A,B,u}=kruisstand(s.hoek,p.knik), ink='#22354a';
  // Schuin van boven gezien. Wat het dichtst bij de kijker zit, wordt het laatst getekend.
  const kijk=radialen(38), kantel=radialen(20), maat=1.12;
  const zie=([x,y,z])=>{
    const h=x*Math.cos(kijk)-z*Math.sin(kijk), d=x*Math.sin(kijk)+z*Math.cos(kijk);
    return [330+maat*h, 196-maat*(y*Math.cos(kantel)-d*Math.sin(kantel)), y*Math.sin(kantel)+d*Math.cos(kantel)];
  };
  const maal=(v,n)=>v.map(c=>c*n), plus=(v,w)=>v.map((c,i)=>c+w[i]);
  const staaf=(a,b,dik,[donker,midden,licht],diep)=>{
    const p0=zie(a),p1=zie(b),lijnen=[[ink,dik+3],[donker,dik],[midden,dik*.62],[licht,dik*.2]];
    return {z:diep??(p0[2]+p1[2])/2,svg:`<g fill="none" stroke-linecap="round">${lijnen.map(([k,w])=>`<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" stroke="${k}" stroke-width="${w.toFixed(1)}"/>`).join('')}</g>`};
  };
  const in_=['#8a4d2f','#c98b5b','#f0d0a8'], uit_=['#4b6c86','#8fb0c4','#e2eef5'], kruis=['#5a6b7a','#a9b8c4','#f3f7fa'];
  const as=[1,0,0], R=46, D=58, delen=[];
  const vork=(richting,arm,kleur)=>{
    const voet=maal(richting,D);
    delen.push(staaf(plus(voet,maal(arm,R)),plus(voet,maal(arm,-R)),19,kleur));
    for(const k of [1,-1]){
      const oog=maal(arm,k*R);
      delen.push(staaf(plus(voet,oog),oog,19,kleur));
      const [x,y,z]=zie(maal(arm,k*(R+9)));
      delen.push({z:z+3,svg:`<circle cx="${x}" cy="${y}" r="8" fill="${kleur[1]}" stroke="${ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="${ink}"/>`});
    }
  };
  // De assen, met een streep op het oppervlak die met de as meedraait.
  const aslijn=(richting,arm,kleur,lengte)=>{
    delen.push(staaf(maal(richting,D),maal(richting,lengte),24,kleur));
    const kant=maal(arm,10.5), van=plus(maal(richting,D+16),kant), tot=plus(maal(richting,lengte-6),kant);
    const z=zie(kant)[2]; if(z<4)return;
    const [x0,y0]=zie(van),[x1,y1]=zie(tot);
    delen.push({z:200,svg:`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`});
  };
  aslijn(maal(as,-1),A,in_,205);aslijn(u,B,uit_,205);
  vork(maal(as,-1),A,in_);vork(u,B,uit_);
  delen.push(staaf(maal(A,-R),maal(A,R),13,kruis),staaf(maal(B,-R),maal(B,R),13,kruis));
  const blok=richting=>{const [x,y]=zie(maal(richting,176));return `<rect x="${x-23}" y="${y-24}" width="46" height="66" rx="5" fill="url(#snede)" stroke="${ink}"/>${bolt(x-13,y+31)}${bolt(x+13,y+31)}`;};
  const [ix,iy]=zie(maal(as,-150)),[ox,oy]=zie(maal(u,150));
  return `${blok(maal(as,-1))}${blok(u)}${delen.sort((a,b)=>a.z-b.z).map(d=>d.svg).join('')}
  ${label('Ingaande as met vork',34,92,ix,iy)}${label('Uitgaande as met vork',610,322,ox,oy,'end')}
  ${label('Kruisstuk',330,64,330,196)}
  ${text('Beide vorken en het kruisstuk draaien mee',205,346)}`;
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
  // Schuin van opzij gezien: de as gaat door het midden van het wiel heen.
  return `${lagerblok(138,186)}${lagerblok(520,186)}${shaft(328,186,236,19)}
    <g transform="translate(346 186) scale(.5 1)"><circle r="118" fill="#7f93a5" stroke="#22354a" stroke-width="3"/></g>
    <path d="M328 68H346V304H328Z" fill="#8fa3b4"/><path d="M328 68H346M328 304H346" stroke="#22354a" stroke-width="2"/>
    <g transform="translate(328 186) scale(.5 1)">
    <circle r="118" fill="url(#snede)" stroke="#22354a" stroke-width="3"/>${naaf(109,s.hoek,orange)}</g>
    ${shaft(115,186,213,19)}
    ${label('Vliegwielrand',523,86,374,104,'end')}${label('Krukas',68,98,156,174)}
    ${text('Bekijk de markering en het toerental tijdens één omwenteling.',320,334)}`;
}

export function koppelingBeeld(p,s,t,v) {
  const plot=grafiek(v.overlay,'Tijd in het model (s)','Uitgaand toerental (omw/min)','Uitgaande as',s.reeks,[s.tijd,s.uitRpm],{x:6,y:p.rpm});
  if(plot)return plot;
  // Ontkoppeld: de drukplaat wijkt terug en de wrijvingsplaat komt vrij van het vliegwiel. Gekoppeld: alles ligt tegen elkaar.
  const los=p.pedaal==='Ingetrapt', plaat=los?9:-20, druk=los?18:-20;
  const veren=repeat(3,i=>{
    const y=114+i*69;
    const x=380+druk, w=(439-x)/6;
    return `<path d="M${x} ${y}h${w}l${w/2} -7 ${w} 14 ${w} -14 ${w} 14 ${w/2} -7h${w}" fill="none" stroke="#34516a" stroke-width="3"/>`;
  });
  return `<path d="M56 185H580" stroke="#7f93a8" stroke-dasharray="5 5"/>${lagerblok(110,185)}${lagerblok(530,185)}
  ${shaft(60,185,235,26)}${shaft(332,185,242,22)}
  <rect x="263" y="79" width="29" height="212" rx="5" ${staal}/>
  <path d="M292 85H444V110 M292 284H444V261" fill="none" stroke="#546d83" stroke-width="12"/>
  <g transform="translate(${plaat} 0)"><rect x="312" y="96" width="13" height="178" rx="3" fill="url(#koper)" stroke="#22354a"/>
  <rect x="325" y="103" width="15" height="164" ${staal}/>
  <rect x="340" y="97" width="16" height="176" rx="3" fill="url(#koper)" stroke="#22354a"/></g>
  <rect x="${356+druk}" y="95" width="24" height="180" rx="3" ${staal}/>${veren}
  ${!los&&s.slipVermogen>20?`<path d="M292 98V272M336 98V272" stroke="#e0561f" stroke-width="4" stroke-dasharray="5 7"/>`:''}
  ${los?`<path d="M404 300H440" stroke="#af471e" stroke-width="4" marker-end="url(#pijl)"/>`:''}
  <g transform="translate(190 185) scale(.28 1)">${naaf(47,s.hoekIn,orange)}</g>
  <g transform="translate(472 185) scale(.28 1)">${naaf(39,s.hoekUit,blue)}</g>
  ${label('Vliegwiel',79,51,271,86)}${label('Wrijvingsplaat',320,45,331+plaat,97)}
  ${label('Drukplaat en veren',574,61,369+druk,98,'end')}
  ${text(los?'Ontkoppeld: de plaat ligt vrij en brengt geen koppel over':s.synchroon?'Beide assen draaien even snel':'De platen slippen zolang de toerentallen verschillen',320,331)}`;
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
    <g data-kooi transform="rotate(${graden(s.kooi)})"><circle r="82" fill="none" stroke="#7a5a24" stroke-width="9"/><circle r="82" fill="none" stroke="#d9b65c" stroke-width="6"/></g>
    ${repeat(BALLEN,i=>`<g transform="rotate(${graden(s.kooi)+i*360/BALLEN})"><circle cy="-82" r="17" fill="#d9b65c" stroke="#7a5a24" stroke-width="1.5"/><circle cy="-82" r="14" fill="url(#staal)" stroke="#22354a" stroke-width="2"/></g>`)}
    <path d="M-95 0H-108L-104 -7H-96Z" fill="${p.loopbaan==='Put in de buitenring'?'#af471e':'#b0c1cf'}" transform="rotate(90)"/>
    ${v.flow?`<path d="M0 -155V-116" stroke="#af471e" stroke-width="4" marker-end="url(#pijl)"/>`:''}
  </g>
  ${label('Radiale belasting',94,34,310,26)}${label('Buitenring',560,81,418,125,'end')}
  ${label('Kogels en kooi',61,225,240,201)}${label('As en binnenring',564,254,369,183,'end')}
  ${text(p.loopbaan==='Put in de buitenring'?'Put in de buitenring bovenaan · bekijk het trillingssignaal':'De kooi draait langzamer dan de as.',320,331)}`;
}
