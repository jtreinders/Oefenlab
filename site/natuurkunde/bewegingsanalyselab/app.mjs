import { $, fmt, metrics, range, selectField, startLab, clamp } from '../../lo/sportlab.mjs';
import {canvas, chart, legend, palette, timeline} from '../../lo/sportbeeld.mjs';
import {motionDefaults, motion, trajectory, release, jumpTiming, practicum} from './model.mjs';
import {paintMotion} from './figuur.mjs';
import {modules} from './inhoud.mjs';

const knobs = {
  lopen:{step:['Paslengte',.6,1.7,.02,'m'],cadence:['Pasfrequentie',112,216,2,'passen/min'],lean:['Romphelling',0,24,1,'°']},
  springen:{height:['Stijging na afzet',.12,.62,.01,'m'],land:['Remtijd landing',.11,.30,.01,'s'],mass:['Fictieve massa',45,90,1,'kg']},
  werpen:{angle:['Afwerphoek',10,75,1,'°'],speed:['Afwerpsnelheid',5,23,.5,'m/s'],drag:['Weerstandscoëfficiënt',0,.08,.005,'m⁻¹']},
  kracht:{lift:['Beweging',[['squat','Squat'],['deadlift','Deadlift'],['uitvalpas','Uitvalpas']]],depth:['Diepte',25,95,1,'% modeluitslag'],mass:['Massa externe last',0,50,1,'kg']},
  balans:{support:['Steun',[['twee','Twee voeten'],['een','Eén voet']]],width:['Voor-achterafstand voeten',12,78,2,'cm'],
    shift:['Verplaatsing lichaam',-100,100,1,'% modeluitslag'],arms:['Armpositie',0,80,1,'° extra uitslag']}
};

const variables = {
  lopen:['Gewrichtshoek (°)',180,[['Knie','knee'],['Heup','hipAngle'],['Enkel','ankleAngle']]],
  springen:['Kracht (N)',null,[['Grondreactie','groundForce'],['Zwaartekracht','gravity']]],
  werpen:['Hoogte (m)',null,[['Balhoogte','height']]],
  kracht:['Extern moment (Nm)',null,[['Heupmoment','hipTorque'],['Kniemoment','kneeTorque']]],
  balans:['Marge tot rand (cm)',null,[['Marge','margin']]]
};

const names = {lopen:'Hardlopen',springen:'Springen (zweeffase)',werpen:'Balworp (vrije vlucht)'};
const n = (value,unit,digits=1) => fmt(value,digits)+(unit==='°'?'':' ')+unit;

