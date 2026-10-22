// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Alleen rk.g.002/.005, versie 2.2.0. Ruwe antwoorddragende ontwerpdata
// worden niet naar de interface gekopieerd. De bronmakers van PR65 blijven leidend.
import {makeForNumber,naamHints,explain as explainName} from './getalbegrip/rk-g-002-lezen-schrijven.js';
import {makeForLine,explain as explainLine} from './getalbegrip/rk-g-005-getallenlijn.js';
import {getalnaam} from './getalbegrip/getalnamen.js';
import {meerkeuze,fmt} from './getalbegrip/gemeenschappelijk.js';
import {hash} from './optellen-aftrekken/gemeenschappelijk.js';
const pick=(r,items)=>items[r(0,items.length-1)];
const caps=[20,99,999,9999,999999];
const opaque=x=>hash(JSON.stringify(x));
function names(t,variant,r){
 const coverage=pick(r,t===1?['small-name']:t===2?['small-name','reversed-tens']:['small-name','reversed-tens','hundreds-or-more']);
 let n;
 if(coverage==='small-name')n=r(0,20);
 else if(coverage==='reversed-tens')n=10*r(2,9)+r(1,9);
 else if(t===3)n=100*r(1,9)+pick(r,[r(0,9),10*r(1,9),10*r(1,9)+r(1,9)]);
 else if(t===4)n=1000*r(1,9)+pick(r,[r(1,9),10*r(1,9),100*r(1,9)+r(0,9)]);
 else n=1000*r(10,999)+pick(r,[r(1,9),10*r(1,9),100*r(1,9)+r(0,9)]);
 const sourceTier=n<100?1:n<1000?2:n<10000?3:4;
 const raw=makeForNumber(n,coverage,sourceTier,'naar-cijfers',r),isChoice=variant==='number-to-name-choice';
 let answer=raw.answer,patterns=raw.patterns,data={words:raw.data.words};
 if(isChoice){
  const candidates=raw.patterns.map(p=>({n:Number(p.value),code:p.code}));
  // Nabije waarden binnen de tier, nooit een tweede correcte schrijfvariant.
  for(let d=1;d<=4;d++)candidates.push({n:n+d<=caps[t-1]?n+d:n-d,code:null});
  const distractors=candidates.filter(x=>Number.isSafeInteger(x.n)&&x.n>=0&&x.n<=caps[t-1]&&x.n!==n).map(x=>({label:getalnaam(x.n),code:x.code}));
  const mc=meerkeuze(r,getalnaam(n),distractors);answer=mc.answer;patterns=mc.patterns;data={n,options:mc.options};
 }
 let hints=naamHints(n,sourceTier,isChoice?'naar-naam':'naar-cijfers').map(h=>h.replace('bij "miljoen" en "duizend"','bij "duizend"').replace('Na "miljoen" en na "duizend"','Na "duizend"'));
 if(coverage==='small-name')hints=['Lees het hele getal. Kleine getallen hebben soms een eigen naam.','Vergelijk de namen of cijfers rustig. Je hoeft geen getalnaam te spellen.','Controleer of je niet een getal net ervoor of erna hebt gekozen.'];
 const explanation=explainName({data:{n},variant:isChoice?'naar-naam':'naar-cijfers'});
 return {prompt:isChoice?`Welke getalnaam hoort bij ${fmt(n)}? Kies een antwoord.`:`Schrijf in cijfers: ${raw.data.words}. Spaties tussen duizendtallen mogen.`,presentation:isChoice?'choice':'number',data,
  answer:{...answer,hints,explanation},hint:hints[0],patterns,
  features:{contentKey:opaque([n]),coverageKey:coverage,numberRange:[0,caps[t-1]],operations:[isChoice?'read-number':'write-number'],strategy:coverage==='hundreds-or-more'?'groups-of-three':'whole-name-and-place-value',steps:coverage==='hundreds-or-more'?2:1,conceptualComplexity:coverage,contextComplexity:0}};
}
function description(intervals,labels,marker){
 return `Getallenlijn met ${intervals} gelijke intervallen, streepjes 0 tot en met ${intervals}. `+Object.entries(labels).map(([i,v])=>`Bij streepje ${i} staat ${v==='?'?'een vraagteken':fmt(v)}.`).join(' ')+(marker===null?'':` De pijl staat bij streepje ${marker}.`);
}
function lines(t,variant,r){
 const max=[20,100,1000,10000,1000000][t-1];
 const step=pick(r,t===1?[1]:t===2?[2,5,10]:t===3?[2,5,10,20,25,50]:t===4?[20,25,50,100,250,500]:[250,500,1000,2500,5000,10000,25000]);
 const intervals=pick(r,[4,8,10]),room=Math.floor((max-step*intervals)/step),start=t===1?r(0,Math.min(5,room))*step:t===2?r(0,room)*step:r(1,room)*step;
 const l={start,step,intervals},rawVariant=variant==='read-mark'?'positie':'ontbrekend';
 let raw=makeForLine(l,t,t<=2?'positie':rawVariant,r);
 if(t<=2&&variant==='missing-label')raw={...raw,data:{...raw.data,labels:{...raw.data.labels,[raw.data.marker]:'?'},marker:null}};
 const infer=variant==='missing-label'&&t>=3&&r(0,1)===1;
 const labels=infer?{0:start,[intervals]:start+step*intervals}:{...raw.data.labels};
 const marker=infer?null:raw.data.marker,coverage=infer?'infer-step':variant;
 const targetIndex=variant==='read-mark'?raw.data.marker:Number(Object.entries(raw.data.labels).find(([,v])=>v==='?')[0]);
 const hints=infer?['Tel de intervallen tussen de twee gegeven labels.','Bereken het verschil tussen de twee labels.','Deel dat verschil door het aantal intervallen.']:raw.hints;
 const explanation=infer?`Het verschil is ${fmt(step*intervals)}. Dat zijn ${intervals} gelijke intervallen. Eén stap is ${fmt(step*intervals)} : ${intervals} = ${fmt(step)}.`:explainLine({data:raw.data,variant:rawVariant,answer:raw.answer});
 const prompt=infer?'Hoe groot is één stap tussen twee streepjes?':variant==='read-mark'?'Welk getal hoort bij de pijl?':'Welk getal hoort bij het vraagteken?';
 return {prompt,presentation:'whole-numberline',data:{intervals,labels,marker,task:infer?'step':variant==='read-mark'?'mark':'label',description:description(intervals,labels,marker)},
  answer:{...(infer?{kind:'number',value:String(step)}:raw.answer),hints,explanation},hint:hints[0],
  patterns:infer?[{value:String(step*intervals),code:'adjacent-step'},{value:`${step*intervals}/${intervals+1}`,code:'interval-off-by-one'}]:raw.patterns,
  features:{contentKey:opaque([start,step,intervals,infer?'step':targetIndex]),coverageKey:coverage,numberRange:[0,max],operations:infer?['subtract','divide']:raw.operations,strategy:infer?'infer-step':raw.strategy,steps:infer?2:raw.steps,conceptualComplexity:coverage,contextComplexity:0}};
}
export function makeReadingQuestion(id,tier,variant,r){return id==='rk.g.002'?names(tier,variant,r):lines(tier,variant,r);}
