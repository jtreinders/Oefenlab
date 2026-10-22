// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.002 Gehele getallen lezen en schrijven: cijfernotatie <-> getalnaam.
import {getalnaam,veiligeNaam} from './getalnamen.js';
import {pick,fmt,meerkeuze,zonderScheiding} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.002',label:'Gehele getallen lezen en schrijven',prerequisites:['rk.g.001'],
 variants:['naar-cijfers','naar-naam','context'],
 tiers:{
  1:'Tot 100: tientallen, tienwoorden (elf–negentien) en samengestelde getallen met omgekeerde volgorde (vierentwintig = 24).',
  2:'Tot 1 000: honderdtallen, ook met een lege plaats (honderdvijf = 105).',
  3:'Tot 10 000: altijd minstens één nul binnen het getal (4072, 3005, 7600).',
  4:'Tot 1 000 000: nullen in en tussen de groepjes rond "duizend" (twaalfduizend zes = 12006).',
  5:'Tot 1 miljard: miljoenen met een lege duizendgroep of lege rest (drie miljoen veertigduizend).'
 }
};

function getal(tier,r){
 for(;;){
  let n,structure;
  if(tier===1){structure=pick(r,['teen','compound','compound','round-tens']);n=structure==='teen'?r(11,19):structure==='round-tens'?10*r(2,9):10*r(2,9)+r(1,9);}
  else if(tier===2){structure=pick(r,['full','zero-tens','zero-units']);const h=r(1,9);n=structure==='full'?h*100+10*r(1,9)+r(1,9):structure==='zero-tens'?h*100+r(1,9):h*100+10*r(1,9);}
  else if(tier===3){
   structure=pick(r,['zero-hundreds','zero-tens','two-zeros','round-hundreds']);const th=r(1,9);
   n=structure==='zero-hundreds'?th*1000+10*r(1,9)+r(0,9):structure==='zero-tens'?th*1000+100*r(1,9)+r(1,9):structure==='two-zeros'?th*1000+r(2,9):th*1000+100*r(1,9);
  }else if(tier===4){
   structure=pick(r,['gap-after-thousand','round-rest','zero-in-thousands']);const t=r(10,999);
   n=structure==='gap-after-thousand'?t*1000+r(2,99):structure==='round-rest'?t*1000+100*r(1,9)+10*r(0,9)*(r(0,1)):(pick(r,[10*r(1,99),100*r(1,9)+r(1,9)]))*1000+r(100,999);
  }else{
   structure=pick(r,['empty-thousands','empty-rest','gaps']);const m=r(1,999);
   n=structure==='empty-thousands'?m*1e6+r(2,999):structure==='empty-rest'?m*1e6+1000*pick(r,[10*r(1,99),r(1,999)]):m*1e6+1000*r(1,99)+r(2,99);
  }
  if(veiligeNaam(n))return {n,structure};
 }
}

// Componenten zoals je ze hoort: miljoenen, duizenden, honderden, rest onder 100.
export function componenten(n){
 const mln=Math.floor(n/1e6),dzd=Math.floor(n/1000)%1000,h=Math.floor(n/100)%10,rest=n%100;
 return [mln*1e6,dzd*1000,h*100,rest].filter(Boolean);
}
const zonderNullen=n=>{const s=String(n).replace(/0/g,'');return s?Number(s):null;};
// Hoogste deel voluit schrijven en de rest erachter plakken: tweehonderdduizend zevenhonderd… -> 200000763.
const aanElkaar=n=>{const c=componenten(n);return c.length>1?Number(String(c[0])+String(n-c[0])):null;};
const omgedraaid=n=>{const u=n%10,t=Math.floor(n/10)%10;return u&&t&&u!==t?n-(10*t+u)+(10*u+t):null;};
const verschoven=n=>{const c=componenten(n);if(c.length<2)return null;const v=n+9*c[0];return v<1e9?v:null;};
const naam=n=>n==null||n>=1e9||!veiligeNaam(n)?null:getalnaam(n);

function hints(n,tier,richting){
 if(richting==='naar-naam'){
  if(tier===1){const ex=n===36?47:36;return [`In het Nederlands zeg je eerst de eenheden en dan de tientallen: ${ex} is ${getalnaam(ex)}.`,'Kijk naar het rechtercijfer. Dat hoor je als eerste.',`Let op de spelling: na twee en drie schrijf je ën, zoals in ${getalnaam(n===23?32:23)}.`];}
  return ['Verdeel het getal in groepjes van drie cijfers, van rechts naar links.','Spreek elk groepje uit. Zeg daarna "miljoen" of "duizend".','Een 0 spreek je niet uit. De plaats telt wel mee.'];
 }
 if(tier===1)return ['Hoor je "en" in het getal? Dan hoor je eerst de eenheden en daarna de tientallen.','Het tiental schrijf je vooraan. De eenheden schrijf je achteraan.','Schrijf eerst het cijfer van het tiental.'];
 if(tier===2)return ['Een getal met "honderd" heeft drie cijfers: honderdtallen, tientallen en eenheden.','Hoor je geen tientallen of geen eenheden? Zet op die plaats een 0.','Schrijf eerst het cijfer van de honderdtallen.'];
 return ['Knip de getalnaam in stukken bij "miljoen" en "duizend".','Na "miljoen" en na "duizend" komen altijd precies drie cijfers.','Hoor je een stuk niet? Vul die plaatsen met nullen.'];
}

