import '../../gedeeld/uitleghulp.js';
import {bank, fmt, node, range, readings, select, start, svg} from '../mechatronica/lab.js';
import {tijdproef} from '../mechatronica/tijdproef.js';
import {phases, programs, SCAN, sequentie} from './sequentie-model.js';

function mount(ctx) {
  const options={};
  let trace=sequentie(), shownOrder='after', index=0, freeIndex=0, mode='vrij';
  const image=svg(ctx.stage,'Stappen van de PLC en draaiende indexeeras','0 0 480 185');
  const controls=node('div',undefined,{className:'mc-grid'});
  ctx.controls.append(controls);
  const recalculate=()=>{trace=sequentie(options);shownOrder=options.order??'after';player.reset();};
  select(controls,'Volgorde van de stappen',[
    ['after','Indexeer, wacht met TON'],['before','Wacht met TON, indexeer'],['skip','Alleen indexeren']
  ],'after',v=>{options.order=v;recalculate();});
  range(controls,'Pulsen tot volgende stap',1,5,1,3,v=>{options.target=v;recalculate();});
  range(controls,'Wachttijd TON',.1,1,.1,.4,v=>{options.duration=v;recalculate();},'s');
  select(controls,'Opstelling',[['geen','Normaal'],['hek','Hek gaat open'],['encoder','Encoderingang blijft laag']],'geen',v=>{options.fault=v;recalculate();});
  const player=tijdproef(ctx,()=>trace.length-1,step=>{
    index=step;
    const f=trace[index];
    const sequence=programs[shownOrder];
    const span=480/sequence.length;
    image.innerHTML=`
      <path d="M56 31H413" stroke="#64748b" stroke-width="2"/>
      ${sequence.map((step,i)=>`<rect x="${4+i*span}" y="12" width="${span-9}" height="38" rx="4" fill="${step===f.phase?'var(--vak)':'white'}" stroke="var(--vak)"/>
        <text x="${span*(i+.5)}" y="36" text-anchor="middle" fill="${step===f.phase?'white':'currentColor'}">${phases[step]}</text>`).join('')}
      <rect x="163" y="106" width="157" height="55" rx="9" fill="#dbe4ef" stroke="#334155" stroke-width="2"/>
      <circle cx="181" cy="133" r="30" fill="#b9c9dc" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${f.angle} 181 133)">
        <path d="M181 111V155M159 133H203" stroke="white" stroke-width="3"/>
        <path d="M181 111v12" stroke="var(--vak)" stroke-width="6"/>
      </g>
      <path d="M203 109L229 88H311" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>
      <rect x="311" y="76" width="142" height="24" rx="4" fill="white" stroke="#475569"/>
      <text x="382" y="93" text-anchor="middle">Encoder · ${+f.input.pulse}</text>
      <text x="255" y="139" text-anchor="middle">Uitgang Q · ${+f.drive}</text>
      <text x="181" y="180" text-anchor="middle">Indexeeras</text>`;
    readings(ctx.meter,[
      ['Scan / tijd',(f.k+1)+' · '+fmt(f.k*SCAN,1)+' s'],['Fase',['Inlezen','Uitvoeren','Uitgangen schrijven'][f.sub]],
      ['Hek',f.input.guard?'Dicht':'Open'],['Start / reset',+f.input.start+' / '+ +f.input.reset],
      ['Vrijgave',f.released?'Ja':'Nee'],['Stap',phases[f.phase]],['Teller',String(f.pulses)],
      ['TON',fmt(f.timer,1)+' s'],['Uitgang Q',String(+f.drive)]
    ]);
  },15);
  return {...player,mode(tab){
    if(tab===mode)return;
    if(mode==='vrij')freeIndex=index;
    mode=tab;
    if(tab==='vrij'){
      trace=sequentie(options);
      shownOrder=options.order??'after';
      player.show(freeIndex);
    }
  },explain(i){
    trace=sequentie({fault:i?'hek':'geen'});
    shownOrder='after';
    player.show(i?29:9);
  }};
}
const lesson={
  id:'sequentie',title:'Sequentie, teller en interlock',summary:'Stel een functiegrafiek in en volg de PLC van ingangsbeeld tot uitgang.',
  mount,stapIds:['plc-sequentie-scan','plc-sequentie-hek'],
  steps:[['Lees de scan','De PLC leest de ingangen, rekent de actieve stap uit en schrijft de uitgang. De as draait zodra de uitgang is geschreven.'],
    ['Geef afzonderlijk vrij','Bij een open hek vervalt de vrijgave. Na het sluiten moet eerst Reset volgen. Pas een volgende Start mag de as weer laten draaien.']],
  questions:bank(`
Wat leest de PLC bij het begin van de scan? | De ingangen | Alleen de uitgang | De volgende scan | Het ingangsbeeld blijft tijdens de berekening gelijk.
Een encoder blijft drie scans hoog. Hoe vaak telt de teller deze stijgende flank? | Eén keer | Drie keer | Nul keer | Alleen de overgang van laag naar hoog telt mee.
Waardoor gaat Indexeer over naar Wacht op TON? | De streefteller is bereikt | Het hek gaat open | Reset gaat hoog | De teller vormt de transitievoorwaarde.
Wat doet de uitgang na het verwerken van een open hek? | Uit | Aan blijven tot de timer afloopt | Sneller pulsen | De PLC verliest de vrijgave en verlaat de actieve stap.
Wat gebeurt er als je alleen het hek sluit? | De vrijgave blijft weg | De as draait direct | De teller springt op eindwaarde | Voor vrijgeven is een nieuwe Reset nodig en daarna een nieuwe Start.
De uitgang is hoog en de teller blijft nul. Welke controle scheidt een telprobleem van ontbrekende pulsen? | Lees het ingangsbeeld van de encoder | Verkort de TON | Maak de opdracht groter | Een lage ingangswaarde terwijl de as draait wijst naar de encoderketen.`)
};
start([lesson],{hulp:{
  'plc-sequentie-scan':{snap:'Gebruik Volgende tijdstap. Bij Uitvoeren kan de actieve stap veranderen, pas bij Uitgangen schrijven draait de as.'},
  'plc-sequentie-hek':{snap:'Kies Hek gaat open. Vergelijk Start bij 2,2 s met Start bij 2,8 s. Tussen die twee opdrachten staat de reset.'}
}});
