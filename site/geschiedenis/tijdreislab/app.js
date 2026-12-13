import {mount,$,option,field,controls,button,head,tasks} from '../lab.js';
import {map,palette,point,text,path,routeLine,legendDot,clipToLand,projection} from '../kaart.js';
import {snapshots,views,visiblePlaces} from './atlas.js';
import {laagVoor,zichtbaar,tekenWater,tekenRivieren,historischeKust,kaartbronnen} from './ondergrond.js';
import {camera,koppel} from './zoom.js';

const cam = camera();
let zoomStand = () => {};

const sources = {
  'canon-limes':['Canon van Nederland · De Romeinse Limes','https://www.canonvannederland.nl/nl/romeinselimes'],
  'brit-rome':['Britannica · Roman Empire','https://www.britannica.com/place/Roman-Empire'],
  'canon-willibrord':['Canon van Nederland · Willibrord','https://www.canonvannederland.nl/nl/willibrord'],
  'brit-flanders':['Britannica · Belgium, History','https://www.britannica.com/place/Belgium/History'],
  'brit-byz':['Britannica · Byzantine Empire','https://www.britannica.com/place/Byzantine-Empire'],
  'canon-voc':['Canon van Nederland · VOC en WIC','https://www.canonvannederland.nl/nl/vocenwic'],
  'canon-munster':['Britannica · Peace of Westphalia','https://www.britannica.com/event/Peace-of-Westphalia'],
  'canon-willem':['Canon van Nederland · Koning Willem I','https://www.canonvannederland.nl/nl/koningwillem1'],
  'brit-vienna':['Britannica · Congress of Vienna','https://www.britannica.com/event/Congress-of-Vienna'],
  'brit-haiti':['Britannica · Haitian Revolution','https://www.britannica.com/topic/Haitian-Revolution'],
  'canon-wo1':['Canon van Nederland · De Eerste Wereldoorlog','https://www.canonvannederland.nl/nl/eerstewereldoorlog'],
  'brit-versailles':['Britannica · Treaty of Versailles','https://www.britannica.com/event/Treaty-of-Versailles-1919'],
  'brit-mandate':['Britannica · Mandate','https://www.britannica.com/topic/mandate-League-of-Nations'],
  'eu-maastricht':['Europees Parlement · Het Verdrag van Maastricht','https://www.europarl.europa.eu/about-parliament/nl/in-the-past/the-parliament-and-the-treaties/maastricht-treaty'],
  'brit-berlin':['Britannica · Berlin Wall','https://www.britannica.com/topic/Berlin-Wall'],
  'canon-indonesie':['Canon van Nederland · Indonesië','https://www.canonvannederland.nl/nl/indonesie'],
  'periods':['Canon van Nederland · Tijdvakken','https://www.canonvannederland.nl/nl/tijdvakken']
};
const sourceLink = ([name,url]) => `<a class="bron" href="${url}">${name}</a>`;
const yearOptions = snapshots.map(({year},index) => option(index,year)).join('');
const themes = {all:'Alles',power:'Bestuur en grenzen',events:'Gebeurtenissen',trade:'Handelsroutes'};
const base = {index:2,view:'europa',theme:'all',compare:-1,place:'Amsterdam',level:'basis'};
const at = (index,view='europa',theme='all',compare=-1,place='') => ({index,view,theme,compare,place});
const wrap = index => (index+snapshots.length)%snapshots.length;
const legendLabel = (label,color) => legendDot(color,label);
const compareLabel = year => `<span><strong>┄</strong> Omvang in ${year}</span>`;

function restore(saved) {
  const {index,view,theme,compare,place,level} = {...base,...saved};
  return {
    index:snapshots[index] && Number.isInteger(index)?index:base.index,
    view:Object.hasOwn(views,view)?view:base.view,
    theme:Object.hasOwn(themes,theme)?theme:base.theme,
    compare:snapshots[compare] && Number.isInteger(compare)?compare:-1,
    place:typeof place==='string'?place:'',
    level:level==='verdieping'?'verdieping':'basis'
  };
}

