import {range as R,choice as C,metric as M,bank} from '../machines/gegevens.js';
import {pipe,flow,text,repeat,blue,orange,cyan} from '../machines/beeld.js';
import {centraleBeeld} from './centrales.js';
import {rankineEnergy} from './model.js';
import {steamTable,waterState} from './stoomgegevens.js';

const number = (v,d=1) => v.toLocaleString('nl-NL',{maximumFractionDigits:d});
const pressure = value => Number(value.replace(',','.').replace(' bar',''));

function boilerState(p,h) {
  const {sat,heat,liquid} = steamTable[p];
  const state = waterState(...sat.slice(0,3),h);
  const [ts,hf,hg,sf,sg] = sat;
  const points = h<hf ? liquid??[] : [[ts,hg,sg],...heat];
  const right = points.findIndex(row=>row[1]>=h);
  if ((h<hf || h>hg) && right>0) {
    const [a,b] = [points[right-1],points[right]], frac = (h-a[1])/(b[1]-a[1]);
    return {...state,t:a[0]+frac*(b[0]-a[0]),s:a[2]+frac*(b[2]-a[2]),p};
  }
  const s = h<hf ? sf+4.18*Math.log((state.t+273.15)/(ts+273.15))
    : h>hg ? sg+2*Math.log((state.t+273.15)/(ts+273.15)) : sf+state.x*(sg-sf);
  return {...state,s,p};
}

export function rankineDetail(p) {
  const low = pressure(p.condens), high = pressure(p.ketel);
  const [tc,hf,hg,sf,sg,vf] = steamTable[low].sat;
  const source = steamTable[high];
  const choices = [[source.sat[0],source.sat[2],source.sat[4]],...source.heat];
  const idx = choices.findIndex(row=>row[0]>=p.stoom);
  const [a,b] = [choices[idx-1],choices[idx]];
  const h3 = a[1]+(b[1]-a[1])*(p.stoom-a[0])/(b[0]-a[0]);
  const s3 = a[2]+(b[2]-a[2])*(p.stoom-a[0])/(b[0]-a[0]);
  const h4ideal = s3<=sg ? hf+(hg-hf)*(s3-sf)/(sg-sf)
    : hg+2*(tc+273.15)*Math.expm1((s3-sg)/2);
  const h2 = hf+vf*(high-low)*100/(p.cycle==='Ideaal'?1:.8);
  const h4 = h3-(h3-h4ideal)*(p.cycle==='Ideaal'?1:p.eff/100);
  const h = [hf,h2,h3,h4];
  const states = [boilerState(low,hf),boilerState(high,h2),boilerState(high,h3),boilerState(low,h4)];
  const at = (part,f) => {
    const segment = part==='Ketel' ? 1 : 3;
    const start = states[segment], end = states[(segment+1)%4];
    return f===0 ? start : f===1 ? end : boilerState(start.p,start.h+f*(end.h-start.h));
  };
  return {...rankineEnergy(h),states,at};
}

