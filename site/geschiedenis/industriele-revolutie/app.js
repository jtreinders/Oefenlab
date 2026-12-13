import {mount,$,fmt,option,field,range,controls,button,head} from '../lab.js';
import {firstYear,lastYear,presets,transports,laws,initialCity,grow,simulate,historical} from './model.js';
import {graphs,series,value,paintTrend,trendLegend,paintCity} from './stadsbeeld.js';
import {levels,lessons} from './oefenen.js';

const sources = {
  'science-mill':['Britannica · Industrial Revolution','https://www.britannica.com/event/Industrial-Revolution'],
  'science-rail':['Britannica · Liverpool and Manchester Railway','https://www.britannica.com/topic/Liverpool-and-Manchester-Railway'],
  'parliament':['UK Parliament · The 1833 Factory Act','https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/'],
  'mines':['UK Parliament · Coal mines','https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/coalmines/'],
  'canon-kinder':['Canon van Nederland · Het Kinderwetje van Van Houten','https://www.canonvannederland.nl/nl/kinderwetje'],
  'national-archives':['The National Archives · 1833 Factory Act','https://www.nationalarchives.gov.uk/education/resources/1833-factory-act/']
};
const sourceLink = id => `<a class="bron" href="${sources[id][1]}">${sources[id][0]}</a>`;
const controlKeys = ['mechanisation','investment','housing','transport','law'];
const defaults = {preset:'basis',...presets.basis,view:'city',graph:'growth',level:'basis',year:firstYear,changes:[],baseline:null};
const allowed = (values,key,fallback) => Object.hasOwn(values,key) ? key : fallback;
const yearOf = n => Number.isInteger(n) && n>=firstYear && n<=lastYear && n%5===0 ? n : firstYear;
const modelInputs = obj => Object.fromEntries(controlKeys.map(key=>[key,obj[key]]));
function settingsFrom(saved) {
  const scale = key => Number.isInteger(saved[key])&&saved[key]>=0&&saved[key]<=100?saved[key]:defaults[key];
  return {mechanisation:scale('mechanisation'),investment:scale('investment'),housing:scale('housing'),
    transport:allowed(transports,saved.transport,defaults.transport),law:allowed(laws,saved.law,defaults.law)};
}
function restore(saved) {
  const year = yearOf(saved.year);
  const changes = Array.isArray(saved.changes) ? saved.changes.slice(0,(year-firstYear)/5).map(settingsFrom) : [];
  const baseline = Array.isArray(saved.baseline) ? saved.baseline.slice(0,(lastYear-firstYear)/5).map(settingsFrom) : null;
  return {...defaults,...settingsFrom(saved),year,changes,baseline,view:saved.view==='chart'?'chart':'city',
    graph:allowed(graphs,saved.graph,'growth'),level:saved.level==='verdieping'?'verdieping':'basis',
    preset:saved.preset==='custom'?'custom':allowed(presets,saved.preset,'basis')};
}

function historyOf(state) {
  const history = [initialCity];
  for(let year=firstYear;year<state.year;year+=5) {
    history.push(grow(history.at(-1),state.changes?.[(year-firstYear)/5] ?? state));
  }
  return history;
}

function referenceHistory(state) {
  if (!state.baseline || state.baseline.length===0) return null;
  return historyOf({...state,year:firstYear+5*state.baseline.length,changes:state.baseline});
}

const metrics = [
  ['population','Inwoners'],['urbanisation','Stedelijk aandeel','%'],['factories','Fabrieken'],['homes','Woningen'],
  ['jobs','Fabrieksbanen'],['output','Productie-index'],['wage','Geldloonindex'],['rent','Huurindex'],
  ['realWage','Loon na huurdruk'],['children','Kinderen in fabrieken'],['overcrowding','Tekort aan woonplekken','%'],
  ['shipping','Vrachtkostenindex']
];
const optionNames = objects => Object.entries(objects).map(([id,obj])=>option(id,obj.name)).join('');
const deepNote = 'Vergelijk twee proeven waarin je één instelling verandert. Kijk naar productie én loon na huurdruk. Bedenk welke andere oorzaak de uitkomst in een echte stad zou kunnen veranderen.';

