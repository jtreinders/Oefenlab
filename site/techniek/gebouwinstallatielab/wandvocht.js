import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {orange,flow,label,repeat,text,warmtekleur} from '../machines/beeld.js';
import {wallClimate,wallMaterials} from './wandvochtmodel.js';

const layers = (id,name) => C(id,`Laag ${id.at(-1)} (van binnen naar buiten)`,['Geen',...Object.keys(wallMaterials)],name);
const number = (v,d=1) => v.toLocaleString('nl-NL',{maximumFractionDigits:d});
const liquid = '#126899';
const vapor = '#386c73';

function draw(p,r,t,view) {
  if (!r.layers.length) return text('Kies minstens één materiaallaag.',320,181);
  const layerWidths = r.layers.map(layer=>Math.max(32,layer.d*1250));
  const width = layerWidths.reduce((sum,w)=>sum+w,0);
  const boundaries = [40,110,...layerWidths.map((_,i)=>110+420/width*layerWidths.slice(0,i+1).reduce((a,b)=>a+b,0)),600];
  const cols = r.heat.t.map((_,i)=>boundaries[i]);
  if (view.overlay === 'Temperatuur en dampdruk') {
    const tempY = v => 143-(v-2)/31*103;
    const maxP = Math.max(...r.moisture.saturation,1);
    const pressureY = v => 301-v/maxP*103;
    const line = (values,y,stroke,dash='') => `<polyline points="${values.map((v,i)=>cols[i]+','+y(v)).join(' ')}" fill="none" stroke="${stroke}" stroke-width="3" stroke-dasharray="${dash}"/>`;
    return cols.map(x=>`<path d="M${x} 39V302" stroke="#cfdae4"/>`).join('')+
      line(r.heat.t,tempY,orange)+line(r.moisture.saturation,pressureY,'#805427','7 4')+line(r.moisture.pressure,pressureY,vapor)+
      text('Temperatuur (°C)',40,25,'start')+text('Dampdruk (Pa) · streepjes: verzadiging',40,178,'start')+
      r.heat.t.map((v,i)=>r.layers.some((_,k)=>k===i) && cols[i+1]-cols[i]<50 ? '' : text(number(v),cols[i],tempY(v)-9)).join('')+
      r.moisture.condensate.map((rate,i)=>rate>1e-11?`<circle cx="${cols[i]}" cy="${pressureY(r.moisture.pressure[i])}" r="5" fill="${liquid}" stroke="white"/>`:'').join('')+
      text('Binnenlucht',40,332,'start')+text('Buitenlucht',600,332,'end');
  }
  const arrow = (a,b,y,rate,color) => {
    if (Math.abs(rate)<1e-12) return '';
    const from = rate<0 ? b : a, dx = rate<0 ? a-b : b-a;
    return flow(`M${from+dx*.13} ${y} h${dx*.72}`,t*.44,color,2.4);
  };
  const drip = (x,rate,store,outwards) => {
    const away = outwards ? 1 : -1;
    const drainPath = `M${x} 210 V248 h${away*34} v33`;
    const falling = rate>1e-11 && view.flow;
    return `<path d="M${x-25} 211v14h50v-14 M${x} 225V248h${away*34}v33" fill="none" stroke="#435a6d" stroke-width="4"/>`
      + (store>1e-6 ? `<rect x="${x-23}" y="${222-Math.min(10,store*1000)}" width="46" height="${Math.min(10,store*1000)}" fill="#62b4d7"/>` : '')
      + (falling ? repeat(4,i=>`<circle cx="${x}" cy="${142+70*((t*.72+i/4)%1)}" r="3" fill="${liquid}"/>`) : '')
      + (falling && p.afvoer==='Open' && store>1e-6 ? flow(drainPath,t*.52,liquid,2) :
        `<path d="M${x+away*34-6} 281h12" stroke="#435a6d" stroke-width="3"/>`);
  };
  return `<defs><pattern id="wolvocht" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 10L10 0M3 13L13 3" stroke="#ae9368" stroke-opacity=".4"/></pattern></defs>
    <rect x="40" y="95" width="70" height="104" fill="${warmtekleur(r.heat.t[1],2,34)}" opacity=".34"/>
    <rect x="530" y="95" width="70" height="104" fill="${warmtekleur(r.heat.t.at(-2),2,34)}" opacity=".34"/>
    ${r.layers.map((layer,i)=>{
      const x=cols[i+1], w=cols[i+2]-x;
      return `<rect x="${x}" y="91" width="${w}" height="112" fill="${layer.color}" stroke="#536779" stroke-width="1.5"/>`
        +(layer.name==='Steenwol'?`<rect x="${x}" y="91" width="${w}" height="112" fill="url(#wolvocht)"/>`:'')
        +text(i+1,x+w/2,112);
    }).join('')}
    ${label('Binnenlaag',31,69,76,103)}${label('Buitenlaag',606,69,563,103,'end')}
    ${view.flow ? r.heat.flux.map((rate,i)=>arrow(cols[i],cols[i+1],134,rate,orange)).join('')+
      r.moisture.flux.map((rate,i)=>arrow(cols[i],cols[i+1],166,rate,vapor)).join('') : ''}
    ${r.moisture.condensate.slice(2,-2).map((rate,i)=>rate>1e-11 ?
       `<path d="M${cols[i+2]} 169v22" stroke="${liquid}" stroke-width="5" stroke-dasharray="3 4"/>`:'').join('')}
    ${drip(110,r.ends[0],r.retained[0],false)}${drip(530,r.ends[1],r.retained[1],true)}
    ${text('Warmte (oranje) · waterdamp (groen) · condens (blauw)',320,314)}
    ${text(`Afvoer ${p.afvoer.toLowerCase()} · ${number(r.seconds/60)} min`,320,341)}`;
}

