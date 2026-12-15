import {bolt, chart, label, repeat, shaft, text} from '../machines/beeld.js';
import {les, choice, range, metric, begrens} from '../productietechniek/les.js';

const slag = 80;
const duur = 9;
const faseMotor = 1.8;
const maxLast = (rpm, spoed) => 1050 / spoed / (1 + rpm / 650);
const stappenPerOmwenteling = 360 / faseMotor;

/** Twee didactische aandrijvingen voor dezelfde slede met schroefspindel. */
export function actuator(p,t){
  const maxSnel = p.rpm * p.spoed / 60;
  const richting = t<4 ? 1 : -1;
  const lokaal = t<4?t:t-4;
  const start = richting===1?10:Math.min(70,10+4*maxSnel);
  const doel = richting===1?70:10;
  const gevraagd = start + richting * Math.min(Math.abs(doel-start),maxSnel*lokaal);
  const capaciteit = maxLast(p.rpm,p.spoed);
  const weg = richting===1 ? gevraagd-10 : (start-10)+(start-gevraagd);
  const stapLengte = p.spoed/stappenPerOmwenteling;
  const pulsen = Math.round(weg/p.spoed*stappenPerOmwenteling);
  let positie, gemist=0, begrensd=false;
  if(p.drive==='Stappenmotor'){
    const elke = p.last<=capaciteit?Infinity:p.last<=1.6*capaciteit?4:2;
    const heen = richting===1?pulsen:Math.round((start-10)/stapLengte);
    const terug = pulsen-heen;
    const gemistHeen = Math.floor(heen/elke);
    gemist = Math.floor(pulsen/elke);
    const gemistTerug = gemist-gemistHeen;
    positie = 10 + (heen-gemistHeen-terug+gemistTerug)*stapLengte;
  } else {
    begrensd = p.last > 1.55 * capaciteit;
    const snel = begrensd ? maxSnel*0.22 : maxSnel*begrens(1.15-p.last/capaciteit*0.25,0.42,1);
    const positieHeen = Math.min(70,10+4*snel);
    positie = richting===1?Math.min(doel,10+lokaal*snel):Math.max(doel,positieHeen-lokaal*snel);
  }
  const rotor = (positie-10)/p.spoed;
  return {gevraagd,positie,afwijking:gevraagd-positie,capaciteit,pulsen,gemist,begrensd,rotor};
}

function metTijd(p,t){
  const tijd=t%duur;
  return {...actuator(p,tijd),tijd};
}

function teken(p,s,t,v){
  if(v.overlay==='Positiegrafiek'){
    const reeks=Array.from({length:91},(_,i)=>actuator(p,i/10));
    return chart('Proeftijd (s)','Positie (mm)',[
      {name:'Gemeten',color:'#b2461e',points:reeks.map((s,i)=>[i/10,s.positie])},
      {name:'Gevraagd',color:'#166581',points:reeks.map((s,i)=>[i/10,s.gevraagd])}
    ],[s.tijd,s.positie],{x:duur,y:slag});
  }
  const x = 170+4.5*s.positie, xDoel=170+4.5*s.gevraagd;
  const rot = (s.rotor%1+1)%1;
  const fase = (s.pulsen%4+4)%4;
  const spoelen = repeat(4,i=>`<rect x="90" y="115" width="17" height="21" rx="3" fill="${p.drive==='Servomotor'||i===fase?'#d18443':'#c6a381'}" stroke="#394f66" transform="rotate(${i*90} 98.5 171)"/>`);
  return `<rect x="138" y="190" width="393" height="111" rx="6" fill="url(#snede)" stroke="#22354a"/>
    <rect x="150" y="199" width="366" height="58" rx="4" fill="#eaf3fb" stroke="#576d81"/>${shaft(122,224,393,16)}
    ${repeat(27,i=>`<path d="M${144+i*13+rot*12} 215l-8 18" stroke="#506980" stroke-width="2"/>`)}
    <rect x="46" y="102" width="105" height="140" rx="23" fill="url(#gietwerk)" stroke="#22354a" stroke-width="2"/>
    <circle cx="98.5" cy="171" r="52" fill="#edf5fa" stroke="#425d76"/>${spoelen}
    <g transform="rotate(${rot*360} 98.5 171)"><circle cx="98.5" cy="171" r="27" fill="url(#staal)" stroke="#22354a"/>
      <path d="M78 171h41" stroke="#b2461e" stroke-width="7"/>${bolt(98.5,171,6)}</g>
    <rect x="${x-25}" y="187" width="50" height="70" rx="7" fill="url(#staal)" stroke="#22354a" stroke-width="2"/>
    <rect x="${x-35}" y="153" width="70" height="35" rx="4" fill="url(#gietwerk)" stroke="#22354a"/>
    ${bolt(x-19,171)}${bolt(x+19,171)}
    <path d="M${xDoel} 282V309" stroke="#b2461e" stroke-width="3"/>
    <path d="M170 296H530" stroke="#425d76" stroke-width="2"/>
    ${repeat(9,i=>`<path d="M${170+i*45} 292v8" stroke="#203950"/>${i%2===0?text(i*10,170+i*45,321):''}`)}
    ${label(p.drive,61,72,93,119)}${label('Slede en moer',410,99,x,150)}
    ${label('Schroefspindel',570,160,511,220,'end')}
    ${text('Merkstreep · gevraagde positie',365,348)}`;
}

