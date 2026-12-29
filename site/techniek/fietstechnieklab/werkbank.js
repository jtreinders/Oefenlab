import {toonPraktijkfoto} from './praktijkfoto.js';
import {defaults} from './model.js';
import {drawing,paintBase,color,toonSchaal} from './tekenen.js';
import {maakOefenen} from '../oefenen/oefenen.js';
import {canvasModule} from '../oefenen/adapter-werkbank.js';

const modes=['vrij','uitleg','oefenen'];
const levels=['vmbo','mbo','hbo'];
const $=id=>document.getElementById(id);
const fmt=(x,decimals=1)=>x===null?'—':typeof x==='number'
  ?x.toLocaleString('nl',{maximumFractionDigits:decimals,minimumFractionDigits:0}):x;
const attr=value=>String(value??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const unit=(x,u,decimals)=>fmt(x,decimals)+(u&&x!==null?' '+u:'');
const btn=(label,action,style='sec')=>'<button type="button" class="btn '+style+'" data-action="'+action+'">'+label+'</button>';
const option=(text,value)=>'<option value="'+value+'">'+text+'</option>';

// Foto of tekening bij een uitlegstap, met genummerde punten en een legenda eronder.
function demoFoto(f){
  if(!f)return '';
  return '<figure class="demofoto"><div class="demofoto-beeld"><img src="'+attr(f.src)+'" width="'+f.w+'" height="'+f.h+'" alt="'+attr(f.alt)+'" loading="lazy">'+
    (f.punten||[]).map(([x,y,n])=>'<span class="punt" aria-hidden="true" style="left:'+x+'%;top:'+y+'%">'+n+'</span>').join('')+'</div>'+
    '<figcaption>'+(f.legenda?'<ol>'+f.legenda.map(t=>'<li>'+t+'</li>').join('')+'</ol>':'')+'<p class="bron">'+f.bron+'</p></figcaption></figure>';
}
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

// Een proef als module voor de oefenmotor (zie ../oefenen/adapter-werkbank.js).
export function oefenModule(module,scene,cfg={}){
  return canvasModule(module,{scene,tekening:ctx=>drawing(ctx,-1),cfg});
}

// hulp: optioneel, teksten voor de hulpknoppen onder een uitlegstap (sleutel: het id in het vierde element van de stap).
export function startLab({id,modules,scenes,oefenvragen={},hulp=null,onderdelen={},fotos={}}){
  const key=id+'-instellingen';
  const restored=stored(key);
  const data=Object.fromEntries(modules.map(module=>[module.id,{
    free:sanitize(module,restored.settings?.[module.id]),demo:0,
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
  // Oefenen op het model: dezelfde tekening als in Vrij proberen, met vragen uit het model.
  const oefenModules=modules.map(module=>oefenModule(module,scenes[module.id],oefenvragen[module.id]));
  const oefen=maakOefenen({panel:work,lab:id,niveau:()=>levels.indexOf(level),vernieuw:()=>{draw();report(true);}});
  // Punten voor Wijs aan en de lijst met labelnamen op een smal scherm.
  const beeld=document.createElement('div');
  beeld.className='machine-visual oef-beeld';
  stage.before(beeld);beeld.append(stage);
  const punten=document.createElementNS('http://www.w3.org/2000/svg','svg');
  punten.id='oef-punten';punten.setAttribute('viewBox','0 0 720 400');punten.setAttribute('aria-hidden','true');
  beeld.append(punten);
  const labelLijst=document.createElement('ol');
  labelLijst.id='label-lijst';labelLijst.className='label-lijst';labelLijst.setAttribute('aria-label','Onderdelen in de tekening');
  beeld.after(labelLijst);
  let ov=null;
  // Onderdelen aanklikken: in de tekening of met de knoppen eronder.
  let gekozen=null,klikpunten=[],knopnamen='';
  const kies=document.createElement('details');
  kies.id='onderdelen';kies.className='onderdelen';
  kies.innerHTML='<summary>Onderdelen in de tekening</summary><p>Klik op een naam, of klik op het onderdeel in de tekening.</p><div class="actions"></div>';
  const uitlegje=document.createElement('p');
  uitlegje.className='onderdeeltekst';uitlegje.setAttribute('role','status');uitlegje.hidden=true;
  labelLijst.after(kies,uitlegje);
  const fotovak=document.createElement('section');
  fotovak.className='praktijkfoto';fotovak.setAttribute('aria-label','Praktijkfoto');fotovak.hidden=true;
  $('chart-box').after(fotovak);
  const metUitleg=()=>klikpunten.filter(({naam})=>onderdelen[current().id]?.[naam]);
  function kiesOnderdeel(naam){
    gekozen=naam===gekozen?null:naam;
    knopnamen='';draw();
  }
  function toonOnderdelen(){
    const namen=[...new Set(metUitleg().map(({naam})=>naam))];
    const aan=mode!=='oefenen'&&!outside&&namen.length>0;
    if(!namen.includes(gekozen))gekozen=null;
    const nu=[mode,index,aan,gekozen,...namen].join('|');
    if(nu===knopnamen)return;
    knopnamen=nu;
    kies.hidden=!aan;stage.classList.toggle('aanklikbaar',aan);
    const rij=kies.querySelector('.actions'),focus=rij.contains(document.activeElement)?document.activeElement.textContent:null;
    rij.innerHTML=namen.map(naam=>'<button type="button" class="btn sec" aria-pressed="'+(naam===gekozen)+'">'+attr(naam)+'</button>').join('');
    [...rij.children].forEach((knop,i)=>{knop.onclick=()=>kiesOnderdeel(namen[i]);if(knop.textContent===focus)knop.focus();});
    uitlegje.hidden=!aan||!gekozen;
    uitlegje.innerHTML=gekozen?'<strong>'+attr(gekozen)+'</strong> '+onderdelen[current().id][gekozen]:'';
  }
  stage.addEventListener('click',e=>{
    if(mode==='oefenen'||outside)return;
    const vak=stage.getBoundingClientRect(),x=(e.clientX-vak.left)*720/vak.width,y=(e.clientY-vak.top)*400/vak.height;
    const beste=metUitleg().map(p=>({...p,afstand:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.afstand-b.afstand)[0];
    if(beste?.afstand<60)kiesOnderdeel(beste.naam);
  });

  chooser.innerHTML=modules.map((module,i)=>option(module.code+' · '+module.title,i)).join('');
  $('level').value=level;
  $('speed').addEventListener('change',e=>{slow=e.target.value==='slow';});
  $('zoom').addEventListener('change',e=>{zoom=Number(e.target.value);draw();});
  $('parts').addEventListener('change',e=>{component=Number(e.target.value);draw();report(true);});
  $('module').addEventListener('change',()=>navigate(Number(chooser.value),mode));
  $('level').addEventListener('change',e=>{
    level=e.target.value;persist();
    if(mode==='oefenen'){render();draw();report(true);}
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
      component=-1;outside=false;zoom=1;gekozen=null;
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
    // In Oefenen bepaalt de vraag welke situatie het beeld laat zien.
    ov=mode==='oefenen'?oefen.view():null;
    let p=params,st=state,z=zoom,buiten=outside;
    if(ov){
      const r=oefenModules[index].model(ov.params,ov.t);
      p=r.q;st=r.s;z=1;buiten=false;
    }
    paintBase(ctx,module.code+'  '+module.title,buiten?'Buitenaanzicht':'Techniek in beeld');
    ctx.save();
    ctx.beginPath();ctx.rect(2,34,716,315);ctx.clip();
    ctx.translate(360,192);ctx.scale(z,z);ctx.translate(-360,-192);
    const d=drawing(ctx,ov?-1:component);
    // Op een smal scherm wordt labeltekst onleesbaar klein. Dan krijgt elk label een nummer
    // en staan de namen in een lijst onder het beeld (#1418). Bij Wijs aan zijn de labels weg.
    const smal=stage.clientWidth>0&&stage.clientWidth<560;
    const namen=[];
    if(ov?.labelsUit)d.label=()=>{};
    else if(smal){
      d.label=(x,y,x2,y2,title,ink=color.ink)=>{
        namen.push(title);
        d.stroke([[x,y],[x2,y2]],ink,2);d.disk(x,y,3.5,ink,ink,1);
        d.disk(x2,y2,17,'#ffffff',ink,3);
        ctx.save();ctx.textAlign='center';d.text(x2,y2+8,String(namen.length),ink,24);ctx.restore();
      };
    }
    klikpunten=[];
    const bewaar=(x,y,naam)=>{const m=ctx.getTransform(),k=stage.width/720;klikpunten.push({naam,x:(m.a*x+m.c*y+m.e)/k,y:(m.b*x+m.d*y+m.f)/k});};
    const metLabel=d.label;
    d.label=(x,y,x2,y2,naam,ink)=>{bewaar(x,y,naam);metLabel(x,y,x2,y2,naam,ink);};
    d.klik=(naam,x,y)=>bewaar(x,y,naam);
    toonSchaal(!ov);
    scenes[module.id](d,p,st,buiten);
    ctx.restore();
    toonOnderdelen();
    const ring=!ov&&!buiten&&klikpunten.find(({naam})=>naam===gekozen);
    if(ring){const r=drawing(ctx,-1);r.disk(ring.x,ring.y,19,null,'#ffffff',8);r.disk(ring.x,ring.y,19,null,color.force,4);}
    const lijst=namen.map((naam,i)=>'<li value="'+(i+1)+'">'+attr(naam)+'</li>').join('');
    if(labelLijst.innerHTML!==lijst)labelLijst.innerHTML=lijst;
    labelLijst.hidden=!namen.length;
    punten.innerHTML='';
    if(ov){punten.innerHTML=oefenModules[index].draw(ov.params,{q:p,s:st});oefen.decoreer(punten);}
    beeld.classList.toggle('oef-wijs',Boolean(ov?.punten));
    const name=(buiten?'Buitenaanzicht van ':'Technische weergave van ')+module.title;
    if(stage.getAttribute('aria-label')!==name)stage.setAttribute('aria-label',name);
  }
  function report(force){
    const module=current();
    const studying=mode==='oefenen';
    // In Oefenen blijft het beeld staan (#1424). De bediening van de animatie en de grafiek zijn dan weg.
    $('lab-layout').classList.toggle('oefen-modus',studying);
    $('visual-tools').hidden=studying;
    $('legend').hidden=studying;
    $('chart-box').hidden=studying;
    if(studying){
      const m=oefenModules[index];
      const metingen=ov?m.metrics(m.model(ov.params,ov.t)):[];
      const dek=ov?.dek??new Set();
      const html=metingen.map(item=>dek.has(item.name)
        ?'<div class="oef-dek"><dt>'+attr(item.name)+'</dt><dd>? <span class="small">afgedekt</span></dd></div>'
        :'<div'+(ov?.markeer===item.name?' class="oef-markeer"':'')+'><dt>'+attr(item.name)+'</dt><dd>'+unit(item.value,item.unit,item.digits)+'</dd></div>').join('');
      if(html!==visibleReadings){$('meters').innerHTML=html;visibleReadings=html;}
      $('meters').hidden=!metingen.length;
      const tekst=ov?.punten?'Kies het genummerde punt in de tekening.':ov?'Het beeld toont de situatie uit de vraag.':'';
      if(caption!==tekst){caption=tekst;$('caption').textContent=tekst;}
      return;
    }
    $('meters').hidden=false;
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
    $('teacher-content').innerHTML='<p>'+module.limit+'</p><p>'+module.formula+'</p>'+
      '<p>Oefenen: de vragen komen uit hetzelfde model als Vrij proberen. De leerling wijst onderdelen aan, voorspelt en test, stelt in en rekent in stappen. Het beeld blijft staan; alleen de gevraagde meetwaarde is afgedekt. De moeilijkheid (Basis, Gevorderd, Verdieping) bepaalt welke rekenvragen meedoen.</p><ul>'+
      module.sources.map(([label,href])=>'<li><a href="'+href+'">'+label+'</a></li>').join('')+'</ul>';
  }
  function render(){
    const module=current();
    // De moeilijkheid verandert alleen de vragen en staat daarom alleen bij Oefenen (LABSTIJL §4a).
    $('level').parentElement.hidden=mode!=='oefenen';
    toonPraktijkfoto(fotovak,mode==='oefenen'?null:fotos[module.id]);
    if(mode==='vrij'){
      work.innerHTML='<section class="card"><div class="kop"><h2>'+module.title+'</h2><details class="info"><summary aria-label="Hulp bij de proef">?</summary><p>'+
        'Verander één instelling per keer en lees de meetkaart. Zet het beeld stil om een onderdeel uit te lichten.</p></details></div><p>'+
        module.intro+'</p><p class="no-score">Hier zijn geen opgaven en geen score.</p>'+controls()+'<div class="actions">'+(module.action?btn(module.action[0],'experiment',''):'')+btn('Beginwaarden','defaults')+
        '</div></section><section class="card"><h3>Onderzoek</h3><ol id="research-task">'+module.research.map((taak,i)=>'<li>'+taak+(i?' <span class="nivlabel">'+['','gevorderd','verdieping'][i]+'</span>':'')+'</li>').join('')+
        '</ol><p>Voorspel de uitkomst. Herhaal je meting en verklaar het verschil.</p></section>';
    }else if(mode==='uitleg'){
      const step=entry().demo, [title,,desc,extra={}]=module.demo[step];
      work.innerHTML='<section class="card walk"><h2>Stap voor stap</h2><p>Stap '+(step+1)+' van '+module.demo.length+'</p>'+
        '<div class="actions">'+module.demo.map(([label],i)=>'<button type="button" class="btn sec" aria-pressed="'+(i===step)+'" data-demo="'+i+'">'+label+'</button>').join('')+
        '</div><div class="demotext"><h3>'+title+'</h3><p>'+desc+'</p>'+(extra.meer||'')+demoFoto(extra.foto)+'</div>'+
        (hulp&&extra.id?window.UitlegHulp.html(extra.id,hulp,{titel:title,laatste:index===modules.length-1&&step===module.demo.length-1}):'')+'<div class="actions">'+btn('← Vorige','demo-prev')+btn('Volgende →','demo-next','')+
        btn(autorun?'Stop afspelen':'Speel alles af','demo-play')+(module.action?btn(module.action[0],'experiment'):'')+
        '</div></section><section class="card"><h3>Zo rekent de proef</h3><p>'+module.formula+'</p></section>';
      work.querySelector('[data-action="demo-prev"]').disabled=step===0;
      work.querySelector('[data-action="demo-next"]').disabled=step===module.demo.length-1;
      if(hulp)window.UitlegHulp.koppel({gaNaar:naarStap});
    }else oefen.toon(oefenModules[index]);
  }
  // Vanuit een hulptekst of na terugkomst uit een ander lab: open de stap met deze vaste ID.
  function naarStap(stapId){
    const m=modules.findIndex(module=>module.demo.some(d=>d[3]?.id===stapId));
    if(m<0)return;
    data[modules[m].id].demo=modules[m].demo.findIndex(d=>d[3]?.id===stapId);
    if(m===index&&mode==='uitleg'){autorun=false;demonstrate(entry().demo);}
    else navigate(m,'uitleg');
  }
  function demonstrate(i){
    const module=current();
    entry().demo=Math.max(0,Math.min(module.demo.length-1,i));
    params=modelPreset(module,{},entry().demo);
    // Een uitlegstap kan zelf een onderdeel uitlichten (vierde element van de stap).
    const licht=module.demo[entry().demo][3]?.licht;
    if(licht!==undefined){component=licht;$('parts').value=String(licht);}
    if(!module.keepState)reset();
    demoAt=elapsed;render();draw();report(true);
  }

  work.addEventListener('input',e=>{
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
    if(!button||mode==='oefenen')return;
    if(button.closest('.uhulp')){
      // Opent een leerling de hulp, dan stopt Speel alles af.
      if(autorun){autorun=false;work.querySelector('[data-action="demo-play"]').textContent='Speel alles af';}
      return;
    }
    const module=current();
    if(button.dataset.demo!==undefined){
      autorun=false;demonstrate(Number(button.dataset.demo));
      work.querySelector('[data-demo="'+button.dataset.demo+'"]').focus();
      return;
    }
    switch(button.dataset.action){
      case 'experiment': module.action[1](state);draw();report(true);return;
      case 'defaults': params=entry().free=defaults(module);persist();reset();break;
      case 'demo-prev': autorun=false;demonstrate(entry().demo-1);break;
      case 'demo-next': autorun=false;demonstrate(entry().demo+1);break;
      case 'demo-play':
        if(autorun){autorun=false;break;}
        autorun=true;playing=true;syncPlay();demonstrate(0);request();break;
      default:return;
    }
    render();draw();report(true);
    const next=work.querySelector('[data-action="'+button.dataset.action+'"]:not(:disabled)');
    (next??work.querySelector('input, button:not(:disabled)'))?.focus();
  });
  work.addEventListener('keydown',e=>{
    if(mode==='uitleg'&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();autorun=false;demonstrate(entry().demo+(e.key==='ArrowLeft'?-1:1));
      work.querySelector('[aria-pressed="true"]')?.focus();
    }
  });

  window.addEventListener('hashchange',readRoute);
  syncPlay();readRoute();
  const terug=hulp&&window.UitlegHulp.hervat();
  if(terug)naarStap(terug);
}
