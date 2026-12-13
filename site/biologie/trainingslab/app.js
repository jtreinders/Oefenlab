import { $, fmt, metrics, range, selectField, startLab, clamp } from '../../lo/sportlab.js';
import {canvas, chart, legend, palette} from '../../lo/sportbeeld.js';
import {profiles, protocols, energy, heart, load, interval, adaptation, sample, sessionDays} from './model.js';
import {modules} from './inhoud.js';

const percent = (label, low, high, step = 5) => [label, low, high, step, '%'];
const seconds = (label, low, high, step = 5) => [label, low, high, step, 's'];
const configurations = {
  energiesystemen: {
    defaults:{intensity:85, duration:100}, model:(t, config) => energy(t, config.intensity),
    presets:[['Korte versnelling',{intensity:100,duration:20}],['Langere inspanning',{intensity:55,duration:150}]],
    knobs:{intensity:percent('Intensiteit',20,100), duration:seconds('Duur',15,180)},
    end:c=>c.duration, groups:[['Bijdragen (%)','%',100,['cp','glycolysis','aerobic']]],
    labels:{cp:'ATP-CP', glycolysis:'Anaerobe glycolyse', aerobic:'Aeroob'},
    stats:(t,r) => ['cp','glycolysis','aerobic'].map(key => [configurations.energiesystemen.labels[key],fmt(r[key])+'%'])
  },
  hartslag: {
    defaults:{profile:'noor',intensity:70,duration:60,recovery:100}, model:heart,
    presets:[['Noor · korter blok',{profile:'noor',duration:30}],['Sam · langer blok',{profile:'sam',duration:150}]],
    knobs:{profile:['Fictieve sporter',Object.entries(profiles).map(([id,p])=>[id,p.name])],
      intensity:percent('Doel in % hartslagreserve',20,95),duration:seconds('Inspanning',15,180),recovery:seconds('Herstel',20,180)},
    end:c=>c.duration+c.recovery, groups:[['Hartslag','bpm',210,['bpm','target']],['Relatieve hartslag','% reserve',100,['reserve']]],
    labels:{bpm:'Hartslag', target:'Doel tijdens werk', reserve:'Gemeten modelwaarde als % reserve'},
    bands:c=>[[0,c.duration]],
    stats:(t,r,c)=>[['Sporter',profiles[c.profile].name],['Fase',t<c.duration?'Inspanning':'Herstel'],['Hartslag',fmt(r.bpm)+' bpm'],
      ['% van reserve',fmt(r.reserve)+'%'],['Rust / maximum',profiles[c.profile].rest+' / '+profiles[c.profile].maximum+' bpm']]
  },
  belasting: {
    defaults:{duration:40, intensity:60,frequency:3,pattern:'spread'}, model:load,
    presets:[['Drie verspreide sessies',{pattern:'spread'}],['Drie aansluitende sessies',{pattern:'cluster'}]],
    knobs:{intensity:percent('Intensiteit',20,95),duration:['Duur per sessie',10,100,5,'min'],
      frequency:['Sessies in zeven dagen',1,7,1,'sessies'],pattern:['Verdeling',[['spread','Verspreid'],['cluster','Aaneengesloten']]]},
    end:()=>7, groups:[['Opgetelde weekbelasting','Eenheden',null,['cumulative']],['Restbelasting','Eenheden',null,['residue']]],
    labels:{cumulative:'Opgetelde belasting',residue:'Resterende belasting'},
    changes:c=>sessionDays(c.frequency,c.pattern), bands:c=>sessionDays(c.frequency,c.pattern).map(t=>[t,t+.1]), time:'dagen',
    stats:(t,r,c)=>[['Per sessie',fmt(r.one)+' eenh.'],['Week totaal',fmt(r.total)+' eenh.'],['Tot nu',fmt(r.cumulative)+' eenh.'],
      ['Restbelasting',fmt(r.residue)+' eenh.'],['Hoogste restbelasting',fmt(Math.max(...r.sessions.map(day=>load(day,c).residue)))+' eenh.']]
  },
  interval: {
    defaults:{profile:'milan',intensity:85,work:35,rest:40,repeats:4,active:false}, model:interval,
    presets:[['Korte pauzes',{rest:15}],['Actief herstel',{active:true,rest:50}]],
    knobs:{profile:['Fictieve sporter',Object.entries(profiles).map(([id,p])=>[id,p.name])],
      intensity:percent('Intensiteit werk',25,100),work:seconds('Werk per blok',10,90,1),rest:seconds('Herstel per blok',5,120,1),
      repeats:['Herhalingen',1,8,1,'blokken'],active:['Herstelvorm',[['false','Passief'],['true','Actief']]]},
    end:c=>c.repeats*(c.work+c.rest), groups:[['Vermogen','W',270,['power','demand']],['Vermoeidheid','% modelindex',100,['fatigue']]],
    labels:{demand:'Gevraagd',power:'Geleverd',fatigue:'Vermoeidheid'},
    bands:c=>Array.from({length:c.repeats},(_,i)=>[i*(c.work+c.rest),i*(c.work+c.rest)+c.work]),
    changes:c=>configurations.interval.bands(c).flat(),
    stats:(t,r,c)=>[['Blok',r.cycle+' / '+c.repeats],['Fase',r.inWork?'Werk':'Herstel'],['Gevraagd',fmt(r.demand)+' W'],
      ['Geleverd',fmt(r.power)+' W'],['Vermoeidheid',fmt(r.fatigue)+'%'],['Totale werktijd',fmt(c.work*c.repeats)+' s']]
  },
  adaptatie: {
    defaults:{type:'kracht',load:55,spacing:4,sessions:1}, model:adaptation,
    presets:[['Eén krachtprikkel',{type:'kracht',sessions:1}],['Drie duurprikkels',{type:'duur',sessions:3,spacing:3}]],
    knobs:{type:['Trainingsdoel',Object.entries(protocols).map(([id,p])=>[id,p.name])],
      load:['Prikkelgrootte',10,100,5,'eenh.'],spacing:['Tussenpoos',1,8,1,'fictieve dagen'],sessions:['Aantal prikkels',1,4,1,'prikkels']},
    end:c=>(c.sessions-1)*c.spacing+16, groups:[['Netto-index','Index',null,['capacity','baseline']],['Bijdragen','Indexpunten',null,['gain','fatigue']]],
    labels:{capacity:'Netto-index',baseline:'Basisindex',gain:'Aanpassingsbijdrage',fatigue:'Vermoeidheidsbijdrage'},time:'fictieve dagen',
    bands:c=>Array.from({length:c.sessions},(_,i)=>[i*c.spacing,i*c.spacing+.18]),
    changes:c=>configurations.adaptatie.bands(c).map(([t])=>t),
    stats:(t,r,c)=>[['Doel',protocols[c.type].name],['Netto-index',fmt(r.capacity)],['Aanpassing','+'+fmt(r.gain)],['Vermoeidheid','−'+fmt(r.fatigue)]]
  }
};