export const actuatorModule = les({
  id:'actuator',title:'Stappenmotor, servo en lineaire as',
  summary:'Een schroefspindel maakt van draaien een rechte beweging. Vergelijk stappen zonder terugmelding met een servo.',
  overlays:['Doorsnede','Positiegrafiek'],speed:()=>0.65,
  inputs:[choice('drive','Aandrijving',['Stappenmotor','Servomotor']),range('rpm','Gevraagd toerental','omw/min',300,150,650,25),
    range('spoed','Spoed van de spindel','mm/omw',4,2,10),
    range('last','Tegenkracht op de slede','N',110,0,420,10)],
  model:metTijd,draw:teken,
  metrics:(s,p)=>[metric('Gevraagd',s.gevraagd,'mm'),metric('Meetpositie',s.positie,'mm'),metric('Volgfout',s.afwijking,'mm'),
    metric('Aandrijfstatus',p.drive==='Stappenmotor'?`${s.gemist} gemiste stappen (model)`:s.begrensd?'Krachtbegrenzing actief':'Positie wordt teruggemeld')],
  steps:[
    ['Draaien en verplaatsen','De motor draait de spindel. De moer kan niet meedraaien en schuift langs de schroefdraad. De spoed bepaalt de afstand per omwenteling.',1],
    ['Stappen tellen','Elke opdrachtpuls vraagt één stap. Bij te veel last mist de motor stappen. De aansturing zonder sensor merkt het positieverschil niet op.',2,'Positiegrafiek',{last:310}],
    ['Positie terugmelden','Een encoder meet positie. De servo blijft tegensturen bij een volgfout zolang er kracht beschikbaar is. Onderzoek bij welke last het verschil zichtbaar blijft.',3,'Positiegrafiek',{drive:'Servomotor',last:200}],
  ],
},`
Wat zet de draaiing om in rechte beweging?|Spindel en moer|De behuizing|De positieaanduiding|De moer kan niet meedraaien en wordt langs de schroef verplaatst.
Wat vertelt de spoed?|Hoe ver de moer per omwenteling verschuift|Hoeveel spoelen er zijn|Hoe zwaar de slede is|De spoed is een lengte per volle omwenteling.
Wat gebruikt de servo als terugmelding?|De gemeten positie|Alleen het aantal verstuurde pulsen|Alleen de voedingsspanning|De regelaar vergelijkt de gemeten en gevraagde positie.
Waaraan herken je gemiste stappen?|Een verschil tussen meetpositie en gevraagde positie|Een grotere spoed|Een omkering van de draairichting|De rotor heeft niet elke gevraagde stap uitgevoerd.
Wat doet een grotere spoed bij gelijk toerental?|De gevraagde lineaire snelheid stijgt|De snelheid daalt|De slede staat stil|Elke omwenteling geeft meer verplaatsing.
Wat gebeurt er bij te hoge tegenkracht bij de servo?|Er blijft een volgfout tijdens de beweging|De terugmelding verdwijnt altijd|De motor levert onbeperkt kracht|Het beschikbare koppel begrenst hoe snel de slede de opdracht volgt.
Hoe ver schuift een spindel van 4 mm per omwenteling in 8 omwentelingen?|#32|mm|0.1|Vermenigvuldig spoed en aantal omwentelingen.
`);