function diagram(r,kind) {
  const ph = kind==='p-h-diagram';
  const x = state => 70+(ph?state.h/3800:state.s/9)*523;
  const y = state => 294-(ph?(Math.log10(state.p)+1)/3.1:state.t/575)*240;
  const point = state => `${x(state)},${y(state)}`;
  const saturation = i => Object.keys(steamTable).sort((a,b)=>a-b).map(key=>{
    const [t,hf,hg,sf,sg]=steamTable[key].sat;
    return point({p:Number(key),t,h:i?hg:hf,s:i?sg:sf});
  }).join(' ');
  const ticks = ph ? [.1,1,10,80] : [0,100,200,300,400,500];
  const trace = (points,color,dashes='')=>`<polyline points="${points.map(point).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="${dashes}"/>`;
  return ticks.map(v=>{const yy=y(ph?{p:v}:{t:v});return `<path d="M70 ${yy}H590" stroke="#d7e2eb"/>${text(number(v),56,yy+5,'end')}`;}).join('')+
    `<path d="M70 45V294H596" fill="none" stroke="#30495d" stroke-width="2"/>`+
    [0,1].map(i=>`<polyline points="${saturation(i)}" fill="none" stroke="#64829a" stroke-dasharray="6 5"/>`).join('')+
    trace([r.states[0],r.states[1]],blue,'4 3')+
    trace(Array.from({length:41},(_,i)=>r.at('Ketel',i/40)),orange)+
    trace([r.states[2],r.states[3]],orange,'4 3')+
    trace(Array.from({length:41},(_,i)=>r.at('Condensor',i/40)),blue)+
    r.states.map((s,i)=>`<circle cx="${x(s)}" cy="${y(s)}" r="6" fill="white" stroke="#22354a" stroke-width="2"/>${text(i+1,x(s)+(i>1?14:0),y(s)-11)}`).join('')+
    text(ph?'Absolute druk (bar, log)':'Temperatuur (°C)',70,27,'start')+
    text(ph?'Soortelijke enthalpie h (kJ/kg)':'Soortelijke entropie s (kJ/(kg K))',593,327,'end')+
    (ph ? [0,1000,2000,3000].map(v=>text(v,x({h:v}),314)).join('') : [0,2,4,6,8].map(v=>text(v,x({s:v}),314)).join(''));
}

function detail(p,r,time,view) {
  const part=view.overlay;
  const boiler=part==='Ketel';
  const sample=p.meet/100;
  const process = 'M42 166H598';
  const shell = boiler ? 'M598 237 H513 Q487 237 464 215 H180 Q154 215 127 237 H42' : 'M42 237H127 Q154 237 180 215 H464 Q487 215 513 237 H598';
  const xPos = f => 42+556*f;
  const y = 166;
  const show = view.flow;
  return `${pipe(process,48,'#ecf6fb')}${pipe(shell,25,boiler?'#f2c49c':'#a3d8e6')}
    ${repeat(48,i=>{
      const state=r.at(part,i/48);
      return `<rect x="${xPos(i/48)}" y="${y+24-44*(1-state.x)}" width="${556/48+.1}" height="${44*(1-state.x)}" fill="#94ceeb"/>`;
    })}
    ${show?repeat(22,i=>{
      const f=(i/22+time*.11)%1, state=r.at(part,f);
      const gas=((i*.618)%1)<state.x;
      return `<circle cx="${xPos(f)}" cy="${y-15+(i%5)*7}" r="3" fill="${gas?'white':blue}" stroke="${blue}"/>`;
    })+flow(shell,time*.5,boiler?orange:cyan):''}
    ${[201,279,357,435].map(x=>flow(`M${x} ${boiler?203:192}V${boiler?192:203}`,0,orange,2)).join('')}
    <path d="M${xPos(sample)} 131V195" stroke="#30495d" stroke-width="2" stroke-dasharray="5 4"/>
    ${text('Meetpunt',xPos(Math.min(.92,Math.max(.08,sample))),121)}
    ${text(boiler?'Ketelwater → stoom':'Turbine-uitlaat → condensaat',320,61)}
    ${text(boiler?'Verwarmingsmedium (gescheiden)':'Koelwater (gescheiden)',320,272)}
    ${text('Gevuld: vloeistof · open: damp',320,315)}`;
}

