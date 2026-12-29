import {defs} from './beeld.js';
import {komma} from '../motorenlab/kern.js';
import {maakOefenen} from '../oefenen/oefenen.js';
import {startMeetonderzoek} from '../oefenen/meetonderzoek.js';

const $ = (selector, root = document) => root.querySelector(selector);
const fields = ['Basis','Gevorderd','Verdieping'];
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const defaults = module => Object.fromEntries(module.inputs.map(field=>[field.id,field.value]));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = (value,digits=1) => typeof value==='number'?komma(value,digits):value;
const tabKeys = {oefen:'Oefenen',vrij:'Vrij proberen',uitleg:'Uitleg'};

// Op een telefoon zijn namen in de tekening te klein: dan staat er een nummer, met de namen in een lijst eronder.
const smal=matchMedia('(max-width:620px)');
let namenlijst=null;
export function nummerNamen(svg,aan){
  const labels=aan?[...svg.querySelectorAll('.machine-label')]:[], namen=[], r=svg.viewBox.baseVal.width/340*11.5;
  for(const g of labels){
    const t=g.querySelector('text');if(!t)continue;
    namen.push(t.textContent);
    const eind=t.getAttribute('text-anchor')==='end',x=Math.max(r+3,Math.min(svg.viewBox.baseVal.width-r-3,Number(t.getAttribute('x'))+(eind?-r:r))),y=Math.max(r+3,Number(t.getAttribute('y'))-5);
    const cirkel=document.createElementNS('http://www.w3.org/2000/svg','circle');
    for(const [k,w] of Object.entries({cx:x,cy:y,r,fill:'#fff',stroke:'#16233b','stroke-width':r/7}))cirkel.setAttribute(k,w);
    g.insertBefore(cirkel,t);
    t.textContent=namen.length;t.setAttribute('x',x);t.setAttribute('y',y+r*.42);t.setAttribute('text-anchor','middle');t.style.cssText=`font-size:${r*1.2}px;font-weight:700`;
  }
  if(!namenlijst){namenlijst=document.createElement('ol');namenlijst.className='machine-namen';svg.after(namenlijst);}
  const html=namen.map((naam,i)=>`<li><b>${i+1}</b><span>${naam}</span></li>`).join('');
  if(namenlijst.dataset.html!==html){namenlijst.dataset.html=html;namenlijst.innerHTML=html;}
  namenlijst.hidden=!namen.length;
}

