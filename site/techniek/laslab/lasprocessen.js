import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {fotoBlok} from './fotos.js';
import {c, lijn, metLabels, pad, r, repeat, rol, text, werkvloer} from '../productietechniek/beeld.js';
import {flow, pipe} from '../machines/beeld.js';

const oppervlak = 238;
const procesduur = 10;
const vlamtypen = ['Neutraal', 'Carburerend', 'Oxiderend'];
const staafplekken = ['Staaf vóór de vlam','Staaf achter de vlam'];
// Invloed op een smeltbad in gewoon staal.
const vlamgevolg = {Neutraal:'Rustig en schoon',Carburerend:'Neemt koolstof op, wordt brosser',Oxiderend:'Vormt oxides, schuimt en spat'};
const hoofdstuk = '#526982';
const gassen = {zuurstof:'#087a9a', brandstof:'#986519', mengsel:'#685198'};

const lasdefinities = `<defs>
  <linearGradient id="lasvast" x2="0%" y2="100%"><stop stop-color="#f0c4a4"/>
    <stop offset=".35" stop-color="#a97364"/><stop offset="1" stop-color="#55587c"/></linearGradient>
  <linearGradient id="lasvloeibaar"><stop stop-color="#c75c2f"/>
    <stop offset=".72" stop-color="#ffbf4c"/><stop offset="1" stop-color="#fff5c3"/></linearGradient>
  <linearGradient id="lasvlam" x2="0%" y2="100%"><stop stop-color="#794fe0" stop-opacity=".85"/>
    <stop offset=".55" stop-color="#4bbded" stop-opacity=".62"/><stop offset="1" stop-color="#ffb747" stop-opacity=".45"/></linearGradient>
  <radialGradient id="lasgloed"><stop stop-color="#ffdf91" stop-opacity=".65"/>
    <stop offset="1" stop-color="#ff985b" stop-opacity="0"/></radialGradient>
  <pattern id="lasflux" width="13" height="9" patternUnits="userSpaceOnUse"><rect width="13" height="9" fill="#ddd0b5"/>
    <circle cx="3" cy="3" r="1.8" fill="#7d705f"/><circle cx="10" cy="6" r="2" fill="#ad9c84"/></pattern>
</defs>`;

export function laspassage(t, snelheid = 1) {
  const duur = procesduur / snelheid;
  const klok = t % (duur + 2.4);
  const passage = begrens((klok - .35) / (duur - .35));
  return {klok, duur, passage, x:195 + 250*passage, actief:klok > 0 && klok < duur};
}

export function laserModel(p,t) {
  const s = laspassage(t,p.snelheid/60);
  const lijnenergie = p.energie / p.snelheid;
  const dieplas = p.energie >= 66;
  const diepte = Math.min(p.dikte, (dieplas ? 4.7 : 1.8) * Math.sqrt(lijnenergie));
  const breedte = (dieplas ? 24 : 38) * Math.sqrt(lijnenergie);
  return {...s, lijnenergie, dieplas, diepte, breedte};
}

function platen(x, dikte) {
  return `<ellipse cx="320" cy="322" rx="253" ry="15" fill="#35516a" opacity=".14"/>` +
    pad(`M72 ${oppervlak}l38 -30H564l-41 30Z`,'url(#staal)') +
    lijn(`M91 ${oppervlak-15}H543`,'#314760',2) +
    r(72,oppervlak,451,dikte,'url(#snede)',0) +
    pad(`M523 ${oppervlak}l41 -30v${dikte}l-41 30Z`,'url(#staal)') +
    lijn(`M${x+24} ${oppervlak-20}h37`,'#536a83',1.8);
}

