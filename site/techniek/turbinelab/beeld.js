import {pointsPath,STOOM,WATER} from './doorstroming.js';
import {warmtekleur, warmteschaal, bearing, bolt, chart, flow, label, motor, pipe, repeat, shaft, text, blue, cyan, green, orange} from '../machines/beeld.js';

const blade = (x,y,h,w,turn,color='staal') => `<path d="M${x-w/2} ${y} Q${x+w/2} ${y-h*.63} ${x+turn} ${y-h} L${x+turn+w*.55} ${y-h*.98} Q${x+w} ${y-h*.42} ${x+w/2} ${y}Z" fill="url(#${color})" stroke="#264257" stroke-width="1.3"/>`;
// Binnenwand van de behuizing als lijn van punten: y op plek x (lineair tussen de punten).
const along=(points,x)=>{
  for(let i=1;i<points.length;i++){
    const [x0,y0]=points[i-1],[x1,y1]=points[i];
    if(x<=x1||i===points.length-1)return y0+(y1-y0)*Math.min(1,Math.max(0,(x-x0)/(x1-x0)));
  }
};
const curve=(a,c,b,n=16)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return [v*v*a[0]+2*u*v*c[0]+u*u*b[0],v*v*a[1]+2*u*v*c[1]+u*u*b[1]];});
// Leidschoepen (koper) zitten vast aan de behuizing en wijzen naar de as; ze draaien niet mee.
// Rotorschoepen (staal) zitten op de as en bewegen wel.
function stages(xs,heights,t,axis,reaction,wall) {
  return xs.map((x,i)=>{
    const h=heights[i], top=along(wall.top,x-24)-1, bottom=along(wall.bottom,x-23)+1, clear=15, scheef=reaction?15:9, n=16;
    // Rotorwiel van opzij: de schoepen aan de voorkant schuiven langs, met de draaiing van de as mee.
    const rij=Array.from({length:n},(_,k)=>2*Math.PI*(k/n+t)).filter(a=>Math.sin(a)>-.02).sort((a,b)=>Math.sin(a)-Math.sin(b)).map(a=>{
      const c=Math.cos(a), d=Math.sin(a)*Math.PI*h/n*.62+1.2, y0=axis-15*c, y1=axis-h*c;
      return `<path d="M${x-3} ${(y0-d*.4).toFixed(1)}L${x-4} ${(y1-d).toFixed(1)}L${x+13} ${(y1+d-scheef*Math.sin(a)*.4).toFixed(1)}L${x+9} ${(y0+d*.4).toFixed(1)}Z" fill="url(#staal)" stroke="#264257" stroke-width="1.1"/>`;}).join('');
    return `<g>${blade(x-24,top,-(axis-clear-top),9,11,'koper')}${blade(x-23,bottom,bottom-axis-clear,9,11,'koper')}
      <g data-rotor="${i}">${rij}</g><rect x="${x-6}" y="${axis-15}" width="18" height="30" rx="4" fill="url(#staal)" stroke="#344d65" stroke-width="1.4"/>
    </g>`;
  }).join('');
}
const steamWall={top:curve([92,159],[234,142],[424,93]),bottom:curve([92,208],[236,218],[424,263])};
const gasWall={top:[[148,126],[253,146],[289,116],[371,132],[443,146],[570,131]],bottom:[[142,234],[250,204],[287,231],[371,224],[439,207],[562,224]]};
export function steamView(p,r,t,v) {
  const shaftActive=p.flow>0;
  const stagePressure= p.type==='Impuls' ? 'Druk daalt vooral in de leidschoepen' : 'Druk daalt in leidschoepen én rotorschoepen';
  const walls='M86 147 Q209 126 391 84 L431 78 L441 277 L389 271 Q213 235 86 220Z';
  const warm=v.overlay==='Temperatuur';
  // Kleurverloop uit de berekende temperatuur na elke trap; dezelfde getallen staan in beeld.
  const verloop=warm?`<linearGradient id="stoomwarmte" gradientUnits="userSpaceOnUse" x1="92" x2="424">${r.temperatures.map((k,i)=>`<stop offset="${i/4}" stop-color="${warmtekleur(k-273.15,0,650)}"/>`).join('')}</linearGradient>`:'';
  return `${verloop}${pipe(pointsPath(STOOM.inlaat),30)}${pipe(pointsPath(STOOM.uitlaat),30)}
    <path d="${walls}" fill="url(#snede)" stroke="#30495d" stroke-width="4"/>
    <path d="M92 159 Q234 142 424 93 V263 Q236 218 92 208Z" fill="${warm?'url(#stoomwarmte)':'url(#water)'}" stroke="#30495d" stroke-width="2"/>
    ${pipe(pointsPath(STOOM.inlaat.slice(1)),24)}${pipe(pointsPath(STOOM.uitlaat.slice(0,2)),24)}
    ${v.flow&&shaftActive?flow(pointsPath([...STOOM.inlaat,...STOOM.kamer.slice(1),...STOOM.uitlaat.slice(1)]),t,blue,2.4):''}
    ${shaft(66,185,468,22)}${bearing(92,185,21)}${bearing(433,185,26)}
    ${stages([151,219,293,373],[30,42,55,72],t,185,p.type==='Reactie',steamWall)}
    ${motor(479,135,105)}
    ${repeat(10,i=>bolt(108+i*34,145-i*5.9,4))}
    ${repeat(8,i=>bolt(130+i*37,218+i*5.5,4))}
    
    ${label('Stoominlaat',29,285,54,239)}${label('Leidschoep',147,74,137,160)}
    ${label('Rotorschoep',254,42,311,145)}${label('Generator',581,92,527,159,'end')}
    ${label('Aandrijfas',265,314,285,188)}${label('Stoomuitlaat',597,274,511,309,'end')}
    ${v.overlay!=='Geen'?r.pressures.slice(1).map((value,i)=>text(v.overlay==='Temperatuur'?`${Math.round(r.temperatures[i+1]-273.15)} °C`:`${value.toFixed(1)} bar`,150+i*69,253+i*8)).join(''):''}
    ${warm?warmteschaal(95,318,100,0,650):''}${text(stagePressure,320,344)}`;
}

