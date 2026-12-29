import {toonPraktijkfoto} from '../fietstechnieklab/praktijkfoto.js';
import {fotos} from './fotos.js';
import {modules} from './lessen.js';
import {draw} from './beeld.js';
import {readMetric,plot} from './werkvormen.js';
import {values} from './lesbouw.js';
import {defs,toonSchaal} from './tekenen.js';
import {oefenvragen} from './oefenvragen.js';
import {maakOefenen} from '../oefenen/oefenen.js';
import {svgModule} from '../oefenen/adapter-werkbank.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';

const $ = id=>document.getElementById(id);
const esc = value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const fmt = (value,digits=1)=>Number.isFinite(value)?value.toLocaleString('nl-NL',{maximumFractionDigits:digits}):'—';
const defaults = module=>values(module.inputs);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = document.body.dataset.lab+'-voortgang';
const tabs = ['vrij','uitleg','oefen'];
const levels=['Basis','Gevorderd','Verdieping'];
const button = (text,id,secondary=true)=>`<button id="${id}" type="button" class="btn${secondary?' sec':''}">${text}</button>`;
let saved={};
try {saved=JSON.parse(localStorage.getItem(storageKey)) || {};} catch {}
const states=new Map();
const chooser=$('module'), levelChooser=$('level'), work=$('work'), stage=$('stage'), svg=$('scene');
const drawing=$('drawing'), graph=$('graph'), measurements=$('measurements'), compare=$('compare');
const urlRoute=()=>{
  const [id,mode]=location.hash.slice(1).split('/');
  return [modules.find(module=>module.id===id)??modules.find(module=>module.id===saved.module)??modules[0],
    tabs.includes(mode)?mode:'vrij'];
};
let [active,mode]=urlRoute();
let level=[0,1,2].includes(saved.level)?saved.level:0;
let state, paused=motion.matches, slow=false, zoom=false, visible=false;
let pending=0, previous=null, painted=0, sampleTime=0, noteTime=0, explanationTimer=0;
let cachedResult;
// Oefenen op het model (zie ../oefenen/LEESMIJ.md): dezelfde tekening als in Vrij proberen, met vragen uit het model.
const oefenModules=new Map(modules.map(module=>[module.id,svgModule(module,{draw,readMetric,cfg:oefenvragen[module.id]??{}})]));
const oefen=maakOefenen({panel:work,lab:document.body.dataset.lab,niveau:()=>level,vernieuw:()=>paint(true)});
drawing.classList.add('machine-visual','oef-beeld');