function lasnaad(s,d,breedte,t) {
  const x = s.x, y = oppervlak;
  const groei = begrens(s.klok/.35);
  const vloeibaar = (s.actief ? groei : begrens(1-(s.klok-s.duur)/.8));
  if(!groei)return '';
  const staart = Math.min(x-153,breedte*vloeibaar);
  const eind = x-staart;
  const vast = eind > 195;
  return pad(`M195 ${y}H${x+8*groei}q-2 ${d*.92} -23 ${d}H209q-11 0-14 -${d}Z`, '#a384b6','none',0) +
    (vast ? pad(`M195 ${y+1}H${eind+3}V${y+d*.72}H211Q200 ${y+d*.65} 195 ${y+1}Z`,'url(#lasvast)', '#765b70',1) : '') +
    (vast ? repeat(Math.max(0,Math.floor((eind-197)/9)),i=>lijn(`M${201+i*9} ${y+5}q6 3 2 7`,'#e1ae9b',1.2)) : '') +
    (vloeibaar ? pad(`M${eind} ${y}Q${x-4} ${y-10*vloeibaar} ${x+8} ${y}Q${x+7} ${y+d*.83} ${x-10} ${y+d*.76}Q${eind+4} ${y+d*.68} ${eind} ${y}Z`,'url(#lasvloeibaar)','#bd5b30',1) +
      (s.actief ? repeat(4,i=>lijn(`M${x-7-i*4} ${y-4+Math.sin(t*7+i)}q6 -3 10 0`,'#fff2bd',1)) : '') : '');
}

const lensY = 138;
function optiek() {
  const bron = r(-48,37,96,39,'url(#gietwerk)',7) + r(-33,47,66,19,'#253950',3) +
    repeat(5,i=>r(-26+i*12,52,4,9,'#db6862',1));
  const huis = pad('M-42 76h84v76l-19 21h-46l-19 -21Z','url(#snede)') +
    r(-30,77,60,74,'#e2eef6',0) + r(-25,93,50,5,'#8bb0c1',1);
  const lens = pad(`M-28 ${lensY}Q0 ${lensY-15} 28 ${lensY}Q0 ${lensY+15} -28 ${lensY}Z`,'#a3d8e5','#315b77',1.6);
  return bron + huis + lens;
}
function laserstralen(focus) {
  return pad(`M-19 67H19V${lensY}L0 ${focus}L-19 ${lensY}Z`,'#ff8383','none',0) +
    repeat(5,i=>lijn(`M${(i-2)*9} 67V${lensY}L0 ${focus}`,'#ae2536',1));
}
function laserlassen(p,s,t,v) {
  const d = 22+6*p.dikte, gesmolten = 10 + (d-10)*s.diepte/p.dikte;
  const gas = 'M65 117H54Q48 117 44 126L31 155';
  const focus = oppervlak-3;
  const details = v.overlay === 'Optiek';
  if(details) return werkvloer()+lasdefinities+
    `<g transform="translate(268 -39) scale(1.48)">${optiek()}${s.actief?laserstralen(focus):''}
    ${lijn(`M-56 ${focus}H56`,'#677c90',1)}</g>`+
    metLabels([['Laserbron',390,38,322,50],['Parallelle bundel',67,104,245,114],['Focuslens',390,162,291,157],
      ['Focus op werkstuk',387,298,268,309]]);
  return werkvloer()+lasdefinities+platen(s.x,d)+lasnaad(s,gesmolten,s.breedte,t)+
    `<g transform="translate(${s.x} 0)">${optiek()}
    ${p.gas==='Met beschermgas'?pipe(gas,9,'#e1f4f4'):''}
    ${s.actief?laserstralen(focus):''}
    ${s.actief&&p.gas==='Met beschermgas'&&v.flow?flow(gas,t,'#09858b',2)+
      flow('M31 155Q17 184 9 228',t,'#09858b',2):''}
    ${s.actief&&s.dieplas?pad(`M-2 ${oppervlak-1}Q-7 ${oppervlak+gesmolten*.58} -3 ${oppervlak+gesmolten*.66}Q4 ${oppervlak+gesmolten*.42} 3 ${oppervlak-1}Z`,'#633142','#fff6b8',1):''}
    </g>`+
    metLabels([['Laserbron',90,54,s.x-45,51],['Focuslens',515,113,s.x+21,138],
      [s.klok===0?'Onbewerkte voeg':!s.actief?'Lasdoorsnede':s.dieplas?'Dampkanaal':'Warmtegeleiding',545,198,s.x,244,'end'],
      ['Gestolde naad',91,329,Math.max(195,s.x-65),252],
      ['Warmte-beïnvloede zone',552,328,Math.max(205,s.x-44),239+gesmolten*.91,'end']]);
}

