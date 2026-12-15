// Ondergrond per detailniveau en de historische kust.
// Wereld: Natural Earth 1:110m. Europa: 1:50m. Lage Landen: 1:10m. Alles publiek domein.
import wereld from '../land.js';
import europa, {bereik as europaBereik, meren as europaMeren, rivieren as europaRivieren} from '../land-europa.js';
import lage, {bereik as lageBereik, meren as lageMeren, rivieren as lageRivieren} from '../land-lage-landen.js';
import {water} from './grenzen.js';
import {sea,coast,projection} from '../kaart.js';
import {trace} from '../tekenen.js';

export const lagen = [
  {naam:'lage', schaal:'1:10m', land:lage, meren:lageMeren, rivieren:lageRivieren, bereik:lageBereik, maxBreedte:20, relief:'relief-lage-landen.webp'},
  {naam:'europa', schaal:'1:50m', land:europa, meren:europaMeren, rivieren:europaRivieren, bereik:europaBereik, maxBreedte:95, relief:'relief-europa.webp'},
  {naam:'wereld', schaal:'1:110m', land:wereld, meren:[], rivieren:[], bereik:[-180,-90,180,90], maxBreedte:Infinity, relief:'relief-wereld.webp'}
];

// Wat er echt in beeld komt: het canvas is vaak breder dan de gevraagde uitsnede.
export function zichtbaar(canvas, bounds) {
  const project = projection(canvas,bounds);
  const [west,north] = project.invert([0,0]);
  const [east,south] = project.invert([canvas.width,canvas.height]);
  return [west,south,east,north];
}

// Het fijnste detailniveau dat de hele uitsnede dekt.
export function laagVoor([west,south,east,north]) {
  return lagen.find(({bereik:[w,s,e,n],maxBreedte}) =>
    east-west <= maxBreedte && west >= w && east <= e && south >= s && north <= n) ?? lagen.at(-1);
}

// Reliëf: een lichte schaduw in de bergen (Natural Earth Shaded Relief, publiek domein).
// Het beeld heeft hetzelfde bereik en dezelfde lengte-breedteprojectie als het land van de laag.
// Het laadt pas na de eerste tekening; zonder beeld (nog niet geladen of fout) tekent de kaart gewoon zonder reliëf.
const reliefBeelden = new Map();
const reliefKlaar = new Set();
export function opReliefGeladen(terug) { reliefKlaar.add(terug); }

function reliefBeeld(laag) {
  if (!laag.relief || typeof Image === 'undefined') return null;
  let item = reliefBeelden.get(laag.naam);
  if (!item) {
    item = {beeld:null, klaar:false};
    reliefBeelden.set(laag.naam,item);
    setTimeout(() => {
      const beeld = new Image();
      beeld.decoding = 'async';
      beeld.onload = () => { item.klaar = true; for (const terug of reliefKlaar) terug(); };
      beeld.onerror = () => { item.beeld = null; };
      beeld.src = new URL(`../${laag.relief}`,import.meta.url).href;
      item.beeld = beeld;
    },120);
  }
  return item.klaar ? item.beeld : null;
}

// Teken het reliëf op het land, met 'multiply': wit verandert niets, alleen de schaduw kleurt mee.
// Roep dit aan direct na map() en vóór de gebiedskleuren.
export function tekenRelief(ctx, project, laag) {
  const beeld = reliefBeeld(laag);
  if (!beeld) return;
  const [w,s,e,n] = laag.bereik;
  const [x0,y0] = project([w,n]);
  const [x1,y1] = project([e,s]);
  // Alleen het deel dat in beeld is (scheelt rekenwerk als je ver inzoomt).
  const {width,height} = ctx.canvas;
  const kx = beeld.naturalWidth/(x1-x0), ky = beeld.naturalHeight/(y1-y0);
  const bx0 = Math.max(x0,0), by0 = Math.max(y0,0), bx1 = Math.min(x1,width), by1 = Math.min(y1,height);
  if (bx1 <= bx0 || by1 <= by0) return;
  ctx.save();
  ctx.beginPath();
  for (const polygon of laag.land) for (const ring of polygon) { trace(ctx,ring.map(project)); ctx.closePath(); }
  ctx.clip('evenodd');
  ctx.globalCompositeOperation = 'multiply';
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(beeld,(bx0-x0)*kx,(by0-y0)*ky,(bx1-bx0)*kx,(by1-by0)*ky,bx0,by0,bx1-bx0,by1-by0);
  ctx.restore();
}

// Routes aan de rand: knip een route af op het beeld. Geeft de zichtbare stukken en de punten
// waar de route het beeld verlaat (naar de bestemming) of binnenkomt (vanaf het begin).
export function routeInBeeld(punten, breedte, hoogte, marge = 0) {
  const [a0,b0,a1,b1] = [marge,marge,breedte-marge,hoogte-marge];
  const binnen = ([x,y]) => x >= a0 && x <= a1 && y >= b0 && y <= b1;
  const stukken = [];
  let huidig = null;
  const uit = [], inn = [];
  for (let i = 1; i < punten.length; i++) {
    const [p,q] = [punten[i-1],punten[i]];
    // Liang-Barsky: welk deel van p-q ligt binnen het kader?
    const dx = q[0]-p[0], dy = q[1]-p[1];
    let t0 = 0, t1 = 1, leeg = false;
    for (const [r,v] of [[-dx,p[0]-a0],[dx,a1-p[0]],[-dy,p[1]-b0],[dy,b1-p[1]]]) {
      if (r === 0) { if (v < 0) leeg = true; continue; }
      const t = v/r;
      if (r < 0) t0 = Math.max(t0,t); else t1 = Math.min(t1,t);
    }
    if (leeg || t0 > t1) { huidig = null; continue; }
    const van = [p[0]+t0*dx,p[1]+t0*dy], naar = [p[0]+t1*dx,p[1]+t1*dy];
    if (!huidig) {
      huidig = [van];
      stukken.push(huidig);
      if (t0 > 0) inn.push({punt:van, richting:Math.atan2(dy,dx)});
    }
    huidig.push(naar);
    if (t1 < 1) { uit.push({punt:naar, richting:Math.atan2(dy,dx)}); huidig = null; }
  }
  return {stukken, uit, in:inn, heel:punten.length > 1 && binnen(punten[0]) && binnen(punten.at(-1)) && !uit.length};
}