function connect(viewer, measure) {
  const view = canvas('Zijaanzicht van bewegende sporter met meetmarkeringen',720,416);
  const graph = canvas('Bewegingsgrafiek',720,360);
  const modeBar = document.createElement('div');
  modeBar.className = 'sport-tools sport-actions';
  modeBar.innerHTML = '<div class="sport-actions"><button type="button" class="btn sec" id="toon-figuur" aria-pressed="true">Beweging</button><button type="button" class="btn sec" id="toon-grafiek" aria-pressed="false">Grafiek</button><button type="button" class="btn sec" id="toon-lijnen" aria-pressed="true">Meetlijnen</button></div>';
  const keys = document.createElement('div');
  keys.className = 'sport-legend';
  const transport = timeline(draw,{step:.025});
  const readout = document.createElement('span');
  readout.className = 'sr-only';
  readout.setAttribute('role','status');
  viewer.append(view.view, graph.view, keys, modeBar, transport.node, readout);
  const data = Object.fromEntries(Object.entries(motionDefaults).map(([id,c])=>
    [id,{config:{...c},reference:null,time:0,graph:false,axes:true}]));
  data.practicum={choiceA:'lopen',choiceB:'springen',quantity:'afstand',time:0,graph:true};
  let active, id, mode, series, opts, tableRoot, end, referenceEnd, points, refPoints, trace, labConfig, experimentA, experimentB;

  function valueOf(kind,result,key) {
    if (kind==='lopen') return result.pose[key];
    if (kind==='werpen') return result.ball.y;
    if (kind==='balans') return result.margin*100;
    return result[key];
  }

  function buildSeries() {
    if (id==='practicum') {
      experimentA=practicum(active.choiceA,data[active.choiceA].config);
      experimentB=practicum(active.choiceB,data[active.choiceB].config);
      end=Math.max(experimentA.end,experimentB.end);
      const distance=active.quantity==='afstand';
      series=[[active.choiceA,experimentA],[active.choiceB,experimentB]].map(([kind,trial],i)=>({
        label:`${i?'B':'A'} · ${names[kind]}`,color:palette[i],dash:i?[10,6]:[],
        points:Array.from({length:121},(_,j)=>{
          const t=trial.end*j/120;
          const values=trial.value(t);
          return [t,distance?values.distance:values.speed];
        })
      }));
      const largest=Math.max(...series.flatMap(s=>s.points.map(p=>p[1])));
      opts={unit:distance?'Afgelegde weg (m)':'Snelheid (m/s)',xUnit:'Tijd (s)',maxX:end,maxY:Math.max(1,Math.ceil(largest))};
      return;
    }
    const model=motion[id];
    labConfig=active.config;
    const ref=active.reference;
    points=id==='werpen'?trajectory(labConfig):null;
    refPoints=id==='werpen'&&ref?trajectory(ref):null;
    end=model.end(labConfig,points);
    referenceEnd=ref?model.end(ref,refPoints):end;
    const [unit,fixed,quantities]=variables[id];
    const samples=Array.from({length:121},(_,i)=>end*i/120);
    const refSamples=Array.from({length:121},(_,i)=>referenceEnd*i/120);
    if(id==='springen') for (const [list,config] of [[samples,labConfig],[refSamples,ref]]) {
      if(!config) continue;
      const j=jumpTiming(config);
      for(const t of [j.takeoff,j.takeoff+j.air,j.takeoff+j.air+j.brake]) list.push(t-.00001,t);
      list.sort((a,b)=>a-b);
    }
    series=quantities.map(([label,key],i)=>({label,color:palette[i],dash:i?[9,5]:[],
      points:samples.map(t=>[t,valueOf(id,model.sample(t,labConfig,points),key)])}));
    if(ref) series.push({label:'Referentie · '+quantities[0][0],color:palette[3],dash:[12,5,3,5],
      points:refSamples.map(t=>[t*end/referenceEnd,valueOf(id,model.sample(t,ref,refPoints),quantities[0][1])])});
    const values=series.flatMap(s=>s.points.map(([,y])=>y));
    opts={unit,xUnit:ref?'Tijd huidige beweging (s)':'Tijd (s)',maxX:end,maxY:fixed||Math.max(1,Math.ceil(Math.max(...values))),
      minY:id==='balans'?Math.min(-1,Math.floor(Math.min(...values))):0};
    trace=id==='lopen'?samples.map(t=>model.sample(t,labConfig).pose.legs[0].ankle):
      id==='springen'?samples.map(t=>model.sample(t,labConfig).com):[];
  }

  function numbers(kind,r,t,config) {
    const pose=r.pose;
    const angles=[['Knie',n(pose.knee,'°',0)],['Heup',n(pose.hipAngle,'°',0)],['Enkel',n(pose.ankleAngle,'°',0)]];
    if(kind==='lopen') return [['Paslengte',n(config.step,'m',2)],['Pasfrequentie',n(config.cadence,'passen/min',0)],
      ['Gemiddelde snelheid',n(r.speed,'m/s',2)],['Cyclusduur',n(r.stride,'s',2)],...angles];
    if(kind==='springen') return [['Zwaartepunt boven vloer',n(r.com.y,'m',2)],['Verticale snelheid',n(r.vy,'m/s',2)],
      ['Grondreactie ↑',n(r.groundForce,'N',0)],['Zwaartekracht ↓',n(r.gravity,'N',0)],['Knie',n(pose.knee,'°',0)]];
    if(kind==='werpen') return [['Afwerphoek',n(config.angle,'°',0)],['Afwerpsnelheid',n(config.speed,'m/s')],
      ['Balhoogte',n(r.ball.y,'m',2)],['Actuele balsnelheid',t<release?'In de hand':n(Math.hypot(r.ball.vx,r.ball.vy),'m/s',2)],
      ['Vluchtduur',n(points.at(-1).t,'s',2)],['Totaal bereik vanaf hand',n(points.at(-1).x-points[0].x,'m',2)]];
    if(kind==='kracht') return [...angles,['Momentarm heup',n(r.hipArm*100,'cm')],['Momentarm knie',n(r.kneeArm*100,'cm')],
      ['Extern heupmoment',n(r.hipTorque,'Nm')],['Extern kniemoment',n(r.kneeTorque,'Nm')],['Gewicht externe last',n(r.force,'N',0)]];
    return [['Marge tot dichtstbijzijnde rand',n(r.margin*100,'cm')],['Zwaartepunt x',n(r.com.x*100,'cm')],
      ['Steunspan voor → achter',n((r.support[1]-r.support[0])*100,'cm')],['Romphelling',n(Math.atan2(r.pose.shoulder.x-r.pose.hip.x,r.pose.shoulder.y-r.pose.hip.y)*180/Math.PI,'°')]];
  }

  function draw(t,announce) {
    if (!active) return;
    active.time=t;
    const showGraph=active.graph||id==='practicum';
    view.view.hidden=showGraph;
    graph.view.hidden=!showGraph;
    keys.hidden=!showGraph;
    if(showGraph) chart(graph,series,{...opts,cursor:t});
    if(id==='practicum') {
      if(!announce)return;
      const stats=[];
      for(const [name,experiment] of [['A',experimentA],['B',experimentB]]) {
        if(t>experiment.end+1e-7) stats.push([`Proef ${name}`,'Afgelopen']);
        else {
          const r=experiment.value(Math.min(t,experiment.end));
          stats.push([`Afstand ${name}`,n(r.distance,'m',2)],[`Snelheid ${name}`,n(r.speed,'m/s',2)]);
        }
      }
      metrics(measure,`Meetmoment · ${n(t,'s',3)}`,stats);
      readout.textContent=measure.textContent;
      graph.view.setAttribute('aria-label',opts.unit+' tegen tijd. '+measure.textContent);
      return;
    }
    const result=motion[id].sample(t,labConfig,points);
    const ref=active.reference?motion[id].sample(t/end*referenceEnd,active.reference,refPoints):null;
    if(!showGraph)paintMotion(view,id,result,{axes:active.axes,ref,path:points,referencePath:refPoints,config:labConfig,time:t,trace});
    if(!announce)return;
    const stats=numbers(id,result,t,labConfig);
    if(ref) {
      if(id==='werpen') stats.push(['Referentie · bereik',n(refPoints.at(-1).x-refPoints[0].x,'m',2)]);
      else if(id==='balans') stats.push(['Referentie · marge',n(ref.margin*100,'cm')]);
      else if(id==='springen') stats.push(['Referentie · grondreactie',n(ref.groundForce,'N',0)]);
      else if(id==='kracht') stats.push(['Referentie · heupmoment',n(ref.hipTorque,'Nm')]);
      else stats.push(['Referentie · snelheid',n(ref.speed,'m/s',2)]);
    }
    const description=result.phase+' · '+n(t,'s',3);
    metrics(measure,description,stats);
    readout.textContent=description+'. '+stats.slice(0,3).map(([label,value])=>label+' '+value).join('. ');
    view.view.setAttribute('aria-label','Zijaanzicht sporter. '+description+'. '+stats.slice(0,3).map(([label,value])=>label+' '+value).join('. '));
    graph.view.setAttribute('aria-label',opts.unit+' tegen tijd. '+description+'.');
  }

  function refresh(at=active.time) {
    buildSeries();
    legend(keys,series);
    transport.setEnd(end,clamp(at,0,end));
    if(tableRoot && mode==='vrij' && id==='practicum') {
      const rows=Array.from({length:11},(_,i)=>end*i/10);
      tableRoot.innerHTML=`<table class="sport-table"><caption>${active.quantity==='afstand'?'Afstand (m)':'Snelheid (m/s)'}</caption>
        <thead><tr><th scope="col">Tijd (s)</th><th scope="col">Proef A</th><th scope="col">Proef B</th></tr></thead><tbody>
        ${rows.map(t=>`<tr><th scope="row">${fmt(t,2)}</th>${[experimentA,experimentB].map(experiment=>{
          if(t>experiment.end+1e-7)return '<td>Afgelopen</td>';
          const r=experiment.value(Math.min(t,experiment.end));
          return `<td>${fmt(active.quantity==='afstand'?r.distance:r.speed,2)}</td>`;
        }).join('')}</tr>`).join('')}</tbody></table>`;
    }
    syncModes();
  }

  function syncModes() {
    $('#toon-figuur').setAttribute('aria-pressed',String(!active.graph));
    $('#toon-grafiek').setAttribute('aria-pressed',String(active.graph));
    $('#toon-lijnen').setAttribute('aria-pressed',String(active.axes));
    $('#toon-lijnen').disabled=active.graph;
  }

  $('#toon-figuur').onclick=()=>{active.graph=false;syncModes();draw(transport.time,true);};
  $('#toon-grafiek').onclick=()=>{active.graph=true;syncModes();draw(transport.time,true);};
  $('#toon-lijnen').onclick=()=>{active.axes=!active.axes;syncModes();draw(transport.time,true);};

  function controls(root,module) {
    const state=data[module.id];
    tableRoot=null;
    if(module.id==='practicum') {
      const details=document.createElement('details');
      details.innerHTML='<summary>Vergelijk meetpunten in een tabel</summary><div></div>';
      tableRoot=$('div',details);
      root.append(selectField('Proef A',Object.entries(names),state.choiceA,value=>{state.choiceA=value;refresh();}),
        selectField('Proef B',Object.entries(names),state.choiceB,value=>{state.choiceB=value;refresh();}),
        selectField('Grootheid',[['afstand','Afgelegde weg (m)'],['snelheid','Snelheid (m/s)']],state.quantity,value=>{state.quantity=value;refresh();}),
        details);
      return;
    }
    for(const [key,[label,min,max,step,unit]] of Object.entries(knobs[module.id])) {
      const update=value=>{state.config[key]=value;refresh();};
      root.append(Array.isArray(min)?selectField(label,min,state.config[key],update):range(label,min,max,step,state.config[key],unit,update));
    }
    const comparison=document.createElement('div');
    comparison.innerHTML=`<div class="sport-actions"><button type="button" class="btn sec" id="bewaar-referentie">Bewaar als referentie</button>
      <button type="button" class="btn sec" id="wis-referentie" ${state.reference?'':'disabled'}>Wis referentie</button></div>
      <p class="sport-caption" role="status">${state.reference?'Referentie staat aan.':''}</p>`;
    root.append(comparison);
    $('#bewaar-referentie').onclick=()=>{
      state.reference={...state.config};
      $('#wis-referentie').disabled=false;
      $('p',comparison).textContent='Referentie bewaard. Vergelijk op dezelfde fractie van de beweging, bijvoorbeeld halverwege.';
      refresh();
    };
    $('#wis-referentie').onclick=()=>{
      state.reference=null;
      $('#wis-referentie').disabled=true;
      $('p',comparison).textContent='Referentie gewist.';
      $('#bewaar-referentie').focus({preventScroll:true});
      refresh();
    };
  }

  return {controls, show(module,tab,step,inRound) {
    transport.stop();
    id=module.id;
    mode=tab;
    active=data[id];
    const skip=mode==='oefen';
    modeBar.hidden=mode!=='vrij'||id==='practicum';
    transport.node.hidden=mode!=='vrij';
    if(skip) {
      view.view.hidden=graph.view.hidden=keys.hidden=true;
      metrics(measure,inRound?'Beantwoord de vraag. Gebruik de hint als je vastloopt.':'Kies een onderwerp om te oefenen.');
      return;
    }
    if(mode==='uitleg') {
      if(id==='practicum') {
        active={...active,choiceA:'lopen',choiceB:'springen',quantity:module.steps[step][2]};
        refresh(module.steps[step][3]);
      } else {
        active={config:{...motionDefaults[id]},reference:null,graph:false,axes:true};
        if(id==='kracht'&&step===3)active.config.lift='deadlift';
        if(id==='balans'&&step===3){active.config.support='een';active.config.shift=100;}
        const fraction=module.steps[step][2];
        const max=motion[id].end(active.config,id==='werpen'?trajectory(active.config):null);
        refresh(fraction*max);
      }
    } else refresh();
  }};
}