export const gasroutes = {
  zuurstof:'M-119 60H-75Q-56 60 -49 81L-30 118Q-25 127 0 127',
  brandstof:'M119 60H75Q56 60 49 81L30 118Q25 127 0 127',
  mengsel:'M0 127V180'
};
function brander(p,s,t,v) {
  return pad('M-120 40h240v38h-37l-37 47h-20v40l-11 15h-30l-11-15v-40h-20l-37-47h-37Z','url(#koper)') +
    Object.entries(gasroutes).map(([naam,d])=>pipe(d,naam==='mengsel'?13:11,'#e8eef5')).join('') +
    (v.flow&&s.actief ? Object.entries(gasroutes).map(([naam,d])=>flow(d,t,gassen[naam],2.2)).join('') : '');
}
function gaslassen(p,s,t,v) {
  const details = v.overlay === 'Gasmengkamer';
  const i = vlamtypen.indexOf(p.vlam);
  const kern = [38,46,23][i], breedte = [29,38,23][i];
  const vlam = s.actief ? pad(`M-11 180C${-breedte} 195 ${-breedte} 221 0 239C${breedte} 219 ${breedte} 194 11 180Z`,'url(#lasvlam)','none',0) +
    (i===1?pad('M-9 180Q-20 211 0 228Q21 212 9 180Z','#8ce3fb','none',0):'') +
    pad(`M-8 180Q-9 192 0 ${180+kern*.73}Q9 192 8 180Z`,'#e1f9ff','#448bc1',1) : '';
  if(details)return werkvloer()+lasdefinities+`<g transform="translate(320 -12) scale(1.25)">${brander(p,s,t,v)}${vlam}</g>`+
    metLabels([['Zuurstof',89,39,174,64],['Brandstofgas',556,39,463,64,'end'],
      ['Mengkamer',462,159,322,151],['Uitlaat',200,232,300,206],
      ['Vlamzones',472,290,336,265]]);
  const punt = 225+Math.sin(t*5)*5;
  const voor = p.staaf===staafplekken[0], kant = voor?-1:1;
  const [diep,breed] = voor?[20,34]:[31,40];   // met de staaf achter de vlam blijft de warmte langer in het bad
  const spat = s.actief&&v.flow&&p.vlam==='Oxiderend' ? repeat(7,k=>{const f=(t*1.3+k/7)%1;return c(-14+(k-3)*(4+9*f),232-46*f+52*f*f,2,'#ff9d3c','none');}) : '';
  const roet = s.actief&&p.vlam==='Carburerend' ? repeat(6,k=>c(-26+k*5,247+(k%3)*4,1.7,'#2b2f36','none')) : '';
  return werkvloer()+lasdefinities+platen(s.x,55)+lasnaad(s,diep,breed,t) +
    `<g transform="translate(${s.x} 0)">${brander(p,s,t,v)}${vlam}
    <g transform="scale(${kant} 1)">${pad(`M-94 185l6 -7L${-9+(punt-225)*.5} ${punt-2}l-5 7Z`,'url(#staal)')}
    ${s.actief&&v.flow?c(-10,228+(t*22)%8,2.1,'#ffb44c','none'):''}</g>${spat}${roet}</g>`+
    metLabels([['Zuurstof',75,33,s.x-104,59],['Brandstofgas',570,33,s.x+104,59,'end'],
      ...(voor?[['Toevoegstaaf',566,168,s.x+72,195,'end'],['Vlamkegel',72,144,s.x-7,200]]:[['Toevoegstaaf',72,144,s.x-72,195],['Vlamkegel',539,155,s.x+7,200,'end']]),
      ['Gestolde naad',101,327,Math.max(195,s.x-56),252],['Smeltbad',531,328,s.x,245,'end']]);
}

