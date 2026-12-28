import {zuigerweg,arbeidsslagenPerMinuut} from '../motorenlab/kern.js';
import {gear, motor, shaft, bolt} from '../machines/beeld.js';
import {repeat,frame,label,arrow,krachtenschaal,stream,group,hullFasteners,rotorDisk,rotorZij} from './tekenen.js';
import {tankView,ballastChannel,ballastDirection,ballastPitch,ballastShift} from './ballastbeeld.js';

const outlines = {
  Vrachtschip:'M97 171H507Q531 168 548 157L528 202Q510 244 473 254H171Q123 252 107 224Q91 202 97 171Z',
  Tanker:'M87 169H513Q536 163 550 158L544 203Q533 244 481 254H158Q101 253 90 224L87 169Z',
  Containerschip:'M92 171H486Q524 167 559 149L536 207 517 229Q500 245 465 254H169Q118 246 101 225L92 171Z'
};
function bridge() {
  return `<path d="M114 171V145H127V119L143 111H204L215 120V171Z" fill="url(#white-metal)" stroke="#273d50" stroke-width="2"/>
    <path d="M130 123H206L209 137H130Z" fill="#294a60"/>${repeat(7,i=>`<path d="M${135+10*i} 123v14" stroke="#a9c8d7" stroke-width="2"/>`)}
    <path d="M138 112V89H152L160 112M169 110V75m-8 9h20m-15 9h12" fill="none" stroke="#344955" stroke-width="3"/>
    <path d="M125 150h93m-95 10h94M114 169H99m5-6v8M220 168h279m-270 0v-7m35 7v-7m36 7v-7m36 7v-7m36 7v-7m36 7v-7m36 7v-7m36 7v-7" stroke="#344955" fill="none"/>
    <path d="M143 150h11m12 0h11m12 0h11" stroke="#295465" stroke-width="4"/>`;
}
function cargoDeck(type, amount) {
  if(type==='Tanker') return `<path d="M236 165V150H451V169M244 145h196m-190-6v11m43-11v11m139-11v11" fill="url(#staal)" stroke="#536978" stroke-width="2"/>`+
      repeat(6,i=>`<ellipse cx="${245+i*37}" cy="147" rx="11" ry="3" fill="#a37858" stroke="#624e46"/>`);
  if(type==='Vrachtschip') return repeat(3,i=>`<path d="M${239+i*82} 170l8-10h62l6 10Z" fill="#3b6877" stroke="#213e4e"/>`) +
    repeat(2,i=>group(`translate(${281+i*125} 163)`,`<path d="M-8 0L-5-45H8L10 0M3-40L45-62 49-57 12-31Z" fill="#e0ac6d" stroke="#654d37" stroke-width="1.3"/><path d="M46-58v29m-4 0q4 8 8 0" fill="none" stroke="#3b4e56"/>`));
  return repeat(Math.min(21,Math.round(amount/1000)),i=>{
    const col=i%7,row=Math.floor(i/7),x=225+39*col,y=153-17*row;
    const color=['#b9704b','#76969f','#526e80','#b8a05d'][i%4];
    return `<path d="M${x} ${y}h36v17h-36Z" fill="${color}" stroke="#3e535e"/>${repeat(7,j=>`<path d="M${x+4+j*4} ${y+2}v12" stroke="#fff" opacity=".3"/>`)}`;
  });
}
function ship(p,body='') {
  const outline=outlines[p.type]??outlines.Vrachtschip;
  return `<path d="${outline}" fill="url(#shell)" stroke="#152e41" stroke-width="2.4"/>
    <clipPath id="hull-cut"><path d="${outline}"/></clipPath>
    <g clip-path="url(#hull-cut)"><path d="M89 213Q240 226 529 212L546 264H84Z" fill="#a55e4d"/>
    <path d="M90 208Q236 219 531 204" fill="none" stroke="#d7c6a9" stroke-width="2"/>
    <path d="M116 183H516M130 242H503" stroke="#e3eeed" opacity=".36" fill="none"/>${body}</g>
    ${bridge()}${cargoDeck(p.type,p.cargo)}<path d="M499 181q5 14 12 0m-6-6v15" fill="none" stroke="#dfe8df" stroke-width="1.5"/>
    <path d="M479 194h12m-12 5h9m-9 5h6" stroke="#faf3da"/>`;
}
const exteriorWater = (y,t) => `<path d="M0 ${y}H640V360H0Z" fill="url(#sea)" opacity=".27"/>${stream(`M0 ${y}H640`,t,'#247290',1.25)}`;
function flotation(p,r,t) {
  const y=235, shift=y-171-82*(1-r.draft/r.height);
  // Gewicht en opwaartse kracht op dezelfde schaal; de pijlpunt van de opwaartse kracht raakt de romp.
  const schaal = krachtenschaal([r.lift,r.weight],90,'MN');
  return frame('sea',y)+group(`translate(0 ${shift})`,ship(p,
    '<path d="M218 181H483V224H218Z" fill="#344952" stroke="#bbc5c1"/><path d="M220 184H480V224H220Z" fill="url(#deck-grid)"/>'+
    repeat(Math.min(8,Math.ceil(p.cargo/2800)),i=>`<path d="M${228+i*30} 196h25v22h-25Z" fill="url(#copper)" stroke="#3e4b54"/>`)))+
    exteriorWater(y,t)+schaal.pijl(317,242+schaal.lengte(r.lift),-Math.PI/2,r.lift,'#005d79')+
    schaal.pijl(317,95,Math.PI/2,r.weight,'#9b3b22')+schaal.lijntje(572,50)+
    label(329,126,'Gewicht')+label(329,294,'Opwaartse kracht')+label(48,226,'Waterlijn')+
    (r.afloat?'':label(320,55,'Rompvolume ontoereikend','middle'));
}
function stability(p,r,t) {
  const y=206, a=p.heel;
  const cross='M171 139H469L449 215Q434 272 398 284H242Q207 276 191 215Z';
  const zy=283-r.kg*12, my=283-r.km*12, by=283-r.kb*12, zx=320+r.shift*25;
  const schaal=krachtenschaal([r.weight],62,'MN');
  const tank='M209 221H431L410 264H231Z';
  const rotation=a*Math.PI/180;
  const bx=320+(by-my)*Math.tan(rotation);
  const rotate=(x,y)=>[320+(x-320)*Math.cos(rotation)-(y-205)*Math.sin(rotation),
    205+(x-320)*Math.sin(rotation)+(y-205)*Math.cos(rotation)];
  const [gx,gy]=rotate(zx,zy), [fx,fy]=rotate(bx,by);
  return frame('sea',y)+`<g transform="rotate(${a} 320 205)">
    <path d="${cross}" fill="url(#shell)" stroke="#1b364c" stroke-width="3"/>
    <path d="M186 157H454L435 215Q426 254 394 272H246Q214 254 205 215Z" fill="url(#white-metal)" stroke="#8495a1" stroke-width="2"/>
    <path d="M229 156V214M410 156V214M195 214H445M320 148V276" stroke="#62778a" stroke-dasharray="5 5"/>
    <clipPath id="free-tank"><path d="${tank}"/></clipPath>
    <path d="${tank}" fill="#f3f5ef" stroke="#284b66" stroke-width="2"/>
    <g clip-path="url(#free-tank)"><path d="M151 ${266-p.fill*.52}H478V340H151Z" transform="rotate(${-a} 320 246)" fill="#5eabbf"/></g>
    <path d="M${zx-24} ${zy-15}h48v28h-48Z" fill="url(#copper)" stroke="#6e5038"/>
    ${repeat(6,i=>`<path d="M${zx-20+i*8} ${zy-12}v20" stroke="#f8dfaf"/>`)}
    <circle cx="${zx}" cy="${zy}" r="5" fill="#aa3b22"/><circle cx="320" cy="${my}" r="5" fill="#6d3682"/>
    <circle cx="${bx}" cy="${by}" r="5" fill="#17688b"/>
    ${label(zx+9,zy-8,'G')}${label(328,my-7,'M')}${label(329+(by-my)*Math.tan(a*Math.PI/180),by+12,'B')}</g>`+
    exteriorWater(y,t)+schaal.pijl(gx,gy,Math.PI/2,r.weight,'#9b3b22',2.4)+
    schaal.pijl(fx,fy,-Math.PI/2,r.weight,'#005d79',2.4)+schaal.lijntje(572,50)+label(60,194,'Vrije waterspiegel');
}
function ballast(p,r,t) {
  const pitch=ballastPitch(r.trim);
  const caption=(q)=>ballastDirection(q)>0?'Vullen':ballastDirection(q)<0?'Legen':'Stil';
  return frame('sea',237)+exteriorWater(237,t)+group(`translate(0 ${ballastShift(r.draft)}) rotate(${pitch} 320 225)`,ship({...p,type:'Vrachtschip'},
    `<path d="M117 186H510L480 246H150Z" fill="url(#staal)" stroke="#3d586b"/>
    ${tankView('aft',136,r.aft,pitch)}${tankView('fore',397,r.fore,pitch)}`) +
    ballastChannel('aft',r.qAft,t)+ballastChannel('fore',r.qFore,t))+
    label(150,308,'Achtertank · '+caption(r.qAft),'middle')+
    label(490,308,'Voortank · '+caption(r.qFore),'middle')+
    label(320,304,'Zee','middle')+
    label(320,341,'Twee aparte pompkanalen naar zee','middle');
}
function screw(p,r,t) {
  const radius = 62+p.diameter*8;
  const twist = (r.rotation||0)*t*2.7;
  const direction = r.thrust<0?-1:1;
  const schaal = krachtenschaal([r.thrust],142);
  // Het schip ligt rechts: de boeg wijst naar rechts, de schroef zit achteraan en het roer staat achter de schroef.
  const wand = 298+radius*1.02+10, roer = 298-radius-54;
  return frame('sub')+
    (Math.abs(r.thrust)>.01?repeat(7,i=>{
      const y=78+33*i;
      return stream(direction>0?`M608 ${y}Q412 ${y} 292 ${181+(y-181)*.72}T23 ${181+(y-181)*.48}`:
        `M22 ${y}Q220 ${y} 292 ${181+(y-181)*.72}T606 ${181+(y-181)*.48}`,t,'#177c9e');
    }):'')+
    `<path d="M640 34H${wand-16}Q${wand+14} 84 ${wand+34} 142L${wand+4} 154V208L${wand+34} 220Q${wand+44} 262 ${wand+92} 292H640Z" fill="url(#shell)" stroke="#152e41" stroke-width="2.4"/>`+
    `<path d="M${roer} 78h40l-5 206h-30Z" fill="url(#staal)" stroke="#314c64" stroke-width="2"/><path d="M${roer+31} 78v206" stroke="#536a7c"/>`+
    shaft(290,180,254,26)+`<ellipse cx="516" cy="180" rx="25" ry="44" fill="url(#gietwerk)" stroke="#314c64" stroke-width="2"/>`+
    rotorZij(298,180,radius,twist,r.pitch)+
    (Math.abs(r.thrust)>.01?schaal.pijl(298,180,direction>0?0:Math.PI,r.thrust,'#9a3412',4)+schaal.lijntje(572,50):'')+
    label(298,334,'Stuwkracht op de as','middle')+label(roer+17,304,'Roer','middle')+label(30,40,'Waterstroming')+
    `${label(610,276,'Achterschip','end').replace('<text','<text style="fill:#fff;stroke:none"')}${label(516,130,'As','middle').replace('<text','<text style="fill:#fff;stroke:none"')}`;
}
function cavitation(p,r,t) {
  const cav=r.index;
  return frame('sub')+rotorDisk(154,185,93,p.rpm*t*2.5,26,4,.92)+
    `<ellipse cx="193" cy="151" rx="45" ry="33" fill="none" stroke="#2a6276" stroke-dasharray="4 4"/>
    <path d="M231 129L355 82M227 170L360 254" stroke="#3d7891" stroke-dasharray="5 5"/>
    <path d="M352 86Q352 72 370 72H577Q595 72 595 92V253Q595 269 578 269H370Q352 266 352 251Z" fill="#e8f7fb" stroke="#305b70" stroke-width="2"/>
    <ellipse cx="443" cy="162" rx="85" ry="62" fill="url(#low-pressure)"/>
    <path d="M367 223Q416 146 487 185L572 212Q493 199 431 222Q402 234 367 223Z" fill="url(#copper)" stroke="#725444" stroke-width="2"/>
    ${repeat(4,i=>stream(`M367 ${101+18*i}Q451 ${84+18*i} 484 ${116+17*i}T580 ${123+18*i}`,t,'#287e9c'))}
    ${cav>0?repeat(19,i=>{
      const phase=(t*.9+i/19)%1, x=409+phase*153, y=151+(i%4)*9+Math.sin(phase*7+i)*7;
      const radius=.5+(5+(i%5))*Math.sqrt(cav)*Math.sin(Math.PI*phase);
      return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#f8ffff" fill-opacity=".72" stroke="#1683a7"/>`+
        (phase>.92?`<circle cx="${x}" cy="${y}" r="${15*(phase-.92)*12}" fill="none" stroke="#bc6037" opacity="${(1-phase)*9}"/>`:'');
    }):''}`+
    label(475,57,'Microscopische vergroting','middle')+label(370,292,'Lage druk')+label(575,292,'Drukherstel','end');
}
function topShip(t,p) {
  return `<path d="M-85-22H18Q63-20 91 0Q63 20 18 22H-85Q-92 0-85-22Z" fill="url(#shell)" stroke="#183a50" stroke-width="2"/>
    <path d="M-81-18H18Q61-16 82 0Q61 16 18 18H-81Z" fill="#62909b" stroke="#bcdddb"/>
    <path d="M-70-16H-39V16H-70Z" fill="url(#white-metal)" stroke="#285267"/>
    <path d="M-43-13v26" stroke="#264b60" stroke-width="4"/>
    ${repeat(5,i=>`<path d="M${-32+i*17}-13h13v26h-13Z" fill="url(#deck-grid)" stroke="#406578"/>`)}
    <path d="M53-10L69 0 53 10M59 0h-16" fill="none" stroke="#dae6d8" stroke-width="1.4"/>
    <path d="M-85 0h-19" stroke="#514d37" stroke-width="5"/><path d="M-93 0H-111" stroke="#a3663f" stroke-width="7" transform="rotate(${-p.rudder} -93 0)"/>
    ${p.bow?stream(`M50 0v${p.bow>0?-55:55}`,t,'#206e95'):''}`;
}
function maneuver(p,r,t) {
  const scale=1.4, at=([x,y])=>[320+(x-r.x)*scale,181+(y-r.y)*scale];
  const dwars=r.rudderForce+r.azimuth, schaal=krachtenschaal([dwars],70);
  const trail=r.trail.map(at).map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return frame('sub')+`<polyline points="${trail} 320,181" fill="none" stroke="#276387" stroke-dasharray="5 6" stroke-width="2.2"/>
    ${repeat(5,i=>`<path d="M70 ${83+i*32}h-18m511 0h18" stroke="#55869b"/>`)}`+
    group(`translate(320 181) rotate(${r.heading*180/Math.PI}) scale(.83)`,
      (r.speed>.1?repeat(4,i=>stream(`M-96 ${(i-1.5)*5}Q-144 ${(i-1.5)*13} -235 ${(i-1.5)*34}`,t,'#e8ffff')):'')+
      topShip(t,p)+schaal.pijl(-78,0,-Math.sign(dwars)*Math.PI/2,dwars,'#9a3412'))+schaal.lijntje(572,50,.83)+
    label(35,42,'Bovenaanzicht')+label(36,326,r.brake?'Stopproef loopt':'Vaarspoor · recente posities')+label(597,326,'N ↑','end');
}
function drive(p,r,t) {
  const diesel=p.type!=='Elektrisch', direct=p.type==='Tweetaktdiesel direct', elec=p.type.includes('elektrisch')||p.type==='Elektrisch'||p.type==='Hybride';
  // De diesel draait bij belasting 0 stationair door. Zonder diesel staat alles dan stil.
  const crank=t*r.rpm*(p.load>0||diesel?2.3:0), as=p.load>0||!elec?crank/2:0;
  return frame()+`<path d="M39 92L90 67H557L595 102V267L554 288H83L39 258Z" fill="url(#white-metal)" stroke="#6f8290" stroke-width="2"/>
    <path d="M53 236H583V267H53Z" fill="url(#snede)"/>
    <path d="M70 97H568M70 225H572" stroke="#8da7b7"/>`+
    (diesel?repeat(3,i=>{
      const x=111+52*i, angle=crank+i*120, piston=130+zuigerweg(angle)/2.8;
      return `<path d="M${x-21} 119h42v107h-42Z" fill="url(#snede)" stroke="#385064"/>
      <path d="M${x-15} 129h30v62h-30Z" fill="#dce8ee"/><path d="M${x-13} 132h26v${Math.max(3,piston-132)}h-26Z" fill="#dfa279" opacity=".72"/>
      <path d="M${x} ${piston+8}L${x+Math.sin(angle*Math.PI/180)*11} ${206-Math.cos(angle*Math.PI/180)*11}" stroke="#344c60" stroke-width="6"/>
      <path d="M${x-14} ${piston}h28v12h-28Z" fill="url(#staal)" stroke="#355367"/>${bolt(x,206,11)}
      <path d="M${x-12} 117v-15m24 15v-15m-26 16h28" stroke="#715338" stroke-width="3"/>`;
    })+label(164,81,direct?'Tweetaktdiesel':'Viertaktdiesel','middle')+
      label(163,260,`${Math.round(arbeidsslagenPerMinuut(direct?2:4,r.rpm,3))} arbeidsslagen/min`,'middle'):
      label(151,112,'Accupakket','middle')+`<path d="M93 133h118v78H93Z" fill="url(#staal)" stroke="#334c5f"/>`+
      repeat(7,i=>`<path d="M${101+i*15} 146h10v45h-10Z" fill="#4a8d89" stroke="#204c5c"/>`))+
    // Elektrisch: een korte as van diesel naar generator en een eigen as van schroefmotor naar schroef. Daartussen alleen kabels.
    (elec?(diesel?shaft(231,208,34,15):'')+shaft(484,208,52,15):shaft(231,208,295,15))+
    (elec?(diesel?group('translate(262 175) scale(.67)',motor(0,0)):'')+group('translate(404 180) scale(.58)',motor(0,0))+
      stream(diesel?'M309 168V120H444V174':'M211 150H309V120H444V174',p.load?t:0,'#805321',3)+label(375,108,'Elektrische bus','middle')+
      label(444,260,'Schroefmotor','middle')+
      (diesel?label(308,264,'Generator','middle'):'')+
      (p.type==='Hybride'?`<path d="M491 85h57v35h-57Z" fill="#b3d3cc" stroke="#335d60"/>
      <path d="M509 97h16m-8-7v14" stroke="#335d60" stroke-width="2"/>${label(520,137,'Accu','middle')}
      ${r.battery>0?stream('M491 101H470V120H446',t,'#166a68',2.3):''}`:''):
      direct?label(368,184,'Directe schroefas','middle'):
      gear(326,208,28,18,-crank)+gear(379,198,34,21,crank*.8)+label(349,148,'Reductiekast','middle'))+
    rotorZij(538,215,46,as,24,{kant:-1})+label(480,327,'Schroefvermogen','middle')+
    arrow(124,305,550,305,'#97602d',2.4)+label(85,310,'Bron','end');
}
function resistance(p,r,t) {
  const schaal=krachtenschaal([r.total],150);
  const width=Math.min(115,22+r.wave*.5), sea=226, plan=p.type==='Planerende romp';
  const wave=(x,y,n,sign)=>`M${x} ${y}`+repeat(n,i=>`q${sign*19} ${-width/(1+i)*.37} ${sign*35} 0 t${sign*35} 0`);
  const body=plan?`<path d="M111 186H489L535 165Q524 211 487 233L119 244Z" fill="url(#shell)" stroke="#344c63" stroke-width="3"/>
    <path d="M183 184l49-44h150l48 46" fill="url(#white-metal)" stroke="#3a5567" stroke-width="2"/>
    <path d="M235 146h132l29 31H212Z" fill="#426d85"/><path d="M284 147v27m52-27v27" stroke="#bdced7" stroke-width="4"/>
    <path d="M131 212h315l51-16M137 229h306" stroke="#b3d4d7" fill="none"/>`:ship({type:'Vrachtschip',cargo:0});
  return frame('sea',sea)+group(`translate(0 ${-r.trimLift*21+p.load*.07}) rotate(${-r.trimLift*11} 320 225)`,body+
    (p.bulb==='Ja'&&!plan?'<path d="M506 233q54-16 59-4-2 12-70 18Z" fill="#ba7460" stroke="#644f42"/>':''))+
    (p.speed>0?repeat(4,i=>stream(wave(529-i*7,sea+i*16,3,1),t*p.speed/6,'#146c93',1.6)+
      stream(wave(136+i*19,sea+i*16,3,-1),t*p.speed/6,'#2b83a2',1.4)):'')+
    label(556,283,'Boeggolf')+label(44,280,'Hekgolf')+
    schaal.pijl(319,314,Math.PI,r.total,'#9a3412')+schaal.lijntje(572,50)+label(331,319,'Weerstand');
}
function submarine(p,r,t) {
  const shift=34*Math.min(1,r.depth/120)-18;
  // Vult of leegt de hoofdtank? Dat volgt uit het verschil tussen de gekozen en de huidige vulling.
  const verschil=p.ballast/100-r.fill, vult=verschil>.01, leegt=verschil<-.01, bezig=vult||leegt;
  const gewicht=r.mass*9.81, lift=gewicht+r.net, schaal=krachtenschaal([gewicht,lift],100);
  const klep=(x,y,open)=>`<path d="M${x-9} ${y}h18" stroke="#fff" stroke-width="5"/><path d="M${x-9} ${y}h18" stroke="#c2410c" stroke-width="4" transform="rotate(${open*70} ${x-9} ${y})"/>`;
  return frame('sub')+group(`translate(0 ${shift}) rotate(${r.trim*.22} 320 209)`,`
    <path d="M108 194Q124 164 203 161H470Q526 170 557 204Q526 247 457 254H200Q139 246 105 223L77 225 88 209 77 191Z" fill="url(#shell)" stroke="#223b51" stroke-width="3"/>
    <path d="M251 160l23-46h70l27 49M294 113V88h7v25" fill="url(#gietwerk)" stroke="#28465b" stroke-width="2"/>
    <path d="M284 135h56" stroke="#546e7f" stroke-width="6"/>
    <path d="M168 176H460Q503 180 514 206Q499 234 457 237H176Q139 228 136 208Z" fill="url(#white-metal)" stroke="#1b4a63" stroke-width="3"/>
    <path d="M208 210H469M216 181V235M286 177V236M370 177V235M438 178V234" stroke="#7990a0" stroke-width="2"/>
    <path d="M227 202h44m25 14h58m29-21h41m27 28h23" stroke="#aa805e" stroke-width="7"/>
    ${[181,398].map(x=>`<path d="M${x} 224h58v22h-58Z" fill="#f4f4e4" stroke="#305670"/><path d="M${x+1} ${245-20*r.fill}h56v${20*r.fill}h-56Z" fill="#50a8bf"/>
      ${klep(x+29,248,bezig?1:0)}${klep(x+29,221,vult?1:0)}
      ${vult?[0,1,2].map(i=>{const f=(t*.8+i/3)%1;return `<circle cx="${x+22+i*7}" cy="${268-20*f}" r="2.6" fill="#1d6f8c"/><circle cx="${x+29+Math.sin(i*2+t*3)*4}" cy="${218-30*f}" r="${2+f*2}" fill="#fff" stroke="#2a6276" stroke-width=".8"/>`;}).join(''):''}
      ${leegt?`<path d="M${x+8} 212V226" stroke="#c2410c" stroke-width="4" marker-end="none"/>`+[0,1,2].map(i=>{const f=(t*.9+i/3)%1;return `<circle cx="${x+22+i*7}" cy="${250+22*f}" r="2.6" fill="#1d6f8c"/><circle cx="${x+8}" cy="${213+14*f}" r="2.2" fill="#ffd9b8"/>`;}).join(''):''}`).join('')}
    <path d="M313 224h46v16h-46Z" fill="#e3e7e3" stroke="#305670"/><path d="M314 ${239-p.trim*.45}h44v${p.trim*.45}h-44Z" fill="#518fa6"/>
    <path d="M116 219h-43l14-10H121Z" fill="url(#staal)" stroke="#4a6575" transform="rotate(${-p.plane} 116 219)"/>
    ${rotorZij(75,210,26,t*p.speed*98,23)}
    ${[184,251,318,385,452].map(x=>hullFasteners(x,171,4,10)).join('')}
    ${p.speed>0?stream('M72 209Q50 209 14 230',t*p.speed):''}
    `)+schaal.pijl(320,206+shift,-Math.PI/2,lift,'#126585',4)+schaal.pijl(334,206+shift,Math.PI/2,gewicht,'#9b3429',4)+schaal.lijntje(572,50)+
    label(236,72,'Opwaartse kracht','middle')+label(420,300,'Gewicht')+
    label(24,48,vult?'Kleppen open: water erin, lucht eruit':leegt?'Perslucht duwt het water eruit':'Kleppen dicht')+label(610,112,'Druk neemt toe ↓','end')+label(24,334,'Civiele onderzoeksduikboot');
}

// Roer van boven gezien. Het water komt van links; het schip vaart dus naar links en stuurboord is boven.
function rudderSection(p,r,t) {
  const a=-p.rudder*Math.PI/180, X=240, Y=190, K=210, voor=.28*K, kant=Math.sign(p.rudder)||1, los=r.separation;
  const dik=u=>K*.09*5*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1015*u**4)*2;
  const punt=(u,s)=>{const x=u*K-voor,y=s*dik(u);return [X+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)];};
  const us=Array.from({length:21},(_,i)=>(i/20)**2), blad='M'+[...us.map(u=>punt(u,-1)),...[...us].reverse().map(u=>punt(u,1))].map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z';
  const [nx,ny]=punt(0,0),[ex,ey]=punt(1,0), glad=(x,p0,p1)=>{const u=Math.min(1,Math.max(0,(x-p0)/(p1-p0)));return u*u*(3-2*u);};
  // Middenlijn van de stroming: recht erop af, langs het blad en daarna een stukje afgebogen.
  const midden=x=>x<nx?Y+(ny-Y)*glad(x,60,nx):x<ex?ny+(ey-ny)*(x-nx)/(ex-nx):ey+(ey-ny)*.55*(1-los)*(1-Math.exp(-(x-ex)/120));
  // Verder van het blad verlopen de bochten vloeiender.
  const vloei=(x,o)=>[-1,-.5,0,.5,1].reduce((som,f)=>som+midden(x+f*o*.8),0)/5;
  const lijn=(o,s)=>{
    const demp=Math.exp(-o/80), pts=Array.from({length:62},(_,i)=>{
      const x=20+i*10, u=(x-nx)/(ex-nx), d=u>0&&u<1?dik(u)/Math.cos(a):0;
      const weg=s===kant?los*66*glad(x,nx+30,nx+130)*(1-.5*glad(x,ex+60,620)):0;
      const dichter=s===kant&&!los?1-.3*Math.min(1,Math.abs(r.cl))*glad(x,nx-50,nx+30)*(1-glad(x,ex-60,ex+50)):1;
      return `${x} ${(Y+(vloei(x,o)-Y)*demp+s*(o*dichter+d*Math.exp(-o/60)+weg*demp)).toFixed(1)}`;});
    return stream('M'+pts.join('L'),t*r.inflow/4*(s===kant?1.2:.9),s===kant?'#1f6fa3':'#3d7d86');
  };
  const schaal=krachtenschaal([r.side,r.drag],92), hek=Math.max(-24,Math.min(24,p.rudder*.7));
  return `<path d="M0 0H640V360H0Z" fill="url(#sea)"/><path d="M0 0H640V360H0Z" fill="url(#grid)"/>`+
    (r.inflow?`<ellipse cx="${X+34}" cy="${Y+kant*34}" rx="100" ry="30" fill="#2f8fd0" opacity="${(Math.min(.55,Math.abs(r.cl)*.5)*(1-los)).toFixed(2)}" transform="rotate(${-p.rudder} ${X} ${Y})"/><ellipse cx="${X+20}" cy="${Y-kant*34}" rx="90" ry="28" fill="#ffac74" opacity="${Math.min(.6,Math.abs(r.cl)*.5).toFixed(2)}" transform="rotate(${-p.rudder} ${X} ${Y})"/>`+
      [10,30,54,82,112].flatMap(o=>[lijn(o,-1),lijn(o,1)]).join(''):'')+
    `<path d="${blad}" fill="url(#staal)" stroke="#223b55" stroke-width="2.6"/><circle cx="${X}" cy="${Y}" r="11" fill="#e9eff4" stroke="#223b55" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="3" fill="#223b55"/>`+
    (los>.05&&r.inflow?repeat(4,i=>{const x=nx+96+i*44,y=midden(x)+kant*(34+(i%2)*20);return group(`rotate(${kant*(t*70+i*40)} ${x} ${y})`,`<path d="M${x-12} ${y}a12 11 0 1 0 12-11" fill="none" stroke="#713e71" stroke-width="2.4"/>`);}):'')+
    (r.inflow?schaal.pijl(X+22,Y,kant*Math.PI/2,r.side,'#9a3412',4)+schaal.pijl(X+22,Y,0,r.drag,'#823e73',4)+schaal.lijntje(620,334):'')+
    // schip van boven, boeg naar links
    `<rect x="446" y="10" width="180" height="158" rx="8" fill="#f8fcff" stroke="#6d8ca0" opacity=".95"/>`+group(`translate(536 100) rotate(${(hek*(r.inflow?1:0)*.5).toFixed(1)})`,
      `<path d="M58-15H-22Q-50-12-66 0Q-50 12-22 15H58Q64 0 58-15Z" fill="#62909b" stroke="#183a50" stroke-width="2"/><path d="M58 0l20 0" stroke="#a3663f" stroke-width="5" transform="rotate(${-p.rudder} 58 0)"/><path d="M36-10V10M20-10V10" stroke="#183a50"/>`+
      (Math.abs(r.side)>1?arrow(60,-kant*8+kant*22,60,kant*48,'#9a3412',3)+arrow(-50,-kant*16,-50,-kant*42,'#176c53',3):''))+
    label(456,30,'Schip van boven')+label(20,30,r.inflow?'Water stroomt →':'Geen stroming langs het roer')+label(20,340,!r.inflow||Math.abs(r.side)<1?'Geen dwarskracht':los>.02?'Stroming laat los':'Water volgt het roer');
}

const views={drijfvermogen:flotation,stabiliteit:stability,ballast,scheepsschroef:screw,cavitatie:cavitation,roeren:maneuver,scheepsaandrijving:drive,scheepsweerstand:resistance,onderzeeers:submarine,roerdoorsnede:rudderSection};
export function draw(id,p,r,t) {return views[id](p,r,t);}
