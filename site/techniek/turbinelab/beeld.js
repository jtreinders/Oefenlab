import {bearing, bolt, chart, flow, label, motor, pipe, repeat, shaft, text, blue, cyan, green, orange} from '../machines/beeld.js';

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
    const h=heights[i];
    const shimmer=0.73+0.27*Math.cos(2*Math.PI*t+i*0.8)**2;
    const top=along(wall.top,x-24)-1, bottom=along(wall.bottom,x-23)+1, clear=15;
    return `<g>${blade(x-24,top,-(axis-clear-top),9,11,'koper')}${blade(x+6,axis,h*shimmer,reaction?14:11,reaction?17:10)}${blade(x+10,axis,-h*shimmer,reaction?14:11,reaction?12:4)}
      ${blade(x-23,bottom,bottom-axis-clear,9,11,'koper')}<ellipse cx="${x+3}" cy="${axis}" rx="7" ry="17" fill="url(#staal)" stroke="#344d65" stroke-width="1.4"/>
    </g>`;
  }).join('');
}
const steamWall={top:curve([92,159],[234,142],[424,93]),bottom:curve([92,208],[236,218],[424,263])};
const gasWall={top:[[148,126],[253,146],[289,116],[371,132],[443,146],[570,131]],bottom:[[142,234],[250,204],[287,231],[371,224],[439,207],[562,224]]};
export function steamView(p,r,t,v) {
  const shaftActive=p.flow>0;
  const stagePressure= p.type==='Impuls' ? 'Druk daalt vooral in de leidschoepen' : 'Druk daalt in leidschoepen én rotorschoepen';
  const walls='M86 147 Q209 126 391 84 L431 78 L441 277 L389 271 Q213 235 86 220Z';
  return `${pipe('M91 46 V145',35)}${pipe('M403 269 V308 H518',35)}
    <path d="${walls}" fill="url(#snede)" stroke="#30495d" stroke-width="4" filter="url(#diepte)"/>
    <path d="M92 159 Q234 142 424 93 V263 Q236 218 92 208Z" fill="${v.overlay==='Temperatuur'?'url(#heet)':'url(#water)'}" stroke="#30495d" stroke-width="2"/>
    ${shaft(66,185,468,22)}${bearing(92,185,21)}${bearing(433,185,26)}
    ${stages([151,219,293,373],[30,42,55,72],t,185,p.type==='Reactie',steamWall)}
    ${motor(479,135,105)}
    ${repeat(10,i=>bolt(108+i*34,145-i*5.9,4))}
    ${repeat(8,i=>bolt(130+i*37,218+i*5.5,4))}
    ${v.flow&&shaftActive?flow('M91 46 V144 Q91 167 119 167 Q217 150 285 144 Q382 117 403 125 V306 H502',t,blue,2.4):''}
    ${label('Stoominlaat',61,32,89,61)}${label('Leidschoep',147,74,137,160)}
    ${label('Rotorschoep',254,42,311,145)}${label('Generator',581,92,527,159,'end')}
    ${label('Aandrijfas',261,314,285,188)}${label('Stoomuitlaat',597,322,511,309,'end')}
    ${v.overlay!=='Geen'?r.pressures.slice(1).map((value,i)=>text(v.overlay==='Temperatuur'?`${Math.round(r.temperatures[i+1]-273.15)} °C`:`${value.toFixed(1)} bar`,150+i*69,253+i*8)).join(''):''}
    ${text(stagePressure,320,344)}`;
}

