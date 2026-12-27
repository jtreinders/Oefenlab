import {chart, label, repeat, shaft, text} from '../machines/beeld.js';
import {BALLEN, KOOI} from './model.js';
import {les, choice, range, metric, begrens} from '../productietechniek/les.js';

const grens=4.5;
const horizon=1500;
const faseUur=60;

function slijtage(p,uur){
  const factoren=(p.last/1000)**1.35 * (p.smering==='Onvoldoende'?1.65:1) *
    (p.uitlijning==='Scheef'?1.45:1);
  return 0.8 + (0.6+0.0016*uur)*uur/horizon*factoren+(p.uitlijning==='Scheef'?0.55:0);
}
const meetpunt=(p,uur)=>slijtage(p,uur) + 0.11*Math.sin(uur/19)+0.06*Math.cos(uur/33);

export function prognose(metingen){
  if(metingen.length<3)return null;
  const n=metingen.length;
  const gemiddeldeX=metingen.reduce((som,[x])=>som+x,0)/n;
  const gemiddeldeY=metingen.reduce((som,[,y])=>som+y,0)/n;
  const teller=metingen.reduce((som,[x,y])=>som+(x-gemiddeldeX)*(y-gemiddeldeY),0);
  const noemer=metingen.reduce((som,[x])=>som+(x-gemiddeldeX)**2,0);
  const helling=teller/noemer;
  if(!(helling>0))return null;
  const intercept=gemiddeldeY-helling*gemiddeldeX;
  return {helling,intercept,grensUur:(grens-intercept)/helling};
}

function meetGeschiedenis(p,uur){
  const metingen=Array.from({length:Math.floor(uur/p.interval)+1},(_,i)=>[i*p.interval,meetpunt(p,i*p.interval)]);
  return {metingen,verwachting:prognose(metingen.slice(-6))};
}

export function conditie(p,t){
  const uur=(t*faseUur)%(horizon+180);
  const {metingen,verwachting}=meetGeschiedenis(p,uur);
  const signaal=slijtage(p,uur);
  const alarm=metingen.find(([,waarde])=>waarde>=grens);
  const wiskundigAlarm=Math.max(0,verwachting?.grensUur-uur);
  const slijtageVak=begrens((signaal-0.8)/6);
  return {uur,metingen,verwachting,signaal,alarm,slijtageVak,wiskundigAlarm,grens};
}

function teken(p,s,t,v){
  if(v.overlay==='Meetreeks en prognose'){
    const laatste=s.metingen.at(-1),fit=s.verwachting;
    const eind=fit?Math.max(laatste[0],Math.min(horizon,fit.grensUur)):0;
    const reeksen=[
      {name:'Meetpunten',color:'#166889',points:s.metingen},
      {name:'Voorbeeldgrens',color:'#b2461e',points:[[0,grens],[horizon+180,grens]]}
    ];
    if(fit&&eind>laatste[0])reeksen.push({name:'Extrapolatie',color:'#4c5467',
      points:[[laatste[0],fit.intercept+fit.helling*laatste[0]],[eind,fit.intercept+fit.helling*eind]]});
    return chart('Bedrijfsuren','Trilsnelheid (mm/s)',reeksen,laatste,{x:horizon+180});
  }
  const beweging = Math.sin(t*90)*Math.min(4,s.signaal-0.6);
  const hoek= t*190; // vertraagde rotatie voor de doorsnede
  const fout=p.uitlijning==='Scheef'?8:0;
  return `<path d="M75 186H571" stroke="#7990a3" stroke-dasharray="6 4"/>
    <rect x="69" y="278" width="510" height="23" rx="4" fill="url(#snede)" stroke="#22354a"/>
    <rect x="98" y="137" width="134" height="142" rx="12" fill="url(#gietwerk)" stroke="#22354a"/>
    ${repeat(6,i=>lijnVoorMotor(108,150+i*19))}
    <g transform="translate(0 ${beweging})">${shaft(203,186,308,19)}
      <g transform="rotate(${fout} 360 186)">${shaft(348,186,161,19)}</g>
      <rect x="294" y="165" width="51" height="42" rx="5" fill="url(#koper)" stroke="#22354a"/>
    </g>
    ${openLager(hoek, s.slijtageVak, beweging)}
    <rect x="422" y="237" width="58" height="41" rx="4" fill="url(#snede)" stroke="#22354a"/>
    <rect x="439" y="${110+beweging}" width="23" height="24" rx="4" fill="#166889" stroke="#22354a"/>
    <path d="M450 ${110+beweging}V79H565" fill="none" stroke="#166889" stroke-width="3"/>
    ${label('Motor',104,103,116,140)}${label('Koppeling',291,111,316,166)}
    ${label('Trillingssensor',569,65,461,118,'end')}${label('Lager',622,232,494,203,'end')}${s.slijtageVak>.02?label('Slijtage',622,142,458,150,'end'):''}
    ${text(s.alarm?'Een meetpunt ligt boven de voorbeeldgrens':'Vergelijk de meetreeks met de voorbeeldgrens.',320,338)}`;
}
// Hetzelfde open lager als bij Kogellager en smering, kleiner en van voren getekend. De buitenring zit vast in het huis.
// De slijtage zit bovenin de loopbaan van de buitenring en wordt met de bedrijfsuren breder en dieper.
function openLager(hoek, mate, dy) {
  const w=4+mate*13, d=1.5+mate*4.5;
  return `<g transform="translate(451 ${186+dy})"><circle r="53" fill="url(#gietwerk)" stroke="#22354a" stroke-width="2"/><circle r="45" fill="url(#staal)" stroke="#22354a" stroke-width="1.5"/>
    <circle r="37" fill="#eaf3fb" stroke="#526982" stroke-width="1.5"/><circle r="30" fill="none" stroke="#c39a3f" stroke-width="4"/>
    <circle r="23" fill="url(#staal)" stroke="#22354a" stroke-width="1.5"/><circle r="16" fill="url(#gietwerk)" stroke="#22354a"/><path d="M0 0V-13" stroke="#22354a" stroke-width="4" transform="rotate(${hoek})"/>
    ${mate>.02?`<path data-slijtage d="M${-w} -36Q0 ${-37-2*d} ${w} -36Z" fill="#b2461e" stroke="#7c2d12"/>`:''}
    ${repeat(BALLEN,i=>`<circle cy="-30" r="6.6" fill="url(#staal)" stroke="#22354a" stroke-width="1.5" transform="rotate(${hoek*KOOI+i*360/BALLEN})"/>`)}</g>`;
}
const lijnVoorMotor=(x,y)=>`<path d="M${x} ${y}h108" stroke="#7390a1" stroke-width="3"/>`;