export const wandvocht = {
  id:'wandvocht',title:'Warmte, waterdamp en condens in een wand',
  summary:'Wissel materiaallagen om. Zie waar damp condenseert en volg het water naar de afvoer.',
  inputs:[R('binnen','Binnenlucht','°C',24,8,33),R('buiten','Buitenlucht','°C',4,2,30),
    R('rvbinnen','Relatieve vochtigheid binnen','%',84,20,99),R('rvbuiten','Relatieve vochtigheid buiten','%',75,20,99),
    R('hbinnen','Warmteoverdracht grenslaag binnen','W/(m² K)',7.5,2,15,.5),
    R('hbuiten','Warmteoverdracht grenslaag buiten','W/(m² K)',20,4,30,.5),
    layers('laag1','Pleister'),layers('laag2','Baksteen'),layers('laag3','Luchtspouw'),layers('laag4','Geen'),layers('laag5','Geen'),
    C('afvoer','Condensafvoer',['Open','Dicht'])],
  overlays:['Wanddoorsnede','Temperatuur en dampdruk'], resetOnInput:true,
  stapIds: ['wand-grenslagen', 'wand-volgorde', 'wand-condens'],
  steps:[['Grenslagen langs de wand','Bij de wand is een dunne luchtlaag. In die laag veranderen luchttemperatuur en dampdruk. Vergelijk binnen en buiten.',.6],
    ['Materiaalvolgorde','Bij dezelfde lagen is de totale droge warmteweerstand gelijk. De temperatuur op de aansluitvlakken kan wel veranderen. Daar verandert ook de kans op condens.',1.4,'Temperatuur en dampdruk',{laag2:'Steenwol',laag3:'Baksteen'}],
    ['Condens en afvoer','Condensatie geeft warmte af aan de wand. Aan een zichtbaar oppervlak loopt een deel van de druppels naar de afvoer. Condens tussen lagen blijft hier op de plek waar het ontstaat.',4,'Wanddoorsnede',{laag1:'Baksteen',laag2:'Geen',laag3:'Geen',rvbinnen:96}]],
  model:(p,t)=>wallClimate(p,Math.min(1800,t*90)),
  speed:(_p,r)=>r.seconds<1800?1:0,
  metrics:(r,p)=>[M('Binnenoppervlak',r.heat.t[1],'°C',2),M('Buitenoppervlak',r.heat.t.at(-2),'°C',2),
    M('Opbouw van binnen naar buiten',r.layers.map(l=>l.name).join(' → ')||'Geen wand'),
    M('Warmte uit de binnenlucht',r.heat.flux[0],'W/m²',2), M('Warmte naar de buitenlucht',r.heat.flux.at(-1),'W/m²',2),
    M('Condens aan de binnenkant',r.ends[0]*3600000,'g/(m² h)',2),M('Condens aan de buitenkant',r.ends[1]*3600000,'g/(m² h)',2),
    M('Condens tussen de lagen',1000*r.storedInside,'g/m²',2), M('Condens aan beide oppervlakken',1000*(r.retained[0]+r.retained[1]),'g/m²',2),
    M('Afgevoerd condenswater',1000*(r.drained[0]+r.drained[1]),'g/m²',2),M('Tijd',r.seconds/60,'min',1)],
  oefenen:{tijd:2,metingen:['Binnenoppervlak','Buitenoppervlak','Warmte uit de binnenlucht','Warmte naar de buitenlucht']},
  questions:bank(`Wat verandert in een luchtgrenslaag bij een koude wand?|De lucht koelt af richting de wand|De wand maakt lucht aan|De dampdruk is altijd nul|De lucht vlak aan de wand neemt de oppervlaktetemperatuur aan.
Wanneer condenseert damp in de wand?|Waar de dampdruk de verzadigingsdruk bereikt en damp aan blijft komen|Bij elke materiaallaag|Alleen aan de buitenkant|Condensatie houdt de dampdruk op de verzadigingsdruk zolang damp wordt toegevoerd.
Wat doet een gesloten afvoer met het condensaat?|Het blijft verzameld bij het oppervlak|Het verdwijnt door de buitenlucht|Het stroomt sneller weg|De condensmassa verlaat de opvang zonder open afvoer niet.
Wat gebeurt met droge warmteweerstand bij dezelfde lagen in andere volgorde?|Die blijft gelijk|Die verdubbelt|Die wordt nul|De droge weerstanden worden opgeteld.
Waarom kunnen de temperaturen op laaggrenzen toch verschuiven?|Elke laag heeft een andere warmteweerstand|De totale dikte verandert|De luchtdruk verdubbelt|Over een laag met meer weerstand is de temperatuursprong groter.
Wat komt bij condensatie vrij?|Latente warmte|Extra waterdamp|Elektrische energie|De overgang naar vloeistof draagt warmte over aan de wand.
Waarom tonen we twee lijnen in het dampdrukprofiel?|Om dampdruk en verzadigingsdruk plaatselijk te vergelijken|Om warm en koud water af te lezen|Om de zonshoogte te vergelijken|Bij samenkomst kan damp overgaan in vloeistof.`)[0],
  draw
};
