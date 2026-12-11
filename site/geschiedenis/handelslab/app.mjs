import {mount,$,fmt,option,field,range,head,tasks} from '../lab.mjs';
import {map,path,text,point,routeLine,legendDot,naturalEarth} from '../kaart.mjs';
import {routes,means,estimate} from './routes.mjs';

const sources = {
  'canon-hanze':['Canon van Nederland · De Hanze','https://www.canonvannederland.nl/nl/hanze'],
  'hansemuseum':['Europäisches Hansemuseum · The Hanse','https://www.hansemuseum.eu/en/'],
  'unesco-silk':['UNESCO · About the Silk Roads','https://en.unesco.org/silkroad/about-silk-roads'],
  'canon-voc':['Canon van Nederland · VOC en WIC','https://www.canonvannederland.nl/nl/vocenwic'],
  'rijks-banda':['Britannica · Jan Pieterszoon Coen en Banda','https://www.britannica.com/biography/Jan-Pieterszoon-Coen'],
  'rijks-slavernij':['Rijksmuseum · Slavernij','https://www.rijksmuseum.nl/nl/zien-en-doen/tentoonstellingen/afgelopen/slavernij'],
  'slavevoyages':['SlaveVoyages · Trans-Atlantic Slave Trade Database','https://www.slavevoyages.org/voyage/database'],
  'canon-slavernij':['Canon van Nederland · Slavernij','https://www.canonvannederland.nl/nl/slavernij'],
  'archief-mcc':['Zeeuws Archief · Slavenhandel','https://www.zeeuwsarchief.nl/onderzoek-het-zelf/slavenhandel/'],
  'canon-anton':['Canon van Nederland · Anton de Kom','https://www.canonvannederland.nl/nl/antondekom'],
  'brit-suez':['Britannica · Suez Canal','https://www.britannica.com/topic/Suez-Canal'],
  'brit-steam':['Britannica · The steamboat','https://www.britannica.com/technology/ship/The-steamboat']
};

const dp = '#6e3863';
const goods = '#17656b';
const layers = {all:'Alle verbindingen',goods:'Goederenstromen',power:'Dwang en koloniale macht'};
const defaultState = {route:0,leg:0,mode:'kogge',layer:'all',delay:10,perspective:0,level:'basis'};
const routeOptions = routes.map(({title,period},i)=>option(i,`${period} · ${title}`)).join('');
const sourceLink = ([name,url]) => `<a class="bron" href="${url}">${name}</a>`;
const displayedLegs = (route,layer) => route.legs.filter(leg=>layer==='all' || (layer==='goods' ? leg.flow==='goederen' : leg.flow==='dwang'));
const goodsOnly = route => route.legs.filter(leg=>leg.flow==='goederen');

function restore(saved) {
  const route=Number.isInteger(saved.route)&&routes[saved.route]?saved.route:0;
  const {mode,alternatives,legs,perspectives}=routes[route];
  return {route,leg:Number.isInteger(saved.leg)&&legs[saved.leg]?saved.leg:0,
    mode:[mode,...alternatives].includes(saved.mode)?saved.mode:mode,
    layer:Object.hasOwn(layers,saved.layer)?saved.layer:'all',
    delay:Number.isInteger(saved.delay)&&saved.delay>=0&&saved.delay<=80?saved.delay:defaultState.delay,
    perspective:Number.isInteger(saved.perspective)&&perspectives[saved.perspective]?saved.perspective:0,
    level:saved.level==='verdieping'?'verdieping':'basis'};
}