export const rankineLesson = {
  id:'rankine',title:'Rankine-kringloop en stoomtoestanden',
  summary:'Stel keteldruk, condensordruk en oververhitting in. Vergelijk vier toestanden en volg verdampen en condenseren.',
  inputs:[C('ketel','Keteldruk',['80 bar','40 bar','20 bar']),C('condens','Condensordruk',['0,1 bar','0,5 bar','1 bar']),
    R('stoom','Temperatuur voor turbine','°C',480,350,525,5),C('cycle','Kringloop',['Werkelijk','Ideaal']),
    R('eff','Isentropisch turbinerendement werkelijk','%',84,55,100,1),R('meet','Positie langs faseproces','%',55,0,100,1)],
  overlays:['Installatie','Ketel','Condensor','T-s-diagram','p-h-diagram'],
  stapIds:['rankine-ketel','rankine-expansie','rankine-pomp'],
  steps:[['Ketel en oververhitter','Water warmt op, verdampt bij nagenoeg constante temperatuur en wordt daarna verder verhit.',.8,'Ketel'],
    ['Expansie in de turbine','De stoom verricht arbeid. De druk daalt. Afhankelijk van de instellingen kan aan het eind een deel van de stoom vloeibaar zijn.',1,'Installatie'],
    ['Condensaat terugpompen','Koelwater voert energie af zonder te mengen met de stoom. De pomp brengt het vloeibare condensaat terug op keteldruk.',1.4,'Condensor']],
  model:rankineDetail, speed:()=>.85,
  metrics:(r,p)=>{
    const sample=r.at('Ketel',p.meet/100), cooled=r.at('Condensor',p.meet/100);
    return [M('Warmte in ketel',r.heat,'kJ/kg'),M('Warmte uit in condensor',r.loss,'kJ/kg'),M('Turbinearbeid',r.turbine,'kJ/kg'),
      M('Pomparbeid',r.pump,'kJ/kg'),M('Netto rendement',r.efficiency*100,'%'),
      ...r.states.map((s,i)=>M(['1 · Condensor uit','2 · Pomp uit','3 · Turbine in','4 · Turbine uit'][i],
        `${number(s.p)} bar · ${number(s.t)} °C · ${number(s.h)} kJ/kg · ${s.phase}`)),
      M('Dampkwaliteit bij meetpunt ketel',100*sample.x,'% massa'),M('Dampkwaliteit bij meetpunt condensor',100*cooled.x,'% massa')];
  },
  oefenen:{metingen:['Warmte in ketel','Warmte uit in condensor','Pomparbeid','Turbinearbeid','Netto rendement']},
  questions:bank(`Wat brengt de pomp weer op keteldruk?|Vloeibaar condensaat|Oververhitte stoom|Het afgescheiden koelwater|Het proceswater is na de condensor weer vloeibaar.
Wat gebeurt in de turbine?|De stoom levert arbeid|De stoom neemt pompenergie op|Koelwater verdampt in dezelfde kring|De stoom oefent een kracht uit op de schoepen.
Wat betekent dampkwaliteit 90%?|90% van de werkstofmassa is damp|90% van het volume is damp|90% van de warmte wordt arbeid|Dampkwaliteit geeft een massafractie.
Waar blijft de temperatuur tijdens verdamping bij constante druk vrijwel gelijk?|Tussen verzadigde vloeistof en verzadigde damp|Vanaf pomp tot het hele keteltraject|Van turbine-inlaat tot pomp|De faseovergang kost energie zonder stijging van verzadigingstemperatuur.
Waarom kan de turbine-uitlaat druppels bevatten?|De expansie kan in het tweefasengebied eindigen|Alle turbinehuizen lekken koelwater|De pomp brengt extra water de turbine in|Dat hangt af van druk en enthalpie na expansie.
Wat sluit de netto-energiebalans?|Ketelwarmte minus condensorwarmte geeft netto arbeid|Ketelwarmte is gelijk aan pomparbeid|Condensorwarmte wordt geheel nuttige arbeid|Trek de afgevoerde warmte af van de toegevoerde warmte.
Wat gebeurt er met de waterdamp in de condensor van de Rankine-kringloop?|De damp geeft warmte af en wordt vloeibaar water|De damp neemt warmte op en wordt heter|De damp verdwijnt uit de kringloop|In de condensor staat de damp warmte af aan de koelzijde. Het water blijft in de kringloop en stroomt als vloeistof naar de pomp.
Wat is het effect van een lagere condensordruk bij dezelfde keteltoestand?|Er is doorgaans een grotere haalbare enthalpiedaling in de turbine|De keteldruk wordt automatisch lager|De condenswarmte is nul|Bij grotere drukverhouding kan er meer arbeid uit de expansie komen.`)[0],
  draw:(p,r,t,view)=>view.overlay.endsWith('diagram')?diagram(r,view.overlay):
    view.overlay==='Installatie'?centraleBeeld('Stoomcentrale',t,view.flow,true,r):detail(p,r,t,view)
};
