import {les, choice, range, metric} from '../productietechniek/les.js';
import {bolt, chart, flow, label, motor, pipe, repeat, shaft, text} from '../machines/beeld.js';
import {brayton} from './model.js';

export function warmteKracht(p){
  const gas=brayton({ambient:15,hot:1150,flow:1,ratio:p.ratio,cycle:'Werkelijk'});
  const input=p.last*0.8;
  const electric=input*gas.efficiency*0.96;
  const uitlaat=gas.temperatures[3]-273.15;
  const retour=p.retour;
  const warmteCap=(input-electric)*0.82*Math.max(0,1-(retour-25)/(uitlaat-25));
  const overdracht=p.wisselaar==='Vervuild'?0.50:0.91;
  const heat=Math.min(p.vraag,warmteCap*overdracht);
  const geabsorbeerd=heat/(warmteCap||1);
  const afgevoerd=input-electric-heat;
  return {input,electric,heat,afgevoerd,uitlaat,retour,gasNa:uitlaat-(uitlaat-retour)*geabsorbeerd,
    efficiency:(electric+heat)/input,warmteCap};
}

function teken(p,s,t,v){
  if(v.overlay==='Vermogensgrafiek'){
    const punten=Array.from({length:31},(_,i)=>({x:i*2,...warmteKracht({...p,vraag:i*2})}));
    return chart('Warmtevraag (MW)','Vermogen (MW)',[
      {name:'Elektriciteit',color:'#166889',points:punten.map(a=>[a.x,a.electric])},
      {name:'Nuttige warmte',color:'#ad461e',points:punten.map(a=>[a.x,a.heat])},
      {name:'Afvoer en verlies',color:'#506278',points:punten.map(a=>[a.x,a.afgevoerd])}
    ],[p.vraag,s.heat],{x:60});
  }
  const rotor=(x,y,n,hoek)=>`<g transform="translate(${x} ${y}) rotate(${hoek})"><circle r="35" fill="url(#gietwerk)" stroke="#22354a"/>
    ${repeat(n,i=>`<path d="M4 -7Q16 -18 15 -31L7 -33L-3 -8Z" fill="url(#staal)" stroke="#22354a" transform="rotate(${i*360/n})"/>`)}
    ${bolt(0,0,9)}</g>`;
  const slang=[[612,140],[448,140],[448,164],[528,164],[528,188],[448,188],[448,212],[528,212],[528,236],[448,236],[448,260],[612,260]];
  const pad=slang.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(''), loopt=s.input>0;
  return `<linearGradient id="gaskoelt" x1="0" x2="0" y1="1" y2="0"><stop stop-color="#f0a070"/><stop offset="1" stop-color="${s.heat>0?'#f3e6d8':'#f0a070'}"/></linearGradient>
    <rect x="61" y="106" width="272" height="128" rx="19" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>
    ${pipe('M36 172H130',28,'#dcf0f9')}${pipe('M130 172H205',28,'#a9dce9')}${pipe('M292 172V268H400',28,'#f0a070')}${pipe('M205 172H292',28,'#ffc59b')}
    ${shaft(86,172,270,14)}${rotor(126,172,8,t*270)}${rotor(292,172,10,t*270)}
    <rect x="173" y="140" width="63" height="64" rx="13" fill="url(#heet)" stroke="#874830"/>
    <path d="M201 187l-10 -10 14 -25 2 17 10 -6 6 16 -9 8Z" fill="#ad461e"/>
    ${motor(345,122,72)}
    <path d="M400 253 V283 H410 Q412 298 430 298 H548 V118 L508 92 V44 H468 V92 L428 118 V253Z" fill="url(#gaskoelt)" stroke="#30495d" stroke-width="5" stroke-linejoin="round"/>
    <path d="M400 256 V280" stroke="#f0a070" stroke-width="7"/><path d="M470 44H506" stroke="#fff" stroke-width="7"/>
    ${v.flow&&loopt?[438,488,538].map(x=>flow(`M${x} 292 V122 L${488+(x-488)*.24} 92 V${x===488?46:58}`,t,'#ad461e',2.5)).join(''):''}
    ${pipe(pad,11,'#bfe6f1')}
    ${p.wisselaar==='Vervuild'?repeat(5,i=>repeat(5,k=>`<circle cx="${458+k*15}" cy="${133+i*24}" r="4.5" fill="#6f5434"/>`)):''}
    ${v.flow&&loopt?flow('M32 164H88',t,'#146481',3)+flow('M150 164H172',t,'#146481',3)+flow('M238 164H262',t,'#ad461e',3)+flow('M292 212V268H424',t,'#ad461e',3):''}
    ${v.flow&&s.heat>0?flow(pad,t,'#146481',2):''}
    ${label('Compressor',64,84,120,139)}${label('Verbranding',163,62,207,142)}
    ${label('Turbine',268,84,290,137)}${label('Generator',342,56,380,124)}${label('Lucht',12,130,46,166)}
    ${label('Rookgas naar schoorsteen',632,30,490,66,'end')}${label('Warmtewisselaar',430,334,470,290)}
    ${text('Koud',628,106,'end')}${text('water in',628,124,'end')}${text('Warm',628,288,'end')}${text('water uit',628,306,'end')}
    ${text(`Rookgas ${Math.round(s.uitlaat)} → ${Math.round(s.gasNa)} °C`,192,334)}`;
}

