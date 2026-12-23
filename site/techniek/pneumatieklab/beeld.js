import {warmtekleur, warmteschaal, bearing, bolt, flow, label, motor, pipe, repeat, shaft, text, valveCheck, blue, cyan, orange, green} from '../machines/beeld.js';
import {ports, valve} from './model.js';

export function compressorView(p,r,t,v) {
  const warm=v.overlay==='Temperatuur', legenda=(lx,ly)=>warm?warmteschaal(lx,ly,110,0,300):'';
  const x = 176+(r.volume-0.008)*475;
  const left = 'M51 112 H153 V157 H188';
  const right = 'M160 205 H133 V246 H55';
  const pin = [465-38*Math.cos(2*Math.PI*t),184+38*Math.sin(2*Math.PI*t)];
  if (p.type === 'Schroefcompressor') {
    // Elke kamer wordt naar rechts warmer; de temperatuur volgt uit de drukverhouding in het model.
    const uit=p.n?(p.temp+273.15)*(1+p.pressure/1.01325)**(.3/1.3)-273.15:p.temp;
    const verloop=warm?`<linearGradient id="kamerwarmte">${[0,.19,.38,.58,.77,1].map(f=>`<stop offset="${f}" stop-color="${warmtekleur(f<.19?p.temp:(p.temp+273.15)*((uit+273.15)/(p.temp+273.15))**Math.min(1,(f-.19)/.58)-273.15,0,300)}"/>`).join('')}</linearGradient>`:'';
    return `${verloop}${pipe('M48 77 H132 V127',27)}${pipe('M515 229 V278 H590',28)}
      <path d="M111 119 Q128 99 161 104 H513 Q537 106 544 136 V228 Q530 254 501 254 H156 Q111 253 111 220Z" fill="url(#snede)" stroke="#223b51" stroke-width="3"/>
      <rect x="131" y="126" width="388" height="107" rx="33" fill="${warm?'url(#kamerwarmte)':'url(#water)'}" stroke="#30495d" stroke-width="2"/>
      ${shaft(100,160,452)}${shaft(100,199,452)}
      <clipPath id="rotorhuis"><rect x="134" y="126" width="382" height="107" rx="33"/></clipPath>
      <g clip-path="url(#rotorhuis)">
      ${repeat(2,j=>repeat(12,i=>{
        const offset = (t*41)%41;
        const x = 119+i*36+offset;
        const y = 160+j*39;
        const helix=j?-1:1;
        return `<path d="M${x} ${y-22} q${31*helix} 8 ${8*helix} 22 q${-21*helix} 13 ${7*helix} 22 l15 -3 q${-26*helix} -8 ${-7*helix} -19 q${24*helix} -15 ${-9*helix} -24z" fill="url(${j?'#koper':'#staal'})" stroke="#273d51" stroke-width="1.3"/>`;
      }))}
      ${v.flow&&p.n?repeat(4,i=>{
        const start=(t*0.68+i/4)%1;
        const x=153+start*345;
        return `<ellipse cx="${x}" cy="${178+12*Math.sin(i*Math.PI/2)}" rx="${15-7*start}" ry="8" fill="${start>0.71?'#e79257':'#63bacb'}" fill-opacity=".72" stroke="#355e73"/>`;
      }):''}
      </g>
      ${[121,523].map(x=>bearing(x,160,16)+bearing(x,199,16)).join('')}
      ${v.flow && p.n>0?flow('M55 77 H132 V129 H480 Q515 129 515 183 V278 H574',t,blue):''}
      ${label('Inlaat',53,41,131,82)}${label('Schroefrotoren',302,69,298,158)}${label('Afnemende kamervolumes',206,301,396,209)}${label('Perspoort',583,318,521,245,'end')}
      ${legenda(110,318)}${text(r.state+' · kamers gaan naar rechts en krimpen',320,349)}`;
  }
  return `${pipe(left)}${pipe(right)}
    <path d="M264 94 H422 Q461 86 509 123 Q570 177 520 243 Q484 278 432 271 H254Z" fill="url(#gietwerk)" stroke="#344b60" stroke-width="3"/>
    <circle cx="465" cy="184" r="60" fill="url(#staal)" stroke="#344b60" stroke-width="3"/>
    ${repeat(7,i=>`<path d="M155 ${121+i*18} H318" stroke="#6c8194" stroke-width="8"/><path d="M155 ${118+i*18} H318" stroke="#d7e2ea" stroke-width="2"/>`)}
    <rect x="151" y="131" width="221" height="104" rx="12" fill="url(#snede)" stroke="#344b60" stroke-width="3"/>
    <rect x="162" y="149" width="217" height="69" fill="#eaf1f6" stroke="#344b60"/>
    <rect x="162" y="150" width="${x-162}" height="67" fill="${warm?warmtekleur(r.temperature,0,300):'url(#water)'}"/>
    <path d="M${x} 184 L${pin[0]} ${pin[1]}" stroke="#253b52" stroke-width="15"/>
    <path d="M${x} 184 L${pin[0]} ${pin[1]}" stroke="url(#staal)" stroke-width="11"/>
    <rect x="${x}" y="148" width="23" height="72" rx="3" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M${x+4} 149 V218 M${x+9} 149 V218" stroke="#243a4b" stroke-width="2"/>
    ${bearing(465,184,22)}${bolt(...pin,8)}
    ${valveCheck(153,144,r.state==='Aanzuigen',90)}${valveCheck(133,225,r.state==='Afvoeren',90)}
    ${v.flow && r.state==='Aanzuigen'?flow(left,t):''}${v.flow && r.state==='Afvoeren'?flow(right,t,orange):''}
    ${label('Inlaatklep',50,66,156,144)}${label('Cilinderkop',241,74,164,179)}
    ${label('Zuiger',347,61,x,168)}${label('Krukas',537,77,465,184,'end')}${label('Persklep',60,290,132,227)}
    ${legenda(455,318)}${text(r.state,328,330)}`;
}

