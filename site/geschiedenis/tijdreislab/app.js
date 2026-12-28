import {mount,$,option,field,controls,button,head} from '../lab.js';
import {map,palette,point,text,path,routeLine,legendDot,clipToLand,projection} from '../kaart.js';
import {snapshots,views,visiblePlaces,inView} from './atlas.js';
import {laagVoor,zichtbaar,tekenWater,tekenRivieren,tekenRelief,opReliefGeladen,routeInBeeld,historischeKust,kaartbronnen} from './ondergrond.js';
import {camera,koppel} from './zoom.js';
import {HULP} from './uitleghulp.js';
import {levels,lessons} from './oefenen.js';
import {heeftOudeKaart,openOudeKaart} from './kaartvenster.js';
import {atlasBron,oudeKaarten} from './oude-kaarten.js';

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
  'periods':['Canon van Nederland · Tijdvakken','https://www.canonvannederland.nl/nl/tijdvakken'],
  'tweeherigheid':['DBNL · Monumenten in Nederland: Limburg, Maastricht (Rijksdienst voor de Monumentenzorg)','https://dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0090.php'],
  'maastricht-grensstad':['Gemeente Maastricht · Maastricht tweehonderd jaar aan de grens (2015, via Parlement.com)','https://www.parlement.com/9353000/1/j4nvih7l3kb91rw_j9vvknrezmh4csi/vjxxev4t59hy/f=/boekje_maastricht_grensstad_20_september_2015.pdf'],
  'canon-opstand':['Canon van Nederland · De Opstand','https://www.canonvannederland.nl/nl/opstand'],
  'canon-wvo':['Canon van Nederland · Willem van Oranje','https://www.canonvannederland.nl/nl/willemvanoranje'],
  'canon-hanze':['Canon van Nederland · De Hanze','https://www.canonvannederland.nl/nl/hanze'],
  'wiki-unie-utrecht':['Wikipedia · Unie van Utrecht (1579)','https://nl.wikipedia.org/wiki/Unie_van_Utrecht_(1579)'],
  'wiki-unie-atrecht':['Wikipedia · Unie van Atrecht','https://nl.wikipedia.org/wiki/Unie_van_Atrecht'],
  'wiki-maastricht-1579':['Wikipedia · Beleg van Maastricht (1579)','https://nl.wikipedia.org/wiki/Beleg_van_Maastricht_(1579)'],
  'wiki-ottomaans':['Wikipedia · Ottomaanse Rijk','https://nl.wikipedia.org/wiki/Ottomaanse_Rijk'],
  'wiki-safaviden':['Wikipedia · Safaviden','https://nl.wikipedia.org/wiki/Safaviden'],
  'wiki-mogolrijk':['Wikipedia · Mogolrijk','https://nl.wikipedia.org/wiki/Mogolrijk'],
  'wiki-ming':['Wikipedia · Ming-dynastie','https://nl.wikipedia.org/wiki/Ming-dynastie'],
  'wiki-sengoku':['Wikipedia · Sengoku-periode','https://nl.wikipedia.org/wiki/Sengoku-periode'],
  'wiki-tokugawa':['Wikipedia · Tokugawa-shogunaat','https://nl.wikipedia.org/wiki/Tokugawa-shogunaat'],
  'wiki-ming-qing':['Wikipedia (Engels) · Transition from Ming to Qing','https://en.wikipedia.org/wiki/Transition_from_Ming_to_Qing'],
  'wiki-dejima':['Wikipedia (Engels) · Dejima','https://en.wikipedia.org/wiki/Dejima'],
  'wiki-fatehpur':['Wikipedia (Engels) · Fatehpur Sikri','https://en.wikipedia.org/wiki/Fatehpur_Sikri'],
  'wiki-shahjahanabad':['Wikipedia (Engels) · Shahjahanabad','https://en.wikipedia.org/wiki/Shahjahanabad'],
  'canon-karel':['Canon van Nederland · Karel de Grote','https://www.canonvannederland.nl/nl/kareldegrote'],
  'canon-beemster':['Canon van Nederland · De Beemster','https://www.canonvannederland.nl/nl/beemster'],
  'canon-slavernij':['Canon van Nederland · Slavernij','https://www.canonvannederland.nl/nl/slavernij'],
  'canon-atlasmaior':['Canon van Nederland · De Atlas Maior van Blaeu','https://www.canonvannederland.nl/nl/atlasmaior'],
  'canon-napoleon':['Canon van Nederland · Napoleon Bonaparte','https://www.canonvannederland.nl/nl/napoleon'],
  'canon-europa':['Canon van Nederland · Europa','https://www.canonvannederland.nl/nl/europa'],
  'canon-rotterdam':['Canon van Nederland · Haven van Rotterdam','https://www.canonvannederland.nl/nl/havenvanrotterdam'],
  'canon-caribisch':['Canon van Nederland · Het Caribisch gebied','https://www.canonvannederland.nl/nl/caribischgebied'],
  'canon-srebrenica':['Canon van Nederland · Srebrenica','https://www.canonvannederland.nl/nl/srebrenica'],
  'syllabus':['CvTE · Syllabus geschiedenis vmbo GT/KB 2027 (GS/K/10)','https://www.examenblad.nl/']
};
const sourceLink = ([name,url]) => `<a class="bron" href="${url}">${name}</a>`;
const yearOptions = snapshots.map(({year},index) => option(index,year)).join('');
const themes = {all:'Alles',power:'Bestuur en grenzen',events:'Gebeurtenissen',trade:'Handelsroutes'};
const base = {index:2,view:'europa',theme:'all',compare:-1,place:'Amsterdam',level:'basis'};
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
  tekenRelief(ctx,project,laag);
  if (theme === 'all' || theme === 'power') {
    ctx.save();
    clipToLand(ctx,project,laag.land);
    data.regions.forEach(([name,outline,shade],i) => {
      if (shade === 'gedeeld') { arceer(ctx,outline.map(project),gedeeldeKleuren(data,name)); return; }
      if (shade === 'kort') { arceer(ctx,outline.map(project),[kortKleur(data),'#ffffff']); return; }
      const color = kleur(shade,i);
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
  const routeRand = theme === 'all' || theme === 'trade' ? tekenRoute(ctx,data.route,project,phase) : [];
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
  routeRand.forEach(label => label());
  text(ctx,`${data.year}   ·   ${views[view].label}`,19,31,{size:25});
  text(ctx,'Schematische kaart',19,ctx.canvas.height-16,{size:20});
  zoomStand();
}

// Een route die buiten beeld loopt, wordt aan de rand afgeknipt. Waar hij het beeld verlaat staat een
// kleine pijlpunt met "naar <bestemming>"; waar hij binnenkomt "van <begin>". Geeft de labels terug,
// zodat die als laatste (boven de plaatsnamen) getekend kunnen worden.
const routeKleur = '#17656b';
function tekenRoute(ctx,route,project,phase) {
  const {width,height} = ctx.canvas;
  const {stukken,uit,in:binnen} = routeInBeeld(route.points.map(project),width,height,7);
  const langste = stukken.reduce((best,stuk) => lengte(stuk) > lengte(best) ? stuk : best,stukken[0] ?? []);
  for (const stuk of stukken) {
    if (stuk === langste) routeLine(ctx,stuk,{phase,color:routeKleur});
    else path(ctx,stuk,{color:routeKleur,width:4});
  }
  for (const {punt:[x,y],richting} of uit) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(richting);
    path(ctx,[[1,0],[-11,-7],[-11,7]],{color:'#fff',width:1.6,closed:true,fill:routeKleur});
    ctx.restore();
  }
  const labels = [];
  if (route.naar && uit.length) labels.push(() => randLabel(ctx,`naar ${route.naar}`,uit.at(-1).punt));
  if (route.van && binnen.length) labels.push(() => randLabel(ctx,`van ${route.van}`,binnen[0].punt));
  return labels;
}
const lengte = stuk => stuk.slice(1).reduce((som,[x,y],i) => som+Math.hypot(x-stuk[i][0],y-stuk[i][1]),0);
function randLabel(ctx,label,[x,y]) {
  const {width,height} = ctx.canvas;
  const size = 19;
  ctx.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  const breed = ctx.measureText(label).width;
  const align = x > width/2 ? 'right' : 'left';
  let tx = align === 'left' ? Math.max(x+14,12) : Math.min(x-14,width-12);
  let ty = y < height/2 ? Math.max(y+28,58) : y-14;
  // Niet over de titel (linksboven) of "Schematische kaart" (linksonder) heen.
  const links = align === 'left' ? tx : tx-breed;
  if (links < 330 && ty > height-46) ty = height-58;
  if (links < 420 && ty < 58) ty = 62;
  text(ctx,label,tx,ty,{size,color:routeKleur});
}

// Gedeeld bestuur (Maastricht 1648): arcering in de kleuren van beide machthebbers.
const gedeeldDoor = {'Maastricht (gedeeld bestuur)':['Republiek','Prinsbisdom Luik']};
function gedeeldeKleuren(data,name) {
  return (gedeeldDoor[name] ?? []).map(other => palette[data.regions.findIndex(([label]) => label === other)] ?? '#283645');
}
function arceer(ctx,points,[a='#283645',b=a]) {
  ctx.save();
  ctx.beginPath();
  points.forEach(([x,y],index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.clip();
  const xs = points.map(([x]) => x), ys = points.map(([,y]) => y);
  const [x0,x1,y0,y1] = [Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)];
  ctx.lineWidth = 2.5;
  for (let k = 0, d = x0-(y1-y0); d < x1; k++, d += 3.5) {
    ctx.strokeStyle = k%2 ? b : a;
    ctx.beginPath();
    ctx.moveTo(d,y1);
    ctx.lineTo(d+(y1-y0),y0);
    ctx.stroke();
  }
  ctx.restore();
  path(ctx,points,{closed:true,color:'#283645',width:1.5});
}
// Steden die maar kort bij een unie hoorden (1579): arcering in de kleur van die unie en wit.
const kortKleur = data => palette[data.regions.findIndex(([label]) => label === 'Unie van Utrecht')] ?? '#283645';
const kortLabel = data => `<span><i class="dot" style="background:repeating-linear-gradient(45deg,${kortKleur(data)} 0 3px,#ffffff 3px 6px)"></i>Stad die kort bij de Unie van Utrecht hoorde</span>`;
// Meer gebieden dan kleuren (wereldkaart): de kleuren gaan om de beurt rond. Een getal als schaduw = kleur van dat gebied.
const kleur = (shade,i) => palette[shade ?? i % palette.length];
// Legenda en bijschrift noemen alleen gebieden die in de gekozen uitsnede liggen.
const inBeeld = (outline,view) => outline.some(p => inView(p,views[view].bounds));
const gebiedsNamen = (regions,view) => regions.filter(([,outline,shade])=>shade!=='gedeeld'&&shade!=='kort'&&inBeeld(outline,view)).map(([name])=>name);
const gedeeldLabel = (data,name) => {
  const [a,b] = gedeeldeKleuren(data,name);
  return `<span><i class="dot" style="background:repeating-linear-gradient(45deg,${a} 0 3px,${b} 3px 6px)"></i>${name.replace(' (gedeeld bestuur)','')}: gedeeld bestuur</span>`;
};

function caption(state) {
  const {index,view,theme,compare,place} = state;
  const data = snapshots[index];
  const power = theme === 'all' || theme === 'power';
  const trade = theme === 'all' || theme === 'trade';
  const event = data.places.find(item=>item[0]===place);
  const parts = [data.period+'.'];
  if (power) parts.push(`Getoonde gebieden: ${gebiedsNamen(data.regions,view).join(', ')}.`);
  if (power && data.regions.some(([,,shade])=>shade==='gedeeld')) parts.push('Maastricht is gearceerd: de stad had twee heren, de Staten-Generaal van de Republiek en de prinsbisschop van Luik. Zoom in om het te zien.');
  if (power && data.regions.some(([,,shade])=>shade==='kort')) parts.push('De gearceerde cirkels zijn steden in Vlaanderen, Brabant en Opper-Gelre. Ze sloten zich in 1579 aan bij de Unie van Utrecht, maar gingen in de jaren daarna weer verloren. Zoom in om ze te zien.');
  if (power && compare!==-1 && index!==compare) parts.push(`De streeplijnen tonen ${snapshots[compare].year}: ${gebiedsNamen(snapshots[compare].regions,view).join(', ')}.`);
  const kust = historischeKust(data.year);
  if (kust.length && view !== 'wereld') parts.push(`Het water toont de kust van toen, bijvoorbeeld: ${kust.slice(0,2).join(' en ')}.`);
  if (trade) parts.push(`${data.route.name}. ${data.route.context}`);
  if (event && theme !== 'power') parts.push(`${event[0]}. ${event[3]}`);
  const markers = [
    ...(power ? data.regions.map(([name,outline,shade],i)=>!inBeeld(outline,view)?'':shade===undefined?legendLabel(name,kleur(shade,i)):shade==='gedeeld'?gedeeldLabel(data,name):'').filter(Boolean):[]),
    ...(power && data.regions.some(([,,shade])=>shade==='kort') ? [kortLabel(data)]:[]),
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
  <p class="oude-kaart-knop" id="oude-kaart-rij" hidden><button type="button" class="btn sec" data-action="oude-kaart" aria-describedby="oude-kaart-uitleg">Bekijk de oude kaart</button> <span class="small" id="oude-kaart-uitleg"></span></p>
  </section>
  <section class="card">
    <h2>Plaatsen en gebeurtenissen</h2>
    ${field('place','Kies een plaats','')}
    <div id="atlas-place" class="perspectief" aria-live="polite"></div>
    <div class="hand" id="atlas-route"></div>
    <p id="atlas-deep" class="small"></p>
  </section>
  <section class="card">
    <h2>Canon van Nederland</h2>
    <div id="atlas-canon"></div>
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
  $('#oude-kaart-rij',panel).hidden = !heeftOudeKaart(data.year);
  $('#oude-kaart-uitleg',panel).textContent = heeftOudeKaart(data.year) ? `Een echte atlaskaart van rond ${data.year}, gedrukt in ${oudeKaarten[data.year].uitgave ?? 1926}.` : '';
  const select = $('[name=place]',panel);
  const places = visiblePlaces(data,view);
  const items = places.map(([name])=>option(name,name)).join('');
  if (select.innerHTML !== items) select.innerHTML=items;
  const selected = places.find(([name])=>name===place) ?? places[0];
  state.place = selected?.[0] ?? '';
  select.value=state.place;
  select.disabled=!selected;
  $('#atlas-place',panel).innerHTML = selected ? `<strong>${selected[0]}</strong><p>${selected[3]}</p>${sourceLink(sources[selected[4]])}` : 'Geen bronpunten in deze uitsnede. Kies Europa of Wereld.';
  $('#atlas-canon',panel).innerHTML = `<p>Canonvensters bij ${data.year}:</p><ul>${data.canon.map(key=>`<li>${sourceLink(sources[key]).replace('Canon van Nederland · ','')}</li>`).join('')}</ul>`;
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
    if (control.dataset.action==='oude-kaart') {
      api.stop();
      openOudeKaart(snapshots[state.index].year,control);
    } else if (control.dataset.action==='play') {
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

// Rekent lengte en breedte om naar plekken op het beeld. Gebruikt dezelfde kaartfunctie als het beeld zelf.
function project(state) {
  cam.volg(state);
  return projection($('#beeld'),cam.bounds());
}

$('#bronnen').innerHTML = `<p>Leerdoelen: perioden ordenen, twee kaarten vergelijken, verklaren wat schaal en bronkeuze veranderen. Vmbo leest kaart en legenda. Havo/vwo onderzoekt gezag, causaliteit en bronbeperkingen.</p>
<p><strong>Oefenen.</strong> Vier niveaus en <em>Alles door elkaar</em>: kaart lezen (gebieden aanwijzen op de kaart), tijd herkennen (tijdvak of periode bij een kaart zonder jaartal, kaarten en tijdvakken ordenen), kaarten vergelijken (streeplijnen) en verklaren met bronnen. De vragen over de twintigste eeuw sluiten aan bij vmbo GS/K/10: de staatkundige kaart van Europa per periode herkennen. Het lab heeft daarvoor nu de peiljaren 1923 en 1993. Komen er peiljaren bij in de atlas, dan komen er vanzelf vragen bij. Havo/vwo krijgt bij sommige vragen een extra bronvraag. Een ronde heeft 6 vragen; 5 in één keer goed is beheerst. De hulp past zich aan: na een fout komt er een hulpstap of meer hulp bij.</p>
<p><strong>Kaartmodel.</strong> De jaartallen zijn peiljaren. De kaart tekent slechts geselecteerde machtsgebieden. Een oningekleurd gebied had ook bestuur en geschiedenis. Grenzen van 1815, 1923 en 1993 volgen grotendeels de moderne landsgrenzen; de oudere grenzen zijn een benadering in eigen intekening (zie hieronder). Enclaves, rechtsvormen en lokale machtsverhoudingen zijn beperkt weergegeven. De routes geven verbindingen aan. Ze geven geen reislogboeken of gemeten volumes. Historische inhoud is samengevat in eigen woorden.</p>
<p><strong>Maastricht in 1648.</strong> Maastricht is gearceerd in de kleuren van de Republiek en het prinsbisdom Luik. De stad had sinds de middeleeuwen twee heren: de hertog van Brabant en de prinsbisschop van Luik. In 1284 werd dat vastgelegd in de <em>Alde Caerte</em>. Na de verovering door Frederik Hendrik (1632) namen de Staten-Generaal de rechten van de Habsburgers (als hertog van Brabant) over. Dit gedeelde bestuur heet <em>tweeherigheid</em> en duurde tot 1794. Het vlak is een cirkel van ongeveer 3 km rond de stad; de werkelijke rechtsgebieden (stad, voorsteden en enkele dorpen) waren ingewikkelder. Bronnen: ${sourceLink(sources['tweeherigheid'])}, ${sourceLink(sources['maastricht-grensstad'])}.</p>
<p><strong>De Dollard in 1648.</strong> De Dollard was in 1648 groter dan nu; land dat later is ingepolderd, staat al op de kaart van 1648.</p>
<p><strong>De unies van 1579.</strong> De Unie van Utrecht is getekend met de moderne provinciegrenzen van Holland, Zeeland (zonder Zeeuws-Vlaanderen), Utrecht, Gelderland, Friesland en Groningen. In Friesland sloten in 1579 eerst enkele steden en grietenijen aan. De stad Groningen deed pas in 1594 mee; Overijssel en Drenthe volgden in 1580. Zes steden zijn gearceerd: Gent, Venlo, Ieper, Antwerpen, Breda en Brugge. Ze sloten zich in 1579 bij de Unie van Utrecht aan, maar Farnese heroverde ze in de jaren daarna. Breda kwam later terug bij de Republiek. De Unie van Atrecht omvat Artesië, Henegouwen en Waals-Vlaanderen (Rijsel, Dowaai en Orchies), zonder Doornik en het Kamerijkse. Brabant, Vlaanderen, Mechelen, Namen, Luxemburg, Limburg en Luik zijn niet ingekleurd: als gewest hoorden ze bij geen van beide unies. Bronnen: ${sourceLink(sources['wiki-unie-utrecht'])}, ${sourceLink(sources['wiki-unie-atrecht'])}, ${sourceLink(sources['canon-opstand'])}.</p>
<p><strong>Rijken buiten Europa (1579 en 1648).</strong> Op de wereldkaart staan bij 1579 en 1648 ook het Ottomaanse Rijk, het Perzië van de Safaviden, het Mogolrijk, Japan en (in 1579) Ming-China. Dit is een proef. De vlakken zijn grove benaderingen, alleen bedoeld voor de wereldkaart: eigen intekening en moderne grenzen, geen atlas uit die tijd. Vazalstaten zoals de Krim en Walachije zijn niet apart getekend. China heeft in 1648 geen vlak, omdat de strijd tussen de Qing en Ming-getrouwen nog volop liep. Kleuren gaan op de wereldkaart om de beurt rond; de legenda noemt alleen gebieden in de gekozen uitsnede. Bronnen: ${['wiki-ottomaans','wiki-safaviden','wiki-mogolrijk','wiki-ming','wiki-sengoku','wiki-tokugawa'].map(key=>sourceLink(sources[key])).join(', ')}.</p>
<p><strong>Oude kaarten.</strong> Bij 125, 1000, 1579 en 1648 opent <em>Bekijk de oude kaart</em> een scan uit W.R. Shepherd, <em>Historical Atlas</em> (uitgave 1923 en 1926, publiek domein), via de ${sourceLink(atlasBron)}; lokaal opgeslagen en verkleind tot hoogstens 2000 px breed.</p>
${kaartbronnen}<ul>${Object.values(sources).map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ul>`;

// De tien tijdvakken van de Canon van Nederland, met de peiljaren die in dit lab een kaart hebben.
const tijdvakken = [
  ['Tijd van jagers en boeren','tot 3000 v.Chr.'],
  ['Tijd van Grieken en Romeinen','3000 v.Chr. – 500'],
  ['Tijd van monniken en ridders','500 – 1000'],
  ['Tijd van steden en staten','1000 – 1500'],
  ['Tijd van ontdekkers en hervormers','1500 – 1600'],
  ['Tijd van regenten en vorsten','1600 – 1700'],
  ['Tijd van pruiken en revoluties','1700 – 1800'],
  ['Tijd van burgers en stoommachines','1800 – 1900'],
  ['Tijd van wereldoorlogen','1900 – 1950'],
  ['Tijd van televisie en computer','1950 – nu']
];
const tijdbalk = `<section class="card"><h2>De tien tijdvakken</h2>
  <p>Historici delen de geschiedenis op in tien tijdvakken. Bij elk tijdvak zie je of dit lab er een kaart van heeft.</p>
  <ol class="onderzoekspad">${tijdvakken.map(([naam,periode]) => {
    const jaren = snapshots.filter(({period}) => period === naam).map(({year}) => year);
    return `<li><strong>${naam}</strong> <span class="small">(${periode})</span><br>${jaren.length ? `Kaart: ${jaren.join(', ')}` : '<span class="small">Nog geen kaart</span>'}</li>`;
  }).join('')}</ol>
  <p class="small">Bron: ${sourceLink(sources.periods)}. Een peiljaar hoort bij het tijdvak waarin het valt.</p></section>`;

mount({hulp:HULP,
  restore,paint,caption,explore,sync,bind,lessons,levels,project,
  attach(api) {
    zoomStand = koppel(api,cam);
    opReliefGeladen(() => api.repaint());
  },
  reference:tijdbalk+'<section class="card"><h2>Zo vergelijk je kaarten</h2><ol class="onderzoekspad"><li>Kies hetzelfde gebied en dezelfde schaal.</li><li>Zoek de datum en lees de legenda.</li><li>Beschrijf de verandering en gebruik een bron om haar te verklaren.</li></ol></section>'
});
