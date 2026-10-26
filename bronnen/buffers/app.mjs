
import {createBuffer,addReagent,evaluate,PAIRS} from "./buffer-engine.mjs";
import {graphData,axisRange} from "./grafieken.mjs";
import {SOURCES,REFERENCES,BINAS} from "./bronwaarden.mjs";
import {drawStructures} from "./structuren.mjs";
import {makeQuestion,checkAnswer} from "./rekenleerpad.mjs";
import {cases,grade} from "./verdieping.mjs";
import {maakExamenopgave,beoordeelGetal,volgendeHulpniveau,examenStappen} from "./examenopgaven.mjs";
import {trekRedeneervraag,beoordeelRedenering} from "./redeneren.mjs";
import {makeCombinedCase,gradeCombinedStep} from "./gecombineerde-casus.mjs";
(()=>{'use strict';
const $=id=>document.getElementById(id), f=n=>Number(n).toFixed(2).replace('.',',');
let saved={};try{saved=JSON.parse(localStorage.getItem('buffers_voortgang')||'{}')||{}}catch{}
function saveProgress(){try{localStorage.setItem('buffers_voortgang',JSON.stringify({good:counters.good,total:counters.total,examLevel,examHistory,levelHistory}))}catch{}}
const steps=[
['Herken het bufferpaar','Een buffer bestaat hier uit een zwak zuur HZ en zijn geconjugeerde base Z⁻. Beide zijn in een merkbare hoeveelheid aanwezig.','HZ + H₂O ⇌ Z⁻ + H₃O⁺'],
['Schrijf de evenwichtsvoorwaarde op','Gebruik de zuurconstante voor de reactie van het zwakke zuur met water.','Kz = [Z⁻] × [H₃O⁺] / [HZ]'],
['Stel de gezochte grootheid vrij','Bepaal de evenwichtsconcentratie oxoniumionen uit Kz en de verhouding zuur : base.','[H₃O⁺] = Kz × [HZ] / [Z⁻]'],
['Bereken de pH','Neem de negatieve logaritme van [H₃O⁺]. Bij gelijke concentraties geldt bij benadering pH = pKz.','pH = −log[H₃O⁺]'],
['Controleer de voorwaarden','Controleer of de buffercomponenten beide aanwezig zijn. Bij toevoeging van veel zuur of base kan de buffer uitgeput raken.','Bij toevoeging van H₃O⁺: Z⁻ → HZ; bij OH⁻: HZ → Z⁻']
];let step=0;
function showStep(){const s=steps[step];$('stappen-teller').textContent=`Stap ${step+1} van ${steps.length}`;$('stap-titel').textContent=s[0];$('stap-tekst').textContent=s[1];$('stap-formule').textContent=s[2];$('vorige').disabled=step===0;$('volgende').disabled=step===steps.length-1}
$('vorige').onclick=()=>{step=Math.max(0,step-1);showStep()};$('volgende').onclick=()=>{step=Math.min(steps.length-1,step+1);showStep()};showStep();
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>(x.classList.toggle('active',x===b),x.setAttribute('aria-pressed',String(x===b))));['uitleg','oefenen','proberen','oude-casus','examenblok','redeneerblok','combi-blok','vrije-chemie'].forEach(id=>$(id).classList.toggle('hidden',id==='oude-casus'||id==='examenblok'||id==='redeneerblok'||id==='combi-blok'||id==='vrije-chemie'?b.dataset.tab!=='oefenen':id!==b.dataset.tab))});
let q, qIndex=0, help=0, attempts=0;const counters={good:Number.isSafeInteger(saved.good)&&saved.good>=0?saved.good:0,total:Number.isSafeInteger(saved.total)&&saved.total>=0?saved.total:0};
function nextQuestion(){q=makeQuestion(Number($('niveau').value));qIndex++;help=0;attempts=0;$('controleer').disabled=false;$('vraagnummer').textContent=`Vraag ${qIndex} · ${counters.good} goed van ${counters.total} beoordeeld`;$('vraagtekst').textContent=q.question;$('antwoord').value='';$('oefen-feedback').textContent='';$('hulpstappen').classList.add('hidden');$('hulpstappen').textContent='';}
$('nieuwe-vraag').onclick=nextQuestion;$('niveau').onchange=()=>{qIndex=0;counters.good=0;counters.total=0;nextQuestion()};
$('hint').onclick=()=>{if(help<q.steps.length){const item=q.steps[help++];$('hulpstappen').classList.remove('hidden');$('hulpstappen').textContent+=`${help}. ${item[0]}: ${item[1]}\n`;$('hulpstappen').style.whiteSpace='pre-wrap';}};
$('controleer').onclick=()=>{const r=checkAnswer(q,$('antwoord').value);attempts++;if(r.ok){counters.good++;counters.total++;saveProgress();$('oefen-feedback').className='feedback';$('oefen-feedback').textContent=`✓ Correct. ${q.steps.at(-1)[1]} · Je gebruikte ${help} uitlegstappen. Klik op Nieuwe vraag.`;$('controleer').disabled=true;}else{$('oefen-feedback').className='feedback warn';$('oefen-feedback').textContent='! '+r.reason+(attempts>=2?' Bekijk de uitlegstappen: eerst de verhouding uit pH − pKz, daarna de totale hoeveelheid en de verdeling.':'');}};
nextQuestion();
let caseIndex=0, stageIndex=0, casusScore=0, casusHints=0;
const caseSel=$('casus');cases.forEach((c,i)=>{const o=document.createElement('option');o.value=i;o.textContent=c.title;caseSel.append(o)});
function renderCase(){const c=cases[caseIndex],s=c.steps[stageIndex];$('casus-story').textContent=c.story;$('casus-count').textContent=`Stap ${stageIndex+1} van ${c.steps.length}`;$('casus-question').textContent=s.prompt+' ('+s.unit+')';$('casus-input').value='';$('casus-feedback').textContent='';$('casus-next').disabled=true;$('casus-check').disabled=false;$('casus-done').textContent='Je krijgt eerst feedback op je eigen tussenantwoord.';}
caseSel.onchange=()=>{caseIndex=Number(caseSel.value);stageIndex=0;casusScore=0;casusHints=0;renderCase()};
$('casus-hint').onclick=()=>{casusHints++;$('casus-feedback').className='feedback';$('casus-feedback').textContent='Hint: '+cases[caseIndex].steps[stageIndex].hint};
$('casus-check').onclick=()=>{const s=cases[caseIndex].steps[stageIndex],g=grade(s.answer,$('casus-input').value,s.unit);if(g.ok){casusScore++;$('casus-feedback').className='feedback';$('casus-feedback').textContent='Correct. '+s.explain;$('casus-next').disabled=false;$('casus-check').disabled=true}else{$('casus-feedback').className='feedback warn';$('casus-feedback').textContent='Nog niet goed. Controleer omrekeningen, verhouding en gebruikte formule. Je kunt een hint vragen.'}};
$('casus-next').onclick=()=>{const c=cases[caseIndex];if(stageIndex<c.steps.length-1){stageIndex++;renderCase()}else{$('casus-next').disabled=true;$('casus-done').textContent=`Contextopgave afgerond. ${casusScore} tussenstappen goed; ${casusHints} hints bekeken. Kies een andere context om verder te oefenen.`}};
renderCase();
// Chemische redeneervragen met uitleg na antwoord, zonder onthullen vooraf.
let redenVorige=-1, redenVraag=null, redenAantal=0, redenGoed=0;
function nieuweRedeneervraag(){const keuze=trekRedeneervraag(Math.random,redenVorige);redenVorige=keuze.index;redenVraag=keuze.vraag;
 $('reden-titel').textContent=redenVraag.titel;$('reden-vraag').textContent=redenVraag.vraag;
 $('reden-status').textContent=`${redenGoed} goed van ${redenAantal} afgeronde vragen`;
 $('reden-feedback').textContent='';$('reden-opties').replaceChildren();$('reden-volgende').disabled=true;
 redenVraag.opties.forEach((opt,i)=>{const b=document.createElement('button');b.textContent=opt;b.onclick=()=>{
  const result=beoordeelRedenering(redenVraag,i);redenAantal++;if(result.ok)redenGoed++;
  $('reden-feedback').className='feedback'+(result.ok?'':' warn');$('reden-feedback').textContent=result.feedback;
  $('reden-status').textContent=`${redenGoed} goed van ${redenAantal} afgeronde vragen`;
  $('reden-opties').querySelectorAll('button').forEach(k=>k.disabled=true);
  $('reden-volgende').disabled=false;};$('reden-opties').append(b);});}