export function treatmentView(p,r,t,v) {
  const lubricated=p.application==='Nevelgesmeerde luchtmotor';
  const stages = [['Filter',86],['Waterafscheider',178],['Droger',276],['Reservoir',374],['Regelaar',480],...(lubricated?[['Olienevelaar',563]]:[])];
  return `${pipe('M44 145 H597',17)}${stages.map(([name,x],i)=>`<g transform="translate(${x} 145)">
    <path d="M-25 -22 H25 V16 L20 69 Q0 94 -20 69 L-25 16Z" fill="url(#gietwerk)" stroke="#304a60" stroke-width="2"/>
    <rect x="-32" y="-19" width="64" height="26" rx="5" fill="url(#staal)" stroke="#304a60" stroke-width="2"/>
    ${i===0?repeat(8,j=>`<path d="M${-17+j*4} 13 v42" stroke="${p.dirt>50?'#8b624d':'#557c94'}" stroke-width="2"/>`):''}
    ${i===1?`<path d="M-17 63 Q0 56 17 63 Q11 80 0 80 Q-9 80 -17 63" fill="#399ec2"/><path d="M-13 25 q40 13 -2 23 q37 10 -3 13" fill="none" stroke="#2b6f90" stroke-width="2"/>`:''}
    ${i===2?repeat(5,j=>`<path d="M-17 ${19+j*8} H17" stroke="#678da4" stroke-width="2"/>`):''}
    ${i===3?`<rect x="-44" y="-32" width="88" height="153" rx="40" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/><path d="M-42 14 H42 M-43 76 H43" stroke="#6a8297" stroke-width="2"/>`:''}
    ${i===4?`<path d="M-14 -26 V-53 H14 V-26 M-18 -53 H18 V-64 H-18Z" fill="url(#staal)" stroke="#32465a"/><circle cx="26" cy="-32" r="15" fill="#fff" stroke="#30495d" stroke-width="2"/><path d="M26 -32 l${10*Math.cos(r.pressure/10*Math.PI-Math.PI)} ${10*Math.sin(r.pressure/10*Math.PI-Math.PI)}" stroke="#a64728" stroke-width="2"/>`:''}
    ${i===5?`<path d="M-17 63 H17 Q9 82 0 81 Q-9 80 -17 63" fill="#c29446"/><path d="M0 67 V1" stroke="#8b673e" stroke-width="3"/>`:''}
    ${bolt(-24,-5,4)}${bolt(24,-5,4)}
    </g>${label(name,x,i%2?293:61,x, i%2?221:120,'middle')}`).join('')}
    ${v.flow&&r.q>0?flow('M48 145 H587',t,cyan):''}
    ${p.leak>0?`<path d="M569 155 V239" stroke="#874c32" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#pijl)"/>${text('Lekkage',570,264)}`:''}
    ${text('Perslucht van de compressor',50,328,'start')}${text(v.overlay==='Druk'?`${r.pressure.toFixed(1)} bar overdruk naar verbruiker`:'Naar de verbruiker',590,328,'end')}`;
}

// De twee doorlopende kanalen eindigen aan weerszijden van het zuigerpakket.
// Route en getoonde stand worden afgeleid van hetzelfde model als de meters.
export function cylinderRoutes(p,r) {
  const x = 166 + Math.max(0,Math.min(1,r.position/p.stroke))*170;
  const single = p.type === 'Enkelwerkend';
  const left = 'M63 256 H150 V202';
  const right = 'M499 251 H380 V202';
  const leftOut = 'M150 202 V256 H63';
  const rightOut = 'M380 202 V251 H499';
  // De veerkamer heeft een ontluchtingsgat, geen persluchtaansluiting.
  const routes = r.speed<=0 ? [] : r.extend
    ? [{d:left,kind:'toevoer'},{d:rightOut,kind:single?'ontluchting':'afvoer'}]
    : [{d:leftOut,kind:'afvoer'},{d:right,kind:single?'ontluchting':'toevoer'}];
  return {x,single,left,right,routes};
}

export function cylinderView(p,r,t,v) {
  const {x,single,left,right,routes}=cylinderRoutes(p,r);
  const supplyLeft=r.extend&&p.pressure>0;
  const supplyRight=!r.extend&&!single&&p.pressure>0;
  const leftColor=supplyLeft?'#a9dce9':'#f9e3ce';
  const rightColor=single?'#eef4f7':supplyRight?'#a9dce9':'#f9e3ce';
  const openingLeft=r.extend?'Perslucht in':'Lucht uit';
  const openingRight=single?(r.extend?'Veerkamer: lucht uit':'Veerkamer: lucht in'):(r.extend?'Lucht uit':'Perslucht in');
  return `${pipe('M63 256 H150 V234',19,leftColor)}
    ${pipe('M499 251 H380 V234',19,rightColor)}
    <path d="M119 125 H407 V234 H119Z" fill="url(#snede)" stroke="#263b51" stroke-width="3" filter="url(#diepte)"/>
    <path d="M143 142 H387 V215 H143Z" fill="#e8f3fa" stroke="#314d65" stroke-width="2"/>
    <path d="M144 143 H${x} V214 H144Z" fill="${leftColor}"/>
    <path d="M${x} 143 H386 V214 H${x}Z" fill="${rightColor}"/>
    <path d="M104 120 H128 V240 H104Z M399 120 H424 V240 H399Z" fill="url(#gietwerk)" stroke="#314d65" stroke-width="2"/>
    ${[112,413].map(a=>bolt(a,130)+bolt(a,228)).join('')}
    <!-- Aansluitboringen lopen zichtbaar door de wand tot in de kamers. -->
    <path d="M143 234 V215 H157 V234Z" fill="${leftColor}" stroke="#314d65" stroke-width="1.5"/>
    <path d="M373 234 V215 H387 V234Z" fill="${rightColor}" stroke="#314d65" stroke-width="1.5"/>
    <rect x="388" y="165" width="36" height="24" rx="3" fill="#566d80" stroke="#243b50"/>
    ${shaft(x,177,260,20)}
    ${single?`<path d="M${x+11} 195 ${repeat(16,i=>`L${x+12+(388-x-12)*(i+1)/16} ${i%2?202:186} `)}" fill="none" stroke="#92623e" stroke-width="3"/>`:''}
    <rect x="${x-7}" y="141" width="16" height="75" rx="3" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M${x+5} 142 V215" stroke="#263e50" stroke-width="3"/>
    <path d="M${x+253} 158 h15 v37 h-15z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>
    ${v.flow?routes.map(({d,kind})=>flow(d,t,kind==='toevoer'?blue:kind==='afvoer'?orange:green)).join(''):''}
    ${label('Bodemzijde',110,81,151,154)}${label('Zuiger',268,74,x,158)}
    ${label(single?'Retourveer':'Stangzijde',415,79,383,195)}
    ${label('Zuigerstang',609,139,x+235,177,'end')}
    <g font-size="13">
      <text x="63" y="285" fill="${r.extend?blue:orange}">${openingLeft}</text>
      <text x="499" y="285" text-anchor="end" fill="${single?green:r.extend?orange:blue}">${openingRight}</text>
      <text x="320" y="307" text-anchor="middle">${p.type==='Met einddemping'?'Einddemping: afvoer wordt vlak voor de eindstand gesmoord.':single?'De veer brengt de zuiger terug; de veerkamer ademt.':'Aanvoer en afvoer verwisselen bij omkeren.'}</text>
    </g>
    ${text(r.speed>0?'Cilinder beweegt':r.net<=0?'Belasting houdt de cilinder tegen':'Cilinder staat stil · geen doorstroming',320,328)}
    ${v.overlay==='Druk'&&(!single||r.extend)?text(`${p.pressure.toFixed(1)} bar op de ${r.extend?'bodemzijde':'stangzijde'} tijdens dit commando`,320,351):''}`;
}

export function valveView(p,pairs,t,v) {
  const all = ports[p.type] ?? ['1','2'];
  const five = p.type.startsWith('5/');
  const two = p.type.startsWith('2/');
  const coords = five
    ? {'1':[320,274],'2':[259,102],'3':[198,274],'4':[381,102],'5':[442,274]}
    : {'1':[343,274],'2':[277,102],'3':[211,274]};
  const standB=p.position==='B';
  // De twee werkpoorten liggen boven de regelschuif. Schuif links en rechts
  // openbaart bij een 5/2 respectievelijk P–A, B–S en A–R, P–B.
  const shift = standB?30:p.position==='Midden'?0:-30;
  const lands = five ? [148,259+shift,381+shift,492] : [148,two?(standB?387:310):(standB?244:310),492];
  // Functionele lengtedoorsnede: de kamers liggen rondom de schuif.
  // Het midden van de borgstang achter de doorsnede wordt niet als massief obstakel getekend.
  const body = `${all.map(a=>{const [x,y]=coords[a];const active=pairs.some(pair=>pair.includes(a));return pipe(`M${x} ${y} V${y<150?141:240}`,18,active?(pairs.some(pair=>pair[0]==='1'&&pair.includes(a))?'#a9dce9':'#f9e3ce'):'#e9eef2');}).join('')}
    <rect x="122" y="141" width="395" height="99" rx="15" fill="url(#snede)" stroke="#30495d" stroke-width="3" filter="url(#diepte)"/>
    ${all.map(a=>{
      const [x,y]=coords[a], top=y<150;
      const active=pairs.some(pair=>pair.includes(a));
      const color=active?(pairs.some(pair=>pair[0]==='1'&&pair.includes(a))?'#a9dce9':'#f9e3ce'):'#e9eef2';
      return `<path d="M${x-9} ${top?141:240} V${top?174:204} h18 V${top?141:240}" fill="${color}" stroke="#3b556d" stroke-width="1.5"/>`;
    }).join('')}
    <rect x="134" y="166" width="372" height="46" rx="15" fill="#e9eef2" stroke="#3b556d" stroke-width="2"/>
    ${pairs.map(([a,b])=>{
      const [x,y]=coords[a], [u,w]=coords[b];
      const channel=y<150?177:201;
      const color=a==='1'?'#a9dce9':'#f9e3ce';
      return `<path d="M${x} ${y<150?141:240} V${channel} H${u} V${w<150?141:240}" fill="none" stroke="${color}" stroke-width="16" stroke-linejoin="round"/>`;
    }).join('')}
    <path d="M97 188 H543" stroke="#9eafba" stroke-width="6" stroke-dasharray="4 4"/>
    ${lands.map(x=>`<rect data-land="${x}" x="${x-13}" y="167" width="26" height="44" rx="4" fill="url(#staal)" stroke="#314a60" stroke-width="2"/><path d="M${x-9} 170 V208 M${x+9} 170 V208" stroke="#425c70" stroke-width="2"/>`).join('')}
    ${shaft(97,188,37,12)}${shaft(506,188,37,12)}
    ${[143,494].map(x=>bolt(x,154)+bolt(x,226)).join('')}
    ${pairs.map(([a,b])=>{
      const [x,y]=coords[a], [u,w]=coords[b];
      const channel=y<150?177:201;
      const d=`M${x} ${y} V${channel} H${u} V${w}`;
      return v.flow?`<g data-route="${a}-${b}">${flow(d,t,a==='1'?blue:orange)}</g>`:'';
    }).join('')}
    ${all.map(a=>{const [x,y]=coords[a];const n={'1':'1 · P','2':'2 · A','3':'3 · R','4':'4 · B','5':'5 · S'}[a];return text(n,x,y<150?y-10:y+20);}).join('')}
    <g font-size="12">
      <text x="320" y="49" text-anchor="middle" fill="#263e50">Functionele doorsnede · lucht om de schuif heen</text>
      <text x="320" y="65" text-anchor="middle" fill="#263e50">Blauw: voeding · oranje: uitlaat · grijs: afgesloten</text>
    </g>`;
  const checkSymbol=(x,y)=>`<path d="M${x-45} ${y} H${x-15} l10 -7 m-10 7 l10 7 M${x+5} ${y} H${x+45}" fill="none" stroke="#30495d" stroke-width="2"/><circle cx="${x+1}" cy="${y}" r="5" fill="#fff" stroke="#30495d" stroke-width="2"/>`;
  const throttleSymbol=(x,y)=>`<path d="M${x-45} ${y} H${x-7} M${x+7} ${y} H${x+45} M${x-15} ${y-11} q14 11 0 22 M${x+15} ${y-11} q-14 11 0 22" fill="none" stroke="#30495d" stroke-width="2"/><path d="M${x-15} ${y+13} l30 -26" stroke="#30495d" marker-end="url(#pijl)"/>`;
  const passiveSymbol=p.type==='Smoor'?throttleSymbol(320,304):p.type==='Terugslag'?checkSymbol(320,304):
    `<path d="M249 306 H275 V288 M275 306 V325 M365 288 V325 M365 306 H391" fill="none" stroke="#30495d" stroke-width="2"/>${throttleSymbol(320,288)}<g transform="translate(640 0) scale(-1 1)">${checkSymbol(320,325)}</g>`;
  if (!ports[p.type]) {
    const d='M85 183 H558';
    return `${pipe(d,36)}<rect x="225" y="136" width="185" height="94" rx="17" fill="url(#snede)" stroke="#243e54" stroke-width="3"/>
      <path d="M231 183 H402" stroke="#ddf3fa" stroke-width="33"/>
      ${p.type!=='Smoor'?valveCheck(317,183,p.type==='Smoor-terugslag'?p.position==='B':pairs.length>0,p.type==='Smoor-terugslag'?180:0):''}
      ${p.type!=='Terugslag'?`<path d="M337 149 V${178-p.open/9} l12 7 l12 -7 V149" fill="url(#koper)" stroke="#263e54" stroke-width="2"/>`:''}
      ${v.flow&&pairs.length?flow(p.position==='B'?'M555 183 H90':d,t):''}
      ${text('1',96,144)}${text('2',547,144)}${passiveSymbol}`;
  }
  const stands = p.type.startsWith('5/3')?['A','Midden','B']:['A','B'];
  return body + stands.map((position,i)=>{
    const x=296+i*56-(stands.length-1)*28;
    const links=valve({...p,position});
    const px={'1':x+24,'2':x+10,'3':x+8,'4':x+38,'5':x+43};
    const py=a=>a==='2'||a==='4'?309:344;
    return `<rect x="${x}" y="309" width="50" height="35" fill="${position===p.position?'#dcecf4':'white'}" stroke="#30495d" stroke-width="1.5"/>
      ${all.map(a=>links.flat().includes(a)?'':`<path d="M${px[a]} ${py(a)} v${py(a)===309?6:-6} h-3 h6" fill="none" stroke="#233d52"/>`).join('')}
      ${links.map(([a,b])=>`<path d="M${px[a]} ${py(a)} Q${px[a]} 326 ${px[b]} ${py(b)+(py(b)===309?3:-3)}" fill="none" stroke="#253b51" marker-end="url(#pijl)"/>`).join('')}`;
  }).join('');
}

export function vacuumView(p,r,t,v) {
  const articleY = r.held && p.action === 'Grijp' ? 254 : 292;
  return `${pipe('M68 116 H563',35)}${pipe('M327 132 V224',24)}
    <path d="M196 88 H446 L465 116 L446 142 H196 L176 116Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>
    <path d="M180 104 H253 L284 111 H338 L397 102 H452 V129 H397 L338 121 H284 L253 129 H180Z" fill="url(#water)" stroke="#38566d" stroke-width="1.5"/>
    <path d="M305 122 H350 V145 H305Z" fill="url(#water)"/>
    ${bolt(196,115)}${bolt(448,115)}
    <path d="M290 213 H363 L360 233 Q353 244 383 255 H271 Q300 241 290 213Z" fill="#7fa7bb" stroke="#30495d" stroke-width="3"/>
    <path d="M274 254 Q327 244 380 254" fill="none" stroke="#2e5269" stroke-width="5"/>
    <path d="M227 ${articleY} l167 0 l31 13 l-162 0Z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>
    <path d="M263 ${articleY+13} H425 v13 H263 L227 ${articleY+12} v-12" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    ${v.flow && p.supply>0?flow('M67 117 H554',t)+flow('M327 221 V122 H377',t,green):''}
    ${v.flow && p.leak?flow('M411 237 H350 V177',t,orange,2):''}
    ${label('Perslucht',68,75,105,116)}${label('Venturi-ejector',281,55,297,113)}${label('Uitblaas',563,76,523,116,'end')}
    ${label('Vacuümleiding',447,180,327,180)}${label('Zuignap',174,218,292,240)}${text(p.object,328,349)}`;
}
