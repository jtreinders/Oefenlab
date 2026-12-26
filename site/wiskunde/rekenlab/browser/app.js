// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {renderScale as tekenMeetschaal} from './meetprecisie/schaal.js';
import {tekenStippenpatroon,tekenNetwerk} from './opgaven5c/modelbeeld.js';
import {schaalVoorReeksen} from './opgaven5b/grafiekmodel.js';
import {tekenCirkeldiagram} from './opgaven5b/cirkeldiagram.js';
import {tekenRuimtebeeld} from './opgaven5a/ruimtebeeld.js';
import {tekenMeetbeeld} from './opgaven4z/beeld.js';
import {mountRound4v} from './opgaven4v/ui.js';
import {mountRound4u} from './opgaven4u/ui.js';
import {mountRound4t} from './opgaven4t/ui.js';
import {mountRound4s} from './opgaven4s/ui.js';
import {mountStatistics,barDiagram,frequencyTable} from './gegevens4q/onderdelen.js';
import {mountGeometry} from './meetkunde4p/geometry-ui.js';
import {mountFields} from './structured-fields.js';
import {mountPrecision} from './precision-ui.js';
import {deliverResult} from './delivery.js';
import {mountIntegerLine} from './integer-line.js';
import {skills} from './skills.js';
import {parse} from './rational.js';
import {labRoot} from './paths.js';
import {heeftVakuitleg,uitlegPerVaardigheid,heeftStappenbeelden,stappenbeelden} from './uitleg/index.js';
import {maakStappenspeler} from './uitleg/speler.js';
import {zetHulp} from './uitleg/hulpknop.js';
import {diagnosticLimit} from './diagnostiek.js';
import {repetitionSkills} from './slimme-herhaling.js';
import {startAdvice,startNames,startTarget} from './startadvies.js';
const diagnosticSummary = summary => summary?.contractVersion === 'diagnostic-1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabNames = new Map([['oefenen', 'practice'], ['vrij', 'free'], ['uitleg', 'explain']]);
const tabParams = new Map(Array.from(tabNames, ([param, name]) => [name, param]));