function paint(ctx,state,phase) {
  const route=routes[state.route];
  const leg=route.legs[state.leg];
  const display=displayedLegs(route,state.layer);
  const project=map(ctx,route.view);
  display.forEach(check=>{
    const focus = check===leg;
    const points=check.points.map(project);
    if (check.flow==='dwang') {
      path(ctx,points,{color:dp,width:focus?6:3,dash:[11,7]});
    } else if (focus) {
      const duration = Math.max(3,Math.min(16,estimate(check,state.mode,state.delay).days/2));
      routeLine(ctx,points,{color:goods,phase:phase===undefined?undefined:phase*8/duration});
    } else {
      path(ctx,points,{color:'#548b90',width:2.5});
    }
    point(ctx,points[0],focus?7:4,check.flow==='dwang'?dp:goods);
    point(ctx,points.at(-1),focus?7:4,check.flow==='dwang'?dp:goods);
  });
  if (display.includes(leg)) {
    const labels=leg.label.split(' → ').map(name=>name.split(' via ')[0].split(' rond ')[0]);
    for (const [index,coordinate] of [leg.points[0],leg.points.at(-1)].entries()) {
      const [x,y]=project(coordinate);
      const align=x>ctx.canvas.width*.68?'right':'left';
      text(ctx,labels[index],x+(align==='left'?11:-11),y<40?y+26:y-12,{align,size:23});
    }
  }
  text(ctx,route.period,19,30,{size:24});
  text(ctx,'Schematische routekaart',19,ctx.canvas.height-16,{size:20});
}

function caption(state) {
  const route=routes[state.route];
  const leg=route.legs[state.leg];
  const display=displayedLegs(route,state.layer);
  const shown=display.includes(leg);
  const [actor,perspective]=route.perspectives[state.perspective];
  const model=shown?estimate(leg,state.mode,state.delay):null;
  const cargo = leg.cargo.replace(/\.$/,'');
  const body=[
    shown ? `${leg.label}. ${cargo}.` : 'Het gekozen traject valt buiten deze kaartlaag.',
    model ? `Modelreis met ${means[state.mode].name.toLowerCase()}: ${model.days} dagen bij ${state.delay}% extra reistijd.` : '',
    state.layer==='power' || leg.flow==='dwang' ? `${actor}: ${perspective}` : ''
  ].filter(Boolean);
  return [`${route.period} · ${route.title}`,body.join(' '),
    (display.some(item=>item.flow==='goederen')?legendDot(goods,'Goederenroute'):'')+
    (display.some(item=>item.flow==='dwang')?'<span><strong>┄</strong> Gedwongen overtocht</span>':'')];
}

const explore=`<section class="card">
  ${head('Kies een handelsnetwerk','Hoe lees je de lijnen?','Een pijl geeft de gekozen richting aan. De kaart laat voorbeeldtrajecten zien. De streeplijn toont gedwongen vervoer van mensen.')}
  <p>Hier zijn geen opgaven en geen score. Volg een route en onderzoek wie er voordeel had en wie de gevolgen droeg.</p>
  <div class="pick">${field('route','Netwerk en periode',routeOptions)}</div>
  <div class="velden">
    ${field('leg','Traject','')}
    ${field('layer','Kaartlaag',Object.entries(layers).map(([id,label])=>option(id,label)).join(''))}
  </div>
  <div id="trade-fact"></div>
  </section>
  <section class="card" id="trade-transport">
    <h2>Vergelijk goederenvervoer</h2>
    <p>Wat verandert aan de reistijd als je meer oponthoud instelt?</p>
    <div class="velden">${field('mode','Vervoermiddel','')}${range('delay','Extra reistijd',0,80,5)}</div>
    <div id="trade-data"></div>
    <p id="trade-note" class="hand"></p>
  </section>
  <section class="card" id="trade-forced" hidden>
    <h2>Gedwongen overtocht</h2>
    <p>Gevangengenomen Afrikanen werden met geweld over zee vervoerd. Kies een perspectief en onderzoek de bronnen bij dit netwerk.</p>
  </section>
  <section class="card">
    <h2>Wie ondervond de gevolgen?</h2>
    ${field('perspective','Perspectief','')}
    <div id="trade-perspective" class="perspectief" aria-live="polite"></div>
    <p class="small" id="trade-deep"></p>
  </section>`;

