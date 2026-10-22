// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.005 Gehele getallen op een getallenlijn: positie, ontbrekend label, midden en plaatsen.
// Alle getallen liggen op streepjes; schatten tussen streepjes is een andere taak.
import {pick,fmt,meerkeuze,zonderScheiding} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.005',label:'Gehele getallen op een getallenlijn',prerequisites:['rk.g.004'],
 variants:['positie','ontbrekend','midden','plaatsen'],
 tiers:{
  1:'Van 0 tot 10 of 0 tot 100 in tien stappen; extra label halverwege.',
  2:'Tot 1 000; stappen van 2, 5, 10 of 100; begin niet altijd bij 0.',
  3:'Tot 10 000; stappen als 20, 25, 50 of 250; 4 tot 10 stappen; begin niet bij 0.',
  4:'Tot 1 000 000; stappen als 250, 2 500 of 5 000; labels niet naast elkaar.',
  5:'Tot 10 miljoen; stappen als 25 000, 125 000 of 500 000; weinig labels.'
 }
};

function lijn(tier,r){
 if(tier===1){const step=pick(r,[1,10]);return {start:0,step,intervals:10};}
 if(tier===2){const kind=r(0,2);if(kind===0)return {start:0,step:100,intervals:10};if(kind===1){const step=pick(r,[2,5]);return {start:step*10*r(1,8),step,intervals:10};}return {start:100*r(1,8),step:10,intervals:10};}
 const steps=tier===3?[2,5,20,25,50,250]:tier===4?[250,500,2000,2500,5000]:[25000,50000,125000,250000,500000];
 const step=pick(r,steps),intervals=pick(r,tier===3?[4,5,8,10]:[4,5,8,10]),max=tier===3?10000:tier===4?1000000:10000000;
 const room=Math.floor((max-step*intervals)/step);
 return {start:step*r(1,Math.min(room,tier===3?40:20)),step,intervals};
}
const waarde=(l,i)=>l.start+i*l.step;
function beschrijving(l,labels,marker,letters){
 const lab=Object.entries(labels).map(([i,v])=>`bij streepje ${i} staat ${v==='?'?'een vraagteken':fmt(v)}`).join(', ');
 return `Getallenlijn met ${l.intervals} gelijke stappen, streepjes 0 tot en met ${l.intervals}: ${lab}.`+(marker!=null?` De pijl wijst naar streepje ${marker}.`:'')+(letters?` Letters: ${Object.entries(letters).map(([i,c])=>`${c} bij streepje ${i}`).join(', ')}.`:'');
}

