import {mount,$,fmt,option,field,range,head} from '../lab.js';
import {map,path,text,point,routeLine,legendDot,projection} from '../kaart.js';
import {routes,means,estimate,knooppunten} from './routes.js';
import {HULP} from './uitleghulp.js';
import {levels,lessons} from './oefenen.js';
import {laagVoor,zichtbaar,tekenWater,tekenRivieren,historischeKust} from '../tijdreislab/ondergrond.js';
import {camera,koppel} from '../tijdreislab/zoom.js';

// Dezelfde ondergrond en zoom als Grenzen door de tijd. Elk netwerk begint passend in zijn eigen uitsnede.
const cam = camera(state => routes[state.route].view, state => `route-${state.route}`);
let zoomStand = () => {};

const sources = {
  'canon-hanze':['Canon van Nederland · De Hanze','https://www.canonvannederland.nl/nl/hanze'],
  'hansemuseum':['Europäisches Hansemuseum · The Hanse','https://www.hansemuseum.eu/en/'],
  'unesco-silk':['UNESCO · About the Silk Roads','https://en.unesco.org/silkroad/about-silk-roads'],
  'canon-voc':['Canon van Nederland · VOC en WIC','https://www.canonvannederland.nl/nl/vocenwic'],
  'brit-coen':['Britannica · Jan Pieterszoon Coen en Banda','https://www.britannica.com/biography/Jan-Pieterszoon-Coen'],
  'rijks-slavernij':['Rijksmuseum · Slavernij','https://www.rijksmuseum.nl/nl/zien-en-doen/tentoonstellingen/afgelopen/slavernij'],
  'slavevoyages':['SlaveVoyages · Trans-Atlantic Slave Trade Database','https://www.slavevoyages.org/voyage/database'],
  'canon-slavernij':['Canon van Nederland · Slavernij','https://www.canonvannederland.nl/nl/slavernij'],
  'archief-mcc':['Zeeuws Archief · Slavenhandel','https://www.zeeuwsarchief.nl/onderzoek-het-zelf/slavenhandel/'],
  'canon-anton':['Canon van Nederland · Anton de Kom','https://www.canonvannederland.nl/nl/antondekom'],
  'brit-suez':['Britannica · Suez Canal','https://www.britannica.com/topic/Suez-Canal'],
  'brit-steam':['Britannica · The steamboat','https://www.britannica.com/technology/ship/The-steamboat'],
  'dhm-kogge':['Deutsches Historisches Museum · Schiffstypen: Kogge','https://www.dhm.de/mediathek/en/ship-types/milestones-in-the-history-of-european-shipbuilding/04-cog/'],
  'wiki-cog':['Wikipedia · Bremen cog','https://en.wikipedia.org/wiki/Bremen_cog'],
  'wiki-camel':['Wikipedia · Camel train','https://en.wikipedia.org/wiki/Camel_train'],
  'das':['Huygens Instituut · Dutch-Asiatic Shipping (reis van de Batavia, 1780)','https://resources.huygens.knaw.nl/das/detailVoyage/95419'],
  'vocsite':['VOCsite · Recht door Zee (1786)','https://www.vocsite.nl/schepen/11373/'],
  'sin-nanzing':['Old Photos of Bombay · Sin Nanzing (1870)','https://oldphotosbombay.blogspot.com/2024/09/first-british-merchant-vessel-that-has.html'],
  'suez-1870':['GlobalSecurity.org · Developing the Suez Canal','https://www.globalsecurity.org/military/world/egypt/suez-canal-06.htm'],
  'equiano':['American Yawp Reader · Olaudah Equiano describes the Middle Passage (1789)','https://www.americanyawp.com/reader/british-north-america/olaudah-equiano-describes-the-middle-passage-1789/']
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
  cam.volg(state);
  const bounds=cam.bounds();
  const laag=laagVoor(zichtbaar(ctx.canvas,bounds));
  const project=map(ctx,bounds,{land:laag.land});
  tekenWater(ctx,project,route.year,laag);
  tekenRivieren(ctx,project,laag);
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
  // Alle knooppunten krijgen een naam; die van het gekozen traject eerst en iets groter.
  const placed=[];
  const nodes=knooppunten(display,display.includes(leg)?leg:null).sort((a,b)=>b.focus-a.focus);
  for (const {name,at,focus} of nodes) {
    const [x,y]=project(at);
    if (x<0 || y<0 || x>ctx.canvas.width || y>ctx.canvas.height) continue;
    const size=focus?23:19;
    ctx.font=`700 ${size}px "Atkinson Hyperlegible", sans-serif`;
    const width=ctx.measureText(name).width;
    const align=x>ctx.canvas.width*.68?'right':'left';
    const ty=y<40?y+26:y-12;
    const box=[align==='left'?x+11:x-11-width,ty-size,width,size+4];
    const overlaps=placed.some(([bx,by,bw,bh])=>box[0]<bx+bw&&bx<box[0]+box[2]&&box[1]<by+bh&&by<box[1]+box[3]);
    if (overlaps && !focus) continue;
    placed.push(box);
    text(ctx,name,x+(align==='left'?11:-11),ty,{align,size});
  }
  text(ctx,route.period,19,30,{size:24});
  text(ctx,'Schematische routekaart',19,ctx.canvas.height-16,{size:20});
  zoomStand();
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
    state.layer==='power' || leg.flow==='dwang' ? `${actor}: ${perspective}` : '',
    route.view[2]-route.view[0] < 40 && historischeKust(route.year).includes('Zuiderzee') ? 'Het water toont de kust van toen: de Zuiderzee.' : ''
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
  // Alleen de knop Volg het traject hoort bij Vrij proberen; de zoomknoppen blijven in elke werkvorm staan.
  const toolbar = $('#beeldknoppen');
  toolbar.innerHTML = '<span data-free-toolbar><button class="chipbtn" type="button" data-action="flow" data-play="flow" data-label="Volg het traject">Volg het traject</button></span>';
  $('[data-action=flow]',toolbar).addEventListener('click',()=>api.animate('flow'));
}