const explore = `<section class="card">
  ${head('Bestuur een textielstad','Hoe werkt een proef?','De stad begint in 1780. Eén stap duurt vijf jaar. Nieuwe instellingen gelden vanaf de volgende stap. Bewaar een proef, ga terug naar 1780 en verander één waarde.')}
  <p>Hier zijn geen opgaven en geen score. Stel de groei van je stad in en zet de tijd vooruit.</p>
  <div class="pick">${field('preset','Kies een beginstand',optionNames(presets)+option('custom','Eigen instellingen'))}</div>
  <div class="velden">
    ${range('mechanisation','Mechanisatie',0,100)}
    ${range('investment','Investeren in fabrieken',0,100)}
    ${range('housing','Investeren in woningen',0,100)}
    ${field('transport','Transport',optionNames(transports))}
    ${field('law','Arbeidswetgeving',optionNames(laws))}
  </div>
  <p class="small" id="city-policy"></p>
  ${controls(button('advance','+ 5 jaar',true)+`<button type="button" class="btn sec" data-action="play" data-play="city" data-label="Laat groeien">Laat groeien</button>`+button('reset','Terug naar 1780'))}
  <p class="small" id="city-deep"></p>
  </section>
  <section class="card">
    <h2>Uitkomsten van je model</h2>
    <dl id="city-metrics" class="metingen"></dl>
    <p id="city-feedback" class="hand"></p>
    ${controls(button('pin','Bewaar deze proef')+button('unpin','Wis bewaarde proef'))}
    <div id="city-compare"></div>
  </section>
  <section class="card">
    <h2>Historische ijkpunten</h2>
    <p>De tijdlijn hieronder beschrijft echte gebeurtenissen. De getallen van je stad horen bij het model.</p>
    <div id="city-facts"></div>
  </section>`;

function paint(ctx,state) {
  const history = historyOf(state);
  if (state.view==='chart') paintTrend(ctx,history,state.graph,referenceHistory(state));
  else paintCity(ctx,history.at(-1),state.changes?.at(-1) ?? state);
}

function caption(state) {
  const history = historyOf(state);
  const now = history.at(-1);
  if (state.view==='chart') {
    const start = history[0];
    const summary = series[state.graph].map(([key,label])=>`${label}: ${fmt(value(start,key))} in 1780, ${fmt(value(now,key))} in ${now.year}`).join('. ');
    return [`${now.year} · ${graphs[state.graph]}`,summary+'. Modelwaarden.',trendLegend(state.graph,referenceHistory(state),state.compareLabel)];
  }
  return [`${now.year} · Textielstad`,
    `${fmt(now.population)} inwoners, ${fmt(now.factories)} fabrieken, ${fmt(now.homes)} woningen en ${fmt(now.children)} kinderen in fabrieken. Modelwaarden.`,
    '<span>Fabriekssymbool ≈ 3 fabrieken</span><span>Huissymbool ≈ 150 woningen</span><span>Poppetjes per huis: hoe vol de huizen zijn</span><span>Klein poppetje ≈ 100 kinderen in fabrieken</span>'];
}

function compareTable(current,baselineHistory) {
  if (!baselineHistory) return '<p class="small">Bewaar een proef en vergelijk daarna beide proeven bij hetzelfde jaar.</p>';
  const last = baselineHistory.at(-1);
  const baseline = baselineHistory.find(city=>city.year===current.year);
  if (!baseline) return `<p class="small">De bewaarde proef loopt tot ${last.year}. Vergelijk beide proeven tot dat jaar in de grafiek.</p>`;
  return `<table class="gegevens"><caption>Vergelijking in ${current.year} (model)</caption><thead><tr><th scope="col">Meting</th><th scope="col">Huidig</th><th scope="col">Bewaard</th></tr></thead>
  <tbody>${metrics.map(([key,label,unit=''])=>`<tr><th scope="row">${label}</th><td>${fmt(current[key])}${unit}</td><td>${fmt(baseline[key])}${unit}</td></tr>`).join('')}</tbody></table>`;
}

