import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {orange, blue, cyan, chart, label, repeat, text} from '../machines/beeld.js';

const surfaces = {
  'Mat zwart': {epsilon:.96, color:'#29313a'},
  'Wit gelakt': {epsilon:.92, color:'#f8fbff'},
  'Gepolijst metaal': {epsilon:.06, color:'url(#staal)'},
  'Geoxideerd metaal': {epsilon:.78, color:'#827064'},
  'Eigen waarde': {color:'#a6afb4'}
};
export const sigma = 5.670374419e-8;
export function radiation(p) {
  const temperature = p.wand + 273.15;
  const surrounding = p.omgeving + 273.15;
  const emitted = sigma * temperature ** 4;
  const irradiation = sigma * surrounding ** 4;
  function panel(name, custom) {
    const {epsilon = custom, color} = surfaces[name];
    const out = epsilon * emitted;
    const absorbed = epsilon * irradiation;
    return {out, absorbed, net:(out-absorbed)*p.area, epsilon, color};
  }
  return {a:panel(p.links,p.epsA), b:panel(p.rechts,p.epsB)};
}

function draw(p,r,t,v) {
  if(v.overlay==='Vermogen tegen temperatuur') {
    const powers = name => Array.from({length:51},(_,i)=>{
      const temp = p.omgeving + i*2;
      return [(temp-p.omgeving), radiation({...p,wand:temp})[name].net];
    });
    return chart('Verschil oppervlak − omgeving (K)', 'Netto straling (W)', [
      {name:'Plaat A',color:orange,points:powers('a')},{name:'Plaat B',color:blue,points:powers('b')}
    ], p.wand >= p.omgeving && p.wand-p.omgeving <= 100 ? [p.wand-p.omgeving,r.a.net] : null);
  }
  return `${[r.a,r.b].map((panel,i)=>{
    const x=175+290*i;
    const y=188;
    const outward=panel.net>0;
    const arrows=panel.net && v.flow ? repeat(5,j=>{
      const phase=(t*.8+j/5)%1;
      const theta=(212+j*34)*Math.PI/180;
      const length=(15+(outward?phase:1-phase)*55);
      const px=x+Math.cos(theta)*length;
      const py=y-29+Math.sin(theta)*length;
      return `<path d="M${px} ${py} l${Math.cos(theta)*10*(outward?1:-1)} ${Math.sin(theta)*10*(outward?1:-1)}"
        stroke="${outward?orange:cyan}" opacity="${.22+.78*panel.epsilon}" stroke-width="2.8" marker-end="url(#pijl)"/>`;
    }):'';
    return `<path d="M${x-54} ${y-15} l22 -21 h106 l-22 21Z" fill="${panel.color}" stroke="#435a70" stroke-width="2"/>
      <path d="M${x-54} ${y-15} h106 v24 h-106Z" fill="${panel.color}" stroke="#435a70" stroke-width="2"/>
      <path d="M${x+52} ${y-15} l22 -21 v24 l-22 21Z" fill="url(#gietwerk)" stroke="#435a70"/>
      ${arrows}
      ${label(`Plaat ${i?'B':'A'} · ε = ${panel.epsilon.toFixed(2).replace('.',',')}`,x,250,x,y,'middle')}
      ${text(i?p.rechts:p.links,x,277)}`;
  }).join('')}
  ${text('Beide platen zien dezelfde grote omgeving',320,61)}
  ${text('Oranje: netto afgifte · blauw: netto opname',320,323)}`;
}
export const stralingsproef = {
  id:'warmtestraling',title:'Warmtestraling en emissiviteit',
  summary:'Vergelijk twee platen met dezelfde temperatuur en verschillend oppervlak.',
  inputs:[C('links','Oppervlak A',Object.keys(surfaces),'Mat zwart'),C('rechts','Oppervlak B',Object.keys(surfaces),'Wit gelakt'),
    R('epsA','Emissiviteit A (eigen waarde)','−',.8,.02,1,.01),R('epsB','Emissiviteit B (eigen waarde)','−',.3,.02,1,.01),
    R('wand','Temperatuur van de platen','°C',65,0,145),R('omgeving','Temperatuur van de omgeving','°C',20,0,45),
    R('area','Oppervlak per plaat','m²',.8,.1,3,.1)],
  overlays:['Twee oppervlakken','Vermogen tegen temperatuur'],
  stapIds: ['str-materialen', 'str-kleur', 'str-netto'],
  steps:[
    ['Vergelijk materialen','Emissiviteit ε geeft aan hoeveel warmtestraling een voorwerp uitzendt ten opzichte van een zwarte straler op dezelfde temperatuur. Glanzend metaal kan in het thermisch infrarood veel minder sterk stralen dan matte lak.', .2],
    ['Zichtbare kleur en warmte','Witte en zwarte verf kunnen vergelijkbare thermische emissiviteiten hebben. De kleur die je ziet, beschrijft vooral zichtbaar licht. Gebruik bij een echt oppervlak data voor temperatuur en golflengtegebied.', .7],
    ['Netto overdracht','P = εσA(Tplaat⁴ − Tomgeving⁴), met beide temperaturen in kelvin. De platen zien elk een grote isotherme omgeving. We nemen grijze oppervlakken aan. De platen zien elkaar niet en convectie is buiten dit model gelaten. De pijlen tonen het netto verschil.', 1.2]
  ],
  model:radiation,speed:(p)=>p.wand===p.omgeving?0:1,
  metrics:r=>[M('Emissiviteit A',r.a.epsilon,'−',2),M('Emissiviteit B',r.b.epsilon,'−',2),
    M('Uitgestraald A',r.a.out,'W/m²',2),M('Geabsorbeerd A',r.a.absorbed,'W/m²',2),
    M('Uitgestraald B',r.b.out,'W/m²',2),M('Geabsorbeerd B',r.b.absorbed,'W/m²',2),
    M('Netto afgifte A',r.a.net,'W',2),M('Netto afgifte B',r.b.net,'W',2)],
  draw,
  questions:bank(`Welke plaat straalt in deze proef het minst bij gelijke temperatuur?|Gepolijst metaal|Mat zwart|Beide stralen altijd evenveel|De gepolijste plaat heeft een lage emissiviteit.
Kun je thermische emissiviteit altijd aflezen aan zichtbare kleur?|Nee, wit en zwart kunnen beide een hoge ε hebben|Ja, wit heeft altijd ε = 0|Ja, metalen zijn altijd zwart|Warmtestraling ligt vooral in het infrarood.
Wat gebeurt met de netto straling bij gelijke temperaturen?|Die is nul|Die is maximaal|De plaat zendt dan geen straling uit|Uitzending en opname zijn gelijk.
Welke temperatuurschaal hoort in de vierde macht?|Kelvin|Celsius|Fahrenheit zonder omrekening|De wet van Stefan–Boltzmann gebruikt absolute temperatuur.
Wat is het teken van netto afgifte bij een koudere plaat dan de omgeving?|Negatief|Positief|Onbekend|De plaat neemt dan meer warmtestraling op dan zij uitzendt.
Wat doet verdubbeling van plaatoppervlak bij vaste temperaturen en ε?|Het netto vermogen verdubbelt|De flux per vierkante meter verdubbelt|Het netto vermogen blijft gelijk|De stralingsflux blijft gelijk en werkt over tweemaal zoveel oppervlak.
Wat is een grijze-straleraanname?|Emissiviteit geldt als constant over het gebruikte golflengtegebied|Het voorwerp is in zichtbaar licht altijd grijs|Het voorwerp kan geen warmtestraling opnemen|Dit is een modelbenadering, geen uitspraak over zichtbare kleur.`)[0]
};