function poederlassen(p,s,t,v) {
  const open = v.overlay === 'Boog onder het poeder';
  const schaal = open ? 1.13 : 1;
  const x = open ? 337 : s.x;
  const offset = x - s.x*schaal;
  const dikte = 59;
  const korrels = s.actief && v.flow ? repeat(15,i=>{
    const f=(t*2.7+i/15)%1;
    return c(47+(i%5)*1.6+f*9,157+f*53,1.8,'#a28659','none');
  }) : '';
  const boog = s.actief ? lijn(`M0 210q${5+4*Math.sin(t*23)} 8 0 28`,'#a066d6',13)+
    lijn(`M0 210q${5+4*Math.sin(t*23)} 8 0 28`,'#f3edff',4) : '';
  const afdekking = s.klok>0 ? pad('M-45 236Q-35 221 -22 215Q-3 199 21 205Q44 205 66 236Z','url(#lasflux)','#887352') : '';
  const naad = Math.max(0,s.x-221);
  const slakSmelt = s.actief?pad(`M${s.x-35} 234q13 -6 33 -2l-4 5h-32Z`,'#97664b','#57453f',1):'';
  return werkvloer()+lasdefinities+platen(x,dikte)+
    `<g transform="translate(${offset} ${oppervlak*(1-schaal)}) scale(${schaal})">${lasnaad(s,38,31,t)}
    ${naad?pad(`M195 238h${naad}l10 -7Q${203+naad} 225 195 232Z`,'#5e544d','#493f39',1):''}${slakSmelt}</g>
    <g transform="translate(${x} 0)">
    ${c(0,47,32,'url(#gietwerk)')}${c(0,47,23,'url(#koper)')}${rol(0,47,13,t*84)}
    ${lijn('M0 74V210','#814a2b',6)}${rol(-13,102,11,-t*146)}${rol(13,102,11,t*146)}
    ${pad('M-12 126h24l-4 60H-8Z','url(#koper)')}
    ${lijn('M0 126V208','#f6d5aa',4)}
    ${s.actief&&v.flow?`<path d="M0 76V210" stroke="#975433" fill="none" stroke-width="2" stroke-dasharray="4 7" stroke-dashoffset="${-(t*32)%11}"/>`:''}
    ${pad('M26 88h59l-21 59h-8v10H42v-10h-2Z','url(#snede)')}
    ${pad('M33 95h44l-19 48H55v14H46v-14h-2Z','url(#lasflux)')}
    ${korrels}${open?boog:afdekking}
    ${open&&s.actief?c(1,217+(t*47)%19,2.7,'#ffd57e','none'):''}</g>`+
    metLabels([['Draadrollen',93,89,x-15,102],['Contactbuis',86,160,x-10,153],
      ['Poedertrechter',549,73,x+52,103,'end'],[open?'Elektrische boog':'Laspoeder',563,175,x+4,219,'end'],
      ['Slak op de naad',87,323,Math.max(197,x-48),233],['Gestolde las',552,324,Math.max(202,x-62),262,'end']]);
}