function sync(panel,state,api) {
  const now = historyOf(state).at(-1);
  for (const key of ['preset',...controlKeys]) $(`[name=${key}]`,panel).value=state[key];
  for (const key of controlKeys.slice(0,3)) $(`[data-value=${key}]`,panel).textContent=`${state[key]} / 100`;
  const policy = [];
  if (state.transport==='rail' && state.year<1830) policy.push('Voor 1830 gebruikt deze proef kanaalvaart.');
  if (state.law!=='weak' && state.year<1835) policy.push('Toezicht werkt in de eerste vijfjaarsstap na de Britse wet van 1833.');
  $('#city-policy').textContent = policy.join(' ') || 'Wijzigingen gaan in bij de volgende stap.';
  $('#city-metrics').innerHTML = metrics.map(([key,label,unit=''])=>`<div><dt>${label}</dt><dd>${fmt(now[key])}${unit}</dd></div>`).join('');
  $('#city-feedback').textContent = now.overcrowding > 0
    ? `! Er zijn te weinig woonplekken voor ${now.overcrowding}% van de inwoners. De modelhuur stijgt en drukt het loon na huurkosten.`
    : 'De stad heeft in dit model genoeg woonplekken. Vergelijk ook productie, banen en kinderarbeid.';
  $('#city-deep').textContent = api.level==='verdieping'?deepNote:'';
  $('#city-compare').innerHTML = compareTable(now,referenceHistory(state));
  for (const fact of $('#city-facts').children) {
    fact.classList.toggle('fact-passed',+fact.dataset.year<=now.year);
  }
  $('[data-action=advance]',panel).disabled=state.year>=lastYear;
  $('[data-action=play]',panel).disabled=state.year>=lastYear;
  $('[data-action=pin]',panel).disabled=state.year===firstYear;
  $('[data-action=unpin]',panel).disabled=!state.baseline;
  const toolbar = $('#beeldknoppen');
  for (const control of toolbar.querySelectorAll('[data-view]')) control.setAttribute('aria-pressed',String(control.dataset.view===state.view));
  $('[name=graph]',toolbar).value=state.graph;
}

function bind(panel,api) {
  const state = api.free;
  $('#city-facts').innerHTML = historical.map(([year,label,description,source]) =>
    `<details data-year="${year}"><summary>${year} · ${label}</summary><p>${description}</p>${sourceLink(source)}</details>`).join('');
  const toolbar = $('#beeldknoppen');
  toolbar.classList.add('city-toolbar');
  toolbar.innerHTML = `<button class="chipbtn" type="button" data-view="city">Stadsbeeld</button>
    <button class="chipbtn" type="button" data-view="chart">Grafiek</button>
    ${field('graph','Meetreeks',Object.entries(graphs).map(([key,label])=>option(key,label)).join(''))}`;
  // Het vrije beeld heeft eigen bediening. In uitleg en oefenen bepaalt de opdracht de weergave.
  toolbar.dataset.freeToolbar = '';
  toolbar.addEventListener('click',({target})=>{
    if (!target.dataset.view) return;
    state.view=target.dataset.view;
    api.refresh();
  });
  toolbar.addEventListener('change',({target})=>{
    state.graph=target.value;
    state.view='chart';
    api.refresh();
  });
  function advance() {
    if (state.year >= lastYear) { api.stop(); return; }
    state.changes.push(modelInputs(state));
    state.year+=5;
    api.refresh();
    if (state.year>=lastYear) api.stop();
  }
  const input = ({target})=>{
    if (!target.name) return;
    api.stop();
    if (target.name==='preset') {
      if (target.value!=='custom') Object.assign(state,modelInputs(presets[target.value]));
      state.preset=target.value;
    } else {
      state[target.name] = target.type==='range'?+target.value:target.value;
      state.preset='custom';
    }
    api.refresh();
  };
  panel.addEventListener('input',event=>{ if(event.target.type==='range') input(event); });
  panel.addEventListener('change',event=>{ if(event.target.type!=='range') input(event); });
  panel.addEventListener('click',({target})=>{
    const action = target.closest('button')?.dataset.action;
    if (action==='play') { api.sequence('city',1300,advance); return; }
    if (!action) return;
    api.stop();
    if (action==='advance') { advance(); return; }
    if (action==='reset') Object.assign(state,{year:firstYear,changes:[]});
    if (action==='pin') state.baseline=state.changes.slice();
    if (action==='unpin') state.baseline=null;
    api.refresh();
  });
}