function initialState(module,p) {
  return module.initial ? module.initial(p) : {};
}
function stateFor(module) {
  if(states.has(module.id)) return states.get(module.id);
  const p=defaults(module);
  for(const field of module.inputs) {
    const value=saved.params?.[module.id]?.[field.id];
    if(field.values?.includes(value)||Number.isFinite(value)&&value>=field.min&&value<=field.max) p[field.id]=value;
  }
  const created={p,simulation:initialState(module,p),time:0,phase:0,history:[],part:0,view:'scene',step:0,
    baseline:null, note:''};
  states.set(module.id,created);
  return created;
}
function persist() {
  const params={...saved.params};
  for(const [id,s] of states) params[id]=s.p;
  try {localStorage.setItem(storageKey,JSON.stringify({module:active.id,level,params}));} catch {}
}
function route() {
  history.replaceState(null,'',`#${active.id}/${mode}`);
}
function modelState() {
  if(mode==='uitleg') {
    const step=active.steps[state.step];
    const p={...defaults(active),...step[2]};
    return [p,step[3]??initialState(active,p),.45+state.step*.31];
  }
  return [state.p,state.simulation,state.phase];
}
function viewModel() {
  const [p,s,time]=modelState();
  const result=active.model(p,s);
  return {p,s,time,result};
}
function syncMotion() {
  $('pause').setAttribute('aria-pressed',String(paused));
  $('pause').textContent=paused?'Afspelen':'Pauzeren';
  $('slow').setAttribute('aria-pressed',String(slow));
  $('zoom').setAttribute('aria-pressed',String(zoom));
  $('zoom').textContent=zoom?'Uitzoomen':'Inzoomen';
}
function newRun() {
  state.simulation=initialState(active,state.p);
  state.time=0; state.phase=0; state.history=[];
  noteTime=0; sampleTime=0;
  record();
}
function record() {
  if(!active.graphs.some(item=>item.history)) return;
  const entry={time:state.time,p:{...state.p},s:state.simulation};
  if(state.history.at(-1)?.time===state.time) state.history.pop();
  state.history=state.history.slice(-100);
  state.history.push(entry);
}
function advance(dt) {
  state.phase+=dt;
  const simStep=dt*(active.timeScale??1);
  state.time+=simStep;
  if(active.advance) state.simulation=active.advance(state.p,state.simulation,simStep,state.time);
  if(state.time>=sampleTime+.35) {record();sampleTime=state.time;}
}
function canAnimate() {
  if(!visible||document.hidden||paused||mode!=='vrij') return false;
  return state.view==='scene'||Boolean(active.advance&&active.graphs[Number(state.view)]?.history);
}
function enqueue() {
  if(canAnimate()) {
    if(!pending) pending=requestAnimationFrame(tick);
  } else {
    if(pending) cancelAnimationFrame(pending);
    pending=0;
    previous=null;
  }
}
function tick(now) {
  pending=0;
  if(!canAnimate()) {previous=null;return;}
  if(previous===null) previous=now;
  const elapsed=Math.min(.05,(now-previous)/1000);
  previous=now;
  // Houd de integratiestap klein, ook wanneer de simulatietijd versneld loopt.
  for(let i=0;i<5;i++) advance(elapsed*(slow?.25:1)/5);
  const interval=state.view==='scene'?50:250;
  if(now-painted>=interval) {
    painted=now;
    paint(false);
  }
  enqueue();
}