function roerlassen(p,s,t,v) {
  const x=s.x, d=57, a=t*p.rotatie/52;
  const oppervlakte = v.overlay === 'Materiaal rond de pen';
  const breedte = 29 + p.rotatie*.2;
  const gevormd = s.klok > 0;
  if(oppervlakte) {
    return werkvloer()+r(79,75,482,224,'url(#staal)',8)+
      lijn(`M${x} 187H561`,hoofdstuk,1.5)+
      (gevormd?r(109,187-breedte/2,x-109,breedte,'#c7a8cc',6):'')+
      (gevormd?r(109,173,x-109,28,'#76728e',4):'')+
      c(x,187,51,'#aec5d2','#384e66')+
      rol(x,187,27,a*57)+
      (s.actief&&v.flow?repeat(15,i=>{
        const f=(t*.43+i/15)%1, hoek=.65+f*4.85, rad=35+6*Math.sin(i*1.6);
        const px=x+rad*Math.cos(hoek)-59*f*f*f;
        const py=187+rad*Math.sin(hoek);
        return lijn(`M${px} ${py}q-5 2-8 0`,'#fff0ce',2.4);
      }):'')+
      metLabels([['Pen',85,56,x-10,184],['Schouder',453,55,x+34,165],
        ['Plastische materiaalbeweging',558,319,x+24,211,'end'],
        ['Gesloten naad',83,321,Math.max(118,x-76),185]]);
  }
  return werkvloer()+lasdefinities+platen(x,d)+
    (gevormd?pad(`M195 238H${x+35}q-7 38-42 45H211q-12 -9-16 -45Z`,'#ad8abe','none',0)+
      pad(`M195 238H${x+21}Q${x+2} 261 ${x-8} 274H213Q200 266 195 238Z`,'#817898','#655572',1):'')+
    `<ellipse cx="${x}" cy="219" rx="44" ry="13" fill="#466481"/>`+
    r(x-23,93,46,125,'url(#staal)',5)+
    `<svg x="${x-21}" y="104" width="42" height="100" overflow="hidden">${repeat(4,i=>lijn(`M${(a*11)%16-17+i*16} 0l-4 100`,'#4e677e',2.6))}</svg>`+
    r(x-43,211,86,24,'url(#staal)',5)+
    pad(`M${x-12} 234h24l-6 34h-12Z`,'url(#staal)')+
    repeat(4,i=>lijn(`M${x-9+i*.6} ${239+6*i}q9 ${Math.sin(a+i)*3} ${18-i*1.1} 0`,'#52677d',1.4))+
    (s.actief?lijn(`M${x-30} 79h84`,'#51677e',2)+pad(`M${x+55} 79l-9 -5v10Z`,'#51677e'):'' )+
    metLabels([['Schouder',119,155,x-33,223],['Pen',536,160,x+9,249,'end'],
      ['Roerzone',93,330,Math.max(196,x-44),260],['Warmte-beïnvloede zone',555,329,Math.max(209,x-29),278,'end']]);
}

const status = s => metric('Procesfase',s.klok===0?'Onbewerkt':s.actief?'Bewerking':'Afkoelen');
export const laserModule = les({
  id:'laser', title:'Laserlassen', summary:'Onderzoek hoe een lens het licht focust en een bewegend smeltbad een lasnaad vormt.',
  overlays:['Doorsnede','Optiek'],
  inputs:[range('energie','Relatieve energietoevoer','%',58,25,100),range('snelheid','Relatieve voortbewegingssnelheid','%',60,30,100),
    range('dikte','Plaatdikte in model','mm',6,2,12),choice('gas','Gasafscherming',['Met beschermgas','Zonder beschermgas'])],
  model:laserModel, draw:laserlassen,
  metrics:s=>[status(s),metric('Lasregime',s.dieplas?'Dieplassen':'Warmtegeleidingslassen'),
    metric('Indringdiepte in model',s.diepte,'mm',1),metric('Relatieve energie per lengte',s.lijnenergie,'',2)],
  stapIds:['laser-focus','laser-geleiding','laser-diep','laser-veilig'],
  steps:[
    ['Van bron naar focus','De optiek maakt de bundel ongeveer evenwijdig. De focuslens buigt de stralen naar een kleine plek op het werkstuk.',2,'Optiek'],
    ['Warmtegeleiding','Het oppervlak neemt licht op. Warmte verspreidt zich het metaal in. De plas is relatief breed en ondiep. Achter de bron stolt de naad.',4,'Doorsnede',{energie:55,dikte:8}],
    ['Dieplassen','Bij hoge vermogensdichtheid houdt metaaldamp een smal kanaal open. Het licht koppelt dieper in terwijl het vloeibare metaal achter het kanaal samenkomt.',5,'Doorsnede',{energie:86,dikte:10}],
    ['Gebruik en veiligheid','Lasers verbinden bijvoorbeeld plaatdelen in de voertuigbouw. Beschermgas kan reacties met de lucht beperken. Laserstraling en reflecties vragen een afgeschermde installatie.',6]
  ]
}, `
Waar brengt de lens het licht samen?|Bij het werkstuk|In de laserbron|In de gasleiding|Aan de focus gaat veel licht door een klein oppervlak.
Wat blijft achter als het smeltbad passeert?|Een gestolde naad|Een open snede|Een laag laspoeder|Het vloeibare metaal koelt af en verbindt de platen.
Hoe herken je de warmte-beïnvloede zone?|Het metaal is verhit maar bleef vast|Het is de damp in het kanaal|Het is het beschermgas|De warmte kan de structuur buiten de stollingsgrens veranderen.
Wat kan de indringing bij dieplassen verklaren?|Licht koppelt dieper in via een dampkanaal|De plaat wordt volledig vloeibaar|De lens maakt gasdruk|Het open dampkanaal brengt de energie dieper in de doorsnede.
Wat gebeurt bij dezelfde bronsterkte en een hogere voeding?|Minder energie per lengte|Meer energie per lengte|Evenveel energie per lengte|De bron blijft korter boven elke millimeter plaat.
Wat doet gasafscherming hier?|Contact met omgevingslucht beperken|De bundel focussen|De naad afsnijden|De lens vormt de focus. Gas kan het warme metaal afschermen.
Waarom is de omslagwaarde van dit model geen machine-instelling?|Focusoppervlak en absorptie zijn niet berekend|Alle metalen verdampen bij dezelfde temperatuur|Met gas verandert de brandpuntsafstand altijd|De onderwijsgrens hoort bij deze getekende proef. De werkelijke overgang hangt ook van optiek en materiaal af.
Welke invloed heeft bij gelijke indringdiepte een dikkere plaat?|Een kleiner deel van de dikte is doorgelast|De naad wordt altijd breder|De focus beweegt hoger|Vergelijk de indringdiepte met de volledige plaatdikte.
`);