export function make(tier,variant,r){
 const pk=['rk.g.004'];
 if(variant==='midden'){
  let a,b;
  if(tier===1){a=10*r(0,6);b=a+20*r(1,Math.floor((100-a)/20));}
  else if(tier===2){if(r(0,1)){a=100*r(1,6);b=a+200*r(1,Math.floor((1000-a)/200));}else{a=10*r(10,90);b=a+20*r(1,4);}}
  else if(tier===3){a=50*r(2,150);b=a+50*2*r(2,10);}
  else if(tier===4){a=20*r(100,4000);b=a+20*2*r(3,30);}
  else{a=50000*r(10,150);b=a+50000*2*r(2,20);}
  const mid=(a+b)/2,l={start:a,step:(b-a)/2,intervals:2},labels={0:a,2:b};
  return {prompt:`Welk getal ligt precies in het midden tussen ${fmt(a)} en ${fmt(b)}?${mid>=1000?' '+zonderScheiding:''}`,presentation:'whole-numberline',
   data:{...l,labels,marker:1,description:beschrijving(l,labels,1)},answer:{kind:'number',value:String(mid)},
   patterns:[{value:String(b/2),code:'half-of-end'},{value:String((b-a)/2),code:'half-difference'},{value:String(a+b),code:'sum-not-halved'}],
   hints:['Bereken eerst de afstand van het eerste naar het tweede getal.','Neem de helft van die afstand.','Tel de helft op bij het eerste getal.'],
   structure:tier<=2?'round-midpoint':'computed-midpoint',content:[a,b],operations:['numberline','subtract','halve','add'],strategy:'half-distance',steps:3,numbers:[a,b,mid],priorKnowledge:pk};
 }
 return makeForLine(lijn(tier,r),tier,variant,r);
}
// Dezelfde opgaveconstructie op expliciete, begrensde schalen.
export function makeForLine(l,tier,variant,r){
 const pk=['rk.g.004'];const end=waarde(l,l.intervals);
 const helpers=tier===1?{[l.intervals/2]:waarde(l,l.intervals/2)}:{};
 if(variant==='positie'){
  const labels={0:l.start,[l.intervals]:end,...helpers},free=Array.from({length:l.intervals-1},(_,i)=>i+1).filter(i=>!(i in labels)),k=pick(r,free),v=waarde(l,k);
  return {prompt:`Welk getal hoort bij de pijl?${v>=1000?' '+zonderScheiding:''}`,presentation:'whole-numberline',data:{...l,labels,marker:k,description:beschrijving(l,labels,k)},answer:{kind:'number',value:String(v)},
   patterns:[{value:String(l.start+k),code:'tick-count'},{value:String(waarde(l,k+1)),code:'interval-off-by-one'},{value:String(waarde(l,k-1)),code:'interval-off-by-one'},...(l.step!==10?[{value:String(l.start+10*k),code:'assumed-step'}]:[])],
   hints:['Hoeveel stappen zijn er van het eerste naar het laatste getal?','Eén stap is: het verschil gedeeld door het aantal stappen.','Tel vanaf het beginlabel de stappen tot de pijl.'],
   structure:l.intervals===10&&[1,10,100].includes(l.step)?'decimal-scale':'computed-step',content:[l.start,l.step,l.intervals,k],operations:['numberline','divide','multiply','add'],strategy:'step-size-then-count',steps:tier>=3?2:1,numbers:[l.start,end,v],priorKnowledge:pk};
 }
 if(variant==='ontbrekend'){
  const gap=tier<=2?1:r(2,Math.min(4,l.intervals-1));
  const i=r(0,l.intervals-gap),j=i+gap,options=Array.from({length:l.intervals+1},(_,x)=>x).filter(x=>x!==i&&x!==j),k=pick(r,options),v=waarde(l,k);
  const labels={[i]:waarde(l,i),[j]:waarde(l,j),[k]:'?'};
  return {prompt:`Welk getal hoort bij het vraagteken?${v>=1000?' '+zonderScheiding:''}`,presentation:'whole-numberline',data:{...l,labels,marker:null,description:beschrijving(l,labels,null)},answer:{kind:'number',value:String(v)},
   patterns:[...(gap>1?[{value:String(waarde(l,i)+(k-i)*(waarde(l,j)-waarde(l,i))),code:'adjacent-step'}]:[]),{value:String(waarde(l,i)+(k-i)),code:'tick-count'},{value:String(waarde(l,k+(k>j?-1:1))),code:'interval-off-by-one'}],
   hints:['Zoek de twee getallen die er al staan. Hoeveel stappen liggen ertussen?','Eén stap is: het verschil gedeeld door het aantal stappen ertussen.','Tel nu vanaf het dichtstbijzijnde getal de stappen tot het vraagteken.'],
   structure:gap>1?'non-adjacent-labels':'adjacent-labels',content:[l.start,l.step,i,j,k],operations:['numberline','subtract','divide','multiply'],strategy:'step-size-then-count',steps:gap>1?3:2,numbers:[waarde(l,i),waarde(l,j),v],priorKnowledge:pk};
 }
 // plaatsen: bij welke letter hoort het getal?
 const labels={0:l.start,[l.intervals]:end,...helpers},free=Array.from({length:l.intervals-1},(_,i)=>i+1).filter(i=>!(i in labels)),k=pick(r,free),v=waarde(l,k);
 const cand=[{i:k+1,code:'interval-off-by-one'},{i:k-1,code:'interval-off-by-one'},{i:v-l.start,code:'tick-count'},...free.map(i=>({i,code:null}))].filter(c=>free.includes(c.i)&&c.i!==k);
 const ticks=[k];const chosen=[];for(const c of cand){if(chosen.length>=3)break;if(ticks.includes(c.i))continue;ticks.push(c.i);chosen.push(c);}
 const sorted=[...ticks].sort((x,y)=>x-y),letters=Object.fromEntries(sorted.map((t,n)=>[t,'ABCD'[n]]));
 const options=sorted.map(t=>({value:letters[t],label:letters[t]}));
 const patterns=chosen.filter(c=>c.code).map(c=>({value:letters[c.i],code:c.code}));
 if(options.length<3)throw Error('Te weinig plaatsen voor letters');
 return {prompt:`Bij welke letter hoort ${fmt(v)}?`,presentation:'whole-numberline',data:{...l,labels,marker:null,letters,options,description:beschrijving(l,labels,null,letters)},answer:{kind:'choice',value:letters[k]},patterns,
  hints:['Hoeveel stappen zijn er van het eerste naar het laatste getal?','Eén stap is: het verschil gedeeld door het aantal stappen.',`Hoeveel stappen ligt ${fmt(v)} van het beginlabel af?`],
  structure:'locate-value',content:[l.start,l.step,l.intervals,k,'letter'],operations:['numberline','subtract','divide'],strategy:'step-size-then-count',steps:2,numbers:[l.start,end,v],priorKnowledge:pk};
}