function paint(ctx,state,phase) {
  const {index,view,theme,compare,place} = state;
  const data = snapshots[index];
  cam.volg(state);
  const bounds = cam.bounds();
  const laag = laagVoor(zichtbaar(ctx.canvas,bounds));
  const project = map(ctx,bounds,{land:laag.land});
  if (theme === 'all' || theme === 'power') {
    ctx.save();
    clipToLand(ctx,project,laag.land);
    data.regions.forEach(([,outline,shade],i) => {
      const color = palette[shade ?? i];
      path(ctx,outline.map(project),{closed:true,color,fill:color+'40',width:3});
    });
    if (compare !== -1 && compare !== index) {
      snapshots[compare].regions.forEach(([,outline]) =>
        path(ctx,outline.map(project),{closed:true,color:'#283645',dash:[8,5],width:2.5}));
    }
    ctx.restore();
  }
  tekenWater(ctx,project,data.year,laag);
  tekenRivieren(ctx,project,laag);
  if (theme === 'all' || theme === 'trade') routeLine(ctx,data.route.points.map(project),{phase});
  if (theme !== 'power') {
    const labels = [];
    for (const [name,lon,lat] of visiblePlaces(data,view)) {
      const [x,y] = project([lon,lat]);
      if (x < -20 || y < -20 || x > ctx.canvas.width+20 || y > ctx.canvas.height+20) continue;
      const onderTekst = y > ctx.canvas.height-46 && x < 330;
      const selected = name === place;
      point(ctx,[x,y],selected?8:5,selected?'#823d19':'#263950');
      if (view === 'wereld' && !selected) continue;
      if ((onderTekst || labels.some(([lx,ly])=>Math.abs(lx-x)<135&&Math.abs(ly-y)<24)) && !selected) continue;
      labels.push([x,y]);
      const align = x > ctx.canvas.width*.71 ? 'right' : 'left';
      text(ctx,name,x+(align==='left'?12:-12),y<36?y+26:y-10,{align,size:22});
    }
  }
  text(ctx,`${data.year}   ·   ${views[view].label}`,19,31,{size:25});
  text(ctx,'Schematische kaart',19,ctx.canvas.height-16,{size:20});
  zoomStand();
}

function caption(state) {
  const {index,view,theme,compare,place} = state;
  const data = snapshots[index];
  const power = theme === 'all' || theme === 'power';
  const trade = theme === 'all' || theme === 'trade';
  const event = data.places.find(item=>item[0]===place);
  const parts = [data.period+'.'];
  if (power) parts.push(`Getoonde gebieden: ${data.regions.map(([name])=>name).join(', ')}.`);
  if (power && compare!==-1 && index!==compare) parts.push(`De streeplijnen tonen ${snapshots[compare].year}: ${snapshots[compare].regions.map(r=>r[0]).join(', ')}.`);
  const kust = historischeKust(data.year);
  if (kust.length && view !== 'wereld') parts.push(`Het water toont de kust van toen, bijvoorbeeld: ${kust.slice(0,2).join(' en ')}.`);
  if (trade) parts.push(`${data.route.name}. ${data.route.context}`);
  if (event && theme !== 'power') parts.push(`${event[0]}. ${event[3]}`);
  const markers = [
    ...(power ? data.regions.map(([name,,shade],i)=>shade===undefined?legendLabel(name,palette[i]):'').filter(Boolean):[]),
    ...(power && compare!==-1 && index!==compare ? [compareLabel(snapshots[compare].year)]:[]),
    ...(trade ? ['<span><strong>→</strong> Handelsverbinding</span>']:[]),
    ...(theme!=='power' ? [legendLabel('Gebeurtenis of plaats','#263950')]:[])
  ];
  return [`${data.year} · ${views[view].label} · ${data.title}`,parts.join(' '),markers.join('')];
}

