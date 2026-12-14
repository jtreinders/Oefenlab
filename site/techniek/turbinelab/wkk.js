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
  return `<rect x="61" y="106" width="317" height="128" rx="19" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>
    ${pipe('M78 164H398V215H459',28,'#ffe0bd')}
    ${shaft(86,174,257,17)}${rotor(126,172,8,t*270)}${rotor(292,172,10,t*270)}
    <rect x="173" y="136" width="63" height="53" rx="13" fill="url(#heet)" stroke="#874830"/>
    <path d="M201 175l-10 -10 14 -25 2 17 10 -6 6 16 -9 8Z" fill="#ad461e"/>
    ${motor(330,125,94)}
    ${pipe('M406 212H466V136H539V81',26,'#ffe0bd')}
    <rect x="431" y="155" width="133" height="99" rx="10" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>
    ${pipe('M612 234H456V222H546V190H453V173H612',11,'url(#water)')}
    ${p.wisselaar==='Vervuild'?repeat(7,i=>`<circle cx="${450+i*15}" cy="${193+i%2*10}" r="6" fill="#91744a"/>`):''}
    ${v.flow?flow('M60 164H396V214H451',t,'#ad461e',3):''}
    ${v.flow&&s.heat>0?flow('M605 234H459V221H545V188H457V172H596',t,'#146481',2):''}
    ${label('Compressor',88,90,120,139)}${label('Verbranding',179,70,207,138)}
    ${label('Turbine',275,96,290,137)}${label('Generator',372,67,374,130)}
    ${label('Rookgas naar schoorsteen',583,56,539,92,'end')}${label('Warmtewisselaar',494,281,493,235)}
    ${text('Warm water naar afnemer',520,145)}${text('Koeler retourwater',492,315)}
    ${text(`Rookgas ${Math.round(s.uitlaat)} → ${Math.round(s.gasNa)} °C`,192,284)}`;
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