// Tandwiel van opzij: de tanden schuiven langs de voorkant.
const tandrad=(x,y,straal,omw,n)=>`<rect x="${x-8}" y="${y-straal}" width="16" height="${2*straal}" rx="1.5" fill="#d5e0e8" stroke="#30495d" stroke-width="1.5"/>`+
  Array.from({length:n},(_,i)=>2*Math.PI*(i/n+omw)).filter(a=>Math.sin(a)>.15).map(a=>`<path d="M${x-7} ${(y-straal*Math.cos(a)).toFixed(1)}h14" stroke="#30495d" stroke-width="1.6"/>`).join('');
// Brandstof komt door een verstuiver de verbrandingskamer in en verbrandt daar doorlopend.
const brander=(aan,t)=>[[1,149],[-1,207]].map(([k,y])=>{
  const w=Math.sin(t*41+k)*3, w2=Math.cos(t*57+k)*2;
  return `<path d="M291 ${y-k*42}V${y}H299" fill="none" stroke="#30495d" stroke-width="7"/><path d="M291 ${y-k*42}V${y}H299" fill="none" stroke="#e8c65a" stroke-width="3.5"/>`+
    (aan?`<path d="M300 ${y}Q312 ${y-11+w2} ${341+w} ${y+w2}Q312 ${y+11+w2} 300 ${y}Z" fill="#e2571e"/><path d="M301 ${y}Q309 ${y-6} ${324+w} ${y+w2*.5}Q309 ${y+6} 301 ${y}Z" fill="#ffd45e"/>`:'');}).join('');