$('#bronnen').innerHTML = `<p>Leerdoelen: urbanisatie verklaren, productie onderscheiden van werk en loon, wet en naleving onderscheiden. Vmbo leest stadsbeeld en grafiek. Havo/vwo vergelijkt gecontroleerde proeven en bronnen.</p>
  <p><strong>Aannames.</strong> Eén stap duurt vijf jaar. Investeringen en bereikbaarheid voegen fabrieken toe. Meer mechanisatie verhoogt de productie per baan, maar verlaagt de arbeidsvraag per fabriek. Banen trekken bewoners uit een ommeland. De bevolking groeit ook zonder verhuizing. Eén woning biedt vijf plaatsen. Een tekort verhoogt de huurindex. De loonmaat combineert geldloon en een vereenvoudigd huurgewicht van 34%. Voedselprijzen, ziekte, lonen per leeftijd en geslacht en de huishoudgrootte ontbreken.</p>
  <p><strong>Tijd en grenzen.</strong> De transport- en toezichtinstellingen zijn zelfstandige scenario's. De spooroptie werkt vanaf 1830. Fabriekstoezicht werkt vanaf modeljaar 1835 als verwijzing naar de Britse Factory Act van 1833. Toezicht verlaagt in dit model alleen de kinderarbeid. Het loon verandert er niet door. Een woningtekort verhoogt in dit model ook de kinderarbeid (gezinnen hebben extra inkomen nodig); dat is een vereenvoudigde aanname, geen gemeten verband. De Nederlandse ijkpunten veranderen de stad niet. De fictieve textielstad en haar indexcijfers zijn geen historische statistiek. Origineel stadsbeeld: poppetjes per huis tonen de bezetting (5 = vol), kleine poppetjes bij de fabrieken staan elk voor ongeveer 100 kinderen, de rook groeit met mechanisatie.</p>
  <p><strong>Oefenen.</strong> Vier niveaus en <em>Alles door elkaar</em>: grafiek en stad lezen, onderzoeken (eerst voorspellen, dan het model laten lopen, dan verklaren), tijd en wetten, en model en werkelijkheid. Een voorspelling telt niet mee voor de score; de verklaring wel. Kanttekening: het lab gaat over een Britse stad. Vmbo GS/K/6 gaat over Nederland; de Uitleg en twee vragen leggen die brug (Kinderwetje 1874, eerste spoorlijn 1839, industrialisatie vooral na 1850).</p>
  <ul>${Object.keys(sources).map(id=>`<li>${sourceLink(id)}</li>`).join('')}</ul>`;

mount({
  restore,paint,caption,explore,sync,bind,lessons,levels,
  reference:'<section class="card"><h2>Feiten en berekeningen</h2><p>Een wetstekst vertelt welke regel werd afgesproken. Een inspectieverslag kan vertellen hoe die regel in de praktijk werkte. De grafiek hoort bij jouw instellingen en de regels van dit model.</p></section>'
});
