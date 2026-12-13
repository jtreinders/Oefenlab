import {defaults} from './model.js';
import {drawing,paintBase,color} from './tekenen.js';

const modes=['oefenen','vrij','uitleg'];
const levels=['vmbo','mbo','hbo'];
const $=id=>document.getElementById(id);
const fmt=(x,decimals=1)=>x===null?'—':typeof x==='number'
  ?x.toLocaleString('nl',{maximumFractionDigits:decimals,minimumFractionDigits:0}):x;
const attr=value=>String(value??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const unit=(x,u,decimals)=>fmt(x,decimals)+(u&&x!==null?' '+u:'');
const btn=(label,action,style='sec')=>'<button type="button" class="btn '+style+'" data-action="'+action+'">'+label+'</button>';
const option=(text,value)=>'<option value="'+value+'">'+text+'</option>';

function modelPreset(module,params,step){
  return {...defaults(module),...params,...module.demo[step][1]};
}
function stored(key){
  try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
}
function save(key,data){
  try{localStorage.setItem(key,JSON.stringify(data));}catch{/* The app works with blocked storage. */}
}
function sanitize(module,values){
  const valid=defaults(module);
  for(const param of module.inputs){
    const value=values?.[param.id];
    const max=param.options?param.options.length-1:param.max;
    if(typeof value==='number'&&Number.isFinite(value)&&value>=(param.min??0)&&value<=max){
      if(!param.options||Number.isInteger(value))valid[param.id]=value;
    }
  }
  return valid;
}

function measurementCase(module,index){
  // Select an input and a reading that makes its effect visible after the same model time.
  const ranges=module.inputs.filter(({options})=>!options);
  const fraction=[0.17,0.28,0.53,0.62,0.74,0.15][index];
  const sample=p=>{
    const s=module.init(p);
    for(let i=0;i<100;i++)module.step(p,s,0.02);
    return module.read(p,s);
  };
  for(let offset=0;offset<ranges.length;offset++){
    const input=ranges[(offset+index-1)%ranges.length];
    const a=defaults(module);
    // Air-pressure questions need a charged train that has already started braking.
    if(module.id==='luchtrem')a.mode=1;
    const b={...a};
    a[input.id]=input.min+Math.round((input.max-input.min)*fraction/input.step)*input.step;
    b[input.id]=input.min+Math.round((input.max-input.min)*(fraction>0.5?0.25:0.87)/input.step)*input.step;
    const low=sample(a),high=sample(b);
    const compares=low.flatMap((first,i)=>{
      const second=high[i];
      return typeof first.value==='number'&&typeof second.value==='number'
        &&fmt(first.value,first.decimals)!==fmt(second.value,second.decimals)?[{first,second}]:[];
    });
    if(compares.length)return {input,a,b,...compares[index%compares.length]};
  }
  throw new Error('Geen meetverschil in oefenvraag '+module.code);
}

export function question(module,level,index){
  const [prompt,options,correct,explanation]=module.question;
  if(index===0){
    // Hussel de keuzes vast per proef en niveau, zodat het goede antwoord niet steeds bovenaan staat.
    const shift=([...module.id].reduce((sum,c)=>sum+c.charCodeAt(0),0)+levels.indexOf(level))%options.length;
    const order=options.map((_,i)=>(i+shift)%options.length);
    return {prompt,options:order.map(i=>options[i]),correct:order.indexOf(correct),explanation,hint:module.demo[0][2]};
  }
  const test=measurementCase(module,index);
  const {input,first,second}=test;
  const A=unit(test.a[input.id],input.unit,2), B=unit(test.b[input.id],input.unit,2);
  const setup=(module.id==='luchtrem'?'De trein is twee proeveseconden aan het remmen. ':'')+input.label+': van '+A+' naar '+B+'. Andere instellingen blijven gelijk.';
  const proof=first.name+' gaat van '+unit(first.value,first.unit,first.decimals)+' naar '+unit(second.value,second.unit,second.decimals)+'.';
  if(level==='vmbo'||(level==='mbo'&&index%2===0)){
    return {prompt:setup+' Wat doet de meting ‘'+first.name+'’ in het model?',
      options:['Ze daalt','Ze blijft gelijk','Ze stijgt'],correct:first.value===second.value?1:first.value<second.value?2:0,
      explanation:proof,hint:'Zet in Vrij proberen '+input.label.toLowerCase()+' op '+A+' en lees ‘'+first.name+'’ af. Zet de instelling daarna op '+B+' en vergelijk.'};
  }
  const places=Math.max(first.decimals,1);
  const multiplier=10**places;
  const start=Math.round(first.value*multiplier)/multiplier;
  const end=Math.round(second.value*multiplier)/multiplier;
  const delta=end-start;
  const numerical=level==='hbo'&&index%2===1&&Math.abs(start)>0.01;
  const response=numerical?100*delta/Math.abs(start):delta;
  const valueUnit=numerical?'%':first.unit;
  return {prompt:setup+' ‘'+first.name+'’ is eerst '+unit(start,first.unit,places)+' en daarna '+unit(end,first.unit,places)+
      '. Bereken '+(numerical?'de verandering in procenten ten opzichte van de absolute beginwaarde':'eindwaarde min beginwaarde')+'. Rond af op '+(numerical?1:places)+' decimalen.',
    value:response,tolerance:(numerical?0.05:0.5/multiplier)+1e-8,unit:valueUnit,
    explanation:proof+' De gevraagde verandering is '+unit(response,valueUnit,numerical?1:places)+'.',
    hint:numerical?'Deel het verschil door de absolute beginwaarde en vermenigvuldig met 100.':'Trek de beginwaarde af van de eindwaarde. Een afname geeft een negatief getal.'};
}

export function startLab({id,modules,scenes}){
  const key=id+'-instellingen';
  const restored=stored(key);
  const completed=stored(id+'-voortgang');
  const data=Object.fromEntries(modules.map(module=>[module.id,{
    free:sanitize(module,restored.settings?.[module.id]),demo:0,runs:{},
  }]));
  let level=levels.includes(restored.level)?restored.level:'vmbo';
  let index=0,mode='vrij',params,state;
  let component=-1,zoom=1,outside=false,slow=false,visible=true;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!reduced.matches,frame=0,last=0,elapsed=0,measureAt=0,history=[],autorun=false,demoAt=0;
  let caption='',chartOpen=false,visibleReadings='';
  const stage=$('stage'),ctx=stage.getContext('2d',{alpha:false}),work=$('work');
  const chooser=$('module');
  const current=()=>modules[index];
  const entry=()=>data[current().id];

  chooser.innerHTML=modules.map((module,i)=>option(module.code+' · '+module.title,i)).join('');
  $('level').value=level;
  $('speed').addEventListener('change',e=>{slow=e.target.value==='slow';});
  $('zoom').addEventListener('change',e=>{zoom=Number(e.target.value);draw();});
  $('parts').addEventListener('change',e=>{component=Number(e.target.value);draw();report(true);});
  $('module').addEventListener('change',()=>navigate(Number(chooser.value),mode));
  $('level').addEventListener('change',e=>{
    level=e.target.value;persist();
    if(mode==='oefenen'){render();report(true);}
    else if(mode==='vrij')$('research-task').textContent=current().research[levels.indexOf(level)];
  });
  const tabs=[...document.querySelectorAll('[role=tab]')];
  for(const tab of tabs)tab.addEventListener('click',()=>navigate(index,tab.dataset.mode));
  $('tabs').addEventListener('keydown',e=>{
    const at=tabs.indexOf(e.target);
    if(at<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?2:(at+(e.key==='ArrowRight'?1:2))%3;
    tabs[next].focus();tabs[next].click();
  });
  $('chart-box').addEventListener('toggle',e=>{chartOpen=e.target.open;report(true);});
  $('visual-tools').addEventListener('click',e=>{
    const action=e.target.closest('button')?.dataset.action;
    if(action==='pause'){playing=!playing;last=0;syncPlay();request();}
    if(action==='step'){autorun=false;playing=false;syncPlay();advance(0.10);draw();report(true);}
    if(action==='reset'){autorun=false;reset();draw();report(true);}
    if(action==='outside'){outside=!outside;e.target.setAttribute('aria-pressed',String(outside));draw();}
  });
  reduced.addEventListener('change',e=>{if(e.matches)playing=false;syncPlay();request();});
  document.addEventListener('visibilitychange',request);
  new IntersectionObserver(([event])=>{visible=event.isIntersecting;request();}).observe(stage);

  function persist(){
    save(key,{level,settings:Object.fromEntries(modules.map(module=>[module.id,data[module.id].free]))});
  }
  function navigate(module,workMode){
    const hash='#'+modules[module].id+'/'+workMode;
    if(location.hash===hash)readRoute();
    else location.hash=hash;
  }
  function readRoute(){
    const [part,tab]=location.hash.slice(1).split('/');
    const found=modules.findIndex(module=>module.id===part);
    const nextIndex=found<0?0:found;
    const nextMode=modes.includes(tab)?tab:'vrij';
    if(params&&nextIndex===index&&nextMode===mode)return;
    const changed=index!==nextIndex||!params;
    index=nextIndex;mode=nextMode;
    if(changed){
      component=-1;outside=false;zoom=1;
      $('zoom').value='1';
      $('outside').setAttribute('aria-pressed','false');
      $('parts').innerHTML=option('Alle onderdelen',-1)+current().parts.map(option).join('');
      $('chart-box').open=false;
      $('teacher').open=false;
      showTeacher();
    }
    chooser.value=index;
    autorun=false;
    params=mode==='vrij'?entry().free:mode==='uitleg'?modelPreset(current(),{},entry().demo):defaults(current());
    tabs.forEach(tab=>{
      const active=tab.dataset.mode===mode;
      tab.setAttribute('aria-selected',active);tab.tabIndex=active?0:-1;
    });
    work.setAttribute('aria-labelledby','tab-'+mode);
    reset();render();draw();report(true);request();
  }
  function reset(){
    state=current().init(params);elapsed=0;measureAt=0;history=[];demoAt=0;
  }
  function syncPlay(){
    $('pause').textContent=playing?'Pauzeren':'Afspelen';
  }
  function advance(dt){
    current().step(params,state,dt);elapsed+=dt;
  }
  function request(){
    const run=playing&&visible&&!document.hidden&&mode!=='oefenen';
    if(!run&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
    if(run&&!frame)frame=requestAnimationFrame(tick);
  }
  function tick(time){
    frame=0;
    if(last&&time-last<28){request();return;}
    const dt=last?Math.min(0.06,(time-last)/1000)*(slow?0.25:1):0;
    last=time;
    advance(dt);
    if(autorun&&elapsed-demoAt>=4){
      if(entry().demo<current().demo.length-1)demonstrate(entry().demo+1);
      else{autorun=false;render();}
    }
    draw();report(false);request();
  }
  function draw(){
    const module=current();
    paintBase(ctx,module.code+'  '+module.title,outside?'Buitenaanzicht':'Techniek in beeld');
    ctx.save();
    ctx.beginPath();ctx.rect(2,34,716,315);ctx.clip();
    ctx.translate(360,192);ctx.scale(zoom,zoom);ctx.translate(-360,-192);
    scenes[module.id](drawing(ctx,component),params,state,outside);
    ctx.restore();
    const name=(outside?'Buitenaanzicht van ':'Technische weergave van ')+module.title;
    if(stage.getAttribute('aria-label')!==name)stage.setAttribute('aria-label',name);
  }
  function report(force){
    const module=current();
    const studying=mode==='oefenen';
    $('viewer').hidden=studying;
    $('lab-layout').classList.toggle('practice',studying);
    $('stage').hidden=studying;
    $('visual-tools').hidden=studying;
    $('legend').hidden=studying;
    $('meters').hidden=studying;
    $('chart-box').hidden=studying;
    if(studying){
      if(caption!=='De metingen zijn na de oefenronde weer beschikbaar.'){
        caption='De metingen zijn na de oefenronde weer beschikbaar.';$('caption').textContent=caption;
      }
      return;
    }
    if(!force&&elapsed<measureAt)return;
    measureAt=elapsed+0.20;
    const readings=module.read(params,state);
    const html=readings.map(item=>'<div><dt>'+item.name+'</dt><dd>'+unit(item.value,item.unit,item.decimals)+'</dd></div>').join('');
    if(html!==visibleReadings){$('meters').innerHTML=html;visibleReadings=html;}
    const context=component>=0?module.parts[component]+'. ':'';
    const item=readings[0];
    const next=context+module.intro+' '+item.name+': '+unit(item.value,item.unit,item.decimals)+'.';
    if(force||Math.floor(elapsed)%3===0&&Math.abs(elapsed-Math.floor(elapsed))<0.24){
      if(next!==caption){caption=next;$('caption').textContent=caption;}
    }
    if(module.history){
      if(history.at(-1)?.[0]!==elapsed)history.push([elapsed,readings[module.history.channel].value]);
      if(history.length>80)history.shift();
    }
    if(chartOpen)graph(module);
  }
  function graph(module){
    let series, title, xlabel, ylabel;
    if(module.plot){
      const plot=module.plot(params);
      series=Array.from({length:41},(_,i)=>{const x=plot.from+(plot.to-plot.from)*i/40;return [x,plot.sample(x)];});
      title=plot.label;xlabel=plot.x+' ('+plot.xUnit+')';ylabel=plot.name+' ('+plot.unit+')';
    }else if(module.history){
      series=history;title=module.history.label;xlabel='Proeftijd (s)';ylabel='m/s²';
    }else if(module.id==='luchtrem'){
      series=state.pipe.map((value,i)=>[i*params.length/3,value]);
      title='Remleiding langs de trein';xlabel='Afstand vanaf locomotief (m)';ylabel='Druk (bar)';
    }else{
      const ranges=module.inputs.filter(({options})=>!options);
      const test=module.id==='wissels'?ranges.at(-1):ranges[0];
      const idx=module.id==='wissels'?3:module.read(params,state).findIndex(item=>typeof item.value==='number');
      const observed=module.read(params,state)[idx];
      if(!observed){$('plot').replaceChildren();$('plot-note').textContent='De meetkaart toont de actuele modeltoestand.';return;}
      series=Array.from({length:31},(_,i)=>{
        const x=test.min+(test.max-test.min)*i/30,p={...params,[test.id]:x};
        const item=module.read(p,state)[idx];return [x,item?.value];
      });
      title=observed.name+' bij verschillende instellingen';xlabel=test.label+(test.unit?' ('+test.unit+')':'');
      ylabel=observed.name+(observed.unit?' ('+observed.unit+')':'');
    }
    const clean=series.filter(([,v])=>Number.isFinite(v));
    if(!clean.length){$('plot').replaceChildren();$('plot-note').textContent='Voor deze instelling is er geen numerieke meting.';return;}
    const minX=clean[0][0],maxX=clean.at(-1)[0],minY=Math.min(0,...clean.map(([,y])=>y)),maxY=Math.max(0,...clean.map(([,y])=>y));
    const xMap=x=>58+(x-minX)/(maxX-minX||1)*610;
    const yMap=y=>132-(y-minY)/(maxY-minY||1)*104;
    $('plot').setAttribute('aria-label',title+'. Horizontaal: '+xlabel+'. Verticaal: '+ylabel+'.');
    $('plot').innerHTML='<path d="M58 25V132H670" stroke="#71839a" fill="none"/>'+
      '<polyline points="'+clean.map(([x,y])=>xMap(x)+','+yMap(y)).join(' ')+'" fill="none" stroke="'+color.motion+'" stroke-width="3"/>'+
      '<circle cx="'+xMap(clean.at(-1)[0])+'" cy="'+yMap(clean.at(-1)[1])+'" r="4" fill="'+color.motion+'"/>'+
      '<g fill="'+color.ink+'" font-size="16"><text x="55" y="156">'+fmt(minX,2)+'</text><text x="670" y="156" text-anchor="end">'+fmt(maxX,2)+
      '</text><text x="50" y="137" text-anchor="end">'+fmt(minY,2)+'</text><text x="50" y="30" text-anchor="end">'+fmt(maxY,2)+'</text></g>';
    $('plot-note').textContent=title+' · '+xlabel+' · '+ylabel+'. Eerste punt: '+fmt(clean[0][1],2)+'. Laatste punt: '+fmt(clean.at(-1)[1],2)+'.';
  }

  function controls(){
    return '<div class="inputs">'+current().inputs.map(param=>{
      const value=params[param.id], id='param-'+param.id;
      if(param.options)return '<div class="field"><label for="'+id+'">'+param.label+'</label><select id="'+id+'" data-param="'+param.id+'">'+
        param.options.map((label,i)=>'<option value="'+i+'"'+(i===value?' selected':'')+'>'+label+'</option>').join('')+'</select></div>';
      return '<div class="field"><label for="'+id+'">'+param.label+' <output id="out-'+id+'" for="'+id+'">'+unit(value,param.unit,2)+'</output></label>'+
        '<input id="'+id+'" data-param="'+param.id+'" aria-valuetext="'+unit(value,param.unit,2)+'" type="range" min="'+param.min+'" max="'+param.max+'" step="'+param.step+'" value="'+value+'"></div>';
    }).join('')+'</div>';
  }
  function showTeacher(){
    const module=current();
    $('teacher-content').innerHTML='<p>'+module.limit+'</p><p>'+module.formula+'</p><ul>'+
      module.sources.map(([label,href])=>'<li><a href="'+href+'">'+label+'</a></li>').join('')+'</ul>';
  }
  function render(){
    const module=current();
    if(mode==='vrij'){
      work.innerHTML='<section class="card"><div class="kop"><h2>'+module.title+'</h2><details class="info"><summary aria-label="Hulp bij de proef">?</summary><p>'+
        'Verander één instelling per keer en lees de meetkaart. Zet het beeld stil om een onderdeel uit te lichten.</p></details></div><p>'+
        module.intro+'</p><p class="no-score">Hier zijn geen opgaven en geen score.</p>'+controls()+'<div class="actions">'+(module.action?btn(module.action[0],'experiment',''):'')+btn('Beginwaarden','defaults')+
        '</div></section><section class="card"><h3>Onderzoek</h3><p id="research-task">'+module.research[levels.indexOf(level)]+
        '</p><p>Voorspel de uitkomst. Herhaal je meting en verklaar het verschil.</p></section>';
    }else if(mode==='uitleg'){
      const step=entry().demo, [title,,desc]=module.demo[step];
      work.innerHTML='<section class="card walk"><h2>Stap voor stap</h2><p>Stap '+(step+1)+' van '+module.demo.length+'</p>'+
        '<div class="actions">'+module.demo.map(([label],i)=>'<button type="button" class="btn sec" aria-pressed="'+(i===step)+'" data-demo="'+i+'">'+label+'</button>').join('')+
        '</div><div class="demotext"><h3>'+title+'</h3><p>'+desc+'</p></div><div class="actions">'+btn('← Vorige','demo-prev')+btn('Volgende →','demo-next','')+
        btn(autorun?'Stop afspelen':'Speel alles af','demo-play')+(module.action?btn(module.action[0],'experiment'):'')+
        '</div></section><section class="card"><h3>Zo rekent de proef</h3><p>'+module.formula+'</p></section>';
      work.querySelector('[data-action="demo-prev"]').disabled=step===0;
      work.querySelector('[data-action="demo-next"]').disabled=step===module.demo.length-1;
    }else renderPractice();
  }
  function renderPractice(){
    const module=current(), round=entry().runs[level];
    if(!round){
      work.innerHTML='<section class="card"><h2>Leerpad · '+module.title+'</h2><p>Zes vragen over de werking en de metingen. Je begint met hulp. Bij goede antwoorden krijg je minder hulp.</p>'+
        '<ol class="path">'+levels.map(name=>'<li><strong>'+name+'</strong><span>'+(['Begrijpen en voorspellen','Metingen vergelijken','Verandering berekenen'][levels.indexOf(name)])+
        '</span><span>'+(completed[module.id]?.[name]?'✓ Eerder beheerst':'')+'</span><button class="btn '+(level===name?'':'sec')+
        '" type="button" data-start="'+name+'">Start '+name+'</button></li>').join('')+'</ol></section>';
      return;
    }
    if(round.index===6){
      work.innerHTML='<section class="card"><h2>Resultaat</h2><p>'+round.correct+' van de 6 vragen meteen goed. '+
        (round.correct>=5?'Je beheerst deze ronde.':'Oefen verder tot je minstens 5 vragen meteen goed hebt.')+'</p>'+
        btn('Opnieuw','practice-stop','')+'</section>';
      return;
    }
    const q=question(module,level,round.index),mark=round.mark,help=round.help;
    const qLabel='<h3 id="practice-question">'+q.prompt+'</h3>';
    work.innerHTML='<section class="card"><h2>Vraag '+(round.index+1)+' van 6</h2><p class="score">'+round.correct+' meteen goed · '+
      ['●○○ Zelfstandig','●●○ Minder hulp','●●● Met hulp'][help]+'</p><form id="answer">'+
      '<div class="demotext">'+qLabel+'</div>'+
      (q.options?'<fieldset aria-labelledby="practice-question">'+q.options.map((answer,i)=>'<label class="answer-choice"><input type="radio" name="value" value="'+i+'" required'+
        (round.draft===String(i)?' checked':'')+(mark?.valid?' disabled':'')+'> '+answer+'</label>').join('')+'</fieldset>':
      '<label for="number-answer">Je antwoord '+(q.unit?'in '+q.unit:'')+'</label><input id="number-answer" type="text" name="value" inputmode="decimal" required value="'+
      attr(round.draft)+'"'+(mark?.valid?' disabled':'')+'>')+
      '<div class="actions"><button type="submit" class="btn"'+(mark?.valid?' disabled':'')+'>Controleer</button>'+
      (help>0&&!round.hint&&!mark?btn('Hint','practice-hint'):'')+btn('Stoppen','practice-stop')+'</div></form>'+
      (round.hint&&!mark?'<p class="fb hint">'+q.hint+'</p>':'')+
      '<div id="feedback" role="status" class="fb '+(mark?(mark.valid?'good':'bad'):'')+'">'+
      (mark?(mark.valid?'<strong>Goed!</strong> ':'<strong>Probeer opnieuw.</strong> ')+mark.text:'')+'</div>'+
      (mark?.valid?btn(round.index===5?'Bekijk je resultaat':'Volgende vraag →','practice-next',''):'')+'</section>';
  }
  function demonstrate(i){
    const module=current();
    entry().demo=Math.max(0,Math.min(module.demo.length-1,i));
    params=modelPreset(module,{},entry().demo);
    if(!module.keepState)reset();
    demoAt=elapsed;render();draw();report(true);
  }

  work.addEventListener('input',e=>{
    if(e.target.form?.id==='answer'){
      entry().runs[level].draft=e.target.value;
      return;
    }
    const id=e.target.dataset.param;
    if(!id)return;
    const input=current().inputs.find(input=>input.id===id);
    params[id]=Number(e.target.value);
    const output=$('out-param-'+id);
    if(output){const display=unit(params[id],input.unit,2);output.value=display;e.target.setAttribute('aria-valuetext',display);}
    if(!current().keepState&&current().id!=='rijweerstand'&&current().id!=='derailleur')reset();
    persist();draw();report(true);
  });
  work.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const module=current(), round=entry().runs[level];
    if(button.dataset.demo!==undefined){
      autorun=false;demonstrate(Number(button.dataset.demo));
      work.querySelector('[data-demo="'+button.dataset.demo+'"]').focus();
      return;
    }
    if(button.dataset.start){
      level=button.dataset.start;$('level').value=level;persist();
      entry().runs[level]={index:0,correct:0,help:2,streak:0,hint:false,mark:null,wrong:false,draft:''};
      render();work.querySelector('input')?.focus();return;
    }
    switch(button.dataset.action){
      case 'experiment': module.action[1](state);draw();report(true);return;
      case 'defaults': params=entry().free=defaults(module);persist();reset();break;
      case 'demo-prev': autorun=false;demonstrate(entry().demo-1);break;
      case 'demo-next': autorun=false;demonstrate(entry().demo+1);break;
      case 'demo-play':
        if(autorun){autorun=false;break;}
        autorun=true;playing=true;syncPlay();demonstrate(0);request();break;
      case 'practice-hint': round.hint=true;break;
      case 'practice-stop': entry().runs[level]=null;break;
      case 'practice-next':
        round.index++;round.mark=null;round.hint=false;round.wrong=false;round.draft='';
        if(round.index===6&&round.correct>=5){
          (completed[module.id]??={})[level]=true;save(id+'-voortgang',completed);
        }
        break;
      default:return;
    }
    render();draw();report(true);
    const next=work.querySelector('[data-action="'+button.dataset.action+'"]:not(:disabled)');
    (next??work.querySelector('input, button:not(:disabled)'))?.focus();
  });
  work.addEventListener('submit',e=>{
    if(e.target.id!=='answer')return;
    e.preventDefault();
    const round=entry().runs[level], q=question(current(),level,round.index);
    round.draft=String(new FormData(e.target).get('value')??'');
    const raw=round.draft.trim().replace(',','.');
    const value=Number(raw);
    const numberOk=raw!==''&&Number.isFinite(value);
    const valid=numberOk&&(q.options?value===q.correct:Math.abs(value-q.value)<=q.tolerance);
    if(valid){
      if(!round.wrong){round.correct++;round.streak++;}
      if(round.streak>=(round.help===2?2:3)){round.help=Math.max(0,round.help-1);round.streak=0;}
    }else{
      round.wrong=true;round.streak=0;round.help=Math.min(2,round.help+1);
    }
    round.mark={valid,text:valid?q.explanation:numberOk?q.hint:'Vul een getal in. Je mag een komma of punt gebruiken.'};
    render();
    const next=valid?work.querySelector('[data-action="practice-next"]'):$('feedback');
    next.tabIndex=0;next.focus();
  });
  work.addEventListener('keydown',e=>{
    if(mode==='uitleg'&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();autorun=false;demonstrate(entry().demo+(e.key==='ArrowLeft'?-1:1));
      work.querySelector('[aria-pressed="true"]')?.focus();
    }
  });

  window.addEventListener('hashchange',readRoute);
  syncPlay();readRoute();
}
