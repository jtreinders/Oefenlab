import { buitenpeil, chamberArea, dike, lozers, lozing, polderFlows, polderLand, polderTool, polderTypes, treatment, treatmentSteps } from './model.js';

const ink = '#263d4c', water = '#a4d5e5', blue = '#216884', sky = '#eef5f7', steel = '#496477', sand = '#dbbd8c', clay = '#b0906e', grass = '#668657', sludge = '#7f583e';
const rect = (x,y,w,h,fill,stroke='none',radius=0) => `<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" stroke="${stroke}" rx="${radius}"/>`;
const text = (x,y,label,size=17,anchor='start',color=ink) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="700">${label}</text>`;
const path = (d,fill='none',stroke=ink,width=2,style='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" ${style}/>`;
const circle = (x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
const arrow = (d, color=blue) => path(d,'none',color,2.7,'marker-end="url(#pijl)"');
const waterBlock = (x,y,w,bottom)=>rect(x,y,w,bottom-y,water)+path(`M${x} ${y}h${w}`,'none',blue);
const frame = title => `<defs>
    <marker id="pijl" viewBox="0 0 10 10" markerWidth="5" markerHeight="5" refX="8" refY="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" fill="#216884"/></marker>
    <pattern id="zand" patternUnits="userSpaceOnUse" width="13" height="9"><rect width="13" height="9" fill="#dbbd8c"/><circle cx="2" cy="3" r="1" fill="#a88057"/><circle cx="9" cy="7" r=".8" fill="#a88057"/></pattern>
    <pattern id="beton" patternUnits="userSpaceOnUse" width="15" height="15"><rect width="15" height="15" fill="#899da3"/><path d="M0 0L15 15" stroke="#516774" opacity=".36"/></pattern>
    <clipPath id="bak"><rect x="14" y="46" width="572" height="220" rx="8"/></clipPath>
  </defs>${rect(0,0,600,316,sky)}${text(19,32,title,23)}`;

function ship(x, y, direction) {
  return `<g transform="translate(${x} ${y}) scale(${direction} 1)">
    ${path('M-42 -6H48L39 10H-33Z','#304d60',ink)}
    ${rect(-30,-19,59,12,'#bc713e',ink,2)}${rect(-26,-32,23,13,'#fff5dc',ink,2)}
    ${rect(-21,-29,6,6,'#426d80')}${rect(-12,-29,6,6,'#426d80')}
    ${path('M23 -19v13 M6 -19v13','none','#62412f',1.2)}
    </g>`;
}

export function lockView(p, sim, fmt) {
  const low = 179, high = low - p.lift*11, mid = low - sim.level*11;
  const x = sim.shipX;
  const shipY = x < 166 ? low : x > 434 ? high : mid;
  const gates = [[166,sim.lowGate],[434,sim.highGate]].map(([gx, progress]) => (
    `${rect(gx-11,89,22,148,'#7f9296',ink,2)}${rect(gx-6,97-progress*160,12,126,'#334d58',ink,2)}
    ${circle(gx,92,7,'#e1ba62',ink)}`
  )).join('');
  const pipe = sim.target === 'high'
    ? 'M496 221V254H371V221'
    : sim.target === 'low' ? 'M233 221V254H111V221' : '';
  const pulse = (sim.phase % 1) * 112;
  const underwater = `<g clip-path="url(#bak)">
    ${rect(14,46,572,228,'#ddebed')}${rect(14,232,572,36,'url(#beton)')}
    ${waterBlock(14,low,152,232)}${waterBlock(166,mid,268,232)}${waterBlock(434,high,152,232)}
    ${path('M111 221v33H233v-33 M371 221v33H496v-33','none','#405666',10)}
    ${path('M111 221v33H233v-33 M371 221v33H496v-33','none','#b8c6c7',5)}
    ${gates}${ship(x,shipY,p.direction==='low'?1:-1)}
    ${pipe ? arrow(pipe)+circle(sim.target==='high'?487-pulse:222-pulse,254,4,'#e6f4f6') : ''}
    ${text(78,75,'Laag',17,'middle')}${text(300,75,'Kolk',17,'middle')}${text(518,75,'Hoog',17,'middle')}
    </g>`;
  const place = { start:'in het aanvoerkanaal', chamber:'in de kolk', end:'in het afvoerkanaal' };
  const flow = sim.target !== null;
  const target = sim.target==='high'?p.lift:0;
  return { svg: frame('Schutsluis · van peil naar peil')+underwater+
    text(18,292,'Linkerdeur',15)+text(300,292,flow?'Afgebeelde schuif staat open':'Sluisdeuren en onderwaterkanalen',15,'middle')+text(582,292,'Rechterdeur',15,'end'),
    caption:`Schip ${place[sim.ship]}. ${sim.gate ? (sim.gate==='low'?'Linkerdeur':'Rechterdeur')+' open.' : 'Beide deuren dicht.'} ${flow?'Het kolkpeil verandert.':'De schuiven zijn dicht.'}`,
    metrics:[['Peil laag / hoog', '0 / '+fmt(p.lift)+' m'],['Kolkpeil',fmt(sim.level,2)+' m'],
      ['Peilverschil kolk met links / rechts',fmt(Math.abs(sim.level),2)+' / '+fmt(Math.abs(p.lift-sim.level),2)+' m'],
      ['Debiet door schuif',fmt(flow?p.flow:0)+' m³/s'],[flow?'Resterend':'Per volle schutting',
        fmt(flow?Math.abs(target-sim.level)*chamberArea/p.flow:p.lift*chamberArea/p.flow,0)+' s']] };
}

export function dikeView(p, sim, fmt) {
  const r = dike(p);
  const inland = 169 - p.inside*9, river = 169 - p.river*13;
  const exit = 411+(p.width-25)*2.1;
  const cutoff = 203 + p.cutoff*5.5;
  const floor = 237, blocked = p.exit==='filter';
  const geometry = `M14 177H141L213 99H${exit-102}L${exit-18} 177H586V266H14Z`;
  const pipePath = `M91 180 Q152 216 218 222 Q255 225 269 ${Math.max(228, cutoff+3)} Q315 249 ${exit-24} 228 Q${exit} 214 ${exit} ${inland+4}`;
  const reach = Math.min(1, sim.channelLength/r.length);
  const channel = reach > 0 ? path(`M${exit} ${inland+4} Q${exit} 210 ${exit-17} 222 Q${exit-17-(exit-91)*reach*.5} 242 ${exit-17-(exit-91)*reach} 226`,
    'none',sludge,5,'stroke-linecap="round"') : '';
  const particles = Array.from({length:10},(_,i) => {
    const t=(sim.phase+i/10)%1;
    const x=91+(exit-91)*t;
    const y=180+60*Math.sin(Math.PI*t)+p.cutoff*2.7*Math.exp(-((t-.55)**2)/.022)-(t**8)*(180-inland);
    return circle(x,y,i%3===0?3.5:2.5,blue);
  }).join('');
  const sandBoil = `<g>${path(`M${exit-13} ${inland+7} Q${exit} ${inland-3} ${exit+15} ${inland+7}Z`,sand,sludge)}
    ${Array.from({length:5},(_,i)=>circle(exit-8+i*4,inland-3-((sim.phase*16+i*3)%14),1.6,sludge)).join('')}</g>`;
  return { svg: frame('Dijk · grondwater en kwel')+`<g clip-path="url(#bak)">
    ${rect(14,46,572,220,'#deedf0')}${waterBlock(14,river,199,177)}
    ${path(geometry,clay,ink)}${rect(14,195,572,70,'url(#zand)')}
    ${path(`M142 177L213 99H${exit-102}L${exit-18} 177H586`,'none',grass,6)}
    ${path(`M14 ${river}H${141+(177-river)*.92}`,'none',blue,2)}
    ${path(`M${exit-9} 177Q${exit} ${inland-4} ${exit+11} 177Z`,water,blue)}
    ${path(`M29 ${river}V172H98Z`,'#5295ae88',blue,2)}
    ${arrow('M35 165H88')}${text(104,170,'waterdruk',14)}
    ${p.cutoff ? rect(269,148,9,cutoff-148,steel,ink) : ''}
    ${channel}${path(pipePath,'none',blue,2,'stroke-dasharray="5 6"')}${particles}
    ${arrow(`M${exit} 194V${inland+4}`)}${blocked ? rect(exit-13,inland+3,28,8,'#dedccb',ink,2):''}
    ${r.transportPossible?sandBoil:''}
    ${text(34,75,'Rivier',17)}${text(278,84,'Dijk',17,'middle')}${text(503,124,blocked?'Filter bij uittrede':'Kwel aan landzijde',16,'middle')}${text(38,floor+18,'Watervoerend zand',15)}
    </g>${text(21,292,'Stippellijn en punten · grondwaterstroming',16)}`,
    caption:`Water stroomt onder de dijk naar de landzijde. ${r.transportPossible?'De gekozen lesdrempel is overschreden. Bij de open uittrede kan zand meekomen.':blocked?'Het filter laat water door en houdt zand tegen in dit model.':'Bij deze instellingen toont het model kwel zonder nieuw zandtransport.'} ${sim.channelLength>0?'Een bruin kanaaltje markeert eerder zandverlies.':''}`,
    metrics:[['Druk aan buitenteen',fmt(r.pressure,1)+' kPa'],['Peilverschil',fmt(r.head,1)+' m'],
      ['Gemiddeld verhang',fmt(r.gradient,3)],['Kwel per meter',fmt(r.discharge,3)+' L/s'],['Modelkanaaltje',fmt(sim.channelLength,1)+' m']] };
}

export function polderView(p, sim, fmt) {
  const r = polderFlows(p);
  const y = Math.min(219,201-(sim.level+6)*73);
  const labelY = Math.max(100, y-18);
  const pump = sim.pumping ? r.capacity : 0;
  const rain = Array.from({length:Math.min(16,Math.round(p.rain*2.5))},(_,i)=>{
    const x=31+(i*79)%285;
    const yy=71+((i*37+sim.hours*160)%95);
    return path(`M${x} ${yy}l-4 9`,'none','#4f7e9a',1.7);
  }).join('');
  return { svg: frame('Polder · waterbalans')+`<g clip-path="url(#bak)">
    ${rect(14,46,572,220,'#dfeef0')}${rain}
    ${path('M14 169H80L100 221H259L286 175H344L390 129H449L492 155H586V268H14Z',sand,ink)}
    ${path('M14 169H80 M286 175H344L390 129H449L492 155','none',grass,5)}
    ${path(`M87 ${y}H${Math.min(319,273+(224-y)*.51)}L259 221H100Z`,water,blue)}
    ${waterBlock(490,119,96,156)}
    ${path('M272 205H382V154H522','none','#415c69',14)}
    ${path('M272 205H382V154H522','none','#eef3f3',8)}
    ${rect(355,102,76,51,'#f1dfb8',ink,3)}
    ${path('M348 105L393 76 438 105Z','#a45a39',ink)}
    ${rect(383,119,20,34,'#6c8794',ink)}
    ${pump ? arrow('M274 205H379V154H519')+circle(402+(sim.hours*190)%110,154,4,blue):''}
    ${p.seepage ? arrow('M141 251V227') : ''}
    ${text(40,74,'Neerslag',17)}${text(147,labelY,'Polderpeil',16)}${text(391,66,'Gemaal',18,'middle')}${text(545,100,'Boezem',16,'middle')}
    ${path(`M96 ${201-(p.target+6)*73}H254`,'none','#674c24',2,'stroke-dasharray="6 4"')}
    ${text(41,249,'kwel',15)}</g>${text(18,291,'Stippellijn · streefpeil',16)}${text(583,291,sim.pumping?'Gemaal draait':'Gemaal staat stil',16,'end')}`,
    caption:`Regen en kwel vullen de polder. ${sim.pumping?'Het gemaal pompt naar de boezem.':'Het gemaal staat stil.'}`,
    metrics:[['Polderpeil',fmt(sim.level,3)+' m NAP'],['Toevoer',fmt(r.input,2)+' m³/s'],['Afvoer',fmt(pump,2)+' m³/s'],
      ['Balans (in − uit)',fmt(r.input-pump,2)+' m³/s'],['Modeltijd',fmt(sim.hours,1)+' uur']] };
}

export function treatmentPosition(p, elapsed) {
  const r = treatment(p);
  // One short entrance interval represents passage through the screen.
  const durations = [.2, ...r.hours.slice(1)];
  let passed = 0;
  for (let i=0;i<durations.length;i++) {
    if (elapsed < passed + durations[i]) return { index:i, fraction:(elapsed-passed)/durations[i], end:passed+durations.slice(i).reduce((a,b)=>a+b,0) };
    passed += durations[i];
  }
  return { index:4, fraction:1, end:passed };
}

export function treatmentView(p, sim, fmt) {
  const r = treatment(p);
  const { index, fraction } = treatmentPosition(p, sim.elapsed);
  const cells = [26,160,294,428];
  const fills = ['#b2a08a','#c0b59b','#b3c5a6','#9ec8cf'];
  const names = [['Rooster'],['Voor-','bezinking'],['Beluchting'],['Na-','bezinking']];
  const tanks = cells.map((x,i) => {
    const mark = index===i ? '#865815' : '#9aafb5';
    const solids = Array.from({length:Math.max(1,Math.round(20*r.fractions[i+1]))},(_,j)=>{
      const xx=x+13+((j*23+4)%95);
      const yy=123+(j*23)%74;
      return circle(xx,yy,2.3,i===2?'#627d49':sludge);
    }).join('');
    const bubbles = Array.from({length:Math.round(p.air*8)},(_,j)=>{
      const xx=x+15+(j*19)%90;
      const yy=205-((j*23+sim.elapsed*140)%78);
      return circle(xx,yy,3,'#ecf6f7','#407786');
    }).join('');
    const internal = [
      path(`M${x+62} 108l-14 102 M${x+70} 108l-14 102 M${x+78} 108l-14 102`,'none',steel,3),
      path(`M${x+11} 202H${x+108}L${x+58} 228Z`,sludge,ink),
      path(`M${x+13} 211H${x+105}`,'none',steel,4)+bubbles,
      path(`M${x+11} 196H${x+108}L${x+58} 228Z`,sludge,ink),
    ];
    return rect(x-3,104,121,127,mark,mark,5)+rect(x,111,115,113,fills[i],ink,3)+solids+internal[i]+
      names[i].map((name,line)=>text(x+57,69+line*19,name,17,'middle')).join('')+
      text(x+57,251,fmt(r.fractions[i+1]*100,0)+'%',16,'middle');
  }).join('');
  const parcel = index<4 ? cells[index]+11+93*fraction : 569;
  return { svg: frame('Afvalwater · volg een pakketje water')+`<g>
    ${path('M15 157H584','none','#506c75',15)}${path('M15 157H584','none','#d2e7ec',8)}
    ${tanks}${arrow('M546 157H583')}${circle(parcel,157,8,'#fff9e2','#663b20')}
    ${path('M347 233V268H480V233','none',sludge,3,'stroke-dasharray="6 4"')}
    ${text(414,286,'retourslib',15,'middle')}${text(23,291,'% organische vracht over',16)}</g>`,
    caption:index===4?'Het water verlaat de installatie na nabezinking. Een deel van het slib gaat terug naar de beluchting.':
      `Het pakketje water bereikt de stap ${treatmentSteps[index].toLowerCase()}. De percentages geven de gemodelleerde organische vracht aan die na elke stap over is.`,
    metrics:[['Modeltijd',fmt(sim.elapsed,2)+' uur'],['Vracht in',fmt(r.inlet,0)+' kg/uur'],
      ['Vracht uit',fmt(r.effluent,0)+' kg/uur'],['Concentratie uit',fmt(r.concentration,0)+' mg/L']] };
}

// Overzichtsplaat: doorsnede van zee tot rivier, met hoogtes ten opzichte van NAP.
// Schematisch: 6 px per meter in de hoogte, de breedte is niet op schaal.
export const delen = {
  zee: ['Zee', 'De zee staat gemiddeld rond NAP. Bij storm en vloed kan het water meters hoger komen.'],
  duin: ['Duinen', 'Duinen zijn hoge zandruggen langs de kust. Ze houden de zee tegen, net als een dijk.'],
  polder: ['Polder', 'Een polder is laag land met een eigen waterpeil. Veel polders liggen onder NAP. De diepste liggen bijna 7 meter onder NAP.'],
  gemaal: ['Gemaal', 'Een gemaal pompt water uit de polder omhoog naar de boezem. Zonder gemaal loopt de polder vol met regen en kwel.'],
  boezem: ['Boezem', 'De boezem is een stelsel van vaarten en kanalen boven het polderpeil. Het water gaat daarna naar rivier of zee.'],
  dijk: ['Dijk', 'Een dijk is een wal van zand en klei. Hij houdt het rivierwater tegen als de rivier hoger staat dan het land.'],
  rivier: ['Rivier', 'Bij hoog water staat de rivier boven NAP en boven het land ernaast. Dan is de dijk nodig.'],
};
const nap = 150, m = h => nap - h * 6;
export function overviewView(p, sim, fmt) {
  const focus = 'focus' in sim ? sim.focus : p.deel;
  const sea = m(0), dune = m(12), polder = m(-5), ditch = m(-5.6), boezem = m(-0.6), dike = m(8), river = m(3);
  const bottom = 262;
  const ground = `M14 ${sea+26} L96 ${sea+4} Q122 ${dune} 150 ${dune+4} Q178 ${dune} 200 ${polder} H300 L304 ${ditch+8} H322 L326 ${polder} H372
    V${boezem-10} H382 V${boezem+24} H424 V${boezem-10} H440 L470 ${dike} H490 L516 ${river+30} H586 V${bottom} H14Z`;
  const zones = { zee:[14,96], duin:[96,200], polder:[200,372], gemaal:[340,382], boezem:[382,424], dijk:[440,516], rivier:[516,586] };
  const [x1, x2] = zones[focus] || [0, 0];
  const pump = `${rect(340,polder-42,32,42,'#f1dfb8',ink,2)}${path(`M336 ${polder-40}L356 ${polder-58} 376 ${polder-40}Z`,'#a45a39',ink)}
    ${path(`M313 ${ditch+4} V${polder+10} H356 V${boezem+6} H398`,'none','#415c69',5)}`;
  const label = (id, x, y, anchor = 'middle') => text(x, y, delen[id][0], 15, anchor, focus === id ? '#5c430d' : ink);
  return { svg: frame('Waarom loopt Nederland niet onder?')+`<g clip-path="url(#bak)">
    ${rect(14,46,572,220,'#e8f2f4')}
    ${waterBlock(14,sea,120,bottom)}${waterBlock(372,boezem,52,bottom)}${waterBlock(500,river,86,bottom)}${waterBlock(300,ditch,26,polder+14)}
    ${path(ground,'url(#zand)',ink,2)}
    ${path(`M440 ${dike+1} L470 ${dike} H490 L516 ${river+30}`,'none',clay,7)}
    ${path(`M200 ${polder} H300 M326 ${polder} H372`,'none',grass,5)}
    ${pump}
    ${path(`M14 ${nap}H586`,'none','#3b4c58',1.6,'stroke-dasharray="7 5"')}
    ${text(214,nap-6,'NAP (0 m)',14,'start')}
    ${focus ? rect(x1,50,x2-x1,212,'none','#7a5a12',0).replace('stroke=','stroke-width="4" stroke-dasharray="9 5" stroke=') : ''}
    ${label('zee',52,sea-14)}${label('duin',150,dune-12)}${label('polder',250,polder-12)}${label('gemaal',356,polder-64)}
    ${label('boezem',403,boezem+44)}${label('dijk',480,dike-12)}${label('rivier',550,river-10)}</g>
    ${text(18,291,'Hoogtes schematisch, breedte niet op schaal',15)}`,
    height: 300,
    caption: focus ? `${delen[focus][0]}: ${delen[focus][1]}` : 'Doorsnede van zee, duinen, polder, gemaal, boezem, dijk en rivier. De stippellijn is NAP.',
    metrics:[['Zee (gemiddeld)','ongeveer 0 m NAP'],['Duintop','ongeveer +12 m NAP'],['Polder','ongeveer −5 m NAP'],['Rivier bij hoog water','ongeveer +3 m NAP']] };
}

/* Soorten polders: doorsnede door de tijd. */
const windmill = (x, y, turn) => `<g transform="translate(${x} ${y})">${path('M-13 0L-8 -40H8L13 0Z','#8a5b3f',ink)}${path('M-10 -40Q0 -56 10 -40Z','#5b4033',ink)}<g transform="translate(0 -43) rotate(${turn})">${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${path('M0 0V-33','none',ink,2.5)}${rect(1,-32,7,22,'#f4ead2',ink)}</g>`).join('')}</g></g>`;
const sail = (x, y) => `<g transform="translate(${x} ${y})">${path('M-34 -9H34L25 9H-25Z','#7a5138',ink)}${path('M-2 -9V-62','none',ink,3)}${path('M2 -58V-14H30Z','#fff8e6',ink)}${path('M-6 -52V-14H-26Z','#fff8e6',ink)}</g>`;
const house = (x, y) => `<g transform="translate(${x} ${y})">${rect(-19,-23,38,23,'#d9a583',ink)}${path('M-24 -23L0 -43 24 -23Z','#a45a39',ink)}${rect(-5,-15,10,15,'#6c8794',ink)}</g>`;
const cow = (x, y) => `<g transform="translate(${x} ${y})">${path('M-10 0v-8 M9 0v-8','none',ink,2.5)}<ellipse cy="-11" rx="13" ry="6.500" fill="#fff" stroke="${ink}" stroke-width="1.500"/><circle cx="15" cy="-14" r="4.500" fill="${ink}"/><path d="M-6 -15L1 -9 5 -15Z" fill="${ink}"/></g>`;
export function polderTypesView(p, sim, fmt) {
  const { land, sea, rate, lake } = polderLand(p, sim.year), y = h => 150 - h * 22, g = y(land), s = y(sea), tool = polderTool(p, sim.year);
  const peat = p.soort === 'veen', ditch = Math.max(g + (peat && p.peil === 'hoog' && sim.year > 2025 ? 5 : 11), s > g + 20 ? g + 9 : 0), top = Math.min(y(1.9), s - 34), bottom = 262, sandTop = peat ? y(-2.7) : p.soort === 'droog' ? y(-4) : y(-1.6);
  const buiten = { veen: 'rivier', droog: 'ringvaart', klei: 'zee' }[p.soort], dike = sim.year >= (peat ? 1100 : 1300);
  const pump = lake ? '' : /gemaal/.test(tool) ? `${rect(214,g-34,40,34,'#f1dfb8',ink,2)}${path(`M209 ${g-33}L234 ${g-50} 259 ${g-33}Z`,'#a45a39',ink)}` : tool === 'windmolen' ? windmill(236,g,sim.year*9) : '';
  // van de sloot naar buiten: zelfde lijn voor de buis, het water en de bewegende streepjes
  const buis = lake || !dike ? '' : tool === 'sluisje' ? `M300 ${g+14}H216L128 ${Math.max(s+4,g+14)}` : `M300 ${g+14}H202V${s-14}H124V${s-3}`;
  const leiding = buis ? path(buis,'none',ink,11)+path(buis,'none',water,7)+path(buis,'none','#fff',3,`stroke-dasharray="5 13" stroke-dashoffset="${(-sim.year*3)%18}"`) : '';
  return { svg: frame(polderTypes[p.soort].naam)+`<g clip-path="url(#bak)">${rect(14,46,572,220,'#e8f2f4')}
    ${rect(14,Math.max(sandTop,g+3),572,bottom,'url(#zand)')}
    ${peat ? rect(200,g,386,Math.max(4,sandTop-g),'#5a3d28') : rect(205,g,381,Math.max(6,sandTop-g),clay)}
    ${path(`M14 ${y(-3.6)}H96L150 ${dike ? top : Math.min(g,s-6)}H${dike ? 188 : 212}L214 ${g}V${bottom}H14Z`, peat ? '#6b4b33' : clay, ink)}
    <path d="M14 ${s}H${96+54*Math.min(1,(y(-3.6)-s)/(y(-3.6)-(dike?top:Math.min(g,s-6))))}L96 ${y(-3.6)}H14Z" fill="${water}" stroke="${blue}" stroke-width="2"/>
    ${lake ? `${rect(200,s,386,g-s,water,blue)}` : `${path(`M214 ${g}H586`,'none',grass,6)}${[292,388,484].map(x=>`${rect(x,g-4,18,24,'#e8f2f4')}${rect(x,ditch,18,g+20-ditch,water)}${path(`M${x} ${g-3}V${g+20}H${x+18}V${g-3}`,'none',ink,1.6)}`).join('')}${pump}${leiding}`}
    ${lake ? sail(390,s) : cow(340,g-2)+cow(445,g-2)+house(540,g-2)}
    ${path(`M14 ${y(0)}H586`,'none','#3b4c58',1.6,'stroke-dasharray="7 5"')}${text(580,y(0)-5,'NAP',14,'end')}
    ${text(22,p.soort==='droog'?s+22:Math.max(66,s-9),buiten,16)}${text(345,bottom-7,'zand',15,'middle')}${peat && sandTop-g > 26 ? text(445,g+(sandTop-g)/2+12,'veen',16,'middle','#fff') : ''}</g>${text(18,291,`Jaar ${Math.round(sim.year)}`,20)}${text(583,291,'Hoogte uitvergroot',15,'end')}`,
    height: 300,
    caption: lake ? 'Hier ligt nog een meer. Boeren kunnen er niets verbouwen. Laat de tijd lopen.' : peat ? (sim.year < 1100 ? 'Het natte veen ligt hoger dan het water eromheen. Boeren graven sloten om het droger te maken.' : land > sea ? 'Het veen wordt droger en zakt. Het water kan steeds moeilijker vanzelf weg.' : 'Het land ligt nu lager dan het water buiten. Zonder pompen loopt de polder vol.') : p.soort === 'droog' ? 'Het meer is leeggepompt. De bodem van het meer is nu land. Een dijk en een ringvaart liggen eromheen.' : 'De zee bracht hier klei. Mensen legden een dijk om het hoge deel. '+(tool === 'sluisje' ? 'Bij eb loopt het water vanzelf weg.' : 'Nu helpt een gemaal het water weg.'),
    metrics:[['Hoogte van het land',fmt(land,1)+' m NAP'],['Water buiten',fmt(sea,1)+' m NAP'],['Daling nu',rate ? 'ongeveer '+rate+' mm per jaar' : 'bijna niets'],['Water weg met',tool]] };
}

/* Hoe gaat het water weg? Bewegende doorsnede van sluisje, scheprad en pomp. De waterweg stuurt de buis én de stippen. */
const boog = (cx, cy, r0, r1, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, r = r0 + (r1 - r0) * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const lijnpad = l => 'M' + l.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const WEG = {
  sluis: [[586, 212], [440, 212], [408, 200], [194, 200], [120, 206]],
  molen: [[586, 214], [345, 218], ...boog(300, 178, 50, 50, 62, 205), [236, 142], [205, 146], [120, 160]],
  gemaal: [[586, 212], [420, 212], [300, 212], ...boog(300, 212, 3, 28, 0, 540, 40), [272, 104], [150, 104], [150, 130]],
};
function opWeg(l, d) { for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, e] = l[i], s = Math.hypot(c - a, e - b); if (d <= s) return [a + (c - a) * d / s, b + (e - b) * d / s]; d -= s; } return null; }
const stippen = (l, weg) => { let r = ''; const lengte = l.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0); for (let k = 0; k < lengte / 26; k++) { const p = opWeg(l, (k * 26 + weg * 7) % lengte); if (p) r += circle(p[0].toFixed(1), p[1].toFixed(1), 3.6, '#fff', blue); } return r; };
export function lozingView(p, sim, fmt) {
  const q = lozing(p, sim), uit = buitenpeil(p, sim.t), y = h => 196 - h * 30, b = y(uit), s = y(sim.peil), open = q > 0;
  // de weg eindigt in het buitenwater, ook als dat laag staat
  const weg = p.werk === 'sluis' ? [...WEG.sluis.slice(0, 4), [176, Math.max(206, b + 6)], [70, Math.max(210, b + 12)]] : p.werk === 'molen' ? [...WEG.molen.slice(0, -1), [186, Math.max(152, b + 8)], [70, Math.max(158, b + 14)]] : WEG.gemaal;
  const land = d => path(d, clay, ink), stip = open ? stippen(weg, sim.weg) : '';
  const buiten = kant => `<path d="M14 ${b}H${kant}L190 240H14Z" fill="${water}"/>${path(`M14 ${b}H${kant}`, 'none', blue)}`, top = p.werk === 'gemaal' ? 118 : 86, helling = h => 190 + (240 - h) * 45 / (240 - top);
  const binnen = x => `<path d="M${x} ${s}H586V240H${x}Z" fill="${water}"/>${path(`M${x} ${s}H586`, 'none', blue)}`;
  const klep = (x, h, l) => `<g transform="translate(${x} ${h}) rotate(${open ? 52 : 0})">${rect(-4, 0, 7, l, '#6b4a2f', ink)}</g>${circle(x, h, 4, ink)}`;
  let beeld;
  if (p.werk === 'sluis') beeld = `${buiten(helling(b))}${binnen(400)}${land('M14 240H190L235 86H365L412 240H586V268H14Z')}
    ${path('M408 200H197', 'none', ink, 28)}${path('M412 200H192', 'none', water, 22)}${open && b > 212 ? `<path d="M192 189Q168 192 ${164} ${b + 4}H190L192 211Z" fill="${water}"/>` : ''}${klep(194, 185, 30)}${stip}
    ${text(302, 150, 'dijk', 16, 'middle')}`;
  else if (p.werk === 'molen') { const nat = Array.from({ length: 7 }, (_, i) => 85 + i * 20);
    beeld = `${buiten(Math.min(238, helling(b)))}${open && b > 152 ? `<path d="M218 142Q190 143 184 ${b + 4}H${helling(b) + 2}L218 152Z" fill="${water}"/>` : ''}${open ? path(`M243 ${Math.min(143, b)}H${helling(Math.min(143, b))}V152H243Z`, water, 'none') : ''}${binnen(300)}
    <path d="M300 178L${lijnpad(boog(300, 178, 62, 62, 88, open ? 208 : 88 + Math.max(0, 16 + sim.peil * 24))).slice(1)}Z" fill="${water}"/>
    ${land(`M14 240H190L${helling(150)} 150H242L${lijnpad(boog(300, 178, 64, 64, 206, 90)).slice(1)}H586V268H14Z`)}
    <g transform="rotate(${sim.hoek % 360} 300 178)">${Array.from({ length: 12 }, (_, i) => `<path d="M300 158L294 118" transform="rotate(${i * 30} 300 178)" stroke="#5b3a22" stroke-width="6"/>`).join('')}${circle(300, 178, 24, 'none', '#5b3a22')}</g>${circle(300, 178, 8, '#8a5b3f', ink)}
    ${path('M300 176V74', 'none', '#5b4636', 4, 'stroke-dasharray="7 4"')}
    ${path('M266 116L276 72H324L334 116Z', '#a9684c', ink)}${path('M272 72Q300 44 328 72Z', '#5b4033', ink)}
    <g transform="translate(300 82) rotate(${(sim.hoek * 2) % 360})">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})">${path('M0 0V-33', 'none', ink, 3)}${rect(1.5, -31, 8, 21, '#f4ead2', ink)}</g>`).join('')}</g>
    ${klep(222, 118, 32)}${stip}${text(384, 160, 'scheprad', 16, 'start')}${path('M380 156L352 160', 'none', ink, 2)}`; }
  else { const buis = [weg[1], [300, 212]], pers = [[272, 212], ...weg.slice(-3)];
    beeld = `${buiten(helling(b))}${binnen(400)}${land('M14 240H190L235 118H365L412 240H586V268H14Z')}
    ${rect(248, 148, 122, 100, '#f1dfb8', ink, 4)}${path('M240 148L309 122 378 148Z', '#a45a39', ink)}
    ${path(lijnpad(buis), 'none', ink, 24)}${path(lijnpad(buis), 'none', water, 18)}
    ${path(lijnpad(pers), 'none', ink, 24)}${circle(300, 212, 39, '#7c8f9c', ink)}${circle(300, 212, 34, water, ink)}${path(lijnpad(pers), 'none', water, 18)}
    <g transform="rotate(${sim.hoek % 360} 300 212)">${Array.from({ length: 6 }, (_, i) => `<path d="M300 205Q310 196 302 184" transform="rotate(${i * 60} 300 212)" fill="none" stroke="#3d4d59" stroke-width="5" stroke-linecap="round"/>`).join('')}${circle(300, 212, 8, '#3d4d59')}</g>
    ${rect(332, 156, 32, 24, '#d98a4a', ink, 4)}${path('M350 158L343 169H350L345 178', 'none', '#fff', 2.5)}${path('M344 180L318 200', 'none', ink, 3)}
    <g transform="translate(140 131) rotate(${open ? 62 : 0})">${rect(0, -3, 22, 6, '#6b4a2f', ink)}</g>${stip}${text(404, 160, 'motor', 16, 'start')}${path('M400 156L366 166', 'none', ink, 2)}`; }
  return { svg: frame(lozers[p.werk]) + `<g clip-path="url(#bak)">${rect(14, 46, 572, 220, '#e8f2f4')}${beeld}
    ${text(24, Math.max(66, Math.min(232, b - 9)), 'buiten', 16)}${text(578, s - 9, 'sloot', 16, 'end')}</g>
    ${text(18, 291, open ? 'Het water stroomt naar buiten' : 'Er stroomt niets', 18)}${text(583, 291, 'Sneller dan in het echt', 15, 'end')}`, height: 300,
    caption: p.werk === 'sluis' ? (open ? 'Buiten staat het water lager. Het duwt de klep open en stroomt vanzelf weg.' : 'Buiten staat het water hoger. Het drukt de klep dicht. De sloot loopt langzaam voller.')
      : p.werk === 'molen' ? (open ? 'De wind draait de wieken. Het scheprad duwt het water omhoog, over de drempel.' : p.wind < 3 ? 'Er is te weinig wind. Het rad staat stil en de klep houdt het buitenwater tegen.' : 'Het water moet te hoog. Het scheprad krijgt het niet over de drempel.')
      : (open ? 'De motor draait het pompwiel. Dat slingert het water naar buiten en door de buis over de dijk.' : p.pomp === 'aan' ? 'De sloot is leeg genoeg. Er is geen water meer om te pompen.' : 'De pomp staat uit. De klep houdt het buitenwater tegen.'),
    metrics: [['Water in de sloot', `${sim.peil < 0 ? '−' : '+'}${fmt(Math.abs(sim.peil) * 100, 0)} cm`], ['Water buiten', `${uit < 0 ? '−' : '+'}${fmt(Math.abs(uit) * 100, 0)} cm`], ['Regen erbij', `${fmt(p.regen, 1)} cm per uur`], ['Gaat weg', `${fmt(q, 1)} cm per uur`]] };
}