$('reden-volgende').onclick=nieuweRedeneervraag;nieuweRedeneervraag();
// Combinatiecasus: steeds één gecontroleerde chemische/redeneerstap.
let combined=null,combinedIndex=0,combinedAnswered=false,combinedChoice=null;
function renderCombined(){
 const step=combined.checks[combinedIndex];combinedAnswered=false;combinedChoice=null;
 $('combi-voortgang').textContent=`Stap ${combinedIndex+1} van ${combined.checks.length}`;
 $('combi-context').textContent=combined.text;
 $('combi-vraag').textContent=step.prompt;
 $('combi-opties').replaceChildren();$('combi-antwoord').value='';
 $('combi-antwoord').classList.toggle('hidden',step.type==='choice');
 if(step.type==='choice')step.options.forEach((option,i)=>{
  const b=document.createElement('button');b.textContent=option;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{combinedChoice=i;Array.from($('combi-opties').children).forEach((other,j)=>other.setAttribute('aria-pressed',String(j===i)));};
  $('combi-opties').append(b);
 });
 $('combi-controleer').disabled=false;$('combi-volgende').disabled=true;
 $('combi-volgende').textContent=combinedIndex===combined.checks.length-1?'Afronden':'Volgende stap';
 $('combi-feedback').textContent='';
}
$('combi-controleer').onclick=()=>{
 const step=combined.checks[combinedIndex];const response=step.type==='choice'?combinedChoice:$('combi-antwoord').value;
 const result=gradeCombinedStep(step,response);
 $('combi-feedback').className='feedback'+(result.ok?'':' warn');$('combi-feedback').textContent=result.feedback;
 if(result.ok){combinedAnswered=true;$('combi-controleer').disabled=true;$('combi-volgende').disabled=false;
  $('combi-opties').querySelectorAll('button').forEach(b=>b.disabled=true);}
};
$('combi-hint').onclick=()=>{
 const step=combined.checks[combinedIndex];$('combi-feedback').className='feedback';
 $('combi-feedback').textContent=step.type==='choice'?'Bepaal welke deeltjes één proton verschillen en welke buffercomponent toegevoegde H₃O⁺ of OH⁻ opvangt.':combinedIndex<4?'Bereken eerst n = c × V, daarna pas de hoeveelheden ná reactie.':combinedIndex===4?'Gebruik Kz = [H₃O⁺][Z⁻]/[HZ] en herleid naar [H₃O⁺].':'Gebruik pH = −log[H₃O⁺].';
};
$('combi-volgende').onclick=()=>{
 if(!combinedAnswered)return;
 if(combinedIndex<combined.checks.length-1){combinedIndex++;renderCombined();}
 else {$('combi-voortgang').textContent='Casus afgerond · 7 van 7 stappen';$('combi-volgende').disabled=true;$('combi-feedback').textContent='De volledige redenering en berekening zijn afgerond. Kies Nieuwe context voor een andere combinatie.';}
};
$('combi-nieuw').onclick=()=>{combined=makeCombinedCase();combinedIndex=0;renderCombined();};
$('combi-nieuw').click();
// Open tekst: geen onbetrouwbare automatische taalbeoordeling; gecontroleerd modelantwoord achter een knop.
let freeCase;
function freeNew(){freeCase=makeCombinedCase();$('vrij-context').textContent=freeCase.text;$('vrij-reactie').value='';$('vrij-uitleg').value='';$('vrij-model').classList.add('hidden');$('vrij-bekijk').disabled=false;}
$('vrij-nieuw').onclick=freeNew;
$('vrij-bekijk').onclick=()=>{
 const el=$('vrij-model');el.replaceChildren();el.classList.remove('hidden');
 const title=document.createElement('strong');title.textContent='Controlemodel (vergelijk dit met je eigen antwoord)';el.append(title);
 const list=document.createElement('ol');
 const texts=[`Reactie: ${freeCase.equation}`,
 `Reactievergelijking: kloppen de deeltjes, ladingen en protonoverdracht?`,
 freeCase.kind==='acid'?'De geconjugeerde base neemt H₃O⁺ op en vormt het zwakke zuur.':'Het zwakke zuur reageert met OH⁻ en vormt de geconjugeerde base en water.',
 `De verhouding n(base)/n(zuur) verandert. Daardoor verandert [H₃O⁺] en dus de pH, maar minder sterk dan zonder buffer.`,
 `Controleer of je beide buffercomponenten noemt en niet beweert dat de pH exact gelijk blijft.`];
 texts.forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});el.append(list);
};freeNew();
// Adaptieve contextopgaven: 0 = begeleid, 1 = minder hulp, 2 = zelfstandige eindopgave.
let examLevel=Number.isInteger(saved.examLevel)&&saved.examLevel>=0&&saved.examLevel<=2?saved.examLevel:0, levelHistory=Array.isArray(saved.levelHistory)?saved.levelHistory:[], examHistory=Array.isArray(saved.examHistory)?saved.examHistory:[],examQuestion=null,examHints=0,examAttempt=0,examSolved=false;
function renderExam(){
 examQuestion=maakExamenopgave();examHints=0;examAttempt=0;examSolved=false;
 const q=examQuestion;$('exam-titel').textContent=q.title;$('exam-context').textContent=q.story;
 $('exam-status').textContent=`Hulpniveau ${examLevel+1}/3 · ${['Begeleid','Minder hulp','Zelfstandig'][examLevel]} · ${examHistory.length} opgaven afgerond`;
 $('exam-stappen').replaceChildren();
 const steps=examenStappen(q,examLevel);
 steps.forEach((step,i)=>{
  const wrap=document.createElement('div');wrap.className='controls';wrap.style.padding='8px 0';
  const label=document.createElement('label');label.htmlFor='exam-in-'+i;label.textContent=examLevel===1&&i!==steps.length-1?`Bereken: ${step.label}`:`${i+1}. ${step.label}`;
  const input=document.createElement('input');input.id='exam-in-'+i;input.type='text';input.inputMode='decimal';input.placeholder=examLevel===0?'Vul je tussenantwoord in':'Je antwoord';
  const small=document.createElement('div');small.className='note';small.textContent='Eenheid: '+step.unit;
  wrap.append(label,input,small);$('exam-stappen').append(wrap);
 });
 $('exam-check').disabled=false;$('exam-next').disabled=true;$('exam-feedback').textContent='';
}
$('exam-hint').onclick=()=>{
 examHints++;
 const q=examQuestion;const steps=examLevel===2?[{hint:'Stel zelf de molbalans of concentratieverhouding op; gebruik de evenwichtsvoorwaarde Kz.'}]:q.steps;
 const text=examLevel===0?steps.map((s,i)=>`${i+1}. ${s.hint}`).join(' '):'Aanpak: '+(examLevel===2?steps[0].hint:q.steps.map(s=>s.hint).join(' '));
 $('exam-feedback').className='feedback';$('exam-feedback').textContent=text;
};
$('exam-check').onclick=()=>{
 examAttempt++;
 const q=examQuestion, steps=examenStappen(q,examLevel);
 const results=steps.map((s,i)=>beoordeelGetal(s.answer,$('exam-in-'+i).value,s.unit));
 const bad=results.findIndex(r=>!r.ok);
 if(bad>=0){$('exam-feedback').className='feedback warn';$('exam-feedback').textContent=`Stap ${bad+1}: ${results[bad].message}`;return;}
 examSolved=true;examHistory.push({correctFirst:examAttempt===1,hints:examHints});const newLevel=volgendeHulpniveau(examLevel,(levelHistory.push(examHistory.at(-1)),levelHistory));
 const advanced=newLevel>examLevel;if(newLevel!==examLevel)levelHistory=[];examLevel=newLevel;saveProgress();
 $('exam-feedback').className='feedback';$('exam-feedback').textContent=`Correct: alle ${steps.length} ${steps.length===1?'uitkomst':'uitkomsten'} kloppen. ${examHints} hints gebruikt.${advanced?' Na drie foutloze opgaven zonder hints krijg je minder hulp.':''}`;
 $('exam-check').disabled=true;$('exam-next').disabled=false;
};
$('exam-next').onclick=renderExam;renderExam();
let state=null, history=[];
const fmt=n=>Number.isFinite(n)?(n!==0&&(Math.abs(n)<.001||Math.abs(n)>=1e4)?n.toExponential(3).replace('.',','):Number(n).toFixed(4).replace(/0+$/,'').replace(/\.$/,'').replace('.',',')):'—';
const pairSelect=$('paar');
for(const [id,p] of Object.entries(PAIRS)) for(const select of [pairSelect,$('vergelijk-paar')]) {
 const opt=document.createElement('option');opt.value=id;opt.textContent=`${p.name} · pKz ${p.pKa.toFixed(2).replace('.',',')}`;select.append(opt);
}
$('vergelijk-paar').value='ammonium';
for(const source of Object.values(SOURCES)) {
 const li=document.createElement('li'),a=document.createElement('a');a.href=source.url;a.textContent=source.title;li.append(a);$('bronnenlijst').append(li);
}
$('naar-uitleg').onclick=()=>{document.querySelector('[data-tab="uitleg"]').click();$('stap-titel').scrollIntoView({block:'center'});$('volgende').focus();};
function linked(number,slider){
 $(number).addEventListener('input',()=>{if($(number).value!==''&&Number($(number).value)>=0&&Number($(number).value)<=1)$(slider).value=$(number).value;init();});
 $(slider).addEventListener('input',()=>{$(number).value=$(slider).value;init();});
}
document.querySelector('[data-tab=proberen]').addEventListener('click',()=>update('Actuele berekening.'));
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>update('Venster aangepast.'),150);});
linked('zuurcon','zuur-slider');linked('basecon','base-slider');
function init(){
 const acid=Number($('zuurcon').value),base=Number($('basecon').value),v=Number($('volume').value)/1000;
 const valid=$('zuurcon').value!==''&&$('basecon').value!==''&&Number.isFinite(acid)&&Number.isFinite(base)&&acid>=0&&base>=0&&acid+base>0&&acid<=1&&base<=1&&v>=.05&&v<=1;
 for(const id of ['zuur','base','water'])$(id).disabled=!valid;
 if(!valid){state=null;$('ph').textContent='—';$('experiment-feedback').className='feedback warn';$('experiment-feedback').textContent='! Vul beide concentraties in (0–1 mol/L, niet beide nul) en een beginvolume van 50–1000 mL. De vorige grafieken blijven staan totdat de invoer geldig is.';return;}
 state=createBuffer({pair:pairSelect.value,concentration:acid+base,volume:v,baseFraction:base/(acid+base)});
 history=[{...state}];update('Beginwaarden ingesteld. Toevoegingen zijn gewist.');
}
const ns='http://www.w3.org/2000/svg';
function el(svg,tag,attrs,text){const x=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,String(v)));if(text!==undefined)x.textContent=text;svg.append(x);return x;}
function indicatorKleur(ph,keuze){
 const mix=(a,b,t)=>{const aa=a.match(/.{2}/g).map(x=>parseInt(x,16)),bb=b.match(/.{2}/g).map(x=>parseInt(x,16));return '#'+aa.map((v,i)=>Math.round(v+(bb[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('')};
 const schaal=(onder,boven,a,b)=>mix(a,b,(ph-onder)/(boven-onder));
 if(keuze==='btb')return schaal(6,7.6,'fbe887','7ab8df');
 if(keuze==='methyloranje')return schaal(3.1,4.4,'f4aaaa','f7e194');
 if(keuze==='fenolftaleine')return schaal(8.2,10,'ffffff','eda5c8');
 if(keuze==='lakmoes')return schaal(4.5,8.3,'f1aaaa','a5bee9');
 return '#ffffff';
}
function drawParticles(r,p){
 const svg=$('deeltjes');svg.replaceChildren();
 const keuze=$('indicator')?.value||'geen';
 el(svg,'rect',{x:5,y:5,width:410,height:195,rx:14,fill:indicatorKleur(r.pH,keuze),stroke:'#bec5d2','stroke-width':2});
 // Willekeurige, vaste posities: illustratieve verhouding, geen echte deeltjesaantallen.
 const totaal=36,ct=state.nTotal/state.volume;
 const acid=Math.min(totaal,Math.max(0,Math.round((ct>0?r.acid/ct:0)*totaal)));
 const base=Math.min(totaal-acid,Math.max(0,Math.round((ct>0?r.base/ct:0)*totaal)));
 for(let i=0;i<12;i++){
   const x=24+((i*79)%370),y=24+((i*43)%150),g=el(svg,'g',{transform:`translate(${x} ${y})`});
   const w=el(g,'g',{'class':'buffer-drift',style:`animation-delay:-${(i%7)*.47}s`});
   el(w,'circle',{cx:0,cy:0,r:7,fill:'#e0393e',stroke:'#a5222b'});
   el(w,'circle',{cx:-8,cy:-7,r:3.5,fill:'#fff',stroke:'#475569'});
   el(w,'circle',{cx:8,cy:6,r:3.5,fill:'#fff',stroke:'#475569'});
 }
 for(let i=0;i<totaal;i++){
   const x=24+((i*67)%370),y=24+((i*31+17)%154);
   const g=el(svg,'g',{transform:`translate(${x} ${y})`}),w=el(g,'g',{'class':'buffer-drift',style:`animation-delay:-${(i%9)*.34}s`});
   const color=i<acid?'#7627ad':i<acid+base?'#176282':'#687184';
   if(i<acid)el(w,'circle',{cx:0,cy:0,r:7.5,fill:color,stroke:'#34304f','stroke-width':1});
   else el(w,'rect',{x:-7,y:-7,width:14,height:14,rx:3,fill:color,stroke:'#34304f','stroke-width':1});
 }
 el(svg,'text',{x:18,y:190,'font-size':12,fill:'#26314b'},`${acid} zuurvorm · ${base} basevorm · ${totaal-acid-base} overige`);
 el(svg,'rect',{x:5,y:208,width:410,height:77,rx:12,fill:'#fff8eb',stroke:'#8a5a00'});
 el(svg,'text',{x:15,y:227,'font-size':14},'Apart vergroot: ionen (geen aantalsverhouding)');
 for(const [x,label,hs] of [[63,'H₃O⁺',3],[264,'OH⁻',1]]){
  el(svg,'circle',{cx:x,cy:253,r:11,fill:'#b3261e'});
  for(let i=0;i<hs;i++){const a=i*2*Math.PI/3;el(svg,'circle',{cx:x+12*Math.cos(a),cy:253+12*Math.sin(a),r:5,fill:'#fff',stroke:'#555'})}
  el(svg,'text',{x:x+24,y:260,'font-size':17},label);
 }
 $('ion-concentraties').textContent=`[H₃O⁺] = ${fmt(r.H)} mol/L · [OH⁻] = ${fmt(r.OH)} mol/L`;
 $('structuur-noot').textContent=drawStructures($('structuur'),state.pair,p.acid,p.base);
}
function plot(svgId,data,keys,range,label){
 const svg=$(svgId);svg.replaceChildren();
 const width=Math.max(280,svg.clientWidth||420),L=72,T=30,W=width-90,H=190;
 svg.setAttribute('viewBox',`0 0 ${width} 340`);
 const xs=data.points.map(p=>p.x),xr=axisRange([...xs,data.marker.x],0),dx=xr.max-xr.min||1;
 const x=n=>L+(n-xr.min)/dx*W,y=n=>T+H-(n-range.min)/(range.max-range.min)*H;
 el(svg,'title',{},label+'; '+data.label);
 for(let i=0;i<=4;i++){
  const yy=T+H-i*H/4;
  el(svg,'line',{x1:L,y1:yy,x2:L+W,y2:yy,stroke:'#d5d9e3'});
  el(svg,'text',{x:L-9,y:yy+5,'font-size':16,'text-anchor':'end'},fmt(range.min+(range.max-range.min)*i/4));
  const xv=xr.min+dx*i/4;el(svg,'text',{x:x(xv),y:T+H+22,'font-size':16,'text-anchor':i===0?'start':i===4?'end':'middle'},fmt(xv));
 }
 el(svg,'line',{x1:L,y1:T,x2:L,y2:T+H,stroke:'#505877'});
 for(const [key,color,dash] of keys){
  el(svg,'polyline',{points:data.points.map(p=>`${x(p.x)},${y(p[key])}`).join(' '),fill:'none',stroke:color,'stroke-width':3,'stroke-dasharray':dash||'none','data-series':key});
  el(svg,'circle',{cx:x(data.marker.x),cy:y(data.marker[key]),r:6,fill:color,stroke:'#fff','stroke-width':2,'data-marker':key,'data-value':data.marker[key],'data-x':data.marker.x});
 }
 el(svg,'text',{x:L,y:18,'font-size':17},label);
 const caption=el(svg,'text',{x:L+W/2,y:282,'font-size':16,'text-anchor':'middle'});
 const words=data.label.split(' '),parts=[''];for(const word of words){if((parts.at(-1)+' '+word).length>Math.floor(W/8))parts.push(word);else parts[parts.length-1]+=(parts.at(-1)?' ':'')+word;}parts.forEach((t,i)=>el(caption,'tspan',{x:L+W/2,dy:i?19:0},t));
}
function compare(){
 if(!state)return;
 const other=$('vergelijk-paar').value,same=evaluate(state),second=evaluate({...state,pair:other});
 $('vergelijk-uitkomst').textContent=`${PAIRS[state.pair].name}: pKz ${fmt(PAIRS[state.pair].pKa)}, pH ${fmt(same.pH)}. ${PAIRS[other].name}: pKz ${fmt(PAIRS[other].pKa)}, pH ${fmt(second.pH)}.`;
}
$('indicator')?.addEventListener('change',()=>update('Indicator aangepast.'));
function update(note){
 if(!state)return;
 const r=evaluate(state),p=PAIRS[state.pair],hz=r.acid,z=r.base,ka=10**-p.pKa,ref=REFERENCES[state.pair];
 $('bronnenstatus').textContent=`Literatuur rond 25 °C: ${SOURCES[ref.source].title}. Gebruikte pKz ${fmt(p.pKa)}; referentie ${fmt(ref.reference)}. BINAS tabel 49 (298 K): Kz ${fmt(BINAS.values[state.pair].ka)} en pKz ${fmt(BINAS.values[state.pair].pKa)}. Berekende Kz = 10^(−pKz); de tabel rondt beide kolommen apart af.`;
 $('ph').textContent=fmt(r.pH);
 $('modelstatus').textContent=r.bufferRegion?'Binnen gebruikelijk verhoudinggebied (vuistregel)':r.approximateValid?'Buiten gebruikelijk verhoudinggebied':'Geselecteerde buffercomponent stoichiometrisch uitgeput';
 const stapKaart=(titel,waarde)=>{const kaart=document.createElement('section');kaart.className='buffer-stap';const kop=document.createElement('strong');kop.textContent=titel;const tekst=document.createElement('span');tekst.className='waarde';tekst.textContent=waarde;kaart.append(kop,tekst);return kaart;};
 const formule=$('live-formule');formule.replaceChildren();
 formule.append(
  stapKaart('1. Gegeven zuur en zuurconstante',`${p.name}\npKz = ${fmt(p.pKa)}\nKz = ${fmt(ka)}`),
  stapKaart('2. Evenwichtsvoorwaarde','Kz = [H₃O⁺] × [Z] / [HZ]\n[H₃O⁺] = Kz × [HZ] / [Z]'),
  stapKaart('3. Actuele evenwichtsconcentraties',`[HZ] = ${fmt(hz)} mol/L\n[Z] = ${fmt(z)} mol/L\n[Z]/[HZ] = ${Number.isFinite(r.ratio)?fmt(r.ratio):'niet gedefinieerd'}`),
  stapKaart('4. Concentratie oxoniumionen',`[H₃O⁺] = ${fmt(r.H)} mol/L\nDit is het numerieke evenwichtsresultaat.`),
  stapKaart('5. Bereken de pH',`pH = −log[H₃O⁺]\npH = ${fmt(r.pH)}`),
  stapKaart('Extra: de bufferbenadering',`${r.modelNote}\npH ≈ pKz + log([Z]/[HZ])\nBenadering vanuit de bereiding: ${r.approximation===null?'niet toepasbaar':'pH ≈ '+fmt(r.approximation)}${r.approximation!==null&&!r.approximationReliable?' · onvoldoende nauwkeurig (verschil > 0,05 pH)':''}.\nDe numerieke uitkomst en de bereidingsbenadering zijn niet hetzelfde rekenproces.`)
 );
 const fraction=$('concentratiebreuk');fraction.replaceChildren();
 fraction.append('[H₃O⁺] = Kz × ');
 const breuk=document.createElement('span');breuk.className='fraction';
 for(const text of [`[${p.acid}] = ${fmt(hz)} mol/L`,`[${p.base}] = ${fmt(z)} mol/L`]){const part=document.createElement('span');part.textContent=text;breuk.append(part);}
 fraction.append(breuk,` = ${fmt(ka*hz/z)} mol/L`);
 $('hoeveelheid').textContent=`Actueel: n(zuurvorm) = ${fmt(r.acidMoles*1000)} mmol · n(basevorm) = ${fmt(r.baseMoles*1000)} mmol · V = ${fmt(r.volume*1000)} mL. Alle bufferstof: ${fmt(state.nTotal/state.volume)} mol/L.${p.poly?' Overige vormen: '+r.otherSpecies.filter(x=>x.concentration!==hz&&x.concentration!==z).map(x=>fmt(x.concentration)+' mol/L (lading '+x.charge+')').join('; '):''}`;
 $('experiment-feedback').className='feedback'+(!r.bufferRegion?' warn':'');$('experiment-feedback').textContent='! '+note;
 drawParticles(r,p);
 const d=graphData(state,history),all=d.points.concat([d.marker]);
 plot('congrafiek',d,[['acid','#6d28d9'],['base','#176282','7 4']],{min:0,max:Math.max(...all.flatMap(v=>[v.acid,v.base]))*1.08||1},'Concentratie (mol/L)');
 plot('phgrafiek',d,[['pH','#885025']],axisRange(all.map(v=>v.pH)),'pH');
 $('congrafiek-tekst').textContent=`Actueel bij x = ${fmt(d.marker.x)}: zuur ${fmt(r.acid)} mol/L, base ${fmt(r.base)} mol/L.`;
 $('phgrafiek-tekst').textContent=`Actueel bij dezelfde x = ${fmt(d.marker.x)}: pH ${fmt(r.pH)}.`;
 $('grafiek-uitleg').textContent=d.mode==='toevoeging'?'Grafieken tonen jouw opeenvolgende zuur/base-toevoegingen; x is netto toegevoegde mmol OH⁻ min mmol H₃O⁺. Een teruggaande lijn hoort bij terugtitreren. Bij verdunnen begint een nieuwe reeks.':'Grafieken scannen beginsamenstellingen bij dezelfde totale hoeveelheid, hetzelfde actuele volume en dezelfde toevoegingen. X is de analytische beginfractie base, niet de actuele evenwichtsfractie. De marker gebruikt dezelfde solver als de lijn.';
 compare();
}
function add(which){
 if(!state)return;
 const before=evaluate(state).pH;
 state=addReagent(state,which==='zuur'?'acid':which==='base'?'base':'water',which==='water'?.05:.001);
 if(which==='water')history=[{...state}];else history.push({...state});
 const delta=evaluate(state).pH-before,expected=Math.abs(delta)<.01?'same':delta>0?'up':'down';
 const prediction=$('voorspelling').value;
 const feedback=prediction?` Je voorspelling ${prediction===expected?'past bij':'wijkt af van'} de berekening; ΔpH = ${fmt(delta)} (minder dan 0,01 telt hier als vrijwel gelijk).`:'';
 update((which==='water'?'50 mL water toegevoegd; nieuwe grafiekreeks.':which==='zuur'?'1 mmol sterk zuur toegevoegd.':'1 mmol sterke base toegevoegd.')+feedback);
 $('voorspelling').value='';
}
pairSelect.addEventListener('change',init);$('volume').addEventListener('input',init);
$('zuur').onclick=()=>add('zuur');$('base').onclick=()=>add('base');$('water').onclick=()=>add('water');$('reset').onclick=init;$('vergelijk-paar').onchange=compare;init();
window.__labStarted=true;
})();