function load() {
  clearTimeout(explanationTimer);
  explanationTimer=0;
  state=stateFor(active);
  cachedResult='';
  sampleTime=state.time;
  noteTime=state.time;
  chooser.value=active.id;
  levelChooser.value=level;
  $('module-title').textContent=active.title;
  $('lead').textContent=active.summary;
  $('sources').innerHTML=`<p>${esc(active.limits)}</p><ul>${active.sources.map(([name,href])=>`<li><a href="${esc(href)}">${esc(name)}</a></li>`).join('')}</ul>`;
  $('component-buttons').innerHTML=active.parts.map(([name],i)=>`<button type="button" class="chipbtn" data-part="${i}">${esc(name)}</button>`).join('');
  $('view').innerHTML='<option value="scene">Technische tekening</option>'+active.graphs.map((g,i)=>
    `<option value="${i}">${esc(g.lines.length===1 ? g.lines[0].name : g.lines.map(l=>l.name).join(' / '))} · grafiek</option>`).join('');
  if(!state.history.length) record();
  show();
}
function show() {
  for(const tab of document.querySelectorAll('[data-tab]')) {
    const selected=tab.dataset.tab===mode;
    tab.tabIndex=selected?0:-1;
    tab.setAttribute('aria-selected',String(selected));
  }
  work.setAttribute('aria-labelledby','tab-'+mode);
  // De moeilijkheid verandert alleen de vragen en staat daarom alleen bij Oefenen (LABSTIJL §4a).
  levelChooser.closest('label').hidden=$('levels').hidden=mode!=='oefen';
  document.body.dataset.mode=mode;
  toonPraktijkfoto($('praktijkfoto'),mode==='oefen'?null:fotos[active.id]);
  $('view').value=mode==='vrij'?state.view:'scene';
  $('snapshot').textContent='';
  $('view-label').hidden=mode!=='vrij';
  $('transport').hidden=mode!=='vrij';
  $('componentos').hidden=mode==='oefen';
  compare.hidden=true;
  // Het bijschrift past bij het onderdeel: alleen waar stippellijnen echt stroming tonen, staat dat erbij (#1420).
  $('caption').textContent=mode==='uitleg'?active.steps[state.step][0]:mode==='oefen'?'':
    (active.bijschrift?active.bijschrift+' ':'')+'Kies een genummerd onderdeel voor uitleg.';
  paintPart();
  if(mode==='vrij') freePanel();
  if(mode==='uitleg') explainPanel();
  if(mode==='oefen') oefen.toon(oefenModules.get(active.id));
  syncMotion();
  paint(true);
  enqueue();
}
function setMode(next) {
  clearTimeout(explanationTimer);
  explanationTimer=0;
  mode=next;
  route();
  show();
}
function partButtons() {
  return [...$('component-buttons').querySelectorAll('button')];
}
function paintPart() {
  for(const b of partButtons()) b.setAttribute('aria-pressed',String(Number(b.dataset.part)===state.part));
  $('component-caption').textContent=active.parts[state.part][1];
}
function showPart(index) {
  state.part=index;
  paintPart();
  $('componentos').open=true;
  paint(true);
}
function measureMarkup(result,picked=active.metrics) {
  return picked.map(metric=>`<div><dt>${esc(metric.name)}</dt><dd>${fmt(readMetric(metric,result),metric.digits)} ${esc(metric.unit)}</dd></div>`).join('');
}
function paintPractice() {
  // In Oefenen bepaalt de vraag welke situatie het beeld laat zien en welke meetwaarde is afgedekt.
  const om=oefenModules.get(active.id);
  const ov=oefen.view();
  const params=ov?.params??Object.fromEntries(om.inputs.map(f=>[f.id,f.value]));
  const res=om.model(params,ov?.t??0);
  drawing.hidden=false;graph.hidden=true;$('graph-table').hidden=true;$('transport').hidden=true;
  svg.setAttribute('viewBox','0 0 640 360');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',active.title+'. '+active.summary);
  toonSchaal(false);
  svg.innerHTML=defs+om.draw(params,res,ov?.t??.45);
  oefen.decoreer(svg);
  drawing.classList.toggle('oef-wijs',Boolean(ov?.punten));
  const dek=ov?.dek??new Set();
  const listing=om.metrics(res).map(m=>dek.has(m.name)
    ?`<div class="oef-dek"><dt>${esc(m.name)}</dt><dd>? <span class="small">afgedekt</span></dd></div>`
    :`<div${ov?.markeer===m.name?' class="oef-markeer"':''}><dt>${esc(m.name)}</dt><dd>${typeof m.value==='number'?fmt(m.value,m.digits):esc(m.value)} ${esc(m.unit)}</dd></div>`).join('');
  if(listing!==cachedResult) {$('readout').innerHTML=listing;cachedResult=listing;}
  measurements.hidden=!listing;
  $('caption').textContent=ov?.punten?'Kies het genummerde punt in de tekening.':ov?'Het beeld toont de situatie uit de vraag.':'';
}
function paint(force) {
  if(mode==='oefen') return paintPractice();
  drawing.classList.remove('oef-wijs');
  measurements.hidden=false;
  const {p,s,time,result}=viewModel();
  const onScene=mode!=='vrij'||state.view==='scene';
  drawing.hidden=!onScene;
  graph.hidden=onScene;
  $('graph-table').hidden=onScene;
  $('transport').hidden=mode!=='vrij'||!onScene&&!active.graphs[Number(state.view)]?.history;
  if(onScene) {
    svg.setAttribute('viewBox',zoom?'59 31 522 298':'0 0 640 360');
    svg.setAttribute('aria-label',active.title+'. '+(mode==='uitleg'?active.steps[state.step][0]:active.summary));
    toonSchaal(true);
    svg.innerHTML=defs+draw(active.id,p,result,time)+(
      active.parts.map(([name,,px,py],i)=>[name,...(active.partPositions?.(p,result)?.[i]??[px,py])]).map(([name,x,y],i)=>`<g class="hotspot" data-part="${i}" opacity="${i===state.part?1:.84}">
        <title>${esc(name)}</title><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>
        <circle cx="${x}" cy="${y}" r="10" fill="${i===state.part?'#9e3717':'#ffffff'}" stroke="#a34327" stroke-width="2.1"/>
        <text x="${x}" y="${y+4}" text-anchor="middle" fill="${i===state.part?'#fff':'#842e17'}">${i+1}</text></g>`).join(''));
  } else {
    const descriptor=active.graphs[Number(state.view)];
    const {drawing:chart,table}=plot(descriptor,p,s,state.history);
    $('plot').innerHTML=chart;
    $('plot').setAttribute('aria-label',descriptor.lines.map(l=>l.name).join(', ')+' per '+descriptor.x);
    if(force||!$('graph-table').open) $('points').innerHTML=table;
  }
  if(force||state.time>=noteTime+.6) {
    const listing=measureMarkup(result);
    if(listing!==cachedResult) {
      $('readout').innerHTML=listing;
      cachedResult=listing;
    }
    if(force) {
      $('snapshot').textContent=active.metrics.slice(0,2)
        .map(m=>`${m.name} ${fmt(readMetric(m,result),m.digits)} ${m.unit}`.trim()).join(' · ');
    }
    noteTime=state.time;
    if(state.baseline&&mode==='vrij'&&!compare.contains(document.activeElement)) paintComparison(result);
  }
}
function freePanel() {
  const fields=active.inputs.map(field=>{
    const value=state.p[field.id];
    const id='input-'+field.id;
    if(field.values) return `<label class="field" for="${id}">${esc(field.name)}<select id="${id}" data-param="${field.id}">${field.values.map(v=>`<option ${v===value?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
    return `<div class="field"><div class="field-top"><label for="${id}">${esc(field.name)}</label>
      <output id="out-${field.id}" for="${id}">${fmt(value,3)} ${esc(field.unit)}</output></div>
      <input id="${id}" data-param="${field.id}" type="range" min="${field.min}" max="${field.max}" step="${field.step}" value="${value}" aria-valuetext="${fmt(value,3)} ${esc(field.unit)}"></div>`;
  }).join('');
  work.innerHTML=`<section class="card">
    <div class="kop"><h2>Instellingen</h2><details class="info"><summary aria-label="Hulp bij instellen">?</summary>
    <p>Verander één instelling en kijk wat er gebeurt. Gebruik de pijltjestoetsen om een schuifregelaar precies te verstellen. Met Stap door zet je een stilstaand beeld één stukje vooruit.</p></details></div>
    <p class="intro">Probeer vrij. Hier zijn geen opgaven en geen score.</p>
    <div class="scenario-row" aria-label="Voorbeeldsituaties">${active.presets.map(([name],i)=>`<button type="button" class="chipbtn" data-preset="${i}">${esc(name)}</button>`).join('')}</div>
    <div class="fields">${fields}</div>
    <div class="scenario-row">${active.action?button(esc(active.action[0]),'action',false):''}
    ${button('Standaardwaarden','default-values')}</div>
    ${active.action?'<p id="action-note" class="small" role="status"></p>':''}</section>
    <section class="card"><h2>Onderzoek</h2><ol class="research">${active.research.map((text,i)=>`<li>${esc(text)}${i?` <span class="nivlabel">${levels[i].toLowerCase()}</span>`:''}</li>`).join('')}</ol>
    <label class="field" for="notitie">Waarneming<textarea id="notitie" rows="2">${esc(state.note)}</textarea></label>
    <div class="scenario-row">${button('Bewaar meting A','save-measure')}${button('Wis meting A','clear-measure')}</div></section>`;
  $('clear-measure').disabled=!state.baseline;
  for(const b of work.querySelectorAll('[data-preset]')) b.addEventListener('click',()=>{
    state.p={...defaults(active),...active.presets[Number(b.dataset.preset)][1]};
    if(active.id==='ballast'||active.id==='cabinedruk') {
      record();
    } else newRun();
    show();persist();
    work.querySelector(`[data-preset="${b.dataset.preset}"]`).focus();
  });
  $('default-values').onclick=()=>{
    state.p=defaults(active);
    newRun();show();persist();$('default-values').focus();
  };
  $('notitie').oninput=e=>{state.note=e.target.value;};
  $('save-measure').onclick=()=>{
    state.baseline=active.model(state.p,state.simulation);
    $('clear-measure').disabled=false;
    paintComparison(active.model(state.p,state.simulation));
  };
  $('clear-measure').onclick=()=>{state.baseline=null;compare.hidden=true;$('clear-measure').disabled=true;$('save-measure').focus();};
  if(active.action) $('action').onclick=()=>{
    const newState=active.action[1](state.simulation);
    const valid=newState!==state.simulation;
    state.simulation=newState;
    $('action-note').textContent=valid?'Proef gestart. Gebruik Afspelen of Stap door om het verloop te volgen.':active.action[2];
    paint(true);
  };
}
function paintComparison(result) {
  compare.hidden=false;
  compare.innerHTML=`<h3>Meting A en huidige meting</h3><div class="table-scroll" tabindex="0" role="region" aria-label="Vergelijking meting A">
    <table><thead><tr><th>Grootheid</th><th>Meting A</th><th>Nu</th></tr></thead><tbody>${active.metrics.map(metric=>
      `<tr><th scope="row">${esc(metric.name)} (${esc(metric.unit||'—')})</th><td>${fmt(readMetric(metric,state.baseline),metric.digits)}</td><td>${fmt(readMetric(metric,result),metric.digits)}</td></tr>`).join('')}</tbody></table></div>`;
}
function update(event) {
  const control=event.target;
  const id=control.dataset.param;
  if(!id) return;
  const value=control.type==='range'?control.valueAsNumber:control.value;
  if(state.p[id]===value) return;
  state.p[id]=value;
  const out=$('out-'+id);
  if(out) {
    out.value=`${fmt(value,3)} ${active.inputs.find(field=>field.id===id).unit}`;
    control.setAttribute('aria-valuetext',out.value);
  }
  if(active.restart?.includes(id)) newRun();
  else record();
  paint(true);
  persist();
}

function explainPanel() {
  const [name,text]=active.steps[state.step];
  work.innerHTML=`<section class="card walk"><h2>Stap voor stap</h2><p>Stap ${state.step+1} van ${active.steps.length}</p>
    <div class="scenario-row" aria-label="Uitlegstappen">${active.steps.map(([title],i)=>`<button type="button" data-explain="${i}" class="chipbtn" aria-label="${esc(title)}" aria-pressed="${state.step===i}">${i+1}</button>`).join('')}</div>
    <div class="wstep"><h3>${esc(name)}</h3><p>${esc(text)}</p></div>
    ${UitlegHulp.html(active.stapIds[state.step],HULP,{titel:name,laatste:state.step===active.steps.length-1})}
    <div class="scenario-row">${button('← Vorige','back')}${button('Volgende →','next',false)}
    ${button(explanationTimer?'Stop afspelen':'Speel alles af','play-guide')}</div></section>
    <section class="card"><h2>Onthoud</h2><ul>${active.steps.map(([title,explanation])=>`<li><strong>${esc(title)}.</strong> ${esc(explanation)}</li>`).join('')}</ul></section>`;
  const stepCount=active.steps.length;
  UitlegHulp.koppel({gaNaar:naarStap});
  // Wie hulp opent, wil lezen: het afspelen stopt dan.
  for(const knop of work.querySelectorAll('.uh-knop')) knop.addEventListener('click',()=>{
    if(!explanationTimer) return;
    clearTimeout(explanationTimer);explanationTimer=0;
    $('play-guide').textContent='Speel alles af';
  });
  $('back').disabled=state.step===0;
  $('next').disabled=state.step===stepCount-1;
  function go(step,target) {
    clearTimeout(explanationTimer); explanationTimer=0;
    state.step=step; show();
    const focus=$(target);
    if(focus&&!focus.disabled) focus.focus();
    else work.querySelector(`[data-explain="${step}"]`).focus();
  }
  $('back').onclick=()=>go(state.step-1,'back');
  $('next').onclick=()=>go(state.step+1,'next');
  for(const b of work.querySelectorAll('[data-explain]')) b.onclick=()=>go(Number(b.dataset.explain),'');
  $('play-guide').onclick=()=>{
    if(explanationTimer) {
      clearTimeout(explanationTimer);explanationTimer=0;
    } else {
      state.step=0;
      const progress=()=>{
        explanationTimer=0;
        if(!visible||document.hidden||mode!=='uitleg') {show();return;}
        if(state.step<stepCount-1) state.step++;
        if(state.step<stepCount-1) explanationTimer=setTimeout(progress,3900);
        show();
      };
      explanationTimer=setTimeout(progress,3900);
    }
    show(); $('play-guide').focus();
  };
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId) {
  const doel=modules.find(m=>m.stapIds.includes(stapId));
  if(!doel) return;
  active=doel; mode='uitleg';
  route();
  stateFor(active).step=active.stapIds.indexOf(stapId);
  load();
}

chooser.innerHTML=modules.map(m=>`<option value="${m.id}">${m.code} · ${esc(m.title)}</option>`).join('');
levelChooser.innerHTML=levels.map((text,i)=>`<option value="${i}">${text}</option>`).join('');
chooser.onchange=()=>{active=modules.find(m=>m.id===chooser.value);route();load();persist();};
levelChooser.onchange=()=>{level=Number(levelChooser.value);show();persist();};
for(const tab of document.querySelectorAll('[data-tab]')) tab.onclick=()=>setMode(tab.dataset.tab);
document.querySelector('[role=tablist]').onkeydown=e=>{
  const i=tabs.indexOf(mode);
  const index={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
  if(index===undefined) return;
  e.preventDefault();setMode(tabs[index]);$('tab-'+tabs[index]).focus();
};
work.addEventListener('input',update);
work.addEventListener('change',update);
work.addEventListener('keydown',e=>{
  if(mode!=='uitleg'||!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();$(e.key==='ArrowRight'?'next':'back').click();
});
$('view').onchange=()=>{state.view=$('view').value;cachedResult='';paint(true);enqueue();};
$('pause').onclick=()=>{paused=!paused;syncMotion();enqueue();};
$('slow').onclick=()=>{slow=!slow;syncMotion();};
$('zoom').onclick=()=>{zoom=!zoom;syncMotion();paint(true);};
$('step').onclick=()=>{paused=true;for(let i=0;i<10;i++) advance(.025);syncMotion();paint(true);enqueue();};
$('reset').onclick=()=>{newRun();paint(true);};
$('graph-table').ontoggle=()=>{if($('graph-table').open&&state.view!=='scene') paint(true);};
$('component-buttons').onclick=e=>{
  const target=e.target.closest('[data-part]');
  if(target) showPart(Number(target.dataset.part));
};
svg.onclick=e=>{
  const target=e.target.closest('[data-part]');
  if(target) showPart(Number(target.dataset.part));
};
window.addEventListener('hashchange',()=>{[active,mode]=urlRoute();load();});
motion.addEventListener('change',e=>{if(e.matches) {paused=true;syncMotion();enqueue();}});
document.addEventListener('visibilitychange',enqueue);
window.addEventListener('pagehide',()=>{if(pending) cancelAnimationFrame(pending);pending=0;previous=null;});
window.addEventListener('pageshow',enqueue);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;enqueue();}).observe(stage);
load();
const terugBij=UitlegHulp.hervat();
if(terugBij) naarStap(terugBij);