export function start(modules) {
  const panel=$('#work'), svg=$('#machine'), measures=$('#meting'), select=$('#module');
  const controls=$('#machine-controls'), overlay=$('#overlay'), status=$('#machine-summary'), snapshot=$('#machine-snapshot');
  const title=document.body.dataset.lab;
  const key=`${title}_v1`;
  let saved={};
  try {saved=JSON.parse(localStorage.getItem(key))||{};} catch {}
  const progress=saved.progress&&typeof saved.progress==='object'?saved.progress:{};
  const states=new Map();
  const onderzoekWerk=saved.onderzoek??{};
  let active, state, builder, time=0, previous=0, lastDraw=0, measureKey;
  let playing=!motion.matches, slow=false;
  const view={zoom:false};
  const route=()=>{
    const [module,mode]=location.hash.slice(1).split('/');
    return {module:modules.find(m=>m.id===module)??modules.find(m=>m.id===saved.module)??modules[0],
      tab:Object.hasOwn(tabKeys,mode)?mode:Object.hasOwn(tabKeys,module)?module:'vrij'};
  };
  let tab=route().tab;
  let level=Number.isInteger(saved.level)&&saved.level>=0&&saved.level<fields.length?saved.level:0;
  const save=()=>{
    try {localStorage.setItem(key,JSON.stringify({module:active.id,level,progress,onderzoek:onderzoekWerk,inputs:{...saved.inputs,...Object.fromEntries([...states].map(([id,s])=>[id,s.params]))}}));} catch {}
  };
  select.innerHTML=modules.map(m=>`<option value="${m.id}">${m.title}</option>`).join('');
  $('#level').innerHTML=fields.map((name,i)=>`<option value="${i}">${name}</option>`).join('');
  $('#level').value=level;
  const buttons=[...document.querySelectorAll('[data-tab]')];
  let dirty=true;
  // Oefenen op het model: de gedeelde techniekmotor (zie ../oefenen/LEESMIJ.md).
  const oefen=maakOefenen({panel,lab:title,niveau:()=>level,vernieuw:()=>{dirty=true;redraw();}});

  function redraw(advance=false) {
    if(!dirty&&!advance)return;
    const explanation=tab==='uitleg'?active.steps[state.step]:null;
    // In Oefenen bepaalt de vraag welke situatie het model laat zien en welke meetwaarde is afgedekt.
    const ov=tab==='oefen'?oefen.view():null;
    const params=ov?.params??(explanation?.[4]?{...state.params,...explanation[4]}:state.params);
    const t=ov?ov.t:time;
    const result=active.model(params,t);
    const v={...view,labels:state.labels,flow:state.flow,overlay:explanation?.[3]??state.overlay};
    svg.classList.toggle('zonder-labels',!v.labels&&!ov);
    svg.setAttribute('viewBox',view.zoom&&tab!=='oefen'?'69 33 502 290':'0 0 640 362');
    const custom=tab==='vrij'&&builder;
    svg.innerHTML=defs+(ov?.svg??(custom?custom.draw(time,v,advance):active.draw?.(params,result,t,v)?? `<text x="320" y="185" text-anchor="middle">${active.title}</text>`));
    svg.setAttribute('role','img');
    if(ov?.punten||ov?.labelsUit)oefen.decoreer(svg);
    nummerNamen(svg,!ov&&!custom&&v.labels&&smal.matches);
    const data=ov?.svg?[]:active.metrics(result,params);
    const dek=ov?.dek??new Set();
    const nextKey=JSON.stringify([tab,ov?.markeer,[...dek],data.map(({name,value,digits,unit})=>[name,fmt(value,digits),unit])]);
    if(nextKey!==measureKey){
      measureKey=nextKey;
      snapshot.hidden=!data.length;
      snapshot.textContent=data.filter(m=>!dek.has(m.name)).slice(0,2).map(({name,value,digits,unit})=>`${name} ${fmt(value,digits)} ${unit}`.trim()).join(' · ');
      measures.hidden=!data.length;
      measures.parentElement.hidden=tab==='oefen'?!data.length:Boolean(active.builder);
      measures.innerHTML=data.map(({name,value,unit,digits})=>dek.has(name)
        ?`<div class="oef-dek"><dt>${escape(name)}</dt><dd>? <span class="small">afgedekt</span></dd></div>`
        :`<div${ov?.markeer===name?' class="oef-markeer"':''}><dt>${escape(name)}</dt><dd>${escape(fmt(value,digits))} ${escape(unit)}</dd></div>`).join('');
    }
    dirty=false;
  }

  function tick(now) {
    const dt=Math.min(.05,(now-previous)/1000);
    previous=now;
    if(playing&&tab==='vrij'){
      const speed=active.speed(state.params,active.model(state.params,time));
      time+=dt*speed*(slow?.25:1);
      if(speed>0&&now-lastDraw>=1000/30){lastDraw=now;redraw(true);}
      else if(dirty)redraw();
    } else if(dirty) redraw();
    requestAnimationFrame(tick);
  }

  function stateFor(module) {
    if(!states.has(module.id)){
      const params=defaults(module);
      for(const field of module.inputs){
        const value=saved.inputs?.[module.id]?.[field.id];
        if(field.values?.includes(value)||Number.isFinite(value)&&value>=field.min&&value<=field.max)params[field.id]=value;
      }
      states.set(module.id,{params,overlay:module.overlays[0],flow:true,labels:true,step:0,phase:0});
    }
    return states.get(module.id);
  }
  function setOverlays() {
    const values=active.overlayOptions?.(state.params)??active.overlays;
    if(!values.includes(state.overlay))state.overlay=values[0];
    overlay.innerHTML=values.map(value=>`<option>${value}</option>`).join('');
    overlay.value=state.overlay;
    overlay.parentElement.hidden=tab!=='vrij'||values.length<2;
  }

  function load(module) {
    builder=null;
    active=module;state=stateFor(module);time=state.phase;
    select.value=module.id;
    $('#labels').setAttribute('aria-pressed',String(state.labels));
    $('#flow').setAttribute('aria-pressed',String(state.flow));
    $('#module-title').textContent=module.title;
    status.textContent=module.summary;
    svg.setAttribute('aria-label',`${module.title}. ${module.summary}`);
    measureKey=null;
    if(module.builder) {
      // De bouwer blijft buiten het werkvormpaneel bestaan zodat verbindingen en metingen behouden blijven.
      state.builderPanel ??= document.createElement('section');
      state.builderPanel.className='card machine-custom';
      if(!state.builder)state.builder=module.builder(state.builderPanel,()=>{dirty=true;redraw();});
      builder=state.builder;
    }
    show();
  }

  function selectTab(mode, update=true) {
    if(tab==='vrij')state.phase=time;
    tab=mode;
    if(tab==='vrij') time=state.phase;
    if(update) history.replaceState(null,'',`#${active.id}/${tab}`);
    show();
  }

  function show() {
    panel.removeEventListener('input',updateInput);
    panel.removeEventListener('change',updateInput);
    for(const button of buttons){
      const on=button.dataset.tab===tab;
      button.setAttribute('aria-selected',on);
      button.tabIndex=on?0:-1;
    }
    panel.setAttribute('aria-labelledby',`tab-${tab}`);
    // De moeilijkheid verandert alleen de vragen en staat daarom alleen bij Oefenen (LABSTIJL §4a).
    $('#level').closest('label').hidden=$('#level-help').hidden=tab!=='oefen';
    measures.parentElement.hidden=tab!=='oefen'&&Boolean(active.builder);
    snapshot.classList.toggle('hidden',tab==='oefen');
    controls.hidden=tab==='oefen';
    setOverlays();
    for(const id of ['play','slow','step','reset']) $(`#${id}`).disabled=tab==='uitleg';
    if(tab==='vrij') drawInputs();
    if(tab==='uitleg') drawExplanation();
    if(tab==='oefen') oefen.toon(active);
    dirty=true;redraw();save();
  }

  function drawInputs() {
    panel.innerHTML='';
    if(builder) {panel.append(state.builderPanel);return;}
    panel.innerHTML=`<section class="card"><div class="machine-row machine-title"><h2>Instellingen</h2><details class="machine-help"><summary aria-label="Hulp bij de instellingen">?</summary><p>Verander één instelling en kijk wat er met de stroming en meting gebeurt. Gebruik een pijltjestoets om een schuifregelaar precies te verstellen.</p></details></div>
      <div class="machine-fields">${active.inputs.map(field=>{
        const current=state.params[field.id];
        if(field.values)return `<label class="machine-field" for="p-${field.id}">${field.name}<select id="p-${field.id}" data-param="${field.id}">${(active.options?.(field,state.params)??field.values).map(value=>`<option ${current===value?'selected':''}>${value}</option>`).join('')}</select></label>`;
        return `<div class="machine-field"><div class="machine-readout"><label for="p-${field.id}">${field.name}</label><output id="o-${field.id}" for="p-${field.id}">${fmt(current,3)} ${field.unit}</output></div><input id="p-${field.id}" type="range" min="${field.min}" max="${field.max}" step="${field.step}" value="${current}" data-param="${field.id}" aria-valuetext="${fmt(current,3)} ${field.unit}"></div>`;
      }).join('')}</div></section>`;
    toonOnderzoek(active);
    panel.addEventListener('input',updateInput);
    panel.addEventListener('change',updateInput);
  }
  function toonOnderzoek(module) {
    const proef = module.onderzoek;
    if (!proef) return;
    const detail = document.createElement('details');
    detail.className = 'card uitklap';
    detail.innerHTML = '<summary>Open het onderzoek</summary><div id="onderzoek"></div>';
    panel.append(detail);
    detail.addEventListener('toggle', () => {
      if (!detail.open) return;
      const root = $('#onderzoek', detail);
      if (root.hasChildNodes()) return;
      const veld = module.inputs.find(invoer => invoer.id === proef.invoer);
      const vasteStand = {...defaults(module), ...proef.vast};
      const modeltijd = proef.tijd ?? 0;
      const metrics = params => module.metrics(module.model(params, modeltijd), params);
      const meting = metrics(vasteStand).find(item => item.name === proef.uitvoer);
      const metEenheid = (naam, unit) => unit ? naam + ' (' + unit + ')' : naam;
      const model = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      model.setAttribute('viewBox', '0 0 640 362');
      model.setAttribute('role', 'img');
      model.setAttribute('aria-label', 'Doorsnede bij de meetproef: ' + module.title);
      startMeetonderzoek(root, {...proef, xLabel: metEenheid(veld.name, veld.unit),
        yLabel: metEenheid(meting.name, meting.unit), digits: meting.digits ?? 2}, onderzoekWerk[module.id] ??= {}, {
        model, bewaar: save,
        meet(waarde, gemeten) {
          const params = {...vasteStand, [proef.invoer]: waarde};
          const result = module.model(params, modeltijd);
          const meetwaarde = module.metrics(result, params).find(item => item.name === proef.uitvoer);
          model.innerHTML = gemeten ? (module.draw(params, result, modeltijd, {overlay: proef.weergave ?? module.overlays[0], labels: true, flow: true}) ?? '') : '';
          model.style.display = gemeten ? '' : 'none';
          return meetwaarde.value;
        }
      });
    });
  }

  function updateInput(event) {
    const input=event.target;
    const id=input.dataset.param;
    if(!id)return;
    const value=input.type==='range'?input.valueAsNumber:input.value;
    if(state.params[id]===value)return;
    state.params[id]=value;
    if(active.change?.(state.params,id)){drawInputs();$(`#p-${id}`).focus();}
    if(active.resetOnInput)time=0;
    if(active.overlayOptions)setOverlays();
    const readout=$(`#o-${id}`);
    if(readout){
      readout.value=`${fmt(value,3)} ${active.inputs.find(field=>field.id===id).unit}`;
      input.setAttribute('aria-valuetext',readout.value);
    }
    dirty=true;redraw();save();
  }
  function drawExplanation() {
    const [name,explanation,phase]=active.steps[state.step];
    time=phase;
    panel.innerHTML=`<section class="card"><h2>Stap voor stap</h2><p class="small">Stap ${state.step+1} van ${active.steps.length}</p>
      <h3>${name}</h3><p>${explanation}</p><div class="machine-row"><button type="button" class="btn sec" id="explain-back" ${state.step===0?'disabled':''}>Vorige</button><button type="button" class="btn" id="explain-next" ${state.step===active.steps.length-1?'disabled':''}>Volgende</button></div></section>`;
    for(const [id,direction] of [['explain-back',-1],['explain-next',1]]){
      $(`#${id}`).onclick=()=>{
        state.step+=direction;drawExplanation();dirty=true;redraw();
        const button=$(`#${id}`);
        (button.disabled?$(direction===1?'#explain-back':'#explain-next'):button).focus();
      };
    }
  }

  $('#module').onchange=()=>{
    if(tab==='vrij')state.phase=time;
    const module=modules.find(m=>m.id===select.value);
    history.replaceState(null,'',`#${module.id}/${tab}`);
    load(module);
  };
  $('#level').onchange=e=>{level=+e.target.value;if(tab==='oefen')oefen.toon(active);save();};
  for(const [i,button] of buttons.entries()) {
    button.onclick=()=>selectTab(button.dataset.tab);
    button.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?2:(i+buttons.length+(e.key==='ArrowRight'?1:-1))%buttons.length;
      buttons[next].click();buttons[next].focus();
    };
  }
  const updatePlay=()=>{$('#play').textContent=playing?'Pauzeer':'Speel af';};
  $('#play').onclick=()=>{playing=!playing;updatePlay();};
  motion.addEventListener('change',()=>{if(motion.matches){playing=false;updatePlay();}});
  $('#slow').onclick=e=>{slow=!slow;e.currentTarget.setAttribute('aria-pressed',slow);};
  $('#step').onclick=()=>{
    playing=false;updatePlay();
    const speed=active.speed(state.params,active.model(state.params,time));
    time+=speed?0.08:0;dirty=true;redraw(speed>0);
  };
  $('#reset').onclick=()=>{
    state.params=defaults(active);time=0;state.phase=0;
    if(tab==='vrij')builder?.reset?.();
    if(tab==='vrij'&&!builder)drawInputs();
    setOverlays();
    if(tab==='uitleg')drawExplanation();
    dirty=true;redraw();save();
  };
  for(const name of ['labels','flow','zoom']){
    $(`#${name}`).onclick=e=>{
      const target=name==='zoom'?view:state;
      target[name]=!target[name];e.currentTarget.setAttribute('aria-pressed',target[name]);dirty=true;redraw();
    };
  }
  overlay.onchange=()=>{state.overlay=overlay.value;dirty=true;redraw();};
  window.addEventListener('hashchange',()=>{const r=route();if(tab==='vrij')state.phase=time;tab=r.tab;load(r.module);});
  load(route().module);
  updatePlay();
  requestAnimationFrame(tick);
}