// Rekent lengte en breedte om naar plekken op het beeld. Gebruikt dezelfde kaartfunctie als het beeld zelf.
function project(state) {
  cam.volg(state);
  return projection($('#beeld'),cam.bounds());
}

$('#bronnen').innerHTML=`<p>Leerdoelen: routes en knooppunten lezen, logistieke omstandigheden vergelijken en handelsgevolgen vanuit meerdere perspectieven onderzoeken. Vmbo volgt concrete trajecten. Havo/vwo beoordeelt bronnen en verschillen in macht.</p>
  <p><strong>Kaartmodel.</strong> De ondergrond is dezelfde als bij Grenzen door de tijd: Natural Earth 1:110m (wereld), 1:50m (Europa) en 1:10m (Lage Landen), met meren en rivieren. De kaart kiest zelf het fijnste niveau dat in beeld past; zoom in met + en −. Bij de Hanze (ca. 1400) is de Zuiderzee water; Kampen ligt aan zee en de route loopt via het Vlie. De historische kust is een eigen schets (zie Grenzen door de tijd). De getekende verbindingen zijn schematisch, maar blijven op zee: een modeltest controleert dat geen zeeroute over land loopt (behalve het Suezkanaal en de laatste kilometers over een rivier naar een haven). De Oostzeeroute vaart om Bornholm en om de punt van het schiereiland Hel heen naar Gdańsk. Ze geven geen traject van één gedocumenteerd schip of één karavaan weer. De Atlantische kaart toont drie mogelijke schakels. Veel reizen volgden andere routes. De perspectieven zijn historische samenvattingen in eigen woorden.</p>
  <p><strong>Oefenen.</strong> Vier niveaus en <em>Alles door elkaar</em>: routes lezen (havens aanwijzen op de kaart), rekenen met het model (in stappen; hulpstappen vallen weg als het goed gaat), bronfragmenten lezen en model en bron vergelijken. Havo/vwo krijgt bij sommige vragen een extra bronvraag. De bronfragmenten zijn in eigen woorden samengevat of vertaald. Bij Coen en Equiano staat daaronder ook een kort origineel citaat (publiek domein, hoogstens één zin). <strong>Coen:</strong> brief aan de Heren XVII, Bantam, 27 december 1614, in H.T. Colenbrander, <em>Jan Pietersz. Coen. Bescheiden omtrent zijn bedrijf in Indië</em>, deel I (1919), p. 98; gecontroleerd in de gescande uitgave op <a class="bron" href="https://archive.org/details/janpieterszcoenb01coen">archive.org</a> (de spelling komt uit de tekstherkenning van de scan; kleine afwijkingen in leestekens zijn mogelijk). Het bekende “Dispereert niet, ontziet uwe vijanden niet …” (vaak gedateerd op 29 mei 1618) kon ik in deel I niet terugvinden: de brieven van 10 januari 1618 (p. 322–323) en 11 maart 1618 (p. 331) bevatten verwante zinnen (“Ontsiet noch en vreest U vyanden oock niet”), maar niet dat citaat. Het staat daarom niet in het lab. <strong>Equiano:</strong> <em>The Interesting Narrative</em> (Londen, 1789), deel I, hoofdstuk 2, gecontroleerd tegen <a class="bron" href="https://www.gutenberg.org/ebooks/15399">Project Gutenberg nr. 15399</a>. Equiano’s herkomst uit Afrika wordt door sommige historici betwijfeld (Carretta, 2005); zijn beschrijving van de overtocht geldt wel als waardevolle getuigenis.</p>
  <p><strong>Snelheid en lading (gecontroleerd 13-12-2026).</strong> Kogge: 100 km per reisdag, 100 ton. Het wrak van de Bremer kogge (1380) wordt geschat op 90 tot 130 ton laadvermogen; een kogge haalde 6 tot 15 km per uur, maar lag ook stil. Karavaan: 27 km per dag en 18 ton, ongeveer 100 kamelen met 180 kg; een dagtocht was meestal 16 tot 40 km. Oceaanzeilschip (VOC-retourschip): 100 km per reisdag en 880 ton (de Recht door Zee mat 440 last, ongeveer 880 ton). Met 100 km per dag komt Amsterdam–Kaap op 115 dagen en Kaap–Batavia op 110 dagen. Echte reizen: de Batavia (1780) deed 127 dagen tot de Kaap en 71 dagen tot Batavia; de Recht door Zee (1787–1788) 129 en 112 dagen. De echte vaarroute was langer dan de modelafstand. Stoomschip: 420 km per dag en 950 ton. De Sin Nanzing voer in 1870 in 36 dagen van Greenock via Suez naar Bombay, met stops. De gemiddelde schepen door het Suezkanaal maten in 1870 ongeveer 900 netto registerton (een inhoudsmaat, geen gewicht). Bronnen: Deutsches Historisches Museum (Schiffstypen: Kogge), Wikipedia (Bremen cog; Camel train), Dutch-Asiatic Shipping (Huygens Instituut), vocsite.nl (Recht door Zee), Old Photos of Bombay (Sin Nanzing, 1870), GlobalSecurity.org (Suez Canal, 1870). Laat een vakdocent de waarden controleren voordat <em>In ontwikkeling</em> eraf gaat.</p>
  <p><strong>Transportmodel.</strong> Afstanden zijn afgeronde scenario-invoer. Snelheid en capaciteit zijn gemiddelde waarden (zie hierboven). Reistijd is afstand gedeeld door snelheid, verhoogd met het gekozen oponthoud en afgerond naar hele dagen. De voorbeeldcapaciteit per dag veronderstelt een volle lading en één enkele reis. Brandstof, belading, seizoenswinden, wachttijd per haven, meerdere schepen en retourreizen zijn niet apart gemodelleerd. De berekening wordt uitsluitend gebruikt bij goederen.</p>
  <p><strong>Kaartbronnen.</strong> <a class="bron" href="https://www.naturalearthdata.com/">Natural Earth</a> (publiek domein), via het npm-pakket world-atlas 2.0.2 en de Natural Earth-bestanden op GitHub. <a class="bron" href="../kaartdata-licentie.txt">Licentie en herkomst van de kaartgegevens</a>.</p><ul>${Object.values(sources).map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ul>`;

mount({hulp:HULP,
  restore,paint,caption,explore,sync,bind,lessons,levels,project,
  attach(api) { zoomStand = koppel(api,cam); },
  reference:'<section class="card"><h2>Vragen bij een handelsroute</h2><ol class="onderzoekspad"><li>Wat beweegt er tussen de knooppunten?</li><li>Wie bepaalt de regels en wie profiteert?</li><li>Welke bron vertelt hoe mensen de gevolgen ondervonden?</li></ol></section>'
});