const explore = `<section class="card">
  ${head('Kies een peiljaar','Hoe lees je de tijdlijn?','Een peiljaar toont een momentopname. De knoppen staan op volgorde. De tijd tussen twee knoppen verschilt.')}
  <p>Hier zijn geen opgaven en geen score. Kies een jaar en leg twee kaarten over elkaar.</p>
  <div class="pick">
    <div class="lijn" role="group" aria-label="Peiljaren">${snapshots.map(({year},i)=>`<button class="chipbtn" type="button" data-year="${i}">${year}</button>`).join('')}</div>
    ${controls(button('prev','← Eerder')+button('next','Later →')+`<button type="button" class="btn sec" data-action="play" data-play="atlas" data-label="Speel tijdlijn af">Speel tijdlijn af</button>`)}
  </div>
  <div class="velden">
    ${field('view','Regio',Object.entries(views).map(([key,{label}])=>option(key,label)).join(''))}
    ${field('theme','Kaartlaag',Object.entries(themes).map(([key,label])=>option(key,label)).join(''))}
    ${field('compare','Vergelijk grenzen met',option(-1,'Geen')+yearOptions)}
  </div>
  <p class="small" id="compare-note"></p>
  </section>
  <section class="card">
    <h2>Plaatsen en gebeurtenissen</h2>
    ${field('place','Kies een plaats','')}
    <div id="atlas-place" class="perspectief" aria-live="polite"></div>
    <div class="hand" id="atlas-route"></div>
    <p id="atlas-deep" class="small"></p>
  </section>`;

function sync(panel,state,api) {
  const {index,view,theme,compare,place} = state;
  const data = snapshots[index];
  for (const key of ['view','theme','compare']) $(`[name=${key}]`,panel).value=state[key];
  const compareControl = $('[name=compare]',panel);
  compareControl.disabled = theme !== 'all' && theme !== 'power';
  $('#compare-note',panel).textContent = compareControl.disabled ? 'Kies de laag Bestuur en grenzen om kaarten te vergelijken.'
    : compare === index ? 'Kies een ander peiljaar om grenzen over elkaar te leggen.' : '';
  for (const btn of panel.querySelectorAll('[data-year]')) btn.setAttribute('aria-pressed',String(+btn.dataset.year===index));
  const select = $('[name=place]',panel);
  const places = visiblePlaces(data,view);
  const items = places.map(([name])=>option(name,name)).join('');
  if (select.innerHTML !== items) select.innerHTML=items;
  const selected = places.find(([name])=>name===place) ?? places[0];
  state.place = selected?.[0] ?? '';
  select.value=state.place;
  select.disabled=!selected;
  $('#atlas-place',panel).innerHTML = selected ? `<strong>${selected[0]}</strong><p>${selected[3]}</p>${sourceLink(sources[selected[4]])}` : 'Geen bronpunten in deze uitsnede. Kies Europa of Wereld.';
  $('#atlas-route',panel).innerHTML = `<p><strong>${data.route.name}.</strong> ${data.route.context}</p>`;
  $('#atlas-deep',panel).textContent = api.level === 'verdieping'
    ? 'Onderzoek welke verandering de gekleurde vlakken tonen. Lees daarna de bron bij een plaats en noteer welke informatie je uit de kaart alleen niet kunt afleiden.' : '';
}

function bind(panel,api) {
  const state = api.free;
  panel.addEventListener('change',({target}) => {
    if (!target.name) return;
    api.stop();
    state[target.name] = target.name === 'compare' ? +target.value : target.value;
    if (target.name === 'place' && state.theme === 'power') state.theme = 'all';
    api.refresh();
  });
  const advance = (index) => {
    state.index = wrap(index);
    api.refresh();
  };
  panel.addEventListener('click',({target}) => {
    const control = target.closest('button');
    if (!control) return;
    if (control.dataset.action==='play') {
      api.sequence('atlas',2300,() => advance(state.index+1));
    } else {
      api.stop();
      advance(control.hasAttribute('data-year') ? +control.dataset.year : state.index+(control.dataset.action==='prev'?-1:1));
    }
  });
  api.canvas.addEventListener('click',event => {
    if (api.mode !== 'vrij' || state.theme === 'power') return;
    const rect = api.canvas.getBoundingClientRect();
    const x = (event.clientX-rect.left)/rect.width*api.canvas.width;
    const y = (event.clientY-rect.top)/rect.height*api.canvas.height;
    cam.volg(state);
    const project = projection(api.canvas,cam.bounds());
    const target = visiblePlaces(snapshots[state.index],state.view).map(([name,lon,lat])=>{
      const [px,py] = project([lon,lat]);
      return [name,Math.hypot(x-px,y-py)];
    }).sort((a,b)=>a[1]-b[1])[0];
    if (target && target[1]<29) state.place=target[0];
    api.refresh();
  });
}

