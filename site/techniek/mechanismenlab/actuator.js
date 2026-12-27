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

/** Vertraagd: 12 stappen heen, even wachten, 12 terug. Zo is de volgorde van de spoelen te zien. */
export const TRAAG = {stappen:12, tempo:1.5, wacht:1.5};
export function losseStappen(p,t){
  const {stappen,tempo,wacht}=TRAAG, helft=stappen/tempo+wacht, tijd=t%(2*helft);
  const heen=Math.min(stappen,Math.floor(tijd*tempo)), terug=tijd<helft?0:Math.min(stappen,Math.floor((tijd-helft)*tempo));
  const pulsen=heen+terug, stand=heen-terug, stapLengte=p.spoed/stappenPerOmwenteling, capaciteit=maxLast(p.rpm,p.spoed);
  const elke=p.last<=capaciteit?Infinity:p.last<=1.6*capaciteit?4:2;
  const gemistHeen=Math.floor(heen/elke), gemist=Math.floor(pulsen/elke), gemaakt=heen-gemistHeen-terug+(gemist-gemistHeen);
  return {gevraagd:10+stand*stapLengte,positie:10+gemaakt*stapLengte,afwijking:(stand-gemaakt)*stapLengte,capaciteit,pulsen,gemist,begrensd:false,
    rotor:gemaakt/stappenPerOmwenteling,stand,gemaakt,terug:tijd>=helft,fase:((stand%4)+4)%4,tijd};
}

const isTraag=p=>p.drive==='Stappenmotor'&&p.tempo==='Losse stappen';
function metTijd(p,t){
  if(isTraag(p))return losseStappen(p,t);
  const tijd=t%duur;
  return {...actuator(p,tijd),tijd};
}

// Vooraanzicht: vier polen met tandjes. De tanden van de bekrachtigde pool trekken de rotortanden recht tegenover zich.
export const poolTand = pool => 90*pool+(1.8*pool-90*pool%7.2);
function dichtbij(p,s){
  const [cx,cy]=[196,180], punt=(r,g)=>`${(r*Math.sin(g*Math.PI/180)).toFixed(1)} ${(-r*Math.cos(g*Math.PI/180)).toFixed(1)}`;
  const tanden=repeat(50,i=>{const g=i*7.2;return `M${punt(88,g-1.8)}L${punt(100,g-1.6)}L${punt(100,g+1.6)}L${punt(88,g+1.8)}`;});
  const pool=k=>{
    const aan=k===s.fase, m=poolTand(k), kleur=aan?'#d1702c':'#d9c3ae';
    return `<g data-pool="${k}" data-aan="${aan}"><path d="M${punt(150,90*k-9)}L${punt(116,90*k-9)}L${punt(114,m-25.4)}A114 114 0 0 1 ${punt(114,m+25.4)}L${punt(116,90*k+9)}L${punt(150,90*k+9)}Z" fill="${aan?'#f3c79d':'#c3d0da'}" stroke="#22354a" stroke-width="1.5"/>
      ${repeat(7,i=>{const g=m+(i-3)*7.2;return `<path d="M${punt(115,g-1.8)}L${punt(103,g-1.6)}L${punt(103,g+1.6)}L${punt(115,g+1.8)}Z" fill="${aan?'#f3c79d':'#c3d0da'}" stroke="#22354a"/>`;})}
      <g transform="rotate(${90*k})"><rect x="-27" y="-146" width="54" height="23" rx="5" fill="${kleur}" stroke="#22354a" stroke-width="1.5"/><path d="M-18 -146V-123M-9 -146V-123M0 -146V-123M9 -146V-123M18 -146V-123" stroke="#7a4a26"/></g>
      <text transform="translate(${punt(163,90*k+13)})" text-anchor="middle" dominant-baseline="middle">${k+1}</text></g>`;
  };
  return `<circle cx="${cx}" cy="${cy}" r="154" fill="url(#gietwerk)" stroke="#22354a" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="140" fill="#edf5fa" stroke="#22354a"/>
    <g transform="translate(${cx} ${cy})">${repeat(4,pool)}
    <g data-rotor transform="rotate(${(s.gemaakt*faseMotor).toFixed(2)})"><circle r="89" fill="#d5dee6"/><path d="${tanden}" fill="#8fa3b4" stroke="#22354a"/><circle r="60" fill="url(#staal)" stroke="#22354a"/><path d="M0 -58V-97" stroke="#b2461e" stroke-width="6"/>${bolt(0,0,13)}</g></g>
    ${text(`Spoel ${s.fase+1} staat aan`,384,96,'start')}${text(s.terug?'Terug: 4 → 3 → 2 → 1':'Heen: 1 → 2 → 3 → 4',384,122,'start')}
    ${text(`Opdracht: stap ${s.stand}`,384,162,'start')}${text(`Rotor: stap ${s.gemaakt} · ${(s.gemaakt*faseMotor).toLocaleString('nl-NL',{maximumFractionDigits:1})}°`,384,188,'start')}
    ${text('Eén stap is 1,8°: een kwart',384,228,'start')}${text('van de tandafstand.',384,248,'start')}
    ${text(s.gemist?'Te veel last: de rotor mist stappen.':'Sterk vertraagd',384,288,'start')}`;
}

