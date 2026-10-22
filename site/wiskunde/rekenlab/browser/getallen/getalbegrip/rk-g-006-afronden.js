// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.006 Gehele getallen afronden op een expliciet gevraagde plaats.
// De afrondplaats staat altijd in de opgave; zelf een zinvolle plaats kiezen is rk.g.053.
import {pick,fmt,meerkeuze,plaatsen,zonderScheiding} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.006',label:'Gehele getallen afronden',prerequisites:['rk.g.003','rk.g.004'],
 variants:['afronden','context','grens','kiezen'],
 tiers:{
  1:'Tot 100, afronden op tientallen; geen 5 als beslissend cijfer.',
  2:'Tot 1 000, op tientallen of honderdtallen; ook precies een 5 (850 → 900).',
  3:'Tot 10 000, ook op duizendtallen; doorschuiven over een 9 (3 975 → 4 000).',
  4:'Tot 1 000 000, op honderd-, duizend- of tienduizendtallen; valkuil "stapjes afronden" (1 449 → 1 400, niet 1 500).',
  5:'Tot 1 miljard, op duizendtallen tot miljoenen; doorschuiven over meerdere negens.'
 }
};
const bereik={1:[11,99],2:[100,999],3:[1000,9999],4:[10000,999999],5:[1000000,999999999]};
const plaatsKeuze={1:[1],2:[1,2],3:[1,2,3],4:[2,3,4],5:[3,4,5,6]};
const structuren={1:['down','up'],2:['down','up','five'],3:['down','up','five','carry'],4:['down','up','chain-trap','carry'],5:['down','up','chain-trap','carry']};

export const rondAf=(n,P)=>Math.floor((n+P/2)/P)*P;

function getal(tier,r){
 const [lo,hi]=bereik[tier];
 for(;;){
  const k=pick(r,plaatsKeuze[tier]),P=10**k,structure=pick(r,structuren[tier]);
  if(structure==='chain-trap'&&k<2)continue;
  const qMin=Math.max(1,Math.ceil(lo/P)),qMax=Math.floor((hi-P+1)/P);if(qMax<qMin)continue;
  let q=r(qMin,qMax);
  const sub=P/10,tail=()=>sub>=1?r(0,sub-1):0;
  let rem;
  if(structure==='down')rem=k===1?r(1,4):r(1,3)*sub+tail();
  else if(structure==='up')rem=r(6,9)*sub+tail();
  else if(structure==='five')rem=5*sub+(tier===2&&r(0,1)?0:tail());
  else if(structure==='carry'){q=q-q%10+9;if(tier===5&&r(0,1))q=q-q%100+99;rem=r(5,9)*sub+tail();}
  else rem=4*sub+r(5,9)*(sub/10)+(sub>=100?r(0,sub/10-1):0);
  const n=q*P+rem;
  if(n<lo||n>hi||rem===0)continue;
  return {n,k,P,structure};
 }
}

// Per tier passende grootheden; de afrondplaats blijft altijd gegeven.
const contexten={
 1:[n=>`In een pot zitten ${n} knikkers.`,n=>`Een boek heeft ${n} bladzijden.`],
 2:[n=>`Een school heeft ${n} leerlingen.`,n=>`Een fietsroute is ${n} meter lang.`],
 3:[n=>`Bij een voetbalwedstrijd zijn ${fmt(n)} toeschouwers.`,n=>`Een wandeling is ${fmt(n)} meter lang.`],
 4:[n=>`Een stad heeft ${fmt(n)} inwoners.`,n=>`Een festival verkocht ${fmt(n)} kaartjes.`],
 5:[n=>`Een bedrijf had een omzet van ${fmt(n)} euro.`,n=>`Een land heeft ${fmt(n)} inwoners.`]
};

