import {les, choice, metric, begrens} from '../productietechniek/les.js';
import {bed, chart, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const recepten={
  Harden:{top:850,koeling:'Snelle afkoeling',tau:.65,bron:'Industriële oven',eind:'Martensiet',eerst:'Ferriet en perliet',hardheid:'Hoog',taaiheid:'Laag',brosheid:'Hoog'},
  Ontlaten:{top:460,koeling:'Afkoeling na ontlaten',tau:1.75,bron:'Industriële oven',eind:'Ontlaten martensiet',eerst:'Martensiet',hardheid:'Lager dan gehard',taaiheid:'Hoger dan gehard',brosheid:'Lager dan gehard'},
  Gloeien:{top:860,koeling:'Langzaam in de oven',tau:4.7,bron:'Industriële oven',eind:'Grover ferriet en perliet',eerst:'Ferriet en perliet',hardheid:'Laag',taaiheid:'Hangt mede af van korrelgrootte',brosheid:'Minder bros dan ongeontlaten martensiet'},
  Normaliseren:{top:865,koeling:'Afkoelen aan lucht',tau:2.6,bron:'Industriële oven',eind:'Fijner ferriet en perliet',eerst:'Ferriet en perliet',hardheid:'Vaak hoger dan gegloeid',taaiheid:'Hangt mede af van korrelgrootte',brosheid:'Minder bros dan ongeontlaten martensiet'},
  Oppervlakteharden:{top:875,koeling:'Snelle afkoeling',tau:.72,bron:'Inductiespoel',eind:'Martensiet aan oppervlak',eerst:'Ferriet en perliet',hardheid:'Harde huid, zachtere kern',taaiheid:'Kern blijft taaier',brosheid:'Huid brosser dan kern'}
};
const duur=18, houdtijd=6;
// Gloeikleuren van staal: tot ongeveer 500 °C grijs, daarna donkerrood, rood en oranje.
const GLOEI=[[20,[150,168,182]],[480,[128,132,140]],[600,[110,32,28]],[750,[176,38,28]],[870,[226,84,34]],[1000,[246,146,48]]];
export const kleurschaal=temp=>{
  const i=Math.max(1,GLOEI.findIndex(([g])=>temp<=g)), [a,van]=GLOEI[i-1], [b,naar]=GLOEI[i], f=begrens((temp-a)/(b-a));
  return `rgb(${van.map((v,k)=>Math.round(v+(naar[k]-v)*f)).join(' ')})`;
};
const gloeischaal=(x,y,w)=>`<linearGradient id="gloei">${[20,200,480,600,750,870,1000].map(g=>`<stop offset="${(g-20)/980}" stop-color="${kleurschaal(g)}"/>`).join('')}</linearGradient>`+
  r(x,y,w,12,'url(#gloei)',3)+text('20 °C',x,y+30,'start')+text('1000 °C',x+w,y+30,'end');

export function warmteModel(p,t) {
  const proces=p.proces;
  const r=recepten[proces];
  const klok=t%(duur+2);
  const x=Math.min(klok,duur);
  const temperatuur=x<4?20+(r.top-20)*x/4:x<houdtijd?r.top:20+(r.top-20)*Math.exp(-(x-houdtijd)/r.tau);
  const oppervlakte=proces==='Oppervlakteharden';
  const ontlaten=proces==='Ontlaten';
  const snel=proces==='Harden'||oppervlakte;
  const austeniet=!ontlaten && (x<=houdtijd?temperatuur>=800:temperatuur>=(snel?315:720));
  const eindproduct=ontlaten?begrens((x-3.4)/2.6):x>houdtijd&&temperatuur<(snel?315:720)?
    begrens(snel?(315-temperatuur)/222:(720-temperatuur)/270):0;
  return {r,klok,x,temperatuur,kern:oppervlakte?20+(temperatuur-20)*.15:temperatuur,
    oppervlakte,ontlaten,snel,austeniet,eindproduct,
    fase:eindproduct>.95?r.eind:eindproduct>0?'Faseomzetting':austeniet?'Austeniet':r.eerst};
}

function staven(s) {
  const x=171+264*begrens((s.x-5.8)/1.4);
  const y=188+((s.snel&&s.x>=6.8)?22*begrens((s.x-6.8)/.5):0);
  const spoel=s.oppervlakte;
  const zelfdeOven=s.r.koeling==='Langzaam in de oven';
  const positie=zelfdeOven?171:x;
  const oven=r(55,74,236,215,'url(#snede)',8)+r(83,109,180,132,'#313e50',5)+
    repeat(5,i=>lijn(`M103 ${127+i*20}h136`,s.x<houdtijd?'#cc7951':kleurschaal(s.temperatuur),2.8));
  const inductie=r(71,112,206,127,'url(#snede)',9)+r(104,141,140,80,'#3f5065',4)+
    repeat(6,i=>lijn(`M${112+i*24} 130q-15 52 0 101`,'#ce9962',5));
  const koel=s.snel?r(344,202,204,82,'url(#water)',4)+r(349,201,194,10,'#b5dfeb',1):
    r(344,221,204,44,'url(#staal)',2)+repeat(6,i=>lijn(`M${362+i*28} 221v44`,'#566c82',1.8));
  return werkvloer()+bed(54,288,500)+gloeischaal(394,52,170)+(spoel?inductie:oven)+(zelfdeOven?'':koel)+
    r(positie-48,y-15,96,31,kleurschaal(s.temperatuur),5)+
    (spoel?r(positie-43,y-8,86,17,kleurschaal(s.kern),3):'')+
    (s.snel&&s.x>=6.8&&s.temperatuur>100?repeat(4,i=>lijn(`M${positie-19+i*12} 201q-6 -9 0 -15`,'#edf6ff',1.6)):'')+
    metLabels([[s.r.bron,69,55,83,91],[zelfdeOven?'Langzame ovenafkoeling':s.r.koeling,563,125,zelfdeOven?242:503,zelfdeOven?127:209,'end'],
      ['Proefstuk',535,307,positie,y,'end']])+text(s.fase,322,340);
}

const microDefs=`<defs>
  <pattern id="austeniet" width="56" height="46" patternUnits="userSpaceOnUse"><rect width="56" height="46" fill="#dccfc1"/>
  <path d="M0 25L19 17L21 0M19 17L41 31L56 25M41 31L39 46M21 0L42 9L56 5M0 5L12 0" fill="none" stroke="#84766d" stroke-width="1.5"/></pattern>
  <pattern id="perliet" width="56" height="46" patternUnits="userSpaceOnUse"><rect width="56" height="46" fill="#dbe4e9"/>
  <path d="M4 13Q18 2 31 16T49 32Q39 44 24 32T4 13Z" fill="#7e8d9d" stroke="#536579"/>
  <path d="M9 10L32 32M14 9L39 36M20 9L46 34M8 17L21 29" stroke="#e1e1dc" stroke-width="1.3"/></pattern>
  <pattern id="martensiet" width="48" height="50" patternUnits="userSpaceOnUse"><rect width="48" height="50" fill="#b9c9d6"/>
  <path d="M0 9L48 39L19 13L0 9ZM3 47L36 5L18 37L3 47ZM26 44L45 20L40 40L26 44Z" fill="#546b83"/></pattern>
  <pattern id="ontlaten" width="48" height="50" patternUnits="userSpaceOnUse"><rect width="48" height="50" fill="#c0d0dc"/>
  <path d="M0 9L48 39L19 13L0 9ZM3 47L36 5L18 37L3 47ZM26 44L45 20L40 40L26 44Z" fill="#8496a6"/>
  <path d="M9 13h2m17 11h2m7 13h2m-31 6h2m15-19h2m8-15h2m-4 35h2" stroke="#172c3c" stroke-width="2.4"/></pattern>
</defs>`;
function micro(s) {
  const begin = s.ontlaten?'martensiet':'perliet';
  const einde = s.ontlaten?'ontlaten':s.snel?'martensiet':'perliet';
  const huid = s.oppervlakte?25:160;
  const groei=(s.oppervlakte?huid:160)*s.eindproduct;
  const verhouding=s.r.eind.startsWith('Grover')?1.42:s.r.eind.startsWith('Fijner')?.67:1;
  return werkvloer()+microDefs+r(135,76,372,160,`url(#${begin})`,0)+
    (s.austeniet||(!s.ontlaten&&s.eindproduct>0)?r(135,76,372,huid,'url(#austeniet)',0):'')+
    (s.eindproduct>0?`<svg x="135" y="76" width="372" height="${groei}" overflow="hidden">
       <rect width="${372/verhouding}" height="${groei/verhouding}" fill="url(#${einde})" transform="scale(${verhouding})"/></svg>`:'')+
    text(s.fase,320,272)+text('Schematische morfologie · zonder lengteschaal',320,304)+
    (s.oppervlakte?metLabels([['Behandelde huid',76,59,160,91],['Kern',551,252,486,188,'end']]):'');
}

function faseDiagram(s) {
  const y=t=>290-(t-550)*.44;
  const x=k=>95+k*548;
  const a3=[[0,912],[.12,873],[.25,835],[.40,795],[.55,759],[.76,727]];
  return werkvloer()+lijn('M95 85V290H551','#354b60',2)+
    repeat(5,i=>lijn(`M90 ${y(550+100*i)}H551`,'#acbbc9',1)+text(550+100*i,83,y(550+100*i)+4,'end'))+
    repeat(5,i=>text((i/5).toFixed(1).replace('.',','),x(i/5),311))+
    pad(`M${x(0)} ${y(1000)}H${x(.76)}V${y(727)}${a3.slice().reverse().map(([k,t])=>`L${x(k)} ${y(t)}`).join('')}Z`,'#dcdfeb','none',0)+
    lijn(a3.map(([k,t],i)=>`${i?'L':'M'}${x(k)} ${y(t)}`).join(' '),'#5863a0',2.8)+
    lijn(`M95 ${y(727)}H${x(.8)}`,'#9b4b55',2.3)+
    lijn(`M${x(.4)} 93V290`,'#327b87',1.1)+(s.temperatuur>=550?pad(`M${x(.4)} ${y(s.temperatuur)-6}l6 6 -6 6 -6 -6Z`,'#0e6475'):'')+
    text('Temperatuur (°C)',96,62,'start')+text('Koolstof (massa%)',548,340,'end')+text('Austeniet',386,124)+
    text('Ferriet + austeniet',227,182)+text('Ferriet + cementiet',293,253)+
    text('A₁ ≈ 727 °C',548,y(727)-9,'end')+text('A₃',163,139)+
    text('Fe–C-evenwicht, benadering tot 0,8% C',320,31);
}

function omzettingsDiagram() {
  const y= temp=>278-(temp-150)*.28;
  const x=logT=>100+(logT+1)*108;
  return werkvloer()+lijn('M100 78V278H561','#354b60',2)+
    [200,400,600,800].map(temp=>lijn(`M100 ${y(temp)}H561`,'#c4cfd9',1)+text(temp,87,y(temp)+5,'end')).join('')+
    ['0,1','1','10','100','1000'].map((t,i)=>text(t,x(i-1),303)).join('')+
    lijn(`M${x(2.5)} ${y(745)}C${x(.2)} ${y(700)} ${x(.1)} ${y(620)} ${x(.6)} ${y(548)}S${x(1.0)} ${y(430)} ${x(2.8)} ${y(355)}`,'#8e564a',2.7)+
    lijn(`M${x(3.15)} ${y(750)}C${x(1.0)} ${y(711)} ${x(.92)} ${y(620)} ${x(1.27)} ${y(548)}S${x(1.9)} ${y(434)} ${x(3.16)} ${y(372)}`,'#675d96',2.7)+
    lijn(`M100 ${y(315)}H559`,'#217663',2)+
    text('Temperatuur (°C)',100,58,'start')+text('Logaritmische tijdschaal (relatief)',557,327,'end')+
    text('Begin',277,98)+text('Einde',443,98)+text('Mₛ (voorbeeld)',548,y(315)-8,'end')+
    text('Kwalitatief TTT-schema · geen materiaalkaart',322,30);
}

function warmteBeeld(p,s,t,v) {
  if(v.overlay==='Microstructuur')return micro(s);
  if(v.overlay==='Fe–C-fasendiagram')return faseDiagram(s);
  if(v.overlay==='TTT-schema')return omzettingsDiagram();
  if(v.overlay==='Temperatuurverloop') {
    const tijden=Array.from({length:73},(_,i)=>i/4);
    const lijnen=[{name:s.oppervlakte?'Huid':'Proefstuk',color:'#b24d38',points:tijden.map(tijd=>[tijd,warmteModel(p,tijd).temperatuur])}];
    if(s.oppervlakte)lijnen.push({name:'Kern',color:'#23747d',points:tijden.map(tijd=>[tijd,warmteModel(p,tijd).kern])});
    return werkvloer()+chart('Modeltijd (s)','Temperatuur (°C)',lijnen,[s.x,s.temperatuur],{x:duur,y:1000});
  }
  return staven(s);
}

export const warmteModule=les({
  id:'warmtebehandeling',title:'Warmtebehandeling van staal',summary:'Vergelijk vijf behandelingen en volg temperatuur, faseomzetting en eigenschappen.',
  overlays:['Proces','Temperatuurverloop','Microstructuur','Fe–C-fasendiagram','TTT-schema'],
  inputs:[choice('proces','Behandeling',Object.keys(recepten))],model:warmteModel,draw:warmteBeeld,speed:()=>2,
  metrics:s=>[metric(s.oppervlakte?'Temperatuur huid (model)':'Temperatuur (model)',s.temperatuur,'°C',0),
    ...(s.oppervlakte?[metric('Temperatuur kern (model)',s.kern,'°C',0)]:[]),metric('Structuur',s.fase),
    metric('Hardheid na behandeling',s.r.hardheid),metric('Taaiheid na behandeling',s.r.taaiheid),metric('Brosheid na behandeling',s.r.brosheid)],
  stapIds:['harden','ontlaten','gloeien','normaliseren','oppervlakteharden','staal-diagrammen'],
  steps:[
    ['Austeniet en harden','Warm het voorbeeldstaal op tot het austenietgebied. Bij snelle afkoeling krijgt koolstof weinig tijd om te diffunderen. Onder de martensietstarttemperatuur kan harde en relatief brosse martensiet ontstaan.',8,'Temperatuurverloop'],
    ['Ontlaten','Begin met martensiet en verwarm zonder opnieuw austeniet te vormen. Koolstof kan zich herschikken en carbiden vormen. De laag wordt doorgaans minder hard en minder bros.',8,'Microstructuur',{proces:'Ontlaten'}],
    ['Volledig gloeien','Dit voorbeeld begint in austeniet. Door langzaam in de oven af te koelen kan grover ferriet en perliet ontstaan.',16,'Microstructuur',{proces:'Gloeien'}],
    ['Normaliseren','Bij normaliseren koelt het staal af aan lucht. Daardoor kan fijner ferriet en perliet ontstaan dan na de getoonde ovenafkoeling.',14,'Microstructuur',{proces:'Normaliseren'}],
    ['Oppervlakteharden','Een spoel induceert elektrische stromen in een oppervlaktelaag. Bij dit voorbeeld bereikt alleen de huid het austenietgebied. Na snelle koeling kan een harde huid rond een taaier gebleven kern ontstaan.',8,'Temperatuurverloop',{proces:'Oppervlakteharden'}],
    ['Twee diagrammen','Het Fe–C-diagram geeft evenwichtsgebieden bij samenstelling en temperatuur. Het TTT-schema toont kwalitatief omzetting bij constant gehouden temperatuur. Het is geen CCT-kaart voor continue afkoeling. Gebruik voor echt staal materiaalgegevens en veiligheidsprocedures.',5,'Fe–C-fasendiagram']
  ]
},`
Welk faseproduct kan snel afgekoeld austeniet vormen?|Martensiet|Zuiver koper|Een laag soldeer|Bij voldoende snelle afkoeling kan onder de martensietstarttemperatuur martensiet ontstaan.
Wat is het doel van ontlaten na harden?|Brosheid verminderen en taaiheid verbeteren|De kern volledig smelten|Het staal opnieuw austenitiseren|Ontlaten verwarmt gehard staal onder het austenietgebied en maakt het doorgaans minder bros.
Welke plek blijft bij het getoonde inductieharden taaier?|De kern|De snel gekoelde huid|De inductiespoel|De kern komt niet in het austenietgebied en ondergaat de hardingsomzetting in dit voorbeeld niet.
Hoe verschilt normaliseren van volledig gloeien in deze proef?|Afkoeling aan lucht in plaats van langzaam in de oven|De plaat smelt bij normaliseren|Normaliseren blijft altijd onder A₁|Na austenitiseren koelt het genormaliseerde staal sneller af dan bij het getoonde gloeien.
Waarom staat er bij de microstructuur geen lengteschaal?|De vormen zijn kwalitatieve structuurschema's|De tekening meet korrelgrootte|De pixels zijn altijd micrometers|De vormverschillen helpen herkennen. Korrelgrootte vereist een gekalibreerd microbeeld.
Welke informatie lees je uit het Fe–C-diagram?|Evenwichtsgebieden bij temperatuur en koolstofgehalte|Direct de tijd tot omzetting|Direct de taaiheid na afschrikken|Het evenwichtsdiagram geeft de stabiele fasen bij gegeven condities, geen omzettingskinetiek.
Wat is het verschil tussen TTT en CCT?|TTT houdt temperatuur constant, CCT volgt continue afkoeling|TTT meet alleen de treksterkte|CCT is hetzelfde als het Fe–C-evenwicht|Beide behandelen omzetting in de tijd, maar onder een verschillend temperatuurtraject.
Waarom is een harde laag niet automatisch een taaie laag?|Hardheid en weerstand tegen breuk zijn verschillende eigenschappen|Hardheid meet rechtstreeks kerfslagenergie|Martensiet is altijd taaier dan ferriet|Hoge weerstand tegen indrukking kan samengaan met lage weerstand tegen het doorgroeien van een scheur.
`);