startLab({id:'bewegingsanalyselab',modules,connect,sources:`
  <p>Voor VO, sportopleidingen en mbo. Laat leerlingen één variabele tegelijk veranderen. Bij het practicum gebruiken de proeven de ingestelde parameters van Hardlooptechniek, Springen en Werpen. Tijd nul is het begin van iedere meting. Een meetpunt na het einde van een proef krijgt geen waarde.</p>
  <h3>Modelaannames</h3>
  <ul><li><strong>Houding.</strong> Zijaanzicht met vaste segmentlengtes en gewrichten. Beenstanden volgen twee gekoppelde segmenten. Bij de grens van bereik knikt of strekt het model tot de dichtstbijzijnde bereikbare stand. De figuur is een zelfgetekende fictieve sporter. De referentiefiguur is doorschijnend en gebruikt dezelfde fractie van de eigen beweging.</li>
  <li><strong>Lopen.</strong> De horizontale paslengte maal passen per seconde bepaalt de gemiddelde snelheid. Animatie toont periodieke fasen van één kijkbeen. De voortschuivende vloer is een loopbandweergave. Gewrichtshoeken zijn in het beeldvlak gemeten.</li>
  <li><strong>Springen.</strong> Het zwaartepunt volgt de heup plus een vaste hoogte. In de vlucht werkt alleen zwaartekracht met g = 9,81 m/s². Bij afzet en landing gebruikt het model een constante verticale versnelling. Grondreactie = m(g + a). Er zijn geen krachtpieken of schattingen van gewrichtsbelasting. De pijllengte heeft een bovengrens voor leesbaarheid.</li>
  <li><strong>Werpen.</strong> Vanaf loslaten integreert de figuur de baan met stappen van 0,005 s. Luchtweerstand is tegengesteld aan de snelheid en evenredig met het kwadraat daarvan. De ingestelde coëfficiënt bevat massa, vorm en luchtdichtheid. Start is bij de hand. Wind, spin en lift zijn weggelaten.</li>
  <li><strong>Kracht.</strong> De last geeft een externe zwaartekracht. Moment = gewicht × horizontale momentarm. Het lesmodel laat lichaamsgewicht, dynamiek, spierkrachten en interne gewrichtsbelasting buiten beschouwing.</li>
  <li><strong>Balans.</strong> Het zwaartepunt volgt gewogen segmentposities in een vlak. De steunrand is de zijprojectie van de voeten die contact maken. Deze statische proef berekent geen vallen of loopstappen.</li></ul>
  <h3>Bronnen voor verdieping</h3>
  <ul><li><a href="https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion">OpenStax · projectielbeweging</a></li>
  <li><a href="https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed">OpenStax · luchtweerstand</a></li>
  <li><a href="https://openstax.org/books/university-physics-volume-1/pages/10-6-torque">OpenStax · moment en momentarm</a></li>
  <li><a href="https://doi.org/10.1016/S0966-6362(97)00038-6">Novacheck (1998) · biomechanica van hardlopen</a></li>
  <li><a href="../bewegingslab/index.html">Oefenlab · Bewegingsdiagrammen</a></li></ul>`});