export function make(tier,variant,r){
 const pk=['rk.g.003','rk.g.004'];
 if(variant==='afronden'||variant==='context'){
  const {n,k,P,structure}=getal(tier,r),goal=rondAf(n,P),q=Math.floor(n/P);
  const chain=k>=2?rondAf(rondAf(n,P/10),P):goal;
  // Specifiekste diagnose eerst: bij de stapjesvalkuil is 'naar boven' het gevolg van stapsgewijs afronden.
  const patterns=[
   {value:String(chain),code:'chain-rounding'},
   ...(goal>q*P?[{value:String(q*P),code:structure==='five'?'five-down':'truncate'}]:[{value:String((q+1)*P),code:'always-up'}]),
   {value:String(goal/P),code:'digits-dropped'},
   {value:String(rondAf(n,P*10)),code:'wrong-place'},{value:String(rondAf(n,P/10)),code:'wrong-place'}
  ];
  const vraag=variant==='context'?`${pick(r,contexten[tier])(n)} Rond dit getal af op ${plaatsen[k]}.`:`Rond ${fmt(n)} af op ${plaatsen[k]}.`;
  const prompt=vraag+(goal>=1000?' '+zonderScheiding:'');
  return {prompt,presentation:'number',data:{n,place:k},answer:{kind:'number',value:String(goal)},patterns,
   hints:[`Zoek de plaats van de ${plaatsen[k]} in ${fmt(n)}.`,`Kijk alleen naar het cijfer direct rechts daarvan. Is het 5 of meer, dan rond je naar boven af.`,'Alle cijfers rechts van de afrondplaats worden 0. Wordt een 9 groter? Dan schuift er 1 door naar links.'],
   structure,content:[n,k],operations:['round'],strategy:'look-right-digit',steps:structure==='carry'?2:1,context:variant==='context'?1:0,numbers:[n,goal],priorKnowledge:pk};
 }
 const [lo,hi]=bereik[tier],k=pick(r,plaatsKeuze[tier]),P=10**k;
 const m=r(Math.max(1,Math.ceil(lo/P)),Math.max(1,Math.floor(hi/P)-1)),X=m*P,half=P/2;
 if(variant==='grens'){
  const smallest=r(0,1)===1,goal=smallest?X-half:X+half-1;
  const patterns=smallest?[{value:String(X-half+1),code:'boundary-exclusive'},{value:String(X),code:'same-leading-digit'},{value:String(X-P),code:'multiple-not-boundary'}]
   :[{value:String(X+half),code:'five-included'},{value:String(X+P-1),code:'same-leading-digit'},{value:String(X+P),code:'multiple-not-boundary'}];
  return {prompt:`Welk getal is het ${smallest?'kleinste':'grootste'} hele getal dat afgerond op ${plaatsen[k]} ${fmt(X)} wordt?${goal>=1000?' '+zonderScheiding:''}`,presentation:'number',data:{target:X,place:k,smallest},answer:{kind:'number',value:String(goal)},patterns,
   hints:[`Welke getallen liggen dicht bij ${fmt(X)}? Denk aan een getallenlijn met ${fmt(X-P)}, ${fmt(X)} en ${fmt(X+P)}.`,`Het getal precies halverwege twee ${plaatsen[k]} rond je naar boven af.`,smallest?'Zoek het eerste getal dat al naar boven afrondt.':'Zoek het laatste getal dat nog naar beneden afrondt.'],
   structure:smallest?'lower-boundary':'upper-boundary',content:[X,k,smallest?'min':'max'],operations:['round','reverse'],strategy:'boundary-reasoning',steps:2,numbers:[X,goal],priorKnowledge:pk};
 }
 // kiezen: welk getal wordt X na afronden?
 const below=tier>=2&&r(0,2)>0;
 const correct=below?r(X-half,X-1):r(X-half,X+half-1);
 const opts=[{label:fmt(correct),v:correct}];
 const aff=[
  {v:r(X+half+1,X+P-1),code:'same-leading-digit'},
  {v:X+half,code:'five-down'},
  {v:r(X-P+1,X-half-1),code:'always-up'},
  {v:r(X+half+1,X+P-1),code:null}
 ].filter(a=>a.v>0&&a.v!==correct);
 const mc=meerkeuze(r,fmt(correct),aff.map(a=>({label:fmt(a.v),code:a.code})));
 const values=Object.fromEntries(mc.options.map(o=>[o.value,Number(o.label.replace(/ /g,''))]));
 return {prompt:`Welk getal wordt ${fmt(X)} als je afrondt op ${plaatsen[k]}?`,presentation:'choice',data:{target:X,place:k,options:mc.options,values},answer:mc.answer,patterns:mc.patterns,
  hints:['Rond elk getal af. Kijk steeds naar het cijfer direct rechts van de afrondplaats.','Let op: hetzelfde begin betekent niet hetzelfde afgeronde getal.',`Bij een 5 op de beslissende plaats rond je naar boven af.`],
  structure:below?'from-below':'either-side',content:[X,k,correct],operations:['round','compare'],strategy:'round-each-option',steps:2,numbers:[X,...Object.values(values)],priorKnowledge:pk};
}

export function explain(q){
 const d=q.data;
 if(q.variant==='afronden'||q.variant==='context'){
  const P=10**d.place,c=Math.floor(d.n/(P/10))%10;
  return `Bij afronden op ${plaatsen[d.place]} kijk je naar het cijfer rechts daarvan: ${c}. Dat is ${c>=5?'5 of meer, dus naar boven':'minder dan 5, dus naar beneden'}. ${fmt(d.n)} wordt ${fmt(Number(q.answer.value))}.`;
 }
 const P=10**d.place;
 if(q.variant==='grens')return `Getallen van ${fmt(d.target-P/2)} tot en met ${fmt(d.target+P/2-1)} worden ${fmt(d.target)}. Het ${d.smallest?'kleinste':'grootste'} is ${fmt(Number(q.answer.value))}.`;
 return `Alleen getallen van ${fmt(d.target-P/2)} tot en met ${fmt(d.target+P/2-1)} worden ${fmt(d.target)}. Daarom is ${fmt(d.values[q.answer.value])} goed.`;
}

export const foutpatronen={
 'truncate':'Je hebt de cijfers rechts alleen weggestreept. Kijk naar het cijfer direct rechts van de afrondplaats: bij 5 of meer rond je naar boven af.',
 'five-down':'Bij een 5 rond je naar boven af.',
 'always-up':'Bij 0, 1, 2, 3 of 4 rond je naar beneden af.',
 'chain-rounding':'Kijk alleen naar het cijfer direct rechts van de afrondplaats. Rond niet in stapjes af.',
 'digits-dropped':'De nullen blijven staan. Afgerond is het getal ongeveer even groot als eerst.',
 'wrong-place':'Controleer op welke plaats je moet afronden.',
 'boundary-exclusive':'Een getal precies halverwege rond je naar boven af. Dat getal hoort er dus al bij.',
 'same-leading-digit':'Niet alle getallen met hetzelfde begin worden even groot afgerond. Kijk naar het cijfer rechts van de afrondplaats.',
 'multiple-not-boundary':'Rond je antwoord zelf eens af. Komt dan het gevraagde getal uit?',
 'five-included':'Een 5 rond je naar boven af. Dat getal hoort al bij het volgende afgeronde getal.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie. Een punt leest de app als komma.'
};