function table(route,state) {
  const focused=route.legs[state.leg];
  const rows=goodsOnly(route).map(leg=>({leg,...estimate(leg,state.mode,state.delay)}));
  const shortest=rows.reduce((best,row)=>row.days<best.days?row:best);
  const largest=Math.max(...rows.map(row=>row.days));
  return `<div class="meter" aria-label="Modelreistijd per traject">
    ${rows.map(({leg,days})=>`<div><strong>${leg.label}</strong> · ${days} dagen
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${days/largest*100}%"></span></div></div>`).join('')}
    <p class="small">Elke balk begint bij nul. De langste balk is ${largest} dagen.</p></div>
    <table class="gegevens"><caption>Geschatte reistijd voor goederen (model)</caption><thead><tr><th scope="col">Traject</th><th scope="col">Afstand</th><th scope="col">Per dag*</th></tr></thead>
    <tbody>${rows.map(({leg,throughput})=>`<tr><th scope="row">${leg.label}</th><td>${fmt(leg.km)} km</td><td>${fmt(throughput)}</td></tr>`).join('')}</tbody></table>
    <p class="small">* Maximale lading (${fmt(means[state.mode].capacity)} ton per vertrek) gedeeld door de reistijd. Dit is een vergelijkingsmaat voor een enkele reis met volle lading.</p>
    <p>${focused===shortest.leg?'Dit traject is het kortst in dagen bij de huidige instellingen.':`Het kortste goederentraject in dagen is ${shortest.leg.label}.`}</p>`;
}

function sync(panel,state,api) {
  const route=routes[state.route];
  const leg=route.legs[state.leg];
  const options = {
    leg:route.legs.map(({label},i)=>option(i,label)).join(''),
    mode:[route.mode,...route.alternatives].map(mode=>option(mode,means[mode].name)).join(''),
    perspective:route.perspectives.map(([name],i)=>option(i,name)).join('')
  };
  Object.entries(options).forEach(([name,html])=>{
    const select=$(`[name=${name}]`,panel);
    if (select.innerHTML!==html) select.innerHTML=html;
  });
  for (const name of ['route','leg','layer','mode','perspective','delay']) $(`[name=${name}]`,panel).value=state[name];
  $('[name=mode]',panel).disabled=route.alternatives.length===0;
  $('[data-value=delay]',panel).textContent=`${state.delay}%`;
  const forced=leg.flow==='dwang';
  const power=state.layer==='power';
  $('[data-action=flow]').hidden=forced || power || api.reduced;
  $('#trade-transport').hidden=forced || power;
  $('#trade-forced').hidden=!forced;
  const fact = power
    ? `${route.fact} ${displayedLegs(route,'power').length?'De streeplijn toont de gedwongen overtocht.':'Voor dit netwerk vind je informatie over macht bij de perspectieven.'}`
    : route.fact;
  $('#trade-fact').innerHTML=`<p><strong>Historische context.</strong> ${fact}</p>
    <p><strong>Gekozen traject.</strong> ${leg.cargo}</p><div class="linkregel">${route.sources.map(id=>sourceLink(sources[id])).join('')}</div>`;
  if (!forced && !power) $('#trade-data').innerHTML=table(route,state);
  $('#trade-note').textContent=api.reduced
    ? 'Bij minder beweging toont de kaart een vaste richtingpijl.'
    : 'Modelwaarden verschillen van reisverslagen. Wind, zorg voor voorraden en wachttijd veranderden echte reizen.';
  const [title,description]=route.perspectives[state.perspective];
  $('#trade-perspective').innerHTML=`<strong>${title}</strong><p>${description}</p>`;
  $('#trade-deep').textContent=api.level==='verdieping'
    ? 'Vergelijk wie beslissingen nam, wie winst kreeg en wie kosten of geweld ondervond. Zoek welke stemmen in de handelsadministratie weinig ruimte kregen.' : '';
}

function bind(panel,api) {
  const state=api.free;
  const update=({target})=>{
    if (!target.name) return;
    api.stop();
    if (target.name==='route') {
      Object.assign(state,{route:+target.value,leg:0,mode:routes[target.value].mode,perspective:0,layer:'all'});
    } else {
      state[target.name]=['leg','delay','perspective'].includes(target.name)?+target.value:target.value;
      const leg=routes[state.route].legs[state.leg];
      if (target.name==='leg' && state.layer!=='all') state.layer=leg.flow==='dwang'?'power':'goods';
      if (target.name==='layer' && target.value==='goods' && leg.flow==='dwang') state.leg=0;
      if (target.name==='layer' && target.value==='power') {
        const forced=routes[state.route].legs.findIndex(item=>item.flow==='dwang');
        if (forced>=0) state.leg=forced;
      }
    }
    api.refresh();
  };
  panel.addEventListener('change',event=>{if(event.target.type!=='range') update(event);});
  panel.addEventListener('input',event=>{if(event.target.type==='range') update(event);});
  const toolbar = $('#beeldknoppen');
  toolbar.dataset.freeToolbar = '';
  toolbar.innerHTML = '<button class="chipbtn" type="button" data-action="flow" data-play="flow" data-label="Volg het traject">Volg het traject</button>';
  $('[data-action=flow]',toolbar).addEventListener('click',()=>api.animate('flow'));
}

const at = (route,leg=0,layer='all',perspective=0,delay=0,mode=routes[route].mode) => ({route,leg,layer,perspective,delay,mode});
const lessons=[
  {short:'Netwerk',title:'Kijk naar knooppunten',text:'Lübeck was een knooppunt van het Hanzenetwerk. Vanuit één haven gingen goederen door naar andere steden.',advanced:'Een kaart van routes toont verbindingen. Handelsbrieven en rekeningen geven aanvullend bewijs over afspraken en goederen.',state:at(0)},
  {short:'Dwang',title:'Lees de lijn en de bron',text:'Op de streeplijn tussen West-Afrika en Suriname werden gevangengenomen mensen gedwongen vervoerd. Europese en koloniale bedrijven verdienden aan handel en plantageslavernij.',advanced:'De database SlaveVoyages bevat gereconstrueerde reizen. Reisgegevens kunnen aantallen onderbouwen. Persoonlijke bronnen vertellen andere delen van de geschiedenis.',state:at(3,1,'power')},
  {short:'Monopolie',title:'Volg de nootmuskaat',text:'Nootmuskaat en foelie gingen van Banda naar Batavia en verder. De VOC gebruikte geweld om de productie en handel te beheersen.',advanced:'Een vaste prijs of een handelsprivilege krijgt betekenis als je weet wie de regels kon opleggen.',state:at(2,2,'all',1)},
  {short:'Stoomvaart',title:'Vergelijk afstand en reistijd',text:'Het Suezkanaal verkortte veel reizen tussen Europa en Azië. Een kleiner aantal kilometers drukt in deze proef de reistijd.',advanced:'Kolen, tol, verzekering en havengelden konden het vervoersvoordeel groter of kleiner maken.',state:at(4)}
];

const practice=tasks([
  ['Een knooppunt in de Hanze','Volg het gekozen traject. Bekijk ook de tweede lijn vanaf Lübeck.',at(0),
    'Wat maakt Lübeck een knooppunt?',['Meerdere trajecten komen er samen.','Er kwam maar één schip langs.','Lübeck verbond alle continenten.'],0,'Vergelijk de twee lijnen bij de Duitse kust.','In Lübeck kwamen trajecten en handelsstromen samen.'],
  ['Over land door Azië','Bekijk de schakel bij Samarkand en lees de informatie over de Zijderoutes.',at(1,1),
    'Hoe bereikten goederen verre markten?',['Eén kapitein voer door de woestijn.','Goederen konden via meerdere plaatsen en handelaren doorgaan.','Alle goederen kwamen uit Samarkand.'],1,'De kaart toont meerdere schakels.','Goederen konden onderweg wisselen van vervoerder en eigenaar.'],
  ['Koloniale macht op Banda','Bekijk Banda–Batavia. Gebruik de context over nootmuskaat.',at(2,2),
    'Hoe kwam de VOC aan meer invloed op deze handel?',['Door gratis vervoer aan alle Bandanezen te geven.','Door iedere koopman dezelfde rechten te geven.','Door geweld en controle over productie en verkoop.'],2,'Zoek wie regels kon afdwingen.','Het monopolie werd met geweld opgelegd. De gevolgen voor Bandanezen waren ingrijpend.',
    {prompt:'Welke combinatie van bronnen maakt de verdeling van baten en lasten beter zichtbaar?',answers:['VOC-rekeningen én bronnen over gedwongen arbeid en de Bandanezen.','Alleen de koers van Nederlandse schepen.','Alleen de totale uitvoer in kilo’s.'],correct:0,hint:'Combineer economisch bewijs met bewijs over getroffen mensen.',why:'De bronnen laten verschillende kanten van productie en machtsuitoefening zien.'}],
  ['Gedwongen vervoer herkennen','Bekijk de streeplijn van Elmina naar Paramaribo en lees het bijschrift.',at(3,1,'power'),
    'Waarom gebruikt het lab hier een aparte lijn?',['De lijn staat voor gevangengenomen mensen die onder dwang zijn vervoerd.','De lijn staat voor suiker en koffie.','De lijn stelt een vrijwillige verhuizing voor.'],0,'Lees wie onder dwang reisden.','Het traject toont een onderdeel van het systeem van slavernij en gedwongen arbeid.'],
  ['Vergelijk de route naar Bombay','Bekijk beide routes. Via Suez rekent het model met 11.600 km en rond de Kaap met 20.000 km.',at(4),
    'Welke reis duurt in het model korter bij hetzelfde schip en oponthoud?',['Rond de Kaap.','Via Suez.','Beide duren even lang.'],1,'Vergelijk afstand bij dezelfde snelheid.','Een kortere route vraagt in deze berekening minder vaardagen.',
    {prompt:'Wat heb je nodig om te onderzoeken of de kortste route ook het goedkoopst was?',answers:['Alleen de moderne kaart.','Alleen de afstand tussen de havens.','Historische kosten voor brandstof, tol, havens en bemanning op beide routes.'],correct:2,hint:'Sommige kosten hangen af van plaats en tijd.',why:'De historische kostenposten kunnen per route verschillen.'}],
  ['Wat vertelt een reisregister?','Bekijk de Atlantische routes en denk aan een register van schepen, havens en aantallen.',at(3,2,'all',2),
    'Welke vraag vraagt aanvullende bronnen?', ['Welke vertrekhaven staat in het register?','Hoeveel geregistreerde reizen kwamen in Paramaribo aan?','Hoe organiseerden tot slaaf gemaakte mensen hun verzet?'],2,'Denk aan wat een administratief register doorgaans vastlegt.','Getuigenissen, rechtbankarchieven en ander onderzoek kunnen verzet zichtbaar maken.']
]);

practice[3].alternate = {label:'Bekijk de goederenstromen',state:at(3,2,'goods',2)};
practice[4].alternate = {label:'Volg de omweg rond de Kaap',state:at(4,1)};

$('#bronnen').innerHTML=`<p>Leerdoelen: routes en knooppunten lezen, logistieke omstandigheden vergelijken en handelsgevolgen vanuit meerdere perspectieven onderzoeken. Vmbo volgt concrete trajecten. Havo/vwo beoordeelt bronnen en verschillen in macht.</p>
  <p><strong>Kaartmodel.</strong> De moderne kustlijn is een ondergrond. De getekende verbindingen zijn schematisch. Ze geven geen traject van één gedocumenteerd schip of één karavaan weer. De Atlantische kaart toont drie mogelijke schakels. Veel reizen volgden andere routes. De perspectieven zijn historische samenvattingen in eigen woorden.</p>
  <p><strong>Transportmodel.</strong> Afstanden zijn afgeronde scenario-invoer. Snelheid en capaciteit zijn voorbeeldwaarden. Reistijd is afstand gedeeld door snelheid, verhoogd met het gekozen oponthoud en afgerond naar hele dagen. De voorbeeldcapaciteit per dag veronderstelt een volle lading en één enkele reis. Brandstof, belading, seizoenswinden, wachttijd per haven, meerdere schepen en retourreizen zijn niet apart gemodelleerd. De berekening wordt uitsluitend gebruikt bij goederen.</p>
  <p>${sourceLink(naturalEarth)}</p><ul>${Object.values(sources).map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ul>`;

mount({
  restore,paint,caption,explore,sync,bind,lessons,tasks:practice,
  reference:'<section class="card"><h2>Vragen bij een handelsroute</h2><ol class="onderzoekspad"><li>Wat beweegt er tussen de knooppunten?</li><li>Wie bepaalt de regels en wie profiteert?</li><li>Welke bron vertelt hoe mensen de gevolgen ondervonden?</li></ol></section>'
});