const lessons = [
  {short:'Romeinse grens',title:'Lees de grens en de bron',text:'Rond 125 liep een noordelijke grens van het Romeinse Rijk langs de Rijn. Kijk op de kaart bij Nijmegen. Daar lag een Romeinse legerplaats.',advanced:'Een grens kon tegelijk een verdedigingszone en een plek voor handel en contact zijn.',state:at(0,'lage','all',-1,'Nijmegen')},
  {short:'Republiek',title:'Een verdrag verandert het bestuur',text:'De gekleurde gebieden tonen in 1648 de Republiek, de Spaanse Nederlanden en het prinsbisdom Luik. Luik was een apart gebied. In Münster erkende Spanje de Republiek.',advanced:'De kaart gebruikt vlakken voor gezag. Plaatselijke rechten en gedeelde macht pasten vaak niet in één vlak.',state:at(2,'lage','power',3)},
  {short:'Koninkrijk',title:'Leg twee kaarten over elkaar',text:'In 1815 delen noord en zuid een koninkrijk. Vergelijk het gekleurde gebied met de streeplijn uit 1648.',advanced:'Vergelijk pas nadat je hetzelfde gebied op dezelfde schaal hebt bekeken.',state:at(3,'lage','power',2)},
  {short:'Wereldroute',title:'Volg de verbinding naar Java',text:'Rond 1648 verbond de VOC Republiek en Azië over zee. De bocht rond zuidelijk Afrika laat zien hoe ver Java van Nederland ligt.',advanced:'De lijn staat voor een handelsnetwerk. De VOC controleerde sommige havens en productieregio’s met geweld.',state:at(2,'wereld','trade',-1,'Batavia')}
];