export function explain(q){
 const d=q.data,step=d.step;
 if(q.variant==='midden'){const a=d.labels[0],b=d.labels[2];return `De afstand van ${fmt(a)} tot ${fmt(b)} is ${fmt(b-a)}. De helft is ${fmt((b-a)/2)}. ${fmt(a)} + ${fmt((b-a)/2)} = ${fmt((a+b)/2)}.`;}
 const known=Object.entries(d.labels).filter(([,v])=>v!=='?').map(([i,v])=>[Number(i),v]);
 const [[i1,v1],[i2,v2]]=known.slice(0,2);
 const stap=`Van ${fmt(v1)} tot ${fmt(v2)} zijn ${i2-i1} stappen. Eén stap is ${fmt(v2-v1)} : ${i2-i1} = ${fmt(step)}.`;
 const k=q.variant==='positie'?d.marker:q.variant==='ontbrekend'?Number(Object.entries(d.labels).find(([,v])=>v==='?')[0]):Number(Object.entries(d.letters).find(([,c])=>c===q.answer.value)[0]);
 const v=d.start+k*step;
 return `${stap} Het gezochte streepje ligt ${Math.abs(k-i1)} ${Math.abs(k-i1)===1?'stap':'stappen'} ${k>=i1?'rechts':'links'} van ${fmt(v1)}. Dat is ${fmt(v)}.`;
}

export const foutpatronen={
 'tick-count':'Een stap op de getallenlijn is niet altijd 1. Bereken eerst hoe groot één stap is.',
 'interval-off-by-one':'Tel de stappen tussen de streepjes, niet de streepjes zelf.',
 'assumed-step':'Een stap is hier niet 10. Deel het verschil door het aantal stappen.',
 'adjacent-step':'Tussen de twee getallen liggen meer stappen. Deel het verschil door het aantal stappen.',
 'half-of-end':'Je nam de helft van het tweede getal. Het midden ligt tussen beide getallen: begin bij het eerste getal.',
 'half-difference':'Je vond de helft van de afstand. Tel die nog op bij het eerste getal.',
 'sum-not-halved':'Je telde beide getallen op. Deel die som nog door 2.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie. Een punt leest de app als komma.'
};