export function gasView(p,r,t,v,mode='gas') {
  const tijd=t;
  const turboFan = mode==='jet'&&p.type==='Turbofan';
  const propeller = mode==='prop';
  const spinning = p.flow>0;
  const stationary=mode==='gas';
  // Boven- en onderwand als losse delen: de inlaat en (bij een straalmotor) de uitlaat zijn open.
  const wanden=['M63 104 Q100 97 136 109 L249 130 L289 101 Q336 90 374 119 L444 133 L570 113 L593 139 L590 145 L570 131 L443 146 L371 132 Q333 110 289 116 L253 146 L148 126 Q119 108 72 119Z',
    'M63 254 Q95 259 134 249 L247 221 L281 243 Q333 265 372 237 L439 223 L559 242 L593 218 L590 209 L562 224 L439 207 L371 224 Q329 251 287 231 L250 204 L142 234 Q105 243 72 241Z'];
  // Een schoepenwiel van opzij: elk blad beweegt voor de as langs op en neer. Alleen de voorste helft is zichtbaar.
  const waaier=(x,midden,naaf,top,aantal=12,t=tijd)=>`<g data-waaier="${top}"><rect x="${x-9}" y="${midden-naaf}" width="26" height="${2*naaf}" rx="6" fill="url(#gietwerk)" stroke="#30495d" stroke-width="1.5"/>
    ${Array.from({length:aantal},(_,i)=>2*Math.PI*(i/aantal+t)).filter(h=>Math.sin(h)>-.05).sort((p,q)=>Math.sin(p)-Math.sin(q)).map(h=>{const c=Math.cos(h), y0=midden-naaf*c, y1=midden-top*c;
      return `<path d="M${x} ${y0} L${x-7} ${y1} L${x+11} ${y1+4*Math.sin(h)} L${x+8} ${y0+3}Z" fill="url(#staal)" stroke="#30495d" stroke-width="1.3"/>`;}).join('')}
    <path d="M${x-9} ${midden-naaf} Q${x-34} ${midden-8} ${x-36} ${midden} Q${x-34} ${midden+8} ${x-9} ${midden+naaf}Z" fill="url(#staal)" stroke="#30495d" stroke-width="1.5"/></g>`;
  return `<ellipse cx="320" cy="292" rx="240" ry="12" fill="#e1e9f1"/>
    ${turboFan?`<path d="M14 62 Q80 50 185 62 L520 82 L604 104 L602 114 L540 98 L22 82Z M14 298 Q80 310 185 298 L520 278 L604 256 L602 246 L540 262 L22 278Z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2.5"/><path d="M22 82 L540 98 L602 114 V246 L540 262 L22 278Z" fill="#e3f5fc"/>`:''}
     ${stationary?pipe('M480 204 V290 H606',28,'#ffd3b1'):''}
    <g fill="url(#snede)" stroke="#253e54" stroke-width="2.5" filter="url(#diepte)">${wanden.map(d=>`<path d="${d}"/>`).join('')}${stationary?'<path d="M590 145 L593 139 V218 L590 209Z"/>':''}</g>
    <path d="M72 119 Q119 108 148 126 L253 146 L289 116 Q333 110 371 132 L443 146 L570 131 L590 145 V209 L562 224 L439 207 L371 224 Q329 251 287 231 L250 204 L142 234 Q105 243 72 241Z" fill="url(#water)"/>
    <path d="M253 146 L288 117 Q333 110 371 132 L443 146 L570 131 L590 145 V209 L562 224 L439 207 L371 224 Q329 251 287 231 L250 204Z" fill="url(#heet)" opacity="${v.overlay==='Temperatuur'?1:0.72}"/>
    <path d="M268 151 L302 131 H349 L371 144 L349 166 H297Z M269 202 L305 221 H350 L374 210 L349 194 H302Z" fill="url(#koper)" stroke="#523b32" stroke-width="2"/>
    ${brander(spinning&&p.fuel!==0,t)}
    ${repeat(8,i=>`<path d="M${300+i*7} 132 v12 M${300+i*7} 205 v12" stroke="#ead1a8" stroke-width="1.5"/>`)}
    ${stationary?pipe('M480 204 V246',22,'#ffd3b1'):''}
    ${v.flow&&spinning?flow(turboFan?'M4 214 H76 Q165 207 250 201':'M44 212 Q165 205 250 201',t,blue,2.3)+flow(stationary?'M250 201 Q309 213 354 205 H480 V290 H602':'M250 201 Q309 213 354 205 Q465 199 612 212',t,orange,2.4):''}
    ${propeller?shaft(98,180,400,17):shaft(61,180,stationary?452:437,17)}${bearing(127,180,15)}${bearing(476,180,17)}
    ${stages([155,181,207,232],[49,42,33,27],t,180,false,gasWall)}${stages([385,414,444],[35,43,49],t,180,false,gasWall)}
    ${turboFan?`${shaft(38,180,30,17)}${waaier(40,180,26,97)}`:''}
    ${propeller?`${shaft(40,180,34,13)}${waaier(44,180,18,102,4,t/7)}
      <rect x="57" y="152" width="56" height="74" rx="10" fill="#f1f6f9" stroke="#30495d" stroke-width="2.5"/>${shaft(62,180,14,11)}${shaft(94,180,20,13)}${shaft(64,202,42,7)}
      ${tandrad(74,180,17,t/7,24)}${tandrad(74,202,5,-t/2.14,7)}${tandrad(98,202,15,-t/2.14,21)}${tandrad(98,180,7,t,10)}`:''}
    ${stationary?motor(506,134,88):''}
    
    ${v.flow&&spinning&&turboFan?flow('M4 93 H140 L540 106 L612 124',t,cyan)+flow('M4 267 H140 L540 254 L612 236',t,cyan):''}
    ${v.flow&&spinning&&propeller?flow('M11 92 Q52 80 94 93 H175',t,cyan)+flow('M11 270 Q52 286 94 272 H175',t,cyan):''}
    ${label(propeller?'Propeller':turboFan?'Fan':'Luchtinlaat',54,turboFan?40:49,turboFan?42:propeller?43:91,turboFan?101:137)}
    ${(turboFan?label('Compressor · lucht',30,334,160,214):label('Compressor · lucht',172,71,206,151))}${label('Verbrandingskamer',turboFan?290:305,38,331,133,'middle')}
    ${(turboFan?label('Turbine · rookgas',400,38,413,148):label('Turbine · rookgas',446,84,413,148))}${label(mode==='gas'?'Generator':'Uitlaat',602,38,554,171,'end')}
    ${v.overlay==='Temperatuur'&&r.temperatures?[[95,285],[250,285],[372,285],[566,266]].map(([x,y],i)=>`<rect x="${x-33}" y="${y-15}" width="66" height="20" rx="5" fill="#fff" opacity=".9"/>${text(`${Math.round(r.temperatures[i]-273.15)} °C`,x,y)}`).join(''):''}
    ${label(propeller?'Reductiekast':'Gedeelde as',turboFan?230:187,333,propeller?91:285,propeller?222:184)}
    ${turboFan?label('Bypasslucht',498,328,464,257):''}
    ${stationary?label('Rookgas uit',602,331,579,290,'end'):''}`;
}