export function gasView(p,r,t,v,mode='gas') {
  const turboFan = mode==='jet'&&p.type==='Turbofan';
  const propeller = mode==='prop';
  const spinning = p.flow>0;
  const stationary=mode==='gas';
  const casing='M63 104 Q100 97 136 109 L249 130 L289 101 Q336 90 374 119 L444 133 L570 113 L593 139 V218 L559 242 L439 223 L372 237 Q333 265 281 243 L247 221 L134 249 Q95 259 63 254 Z';
  const fan=(x,yy,span)=>`<g transform="translate(${x} ${yy}) rotate(${360*t})">
    ${repeat(7,i=>`<path d="M4 -7 Q22 -14 22 ${-span} Q9 ${-span-3} 4 ${-span+5} L-4 -9Z" transform="rotate(${i*360/7})" fill="url(#staal)" stroke="#30495d" stroke-width="1.4"/>`)}
    ${bearing(0,0,10)}</g>`;
  return `<ellipse cx="320" cy="292" rx="240" ry="12" fill="#e1e9f1"/>
    ${turboFan?`<path d="M72 70 Q112 62 185 74 L520 84 L602 102 V251 L533 273 L185 283 Q110 287 72 271Z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/><path d="M78 83 L544 94 L601 113 V239 L543 258 L78 262Z" fill="#e3f5fc" stroke="#577388" stroke-width="2"/>`:''}
     ${stationary?pipe('M480 204 V290 H606',28,'#ffd3b1'):''}
    <path d="${casing}" fill="url(#snede)" stroke="#253e54" stroke-width="3" filter="url(#diepte)"/>
    <path d="M72 119 Q119 108 148 126 L253 146 L289 116 Q333 110 371 132 L443 146 L570 131 L590 145 V209 L562 224 L439 207 L371 224 Q329 251 287 231 L250 204 L142 234 Q105 243 72 241Z" fill="url(#water)" stroke="#405871" stroke-width="2"/>
    <path d="M253 146 L288 117 Q333 110 371 132 L443 146 L570 131 L590 145 V209 L562 224 L439 207 L371 224 Q329 251 287 231 L250 204Z" fill="url(#heet)" opacity="${v.overlay==='Temperatuur'?1:0.72}"/>
    <path d="M268 151 L302 131 H349 L371 144 L349 166 H297Z M269 202 L305 221 H350 L374 210 L349 194 H302Z" fill="url(#koper)" stroke="#523b32" stroke-width="2"/>
    ${repeat(8,i=>`<path d="M${300+i*7} 132 v12 M${300+i*7} 205 v12" stroke="#ead1a8" stroke-width="1.5"/>`)}
    ${shaft(61,180,437,17)}${bearing(127,180,15)}${bearing(476,180,17)}
    ${stages([155,181,207,232],[49,42,33,27],t,180,false,gasWall)}${stages([385,414,444],[35,43,49],t,180,false,gasWall)}
    ${turboFan?fan(95,179,73):''}
    ${propeller?`${fan(44,179,102)}<rect x="57" y="152" width="56" height="55" rx="10" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>${bearing(77,179,15)}`:''}
    ${stationary?motor(506,134,88):''}
    ${v.flow&&spinning?flow('M76 136 Q165 138 250 157 Q305 147 352 152',t,blue,2.3)+flow(stationary?'M259 204 Q309 212 354 205 H480 V290 H595':'M259 204 Q309 212 354 205 Q465 199 585 210',t,orange,2.4):''}
    ${v.flow&&spinning&&turboFan?flow('M83 94 Q303 83 549 104 H608',t,cyan)+flow('M83 257 Q325 272 551 245 H608',t,cyan):''}
    ${v.flow&&spinning&&propeller?flow('M11 92 Q52 80 94 93 H175',t,cyan)+flow('M11 270 Q52 286 94 272 H175',t,cyan):''}
    ${label(propeller?'Propeller':turboFan?'Fan':'Luchtinlaat',54,49,turboFan?95:propeller?43:91,137)}
    ${label('Compressor',172,71,206,151)}${label('Verbrandingskamer',305,38,331,133,'middle')}
    ${label('Turbinetrappen',449,72,413,148)}${label(mode==='gas'?'Generator':'Uitlaat',602,57,554,171,'end')}
    ${label(propeller?'Reductiekast':'Gedeelde as',187,333,propeller?91:285,184)}
    ${turboFan?label('Bypasslucht',498,328,464,251):''}
    ${stationary?label('Uitlaat',602,331,579,290,'end'):''}`;
}

export function waterView(p,r,t,v) {
  const active = r.flow>0;
  if(p.type==='Pelton'){
    return `${pipe('M46 109 H171',44)}
      <path d="M156 82 L233 102 V116 L157 136Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/><path d="M159 95 L222 107 V112 L159 124Z" fill="url(#water)" stroke="#36546a"/>
      <circle cx="334" cy="198" r="127" fill="url(#gietwerk)" stroke="#2b485d" stroke-width="3" filter="url(#diepte)"/>
      <circle cx="334" cy="198" r="113" fill="#eefaff" stroke="#29465c" stroke-width="2"/>
      <g transform="translate(334 198) rotate(${t*360})"><circle r="65" fill="url(#staal)" stroke="#30495d" stroke-width="3"/>
        ${repeat(15,i=>`<g transform="rotate(${i*24})"><path d="M-22 -80 Q-30 -105 -6 -111 L0 -104 L6 -111 Q30 -105 22 -80 Q15 -69 0 -74 Q-15 -69 -22 -80Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/><path d="M0 -104 V-75 M-15 -92 Q-12 -103 -4 -97 M15 -92 Q12 -103 4 -97" fill="none" stroke="#526d86" stroke-width="2"/></g>`)}${bearing(0,0,24)}</g>
      ${v.flow&&active?flow('M48 109 H263 Q275 111 282 126 Q270 145 240 166',t,blue,4)+flow('M273 136 Q251 178 262 283',t,cyan,2):''}
      ${label('Straalpijp',84,51,190,103)}${label('Dubbele Peltonbakjes',581,64,388,101,'end')}${label('Wiel en as',552,238,335,200,'end')}
      ${text('Vrije waterstraal · impuls op de bakjes',320,349)}`;
  }
  const axial=p.type==='Kaplan';
  return `${pipe(axial?'M322 41 V118':'M54 102 H156 Q185 102 192 137 H243',38)}
    <path d="M194 106 Q250 84 411 100 L453 124 V205 Q434 235 414 247 L430 317 H216 L229 247 Q199 231 179 208 V133Z" fill="url(#snede)" stroke="#30495d" stroke-width="3" filter="url(#diepte)"/>
    <path d="M193 140 Q272 116 433 133 V198 Q419 219 399 229 L409 302 H239 L246 230 Q211 222 194 198Z" fill="url(#water)" stroke="#30495d" stroke-width="2"/>
    ${shaft(313,156,22,17)}<rect x="309" y="59" width="24" height="150" rx="5" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    ${bearing(320,102,19)}
    ${axial?`<g transform="translate(321 189) rotate(${t*360})">${repeat(4,i=>`<path d="M-7 -4 Q-4 -32 18 -59 Q${20+p.blade*0.17} -60 ${30+p.blade*0.19} -46 Q${25+p.blade*0.14} -25 6 8Z" transform="rotate(${i*90})" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>`)}${bearing(0,0,15)}</g>`:`<g transform="translate(322 188) rotate(${t*360})"><circle r="58" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>${repeat(11,i=>`<path d="M5 -57 Q41 -48 9 -15 L-5 -19 Q13 -40 -4 -57Z" transform="rotate(${i*360/11})" fill="url(#gietwerk)" stroke="#30495d" stroke-width="1.5"/>`)}${bearing(0,0,17)}</g>`}
    ${repeat(5,i=>`<path d="M${211+i*53} 138 q${p.blade/5-8} 11 13 25" stroke="#687f93" stroke-width="5"/>`)}
    ${v.flow&&active?(axial?flow('M322 42 V112 Q266 144 274 184 Q278 212 286 289',t)+flow('M323 112 Q374 142 369 190 V290',t,cyan):flow('M54 103 H150 Q177 103 199 140 Q220 185 276 185 Q324 192 324 291',t)+flow('M209 137 Q403 107 411 161 Q417 185 365 187 Q327 192 330 292',t,cyan)):''}
    ${label(axial?'Axiale instroom':'Spiraalhuis',65,61,axial?315:174,110)}${label('Leidschoepen',208,74,229,149)}
    ${label(axial?'Verstelbare propellerschoepen':'Radiaal-axiale loper',593,133,363,188,'end')}${label('Zuigbuis',518,313,398,282)}
    ${text(axial?'Water stroomt langs de as.':'Water stroomt radiaal in en axiaal uit.',320,349)}`;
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