const contexten=[
 [1,2,w=>`Bij een spel zegt de leraar: "Je hebt ${w} punten." Schrijf het aantal punten in cijfers.`],
 [1,3,w=>`Een boek heeft ${w} bladzijden. Schrijf het aantal bladzijden in cijfers.`],
 [2,5,w=>`Op een factuur staat het bedrag in woorden: ${w} euro. Schrijf het bedrag in cijfers.`],
 [3,5,w=>`Op de radio hoor je: "${w} bezoekers kwamen naar het festival." Schrijf het aantal in cijfers.`],
 [4,5,w=>`In een verslag staat: "De gemeente heeft ${w} inwoners." Schrijf het aantal in cijfers.`]
];

export function make(tier,variant,r){
 const {n,structure}=getal(tier,r);return makeForNumber(n,structure,tier,variant,r);
}
// Parametering voor de begrensde productie-adapter; bestaande 0.1.0 blijft gelijk.
export function makeForNumber(n,structure,tier,variant,r){
 const w=getalnaam(n);
 const numbers=[n],priorKnowledge=['rk.g.001'];
 if(variant==='naar-naam'){
  const mc=meerkeuze(r,w,[
   {label:naam(zonderNullen(n)),code:'zero-omitted'},
   {label:naam(omgedraaid(n)),code:'tens-units-reversal'},
   {label:naam(aanElkaar(n)),code:'spoken-concatenation'},
   {label:naam(verschoven(n)),code:'place-shift'},
   {label:naam(n+10),code:null},{label:naam(n>20?n-10:n+20),code:null},{label:naam(n+1),code:null}
  ]);
  return {prompt:`Welke getalnaam hoort bij ${fmt(n)}?`,presentation:'choice',data:{n,options:mc.options},answer:mc.answer,patterns:mc.patterns,
   hints:hints(n,tier,variant),structure,content:[n,'naam'],operations:['read-number'],strategy:'groups-of-three',steps:tier>=4?2:1,numbers,priorKnowledge};
 }
 const patterns=[
  {value:String(zonderNullen(n)),code:'zero-omitted'},
  ...(aanElkaar(n)?[{value:String(aanElkaar(n)),code:'spoken-concatenation'}]:[]),
  ...(omgedraaid(n)?[{value:String(omgedraaid(n)),code:'tens-units-reversal'}]:[])
 ].filter(p=>p.value!=='null');
 let prompt=`Schrijf in cijfers: ${w}.`,context=0;
 if(variant==='context'){const opties=contexten.filter(([lo,hi])=>tier>=lo&&tier<=hi);prompt=pick(r,opties)[2](w);context=1;}
 if(n>=1000)prompt+=' '+zonderScheiding;
 return {prompt,presentation:'number',data:{n,words:w},answer:{kind:'number',value:String(n)},patterns,
  hints:hints(n,tier,'naar-cijfers'),structure,content:[n,'cijfers'],operations:['write-number'],strategy:tier>=3?'groups-of-three':'place-by-place',steps:tier>=4?2:1,context,numbers,priorKnowledge};
}

function groepUitleg(n){
 if(n<1000)return '';
 const s=String(n),g=[];for(let i=s.length;i>0;i-=3)g.unshift(s.slice(Math.max(0,i-3),i));
 return ` In groepjes van drie: ${g.join(' | ')}. Elk groepje na het eerste heeft precies drie cijfers.`;
}
export function explain(q){
 const n=q.data.n,w=getalnaam(n);
 if(q.variant==='naar-naam')return `${fmt(n)} spreek je uit als: ${w}.${groepUitleg(n)} De nullen spreek je niet uit.`;
 return `${w} schrijf je als ${n}.${groepUitleg(n)}${n>=1000?' Lege plaatsen vul je met 0.':''}`;
}

export const foutpatronen={
 'zero-omitted':'Misschien laat je een nul weg. Een lege plaats krijgt toch een 0.',
 'spoken-concatenation':'Misschien schrijf je elk stuk los achter elkaar, zoals je het hoort. Na "duizend" komen precies drie cijfers.',
 'tens-units-reversal':'Misschien draai je tientallen en eenheden om. Je hoort eerst de eenheden, maar het tiental schrijf je vooraan.',
 'place-shift':'Controleer hoeveel cijfers het getal heeft. Lees het in groepjes van drie, van rechts naar links.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie. Een punt leest de app als komma.'
};

export {hints as naamHints};
