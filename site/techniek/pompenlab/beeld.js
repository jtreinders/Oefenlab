import {bearing, bolt, chart, flow, gear, label, motor, pipe, repeat, shaft, text, blue, cyan, orange} from '../machines/beeld.js';
import {reciprocating} from './model.js';
import {TANDWIEL, KAMER, TANDWIELROUTES, pad} from './tandwielroutes.js';

const kleurKPa = kPa => drukkleur(kPa/400*DRUKMAX);
export function centrifugalView(p, r, phase, view) {
  const angle = 360 * (phase % 1);
  const cavitation = r.vapor !== undefined;
  const rotorScale = (p.d ?? 180) / 180;
  // Weergave Druk: van de zuigdruk in het oog loopt de druk gelijkmatig op tot de persdruk in het huis.
  const drukBeeld = view.overlay==='Druk', zuig = cavitation ? r.eye : p.suction, pers = cavitation ? r.eye + r.head*9.79 : p.suction + r.dp;
  const waterColor = drukBeeld ? 'url(#drukloop)' : 'url(#water)';
  const running = r.q > 0;
  const through = (view.flowPhase ?? phase) * r.q / Math.max(1, 24 * p.n / 1500);
  const damage = r.severity > 0.45 && !r.bulkBoiling;
  return `${drukBeeld?`<defs><radialGradient id="drukloop" gradientUnits="userSpaceOnUse" cx="248" cy="215" r="118">${repeat(6,i=>`<stop offset="${.18+i*.164}" stop-color="${kleurKPa(zuig+(pers-zuig)*(i/5)**1.5)}"/>`)}</radialGradient><linearGradient id="drukschaal">${repeat(9,i=>`<stop offset="${i/8}" stop-color="${kleurKPa(i*50)}"/>`)}</linearGradient></defs>`:''}<ellipse cx="321" cy="324" rx="225" ry="12" fill="#e2eaf1"/>
    ${motor(418,166,135)}${shaft(264,215,170,23)}${bearing(400,215,24)}
    <path d="M158 278 L143 319 H356 L345 273 Z" fill="url(#staal)" stroke="#253b50" stroke-width="3"/>
    <path d="M113 213 C110 130 175 89 255 92 L255 46 H330 V103 C405 139 413 225 367 283 C329 333 238 337 180 302 C137 276 113 257 113 213 Z" fill="url(#gietwerk)" stroke="#263e53" stroke-width="4" filter="url(#diepte)"/>
    <path d="M132 213 C134 151 182 114 274 115 L274 51 H313 V121 C371 146 389 222 347 270 C314 310 242 322 181 287 C151 270 129 248 132 213Z" fill="${waterColor}" stroke="#385167" stroke-width="2"/>
    ${repeat(13,i => { const a=(i*25+15)*Math.PI/180;return bolt(253+124*Math.cos(a),217+102*Math.sin(a),5); })}
    ${shaft(249,215,59,25)}
    <g transform="translate(248 215) scale(${rotorScale}) rotate(${angle})">
      <circle r="71" fill="#a2c6d9" fill-opacity=".72" stroke="#354d62" stroke-width="2"/>
      ${repeat(7,i=>`<path d="M18 -3 C36 -11 54 -31 60 -49 L69 -38 C62 -20 40 4 22 10 Z" transform="rotate(${i*360/7})" fill="url(#staal)" stroke="#2b485d" stroke-width="1.7"/>`)}
      ${view.flow && running ? repeat(14, i => {
        const f = (through * 1.6 + i / 14) % 1;
        const radius = 23 + 48 * f;
        const theta = (i * 360 / 7 + 24 - 37 * f) * Math.PI / 180;
        return `<circle cx="${radius*Math.cos(theta)}" cy="${radius*Math.sin(theta)}" r="2.6" fill="${blue}"/>`;
      }) : ''}
      ${cavitation && r.severity && !r.bulkBoiling && view.flow ? repeat(14, i => {
        // Dampbellen ontstaan bij het oog, gaan met de waaier mee naar buiten en klappen in tegen een schoep.
        const f = (through*1.2 + i/14 + (i%7)*.37) % 1, straal = 22 + 44*f, hoek = (i*360/7 + 20 - 38*f) * Math.PI/180;
        const maat = Math.min(7, 2.5+8*r.severity) * (f<.7 ? .5+f*.7 : Math.max(0,(1-f)/.3));
        const x = straal*Math.cos(hoek), y = straal*Math.sin(hoek);
        return f>.94 ? repeat(6,k=>{const a=k*Math.PI/3;return `<path d="M${x+3*Math.cos(a)} ${y+3*Math.sin(a)}L${x+8*Math.cos(a)} ${y+8*Math.sin(a)}" stroke="#b3261e" stroke-width="1.6"/>`;})
          : `<circle cx="${x}" cy="${y}" r="${maat}" fill="white" fill-opacity=".85" stroke="#356880"/>`;
      }) : ''}
      ${damage ? repeat(7,i=>`<g transform="rotate(${i*360/7})">${[[52,-30],[56,-36],[60,-39],[54,-37]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.9" fill="#7a2f1a"/>`).join('')}</g>`) : ''}
      ${bearing(0,0,18)}
    </g>
    <path d="M58 212 H203 C219 212 228 205 240 197 L254 208 Q236 231 204 232 H58Z" fill="${drukBeeld?kleurKPa(zuig):'#dcf4fb'}" fill-opacity="${drukBeeld?1:.78}" stroke="#3a5b74" stroke-width="2"/>
    ${drukBeeld?`<rect x="474" y="280" width="116" height="12" fill="url(#drukschaal)" stroke="#253b50"/>${text('0',478,309)}${text('400 kPa abs.',572,309)}`:''}
    <path d="M58 196 H72 V244 H58 Z M243 45 H342 V54 H243Z" fill="url(#snede)" stroke="#253e54" stroke-width="2"/>
    ${view.flow && running ? flow('M77 221 H202 Q224 221 247 213',through,blue,2.5) +
      flow('M337 230 C354 267 308 298 253 297 C185 294 140 270 140 213 C140 157 199 134 253 130 Q289 128 293 106 V58',through,blue,2.5) : ''}
    ${view.overlay==='Snelheid' && running ? [[115,'Zuigopening',0.0045],[320,'Waaierkanaal',0.002],[525,'Pomphuis',0.008]].map(([x,name,area])=>text(`${name} ${(r.q/3600/area).toFixed(1)} m/s`,x,351)).join('') : ''}
    ${view.overlay==='Druk' && !cavitation ? text(`Zuigzijde ${p.suction} kPa abs. · perszijde ${(p.suction+r.dp).toFixed(1)} kPa abs.`,320,350) : ''}
    ${label('Zuigopening',55,177,70,211)}${label('Waaier',128,82,209,172)}
    ${label('Persopening',351,40,317,54)}${label('Pomphuis',392,296,367,269)}
    ${label('Aandrijfas',420,133,402,213)}${label('Elektromotor',567,113,524,179,'end')}
    ${cavitation && r.bulkBoiling?text('Toevoer al op dampdruk · vloeistofmodel stopt',320,349):cavitation&&r.severity?text('Damp bij het oog · implosie verder naar buiten',320,349):''}`;
}

// Lage druk is lichtblauw, hoge druk via geel naar oranje.
const DRUKMAX=16; // hoogste tegendruk die je kunt instellen (bar)
export const drukkleur=bar=>{const f=2*Math.min(1,Math.max(0,bar/DRUKMAX)),k=f<1?0:1,T=[[190,228,240],[250,232,196],[226,106,60]];return `rgb(${T[k].map((v,i)=>Math.round(v+(T[k+1][i]-v)*(f-k))).join(' ')})`;};
// De vloeistof in de tandruimtes gaat even snel als de tanden: één omtrek per omwenteling.
const mee=2*Math.PI*TANDWIEL.route/90;
export function gearView(p, r, phase, view) {
  return `<path d="M170 169 Q178 147 205 138 Q207 52 280 41 Q354 52 356 139 Q385 147 393 169 V215 Q385 238 355 248 Q349 320 280 326 Q211 320 205 248 Q177 238 170 215Z" fill="url(#gietwerk)" stroke="#263b4e" stroke-width="4" filter="url(#diepte)"/>
    ${pipe('M48 193 H218 M342 193 H589',42)}
    ${view.overlay==='Druk'?`<rect x="392" y="174" width="197" height="38" fill="${drukkleur(p.back??0)}"/><clipPath id="pompkamer"><path d="${KAMER}"/></clipPath><g clip-path="url(#pompkamer)"><rect x="160" y="50" width="120" height="290" fill="${drukkleur(0)}"/><rect data-pers x="280" y="50" width="120" height="290" fill="${drukkleur(p.back??0)}"/></g>`:''}
    <path d="${KAMER}" fill="${view.overlay==='Druk'?'none':'#c3e6ee'}" stroke="#2c455d" stroke-width="3"/>
    ${gear(TANDWIEL.x,TANDWIEL.boven,TANDWIEL.tandtop,14,phase*360)}${gear(TANDWIEL.x,TANDWIEL.onder,TANDWIEL.tandtop,14,-phase*360+180/14)}
    ${[219,341].map(x=>bolt(x,87)+bolt(x,293)).join('')}
    ${view.flow && r.q>0 ? flow(pad(TANDWIELROUTES[0]),phase*mee,blue)+flow(pad(TANDWIELROUTES[1]),phase*mee,cyan):''}
    ${label('Zuigzijde',58,143,78,176)}${label('Perszijde',573,142,551,176,'end')}
    ${label('Tandruimte',155,64,216,120)}${label('Ingrijping sluit de middenroute',610,308,280,191,'end')}`;
}

/** Terugslagklep in doorsnede: de kogel ligt op een zitting en laat alleen water van onder naar boven door. */
const kogelklep=(x,y,open,stroming)=>`<rect x="${x-25}" y="${y-30}" width="50" height="50" rx="6" fill="url(#snede)" stroke="#30495d" stroke-width="2.5"/>
  <path d="M${x-9} ${y+22}V${y+9}H${x-17}V${y-18}H${x-9}V${y-33}H${x+9}V${y-18}H${x+17}V${y+9}H${x+9}V${y+22}Z" fill="url(#water)" stroke="#30495d" stroke-width="1.6"/>
  ${stroming}<path d="M${x-17} ${y+9}H${x-9}M${x+9} ${y+9}H${x+17}" stroke="#22354a" stroke-width="5"/>
  <circle data-klep="${open?'open':'dicht'}" cx="${x}" cy="${open?y-10:y+1}" r="11" fill="#be7850" stroke="#30495d" stroke-width="2"/>`;
export function pistonView(p,r,phase,view,diaphragm=false) {
  const x = 347.5 - r.travel/p.s*69;
  const angle = 2*Math.PI*phase;
  const pin = [175+34.5*Math.cos(angle),185+34.5*Math.sin(angle)];
  return `<ellipse cx="327" cy="303" rx="244" ry="13" fill="#e3eaf0"/>
    <path d="M119 255 L96 296 H514 L495 252Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M100 185 Q100 108 175 108 Q213 109 244 147 H298 V239 H242 Q219 265 172 265 Q100 257 100 185Z" fill="url(#gietwerk)" stroke="#2e465d" stroke-width="3"/>
    <circle cx="175" cy="185" r="52" fill="#dce6ee" stroke="#314e65" stroke-width="2"/>
    <circle cx="175" cy="185" r="44" fill="url(#staal)" stroke="#314e65"/>
    ${pipe('M581 261 H438 V221 M438 148 V104 H580',18)}
    <rect x="260" y="135" width="218" height="101" rx="12" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>
    <rect x="268" y="148" width="197" height="74" rx="4" fill="#e0e9ef" stroke="#375266" stroke-width="2"/>
    <path d="${diaphragm?`M340 149 H464 V220 H340 Q${x*2-340} 185 340 149Z`:`M${x} 149 H464 V220 H${x}Z`}" fill="${view.overlay==='Druk' && r.delivery?'url(#heet)':'url(#water)'}"/>
    <path d="M${pin[0]} ${pin[1]} L${x} 185" stroke="#253a50" stroke-width="16" stroke-linecap="round"/>
    <path d="M${pin[0]} ${pin[1]} L${x} 185" stroke="url(#staal)" stroke-width="12" stroke-linecap="round"/>
    ${bearing(175,185,19)}${bolt(...pin,8)}
    ${diaphragm ? `<path d="M340 148 Q${x*2-340} 185 340 222" fill="none" stroke="#422b42" stroke-width="9"/><path d="M340 148 Q${x*2-340} 185 340 222" fill="none" stroke="#bb9cac" stroke-width="3"/>` : `<rect x="${x-12}" y="148" width="22" height="74" rx="4" fill="url(#staal)" stroke="#263c52" stroke-width="2"/><path d="M${x+4} 149 V221" stroke="#233d52" stroke-width="4"/>`}
    ${kogelklep(438,250,r.intake,view.flow&&r.intake?flow('M575 261 H438 V191 H399',phase):'')}${kogelklep(438,122,r.delivery,view.flow&&r.delivery?flow('M386 181 H438 V104 H564',phase,orange):'')}
    ${label('Kruk',117,78,162,165)}${label('Drijfstang',277,87,242,179)}${label(diaphragm?'Membraan':'Zuiger',349,112,x,183)}
    ${label('Persklep',575,63,442,119,'end')}${label('Zuigklep',575,307,442,247,'end')}
    ${text(p.n ? (r.intake?'Zuigslag':r.delivery?'Persslag':'Dood punt'):'Stilstand',320,343)}`;
}

export function pumpChart(p, r, view) {
  const domain = Math.max(5, r.free);
  const q = repeatPoints(domain);
  const efficiency = rate => Math.max(0, 0.79 * (1-(rate/Math.max(1,24*p.n/1500*(p.arrangement==='Parallel'?2:1))-1)**2));
  if (view.overlay === 'Rendement') return chart('Debiet (m³/h)','Rendement (%)',
    [{name:'Pomprendement',color:blue,points:q.map(rate=>[rate,p.n ? efficiency(rate)*100 : 0])}], [r.q,r.efficiency*100],{y:100});
  if (view.overlay === 'Vermogen') return chart('Debiet (m³/h)','Vermogen (kW)',
    [{name:'Hydraulisch',color:blue,points:q.map(rate=>[rate,998*9.81*Math.max(0,r.shutoff-r.curvature*rate**2)*rate/3.6e6])}], [r.q,r.power/1000]);
  return chart('Debiet (m³/h)','Opvoerhoogte (m)',
    [{name:'Pomp',color:blue,points:q.map(rate=>[rate,Math.max(0,r.shutoff-r.curvature*rate**2)])},
    {name:'Leiding',color:orange,points:q.map(rate=>[rate,r.resistance*rate**2])}], [r.q,r.head]);
}

function repeatPoints(max) {
  return Array.from({length:51},(_,i)=>max*i/50);
}
export function pulseChart(p,r,phase,diaphragm) {
  return chart('Deel van één omwenteling','Persdebiet (L/min)',
    [{name:'Volumestroom',color:blue,points:repeatPoints(1).map(t=>[t,reciprocating(p,t,diaphragm).instant])}],
    [phase%1,r.instant]);
}
