import {bank, button, fmt, readings, select, svg} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {tijdproef} from '../mechatronica/tijdproef.js';
import {circuit, faults} from './elektronica-model.js';

const labels=['Normaal','Diode onderbroken','Diode kortgesloten','Transistor onderbroken','Transistor kortgesloten','Capaciteit te klein','Condensator lekt'];
function mount(ctx) {
  let fault='geen', rows=circuit(), tap='condensator', index=0;
  const image=svg(ctx.stage,'Meetkring met diode, condensator en transistorschakelaar','0 0 480 196');
  const graph=chart(ctx.plots,'Tweekanaalsoscilloscoop',[
    {key:'command',label:'CH1 · Stuurpuls'},{key:'probe',label:'CH2 · Meetpunt'}
  ],{yLabel:'V'});
  const faultSelect=select(ctx.controls,'Proefopstelling',faults.map((fault,i)=>[fault,labels[i]]),fault,v=>{
    fault=v;
    rows=circuit(v);
    player.reset();
  });
  ctx.controls.append(button('Herstel de kring',()=>{
    faultSelect.value='geen';
    fault='geen';
    rows=circuit();
    player.reset();
  }));
  function plot(){
    graph(rows.map(row=>({...row,probe:tap==='diode'?row.forward:tap==='transistor'?(row.transistor?0:row.voltage):row.voltage})),[0,5.2],rows[index*3].x);
  }
  select(ctx.controls,'Meetpunt kanaal 2',[
    ['diode','Spanning over de diode'],['condensator','Spanning over de condensator'],['transistor','Spanning tussen collector en emitter']
  ],tap,v=>{tap=v;plot();});
  const player=tijdproef(ctx,()=>100,i=>{
    index=i;
    const row=rows[index*3];
    const diodeWire='M49 58H101 M127 58H153 M205 58H278';
    const branch='M278 58H380V82 M380 100V129 M380 152V171H49V58';
    const capacitor='M278 58V106 M278 125V171';
    const transistorVoltage=row.transistor?0:row.voltage;
    image.innerHTML=`
      <g fill="none" stroke="#334155" stroke-width="2.6">
        <path d="${diodeWire} ${branch} ${capacitor} M101 47V69L123 58Z M127 47V69
        M153 58l7-9 7 18 7-18 7 18 7-18 7 18 10-9 M263 106H293 M263 125H293
        M380 82l-6 3 12 4-12 4 12 4-6 3
        M367 125V155 M367 137L380 129 M367 146L380 152 M367 142H338"/>
        <circle cx="49" cy="107" r="13" fill="white"/>
        <path d="M43 103h12m-6-6v12m-6 6h12"/>
      </g>
      <path d="${diodeWire}" fill="none" stroke="var(--vak)" stroke-width="3" stroke-dasharray="4 7" opacity="${Math.min(1,row.incoming*600)}" stroke-dashoffset="${-row.x*160}"/>
      <path d="${branch}" fill="none" stroke="#995c16" stroke-width="3" stroke-dasharray="4 7" opacity="${Math.min(1,row.outgoing*400)}" stroke-dashoffset="${-row.x*220}"/>
      <path d="M265 115h${Math.max(0,26*row.voltage/5)}" stroke="var(--vak)" stroke-width="5"/>
      <circle cx="278" cy="58" r="5" fill="#334155"/><circle cx="278" cy="171" r="5" fill="#334155"/>
      <text x="84" y="34">Diode</text><text x="150" y="34">1 kΩ</text><text x="9" y="86">5 V</text>
      <text x="161" y="118">Condensator</text><text x="396" y="98">220 Ω</text><text x="337" y="120">NPN</text>
      <text x="246" y="154">CH1</text><path d="M276 149L336 142" stroke="var(--vak)" stroke-width="2" stroke-dasharray="3 4"/>
      <text x="170" y="190">Gemeenschappelijke 0 V</text>`;
    plot();
    readings(ctx.meter,[['Tijd',fmt(row.x*1000,0)+' ms'],['Stuurpuls',fmt(row.command,1)+' V'],
      ['Diode',fmt(row.forward,2)+' V'],['Condensator',fmt(row.voltage,2)+' V'],['Collector-emitter',fmt(transistorVoltage,2)+' V'],
      ['Laadstroom uit voeding',fmt(row.incoming*1000,2)+' mA'],['Stroom door NPN-tak',fmt(row.outgoing*1000,2)+' mA']]);
  },14);
  return {...player,explain:i=>player.show(i ? 54 : 26)};
}

export const elektronica={
  id:'elektronica',title:'Diode, transistor en condensator',summary:'Zoek de oorzaak van een verkeerde laad- of ontlaadcurve met twee scopekanalen.',mount,
  stapIds:['diag-elektronica-laden','diag-elektronica-ontladen'],
  steps:[['Meet het opladen','Zonder stuurpuls laadt de bron de condensator via de diode en de serieweerstand. Op kanaal 2 zie je de spanning stijgen.'],
    ['Vergelijk met de stuurpuls','Bij een hoge stuurpuls sluit de NPN-tak. Via de weerstand van 220 Ω loopt ontlaadstroom terwijl de voeding aangesloten blijft.']],
  questions:bank(`
Wat meet je over een onderbroken diode vóór de stuurpuls? | Bijna 5 V | Bijna 0 V | De stuurpuls | Zonder laadstroom blijft de condensator hier leeg. De spanning staat over de onderbreking.
Welke meting wijst op een kortgesloten diode bij normaal opladen? | Bijna 0 V over de diode | 5 V over de diode | Een afwezige stuurpuls | De gebruikelijke doorlaatspanningsval is bij kortsluiting weg.
De stuurpuls is normaal, maar de spanning van de condensator daalt niet tijdens de puls. Wat past daarbij? | Transistor onderbroken | Condensator lek | Diode kortgesloten | De stuurpuls bereikt de schakelaar, maar de ontlaadtak geleidt niet.
De ontlaadtak voert stroom terwijl CH1 nul is. Welke fout past? | Transistor kortgesloten | Diode onderbroken | Kleinere capaciteit | De ontlaadtak is permanent actief ondanks de lage stuurspanning.
De condensator bereikt bijna dezelfde eindspanning maar veel sneller. Welke fout past? | Te kleine capaciteit | Lek in de condensator | Onderbroken transistor | Bij dezelfde serieweerstand geeft minder capaciteit een kortere tijdconstante.
De condensatorspanning blijft vóór de puls lager en er loopt blijvend laadstroom. Welke fout past? | Lekkende condensator | Kortgesloten diode | Open diode | De lekweerstand trekt blijvend stroom, waardoor ook blijvend spanning over de serieweerstand valt.`)
};
export const elektronicaHulp={
  'diag-elektronica-laden':{snap:'Volg de spanning van de condensator. Bij het laden wordt het verschil met de beschikbare voedingsspanning kleiner. Daardoor neemt de laadstroom af.'},
  'diag-elektronica-ontladen':{snap:'Leg met de tijdbalk kanaal 1 en kanaal 2 naast elkaar. Een hoge stuurpuls hoort samen te vallen met een dalende condensatorspanning wanneer de NPN-tak goed werkt.'}
};