const practice = tasks([
  ['Een grens bij de Rijn','Bekijk rond 125 de kleurvlakken en Nijmegen.',at(0,'lage','all',-1,'Nijmegen'),'Wat ondersteunt de kaart in combinatie met de bron bij Nijmegen?',
    ['De Rijn lag in een Romeinse grenszone.','Rond 125 bestond het Koninkrijk der Nederlanden.','Romeinen gebruikten geen rivieren.'],0,'Zoek Nijmegen bij de noordrand van het Romeinse gebied.','De Rijn vormde een grenszone en Nijmegen had een legerplaats.'],
  ['Gedeeld gezag rond 1000','Bekijk de laag Bestuur en grenzen rond 1000.',at(1,'europa','power'),'Welke conclusie past bij de kaart?',
    ['Eén Nederlands koninkrijk bestuurde het hele gebied.','De huidige Lage Landen lagen in verschillende machtsgebieden.','West-Francië lag in Azië.'],1,'Vergelijk de twee namen in de legenda.','De grof getekende gebieden hebben verschillende bestuurders.'],
  ['De Republiek en het koninkrijk','Leg 1648 over 1815 en let op het gebied bij Brussel.',at(3,'lage','all',2,'Brussel'),'Wat is veranderd in het bestuur?',
    ['In 1815 werd al de Europese Unie gevormd.','Brussel was in beide peiljaren deel van de Republiek.','Noord en zuid liggen in 1815 in één koninkrijk.'],2,'De streeplijnen horen bij 1648. De kleurvlakken horen bij 1815.','De kaart van 1815 toont één koninkrijk waar in 1648 verschillend bestuur was.'],
  ['Kies de passende schaal','Bekijk de verbinding Amsterdam–Java op de wereldkaart.',at(2,'wereld','trade',-1,'Batavia'),'Wat laat deze wereldkaart zien?',
    ['Via welke continenten en zeeën de verbinding ongeveer liep.','Bij welk Amsterdams pakhuis het schip laadde.','Hoeveel mensen op Java onder dwang werkten.'],0,'De route buigt om Afrika. Bekijk het begin en einde.','De wereldkaart maakt de lange zeeverbinding zichtbaar. Lokale en sociale details vragen andere bronnen.',
    {prompt:'Welke extra bron helpt om invloed van de VOC buiten Batavia te onderzoeken?',answers:['Een kaart van de huidige EU.','Een bron over de gedwongen productie van nootmuskaat op Banda.','De coördinaten van Amsterdam.'],correct:1,hint:'Zoek bewijs van lokale controle over productie.',why:'De productie op Banda maakt zichtbaar hoe handelsmacht en geweld ook buiten de havenstad samenhingen.'}],
  ['Europa na de oorlog','Bekijk de gebieden in 1923. Lees de plaatsinformatie bij Warschau.',at(4,'europa','all',-1,'Warschau'),'Welke conclusie kun je verdedigen?',
    ['Alle grenzen lagen in 1918 direct vast.','Polen was weer onafhankelijk. De grenzen ontstonden in verschillende stappen.','De oorlog veranderde nergens het bestuur.'],1,'Lees wat de bron vertelt over de periode ná 1918.','Verdragen en conflicten bepaalden samen de uiteindelijke grens.'],
  ['Samenwerking en grenzen','Bekijk Maastricht en de grenzen in 1993.',at(5,'lage','all',-1,'Maastricht'),'Wat volgt uit het verdrag en de kaart?',
    ['Nederland en België werden één land.','De landsgrenzen verdwenen uit Europa.','De EU ontstond terwijl lidstaten hun landsgrenzen behielden.'],2,'De gekleurde vlakken tonen afzonderlijke staten.','Politieke samenwerking kon toenemen terwijl de lidstaten bleven bestaan.',
    {prompt:'Waarom geeft een kaart met staatsgrenzen een onvolledig beeld van de EU?',answers:['Staatsgrenzen geven geen informatie over gedeelde regels en bevoegdheden.','De kaart bewijst dat alle Europese landen in 1993 lid waren.','De kaart toont dat er geen regeringen meer waren.'],correct:0,hint:'Denk aan grensoverschrijdende afspraken.',why:'Een institutionele bron is nodig om te lezen welke regels en bevoegdheden landen deelden.'}]
]);

practice[2].alternate = {label:'Bekijk alleen 1648',state:at(2,'lage','power')};
practice[3].alternate = {label:'Bekijk de route vanuit Europa',state:at(2,'europa','trade',-1,'Amsterdam')};

$('#bronnen').innerHTML = `<p>Leerdoelen: perioden ordenen, twee kaarten vergelijken, verklaren wat schaal en bronkeuze veranderen. Vmbo leest kaart en legenda. Havo/vwo onderzoekt gezag, causaliteit en bronbeperkingen.</p>
<p><strong>Kaartmodel.</strong> De jaartallen zijn peiljaren. De kaart tekent slechts geselecteerde machtsgebieden. Een oningekleurd gebied had ook bestuur en geschiedenis. Grenzen van 1815, 1923 en 1993 volgen grotendeels de moderne landsgrenzen; de oudere grenzen zijn een benadering in eigen intekening (zie hieronder). Enclaves, rechtsvormen en lokale machtsverhoudingen zijn beperkt weergegeven. De routes geven verbindingen aan. Ze geven geen reislogboeken of gemeten volumes. Historische inhoud is samengevat in eigen woorden.</p>
${kaartbronnen}<ul>${Object.values(sources).map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ul>`;

mount({
  restore,paint,caption,explore,sync,bind,lessons,tasks:practice,
  attach(api) { zoomStand = koppel(api,cam); },
  reference:'<section class="card"><h2>Zo vergelijk je kaarten</h2><ol class="onderzoekspad"><li>Kies hetzelfde gebied en dezelfde schaal.</li><li>Zoek de datum en lees de legenda.</li><li>Beschrijf de verandering en gebruik een bron om haar te verklaren.</li></ol></section>'
});
