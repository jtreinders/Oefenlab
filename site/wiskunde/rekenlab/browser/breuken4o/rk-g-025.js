// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,text} from '../rational.js';

import {shuffle} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';

export const lineSkill={
 id:'rk.g.025',module:'G',label:'Breuken op een getallenlijn',prerequisites:[],
 variants:['plaatsen','ijken'],
 tiers:[
  'Echte breuken tussen nul en één',
  'Onechte breuken en gemengde getallen boven één',
  'Breuken plaatsen vanaf een ander heel getal',
  'Breuken plaatsen tussen gebroken ijkpunten',
  'Een ijkafstand over meer dan één eenheid gebruiken'
 ]
};

export function makeFractionPlacement(tier,variant,random){
 const calibrate=variant==='ijken';
 const d=tier===1?[4,6,8][random(0,2)]:random(3,tier>=4?8:6);
 const start=tier<3?0:tier===3?random(1,5)*d:random(1,d-1)+random(0,2)*d;
 const intervals=tier===1||tier===3||tier===4?d:2*d;
 const middle=tier===2?d:null;
 const tick=tier===1&&calibrate?2*random(1,d/2-1):tier===2?random(d+1,2*d-1):random(1,intervals-1);
 const n=start+tick;
 const fraction=tier===1&&calibrate?text(rational(n/2,d/2)):tier>=3&&calibrate?`${2*n}/${2*d}`:`${n}/${d}`;
 const mixed=`${Math.floor(n/d)} ${n%d}/${d}`;
 const target=(tier===2&&calibrate)||(tier===3&&!calibrate&&n%d)?mixed:fraction;
 const labels={0:text(rational(start,d)),[intervals]:text(rational(start+intervals,d))};
 if(middle!==null)labels[middle]='1';
 const step=text(rational(1,d)),span=text(rational(intervals,d));
 const legend=Object.entries(labels).map(([index,label])=>`Bij streepje ${index} staat ${label}.`).join(' ');
 const fields=[{id:'position',label:'Positie op de lijn',input:'tick',value:String(tick),notation:'integer',
  feedback:'Begin bij het linker ijkpunt. Tel vanaf daar de afstanden tussen de streepjes.'}];
 if(calibrate)fields.push({id:'step',label:'Waarde van één stap',value:step,
  feedback:'Neem het verschil tussen de uiterste ijkpunten. Deel dat door het aantal gelijke afstanden ertussen.'});
 const equivalent=calibrate&&tier>=3;
 const signals=[variant];
 if(equivalent){
  const options=[text(rational(n,d)),text(rational(n+1,d)),text(rational(n-1,d))];
  fields.push({id:'equivalent',label:'Welk getal hoort op dezelfde plek?',value:options[0],
   options:shuffle(random,options.map(value=>({value,label:value}))),
   feedback:'Vergelijk de breukwaarden. Je kunt teller en noemer door hetzelfde getal delen.'});
  signals.push('gelijkwaardig');
 }
 return {
  prompt:`Plaats ${target} op de getallenlijn.${calibrate?' Geef ook de waarde van één stap tussen twee streepjes.':''}${equivalent?' Kies welk getal op dezelfde plek hoort.':''}`,
  instruction:calibrate?'Kies een streepje. Geef de stap exact, bijvoorbeeld als breuk 1/4.':'Kies een streepje op de lijn.',
  fields,
  visual:{labels,intervals,marker:null,description:`De lijn heeft ${intervals} gelijke stappen. ${legend}`},
  hints:[
   'Lees eerst de getallen bij de twee uiteinden. Het linker getal is je vertrekpunt.',
   `De hele getekende afstand is ${span}. Er zijn ${intervals} gelijke stappen over die afstand. Hoe groot is één stap?`,
   `Eén stap is ${step}. Bereken hoeveel stappen je vanaf ${labels[0]} nodig hebt om bij ${target} te komen.${equivalent?' Deel voor dezelfde plek teller en noemer door 2.':''}`
  ],
  explanation:`Eén stap is ${span} : ${intervals} = ${step}. Vanaf ${labels[0]} ga je ${tick} stappen naar rechts voor ${target}.${equivalent?` Daar ligt ook ${text(rational(n,d))}.`:''}`,
  content:[labels,intervals,text(rational(n,d))],
  signals,
  operations:calibrate?['verschil','delen','plaatsen',...(equivalent?['vergelijken']:[])]:['plaatsen'],
  steps:calibrate||tier>=4?3:2,
  numberRange:[start/d,(start+intervals)/d]
 };
}