export const gasModule = les({
  id:'autogeen', title:'Autogeen lassen', summary:'Volg de twee gassen tot de mengkamer en vergelijk de vlamzones.',
  overlays:['Doorsnede','Gasmengkamer'],inputs:[choice('vlam','Vlamtype',vlamtypen),choice('staaf','Plek van de staaf',staafplekken)],
  model:(_,t)=>laspassage(t),draw:gaslassen,
  metrics:(s,p)=>[status(s),metric('Getoonde vlam',p.vlam),metric('Smeltbad in staal',vlamgevolg[p.vlam]),metric('Past bij',p.staaf===staafplekken[0]?'Dunne plaat':'Dikkere plaat')],
  stapIds:['autogeen-toevoer','autogeen-vlam','autogeen-naad','autogeen-staaf','autogeen-werkplaats'],
  steps:[
    ['Twee aparte toevoeren','Zuurstof en brandstofgas blijven gescheiden tot de mengkamer. Het mengsel stroomt via het mondstuk naar buiten.',2,'Gasmengkamer'],
    ['Drie vlamtypen','Een carburerende vlam met brandstofoverschot vertoont een extra lichte veer. Bij zuurstofoverschot is de kern korter. Een neutrale vlam heeft geen uitgesproken veer.',3,'Gasmengkamer'],
    ['Van vlam naar naad','Verbranding levert warmte aan het werkstuk. De plaatranden smelten. De staaf brengt extra metaal in de plas, die achter de brander stolt.',5,'Doorsnede'],
    ['Staaf voor of achter','Bij dunne plaat gaat de <b>staaf voorop</b>. De vlam wijst naar het koude metaal en het bad blijft klein. Vaklui noemen dat naar links lassen. Bij dikkere plaat volgt de staaf de vlam: naar rechts lassen. De vlam wijst dan naar het bad en de las wordt dieper.',5,'Doorsnede',{staaf:staafplekken[1]}],
    ['Werkplaats','De brander wordt gebruikt bij plaatselijk werk aan metaal. Brand, hete delen en gas vormen gevaren. Deze simulatie vergelijkt werkingsprincipes.',6]
  ]
},`
Waar komen beide gassen samen?|In de mengkamer|In elke toevoerleiding|In de gestolde naad|De twee inlaten zijn pas bij de mengkamer open met elkaar verbonden.
Welk onderdeel brengt extra metaal in het smeltbad?|De toevoegstaaf|De gasleiding|De vlamkegel|Het uiteinde van de staaf wordt vloeibaar en vult het bad aan.
Waar begint de zichtbare vlam?|Buiten het mondstuk|Vóór beide toevoeren|Midden in de leiding|Het gemengde gas verlaat de uitlaat en verbrandt in de vlamzones.
Welk beeld past bij de carburerende vlam?|Een veer rond de kern|Een zeer korte scherpe kern zonder veer|Een lasboog tussen elektrode en plaat|De extra veer hoort bij het brandstofoverschot.
Hoe krijgt het werkstuk energie?|Door warmte uit verbranding|Door stroom uit de toevoegstaaf|Door druk van het beschermgas|Bij dit proces levert de chemische reactie in de vlam de warmte.
Wat is het verschil met solderen?|Bij autogeen lassen smelten de plaatranden|Bij solderen smelten altijd beide platen|Alleen autogeen lassen gebruikt toevoegmetaal|Bij normaal solderen smelt het toevoegmetaal en blijven de platen vast.
Waarom geeft een vlamvorm geen voorspelde lassterkte?|Ook metaal, warmteverdeling en stolling tellen mee|De vorm meet de treksterkte direct|Een lange kern sluit alle poriën uit|De simulatie toont kwalitatieve vlamzones zonder metallurgisch sterkteonderzoek.
Welke overgang levert uiteindelijk de verbinding?|Stolling van een bad over beide plaatranden|Verdamping van het mondstuk|Stroming in de zuurstofleiding|De gedeeltelijk gesmolten werkstukken worden één plaatselijke vaste verbinding.
`);