export const conditieModule=les({
  id:'conditie',title:'Lagerconditie en voorspellend onderhoud',
  summary:'Volg de trillingsmetingen in bedrijfsuren. Schat wanneer een lager de ingestelde onderhoudsgrens bereikt.',
  overlays:['Doorsnede','Meetreeks en prognose'],model:conditie,draw:teken,speed:()=>1,
  inputs:[range('last','Radiale belasting','N',1100,600,1700,50),range('interval','Meetinterval','uur',120,40,300,20),
    choice('smering','Smering',['Op peil','Onvoldoende']),choice('uitlijning','Asuitlijning',['Recht','Scheef'])],
  metrics:s=>[metric('Bedrijfsuren',s.uur,'uur',0),metric('Laatste meting',s.metingen.at(-1)[1],'mm/s',2),
    metric('Voorspelde tijd tot voorbeeldgrens',s.verwachting&&Number.isFinite(s.wiskundigAlarm)?s.wiskundigAlarm:'Meer meetpunten nodig',s.verwachting?'uur':'',0),
    metric('Eerste overschrijding in metingen',s.alarm?s.alarm[0]:'Nog geen',s.alarm?'uur':'',0)],
  stapIds:['referentiemeting','meettrend','meetinterval'],
  steps:[
    ['Referentiemeting','Een sensor op het lagerhuis meet de beweging. Gebruik vaste meetomstandigheden om een verandering in de tijd te herkennen.',0],
    ['Meettrend','Na drie metingen schat de werkwijze een rechte trendlijn uit maximaal zes recente punten. Het snijpunt met de grens is een schatting.',12,'Meetreeks en prognose'],
    ['Onderzoek het meetinterval','Vergelijk een interval van 60 en 300 uur bij onvoldoende smering. Hoeveel later verschijnt de eerste aanwijzing? Waarom komt de voorspelling niet altijd precies uit?',20,'Meetreeks en prognose',{smering:'Onvoldoende'}],
  ],
},`
Waar zit de virtuele trillingssensor?|Op het lagerhuis|Op de draaiende binnenring|In de olietank|De sensor meet vanaf de vaste behuizing.
Wat heb je voor een trend nodig?|Een reeks metingen in de tijd|Alleen het laatste getal|De kleur van een plaat|Een enkele meting geeft geen verloop.
Wat doet een korter meetinterval?|Er komen vaker meetpunten|De as wordt rechter|De olie wordt vanzelf aangevuld|Metingen veranderen het lager in deze proef niet.
Waarom kan de lineaire schatting afwijken?|De slijtage kan versnellen|De sensor brengt het lager tot stilstand|Elke meting maakt het lager nieuw|Een rechte lijn gebruikt alleen recente meetpunten.
Welke storing verhoogt hier direct de trilling?|Scheve uitlijning|Een kortere meetpauze|Een lagere voorbeeldgrens|Een scheve as geeft aanvullende beweging in de koppeling.
Waarom moet je ook de belasting bij een meting vastleggen?|Belasting beïnvloedt het signaal en slijtage|Belasting bepaalt de kleur van de sensor|Belasting is gelijk aan temperatuur|Voor een eerlijke vergelijking meet je bij bekende belasting.
Hoeveel bedrijfsuren duurt het van 3,5 naar 4,5 mm/s bij een toename van 0,002 mm/s per uur?|#500|uur|1|Deel het verschil van 1,0 mm/s door de toename per uur.
`);
