function labModule(){
const INK='#20364a',METAL='#c9d6df',HOT='#ae521f',COOL='#236a9a',AIR='#6f7f8e',COPPER='#b06a37',HEAT='#c85822',FONT='Atkinson Hyperlegible,sans-serif';
const svg=(kind,h,label,inside)=>`<svg class="centrale-detail" data-centrale-detail="${kind}" viewBox="0 0 360 ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="${FONT}">${inside}</g></svg>`;
const text=(x,y,t,align='start',color=INK,size=12)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="600" text-anchor="${align}" paint-order="stroke fill" stroke="#f8fafc" stroke-width="1.8" stroke-linejoin="round">${t}</text>`;
const arrow=(x1,y1,x2,y2,c,w=2.2)=>{let a=Math.atan2(y2-y1,x2-x1),d=6;return `<path d="M${x1} ${y1}L${x2} ${y2} M${x2-d*Math.cos(a)+d*.5*Math.sin(a)} ${y2-d*Math.sin(a)-d*.5*Math.cos(a)}L${x2} ${y2}L${x2-d*Math.cos(a)-d*.5*Math.sin(a)} ${y2-d*Math.sin(a)+d*.5*Math.cos(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;};
const pipe=(d,fill='#d8edf8',w=15)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w-4}" stroke-linejoin="round" stroke-linecap="butt"/>`;
const droplet=(x,y,fill=COOL,r=2.8)=>`<path d="M${x} ${y-r*1.6} Q${x-r*1.6} ${y} ${x-r} ${y+r/2} Q${x} ${y+r*2} ${x+r} ${y+r/2} Q${x+r*1.6} ${y} ${x} ${y-r*1.6}Z" fill="${fill}"/>`;
const flow=(d,k=COOL)=>`<path data-flow="" d="${d}" fill="none" stroke="${k}" stroke-width="2.2" stroke-dasharray="4 6" stroke-linecap="round"/>`;
const round=(x,y,w,h,fill=METAL)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" stroke="${INK}" stroke-width="2" fill="${fill}"/>`;
const bolts=(x,y,n,dx)=>Array.from({length:n},(_,i)=>`<circle cx="${x+i*dx}" cy="${y}" r="2" fill="#728596" stroke="${INK}" stroke-width=".8"/>`).join('');
const statorCoil=(x,y)=>`<g><rect x="${x}" y="${y}" width="19" height="46" rx="3" fill="#e0aa77" stroke="#743e21" stroke-width="1.25"/>${Array.from({length:7},(_,i)=>`<rect x="${x-2}" y="${y+3+i*6}" width="23" height="4" rx="2" fill="#c47a42" stroke="#794a2e" stroke-width=".9"/>`).join('')}</g>`;
const waveform=(x,y,w,amp)=>Array.from({length:65},(_,i)=>`${i?'L':'M'}${(x+i*w/64).toFixed(2)} ${(y-amp*Math.sin(i*Math.PI*2/64)).toFixed(2)}`).join(' ');
function generatorDetail(){
return svg('generator',290,'Generator, doorsnede. De turbine-as draait een magnetische rotor N en Z; vaste koperen statorspoelen leveren een wisselspanning. De rotor is niet elektrisch aangesloten op de stator.',`
${text(180,18,'Turbine drijft generator aan','middle')}
<g><path d="M26 48 H166" stroke="${INK}" stroke-width="11"/><path d="M26 48 H166" stroke="#afbdc7" stroke-width="6"/><path d="M46 30 L57 48 L46 66 M72 30 L83 48 L72 66" fill="#b9c9d4" stroke="${INK}" stroke-width="3"/><rect x="108" y="31" width="72" height="34" rx="6" fill="#d9e3eb" stroke="${INK}" stroke-width="2"/>${bolts(116,35,5,14)}<path d="M145 48 H197" stroke="${INK}" stroke-width="7"/>${arrow(198,48,222,48,INK)}${text(237,45,'As')} ${text(237,59,'draait')}</g>
${text(180,91,'Generator gezien vanaf uiteinde as','middle')}
<circle cx="115" cy="170" r="65" fill="#b5c5d0" stroke="${INK}" stroke-width="2.5"/><circle cx="115" cy="170" r="52" fill="#f3f8fb" stroke="#506a7f" stroke-width="2"/>
${Array.from({length:16},(_,i)=>`<path d="M112 108 H118 V119 H112 Z" fill="#7890a2" transform="rotate(${i*22.5} 115 170)"/>`).join('')}
${statorCoil(56,147)}${statorCoil(155,147)}
<path d="M65 193 V235 H165 V193 M165 147 H189 V212 H228" fill="none" stroke="${COPPER}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M65 147 H44 V113 H203 V146 H228" fill="none" stroke="${COPPER}" stroke-width="2.5"/>
<g data-rotor=""><rect x="81" y="157" width="68" height="26" rx="8" fill="#375d83" stroke="${INK}" stroke-width="2"/><path d="M115 157 H141 Q149 157 149 165 V175 Q149 183 141 183 H115Z" fill="#bd5c3a"/><circle cx="115" cy="170" r="8" fill="#d2dbe3" stroke="${INK}" stroke-width="1.5"/>${text(95,174,'Z','middle','#375d83',12)}${text(136,174,'N','middle','#a44322',12)}</g>
<path data-field="" d="M148 167 C154 123 75 119 82 167 M148 174 C154 218 75 221 82 174" fill="none" stroke="#577fa3" stroke-width="1.7" stroke-dasharray="4 5"/>
${arrow(103,114,128,114,INK)}${text(115,106,'Vaste stator','middle')}
${text(115,248,'Vaste koperspoelen','middle')}
<path d="M228 146 H343 V212 H228Z" fill="#f0f7fb" stroke="#8195a6" stroke-width="1.3"/><path d="M237 179 H335 M237 153 V205" stroke="#8195a6" stroke-width="1.2"/><path d="${waveform(237,179,98,20)}" stroke="${HEAT}" stroke-width="2.6" fill="none"/><circle data-wave-dot="" cx="237" cy="179" r="3.6" fill="${HEAT}" stroke="#fff"/>
${text(286,137,'Wisselspanning','middle')}${text(335,225,'tijd →','end',INK,11)}${text(286,249,'+  /  − wisselen','middle',INK,11)}${text(180,275,'Omwenteling vertraagd weergegeven; één fase.','middle',INK,10)}
`);
}
const turns=(x,y,n,step)=>Array.from({length:n},(_,i)=>{
const yy=y+i*step;return `<path d="M${x-25} ${yy} Q${x} ${yy-7} ${x+25} ${yy} L${x+25} ${yy+3} Q${x} ${yy+9} ${x-25} ${yy+3}Z" fill="#c77d45" stroke="#754c2e" stroke-width="1"/>`;}).join('');
function transformatorDetail(){
return svg('transformator',250,'Transformator met een gesloten ijzerkern en elektrisch gescheiden primaire en secundaire spoel. Wisselstroom in de eerste spoel wekt via een wisselend magnetisch veld wisselspanning op in de tweede spoel. Meer secundaire windingen geeft hogere spanning.',`
${text(180,18,'IJzerkern met gesloten magnetisch pad','middle')}
<path d="M105 34 H255 V196 H105Z M133 60 H227 V170 H133Z" fill="#97aebe" fill-rule="evenodd" stroke="${INK}" stroke-width="2.5"/>
${Array.from({length:4},(_,i)=>`<path d="M${109+i*5} ${41+i*5} H${251-i*5} V${189-i*5} H${109+i*5}Z" fill="none" stroke="#bacad5" stroke-width="1"/>`).join('')}
<path data-flux="" d="M119 49 H241 V182 H119Z" stroke="#27587e" stroke-width="2.4" fill="none" stroke-dasharray="5 6"/>
<g data-flux-forward="">${arrow(150,49,203,49,'#27587e')}${arrow(241,86,241,147,'#27587e')}${arrow(207,182,152,182,'#27587e')}${arrow(119,148,119,89,'#27587e')}</g><g data-flux-backward="" visibility="hidden">${arrow(203,49,150,49,'#27587e')}${arrow(241,147,241,86,'#27587e')}${arrow(152,182,207,182,'#27587e')}${arrow(119,89,119,148,'#27587e')}</g>
${turns(119,88,5,13)}${turns(241,69,10,9.5)}
<path d="M94 88 H52 V65 H21 V100 M94 144 H52 V157 H21 V121" stroke="${COPPER}" stroke-width="2.6" fill="none"/>
<circle cx="21" cy="110.5" r="11" fill="#fff" stroke="${INK}"/><path d="M14 110 Q17 103 21 110 T28 110" fill="none" stroke="${INK}" stroke-width="1.3"/>
<path d="M266 69 H308 V65 H337 V92 M266 157 H308 V162 H337 V137" stroke="${COPPER}" stroke-width="2.6" fill="none"/>
<rect x="331" y="92" width="12" height="45" fill="#e5edf3" stroke="${INK}" stroke-width="1.5"/>
${text(47,44,'Van','middle')}${text(47,57,'generator','middle')}${text(320,39,'Naar','middle')}${text(320,52,'stroomnet','middle')}
${text(50,181,'Lagere U~','middle',HOT,11)}${text(309,181,'Hogere U~','middle',HOT,11)}
${text(119,214,'Primaire spoel','middle',INK,11)}${text(119,226,'5 windingen','middle',INK,11)}
${text(241,214,'Secundaire spoel','middle',INK,11)}${text(241,226,'10 windingen','middle',INK,11)}
${text(180,244,'Schematisch: 1 : 2; alleen magnetisch gekoppeld.','middle',INK,10)}
`);
}
function koeltorenDetail(){
let drops=Array.from({length:18},(_,i)=>{let x=123+(i%6)*23,y=105+Math.floor(i/6)*32;return `<g data-rain="${y-105}" transform="translate(0 ${y-105})">${droplet(x,105, y<155?HOT:COOL,2.4)}</g>`;}).join('');
return svg('koeltoren',350,'Natte koeltoren. Warm koelwater uit de condensor wordt verdeeld over sproeiers. Druppels en waterfilms bewegen omlaag door het vulpakket; lucht komt onderaan binnen en stijgt. Een deel van het water verdampt en voert warmte af. Het resterende water verzamelt zich onderin en gaat naar de koelpomp. Suppletiewater vult verlies aan.',`
${text(180,15,'Warme, vochtige lucht ↑','middle',AIR)}${arrow(163,55,163,25,AIR)}${arrow(192,55,192,25,AIR)}
<path d="M118 36 Q149 94 99 244 L74 289 H286 L261 244 Q211 94 242 36" fill="#f0f6fa" stroke="#486176" stroke-width="3.3" stroke-linejoin="round"/>
<path d="M122 37 Q153 94 104 244 M238 37 Q207 94 256 244" fill="none" stroke="#9eafbc" stroke-width="2"/>
${pipe('M4 75 H77 V86 H238','#f1c7ac',15)}
${flow('M4 75 H77 V86 H238',HOT)}${arrow(16,75,60,75,HOT)}
${text(5,60,'Warm water uit condensor','start',HOT,11)}
${[123,145,167,189,211,238].map(x=>pipe(`M${x} 84 V98`,'#f1c7ac',8)).join('')}
${text(256,73,'Sproeiers','end',HOT,11)}
<g><rect x="114" y="131" width="132" height="51" rx="4" fill="#b7c8d1" stroke="${INK}" stroke-width="1.7"/>${Array.from({length:8},(_,i)=>`<path d="M${118+i*15} 134 l11 14 -11 15 11 15 M${127+i*15} 134 l-9 14 9 15 -9 15" stroke="#667f8e" stroke-width="1.2" fill="none"/>`).join('')}</g>
${text(179,126,'Vulpakket: veel contactoppervlak','middle',INK,11)}
${drops}
${[102,125,236,255].map((x,i)=>`<g data-vapor="${i}"><path d="M${x} 217 Q${x+(i%2?7:-7)} 199 ${x} 184" stroke="${AIR}" stroke-width="1.8" stroke-dasharray="3 5" fill="none"/>${arrow(x,188,x,182,AIR,1.8)}</g>`).join('')}
${arrow(23,255,90,255,AIR)}${arrow(337,255,270,255,AIR)}
${arrow(145,232,145,192,AIR)}${arrow(213,232,213,192,AIR)}${arrow(160,122,160,103,AIR)}${arrow(203,122,203,103,AIR)}
${text(13,239,'Lucht','start',AIR,11)}${text(347,239,'Lucht','end',AIR,11)}${text(180,215,'Een deel verdampt','middle',INK,11)}${text(180,228,'warmte naar de lucht','middle',INK,10)}
<path d="M75 270 H285 V298 H75Z" fill="#bfdcf0" stroke="${INK}" stroke-width="2"/><path d="M79 272 Q91 267 103 272 T127 272 T151 272 T175 272 T199 272 T223 272 T247 272 T271 272" stroke="#4b9bc8" stroke-width="1.8" fill="none"/>
${text(180,290,'Bassin: afgekoeld water','middle',COOL,11)}
${pipe('M275 286 H340 V319','#b8d7ef',14)}${flow('M280 286 H340 V319',COOL)}${arrow(340,297,340,315,COOL)}
${pipe('M7 281 H76','#d6e8fa',10)}${arrow(13,281,70,281,COOL)}
${text(6,270,'Suppletie','start',COOL,10)}${text(346,337,'Naar koelpomp → condensor','end',COOL,11)}
`);
}
function oververhitterDetail(){
const d='M8 121 H95 V72 H140 V176 H184 V72 H228 V176 H272 V121 H352';
return svg('oververhitter',245,'Oververhitter. Verzadigde stoom stroomt in een gesloten doorlopende meanderbuis. Hete rookgassen stromen er buitenom; warmte gaat door de buiswand naar de stoom, zonder menging. De stoom verlaat de buis als hetere oververhitte stoom.',`
<rect x="60" y="42" width="240" height="160" rx="5" fill="#fcebdc" stroke="${INK}" stroke-width="2.5"/>
<path d="M64 54 H296 M64 192 H296" stroke="#d3a485" stroke-width="1"/>
${text(180,16,'Hete rookgassen langs de buitenkant','middle',HOT)}
${arrow(156,26,156,44,HEAT)}${arrow(201,26,201,44,HEAT)}
${arrow(75,63,75,180,HEAT)}${arrow(291,63,291,180,HEAT)}${arrow(162,85,162,165,HEAT)}${arrow(250,85,250,165,HEAT)}
${pipe(d,'#f7f5ea',17)}${flow(d,HOT)}
<path d="M272 121 H351" stroke="#e69f6c" stroke-width="9" fill="none"/><path data-flow="" d="M272 121 H351" stroke="${HOT}" stroke-dasharray="4 6" stroke-width="2.2" fill="none"/>
${arrow(16,121,47,121,COOL)}${arrow(315,121,348,121,HOT)}
${text(6,100,'Stoom','start',COOL,11)}${text(6,149,'uit ketel','start',COOL,11)}
${text(356,99,'Hetere','end',HOT,11)}${text(356,149,'stoom','end',HOT,11)}
${arrow(130,100,141,100,HEAT)}${arrow(195,145,184,145,HEAT)}${arrow(239,110,228,110,HEAT)}
${text(180,194,'Warmte door de buiswand','middle',HOT,11)}
${arrow(156,202,156,220,HEAT)}${arrow(201,202,201,220,HEAT)}
${text(180,238,'Rookgassen gaan afgekoeld verder','middle',HOT,11)}
`);
}
// Een blad van opzij gezien: de top beschrijft een cirkel om de as. Bladen aan de achterkant zie je niet.
const turbineBlad=(x,R,graden)=>{const a=graden*Math.PI/180;if(Math.cos(a)<.05)return '';const v=8*Math.sin(a),h=R*Math.sin(a),b=4.5*Math.cos(a)+1;
return `M${x-3} ${(116+v-b*.7).toFixed(1)} L${x+12} ${(116+h-b).toFixed(1)} V${(116+h+b).toFixed(1)} L${x-3} ${(116+v+b*.7).toFixed(1)}Z`;};
function turbineDetail(){
let stages='';
for(let i=0;i<4;i++){let x=104+i*49,h=27+i*8;let t=116-h,b=110+h; stages+=`<g><path d="M${x-15} ${t} Q${x-13} ${t+7} ${x-3} 105 L${x-9} 105 Q${x-22} ${t+7} ${x-22} ${t}Z M${x-15} ${b} Q${x-13} ${b-7} ${x-3} 127 L${x-9} 127 Q${x-22} ${b-7} ${x-22} ${b}Z" fill="#d7a979" stroke="#744b2b" stroke-width="1.3"/>
${Array.from({length:12},(_,k)=>`<path data-turbine-blade="${i}" data-tip="${116-t-3}" data-x="${x}" data-hoek="${k*30}" d="${turbineBlad(x,116-t-3,k*30)}" fill="#8ca7b8" stroke="${INK}" stroke-width="1.1"/>`).join('')}</g>`;}
return svg('turbine',254,'Stoomturbine, axiale doorsnede. Stoom stroomt tussen vaste leidschoepen en bewegende rotorschoepen rondom de as. De schoepen worden naar rechts groter; afgekoelde stoom verlaat de turbine naar beneden en gaat naar de condensor. De draaiende as drijft de generator aan.',`
${pipe('M7 142 H58 V131 H82','#f4e3d6',17)}${pipe('M271 166 V211 H332','#dce9f2',17)}
<path d="M72 85 L289 49 V181 L72 146Z" fill="#b7c6d1" stroke="${INK}" stroke-width="2.8"/><path d="M78 92 L281 58 V172 L78 141Z" fill="#e3f0f6" stroke="#7b95a9" stroke-width="1.2"/>
${stages}
<path d="M67 116 H339" stroke="${INK}" stroke-width="14"/><path d="M67 116 H339" stroke="#bac8d1" stroke-width="9"/>
${[80,282].map(x=>`<circle cx="${x}" cy="116" r="12" fill="#8da5b5" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="116" r="5" fill="#d9e1e8" stroke="${INK}"/>`).join('')}
${pipe('M271 166 V179','#dce9f2',13)}
${flow('M7 142 H58 V131 L82 137 L124 143 L174 150 L222 158 L271 166 V211 H332',COOL)}
${arrow(11,142,40,142,COOL)}${arrow(293,211,329,211,COOL)}${arrow(302,103,333,103,INK)}
${bolts(84,84,7,30)}
${text(100,23,'Leidschoep: vast','middle', '#744b2b',11)}<path d="M100 28 L91 87" stroke="#744b2b" stroke-width="1.2"/>
${text(230,23,'Rotorschoep: draait','middle',INK,11)}<path d="M230 28 L215 65" stroke="${INK}" stroke-width="1.2"/>
${text(7,128,'Stoom in','start',HOT,10)}${text(349,91,'Naar generator','end',INK,11)}
${text(180,193,'As drijft generator aan','middle',INK,11)}
${text(346,230,'Stoom naar condensor','end',COOL,11)}
${text(180,248,'Stoom stroomt langs de schoepen, nooit door de as.','middle',INK,10)}
`);
}
function koelpompDetail(){
  const blades=Array.from({length:7},(_,i)=>`<path d="M7 -9 Q7 -29 -11 -48 L-5 -51 Q19 -31 14 -9Z" transform="rotate(${i*360/7})" fill="#9ab2c3" stroke="${INK}" stroke-width="1.5"/>`).join('');
  return svg('koelpomp',255,'Centrifugaalpomp: water komt via de zuigleiding in het midden van de draaiende waaier. De schoepen versnellen het water naar buiten; het slakkenhuis leidt het water naar de persuitlaat. Het water blijft vloeibaar en krijgt door de pomp een hogere druk.',`
${text(180,17,'Centrifugaalpomp in doorsnede','middle')}
${pipe('M203 80 H282 V45 H350','#c2def0',28)}
<path d="M177 66 Q220 62 237 105 Q262 160 204 194 Q147 226 91 190 Q48 160 62 109 Q77 50 135 50 Q160 50 177 66Z" fill="#acbeca" stroke="${INK}" stroke-width="3"/><path d="M178 78 Q212 70 226 111 Q249 158 199 183 Q146 213 98 181 Q62 155 74 111 Q86 66 137 66 Q160 66 178 78Z" fill="#d7eef8" stroke="#69899f" stroke-width="2"/>
${pipe('M203 80 H282 V45 H350','#c2def0',20)}${flow('M203 80 H282 V45 H350',COOL)}${arrow(293,45,346,45,COOL)}
<g transform="translate(146 132)"><g data-pump-rotor="">${blades}<circle r="12" fill="#b5c8d6" stroke="${INK}" stroke-width="2"/></g><circle r="9" fill="#d2e7f5" stroke="${INK}" stroke-width="1.5"/></g>
<path d="M146 132 Q176 116 188 101 Q208 93 220 86" stroke="#286b9c" stroke-dasharray="4 5" stroke-width="2.2" fill="none"/>${arrow(152,126,185,104,COOL)}
<path d="M146 132 Q115 160 82 150" stroke="#286b9c" stroke-dasharray="4 5" stroke-width="2.2" fill="none"/>${arrow(119,153,87,151,COOL)}
<path d="M68 113 Q62 168 113 194 Q190 211 231 157 Q249 110 221 82" stroke="${COOL}" stroke-dasharray="4 5" stroke-width="2" fill="none"/>${arrow(219,170,231,154,COOL)}
<circle cx="146" cy="132" r="15" fill="#d6e8f6" stroke="${INK}" stroke-width="1.3"/><circle cx="146" cy="132" r="3.2" fill="${COOL}"/><path d="M140 123 L153 141 M153 123 L140 141" stroke="${COOL}" opacity=".3"/>
${text(8,39,'Aanzuigzijde','start',COOL,11)}${text(8,52,'water uit bassin (axiaal)','start',COOL,11)}<path d="M86 57 L135 121" stroke="${COOL}" stroke-width="1.4" fill="none"/>${arrow(129,113,139,125,COOL,1.3)}
${text(350,32,'Perszijde → condensor','end',COOL,11)}${text(264,106,'Hogere druk','start',COOL,11)}
${text(349,156,'Slakkenhuis','end',INK,11)}<path d="M270 151 L239 143" stroke="${INK}" stroke-width="1.2"/>
${text(160,228,'Draaiende waaier met gebogen schoepen','middle',INK,11)}<path d="M162 216 L172 173" stroke="${INK}" stroke-width="1.2"/>
${text(180,245,'Water blijft vloeibaar; aandrijving vereenvoudigd.','middle',INK,10)}
`);
}
// Vakinhoud: U.S. EIA, How electricity is generated (https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php);
// U.S. DOE, Cooling Tower Management (https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management);
// U.S. DOE, Mechanical Science handbook DOE-HDBK-1018/2-93 (https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1018-93_VOL2.pdf).
const DETAILS={
koelpomp:['De koelpomp',koelpompDetail,'Een centrifugaalpomp voert water vanuit de zuigleiding in de richting van de as naar het midden van een draaiende waaier (hier van voren gezien). Gebogen schoepen versnellen het water naar buiten. Het slakkenhuis verzamelt het water en leidt het naar de persuitlaat. Zo stijgt de druk; het koelwater blijft vloeibaar.','../pompenlab/','Verder onderzoeken: Pompen'],
generator:['De generator',generatorDetail,'De turbine draait de as en magnetische rotor. Daardoor verandert het magnetisch veld door de stilstaande koperspoelen. In de spoelen ontstaat wisselspanning door inductie. Een echte generator heeft meestal drie fasen; hier is één fase getekend.','../../natuurkunde/magnetismelab/','Verder oefenen: Magnetisme'],
transformator:['De transformator',transformatorDetail,'De primaire en secundaire spoel raken elkaar elektrisch niet. Wisselstroom in de primaire spoel maakt een wisselend magnetisch veld in de ijzerkern. Meer windingen secundair geeft een hogere uitgangsspanning. Bij hetzelfde vermogen is de stroom dan lager (ideaal zonder verliezen). Zo zijn de transportverliezen kleiner.','../../natuurkunde/elektriciteitsnetlab/','Verder oefenen: Stroomnet en transformator'],
koeltoren:['De koeltoren',koeltorenDetail,'Warm koelwater komt uit de condensor. Sproeiers en het vulpakket verdelen het water over een groot oppervlak. Lucht stijgt omhoog; een klein deel van het water verdampt en neemt warmte mee. Het overige water koelt af, komt in het bassin en stroomt via de koelpomp terug. Suppletiewater vult het verlies aan; spui en druppelvangers zijn niet getekend.'],
oververhitter:['De oververhitter',oververhitterDetail,'Stoom uit de ketel stroomt door een lange meanderende buis. Hete rookgassen uit de verbranding stromen erlangs. Warmte gaat door de metalen buiswand, zonder dat rookgas en stoom mengen. Verzadigde stoom wordt heter (oververhitte stoom), terwijl die gas blijft.'],
turbine:['De stoomturbine',turbineDetail,'Vaste leidschoepen sturen de stoom tegen de rotorschoepen. De druk daalt en stoom zet uit, waardoor de schoepen naar rechts groter zijn. De rotor draait de as naar de generator. De stoom loopt rondom de as naar de aparte uitlaat.','../turbinelab/','Verder onderzoeken: Turbines']
};
function centraleDetail(kind,card=false){
let [title,beeld,desc,href,label]=DETAILS[kind];return `<details class="${card?'card ':''}centrale-verdieping"><summary>Bekijk ${title.toLowerCase()} van binnen</summary>${beeld()}<p>${desc}</p>${href?`<p><a href="${href}">${label}</a></p>`:''}</details>`;
}
function centraleDetailUpdate(root,t,hoek){
const phase=((hoek*4)%360+360)%360,rad=phase*Math.PI/180;
for(const el of root.querySelectorAll('svg[data-centrale-detail]')){
 const det=el.closest('details');if(det&&!det.open)continue;
 const attr=(sel,attrs)=>{for(const n of el.querySelectorAll(sel))for(const [key,val] of Object.entries(attrs))n.setAttribute(key,String(val));};
 attr('[data-pump-rotor]',{transform:`rotate(${(-phase).toFixed(1)})`});
 attr('[data-rotor]',{transform:`rotate(${phase.toFixed(1)} 115 170)`});
 attr('[data-field]',{transform:`rotate(${phase.toFixed(1)} 115 170)`});
 attr('[data-wave-dot]',{cx:237+98*phase/360,cy:179-20*Math.sin(rad)});
 attr('[data-flux-forward]',{visibility:Math.cos(rad)>=0?'visible':'hidden'});
 attr('[data-flux-backward]',{visibility:Math.cos(rad)<0?'visible':'hidden'});
 attr('[data-flux]',{'stroke-dashoffset':(t*22*(Math.cos(rad)>=0?-1:1))%11});
 for(const n of el.querySelectorAll('[data-turbine-blade]'))n.setAttribute('d',turbineBlad(Number(n.getAttribute('data-x')),Number(n.getAttribute('data-tip')),Number(n.getAttribute('data-hoek'))+phase/4));
 for(const n of el.querySelectorAll('[data-drip]'))n.setAttribute('transform',`translate(0 ${((t*20+Number(n.getAttribute('data-drip')))%Number(n.getAttribute('data-val'))).toFixed(1)})`);
 attr('[data-flow]',{'stroke-dashoffset':-((t*18)%10)});
 for(const d of el.querySelectorAll('[data-rain]')){
  let off=Number(d.getAttribute('data-rain')),y=((t*34+off)%156+156)%156;d.setAttribute('transform',`translate(0 ${y})`);d.querySelector('path').setAttribute('fill',y<68?HOT:COOL);}
}
}
return {centraleDetail,centraleDetailUpdate, generatorDetail,transformatorDetail,koeltorenDetail,oververhitterDetail,turbineDetail,koelpompDetail};
}
const M=labModule();
export const {centraleDetail,centraleDetailUpdate,generatorDetail,transformatorDetail,koeltorenDetail,oververhitterDetail,turbineDetail,koelpompDetail}=M;