function teken(p,s,t,v){
  if(v.overlay==='Positiegrafiek'&&!isTraag(p)){
    const reeks=Array.from({length:91},(_,i)=>actuator(p,i/10));
    return chart('Proeftijd (s)','Positie (mm)',[
      {name:'Gemeten',color:'#b2461e',points:reeks.map((s,i)=>[i/10,s.positie])},
      {name:'Gevraagd',color:'#166581',points:reeks.map((s,i)=>[i/10,s.gevraagd])}
    ],[s.tijd,s.positie],{x:duur,y:slag});
  }
  if(isTraag(p))return dichtbij(p,s);
  const servo=p.drive==='Servomotor';
  const x = 170+4.5*s.positie, xDoel=170+4.5*s.gevraagd;
  const rot = (s.rotor%1+1)%1;
  // Servo: het magneetveld draait een kwartslag voor de rotor uit, in de draairichting. Oranje en blauw zijn de twee polen.
  const veld=k=>Math.cos((rot*360+(s.tijd<4?90:-90)-90*k)*Math.PI/180);
  const kleur=k=>{const f=servo?veld(k):.45,doel=f>=0?[209,112,44]:[50,120,165];return `rgb(${[226,220,214].map((c,i)=>Math.round(c+(doel[i]-c)*Math.abs(f))).join(' ')})`;};
  const spoelen = repeat(4,i=>`<rect x="90" y="115" width="17" height="21" rx="3" fill="${kleur(i)}" stroke="#394f66" transform="rotate(${i*90} 98.5 171)"/>`);
  const encoder=servo?`<g transform="translate(562 224)"><path d="M-46 0H0" stroke="#657d92" stroke-width="13"/><circle r="37" fill="#eef4f8" stroke="#22354a" stroke-width="2"/>
      <g transform="rotate(${rot*360})">${repeat(16,i=>`<path d="M-3 -34H3L2 -24H-2Z" fill="#22354a" transform="rotate(${i*22.5})"/>`)}${bolt(0,0,8)}</g><rect x="-9" y="-46" width="18" height="24" rx="3" fill="#247652" stroke="#22354a"/></g>`:'';
  return `<rect x="138" y="190" width="393" height="111" rx="6" fill="url(#snede)" stroke="#22354a"/>
    <rect x="150" y="199" width="366" height="58" rx="4" fill="#eaf3fb" stroke="#576d81"/>${encoder}${shaft(122,224,393,16)}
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
    ${servo?label('Encoder meet de draaiing',628,130,562,186,'end')+label('Schroefspindel',215,130,250,220):label('Schroefspindel',570,160,511,220,'end')}
    ${text(servo?'Merkstreep · gevraagde positie':'Merkstreep · gevraagde positie. Kies Losse stappen om de spoelen te volgen.',servo?365:320,348)}`;
}

export const actuatorModule = les({
  id:'actuator',title:'Stappenmotor, servo en lineaire as',
  summary:'Een schroefspindel maakt van draaien een rechte beweging. Vergelijk stappen zonder terugmelding met een servo.',
  overlays:['Doorsnede','Positiegrafiek'],speed:p=>isTraag(p)?1:0.65,
  options:(veld,p)=>veld.id==='tempo'&&p.drive==='Servomotor'?['Normaal']:veld.values,
  change:(p,id)=>{if(id!=='drive')return false;if(p.drive==='Servomotor')p.tempo='Normaal';return true;},
  inputs:[choice('drive','Aandrijving',['Stappenmotor','Servomotor']),choice('tempo','Weergave',['Normaal','Losse stappen']),range('rpm','Gevraagd toerental','omw/min',300,150,650,25),
    range('spoed','Spoed van de spindel','mm/omw',4,2,10),
    range('last','Tegenkracht op de slede','N',110,0,420,10)],
  model:metTijd,draw:teken,
  metrics:(s,p)=>[metric('Gevraagd',s.gevraagd,'mm'),metric('Meetpositie',s.positie,'mm'),metric('Volgfout',s.afwijking,'mm'),
    metric('Aandrijfstatus',p.drive==='Stappenmotor'?`${s.gemist} gemiste stappen (model)`:s.begrensd?'Krachtbegrenzing actief':'Positie wordt teruggemeld')],
  stapIds:['spindel','stappen-tellen','spoelen','terugmelden'],
  steps:[
    ['Draaien en verplaatsen','De motor draait de spindel. De moer kan niet meedraaien en schuift langs de schroefdraad. De spoed bepaalt de afstand per omwenteling.',1],
    ['Stappen tellen','Elke opdrachtpuls vraagt één stap. Bij te veel last mist de motor stappen. De aansturing zonder sensor merkt het positieverschil niet op.',2,'Positiegrafiek',{tempo:'Normaal',last:310}],
    ['Volgorde van de spoelen','Steeds staat één spoel aan. Die trekt de dichtstbijzijnde rotortanden recht. Gaan de spoelen in omgekeerde volgorde aan, dan draait de motor terug.',2,'Doorsnede',{drive:'Stappenmotor',tempo:'Losse stappen',last:110}],
    ['Positie terugmelden','Een encoder meet positie. De servo blijft tegensturen bij een volgfout zolang er kracht beschikbaar is. Onderzoek bij welke last het verschil zichtbaar blijft.',3,'Positiegrafiek',{drive:'Servomotor',tempo:'Normaal',last:200}],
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