function connect(viewer, measure) {
  const plot = canvas('Trainingsgrafiek met tijdas', 720, 340);
  const keys = document.createElement('div');
  keys.className = 'sport-legend';
  const actions = document.createElement('div');
  actions.className = 'sport-tools';
  const chartNote = document.createElement('p');
  chartNote.className = 'sport-caption';
  const data = document.createElement('details');
  data.className = 'sport-tools';
  data.innerHTML = '<summary>Meetpunten als tabel</summary><div></div>';
  viewer.append(plot.view, keys, actions, chartNote, data);
  const states = {};
  let id, mode, state, model, slidersRoot, cursor, drawOptions, series, presetSelect;
  const getState = key => states[key] ||= {params:{...configurations[key].defaults}, pinned:null, group:0, time:0};

  function getValue(t, config) {
    const values = model.model(t,config);
    return id === 'adaptatie' ? {...values, baseline:100} : values;
  }

  function showMeasure() {
    const {params,pinned,group,time} = state;
    const end = model.end(params);
    const t = Math.min(end,time);
    const r = getValue(t, params);
    const unit = model.time || 's';
    const stats = model.stats(t,r,params);
    const key = model.groups[group][3][0];
    if (pinned && time <= model.end(pinned)) stats.push(['Referentie · '+model.labels[key],fmt(getValue(time,pinned)[key])+' '+model.groups[group][1]]);
    const prefix = time > end ? 'Huidige reeks geëindigd · laatste meetpunt' : 'Meetmoment';
    metrics(measure,`${prefix} · ${fmt(t,2)} ${unit}`,stats);
    plot.view.setAttribute('aria-label', `${model.groups[group][0]} tegen tijd. ${prefix} ${fmt(t,2)} ${unit}.`);
  }

  function redraw() {
    chart(plot, series, {...drawOptions, cursor:state.time});
    showMeasure();
  }

  function renderChart() {
    const {params,pinned,group} = state;
    const [label, unit, fixedY, quantities] = model.groups[group];
    const end = model.end(params);
    const refEnd = pinned ? model.end(pinned) : 0;
    const maxX = Math.max(end,refEnd);
    state.time = clamp(state.time,0,maxX);
    const timeseries = sample((t,c)=>getValue(t,c),params,end,model.changes?.(params));
    series = quantities.map((key,i)=>({label:model.labels[key],color:palette[i],dash:i===1?[10,5]:i===2?[2,5]:[],
      points:timeseries.map(([t,r])=>[t,r[key]])}));
    if (pinned) {
      const key = quantities[0];
      series.push({label:'Referentie · '+model.labels[key],color:palette[3],dash:[14,5,3,5],
        points:sample((t,c)=>getValue(t,c),pinned,refEnd,model.changes?.(pinned)).map(([t,r])=>[t,r[key]])});
    }
    const values = series.flatMap(s=>s.points.map(p=>p[1]));
    const minY = quantities[0] === 'capacity' ? Math.min(95, Math.floor(Math.min(...values)/5)*5) : 0;
    const maxY = fixedY || Math.max(minY+5,Math.ceil(Math.max(...values)/5)*5);
    drawOptions = {unit, xUnit:'Tijd ('+(model.time||'s')+')', maxX, maxY, minY, bands:model.bands?.(params)||[]};
    legend(keys,series);
    chartNote.textContent = model.bands ? 'De lichte banden tonen ' + ({hartslag:'inspanning',interval:'werkblokken',belasting:'sessiemomenten',adaptatie:'prikkelmomenten'}[id]) + '.' : '';
    chartNote.hidden = !chartNote.textContent;
    const unitTime = model.time || 's';
    const table = $('div',data);
    const points = [...new Set([0,...Array.from({length:5},(_,i)=>end*(i+1)/5),...(model.changes?.(params)||[])])].sort((a,b)=>a-b);
    table.innerHTML = `<table class="sport-table"><caption>${label} · huidige proef</caption><thead><tr><th scope="col">Tijd (${unitTime})</th>
      ${quantities.map(key=>`<th scope="col">${model.labels[key]}</th>`).join('')}</tr></thead><tbody>${points.map(t=>{
        const values = getValue(t,params);
        return `<tr><th scope="row">${fmt(t,2)}</th>${quantities.map(key=>`<td>${fmt(values[key])}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table>`;
    if (mode === 'vrij') {
      const step = model.time ? .05 : 1;
      const field = range('Meetmoment',0,maxX,step,state.time,unitTime,t=>{state.time=t;redraw();});
      cursor = $('input',field);
      actions.replaceChildren();
      if (model.groups.length > 1) actions.append(selectField('Grafiek',model.groups.map(([name],i)=>[i,name]),group,value=>{
        state.group=+value;renderChart();$('select',actions).focus({preventScroll:true});
      }));
      actions.append(field);
    }
    redraw();
  }

  plot.view.onclick = event => {
    if (mode !== 'vrij' || !cursor) return;
    const rect = plot.view.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * plot.width;
    cursor.value = clamp((x-73)/(plot.width-18-73),0,1)*drawOptions.maxX;
    cursor.dispatchEvent(new Event('input'));
  };

  function update(key,value) {
    state.params[key] = typeof model.defaults[key] === 'boolean' ? value === 'true' : value;
    state.preset = '';
    presetSelect.value = '';
    renderChart();
  }

  function renderSliders() {
    slidersRoot.replaceChildren();
    for (const [key, config] of Object.entries(model.knobs)) {
      const [label,min,max,step,unit] = config;
      const value = state.params[key];
      slidersRoot.append(Array.isArray(min) ? selectField(label,min,String(value),v=>update(key,v)) :
        range(label,min,max,step,value,unit,v=>update(key,v)));
    }
  }

  return {controls(root,module) {
    id = module.id;
    model = configurations[id];
    state = getState(id);
    const presets = selectField('Startscenario',[['','Eigen proef'],...model.presets.map(([label],i)=>[i,label])],state.preset??'',value=>{
      if (value === '') return;
      state.preset = value;
      state.params = {...model.defaults,...model.presets[value][1]};
      state.time = 0;
      renderSliders();
      renderChart();
    });
    presetSelect = $('select',presets);
    slidersRoot = document.createElement('div');
    slidersRoot.className = 'sport-controls';
    const comparison = document.createElement('div');
    comparison.innerHTML = `<div class="sport-actions">
      <button type="button" class="btn sec" id="bewaar-referentie">Bewaar als referentie</button>
      <button type="button" class="btn sec" id="wis-referentie">Wis referentie</button></div>
      <p class="sport-caption" role="status">${state.pinned?'Referentie staat in de grafiek.':''}</p>`;
    root.append(presets, slidersRoot, comparison);
    renderSliders();
    const remove = $('#wis-referentie');
    remove.disabled = !state.pinned;
    $('#bewaar-referentie').onclick = () => {
      state.pinned = {...state.params};
      remove.disabled = false;
      $('p',comparison).textContent = 'Referentie bewaard. Verander nu een instelling.';
      renderChart();
    };
    remove.onclick = () => {
      state.pinned = null;
      remove.disabled = true;
      $('p',comparison).textContent = 'Referentie gewist.';
      $('#bewaar-referentie').focus({preventScroll:true});
      renderChart();
    };
  }, show(module,tab,step,inRound) {
    id = module.id;
    mode = tab;
    model = configurations[id];
    state = getState(id);
    const hideGraph = mode === 'oefen';
    for (const element of [plot.view,keys,data]) element.hidden = hideGraph;
    actions.hidden = mode !== 'vrij';
    if (hideGraph) {
      chartNote.hidden = true;
      metrics(measure,inRound ? 'Gebruik de vraag en eventuele hint om je antwoord te kiezen.' : 'Kies een onderdeel op het leerpad.');
      return;
    }
    if (mode === 'uitleg') state = {params:{...model.defaults},time:module.steps[step][2],group:id === 'interval' && step === 1 ? 1 : 0,pinned:null};
    renderChart();
  }};
}

startLab({id:'trainingslab',modules,connect,sources:`
  <p>Alle sporters en meetwaarden zijn fictief. Deze grafieken illustreren verbanden voor VO, sportopleidingen en mbo. Ze geven geen individuele medische of sportwetenschappelijke voorspelling en schrijven geen trainingsplan voor. Er is geen invoer of opslag van lichaams- en gezondheidsgegevens.</p>
  <h3>Rekenregels</h3>
  <ul><li><strong>Energie.</strong> Drie positieve, tijdafhankelijke bijdragen worden samen op 100% gebracht. ATP-CP neemt snel af, de glycolytische bijdrage stijgt eerst en daalt later, en de aerobe bijdrage groeit. Ter verdieping: de coëfficiënten en vervaltijden in <a href="model.mjs">het rekenmodel</a> zijn gekozen om overlap zichtbaar te maken, zonder ijking op gemeten ATP-omzet.</li>
  <li><strong>Hartslag.</strong> Doel = rust + intensiteitsfractie × (maximum − rust). De exponentiële overgang gebruikt voor Noor 35 s omhoog en 55 s omlaag, voor Milan 29 en 40 s en voor Sam 44 en 68 s. Na één tijdconstante is ongeveer 63% van de afstand naar het doel overbrugd.</li>
  <li><strong>Belasting.</strong> Minuten × intensiteitsfractie. Restbelasting per sessie neemt exponentieel af met een tijdconstante van 1,35 dagen. Sessies springen op het begin van de aangegeven dag in de grafiek.</li>
  <li><strong>Interval.</strong> Gevraagd werkvermogen is intensiteitsfractie × fictief referentievermogen (175 tot 255 W). Geleverd werkvermogen = gevraagd × (1 − 0,34 × vermoeidheidsfractie). Herstel nadert 0% of 6% met tijdconstanten van 32 of 43 s. Deze verschillen zijn gekozen voor de les en zeggen niets over de beste herstelvorm.</li>
  <li><strong>Adaptatie.</strong> Prikkels tellen lineair op. De index telt een positieve en trekt een negatieve exponentiële bijdrage af. Het model gebruikt voor kracht 13 en 2,1 dagen, voor snelheid 10 en 1,55 en voor duur 17 en 1,8. Deze getallen tonen het effect van twee vervalsnelheden. Werkelijke adaptatie hangt af van veel meer factoren.</li></ul>
  <h3>Bronnen voor verdieping</h3><ul>
  <li><a href="https://doi.org/10.2165/00007256-200131100-00003">Gastin (2001) · interactie tussen energiesystemen</a></li>
  <li><a href="https://doi.org/10.1097/00005768-199703000-00018">Swain &amp; Leutholtz (1997) · relatieve hartslagreserve</a></li>
  <li><a href="https://doi.org/10.2165/11317780-000000000-00000">Borresen &amp; Lambert, trainingsbelasting en -respons · overzicht</a></li>
  <li><a href="https://doi.org/10.1080/15438629109511936">Morton (1991) · trainingsrespons modelleren</a></li></ul>`});