export const poederModule = les({
  id:'onderpoeder', title:'Onderpoederlassen', summary:'Open de doorsnede en volg de draad, de verborgen boog en de slak.',
  overlays:['Poederdek','Boog onder het poeder'],
  inputs:[range('voeding','Relatieve voortbewegingssnelheid','%',80,50,100,5)],
  model:(p,t)=>laspassage(t,p.voeding/100),draw:poederlassen,
  metrics:s=>[status(s),metric('Bewerkt spoor',s.passage*100,'%',0)],
  stapIds:['onderpoeder-draad','onderpoeder-boog','onderpoeder-lagen','onderpoeder-toepassing'],
  steps:[
    ['Draad aanvoeren','De rollen drijven de elektrodedraad aan. De contactbuis voert ook stroom over op de draad.',1,'Poederdek'],
    ['Kijk onder het dek','De boog overspant de ruimte tussen het draadeinde en het bad. De draad smelt af en wordt voortdurend aangevuld.' + fotoBlok('poeder'),4,'Boog onder het poeder'],
    ['Twee lagen','Een deel van het poeder smelt en vormt slak boven het vloeibare metaal. Verder achter de boog zijn de naad en de slak gestold. <a href="beelden/onderpoeder-slak.webp">Bekijk echte slakstukken</a>.',6,'Poederdek'],
    ['Toepassing','Deze methode past bij lange naden of een ronddraaiende cilinder. Het poederdek bedekt de boog tijdens normaal bedrijf. Hete delen, elektrisch vermogen en stof blijven werkplaatsrisico’s.',7]
  ]
},`
Waarom zie je de boog in het overzicht niet?|Het laspoeder bedekt de boog|De boog zit in de haspel|Er is geen elektrische boog|De boog bevindt zich onder het poederdek tussen de draad en het bad.
Wat voeren de rollen aan?|Elektrodedraad|Slak|Beschermgas|De rollen duwen de draad naar de contactbuis.
Wat blijft als bovenste laag achter?|Slak|Draad op de haspel|Vloeibaar plaatmateriaal over de hele lengte|Een deel van het poeder smelt en stolt boven de naad als slak.
Hoe bereikt elektrische energie de draad?|Via de contactbuis|Via de poedertrechter|Via een focuslens|De contactbuis maakt elektrisch contact met de bewegende draad.
Waarom kan de boog blijven bewegen terwijl draad afsmelt?|De rollen vullen draad aan|De naad wordt volledig opnieuw vloeibaar|De boog heeft geen elektrode nodig|De proceskop voert continu nieuw elektrodemateriaal aan.
Waarom past dit principe bij een lange naad?|De toevoer van draad en poeder is continu|De boog moet na elk punt weg|Het proces heeft geen werkstuk nodig|Een mechanisch gevoede kop kan een gelijkmatig traject volgen.
Waarom bewijst een doorlopende slaklaag geen foutloze naad?|Inwendige fouten zijn onder het oppervlak verborgen|Slak is hetzelfde als volledig doorgelast metaal|Slak toont rechtstreeks de treksterkte|Een gave deklaag zegt niets beslissends over interne binding of insluitingen.
Welke massa voedt de metalen naad direct?|Metaal uit draad en plaatranden|Alleen poeder uit de trechter|Alleen de gestolde slak|Draad en randen smelten samen. Poeder draagt vooral bij aan afscherming en slakvorming.
`);