export async function startRekenlab(root, {scope, defaultTab = 'practice'} = {}) {
const $ = id => root.querySelector('#' + id);
const available = scope ? scope.map(id => skills[id]) : Object.values(skills);
const params = new URLSearchParams(location.search);
const worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'}),calls=new Map();
let initializing=true, workerReady=false, workerFailed=false, navigationFailures=0, snapshotStored=false, deliveryPending=0, deliveryUnsafe=false;
let callId=0,snapshot=null,q=null,answered=false,free=false,tab='practice',graph=null,lastSummary=null,busy=false;
let disposeLine=()=>{},hintIndex=0,lastCheckedAnswer,structuredFields=null,statisticsFields=null,representationHelp=null;
const inDiagnostic = () => !free && snapshot?.session?.mode === 'diagnostic';
const readOnlyCalls = new Set(['preview', 'checkPreview', 'summary']);
const changedSave = 'Je voortgang is gewijzigd op een andere pagina. Vernieuw deze pagina om verder te gaan.';
let knownSave;
function hasNewerSave(){
 try {
  return knownSave !== undefined && localStorage.getItem('rekenlab_v1') !== knownSave;
 } catch {
  return false;
 }
}
function rpc(method,...args){
 return new Promise((resolve,reject)=>{
  if(workerFailed){reject(Error('Rekenkern niet beschikbaar. Vernieuw de pagina.'));return;}
  if(!readOnlyCalls.has(method)&&hasNewerSave()){
   $('storage').textContent = changedSave;
   reject(Error(changedSave));
   return;
  }
  const id=++callId;
  calls.set(id,{resolve,reject,method});
  worker.postMessage({id,method,args});
 });
}
worker.onmessage=({data})=>{
 workerReady=true;
 const call=calls.get(data.id);
 if(!call)return;
 calls.delete(data.id);
 if(data.error){call.reject(Error(data.error));return;}
 if(!readOnlyCalls.has(call.method) && hasNewerSave()){
  $('storage').textContent = changedSave;
  call.reject(Error(changedSave));
  return;
 }
 snapshot=data.snapshot;
 if(!readOnlyCalls.has(call.method)) save();
 call.resolve(data.value);
};
worker.onerror=event=>{if(!workerReady)import('./vers-laden.js').then(m=>m.laadVersOpnieuw(event?.message||'Rekenkern start niet')).catch(()=>{});workerFailed=true;navigationFailures++;$('start').disabled=true;$('storage').textContent='De rekenkern kan niet starten. Vernieuw de pagina of meld dit aan je docent.';for(const c of calls.values())c.reject(Error('Rekenkern niet beschikbaar'));calls.clear();};
function save(){
 try {
  const raw=JSON.stringify(snapshot);
  localStorage.setItem('rekenlab_v1',raw);
  knownSave=localStorage.getItem('rekenlab_v1');
  snapshotStored=knownSave===raw;
  if(!snapshotStored)throw Error('Opslag niet bevestigd');
  $('storage').textContent='Je voortgang wordt alleen in deze browser bewaard.';
 } catch {
  snapshotStored=false;
  $('storage').textContent='Opslaan is geblokkeerd of niet bevestigd. Je voortgang is niet veilig opgeslagen. Als je weggaat, kun je voortgang verliezen. Blijf op deze pagina om verder te oefenen.';
 }
}
function notice(message,kind='info'){$('feedback').hidden=false;$('feedback').className=`ol-feedback is-${kind}`;$('feedback').textContent=message;}
async function action(fn){if(busy)return;busy=true;try{await fn();}catch(e){navigationFailures++;notice('! '+e.message,'hint');}finally{busy=false;}}
const skillLabel = skill => skill.leerweg ? `${skill.label} (${skill.leerweg})` : skill.label;
function options(){
 const mod = $('module').value;
 const choices = available.filter(skill => mod === 'all' || skill.module === mod);
 $('skill').innerHTML = '<option value="all">Alle vaardigheden in deze keuze</option>' +
  choices.map(skill => `<option value="${skill.id}">${esc(skillLabel(skill))}</option>`).join('');
}
const moduleSelect = $('module');
const requestedSkill = available.find(skill => skill.id === params.get('vaardigheid'));
if(scope){
 const allowedModules = new Set(available.map(skill => skill.module));
 for(const option of [...moduleSelect.options]){
  if(option.value !== 'all' && !allowedModules.has(option.value)) option.remove();
 }
 moduleSelect.value = 'all';
 moduleSelect.closest('label').hidden = allowedModules.size === 1;
}
const requestedModule = params.get('module');
if([...moduleSelect.options].some(option => option.value === requestedModule)) moduleSelect.value = requestedModule;
if(requestedSkill && requestedModule !== 'all') moduleSelect.value = requestedSkill.module;
moduleSelect.addEventListener('change', options);
options();
if(requestedSkill) $('skill').value = requestedSkill.id;
$('skill-count').textContent = `Deze proef bevat ${available.length} vaardigheden. `;

const explainSkill = $('explain-skill');
for(const skill of available) explainSkill.append(new Option(skillLabel(skill),skill.id));
function renderExplanation(){
 const id = explainSkill.value;
 const article = $('skill-explanation');
 const showSkill = heeftVakuitleg(id);
 $('general-explanation').hidden = showSkill;
 article.hidden = !showSkill;
 article.replaceChildren();
 if(!showSkill) return;

 const {titel,voorkennis,uitleg,voorbeeld,stappen,valkuil,oefenen,toepassen,herhalen,animatie} = uitlegPerVaardigheid.get(id);
 function addText(tag,text){
  const element = document.createElement(tag);
  element.textContent = text;
  article.append(element);
 }
 addText('h2',titel);
 if(voorkennis){
  addText('h3','Dit weet je al');
  addText('p',voorkennis);
 }
 addText('p',uitleg);
 addText('h3','Voorbeeld');
 addText('p',voorbeeld);
 if(stappen?.length){
  const lijst = document.createElement('ol');
  for(const stap of stappen){
   const item = document.createElement('li');
   item.textContent = stap;
   lijst.append(item);
  }
  if(heeftStappenbeelden(id)){
   article.append(maakStappenspeler({titel, inleiding:voorbeeld, stappen, beelden:stappenbeelden.get(id)}));
   const alles = document.createElement('details');
   alles.className = 'stap-tekstlijst';
   const kop = document.createElement('summary');
   kop.textContent = 'Alle stappen als tekst';
   alles.append(kop, lijst);
   article.append(alles);
  } else article.append(lijst);
 }
 const hulp = document.createElement('div');
 article.append(hulp);
 zetHulp(hulp, id, titel, naarUitleg);
 if(valkuil){
  addText('h3','Let op');
  addText('p',valkuil);
 }
 for(const [kop,tekst] of [['Oefenen',oefenen],['Toepassen',toepassen],['Herhalen',herhalen]]){
  if(tekst){
   addText('h3',kop);
   addText('p',tekst);
  }
 }
 if(typeof animatie?.bron === 'string' && animatie.bron.trim()){
  const url = new URL(animatie.bron, labRoot);
  if(url.origin === labRoot.origin){
   const video = document.createElement('video');
   video.src = url.href;
   video.controls = true;
   video.playsInline = true;
   video.preload = 'none';
   video.setAttribute('aria-label',animatie.titel || titel);
   article.append(video);
  }
 }
}
// Sprong vanuit een hulptekst naar een andere vaardigheid in dit lab, en terug.
function naarUitleg(id){
 if(!available.some(skill => skill.id === id)) return;
 explainSkill.value = id;
 explainSkill.dispatchEvent(new Event('change'));
 const kop = $('skill-explanation').querySelector('h2');
 kop.tabIndex = -1;
 kop.focus();
}
// In een los rekenonderdeel ("Rekenen, …") opent Uitleg op de eerste vaardigheid met vakuitleg,
// niet op de algemene uitleg (besluit JT 10-12-2026). Het volledige Rekenlab blijft op de algemene uitleg.
function uitlegKeuze(){
 const gekozen = $('skill').value;
 if(gekozen !== 'all' || !scope) return gekozen;
 const kandidaten = available.filter(skill => moduleSelect.value === 'all' || skill.module === moduleSelect.value);
 return kandidaten.find(skill => heeftVakuitleg(skill.id))?.id ?? 'all';
}
explainSkill.addEventListener('change',()=>{
 const id = explainSkill.value;
 const skill = skills[id];
 if(skill && moduleSelect.value !== 'all' && moduleSelect.value !== skill.module){
  moduleSelect.value = skill.module;
  options();
 }
 $('skill').value = id;
 renderExplanation();
});

function selected(){
 return $('skill').value === 'all'
  ? available.filter(skill => moduleSelect.value === 'all' || skill.module === moduleSelect.value).map(skill => skill.id)
  : [$('skill').value];
}
const initialExercise = $('exercise');
const exerciseTemplate = initialExercise.cloneNode(true);
const views = new Map([['practice', {element:initialExercise}]]);
let restoredPractice = null;
let outsidePractice = false;
async function transferOutsideResult(summary){
 outsidePractice = true;
 $('outside-practice-text').textContent = 'De vorige reeks wordt aan Rekenhuis overgedragen. ';
 deliveryPending++;
 try{
  await deliverResult(summary);
  outsidePractice = false;
 }catch{
  navigationFailures++;
  $('outside-practice-text').textContent = 'De beloning voor je vorige reeks is nog niet bevestigd. ';
 }finally{
  deliveryPending--;
  updatePanels();
 }
}
function switchExercise(next){
 const current = free ? 'free' : 'practice';
 if(next === current) return;
 views.get(current).state = {q, answered, graph, disposeLine, hintIndex, lastCheckedAnswer,
  structuredFields, statisticsFields, representationHelp};
 if(!views.has(next)){
  views.set(next, {element:exerciseTemplate.cloneNode(true),
   state:{q:null, answered:false, graph:null, disposeLine:()=>{}, hintIndex:0,
    lastCheckedAnswer:undefined, structuredFields:null, statisticsFields:null, representationHelp:null}});
 }
 const view = views.get(next);
 views.get(current).element.replaceWith(view.element);
 ({q, answered, graph, disposeLine, hintIndex, lastCheckedAnswer, structuredFields,
   statisticsFields, representationHelp} = view.state);
 free = next === 'free';
 bindExercise();
}
const openOpdrachten = new Map([
 ['rk.m.001', {id:'eigen-meetplan', label:'Maak een eigen meetplan'}],
 ['rk.m.002', {id:'schatten', label:'Maak een vrije schatting'}],
]);
const openOpdracht = document.createElement('a');
openOpdracht.className = 'ol-btn-ghost';
$('start').after(openOpdracht);
function updateOpenOpdracht(){
 const opdracht = openOpdrachten.get($('skill').value);
 openOpdracht.hidden = !opdracht;
 if(opdracht){
  openOpdracht.href = new URL(`open-antwoorden/?opdracht=${opdracht.id}`,labRoot).href;
  openOpdracht.textContent = opdracht.label;
 }
}
moduleSelect.addEventListener('change',updateOpenOpdracht);
$('skill').addEventListener('change',updateOpenOpdracht);
function updatePanels(){
 updateOpenOpdracht();
 const practice = tab === 'practice';
 $('explain').hidden = tab !== 'explain';
 $('exercise').hidden = tab === 'explain' || !q;
 const diagnosticResult = diagnosticSummary(lastSummary);
 $('result').hidden = !practice || !!q || !lastSummary || diagnosticResult;
 $('diagnostic-result').hidden = !practice || !!q || !diagnosticResult;
 $('setup').hidden = tab === 'explain' || !!q || (practice && !!lastSummary);
 $('outside-practice').hidden = !practice || !outsidePractice;
 $('start').disabled = workerFailed || initializing || (practice && outsidePractice);
 $('start').textContent = practice ? 'Start tien opgaven' : 'Probeer een losse opgave';
 $('learning-routes').hidden = Boolean(scope) || !practice || $('setup').hidden;
 if(!$('learning-routes').hidden){
  const hasRepetition = repetitionSkills(snapshot?.learner).length > 0;
  $('start-diagnostic').disabled = $('start').disabled;
  $('start-repetition').disabled = $('start').disabled || !hasRepetition;
  $('repetition-info').textContent = hasRepetition
   ? 'Oefen tien opgaven over onderwerpen waarbij je eerder een fout maakte of hulp gebruikte.'
   : 'Na een fout of een antwoord met hulp kan Rekenlab opgaven voor je kiezen.';
 }
}
async function setTab(next){
 tab = next;
 for(const button of root.querySelectorAll('[data-tab]')){
  button.setAttribute('aria-selected', String(button.dataset.tab === tab));
 }
 if(tab === 'explain'){
  explainSkill.value = uitlegKeuze();
  renderExplanation();
 }else{
  $('skill-explanation').querySelector('video')?.pause();
  switchExercise(tab);
 }
 if(tab === 'practice' && restoredPractice){
  const restored = restoredPractice;
  restoredPractice = null;
  await resumeExercise(restored);
 }
 updatePanels();
}
for(const button of root.querySelectorAll('[data-tab]')){
 button.onclick = () => {
  if(!initializing) action(async()=>{
   const next = button.dataset.tab;
   await setTab(next);
   const url = new URL(location.href);
   const param = tabParams.get(next);
   if(url.searchParams.get('tab') !== param){
    url.searchParams.set('tab', param);
    history.replaceState(history.state, '', url);
   }
  });
 };
}
function consumeAdviceLink(){
 const url=new URL(location.href);
 if(!url.searchParams.has('advies'))return;
 url.searchParams.delete('advies');
 history.replaceState(history.state,'',url);
}
$('start').onclick=()=>action(async()=>{
 if(!free){
  if(outsidePractice) return;
  lastSummary=null;
 }
 const seed=crypto.getRandomValues(new Uint32Array(1))[0];
 q=free
  ? await rpc('preview',{skillId:selected()[0],tier:1,seed})
  : await rpc('start',{skillIds:selected(),scope,mode:$('mode').value,seed});
 if(!free)consumeAdviceLink();
 render();
 updatePanels();
});
for(const [id,mode] of [['start-diagnostic','diagnostic'],['start-repetition','repeat']]){
 $(id).onclick=()=>action(async()=>{
  if(scope || outsidePractice || tab!=='practice' || q || lastSummary)return;
  const seed=crypto.getRandomValues(new Uint32Array(1))[0];
  q=await rpc('start',{mode,seed});
  consumeAdviceLink();
  render();
  updatePanels();
 });
}
const displayNumber=value=>String(value).replace(/(\d)\.(\d)/g,'$1,$2');
function table(xs,ys,editable){return `<div class="table-wrap"><table><caption>Tabel met x en y</caption><tbody><tr><th scope="row">x</th>${xs.map(x=>`<td>${displayNumber(x)}</td>`).join('')}</tr><tr><th scope="row">y</th>${ys.map((y,i)=>`<td>${editable||y===null?`<label><span class="ol-sr">y bij x = ${displayNumber(xs[i])}</span><input class="ol-input table-value" inputmode="decimal" data-index="${i}" autocomplete="off"></label>`:esc(displayNumber(y))}</td>`).join('')}</tr></tbody></table></div>`;}
function render(){
 disposeLine();disposeLine=()=>{};structuredFields=null;statisticsFields=null;representationHelp=null;hintIndex=!free&&(q.skillId==='rk.m.010'||q.data?.fraction4o||['structured-fields','statistics-4q'].includes(q.presentation))?(snapshot.session?.pending?.hintLevel||0):0;lastCheckedAnswer=undefined;answered=false;graph=null;$('setup').hidden=true;$('exercise').hidden=false;$('feedback').hidden=true;$('next').hidden=true;$('next').classList.remove('ol-btn');$('next').classList.add('ol-btn-ghost');$('check').hidden=false;$('check').textContent='Controleer';$('visual').innerHTML='';$('inputs').innerHTML='';
 const results=snapshot.session?.results??[];
 const questionNumber=results.length+(results.at(-1)?.questionId===q.questionId?0:1);
 const diagnostic=inDiagnostic(),repeat=!free&&snapshot.session?.mode==='repeat';
 $('progress').textContent=free?'Vrij proberen · telt niet mee':diagnostic
  ?`Starttoets · opgave ${questionNumber} · maximaal ${diagnosticLimit}`
  :`${repeat?'Slim herhalen · ':''}Opgave ${questionNumber} van 10`;
 $('bar').hidden=free||diagnostic;$('bar').value=snapshot.session?.results.length||0;
 $('reset').hidden=false;
 $('abort').textContent=diagnostic?'Stop en bekijk je antwoorden':'Stop deze reeks';
 $('level').textContent=`${skills[q.skillId].label} · stap ${q.tier} van 5`+(!free&&snapshot.session?.pending?.diagnostic?' · voorvaardigheid':'');$('prompt').textContent=q.prompt;$('prompt').classList.toggle('is-short-calculation',q.prompt.trim().length<=32&&/[=?:×÷+−-]/.test(q.prompt));
 const p=q.presentation,d=q.data||{};
 if(p==='statistics-4q'){
  let savedDraft;
  if(!free)try{savedDraft=JSON.parse(localStorage.getItem('rekenlab_statistics_draft'));}catch{}
  statisticsFields=mountStatistics($('visual'),$('inputs'),d,{
   questionId:q.questionId,saved:savedDraft,formId:'answer-form',instructionId:'answer-instruction',
   onDraft(draft){if(!free)try{localStorage.setItem('rekenlab_statistics_draft',JSON.stringify(draft));}catch{}}
  });
 }
 if(p==='structured-fields'){
  structuredFields=mountFields($('inputs'),q.questionId,d.fields,{store:(!d.round4s&&!d.round4t&&!d.round4u&&!d.round4v)||!free});
  if(d.meetbeeld?.soort==='meetschaal'){
   tekenMeetschaal($('visual'),d.meetbeeld.schaal,d.meetbeeld.eenheid);
  }else if(d.meetbeeld){
   const teken=['coordinaten','rechthoekige-driehoek'].includes(d.meetbeeld.soort)?tekenRuimtebeeld:tekenMeetbeeld;
   $('visual').append(teken(d.meetbeeld,structuredFields));
  }
  if(d.modelbeeld?.soort==='stippenpatroon')$('visual').append(tekenStippenpatroon(d.modelbeeld));
  if(d.modelbeeld?.soort==='netwerk'){
   $('visual').append(tekenNetwerk(d.modelbeeld));
   for(const tabel of d.modelbeeld.tafels)$('visual').insertAdjacentHTML('beforeend',frequencyTable(tabel));
  }
  if(d.verbandbeeld) toonVerbandbeeld(d.verbandbeeld);
  if(d.round4xVisual?.soort==='grafiek'){
   const {lijnen,punten,xStep}=d.round4xVisual;
   setupGraph('graph-read',{bounds:lijnen,shown:punten,xStep,connectPoints:true});
   const alternatief=document.createElement('details');
   alternatief.innerHTML='<summary>Grafiekpunten als tabel</summary>'+
    table(punten.map(punt=>punt.x),punten.map(punt=>punt.y),false);
   $('visual').append(alternatief);
  }
  if(d.round4xVisual?.soort==='tabellen')mountRound4v($('visual'),{id:q.skillId,visual:d.round4xVisual},structuredFields);
  if(d.round4v)mountRound4v($('visual'),d.round4v,structuredFields);
  if(d.round4u)mountRound4u($('visual'),d.round4u,structuredFields);
  if(d.round4t)mountRound4t($('visual'),d.round4t,structuredFields,{questionId:q.questionId,store:!free});
  if(d.round4s){
   const current=q;
   mountRound4s($('visual'),d.round4s,structuredFields,()=>{
    if(!free&&!answered&&q===current&&!representationHelp){
     representationHelp=rpc('help');
     representationHelp.catch(error=>notice('! '+error.message,'hint'));
    }
   });
  }
  if(d.geometry){
   const current=q;
   const redraw=mountGeometry($('visual'),d.geometry,{
    onSelect:d.fields.some(field=>field.id==='rand')?option=>structuredFields.select('rand',option):undefined,
    onHelp:()=>{
     if(!free&&!answered&&q===current&&!representationHelp){
      representationHelp=rpc('help');
      representationHelp.catch(error=>notice('! '+error.message,'hint'));
     }
    }
   });
   structuredFields.onChange(redraw);
  }
 }
 if(d.measurementPrecision)mountPrecision($('visual'),q,{representation:snapshot.session?.pending?.scaleRepresentation||'visual',onRepresentation:value=>{if(!free&&!answered)rpc('representation',value).catch(e=>notice('! '+e.message,'hint'));}});
 if(d.percentChangeTerms)$('visual').innerHTML='<section class="percent-reference" aria-label="Begrippen bij procentuele verandering"><dl>'+d.percentChangeTerms.map(([term,meaning])=>'<dt>'+esc(term)+'</dt><dd>'+esc(meaning)+'</dd>').join('')+'</dl></section>';
 if(q.skillId==='rk.v.005'){
  const lines=q.prompt.split('\n'),rows=lines.filter(line=>/^\d+ \| /.test(line));
  $('prompt').textContent=lines.filter(line=>!rows.includes(line)&&!line.startsWith('Aantal eenheden |')).join(' ');
  $('visual').innerHTML='<div class="table-wrap"><table class="ratio-table"><caption>Getoonde prijzen</caption><thead><tr><th scope="col">Aantal eenheden</th><th scope="col">Prijs in euro</th></tr></thead><tbody>'+rows.map(row=>'<tr>'+row.split('|').map(cell=>'<td>'+esc(displayNumber(cell.trim()))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }

 if(d.visual?.kind==='reference-wholes'){
  const {widths,marks,wholes}=d.visual;
  const edges=widths.reduce((positions,width)=>[...positions,positions.at(-1)+width*17],[0]);
  const cells=widths.map((width,i)=>`<rect x="${edges[i]+2}" y="52" width="${width*17}" height="31" fill="${marks[i]?'var(--vak-soft)':'white'}" stroke="currentColor"/>${marks[i]?`<text x="${edges[i]+2+width*8.5}" y="74" text-anchor="middle" fill="currentColor">×</text>`:''}`).join('');
  const frames=wholes.map(({code,end},i)=>{
   const y=21+i*15,x=edges[end]+2;
   return `<text x="2" y="${y-3}" font-size="13" fill="currentColor">Geheel ${code}</text><path d="M2 ${y+3} V${y} H${x} V84" fill="none" stroke="currentColor" stroke-width="2" ${i?'stroke-dasharray="4 3"':''}/>`;
  }).join('');
  const description=widths.map((width,i)=>`Stuk ${i+1}: breedte ${width}${marks[i]?', met ×':''}.`).join(' ');
  $('visual').innerHTML=`<svg role="img" aria-label="Strook met twee eindlijnen. Lees ook Strook in woorden." viewBox="0 0 ${edges.at(-1)+5} 88" width="${edges.at(-1)+5}" style="max-width:100%">${cells}${frames}</svg><details><summary>Strook in woorden</summary><p>${esc(description)}</p><p>${wholes.map(({code,end})=>`Geheel ${code} heeft een ${code===1?'doorgetrokken':'gestreepte'} lijn en eindigt na stuk ${end}.`).join(' ')}</p></details>`;
 }
 if(d.foundation4m&&d.visual?.kind==='line'){
  disposeLine=mountIntegerLine($('visual'),d.visual,()=>{if(!free&&!answered)action(async()=>{await rpc('help');notice('! Je telt met ondersteuning.','hint');});});
 }
 if(d.foundation4m&&d.visual?.kind==='array'){
  const cells=d.visual.cells;
  const size=26,gap=3,cols=cells[0].length;
  const caption=cells.map(row=>`<p>${esc('Rij: '+row.map(cell=>cell?'donker':'licht').join(', ')+'.')}</p>`).join('');
  $('visual').innerHTML=`<svg role="img" aria-label="Rechthoekige ordening. Zie de beschrijving eronder." viewBox="0 0 ${cols*size} ${cells.length*size}" width="${cols*size}" style="max-width:100%">${cells.flatMap((row,y)=>row.map((cell,x)=>`<rect x="${x*size+1}" y="${y*size+1}" width="${size-gap}" height="${size-gap}" fill="${cell?'var(--vak)':'var(--vak-soft)'}" stroke="var(--vak)"/>`)).join('')}</svg><details><summary>Ordening in woorden</summary>${caption}</details>`;
 }
 if(p==='whole-numberline'||p==='decimal-numberline')disposeLine=mountIntegerLine($('visual'),d,()=>{if(!free&&!answered)action(async()=>{await rpc('help');notice('! Je telt met ondersteuning. Bereken zelf het getal op de lijn.','hint');});},{onSelect:d.task==='place'?index=>{if($('answer'))$('answer').value=index===null?'':String(index);}:null});
 if(['table-read','table-fill','table-input','graph'].includes(p))$('visual').innerHTML=table(d.xs,d.ys,p==='table-input'||p==='graph');
 if(p==='strip')$('visual').innerHTML=`<div role="img" aria-label="${d.n} gekleurde delen; één geheel heeft ${d.d} gelijke delen">${Array.from({length:d.units||1},(_,unit)=>`<div>${d.units>1?`<span class="ol-muted">Geheel ${unit+1}</span>`:''}<div class="strip">${Array.from({length:d.d},(_,i)=>`<span class="${unit*d.d+i<d.n?'filled':''}"></span>`).join('')}</div></div>`).join('')}</div>`;
 if(p==='numberline'){
  const units=d.units||1,parts=units*d.d;
  $('visual').innerHTML=`<svg viewBox="0 0 600 110" role="img" aria-label="Getallenlijn van 0 tot ${units}; elk geheel heeft ${d.d} gelijke stappen, gekleurd tot stap ${d.n}"><line x1="30" y1="45" x2="570" y2="45" stroke="var(--ol-ink)"/><line x1="30" y1="45" x2="${30+540*d.n/parts}" y2="45" stroke="var(--vak)" stroke-width="8"/>${Array.from({length:parts+1},(_,i)=>`<line x1="${30+540*i/parts}" x2="${30+540*i/parts}" y1="35" y2="55" stroke="var(--ol-ink)"/>`).join('')}${Array.from({length:units+1},(_,i)=>`<text x="${25+540*i/units}" y="90">${i}</text>`).join('')}</svg>`;
 }
 if(['points','graph','graph-read'].includes(p))setupGraph(p,d);
 if(!['points','graph','table-input','table-fill','structured-fields','statistics-4q'].includes(p))$('inputs').innerHTML='<label class="answer">Jouw antwoord<input id="answer" class="ol-input" autocomplete="off" spellcheck="false"></label>';
 if(d.options){
  $('inputs').innerHTML='<div class="choice-options" role="group" aria-label="Kies één antwoord">'+d.options.map(o=>`<button type="button" class="ol-btn-ghost" data-choice="${esc(o.value)}" aria-pressed="false">${esc(o.label)}</button>`).join('')+'</div><input id="answer" type="hidden" value="">';
  for(const button of root.querySelectorAll('[data-choice]'))button.onclick=()=>{$('answer').value=button.dataset.choice;for(const other of root.querySelectorAll('[data-choice]'))other.setAttribute('aria-pressed',String(other===button));};
 }else if(['rk.g.002','rk.g.005'].includes(q.skillId)){$('answer').setAttribute('inputmode','numeric');$('inputs').insertAdjacentHTML('beforeend','<p class="ol-muted">Spaties tussen groepjes van drie cijfers mogen. Gebruik geen punten als duizendtalscheiding.</p>');}
 if(q.answerForm==='number'&&$('answer'))$('answer').setAttribute('inputmode','decimal');
 if(d.measurement4e&&d.fixedUnit&&$('answer')){
  $('inputs').innerHTML='<label class="answer" for="answer">Jouw antwoord in '+esc(d.unitName)+'</label><div class="measurement-answer"><input id="answer" class="ol-input" inputmode="decimal" enterkeyhint="done" autocomplete="off" spellcheck="false"><span class="measurement-unit" aria-label="'+esc(d.unitName)+'">'+esc(d.fixedUnit)+'</span></div><button id="fraction-keyboard" class="ol-btn-ghost" type="button" aria-pressed="false">Breuk invoeren</button>';
  $('answer').addEventListener('input',saveMeasurementDraft);
  $('fraction-keyboard').onclick=()=>{const text=$('answer').inputMode!=='text';$('answer').inputMode=text?'text':'decimal';$('fraction-keyboard').setAttribute('aria-pressed',String(text));$('fraction-keyboard').textContent=text?'Decimaal invoeren':'Breuk invoeren';saveMeasurementDraft();$('answer').focus();};
  restoreMeasurementDraft();
 }
 if(q.answerForm==='line-position')$('answer').type='hidden';
 if(p==='remainder')$('inputs').innerHTML='<fieldset class="remainder-inputs"><legend>Delen met rest</legend><label>Aantal volle groepjes<input id="groups" class="ol-input" inputmode="numeric" enterkeyhint="next" autocomplete="off" aria-describedby="answer-instruction"></label><label>Aantal dat overblijft (rest)<input id="remainder" class="ol-input" inputmode="numeric" enterkeyhint="done" autocomplete="off" aria-describedby="answer-instruction"></label></fieldset>';
 if(p==='remainder'){
  for(const id of ['groups','remainder'])$(id).addEventListener('input',saveRemainderDraft);
  $('groups').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('remainder').focus();}});
  restoreRemainderDraft();
 }
 if(p==='ratio-table'){
  let index=0;
  $('inputs').innerHTML='<div class="table-wrap"><table class="ratio-table"><caption>Verhoudingstabel'+(d.factors?' · vul de schaalfactor bij elk vraagteken in':' · vul de ontbrekende waarden in')+'</caption><tbody>'+d.rows.map((row,r)=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map((cell,c)=>'<td>'+(cell==='?'?`<label><span class="ol-sr">${d.factors?'Schaalfactor voor':'Waarde bij'} ${esc(row[0])}, kolom ${c+1}</span><input class="ol-input ratio-value" data-index="${index++}" inputmode="text" autocomplete="off" aria-describedby="answer-instruction"></label>`:esc(displayNumber(cell)))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 if(p==='unit-values'){
  const controls=d.labels.map((label,i)=>{
   const field=d.fraction4o?d.fields[i]:null,attrs=`class="ol-input ratio-value" data-index="${i}" aria-describedby="answer-instruction"`;
   if(field?.input==='tick')return `<input type="hidden" ${attrs}>`;
   const control=field?.options
    ?`<select ${attrs}><option value="">Kies een antwoord</option>${field.options.map(option=>`<option value="${esc(option.value)}">${esc(option.label)}</option>`).join('')}</select>`
    :`<input ${attrs} inputmode="text" autocomplete="off">`;
   return `<label>${esc(label)}${control}</label>`;
  }).join('');
  $('inputs').innerHTML=d.fraction4o&&d.fields.every(field=>field.input==='tick')
   ?controls
   :`<fieldset class="remainder-inputs"><legend>${esc(d.legend||'Van één eenheid naar de gevraagde hoeveelheid')}</legend>${controls}</fieldset>`;
 }
 if(p==='ratio-table'||p==='unit-values'){
  const fields=[...root.querySelectorAll('.ratio-value')];
  const conditional=d.fields?.some(field=>field.showWhen);
  function updateFields(){
   for(const [i,field] of fields.entries()){
    const condition=d.fields?.[i]?.showWhen;
    field.disabled=!!condition&&fields[1].value.trim()!==condition;
    const label=field.closest('label');if(label)label.hidden=field.disabled;
   }
   const visible=fields.filter(field=>!field.disabled&&field.type!=='hidden');
   for(const field of visible)field.setAttribute('enterkeyhint',field===visible.at(-1)?'done':'next');
  }
  for(const [i,field] of fields.entries()){
   field.addEventListener('input',()=>{
    if(conditional&&i===1)updateFields();
    saveRatioDraft();
   });
   if(field.tagName==='SELECT')continue;
   field.addEventListener('keydown',e=>{
    const next=fields.slice(i+1).find(candidate=>!candidate.disabled&&candidate.type!=='hidden');
    if(e.key==='Enter'&&next){e.preventDefault();next.focus();}
   });
  }
  restoreRatioDraft();
  updateFields();
 }
 if(d.placementLine){
  const position=$('inputs').querySelector('input[type="hidden"]');
  const initialTick=position.value===''?null:Number(position.value);
  if(!Number.isInteger(initialTick)||initialTick<0||initialTick>d.placementLine.intervals)position.value='';
  disposeLine=mountIntegerLine($('visual'),d.placementLine,undefined,{
   initialTick,
   onSelect:tick=>{position.value=tick===null?'':String(tick);saveRatioDraft();}
  });
 }
 if(q.answerInstruction)$('inputs').insertAdjacentHTML('beforeend',`<p id="answer-instruction" class="ol-muted">${esc(q.answerInstruction)}</p>`);
 if($('answer'))$('answer').setAttribute('aria-describedby','answer-instruction');
 if(!free&&snapshot.session?.mode==='support')notice('! Je oefent een stap rustiger. Gebruik Hint als je hulp nodig hebt.','hint');
 $('prompt').focus();
}
function toonVerbandbeeld(beeld){
 if(beeld.soort==='cirkeldiagram'){
  $('visual').append(tekenCirkeldiagram(beeld));
  return;
 }
 if(beeld.soort==='staven'){
  const {min, waarden, yLabel}=beeld;
  const bereik=Math.max(...waarden.map(([,waarde])=>waarde))-min;
  const step=Math.ceil(bereik/9);
  const ticks=Array.from({length:Math.ceil(bereik/step)+1},(_,i)=>min+i*step);
  const chart={min,max:ticks.at(-1),step,ticks,valueLabel:yLabel,categoryLabel:'Periode',
   bars:waarden.map(([label,value])=>({label,value}))};
  $('visual').insertAdjacentHTML('beforeend',barDiagram(chart,{},0));
  return;
 }
 if(beeld.reeksen.length>1){
  const legenda=document.createElement('ul');
  legenda.className='graph-series-legend';
  for(const [index,{naam}] of beeld.reeksen.entries()){
   const regel=document.createElement('li');
   regel.className=index?'graph-second':'';
   regel.textContent=naam;
   legenda.append(regel);
  }
  $('visual').append(legenda);
 }
 const scale=schaalVoorReeksen(beeld.reeksen);
 setupGraph('graph-read',{bounds:scale,xStep:scale.xStep,yStep:scale.yStep,series:beeld.reeksen,
  xLabel:beeld.xLabel,yLabel:beeld.yLabel,shown:[],connectPoints:true});
 const alternatief=document.createElement('details');
 const bestanden=beeld.reeksen.map(({naam,punten})=>({
  caption:naam ? 'Reeks '+naam : 'Meetpunten',columns:[beeld.xLabel,beeld.yLabel],rows:punten.map(({x,y})=>[x,y]),
 }));
 alternatief.innerHTML='<summary>Grafiekpunten als tabel</summary>'+bestanden.map(t=>frequencyTable(t)).join('');
 $('visual').append(alternatief);
 for(const tabel of beeld.tafels??[]) $('visual').insertAdjacentHTML('beforeend',frequencyTable(tabel));
}

function setupGraph(p,d){
 graph={points:[],line:[],target:'points',readOnly:p==='graph-read',connectPoints:d.connectPoints,
  series:d.series,xLabel:d.xLabel,yLabel:d.yLabel,
  scale:{...d.bounds,xStep:d.xStep??1,yStep:d.yStep??(d.connectPoints?1:Math.max(1,Math.ceil((d.bounds.yMax-d.bounds.yMin)/10)))}};
 $('visual').insertAdjacentHTML('beforeend','<div id="graph-box"></div>');
 if(p==='graph-read'){graph.points=d.shown;draw(true);return;}
 const scale=p==='graph'?`<details open><summary>Schaalverdeling kiezen</summary><p>De getallen zijn aswaarden. De stap is de waarde tussen twee roosterlijnen.</p><div class="scale">${[['xMin','x begin'],['xMax','x einde'],['xStep','x stap'],['yMin','y begin'],['yMax','y einde'],['yStep','y stap']].map(([key,label])=>`<label>${label}<input id="scale-${key}" class="ol-input" value="${graph.scale[key]}" inputmode="decimal"></label>`).join('')}</div><button id="apply-scale" type="button" class="ol-btn-ghost">Pas schaal toe</button></details>`:'';
 $('inputs').innerHTML=scale+`<p class="note">Tik in het rooster of vul x en y in. ${p==='graph'?'Plaats eerst punten. Kies daarna Lijnpunten. Twee lijnpunten bepalen jouw lijn.':''}</p><div class="ol-row"><button id="point-mode" type="button" class="ol-btn-ghost" aria-pressed="true">Punten</button>${p==='graph'?'<button id="line-mode" type="button" class="ol-btn-ghost" aria-pressed="false">Lijnpunten</button>':''}</div><div class="graph-controls"><label>x<input id="coord-x" class="ol-input" inputmode="decimal"></label><label>y<input id="coord-y" class="ol-input" inputmode="decimal"></label><button id="add-point" type="button" class="ol-btn-ghost">Plaats</button><button id="undo" type="button" class="ol-btn-ghost">Neem laatste terug</button></div><p id="placed" aria-live="polite"></p>`;
 $('point-mode').onclick=()=>setTarget('points');if($('line-mode'))$('line-mode').onclick=()=>setTarget('line');
 $('add-point').onclick=()=>{const x=toNumber($('coord-x').value),y=toNumber($('coord-y').value);if(x===null||y===null){notice('! Vul een geldig getal in bij x en y.','hint');return;}place({x,y});};
 $('undo').onclick=()=>{graph[graph.target].pop();draw();};
 if($('apply-scale'))$('apply-scale').onclick=()=>{try{readScale();draw();}catch(e){notice('! '+e.message,'hint');}};
 draw();
}
function toNumber(raw){const p=parse(raw);if(!p)return null;const n=Number(p.n)/Number(p.d);return Number.isFinite(n)?n:null;}
function setTarget(target){graph.target=target;$('point-mode').setAttribute('aria-pressed',String(target==='points'));$('line-mode')?.setAttribute('aria-pressed',String(target==='line'));draw();}
function readScale(){if(!$('scale-xMin'))return;const s=Object.fromEntries(Object.keys(graph.scale).map(k=>[k,toNumber($('scale-'+k).value)]));if(Object.values(s).some(v=>v===null)||s.xMax<=s.xMin||s.yMax<=s.yMin||s.xStep<=0||s.yStep<=0||(s.xMax-s.xMin)/s.xStep>60||(s.yMax-s.yMin)/s.yStep>60)throw Error('Kies oplopende asgrenzen en een positieve stap, met maximaal 60 roosterlijnen per as.');graph.scale=s;}
function place(point){const s=graph.scale;if(point.x<s.xMin||point.x>s.xMax||point.y<s.yMin||point.y>s.yMax){notice('! Dit punt valt buiten je assenstelsel. Pas de schaal aan of kies een ander punt.','hint');return;}const list=graph[graph.target],limit=graph.target==='line'?2:q.presentation==='points'?q.data.wanted.length:4;if(list.length>=limit){notice('! Neem eerst een punt terug om het te veranderen.','hint');return;}list.push(point);draw();}
function draw(readonly=false){
 const s=graph.scale,X=x=>54+(x-s.xMin)/(s.xMax-s.xMin)*510,Y=y=>340-(y-s.yMin)/(s.yMax-s.yMin)*310;
 let svg='<svg id="plot" class="graph" viewBox="0 0 600 390" role="img" aria-label="Assenstelsel. Gebruik de invoervelden om punten met het toetsenbord te plaatsen."><defs><clipPath id="plot-clip"><rect x="54" y="30" width="510" height="310"/></clipPath></defs>';
 for(let x=s.xMin,i=0;x<=s.xMax+1e-8&&i<=60;x+=s.xStep,i++)svg+=`<line class="grid" x1="${X(x)}" y1="30" x2="${X(x)}" y2="340"/><text x="${X(x)}" y="365" text-anchor="middle">${displayNumber(Math.round(x*1000)/1000)}</text>`;
 for(let y=s.yMin,i=0;y<=s.yMax+1e-8&&i<=60;y+=s.yStep,i++)svg+=`<line class="grid" x1="54" y1="${Y(y)}" x2="564" y2="${Y(y)}"/><text x="45" y="${Y(y)+4}" text-anchor="end">${displayNumber(Math.round(y*1000)/1000)}</text>`;
 svg+=graph.series
  ? `<text x="564" y="22" text-anchor="end">${esc(graph.xLabel)}</text><text x="15" y="22">${esc(graph.yLabel)}</text>`
  : '<text x="580" y="365">x</text><text x="22" y="22">y</text>';
 if(s.xMin<=0&&s.xMax>=0)svg+=`<line class="axis" x1="${X(0)}" x2="${X(0)}" y1="30" y2="340"/>`;
 if(s.yMin<=0&&s.yMax>=0)svg+=`<line class="axis" y1="${Y(0)}" y2="${Y(0)}" x1="54" x2="564"/>`;
 const line=readonly&&!graph.connectPoints?[graph.points[0],graph.points.at(-1)]:graph.line;
 if(graph.series){
  graph.series.forEach(({punten},index)=>{
   const klasse=index?' graph-second':'';
   svg+=`<polyline class="line${klasse}" fill="none" points="${punten.map(p=>`${X(p.x)},${Y(p.y)}`).join(' ')}"/>`;
   for(const {x,y} of punten){
    svg+=`<circle class="point${klasse}" cx="${X(x)}" cy="${Y(y)}" r="5"><title>${displayNumber(x)}; ${displayNumber(y)}</title></circle>`;
   }
  });
 }else if(graph.connectPoints){
  svg+=`<polyline class="line" fill="none" points="${graph.points.map(p=>`${X(p.x)},${Y(p.y)}`).join(' ')}"/>`;
 }
 if(line.length===2&&line[1].x!==line[0].x){const m=(line[1].y-line[0].y)/(line[1].x-line[0].x),b=line[0].y-m*line[0].x;svg+=`<line clip-path="url(#plot-clip)" class="line" x1="54" y1="${Y(m*s.xMin+b)}" x2="564" y2="${Y(m*s.xMax+b)}"/>`;}
 for(const point of [...graph.points,...graph.line])svg+=`<circle class="point" cx="${X(point.x)}" cy="${Y(point.y)}" r="5"/>`;
 svg+='</svg>';$('graph-box').innerHTML=svg;
 if(graph.connectPoints)$('plot').setAttribute('aria-label',graph.series
  ? `Lijngrafiek. Horizontale as: ${graph.xLabel}. Verticale as: ${graph.yLabel}. Punten staan ook in een tabel.`
  : 'Lijngrafiek. Onder de grafiek staan de punten in een tabel.');
 if($('placed'))$('placed').textContent='Punten: '+graph.points.map(p=>`(${displayNumber(p.x)}; ${displayNumber(p.y)})`).join(', ')+' · Lijnpunten: '+graph.line.map(p=>`(${displayNumber(p.x)}; ${displayNumber(p.y)})`).join(', ');
 if(!readonly)$('plot').onpointerdown=e=>{const local=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.getScreenCTM().inverse());if(local.x<51||local.x>567||local.y<27||local.y>343)return;const px=Math.min(564,Math.max(54,local.x)),py=Math.min(340,Math.max(30,local.y));place({x:Math.round((s.xMin+(px-54)/510*(s.xMax-s.xMin))*10)/10,y:Math.round((s.yMin+(340-py)/310*(s.yMax-s.yMin))*10)/10});};
}
// Conceptinvoer staat los van voortgang en resultaatcontract; alleen dezelfde opgave herstellen.
function saveMeasurementDraft(){if(!q?.data?.fixedUnit)return;try{localStorage.setItem('rekenlab_measurement_draft',JSON.stringify({questionId:q.questionId,value:$('answer').value,inputMode:$('answer').inputMode}));}catch{}}
function restoreMeasurementDraft(){try{const draft=JSON.parse(localStorage.getItem('rekenlab_measurement_draft'));if(draft?.questionId===q.questionId&&typeof draft.value==='string'){$('answer').value=draft.value;if(draft.inputMode==='text'){$('answer').inputMode='text';$('fraction-keyboard').setAttribute('aria-pressed','true');$('fraction-keyboard').textContent='Decimaal invoeren';}}}catch{}}
function saveRemainderDraft(){try{localStorage.setItem('rekenlab_remainder_draft',JSON.stringify({questionId:q.questionId,groups:$('groups').value,remainder:$('remainder').value}));}catch{}}
function restoreRemainderDraft(){try{const draft=JSON.parse(localStorage.getItem('rekenlab_remainder_draft'));if(draft?.questionId===q.questionId&&typeof draft.groups==='string'&&typeof draft.remainder==='string'){$('groups').value=draft.groups;$('remainder').value=draft.remainder;}}catch{}}
function saveRatioDraft(){try{localStorage.setItem('rekenlab_ratio_draft',JSON.stringify({questionId:q.questionId,values:[...root.querySelectorAll('.ratio-value')].map(el=>el.value)}));}catch{}}
function restoreRatioDraft(){try{const draft=JSON.parse(localStorage.getItem('rekenlab_ratio_draft')),fields=[...root.querySelectorAll('.ratio-value')];if(draft?.questionId===q.questionId&&Array.isArray(draft.values)&&draft.values.length===fields.length&&draft.values.every(v=>typeof v==='string'))fields.forEach((el,i)=>el.value=draft.values[i]);}catch{}}
function answer(){if(statisticsFields)return statisticsFields.answer();if(structuredFields)return structuredFields.values();if(q.presentation==='unit-values')return [...root.querySelectorAll('.ratio-value')].map(el=>el.disabled?'':el.value.trim()).join(';');if(q.presentation==='ratio-table'){const values=[...root.querySelectorAll('.ratio-value')].map(el=>el.value.trim());return values.length===1?values[0]:values;}if(q.presentation==='remainder'){const groups=$('groups').value.trim(),rest=$('remainder').value.trim();return groups||rest?`${groups} rest ${rest}`.trim():'';}const vals=[...root.querySelectorAll('.table-value')].map(el=>el.value);if(q.presentation==='graph'){readScale();draw();return {values:vals,points:graph.points,line:graph.line,scale:graph.scale};}if(q.presentation==='points')return graph.points;if(q.presentation==='table-input')return vals;if(q.presentation==='table-fill')return vals[0];return $('answer').value;}
function showAssessment(result, improvement=false){answered=true;statisticsFields?.showFeedback(result.components);structuredFields?.showFeedback(result.fieldFeedback);if(q.data?.measurementPrecision||q.data?.arithmetic4j||q.answerForm==='composite')root.querySelectorAll('.ratio-value').forEach((field,i)=>(field.type==='hidden'&&q.data?.placementLine?$('integer-line'):field).setAttribute('aria-invalid',String(result.components?.[q.data.fields[i].id]===false)));notice(result.feedback+(result.adaptation?.decision==='promote'?' De volgende keer oefen je een stap verder.':'')+(free?' Dit antwoord telt niet mee.':'')+(improvement&&result.correct?' Je hebt je antwoord verbeterd. Je eerste poging blijft apart staan.':''),result.correct?'goed':'hint');$('check').textContent='Controleer verbeterd antwoord';$('check').hidden=inDiagnostic()||Boolean(result.correct);$('reset').hidden=inDiagnostic();
 $('next').textContent=inDiagnostic()&&snapshot.session.status==='completed'?'Bekijk je oefenadvies':'Volgende';
 $('next').hidden=false;$('next').classList.toggle('ol-btn',Boolean(result.correct));$('next').classList.toggle('ol-btn-ghost',!result.correct);}
function bindExercise(){
$('answer-form').onsubmit=e=>{e.preventDefault();action(async()=>{if(inDiagnostic()&&answered)return;if(q.data?.options&&!answer()){notice('! Kies eerst een antwoord.','hint');root.querySelector('[data-choice]')?.focus();return;}if((q.answerForm==='line-position'&&answer()==='')||(q.data?.placementLine&&!$('inputs').querySelector('input[type="hidden"]').value)){notice('! Wijs eerst een streepje op de lijn aan.','hint');$('integer-line').focus();return;}if(q.data?.scale&&!free&&!answered)await rpc('representation',$('precision-representation').value);if(representationHelp)await representationHelp;const submittedAnswer=structuredClone(answer());const result=free?await rpc('checkPreview',q,submittedAnswer):answered?await rpc('retry',q,submittedAnswer):await rpc('submit',q.questionId,submittedAnswer);lastCheckedAnswer=submittedAnswer;showAssessment(result,answered&&!free);});};
$('hint').onclick=()=>action(async()=>{const hint=free||answered?await rpc('hintPreview',q,hintIndex,lastCheckedAnswer):await rpc('hint');hintIndex=Math.min(2,hintIndex+1);notice('! '+hint+(answered?' Je eerste antwoord blijft voor de voortgang staan.':''),'hint');});
$('reset').onclick=()=>{$('check').hidden=false;$('next').classList.remove('ol-btn');$('next').classList.add('ol-btn-ghost');disposeLine.reset?.();structuredFields?.reset();statisticsFields?.reset();for(const button of root.querySelectorAll('[data-choice]'))button.setAttribute('aria-pressed','false');if(graph&&!graph.readOnly){graph.points=[];graph.line=[];draw();}root.querySelectorAll('#answer-form input:not(.structured-fields input),#answer-form select:not(.structured-fields select),.table-value').forEach(input=>{if(!input.id.startsWith('scale-'))input.value='';});if(q.data?.fixedUnit)saveMeasurementDraft();if(q.presentation==='remainder')saveRemainderDraft();if(['ratio-table','unit-values'].includes(q.presentation)){root.querySelector('.ratio-value[data-index="1"]')?.dispatchEvent(new Event('input'));saveRatioDraft();}notice('! Probeer het opnieuw. '+(answered?'Je eerste antwoord blijft voor de voortgang staan.':''),'info');};
$('next').onclick=()=>action(async()=>{if(free){q=await rpc('preview',{skillId:q.skillId,tier:q.tier,seed:(q.seed+1)>>>0});render();return;}if(snapshot.session.status==='completed'){showResults(await rpc('summary'));return;}q=await rpc('next');render();});
$('abort').onclick=()=>action(async()=>{if(free){disposeLine();q=null;updatePanels();}else showResults(await rpc('abort'));});
}
bindExercise();
function adviceLink(id, label=startNames[id] ?? skillLabel(skills[id])){
 const link=document.createElement('a');
 link.href=new URL(`index.html?tab=oefenen&vaardigheid=${encodeURIComponent(id)}&advies=1`,labRoot);
 link.textContent=label;
 return link;
}
function showTargetExamples(){
 const box=$('diagnostic-examples');
 const route=startTarget($('diagnostic-school').value);
 box.replaceChildren();
 if(!route)return;
 const intro=document.createElement('p');
 intro.textContent=`In Rekenlab oefen je voor ${route.target}. Dat is je richtdoel. Hieronder staan oefeningen die daarbij passen. De starttoets laat zien waar je kunt beginnen.`;
 const list=document.createElement('ul');
 for(const [id,label] of route.examples){
  const item=document.createElement('li');
  item.append(adviceLink(id,label));
  list.append(item);
 }
 box.append(intro,list);
}
$('diagnostic-school')?.addEventListener('change',showTargetExamples);

function showDiagnosticResults(summary){
 const {total,independent,skills:parts}=startAdvice(summary.results);
 const stopped=summary.status==='aborted'?'Je bent eerder gestopt. ':'';
 $('diagnostic-result-text').textContent=total
  ? `${stopped}${independent} van ${total} in één keer goed zonder hulp. Je krijgt een oefenadvies voor de gemaakte opgaven. Er is geen rekenniveau vastgesteld.`
  : 'Je hebt nog geen opgaven beantwoord. Na je eerste antwoord krijg je oefenadvies.';
 $('diagnostic-target').hidden=!total;
 const box=$('diagnostic-evidence');
 box.replaceChildren();
 if(!total)return;
 const practice=parts.filter(part=>part.errors || part.withHelp);
 const headings=[
  [practice,'Begin met deze oefeningen','ol'],
  [parts.filter(part=>!part.errors && !part.withHelp),'Dit ging goed in deze ronde','ul'],
 ];
 for(const [entries,title,tag] of headings){
  if(!entries.length)continue;
  const heading=document.createElement('h3');
  heading.textContent=title;
  const list=document.createElement(tag);
  for(const {id,errors,withHelp,independent,total} of entries){
   const item=document.createElement('li');
   const reason=errors ? `${errors} fout` : withHelp ? `${withHelp} goed met hulp` : `${independent} van ${total} goed zonder hulp`;
   item.append(adviceLink(id),' · '+reason);
   if(errors && withHelp)item.append(`, ${withHelp} goed met hulp`);
   list.append(item);
  }
  box.append(heading,list);
 }
 const note=document.createElement('p');
 note.textContent=practice.length
  ? 'Begin bovenaan. Opdrachten die je lastig vond staan eerst.'
  : 'Je kunt verder oefenen met een onderwerp uit de lijst of kiezen waar je naartoe wilt oefenen.';
 box.append(note);
 showTargetExamples();
}

function showResults(summary, focus=true){disposeLine();q=null;lastSummary=summary;
 if(diagnosticSummary(summary)){
  showDiagnosticResults(summary);
  updatePanels();
  if(focus)$('diagnostic-result-title').focus();
  return;
 }
$('exercise').hidden=true;$('result').hidden=false;$('setup').hidden=true;const correct=summary.results.filter(r=>r.correct).length;$('result-text').textContent=`${summary.completedTen?'Reeks afgerond':'Reeks afgebroken'}: ${correct} van ${summary.results.length} eerste antwoorden goed. Een verbeterd antwoord verandert deze telling niet.`;
 if(focus)$('result-title').focus();updateReward(summary);
 const improved=new Set(snapshot.session.improvements?.filter(row=>row.result.correct).map(row=>row.questionId));
 const ids=[...new Set(summary.results.map(r=>r.skillId))];$('result-skills').innerHTML=ids.map(id=>{const rows=summary.results.filter(r=>r.skillId===id),state=snapshot.learner.skills[id];return `<p><strong>${esc(skills[id].label)}</strong>: ${rows.filter(r=>r.correct).length}/${rows.length} goed · stap ${state.tier}/5 · ${state.mastered?'voorlopig beheerst':'nog oefenen'}.</p>`;}).join('');$('result-list').innerHTML=summary.results.map(r=>`<li>${esc(skills[r.skillId].label)}: ${r.correct?'✓ goed':'! verder oefenen'}${r.helped?' (met hulp)':''}${improved.has(r.questionId)&&!r.correct?' · daarna verbeterd':''} · stap ${r.tier} · ${esc(r.variant)}</li>`).join('');}
let deliveryNumber=0;
async function updateReward(summary){
 const number=++deliveryNumber;deliveryPending++;deliveryUnsafe=true;
 $('reward-retry').hidden=true;
 $('reward-status').textContent=summary.completedTen?'Je resultaat wordt aan Rekenhuis overgedragen…':'Geen munten: rond eerst een reeks van tien opgaven af.';
 if(!summary.completedTen){deliveryPending--;deliveryUnsafe=false;return;}
 try{
  const confirmation=await deliverResult(summary);
  if(number!==deliveryNumber||lastSummary!==summary)return;
  deliveryUnsafe=false;
  const r=confirmation.receipt;
  $('reward-status').textContent=`✓ Beloning verwerkt en opgeslagen in je Rekenhuis: ${r.total} munten verdiend. Beheersingsbonus: ${r.mastery} munten.`+(r.bonus?` Permanente muntbonus ×${(r.bonus.bps/10000).toLocaleString('nl-NL',{maximumFractionDigits:3})}: +${r.permanentExtra} munten. Tijdelijke booster: +${r.extra} munten. Deze extra’s zijn apart over de antwoordbasis berekend.${r.bonus.remainderAfter?' Delen van een bonusmunt blijven bewaard.':''}`:'')+(confirmation.alreadyProcessed?' Deze reeks was al verwerkt. Je krijgt de munten één keer.':'');
 }catch(error){
  navigationFailures++;
  if(number!==deliveryNumber||lastSummary!==summary)return;
  $('reward-status').textContent='! Beloning niet bevestigd. '+error.message+' Klik op Probeer overdracht opnieuw. Lukt dat niet? Bewaar resultaten als JSON voordat je een nieuwe reeks start. Vraag je docent om hulp; dit bestand kan in Rekenhuis bij Bewaren & meenemen worden ingelezen.';
  $('reward-retry').hidden=false;
 }finally{deliveryPending--;}
}
$('reward-retry').onclick=()=>{if(lastSummary)updateReward(lastSummary);};
$('again').onclick=$('diagnostic-again').onclick=()=>{
 ++deliveryNumber;
 lastSummary=null;
 updatePanels();
 if(!scope)$('start').focus();
};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify(lastSummary,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='rekenlab-resultaten.json';a.click();URL.revokeObjectURL(url);};
// Navigatie leest uitsluitend UI-status; zij start of stopt nooit een reeks.
window.RekenBouwNavigatie?.configure({
 busy:()=>initializing||busy||calls.size>0||deliveryPending,
 failure:()=>navigationFailures,
 risk:()=>{
  const active=snapshot?.session?.status==='active';
  let stored=false;try{stored=snapshotStored&&localStorage.getItem('rekenlab_v1')===JSON.stringify(snapshot);}catch{};
  if(deliveryUnsafe)return {unsafe:true,message:'Je beloning is niet bevestigd. Probeer de overdracht opnieuw of bewaar resultaten als JSON. Als je nu weggaat, kan de overdracht mislukken.'};
  if(snapshot?.session&&!stored)return {unsafe:true,message:'Je reeks is niet veilig opgeslagen. Als je weggaat, kun je voortgang verliezen. Losse invoer kan ook verdwijnen.'};
  if(active||(q&&!free))return {message:'Je reeks blijft bewaard. Losse invoer op deze vraag kan verdwijnen. Je reeks wordt niet gestopt.'};
  if((q&&free)||(!free&&views.get('free')?.state?.q))return {unsafe:true,message:'Je werk bij Vrij proberen wordt niet bewaard. Als je weggaat, verdwijnen je vraag en losse invoer.'};
 }
});

let saved=null,savedRaw=null,parseFailed=false;try{savedRaw=localStorage.getItem('rekenlab_v1');knownSave=savedRaw;saved=JSON.parse(savedRaw);}catch{parseFailed=!!savedRaw;}
function preserveRecovery(){try{if(savedRaw)localStorage.setItem('rekenlab_recovery_v1',savedRaw);}catch{}}
if(parseFailed)preserveRecovery();
async function resumeExercise(restored){
 const last=restored.summary.results.at(-1);
 if(!restored.question&&last&&(snapshot.session.mode==='repeat'||['rekenlab.gegevens4q','rekenlab.opgaven4s','rekenlab.opgaven4t','rekenlab.opgaven4u','rekenlab.opgaven4v','rekenlab.opgaven4x'].includes(last?.generatorId)||last?.skillId==='rk.m.025')){
  q=await rpc('preview',last);render();
  const improvement=snapshot.session.improvements?.findLast(row=>row.questionId===q.questionId);
  showAssessment(improvement?.result??last,Boolean(improvement));
 }else{q=restored.question||await rpc('next');render();}
}
$('start').disabled = true;
try {
 try {
  const restored = await rpc('restore', saved);
  if(restored.warning || parseFailed) preserveRecovery();
  const session = snapshot.session;
  outsidePractice = Boolean(scope && session?.status === 'active' &&
   (!session.scope || session.scope.some(id => !scope.includes(id))));
  if(restored.summary?.status === 'active' && !outsidePractice){
   restoredPractice = restored;
  }else if(restored.summary?.status !== 'active' && restored.summary){
   if(diagnosticSummary(restored.summary)){
    if(!scope && !(requestedSkill && params.has('advies')))showResults(restored.summary, !params.has('tab') || params.get('tab') === 'oefenen');
   }else if(requestedSkill && params.has('advies')){
    if(restored.summary.completedTen)void transferOutsideResult(restored.summary);
   }else if(!scope || restored.summary.results.every(row => scope.includes(row.skillId))){
    showResults(restored.summary, !params.has('tab') || params.get('tab') === 'oefenen');
   }else if(restored.summary.completedTen){
    // Laat ook een reeks die op de vorige pagina is afgerond nog ontvangen.
    void transferOutsideResult(restored.summary);
   }
  }
  if(restored.warning || parseFailed){
   $('storage').textContent = restored.warning || 'Eerdere opslag is beschadigd. Een herstelkopie is zo mogelijk bewaard.';
  }
 }catch(error){
  if(error.message === changedSave) throw error;
  preserveRecovery();
  await rpc('restore',null);
  $('storage').textContent = 'Eerdere voortgang kon niet worden geladen. Je kunt een nieuwe reeks starten.';
 }
 await setTab(tabNames.get(params.get('tab')) || defaultTab);
}finally{
 initializing=false;
 updatePanels();
}
// Voor Onder elkaar oefenen (#927): de motor rekent zelf na en slaat op.
return {extern:payload=>rpc('extern',payload).then(r=>{updatePanels();return r;})};
}