// Moderne meren die er in een peiljaar nog niet waren.
const jongeMeren = {IJsselmeer:1932, Lauwerszee:1969};

// Water dat in een peiljaar bestond (historische kust) plus de meren van de ondergrond.
export function waterIn(jaar, laag) {
  const meren = laag.meren.filter(([naam]) => !(jaar < (jongeMeren[naam] ?? -Infinity))).map(([,vlakken]) => vlakken);
  const historisch = water.filter(([,van,tot]) => jaar >= van && jaar < tot).map(([,,,vlakken]) => vlakken);
  return [...meren, ...historisch].flat();
}

export function historischeKust(jaar) {
  return water.filter(([,van,tot]) => jaar >= van && jaar < tot).map(([naam]) => naam);
}

function vlakkenPad(ctx, vlakken, project) {
  ctx.beginPath();
  for (const vlak of vlakken) for (const ring of vlak) { trace(ctx,ring.map(project)); ctx.closePath(); }
}

// Teken het water over land en gebieden heen. De kustlijn van het water komt alleen op het land.
export function tekenWater(ctx, project, jaar, laag) {
  const vlakken = waterIn(jaar,laag);
  if (!vlakken.length) return;
  ctx.save();
  ctx.fillStyle = sea;
  for (const vlak of vlakken) { vlakkenPad(ctx,[vlak],project); ctx.fill('evenodd'); }
  ctx.beginPath();
  for (const polygon of laag.land) for (const ring of polygon) { trace(ctx,ring.map(project)); ctx.closePath(); }
  ctx.clip('evenodd');
  vlakkenPad(ctx,vlakken,project);
  ctx.strokeStyle = coast;
  ctx.lineWidth = 1.15;
  ctx.stroke();
  ctx.restore();
}

export function tekenRivieren(ctx, project, laag) {
  ctx.save();
  ctx.strokeStyle = '#8db8c9';
  ctx.lineWidth = laag.naam === 'lage' ? 1.6 : 1.1;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const lijn of laag.rivieren) trace(ctx,lijn.map(project));
  ctx.stroke();
  ctx.restore();
}

// Bronvermelding voor Voor de docent.
export const kaartbronnen = `<h3>Kaartbronnen en licenties</h3>
<p><strong>Ondergrond.</strong> <a class="bron" href="https://www.naturalearthdata.com/">Natural Earth</a>: land, meren, rivieren en moderne landsgrenzen. Wereld 1:110m, Europa 1:50m, Lage Landen 1:10m. Natural Earth is publiek domein. Land en grenzen komen uit het npm-pakket world-atlas 2.0.2 (Natural Earth 4.1.0); meren en rivieren uit de Natural Earth-bestanden op GitHub. Zoom je in op de Lage Landen, dan wisselt de kaart naar 1:10m.</p>
<p><strong>Reliëf.</strong> De lichte schaduw in de bergen komt uit Natural Earth <em>Shaded Relief Basic</em> (SR_LR, 1:10m, publiek domein), via de Natural Earth-rasterbestanden op GitHub. Alleen de schaduwkant is gebruikt, verkleind tot drie beelden (Wereld, Europa, Lage Landen).</p>
<p><strong>Historische kust.</strong> Eigen schets, geen meting: de Zuiderzee tot de Afsluitdijk (1932), de Wieringermeer tot 1930, de Noordoostpolder tot 1942 en Flevoland tot 1957 en 1968, de Haarlemmermeer tot 1852 en het open IJ tot 1872. Voor 125 en 1000 staat er een binnenmeer (Flevomeer, later Almere) met het Vlie als uitloop. Wadden, Zeeland, de Dollard en de Lauwerszee zijn niet historisch getekend.</p>
<p><strong>Historische grenzen.</strong> 1993: Natural Earth. 1815: Natural Earth, zonder Eupen-Malmedy (toen Pruisisch) en zonder Savoye en Nice (toen Sardijns). 1923: west- en zuidgrens van Natural Earth, oostgrens eigen intekening. 125, 1000, 1579 en 1648: eigen intekening. In 1579 volgt de Unie van Utrecht de moderne provinciegrenzen (Natural Earth admin-1). De Romeinse grens volgt de echte Rijn (Natural Earth-rivierlijn) en de Oude Rijn tot Katwijk; de grens van 1000 volgt de Schelde; in 1648 volgt de grens van Opper-Gelre de Maas. Afwijkingen van enkele kilometers zijn normaal. Richtlijn voor controle: W.R. Shepherd, <em>Historical Atlas</em> (1911/1923, publiek domein), via de <a class="bron" href="https://maps.lib.utexas.edu/maps/historical/history_europe.html">Perry-Castañeda Library</a>. De lijnen zijn niet overgetrokken van een gescande kaart, maar sinds december 2026 wel over de scans van Shepherd gelegd ter controle.</p>
<p><a class="bron" href="../kaartdata-licentie.txt">Licentie en herkomst van de kaartgegevens</a></p>`;