export const wkkModule=les({
  id:'wkk',title:'Warmte-krachtkoppeling',
  summary:'De turbine levert elektriciteit. Met een warmtewisselaar verwarmt het rookgas ook een waterkring.',
  overlays:['Doorsnede','Vermogensgrafiek'],
  inputs:[range('last','Belasting van de turbine','%',70,20,100,5),range('ratio','Drukverhouding','',9,3,18,0.5),
    range('vraag','Warmtevraag','MW',24,0,60,2),range('retour','Retourtemperatuur','°C',45,25,90,5),
    choice('wisselaar','Warmtewisselaar',['Schoon','Vervuild'])],
  model:warmteKracht,draw:teken,speed:p=>p.last/100,
  metrics:s=>[metric('Brandstofvermogen',s.input,'MW'),metric('Elektriciteit',s.electric,'MW'),
    metric('Afgenomen warmte',s.heat,'MW'),metric('Afvoer en verlies',s.afgevoerd,'MW'),
    metric('Totaal nuttig rendement',100*s.efficiency,'%'),metric('Rookgastemperatuur na wisselaar',s.gasNa,'°C',0)],
  stapIds:['wkk-elektriciteit','wkk-warmte','wkk-onderzoek'],
  steps:[
    ['Elektriciteit','Hete gassen drijven een turbine aan. De generator maakt van het overblijvende asvermogen elektriciteit.',0.2],
    ['Bruikbare warmte','Rookgas geeft warmte af aan water dat in een apart kanaal stroomt. Het water neemt alleen de gevraagde warmte op binnen de capaciteit van de wisselaar.',0.5],
    ['Onderzoek het rendement','Vergroot de warmtevraag. Zoek waar de warmtelijn afvlakt. Herhaal met een vervuilde wisselaar en vergelijk het verlies.',0.8,'Vermogensgrafiek',{wisselaar:'Vervuild'}]
  ],
},`
Waar ontstaat de elektriciteit?|In de generator|In het retourwater|In de schoorsteen|De generator gebruikt het vermogen van de turbineas.
Wat verwarmt het retourwater?|Rookgas via een warmtewisselaar|Elektrische bedrading|Mengsel van rookgas en retourwater|In de wisselaar stromen beide media in aparte kanalen.
Wat kun je nuttig gebruiken bij warmtekrachtkoppeling?|Elektriciteit en warmte|Alleen elektriciteit|Alleen afgevoerd rookgas|Bij voldoende warmtevraag worden beide producten gebruikt.
Wat gebeurt er als de warmtevraag nul wordt?|De nuttige warmteafname is nul|De warmtewisselaar levert meer|Het elektrische vermogen verdubbelt|In dit model blijft de turbine op ingestelde last draaien.
Waarom vlakt de warmtelijn af bij grote vraag?|De beschikbare warmteoverdracht begrenst de afname|De generator levert geen elektriciteit meer|Het retourwater wordt altijd ijs|De wisselaar kan maar een deel van het warmtedebiet overdragen.
Wat merk je bij vervuiling van de warmtewisselaar?|Rookgas blijft warmer bij hoge vraag|Het netto elektrische vermogen verdubbelt|Er is geen brandstof meer nodig|De afgenomen warmte daalt, zodat meer warmte in het rookgas blijft.
Bereken de afvoer en verliezen bij 50 MW brandstof, 15 MW elektriciteit en 20 MW nuttige warmte.|#15|MW|0.1|50 − 15 − 20 = 15 MW.
Waarom heeft een lage retourtemperatuur in dit model voordeel?|Het rookgas kan meer warmte afgeven aan het water|De generator draait dan sneller|De turbine heeft dan geen brandstof nodig|Hoe kouder het retourwater, hoe groter het temperatuurverschil met het rookgas. Dan kan de wisselaar meer warmte overdragen.
`);