export function waterView(p,r,t,v) {
  const active = r.flow>0, routes=WATER[p.type];
  const moving=v.flow&&active;
  if(p.type==='Pelton'){
    const drain=routes.afvoer.slice(-3);
    return `${pipe(pointsPath(routes.inlaat),44)}
      <path d="M156 82 L233 102 V116 L157 136Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/><path d="M159 95 L222 107 V112 L159 124Z" fill="url(#water)" stroke="#36546a"/>
      <rect x="186" y="64" width="290" height="267" rx="25" fill="url(#snede)" stroke="#2b485d" stroke-width="3"/>
      <rect x="197" y="76" width="268" height="244" rx="19" fill="#eefaff" stroke="#29465c" stroke-width="2"/>
      <path d="M195 93 L233 102 V116 L195 125Z" fill="#dcf0f9" stroke="#36546a"/>
      ${pipe(pointsPath(drain),23)}
      <path d="M305 302 Q333 315 363 302 L350 318 H318Z" fill="#dcf0f9" stroke="#30495d" stroke-width="1.5"/>
      <g transform="translate(334 198) rotate(${active?t*360:0})"><circle r="65" fill="url(#staal)" stroke="#30495d" stroke-width="3"/>
        ${repeat(15,i=>`<g transform="rotate(${i*24})"><path d="M-22 -80 Q-30 -105 -6 -111 L0 -104 L6 -111 Q30 -105 22 -80 Q15 -69 0 -74 Q-15 -69 -22 -80Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/><path d="M0 -104 V-75 M-15 -92 Q-12 -103 -4 -97 M15 -92 Q12 -103 4 -97" fill="none" stroke="#526d86" stroke-width="2"/></g>`)}${bearing(0,0,24)}</g>
      ${moving?flow(pointsPath([...routes.inlaat,...routes.straal.slice(1)]),t,blue,4)+flow(pointsPath(routes.afvoer),t,cyan,2.4):''}
      ${label('Straalpijp',84,51,190,103)}${label('Dubbele Peltonbakjes',581,64,388,101,'end')}${label('Wiel en as',592,262,335,200,'end')}
      ${label('Waterafvoer',593,326,446,335,'end')}${text('Vrije waterstraal',72,26,'start')}
      <g><circle cx="556" cy="142" r="54" fill="#f3fafd" stroke="#516c80" stroke-width="2"/>
      <path d="M566 142Q578 139 586 128Q592 112 576 104Q600 100 600 124Q600 142 582 142Q600 142 600 160Q600 184 576 180Q592 172 586 156Q578 145 566 142Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
      <path d="M504 137H563V147H504Z" fill="#a5d6e8"/><path d="M563 140Q584 134 580 118Q574 106 530 112M563 144Q584 150 580 166Q574 178 530 172" fill="none" stroke="#a5d6e8" stroke-width="6"/>
      ${moving?flow('M504 142H562Q584 134 580 118Q574 106 526 112',t,blue,2)+flow('M504 142H562Q584 150 580 166Q574 178 526 172',t,blue,2):''}</g>
      ${text('Eén bakje van boven',556,213)}`;
  }
  const axial=p.type==='Kaplan';
  const casing='M190 117 Q219 104 240 103 H400 Q423 104 450 117 V198 Q435 221 404 234 L432 323 H208 L236 234 Q206 220 190 198Z';
  const chamber='M201 132 Q219 118 240 118 H400 Q421 118 439 132 V197 Q420 211 391 226 L417 316 H223 L249 226 Q220 211 201 197Z';
  const shimmer=.75+.25*Math.cos(2*Math.PI*(active?t:0))**2;
  const pitch=12+p.blade*.17;
  const vanes=axial ? `M310 183 Q282 ${171-pitch*.2} 244 ${178+pitch*.45} L238 ${185+pitch*.45} Q274 199 310 198Z M330 183 Q358 ${171-pitch*.2} 396 ${178+pitch*.45} L402 ${185+pitch*.45} Q366 199 330 198Z` : 'M308 171 Q270 145 242 156 L240 168 Q257 189 305 201Z M332 171 Q370 145 398 156 L400 168 Q383 189 335 201Z';
  const opening=8+(100-p.blade)*.25, dikte=axial?1.2+2.4*p.blade/100:2.8;
  // Kaplan: elke leidschoep draait om zijn midden. Dicht liggen ze dwars op de stroom en raken ze elkaar; open staan ze in de stroomrichting.
  const kant=p.blade/100*82*Math.PI/180, dx=(10.5*Math.cos(kant)).toFixed(1)*1, dy=(10.5*Math.sin(kant)).toFixed(1)*1;
  const gate=axial?[240.5,261.5].map(m=>`M${m-dx} ${143-dy}L${m+dx} ${143+dy}`).join('')+[378.5,399.5].map(m=>`M${m+dx} ${143-dy}L${m-dx} ${143+dy}`).join(''):`M223 133 L258 ${133+opening} M382 ${133+opening} L417 133`;
  return `${pipe(pointsPath(routes.inlaat),32)}${pipe(pointsPath(routes.inlaat2),32)}
    <path d="${casing}" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>
    <path d="${chamber}" fill="url(#water)" stroke="#30495d" stroke-width="2"/>
    <path d="M224 309 H416 V329 H224Z" fill="url(#water)"/><path d="M224 306 V329 M416 306 V329" stroke="#30495d" stroke-width="2"/>
    ${pipe(pointsPath(routes.inlaat),30)}${pipe(pointsPath(routes.inlaat2),30)}
    <rect x="309" y="42" width="22" height="146" rx="4" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <rect x="290" y="20" width="60" height="36" rx="6" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>
    <path d="M299 29 H341 M299 37 H341 M299 45 H341" stroke="#64788b" stroke-width="3"/>
    ${bearing(320,101,17)}
    ${moving?flow(pointsPath([...routes.inlaat,...routes.links.slice(1)]),t,blue,dikte)+flow(pointsPath([...routes.inlaat2,...routes.rechts.slice(1)]),t,cyan,dikte):''}
    <path d="${gate}" fill="none" stroke="#687f93" stroke-width="${axial?5:7}" stroke-linecap="round"/>
    <g transform="translate(320 190) scale(${shimmer} 1) translate(-320 -190)"><path d="${vanes}" fill="url(#staal)" stroke="#30495d" stroke-width="2"/></g>
    <path d="M307 177 Q320 172 333 177 L333 207 Q320 216 307 207Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    
    ${label(axial?'Instroom rond de as':'Spiraalhuis in doorsnede',64,91,axial?251:202,axial?88:151)}${label('Generator en as',579,51,319,56,'end')}
    ${label('Leidschoepen',69,236,251,146)}${label(axial?'Verstelbare schoepen':'Francis-loper',586,231,369,190,'end')}
    ${label('Zuigbuis',518,313,398,282)}
    <g transform="translate(99 289)"><circle r="44" fill="#eaf6fa" stroke="#516c80" stroke-width="2"/><g transform="rotate(${active?t*360:0}) scale(.59)">${axial?repeat(4,i=>`<path d="M-7 -4 Q-4 -32 18 -59 Q${20+p.blade*.17} -60 ${30+p.blade*.19} -46 Q${25+p.blade*.14} -25 6 8Z" transform="rotate(${i*90})" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>`):`<circle r="58" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>${repeat(11,i=>`<path d="M5 -57 Q41 -48 9 -15 L-5 -19 Q13 -40 -4 -57Z" transform="rotate(${i*360/11})" fill="url(#gietwerk)" stroke="#30495d" stroke-width="1.5"/>`)}`} ${bearing(0,0,15)}</g></g>${text('Loper van boven',99,346)}
    ${text(axial?'Axiaal door de loper, rond de as.':'Radiaal in, axiaal uit via de zuigbuis.',409,349)}`;
}

export function cycleChart(r) {
  const t=r.temperatures;
  // Ideaal-gas entropieverschillen per kilogram lucht, ten opzichte van toestand 1.
  const s=(temperature,pressure)=>1.005*Math.log(temperature/t[0])-0.287*Math.log(pressure);
  const states=[[0,t[0]],[s(t[1],r.ratio),t[1]],[s(t[2],r.ratio),t[2]],[s(t[3],1),t[3]]];
  const isobar=(from,to,pressure)=>Array.from({length:17},(_,i)=>{
    const temperature=from+(to-from)*i/16;
    return [s(temperature,pressure),temperature];
  });
  const points=[states[0],...isobar(t[1],t[2],r.ratio),...isobar(t[3],t[0],1)];
  return chart('Specifiek entropieverschil (kJ/kg·K)','Temperatuur (K)',[
    {name:'Brayton',color:orange,points:points.map(([x,y])=>[Math.max(0,x),y])}
  ]);
}

export function plantView(p,r,t,v) {
  if(v.overlay==='Brayton T-s'||v.overlay==='T-s-diagram'&&['Gasturbinecentrale','Combinatiecentrale'].includes(p.type))return cycleChart(r.gas);
  if(v.overlay==='Rankine T-s'||v.overlay==='T-s-diagram'&&p.type==='Stoomcentrale'){
    const pumpEntropy=p.cycle==='Ideaal'?0.65:0.66;
    const points=[[0.65,319],[pumpEntropy,322],[1.3,373],[2.29,470],[3.21,568],[5.74,568],[6.66,753],[r.rank.exhaustEntropy,319],[0.65,319]];
    // Afgeronde verzadigingspunten van water, van de vloeistofgrens via het
    // kritieke punt naar de dampgrens. De lijnen interpoleren de punten.
    const saturation=[[0,273],[0.65,319],[1.31,373],[1.84,423],[2.33,473],[2.79,523],[3.25,573],[3.78,623],[4.41,647],
      [5.21,623],[5.70,573],[6.07,523],[6.43,473],[6.84,423],[7.35,373],[8.15,319],[9.15,273]];
    return chart('Specifieke entropie (kJ/kg·K)','Temperatuur (K)',[
      {name:'Rankine',color:orange,points},{name:'Verzadigingsgrens',color:'#61768b',points:saturation}
    ]);
  }
  if(v.overlay==='Sankey'){
    const h=160, electric=h*r.efficiency, loss=h-electric;
    const fromGas=p.type==='Combinatiecentrale'?r.input*r.gas.efficiency:0;
    return `<path d="M73 105 H260 C345 105 371 47 468 47 H566 V${47+electric} H468 C371 ${47+electric} 345 ${105+electric} 260 ${105+electric} H73Z" fill="#77b69b"/>
      <path d="M73 ${105+electric} H260 C345 ${105+electric} 371 225 468 225 H566 V${225+loss} H468 C371 ${225+loss} 345 265 260 265 H73Z" fill="#efb295"/>
      ${text(`In: ${r.input} MW`,73,89,'start')}${text(`Elektriciteit: ${r.electrical.toFixed(1)} MW`,567,30,'end')}
      ${text(`Verlies: ${r.loss.toFixed(1)} MW`,566,217,'end')}
      ${fromGas?text(`Gas: ${fromGas.toFixed(1)} MW · stoom: ${(r.electrical-fromGas).toFixed(1)} MW`,570,62+electric,'end'):''}`;
  }
  const medium = {
    steam:'#b9e2f0', gas:'#ffd5b5', water:'#a5d6e8', heat:'#f3b88e'
  };
  const layouts = {
    Stoomcentrale: {
      parts:[['Ketel',99,145,'boiler'],['Stoomturbine',301,145,'turbine'],['Generator',524,145,'generator'],['Condensor',301,272,'condensor'],['Voedingspomp',108,272,'pump']],
      streams:[['steam','M145 145 H255'],['steam','M301 180 V235'],['water','M254 272 H154'],['water','M108 239 V205 H99 V179']],
      shafts:[[349,145,124]]
    },
    Gasturbinecentrale: {
      parts:[['Compressor',104,145,'turbine'],['Brander',284,145,'boiler'],['Gasturbine',465,145,'turbine'],['Generator',465,264,'generator']],
      streams:[['water','M13 145 H56'],['gas','M150 145 H238'],['gas','M330 145 H418'],['gas','M511 145 H626']],
      shafts:[[104,194,365]], couplers:'M104 175 V194 H465 V231'
    },
    Combinatiecentrale: {
      parts:[['Gasturbine',109,104,'turbine'],['Afgassenketel',309,104,'boiler'],['Schoorsteen',515,104,'stack'],['Stoomturbine',309,236,'turbine'],['Generator',514,236,'generator'],['Condensor',108,236,'condensor'],['Generator gas',106,166,'compact-generator']],
      streams:[['gas','M154 104 H261'],['gas','M357 104 H468'],['steam','M309 140 V200'],['steam','M263 236 H154'],['water','M108 270 V302 H212 V156 H274 V139']],
      shafts:[[355,236,108]],couplers:'M109 135 V157'
    },
    Waterkrachtcentrale: {
      parts:[['Stuwmeer',102,103,'reservoir'],['Waterturbine',323,206,'turbine'],['Generator',532,206,'generator'],['Benedenstrooms',323,305,'reservoir']],
      streams:[['water','M147 104 H182 L280 196'],['water','M323 241 V270']],
      shafts:[[368,206,113]]
    }
  };
  const layout=layouts[p.type];
  const component=(name,x,y,type)=>{
    const outline='<rect x="-45" y="-33" width="90" height="66" rx="8" fill="url(#snede)" stroke="#30495d" stroke-width="2"/>';
    const diagram={
      turbine:`${outline}<path d="M-36 -19 H35 V19 H-36 Z" fill="url(#water)" stroke="#30495d"/>${shaft(-42,0,86,7)}${blade(-23,0,15,7,-4)}${blade(0,0,16,7,5)}${blade(23,0,17,7,5)}`,
      generator:`${outline}<rect x="-33" y="-22" width="66" height="44" rx="12" fill="url(#gietwerk)" stroke="#30495d"/>${repeat(5,i=>`<path d="M-29 ${-15+i*7} H29" stroke="#607a8d" stroke-width="2"/>`)}${bolt(-34,0)}`,
      'compact-generator':`<rect x="-37" y="-15" width="74" height="30" rx="9" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>${repeat(3,i=>`<path d="M-29 ${-6+i*6} H29" stroke="#607a8d" stroke-width="1.5"/>`)}`,
      boiler:`${outline}<path d="M-33 -23 H34 V19 H-33Z" fill="url(#heet)" stroke="#74412d"/><path d="M-25 16 V-14 H-12 V15 H0 V-14 H13 V15 H26 V-14" fill="none" stroke="#597a94" stroke-width="4"/><path d="M-32 19 H34" stroke="#b3512a" stroke-width="5"/>`,
      condensor:`${outline}<path d="M-34 -21 H34 V20 H-34Z" fill="url(#water)" stroke="#30495d"/>${repeat(5,i=>`<path d="M-33 ${-14+i*7} H33" stroke="#5d778e" stroke-width="2"/>`)}`,
      pump:`${outline}<circle r="23" fill="url(#water)" stroke="#375266" stroke-width="2"/>${repeat(5,i=>blade(0,-5,13,6,6).replace('<path','<path transform="rotate('+i*72+')"'))}${bearing(0,0,7)}`,
      stack:`<path d="M-43 32 H33 L28 13 H17 L12 -40 H-8 L-13 13 H-36Z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/><path d="M-3 -40 Q18 -56 33 -43" fill="none" stroke="#93a6b3" stroke-width="3"/>`,
      reservoir:`<path d="M-47 -23 L-27 21 H29 L48 -23Z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/><path d="M-36 -9 q12 -6 24 0 t24 0 t24 0 L27 17 H-27Z" fill="url(#water)" stroke="#36748b"/>`
    };
    return `<g transform="translate(${x} ${y})">${diagram[type]}${type==='compact-generator'?text(name,45,5,'start'):text(name,0,-43)}</g>`;
  };
  return layout.streams.map(([type,d])=>pipe(d,12,medium[type])).join('')
    +layout.shafts.map(([x,y,w])=>shaft(x,y,w,8)).join('')
    +(layout.couplers?`<path d="${layout.couplers}" stroke="#64788b" stroke-width="8" fill="none"/>`:'')
    +layout.parts.map(part=>component(...part)).join('')
    +(v.flow&&r.input>0?layout.streams.map(([type,d])=>flow(d,t,type==='gas'||type==='heat'?orange:blue,2)).join(''):'')
    +text(p.cycle==='Ideaal'?'Ideale kringloop':'Werkelijke kringloop met verliezen',319,32);
}