export const roerModule = les({
  id:'wrijvingsroer', title:'Wrijvingsroerlassen', summary:'Bekijk hoe de pen warm, vast metaal omroert en de voeg sluit.',
  overlays:['Doorsnede','Materiaal rond de pen'],inputs:[range('rotatie','Relatieve rotatie','%',60,30,100)],
  model:(_,t)=>laspassage(t),draw:roerlassen,
  metrics:s=>[status(s),metric('Materiaal in de roerzone',s.klok>0?'Warm en plastisch vervormd':'Vast, onbewerkt')],
  stapIds:['roer-gereedschap','roer-materiaal','roer-voeg','roer-toepassing'],
  steps:[
    ['Gereedschap','De schouder maakt contact met de bovenzijde. De uitstekende pen zit in de voeg en draait samen met de schouder.',2],
    ['Materiaal rond de pen','Wrijving en plastische vervorming wekken warmte op. Het warmere metaal geeft onder belasting mee en stroomt rond de pen.',4,'Materiaal rond de pen'],
    ['Gesloten voeg','Achter de pen komen de materiaalstromen samen. Buiten de roerzone kan de warmte de structuur beïnvloeden zonder dat de pen het metaal daar omroert.',6],
    ['Toepassing','Langere aluminium plaatdelen kunnen zo zonder normale volledige smeltfase worden verbonden. De machine moet het werkstuk ondersteunen tegen de gereedschapskracht.',7]
  ]
},`
Welk deel komt in de voeg?|De pen|De hele schouder|Een toevoegstaaf|De pen steekt onder de schouder en brengt het materiaal rond de voeg in beweging.
Hoe is het metaal rond de pen tijdens normaal bedrijf?|Warm en plastisch vervormbaar|Volledig vloeibaar|Overal koud en onvervormbaar|Het warme metaal kan blijvend vervormen terwijl het vast blijft.
Waar blijft een gesloten naad achter?|Achter de bewegende pen|Voor de nog onbewerkte voeg|In de lagering van de spil|De pen verplaatst materiaal dat achter het gereedschap de voeg vult.
Wat doet de schouder?|Warmte leveren en materiaal aan het oppervlak begrenzen|Beschermgas mengen|Als toevoegmetaal afsmelten|De schouder draait met de pen en drukt op het werkstuk.
Wat is het verschil tussen de roerzone en de buitenste warmtezone?|In de roerzone is het metaal intensief verplaatst|Alleen de buitenste zone smelt volledig|Alleen de buitenste zone is warm geweest|Buiten de roerzone kan warmte nog veranderingen veroorzaken zonder intensieve vervorming.
Welke energie zet het proces om?|Mechanische arbeid in warmte en vervorming|Straling uit een laser in geluid|Elektrische boogenergie direct in slak|Het gereedschap draait en drukt, waarbij wrijving en vervorming warmte leveren.
Waarom kun je de getekende zone niet als gekalibreerde temperatuurkaart gebruiken?|Materiaal, kracht en warmteverlies zijn niet berekend|Rotatie heeft in de praktijk geen invloed|Een kleur levert altijd een gemeten temperatuur|De breedte toont kwalitatief waar de effecten kunnen optreden.
Waarom heeft een flexibel opgespannen plaat aandacht nodig?|De gereedschapskracht kan plaat en voeg verplaatsen|De pen heeft alleen magnetische steun nodig|Een slaklaag draagt alle kracht|Een stabiele achtersteun en opspanning nemen de mechanische belasting op.
`);
